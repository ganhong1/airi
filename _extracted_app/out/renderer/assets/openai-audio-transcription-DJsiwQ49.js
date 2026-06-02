import { A as defineComponent, O as createVNode, S as createBlock, W as onMounted, b as computed, jt as unref, ot as watch, q as openBlock, ut as withCtx } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { E as field_combobox_select_default } from "./src-B9AWYGn3.js";
import { l as transcription_provider_settings_default, u as transcription_playground_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useHearingStore } from "./hearing-pzzGRxVu.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/transcription/openai-audio-transcription.vue?vue&type=script&setup=true&lang.ts
var providerId = "openai-audio-transcription";
var defaultModel = "whisper-1";
var openai_audio_transcription_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "openai-audio-transcription",
	setup(__props) {
		const hearingStore = useHearingStore();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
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
		onMounted(async () => {
			await providersStore.loadModelsForConfiguredProviders();
			await providersStore.fetchModelsForProvider(providerId);
		});
		async function handleGenerateTranscription(file) {
			const provider = await providersStore.getProviderInstance(providerId);
			if (!provider) throw new Error("Failed to initialize transcription provider");
			const modelToUse = providersStore.getProviderConfig(providerId).model || defaultModel;
			return await hearingStore.transcription(providerId, provider, modelToUse, file, "json");
		}
		watch(model, async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			providerConfig.model = model.value;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(transcription_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel
			}, {
				"basic-settings": withCtx(() => [createVNode(unref(field_combobox_select_default), {
					modelValue: model.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value = $event),
					label: "Model",
					description: "Select the transcription model to use",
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
				playground: withCtx(() => [createVNode(unref(transcription_playground_default), {
					"generate-transcription": handleGenerateTranscription,
					"api-key-configured": apiKeyConfigured.value
				}, null, 8, ["api-key-configured"])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/transcription/openai-audio-transcription.vue
if (typeof route_block_default === "function") route_block_default(openai_audio_transcription_vue_vue_type_script_setup_true_lang_default);
var openai_audio_transcription_default = openai_audio_transcription_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { openai_audio_transcription_default as default };
