import { A as defineComponent, D as createTextVNode, G as onUnmounted, It as toDisplayString, Nt as normalizeClass, O as createVNode, St as ref, W as onMounted, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs, n as defineStore } from "./pinia-BYJWgWmD.js";
import { r as button_bar_default } from "./components-BbB614h0.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { H as stageThreeRuntimeTraceForwardedEvent } from "./eventa-BjVtX3qO.js";
import { _ as acquireStageThreeRuntimeTrace, d as stageThreeTraceVrmDisposeEndEvent, f as stageThreeTraceVrmDisposeStartEvent, g as stageThreeTraceVrmUpdateFrameEvent, h as stageThreeTraceVrmLoadStartEvent, i as stageThreeTraceRenderInfoEvent, m as stageThreeTraceVrmLoadErrorEvent, p as stageThreeTraceVrmLoadEndEvent, r as stageThreeTraceHitTestReadEvent, v as getStageThreeRuntimeTraceContext } from "./trace-CYVoA0dA.js";
import { i as setStageThreeRuntimeTraceRemoteSubscription, n as getStageThreeRuntimeTraceBroadcastOriginId, r as initializeStageThreeRuntimeTraceBridge, t as getStageThreeRuntimeTraceBroadcastContext } from "./stage-three-runtime-trace-emZ2skev.js";
import { t as useStageWindowLifecycleStore } from "./stage-window-lifecycle-o5-wiYaZ.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
function createDefaultStageThreeRenderDiagnostics() {
	return {
		drawCalls: 0,
		geometries: 0,
		lastTimestampMs: 0,
		lines: 0,
		points: 0,
		renderCount: 0,
		textures: 0,
		triangles: 0
	};
}
function createDefaultStageVrmUpdateDiagnostics() {
	return {
		animationMixerMs: 0,
		blinkAndSaccadeMs: 0,
		deltaMs: 0,
		emoteMs: 0,
		expressionMs: 0,
		frameCount: 0,
		humanoidMs: 0,
		lastTimestampMs: 0,
		lipSyncMs: 0,
		lookAtMs: 0,
		springBoneMs: 0,
		totalMs: 0,
		vrmFrameHookMs: 0,
		vrmRuntimeHookMs: 0
	};
}
function createDefaultStageHitTestDiagnostics() {
	return {
		lastDurationMs: 0,
		lastReadHeight: 0,
		lastReadWidth: 0,
		lastTimestampMs: 0,
		readCount: 0,
		totalDurationMs: 0
	};
}
function createDefaultStageVrmLifecycleDiagnostics() {
	return {
		lastDisposeDurationMs: 0,
		lastDisposeEndAt: 0,
		lastDisposeStartAt: 0,
		lastErrorMessage: "",
		lastLoadDurationMs: 0,
		lastLoadEndAt: 0,
		lastLoadStartAt: 0,
		lastModelSrc: ""
	};
}
function createDefaultStageResourceSnapshotDiagnostics() {
	return { history: [] };
}
function pushTraceHistory(history, record) {
	return [...history, record].slice(-20);
}
function applyThreeRenderTracePayload(current, payload) {
	return {
		drawCalls: payload.drawCalls,
		geometries: payload.geometries,
		lastTimestampMs: payload.ts,
		lines: payload.lines,
		points: payload.points,
		renderCount: current.renderCount + 1,
		textures: payload.textures,
		triangles: payload.triangles
	};
}
function applyHitTestTracePayload(current, payload) {
	return {
		lastDurationMs: payload.durationMs,
		lastReadHeight: payload.readHeight,
		lastReadWidth: payload.readWidth,
		lastTimestampMs: payload.ts,
		readCount: current.readCount + 1,
		totalDurationMs: current.totalDurationMs + payload.durationMs
	};
}
function applyVrmUpdateTracePayload(current, payload) {
	return {
		animationMixerMs: payload.animationMixerMs,
		blinkAndSaccadeMs: payload.blinkAndSaccadeMs,
		deltaMs: payload.deltaMs,
		emoteMs: payload.emoteMs,
		expressionMs: payload.expressionMs,
		frameCount: current.frameCount + 1,
		humanoidMs: payload.humanoidMs,
		lastTimestampMs: payload.ts,
		lipSyncMs: payload.lipSyncMs,
		lookAtMs: payload.lookAtMs,
		springBoneMs: payload.springBoneMs,
		totalMs: payload.durationMs,
		vrmFrameHookMs: payload.vrmFrameHookMs,
		vrmRuntimeHookMs: payload.vrmRuntimeHookMs
	};
}
function applyLoadStartPayload(current, payload) {
	return {
		...current,
		lastErrorMessage: "",
		lastLoadStartAt: payload.ts,
		lastModelSrc: payload.modelSrc ?? "",
		lastReason: payload.reason
	};
}
function applyLoadEndPayload(current, payload) {
	return {
		...current,
		lastErrorMessage: "",
		lastLoadDurationMs: payload.durationMs ?? 0,
		lastLoadEndAt: payload.ts,
		lastModelSrc: payload.modelSrc ?? current.lastModelSrc,
		lastReason: payload.reason
	};
}
function applyLoadErrorPayload(current, payload) {
	return {
		...current,
		lastErrorMessage: payload.errorMessage ?? "",
		lastModelSrc: payload.modelSrc ?? current.lastModelSrc,
		lastReason: payload.reason
	};
}
function applyDisposeStartPayload(current, payload) {
	return {
		...current,
		lastDisposeStartAt: payload.ts,
		lastModelSrc: payload.modelSrc ?? current.lastModelSrc,
		lastReason: payload.reason
	};
}
function applyDisposeEndPayload(current, payload) {
	return {
		...current,
		lastDisposeDurationMs: payload.durationMs ?? 0,
		lastDisposeEndAt: payload.ts,
		lastModelSrc: payload.modelSrc ?? current.lastModelSrc,
		lastReason: payload.reason
	};
}
function createSnapshotRecord(phase, payload) {
	return {
		modelSrc: payload.modelSrc,
		phase,
		reason: payload.reason,
		rendererMemory: payload.rendererMemory,
		sceneSummary: payload.sceneSummary,
		ts: payload.ts
	};
}
function applySnapshotRecord(current, record) {
	const next = {
		...current,
		history: pushTraceHistory(current.history, record)
	};
	if (record.phase === "after-load") next.lastAfterLoad = record;
	else if (record.phase === "before-dispose") next.lastBeforeDispose = record;
	else if (record.phase === "after-dispose") next.lastAfterDispose = record;
	return next;
}
var useStageThreeRuntimeDiagnosticsStore = defineStore("stageThreeRuntimeDiagnostics", () => {
	const tracing = ref(false);
	const threeRender = ref(createDefaultStageThreeRenderDiagnostics());
	const vrmUpdate = ref(createDefaultStageVrmUpdateDiagnostics());
	const hitTest = ref(createDefaultStageHitTestDiagnostics());
	const vrmLifecycle = ref(createDefaultStageVrmLifecycleDiagnostics());
	const resourceSnapshots = ref(createDefaultStageResourceSnapshotDiagnostics());
	const localTraceContext = getStageThreeRuntimeTraceContext();
	const remoteTraceContext = getStageThreeRuntimeTraceBroadcastContext();
	const localTraceToken = "stage-three-runtime-diagnostics:local";
	const remoteTraceOriginId = getStageThreeRuntimeTraceBroadcastOriginId();
	let releaseLocalTrace;
	let stopLocalSubscriptions = [];
	let stopRemoteSubscriptions = [];
	function resetSamples() {
		threeRender.value = createDefaultStageThreeRenderDiagnostics();
		vrmUpdate.value = createDefaultStageVrmUpdateDiagnostics();
		hitTest.value = createDefaultStageHitTestDiagnostics();
		vrmLifecycle.value = createDefaultStageVrmLifecycleDiagnostics();
		resourceSnapshots.value = createDefaultStageResourceSnapshotDiagnostics();
	}
	function applyRenderPayload(payload) {
		threeRender.value = applyThreeRenderTracePayload(threeRender.value, payload);
	}
	function applyHitTestPayload(payload) {
		hitTest.value = applyHitTestTracePayload(hitTest.value, payload);
	}
	function applyVrmUpdatePayload(payload) {
		vrmUpdate.value = applyVrmUpdateTracePayload(vrmUpdate.value, payload);
	}
	function applyVrmLoadStartPayload(payload) {
		vrmLifecycle.value = applyLoadStartPayload(vrmLifecycle.value, payload);
	}
	function applyVrmLoadEndPayload(payload) {
		vrmLifecycle.value = applyLoadEndPayload(vrmLifecycle.value, payload);
		resourceSnapshots.value = applySnapshotRecord(resourceSnapshots.value, createSnapshotRecord("after-load", payload));
	}
	function applyVrmLoadErrorPayload(payload) {
		vrmLifecycle.value = applyLoadErrorPayload(vrmLifecycle.value, payload);
	}
	function applyVrmDisposeStartPayload(payload) {
		vrmLifecycle.value = applyDisposeStartPayload(vrmLifecycle.value, payload);
		resourceSnapshots.value = applySnapshotRecord(resourceSnapshots.value, createSnapshotRecord("before-dispose", payload));
	}
	function applyVrmDisposeEndPayload(payload) {
		vrmLifecycle.value = applyDisposeEndPayload(vrmLifecycle.value, payload);
		resourceSnapshots.value = applySnapshotRecord(resourceSnapshots.value, createSnapshotRecord("after-dispose", payload));
	}
	function applyForwardedTraceEnvelope(payload) {
		if (payload.origin === remoteTraceOriginId) return;
		const envelope = payload.envelope;
		switch (envelope.type) {
			case "three-render-info":
				applyRenderPayload(envelope.payload);
				break;
			case "three-hit-test-read":
				applyHitTestPayload(envelope.payload);
				break;
			case "vrm-update-frame":
				applyVrmUpdatePayload(envelope.payload);
				break;
			case "vrm-load-start":
				applyVrmLoadStartPayload(envelope.payload);
				break;
			case "vrm-load-end":
				applyVrmLoadEndPayload(envelope.payload);
				break;
			case "vrm-load-error":
				applyVrmLoadErrorPayload(envelope.payload);
				break;
			case "vrm-dispose-start":
				applyVrmDisposeStartPayload(envelope.payload);
				break;
			case "vrm-dispose-end":
				applyVrmDisposeEndPayload(envelope.payload);
				break;
			default: break;
		}
	}
	function subscribeLocalEvents() {
		stopLocalSubscriptions = [
			localTraceContext.on(stageThreeTraceRenderInfoEvent, (event) => event?.body && applyRenderPayload(event.body)),
			localTraceContext.on(stageThreeTraceHitTestReadEvent, (event) => event?.body && applyHitTestPayload(event.body)),
			localTraceContext.on(stageThreeTraceVrmUpdateFrameEvent, (event) => event?.body && applyVrmUpdatePayload(event.body)),
			localTraceContext.on(stageThreeTraceVrmLoadStartEvent, (event) => event?.body && applyVrmLoadStartPayload(event.body)),
			localTraceContext.on(stageThreeTraceVrmLoadEndEvent, (event) => event?.body && applyVrmLoadEndPayload(event.body)),
			localTraceContext.on(stageThreeTraceVrmLoadErrorEvent, (event) => event?.body && applyVrmLoadErrorPayload(event.body)),
			localTraceContext.on(stageThreeTraceVrmDisposeStartEvent, (event) => event?.body && applyVrmDisposeStartPayload(event.body)),
			localTraceContext.on(stageThreeTraceVrmDisposeEndEvent, (event) => event?.body && applyVrmDisposeEndPayload(event.body))
		];
	}
	function subscribeRemoteEvents() {
		stopRemoteSubscriptions = [remoteTraceContext.on(stageThreeRuntimeTraceForwardedEvent, (event) => {
			if (!event?.body) return;
			applyForwardedTraceEnvelope(event.body);
		})];
	}
	function startTracing() {
		if (tracing.value) return;
		initializeStageThreeRuntimeTraceBridge();
		resetSamples();
		releaseLocalTrace = acquireStageThreeRuntimeTrace(localTraceToken);
		subscribeLocalEvents();
		subscribeRemoteEvents();
		setStageThreeRuntimeTraceRemoteSubscription(true).catch((error) => {
			console.warn("[StageThreeRuntimeDiagnostics] Failed to enable remote trace subscription.", error);
		});
		tracing.value = true;
	}
	function stopTracing() {
		if (!tracing.value) return;
		for (const stopSubscription of stopLocalSubscriptions) stopSubscription();
		for (const stopSubscription of stopRemoteSubscriptions) stopSubscription();
		stopLocalSubscriptions = [];
		stopRemoteSubscriptions = [];
		setStageThreeRuntimeTraceRemoteSubscription(false).catch((error) => {
			console.warn("[StageThreeRuntimeDiagnostics] Failed to disable remote trace subscription.", error);
		});
		releaseLocalTrace?.();
		releaseLocalTrace = void 0;
		tracing.value = false;
	}
	return {
		hitTest,
		resourceSnapshots,
		resetSamples,
		startTracing,
		stopTracing,
		threeRender,
		tracing,
		vrmLifecycle,
		vrmUpdate
	};
});
//#endregion
//#region src/renderer/pages/devtools/performance-visualizer.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-4", "pb-6"]) };
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-2"]) };
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass(["grid gap-3", "md:grid-cols-2"]) };
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass(["rounded-2xl border border-neutral-700/60", "bg-neutral-950/40 p-4"]) };
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass(["grid gap-1 text-sm text-neutral-100"]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass(["rounded-2xl border border-neutral-700/60", "bg-neutral-950/40 p-4"]) };
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass(["grid gap-1 text-sm text-neutral-100"]) };
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass(["rounded-2xl border border-neutral-700/60", "bg-neutral-950/40 p-4"]) };
var _hoisted_9 = { class: /* @__PURE__ */ normalizeClass(["grid gap-1 text-sm text-neutral-100"]) };
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass(["rounded-2xl border border-neutral-700/60", "bg-neutral-950/40 p-4"]) };
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass(["grid gap-1 text-sm text-neutral-100"]) };
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass(["rounded-2xl border border-neutral-700/60", "bg-neutral-950/40 p-4"]) };
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass(["grid gap-1 text-sm text-neutral-100"]) };
var _hoisted_14 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-2xl border border-neutral-700/60",
	"bg-neutral-950/40 p-4",
	"md:col-span-2"
]) };
var _hoisted_15 = { class: /* @__PURE__ */ normalizeClass(["grid gap-3 text-sm text-neutral-100", "md:grid-cols-3"]) };
var _hoisted_16 = { class: /* @__PURE__ */ normalizeClass(["mt-3 text-xs text-neutral-400"]) };
var _hoisted_17 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-400"]) };
var performance_visualizer_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "performance-visualizer",
	setup(__props) {
		const { t } = useI18n();
		const diagnostics = useStageThreeRuntimeDiagnosticsStore();
		const windowLifecycleStore = useStageWindowLifecycleStore();
		const { hitTest, resourceSnapshots, threeRender, tracing, vrmLifecycle, vrmUpdate } = storeToRefs(diagnostics);
		const { stagePaused, windowLifecycle } = storeToRefs(windowLifecycleStore);
		onMounted(() => {
			diagnostics.startTracing();
		});
		onUnmounted(() => {
			diagnostics.stopTracing();
		});
		function formatFloat(value, digits = 2) {
			return typeof value === "number" && Number.isFinite(value) ? value.toFixed(digits) : "n/a";
		}
		function formatCount(value) {
			return typeof value === "number" && Number.isFinite(value) ? value : "n/a";
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [createVNode(unref(button_bar_default), {
					icon: unref(tracing) ? "i-solar:stop-circle-bold-duotone" : "i-solar:play-circle-bold-duotone",
					text: unref(tracing) ? "Stage Three Runtime tracing enabled" : "Stage Three Runtime tracing disabled",
					onClick: _cache[0] || (_cache[0] = ($event) => unref(tracing) ? unref(diagnostics).stopTracing() : unref(diagnostics).startTracing())
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(tracing) ? "Stop tracing" : "Start tracing"), 1)]),
					_: 1
				}, 8, ["icon", "text"])]),
				createBaseVNode("div", _hoisted_3, [
					createBaseVNode("section", _hoisted_4, [_cache[1] || (_cache[1] = createBaseVNode("div", { class: normalizeClass(["mb-2 text-sm text-neutral-400"]) }, " Window lifecycle ", -1)), createBaseVNode("div", _hoisted_5, [
						createBaseVNode("div", null, "visible: " + toDisplayString(unref(windowLifecycle).visible), 1),
						createBaseVNode("div", null, "minimized: " + toDisplayString(unref(windowLifecycle).minimized), 1),
						createBaseVNode("div", null, "focused: " + toDisplayString(unref(windowLifecycle).focused), 1),
						createBaseVNode("div", null, "reason: " + toDisplayString(unref(windowLifecycle).reason), 1),
						createBaseVNode("div", null, "updatedAt: " + toDisplayString(unref(windowLifecycle).updatedAt), 1),
						createBaseVNode("div", null, "stagePaused: " + toDisplayString(unref(stagePaused)), 1)
					])]),
					createBaseVNode("section", _hoisted_6, [_cache[2] || (_cache[2] = createBaseVNode("div", { class: normalizeClass(["mb-2 text-sm text-neutral-400"]) }, " Three render ", -1)), createBaseVNode("div", _hoisted_7, [
						createBaseVNode("div", null, "renderCount: " + toDisplayString(unref(threeRender).renderCount), 1),
						createBaseVNode("div", null, "drawCalls: " + toDisplayString(unref(threeRender).drawCalls), 1),
						createBaseVNode("div", null, "triangles: " + toDisplayString(unref(threeRender).triangles), 1),
						createBaseVNode("div", null, "points: " + toDisplayString(unref(threeRender).points), 1),
						createBaseVNode("div", null, "lines: " + toDisplayString(unref(threeRender).lines), 1),
						createBaseVNode("div", null, "textures: " + toDisplayString(unref(threeRender).textures), 1),
						createBaseVNode("div", null, "geometries: " + toDisplayString(unref(threeRender).geometries), 1),
						createBaseVNode("div", null, "lastTimestampMs: " + toDisplayString(unref(threeRender).lastTimestampMs.toFixed(2)), 1)
					])]),
					createBaseVNode("section", _hoisted_8, [_cache[3] || (_cache[3] = createBaseVNode("div", { class: normalizeClass(["mb-2 text-sm text-neutral-400"]) }, " VRM update frame ", -1)), createBaseVNode("div", _hoisted_9, [
						createBaseVNode("div", null, "frameCount: " + toDisplayString(unref(vrmUpdate).frameCount), 1),
						createBaseVNode("div", null, "totalMs: " + toDisplayString(unref(vrmUpdate).totalMs.toFixed(3)), 1),
						createBaseVNode("div", null, "deltaMs: " + toDisplayString(unref(vrmUpdate).deltaMs.toFixed(3)), 1),
						createBaseVNode("div", null, "animationMixerMs: " + toDisplayString(unref(vrmUpdate).animationMixerMs.toFixed(3)), 1),
						createBaseVNode("div", null, "humanoidMs: " + toDisplayString(unref(vrmUpdate).humanoidMs.toFixed(3)), 1),
						createBaseVNode("div", null, "lookAtMs: " + toDisplayString(unref(vrmUpdate).lookAtMs.toFixed(3)), 1),
						createBaseVNode("div", null, "blinkAndSaccadeMs: " + toDisplayString(unref(vrmUpdate).blinkAndSaccadeMs.toFixed(3)), 1),
						createBaseVNode("div", null, "emoteMs: " + toDisplayString(unref(vrmUpdate).emoteMs.toFixed(3)), 1),
						createBaseVNode("div", null, "lipSyncMs: " + toDisplayString(unref(vrmUpdate).lipSyncMs.toFixed(3)), 1),
						createBaseVNode("div", null, "expressionMs: " + toDisplayString(unref(vrmUpdate).expressionMs.toFixed(3)), 1),
						createBaseVNode("div", null, "springBoneMs: " + toDisplayString(unref(vrmUpdate).springBoneMs.toFixed(3)), 1),
						createBaseVNode("div", null, "vrmFrameHookMs: " + toDisplayString(unref(vrmUpdate).vrmFrameHookMs.toFixed(3)), 1)
					])]),
					createBaseVNode("section", _hoisted_10, [_cache[4] || (_cache[4] = createBaseVNode("div", { class: normalizeClass(["mb-2 text-sm text-neutral-400"]) }, " Fade-on-hover hit test ", -1)), createBaseVNode("div", _hoisted_11, [
						createBaseVNode("div", null, "readCount: " + toDisplayString(unref(hitTest).readCount), 1),
						createBaseVNode("div", null, "lastDurationMs: " + toDisplayString(unref(hitTest).lastDurationMs.toFixed(3)), 1),
						createBaseVNode("div", null, "totalDurationMs: " + toDisplayString(unref(hitTest).totalDurationMs.toFixed(3)), 1),
						createBaseVNode("div", null, "lastReadWidth: " + toDisplayString(unref(hitTest).lastReadWidth), 1),
						createBaseVNode("div", null, "lastReadHeight: " + toDisplayString(unref(hitTest).lastReadHeight), 1),
						createBaseVNode("div", null, "lastTimestampMs: " + toDisplayString(unref(hitTest).lastTimestampMs.toFixed(2)), 1)
					])]),
					createBaseVNode("section", _hoisted_12, [_cache[5] || (_cache[5] = createBaseVNode("div", { class: normalizeClass(["mb-2 text-sm text-neutral-400"]) }, " VRM lifecycle ", -1)), createBaseVNode("div", _hoisted_13, [
						createBaseVNode("div", null, "lastModelSrc: " + toDisplayString(unref(vrmLifecycle).lastModelSrc || "n/a"), 1),
						createBaseVNode("div", null, "lastReason: " + toDisplayString(unref(vrmLifecycle).lastReason || "n/a"), 1),
						createBaseVNode("div", null, "lastLoadStartAt: " + toDisplayString(unref(vrmLifecycle).lastLoadStartAt.toFixed(2)), 1),
						createBaseVNode("div", null, "lastLoadEndAt: " + toDisplayString(unref(vrmLifecycle).lastLoadEndAt.toFixed(2)), 1),
						createBaseVNode("div", null, "lastLoadDurationMs: " + toDisplayString(unref(vrmLifecycle).lastLoadDurationMs.toFixed(3)), 1),
						createBaseVNode("div", null, "lastDisposeStartAt: " + toDisplayString(unref(vrmLifecycle).lastDisposeStartAt.toFixed(2)), 1),
						createBaseVNode("div", null, "lastDisposeEndAt: " + toDisplayString(unref(vrmLifecycle).lastDisposeEndAt.toFixed(2)), 1),
						createBaseVNode("div", null, "lastDisposeDurationMs: " + toDisplayString(unref(vrmLifecycle).lastDisposeDurationMs.toFixed(3)), 1),
						createBaseVNode("div", null, "lastErrorMessage: " + toDisplayString(unref(vrmLifecycle).lastErrorMessage || "n/a"), 1)
					])]),
					createBaseVNode("section", _hoisted_14, [
						_cache[9] || (_cache[9] = createBaseVNode("div", { class: normalizeClass(["mb-2 text-sm text-neutral-400"]) }, " Renderer / resource snapshots ", -1)),
						createBaseVNode("div", _hoisted_15, [
							createBaseVNode("div", null, [
								_cache[6] || (_cache[6] = createBaseVNode("div", { class: normalizeClass(["mb-1 text-xs text-neutral-400 uppercase tracking-wide"]) }, " after load ", -1)),
								createBaseVNode("div", null, "ts: " + toDisplayString(formatFloat(unref(resourceSnapshots).lastAfterLoad?.ts)), 1),
								createBaseVNode("div", null, "textures: " + toDisplayString(formatCount(unref(resourceSnapshots).lastAfterLoad?.rendererMemory?.textures)), 1),
								createBaseVNode("div", null, "geometries: " + toDisplayString(formatCount(unref(resourceSnapshots).lastAfterLoad?.rendererMemory?.geometries)), 1),
								createBaseVNode("div", null, "calls: " + toDisplayString(formatCount(unref(resourceSnapshots).lastAfterLoad?.rendererMemory?.calls)), 1),
								createBaseVNode("div", null, "meshCount: " + toDisplayString(formatCount(unref(resourceSnapshots).lastAfterLoad?.sceneSummary?.meshCount)), 1),
								createBaseVNode("div", null, "materialCount: " + toDisplayString(formatCount(unref(resourceSnapshots).lastAfterLoad?.sceneSummary?.materialCount)), 1)
							]),
							createBaseVNode("div", null, [
								_cache[7] || (_cache[7] = createBaseVNode("div", { class: normalizeClass(["mb-1 text-xs text-neutral-400 uppercase tracking-wide"]) }, " before dispose ", -1)),
								createBaseVNode("div", null, "ts: " + toDisplayString(formatFloat(unref(resourceSnapshots).lastBeforeDispose?.ts)), 1),
								createBaseVNode("div", null, "textures: " + toDisplayString(formatCount(unref(resourceSnapshots).lastBeforeDispose?.rendererMemory?.textures)), 1),
								createBaseVNode("div", null, "geometries: " + toDisplayString(formatCount(unref(resourceSnapshots).lastBeforeDispose?.rendererMemory?.geometries)), 1),
								createBaseVNode("div", null, "calls: " + toDisplayString(formatCount(unref(resourceSnapshots).lastBeforeDispose?.rendererMemory?.calls)), 1),
								createBaseVNode("div", null, "meshCount: " + toDisplayString(formatCount(unref(resourceSnapshots).lastBeforeDispose?.sceneSummary?.meshCount)), 1),
								createBaseVNode("div", null, "materialCount: " + toDisplayString(formatCount(unref(resourceSnapshots).lastBeforeDispose?.sceneSummary?.materialCount)), 1)
							]),
							createBaseVNode("div", null, [
								_cache[8] || (_cache[8] = createBaseVNode("div", { class: normalizeClass(["mb-1 text-xs text-neutral-400 uppercase tracking-wide"]) }, " after dispose ", -1)),
								createBaseVNode("div", null, "ts: " + toDisplayString(formatFloat(unref(resourceSnapshots).lastAfterDispose?.ts)), 1),
								createBaseVNode("div", null, "textures: " + toDisplayString(formatCount(unref(resourceSnapshots).lastAfterDispose?.rendererMemory?.textures)), 1),
								createBaseVNode("div", null, "geometries: " + toDisplayString(formatCount(unref(resourceSnapshots).lastAfterDispose?.rendererMemory?.geometries)), 1),
								createBaseVNode("div", null, "calls: " + toDisplayString(formatCount(unref(resourceSnapshots).lastAfterDispose?.rendererMemory?.calls)), 1),
								createBaseVNode("div", null, "meshCount: " + toDisplayString(formatCount(unref(resourceSnapshots).lastAfterDispose?.sceneSummary?.meshCount)), 1),
								createBaseVNode("div", null, "materialCount: " + toDisplayString(formatCount(unref(resourceSnapshots).lastAfterDispose?.sceneSummary?.materialCount)), 1)
							])
						]),
						createBaseVNode("div", _hoisted_16, " history entries: " + toDisplayString(unref(resourceSnapshots).history.length), 1)
					])
				]),
				createBaseVNode("div", _hoisted_17, toDisplayString(unref(t)("tamagotchi.settings.devtools.pages.performance-visualizer.description")), 1)
			]);
		};
	}
});
//#endregion
//#region src/renderer/pages/devtools/performance-visualizer.vue
if (typeof route_block_default === "function") route_block_default(performance_visualizer_vue_vue_type_script_setup_true_lang_default);
var performance_visualizer_default = performance_visualizer_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { performance_visualizer_default as default };
