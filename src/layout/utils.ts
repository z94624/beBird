import { QSelectOption } from 'quasar';

/**
 * 地圖選單列表
 */
export const menuList: {
	name: string;
	icon?: string;
	separator?: boolean;
	to?: string;
}[] = [
	{
		name: 'rareBirds',
		icon: 'o_campaign',
		to: '/rare-birds-map',
	},
	// {
	// 	name: 'birdWatching',
	// 	icon: 'o_group',
	// 	to: '/bird-watching-map',
	// },
	// {
	// 	name: 'birdDistribution',
	// 	icon: 'o_flutter_dash',
	// 	to: '/bird-distribution-map',
	// },
	// {
	// 	name: 'birdComposition',
	// 	icon: 'o_location_on',
	// 	to: '/bird-composition-map',
	// },
	// {
	// 	name: 'routineRoute',
	// 	icon: 'o_route',
	// 	to: '/routine-route-map',
	// },
	{
		name: 'contactUs',
		icon: 'o_alternate_email',
		to: '/contact-us',
	},
	{
		name: 'attributions',
		icon: 'o_hub',
		to: '/attributions',
		separator: true,
	},
];

/**
 * 版本資訊列表
 */
export const versionList: {
	version: string; // 版本號
	releaseDate: string; // 發佈日期
	features?: string[]; // 新功能；feat
	fixes?: string[]; // 修正；fix
	changes?: string[]; // 變更；change
	perfs?: string[]; // 優化；perf
}[] = [
	{
		version: '1.2.8',
		releaseDate: '2026/12/03',
		fixes: [
			'Fixed an issue where the daily visitor count (todayNumber) occasionally reset unexpectedly due to client timezone differences, missing dayjs custom parse format, and day-of-month-only date comparisons.',
			'Fixed concurrent update race conditions and stale overwrites on todayNumber and totalNumber by migrating to Firebase Realtime Database runTransaction() with .info/serverTimeOffset synchronization.',
			'Restored and fixed the daily visitorSignIn cookie (expiring at the next Asia/Taipei midnight) so each visitor is counted once per day.',
		],
		perfs: [
			'Standardized all visitor statistics timestamps and daily reset boundaries to Asia/Taipei (UTC+8).',
			'Decoupled visit recording from VisitorsBillboard mounting and moved it to App.vue via useVisitorsStatisticsStore().recordVisit(), ensuring both desktop and mobile visitors are counted accurately on page load.',
		],
	},
	{
		version: '1.2.7',
		releaseDate: '2026/11/09',
		features: [
			'Added a checklist button next to the navigation button in the map marker popup, providing direct access to the eBird checklist.',
			'Displayed checklist-level comments at the top of the checklist detail card.',
			'Added per-species observation notes in the checklist: a chat bubble icon appears beside species that have comments, clicking it smoothly expands the note inline; notable species with comments are auto-expanded by default.',
		],
		fixes: [
			'Fixed a layout overflow issue in the map marker popup where content (location, species name, buttons, and remarks) occasionally overflowed and lost right-side padding, caused by flex min-content conflicts between the popup container width and long bird names or labels.',
		],
	},
	{
		version: '1.2.6',
		releaseDate: '2026/09/16',
		features: [
			'Enhanced map markers with dynamic hue and lightness: distinct hues correspond to bird families (familyCode) for intuitive classification, while lightness dynamically fades from deep to light based on observation recency (obsDt).',
			'Synchronized DaysBackSlider visual design with marker freshness, featuring a left-to-right (light to deep) gradient track and real-time color-reactive slider thumb and label.',
		],
	},
	{
		version: '1.2.5',
		releaseDate: '2026/09/10',
		fixes: ['Patched API key to CARTO, a tile provider of Leaflet.'],
	},
	{
		version: '1.2.4',
		releaseDate: '2026/08/20',
		features: [
			'Added dynamic interaction hints that fade in during map panning to guide users on reverse geocoding controls.',
		],
		changes: [
			'Updated reverse geocoding trigger from single click to contextmenu (right-click on desktop and long-press on mobile) for more precise point selection.',
		],
	},
	{
		version: '1.2.3',
		releaseDate: '2026/07/28',
		features: [
			'Added support for multiple languages in addition to Traditional Chinese (French, Spanish, German, Japanese, and Modern Standard Arabic).',
		],
	},
	{
		version: '1.2.2',
		releaseDate: '2026/05/26',
		features: [
			'Implemented interactive reverse geocoding on the map, allowing users to retrieve address details by clicking on specific locations.',
		],
	},
	{
		version: '1.2.1',
		releaseDate: '2026/04/17',
		features: [
			'Added "Press back again to exit the system" prompt when user tries to exit the website by pressing the back button on mobile device(only for Android system).',
			'Dynamic change of the browser tab title according to the current page.',
			'Added a new tab named "Attributions", which contains the attributions of the website.',
		],
	},
	{
		version: '1.1.10',
		releaseDate: '2026/02/01',
		fixes: [
			'Fix the map layer at the condition that user switches the mode of dark/light theme not at the map page.',
		],
		changes: [
			'Update the theme color of the PWA to match the new website color scheme.',
			'Change the Visitors Statistics display style which is more minimalist than the previous one.(FlipNumber → NumberFlow)',
		],
	},
	{
		version: '1.1.9',
		releaseDate: '2026/01/15',
		features: ['Added support for dark/light mode toggle.'],
		changes: [
			'All the weather GIFs are replaced with static PNG icons.',
			'The color palette of the website is adjusted for better visual experience.',
		],
		perfs: ['Layout of the location shown in the detail dialog of rare-bird spot is adjusted.'],
	},
	{
		version: '1.1.8',
		releaseDate: '2025/10/18',
		changes: ['Redesign a new logo for the website.'],
	},
	{
		version: '1.1.7',
		releaseDate: '2025/08/23',
		features: [
			'Website text size can be adjusted by switching the options of the text size button.',
		],
		perfs: [
			'Buttons in the share tab of the detail dialog of rare-bird spot now works with the website language.',
			'The loading mask are removed from where it will be shown on top of the map, so that user can use the map while loading.',
		],
	},
	{
		version: '1.1.6',
		releaseDate: '2025/04/27',
		features: [
			'Website internationalization (i18n) has implemented, and render a button for user to switch website language.',
		],
		changes: [
			'The weather information panel layout for mobile and for desktop are both adjusted.',
			'The locale of bird species information given by eBird is decided by the website language.',
		],
		perfs: [
			'It is not necessary to acquire duplicate species information, unless the website language is changed.',
		],
	},
	{
		version: '1.1.5',
		releaseDate: '2025/03/16',
		features: [
			'The weather information panel will be shown by clicking the weather button for desktop or the weather tab for mobile.',
		],
		changes: [
			'Use colorized version of weather icons.',
			'The time waiting for updating weather is changed from 2s to 3s.',
		],
	},
	{
		version: '1.1.4',
		releaseDate: '2025/02/15',
		fixes: [
			'For the rare-bird spot detail dialog, if the local common name is not available, the English common name will be displayed instead.',
		],
		perfs: [
			'For displaying markers on the map, we show them all at once when the number is small; otherwise, we show them as clusters.',
		],
	},
	{
		version: '1.1.3',
		releaseDate: '2025/01/20',
		features: [
			'A refresh button, that can re-search again immediately, is added below the search button.',
		],
		fixes: ['The weather button: the decision of day or night is fixed.'],
		changes: [
			'We temporarily close the portal to "Home" by clicking the Logo on the top left corner.',
		],
		perfs: ['BeBird remembers the latest search parameters, and uses them at your next visit.'],
	},
	{
		version: '1.1.2',
		releaseDate: '2025/01/04',
		features: [
			'A weather button that shows the real-time weather is added, and the weather data changes by the center location of the map.',
		],
		fixes: [
			'The destination that the navigation button in the rare-bird spot detail dialog leads to is fixed.',
		],
		changes: ['For mobile device, the width of the left drawer is increased.'],
	},
	{
		version: '1.1.1',
		releaseDate: '2024/10/30',
		features: ['We will see snow in Christmas season.'],
		changes: ['For mobile device, the logo is centered.'],
	},
	{
		version: '1.1.0',
		releaseDate: '2024/10/22',
		features: [
			'A new tab named "Contact Us", which contains social media of the website and contact information about the development team, is added.',
			'Add "Telegram" share option into the share tab of detail dialog of rare bird spot.',
		],
		changes: ['Update Twitter logo in the share tab of detail dialog of rare bird spot.'],
	},
	{
		version: '1.0.3',
		releaseDate: '2024/09/01',
		features: [
			'The visitors statistics shows the number of visitors of the day and the total number in history. For web, it is placed in navigation bar as tooltip button. For mobile device, it is placed in the left drawer.',
		],
		changes: [
			'For mobile device, the version button is moved into the left drawer.',
			'In search panel, the selected label of the slider that adjusts the amount of days before is placed on the top.',
		],
	},
	{
		version: '1.0.2',
		releaseDate: '2024/08/12',
		changes: [
			'For mobile device, the search panel is moved into the right drawer, and the menu is moved into the left drawer.',
			'New logo icon and logo text.',
		],
	},
	{
		version: '1.0.1',
		releaseDate: '2024/07/30',
		features: ['Convert the website to Progressive Web App(PWA).'],
		changes: ['For mobile device, the search panel on the map is full in width.'],
	},
	{
		version: '1.0.0',
		releaseDate: '2024/07/25',
		features: [
			'A button at the bottom-right of the map that helps user locate himself.',
			'A button at the bottom-left of the map that provides some map layers for user to choose.',
		],
	},
	{
		version: '0.9.2',
		releaseDate: '2024/07/21',
		perfs: [
			'Use the coordinates of the first record as the center of the map after every search.',
			'The zoom level of the map changes with the search values of country and region.',
		],
	},
	{
		version: '0.9.1',
		releaseDate: '2024/07/17',
		features: ['版本按鈕點擊可顯示更新細節'],
		fixes: ['剛進入地圖時，不以使用者地理座標為中心'],
		changes: [
			'分享稀有鳥訊息由 HTML 字串改為純文字',
			'「時間間隔(幾天以前)」搜尋參數預設值改為 5 天前',
		],
	},
	{
		version: '0.9.0',
		releaseDate: '2024/07/14',
		features: ['稀有鳥地圖(基本版)開放測試'],
	},
];
// 版本號選項
export const versionOptions: QSelectOption[] = versionList.map((vi) => ({
	label: vi.version,
	value: vi.version,
}));
