import { A as defineComponent, It as toDisplayString, O as createVNode, S as createBlock, St as ref, W as onMounted, b as computed, jt as unref, ot as watch, q as openBlock, ut as withCtx, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { O as combobox_select_default, o as callout_default } from "./src-B9AWYGn3.js";
import { d as speech_provider_settings_default, f as speech_playground_default } from "./components-BbB614h0.js";
import { i as getDefaultKokoroModel, l as getCachedWebGPUCapabilities, t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/kokoro-local.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "space-y-3" };
var providerId = "kokoro-local";
var defaultModel = "kokoro-82m";
var kokoro_local_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "kokoro-local",
	setup(__props) {
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const { t } = useI18n();
		const availableVoices = computed(() => {
			return speechStore.availableVoices[providerId] || [];
		});
		const providerConfig = computed(() => {
			return providersStore.getProviderConfig(providerId);
		});
		const hasWebGPU = ref(false);
		const fp16Supported = ref(false);
		const voicesLoading = ref(false);
		const providerModels = computed(() => {
			return providersStore.getModelsForProvider(providerId);
		});
		const modelsLoading = computed(() => {
			return providersStore.isLoadingModels[providerId] || false;
		});
		const model = computed({
			get() {
				const currentValue = providerConfig.value?.model;
				if (currentValue) return currentValue;
				return getDefaultKokoroModel(hasWebGPU.value, fp16Supported.value);
			},
			set(val) {
				const config = providersStore.getProviderConfig(providerId);
				config.model = val;
			}
		});
		const modelOptions = computed(() => {
			return providerModels.value.map((m) => ({
				label: m.name,
				value: m.id
			}));
		});
		async function handleGenerateSpeech(input, voiceId, _useSSML) {
			try {
				const provider = await providersStore.getProviderInstance(providerId);
				if (!provider) {
					console.error("[Kokoro Playground] Failed to get provider instance");
					throw new Error("Failed to initialize speech provider");
				}
				const config = providersStore.getProviderConfig(providerId);
				const selectedModel = config.model || defaultModel;
				return await speechStore.speech(provider, selectedModel, input, voiceId, { ...config });
			} catch (error) {
				console.error("[Kokoro Playground] Error generating speech:", error);
				throw error;
			}
		}
		onMounted(async () => {
			const capabilities = getCachedWebGPUCapabilities();
			hasWebGPU.value = capabilities?.supported ?? (typeof navigator !== "undefined" && !!navigator.gpu);
			fp16Supported.value = capabilities?.fp16Supported ?? false;
			try {
				voicesLoading.value = true;
				await providersStore.fetchModelsForProvider(providerId);
				const config = providersStore.getProviderConfig(providerId);
				if (!config.model) config.model = getDefaultKokoroModel(hasWebGPU.value);
				const metadata = providersStore.getProviderMetadata(providerId);
				const validationResult = await metadata.validators.validateProviderConfig(config);
				if (validationResult.valid) {
					if (metadata.capabilities.loadModel) await metadata.capabilities.loadModel(config, { onProgress: async (_progress) => {} });
					await speechStore.loadVoicesForProvider(providerId);
				} else console.error("Failed to validate Kokoro provider config", config, validationResult);
			} finally {
				voicesLoading.value = false;
			}
		});
		watch(model, async (newValue) => {
			if (newValue) try {
				voicesLoading.value = true;
				const config = providersStore.getProviderConfig(providerId);
				const metadata = providersStore.getProviderMetadata(providerId);
				if ((await metadata.validators.validateProviderConfig(config)).valid && metadata.capabilities.loadModel) {
					await metadata.capabilities.loadModel(config, { onProgress: async (_progress) => {} });
					await speechStore.loadVoicesForProvider(providerId);
				}
			} catch (error) {
				console.error("[Kokoro Settings] Error in model watcher:", error);
			} finally {
				voicesLoading.value = false;
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(speech_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel
			}, {
				"voice-settings": withCtx(() => [createBaseVNode("div", _hoisted_1, [createVNode(unref(callout_default), { label: unref(t)("settings.pages.providers.provider.kokoro-local.fields.field.model.label") }, {
					default: withCtx(() => [createBaseVNode("div", null, [createBaseVNode("p", null, toDisplayString(unref(t)("settings.pages.providers.provider.kokoro-local.fields.field.model.description")), 1)])]),
					_: 1
				}, 8, ["label"]), createBaseVNode("div", null, [createVNode(unref(combobox_select_default), {
					modelValue: model.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value = $event),
					options: modelOptions.value,
					disabled: modelsLoading.value,
					placeholder: "Choose a model..."
				}, null, 8, [
					"modelValue",
					"options",
					"disabled"
				])])])]),
				playground: withCtx(() => [createVNode(unref(speech_playground_default), {
					"available-voices": availableVoices.value,
					"generate-speech": handleGenerateSpeech,
					"api-key-configured": true,
					"voices-loading": voicesLoading.value,
					"default-text": unref(t)("settings.pages.providers.provider.kokoro-local.playground.default-text")
				}, null, 8, [
					"available-voices",
					"voices-loading",
					"default-text"
				])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/kokoro-local.vue
if (typeof route_block_default === "function") route_block_default(kokoro_local_vue_vue_type_script_setup_true_lang_default);
var kokoro_local_default = kokoro_local_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { kokoro_local_default as default };
