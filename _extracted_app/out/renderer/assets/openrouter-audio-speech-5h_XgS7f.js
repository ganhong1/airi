import { A as defineComponent, O as createVNode, S as createBlock, W as onMounted, b as computed, jt as unref, q as openBlock, ut as withCtx } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { E as field_combobox_select_default } from "./src-B9AWYGn3.js";
import { d as speech_provider_settings_default, f as speech_playground_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/openrouter-audio-speech.vue?vue&type=script&setup=true&lang.ts
var providerId = "openrouter-audio-speech";
var defaultModel = "openai/gpt-audio-mini";
var openrouter_audio_speech_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "openrouter-audio-speech",
	setup(__props) {
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		const model = computed({
			get: () => providers.value[providerId]?.model || defaultModel,
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].model = value;
			}
		});
		const providerModels = computed(() => providersStore.getModelsForProvider(providerId));
		const isLoadingModels = computed(() => providersStore.isLoadingModels[providerId] || false);
		const apiKeyConfigured = computed(() => !!providers.value[providerId]?.apiKey);
		const availableVoices = computed(() => {
			return speechStore.availableVoices[providerId] || [];
		});
		onMounted(async () => {
			await providersStore.loadModelsForConfiguredProviders();
			await providersStore.fetchModelsForProvider(providerId);
			await speechStore.loadVoicesForProvider(providerId);
		});
		async function handleGenerateSpeech(input, voiceId, _useSSML) {
			const provider = await providersStore.getProviderInstance(providerId);
			if (!provider) throw new Error("Failed to initialize speech provider");
			const providerConfig = providersStore.getProviderConfig(providerId);
			const modelToUse = model.value || defaultModel;
			return await speechStore.speech(provider, modelToUse, input, voiceId, providerConfig);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(speech_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel
			}, {
				"voice-settings": withCtx(() => [createVNode(unref(field_combobox_select_default), {
					modelValue: model.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value = $event),
					label: "Model",
					description: "Select the audio-capable model to use for speech generation",
					options: providerModels.value.map((m) => ({
						value: m.id,
						label: m.name
					})),
					disabled: isLoadingModels.value || providerModels.value.length === 0,
					placeholder: "Select a model..."
				}, null, 8, [
					"modelValue",
					"options",
					"disabled"
				])]),
				playground: withCtx(() => [createVNode(unref(speech_playground_default), {
					"available-voices": availableVoices.value,
					"generate-speech": handleGenerateSpeech,
					"api-key-configured": apiKeyConfigured.value,
					"default-text": "Hello! This is a test of OpenRouter Speech."
				}, null, 8, ["available-voices", "api-key-configured"])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/openrouter-audio-speech.vue
if (typeof route_block_default === "function") route_block_default(openrouter_audio_speech_vue_vue_type_script_setup_true_lang_default);
var openrouter_audio_speech_default = openrouter_audio_speech_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { openrouter_audio_speech_default as default };
