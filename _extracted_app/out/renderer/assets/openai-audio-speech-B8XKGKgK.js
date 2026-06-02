import { A as defineComponent, O as createVNode, S as createBlock, St as ref, W as onMounted, b as computed, jt as unref, ot as watch, q as openBlock, ut as withCtx } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { E as field_combobox_select_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { d as speech_provider_settings_default, f as speech_playground_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/openai-audio-speech.vue?vue&type=script&setup=true&lang.ts
var providerId = "openai-audio-speech";
var defaultModel = "gpt-4o-mini-tts";
var openai_audio_speech_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "openai-audio-speech",
	setup(__props) {
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		const { t } = useI18n();
		const defaultVoiceSettings = { speed: 1 };
		const speed = ref(1);
		const model = computed({
			get: () => providers.value[providerId]?.model || defaultModel,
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
		const availableVoices = computed(() => {
			const allVoices = speechStore.availableVoices[providerId] || [];
			const selectedModel = model.value || defaultModel;
			return allVoices.filter((voice) => {
				if (!voice.compatibleModels || voice.compatibleModels.length === 0) return true;
				return voice.compatibleModels.includes(selectedModel);
			});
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
			return await speechStore.speech(provider, modelToUse, input, voiceId, {
				...providerConfig,
				...defaultVoiceSettings
			});
		}
		watch(speed, async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			providerConfig.speed = speed.value;
		});
		watch(model, async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			providerConfig.model = model.value;
			await speechStore.loadVoicesForProvider(providerId);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(speech_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel,
				"additional-settings": defaultVoiceSettings
			}, {
				"voice-settings": withCtx(() => [createVNode(unref(field_combobox_select_default), {
					modelValue: model.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value = $event),
					label: "Model",
					description: "Select the TTS model to use for speech generation",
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
				]), createVNode(unref(field_range_default), {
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
				playground: withCtx(() => [createVNode(unref(speech_playground_default), {
					"available-voices": availableVoices.value,
					"generate-speech": handleGenerateSpeech,
					"api-key-configured": apiKeyConfigured.value,
					"default-text": "Hello! This is a test of the OpenAI Speech."
				}, null, 8, ["available-voices", "api-key-configured"])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/openai-audio-speech.vue
if (typeof route_block_default === "function") route_block_default(openai_audio_speech_vue_vue_type_script_setup_true_lang_default);
var openai_audio_speech_default = openai_audio_speech_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { openai_audio_speech_default as default };
