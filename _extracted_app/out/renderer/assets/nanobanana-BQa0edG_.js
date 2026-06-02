import { A as defineComponent, It as toDisplayString, O as createVNode, _t as isRef, b as computed, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { C as field_input_default, _ as field_select_default } from "./src-B9AWYGn3.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { n as useArtistryStore } from "./artistry-D_ZvS45w.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/artistry/nanobanana.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "flex flex-col gap-6" };
var _hoisted_2 = { class: "rounded-xl bg-amber-500/8 p-5 dark:bg-amber-500/12" };
var _hoisted_3 = { class: "mb-3 flex items-center gap-3" };
var _hoisted_4 = { class: "text-xl text-neutral-800 font-semibold dark:text-neutral-100" };
var _hoisted_5 = { class: "text-sm text-neutral-500 dark:text-neutral-400" };
var _hoisted_6 = { class: "flex flex-col gap-4" };
var nanobanana_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "nanobanana",
	setup(__props) {
		const artistryStore = useArtistryStore();
		const { t } = useI18n();
		const { nanobananaApiKey, nanobananaModel, nanobananaResolution } = storeToRefs(artistryStore);
		const modelOptions = computed(() => [
			{
				label: t("settings.pages.providers.provider.nanobanana.settings.model_options.nano_banana_2"),
				value: "gemini-3.1-flash-image-preview"
			},
			{
				label: t("settings.pages.providers.provider.nanobanana.settings.model_options.nano_banana_pro"),
				value: "gemini-3-pro-image-preview"
			},
			{
				label: t("settings.pages.providers.provider.nanobanana.settings.model_options.nano_banana"),
				value: "gemini-2.5-flash-image"
			}
		]);
		const resolutionOptions = computed(() => [
			{
				label: "1K",
				value: "1K"
			},
			{
				label: "2K",
				value: "2K"
			},
			{
				label: "4K",
				value: "4K"
			}
		]);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [_cache[3] || (_cache[3] = createBaseVNode("div", { class: "i-solar:gallery-round-bold-duotone text-3xl text-amber-500" }, null, -1)), createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_4, toDisplayString(unref(t)("settings.pages.providers.provider.nanobanana.settings.heading")), 1), createBaseVNode("p", _hoisted_5, toDisplayString(unref(t)("settings.pages.providers.provider.nanobanana.settings.description")), 1)])])]), createBaseVNode("div", _hoisted_6, [
				createVNode(unref(field_input_default), {
					modelValue: unref(nanobananaApiKey),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(nanobananaApiKey) ? nanobananaApiKey.value = $event : null),
					label: unref(t)("settings.pages.providers.provider.nanobanana.settings.api_key.label"),
					description: unref(t)("settings.pages.providers.provider.nanobanana.settings.api_key.description"),
					placeholder: unref(t)("settings.pages.providers.provider.nanobanana.settings.api_key.placeholder"),
					type: "password"
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createVNode(unref(field_select_default), {
					modelValue: unref(nanobananaModel),
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(nanobananaModel) ? nanobananaModel.value = $event : null),
					label: unref(t)("settings.pages.providers.provider.nanobanana.settings.preferred_model.label"),
					description: unref(t)("settings.pages.providers.provider.nanobanana.settings.preferred_model.description"),
					options: modelOptions.value
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"options"
				]),
				createVNode(unref(field_select_default), {
					modelValue: unref(nanobananaResolution),
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(nanobananaResolution) ? nanobananaResolution.value = $event : null),
					label: unref(t)("settings.pages.providers.provider.nanobanana.settings.default_resolution.label"),
					description: unref(t)("settings.pages.providers.provider.nanobanana.settings.default_resolution.description"),
					options: resolutionOptions.value
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"options"
				])
			])]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/artistry/nanobanana.vue
if (typeof route_block_default === "function") route_block_default(nanobanana_vue_vue_type_script_setup_true_lang_default);
var nanobanana_default = nanobanana_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { nanobanana_default as default };
