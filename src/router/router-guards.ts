import { Router } from 'vue-router';
import { LoadingBar } from 'quasar';
import { trackPageView } from '@/plugins/firebase';

export const createRouterGuards = (router: Router) => {
	// 開始進入新路由之前 (全域)
	router.beforeEach((_to, _from, next) => {
		LoadingBar.start();

		next();

		LoadingBar.stop();
	});

	// 當路由跳轉結束後 (全域)
	router.afterEach((to, _from, failure) => {
		LoadingBar.stop();

		if (!failure) {
			// 路由成功切換後手動送出 SPA page_view；避免同時啟用 GA4 自動頁面瀏覽而重複計數。
			const pageTitle =
				(to.meta?.titleKey as string) || (to.name as string) || document.title;
			void trackPageView(to.fullPath, pageTitle);
		}
	});
};
