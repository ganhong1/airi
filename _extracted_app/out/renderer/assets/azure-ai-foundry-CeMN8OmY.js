import { A as defineComponent, O as createVNode, S as createBlock, b as computed, jt as unref, q as openBlock, ut as withCtx } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { S as provider_account_id_input_default, _ as provider_settings_container_default, b as provider_api_key_input_default, g as provider_settings_layout_default, h as provider_validation_alerts_default, v as provider_basic_settings_default, x as provider_advanced_settings_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useProviderValidation } from "./use-provider-validation-D9C7yDy1.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/chat/azure-ai-foundry.vue?vue&type=script&setup=true&lang.ts
var providerId = "azure-ai-foundry";
var azure_ai_foundry_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "azure-ai-foundry",
	setup(__props) {
		const { providers } = storeToRefs(useProvidersStore());
		const apiKey = computed({
			get: () => providers.value[providerId]?.apiKey || "",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].apiKey = value;
			}
		});
		const resourceName = computed({
			get: () => providers.value[providerId]?.resourceName || "",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].resourceName = value;
			}
		});
		const apiVersion = computed({
			get: () => providers.value[providerId]?.apiVersion || "",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].apiVersion = value;
			}
		});
		const modelId = computed({
			get: () => providers.value[providerId]?.modelId || "",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].modelId = value;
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
					default: withCtx(() => [
						createVNode(unref(provider_basic_settings_default), {
							title: unref(t)("settings.pages.providers.common.section.basic.title"),
							description: unref(t)("settings.pages.providers.common.section.basic.description"),
							"on-reset": unref(handleResetSettings)
						}, {
							default: withCtx(() => [
								createVNode(unref(provider_api_key_input_default), {
									modelValue: apiKey.value,
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => apiKey.value = $event),
									"provider-name": unref(providerMetadata)?.localizedName,
									placeholder: "...",
									required: ""
								}, null, 8, ["modelValue", "provider-name"]),
								createVNode(unref(provider_account_id_input_default), {
									modelValue: resourceName.value,
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => resourceName.value = $event),
									label: "Resouce name",
									placeholder: "...",
									description: "Prefix used in https://<prefix>.services.ai.azure.com",
									required: ""
								}, null, 8, ["modelValue"]),
								createVNode(unref(provider_account_id_input_default), {
									modelValue: modelId.value,
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => modelId.value = $event),
									label: "Model id",
									placeholder: "...",
									description: "Model ID on Azure AI Foundry",
									required: ""
								}, null, 8, ["modelValue"])
							]),
							_: 1
						}, 8, [
							"title",
							"description",
							"on-reset"
						]),
						createVNode(unref(provider_advanced_settings_default), { title: unref(t)("settings.pages.providers.common.section.advanced.title") }, {
							default: withCtx(() => [createVNode(unref(provider_account_id_input_default), {
								modelValue: apiVersion.value,
								"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => apiVersion.value = $event),
								label: "API version",
								placeholder: "e.g. 2025-04-01-preview",
								description: "API version for snapshot of the models"
							}, null, 8, ["modelValue"])]),
							_: 1
						}, 8, ["title"]),
						createVNode(unref(provider_validation_alerts_default), {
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
						])
					]),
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
//#region ../../packages/stage-pages/src/pages/settings/providers/chat/azure-ai-foundry.vue
if (typeof route_block_default === "function") route_block_default(azure_ai_foundry_vue_vue_type_script_setup_true_lang_default);
var azure_ai_foundry_default = azure_ai_foundry_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { azure_ai_foundry_default as default };
