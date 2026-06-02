import { A as defineComponent, C as createCommentVNode, D as createTextVNode, H as onBeforeUnmount, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, St as ref, Tt as shallowRef, Y as renderList, b as computed, bt as reactive, h as Fragment, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { C as field_input_default, E as field_combobox_select_default, s as button_default } from "./src-B9AWYGn3.js";
import { _ as provider_settings_container_default, g as provider_settings_layout_default, v as provider_basic_settings_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useHearingStore } from "./hearing-pzzGRxVu.js";
import { t as process_worklet_default } from "./process.worklet-C6IeMd8R.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useProviderValidation } from "./use-provider-validation-D9C7yDy1.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/transcription/aliyun-nls-transcription.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "flex flex-col gap-6 md:flex-row" };
var _hoisted_2 = { class: "w-full flex items-center justify-between" };
var _hoisted_3 = { class: "whitespace-pre-wrap break-all" };
var _hoisted_4 = { class: "w-full flex flex-1 flex-col gap-6" };
var _hoisted_5 = { class: "border border-neutral-200/80 rounded-xl bg-neutral-50/60 p-4 dark:border-neutral-700 dark:bg-neutral-900/40" };
var _hoisted_6 = { class: "flex flex-wrap items-center justify-between gap-3" };
var _hoisted_7 = { class: "space-x-3" };
var _hoisted_8 = { class: "text-sm text-neutral-500 dark:text-neutral-400" };
var _hoisted_9 = {
	key: 0,
	class: "rounded bg-red-500/10 px-2 py-0.5 text-xs text-red-500"
};
var _hoisted_10 = {
	key: 1,
	class: "rounded bg-blue-500/10 px-2 py-0.5 text-xs text-blue-500"
};
var _hoisted_11 = {
	key: 0,
	class: "mt-3 text-sm text-red-500"
};
var _hoisted_12 = { class: "border border-neutral-200/80 rounded-xl bg-neutral-50/60 p-4 dark:border-neutral-700 dark:bg-neutral-900/40" };
var _hoisted_13 = {
	key: 0,
	class: "mt-3 text-sm text-neutral-500 dark:text-neutral-400"
};
var _hoisted_14 = { class: "mt-1 font-medium" };
var _hoisted_15 = {
	key: 1,
	class: "mt-3 text-sm text-neutral-400 dark:text-neutral-600"
};
var _hoisted_16 = { class: "mt-4 text-sm space-y-3" };
var _hoisted_17 = { class: "mt-0.5 rounded bg-neutral-200/80 px-2 py-0.5 text-xs text-neutral-700 dark:bg-neutral-800/70 dark:text-neutral-200" };
var _hoisted_18 = {
	key: 0,
	class: "text-xs text-neutral-400"
};
var providerId = "aliyun-nls-transcription";
var defaultModel = "aliyun-nls-v1";
var SAMPLE_RATE = 16e3;
var aliyun_nls_transcription_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "aliyun-nls-transcription",
	setup(__props) {
		const regionOptions = [
			{
				label: "cn-shanghai",
				value: "cn-shanghai"
			},
			{
				label: "cn-beijing",
				value: "cn-beijing"
			},
			{
				label: "cn-shenzhen",
				value: "cn-shenzhen"
			},
			{
				label: "cn-shanghai (internal)",
				value: "cn-shanghai-internal"
			},
			{
				label: "cn-beijing (internal)",
				value: "cn-beijing-internal"
			},
			{
				label: "cn-shenzhen (internal)",
				value: "cn-shenzhen-internal"
			}
		];
		const hearingStore = useHearingStore();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		providersStore.initializeProvider(providerId);
		const credentials = reactive({
			get accessKeyId() {
				return providers.value[providerId]?.accessKeyId || "";
			},
			set accessKeyId(value) {
				ensureProviderCredentials();
				providers.value[providerId].accessKeyId = value;
			},
			get accessKeySecret() {
				return providers.value[providerId]?.accessKeySecret || "";
			},
			set accessKeySecret(value) {
				ensureProviderCredentials();
				providers.value[providerId].accessKeySecret = value;
			},
			get appKey() {
				return providers.value[providerId]?.appKey || "";
			},
			set appKey(value) {
				ensureProviderCredentials();
				providers.value[providerId].appKey = value;
			},
			get region() {
				return providers.value[providerId]?.region || "cn-shanghai";
			},
			set region(value) {
				ensureProviderCredentials();
				providers.value[providerId].region = value;
			}
		});
		function ensureProviderCredentials() {
			if (!providers.value[providerId]) providers.value[providerId] = {
				accessKeyId: "",
				accessKeySecret: "",
				appKey: "",
				region: "cn-shanghai"
			};
		}
		const credentialsReady = computed(() => {
			return Boolean(credentials.accessKeyId.trim() && credentials.accessKeySecret.trim() && credentials.appKey.trim());
		});
		const isRecording = ref(false);
		const isStreaming = ref(false);
		const errorMessage = ref(null);
		const currentPartial = ref("");
		const transcripts = ref([]);
		const audioContext = shallowRef();
		const workletNode = shallowRef();
		const mediaStream = shallowRef();
		const mediaStreamSource = shallowRef();
		const audioStreamController = shallowRef();
		const transcriptionAbortController = shallowRef();
		const activeTranscription = shallowRef(null);
		const transcriptionTextPromise = shallowRef(null);
		const canStart = computed(() => credentialsReady.value && !isRecording.value && !isStreaming.value);
		const canStop = computed(() => isRecording.value || isStreaming.value);
		const canAbort = computed(() => isStreaming.value && Boolean(transcriptionAbortController.value));
		const { t, router, providerMetadata, isValidating, isValid, validationMessage, handleResetSettings, forceValid } = useProviderValidation(providerId);
		function float32ToInt16(buffer) {
			const output = new Int16Array(buffer.length);
			for (let i = 0; i < buffer.length; i++) {
				const value = Math.max(-1, Math.min(1, buffer[i]));
				output[i] = value < 0 ? value * 32768 : value * 32767;
			}
			return output;
		}
		async function initializeAudioGraph(stream) {
			const context = new AudioContext({
				sampleRate: SAMPLE_RATE,
				latencyHint: "interactive"
			});
			await context.audioWorklet.addModule(process_worklet_default);
			const node = new AudioWorkletNode(context, "vad-audio-worklet-processor");
			node.port.onmessage = ({ data }) => {
				const buffer = data.buffer;
				const controller = audioStreamController.value;
				if (!buffer || !controller) return;
				const pcm16 = float32ToInt16(buffer);
				controller.enqueue(pcm16.buffer.slice(0));
			};
			const source = context.createMediaStreamSource(stream);
			source.connect(node);
			const silentGain = context.createGain();
			silentGain.gain.value = 0;
			node.connect(silentGain);
			silentGain.connect(context.destination);
			audioContext.value = context;
			workletNode.value = node;
			mediaStreamSource.value = source;
		}
		function resetTranscriptionOutput() {
			currentPartial.value = "";
			transcripts.value = [];
		}
		function handleServerEvent(event) {
			switch (event.header.name) {
				case "TranscriptionResultChanged": {
					const payload = event.payload;
					currentPartial.value = payload.result;
					upsertTranscript(payload.index, payload.result, false);
					break;
				}
				case "SentenceEnd": {
					const payload = event.payload;
					currentPartial.value = "";
					upsertTranscript(payload.index, payload.result, true);
					break;
				}
				default: break;
			}
		}
		function upsertTranscript(index, text, final) {
			const existingIndex = transcripts.value.findIndex((entry) => entry.index === index);
			if (existingIndex >= 0) {
				const existing = transcripts.value[existingIndex];
				transcripts.value.splice(existingIndex, 1, {
					index,
					text,
					final: existing.final || final
				});
			} else transcripts.value.push({
				index,
				text,
				final
			});
			transcripts.value.sort((a, b) => a.index - b.index);
		}
		async function startStreaming() {
			if (!canStart.value) return;
			errorMessage.value = null;
			resetTranscriptionOutput();
			const abortController = new AbortController();
			transcriptionAbortController.value = abortController;
			const audioStream = new ReadableStream({
				start(controller) {
					audioStreamController.value = controller;
				},
				cancel: () => {
					audioStreamController.value = void 0;
				}
			});
			try {
				const provider = await providersStore.getProviderInstance(providerId);
				if (!provider) throw new Error("Failed to initialize Aliyun NLS provider.");
				const result = await hearingStore.transcription(providerId, provider, defaultModel, { inputAudioStream: audioStream }, void 0, { providerOptions: {
					abortSignal: abortController.signal,
					hooks: { onServerEvent: (event) => {
						handleServerEvent(event);
					} },
					onSessionTerminated: async (error) => {
						if (error) errorMessage.value = error instanceof Error ? error.message : String(error);
						isStreaming.value = false;
						transcriptionAbortController.value = void 0;
					},
					sessionOptions: {
						format: "pcm",
						sample_rate: SAMPLE_RATE,
						enable_punctuation_prediction: true
					}
				} });
				if (result.mode !== "stream") throw new Error("Aliyun NLS returned a non-streaming result unexpectedly.");
				activeTranscription.value = result;
				transcriptionTextPromise.value = result.text.catch((error) => {
					errorMessage.value = error instanceof Error ? error.message : String(error);
					throw error;
				});
				const stream = await navigator.mediaDevices.getUserMedia({ audio: {
					channelCount: 1,
					sampleRate: SAMPLE_RATE,
					echoCancellation: true,
					noiseSuppression: true,
					autoGainControl: true
				} });
				mediaStream.value = stream;
				await initializeAudioGraph(stream);
				if (audioContext.value?.state === "suspended") await audioContext.value.resume();
				isRecording.value = true;
				isStreaming.value = true;
			} catch (error) {
				errorMessage.value = error instanceof Error ? error.message : String(error);
				await stopStreaming();
			}
		}
		async function stopStreaming() {
			try {
				workletNode.value?.port.postMessage({ type: "stop" });
			} catch {}
			if (mediaStreamSource.value) {
				mediaStreamSource.value.disconnect();
				mediaStreamSource.value = void 0;
			}
			if (workletNode.value) {
				workletNode.value.port.onmessage = null;
				workletNode.value.disconnect();
				workletNode.value = void 0;
			}
			if (mediaStream.value) {
				mediaStream.value.getTracks().forEach((track) => track.stop());
				mediaStream.value = void 0;
			}
			if (audioContext.value) {
				try {
					await audioContext.value.close();
				} catch {}
				audioContext.value = void 0;
			}
			audioStreamController.value?.close();
			audioStreamController.value = void 0;
			isRecording.value = false;
			if (transcriptionTextPromise.value) try {
				await transcriptionTextPromise.value;
			} catch {} finally {
				transcriptionTextPromise.value = null;
			}
			isStreaming.value = false;
			transcriptionAbortController.value = void 0;
			activeTranscription.value = null;
		}
		function abortStreaming() {
			const controller = transcriptionAbortController.value;
			if (!controller) return;
			controller.abort(new DOMException("Aborted by user", "AbortError"));
			audioStreamController.value?.error(new DOMException("Aborted by user", "AbortError"));
			audioStreamController.value = void 0;
			stopStreaming();
		}
		onBeforeUnmount(async () => {
			abortStreaming();
			await stopStreaming();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(provider_settings_layout_default), {
				"provider-name": unref(providerMetadata)?.localizedName,
				"provider-icon": unref(providerMetadata)?.icon,
				"provider-icon-color": unref(providerMetadata)?.iconColor,
				"on-back": () => unref(router).back()
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1, [createVNode(unref(provider_settings_container_default), { class: "w-full md:w-[40%] space-y-6" }, {
					default: withCtx(() => [
						createVNode(unref(provider_basic_settings_default), {
							title: unref(t)("settings.pages.providers.common.section.basic.title"),
							description: unref(t)("settings.pages.providers.common.section.basic.description"),
							"on-reset": unref(handleResetSettings)
						}, {
							default: withCtx(() => [
								createVNode(unref(field_input_default), {
									modelValue: credentials.accessKeyId,
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => credentials.accessKeyId = $event),
									label: "Access Key ID",
									placeholder: "LTAI..."
								}, null, 8, ["modelValue"]),
								createVNode(unref(field_input_default), {
									modelValue: credentials.accessKeySecret,
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => credentials.accessKeySecret = $event),
									label: "Access Key Secret",
									type: "password",
									placeholder: "****************"
								}, null, 8, ["modelValue"]),
								createVNode(unref(field_input_default), {
									modelValue: credentials.appKey,
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => credentials.appKey = $event),
									label: "App Key",
									placeholder: "请输入 AppKey"
								}, null, 8, ["modelValue"]),
								createVNode(unref(field_combobox_select_default), {
									modelValue: credentials.region,
									"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => credentials.region = $event),
									label: "Region",
									options: regionOptions,
									layout: "vertical"
								}, null, 8, ["modelValue"])
							]),
							_: 1
						}, 8, [
							"title",
							"description",
							"on-reset"
						]),
						!unref(isValid) && unref(isValidating) === 0 && unref(validationMessage) ? (openBlock(), createBlock(unref(alert_default), {
							key: 0,
							type: "error"
						}, {
							title: withCtx(() => [createBaseVNode("div", _hoisted_2, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.dialogs.onboarding.validationFailed")), 1), createBaseVNode("button", {
								type: "button",
								class: "ml-2 rounded bg-red-100 px-2 py-0.5 text-xs text-red-600 font-medium transition-colors dark:bg-red-800/30 hover:bg-red-200 dark:text-red-300 dark:hover:bg-red-700/40",
								onClick: _cache[4] || (_cache[4] = (...args) => unref(forceValid) && unref(forceValid)(...args))
							}, toDisplayString(unref(t)("settings.pages.providers.common.continueAnyway")), 1)])]),
							content: withCtx(() => [createBaseVNode("div", _hoisted_3, toDisplayString(unref(validationMessage)), 1)]),
							_: 1
						})) : createCommentVNode("", true),
						unref(isValid) && unref(isValidating) === 0 ? (openBlock(), createBlock(unref(alert_default), {
							key: 1,
							type: "success"
						}, {
							title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.dialogs.onboarding.validationSuccess")), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					]),
					_: 1
				}), createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [createBaseVNode("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, [
					createVNode(unref(button_default), {
						disabled: !canStart.value,
						variant: "primary",
						onClick: startStreaming
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(isRecording.value ? "Streaming..." : "Start Realtime Transcription"), 1)]),
						_: 1
					}, 8, ["disabled"]),
					createVNode(unref(button_default), {
						disabled: !canStop.value,
						variant: "secondary",
						onClick: stopStreaming
					}, {
						default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" Stop ", -1)])]),
						_: 1
					}, 8, ["disabled"]),
					isStreaming.value ? (openBlock(), createBlock(unref(button_default), {
						key: 0,
						disabled: !canAbort.value,
						onClick: abortStreaming
					}, {
						default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode(" Abort Session ", -1)])]),
						_: 1
					}, 8, ["disabled"])) : createCommentVNode("", true)
				]), createBaseVNode("div", _hoisted_8, [isRecording.value ? (openBlock(), createElementBlock("span", _hoisted_9, " Recording ")) : isStreaming.value ? (openBlock(), createElementBlock("span", _hoisted_10, " Connected ")) : createCommentVNode("", true)])]), errorMessage.value ? (openBlock(), createElementBlock("p", _hoisted_11, toDisplayString(errorMessage.value), 1)) : createCommentVNode("", true)]), createBaseVNode("div", _hoisted_12, [
					_cache[8] || (_cache[8] = createBaseVNode("h2", { class: "text-lg font-semibold" }, " Transcripts ", -1)),
					currentPartial.value ? (openBlock(), createElementBlock("div", _hoisted_13, [_cache[7] || (_cache[7] = createBaseVNode("div", { class: "text-xs text-neutral-400 tracking-wide uppercase dark:text-neutral-500" }, " Partial ", -1)), createBaseVNode("div", _hoisted_14, toDisplayString(currentPartial.value), 1)])) : createCommentVNode("", true),
					!transcripts.value.length && !currentPartial.value ? (openBlock(), createElementBlock("div", _hoisted_15, " Waiting for audio... ")) : createCommentVNode("", true),
					createBaseVNode("ul", _hoisted_16, [(openBlock(true), createElementBlock(Fragment, null, renderList(transcripts.value, (sentence) => {
						return openBlock(), createElementBlock("li", {
							key: sentence.index,
							class: "flex items-start gap-3"
						}, [createBaseVNode("span", _hoisted_17, " #" + toDisplayString(sentence.index), 1), createBaseVNode("div", null, [createBaseVNode("div", { class: normalizeClass(["font-medium", sentence.final ? "" : "italic text-neutral-500 dark:text-neutral-400"]) }, toDisplayString(sentence.text), 3), !sentence.final ? (openBlock(), createElementBlock("div", _hoisted_18, " Awaiting final result... ")) : createCommentVNode("", true)])]);
					}), 128))])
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
//#region ../../packages/stage-pages/src/pages/settings/providers/transcription/aliyun-nls-transcription.vue
if (typeof route_block_default === "function") route_block_default(aliyun_nls_transcription_vue_vue_type_script_setup_true_lang_default);
var aliyun_nls_transcription_default = aliyun_nls_transcription_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { aliyun_nls_transcription_default as default };
