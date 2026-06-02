import { A as defineComponent, It as toDisplayString, Q as resolveDirective, S as createBlock, Y as renderList, _t as isRef, b as computed, dt as withDirectives, h as Fragment, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { s as useRouter } from "./vue-router-CDAOT5pG.js";
import { H as radio_card_simple_default } from "./components-BbB614h0.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { n as useArtistryStore } from "./artistry-D_ZvS45w.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/modules/artistry.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "flex flex-col gap-6" };
var _hoisted_2 = { class: "h-fit w-full flex flex-col gap-4 rounded-xl bg-neutral-100 p-4 dark:bg-[rgba(0,0,0,0.3)]" };
var _hoisted_3 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-400" };
var _hoisted_4 = { class: "text-neutral-400 dark:text-neutral-500" };
var _hoisted_5 = { class: "max-w-full" };
var _hoisted_6 = {
	class: "min-w-0 flex flex-row gap-4 overflow-x-auto scroll-smooth pb-2",
	style: { "scrollbar-width": "none" },
	role: "radiogroup"
};
var _hoisted_7 = {
	class: "pointer-events-none fixed bottom-0 right-[-1.25rem] top-[calc(100dvh-15rem)] z-[-1] size-60 flex items-center justify-center text-neutral-200/50 dark:text-neutral-600/20",
	initial: {
		scale: .9,
		opacity: 0,
		x: 20
	},
	enter: {
		scale: 1,
		opacity: 1,
		x: 0
	},
	duration: 500
};
var artistry_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "artistry",
	setup(__props) {
		const router = useRouter();
		const { t } = useI18n();
		const { globalProvider } = storeToRefs(useArtistryStore());
		const availableProviders = computed(() => [
			{
				id: "none",
				name: t("settings.pages.modules.artistry.providers.none.name"),
				description: t("settings.pages.modules.artistry.providers.none.description"),
				icon: "i-solar:forbidden-circle-bold-duotone",
				configRoute: "/settings/modules/artistry"
			},
			{
				id: "comfyui",
				name: t("settings.pages.modules.artistry.providers.comfyui.name"),
				description: t("settings.pages.modules.artistry.providers.comfyui.description"),
				icon: "i-solar:monitor-camera-bold-duotone",
				configRoute: "/settings/providers/artistry/comfyui"
			},
			{
				id: "replicate",
				name: t("settings.pages.modules.artistry.providers.replicate.name"),
				description: t("settings.pages.modules.artistry.providers.replicate.description"),
				icon: "i-solar:cloud-upload-bold-duotone",
				configRoute: "/settings/providers/artistry/replicate"
			},
			{
				id: "nanobanana",
				name: t("settings.pages.modules.artistry.providers.nanobanana.name"),
				description: t("settings.pages.modules.artistry.providers.nanobanana.description"),
				icon: "i-solar:gallery-round-bold-duotone",
				configRoute: "/settings/providers/artistry/nanobanana"
			}
		]);
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_3, toDisplayString(unref(t)("settings.pages.modules.artistry.page.title")), 1), createBaseVNode("div", _hoisted_4, toDisplayString(unref(t)("settings.pages.modules.artistry.page.description")), 1)]), createBaseVNode("div", _hoisted_5, [createBaseVNode("fieldset", _hoisted_6, [(openBlock(true), createElementBlock(Fragment, null, renderList(availableProviders.value, (provider) => {
				return openBlock(), createBlock(unref(radio_card_simple_default), {
					id: provider.id,
					key: provider.id,
					modelValue: unref(globalProvider),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(globalProvider) ? globalProvider.value = $event : null),
					name: "artistry-provider",
					value: provider.id,
					title: provider.name,
					description: provider.description,
					onClick: ($event) => unref(router).push(provider.configRoute)
				}, null, 8, [
					"id",
					"modelValue",
					"value",
					"title",
					"description",
					"onClick"
				]);
			}), 128))])])])]), withDirectives((openBlock(), createElementBlock("div", _hoisted_7, [..._cache[1] || (_cache[1] = [createBaseVNode("div", { class: "i-solar:gallery-bold-duotone text-[60px]" }, null, -1)])])), [[_directive_motion]])], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/modules/artistry.vue
if (typeof route_block_default === "function") route_block_default(artistry_vue_vue_type_script_setup_true_lang_default);
var artistry_default = artistry_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { artistry_default as default };
