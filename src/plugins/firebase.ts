// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { App } from 'vue';
import { VueFire, VueFireAuth } from 'vuefire';
import { getAnalytics, isSupported, logEvent, type Analytics } from 'firebase/analytics';
import { getDatabase } from 'firebase/database';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
	apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
	authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
	projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
	storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
	messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
	appId: import.meta.env.VITE_FIREBASE_APP_ID,
	measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
	databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
};
// Initialize Firebase
export const firebaseApp = initializeApp(firebaseConfig);

let analyticsPromise: Promise<Analytics | null> | null = null;

/**
 * 初始化 Firebase Analytics (GA4)。
 * 共用初始化 Promise，避免多個追蹤呼叫重複檢查支援度或建立實例。
 */
export const initAnalytics = (): Promise<Analytics | null> => {
	if (analyticsPromise) return analyticsPromise;

	analyticsPromise = (async () => {
		// 僅在正式環境且設定 Measurement ID 時啟用，避免開發流量進入正式報表。
		if (
			import.meta.env.DEV ||
			typeof window === 'undefined' ||
			!import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
		) {
			return null;
		}
		try {
			if (await isSupported()) {
				return getAnalytics(firebaseApp);
			}
		} catch (error) {
			console.warn('Firebase Analytics init skipped:', error);
		}
		return null;
	})();

	return analyticsPromise;
};

/**
 * 上報 SPA 路由頁面瀏覽；Hash 模式下需將路由路徑放在 # 後的 page_path。
 */
export const trackPageView = async (pagePath: string, pageTitle?: string): Promise<void> => {
	const analytics = await initAnalytics();
	if (!analytics) return;

	const normalizedPath = pagePath.startsWith('/') ? pagePath : `/${pagePath}`;
	logEvent(analytics, 'page_view', {
		page_path: `/beBird/#${normalizedPath}`,
		page_location: window.location.href,
		page_title: pageTitle || document.title,
	});
};

/**
 * 上報互動事件至 GA4；優先使用 GA4 建議事件名稱及其標準參數。
 * 參數不可包含可識別個人身分的資料。
 */
export const trackEvent = async (
	eventName: string,
	eventParams?: Record<string, unknown>
): Promise<void> => {
	const analytics = await initAnalytics();
	if (!analytics) return;

	logEvent(analytics, eventName, eventParams);
};

export const setupFirebase = (app: App<Element>) => {
	app.use(VueFire, {
		// imported above but could also just be created here
		firebaseApp,
		modules: [
			// we will see other modules later on
			VueFireAuth(),
		],
	});

	// 預先啟動 Analytics；未支援或未設定時會由 initAnalytics 跳過。
	void initAnalytics();
};

// Initialize Realtime Database and get a reference to the service
export const db = getDatabase(firebaseApp);
