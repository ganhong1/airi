import { A as defineComponent, It as toDisplayString, O as createVNode, _t as isRef, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { C as field_input_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { n as useArtistryStore } from "./artistry-D_ZvS45w.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/artistry/replicate.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "flex flex-col gap-6" };
var _hoisted_2 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-400" };
var _hoisted_3 = { class: "text-neutral-400 dark:text-neutral-500" };
var _hoisted_4 = { class: "flex flex-col gap-4" };
var replicate_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "replicate",
	setup(__props) {
		const artistryStore = useArtistryStore();
		const { t } = useI18n();
		const { replicateApiKey, replicateDefaultModel, replicateAspectRatio, replicateInferenceSteps } = storeToRefs(artistryStore);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_2, toDisplayString(unref(t)("settings.pages.providers.provider.replicate.settings.heading")), 1), createBaseVNode("div", _hoisted_3, toDisplayString(unref(t)("settings.pages.providers.provider.replicate.settings.description")), 1)]), createBaseVNode("div", _hoisted_4, [
				createVNode(unref(field_input_default), {
					modelValue: unref(replicateApiKey),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(replicateApiKey) ? replicateApiKey.value = $event : null),
					label: unref(t)("settings.pages.providers.provider.replicate.settings.api_key.label"),
					description: unref(t)("settings.pages.providers.provider.replicate.settings.api_key.description"),
					placeholder: unref(t)("settings.pages.providers.provider.replicate.settings.api_key.placeholder"),
					type: "password"
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createVNode(unref(field_input_default), {
					modelValue: unref(replicateDefaultModel),
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(replicateDefaultModel) ? replicateDefaultModel.value = $event : null),
					label: unref(t)("settings.pages.providers.provider.replicate.settings.default_model.label"),
					description: unref(t)("settings.pages.providers.provider.replicate.settings.default_model.description"),
					placeholder: unref(t)("settings.pages.providers.provider.replicate.settings.default_model.placeholder")
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createVNode(unref(field_input_default), {
					modelValue: unref(replicateAspectRatio),
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(replicateAspectRatio) ? replicateAspectRatio.value = $event : null),
					label: unref(t)("settings.pages.providers.provider.replicate.settings.aspect_ratio.label"),
					description: unref(t)("settings.pages.providers.provider.replicate.settings.aspect_ratio.description"),
					placeholder: unref(t)("settings.pages.providers.provider.replicate.settings.aspect_ratio.placeholder")
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createVNode(unref(field_range_default), {
					modelValue: unref(replicateInferenceSteps),
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(replicateInferenceSteps) ? replicateInferenceSteps.value = $event : null),
					label: unref(t)("settings.pages.providers.provider.replicate.settings.inference_steps.label"),
					description: unref(t)("settings.pages.providers.provider.replicate.settings.inference_steps.description"),
					min: 1,
					max: 50,
					step: 1
				}, null, 8, [
					"modelValue",
					"label",
					"description"
				])
			])]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/artistry/replicate.vue
if (typeof route_block_default === "function") route_block_default(replicate_vue_vue_type_script_setup_true_lang_default);
var replicate_default = replicate_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { replicate_default as default };
