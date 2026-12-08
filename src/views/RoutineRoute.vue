<template>
	<VlMap ref="mapRef">
		<template #search-menu>
			<q-form
				class="q-gutter-md"
				no-error-focus
				no-reset-focus
			>
				<CountrySelect
					:country="country"
					@update:country="onUpdateCountry"
				/>
				<RegionSelect
					:country="country"
					:region="region"
					@loading="(status: boolean) => (loading = status)"
					@update:region="onUpdateRegion"
				/>
			</q-form>

			<SubLoading :show="loading" />
		</template>
	</VlMap>
</template>

<script lang="ts" setup>
	import { ref } from 'vue';

	import { GeoDataEnum } from '@/models/enum/geoEnum';

	const loading = ref(false);
	const country = ref<string>(GeoDataEnum.COUNTRYCODE_OF_TAIWAN);
	const region = ref<string | null>(null);

	const mapRef = ref();

	/**
	 * 更新國家
	 */
	const onUpdateCountry = (val: string) => {
		country.value = val;
		// 調整地圖縮放
		mapRef.value.updateZoom(5);
	};

	/**
	 * 更新地區
	 */
	const onUpdateRegion = (val: string | undefined) => {
		region.value = val || null;
		// 調整地圖縮放
		if (val) {
			mapRef.value.updateZoom(8);
		}
	};
</script>

<style lang="scss" scoped></style>
