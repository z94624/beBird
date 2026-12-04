import { createApp } from 'vue';
import './styles/main.css';
import './assets/fonts/GenSen_Rounded/GenSenRounded-R.ttf';
import App from './App.vue';
import { useRegisterSW } from 'virtual:pwa-register/vue';

import { setupRouter } from './router';
import { setupStore } from './store';
import { setupQuasar } from './plugins/quasar';
import { setupFirebase } from './plugins/firebase';
import { setupI18n } from './plugins/i18n';
import VueSocialSharing from 'vue-social-sharing';
import CountryFlag from 'vue-country-flag-next';

import 'leaflet/dist/leaflet.css';
import 'vue-leaflet-markercluster/dist/style.css';
import './components/common/snow/snow.css';

useRegisterSW();

async function bootstrap() {
	const app = createApp(App);

	// 掛載 Router
	const router = setupRouter(app);

	// 掛載狀態管理
	setupStore(app);

	// 掛載 Quasar
	setupQuasar(app);

	// 掛載 Firebase
	setupFirebase(app);

	// 掛載 I18n
	setupI18n(app);

	// 社群分享按鈕套件
	app.use(VueSocialSharing);

	// 國家國旗套件
	app.use(CountryFlag);

	// Route 準備就緒後再掛載 APP 實例，確保初始動態路由 chunk 載入結果已確定
	// https://router.vuejs.org/api/interfaces/router.html#isready
	try {
		await router.isReady();
	} catch (error) {
		console.error('Router failed to initialize:', error);
	}

	/**
	 * 問題：修正 GitHub Pages 部署後首次載入空白
	 * 方案：JS／CSS 載入失敗時最多自動重整一次，並提供失敗提示
	 * 解決：若已排程重整或進入失敗提示狀態，則中止掛載並保留重試旗標，
	 * 避免覆蓋錯誤提示或因提前清除旗標而造成無限重整迴圈。
	 */
	const { bebirdReloadScheduled, bebirdLoadFailed } = document.documentElement.dataset;
	if (bebirdReloadScheduled === 'true' || bebirdLoadFailed === 'true') {
		return;
	}

	app.mount('#app');

	try {
		sessionStorage.removeItem('bebird_reload_attempted');
	} catch (error) {
		console.error('Unable to clear the resource reload status:', error);
	}
}

void bootstrap();
