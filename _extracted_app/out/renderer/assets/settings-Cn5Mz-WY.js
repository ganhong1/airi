import { A as defineComponent, B as nextTick, Dt as toRef, O as createVNode, St as ref, b as computed, jt as unref, ot as watch, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { s as page_header_default } from "./widgets-3W1yaz7i.js";
import { n as RouterView, o as useRoute } from "./vue-router-CDAOT5pG.js";
import { d as isStageTamagotchi } from "./src-BZC-xhvt.js";
import "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as TitleBar_default } from "./TitleBar-BpoX10zG.js";
//#region src/renderer/composables/use-restore-scroll.ts
var scrollPositions = /* @__PURE__ */ new Map();
function useRestoreScroll(scrollContainer) {
	const route = useRoute();
	const scrollContainerRef = toRef(scrollContainer);
	watch(() => route.fullPath, async (newPath, oldPath) => {
		if (!scrollContainerRef.value) return;
		if (oldPath) scrollPositions.set(oldPath, scrollContainerRef.value.scrollTop);
		await nextTick();
		if (!scrollContainerRef.value) return;
		const savedPosition = scrollPositions.get(newPath) || 0;
		scrollContainerRef.value.scrollTop = savedPosition;
	});
	return { scrollContainer };
}
//#endregion
//#region src/renderer/layouts/settings.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	"h-full": "",
	"w-full": "",
	bg: "$bg-color",
	flex: "~ col"
};
var _hoisted_2 = {
	style: {
		paddingTop: `44px`,
		paddingBottom: "env(safe-area-inset-bottom, 0px)",
		paddingRight: "env(safe-area-inset-right, 0px)",
		paddingLeft: "env(safe-area-inset-left, 0px)"
	},
	"min-h-0": "",
	"flex-1": ""
};
var _hoisted_3 = {
	flex: "~ col",
	"mx-auto": "",
	"h-full": "",
	"max-w-screen-xl": ""
};
var _hoisted_4 = {
	"min-h-0": "",
	"flex-1": "",
	"px-4": ""
};
//#endregion
//#region src/renderer/layouts/settings.vue
var settings_default = /* @__PURE__ */ defineComponent({
	__name: "settings",
	setup(__props) {
		const route = useRoute();
		const { t } = useI18n();
		const providersStore = useProvidersStore();
		const scrollContainer = ref();
		useRestoreScroll(scrollContainer);
		const routeMeta = computed(() => route.meta);
		const providerTitle = computed(() => {
			if (!route.path.startsWith("/settings/providers/")) return void 0;
			const providerId = route.path.split("/").filter(Boolean)[3];
			if (!providerId) return void 0;
			try {
				return t(providersStore.getProviderMetadata(providerId).nameKey);
			} catch {
				return;
			}
		});
		const routeHeaderMetadata = computed(() => {
			const { titleKey, subtitleKey, title, subtitle } = routeMeta.value;
			const resolvedTitle = titleKey ? t(titleKey) : title;
			const resolvedSubtitle = subtitleKey ? t(subtitleKey) : subtitle;
			if (resolvedTitle || resolvedSubtitle) return {
				title: resolvedTitle,
				subtitle: resolvedSubtitle
			};
			if (providerTitle.value) return {
				title: providerTitle.value,
				subtitle: t("settings.title")
			};
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(TitleBar_default, {
				title: routeHeaderMetadata.value?.title ?? "",
				icon: "i-solar:settings-bold"
			}, null, 8, ["title"]), createBaseVNode("div", _hoisted_2, [createBaseVNode("div", {
				ref_key: "scrollContainer",
				ref: scrollContainer,
				relative: "",
				"h-full": "",
				"w-full": "",
				"overflow-y-auto": "",
				"scrollbar-none": ""
			}, [createBaseVNode("div", _hoisted_3, [createVNode(unref(page_header_default), {
				title: routeHeaderMetadata.value?.title ?? "",
				subtitle: routeHeaderMetadata.value?.subtitle ?? "",
				"disable-back-button": unref(isStageTamagotchi)() && unref(route).path === "/settings",
				"px-4": ""
			}, null, 8, [
				"title",
				"subtitle",
				"disable-back-button"
			]), createBaseVNode("div", _hoisted_4, [createVNode(unref(RouterView))])])], 512)])]);
		};
	}
});
//#endregion
export { settings_default as default };
