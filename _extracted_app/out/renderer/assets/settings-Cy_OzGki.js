import { A as defineComponent, C as createCommentVNode, Nt as normalizeClass, O as createVNode, W as onMounted, b as computed, jt as unref, ot as watch, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { s as page_header_default } from "./widgets-3W1yaz7i.js";
import { n as RouterView, o as useRoute } from "./vue-router-CDAOT5pG.js";
import { d as isStageTamagotchi } from "./src-BZC-xhvt.js";
import { n as useTheme } from "./src-B9AWYGn3.js";
import "./components-BbB614h0.js";
import { n as useThemeColor, r as HeaderLink_default, t as themeColorFromValue } from "./theme-color-DxXB_A9t.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
//#region ../../packages/stage-layouts/src/layouts/settings.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	style: {
		paddingBottom: "env(safe-area-inset-bottom, 0px)",
		paddingTop: "env(safe-area-inset-top, 0px)",
		paddingRight: "env(safe-area-inset-right, 0px)",
		paddingLeft: "env(safe-area-inset-left, 0px)"
	},
	class: /* @__PURE__ */ normalizeClass(["h-full w-full", "flex flex-col"])
};
var _hoisted_2 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"px-0 py-1 hidden sm:block",
		"md:px-3 md:py-3",
		"w-full gap-2",
		"bg-$bg-color"
	])
};
var _hoisted_3 = {
	id: "settings-scroll-container",
	class: /* @__PURE__ */ normalizeClass([
		"relative",
		"min-h-0",
		"flex-1",
		"overflow-y-auto",
		"scrollbar-none"
	])
};
//#endregion
//#region ../../packages/stage-layouts/src/layouts/settings.vue
var settings_default = /* @__PURE__ */ defineComponent({
	__name: "settings",
	setup(__props) {
		const route = useRoute();
		const { isDark: dark } = useTheme();
		const { t } = useI18n();
		const providersStore = useProvidersStore();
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
		const { updateThemeColor } = useThemeColor(themeColorFromValue({
			light: "rgb(255 255 255)",
			dark: "rgb(18 18 18)"
		}));
		watch(dark, () => updateThemeColor(), { immediate: true });
		watch(route, () => updateThemeColor(), { immediate: true });
		onMounted(() => updateThemeColor());
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [!unref(isStageTamagotchi)() ? (openBlock(), createElementBlock("div", _hoisted_2, [createVNode(HeaderLink_default)])) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass([
				"px-3 py-0 2xl:max-w-screen-2xl md:py-0 xl:px-4",
				unref(isStageTamagotchi)() ? "sm:max-h-[calc(100%)] max-h-[calc(100%)]" : "sm:max-h-[calc(100%-56px)] max-h-[calc(100%-40px)]",
				"mx-auto flex min-h-0 w-full flex-1 flex-col"
			]) }, [createVNode(unref(page_header_default), {
				title: routeHeaderMetadata.value?.title || "",
				subtitle: routeHeaderMetadata.value?.subtitle,
				"disable-back-button": routeMeta.value.disableBackButton || unref(isStageTamagotchi)() && unref(route).path === "/settings"
			}, null, 8, [
				"title",
				"subtitle",
				"disable-back-button"
			]), createBaseVNode("div", _hoisted_3, [createVNode(unref(RouterView))])], 2)]);
		};
	}
});
//#endregion
export { settings_default as default };
