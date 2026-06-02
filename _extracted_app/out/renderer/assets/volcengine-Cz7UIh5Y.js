import { A as defineComponent, O as createVNode, S as createBlock, St as ref, W as onMounted, b as computed, jt as unref, ot as watch, q as openBlock, ut as withCtx, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { C as field_input_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { d as speech_provider_settings_default, f as speech_playground_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/volcengine.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { flex: "~ col gap-4" };
var providerId = "volcengine";
var defaultModel = "v1";
var volcengine_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "volcengine",
	setup(__props) {
		const speedRatio = ref(1);
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		const { t } = useI18n();
		const appId = computed({
			get: () => (providers.value[providerId]?.app)?.appId || "",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].app = { appId: value };
			}
		});
		const apiKeyConfigured = computed(() => !!providers.value[providerId]?.apiKey);
		const availableVoices = computed(() => {
			return speechStore.availableVoices[providerId] || [];
		});
		async function handleGenerateSpeech(input, voiceId, _useSSML) {
			const provider = await providersStore.getProviderInstance(providerId);
			if (!provider) throw new Error("Failed to initialize speech provider");
			const providerConfig = providersStore.getProviderConfig(providerId);
			const model = providerConfig.model || defaultModel;
			return await speechStore.speech(provider, model, input, voiceId, { ...providerConfig });
		}
		onMounted(async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			if (await providersStore.getProviderMetadata(providerId).validators.validateProviderConfig(providerConfig)) await speechStore.loadVoicesForProvider(providerId);
			else console.error("Failed to validate provider config", providerConfig);
		});
		watch(speedRatio, async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			if (!providerConfig.audio) providerConfig.audio = {};
			providerConfig.audio.speedRatio = speedRatio.value;
		});
		watch([providers, appId], async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			if (await providersStore.getProviderMetadata(providerId).validators.validateProviderConfig(providerConfig)) await speechStore.loadVoicesForProvider(providerId);
			else console.error("Failed to validate provider config", providerConfig);
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(speech_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel
			}, {
				"basic-settings": withCtx(() => [createBaseVNode("div", _hoisted_1, [createVNode(unref(field_input_default), {
					modelValue: appId.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => appId.value = $event),
					label: unref(t)("settings.pages.providers.provider.volcengine.fields.field.appId.label"),
					description: unref(t)("settings.pages.providers.provider.volcengine.fields.field.appId.description"),
					required: ""
				}, null, 8, [
					"modelValue",
					"label",
					"description"
				])])]),
				"voice-settings": withCtx(() => [createVNode(unref(field_range_default), {
					modelValue: speedRatio.value,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => speedRatio.value = $event),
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
					"default-text": "Hello! This is a test of the ElevenLabs voice synthesis."
				}, null, 8, ["available-voices", "api-key-configured"])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/volcengine.vue
if (typeof route_block_default === "function") route_block_default(volcengine_vue_vue_type_script_setup_true_lang_default);
var volcengine_default = volcengine_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { volcengine_default as default };
