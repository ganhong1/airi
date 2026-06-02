import { St as ref, Tt as shallowRef, b as computed, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs, n as defineStore } from "./pinia-BYJWgWmD.js";
import { a as IOEvents, i as IOAttributes, o as IOSpanNames, s as IOSubsystems } from "./src-BZC-xhvt.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { n as streamAliyunTranscription, o as tryCatch } from "./stream-transcription-DzJt4g_L.js";
import { C as refManualReset } from "./dist-DIYAkTi9.js";
import { F as responseCatch, I as responseJSON, N as requestHeaders, P as requestURL, n as streamWebSpeechAPITranscription, t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as useLocalStorageManualReset } from "./use-local-storage-manual-reset-4XWWir7T.js";
import { t as process_worklet_default } from "./process.worklet-C6IeMd8R.js";
import { a as startSpan, t as activeTurnSpan } from "./use-io-tracer-DQ-0Fdfo.js";
//#region ../../node_modules/.pnpm/@xsai+generate-transcription@0.5.0-beta.2/node_modules/@xsai/generate-transcription/dist/index.js
var generateTranscription = async (options) => {
	const body = new FormData();
	body.append("model", options.model);
	body.append("file", options.file, options.fileName);
	body.append("response_format", options.responseFormat ?? "json");
	if (options.responseFormat === "verbose_json") body.append("timestamp_granularities[]", options.timestampGranularities ?? "segment");
	if (options.language != null) body.append("language", options.language);
	if (options.prompt != null) body.append("prompt", options.prompt);
	if (options.temperature != null) body.append("temperature", options.temperature);
	return (options.fetch ?? globalThis.fetch)(requestURL("audio/transcriptions", options.baseURL), {
		body,
		headers: requestHeaders(options.headers, options.apiKey),
		method: "POST",
		signal: options.abortSignal
	}).then(responseCatch).then(responseJSON);
};
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/hearing.ts
function errorMessage(err) {
	const msg = errorMessageFrom(err) ?? String(err);
	if (msg === "Failed to fetch" || msg === "Load failed") return `${msg} — check the browser console (Network tab) for the exact reason (e.g. CORS, network timeout, DNS failure).`;
	return msg;
}
function isExpectedStreamStopError(err) {
	return err instanceof DOMException && err.name === "AbortError" && (err.message === "Stopped" || err.message === "Aborted" || err.message === "Closed" || err.message === "Idle timeout");
}
function haveStreamingCallbacksChanged(previous, next) {
	return next.onSentenceEnd !== void 0 && next.onSentenceEnd !== previous?.onSentenceEnd || next.onSpeechEnd !== void 0 && next.onSpeechEnd !== previous?.onSpeechEnd;
}
function filterTranscriptionByConfidence(segments, threshold) {
	if (!segments.some((s) => s?.avg_logprob != null && s?.text != null)) return "";
	return segments.filter((s) => (s?.avg_logprob ?? -Infinity) >= threshold).map((s) => s?.text ?? "").join("").trim();
}
var STREAM_TRANSCRIPTION_EXECUTORS = { "aliyun-nls-transcription": streamAliyunTranscription };
var useHearingStore = defineStore("hearing-store", () => {
	const providersStore = useProvidersStore();
	const { allAudioTranscriptionProvidersMetadata } = storeToRefs(providersStore);
	const activeTranscriptionProvider = useLocalStorageManualReset("settings/hearing/active-provider", "");
	const activeTranscriptionModel = useLocalStorageManualReset("settings/hearing/active-model", "");
	const activeCustomModelName = useLocalStorageManualReset("settings/hearing/active-custom-model", "");
	const transcriptionModelSearchQuery = refManualReset("");
	const autoSendEnabled = useLocalStorageManualReset("settings/hearing/auto-send-enabled", false);
	const autoSendDelay = useLocalStorageManualReset("settings/hearing/auto-send-delay", 2e3);
	const confidenceThreshold = useLocalStorageManualReset("settings/hearing/confidence-threshold", -3);
	const verboseJsonNotSupported = ref(false);
	watch(activeTranscriptionProvider, () => {
		verboseJsonNotSupported.value = false;
	});
	const availableProvidersMetadata = computed(() => allAudioTranscriptionProvidersMetadata.value);
	const supportsModelListing = computed(() => {
		return providersStore.getProviderMetadata(activeTranscriptionProvider.value)?.capabilities.listModels !== void 0;
	});
	const providerModels = computed(() => {
		return providersStore.getModelsForProvider(activeTranscriptionProvider.value);
	});
	const isLoadingActiveProviderModels = computed(() => {
		return providersStore.isLoadingModels[activeTranscriptionProvider.value] || false;
	});
	const activeProviderModelError = computed(() => {
		return providersStore.modelLoadError[activeTranscriptionProvider.value] || null;
	});
	async function loadModelsForProvider(provider) {
		if (provider && providersStore.getProviderMetadata(provider)?.capabilities.listModels !== void 0) await providersStore.fetchModelsForProvider(provider);
	}
	async function getModelsForProvider(provider) {
		if (provider && providersStore.getProviderMetadata(provider)?.capabilities.listModels !== void 0) return providersStore.getModelsForProvider(provider);
		return [];
	}
	const configured = computed(() => {
		if (!activeTranscriptionProvider.value) return false;
		if (activeTranscriptionProvider.value === "browser-web-speech-api") return true;
		let hasProviderModel = false;
		if (activeTranscriptionProvider.value === "openai-compatible-audio-transcription") hasProviderModel = !!providersStore.getProviderConfig(activeTranscriptionProvider.value)?.model;
		return !!activeTranscriptionModel.value || hasProviderModel;
	});
	function resetState() {
		activeTranscriptionProvider.reset();
		activeTranscriptionModel.reset();
		activeCustomModelName.reset();
		transcriptionModelSearchQuery.reset();
		autoSendEnabled.reset();
		autoSendDelay.reset();
		confidenceThreshold.reset();
	}
	async function transcription(providerId, provider, model, input, format, options) {
		const normalizedInput = input instanceof File ? { file: input } : input ?? {};
		const features = providersStore.getTranscriptionFeatures(providerId);
		const streamExecutor = STREAM_TRANSCRIPTION_EXECUTORS[providerId];
		if (features.supportsStreamOutput && streamExecutor) {
			const request = provider.transcription(model, options?.providerOptions);
			if (features.supportsStreamInput && normalizedInput.inputAudioStream) return {
				mode: "stream",
				...streamExecutor({
					...request,
					inputAudioStream: normalizedInput.inputAudioStream
				})
			};
			if (!features.supportsStreamInput && normalizedInput.file) return {
				mode: "stream",
				...streamExecutor({
					...request,
					file: normalizedInput.file
				})
			};
			if (features.supportsStreamInput && !normalizedInput.inputAudioStream && normalizedInput.file) return {
				mode: "stream",
				...streamExecutor({
					...request,
					file: normalizedInput.file
				})
			};
			if (!features.supportsGenerate || !normalizedInput.file) throw new Error("No compatible input provided for streaming transcription.");
		}
		if (!normalizedInput.file) throw new Error("File input is required for transcription.");
		const useVerboseJson = !format && confidenceThreshold.value > -3;
		const response = await generateTranscription({
			...provider.transcription(model, options?.providerOptions),
			file: normalizedInput.file,
			responseFormat: useVerboseJson ? "verbose_json" : format
		});
		if (useVerboseJson) if (response.segments) {
			verboseJsonNotSupported.value = false;
			return {
				mode: "generate",
				...response,
				text: filterTranscriptionByConfidence(response.segments, confidenceThreshold.value)
			};
		} else {
			verboseJsonNotSupported.value = true;
			console.warn("[Hearing] Confidence filter is enabled but the provider did not return verbose_json segments. Filtering has no effect.");
		}
		return {
			mode: "generate",
			...response
		};
	}
	return {
		activeTranscriptionProvider,
		activeTranscriptionModel,
		availableProvidersMetadata,
		activeCustomModelName,
		transcriptionModelSearchQuery,
		autoSendEnabled,
		autoSendDelay,
		confidenceThreshold,
		verboseJsonNotSupported,
		supportsModelListing,
		providerModels,
		isLoadingActiveProviderModels,
		activeProviderModelError,
		configured,
		transcription,
		loadModelsForProvider,
		getModelsForProvider,
		resetState
	};
});
var useHearingSpeechInputPipeline = defineStore("modules:hearing:speech:audio-input-pipeline", () => {
	const error = ref();
	const hearingStore = useHearingStore();
	const { activeTranscriptionProvider, activeTranscriptionModel } = storeToRefs(hearingStore);
	const providersStore = useProvidersStore();
	const streamingSession = shallowRef();
	let asrSpan;
	const supportsStreamInput = computed(() => {
		const providerId = activeTranscriptionProvider.value;
		if (!providerId) return false;
		if (providerId === "browser-web-speech-api") return typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window);
		return providersStore.getTranscriptionFeatures(providerId).supportsStreamInput;
	});
	const DEFAULT_SAMPLE_RATE = 16e3;
	const DEFAULT_STREAM_IDLE_TIMEOUT = 15e3;
	function float32ToInt16(buffer) {
		const output = new Int16Array(buffer.length);
		for (let i = 0; i < buffer.length; i++) {
			const value = Math.max(-1, Math.min(1, buffer[i]));
			output[i] = value < 0 ? value * 32768 : value * 32767;
		}
		return output;
	}
	async function createAudioStreamFromMediaStream(stream, sampleRate = DEFAULT_SAMPLE_RATE, onActivity) {
		const audioContext = new AudioContext({
			sampleRate,
			latencyHint: "interactive"
		});
		await audioContext.audioWorklet.addModule(process_worklet_default);
		const workletNode = new AudioWorkletNode(audioContext, "vad-audio-worklet-processor");
		let audioStreamController;
		const audioStream = new ReadableStream({
			start(controller) {
				audioStreamController = controller;
			},
			cancel: () => {
				audioStreamController = void 0;
			}
		});
		workletNode.port.onmessage = ({ data }) => {
			const buffer = data?.buffer;
			if (!buffer || !audioStreamController) return;
			const pcm16 = float32ToInt16(buffer);
			audioStreamController.enqueue(pcm16.buffer.slice(0));
			onActivity?.();
		};
		const mediaStreamSource = audioContext.createMediaStreamSource(stream);
		mediaStreamSource.connect(workletNode);
		const silentGain = audioContext.createGain();
		silentGain.gain.value = 0;
		workletNode.connect(silentGain);
		silentGain.connect(audioContext.destination);
		return {
			audioContext,
			workletNode,
			mediaStreamSource,
			audioStream,
			get controller() {
				return audioStreamController;
			}
		};
	}
	async function stopStreamingTranscription(abort, disposeProviderId) {
		const session = streamingSession.value;
		if (!session) return;
		if (asrSpan) {
			asrSpan.setAttribute(IOAttributes.ASRAbort, !!abort);
			asrSpan.end();
			asrSpan = void 0;
		}
		if (session.providerId === "browser-web-speech-api") {
			try {
				const reason = new DOMException(abort ? "Aborted" : "Stopped", "AbortError");
				if (!session.abortController.signal.aborted) session.abortController.abort(reason);
				const result = session.result;
				if (result?.recognition) try {
					result.recognition.stop();
				} catch (err) {
					console.warn("Error stopping Web Speech API recognition:", err);
				}
			} catch (err) {
				console.error("Error stopping Web Speech API session:", err);
			}
			if (session.idleTimer) clearTimeout(session.idleTimer);
			streamingSession.value = void 0;
			if (session.result?.mode === "stream") try {
				return await session.result.text;
			} catch (err) {
				if (isExpectedStreamStopError(err)) return;
				error.value = errorMessage(err);
				console.error("Error getting transcription result:", error.value);
			}
			return;
		}
		try {
			const reason = new DOMException(abort ? "Aborted" : "Stopped", "AbortError");
			if (!session.abortController.signal.aborted) session.abortController.abort(reason);
			if (abort) session.audioStreamController?.error(reason);
			else session.audioStreamController?.close();
		} catch {}
		await tryCatch(() => {
			session.mediaStreamSource.disconnect();
			session.workletNode.port.onmessage = null;
			session.workletNode.disconnect();
		});
		await tryCatch(() => session.audioContext.close());
		if (session.idleTimer) clearTimeout(session.idleTimer);
		streamingSession.value = void 0;
		if (session.result?.mode === "stream") try {
			const text = await session.result.text;
			if (disposeProviderId) await providersStore.disposeProviderInstance(disposeProviderId);
			return text;
		} catch (err) {
			if (isExpectedStreamStopError(err)) return;
			error.value = errorMessage(err);
			console.error("Error generating transcription:", error.value);
		}
		const text = session.result?.text;
		if (disposeProviderId) await providersStore.disposeProviderInstance(disposeProviderId);
		return text;
	}
	async function transcribeForMediaStream(stream, options) {
		activeTurnSpan.value?.end();
		const turnSpan = startSpan(IOSpanNames.InteractionTurn);
		activeTurnSpan.value = turnSpan;
		asrSpan = startSpan(IOSpanNames.SpeechRecognition, turnSpan, {
			[IOAttributes.Subsystem]: IOSubsystems.ASR,
			[IOAttributes.GenAIRequestModel]: activeTranscriptionProvider.value ?? ""
		});
		console.info("[Hearing Pipeline] transcribeForMediaStream called", {
			supportsStreamInput: supportsStreamInput.value,
			hasStream: !!stream,
			providerId: activeTranscriptionProvider.value,
			hasCallbacks: !!(options?.onSentenceEnd || options?.onSpeechEnd)
		});
		if (!supportsStreamInput.value) {
			console.warn("[Hearing Pipeline] Stream input not supported");
			return;
		}
		error.value = void 0;
		try {
			const providerId = activeTranscriptionProvider.value;
			if (!providerId) {
				error.value = "No transcription provider selected";
				console.error("[Hearing Pipeline] No transcription provider selected");
				return;
			}
			console.info("[Hearing Pipeline] Using provider:", providerId);
			if (providerId === "browser-web-speech-api") {
				if (!(typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window))) {
					error.value = "Web Speech API is not available in this browser";
					console.error("Web Speech API is not available");
					return;
				}
				const existingSession = streamingSession.value;
				if (existingSession && existingSession.providerId === "browser-web-speech-api") {
					const nextCallbacks = {
						onSentenceEnd: options?.onSentenceEnd,
						onSpeechEnd: options?.onSpeechEnd
					};
					if (haveStreamingCallbacksChanged(existingSession.callbacks, nextCallbacks)) {
						console.info("Web Speech API: New callbacks provided, restarting session to use them");
						await stopStreamingTranscription(false, existingSession.providerId);
					} else {
						const idleTimeout = options?.idleTimeoutMs ?? DEFAULT_STREAM_IDLE_TIMEOUT;
						if (existingSession.idleTimer) {
							clearTimeout(existingSession.idleTimer);
							existingSession.idleTimer = setTimeout(async () => {
								await stopStreamingTranscription(false, existingSession.providerId);
							}, idleTimeout);
						}
						console.info("Web Speech API session already active, reusing existing session (no callback changes)");
						return;
					}
				}
				if (!activeTranscriptionModel.value) {
					const models = await providersStore.getModelsForProvider(providerId);
					if (models.length > 0) {
						activeTranscriptionModel.value = models[0].id;
						console.info("Auto-selected Web Speech API model:", models[0].id);
					} else {
						activeTranscriptionModel.value = "web-speech-api";
						console.info("Auto-selected Web Speech API default model");
					}
				}
				const abortController = new AbortController();
				const providerConfig = providersStore.getProviderConfig(providerId) || {};
				const language = options?.providerOptions?.language || providerConfig.language || "en-US";
				const idleTimeout = options?.idleTimeoutMs ?? 0;
				let idleTimer;
				const bumpIdle = () => {
					if (idleTimeout > 0) {
						if (idleTimer) clearTimeout(idleTimer);
						idleTimer = setTimeout(async () => {
							await stopStreamingTranscription(false, providerId);
						}, idleTimeout);
					}
				};
				const result = streamWebSpeechAPITranscription(stream, {
					language,
					continuous: options?.providerOptions?.continuous ?? providerConfig.continuous ?? true,
					interimResults: options?.providerOptions?.interimResults ?? providerConfig.interimResults ?? true,
					maxAlternatives: options?.providerOptions?.maxAlternatives ?? providerConfig.maxAlternatives ?? 1,
					abortSignal: abortController.signal,
					onSentenceEnd: (delta) => {
						bumpIdle();
						if (asrSpan) asrSpan.addEvent(IOEvents.ASRSentenceEnd, { [IOAttributes.ASRText]: delta });
						options?.onSentenceEnd?.(delta);
					},
					onSpeechEnd: (text) => {
						if (asrSpan) {
							asrSpan.setAttribute(IOAttributes.ASRText, text);
							asrSpan.end();
							asrSpan = void 0;
						}
						options?.onSpeechEnd?.(text);
					}
				});
				const recognitionInstance = result.recognition;
				streamingSession.value = {
					audioContext: {},
					workletNode: {},
					mediaStreamSource: {},
					audioStreamController: void 0,
					abortController,
					result: {
						...result,
						mode: "stream",
						recognition: recognitionInstance
					},
					idleTimer,
					providerId,
					callbacks: {
						onSentenceEnd: options?.onSentenceEnd,
						onSpeechEnd: options?.onSpeechEnd
					}
				};
				bumpIdle();
				if (result.textStream) (async () => {
					try {
						const reader = result.textStream.getReader();
						while (true) {
							const { done } = await reader.read();
							if (done) break;
						}
					} catch (err) {
						if (!isExpectedStreamStopError(err)) console.error("Error reading text stream:", err);
					}
				})();
				return;
			}
			const provider = await providersStore.getProviderInstance(providerId);
			if (!provider) throw new Error("Failed to initialize speech provider");
			const idleTimeout = options?.idleTimeoutMs ?? DEFAULT_STREAM_IDLE_TIMEOUT;
			const existingSession = streamingSession.value;
			if (existingSession) if (haveStreamingCallbacksChanged(existingSession.callbacks, {
				onSentenceEnd: options?.onSentenceEnd,
				onSpeechEnd: options?.onSpeechEnd
			})) {
				console.info("[Hearing Pipeline] New callbacks provided, restarting session");
				await stopStreamingTranscription(false, existingSession.providerId);
			} else {
				if (existingSession.idleTimer) {
					clearTimeout(existingSession.idleTimer);
					existingSession.idleTimer = setTimeout(async () => {
						await stopStreamingTranscription(false, existingSession.providerId);
					}, idleTimeout);
				}
				return;
			}
			const abortController = new AbortController();
			let idleTimer;
			const bumpIdle = () => {
				if (idleTimer) clearTimeout(idleTimer);
				idleTimer = setTimeout(async () => {
					await stopStreamingTranscription(false, providerId);
				}, idleTimeout);
			};
			const session = await createAudioStreamFromMediaStream(stream, options?.sampleRate ?? DEFAULT_SAMPLE_RATE, () => bumpIdle());
			if (session.audioContext.state === "suspended") await session.audioContext.resume();
			bumpIdle();
			const model = activeTranscriptionModel.value;
			const result = await hearingStore.transcription(providerId, provider, model, { inputAudioStream: session.audioStream }, void 0, { providerOptions: {
				abortSignal: abortController.signal,
				...options?.providerOptions
			} });
			streamingSession.value = {
				audioContext: session.audioContext,
				workletNode: session.workletNode,
				mediaStreamSource: session.mediaStreamSource,
				audioStreamController: session.controller,
				abortController,
				result,
				idleTimer,
				providerId,
				callbacks: {
					onSentenceEnd: options?.onSentenceEnd,
					onSpeechEnd: options?.onSpeechEnd
				}
			};
			if (result.mode === "stream" && result.textStream) (async () => {
				const sessionCallbacks = {
					onSentenceEnd: streamingSession.value?.callbacks?.onSentenceEnd,
					onSpeechEnd: streamingSession.value?.callbacks?.onSpeechEnd
				};
				let fullText = "";
				try {
					const reader = result.textStream.getReader();
					while (true) {
						const { done, value } = await reader.read();
						if (done) break;
						if (value) {
							fullText += value;
							if (asrSpan) asrSpan.addEvent(IOEvents.ASRSentenceEnd, { [IOAttributes.ASRText]: value });
							sessionCallbacks.onSentenceEnd?.(value);
						}
					}
				} catch (err) {
					if (!isExpectedStreamStopError(err)) console.error("Error reading text stream:", err);
				} finally {
					if (asrSpan) {
						asrSpan.setAttribute(IOAttributes.ASRText, fullText);
						asrSpan.end();
						asrSpan = void 0;
					}
					sessionCallbacks.onSpeechEnd?.(fullText);
				}
			})();
		} catch (err) {
			if (isExpectedStreamStopError(err)) return;
			error.value = errorMessage(err);
			console.error("Error generating transcription:", error.value);
		}
	}
	async function transcribeForRecording(recording) {
		error.value = void 0;
		if (!recording) return;
		try {
			if (recording && recording.size > 0) {
				const providerId = activeTranscriptionProvider.value;
				const provider = await providersStore.getProviderInstance(providerId);
				if (!provider) throw new Error("Failed to initialize speech provider");
				const model = activeTranscriptionModel.value;
				const result = await hearingStore.transcription(providerId, provider, model, new File([recording], "recording.wav"));
				const text = result.mode === "stream" ? await result.text : result.text;
				if (!text || !text.trim()) {
					error.value = "No transcription result returned from provider";
					return;
				}
				return text;
			}
		} catch (err) {
			error.value = errorMessage(err);
			console.error("Error generating transcription:", error.value);
		}
	}
	return {
		error,
		transcribeForRecording,
		transcribeForMediaStream,
		stopStreamingTranscription,
		supportsStreamInput
	};
});
//#endregion
export { useHearingStore as n, useHearingSpeechInputPipeline as t };
