import { g as createContext } from "./beat-sync-BjtOGgOB.js";
import { H as stageThreeRuntimeTraceForwardedEvent, U as stageThreeRuntimeTraceRemoteDisableEvent, W as stageThreeRuntimeTraceRemoteEnableEvent } from "./eventa-BjVtX3qO.js";
import { _ as acquireStageThreeRuntimeTrace, d as stageThreeTraceVrmDisposeEndEvent, f as stageThreeTraceVrmDisposeStartEvent, g as stageThreeTraceVrmUpdateFrameEvent, h as stageThreeTraceVrmLoadStartEvent, i as stageThreeTraceRenderInfoEvent, m as stageThreeTraceVrmLoadErrorEvent, p as stageThreeTraceVrmLoadEndEvent, r as stageThreeTraceHitTestReadEvent, v as getStageThreeRuntimeTraceContext } from "./trace-CYVoA0dA.js";
//#region src/renderer/bridges/stage-three-runtime-trace.ts
var STAGE_THREE_RUNTIME_TRACE_CHANNEL = "airi::stage-three-runtime-trace";
var relayTraceLeaseToken = "stage-three-runtime-trace:broadcast-relay";
var localTraceContext = getStageThreeRuntimeTraceContext();
var instanceId = Math.random().toString(36).slice(2, 10);
var replayOrder = [
	"vrm-load-start",
	"vrm-load-end",
	"vrm-load-error",
	"vrm-dispose-start",
	"vrm-dispose-end",
	"three-hit-test-read",
	"three-render-info",
	"vrm-update-frame"
];
var initialized = false;
var broadcastContext;
var channel;
var releaseRelayTrace;
var remoteSubscribers = /* @__PURE__ */ new Set();
var latestEnvelopes = /* @__PURE__ */ new Map();
function getChannel() {
	channel ??= new BroadcastChannel(STAGE_THREE_RUNTIME_TRACE_CHANNEL);
	return channel;
}
function getStageThreeRuntimeTraceBroadcastContext() {
	broadcastContext ??= createContext(getChannel()).context;
	return broadcastContext;
}
function getStageThreeRuntimeTraceBroadcastOriginId() {
	return instanceId;
}
function applyCollectionState(active) {
	if (active) {
		releaseRelayTrace ??= acquireStageThreeRuntimeTrace(relayTraceLeaseToken);
		return;
	}
	releaseRelayTrace?.();
	releaseRelayTrace = void 0;
}
function emitTraceEnvelope(envelope) {
	latestEnvelopes.set(envelope.type, envelope);
	getStageThreeRuntimeTraceBroadcastContext().emit(stageThreeRuntimeTraceForwardedEvent, {
		envelope,
		origin: instanceId
	});
}
function replayLatestTraceEnvelopes() {
	const context = getStageThreeRuntimeTraceBroadcastContext();
	for (const type of replayOrder) {
		const envelope = latestEnvelopes.get(type);
		if (!envelope) continue;
		context.emit(stageThreeRuntimeTraceForwardedEvent, {
			envelope,
			origin: instanceId
		});
	}
}
function subscribeTraceEvent(eventa, createEnvelope) {
	localTraceContext.on(eventa, (event) => {
		if (!event?.body) return;
		emitTraceEnvelope(createEnvelope(event.body));
	});
}
async function setStageThreeRuntimeTraceRemoteSubscription(active) {
	const eventa = active ? stageThreeRuntimeTraceRemoteEnableEvent : stageThreeRuntimeTraceRemoteDisableEvent;
	getStageThreeRuntimeTraceBroadcastContext().emit(eventa, { origin: instanceId });
}
function initializeStageThreeRuntimeTraceBridge() {
	if (initialized) return;
	initialized = true;
	const context = getStageThreeRuntimeTraceBroadcastContext();
	context.on(stageThreeRuntimeTraceRemoteEnableEvent, (event) => {
		const origin = event?.body?.origin;
		if (!origin || origin === instanceId) return;
		remoteSubscribers.add(origin);
		applyCollectionState(remoteSubscribers.size > 0);
		replayLatestTraceEnvelopes();
	});
	context.on(stageThreeRuntimeTraceRemoteDisableEvent, (event) => {
		const origin = event?.body?.origin;
		if (!origin || origin === instanceId) return;
		remoteSubscribers.delete(origin);
		applyCollectionState(remoteSubscribers.size > 0);
	});
	subscribeTraceEvent(stageThreeTraceRenderInfoEvent, (payload) => ({
		type: "three-render-info",
		payload
	}));
	subscribeTraceEvent(stageThreeTraceHitTestReadEvent, (payload) => ({
		type: "three-hit-test-read",
		payload
	}));
	subscribeTraceEvent(stageThreeTraceVrmUpdateFrameEvent, (payload) => ({
		type: "vrm-update-frame",
		payload
	}));
	subscribeTraceEvent(stageThreeTraceVrmLoadStartEvent, (payload) => ({
		type: "vrm-load-start",
		payload
	}));
	subscribeTraceEvent(stageThreeTraceVrmLoadEndEvent, (payload) => ({
		type: "vrm-load-end",
		payload
	}));
	subscribeTraceEvent(stageThreeTraceVrmLoadErrorEvent, (payload) => ({
		type: "vrm-load-error",
		payload
	}));
	subscribeTraceEvent(stageThreeTraceVrmDisposeStartEvent, (payload) => ({
		type: "vrm-dispose-start",
		payload
	}));
	subscribeTraceEvent(stageThreeTraceVrmDisposeEndEvent, (payload) => ({
		type: "vrm-dispose-end",
		payload
	}));
}
//#endregion
export { setStageThreeRuntimeTraceRemoteSubscription as i, getStageThreeRuntimeTraceBroadcastOriginId as n, initializeStageThreeRuntimeTraceBridge as r, getStageThreeRuntimeTraceBroadcastContext as t };
