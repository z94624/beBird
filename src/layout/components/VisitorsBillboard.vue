<template>
	<div
		:class="[isMobile ? 'gap-4' : 'gap-1']"
		class="flex w-full flex-col !flex-nowrap"
	>
		<div
			v-for="item in visitorStatList"
			:key="item.name"
			:class="[isMobile ? 'flex-col gap-2' : 'items-center justify-between gap-8']"
			class="flex"
		>
			<div class="text-bold text-base">{{ item.name }}</div>
			<NumberFlow
				:style="{
					fontSize: `${1.875 * textSizeMultiplier}rem`,
				}"
				:value="item.to ?? 0"
			/>
		</div>
	</div>
</template>

<script lang="ts" setup>
	import { computed, toRefs } from 'vue';
	import { useI18n } from 'vue-i18n';
	import NumberFlow from '@number-flow/vue';

	import { usePlatform } from '@/hooks/platform';
	import { useVisitorsStatisticsStore } from '@/store/modules/firebase';
	import { useTextSizeStore } from '@/store/modules/style';
	import { VisitorStatEnum } from '@/models/enum/firebaseEnum';

	const { t } = useI18n();
	const { isMobile } = usePlatform();
	const visitorsStatisticsStore = useVisitorsStatisticsStore();
	const { todayNumber, totalNumber } = toRefs(visitorsStatisticsStore);
	const textSizeStore = useTextSizeStore();
	const { textSizeMultiplier } = toRefs(textSizeStore);

	/**
	 * 拜訪人次統計資訊
	 */
	const visitorStatList = computed(() => {
		return {
			[VisitorStatEnum.TODAY]: {
				name: t('common.visitorStatistics.today'),
				to: todayNumber.value,
			},
			[VisitorStatEnum.TOTAL]: {
				name: t('common.visitorStatistics.total'),
				to: totalNumber.value,
			},
		};
	});
</script>

<style lang="scss" scoped></style>
