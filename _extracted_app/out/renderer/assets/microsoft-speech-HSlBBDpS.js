import { A as defineComponent, O as createVNode, S as createBlock, St as ref, W as onMounted, b as computed, jt as unref, ot as watch, q as openBlock, ut as withCtx, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { C as field_input_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { d as speech_provider_settings_default, f as speech_playground_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/microsoft-speech.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { flex: "~ col gap-4" };
var providerId = "microsoft-speech";
var defaultModel = "v1";
var microsoft_speech_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "microsoft-speech",
	setup(__props) {
		const { t } = useI18n();
		const defaultVoiceSettings = {
			pitch: 0,
			speed: 1,
			volume: 0
		};
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		const pitch = ref(0);
		const speed = ref(1);
		const volume = ref(0);
		const region = computed({
			get: () => providers.value[providerId]?.region || "eastasia",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = { region: "eastasia" };
				providers.value[providerId].region = value;
			}
		});
		const apiKeyConfigured = computed(() => !!providers.value[providerId]?.apiKey);
		const availableVoices = computed(() => {
			return speechStore.availableVoices[providerId] || [];
		});
		onMounted(async () => {
			if (!region.value) region.value = "eastasia";
			if (!providers.value[providerId]?.region) if (!providers.value[providerId]) providers.value[providerId] = { region: region.value };
			else providers.value[providerId].region = region.value;
			await speechStore.loadVoicesForProvider(providerId);
		});
		watch([apiKeyConfigured, region], async () => {
			await speechStore.loadVoicesForProvider(providerId);
		});
		async function handleGenerateSpeech(input, voiceId, useSSML) {
			const provider = await providersStore.getProviderInstance(providerId);
			if (!provider) throw new Error("Failed to initialize speech provider");
			const providerConfig = providersStore.getProviderConfig(providerId);
			const model = providerConfig.model || defaultModel;
			const options = {
				...providerConfig,
				region: region.value,
				disableSsml: !useSSML
			};
			if (!useSSML && voiceId) {
				const voice = availableVoices.value.find((v) => v.id === voiceId);
				if (voice) {
					const ssml = speechStore.generateSSML(input, voice, {
						...providerConfig,
						pitch: pitch.value
					});
					return await speechStore.speech(provider, model, ssml, voiceId, options);
				}
			}
			return await speechStore.speech(provider, model, input, voiceId, options);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(speech_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel,
				"additional-settings": defaultVoiceSettings
			}, {
				"basic-settings": withCtx(() => [createVNode(unref(field_input_default), {
					modelValue: region.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => region.value = $event),
					label: unref(t)("settings.pages.providers.provider.microsoft-speech.fields.field.region.label"),
					description: unref(t)("settings.pages.providers.provider.microsoft-speech.fields.field.region.description"),
					placeholder: "eastasia",
					required: "",
					type: "text"
				}, null, 8, [
					"modelValue",
					"label",
					"description"
				])]),
				"voice-settings": withCtx(() => [createBaseVNode("div", _hoisted_1, [
					createVNode(unref(field_range_default), {
						modelValue: pitch.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => pitch.value = $event),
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
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => speed.value = $event),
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
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => volume.value = $event),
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
					"default-text": "Hello! This is a test of the Microsoft Speech synthesis."
				}, null, 8, ["available-voices", "api-key-configured"])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/microsoft-speech.vue
if (typeof route_block_default === "function") route_block_default(microsoft_speech_vue_vue_type_script_setup_true_lang_default);
var microsoft_speech_default = microsoft_speech_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { microsoft_speech_default as default };
