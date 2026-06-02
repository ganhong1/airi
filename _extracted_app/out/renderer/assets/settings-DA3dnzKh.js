import { A as defineComponent, Ft as normalizeStyle, Q as resolveDirective, S as createBlock, St as ref, Y as renderList, b as computed, dt as withDirectives, h as Fragment, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { s as useRouter } from "./vue-router-CDAOT5pG.js";
import { G as icon_item_default } from "./components-BbB614h0.js";
import { t as useSettings } from "./settings-CiQYUc5J.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/settings/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	flex: "~ col gap-4",
	"font-normal": ""
};
var _hoisted_2 = {
	flex: "~ col gap-4",
	"pb-12": ""
};
var _hoisted_3 = {
	text: "neutral-200/50 dark:neutral-600/20",
	"pointer-events-none": "",
	fixed: "",
	top: "[calc(100dvh-12rem)]",
	"bottom-0": "",
	"right--10": "",
	"z--1": "",
	initial: {
		scale: .9,
		opacity: 0,
		rotate: 180
	},
	enter: {
		scale: 1,
		opacity: 1,
		rotate: 0
	},
	duration: 500,
	"size-60": "",
	flex: "",
	"items-center": "",
	"justify-center": ""
};
var _hoisted_4 = {
	text: "60",
	"i-solar:settings-bold-duotone": ""
};
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const router = useRouter();
		const resolveAnimation = ref();
		const { t } = useI18n();
		const settingsStore = useSettings();
		const removeBeforeEach = router.beforeEach(async (_, __, next) => {
			if (!settingsStore.usePageSpecificTransitions || settingsStore.disableTransitions) {
				next();
				return;
			}
			await new Promise((resolve) => {
				resolveAnimation.value = resolve;
			});
			removeBeforeEach();
			next();
		});
		const settings = computed(() => {
			return router.getRoutes().filter((route) => route.meta?.settingsEntry).sort((a, b) => Number(a.meta?.order ?? 0) - Number(b.meta?.order ?? 0)).map((route) => ({
				title: route.meta?.titleKey ? t(route.meta.titleKey) : route.meta?.title ?? "",
				description: route.meta?.descriptionKey ? t(route.meta.descriptionKey) : route.meta?.description || "",
				icon: route.meta?.icon ?? "",
				to: route.path
			}));
		});
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock("div", _hoisted_1, [
				_cache[0] || (_cache[0] = createBaseVNode("div", null, null, -1)),
				createBaseVNode("div", _hoisted_2, [(openBlock(true), createElementBlock(Fragment, null, renderList(settings.value, (setting, index) => {
					return withDirectives((openBlock(), createBlock(unref(icon_item_default), {
						key: setting.to,
						initial: {
							opacity: 0,
							y: 10
						},
						enter: {
							opacity: 1,
							y: 0
						},
						duration: 250,
						style: normalizeStyle({ transitionDelay: `${index * 50}ms` }),
						title: setting.title,
						description: setting.description,
						icon: setting.icon,
						to: setting.to
					}, null, 8, [
						"style",
						"title",
						"description",
						"icon",
						"to"
					])), [[_directive_motion]]);
				}), 128))]),
				withDirectives((openBlock(), createElementBlock("div", _hoisted_3, [withDirectives(createBaseVNode("div", _hoisted_4, null, 512), [[_directive_motion]])])), [[_directive_motion]])
			]);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var settings_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { settings_default as default };
