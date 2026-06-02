import { A as defineComponent, D as createTextVNode, It as toDisplayString, O as createVNode, W as onMounted, b as computed, h as Fragment, jt as unref, ot as watch, q as openBlock, ut as withCtx, w as createElementBlock } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { o as callout_default } from "./src-B9AWYGn3.js";
import { d as speech_provider_settings_default, f as speech_playground_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/index-tts-vllm.vue?vue&type=script&setup=true&lang.ts
var providerId = "index-tts-vllm";
var defaultModel = "IndexTTS-1.5";
var apiKeyConfigured = true;
var index_tts_vllm_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index-tts-vllm",
	setup(__props) {
		const { t } = useI18n();
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const availableVoices = computed(() => {
			return speechStore.availableVoices[providerId] || [];
		});
		onMounted(async () => {
			await speechStore.loadVoicesForProvider(providerId);
		});
		watch([apiKeyConfigured], async () => {
			await speechStore.loadVoicesForProvider(providerId);
		});
		async function handleGenerateSpeech(input, voiceId) {
			const provider = await providersStore.getProviderInstance(providerId);
			if (!provider) throw new Error("Failed to initialize speech provider");
			const providerConfig = providersStore.getProviderConfig(providerId);
			const model = providerConfig.model || defaultModel;
			const options = { ...providerConfig };
			return await speechStore.speech(provider, model, input, voiceId, options);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createVNode(unref(callout_default), {
				theme: "violet",
				label: unref(t)("settings.pages.providers.provider.index-tts-vllm.callout_indextts2_unavailable_title")
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.providers.provider.index-tts-vllm.callout_indextts2_unavailable")), 1)]),
				_: 1
			}, 8, ["label"]), createVNode(unref(speech_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel
			}, {
				playground: withCtx(() => [createVNode(unref(speech_playground_default), {
					"available-voices": availableVoices.value,
					"generate-speech": handleGenerateSpeech,
					"api-key-configured": apiKeyConfigured,
					"use-ssml": false,
					"default-text": "Hello! This is a test of the Index TTS Speech synthesis?."
				}, null, 8, ["available-voices"])]),
				_: 1
			})], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/index-tts-vllm.vue
if (typeof route_block_default === "function") route_block_default(index_tts_vllm_vue_vue_type_script_setup_true_lang_default);
var index_tts_vllm_default = index_tts_vllm_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { index_tts_vllm_default as default };
