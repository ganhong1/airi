import { A as defineComponent, C as createCommentVNode, D as createTextVNode, Ft as normalizeStyle, G as onUnmounted, It as toDisplayString, Nt as normalizeClass, St as ref, W as onMounted, Y as renderList, b as computed, h as Fragment, ot as watch, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { a as useElectronEventaInvoke } from "./dist-INtvO99j.js";
import { t as electron } from "./dist-D_dVQJ30.js";
import { z as getDesktopOverlayReadinessContract } from "./eventa-BjVtX3qO.js";
//#region ../../packages/stage-ui/src/stores/mcp-tool-bridge.ts
var bridge;
function getMcpToolBridge() {
	if (!bridge) throw new Error("MCP tool bridge is not available in this runtime.");
	return bridge;
}
//#endregion
//#region src/renderer/pages/desktop-overlay-coordinates.ts
/**
* Convert a screen-absolute point to overlay-local coordinates.
*/
function screenToLocal(point, overlayOrigin) {
	return {
		x: point.x - overlayOrigin.x,
		y: point.y - overlayOrigin.y
	};
}
/**
* Convert a screen-absolute rect to overlay-local coordinates.
* Size is preserved; only the origin is shifted.
*/
function screenRectToLocal(rect, overlayOrigin) {
	return {
		x: rect.x - overlayOrigin.x,
		y: rect.y - overlayOrigin.y,
		width: rect.width,
		height: rect.height
	};
}
/**
* Check whether a screen-absolute rect intersects the overlay bounds.
* Used to filter out candidates that are entirely on another display.
*/
function rectIntersectsOverlay(rect, overlayBounds) {
	return rect.x < overlayBounds.x + overlayBounds.width && rect.x + rect.width > overlayBounds.x && rect.y < overlayBounds.y + overlayBounds.height && rect.y + rect.height > overlayBounds.y;
}
/**
* Check whether a screen-absolute point is within the overlay bounds.
*/
function pointInOverlay(point, overlayBounds) {
	return point.x >= overlayBounds.x && point.x < overlayBounds.x + overlayBounds.width && point.y >= overlayBounds.y && point.y < overlayBounds.y + overlayBounds.height;
}
//#endregion
//#region src/renderer/pages/desktop-overlay-polling.ts
var EMPTY_STALE = {
	screenshot: false,
	ax: false,
	chromeSemantic: false
};
/**
* Create a default empty overlay state.
*/
function createEmptyOverlayState() {
	return {
		hasSnapshot: false,
		snapshotId: "",
		candidates: [],
		staleFlags: { ...EMPTY_STALE },
		pointerIntent: null,
		bootstrapState: "booting"
	};
}
/**
* Extract overlay-relevant data from MCP runState.
* Returns a new OverlayState — does not mutate input.
*
* This is the single source of truth for "what does the overlay show?"
*/
function extractOverlayState(runState) {
	const result = createEmptyOverlayState();
	const snapshot = runState.lastGroundingSnapshot;
	if (snapshot) {
		result.hasSnapshot = true;
		result.snapshotId = snapshot.snapshotId || "";
		result.candidates = snapshot.targetCandidates ?? [];
		result.staleFlags = snapshot.staleFlags ?? { ...EMPTY_STALE };
	}
	result.pointerIntent = runState.lastPointerIntent ?? null;
	return result;
}
/**
* Extract runState from an MCP call result.
* Returns undefined if the result is an error or has no structured content.
*/
function extractRunStateFromResult(result) {
	if (result.isError) return void 0;
	const sc = result.structuredContent;
	if (!sc || typeof sc !== "object") return void 0;
	if ("runState" in sc && sc.runState && typeof sc.runState === "object") return sc.runState;
	return sc;
}
var DEFAULT_INTERVAL = 250;
var DEFAULT_FALLBACK_INTERVAL = 500;
var DEFAULT_CALL_TIMEOUT = 5e3;
var MAX_BACKGROUND_HUNG_CALLS = 2;
var HUNG_CALL_RECOVERY_INTERVAL_MS = 1e4;
/**
* MCP server name for computer-use-mcp. Matches the key in mcp.json.
*/
var MCP_TOOL_NAME = "computer_use::desktop_get_state";
/**
* Create a polling controller that periodically calls desktop_get_state
* and extracts overlay state.
*/
function createOverlayPollController(config) {
	const normalInterval = config.intervalMs ?? DEFAULT_INTERVAL;
	const fallbackInterval = config.fallbackIntervalMs ?? DEFAULT_FALLBACK_INTERVAL;
	let timer = null;
	let bootstrapTimer = null;
	let running = false;
	let inFlightCall = null;
	let backgroundHungCalls = [];
	let lastHungRecoveryProbeAt = null;
	let currentBootstrapState = "booting";
	let currentBootstrapError;
	function scheduleNext(nextInterval) {
		if (running) timer = setTimeout(poll, nextInterval);
	}
	function emitEmptyState() {
		const empty = createEmptyOverlayState();
		empty.bootstrapState = currentBootstrapState;
		empty.lastBootstrapError = currentBootstrapError;
		config.onState(empty);
	}
	function removeHungCall(call) {
		backgroundHungCalls = backgroundHungCalls.filter((slot) => slot.call !== call);
		if (backgroundHungCalls.length < MAX_BACKGROUND_HUNG_CALLS) lastHungRecoveryProbeAt = null;
	}
	function canStartPoll(now) {
		if (inFlightCall) return false;
		if (backgroundHungCalls.length < MAX_BACKGROUND_HUNG_CALLS) return true;
		if (lastHungRecoveryProbeAt === null) {
			lastHungRecoveryProbeAt = now;
			return false;
		}
		if (now - lastHungRecoveryProbeAt < HUNG_CALL_RECOVERY_INTERVAL_MS) return false;
		backgroundHungCalls = backgroundHungCalls.slice(1);
		lastHungRecoveryProbeAt = now;
		return true;
	}
	async function bootstrapPoll() {
		try {
			const res = await config.getReadiness();
			currentBootstrapState = res.state;
			currentBootstrapError = res.error;
		} catch (e) {
			currentBootstrapState = "degraded";
			currentBootstrapError = e instanceof Error ? e.message : String(e);
		}
		if (!running) return;
		if (currentBootstrapState === "ready") {
			emitEmptyState();
			poll();
		} else {
			emitEmptyState();
			bootstrapTimer = setTimeout(bootstrapPoll, fallbackInterval);
		}
	}
	async function poll() {
		if (!canStartPoll(Date.now())) {
			scheduleNext(fallbackInterval);
			return;
		}
		let nextInterval = normalInterval;
		let timeoutId;
		try {
			let timedOut = false;
			const currentCall = config.callTool(MCP_TOOL_NAME);
			inFlightCall = currentCall;
			currentCall.then(() => {
				if (timedOut) removeHungCall(currentCall);
				else if (inFlightCall === currentCall) inFlightCall = null;
			}, () => {
				if (timedOut) removeHungCall(currentCall);
				else if (inFlightCall === currentCall) inFlightCall = null;
			});
			const runState = extractRunStateFromResult(await Promise.race([currentCall, new Promise((_, reject) => timeoutId = setTimeout(() => {
				timedOut = true;
				backgroundHungCalls = [...backgroundHungCalls, {
					call: currentCall,
					timedOutAt: Date.now()
				}];
				if (inFlightCall === currentCall) inFlightCall = null;
				reject(/* @__PURE__ */ new Error("callTool timeout"));
			}, config.callTimeoutMs ?? DEFAULT_CALL_TIMEOUT))]));
			if (runState) {
				const state = extractOverlayState(runState);
				state.bootstrapState = currentBootstrapState;
				state.lastBootstrapError = currentBootstrapError;
				config.onState(state);
			} else nextInterval = fallbackInterval;
		} catch {
			nextInterval = fallbackInterval;
		} finally {
			if (timeoutId !== void 0) clearTimeout(timeoutId);
		}
		scheduleNext(nextInterval);
	}
	return {
		start() {
			if (running) return;
			running = true;
			bootstrapPoll();
		},
		stop() {
			running = false;
			if (timer !== null) {
				clearTimeout(timer);
				timer = null;
			}
			if (bootstrapTimer !== null) {
				clearTimeout(bootstrapTimer);
				bootstrapTimer = null;
			}
		},
		isRunning() {
			return running;
		}
	};
}
//#endregion
//#region src/renderer/pages/desktop-overlay.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass(["desktop-overlay"]) };
var _hoisted_2 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["stale-badge"])
};
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass(["confidence-badge"]) };
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass(["candidate-label"]) };
//#endregion
//#region src/renderer/pages/desktop-overlay.vue
var desktop_overlay_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "desktop-overlay",
	setup(__props) {
		const getWindowBounds = useElectronEventaInvoke(electron.window.getBounds);
		const getReadiness = useElectronEventaInvoke(getDesktopOverlayReadinessContract);
		const overlayBounds = ref(null);
		const state = ref(createEmptyOverlayState());
		const visibleCandidates = computed(() => {
			if (!overlayBounds.value || !state.value.hasSnapshot) return [];
			const ob = overlayBounds.value;
			return state.value.candidates.filter((c) => rectIntersectsOverlay(c.bounds, ob)).map((c) => ({
				...c,
				localBounds: screenRectToLocal(c.bounds, ob)
			}));
		});
		const pointerIntent = computed(() => state.value.pointerIntent);
		const hasSnapshot = computed(() => state.value.hasSnapshot);
		const isStale = computed(() => state.value.staleFlags.screenshot || state.value.staleFlags.ax || state.value.staleFlags.chromeSemantic);
		const matchedCandidate = computed(() => {
			if (!pointerIntent.value?.candidateId) return null;
			return visibleCandidates.value.find((c) => c.id === pointerIntent.value.candidateId) ?? null;
		});
		let bridgeAvailable = false;
		const controller = createOverlayPollController({
			callTool: async (name) => {
				if (!bridgeAvailable) {
					getMcpToolBridge();
					bridgeAvailable = true;
				}
				return getMcpToolBridge().callTool({ name });
			},
			getReadiness: async () => getReadiness(),
			onState: (newState) => {
				state.value = newState;
			}
		});
		function sourceColor(source) {
			switch (source) {
				case "chrome_dom": return "#22c55e";
				case "ax": return "#f59e0b";
				case "vision": return "#8b5cf6";
				default: return "#6b7280";
			}
		}
		const pointerPhase = computed(() => pointerIntent.value?.phase ?? "preview");
		const executionResult = computed(() => pointerIntent.value?.executionResult);
		function phaseColor(phase, result) {
			if (phase === "completed") switch (result) {
				case "success": return {
					bg: "#22c55e",
					shadow: "rgba(34, 197, 94, 0.5)"
				};
				case "fallback": return {
					bg: "#f59e0b",
					shadow: "rgba(245, 158, 11, 0.5)"
				};
				case "error": return {
					bg: "#ef4444",
					shadow: "rgba(239, 68, 68, 0.5)"
				};
				default: return {
					bg: "#6b7280",
					shadow: "rgba(107, 114, 128, 0.5)"
				};
			}
			if (phase === "executing") return {
				bg: "#ef4444",
				shadow: "rgba(239, 68, 68, 0.6)"
			};
			return {
				bg: "#3b82f6",
				shadow: "rgba(59, 130, 246, 0.5)"
			};
		}
		const pointerStyle = computed(() => {
			if (!pointerIntent.value || !overlayBounds.value) return { display: "none" };
			const ob = overlayBounds.value;
			const screenPoint = pointerIntent.value.snappedPoint;
			if (!pointInOverlay(screenPoint, ob)) return { display: "none" };
			const local = screenToLocal(screenPoint, ob);
			const phase = pointerPhase.value;
			const colors = phaseColor(phase, executionResult.value);
			return {
				left: `${local.x - 8}px`,
				top: `${local.y - 8}px`,
				display: "block",
				backgroundColor: colors.bg,
				boxShadow: `0 0 12px 4px ${colors.shadow}`
			};
		});
		const showRipple = ref(false);
		const rippleStyle = computed(() => {
			if (!pointerIntent.value || !overlayBounds.value || !showRipple.value) return { display: "none" };
			const ob = overlayBounds.value;
			const screenPoint = pointerIntent.value.snappedPoint;
			if (!pointInOverlay(screenPoint, ob)) return { display: "none" };
			const local = screenToLocal(screenPoint, ob);
			const colors = phaseColor("completed", executionResult.value);
			return {
				left: `${local.x - 20}px`,
				top: `${local.y - 20}px`,
				display: "block",
				borderColor: colors.bg
			};
		});
		watch(pointerPhase, (newPhase) => {
			if (newPhase === "completed") {
				showRipple.value = true;
				setTimeout(() => {
					showRipple.value = false;
				}, 600);
			}
		});
		const targetBoxStyle = computed(() => {
			if (!matchedCandidate.value) return { display: "none" };
			const { localBounds } = matchedCandidate.value;
			return {
				left: `${localBounds.x}px`,
				top: `${localBounds.y}px`,
				width: `${localBounds.width}px`,
				height: `${localBounds.height}px`,
				display: "block"
			};
		});
		onMounted(async () => {
			try {
				overlayBounds.value = await getWindowBounds();
			} catch {
				overlayBounds.value = {
					x: 0,
					y: 0,
					width: window.innerWidth,
					height: window.innerHeight
				};
			}
			controller.start();
		});
		onUnmounted(() => {
			controller.stop();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				hasSnapshot.value && isStale.value ? (openBlock(), createElementBlock("div", _hoisted_2, " ⚠ STALE ")) : createCommentVNode("", true),
				pointerIntent.value ? (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass([
						"ghost-pointer",
						pointerPhase.value === "executing" && "ghost-pointer--executing",
						pointerPhase.value === "completed" && "ghost-pointer--completed"
					]),
					style: normalizeStyle(pointerStyle.value)
				}, null, 6)) : createCommentVNode("", true),
				showRipple.value ? (openBlock(), createElementBlock("div", {
					key: 2,
					class: normalizeClass(["click-ripple"]),
					style: normalizeStyle(rippleStyle.value)
				}, null, 4)) : createCommentVNode("", true),
				matchedCandidate.value ? (openBlock(), createElementBlock("div", {
					key: 3,
					class: normalizeClass(["target-box"]),
					style: normalizeStyle(targetBoxStyle.value)
				}, [createBaseVNode("span", {
					class: normalizeClass(["target-label"]),
					style: normalizeStyle({ borderColor: sourceColor(matchedCandidate.value.source) })
				}, [createTextVNode(toDisplayString(matchedCandidate.value.source) + " · " + toDisplayString(matchedCandidate.value.label) + " ", 1), createBaseVNode("span", _hoisted_3, toDisplayString(Math.round(matchedCandidate.value.confidence * 100)) + "% ", 1)], 4)], 4)) : createCommentVNode("", true),
				hasSnapshot.value && visibleCandidates.value.length > 0 ? (openBlock(true), createElementBlock(Fragment, { key: 4 }, renderList(visibleCandidates.value, (candidate) => {
					return openBlock(), createElementBlock("div", {
						key: candidate.id,
						class: normalizeClass(["candidate-box"]),
						style: normalizeStyle({
							left: `${candidate.localBounds.x}px`,
							top: `${candidate.localBounds.y}px`,
							width: `${candidate.localBounds.width}px`,
							height: `${candidate.localBounds.height}px`,
							borderColor: sourceColor(candidate.source),
							opacity: isStale.value ? .3 : 1
						})
					}, [createBaseVNode("span", _hoisted_4, toDisplayString(candidate.id), 1)], 4);
				}), 128)) : createCommentVNode("", true)
			]);
		};
	}
}), [["__scopeId", "data-v-6745744f"]]);
//#endregion
export { desktop_overlay_default as default };
