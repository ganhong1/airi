import { A as defineComponent, C as createCommentVNode, D as createTextVNode, G as onUnmounted, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, St as ref, W as onMounted, Y as renderList, Z as resolveComponent, _t as isRef, b as computed, h as Fragment, jt as unref, ot as watch, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { C as field_input_default, D as field_checkbox_default, E as field_combobox_select_default, s as button_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { z as until } from "./dist-BtQB_GF6.js";
import { $ as level_meter_default, B as error_container_default, H as radio_card_simple_default, J as threshold_meter_default, U as radio_card_many_select_default, Y as test_dummy_marker_default, Z as time_series_chart_default, nt as useAudioAnalyzer, tt as useAudioRecorder } from "./components-BbB614h0.js";
import { r as useSettingsAudioDevice } from "./settings-CiQYUc5J.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as useAudioContext } from "./audio-vEBuLOxJ.js";
import { t as useAnalytics } from "./use-analytics-CgPAuwLD.js";
import "./composables-Sq_jp5XP.js";
import { n as useHearingStore, t as useHearingSpeechInputPipeline } from "./hearing-pzzGRxVu.js";
import { t as process_worklet_default } from "./process.worklet-C6IeMd8R.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useVAD } from "./vad-Dmo1KtOV.js";
//#region ../../packages/stage-pages/src/pages/settings/modules/hearing.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { flex: "~ col md:row gap-6" };
var _hoisted_2 = {
	bg: "neutral-100 dark:[rgba(0,0,0,0.3)]",
	"rounded-xl": "",
	"p-4": "",
	flex: "~ col gap-4",
	class: "h-fit w-full md:w-[40%]"
};
var _hoisted_3 = { flex: "~ col gap-4" };
var _hoisted_4 = { flex: "~ col gap-4" };
var _hoisted_5 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-500" };
var _hoisted_6 = { text: "neutral-400 dark:neutral-400" };
var _hoisted_7 = { "max-w-full": "" };
var _hoisted_8 = {
	key: 0,
	flex: "~ row gap-4",
	"min-w-0": "",
	"of-x-auto": "",
	"scroll-smooth": "",
	role: "radiogroup"
};
var _hoisted_9 = { key: 1 };
var _hoisted_10 = { key: 0 };
var _hoisted_11 = { flex: "~ col gap-4" };
var _hoisted_12 = { class: "text-lg md:text-2xl" };
var _hoisted_13 = { class: "flex flex-col items-start gap-1 text-neutral-400 md:flex-row md:items-center md:justify-between dark:text-neutral-400" };
var _hoisted_14 = { key: 0 };
var _hoisted_15 = { key: 1 };
var _hoisted_16 = {
	key: 2,
	class: "text-sm text-neutral-400 font-medium dark:text-neutral-400"
};
var _hoisted_17 = {
	key: 0,
	class: "flex items-center justify-center py-4"
};
var _hoisted_18 = {
	key: 2,
	class: "mt-2"
};
var _hoisted_19 = {
	key: 1,
	class: "border-t border-neutral-200 pt-4 dark:border-neutral-700"
};
var _hoisted_20 = { class: "mb-4" };
var _hoisted_21 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-500" };
var _hoisted_22 = { text: "neutral-400 dark:neutral-400" };
var _hoisted_23 = {
	key: 0,
	class: "mt-2 text-xs text-neutral-400 dark:text-neutral-500"
};
var _hoisted_24 = {
	key: 1,
	class: "mt-2 flex items-center gap-1.5 text-xs text-amber-500 dark:text-amber-400"
};
var _hoisted_25 = { class: "border-t border-neutral-200 pt-4 dark:border-neutral-700" };
var _hoisted_26 = { class: "space-y-4" };
var _hoisted_27 = {
	flex: "~ col gap-6",
	class: "w-full md:w-[60%]"
};
var _hoisted_28 = {
	"w-full": "",
	"rounded-xl": ""
};
var _hoisted_29 = {
	class: "mb-4 text-lg text-neutral-500 md:text-2xl dark:text-neutral-400",
	"w-full": ""
};
var _hoisted_30 = { class: "inline-flex items-center gap-4" };
var _hoisted_31 = ["src"];
var _hoisted_32 = {
	key: 1,
	class: "mt-2 text-sm text-neutral-500 dark:text-neutral-400"
};
var _hoisted_33 = { flex: "~ col gap-4" };
var _hoisted_34 = { class: "space-y-4" };
var _hoisted_35 = { class: "space-y-3" };
var _hoisted_36 = {
	key: 1,
	class: "space-y-3"
};
var _hoisted_37 = {
	key: 2,
	class: "space-y-3"
};
var _hoisted_38 = { class: "flex items-center gap-3" };
var _hoisted_39 = { class: "text-sm font-medium" };
var _hoisted_40 = { class: "ml-auto text-xs text-neutral-500" };
var _hoisted_41 = { class: "border-t border-neutral-200 pt-3 dark:border-neutral-700" };
var _hoisted_42 = {
	key: 0,
	class: "mt-3 space-y-2"
};
var _hoisted_43 = {
	key: 0,
	class: "flex items-center gap-2 text-primary-600 dark:text-primary-400"
};
var _hoisted_44 = {
	key: 2,
	class: "flex items-center gap-2 text-green-600 dark:text-green-400"
};
var _hoisted_45 = { class: "ml-auto text-xs text-neutral-500" };
var _hoisted_46 = {
	"w-full": "",
	"rounded-xl": "",
	bg: "neutral-50 dark:[rgba(0,0,0,0.3)]",
	"p-4": "",
	flex: "~ col gap-4"
};
var _hoisted_47 = {
	key: 0,
	class: "border border-amber-200 rounded-lg bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-900/20"
};
var _hoisted_48 = {
	key: 1,
	class: "border border-amber-200 rounded-lg bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-900/20"
};
var _hoisted_49 = {
	key: 2,
	class: "flex flex-col gap-4"
};
var _hoisted_50 = { class: "flex items-center gap-2" };
var _hoisted_51 = {
	key: 0,
	class: "mr-2 animate-spin"
};
var _hoisted_52 = {
	key: 1,
	class: "mr-2"
};
var _hoisted_53 = {
	key: 2,
	class: "mr-2"
};
var _hoisted_54 = {
	key: 1,
	class: "border border-primary-200 rounded-lg bg-primary-50 p-3 dark:border-primary-800 dark:bg-primary-900/20"
};
var _hoisted_55 = { class: "flex items-center gap-2 text-primary-700 dark:text-primary-400" };
var _hoisted_56 = {
	key: 0,
	class: "animate-spin text-sm",
	"i-solar:spinner-line-duotone": ""
};
var _hoisted_57 = {
	key: 1,
	class: "text-sm",
	"i-solar:info-circle-line-duotone": ""
};
var _hoisted_58 = { class: "text-sm font-medium" };
var _hoisted_59 = {
	key: 2,
	class: "border border-blue-200 rounded-lg bg-blue-50 p-3 dark:border-blue-800 dark:bg-blue-900/20"
};
var _hoisted_60 = { class: "space-y-3" };
var _hoisted_61 = {
	key: 0,
	class: "min-h-[100px] border border-neutral-200 rounded-lg bg-white p-3 text-sm dark:border-neutral-700 dark:bg-neutral-900"
};
var _hoisted_62 = {
	key: 0,
	class: "text-neutral-600 dark:text-neutral-400"
};
var _hoisted_63 = { class: "whitespace-pre-wrap" };
var _hoisted_64 = {
	key: 1,
	class: "text-neutral-700 dark:text-neutral-200"
};
var _hoisted_65 = {
	key: 0,
	class: "mb-2 mt-3 border-t border-neutral-200 pt-2 font-medium dark:border-neutral-700"
};
var _hoisted_66 = { class: "whitespace-pre-wrap" };
var _hoisted_67 = {
	key: 1,
	class: "min-h-[100px] border border-neutral-300 rounded-lg border-dashed bg-neutral-50 p-3 text-sm text-neutral-400 dark:border-neutral-700 dark:bg-neutral-900/50 dark:text-neutral-500"
};
var _hoisted_68 = {
	key: 0,
	class: "text-xs text-neutral-500 dark:text-neutral-400"
};
var _hoisted_69 = { class: "font-medium" };
var _hoisted_70 = { key: 0 };
var _hoisted_71 = { class: "font-medium" };
var _hoisted_72 = { class: "font-medium" };
var hearing_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "hearing",
	setup(__props) {
		const { t } = useI18n();
		const hearingStore = useHearingStore();
		const { activeTranscriptionProvider, activeTranscriptionModel, providerModels, activeProviderModelError, isLoadingActiveProviderModels, supportsModelListing, transcriptionModelSearchQuery, activeCustomModelName, autoSendEnabled, autoSendDelay, confidenceThreshold, verboseJsonNotSupported } = storeToRefs(hearingStore);
		const providersStore = useProvidersStore();
		const { configuredTranscriptionProvidersMetadata } = storeToRefs(providersStore);
		const { trackProviderClick } = useAnalytics();
		const { stopStream, startStream } = useSettingsAudioDevice();
		const { audioInputs, selectedAudioInput, stream } = storeToRefs(useSettingsAudioDevice());
		const { startRecord, stopRecord, onStopRecord } = useAudioRecorder(stream);
		const { startAnalyzer, stopAnalyzer, onAnalyzerUpdate, volumeLevel } = useAudioAnalyzer();
		const { audioContext } = storeToRefs(useAudioContext());
		const hearingSpeechInputPipeline = useHearingSpeechInputPipeline();
		const { transcribeForRecording, transcribeForMediaStream, stopStreamingTranscription } = hearingSpeechInputPipeline;
		const { supportsStreamInput, error: transcriptionPipelineError } = storeToRefs(hearingSpeechInputPipeline);
		const animationFrame = ref();
		const error = ref("");
		const isMonitoring = ref(false);
		const transcriptions = ref([]);
		const audios = ref([]);
		const audioCleanups = ref([]);
		const audioURLs = computed(() => {
			return audios.value.map((blob) => {
				const url = URL.createObjectURL(blob);
				audioCleanups.value.push(() => URL.revokeObjectURL(url));
				return url;
			});
		});
		const isTestingSTT = ref(false);
		const testTranscriptionText = ref("");
		const testTranscriptionError = ref("");
		const isTranscribing = ref(false);
		const testStreamingText = ref("");
		const testStatusMessage = ref("");
		const testStreamWasStarted = ref(false);
		const useVADThreshold = ref(.6);
		const useVADMinSilenceDurationMs = ref(800);
		const useVADModel = ref(true);
		const shouldUseStreamInput = computed(() => supportsStreamInput.value && !!stream.value);
		function formatVADThreshold(value) {
			return value.toFixed(2);
		}
		async function handleSpeechStart() {
			if (shouldUseStreamInput.value && stream.value) {
				await transcribeForMediaStream(stream.value, {
					onSentenceEnd: (delta) => {
						transcriptions.value.push(delta);
					},
					onSpeechEnd: (text) => {
						transcriptions.value = [text];
					}
				});
				return;
			}
			startRecord();
		}
		async function handleSpeechEnd() {
			if (shouldUseStreamInput.value) return;
			stopRecord();
		}
		const { init: initVAD, dispose: disposeVAD, isSpeech: isSpeechVAD, isSpeechProb, isSpeechHistory, inferenceError: vadModelError, start: startVAD, loaded: loadedVAD, loading: loadingVAD } = useVAD(process_worklet_default, {
			threshold: useVADThreshold,
			minSilenceDurationMs: useVADMinSilenceDurationMs,
			onSpeechStart: () => {
				handleSpeechStart();
			},
			onSpeechEnd: () => {
				handleSpeechEnd();
			}
		});
		const isSpeechVolume = ref(false);
		const isSpeech = computed(() => {
			if (useVADModel.value && loadedVAD.value) return isSpeechVAD.value;
			return isSpeechVolume.value;
		});
		async function setupAudioMonitoring() {
			try {
				if (!selectedAudioInput.value) {
					console.warn("No audio input device selected");
					return;
				}
				await stopAudioMonitoring();
				await startStream();
				if (!stream.value) {
					console.warn("No audio stream available");
					return;
				}
				const source = audioContext.value.createMediaStreamSource(stream.value);
				const analyzer = startAnalyzer(audioContext.value);
				onAnalyzerUpdate((volumeLevel) => {
					if (!useVADModel.value || !loadedVAD.value) isSpeechVolume.value = volumeLevel > useVADThreshold.value;
				});
				if (analyzer) source.connect(analyzer);
				if (useVADModel.value) {
					await initVAD();
					await startVAD(stream.value);
				}
			} catch (error) {
				console.error("Error setting up audio monitoring:", error);
				vadModelError.value = error instanceof Error ? error.message : String(error);
			}
		}
		async function stopAudioMonitoring() {
			if (animationFrame.value) {
				cancelAnimationFrame(animationFrame.value);
				animationFrame.value = void 0;
			}
			await stopStreamingTranscription(true, activeTranscriptionProvider.value);
			if (stream.value) stopStream();
			stopAnalyzer();
			disposeVAD();
		}
		async function toggleMonitoring() {
			if (!isMonitoring.value) {
				await setupAudioMonitoring();
				isMonitoring.value = true;
			} else {
				await stopAudioMonitoring();
				isMonitoring.value = false;
			}
		}
		const speakingIndicatorClass = computed(() => {
			if (!useVADModel.value || !loadedVAD.value) return isSpeechVolume.value ? "bg-green-500 shadow-lg shadow-green-500/50" : "bg-white dark:bg-neutral-900 border-2 border-neutral-300 dark:border-neutral-600";
			const prob = isSpeechProb.value;
			const threshold = useVADThreshold.value;
			if (prob > threshold) return `bg-green-500 shadow-lg shadow-green-500/50`;
			else if (prob > threshold * .5) return "bg-yellow-500 shadow-lg shadow-yellow-500/30";
			else return "bg-white dark:bg-neutral-900 border-2 border-neutral-300 dark:border-neutral-600";
		});
		function updateCustomModelName(value) {
			const modelValue = value || "";
			activeCustomModelName.value = modelValue;
			activeTranscriptionModel.value = modelValue;
		}
		function syncOpenAICompatibleSettings() {
			if (activeTranscriptionProvider.value !== "openai-compatible-audio-transcription") return;
			const providerConfig = providersStore.getProviderConfig(activeTranscriptionProvider.value);
			if (providerConfig?.model) {
				activeTranscriptionModel.value = providerConfig.model;
				updateCustomModelName(providerConfig.model);
			} else {
				const defaultModel = "whisper-1";
				activeTranscriptionModel.value = defaultModel;
				updateCustomModelName(defaultModel);
			}
		}
		onStopRecord(async (recording) => {
			if (shouldUseStreamInput.value) return;
			if (!recording || recording.size === 0) return;
			if (isTestingSTT.value) {
				testStatusMessage.value = "Transcribing recording...";
				isTranscribing.value = true;
				try {
					const result = await transcribeForRecording(recording);
					if (result) {
						testTranscriptionText.value = result;
						testStatusMessage.value = "Transcription complete!";
						console.info("STT test transcription result:", result);
					} else {
						testTranscriptionError.value = transcriptionPipelineError.value || "No transcription result returned from provider";
						testStatusMessage.value = "Transcription failed";
					}
				} catch (err) {
					testTranscriptionError.value = err instanceof Error ? err.message : String(err);
					testStatusMessage.value = `Error: ${testTranscriptionError.value}`;
					console.error("STT test transcription error:", err);
				} finally {
					isTranscribing.value = false;
					isTestingSTT.value = false;
				}
				return;
			}
			audios.value.push(recording);
			const res = await transcribeForRecording(recording);
			if (res) {
				transcriptions.value.push(res);
				error.value = "";
			} else if (transcriptionPipelineError.value) error.value = transcriptionPipelineError.value;
		});
		async function startSTTTest() {
			if (!activeTranscriptionProvider.value) {
				testTranscriptionError.value = "Please select a transcription provider first";
				return;
			}
			if (!selectedAudioInput.value) {
				testTranscriptionError.value = "Please select an audio input device first";
				return;
			}
			testTranscriptionError.value = "";
			testTranscriptionText.value = "";
			testStreamingText.value = "";
			testStatusMessage.value = "";
			error.value = "";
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
				if (shouldUseStreamInput.value && stream.value) {
					testStatusMessage.value = "Starting streaming transcription...";
					console.info("Starting STT test with streaming input for provider:", activeTranscriptionProvider.value);
					await transcribeForMediaStream(stream.value, {
						onSentenceEnd: (delta) => {
							if (delta && delta.trim()) {
								testStreamingText.value += `${delta} `;
								testStatusMessage.value = "Transcribing... (streaming)";
								isTranscribing.value = true;
								console.info("STT test received sentence:", delta);
							}
						},
						onSpeechEnd: (text) => {
							if (text) {
								testTranscriptionText.value = text;
								testStreamingText.value = "";
								testStatusMessage.value = "Transcription complete!";
								isTranscribing.value = false;
								console.info("STT test completed with text:", text);
							} else {
								testStatusMessage.value = "Waiting for speech...";
								isTranscribing.value = false;
							}
						}
					});
					testStatusMessage.value = "Listening for speech... (streaming mode active)";
					isTranscribing.value = false;
				} else {
					testStatusMessage.value = "Recording audio for transcription... (3 seconds)";
					console.info("Starting STT test with recording-based transcription for provider:", activeTranscriptionProvider.value);
					startRecord();
					setTimeout(async () => {
						stopRecord();
						testStatusMessage.value = "Processing transcription...";
					}, 3e3);
				}
			} catch (err) {
				testTranscriptionError.value = err instanceof Error ? err.message : String(err);
				testStatusMessage.value = `Error: ${testTranscriptionError.value}`;
				isTranscribing.value = false;
				isTestingSTT.value = false;
				console.error("STT test error:", err);
			}
		}
		async function stopSTTTest() {
			isTestingSTT.value = false;
			isTranscribing.value = false;
			testStatusMessage.value = "Stopped";
			try {
				if (shouldUseStreamInput.value) await stopStreamingTranscription(false, activeTranscriptionProvider.value);
				else stopRecord();
			} catch (err) {
				console.error("Error stopping STT test:", err);
			}
			if (testStreamingText.value.trim() && !testTranscriptionText.value) testTranscriptionText.value = testStreamingText.value.trim();
			if (testStreamWasStarted.value && !isMonitoring.value) try {
				stopStream();
				testStreamWasStarted.value = false;
			} catch (err) {
				console.error("Error stopping test stream:", err);
			}
		}
		watch(selectedAudioInput, async () => isMonitoring.value && await setupAudioMonitoring());
		function handleStreamStartError() {
			testTranscriptionError.value = "Failed to start audio stream. Please check microphone permissions.";
			testStatusMessage.value = "Error: Failed to start audio stream";
			isTranscribing.value = false;
			isTestingSTT.value = false;
			testStreamWasStarted.value = false;
		}
		watch(activeTranscriptionProvider, async (provider) => {
			if (!provider) return;
			await hearingStore.loadModelsForProvider(provider);
			syncOpenAICompatibleSettings();
			if (provider === "browser-web-speech-api" && !activeTranscriptionModel.value) {
				const models = providerModels.value;
				if (models.length > 0) {
					activeTranscriptionModel.value = models[0].id;
					console.info("Auto-selected Web Speech API model:", models[0].id);
				}
			}
		}, { immediate: true });
		onMounted(async () => {
			syncOpenAICompatibleSettings();
		});
		onUnmounted(() => {
			stopSTTTest();
			stopAudioMonitoring();
			disposeVAD();
			if (shouldUseStreamInput.value) stopStreamingTranscription(true, activeTranscriptionProvider.value).catch((err) => {
				console.warn("[Hearing Module] Error cleaning up transcription session on unmount:", err);
			});
			audioCleanups.value.forEach((cleanup) => cleanup());
		});
		return (_ctx, _cache) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [
				createBaseVNode("div", null, [createVNode(unref(field_combobox_select_default), {
					modelValue: unref(selectedAudioInput),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(selectedAudioInput) ? selectedAudioInput.value = $event : null),
					label: "Audio Input Device",
					description: "Select the audio input device for your hearing module.",
					options: unref(audioInputs).map((input) => ({
						label: input.label || input.deviceId,
						value: input.deviceId
					})),
					placeholder: "Select an audio input device",
					layout: "vertical"
				}, null, 8, ["modelValue", "options"])]),
				createBaseVNode("div", _hoisted_4, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_5, toDisplayString(unref(t)("settings.pages.providers.title")), 1), createBaseVNode("div", _hoisted_6, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.hearing.sections.section.provider-selection.description")), 1)])]), createBaseVNode("div", _hoisted_7, [unref(configuredTranscriptionProvidersMetadata).length > 0 ? (openBlock(), createElementBlock("fieldset", _hoisted_8, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(configuredTranscriptionProvidersMetadata), (metadata) => {
					return openBlock(), createBlock(unref(radio_card_simple_default), {
						id: metadata.id,
						key: metadata.id,
						modelValue: unref(activeTranscriptionProvider),
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(activeTranscriptionProvider) ? activeTranscriptionProvider.value = $event : null),
						name: "provider",
						value: metadata.id,
						title: metadata.localizedName || "Unknown",
						description: metadata.localizedDescription,
						onClick: ($event) => unref(trackProviderClick)(metadata.id, "hearing")
					}, null, 8, [
						"id",
						"modelValue",
						"value",
						"title",
						"description",
						"onClick"
					]);
				}), 128)), createVNode(_component_RouterLink, {
					to: "/settings/providers#transcription",
					border: "2px solid",
					class: "border-neutral-100 bg-white dark:border-neutral-900 hover:border-primary-500/30 dark:bg-neutral-900/20 dark:hover:border-primary-400/30",
					flex: "~ col items-center justify-center",
					transition: "all duration-200 ease-in-out",
					relative: "",
					"min-w-50": "",
					"w-fit": "",
					"rounded-xl": "",
					"p-4": ""
				}, {
					default: withCtx(() => [..._cache[12] || (_cache[12] = [createBaseVNode("div", {
						"i-solar:add-circle-line-duotone": "",
						class: "text-2xl text-neutral-500 dark:text-neutral-500"
					}, null, -1), createBaseVNode("div", {
						class: "bg-dotted-neutral-200/80 dark:bg-dotted-neutral-700/50",
						absolute: "",
						"inset-0": "",
						"z--1": "",
						style: {
							"background-size": "10px 10px",
							"mask-image": "linear-gradient(165deg, white 30%, transparent 50%)"
						}
					}, null, -1)])]),
					_: 1
				})])) : (openBlock(), createElementBlock("div", _hoisted_9, [createVNode(_component_RouterLink, {
					class: "flex items-center gap-3 rounded-lg p-4",
					border: "2 dashed neutral-200 dark:neutral-800",
					bg: "neutral-50 dark:neutral-800",
					transition: "colors duration-200 ease-in-out",
					to: "/settings/providers"
				}, {
					default: withCtx(() => [..._cache[13] || (_cache[13] = [
						createBaseVNode("div", {
							"i-solar:warning-circle-line-duotone": "",
							class: "text-2xl text-amber-500 dark:text-amber-400"
						}, null, -1),
						createBaseVNode("div", { class: "flex flex-col" }, [createBaseVNode("span", { class: "font-medium" }, "No Providers Configured"), createBaseVNode("span", { class: "text-sm text-neutral-400 dark:text-neutral-500" }, "Click here to set up your Transcription providers")], -1),
						createBaseVNode("div", {
							"i-solar:arrow-right-line-duotone": "",
							class: "ml-auto text-xl text-neutral-400 dark:text-neutral-500"
						}, null, -1)
					])]),
					_: 1
				})]))])]),
				unref(activeTranscriptionProvider) ? (openBlock(), createElementBlock("div", _hoisted_10, [createBaseVNode("div", _hoisted_11, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_12, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.title")), 1), createBaseVNode("div", _hoisted_13, [unref(supportsModelListing) && unref(providerModels).length > 0 ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.subtitle")), 1)) : (openBlock(), createElementBlock("span", _hoisted_15, " Enter the transcription model to use (e.g., 'whisper-1', 'gpt-4o-transcribe') ")), unref(activeTranscriptionModel) ? (openBlock(), createElementBlock("span", _hoisted_16, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.current_model_label")) + " " + toDisplayString(unref(activeTranscriptionModel)), 1)) : createCommentVNode("", true)])]), unref(isLoadingActiveProviderModels) && unref(supportsModelListing) ? (openBlock(), createElementBlock("div", _hoisted_17, [_cache[14] || (_cache[14] = createBaseVNode("div", { class: "mr-2 animate-spin" }, [createBaseVNode("div", {
					"i-solar:spinner-line-duotone": "",
					"text-xl": ""
				})], -1)), createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.loading")), 1)])) : unref(activeProviderModelError) && unref(supportsModelListing) ? (openBlock(), createBlock(unref(error_container_default), {
					key: 1,
					title: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.error"),
					error: unref(activeProviderModelError)
				}, null, 8, ["title", "error"])) : !unref(supportsModelListing) || unref(activeTranscriptionProvider) === "openai-compatible-audio-transcription" && unref(providerModels).length === 0 && !unref(isLoadingActiveProviderModels) ? (openBlock(), createElementBlock("div", _hoisted_18, [createVNode(unref(field_input_default), {
					"model-value": unref(activeTranscriptionModel) || unref(activeCustomModelName) || "",
					placeholder: "whisper-1",
					"onUpdate:modelValue": updateCustomModelName
				}, null, 8, ["model-value"])])) : unref(providerModels).length === 0 && !unref(isLoadingActiveProviderModels) && unref(supportsModelListing) ? (openBlock(), createBlock(unref(alert_default), {
					key: 3,
					type: "warning"
				}, {
					title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_models")), 1)]),
					content: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_models_description")), 1)]),
					_: 1
				})) : unref(providerModels).length > 0 && unref(supportsModelListing) ? (openBlock(), createBlock(unref(radio_card_many_select_default), {
					key: 4,
					modelValue: unref(activeTranscriptionModel),
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(activeTranscriptionModel) ? activeTranscriptionModel.value = $event : null),
					"search-query": unref(transcriptionModelSearchQuery),
					"onUpdate:searchQuery": _cache[3] || (_cache[3] = ($event) => isRef(transcriptionModelSearchQuery) ? transcriptionModelSearchQuery.value = $event : null),
					items: unref(providerModels).sort((a, b) => a.id === unref(activeTranscriptionModel) ? -1 : b.id === unref(activeTranscriptionModel) ? 1 : 0),
					searchable: true,
					"search-placeholder": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.search_placeholder"),
					"search-no-results-title": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_search_results"),
					"search-no-results-description": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_search_results_description", { query: unref(transcriptionModelSearchQuery) }),
					"search-results-text": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.search_results", {
						count: "{count}",
						total: "{total}"
					}),
					"custom-input-placeholder": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.custom_model_placeholder"),
					"expand-button-text": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.expand"),
					"collapse-button-text": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.collapse"),
					"expanded-class": "mb-12",
					"onUpdate:customValue": updateCustomModelName
				}, null, 8, [
					"modelValue",
					"search-query",
					"items",
					"search-placeholder",
					"search-no-results-title",
					"search-no-results-description",
					"search-results-text",
					"custom-input-placeholder",
					"expand-button-text",
					"collapse-button-text"
				])) : createCommentVNode("", true)])])) : createCommentVNode("", true),
				!unref(supportsStreamInput) ? (openBlock(), createElementBlock("div", _hoisted_19, [
					createBaseVNode("div", _hoisted_20, [createBaseVNode("h2", _hoisted_21, toDisplayString(unref(t)("settings.pages.modules.hearing.sections.section.confidence-threshold.title")), 1), createBaseVNode("div", _hoisted_22, toDisplayString(unref(t)("settings.pages.modules.hearing.sections.section.confidence-threshold.description")), 1)]),
					createVNode(unref(field_range_default), {
						modelValue: unref(confidenceThreshold),
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(confidenceThreshold) ? confidenceThreshold.value = $event : null),
						min: unref(-3),
						max: 0,
						step: .1,
						"format-value": (value) => value <= unref(-3) ? unref(t)("settings.pages.modules.hearing.sections.section.confidence-threshold.disabled") : value.toFixed(1)
					}, null, 8, [
						"modelValue",
						"min",
						"format-value"
					]),
					unref(confidenceThreshold) > unref(-3) ? (openBlock(), createElementBlock("div", _hoisted_23, toDisplayString(unref(t)("settings.pages.modules.hearing.sections.section.confidence-threshold.verbose-json-note")), 1)) : createCommentVNode("", true),
					unref(verboseJsonNotSupported) ? (openBlock(), createElementBlock("div", _hoisted_24, [_cache[15] || (_cache[15] = createBaseVNode("div", {
						"i-solar:warning-circle-line-duotone": "",
						class: "shrink-0"
					}, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.modules.hearing.sections.section.confidence-threshold.verbose-json-unsupported")), 1)])) : createCommentVNode("", true)
				])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_25, [_cache[16] || (_cache[16] = createBaseVNode("div", { class: "mb-4" }, [createBaseVNode("h2", { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-500" }, " Auto-send Settings "), createBaseVNode("div", { text: "neutral-400 dark:neutral-400" }, " Configure automatic sending of transcribed text to chat ")], -1)), createBaseVNode("div", _hoisted_26, [createVNode(unref(field_checkbox_default), {
					modelValue: unref(autoSendEnabled),
					"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isRef(autoSendEnabled) ? autoSendEnabled.value = $event : null),
					label: "Auto-send transcribed text",
					description: "Automatically send transcribed text to chat after a delay. This may consume tokens, so disable if you want to manually review and edit transcriptions before sending."
				}, null, 8, ["modelValue"]), unref(autoSendEnabled) ? (openBlock(), createBlock(unref(field_range_default), {
					key: 0,
					modelValue: unref(autoSendDelay),
					"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => isRef(autoSendDelay) ? autoSendDelay.value = $event : null),
					label: "Auto-send delay",
					description: "Delay in milliseconds before automatically sending transcribed text (0 = send immediately, recommended: 1000-3000ms)",
					min: 0,
					max: 1e4,
					step: 100,
					"format-value": (value) => value === 0 ? "Immediate" : `${(value / 1e3).toFixed(1)}s`
				}, null, 8, ["modelValue", "format-value"])) : createCommentVNode("", true)])])
			])]), createBaseVNode("div", _hoisted_27, [createBaseVNode("div", _hoisted_28, [
				createBaseVNode("h2", _hoisted_29, [createBaseVNode("div", _hoisted_30, [createVNode(unref(test_dummy_marker_default)), createBaseVNode("div", null, toDisplayString(unref(t)("settings.pages.providers.provider.elevenlabs.playground.title")), 1)])]),
				error.value ? (openBlock(), createBlock(unref(error_container_default), {
					key: 0,
					title: "Error occurred",
					error: error.value,
					"mb-4": ""
				}, null, 8, ["error"])) : createCommentVNode("", true),
				createVNode(unref(button_default), {
					class: "mb-4",
					"w-full": "",
					onClick: toggleMonitoring
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(isMonitoring.value ? "Stop Monitoring" : "Start Monitoring"), 1)]),
					_: 1
				}),
				createBaseVNode("div", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(transcriptions.value, (transcription, index) => {
					return openBlock(), createElementBlock("div", {
						key: index,
						class: "mb-2"
					}, [audioURLs.value[index] ? (openBlock(), createElementBlock("audio", {
						key: 0,
						src: audioURLs.value[index],
						controls: "",
						class: "w-full"
					}, null, 8, _hoisted_31)) : createCommentVNode("", true), transcription ? (openBlock(), createElementBlock("div", _hoisted_32, toDisplayString(transcription), 1)) : createCommentVNode("", true)]);
				}), 128))]),
				createBaseVNode("div", _hoisted_33, [createBaseVNode("div", _hoisted_34, [createBaseVNode("div", _hoisted_35, [
					createVNode(unref(level_meter_default), {
						level: unref(volumeLevel),
						label: "Input Level"
					}, null, 8, ["level"]),
					useVADModel.value && unref(loadedVAD) ? (openBlock(), createBlock(unref(threshold_meter_default), {
						key: 0,
						value: unref(isSpeechProb),
						threshold: useVADThreshold.value,
						label: "Probability of Speech",
						"below-label": "Silence",
						"above-label": "Speech",
						"threshold-label": "Detection threshold"
					}, null, 8, ["value", "threshold"])) : createCommentVNode("", true),
					useVADModel.value && unref(loadedVAD) ? (openBlock(), createElementBlock("div", _hoisted_36, [createVNode(unref(field_range_default), {
						modelValue: useVADThreshold.value,
						"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => useVADThreshold.value = $event),
						label: "Sensitivity",
						description: "Adjust the threshold for speech detection",
						min: .1,
						max: .9,
						step: .05,
						"format-value": formatVADThreshold
					}, null, 8, ["modelValue"]), createVNode(unref(field_range_default), {
						modelValue: useVADMinSilenceDurationMs.value,
						"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => useVADMinSilenceDurationMs.value = $event),
						label: "Pause Before Stop",
						description: "How long silence must last before speech is considered finished",
						min: 200,
						max: 1500,
						step: 50,
						"format-value": (value) => `${value} ms`
					}, null, 8, ["modelValue", "format-value"])])) : (openBlock(), createElementBlock("div", _hoisted_37, [createVNode(unref(field_range_default), {
						modelValue: useVADThreshold.value,
						"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => useVADThreshold.value = $event),
						label: "Sensitivity",
						description: "Adjust the threshold for speech detection",
						min: 1,
						max: 80,
						step: 1,
						"format-value": (value) => `${value}%`
					}, null, 8, ["modelValue", "format-value"])])),
					createBaseVNode("div", _hoisted_38, [
						createBaseVNode("div", { class: normalizeClass(["h-4 w-4 rounded-full transition-all duration-200", speakingIndicatorClass.value]) }, null, 2),
						createBaseVNode("span", _hoisted_39, toDisplayString(isSpeech.value ? "Speaking Detected" : "Silence"), 1),
						createBaseVNode("span", _hoisted_40, toDisplayString(useVADModel.value && unref(loadedVAD) ? "Model Based" : "Volume Based"), 1)
					]),
					createBaseVNode("div", _hoisted_41, [createVNode(unref(field_checkbox_default), {
						modelValue: useVADModel.value,
						"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => useVADModel.value = $event),
						label: "Model Based",
						description: "Use AI models for more accurate speech detection"
					}, null, 8, ["modelValue"]), useVADModel.value ? (openBlock(), createElementBlock("div", _hoisted_42, [unref(loadingVAD) ? (openBlock(), createElementBlock("div", _hoisted_43, [..._cache[17] || (_cache[17] = [createBaseVNode("div", {
						class: "animate-spin text-sm",
						"i-solar:spinner-line-duotone": ""
					}, null, -1), createBaseVNode("span", { class: "text-sm" }, "Loading...", -1)])])) : unref(vadModelError) ? (openBlock(), createBlock(unref(error_container_default), {
						key: 1,
						title: "Inference error",
						error: unref(vadModelError)
					}, null, 8, ["error"])) : unref(loadedVAD) ? (openBlock(), createElementBlock("div", _hoisted_44, [
						_cache[18] || (_cache[18] = createBaseVNode("div", {
							class: "text-sm",
							"i-solar:check-circle-bold-duotone": ""
						}, null, -1)),
						_cache[19] || (_cache[19] = createBaseVNode("span", { class: "text-sm" }, "Activated", -1)),
						createBaseVNode("span", _hoisted_45, " Probability: " + toDisplayString((unref(isSpeechProb) * 100).toFixed(1)) + "% ", 1)
					])) : createCommentVNode("", true)])) : createCommentVNode("", true)]),
					useVADModel.value && unref(loadedVAD) ? (openBlock(), createBlock(unref(time_series_chart_default), {
						key: 3,
						history: unref(isSpeechHistory),
						"current-value": unref(isSpeechProb),
						threshold: useVADThreshold.value,
						"is-active": isSpeech.value,
						title: "Voice Activity",
						subtitle: "Last 2 seconds",
						"active-label": "Speaking",
						"active-legend-label": "Voice detected",
						"inactive-legend-label": "Silence",
						"threshold-label": "Speech threshold",
						"format-threshold": formatVADThreshold
					}, null, 8, [
						"history",
						"current-value",
						"threshold",
						"is-active"
					])) : createCommentVNode("", true)
				])])])
			]), createBaseVNode("div", _hoisted_46, [
				_cache[31] || (_cache[31] = createBaseVNode("h2", { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-400" }, " Speech-to-Text Test ", -1)),
				_cache[32] || (_cache[32] = createBaseVNode("div", {
					text: "sm neutral-400 dark:neutral-500",
					"mb-2": ""
				}, " Test your transcription provider with the selected audio device. This will help verify that STT is working correctly. ", -1)),
				!unref(activeTranscriptionProvider) ? (openBlock(), createElementBlock("div", _hoisted_47, [..._cache[20] || (_cache[20] = [createBaseVNode("div", { class: "flex items-center gap-2 text-amber-700 dark:text-amber-400" }, [createBaseVNode("div", {
					"i-solar:warning-circle-line-duotone": "",
					class: "text-lg"
				}), createBaseVNode("span", { class: "text-sm font-medium" }, "Please select a transcription provider above to test")], -1)])])) : !unref(selectedAudioInput) ? (openBlock(), createElementBlock("div", _hoisted_48, [..._cache[21] || (_cache[21] = [createBaseVNode("div", { class: "flex items-center gap-2 text-amber-700 dark:text-amber-400" }, [createBaseVNode("div", {
					"i-solar:warning-circle-line-duotone": "",
					class: "text-lg"
				}), createBaseVNode("span", { class: "text-sm font-medium" }, "Please select an audio input device to test")], -1)])])) : (openBlock(), createElementBlock("div", _hoisted_49, [
					createBaseVNode("div", _hoisted_50, [createVNode(unref(button_default), {
						disabled: isTranscribing.value && !isTestingSTT.value,
						class: "flex-1",
						onClick: _cache[11] || (_cache[11] = ($event) => isTestingSTT.value ? stopSTTTest() : startSTTTest())
					}, {
						default: withCtx(() => [isTranscribing.value ? (openBlock(), createElementBlock("div", _hoisted_51, [..._cache[22] || (_cache[22] = [createBaseVNode("div", {
							"i-solar:spinner-line-duotone": "",
							"text-lg": ""
						}, null, -1)])])) : isTestingSTT.value ? (openBlock(), createElementBlock("div", _hoisted_52, [..._cache[23] || (_cache[23] = [createBaseVNode("div", {
							"i-solar:stop-circle-line-duotone": "",
							"text-lg": ""
						}, null, -1)])])) : (openBlock(), createElementBlock("div", _hoisted_53, [..._cache[24] || (_cache[24] = [createBaseVNode("div", {
							"i-solar:microphone-line-duotone": "",
							"text-lg": ""
						}, null, -1)])])), createTextVNode(" " + toDisplayString(isTestingSTT.value ? "Stop Test" : isTranscribing.value ? "Transcribing..." : "Start Speech-to-Text Test"), 1)]),
						_: 1
					}, 8, ["disabled"])]),
					testTranscriptionError.value ? (openBlock(), createBlock(unref(error_container_default), {
						key: 0,
						title: "Transcription Error",
						error: testTranscriptionError.value
					}, null, 8, ["error"])) : createCommentVNode("", true),
					testStatusMessage.value ? (openBlock(), createElementBlock("div", _hoisted_54, [createBaseVNode("div", _hoisted_55, [isTranscribing.value ? (openBlock(), createElementBlock("div", _hoisted_56)) : (openBlock(), createElementBlock("div", _hoisted_57)), createBaseVNode("span", _hoisted_58, toDisplayString(testStatusMessage.value), 1)])])) : createCommentVNode("", true),
					shouldUseStreamInput.value ? (openBlock(), createElementBlock("div", _hoisted_59, [..._cache[25] || (_cache[25] = [createBaseVNode("div", { class: "flex items-center gap-2 text-blue-700 dark:text-blue-400" }, [createBaseVNode("div", {
						"i-solar:info-circle-line-duotone": "",
						class: "text-sm"
					}), createBaseVNode("span", { class: "text-xs" }, "Streaming mode: Transcription will appear in real-time as you speak")], -1)])])) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_60, [createBaseVNode("div", null, [_cache[27] || (_cache[27] = createBaseVNode("label", { class: "mb-1 block text-sm text-neutral-700 font-medium dark:text-neutral-300" }, " Transcription Result ", -1)), testTranscriptionText.value || testStreamingText.value ? (openBlock(), createElementBlock("div", _hoisted_61, [testStreamingText.value && shouldUseStreamInput.value ? (openBlock(), createElementBlock("div", _hoisted_62, [_cache[26] || (_cache[26] = createBaseVNode("div", { class: "mb-2 font-medium" }, " Current transcription (streaming): ", -1)), createBaseVNode("div", _hoisted_63, toDisplayString(testStreamingText.value), 1)])) : createCommentVNode("", true), testTranscriptionText.value ? (openBlock(), createElementBlock("div", _hoisted_64, [testStreamingText.value && shouldUseStreamInput.value ? (openBlock(), createElementBlock("div", _hoisted_65, " Final transcription: ")) : createCommentVNode("", true), createBaseVNode("div", _hoisted_66, toDisplayString(testTranscriptionText.value), 1)])) : createCommentVNode("", true)])) : (openBlock(), createElementBlock("div", _hoisted_67, " No transcription yet. Click \"Start Speech-to-Text Test\" and speak into your microphone. "))]), unref(activeTranscriptionProvider) ? (openBlock(), createElementBlock("div", _hoisted_68, [
						createBaseVNode("div", null, [_cache[28] || (_cache[28] = createTextVNode("Provider: ", -1)), createBaseVNode("span", _hoisted_69, toDisplayString(unref(configuredTranscriptionProvidersMetadata).find((p) => p.id === unref(activeTranscriptionProvider))?.localizedName || unref(activeTranscriptionProvider)), 1)]),
						unref(activeTranscriptionModel) ? (openBlock(), createElementBlock("div", _hoisted_70, [_cache[29] || (_cache[29] = createTextVNode(" Model: ", -1)), createBaseVNode("span", _hoisted_71, toDisplayString(unref(activeTranscriptionModel)), 1)])) : createCommentVNode("", true),
						createBaseVNode("div", null, [_cache[30] || (_cache[30] = createTextVNode("Mode: ", -1)), createBaseVNode("span", _hoisted_72, toDisplayString(shouldUseStreamInput.value ? "Streaming (real-time)" : "Recording (file-based)"), 1)])
					])) : createCommentVNode("", true)])
				]))
			])])]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/modules/hearing.vue
if (typeof route_block_default === "function") route_block_default(hearing_vue_vue_type_script_setup_true_lang_default);
var hearing_default = hearing_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { hearing_default as default };
