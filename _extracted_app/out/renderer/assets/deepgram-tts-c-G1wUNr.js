import { A as defineComponent, O as createVNode, S as createBlock, b as computed, jt as unref, ot as watch, q as openBlock, ut as withCtx } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { d as speech_provider_settings_default, f as speech_playground_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/deepgram-tts.vue?vue&type=script&setup=true&lang.ts
var providerId = "deepgram-tts";
var defaultModel = "aura-2-thalia-en";
var deepgram_tts_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "deepgram-tts",
	setup(__props) {
		const defaultVoiceSettings = {};
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		const apiKeyConfigured = computed(() => !!providers.value[providerId]?.apiKey);
		const availableVoices = computed(() => {
			return speechStore.availableVoices[providerId] || [];
		});
		async function handleGenerateSpeech(input, voiceId, _useSSML) {
			const provider = await providersStore.getProviderInstance(providerId);
			if (!provider) throw new Error("Failed to initialize speech provider");
			const providerConfig = providersStore.getProviderConfig(providerId);
			const model = providerConfig.model || defaultModel;
			return await speechStore.speech(provider, model, input, voiceId, {
				...providerConfig,
				...defaultVoiceSettings
			});
		}
		watch(providers, async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			if ((await providersStore.getProviderMetadata(providerId).validators.validateProviderConfig(providerConfig)).valid) await speechStore.loadVoicesForProvider(providerId);
			else console.error("Failed to validate provider config", providerConfig);
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(speech_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel,
				"additional-settings": defaultVoiceSettings
			}, {
				playground: withCtx(() => [createVNode(unref(speech_playground_default), {
					"available-voices": availableVoices.value,
					"generate-speech": handleGenerateSpeech,
					"api-key-configured": apiKeyConfigured.value,
					"default-text": "Hello! This is a test of the Deepgram voice synthesis."
				}, null, 8, ["available-voices", "api-key-configured"])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/deepgram-tts.vue
if (typeof route_block_default === "function") route_block_default(deepgram_tts_vue_vue_type_script_setup_true_lang_default);
var deepgram_tts_default = deepgram_tts_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { deepgram_tts_default as default };
