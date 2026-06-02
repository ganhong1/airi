import { A as defineComponent, C as createCommentVNode, D as createTextVNode, E as createSlots, It as toDisplayString, O as createVNode, S as createBlock, W as onMounted, b as computed, jt as unref, q as openBlock, ut as withCtx, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { E as field_combobox_select_default, m as field_text_area_default } from "./src-B9AWYGn3.js";
import { d as speech_provider_settings_default, f as speech_playground_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useProviderValidation } from "./use-provider-validation-D9C7yDy1.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/mimo-audio-speech.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "w-full flex items-center justify-between" };
var _hoisted_2 = { class: "whitespace-pre-wrap break-all" };
var providerId = "mimo-audio-speech";
var defaultModel = "mimo-v2.5-tts";
var defaultVoice = "mimo_default";
var mimo_audio_speech_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "mimo-audio-speech",
	setup(__props) {
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		const { t } = useI18n();
		const defaultVoiceSettings = { speed: 1 };
		const config = computed(() => providers.value[providerId]);
		function ensureProviderConfig() {
			if (!providers.value[providerId]) providers.value[providerId] = {};
			return providers.value[providerId];
		}
		const providerModels = computed(() => providersStore.getModelsForProvider(providerId));
		const modelOptions = computed(() => {
			return (providerModels.value.length > 0 ? providerModels.value : [
				{
					id: "mimo-v2.5-tts",
					name: "MiMo v2.5 TTS"
				},
				{
					id: "mimo-v2.5-tts-voicedesign",
					name: "MiMo v2.5 TTS Voice Design"
				},
				{
					id: "mimo-v2.5-tts-voiceclone",
					name: "MiMo v2.5 TTS Voice Clone"
				}
			]).map((model) => ({
				value: model.id,
				label: model.name
			}));
		});
		const availableVoices = computed(() => speechStore.availableVoices[providerId] || []);
		const isVoiceDesignModel = computed(() => model.value === "mimo-v2.5-tts-voicedesign");
		const isVoiceCloneModel = computed(() => model.value === "mimo-v2.5-tts-voiceclone");
		const stylePromptLabel = computed(() => {
			if (isVoiceCloneModel.value) return "Style prompt (optional)";
			if (isVoiceDesignModel.value) return "Voice design prompt";
			return "Style prompt";
		});
		const stylePromptDescription = computed(() => {
			if (isVoiceCloneModel.value) return "Optional natural-language control sent as the user message. Leave it empty for pure voice cloning.";
			if (isVoiceDesignModel.value) return "Natural-language control sent as the user message. MiMo voice design requires this prompt and does not use a preset voice.";
			return "Natural-language control sent as the user message. You can leave it empty for a neutral delivery.";
		});
		const model = computed({
			get: () => config.value?.model || defaultModel,
			set: (value) => {
				ensureProviderConfig().model = value;
			}
		});
		const stylePrompt = computed({
			get: () => config.value?.stylePrompt || "",
			set: (value) => {
				ensureProviderConfig().stylePrompt = value;
			}
		});
		const voiceSample = computed({
			get: () => config.value?.voiceSample || "",
			set: (value) => {
				ensureProviderConfig().voiceSample = value;
			}
		});
		const apiKeyConfigured = computed(() => !!providers.value[providerId]?.apiKey);
		onMounted(async () => {
			ensureProviderConfig();
			if (!config.value?.model) model.value = defaultModel;
			await providersStore.loadModelsForConfiguredProviders();
			await providersStore.fetchModelsForProvider(providerId);
			await speechStore.loadVoicesForProvider(providerId);
		});
		async function handleGenerateSpeech(input, voiceId, _useSSML, modelId) {
			const provider = await providersStore.getProviderInstance(providerId);
			if (!provider) throw new Error("Failed to initialize speech provider");
			const providerConfig = providersStore.getProviderConfig(providerId);
			const modelToUse = modelId || model.value || defaultModel;
			const requestConfig = {
				...providerConfig,
				...defaultVoiceSettings,
				stylePrompt: stylePrompt.value,
				voiceSample: voiceSample.value
			};
			if (modelToUse === "mimo-v2.5-tts-voiceclone" && !voiceSample.value.trim()) throw new Error("Voice clone model requires a base64 audio sample in data URI format.");
			const voiceToUse = modelToUse === "mimo-v2.5-tts-voiceclone" ? voiceSample.value.trim() : voiceId || config.value?.voice || defaultVoice;
			return await speechStore.speech(provider, modelToUse, input, voiceToUse, requestConfig);
		}
		const { isValidating, isValid, validationMessage, forceValid } = useProviderValidation(providerId);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(speech_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel,
				"additional-settings": defaultVoiceSettings
			}, {
				"voice-settings": withCtx(() => [
					createVNode(unref(field_combobox_select_default), {
						modelValue: model.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value = $event),
						label: "Model",
						description: "Select the MiMo TTS model to use for speech generation",
						options: modelOptions.value,
						placeholder: "Select a MiMo model..."
					}, null, 8, ["modelValue", "options"]),
					createVNode(unref(field_text_area_default), {
						modelValue: stylePrompt.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => stylePrompt.value = $event),
						label: stylePromptLabel.value,
						description: stylePromptDescription.value,
						placeholder: "Describe the tone, pacing, emotion, and delivery style...",
						required: !isVoiceCloneModel.value
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"required"
					]),
					isVoiceCloneModel.value ? (openBlock(), createBlock(unref(field_text_area_default), {
						key: 0,
						modelValue: voiceSample.value,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => voiceSample.value = $event),
						label: "Voice sample (data URI)",
						description: "Paste the base64 voice sample as data:{MIME_TYPE};base64,$BASE64_AUDIO. MiMo supports mp3 and wav samples up to 10 MB.",
						placeholder: "data:audio/wav;base64,UklGRpyG...",
						required: isVoiceCloneModel.value
					}, null, 8, ["modelValue", "required"])) : createCommentVNode("", true)
				]),
				playground: withCtx(() => [createVNode(unref(speech_playground_default), {
					"available-voices": availableVoices.value,
					"generate-speech": handleGenerateSpeech,
					"api-key-configured": apiKeyConfigured.value,
					"voices-loading": unref(speechStore).isLoadingSpeechProviderVoices,
					"default-text": "Hello! This is a test of the Xiaomi MiMo Speech."
				}, null, 8, [
					"available-voices",
					"api-key-configured",
					"voices-loading"
				])]),
				"advanced-settings": withCtx(() => [
					createVNode(unref(alert_default), { type: "info" }, {
						title: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" MiMo model behavior ", -1)])]),
						content: withCtx(() => [..._cache[5] || (_cache[5] = [createBaseVNode("div", { class: "whitespace-pre-wrap break-words text-sm space-y-1" }, [
							createBaseVNode("div", null, "`mimo-v2.5-tts` uses the preset voice list below."),
							createBaseVNode("div", null, "`mimo-v2.5-tts-voicedesign` uses the style prompt to design a new voice and does not accept `audio.voice`."),
							createBaseVNode("div", null, "`mimo-v2.5-tts-voiceclone` uses the pasted voice sample and ignores the preset voice selector.")
						], -1)])]),
						_: 1
					}),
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
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/mimo-audio-speech.vue
if (typeof route_block_default === "function") route_block_default(mimo_audio_speech_vue_vue_type_script_setup_true_lang_default);
var mimo_audio_speech_default = mimo_audio_speech_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { mimo_audio_speech_default as default };
