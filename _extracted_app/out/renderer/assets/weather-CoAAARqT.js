import { A as defineComponent, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, X as renderSlot, b as computed, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#endregion
//#region src/renderer/widgets/weather/components/Skeleton.vue
var Skeleton_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "Skeleton",
	props: { animation: { default: "pulse" } },
	setup(__props) {
		const props = __props;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass(["skeleton", props.animation !== "none" ? `skeleton-${props.animation}` : ""]),
				bg: "neutral-200 dark:neutral-800",
				overflow: "hidden"
			}, [renderSlot(_ctx.$slots, "default", {}, void 0, true)], 2);
		};
	}
}), [["__scopeId", "data-v-f08fe607"]]);
//#endregion
//#region src/renderer/widgets/weather/components/Weather.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass([
	"relative",
	"h-full",
	"w-full",
	"font-sans"
]) };
var _hoisted_2 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"relative",
		"flex",
		"h-full",
		"flex-col",
		"justify-between",
		"gap-3",
		"overflow-x-hidden overflow-y-scroll scrollbar-none",
		"p-3",
		"rounded-2xl",
		"bg-gradient-to-br",
		"from-neutral-950/65",
		"via-neutral-900/65",
		"to-neutral-800/65",
		"text-white"
	])
};
var _hoisted_3 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"relative",
		"z-1",
		"flex",
		"h-full",
		"flex-col",
		"justify-between",
		"gap-4"
	])
};
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-center"
]) };
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"items-center",
	"gap-2"
]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass([
	"text-[4rem]",
	"font-semibold",
	"leading-none"
]) };
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass(["text-lg", "text-white/85"]) };
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "text-white/55"]) };
var _hoisted_9 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"grid-cols-3",
	"gap-3",
	"text-white/80"
]) };
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"items-center",
	"gap-1"
]) };
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "font-semibold"]) };
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"items-center",
	"gap-1"
]) };
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "font-semibold"]) };
var _hoisted_14 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"items-center",
	"gap-1"
]) };
var _hoisted_15 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "font-semibold"]) };
var _hoisted_16 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"relative",
		"z-1",
		"flex",
		"flex-1",
		"flex-col",
		"gap-3"
	])
};
var _hoisted_17 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-start",
	"justify-between",
	"gap-4",
	"flex-1",
	"p-2"
]) };
var _hoisted_18 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"items-end",
	"gap-2"
]) };
var _hoisted_19 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"tracking-wide",
	"text-white/80"
]) };
var _hoisted_20 = { class: /* @__PURE__ */ normalizeClass([
	"text-[3.5rem]",
	"font-semibold",
	"leading-none"
]) };
var _hoisted_21 = { class: /* @__PURE__ */ normalizeClass(["text-xs", "text-white/60"]) };
var _hoisted_22 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"grid-cols-3",
	"gap-2",
	"text-white/80",
	"flex-shrink-0",
	"pb-4"
]) };
var _hoisted_23 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"items-center",
	"gap-1"
]) };
var _hoisted_24 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "font-semibold"]) };
var _hoisted_25 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"items-center",
	"gap-1"
]) };
var _hoisted_26 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "font-semibold"]) };
var _hoisted_27 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"items-center",
	"gap-1"
]) };
var _hoisted_28 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "font-semibold"]) };
var Weather_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "Weather",
	props: {
		propsLoading: {
			type: Boolean,
			default: false
		},
		city: {},
		temperature: {},
		condition: {},
		icon: {},
		conditionCode: {},
		isNight: {
			type: Boolean,
			default: false
		},
		effect: {},
		size: {},
		high: {},
		low: {},
		feelsLike: {},
		humidity: {},
		wind: {},
		precipitation: {}
	},
	setup(__props) {
		const props = __props;
		const weatherIconMap = {
			"clear-day": {
				icon: "i-iconify-meteocons:clear-day-fill",
				effect: "none",
				nightKey: "clear-night"
			},
			"clear-night": {
				icon: "i-iconify-meteocons:clear-night-fill",
				effect: "none"
			},
			"partly-cloudy-day": {
				icon: "i-iconify-meteocons:partly-cloudy-day-fill",
				effect: "cloudy",
				nightKey: "partly-cloudy-night"
			},
			"partly-cloudy-night": {
				icon: "i-iconify-meteocons:partly-cloudy-night-fill",
				effect: "cloudy"
			},
			"cloudy": {
				icon: "i-iconify-meteocons:cloudy-fill",
				effect: "cloudy"
			},
			"overcast": {
				icon: "i-iconify-meteocons:overcast-fill",
				effect: "cloudy"
			},
			"rain": {
				icon: "i-iconify-meteocons:rain-fill",
				effect: "rain"
			},
			"drizzle": {
				icon: "i-iconify-meteocons:drizzle-fill",
				effect: "rain"
			},
			"extreme-rain": {
				icon: "i-iconify-meteocons:extreme-rain-fill",
				effect: "rain"
			},
			"thunderstorm": {
				icon: "i-iconify-meteocons:thunderstorms-fill",
				effect: "thunder"
			},
			"snow": {
				icon: "i-iconify-meteocons:snow-fill",
				effect: "snow"
			},
			"extreme-snow": {
				icon: "i-iconify-meteocons:extreme-snow-fill",
				effect: "snow"
			},
			"sleet": {
				icon: "i-iconify-meteocons:sleet-fill",
				effect: "snow"
			},
			"hail": {
				icon: "i-iconify-meteocons:hail-fill",
				effect: "snow"
			},
			"fog": {
				icon: "i-iconify-meteocons:fog-fill",
				effect: "fog"
			},
			"mist": {
				icon: "i-iconify-meteocons:mist-fill",
				effect: "fog"
			},
			"haze": {
				icon: "i-iconify-meteocons:haze-fill",
				effect: "fog"
			},
			"dust": {
				icon: "i-iconify-meteocons:dust-fill",
				effect: "fog"
			},
			"smoke": {
				icon: "i-iconify-meteocons:smoke-fill",
				effect: "fog"
			},
			"wind": {
				icon: "i-iconify-meteocons:wind-fill",
				effect: "cloudy"
			},
			"tornado": {
				icon: "i-iconify-meteocons:tornado-fill",
				effect: "thunder"
			},
			"hurricane": {
				icon: "i-iconify-meteocons:hurricane-fill",
				effect: "thunder"
			}
		};
		const normalizedCondition = computed(() => (props.condition ?? "").toLowerCase().trim());
		const normalizedCode = computed(() => (props.conditionCode ?? "").toLowerCase().trim());
		const isLarge = computed(() => props.size === "l");
		const conditionMappings = [
			{
				keywords: [
					"thunder",
					"storm",
					"lightning"
				],
				key: "thunderstorm"
			},
			{
				keywords: [
					"hurricane",
					"typhoon",
					"cyclone"
				],
				key: "hurricane"
			},
			{
				keywords: ["tornado"],
				key: "tornado"
			},
			{
				keywords: ["hail"],
				key: "hail"
			},
			{
				keywords: ["sleet", "ice"],
				key: "sleet"
			},
			{
				keywords: [
					"snow",
					"blizzard",
					"flurries"
				],
				key: "snow"
			},
			{
				keywords: [
					"extreme rain",
					"heavy rain",
					"downpour"
				],
				key: "extreme-rain"
			},
			{
				keywords: ["rain", "shower"],
				key: "rain"
			},
			{
				keywords: ["drizzle", "sprinkle"],
				key: "drizzle"
			},
			{
				keywords: ["fog"],
				key: "fog"
			},
			{
				keywords: ["mist"],
				key: "mist"
			},
			{
				keywords: ["haze"],
				key: "haze"
			},
			{
				keywords: ["dust", "sand"],
				key: "dust"
			},
			{
				keywords: ["smoke"],
				key: "smoke"
			},
			{
				keywords: ["overcast"],
				key: "overcast"
			},
			{
				keywords: ["cloud"],
				key: "cloudy"
			},
			{
				keywords: [
					"partly",
					"mostly",
					"scattered"
				],
				key: "partly-cloudy-day"
			},
			{
				keywords: [
					"wind",
					"breezy",
					"gust"
				],
				key: "wind"
			},
			{
				keywords: [
					"clear",
					"sun",
					"fair"
				],
				key: "clear-day"
			}
		];
		function isWeatherIconKey(input) {
			return input in weatherIconMap;
		}
		const resolvedIconKey = computed(() => {
			if (props.icon) return props.icon;
			const direct = normalizedCode.value;
			if (direct && isWeatherIconKey(direct)) return direct;
			const match = conditionMappings.find(({ keywords }) => keywords.some((keyword) => normalizedCondition.value.includes(keyword)));
			const fallback = props.isNight ? "clear-night" : "clear-day";
			const baseKey = match?.key ?? fallback;
			const config = weatherIconMap[baseKey];
			if (props.isNight && config.nightKey) return config.nightKey;
			return baseKey;
		});
		const resolvedIconClass = computed(() => weatherIconMap[resolvedIconKey.value].icon);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [props.propsLoading ? (openBlock(), createBlock(Skeleton_default, {
				key: 0,
				class: normalizeClass([
					"grid",
					"grid-cols-4",
					"grid-rows-3",
					"max-h-35",
					"gap-2",
					"rounded-2xl",
					"py-2",
					"pl-3",
					"pr-1"
				])
			}, {
				default: withCtx(() => [
					createVNode(Skeleton_default, {
						animation: "wave",
						class: normalizeClass([
							"col-span-3",
							"h-[1lh]",
							"w-20%",
							"rounded-2xl"
						])
					}),
					_cache[0] || (_cache[0] = createBaseVNode("div", { class: normalizeClass([
						"col-span-1",
						"row-span-2",
						"h-20",
						"w-20",
						"justify-self-end"
					]) }, null, -1)),
					createVNode(Skeleton_default, {
						animation: "wave",
						class: normalizeClass([
							"col-span-2",
							"row-span-2",
							"h-full",
							"w-20%",
							"inline-flex",
							"items-end",
							"rounded-2xl",
							"text-gray-600",
							"font-thin",
							"dark:text-gray-300"
						])
					}),
					createVNode(Skeleton_default, {
						animation: "wave",
						class: normalizeClass([
							"col-span-2",
							"row-span-1",
							"h-full",
							"w-20%",
							"inline-flex",
							"items-end",
							"justify-self-end",
							"rounded-2xl",
							"pr-4",
							"text-gray-500",
							"dark:text-gray-400"
						])
					})
				]),
				_: 1
			})) : (openBlock(), createElementBlock("div", _hoisted_2, [_cache[15] || (_cache[15] = createBaseVNode("div", {
				"aria-hidden": "true",
				class: normalizeClass([
					"pointer-events-none",
					"absolute",
					"-right-8",
					"-top-10",
					"size-32",
					"rounded-full",
					"bg-gradient-to-br",
					"from-white/30",
					"via-white/5",
					"to-transparent",
					"blur-xl"
				])
			}, null, -1)), isLarge.value ? (openBlock(), createElementBlock("div", _hoisted_3, [
				createBaseVNode("div", _hoisted_4, [createBaseVNode("div", {
					"aria-hidden": "true",
					class: normalizeClass([
						"text-[6rem]",
						"leading-none",
						"text-white/95",
						"drop-shadow-[0_12px_30px_rgba(0,0,0,0.55)]",
						resolvedIconClass.value
					])
				}, null, 2)]),
				createBaseVNode("div", _hoisted_5, [
					createBaseVNode("div", _hoisted_6, toDisplayString(props.temperature ?? "--"), 1),
					createBaseVNode("div", _hoisted_7, toDisplayString(props.condition ?? "—"), 1),
					createBaseVNode("div", _hoisted_8, toDisplayString(props.city ?? "Unknown"), 1)
				]),
				_cache[7] || (_cache[7] = createBaseVNode("div", { class: normalizeClass([
					"h-px",
					"w-full",
					"bg-white/10"
				]) }, null, -1)),
				createBaseVNode("div", _hoisted_9, [
					createBaseVNode("div", _hoisted_10, [
						_cache[1] || (_cache[1] = createBaseVNode("div", { class: normalizeClass([
							"text-4xl",
							"leading-none",
							"i-iconify-meteocons:wind-fill-static"
						]) }, null, -1)),
						createBaseVNode("div", _hoisted_11, toDisplayString(props.wind ?? "--"), 1),
						_cache[2] || (_cache[2] = createBaseVNode("div", { class: normalizeClass(["text-xs", "text-white/60"]) }, " Wind ", -1))
					]),
					createBaseVNode("div", _hoisted_12, [
						_cache[3] || (_cache[3] = createBaseVNode("div", { class: normalizeClass([
							"text-4xl",
							"leading-none",
							"i-iconify-meteocons:raindrops-fill-static"
						]) }, null, -1)),
						createBaseVNode("div", _hoisted_13, toDisplayString(props.precipitation ?? "--"), 1),
						_cache[4] || (_cache[4] = createBaseVNode("div", { class: normalizeClass(["text-xs", "text-white/60"]) }, " Chance of rain ", -1))
					]),
					createBaseVNode("div", _hoisted_14, [
						_cache[5] || (_cache[5] = createBaseVNode("div", { class: normalizeClass([
							"text-4xl",
							"leading-none",
							"i-iconify-meteocons:humidity-fill-static"
						]) }, null, -1)),
						createBaseVNode("div", _hoisted_15, toDisplayString(props.humidity ?? "--"), 1),
						_cache[6] || (_cache[6] = createBaseVNode("div", { class: normalizeClass(["text-xs", "text-white/60"]) }, " Humidity ", -1))
					])
				])
			])) : (openBlock(), createElementBlock("div", _hoisted_16, [
				createBaseVNode("div", _hoisted_17, [createBaseVNode("div", {
					"aria-hidden": "true",
					class: normalizeClass([
						"size-40 scale-120",
						"leading-none",
						"text-white/90",
						"drop-shadow-[0_10px_22px_rgba(0,0,0,0.5)]",
						resolvedIconClass.value
					])
				}, null, 2), createBaseVNode("div", _hoisted_18, [
					createBaseVNode("div", _hoisted_19, toDisplayString(props.condition ?? "—"), 1),
					createBaseVNode("div", _hoisted_20, toDisplayString(props.temperature ?? "--"), 1),
					createBaseVNode("div", _hoisted_21, toDisplayString(props.city ?? "Unknown"), 1)
				])]),
				_cache[14] || (_cache[14] = createBaseVNode("div", { class: normalizeClass([
					"h-px",
					"w-full",
					"bg-white/10"
				]) }, null, -1)),
				createBaseVNode("div", _hoisted_22, [
					createBaseVNode("div", _hoisted_23, [
						_cache[8] || (_cache[8] = createBaseVNode("div", { class: normalizeClass([
							"text-4xl scale-120",
							"leading-none",
							"i-iconify-meteocons:wind-fill-static"
						]) }, null, -1)),
						createBaseVNode("div", _hoisted_24, toDisplayString(props.wind ?? "--"), 1),
						_cache[9] || (_cache[9] = createBaseVNode("div", { class: normalizeClass(["text-xs", "text-white/60"]) }, " Wind ", -1))
					]),
					createBaseVNode("div", _hoisted_25, [
						_cache[10] || (_cache[10] = createBaseVNode("div", { class: normalizeClass([
							"text-4xl scale-120",
							"leading-none",
							"i-iconify-meteocons:raindrops-fill-static"
						]) }, null, -1)),
						createBaseVNode("div", _hoisted_26, toDisplayString(props.precipitation ?? "--"), 1),
						_cache[11] || (_cache[11] = createBaseVNode("div", { class: normalizeClass(["text-xs", "text-white/60"]) }, " Chance of rain ", -1))
					]),
					createBaseVNode("div", _hoisted_27, [
						_cache[12] || (_cache[12] = createBaseVNode("div", { class: normalizeClass([
							"text-4xl scale-120",
							"leading-none",
							"i-iconify-meteocons:humidity-fill-static"
						]) }, null, -1)),
						createBaseVNode("div", _hoisted_28, toDisplayString(props.humidity ?? "--"), 1),
						_cache[13] || (_cache[13] = createBaseVNode("div", { class: normalizeClass(["text-xs", "text-white/60"]) }, " Humidity ", -1))
					])
				])
			]))]))]);
		};
	}
});
//#endregion
//#region src/renderer/widgets/weather/components/Weather.vue
if (typeof route_block_default === "function") route_block_default(Weather_vue_vue_type_script_setup_true_lang_default);
var Weather_default = Weather_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { Weather_default as Weather };
