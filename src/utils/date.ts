const TAIPEI_TIME_ZONE = 'Asia/Taipei';
const TAIPEI_UTC_OFFSET_MS = 8 * 60 * 60 * 1000;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const taipeiDateTimeFormatter = new Intl.DateTimeFormat('en-US', {
	timeZone: TAIPEI_TIME_ZONE,
	year: 'numeric',
	month: '2-digit',
	day: '2-digit',
	hour: '2-digit',
	minute: '2-digit',
	second: '2-digit',
	hourCycle: 'h23',
});

const getTaipeiDateTimeParts = (timestampMs: number) => {
	const parts = taipeiDateTimeFormatter.formatToParts(new Date(timestampMs));
	const partMap: Record<string, string> = {};
	for (const part of parts) {
		if (part.type !== 'literal') {
			partMap[part.type] = part.value;
		}
	}
	// 部分舊版 Intl 實作在午夜可能回傳 '24'，統一正規化為 '00'
	const hour = partMap.hour === '24' ? '00' : partMap.hour;
	return {
		year: partMap.year,
		month: partMap.month,
		day: partMap.day,
		hour,
		minute: partMap.minute,
		second: partMap.second,
	};
};

/**
 * 取得台北時區（Asia/Taipei, UTC+8）的日期時間字串，格式為 YYYY/MM/DD HH:mm:ss
 */
export const formatTaipeiDateTime = (timestampMs: number = Date.now()): string => {
	const { year, month, day, hour, minute, second } = getTaipeiDateTimeParts(timestampMs);
	return `${year}/${month}/${day} ${hour}:${minute}:${second}`;
};

/**
 * 取得台北時區（Asia/Taipei, UTC+8）的日期鍵值，格式為 YYYY/MM/DD
 */
export const getTaipeiDateKey = (timestampMs: number = Date.now()): string => {
	const { year, month, day } = getTaipeiDateTimeParts(timestampMs);
	return `${year}/${month}/${day}`;
};

/**
 * 從日期時間字串（如 '2026/12/01 21:20:40'）擷取標準化的 YYYY/MM/DD 日期鍵值
 */
export const extractDateKey = (dateTimeString?: string | null): string | null => {
	if (!dateTimeString) return null;
	const match = dateTimeString.trim().match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})/);
	if (!match) return null;
	const [, year, month, day] = match;
	return `${year}/${month.padStart(2, '0')}/${day.padStart(2, '0')}`;
};

/**
 * 取得下一個台北時區午夜（00:00:00 UTC+8）的 Date 物件，作為每日簽到 Cookie 過期時間
 */
export const getTaipeiNextMidnightDate = (timestampMs: number = Date.now()): Date => {
	const taipeiShiftedMs = timestampMs + TAIPEI_UTC_OFFSET_MS;
	const nextMidnightShiftedMs = (Math.floor(taipeiShiftedMs / ONE_DAY_MS) + 1) * ONE_DAY_MS;
	return new Date(nextMidnightShiftedMs - TAIPEI_UTC_OFFSET_MS);
};

/**
 * 檢查今天是否在聖誕假期期間(12/25~01/05)
 * @returns 是否在聖誕假期期間
 */
export const checkIsInChristmasSeason = (): boolean => {
	const nowMonth = new Date().getMonth() + 1;
	const nowDate = new Date().getDate();

	if ((nowMonth === 12 && nowDate >= 25) || (nowMonth === 1 && nowDate <= 5)) {
		return true;
	} else {
		return false;
	}
};
