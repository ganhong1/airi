import { A as defineComponent, O as createVNode, S as createBlock, b as computed, jt as unref, q as openBlock, ut as withCtx } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { _ as provider_settings_container_default, g as provider_settings_layout_default, h as provider_validation_alerts_default, v as provider_basic_settings_default, y as provider_base_url_input_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useProviderValidation } from "./use-provider-validation-D9C7yDy1.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/chat/lm-studio.vue?vue&type=script&setup=true&lang.ts
var providerId = "lm-studio";
var lm_studio_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "lm-studio",
	setup(__props) {
		const { providers } = storeToRefs(useProvidersStore());
		const baseUrl = computed({
			get: () => providers.value[providerId]?.baseUrl || "",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].baseUrl = value;
			}
		});
		const { t, router, providerMetadata, isValidating, isValid, validationMessage, handleResetSettings, forceValid, hasManualValidators, isManualTesting, manualTestPassed, manualTestMessage, runManualTest } = useProviderValidation(providerId);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(provider_settings_layout_default), {
				"provider-name": unref(providerMetadata)?.localizedName,
				"provider-icon-color": unref(providerMetadata)?.iconColor,
				"on-back": () => unref(router).back()
			}, {
				default: withCtx(() => [createVNode(unref(provider_settings_container_default), null, {
					default: withCtx(() => [createVNode(unref(provider_basic_settings_default), {
						title: unref(t)("settings.pages.providers.common.section.basic.title"),
						description: unref(t)("settings.pages.providers.common.section.basic.description"),
						"on-reset": unref(handleResetSettings)
					}, {
						default: withCtx(() => [createVNode(unref(provider_base_url_input_default), {
							modelValue: baseUrl.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => baseUrl.value = $event),
							placeholder: "http://localhost:1234/v1/"
						}, null, 8, ["modelValue"])]),
						_: 1
					}, 8, [
						"title",
						"description",
						"on-reset"
					]), createVNode(unref(provider_validation_alerts_default), {
						"is-valid": unref(isValid),
						"is-validating": unref(isValidating),
						"validation-message": unref(validationMessage),
						"has-manual-validators": unref(hasManualValidators),
						"is-manual-testing": unref(isManualTesting),
						"manual-test-passed": unref(manualTestPassed),
						"manual-test-message": unref(manualTestMessage),
						"on-run-test": unref(runManualTest),
						"on-force-valid": unref(forceValid),
						"on-go-to-model-selection": () => unref(router).push("/settings/modules/consciousness")
					}, null, 8, [
						"is-valid",
						"is-validating",
						"validation-message",
						"has-manual-validators",
						"is-manual-testing",
						"manual-test-passed",
						"manual-test-message",
						"on-run-test",
						"on-force-valid",
						"on-go-to-model-selection"
					])]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"provider-name",
				"provider-icon-color",
				"on-back"
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/chat/lm-studio.vue
if (typeof route_block_default === "function") route_block_default(lm_studio_vue_vue_type_script_setup_true_lang_default);
var lm_studio_default = lm_studio_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { lm_studio_default as default };
