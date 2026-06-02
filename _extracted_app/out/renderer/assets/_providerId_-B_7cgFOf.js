import { A as defineComponent, O as createVNode, S as createBlock, b as computed, jt as unref, q as openBlock, ut as withCtx } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { o as useRoute } from "./vue-router-CDAOT5pG.js";
import { _ as provider_settings_container_default, b as provider_api_key_input_default, g as provider_settings_layout_default, h as provider_validation_alerts_default, v as provider_basic_settings_default, x as provider_advanced_settings_default, y as provider_base_url_input_default } from "./components-BbB614h0.js";
import { R as getDefinedProvider, t as useProvidersStore } from "./providers-rVYc154M.js";
import { i as useConsciousnessStore } from "./airi-card-DdZKKh1E.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useProviderValidation } from "./use-provider-validation-D9C7yDy1.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/chat/[providerId].vue?vue&type=script&setup=true&lang.ts
var _providerId__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "[providerId]",
	setup(__props) {
		const providerId = useRoute().params.providerId;
		const providersStore = useProvidersStore();
		const consciousnessStore = useConsciousnessStore();
		const { providers } = storeToRefs(providersStore);
		const { activeProvider } = storeToRefs(consciousnessStore);
		const apiKey = computed({
			get: () => providers.value[providerId]?.apiKey || "",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].apiKey = value;
			}
		});
		const baseUrl = computed({
			get: () => providers.value[providerId]?.baseUrl || "",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].baseUrl = value;
			}
		});
		const { t, router, providerMetadata, isValidating, isValid, validationMessage, handleResetSettings, forceValid, hasManualValidators, isManualTesting, manualTestPassed, manualTestMessage, runManualTest } = useProviderValidation(providerId);
		const apiKeyPlaceholder = computed(() => {
			const definition = getDefinedProvider(providerId);
			if (!definition?.createProviderConfig) return "sk-...";
			const schema = definition.createProviderConfig({ t });
			const apiKeySchema = (typeof schema?.shape === "function" ? schema.shape() : schema?.shape)?.apiKey;
			if (!apiKeySchema) return "sk-...";
			const meta = typeof apiKeySchema.meta === "function" ? apiKeySchema.meta() : void 0;
			return typeof meta?.placeholderLocalized === "string" ? meta.placeholderLocalized : "sk-...";
		});
		function goToModelSelection() {
			activeProvider.value = providerId;
			router.push("/settings/modules/consciousness");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(provider_settings_layout_default), {
				"provider-name": unref(providerMetadata)?.localizedName,
				"provider-icon": unref(providerMetadata)?.icon,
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
							default: withCtx(() => [createVNode(unref(provider_api_key_input_default), {
								modelValue: apiKey.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => apiKey.value = $event),
								"provider-name": unref(providerMetadata)?.localizedName,
								placeholder: apiKeyPlaceholder.value
							}, null, 8, [
								"modelValue",
								"provider-name",
								"placeholder"
							])]),
							_: 1
						}, 8, [
							"title",
							"description",
							"on-reset"
						]),
						createVNode(unref(provider_advanced_settings_default), { title: unref(t)("settings.pages.providers.common.section.advanced.title") }, {
							default: withCtx(() => [createVNode(unref(provider_base_url_input_default), {
								modelValue: baseUrl.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => baseUrl.value = $event),
								placeholder: unref(providerMetadata)?.defaultOptions?.().baseUrl || "Base URL of your provider"
							}, null, 8, ["modelValue", "placeholder"])]),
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
							"on-go-to-model-selection": goToModelSelection
						}, null, 8, [
							"is-valid",
							"is-validating",
							"validation-message",
							"has-manual-validators",
							"is-manual-testing",
							"manual-test-passed",
							"manual-test-message",
							"on-run-test",
							"on-force-valid"
						])
					]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"provider-name",
				"provider-icon",
				"provider-icon-color",
				"on-back"
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/chat/[providerId].vue
if (typeof route_block_default === "function") route_block_default(_providerId__vue_vue_type_script_setup_true_lang_default);
var _providerId__default = _providerId__vue_vue_type_script_setup_true_lang_default;
//#endregion
export { _providerId__default as default };
