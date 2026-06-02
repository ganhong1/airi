import { A as defineComponent, O as createVNode, S as createBlock, St as ref, W as onMounted, b as computed, jt as unref, ot as watch, q as openBlock, ut as withCtx, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { y as field_range_default } from "./src-B9AWYGn3.js";
import { d as speech_provider_settings_default, f as speech_playground_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/alibaba-cloud-model-studio.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { flex: "~ col gap-4" };
var providerId = "alibaba-cloud-model-studio";
var defaultModel = "cosyvoice-v1";
var alibaba_cloud_model_studio_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "alibaba-cloud-model-studio",
	setup(__props) {
		const defaultVoiceSettings = { speed: 1 };
		const pitch = ref(0);
		const speed = ref(1);
		const volume = ref(0);
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		const { t } = useI18n();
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
		onMounted(async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			if (await providersStore.getProviderMetadata(providerId).validators.validateProviderConfig(providerConfig)) await speechStore.loadVoicesForProvider(providerId);
			else console.error("Failed to validate provider config", providerConfig);
		});
		watch(pitch, async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			providerConfig.pitch = pitch.value;
		});
		watch(speed, async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			providerConfig.speed = speed.value;
		});
		watch(volume, async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			providerConfig.volume = volume.value;
		});
		watch(providers, async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			if (await providersStore.getProviderMetadata(providerId).validators.validateProviderConfig(providerConfig)) await speechStore.loadVoicesForProvider(providerId);
			else console.error("Failed to validate provider config", providerConfig);
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(speech_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel,
				"additional-settings": defaultVoiceSettings
			}, {
				"voice-settings": withCtx(() => [createBaseVNode("div", _hoisted_1, [
					createVNode(unref(field_range_default), {
						modelValue: pitch.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => pitch.value = $event),
						label: unref(t)("settings.pages.providers.provider.common.fields.field.pitch.label"),
						description: unref(t)("settings.pages.providers.provider.common.fields.field.pitch.description"),
						min: -100,
						max: 100,
						step: 1,
						"format-value": (value) => `${value}%`
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"format-value"
					]),
					createVNode(unref(field_range_default), {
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
					]),
					createVNode(unref(field_range_default), {
						modelValue: volume.value,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => volume.value = $event),
						label: unref(t)("settings.pages.providers.provider.common.fields.field.volume.label"),
						description: unref(t)("settings.pages.providers.provider.common.fields.field.volume.description"),
						min: -100,
						max: 100,
						step: 1,
						"format-value": (value) => `${value}%`
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"format-value"
					])
				])]),
				playground: withCtx(() => [createVNode(unref(speech_playground_default), {
					"available-voices": availableVoices.value,
					"generate-speech": handleGenerateSpeech,
					"api-key-configured": apiKeyConfigured.value,
					"default-text": "Hello! This is a test of the ElevenLabs voice synthesis."
				}, null, 8, ["available-voices", "api-key-configured"])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/alibaba-cloud-model-studio.vue
if (typeof route_block_default === "function") route_block_default(alibaba_cloud_model_studio_vue_vue_type_script_setup_true_lang_default);
var alibaba_cloud_model_studio_default = alibaba_cloud_model_studio_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { alibaba_cloud_model_studio_default as default };
