import { A as defineComponent, C as createCommentVNode, D as createTextVNode, E as createSlots, It as toDisplayString, O as createVNode, S as createBlock, b as computed, jt as unref, q as openBlock, ut as withCtx, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { C as field_input_default } from "./src-B9AWYGn3.js";
import { _ as provider_settings_container_default, b as provider_api_key_input_default, g as provider_settings_layout_default, u as transcription_playground_default, v as provider_basic_settings_default, x as provider_advanced_settings_default, y as provider_base_url_input_default } from "./components-BbB614h0.js";
import { R as getDefinedProvider, t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useHearingStore } from "./hearing-pzzGRxVu.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useProviderValidation } from "./use-provider-validation-D9C7yDy1.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/transcription/comet-api-transcription.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "w-full flex items-center justify-between" };
var _hoisted_2 = { class: "whitespace-pre-wrap break-all" };
var providerId = "comet-api-transcription";
var comet_api_transcription_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "comet-api-transcription",
	setup(__props) {
		const hearingStore = useHearingStore();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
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
		const model = computed({
			get: () => providers.value[providerId]?.model || "",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].model = value;
			}
		});
		const apiKeyConfigured = computed(() => !!providers.value[providerId]?.apiKey);
		async function handleGenerateTranscription(file) {
			const provider = await providersStore.getProviderInstance(providerId);
			if (!provider) throw new Error("Failed to initialize transcription provider");
			return await hearingStore.transcription(providerId, provider, model.value, file, "json");
		}
		const { t, router, providerMetadata, isValidating, isValid, validationMessage, handleResetSettings, forceValid } = useProviderValidation(providerId);
		const apiKeyPlaceholder = computed(() => {
			const definition = getDefinedProvider(providerId);
			if (!definition?.createProviderConfig) return "sk-...";
			const schema = definition.createProviderConfig({ t });
			const apiKeySchema = (typeof schema?.shape === "function" ? schema.shape() : schema?.shape)?.apiKey;
			if (!apiKeySchema) return "sk-...";
			const meta = typeof apiKeySchema.meta === "function" ? apiKeySchema.meta() : void 0;
			return typeof meta?.placeholderLocalized === "string" ? meta.placeholderLocalized : "sk-...";
		});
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
							default: withCtx(() => [createVNode(unref(provider_api_key_input_default), {
								modelValue: apiKey.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => apiKey.value = $event),
								"provider-name": unref(providerMetadata)?.localizedName,
								placeholder: apiKeyPlaceholder.value
							}, null, 8, [
								"modelValue",
								"provider-name",
								"placeholder"
							]), createVNode(unref(field_input_default), {
								modelValue: model.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => model.value = $event),
								label: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_name"),
								placeholder: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_placeholder")
							}, null, 8, [
								"modelValue",
								"label",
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
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => baseUrl.value = $event),
								placeholder: unref(providerMetadata)?.defaultOptions?.().baseUrl || "https://api.cometapi.com/v1/"
							}, null, 8, ["modelValue", "placeholder"])]),
							_: 1
						}, 8, ["title"]),
						!unref(isValid) && unref(isValidating) === 0 && unref(validationMessage) ? (openBlock(), createBlock(unref(alert_default), {
							key: 0,
							type: "error"
						}, createSlots({
							title: withCtx(() => [createBaseVNode("div", _hoisted_1, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.dialogs.onboarding.validationFailed")), 1), createBaseVNode("button", {
								type: "button",
								class: "ml-2 rounded bg-red-100 px-2 py-0.5 text-xs text-red-600 font-medium transition-colors dark:bg-red-800/30 hover:bg-red-200 dark:text-red-300 dark:hover:bg-red-700/40",
								onClick: _cache[3] || (_cache[3] = (...args) => unref(forceValid) && unref(forceValid)(...args))
							}, toDisplayString(unref(t)("settings.pages.providers.common.continueAnyway")), 1)])]),
							_: 2
						}, [unref(validationMessage) ? {
							name: "content",
							fn: withCtx(() => [createBaseVNode("div", _hoisted_2, toDisplayString(unref(validationMessage)), 1)]),
							key: "0"
						} : void 0]), 1024)) : createCommentVNode("", true),
						unref(isValid) && unref(isValidating) === 0 ? (openBlock(), createBlock(unref(alert_default), {
							key: 1,
							type: "success"
						}, {
							title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.dialogs.onboarding.validationSuccess")), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					]),
					_: 1
				}), createVNode(unref(transcription_playground_default), {
					"generate-transcription": handleGenerateTranscription,
					"api-key-configured": apiKeyConfigured.value
				}, null, 8, ["api-key-configured"])]),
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
//#region ../../packages/stage-pages/src/pages/settings/providers/transcription/comet-api-transcription.vue
if (typeof route_block_default === "function") route_block_default(comet_api_transcription_vue_vue_type_script_setup_true_lang_default);
var comet_api_transcription_default = comet_api_transcription_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { comet_api_transcription_default as default };
