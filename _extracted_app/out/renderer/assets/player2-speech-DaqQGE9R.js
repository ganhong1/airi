import { A as defineComponent, C as createCommentVNode, D as createTextVNode, It as toDisplayString, O as createVNode, S as createBlock, St as ref, W as onMounted, b as computed, h as Fragment, jt as unref, ot as watch, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { y as field_range_default } from "./src-B9AWYGn3.js";
import { d as speech_provider_settings_default, f as speech_playground_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/player2-speech.vue?vue&type=script&setup=true&lang.ts
var providerId = "player2-speech";
var defaultModel = "v1";
var player2_speech_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "player2-speech",
	setup(__props) {
		const speedRatio = ref(1);
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const { t } = useI18n();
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
		const hasPlayer2 = ref(true);
		onMounted(async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			if (await providersStore.getProviderMetadata(providerId).validators.validateProviderConfig(providerConfig)) await speechStore.loadVoicesForProvider(providerId);
			else console.error("Failed to validate provider config", providerConfig);
			try {
				const baseUrl = providerConfig.baseUrl ?? "";
				hasPlayer2.value = (await fetch(`${baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl}/health`, {
					method: "GET",
					headers: { "player2-game-key": "airi" }
				})).status === 200;
			} catch (e) {
				console.error(e);
				hasPlayer2.value = false;
			}
		});
		watch(speedRatio, async () => {
			const providerConfig = providersStore.getProviderConfig(providerId);
			providerConfig.speed = speedRatio.value;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createVNode(unref(speech_provider_settings_default), {
				"provider-id": providerId,
				"default-model": defaultModel
			}, {
				"voice-settings": withCtx(() => [createVNode(unref(field_range_default), {
					modelValue: speedRatio.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => speedRatio.value = $event),
					label: unref(t)("settings.pages.providers.provider.common.fields.field.speed.label"),
					description: unref(t)("settings.pages.providers.provider.common.fields.field.speed.description"),
					min: .5,
					max: 5,
					step: .01
				}, null, 8, [
					"modelValue",
					"label",
					"description"
				])]),
				playground: withCtx(() => [createVNode(unref(speech_playground_default), {
					"available-voices": availableVoices.value,
					"generate-speech": handleGenerateSpeech,
					"api-key-configured": true,
					"default-text": "Hello! This is a test of the Player 2 voice synthesis."
				}, null, 8, ["available-voices"])]),
				_: 1
			}), !hasPlayer2.value ? (openBlock(), createBlock(unref(alert_default), {
				key: 0,
				type: "error"
			}, {
				title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.dialogs.onboarding.validationFailed")), 1)]),
				content: withCtx(() => [..._cache[1] || (_cache[1] = [createBaseVNode("div", { class: "whitespace-pre-wrap break-all" }, [createBaseVNode("div", null, [
					createTextVNode(" Please download and run the Player2 App: "),
					createBaseVNode("a", {
						href: "https://player2.game",
						target: "_blank",
						rel: "noopener noreferrer"
					}, " https://player2.game "),
					createBaseVNode("div", null, [
						createTextVNode(" After downloading, if you still are having trouble, please reach out to us on Discord: "),
						createBaseVNode("a", {
							href: "https://player2.game/discord",
							target: "_blank",
							rel: "noopener noreferrer"
						}, " https://player2.game/discord "),
						createTextVNode(". ")
					])
				])], -1)])]),
				_: 1
			})) : createCommentVNode("", true)], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/player2-speech.vue
if (typeof route_block_default === "function") route_block_default(player2_speech_vue_vue_type_script_setup_true_lang_default);
var player2_speech_default = player2_speech_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { player2_speech_default as default };
