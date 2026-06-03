import { A as defineComponent, C as createCommentVNode, D as createTextVNode, E as createSlots, It as toDisplayString, O as createVNode, S as createBlock, St as ref, W as onMounted, b as computed, jt as unref, ot as watch, q as openBlock, ut as withCtx, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { C as field_input_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { d as speech_provider_settings_default, m as speech_playground_openai_compatible_default } from "./components-BbB614h0.js";
import { R as getDefinedProvider, t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useProviderValidation } from "./use-provider-validation-D9C7yDy1.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/openai-compatible-audio-speech.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "w-full flex items-center justify-between" };
var _hoisted_2 = { class: "whitespace-pre-wrap break-all" };
var providerId = "openai-compatible-audio-speech";
var defaultModel = "tts-1";
var defaultVoice = "alloy";
var openai_compatible_audio_speech_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "openai-compatible-audio-speech",
	setup(__props) {
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		const { t } = useI18n();
		const defaultVoiceSettings = { speed: 1 };
		const speed = ref(providers.value[providerId]?.speed ?? providers.value[providerId]?.voiceSettings?.speed ?? defaultVoiceSettings.speed);
		const model = computed({
			get: () => {
				return providers.value[providerId]?.model ?? "";
			},
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].model = value;
			}
		});
		const voice = computed({
			get: () => {
				return providers.value[providerId]?.voice ?? "";
			},
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].voice = value;
			}
		});
		watch(() => providers.value[providerId], (newConfig) => {
			if (newConfig) {
				const config = newConfig;
				const newSpeed = config.speed ?? config.voiceSettings?.speed ?? defaultVoiceSettings.speed;
				if (Math.abs(speed.value - newSpeed) > .001) speed.value = newSpeed;
				if (config.model == null && model.value !== defaultModel) model.value = defaultModel;
				if (config.voice == null && voice.value !== defaultVoice) voice.value = defaultVoice;
			} else {
				speed.value = defaultVoiceSettings.speed;
				model.value = defaultModel;
				voice.value = defaultVoice;
			}
		}, {
			deep: true,
			immediate: true
		});
		const apiKeyConfigured = computed(() => !!providers.value[providerId]?.apiKey);
		onMounted(() => {
			providers.value[providerId] ??= {};
			providers.value[providerId].model ??= defaultModel;
			providers.value[providerId].voice ??= defaultVoice;
		});
		async function handleGenerateSpeech(input, voiceId, _useSSML, modelId) {
			const provider = await providersStore.getProviderInstance(providerId);
			if (!provider) throw new Error("Failed to initialize speech provider");
			const providerConfig = providersStore.getProviderConfig(providerId);
			const modelToUse = modelId || model.value || defaultModel;
			return await speechStore.speech(provider, modelToUse, input, voiceId || voice.value || defaultVoice, {
				...providerConfig,
				...defaultVoiceSettings,
				speed: speed.value
			});
		}
		watch(speed, async () => {
			if (!providers.value[providerId]) providers.value[providerId] = {};
			providers.value[providerId].speed = speed.value;
		});
		const { isValidating, isValid, validationMessage, forceValid } = useProviderValidation(providerId);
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
			return openBlock(), createBlock(unref(speech_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel,
				"additional-settings": defaultVoiceSettings,
				placeholder: apiKeyPlaceholder.value
			}, {
				"voice-settings": withCtx(() => [createVNode(unref(field_input_default), {
					modelValue: model.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value = $event),
					label: "Model",
					description: "Enter the TTS model to use for speech generation",
					placeholder: "tts-1"
				}, null, 8, ["modelValue"]), createVNode(unref(field_range_default), {
					modelValue: speed.value,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => speed.value = $event),
					label: unref(t)("settings.pages.providers.provider.common.fields.field.speed.label"),
					description: unref(t)("settings.pages.providers.provider.common.fields.field.speed.description"),
					min: .5,
					max: 2,
					step: .01
				}, null, 8, [
					"modelValue",
					"label",
					"description"
				])]),
				playground: withCtx(() => [createVNode(unref(speech_playground_openai_compatible_default), {
					"model-value": model.value,
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => model.value = $event),
					voice: voice.value,
					"onUpdate:voice": _cache[3] || (_cache[3] = ($event) => voice.value = $event),
					"generate-speech": handleGenerateSpeech,
					"api-key-configured": apiKeyConfigured.value,
					"default-text": "Hello! This is a test of the OpenAI Compatible Speech."
				}, null, 8, [
					"model-value",
					"voice",
					"api-key-configured"
				])]),
				"advanced-settings": withCtx(() => [!unref(isValid) && unref(isValidating) === 0 && unref(validationMessage) ? (openBlock(), createBlock(unref(alert_default), {
					key: 0,
					type: "error"
				}, createSlots({
					title: withCtx(() => [createBaseVNode("div", _hoisted_1, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.dialogs.onboarding.validationFailed")), 1), createBaseVNode("button", {
						type: "button",
						class: "ml-2 rounded bg-red-100 px-2 py-0.5 text-xs text-red-600 font-medium transition-colors dark:bg-red-800/30 hover:bg-red-200 dark:text-red-300 dark:hover:bg-red-700/40",
						onClick: _cache[4] || (_cache[4] = (...args) => unref(forceValid) && unref(forceValid)(...args))
					}, toDisplayString(unref(t)("settings.pages.providers.common.continueAnyway")), 1)])]),
					_: 2
				}, [unref(validationMessage) ? {
					name: "content",
					fn: withCtx(() => [createBaseVNode("div", _hoisted_2, toDisplayString(unref(validationMessage)), 1)]),
					key: "0"
				} : void 0]), 1024)) : createCommentVNode("", true), unref(isValid) && unref(isValidating) === 0 ? (openBlock(), createBlock(unref(alert_default), {
					key: 1,
					type: "success"
				}, {
					title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.dialogs.onboarding.validationSuccess")), 1)]),
					_: 1
				})) : createCommentVNode("", true)]),
				_: 1
			}, 8, ["placeholder"]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/openai-compatible-audio-speech.vue
if (typeof route_block_default === "function") route_block_default(openai_compatible_audio_speech_vue_vue_type_script_setup_true_lang_default);
var openai_compatible_audio_speech_default = openai_compatible_audio_speech_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { openai_compatible_audio_speech_default as default };
