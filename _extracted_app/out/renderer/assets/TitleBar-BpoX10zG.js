import { A as defineComponent, It as toDisplayString, Nt as normalizeClass, St as ref, b as computed, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as computedAsync } from "./dist-BtQB_GF6.js";
//#region src/renderer/composables/runtime.ts
function useAppRuntime() {
	const isInitialized = ref(false);
	const platform = computedAsync(async () => {
		const res = "electron";
		if (!isInitialized.value) isInitialized.value = true;
		return res;
	}, "web");
	return {
		platform,
		isInitialized,
		isTauri: computed(() => {
			return platform.value !== "web";
		})
	};
}
//#endregion
//#region src/renderer/components/Window/TitleBar.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	flex: "",
	"drag-region": ""
};
var _hoisted_2 = {
	bg: "hover:neutral-200 hover:dark:neutral-800",
	transition: "all duration-200 ease-in-out",
	flex: "",
	"cursor-pointer": "",
	"select-none": "",
	"items-center": "",
	"gap-2": "",
	"rounded-md": "",
	"px-1.5": "",
	"py-0.5": ""
};
var _hoisted_3 = {
	"select-none": "",
	"whitespace-nowrap": "",
	"text-sm": ""
};
//#endregion
//#region src/renderer/components/Window/TitleBar.vue
var TitleBar_default = /* @__PURE__ */ defineComponent({
	__name: "TitleBar",
	props: {
		title: {},
		icon: {}
	},
	setup(__props) {
		const { platform } = useAppRuntime();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				bg: "neutral-100 dark:neutral-900",
				w: "100dvw",
				top: "0",
				fixed: "",
				"z-100": "",
				"w-full": "",
				"select-none": "",
				"py-2": "",
				"pr-4": "",
				"drag-region": "",
				class: normalizeClass([unref(platform) === "macos" ? "pl-20" : "pl-4"])
			}, [createBaseVNode("div", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [createBaseVNode("div", {
					class: normalizeClass(__props.icon),
					"select-none": "",
					text: "neutral-400 dark:neutral-500",
					"whitespace-nowrap": ""
				}, null, 2), createBaseVNode("div", null, [createBaseVNode("span", _hoisted_3, toDisplayString(__props.title), 1)])]),
				_cache[0] || (_cache[0] = createBaseVNode("div", {
					"w-full": "",
					"drag-region": ""
				}, null, -1)),
				_cache[1] || (_cache[1] = createBaseVNode("div", {
					bg: "hover:neutral-200 hover:dark:neutral-800",
					transition: "all duration-200 ease-in-out",
					flex: "",
					"cursor-pointer": "",
					"items-center": "",
					"gap-2": "",
					"rounded-md": "",
					"px-1.5": "",
					"py-0.5": ""
				}, [createBaseVNode("div", {
					"i-solar:info-circle-bold": "",
					text: "neutral-400 dark:neutral-500",
					"whitespace-nowrap": ""
				})], -1))
			])], 2);
		};
	}
});
//#endregion
export { TitleBar_default as t };
