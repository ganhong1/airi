import { A as defineComponent, C as createCommentVNode, D as createTextVNode, G as onUnmounted, It as toDisplayString, O as createVNode, S as createBlock, St as ref, W as onMounted, _t as isRef, b as computed, dt as withDirectives, jt as unref, o as vModelCheckbox, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { s as useRouter } from "./vue-router-CDAOT5pG.js";
import { E as field_combobox_select_default, s as button_default } from "./src-B9AWYGn3.js";
import { z as until } from "./dist-BtQB_GF6.js";
import { B as error_container_default, _ as provider_settings_container_default, g as provider_settings_layout_default, v as provider_basic_settings_default } from "./components-BbB614h0.js";
import { r as useSettingsAudioDevice } from "./settings-CiQYUc5J.js";
import { n as streamWebSpeechAPITranscription, t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/transcription/browser-web-speech-api.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { flex: "~ col md:row gap-6" };
var _hoisted_2 = { class: "space-y-4" };
var _hoisted_3 = { class: "space-y-2" };
var _hoisted_4 = { class: "flex items-center gap-2" };
var _hoisted_5 = { class: "space-y-2" };
var _hoisted_6 = { class: "flex items-center gap-2" };
var _hoisted_7 = {
	flex: "~ col gap-6",
	class: "w-full md:w-[60%]"
};
var _hoisted_8 = {
	"w-full": "",
	"rounded-xl": "",
	bg: "neutral-50 dark:[rgba(0,0,0,0.3)]",
	"p-4": "",
	flex: "~ col gap-4"
};
var _hoisted_9 = {
	key: 0,
	class: "border border-amber-200 rounded-lg bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-900/20"
};
var _hoisted_10 = {
	key: 1,
	class: "flex flex-col gap-4"
};
var _hoisted_11 = { class: "flex items-center gap-2" };
var _hoisted_12 = {
	key: 0,
	class: "border border-amber-200 rounded-lg bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-900/20"
};
var _hoisted_13 = { class: "flex items-center gap-2" };
var _hoisted_14 = {
	key: 0,
	class: "mr-2 animate-spin"
};
var _hoisted_15 = {
	key: 1,
	class: "mr-2"
};
var _hoisted_16 = {
	key: 2,
	class: "mr-2"
};
var _hoisted_17 = {
	key: 2,
	class: "border border-primary-200 rounded-lg bg-primary-50 p-3 dark:border-primary-800 dark:bg-primary-900/20"
};
var _hoisted_18 = { class: "flex items-center gap-2 text-primary-700 dark:text-primary-400" };
var _hoisted_19 = {
	key: 0,
	class: "animate-spin text-sm",
	"i-solar:spinner-line-duotone": ""
};
var _hoisted_20 = {
	key: 1,
	class: "text-sm",
	"i-solar:info-circle-line-duotone": ""
};
var _hoisted_21 = { class: "text-sm font-medium" };
var _hoisted_22 = { class: "space-y-3" };
var _hoisted_23 = {
	key: 0,
	class: "min-h-[100px] border border-neutral-200 rounded-lg bg-white p-3 text-sm dark:border-neutral-700 dark:bg-neutral-900"
};
var _hoisted_24 = {
	key: 0,
	class: "text-neutral-600 dark:text-neutral-400"
};
var _hoisted_25 = { class: "whitespace-pre-wrap" };
var _hoisted_26 = {
	key: 1,
	class: "text-neutral-700 dark:text-neutral-200"
};
var _hoisted_27 = {
	key: 0,
	class: "mb-2 mt-3 border-t border-neutral-200 pt-2 font-medium dark:border-neutral-700"
};
var _hoisted_28 = { class: "whitespace-pre-wrap" };
var _hoisted_29 = {
	key: 1,
	class: "min-h-[100px] border border-neutral-300 rounded-lg border-dashed bg-neutral-50 p-3 text-sm text-neutral-400 dark:border-neutral-700 dark:bg-neutral-900/50 dark:text-neutral-500"
};
var _hoisted_30 = { class: "text-xs text-neutral-500 dark:text-neutral-400" };
var _hoisted_31 = { class: "font-medium" };
var _hoisted_32 = { class: "font-medium" };
var _hoisted_33 = { class: "font-medium" };
var providerId = "browser-web-speech-api";
var browser_web_speech_api_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "browser-web-speech-api",
	setup(__props) {
		const { t } = useI18n();
		const router = useRouter();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		providersStore.initializeProvider(providerId);
		const providerMetadata = computed(() => providersStore.getProviderMetadata(providerId));
		const settings = computed({
			get: () => providers.value[providerId] || {},
			set: (value) => {
				providers.value[providerId] = value;
			}
		});
		const language = computed({
			get: () => settings.value?.language || "en-US",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].language = value;
			}
		});
		const continuous = computed({
			get: () => settings.value?.continuous ?? true,
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].continuous = value;
			}
		});
		const interimResults = computed({
			get: () => settings.value?.interimResults ?? true,
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].interimResults = value;
			}
		});
		const languageOptions = [
			{
				label: "English (US)",
				value: "en-US"
			},
			{
				label: "English (UK)",
				value: "en-GB"
			},
			{
				label: "Spanish",
				value: "es-ES"
			},
			{
				label: "French",
				value: "fr-FR"
			},
			{
				label: "German",
				value: "de-DE"
			},
			{
				label: "Italian",
				value: "it-IT"
			},
			{
				label: "Portuguese",
				value: "pt-BR"
			},
			{
				label: "Japanese",
				value: "ja-JP"
			},
			{
				label: "Korean",
				value: "ko-KR"
			},
			{
				label: "Chinese (Simplified)",
				value: "zh-CN"
			},
			{
				label: "Chinese (Traditional)",
				value: "zh-TW"
			},
			{
				label: "Russian",
				value: "ru-RU"
			}
		];
		function ensureProviderSettings() {
			if (!providers.value[providerId]) providers.value[providerId] = {
				language: "en-US",
				continuous: true,
				interimResults: true
			};
		}
		function handleResetSettings() {
			providers.value[providerId] = {
				language: "en-US",
				continuous: true,
				interimResults: true
			};
		}
		const isWebSpeechAPIAvailable = computed(() => {
			return typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window);
		});
		onMounted(async () => {
			ensureProviderSettings();
		});
		const { stopStream, startStream } = useSettingsAudioDevice();
		const { audioInputs, selectedAudioInput, stream } = storeToRefs(useSettingsAudioDevice());
		const isTestingSTT = ref(false);
		const testTranscriptionText = ref("");
		const testTranscriptionError = ref("");
		const testTranscriptionResult = ref(null);
		const isTranscribing = ref(false);
		const testStreamingText = ref("");
		const testStatusMessage = ref("");
		const testStreamWasStarted = ref(false);
		const testRecognitionInstance = ref(null);
		const testAbortController = ref(null);
		function handleStreamStartError() {
			testTranscriptionError.value = "Failed to start audio stream. Please check microphone permissions.";
			testStatusMessage.value = "Error: Failed to start audio stream";
			isTranscribing.value = false;
			isTestingSTT.value = false;
			testStreamWasStarted.value = false;
		}
		async function startSTTTest() {
			if (!selectedAudioInput.value) {
				testTranscriptionError.value = "Please select an audio input device first";
				return;
			}
			if (!isWebSpeechAPIAvailable.value) {
				testTranscriptionError.value = "Web Speech API is not available in this browser. Please use Chrome, Edge, or Safari.";
				return;
			}
			testTranscriptionError.value = "";
			testTranscriptionText.value = "";
			testStreamingText.value = "";
			testStatusMessage.value = "";
			isTestingSTT.value = true;
			isTranscribing.value = true;
			try {
				if (!stream.value) {
					testStatusMessage.value = "Starting audio stream...";
					testStreamWasStarted.value = true;
					await startStream();
					try {
						await until(stream).toBeTruthy({
							timeout: 3e3,
							throwOnTimeout: true
						});
					} catch {
						handleStreamStartError();
						return;
					}
					if (!stream.value) {
						handleStreamStartError();
						return;
					}
				} else testStreamWasStarted.value = false;
				testStatusMessage.value = "Starting Web Speech API transcription...";
				console.info("Starting STT test with Web Speech API (direct call)");
				const abortController = new AbortController();
				testAbortController.value = abortController;
				if (!stream.value) {
					testTranscriptionError.value = "Audio stream is not available";
					testStatusMessage.value = "Error: Audio stream is not available";
					isTranscribing.value = false;
					isTestingSTT.value = false;
					return;
				}
				const result = streamWebSpeechAPITranscription(stream.value, {
					language: language.value,
					continuous: continuous.value,
					interimResults: interimResults.value,
					abortSignal: abortController.signal,
					onSentenceEnd: (delta) => {
						if (delta && delta.trim()) {
							testStreamingText.value += `${delta} `;
							testStatusMessage.value = "Transcribing... (streaming)";
							isTranscribing.value = true;
							console.info("Web Speech API test received sentence:", delta);
						}
					},
					onSpeechEnd: (text) => {
						if (text) {
							testTranscriptionText.value = text;
							testStreamingText.value = "";
							testStatusMessage.value = "Transcription complete!";
							isTranscribing.value = false;
							console.info("Web Speech API test completed with text:", text);
						} else {
							testStatusMessage.value = "Waiting for speech...";
							isTranscribing.value = false;
						}
					}
				});
				testRecognitionInstance.value = result.recognition;
				testTranscriptionResult.value = result;
				testStatusMessage.value = "Listening for speech... (Web Speech API streaming mode)";
				isTranscribing.value = false;
			} catch (err) {
				testTranscriptionError.value = err instanceof Error ? err.message : String(err);
				testStatusMessage.value = `Error: ${testTranscriptionError.value}`;
				isTranscribing.value = false;
				isTestingSTT.value = false;
				console.error("Web Speech API test error:", err);
			}
		}
		async function stopSTTTest() {
			isTestingSTT.value = false;
			isTranscribing.value = false;
			testStatusMessage.value = "Stopped";
			try {
				if (testRecognitionInstance.value) {
					try {
						testRecognitionInstance.value.stop();
					} catch (err) {
						console.warn("Error stopping recognition instance:", err);
					}
					testRecognitionInstance.value = null;
				}
				if (testAbortController.value && !testAbortController.value.signal.aborted) {
					testAbortController.value.abort();
					testAbortController.value = null;
				}
			} catch (err) {
				console.error("Error stopping STT test:", err);
			}
			if (testStreamingText.value.trim() && !testTranscriptionText.value) testTranscriptionText.value = testStreamingText.value.trim();
			if (testStreamWasStarted.value) try {
				stopStream();
				testStreamWasStarted.value = false;
			} catch (err) {
				console.error("Error stopping test stream:", err);
			}
			testTranscriptionResult.value = null;
		}
		onUnmounted(() => {
			stopSTTTest();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(provider_settings_layout_default), {
				"provider-name": providerMetadata.value?.localizedName || "Web Speech API",
				"provider-icon": providerMetadata.value?.icon,
				"provider-icon-color": providerMetadata.value?.iconColor,
				"on-back": () => unref(router).back()
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1, [createVNode(unref(provider_settings_container_default), { class: "w-full md:w-[40%] space-y-6" }, {
					default: withCtx(() => [!isWebSpeechAPIAvailable.value ? (openBlock(), createBlock(unref(alert_default), {
						key: 0,
						type: "error"
					}, {
						title: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" Web Speech API Not Available ", -1)])]),
						content: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode(" Web Speech API is not available in this browser. It requires Chrome, Edge, Safari, or other Chromium-based browsers. This provider cannot be used in your current environment. ", -1)])]),
						_: 1
					})) : (openBlock(), createBlock(unref(alert_default), {
						key: 1,
						type: "info"
					}, {
						title: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode(" Free, Browser-Native Transcription ", -1)])]),
						content: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode(" Web Speech API is a free, browser-native Speech-to-Text solution that requires no API keys or external services. It uses your browser's built-in speech recognition capabilities. ", -1)])]),
						_: 1
					})), createVNode(unref(provider_basic_settings_default), {
						title: unref(t)("settings.pages.providers.common.section.basic.title"),
						description: unref(t)("settings.pages.providers.common.section.basic.description"),
						"on-reset": handleResetSettings
					}, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_2, [
							_cache[13] || (_cache[13] = createBaseVNode("div", { class: "border border-blue-200 rounded-lg bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-900/20" }, [createBaseVNode("div", { class: "flex items-center gap-2 text-blue-700 dark:text-blue-400" }, [createBaseVNode("div", {
								"i-solar:info-circle-line-duotone": "",
								class: "text-sm"
							}), createBaseVNode("span", { class: "text-xs font-medium" }, "No API key required - Web Speech API is free and built into your browser")])], -1)),
							createVNode(unref(field_combobox_select_default), {
								modelValue: language.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => language.value = $event),
								label: "Recognition Language",
								description: "Select the language for speech recognition",
								options: languageOptions,
								layout: "vertical"
							}, null, 8, ["modelValue"]),
							createBaseVNode("div", _hoisted_3, [createBaseVNode("label", _hoisted_4, [withDirectives(createBaseVNode("input", {
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => continuous.value = $event),
								type: "checkbox",
								class: "border-neutral-300 rounded text-primary-600 dark:border-neutral-700 dark:bg-neutral-900 focus:ring-primary-500"
							}, null, 512), [[vModelCheckbox, continuous.value]]), _cache[9] || (_cache[9] = createBaseVNode("span", { class: "text-sm font-medium" }, "Continuous Recognition", -1))]), _cache[10] || (_cache[10] = createBaseVNode("p", { class: "text-xs text-neutral-500 dark:text-neutral-400" }, " Keep listening continuously instead of stopping after each phrase ", -1))]),
							createBaseVNode("div", _hoisted_5, [createBaseVNode("label", _hoisted_6, [withDirectives(createBaseVNode("input", {
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => interimResults.value = $event),
								type: "checkbox",
								class: "border-neutral-300 rounded text-primary-600 dark:border-neutral-700 dark:bg-neutral-900 focus:ring-primary-500"
							}, null, 512), [[vModelCheckbox, interimResults.value]]), _cache[11] || (_cache[11] = createBaseVNode("span", { class: "text-sm font-medium" }, "Show Interim Results", -1))]), _cache[12] || (_cache[12] = createBaseVNode("p", { class: "text-xs text-neutral-500 dark:text-neutral-400" }, " Display partial recognition results in real-time as you speak ", -1))])
						])]),
						_: 1
					}, 8, ["title", "description"])]),
					_: 1
				}), createBaseVNode("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, [
					_cache[27] || (_cache[27] = createBaseVNode("h2", { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-400" }, " Speech-to-Text Test ", -1)),
					_cache[28] || (_cache[28] = createBaseVNode("div", {
						text: "sm neutral-400 dark:neutral-500",
						"mb-2": ""
					}, " Test Web Speech API transcription with your selected audio device. This test will always use Web Speech API regardless of your default hearing provider. ", -1)),
					!isWebSpeechAPIAvailable.value ? (openBlock(), createElementBlock("div", _hoisted_9, [..._cache[14] || (_cache[14] = [createBaseVNode("div", { class: "flex items-center gap-2 text-amber-700 dark:text-amber-400" }, [createBaseVNode("div", {
						"i-solar:warning-circle-line-duotone": "",
						class: "text-lg"
					}), createBaseVNode("span", { class: "text-sm font-medium" }, "Web Speech API is not available in this browser")], -1)])])) : (openBlock(), createElementBlock("div", _hoisted_10, [
						createBaseVNode("div", _hoisted_11, [createVNode(unref(field_combobox_select_default), {
							modelValue: unref(selectedAudioInput),
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(selectedAudioInput) ? selectedAudioInput.value = $event : null),
							label: "Audio Input Device",
							description: "Select the audio input device for testing",
							options: unref(audioInputs).map((input) => ({
								label: input.label || input.deviceId,
								value: input.deviceId
							})),
							placeholder: "Select an audio input device",
							layout: "vertical",
							class: "flex-1"
						}, null, 8, ["modelValue", "options"])]),
						!unref(selectedAudioInput) ? (openBlock(), createElementBlock("div", _hoisted_12, [..._cache[15] || (_cache[15] = [createBaseVNode("div", { class: "flex items-center gap-2 text-amber-700 dark:text-amber-400" }, [createBaseVNode("div", {
							"i-solar:warning-circle-line-duotone": "",
							class: "text-lg"
						}), createBaseVNode("span", { class: "text-sm font-medium" }, "Please select an audio input device to test")], -1)])])) : createCommentVNode("", true),
						createBaseVNode("div", _hoisted_13, [createVNode(unref(button_default), {
							disabled: !unref(selectedAudioInput) || isTranscribing.value && !isTestingSTT.value,
							class: "flex-1",
							onClick: _cache[4] || (_cache[4] = ($event) => isTestingSTT.value ? stopSTTTest() : startSTTTest())
						}, {
							default: withCtx(() => [isTranscribing.value ? (openBlock(), createElementBlock("div", _hoisted_14, [..._cache[16] || (_cache[16] = [createBaseVNode("div", {
								"i-solar:spinner-line-duotone": "",
								"text-lg": ""
							}, null, -1)])])) : isTestingSTT.value ? (openBlock(), createElementBlock("div", _hoisted_15, [..._cache[17] || (_cache[17] = [createBaseVNode("div", {
								"i-solar:stop-circle-line-duotone": "",
								"text-lg": ""
							}, null, -1)])])) : (openBlock(), createElementBlock("div", _hoisted_16, [..._cache[18] || (_cache[18] = [createBaseVNode("div", {
								"i-solar:microphone-line-duotone": "",
								"text-lg": ""
							}, null, -1)])])), createTextVNode(" " + toDisplayString(isTestingSTT.value ? "Stop Test" : isTranscribing.value ? "Transcribing..." : "Start Speech-to-Text Test"), 1)]),
							_: 1
						}, 8, ["disabled"])]),
						testTranscriptionError.value ? (openBlock(), createBlock(unref(error_container_default), {
							key: 1,
							title: "Transcription Error",
							error: testTranscriptionError.value
						}, null, 8, ["error"])) : createCommentVNode("", true),
						testStatusMessage.value ? (openBlock(), createElementBlock("div", _hoisted_17, [createBaseVNode("div", _hoisted_18, [isTranscribing.value ? (openBlock(), createElementBlock("div", _hoisted_19)) : (openBlock(), createElementBlock("div", _hoisted_20)), createBaseVNode("span", _hoisted_21, toDisplayString(testStatusMessage.value), 1)])])) : createCommentVNode("", true),
						_cache[26] || (_cache[26] = createBaseVNode("div", { class: "border border-blue-200 rounded-lg bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-900/20" }, [createBaseVNode("div", { class: "flex items-center gap-2 text-blue-700 dark:text-blue-400" }, [createBaseVNode("div", {
							"i-solar:info-circle-line-duotone": "",
							class: "text-sm"
						}), createBaseVNode("span", { class: "text-xs" }, "Streaming mode: Transcription will appear in real-time as you speak (Web Speech API)")])], -1)),
						createBaseVNode("div", _hoisted_22, [createBaseVNode("div", null, [_cache[20] || (_cache[20] = createBaseVNode("label", { class: "mb-1 block text-sm text-neutral-700 font-medium dark:text-neutral-300" }, " Transcription Result ", -1)), testTranscriptionText.value || testStreamingText.value ? (openBlock(), createElementBlock("div", _hoisted_23, [testStreamingText.value ? (openBlock(), createElementBlock("div", _hoisted_24, [_cache[19] || (_cache[19] = createBaseVNode("div", { class: "mb-2 font-medium" }, " Current transcription (streaming): ", -1)), createBaseVNode("div", _hoisted_25, toDisplayString(testStreamingText.value), 1)])) : createCommentVNode("", true), testTranscriptionText.value ? (openBlock(), createElementBlock("div", _hoisted_26, [testStreamingText.value ? (openBlock(), createElementBlock("div", _hoisted_27, " Final transcription: ")) : createCommentVNode("", true), createBaseVNode("div", _hoisted_28, toDisplayString(testTranscriptionText.value), 1)])) : createCommentVNode("", true)])) : (openBlock(), createElementBlock("div", _hoisted_29, " No transcription yet. Click \"Start Speech-to-Text Test\" and speak into your microphone. "))]), createBaseVNode("div", _hoisted_30, [
							_cache[24] || (_cache[24] = createBaseVNode("div", null, [createTextVNode("Provider: "), createBaseVNode("span", { class: "font-medium" }, "Web Speech API")], -1)),
							createBaseVNode("div", null, [_cache[21] || (_cache[21] = createTextVNode("Language: ", -1)), createBaseVNode("span", _hoisted_31, toDisplayString(language.value), 1)]),
							_cache[25] || (_cache[25] = createBaseVNode("div", null, [createTextVNode("Mode: "), createBaseVNode("span", { class: "font-medium" }, "Streaming (real-time)")], -1)),
							createBaseVNode("div", null, [_cache[22] || (_cache[22] = createTextVNode("Continuous: ", -1)), createBaseVNode("span", _hoisted_32, toDisplayString(continuous.value ? "Yes" : "No"), 1)]),
							createBaseVNode("div", null, [_cache[23] || (_cache[23] = createTextVNode("Interim Results: ", -1)), createBaseVNode("span", _hoisted_33, toDisplayString(interimResults.value ? "Yes" : "No"), 1)])
						])])
					]))
				])])])]),
				_: 1
			}, 8, [
				"provider-name",
				"provider-icon",
				"provider-icon-color",
				"on-back"
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/transcription/browser-web-speech-api.vue
if (typeof route_block_default === "function") route_block_default(browser_web_speech_api_vue_vue_type_script_setup_true_lang_default);
var browser_web_speech_api_default = browser_web_speech_api_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { browser_web_speech_api_default as default };
