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
	setupRouter(app);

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

	// Route 準備就緒後掛載 APP 實例
	// https://router.vuejs.org/api/interfaces/router.html#isready
	// await router.isReady();
	app.mount('#app');

	/**
	 * 問題：修正 GitHub Pages 部署後首次載入空白
	 * 方案：JS／CSS 載入失敗時最多自動重整一次，並提供失敗提示
	 * 解決：重整已排程時保留旗標，讓重整後的頁面能判斷是否已重試。
	 */
	if (document.documentElement.dataset.bebirdReloadScheduled !== 'true') {
		try {
			sessionStorage.removeItem('bebird_reload_attempted');
		} catch (error) {
			console.error('Unable to clear the resource reload status:', error);
		}
	}
}

void bootstrap();
