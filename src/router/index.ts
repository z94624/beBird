// https://router.vuejs.org/api/interfaces/RouterOptions.html
import { App } from 'vue';
import { RouteRecordRaw, createRouter, createWebHashHistory } from 'vue-router';
import { createRouterGuards } from './router-guards';
import { PageEnum } from '@/models/enum/pageEnum';

const routes: RouteRecordRaw[] = [
	{
		path: '/',
		name: 'Root',
		meta: {},
		redirect: PageEnum.MAIN_HOME,
	},
	{
		path: '/home',
		name: 'Home',
		meta: {},
		component: () => import('@/views/Home.vue'),
	},
	{
		path: '/rare-birds-map',
		name: 'RareBirds',
		meta: { titleKey: 'rareBirds' },
		component: () => import('@/views/RareBirds.vue'),
	},
	{
		path: '/bird-watching-map',
		name: 'BirdWatching',
		meta: { titleKey: 'birdWatching' },
		component: () => import('@/views/Home.vue'),
	},
	{
		path: '/bird-distribution-map',
		name: 'BirdDistribution',
		meta: { titleKey: 'birdDistribution' },
		component: () => import('@/views/Home.vue'),
	},
	{
		path: '/bird-composition-map',
		name: 'BirdComposition',
		meta: { titleKey: 'birdComposition' },
		component: () => import('@/views/Home.vue'),
	},
	{
		path: '/routine-route-map',
		name: 'RoutineRoute',
		meta: { titleKey: 'routineRoute' },
		component: () => import('@/views/RoutineRoute.vue'),
	},
	{
		path: '/contact-us',
		name: 'ContactUs',
		meta: { titleKey: 'contactUs' },
		component: () => import('@/views/ContactUs.vue'),
	},
	{
		path: '/attributions',
		name: 'Attributions',
		meta: {
			titleKey: 'attributions',
			showBackground: true,
		},
		component: () => import('@/views/Attributions.vue'),
	},
];

const router = createRouter({
	history: createWebHashHistory(),
	routes,
	scrollBehavior: () => ({ left: 0, top: 0 }),
});

export const setupRouter = (app: App<Element>) => {
	app.use(router);
	// 創建 Router Guards
	createRouterGuards(router);
	return router;
};
