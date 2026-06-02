import { A as defineComponent, C as createCommentVNode, D as createTextVNode, E as createSlots, It as toDisplayString, O as createVNode, S as createBlock, W as onMounted, b as computed, jt as unref, ot as watch, q as openBlock, ut as withCtx, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { C as field_input_default, E as field_combobox_select_default } from "./src-B9AWYGn3.js";
import { _ as provider_settings_container_default, b as provider_api_key_input_default, g as provider_settings_layout_default, u as transcription_playground_default, v as provider_basic_settings_default, x as provider_advanced_settings_default, y as provider_base_url_input_default } from "./components-BbB614h0.js";
import { R as getDefinedProvider, t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useHearingStore } from "./hearing-pzzGRxVu.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useProviderValidation } from "./use-provider-validation-D9C7yDy1.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/transcription/openai-compatible-audio-transcription.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { flex: "~ col md:row gap-6" };
var _hoisted_2 = { class: "w-full flex items-center justify-between" };
var _hoisted_3 = { class: "whitespace-pre-wrap break-all" };
var _hoisted_4 = {
	flex: "~ col gap-6",
	class: "w-full md:w-[60%]"
};
var _hoisted_5 = {
	"w-full": "",
	"rounded-xl": ""
};
var providerId = "openai-compatible-audio-transcription";
var openai_compatible_audio_transcription_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "openai-compatible-audio-transcription",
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
			get: () => {
				const stored = providers.value[providerId]?.baseUrl;
				if (stored) return stored;
				return providersStore.getProviderMetadata(providerId)?.defaultOptions?.().baseUrl || "";
			},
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
		const providerModels = computed(() => {
			return providersStore.getModelsForProvider(providerId);
		});
		const isLoadingModels = computed(() => {
			return providersStore.isLoadingModels[providerId] || false;
		});
		const apiKeyConfigured = computed(() => !!providers.value[providerId]?.apiKey);
		async function handleGenerateTranscription(file) {
			const provider = await providersStore.getProviderInstance(providerId);
			if (!provider) throw new Error("Failed to initialize transcription provider");
			const modelToUse = providersStore.getProviderConfig(providerId).model || model.value;
			if (!modelToUse || !isValidTranscriptionModel(modelToUse)) throw new Error(`Invalid or missing transcription model. Please configure a valid model in the provider settings.`);
			return await hearingStore.transcription(providerId, provider, modelToUse, file, "json");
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
		const shouldExpandAdvanced = computed(() => {
			if (!validationMessage.value) return false;
			const message = validationMessage.value.toLowerCase();
			return message.includes("base url") || message.includes("baseurl");
		});
		const VALID_TRANSCRIPTION_MODELS = [
			"whisper-1",
			"gpt-4o-transcribe",
			"gpt-4o-mini-transcribe",
			"gpt-4o-mini-transcribe-2025-12-15",
			"gpt-4o-transcribe-diarize"
		];
		function isValidTranscriptionModel(modelName) {
			if (!modelName) return false;
			if (VALID_TRANSCRIPTION_MODELS.includes(modelName)) return true;
			if (modelName.includes("gpt-4") && !modelName.includes("transcribe") && !modelName.includes("whisper")) return false;
			return true;
		}
		onMounted(async () => {
			providersStore.initializeProvider(providerId);
			if (!providers.value[providerId]?.baseUrl) {
				const defaultBaseUrl = providersStore.getProviderMetadata(providerId)?.defaultOptions?.().baseUrl;
				if (defaultBaseUrl) baseUrl.value = defaultBaseUrl;
			}
			const currentModel = model.value;
			if (currentModel && !isValidTranscriptionModel(currentModel)) {
				console.warn(`Invalid transcription model "${currentModel}" detected. Resetting to default "whisper-1".`);
				model.value = "whisper-1";
			}
			if (apiKey.value && baseUrl.value) {
				await providersStore.loadModelsForConfiguredProviders();
				await providersStore.fetchModelsForProvider(providerId);
			}
		});
		watch([apiKey, baseUrl], async ([newApiKey, newBaseUrl]) => {
			if (newApiKey && newBaseUrl) await providersStore.fetchModelsForProvider(providerId);
		});
		watch(model, () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			providerConfig.model = model.value;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(provider_settings_layout_default), {
				"provider-name": unref(providerMetadata)?.localizedName,
				"provider-icon-color": unref(providerMetadata)?.iconColor,
				"on-back": () => unref(router).back()
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1, [createVNode(unref(provider_settings_container_default), { class: "w-full md:w-[40%]" }, {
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
							]), providerModels.value.length > 0 ? (openBlock(), createBlock(unref(field_combobox_select_default), {
								key: 0,
								modelValue: model.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => model.value = $event),
								label: "Model",
								description: "Select the transcription model to use",
								options: providerModels.value.map((m) => ({
									value: m.id,
									label: m.name
								})),
								disabled: isLoadingModels.value,
								placeholder: "Select a model..."
							}, null, 8, [
								"modelValue",
								"options",
								"disabled"
							])) : (openBlock(), createBlock(unref(field_input_default), {
								key: 1,
								modelValue: model.value,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => model.value = $event),
								label: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_name"),
								description: apiKey.value && baseUrl.value ? "Enter model name manually, or wait for models to load..." : "Enter the transcription model name (e.g., whisper-1)",
								placeholder: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_placeholder")
							}, null, 8, [
								"modelValue",
								"label",
								"description",
								"placeholder"
							]))]),
							_: 1
						}, 8, [
							"title",
							"description",
							"on-reset"
						]),
						createVNode(unref(provider_advanced_settings_default), {
							title: unref(t)("settings.pages.providers.common.section.advanced.title"),
							"initial-visible": shouldExpandAdvanced.value
						}, {
							default: withCtx(() => [createVNode(unref(provider_base_url_input_default), {
								modelValue: baseUrl.value,
								"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => baseUrl.value = $event),
								placeholder: "https://api.openai.com/v1/",
								required: ""
							}, null, 8, ["modelValue"])]),
							_: 1
						}, 8, ["title", "initial-visible"]),
						!unref(isValid) && unref(isValidating) === 0 && unref(validationMessage) ? (openBlock(), createBlock(unref(alert_default), {
							key: 0,
							type: "error"
						}, createSlots({
							title: withCtx(() => [createBaseVNode("div", _hoisted_2, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.dialogs.onboarding.validationFailed")), 1), createBaseVNode("button", {
								type: "button",
								class: "ml-2 rounded bg-red-100 px-2 py-0.5 text-xs text-red-600 font-medium transition-colors dark:bg-red-800/30 hover:bg-red-200 dark:text-red-300 dark:hover:bg-red-700/40",
								onClick: _cache[4] || (_cache[4] = (...args) => unref(forceValid) && unref(forceValid)(...args))
							}, toDisplayString(unref(t)("settings.pages.providers.common.continueAnyway")), 1)])]),
							_: 2
						}, [unref(validationMessage) ? {
							name: "content",
							fn: withCtx(() => [createBaseVNode("div", _hoisted_3, toDisplayString(unref(validationMessage)), 1)]),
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
				}), createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [createVNode(unref(transcription_playground_default), {
					"generate-transcription": handleGenerateTranscription,
					"api-key-configured": apiKeyConfigured.value
				}, null, 8, ["api-key-configured"])])])])]),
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
//#region ../../packages/stage-pages/src/pages/settings/providers/transcription/openai-compatible-audio-transcription.vue
if (typeof route_block_default === "function") route_block_default(openai_compatible_audio_transcription_vue_vue_type_script_setup_true_lang_default);
var openai_compatible_audio_transcription_default = openai_compatible_audio_transcription_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { openai_compatible_audio_transcription_default as default };
