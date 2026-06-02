const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./renderer-ChXxYdUh.js","./renderer-CTtQesM4.js","./src-CTs6h4Ci-FQd70Q66.js","./chunk-CZjH_9Fs.js","./non-secure-DQkRdJI-.js"])))=>i.map(i=>d[i]);
import { a as createContext$2, c as defineOutboundEventa, i as and, l as matchBy, n as defineInvokeEventa, o as defineEventa, r as defineInvokeHandler, s as defineInboundEventa, t as defineInvoke, u as nanoid } from "./src-CTs6h4Ci-FQd70Q66.js";
import { d as isStageTamagotchi, f as isStageWeb, l as StageEnvironment, t as isElectronWindow } from "./src-BZC-xhvt.js";
import { t as __vitePreload } from "./preload-helper-CAFPKyFO.js";
import { a as screenCaptureResetSource, i as screenCaptureRequestMacOSPermission, n as screenCaptureCheckMacOSPermission, o as screenCaptureSetSourceEx, r as screenCaptureGetSources, s as defineInvoke$1 } from "./dist-CNcbNd5u.js";
//#region ../../node_modules/.pnpm/@nekopaw+tempora@0.4.0-alpha.1/node_modules/@nekopaw/tempora/dist/worklet.mjs?url
var worklet_default = "" + new URL("worklet-Cz9xG9JO.mjs", import.meta.url).href;
//#endregion
//#region ../../node_modules/.pnpm/@nekopaw+tempora@0.4.0-alpha.1/node_modules/@nekopaw/tempora/dist/index.mjs
var ANALYSER_WORKLET_PROCESSOR_NAME = "workletAnalyserProcessor";
var DEFAULT_ANALYSER_WORKLET_PARAMS = {
	minBeatInterval: .2,
	sensitivity: .7,
	lowpassFilterFrequency: 200,
	highpassFilterFrequency: 30,
	envelopeFilterFrequency: 12,
	warmup: true,
	bufferDuration: 4,
	adaptiveThreshold: true,
	spectralFlux: true
};
function createBPMReporter(params) {
	const { mode = "default", onReport } = params;
	let totalBeats = 0;
	let totalDuration = 0;
	let bucket = [];
	const push = (beats, duration) => {
		bucket.push([beats, duration]);
		totalBeats += beats;
		totalDuration += duration;
		if (mode === "eager" && totalDuration < 60) onReport?.(totalDuration !== 0 ? totalBeats / totalDuration * 60 : 0, totalDuration, false);
		while (totalDuration >= 60) {
			if (bucket.length === 0) throw new Error("Expected the bucket to be non-empty");
			if (totalDuration - bucket[0][1] < 1) break;
			const [value, duration$1] = bucket.shift();
			totalBeats -= value;
			totalDuration -= duration$1;
		}
		onReport?.(totalDuration !== 0 ? totalBeats / totalDuration * 60 : 0, totalDuration, totalDuration > 60);
	};
	const clear = () => {
		totalDuration = 0;
		totalBeats = 0;
		bucket = [];
	};
	return {
		push,
		clear
	};
}
async function startAnalyser(params) {
	const { context, worklet, listeners, workletParams, reportBPM } = params;
	let isStopped = false;
	if (!context.audioWorklet) throw new Error("AudioWorklet is not supported in this context");
	let bpmReporter;
	if (reportBPM) bpmReporter = createBPMReporter(reportBPM);
	await context.audioWorklet.addModule(worklet);
	const workletNode = new AudioWorkletNode(context, ANALYSER_WORKLET_PROCESSOR_NAME, {
		channelCountMode: "max",
		numberOfInputs: 1,
		numberOfOutputs: 1,
		outputChannelCount: [1]
	});
	workletNode.port.onmessage = (event) => {
		switch (event.data.type) {
			case "beat": {
				const { energy, interval } = event.data;
				bpmReporter?.push(1, interval);
				listeners?.onBeat?.({
					energy,
					interval
				});
				break;
			}
		}
	};
	const updateParameters = (params$1, reset = false) => {
		if (isStopped) throw new Error("Analyser is already stopped");
		workletNode.port.postMessage({
			type: "parameters",
			parameters: { ...params$1 },
			reset
		});
	};
	if (workletParams) updateParameters(workletParams);
	const stop = () => {
		if (isStopped) return;
		isStopped = true;
		workletNode.disconnect();
		workletNode.port.postMessage({ type: "stop" });
		workletNode.port.close();
		bpmReporter?.clear();
	};
	return {
		workletNode,
		updateParameters,
		stop
	};
}
//#endregion
//#region ../../packages/electron-screen-capture/dist/renderer.js
function setupElectronScreenCapture(context) {
	const invokeGetSources = defineInvoke$1(context, screenCaptureGetSources);
	const setSource = defineInvoke$1(context, screenCaptureSetSourceEx);
	const resetSource = defineInvoke$1(context, screenCaptureResetSource);
	const checkMacOSPermission = defineInvoke$1(context, screenCaptureCheckMacOSPermission);
	const requestMacOSPermission = defineInvoke$1(context, screenCaptureRequestMacOSPermission);
	async function getSources(sourcesOptions) {
		return invokeGetSources(sourcesOptions);
	}
	async function selectWithSource(selectFn, useFn, options) {
		const sourceId = await selectFn(await getSources(options.sourcesOptions));
		let handle;
		try {
			handle = await setSource({
				options: options.sourcesOptions,
				sourceId,
				timeout: options.request?.timeout
			});
			return await useFn();
		} finally {
			if (handle) await resetSource(handle);
		}
	}
	return {
		getSources,
		setSource,
		selectWithSource,
		resetSource,
		checkMacOSPermission,
		requestMacOSPermission
	};
}
//#endregion
//#region ../../node_modules/.pnpm/@moeru+eventa@1.0.0-beta.4__633d89d8f2c00e537b278cf76b94de0b/node_modules/@moeru/eventa/dist/adapters/broadcast-channel/index.mjs
function generatePayload(type, payload) {
	return {
		id: nanoid(),
		type,
		payload
	};
}
function parsePayload(data) {
	return data;
}
var errorEvent = { ...defineEventa() };
function withRemoval(channel, type, listener) {
	channel.addEventListener(type, listener);
	return { remove: () => {
		channel.removeEventListener(type, listener);
	} };
}
function createContext$1(channel, options) {
	const ctx = createContext$2();
	const { messageEvents: message = true, messageErrorEvents: messageError = true, closeOnDispose = false } = options || {};
	const cleanupRemoval = [];
	ctx.on(and(matchBy((e) => e._flowDirection === "outbound" || !e._flowDirection), matchBy("*")), (event) => {
		const message = generatePayload(event.id, {
			...defineOutboundEventa(event.type),
			...event
		});
		channel.postMessage(message);
	});
	if (message) cleanupRemoval.push(withRemoval(channel, "message", (event) => {
		try {
			const { type, payload } = parsePayload(event.data);
			ctx.emit(defineInboundEventa(type), payload.body, { raw: { message: event } });
		} catch (error) {
			console.error("Failed to parse BroadcastChannel message:", error);
			ctx.emit(errorEvent, { error }, { raw: { error } });
		}
	}));
	if (messageError) cleanupRemoval.push(withRemoval(channel, "messageerror", (event) => {
		ctx.emit(errorEvent, { error: event }, { raw: { messageError: event } });
	}));
	return {
		context: ctx,
		dispose: () => {
			cleanupRemoval.forEach((removal) => removal.remove());
			if (closeOnDispose) channel.close?.();
		}
	};
}
//#endregion
//#region ../../packages/stage-shared/src/beat-sync/eventa.ts
var beatSyncToggleInvokeEventa = defineInvokeEventa("eventa:invoke:electron:beat-sync:toggle");
var beatSyncGetStateInvokeEventa = defineInvokeEventa("eventa:invoke:electron:beat-sync:get-state");
var beatSyncUpdateParametersInvokeEventa = defineInvokeEventa("eventa:event:electron:beat-sync:update-parameters");
var beatSyncGetInputByteFrequencyDataInvokeEventa = defineInvokeEventa("eventa:invoke:electron:beat-sync:get-input-byte-frequency-data");
var beatSyncStateChangedInvokeEventa = defineInvokeEventa("eventa:event:electron:beat-sync:state-changed");
var beatSyncBeatSignaledInvokeEventa = defineInvokeEventa("eventa:event:electron:beat-sync:beat-signaled");
var _broadcastChannel;
function getBroadcastChannel() {
	if (!_broadcastChannel) {
		_broadcastChannel = new BroadcastChannel("airi::beat-sync");
		_broadcastChannel.onmessage = () => {};
	}
	return _broadcastChannel;
}
function createContext() {
	if (isElectronWindow(window)) return createContext$1(getBroadcastChannel()).context;
	else return createContext$2();
}
//#endregion
//#region ../../packages/stage-shared/src/beat-sync/detector.ts
var inputAnalyserFFTSize = 1024;
function createBeatSyncDetector(options) {
	let context;
	let analyser;
	let source;
	const state = { isActive: false };
	let stopSource;
	let inputAnalyserNode;
	let inputAnalyserBuffer;
	const listeners = {
		stateChange: [],
		beat: []
	};
	const emit = (event, ...args) => {
		listeners[event].forEach((listener) => listener(...args));
	};
	const stop = () => {
		if (!state.isActive) return;
		state.isActive = false;
		emit("stateChange", state);
		stopSource?.();
		stopSource = void 0;
		if (inputAnalyserNode) {
			inputAnalyserNode.disconnect();
			inputAnalyserNode = void 0;
			inputAnalyserBuffer = void 0;
		}
		source?.disconnect();
		source = void 0;
		analyser?.stop();
		analyser = void 0;
		context?.close();
		context = void 0;
	};
	const start = async (createSource) => {
		stop();
		context = new AudioContext();
		analyser = await startAnalyser({
			context,
			worklet: worklet_default,
			listeners: { onBeat: (e) => emit("beat", e) }
		});
		const node = await createSource(context);
		inputAnalyserNode = context.createAnalyser();
		inputAnalyserNode.fftSize = inputAnalyserFFTSize;
		inputAnalyserNode.smoothingTimeConstant = .8;
		inputAnalyserBuffer = new Uint8Array(inputAnalyserNode.frequencyBinCount);
		node.connect(inputAnalyserNode);
		inputAnalyserNode.connect(analyser?.workletNode);
		source = node;
		state.isActive = true;
		emit("stateChange", state);
	};
	const updateParameters = (params) => {
		analyser?.updateParameters(params);
	};
	const startScreenCapture = async () => start(async (ctx) => {
		switch (options.env) {
			case StageEnvironment.Web: {
				const stream = await navigator.mediaDevices.getDisplayMedia({
					audio: {
						echoCancellation: false,
						noiseSuppression: false,
						autoGainControl: false
					},
					video: true
				});
				if (stream.getAudioTracks().length === 0) throw new Error("No audio track available in the stream");
				stream.getAudioTracks().forEach((track) => {
					let stopCalled = false;
					track.addEventListener("ended", () => {
						if (stopCalled) return;
						stopCalled = true;
						stop();
					});
				});
				const node = ctx.createMediaStreamSource(stream);
				stopSource = () => {
					stream.getTracks().forEach((track) => track.stop());
				};
				return node;
			}
			case StageEnvironment.Tamagotchi: {
				if (!isElectronWindow(window)) throw new Error(`Electron window is required for this environment: ${options.env}`);
				const { createContext } = await __vitePreload(async () => {
					const { createContext } = await import("./renderer-ChXxYdUh.js");
					return { createContext };
				}, __vite__mapDeps([0,1,2,3,4]), import.meta.url);
				const { selectWithSource } = setupElectronScreenCapture(createContext(window.electron.ipcRenderer).context);
				const stream = await selectWithSource((sources) => {
					if (sources.length === 0) throw new Error("No screen source available");
					return sources[0].id;
				}, async () => await navigator.mediaDevices.getDisplayMedia({
					video: true,
					audio: true
				}), { sourcesOptions: { types: ["screen"] } });
				stream.getVideoTracks().forEach((track) => {
					track.stop();
					stream.removeTrack(track);
				});
				const node = ctx.createMediaStreamSource(stream);
				stopSource = () => {
					stream.getTracks().forEach((track) => track.stop());
				};
				return node;
			}
			default: throw new Error("Failed to start screen capture: Unsupported environment");
		}
	});
	const off = (event, listener) => {
		const listenerFns = listeners[event];
		if (!listenerFns) throw new Error(`Unknown event: ${event}`);
		const index = listenerFns.indexOf(listener);
		if (index !== -1) listenerFns.splice(index, 1);
	};
	const on = (event, listener) => {
		const listenerFns = listeners[event];
		if (!listenerFns) throw new Error(`Unknown event: ${event}`);
		listenerFns.push(listener);
		return () => off(event, listener);
	};
	const getInputByteFrequencyData = () => {
		inputAnalyserNode?.getByteFrequencyData(inputAnalyserBuffer);
		return inputAnalyserBuffer;
	};
	return {
		start,
		updateParameters,
		startScreenCapture,
		stop,
		on,
		off,
		getInputByteFrequencyData,
		get state() {
			return state;
		},
		get context() {
			return context;
		},
		get analyser() {
			return analyser;
		},
		get source() {
			return source;
		}
	};
}
var detector;
function getDetector() {
	if (!isStageWeb()) throw new Error("getDetector() is only available in Stage Web environment");
	if (!detector) detector = createBeatSyncDetector({ env: StageEnvironment.Web });
	return detector;
}
var context;
function getContext() {
	if (!context) context = createContext();
	return context;
}
function toggleBeatSync(enabled) {
	if (isStageWeb()) if (enabled) return getDetector().startScreenCapture();
	else return getDetector().stop();
	if (isStageTamagotchi()) return defineInvoke(getContext(), beatSyncToggleInvokeEventa)(enabled);
	throw new Error("Unknown environment for beatSyncToggle()");
}
async function getBeatSyncState() {
	if (isStageWeb()) return getDetector().state;
	if (isStageTamagotchi()) return defineInvoke(getContext(), beatSyncGetStateInvokeEventa)();
	throw new Error("Unknown environment for getBeatSyncState()");
}
function updateBeatSyncParameters(params) {
	if (isStageWeb()) return getDetector().updateParameters(params);
	if (isStageTamagotchi()) return defineInvoke(getContext(), beatSyncUpdateParametersInvokeEventa)(params);
	throw new Error("Unknown environment for updateBeatSyncParameters()");
}
function listenBeatSyncStateChange(listener) {
	if (isStageWeb()) return getDetector().on("stateChange", listener);
	if (isStageTamagotchi()) return defineInvokeHandler(getContext(), beatSyncStateChangedInvokeEventa, listener);
	throw new Error("Unknown environment for listenBeatSyncStateChange()");
}
function listenBeatSyncBeatSignal(listener) {
	if (isStageWeb()) return getDetector().on("beat", listener);
	if (isStageTamagotchi()) return defineInvokeHandler(getContext(), beatSyncBeatSignaledInvokeEventa, listener);
	throw new Error("Unknown environment for listenBeatSyncBeatSignal()");
}
async function getBeatSyncInputByteFrequencyData() {
	if (isStageWeb()) return getDetector().getInputByteFrequencyData();
	if (isStageTamagotchi()) return defineInvoke(getContext(), beatSyncGetInputByteFrequencyDataInvokeEventa)();
	throw new Error("Unknown environment for getBeatSyncInputByteFrequencyData()");
}
//#endregion
//#region ../../packages/stage-shared/src/beat-sync/settings.ts
var DEFAULT_BEAT_SYNC_PARAMETERS = {
	...DEFAULT_ANALYSER_WORKLET_PARAMS,
	warmup: false,
	spectralFlux: false,
	adaptiveThreshold: false
};
//#endregion
export { listenBeatSyncBeatSignal as a, updateBeatSyncParameters as c, beatSyncGetStateInvokeEventa as d, beatSyncStateChangedInvokeEventa as f, createContext$1 as g, createContext as h, getBeatSyncState as i, beatSyncBeatSignaledInvokeEventa as l, beatSyncUpdateParametersInvokeEventa as m, createBeatSyncDetector as n, listenBeatSyncStateChange as o, beatSyncToggleInvokeEventa as p, getBeatSyncInputByteFrequencyData as r, toggleBeatSync as s, DEFAULT_BEAT_SYNC_PARAMETERS as t, beatSyncGetInputByteFrequencyDataInvokeEventa as u };
