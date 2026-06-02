import { A as defineComponent, B as nextTick, C as createCommentVNode, D as createTextVNode, H as onBeforeUnmount, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, St as ref, Tt as shallowRef, Y as renderList, b as computed, bt as reactive, h as Fragment, jt as unref, ot as watch, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as streamAliyunTranscription, t as createAliyunNLSProvider } from "./stream-transcription-DzJt4g_L.js";
import { C as field_input_default, E as field_combobox_select_default, s as button_default } from "./src-B9AWYGn3.js";
import { t as process_worklet_default } from "./process.worklet-C6IeMd8R.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/devtools/providers-transcription-realtime-aliyun-nls.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "space-y-6" };
var _hoisted_2 = { class: "space-y-4" };
var _hoisted_3 = { class: "grid gap-4 md:grid-cols-2" };
var _hoisted_4 = { class: "flex flex-wrap items-center gap-4" };
var _hoisted_5 = { class: "text-sm" };
var _hoisted_6 = {
	key: 0,
	class: "ml-2 rounded bg-red-500/10 px-2 py-0.5 text-xs text-red-500"
};
var _hoisted_7 = {
	key: 1,
	class: "ml-2 rounded bg-blue-500/10 px-2 py-0.5 text-xs text-blue-500"
};
var _hoisted_8 = { class: "flex flex-wrap gap-3" };
var _hoisted_9 = { class: "space-y-3" };
var _hoisted_10 = { class: "border border-neutral-200/80 rounded bg-neutral-50/60 p-4 text-sm dark:border-neutral-700 dark:bg-neutral-900/50" };
var _hoisted_11 = {
	key: 0,
	class: "mb-3 text-neutral-500 dark:text-neutral-400"
};
var _hoisted_12 = { class: "mt-1 font-medium" };
var _hoisted_13 = {
	key: 1,
	class: "text-neutral-400 dark:text-neutral-600"
};
var _hoisted_14 = { class: "space-y-2" };
var _hoisted_15 = { class: "mt-0.5 rounded bg-neutral-200/80 px-2 py-0.5 text-xs text-neutral-700 dark:bg-neutral-800/70 dark:text-neutral-200" };
var _hoisted_16 = {
	key: 0,
	class: "text-xs text-neutral-400"
};
var _hoisted_17 = { class: "space-y-3" };
var SAMPLE_RATE = 16e3;
var providers_transcription_realtime_aliyun_nls_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "providers-transcription-realtime-aliyun-nls",
	setup(__props) {
		const credentials = reactive({
			accessKeyId: "",
			accessKeySecret: "",
			appKey: "",
			region: "cn-shanghai"
		});
		const isRecording = ref(false);
		const isTranscribing = ref(false);
		const currentPartial = ref("");
		const transcripts = ref([]);
		const audioContext = shallowRef();
		const workletNode = shallowRef();
		const mediaStreamSource = shallowRef();
		const mediaStream = shallowRef();
		const audioStreamController = shallowRef();
		const transcriptionAbortController = shallowRef();
		const transcriptionTextPromise = shallowRef(null);
		const logs = ref([]);
		const logsContainer = ref();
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
		const credentialsReady = computed(() => {
			return Boolean(credentials.accessKeyId.trim() && credentials.accessKeySecret.trim() && credentials.appKey.trim());
		});
		const canStartRecording = computed(() => credentialsReady.value && !isRecording.value && !isTranscribing.value);
		const canStopRecording = computed(() => isRecording.value);
		const canAbortTranscription = computed(() => isTranscribing.value && Boolean(transcriptionAbortController.value));
		let audioChunkCount = 0;
		let lastChunkLogAt = 0;
		watch(logs, () => {
			nextTick(() => {
				const container = logsContainer.value;
				if (container) container.scrollTop = container.scrollHeight;
			});
		});
		function appendLog(message, level = "info") {
			logs.value.push({
				id: Date.now() + Math.random(),
				level,
				text: `[${(/* @__PURE__ */ new Date()).toLocaleTimeString()}] ${message}`
			});
		}
		function float32ToInt16(buffer) {
			const output = new Int16Array(buffer.length);
			for (let i = 0; i < buffer.length; i++) {
				const value = Math.max(-1, Math.min(1, buffer[i]));
				output[i] = value < 0 ? value * 32768 : value * 32767;
			}
			return output;
		}
		function resetRecordingCounters() {
			audioChunkCount = 0;
			lastChunkLogAt = 0;
		}
		function resetTranscriptionOutput() {
			currentPartial.value = "";
			transcripts.value = [];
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
				audioChunkCount += 1;
				if (audioChunkCount === 1 || audioChunkCount - lastChunkLogAt >= 50) {
					appendLog(`Streaming audio chunk #${audioChunkCount}`);
					lastChunkLogAt = audioChunkCount;
				}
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
		async function startRecording() {
			if (!canStartRecording.value) return;
			resetTranscriptionOutput();
			resetRecordingCounters();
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
			appendLog("Initializing realtime transcription session");
			const transcriptionResult = streamAliyunTranscription({
				...createAliyunNLSProvider(credentials.accessKeyId.trim(), credentials.accessKeySecret.trim(), credentials.appKey.trim(), { region: credentials.region }).speech("aliyun-nls-v1", {
					abortSignal: abortController.signal,
					sessionOptions: {
						format: "pcm",
						sample_rate: SAMPLE_RATE
					},
					hooks: { onServerEvent: (event) => {
						handleServerEvent(event);
					} },
					onSessionTerminated: (error) => {
						if (error) {
							appendLog(`Session terminated: ${error instanceof Error ? error.message : String(error)}`, "error");
							isTranscribing.value = false;
						}
					}
				}),
				inputAudioStream: audioStream
			});
			transcriptionTextPromise.value = transcriptionResult.text;
			isTranscribing.value = true;
			transcriptionResult.text.then((finalText) => {
				if (finalText.trim()) appendLog(`Transcription finished (${finalText.trim().length} characters)`);
				else appendLog("Transcription finished (no speech detected)");
			}).catch((error) => {
				console.error(error);
				if (error instanceof DOMException && error.name === "AbortError") appendLog("Transcription aborted by user");
				else appendLog(`Transcription failed: ${error instanceof Error ? error.message : String(error)}`, "error");
			}).finally(() => {
				isTranscribing.value = false;
				transcriptionAbortController.value = void 0;
				transcriptionTextPromise.value = null;
			});
			try {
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
				appendLog("Recording started");
			} catch (error) {
				console.error(error);
				appendLog(`Failed to start recording: ${error instanceof Error ? error.message : String(error)}`, "error");
				audioStreamController.value?.error(error instanceof Error ? error : new Error(String(error)));
				audioStreamController.value = void 0;
				abortTranscription();
				await stopRecording();
			}
		}
		async function stopRecording() {
			if (!isRecording.value && !audioContext.value && !audioStreamController.value) return;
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
				} catch (error) {
					console.error("Failed to close audio context", error);
				}
				audioContext.value = void 0;
			}
			audioStreamController.value?.close();
			audioStreamController.value = void 0;
			if (isRecording.value) appendLog("Recording stopped");
			isRecording.value = false;
			resetRecordingCounters();
			if (isTranscribing.value) try {
				await transcriptionTextPromise.value;
			} catch {}
		}
		function abortTranscription() {
			if (!transcriptionAbortController.value) return;
			transcriptionAbortController.value.abort(new DOMException("Aborted by user", "AbortError"));
			audioStreamController.value?.error(new DOMException("Aborted by user", "AbortError"));
			audioStreamController.value = void 0;
			stopRecording();
		}
		function handleServerEvent(event) {
			switch (event.header.name) {
				case "TranscriptionStarted":
					appendLog(`Transcription started. Session: ${event.payload.session_id}`);
					break;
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
					appendLog(`Sentence #${payload.index} (${payload.time}ms): ${payload.result}`);
					break;
				}
				case "TranscriptionCompleted":
					appendLog("Transcription completed");
					break;
				default:
					appendLog(`Server event: ${event.header.name}`);
					break;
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
		onBeforeUnmount(async () => {
			await stopRecording();
			abortTranscription();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				_cache[10] || (_cache[10] = createBaseVNode("div", null, [createBaseVNode("h1", { class: "text-2xl font-semibold" }, " Aliyun NLS Realtime Transcription "), createBaseVNode("p", { class: "mt-1 text-sm text-neutral-500 dark:text-neutral-400" }, " Provide your Access Key, Secret, and App Key to test Aliyun NLS streaming with microphone audio. ")], -1)),
				createBaseVNode("section", _hoisted_2, [createBaseVNode("div", _hoisted_3, [
					createVNode(unref(field_input_default), {
						modelValue: credentials.accessKeyId,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => credentials.accessKeyId = $event),
						label: "Access Key ID",
						description: "RAM AccessKey ID with SpeechTranscriber permissions.",
						placeholder: "LTAI..."
					}, null, 8, ["modelValue"]),
					createVNode(unref(field_input_default), {
						modelValue: credentials.accessKeySecret,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => credentials.accessKeySecret = $event),
						label: "Access Key Secret",
						description: "Keep this secret safe; it never leaves this page.",
						placeholder: "****************",
						type: "password"
					}, null, 8, ["modelValue"]),
					createVNode(unref(field_input_default), {
						modelValue: credentials.appKey,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => credentials.appKey = $event),
						label: "App Key",
						description: "NLS project AppKey to bind the transcription session.",
						placeholder: "请输入 AppKey"
					}, null, 8, ["modelValue"]),
					createVNode(unref(field_combobox_select_default), {
						modelValue: credentials.region,
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => credentials.region = $event),
						label: "Region",
						description: "Match the region used when issuing the token.",
						options: regionOptions,
						placeholder: "cn-shanghai",
						layout: "vertical"
					}, null, 8, ["modelValue"])
				]), createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [isRecording.value ? (openBlock(), createElementBlock("span", _hoisted_6, " Recording ")) : isTranscribing.value ? (openBlock(), createElementBlock("span", _hoisted_7, " Transcribing ")) : createCommentVNode("", true)]), createBaseVNode("div", _hoisted_8, [
					createVNode(unref(button_default), {
						disabled: !canStartRecording.value,
						variant: "primary",
						onClick: startRecording
					}, {
						default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" Start Recording ", -1)])]),
						_: 1
					}, 8, ["disabled"]),
					createVNode(unref(button_default), {
						disabled: !canStopRecording.value,
						variant: "primary",
						onClick: stopRecording
					}, {
						default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" Stop Recording ", -1)])]),
						_: 1
					}, 8, ["disabled"]),
					isTranscribing.value ? (openBlock(), createBlock(unref(button_default), {
						key: 0,
						disabled: !canAbortTranscription.value,
						variant: "secondary",
						onClick: abortTranscription
					}, {
						default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode(" Abort Transcription ", -1)])]),
						_: 1
					}, 8, ["disabled"])) : createCommentVNode("", true)
				])])]),
				createBaseVNode("section", _hoisted_9, [_cache[8] || (_cache[8] = createBaseVNode("h2", { class: "text-lg font-semibold" }, " Transcripts ", -1)), createBaseVNode("div", _hoisted_10, [
					currentPartial.value ? (openBlock(), createElementBlock("div", _hoisted_11, [_cache[7] || (_cache[7] = createBaseVNode("div", { class: "text-xs text-neutral-400 tracking-wide uppercase dark:text-neutral-500" }, " Partial ", -1)), createBaseVNode("div", _hoisted_12, toDisplayString(currentPartial.value), 1)])) : createCommentVNode("", true),
					!transcripts.value.length && !currentPartial.value ? (openBlock(), createElementBlock("div", _hoisted_13, " Waiting for server... ")) : createCommentVNode("", true),
					createBaseVNode("ul", _hoisted_14, [(openBlock(true), createElementBlock(Fragment, null, renderList(transcripts.value, (sentence) => {
						return openBlock(), createElementBlock("li", {
							key: sentence.index,
							class: "flex items-start gap-2"
						}, [createBaseVNode("span", _hoisted_15, " #" + toDisplayString(sentence.index), 1), createBaseVNode("div", null, [createBaseVNode("div", { class: normalizeClass(["font-medium", sentence.final ? "" : "italic text-neutral-500 dark:text-neutral-400"]) }, toDisplayString(sentence.text), 3), !sentence.final ? (openBlock(), createElementBlock("div", _hoisted_16, " Waiting for final result... ")) : createCommentVNode("", true)])]);
					}), 128))])
				])]),
				createBaseVNode("section", _hoisted_17, [_cache[9] || (_cache[9] = createBaseVNode("h2", { class: "text-lg font-semibold" }, " Logs ", -1)), createBaseVNode("div", {
					ref_key: "logsContainer",
					ref: logsContainer,
					class: "h-64 overflow-y-auto border border-neutral-200/80 rounded bg-neutral-50/60 p-3 text-xs leading-5 dark:border-neutral-700 dark:bg-neutral-900/50"
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(logs.value, (entry) => {
					return openBlock(), createElementBlock("div", {
						key: entry.id,
						class: normalizeClass(entry.level === "error" ? "text-red-500" : "text-neutral-700 dark:text-neutral-200")
					}, toDisplayString(entry.text), 3);
				}), 128))], 512)])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/providers-transcription-realtime-aliyun-nls.vue
if (typeof route_block_default === "function") route_block_default(providers_transcription_realtime_aliyun_nls_vue_vue_type_script_setup_true_lang_default);
var providers_transcription_realtime_aliyun_nls_default = providers_transcription_realtime_aliyun_nls_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { providers_transcription_realtime_aliyun_nls_default as default };
