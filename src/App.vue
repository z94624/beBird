<template>
	<!-- 
		網站字體大小設計
		影片：https://www.youtube.com/watch?v=yUUdhCpOCFY&t=750s
	-->
	<div>
		<GlobalBackground v-if="route.meta.showBackground" />

		<!-- 下雪公元 -->
		<Snow v-if="checkIsInChristmasSeason()" />

		<!-- 手機版選單 -->
		<LayoutM v-if="isMobile" />
		<!-- 電腦版選單 -->
		<Layout v-else />
	</div>
</template>

<script lang="ts" setup>
	import { onMounted, watchEffect } from 'vue';
	import { useRoute } from 'vue-router';
	import { useI18n } from 'vue-i18n';
	import Layout from '@/layout/Layout.vue';
	import LayoutM from '@/layout/Layout-M.vue';
	import GlobalBackground from './components/common/background/GlobalBackground.vue';

	import { usePlatform } from '@/hooks/platform';
	import { useBackExit } from '@/hooks/useBackExit';
	import { useVisitorsStatisticsStore } from '@/store/modules/firebase';
	import { checkIsInChristmasSeason } from './utils/date';

	const route = useRoute();
	const { t } = useI18n();
	const { isMobile } = usePlatform();
	const visitorsStatisticsStore = useVisitorsStatisticsStore();
	// 再按一次返回鍵離開本系統 Press back again to exit
	useBackExit();

	/**
	 * 動態更新瀏覽器頁籤標題
	 * 結合 Vue 3 的 watchEffect 特性，
	 * 確保無論是「路由發生跳轉」或是「i18n 語系發生切換」，
	 * document.title 皆能即時觸發更新。
	 */
	watchEffect(() => {
		const titleKey = route.meta?.titleKey as string;

		if (titleKey) {
			document.title = `${t(`router.${titleKey}`)} | ${t('router.home')}`;
		} else {
			document.title = t('router.home');
		}
	});

	onMounted(() => {
		// 桌機版與手機版訪客皆在進站時準確計數一次
		void visitorsStatisticsStore.recordVisit();
	});
</script>

<style lang="scss">
	@import 'styles/index';
</style>
