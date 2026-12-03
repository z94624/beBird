import { computed, ref, watch } from 'vue';
import { defineStore } from 'pinia';
import { onValue, ref as rtdbRef, runTransaction } from 'firebase/database';
import { useDatabaseObject } from 'vuefire';
import { useCookies } from '@vueuse/integrations/useCookies';

import { db } from '@/plugins/firebase';
import { VisitorsStatisticsInfo } from '@/types/firebase';
import {
	extractDateKey,
	formatTaipeiDateTime,
	getTaipeiDateKey,
	getTaipeiNextMidnightDate,
} from '@/utils/date';

const VISITOR_SIGN_IN_COOKIE_KEY = 'visitorSignIn';

const getValidVisitorNumber = (info?: Partial<VisitorsStatisticsInfo> | null): number => {
	const value = info?.visitorNumber;
	return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : 0;
};

/**
 * 計算當日人次交易後的下一筆狀態（以台北時區 YYYY/MM/DD 為換日基準）
 */
export const computeNextTodayInfo = (
	current: Partial<VisitorsStatisticsInfo> | null,
	nowTaipei: string,
	todayDateKey: string
): VisitorsStatisticsInfo => {
	const currentNumber = getValidVisitorNumber(current);
	const storedDateKey = extractDateKey(current?.updatedTime);

	if (!current || !storedDateKey || todayDateKey > storedDateKey) {
		return {
			updatedTime: nowTaipei,
			visitorNumber: 1,
		};
	}

	// 防呆：若目標日期早於資料庫已記錄日期，保留原時間戳並僅累加，避免異常時間導致歸零
	if (todayDateKey < storedDateKey) {
		return {
			updatedTime: current.updatedTime || nowTaipei,
			visitorNumber: currentNumber + 1,
		};
	}

	return {
		updatedTime: nowTaipei,
		visitorNumber: currentNumber + 1,
	};
};

/**
 * 計算歷史人次交易後的下一筆狀態
 */
export const computeNextTotalInfo = (
	current: Partial<VisitorsStatisticsInfo> | null,
	nowTaipei: string
): VisitorsStatisticsInfo => {
	return {
		updatedTime: nowTaipei,
		visitorNumber: getValidVisitorNumber(current) + 1,
	};
};

/**
 * 拜訪人次
 */
export const useVisitorsStatisticsStore = defineStore('visitorsStatistics', () => {
	const cookies = useCookies([VISITOR_SIGN_IN_COOKIE_KEY]);

	const onlineInfoRef = rtdbRef(db, 'visitorsStatistics/onlineInfo');
	const onlineInfo = useDatabaseObject<VisitorsStatisticsInfo>(onlineInfoRef);
	const todayInfoRef = rtdbRef(db, 'visitorsStatistics/todayInfo');
	const todayInfo = useDatabaseObject<VisitorsStatisticsInfo>(todayInfoRef);
	const totalInfoRef = rtdbRef(db, 'visitorsStatistics/totalInfo');
	const totalInfo = useDatabaseObject<VisitorsStatisticsInfo>(totalInfoRef);

	const onlineNumber = computed(() => onlineInfo.value?.visitorNumber);
	const onlineUpdatedTime = computed(() => onlineInfo.value?.updatedTime);
	const todayNumber = computed(() => todayInfo.value?.visitorNumber);
	const todayUpdatedTime = computed(() => todayInfo.value?.updatedTime);
	const totalNumber = computed(() => totalInfo.value?.visitorNumber);
	const totalUpdatedTime = computed(() => totalInfo.value?.updatedTime);

	const isConnected = ref(false);
	const serverTimeOffsetMs = ref(0);

	onValue(rtdbRef(db, '.info/connected'), (snapshot) => {
		isConnected.value = snapshot.val() === true;
	});

	onValue(rtdbRef(db, '.info/serverTimeOffset'), (snapshot) => {
		const offset = snapshot.val();
		if (typeof offset === 'number' && Number.isFinite(offset)) {
			serverTimeOffsetMs.value = offset;
		}
	});

	const getServerNowMs = () => Date.now() + serverTimeOffsetMs.value;

	// 需同時等待連線建立與初始資料載入，避免 runTransaction 以本地空快取樂觀寫入造成畫面短暫閃爍 1
	const isVisitorsReady = () =>
		isConnected.value && todayInfo.value !== undefined && totalInfo.value !== undefined;

	const waitForVisitorsReady = (): Promise<void> => {
		if (isVisitorsReady()) {
			return Promise.resolve();
		}

		return new Promise((resolve) => {
			let settled = false;
			const stopWatch = watch(
				[isConnected, todayInfo, totalInfo],
				() => {
					if (settled || !isVisitorsReady()) return;
					settled = true;
					stopWatch();
					resolve();
				},
				{ flush: 'sync' }
			);

			if (!settled && isVisitorsReady()) {
				settled = true;
				stopWatch();
				resolve();
			}
		});
	};

	let pendingVisitPromise: Promise<void> | null = null;
	let lastRecordedDateKey: string | null = null;

	/**
	 * 記錄當次造訪（同日僅計一次；使用 Firebase Transaction 確保並發不覆寫、不還原）
	 */
	const recordVisit = (): Promise<void> => {
		if (pendingVisitPromise) {
			return pendingVisitPromise;
		}

		pendingVisitPromise = (async () => {
			try {
				await waitForVisitorsReady();

				const serverNowMs = getServerNowMs();
				const todayDateKey = getTaipeiDateKey(serverNowMs);
				const signedDateKey = cookies.get(VISITOR_SIGN_IN_COOKIE_KEY, {
					doNotParse: true,
				});

				if (lastRecordedDateKey === todayDateKey || signedDateKey === todayDateKey) {
					lastRecordedDateKey = todayDateKey;
					return;
				}

				const nowTaipei = formatTaipeiDateTime(serverNowMs);
				const [todayResult, totalResult] = await Promise.all([
					runTransaction(
						todayInfoRef,
						(current: Partial<VisitorsStatisticsInfo> | null) =>
							computeNextTodayInfo(current, nowTaipei, todayDateKey)
					),
					runTransaction(
						totalInfoRef,
						(current: Partial<VisitorsStatisticsInfo> | null) =>
							computeNextTotalInfo(current, nowTaipei)
					),
				]);

				if (todayResult.committed && totalResult.committed) {
					lastRecordedDateKey = todayDateKey;
					cookies.set(VISITOR_SIGN_IN_COOKIE_KEY, todayDateKey, {
						path: '/',
						expires: getTaipeiNextMidnightDate(serverNowMs),
						sameSite: 'lax',
					});
				}
			} catch (error) {
				console.error('Failed to record visitor statistics:', error);
			} finally {
				pendingVisitPromise = null;
			}
		})();

		return pendingVisitPromise;
	};

	return {
		onlineInfo,
		onlineNumber,
		onlineUpdatedTime,
		todayInfo,
		todayNumber,
		todayUpdatedTime,
		totalInfo,
		totalNumber,
		totalUpdatedTime,
		recordVisit,
	};
});
