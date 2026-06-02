import { A as defineComponent, At as triggerRef, C as createCommentVNode, D as createTextVNode, Ft as normalizeStyle, G as onUnmounted, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, St as ref, Y as renderList, _ as Teleport, b as computed, h as Fragment, jt as unref, ot as watch, p as withModifiers, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs, n as defineStore } from "./pinia-BYJWgWmD.js";
import { a as IOEvents, i as IOAttributes, o as IOSpanNames, s as IOSubsystems } from "./src-BZC-xhvt.js";
import { s as button_default } from "./src-B9AWYGn3.js";
import { f as useElementBounding, h as useEventListener, m as useElementSize } from "./dist-BtQB_GF6.js";
import { i as onRemoteIOSpan, n as initIOTracer, o as hrTimeToMilliseconds, r as onIOSpan, s as hrTimeToNanoseconds, t as activeTurnSpan } from "./use-io-tracer-DQ-0Fdfo.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-ui/src/stores/devtools/io-tracer.ts
var MAX_TURNS = 50;
function attrsToMeta(attrs) {
	const meta = {};
	for (const [key, value] of Object.entries(attrs)) {
		const shortKey = key.includes(".") ? key.split(".").at(-1) : key;
		meta[shortKey] = value;
	}
	return meta;
}
var useIOTracerStore = defineStore("devtools:io-tracer", () => {
	const turns = ref([]);
	const isRecording = ref(false);
	const selectedSpanId = ref(null);
	const recordingStartTs = ref(0);
	const rawSpanCount = ref(0);
	const turnsByTraceId = /* @__PURE__ */ new Map();
	const rawSpans = [];
	let unsubscribeRemote;
	function notifyUpdate() {
		triggerRef(turns);
	}
	const activeTurn = computed(() => {
		if (turns.value.length === 0) return void 0;
		const last = turns.value.at(-1);
		return last?.endTs == null ? last : void 0;
	});
	const selectedSpan = computed(() => {
		if (!selectedSpanId.value) return void 0;
		for (const turn of turns.value) {
			const span = turn.spans.find((s) => s.id === selectedSpanId.value);
			if (span) return {
				span,
				turn
			};
		}
	});
	function formatOtlpValue(value) {
		if (typeof value === "string") return { stringValue: value };
		if (typeof value === "number") return Number.isInteger(value) ? { intValue: String(value) } : { doubleValue: value };
		if (typeof value === "boolean") return { boolValue: value };
		if (Array.isArray(value)) return { arrayValue: { values: value.map((v) => formatOtlpValue(v)) } };
		return { stringValue: String(value) };
	}
	function handleSpan(readable) {
		rawSpans.push(readable);
		rawSpanCount.value++;
		const spanCtx = readable.spanContext();
		const traceId = spanCtx.traceId;
		const spanId = spanCtx.spanId;
		const startMs = hrTimeToMilliseconds(readable.startTime);
		const endMs = readable.ended ? hrTimeToMilliseconds(readable.endTime) : void 0;
		function getOrCreateTurn() {
			let turn = turnsByTraceId.get(traceId);
			if (!turn) {
				turn = {
					id: traceId,
					startTs: startMs,
					spans: []
				};
				turnsByTraceId.set(traceId, turn);
				turns.value.push(turn);
				while (turns.value.length > MAX_TURNS) {
					const evicted = turns.value.shift();
					if (evicted) turnsByTraceId.delete(evicted.id);
				}
			}
			return turn;
		}
		if (readable.name === IOSpanNames.InteractionTurn) {
			const turn = getOrCreateTurn();
			if (endMs) turn.endTs = endMs;
			const text = readable.attributes[IOAttributes.ASRText];
			if (typeof text === "string") turn.inputText = text;
			notifyUpdate();
			return;
		}
		const subsystem = readable.attributes[IOAttributes.Subsystem];
		if (!subsystem) {
			notifyUpdate();
			return;
		}
		if (readable.name === IOSpanNames.TTSSynthesis) {
			const turn = getOrCreateTurn();
			const text = readable.attributes[IOAttributes.TTSText];
			if (typeof text === "string" && !turn.outputText) turn.outputText = text;
		}
		const turn = getOrCreateTurn();
		const meta = attrsToMeta(readable.attributes);
		for (const event of readable.events) {
			const eventAttrs = event.attributes ?? {};
			for (const [key, value] of Object.entries(eventAttrs)) {
				const shortKey = key.includes(".") ? key.split(".").at(-1) : key;
				meta[shortKey] = value;
			}
			if (event.name === IOEvents.LLMFirstToken) meta.firstTokenTs = hrTimeToMilliseconds(event.time);
		}
		if (subsystem === IOSubsystems.ASR && typeof readable.attributes[IOAttributes.ASRText] === "string") turn.inputText = (turn.inputText ?? "") + readable.attributes[IOAttributes.ASRText];
		if (subsystem === IOSubsystems.LLM && typeof meta.text_length === "number") turn.outputText = `(${meta.text_length} chars)`;
		const segmentId = readable.attributes[IOAttributes.TTSSegmentId];
		const ioSpan = {
			id: spanId,
			traceId,
			parentSpanId: readable.parentSpanContext?.spanId,
			ttsCorrelationId: typeof segmentId === "string" ? segmentId : void 0,
			subsystem,
			name: readable.name,
			startTs: startMs,
			endTs: endMs,
			meta
		};
		turn.spans.push(ioSpan);
		notifyUpdate();
	}
	function startRecording() {
		if (isRecording.value) return;
		initIOTracer();
		onIOSpan(handleSpan);
		unsubscribeRemote = onRemoteIOSpan(handleSpan);
		recordingStartTs.value = performance.timeOrigin + performance.now();
		isRecording.value = true;
		console.info("[IOTracer] Recording started (OTel mode, local + remote)");
	}
	function stopRecording() {
		if (!isRecording.value) return;
		activeTurnSpan.value?.end();
		activeTurnSpan.value = void 0;
		onIOSpan(void 0);
		unsubscribeRemote?.();
		unsubscribeRemote = void 0;
		isRecording.value = false;
	}
	function clear() {
		turns.value = [];
		turnsByTraceId.clear();
		rawSpans.length = 0;
		rawSpanCount.value = 0;
		selectedSpanId.value = null;
		recordingStartTs.value = performance.timeOrigin + performance.now();
	}
	function selectSpan(spanId) {
		selectedSpanId.value = spanId;
	}
	function exportOTLP() {
		if (rawSpans.length === 0) return;
		const otlpPayload = { resourceSpans: [{
			resource: { attributes: [{
				key: "service.name",
				value: { stringValue: "airi-io" }
			}] },
			scopeSpans: [{
				scope: { name: "io" },
				spans: rawSpans.map((span) => {
					const ctx = span.spanContext();
					const parentCtx = span.parentSpanContext;
					return {
						traceId: ctx.traceId,
						spanId: ctx.spanId,
						parentSpanId: parentCtx?.spanId ?? "",
						name: span.name,
						kind: span.kind,
						startTimeUnixNano: String(hrTimeToNanoseconds(span.startTime)),
						endTimeUnixNano: span.ended ? String(hrTimeToNanoseconds(span.endTime)) : "0",
						attributes: Object.entries(span.attributes).map(([key, value]) => ({
							key,
							value: formatOtlpValue(value)
						})),
						events: span.events.map((event) => ({
							timeUnixNano: String(hrTimeToNanoseconds(event.time)),
							name: event.name,
							attributes: Object.entries(event.attributes ?? {}).map(([key, value]) => ({
								key,
								value: formatOtlpValue(value)
							}))
						})),
						status: {
							code: span.status.code,
							message: span.status.message ?? ""
						}
					};
				})
			}]
		}] };
		const json = JSON.stringify(otlpPayload, null, 2);
		const blob = new Blob([json], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `trace_${Date.now()}.json`;
		a.click();
		URL.revokeObjectURL(url);
	}
	return {
		turns,
		activeTurn,
		isRecording,
		rawSpanCount,
		recordingStartTs,
		selectedSpanId,
		selectedSpan,
		startRecording,
		stopRecording,
		clear,
		selectSpan,
		exportOTLP
	};
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/io-tracer/io-tracer-types.ts
var SUBSYSTEM_CONFIGS = [
	{
		subsystem: IOSubsystems.ASR,
		label: "ASR",
		color: "#3b82f6",
		bgColor: "#3b82f618",
		icon: "i-lucide:mic"
	},
	{
		subsystem: IOSubsystems.LLM,
		label: "LLM",
		color: "#a855f7",
		bgColor: "#a855f718",
		icon: "i-lucide:brain"
	},
	{
		subsystem: IOSubsystems.TTS,
		label: "TTS",
		color: "#22c55e",
		bgColor: "#22c55e18",
		icon: "i-lucide:audio-lines"
	},
	{
		subsystem: IOSubsystems.Playback,
		label: "Playback",
		color: "#f87171",
		bgColor: "#f8717118",
		icon: "i-lucide:play"
	}
];
var SUBSYSTEM_CONFIG_MAP = new Map(SUBSYSTEM_CONFIGS.map((c) => [c.subsystem, c]));
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/io-tracer/components/io-tracer-chart.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$4 = { class: /* @__PURE__ */ normalizeClass(["text-2.5 text-neutral-400 whitespace-nowrap -translate-x-1/2"]) };
var _hoisted_2$4 = ["onMouseenter"];
var _hoisted_3$3 = { class: /* @__PURE__ */ normalizeClass(["truncate"]) };
var _hoisted_4$2 = { class: /* @__PURE__ */ normalizeClass(["flex-1 relative h-full overflow-hidden"]) };
var _hoisted_5$2 = ["onMouseenter", "onClick"];
var _hoisted_6$2 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["absolute inset-0 flex items-center px-1.5 text-2.5 text-white font-medium truncate pointer-events-none"])
};
var _hoisted_7$2 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["absolute inset-0 flex flex-col items-center justify-center text-neutral-400 text-sm"])
};
var _hoisted_8$1 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-1.5 mb-1"]) };
var _hoisted_9$1 = { class: /* @__PURE__ */ normalizeClass(["font-medium"]) };
var _hoisted_10$1 = { class: /* @__PURE__ */ normalizeClass(["text-neutral-400"]) };
var _hoisted_11$1 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-2 text-neutral-300"]) };
var _hoisted_12$1 = { key: 0 };
var _hoisted_13$1 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["text-amber-400"])
};
var _hoisted_14$1 = {
	key: 2,
	class: /* @__PURE__ */ normalizeClass(["text-purple-300"])
};
var _hoisted_15$1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-neutral-400 mt-1 break-words"])
};
var _hoisted_16$1 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["text-amber-300/80 mt-0.5"])
};
var minZoomDuration = 1;
var HANDLE_HIT_WIDTH = 8;
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/io-tracer/components/io-tracer-chart.vue
var io_tracer_chart_default = /* @__PURE__ */ defineComponent({
	__name: "io-tracer-chart",
	props: {
		turns: {},
		selectedSpanId: {},
		timeOrigin: {},
		hiddenSubsystems: {}
	},
	emits: ["selectSpan"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const containerRef = ref();
		const scrollAreaRef = ref();
		const minimapRef = ref();
		const { width: containerWidth } = useElementSize(containerRef);
		const { left: containerLeft } = useElementBounding(containerRef);
		const { left: minimapLeft } = useElementBounding(minimapRef);
		const hoveredSpan = ref(null);
		const turns = computed(() => {
			return props.turns.toSorted((a, b) => a.startTs - b.startTs);
		});
		const visibleSpans = computed(() => {
			const result = [];
			for (const turn of turns.value) for (const span of turn.spans) if (!props.hiddenSubsystems.has(span.subsystem)) result.push({
				span,
				turn
			});
			return result;
		});
		const viewStart = ref(0);
		const viewEnd = ref(1e3);
		const globalRange = computed(() => {
			if (visibleSpans.value.length === 0) return {
				min: props.timeOrigin,
				max: props.timeOrigin + 1e3
			};
			let min = Infinity;
			let max = -Infinity;
			for (const { span } of visibleSpans.value) {
				min = Math.min(min, span.startTs);
				max = Math.max(max, span.endTs ?? performance.now());
			}
			if (min === Infinity) return {
				min: props.timeOrigin,
				max: props.timeOrigin + 1e3
			};
			const pad = (max - min) * .05 || 50;
			return {
				min: min - pad,
				max: max + pad
			};
		});
		const chartWidth = computed(() => Math.max(1, containerWidth.value - 140));
		const minViewDuration = computed(() => globalRange.value.max - globalRange.value.min);
		const maxViewDuration = computed(() => Math.max(minViewDuration.value, 10));
		function clampViewport(start, end) {
			let dur = end - start;
			if (dur > maxViewDuration.value) dur = maxViewDuration.value;
			if (dur < minZoomDuration) dur = minZoomDuration;
			const range = globalRange.value;
			if (start < range.min) {
				start = range.min;
				end = start + dur;
			}
			if (end > range.max) {
				end = range.max;
				start = end - dur;
			}
			if (start < range.min) start = range.min;
			return {
				start,
				end
			};
		}
		function setViewport(start, end) {
			const clamped = clampViewport(start, end);
			viewStart.value = clamped.start;
			viewEnd.value = clamped.end;
		}
		const hoveredTurnId = ref(null);
		const layout = computed(() => {
			const rows = [];
			const gapAnnotations = [];
			let y = 0;
			const subsystemOrder = ["tts", "playback"];
			const ttsSubsystems = new Set(["tts", "playback"]);
			let isFirstTurn = true;
			for (const turn of turns.value) {
				const turnSpans = turn.spans.filter((s) => !props.hiddenSubsystems.has(s.subsystem));
				if (turnSpans.length === 0) continue;
				if (!isFirstTurn) {
					rows.push({
						type: "turn-separator",
						y
					});
					y += 1;
				}
				isFirstTurn = false;
				const llmSpans = turnSpans.filter((s) => s.subsystem === "llm").sort((a, b) => a.startTs - b.startTs);
				const ttsSpanList = turnSpans.filter((s) => ttsSubsystems.has(s.subsystem));
				const segmentGroups = /* @__PURE__ */ new Map();
				for (const span of ttsSpanList) {
					const segId = span.ttsCorrelationId ?? span.id;
					let group = segmentGroups.get(segId);
					if (!group) {
						group = [];
						segmentGroups.set(segId, group);
					}
					group.push(span);
				}
				for (const group of segmentGroups.values()) group.sort((a, b) => subsystemOrder.indexOf(a.subsystem) - subsystemOrder.indexOf(b.subsystem));
				const sortedSegments = [...segmentGroups.values()].sort((a, b) => a[0].startTs - b[0].startTs);
				for (const span of llmSpans) {
					rows.push({
						type: "span",
						span,
						turn,
						subsystem: "llm",
						y
					});
					y += 28;
				}
				for (const group of sortedSegments) for (const span of group) {
					rows.push({
						type: "span",
						span,
						turn,
						subsystem: span.subsystem,
						y
					});
					y += 28;
				}
			}
			return {
				rows,
				totalHeight: y,
				gapAnnotations
			};
		});
		function timeToX(ts) {
			const duration = viewEnd.value - viewStart.value;
			if (duration <= 0) return 0;
			return (ts - viewStart.value) / duration * chartWidth.value;
		}
		function xToTime(x) {
			const duration = viewEnd.value - viewStart.value;
			return viewStart.value + x / chartWidth.value * duration;
		}
		function spanBarX(span) {
			return timeToX(span.startTs);
		}
		function spanBarWidth(span) {
			const end = span.endTs ?? performance.now();
			const x1 = timeToX(span.startTs);
			const x2 = timeToX(end);
			return Math.max(x2 - x1, 3);
		}
		function isClippedLeft(span) {
			return timeToX(span.startTs) < 0 && spanBarX(span) + spanBarWidth(span) > 0;
		}
		function isClippedRight(span) {
			return timeToX(span.endTs ?? performance.now()) > chartWidth.value && timeToX(span.startTs) < chartWidth.value;
		}
		const edgeIndicators = computed(() => {
			const indicators = [];
			const vStart = viewStart.value;
			const vEnd = viewEnd.value;
			for (const row of layout.value.rows) {
				if (row.type !== "span") continue;
				const span = row.span;
				if ((span.endTs ?? performance.now()) < vStart) indicators.push({
					subsystem: span.subsystem,
					side: "left",
					y: row.y,
					spanId: span.id
				});
				else if (span.startTs > vEnd) indicators.push({
					subsystem: span.subsystem,
					side: "right",
					y: row.y,
					spanId: span.id
				});
			}
			return indicators;
		});
		const ticks = computed(() => {
			const width = chartWidth.value;
			if (width <= 0) return [];
			const vStart = viewStart.value;
			const vEnd = viewEnd.value;
			const duration = vEnd - vStart;
			if (duration <= 0) return [];
			let interval = duration / Math.max(4, Math.floor(width / 120));
			const mag = 10 ** Math.floor(Math.log10(interval));
			const norm = interval / mag;
			if (norm < 1.5) interval = mag;
			else if (norm < 3.5) interval = 2 * mag;
			else if (norm < 7.5) interval = 5 * mag;
			else interval = 10 * mag;
			const result = [];
			const start = Math.ceil(vStart / interval) * interval;
			for (let ts = start; ts <= vEnd; ts += interval) result.push({
				x: timeToX(ts),
				label: fmtMs(ts - props.timeOrigin)
			});
			return result;
		});
		function minimapSpanX(span) {
			const range = globalRange.value;
			const dur = range.max - range.min;
			if (dur <= 0) return 0;
			return (span.startTs - range.min) / dur * chartWidth.value;
		}
		function minimapSpanW(span) {
			const range = globalRange.value;
			const dur = range.max - range.min;
			if (dur <= 0) return 0;
			const end = span.endTs ?? performance.now();
			return Math.max((end - span.startTs) / dur * chartWidth.value, 1);
		}
		const minimapViewportX = computed(() => {
			const range = globalRange.value;
			const dur = range.max - range.min;
			if (dur <= 0) return 0;
			return (viewStart.value - range.min) / dur * chartWidth.value;
		});
		const minimapViewportW = computed(() => {
			const range = globalRange.value;
			const dur = range.max - range.min;
			if (dur <= 0) return chartWidth.value;
			return (viewEnd.value - viewStart.value) / dur * chartWidth.value;
		});
		let hasUserInteracted = false;
		const isDragging = ref(false);
		let dragStartX = 0;
		let dragStartY = 0;
		let dragStartScrollTop = 0;
		let dragViewStart = 0;
		let dragViewEnd = 0;
		let stopChartMove;
		let stopChartUp;
		function onChartMouseDown(e) {
			hasUserInteracted = true;
			isDragging.value = true;
			dragStartX = e.clientX;
			dragStartY = e.clientY;
			dragStartScrollTop = scrollAreaRef.value?.scrollTop ?? 0;
			dragViewStart = viewStart.value;
			dragViewEnd = viewEnd.value;
			e.preventDefault();
			stopChartMove = useEventListener(window, "mousemove", onChartMouseMove);
			stopChartUp = useEventListener(window, "mouseup", onChartMouseUp);
		}
		function onChartMouseMove(e) {
			if (!isDragging.value) return;
			const timeDelta = -((e.clientX - dragStartX) / chartWidth.value) * (dragViewEnd - dragViewStart);
			setViewport(dragViewStart + timeDelta, dragViewEnd + timeDelta);
			const dy = e.clientY - dragStartY;
			if (scrollAreaRef.value) scrollAreaRef.value.scrollTop = dragStartScrollTop - dy;
		}
		function onChartMouseUp() {
			isDragging.value = false;
			stopChartMove?.();
			stopChartUp?.();
			stopChartMove = void 0;
			stopChartUp = void 0;
		}
		function onChartWheel(e) {
			e.preventDefault();
			hasUserInteracted = true;
			const absDx = Math.abs(e.deltaX);
			const absDy = Math.abs(e.deltaY);
			if (absDx > absDy && absDx > 1) {
				const viewDur = viewEnd.value - viewStart.value;
				const timeDelta = e.deltaX / chartWidth.value * viewDur;
				setViewport(viewStart.value + timeDelta, viewEnd.value + timeDelta);
				return;
			}
			if (absDy > 1) {
				const factor = e.deltaY > 0 ? 1.15 : 1 / 1.15;
				const pivot = xToTime(e.clientX - containerLeft.value - 140);
				setViewport(pivot - (pivot - viewStart.value) * factor, pivot + (viewEnd.value - pivot) * factor);
			}
		}
		let minimapDragMode = null;
		let minimapDragStartX = 0;
		let minimapDragStartViewStart = 0;
		let minimapDragStartViewEnd = 0;
		let stopMinimapMove;
		let stopMinimapUp;
		function minimapHitTest(offsetX) {
			const leftEdge = minimapViewportX.value;
			const rightEdge = minimapViewportX.value + minimapViewportW.value;
			if (Math.abs(offsetX - leftEdge) <= HANDLE_HIT_WIDTH) return "left-handle";
			if (Math.abs(offsetX - rightEdge) <= HANDLE_HIT_WIDTH) return "right-handle";
			return "area-select";
		}
		function onMinimapMouseDown(e) {
			minimapDragMode = minimapHitTest(e.offsetX);
			minimapDragStartX = e.offsetX;
			minimapDragStartViewStart = viewStart.value;
			minimapDragStartViewEnd = viewEnd.value;
			if (minimapDragMode === "area-select") {
				const range = globalRange.value;
				const dur = range.max - range.min;
				const t = range.min + e.offsetX / chartWidth.value * dur;
				viewStart.value = t;
				viewEnd.value = t;
			}
			e.preventDefault();
			stopMinimapMove = useEventListener(window, "mousemove", onMinimapMouseMove);
			stopMinimapUp = useEventListener(window, "mouseup", onMinimapMouseUp);
		}
		function onMinimapMouseMove(e) {
			if (!minimapDragMode) return;
			const x = Math.max(0, Math.min(e.clientX - minimapLeft.value, chartWidth.value));
			const range = globalRange.value;
			const dur = range.max - range.min;
			const t = range.min + x / chartWidth.value * dur;
			if (minimapDragMode === "left-handle") setViewport(Math.min(t, minimapDragStartViewEnd - minZoomDuration), minimapDragStartViewEnd);
			else if (minimapDragMode === "right-handle") setViewport(minimapDragStartViewStart, Math.max(t, minimapDragStartViewStart + minZoomDuration));
			else {
				const t1 = range.min + minimapDragStartX / chartWidth.value * dur;
				setViewport(Math.min(t1, t), Math.max(t1, t));
			}
		}
		function onMinimapMouseUp() {
			if (minimapDragMode) {
				if (minimapDragMode === "area-select" && viewEnd.value - viewStart.value < 1) autoFit();
				minimapDragMode = null;
			}
			stopMinimapMove?.();
			stopMinimapUp?.();
			stopMinimapMove = void 0;
			stopMinimapUp = void 0;
		}
		const minimapCursor = ref("crosshair");
		function onMinimapHover(e) {
			if (minimapDragMode) return;
			const hit = minimapHitTest(e.offsetX);
			minimapCursor.value = hit === "left-handle" || hit === "right-handle" ? "ew-resize" : "crosshair";
		}
		const tooltipStyle = computed(() => {
			if (!hoveredSpan.value) return {};
			const { x, y } = hoveredSpan.value;
			const maxX = (typeof globalThis.window !== "undefined" ? globalThis.window.innerWidth : 1920) - 300;
			const maxY = (typeof globalThis.window !== "undefined" ? globalThis.window.innerHeight : 1080) - 120;
			return {
				left: `${Math.min(x + 12, maxX)}px`,
				top: `${Math.min(y - 8, maxY)}px`
			};
		});
		function onSpanHover(span, turn, e) {
			hoveredSpan.value = {
				span,
				turn,
				x: e.clientX,
				y: e.clientY
			};
		}
		function onSpanLeave() {
			hoveredSpan.value = null;
		}
		function onSpanClick(span) {
			emit("selectSpan", span.id === props.selectedSpanId ? null : span.id);
		}
		function autoFit() {
			const { min, max } = globalRange.value;
			setViewport(min, max);
			hasUserInteracted = false;
		}
		watch(() => visibleSpans.value.length, (count) => {
			if (count > 0 && !hasUserInteracted) autoFit();
		});
		__expose({ autoFit });
		function fmtMs(ms) {
			if (ms < .01) return "0ms";
			if (ms < 1) return `${(ms * 1e3).toFixed(0)}µs`;
			if (ms < 1e3) return `${ms.toFixed(ms < 10 ? 1 : 0)}ms`;
			return `${(ms / 1e3).toFixed(2)}s`;
		}
		function spanDuration(span) {
			if (!span.endTs) return "live";
			return fmtMs(span.endTs - span.startTs);
		}
		function spanLabel(span) {
			return `${SUBSYSTEM_CONFIG_MAP.get(span.subsystem)?.label ?? ""} / ${span.name}`;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "containerRef",
				ref: containerRef,
				class: normalizeClass(["flex-1 flex flex-col overflow-hidden", "select-none"])
			}, [
				createBaseVNode("div", {
					ref_key: "minimapRef",
					ref: minimapRef,
					class: normalizeClass([
						"relative flex-shrink-0",
						"border-b border-neutral-200 dark:border-neutral-700",
						"bg-neutral-50 dark:bg-neutral-900"
					]),
					style: normalizeStyle({
						height: `${unref(32)}px`,
						marginLeft: `${unref(140)}px`,
						cursor: minimapCursor.value
					}),
					onMousedown: onMinimapMouseDown,
					onMousemove: onMinimapHover
				}, [
					(openBlock(true), createElementBlock(Fragment, null, renderList(visibleSpans.value, ({ span }) => {
						return openBlock(), createElementBlock("div", {
							key: `mm-${span.id}`,
							class: normalizeClass(["absolute rounded-sm pointer-events-none"]),
							style: normalizeStyle({
								left: `${minimapSpanX(span)}px`,
								width: `${minimapSpanW(span)}px`,
								top: "4px",
								height: `${unref(32) - 8}px`,
								backgroundColor: unref(SUBSYSTEM_CONFIG_MAP).get(span.subsystem)?.color ?? "#888",
								opacity: .6
							})
						}, null, 4);
					}), 128)),
					createBaseVNode("div", {
						class: normalizeClass(["absolute top-0 bottom-0 bg-blue-400/10 pointer-events-none"]),
						style: normalizeStyle({
							left: `${minimapViewportX.value}px`,
							width: `${Math.max(minimapViewportW.value, 2)}px`
						})
					}, null, 4),
					createBaseVNode("div", {
						class: normalizeClass(["absolute top-0 bottom-0 w-1 bg-blue-400 pointer-events-none"]),
						style: normalizeStyle({ left: `${minimapViewportX.value}px` })
					}, [..._cache[2] || (_cache[2] = [createBaseVNode("div", { class: normalizeClass(["absolute top-1/2 -translate-y-1/2 -left-0.5 w-2 h-4 rounded-sm bg-blue-400"]) }, null, -1)])], 4),
					createBaseVNode("div", {
						class: normalizeClass(["absolute top-0 bottom-0 w-1 bg-blue-400 pointer-events-none"]),
						style: normalizeStyle({ left: `${minimapViewportX.value + Math.max(minimapViewportW.value, 2)}px` })
					}, [..._cache[3] || (_cache[3] = [createBaseVNode("div", { class: normalizeClass(["absolute top-1/2 -translate-y-1/2 -left-0.5 w-2 h-4 rounded-sm bg-blue-400"]) }, null, -1)])], 4),
					viewStart.value !== globalRange.value.min || viewEnd.value !== globalRange.value.max ? (openBlock(), createElementBlock("button", {
						key: 0,
						class: normalizeClass([
							"absolute right-1 top-1 z-10 pointer-events-auto",
							"text-2.5 px-1.5 py-0.5 rounded",
							"bg-neutral-200 dark:bg-neutral-700",
							"hover:bg-neutral-300 dark:hover:bg-neutral-600",
							"text-neutral-600 dark:text-neutral-300"
						]),
						onClick: _cache[0] || (_cache[0] = withModifiers(($event) => autoFit(), ["stop"]))
					}, " Reset zoom ")) : createCommentVNode("", true)
				], 36),
				createBaseVNode("div", {
					class: normalizeClass(["relative flex-shrink-0 border-b border-neutral-200 dark:border-neutral-700"]),
					style: normalizeStyle({
						height: `${unref(28)}px`,
						marginLeft: `${unref(140)}px`
					})
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(ticks.value, (tick, i) => {
					return openBlock(), createElementBlock("div", {
						key: i,
						class: normalizeClass(["absolute top-0 bottom-0 flex items-end pb-1"]),
						style: normalizeStyle({ left: `${tick.x}px` })
					}, [createBaseVNode("span", _hoisted_1$4, toDisplayString(tick.label), 1)], 4);
				}), 128))], 4),
				createBaseVNode("div", {
					ref_key: "scrollAreaRef",
					ref: scrollAreaRef,
					class: normalizeClass(["flex-1 overflow-y-auto relative", isDragging.value ? "cursor-grabbing" : "cursor-grab"]),
					onMousedown: onChartMouseDown,
					onWheel: onChartWheel
				}, [createBaseVNode("div", { style: normalizeStyle({
					height: `${layout.value.totalHeight}px`,
					position: "relative"
				}) }, [
					(openBlock(true), createElementBlock(Fragment, null, renderList(layout.value.rows, (row, ri) => {
						return openBlock(), createElementBlock(Fragment, { key: row.type === "span" ? row.span.id : `row-${ri}` }, [row.type === "turn-separator" ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(["absolute left-0 right-0 bg-neutral-200 dark:bg-neutral-700"]),
							style: normalizeStyle({
								top: `${row.y}px`,
								height: "1px"
							})
						}, null, 4)) : row.type === "span" ? (openBlock(), createElementBlock("div", {
							key: 1,
							class: normalizeClass([
								"absolute left-0 right-0 flex items-center",
								"border-b border-neutral-50 dark:border-neutral-800/50",
								row.span.id === __props.selectedSpanId ? "bg-blue-50 dark:bg-blue-950/30" : hoveredTurnId.value === row.turn.id ? "bg-neutral-50/80 dark:bg-neutral-800/20" : ""
							]),
							style: normalizeStyle({
								top: `${row.y}px`,
								height: `${unref(28)}px`
							}),
							onMouseenter: ($event) => hoveredTurnId.value = row.turn.id,
							onMouseleave: _cache[1] || (_cache[1] = ($event) => hoveredTurnId.value = null)
						}, [createBaseVNode("div", {
							class: normalizeClass(["flex-shrink-0 flex items-center gap-1 px-3 text-2.5 text-neutral-500 truncate"]),
							style: normalizeStyle({ width: `${unref(140)}px` })
						}, [createBaseVNode("div", {
							class: normalizeClass(["w-1.5 h-1.5 rounded-sm flex-shrink-0"]),
							style: normalizeStyle({ backgroundColor: unref(SUBSYSTEM_CONFIG_MAP).get(row.subsystem)?.color })
						}, null, 4), createBaseVNode("span", _hoisted_3$3, toDisplayString(spanLabel(row.span)), 1)], 4), createBaseVNode("div", _hoisted_4$2, [
							(openBlock(true), createElementBlock(Fragment, null, renderList(ticks.value, (tick, ti) => {
								return openBlock(), createElementBlock("div", {
									key: ti,
									class: normalizeClass(["absolute top-0 bottom-0 w-px bg-neutral-100 dark:bg-neutral-800/60"]),
									style: normalizeStyle({ left: `${tick.x}px` })
								}, null, 4);
							}), 128)),
							createBaseVNode("div", {
								class: normalizeClass(["absolute rounded-sm cursor-pointer", row.span.id === __props.selectedSpanId ? "ring-2 ring-white dark:ring-neutral-900 ring-offset-1" : ""]),
								style: normalizeStyle({
									left: `${spanBarX(row.span)}px`,
									width: `${spanBarWidth(row.span)}px`,
									top: `${unref(4)}px`,
									height: `${unref(28) - unref(4) * 2}px`,
									backgroundColor: unref(SUBSYSTEM_CONFIG_MAP).get(row.subsystem)?.color ?? "#888",
									opacity: row.span.endTs ? .85 : .5
								}),
								onMouseenter: ($event) => onSpanHover(row.span, row.turn, $event),
								onMouseleave: onSpanLeave,
								onClick: withModifiers(($event) => onSpanClick(row.span), ["stop"])
							}, [
								row.span.meta.firstTokenTs ? (openBlock(), createElementBlock("div", {
									key: 0,
									class: normalizeClass(["absolute top-0 bottom-0 w-0.5 bg-white/60"]),
									style: normalizeStyle({ left: `${timeToX(row.span.meta.firstTokenTs) - spanBarX(row.span)}px` })
								}, null, 4)) : createCommentVNode("", true),
								spanBarWidth(row.span) > 44 ? (openBlock(), createElementBlock("span", _hoisted_6$2, toDisplayString(spanDuration(row.span)), 1)) : createCommentVNode("", true),
								isClippedLeft(row.span) ? (openBlock(), createElementBlock("div", {
									key: 2,
									class: normalizeClass(["absolute left-0 top-0 bottom-0 w-4 pointer-events-none"]),
									style: normalizeStyle({ background: `linear-gradient(to right, ${unref(SUBSYSTEM_CONFIG_MAP).get(row.subsystem)?.color ?? "#888"}, transparent)` })
								}, null, 4)) : createCommentVNode("", true),
								isClippedRight(row.span) ? (openBlock(), createElementBlock("div", {
									key: 3,
									class: normalizeClass(["absolute right-0 top-0 bottom-0 w-4 pointer-events-none"]),
									style: normalizeStyle({ background: `linear-gradient(to left, ${unref(SUBSYSTEM_CONFIG_MAP).get(row.subsystem)?.color ?? "#888"}, transparent)` })
								}, null, 4)) : createCommentVNode("", true)
							], 46, _hoisted_5$2),
							spanBarWidth(row.span) <= 44 && row.span.endTs ? (openBlock(), createElementBlock("span", {
								key: 0,
								class: normalizeClass(["absolute text-2.5 whitespace-nowrap text-neutral-400 pointer-events-none"]),
								style: normalizeStyle({
									left: `${spanBarX(row.span) + spanBarWidth(row.span) + 4}px`,
									top: `${unref(4)}px`,
									lineHeight: `${unref(28) - unref(4) * 2}px`
								})
							}, toDisplayString(spanDuration(row.span)), 5)) : createCommentVNode("", true),
							!row.span.endTs ? (openBlock(), createElementBlock("div", {
								key: 1,
								class: normalizeClass(["absolute rounded-sm animate-pulse"]),
								style: normalizeStyle({
									left: `${spanBarX(row.span) + spanBarWidth(row.span) - 4}px`,
									width: "8px",
									top: `${unref(4)}px`,
									height: `${unref(28) - unref(4) * 2}px`,
									backgroundColor: unref(SUBSYSTEM_CONFIG_MAP).get(row.subsystem)?.color ?? "#888",
									opacity: .3
								})
							}, null, 4)) : createCommentVNode("", true)
						])], 46, _hoisted_2$4)) : createCommentVNode("", true)], 64);
					}), 128)),
					(openBlock(true), createElementBlock(Fragment, null, renderList(edgeIndicators.value, (ind) => {
						return openBlock(), createElementBlock(Fragment, { key: `edge-${ind.spanId}` }, [ind.side === "left" ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(["absolute pointer-events-none"]),
							style: normalizeStyle({
								left: `${unref(140)}px`,
								top: `${ind.y + unref(4)}px`,
								height: `${unref(28) - unref(4) * 2}px`
							})
						}, [createBaseVNode("div", {
							class: normalizeClass(["w-0 h-0"]),
							style: normalizeStyle({
								borderTop: `${(unref(28) - unref(4) * 2) / 2}px solid transparent`,
								borderBottom: `${(unref(28) - unref(4) * 2) / 2}px solid transparent`,
								borderRight: `6px solid ${unref(SUBSYSTEM_CONFIG_MAP).get(ind.subsystem)?.color ?? "#888"}`,
								opacity: .5
							})
						}, null, 4)], 4)) : createCommentVNode("", true), ind.side === "right" ? (openBlock(), createElementBlock("div", {
							key: 1,
							class: normalizeClass(["absolute pointer-events-none"]),
							style: normalizeStyle({
								right: "0px",
								top: `${ind.y + unref(4)}px`,
								height: `${unref(28) - unref(4) * 2}px`
							})
						}, [createBaseVNode("div", {
							class: normalizeClass(["w-0 h-0"]),
							style: normalizeStyle({
								borderTop: `${(unref(28) - unref(4) * 2) / 2}px solid transparent`,
								borderBottom: `${(unref(28) - unref(4) * 2) / 2}px solid transparent`,
								borderLeft: `6px solid ${unref(SUBSYSTEM_CONFIG_MAP).get(ind.subsystem)?.color ?? "#888"}`,
								opacity: .5
							})
						}, null, 4)], 4)) : createCommentVNode("", true)], 64);
					}), 128)),
					(openBlock(true), createElementBlock(Fragment, null, renderList(layout.value.gapAnnotations, (gap, gi) => {
						return openBlock(), createElementBlock("div", {
							key: `gap-${gi}`,
							class: normalizeClass(["absolute pointer-events-none flex items-center"]),
							style: normalizeStyle({
								left: `${unref(140) + timeToX(gap.startTs)}px`,
								width: `${Math.max(timeToX(gap.endTs) - timeToX(gap.startTs), 20)}px`,
								top: `${gap.y}px`,
								height: `${unref(28)}px`
							})
						}, [createBaseVNode("span", { class: normalizeClass(["text-2.5 px-1 py-0.5 rounded whitespace-nowrap mx-auto", gap.durationMs > unref(100) ? "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 font-medium" : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"]) }, " +" + toDisplayString(fmtMs(gap.durationMs)), 3)], 4);
					}), 128))
				], 4), visibleSpans.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_7$2, [..._cache[4] || (_cache[4] = [
					createBaseVNode("div", { class: "i-solar:chart-2-bold-duotone mb-3 h-16 w-16 opacity-20" }, null, -1),
					createBaseVNode("span", { class: normalizeClass(["font-medium"]) }, "No trace data", -1),
					createBaseVNode("span", { class: normalizeClass(["text-xs mt-1 text-neutral-400/70"]) }, "Start recording and trigger a voice conversation", -1)
				])])) : createCommentVNode("", true)], 34),
				(openBlock(), createBlock(Teleport, { to: "body" }, [hoveredSpan.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass([
						"fixed z-[9999] pointer-events-none",
						"px-3 py-2 rounded-lg shadow-xl",
						"bg-neutral-800 dark:bg-neutral-950 text-white",
						"text-xs max-w-72 border border-neutral-700"
					]),
					style: normalizeStyle(tooltipStyle.value)
				}, [
					createBaseVNode("div", _hoisted_8$1, [
						createBaseVNode("div", {
							class: normalizeClass(["w-2 h-2 rounded-sm"]),
							style: normalizeStyle({ backgroundColor: unref(SUBSYSTEM_CONFIG_MAP).get(hoveredSpan.value.span.subsystem)?.color })
						}, null, 4),
						createBaseVNode("span", _hoisted_9$1, toDisplayString(unref(SUBSYSTEM_CONFIG_MAP).get(hoveredSpan.value.span.subsystem)?.label), 1),
						createBaseVNode("span", _hoisted_10$1, toDisplayString(hoveredSpan.value.span.name), 1)
					]),
					createBaseVNode("div", _hoisted_11$1, [hoveredSpan.value.span.endTs ? (openBlock(), createElementBlock("span", _hoisted_12$1, toDisplayString(fmtMs(hoveredSpan.value.span.endTs - hoveredSpan.value.span.startTs)), 1)) : (openBlock(), createElementBlock("span", _hoisted_13$1, "In progress...")), hoveredSpan.value.span.meta.ttftMs ? (openBlock(), createElementBlock("span", _hoisted_14$1, "TTFT " + toDisplayString(fmtMs(hoveredSpan.value.span.meta.ttftMs)), 1)) : createCommentVNode("", true)]),
					hoveredSpan.value.span.meta.text ? (openBlock(), createElementBlock("div", _hoisted_15$1, toDisplayString(hoveredSpan.value.span.meta.text.length > 80 ? `${hoveredSpan.value.span.meta.text.slice(0, 80)}…` : hoveredSpan.value.span.meta.text), 1)) : createCommentVNode("", true),
					hoveredSpan.value.span.meta.chunk_reason ? (openBlock(), createElementBlock("div", _hoisted_16$1, " chunk: " + toDisplayString(hoveredSpan.value.span.meta.chunk_reason), 1)) : createCommentVNode("", true)
				], 4)) : createCommentVNode("", true)]))
			], 512);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/io-tracer/components/io-tracer-controls.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$3 = { class: /* @__PURE__ */ normalizeClass([
	"flex items-center gap-2",
	"px-3 py-2",
	"border-b border-neutral-200 dark:border-neutral-700"
]) };
var _hoisted_2$3 = ["onClick"];
var _hoisted_3$2 = { class: /* @__PURE__ */ normalizeClass(["text-xs text-neutral-400"]) };
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/io-tracer/components/io-tracer-controls.vue
var io_tracer_controls_default = /* @__PURE__ */ defineComponent({
	__name: "io-tracer-controls",
	props: {
		isRecording: { type: Boolean },
		turnCount: {},
		spanCount: {},
		hiddenSubsystems: {}
	},
	emits: [
		"toggleRecording",
		"clear",
		"autoFit",
		"toggleSubsystem",
		"exportOtlp"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const ttsSubsystems = [{
			subsystem: "tts",
			label: "TTS"
		}, {
			subsystem: "playback",
			label: "Play"
		}];
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$3, [
				createVNode(unref(button_default), {
					class: normalizeClass(["flex items-center gap-1.5", __props.isRecording ? "text-red-500" : ""]),
					onClick: _cache[0] || (_cache[0] = ($event) => emit("toggleRecording"))
				}, {
					default: withCtx(() => [createBaseVNode("div", { class: normalizeClass(["w-2.5 h-2.5 rounded-full", __props.isRecording ? "bg-red-500 animate-pulse" : "bg-neutral-400"]) }, null, 2), createTextVNode(" " + toDisplayString(__props.isRecording ? "Stop" : "Record"), 1)]),
					_: 1
				}, 8, ["class"]),
				createVNode(unref(button_default), {
					disabled: __props.turnCount === 0,
					onClick: _cache[1] || (_cache[1] = ($event) => emit("clear"))
				}, {
					default: withCtx(() => [..._cache[4] || (_cache[4] = [createBaseVNode("div", { class: "i-solar:trash-bin-trash-bold-duotone h-4 w-4" }, null, -1), createTextVNode(" Clear ", -1)])]),
					_: 1
				}, 8, ["disabled"]),
				createVNode(unref(button_default), {
					disabled: __props.turnCount === 0,
					onClick: _cache[2] || (_cache[2] = ($event) => emit("autoFit"))
				}, {
					default: withCtx(() => [..._cache[5] || (_cache[5] = [createBaseVNode("div", { class: "i-solar:maximize-square-bold-duotone h-4 w-4" }, null, -1), createTextVNode(" Fit ", -1)])]),
					_: 1
				}, 8, ["disabled"]),
				_cache[7] || (_cache[7] = createBaseVNode("div", { class: normalizeClass(["w-px h-4 bg-neutral-200 dark:bg-neutral-700 mx-1"]) }, null, -1)),
				_cache[8] || (_cache[8] = createBaseVNode("span", { class: normalizeClass(["text-2.5 text-neutral-400"]) }, "TTS:", -1)),
				(openBlock(), createElementBlock(Fragment, null, renderList(ttsSubsystems, (item) => {
					return createBaseVNode("button", {
						key: item.subsystem,
						class: normalizeClass([
							"text-2.5 px-1.5 py-0.5 rounded",
							"border",
							__props.hiddenSubsystems.has(item.subsystem) ? "border-neutral-200 dark:border-neutral-700 text-neutral-400 bg-transparent" : "border-transparent text-white"
						]),
						style: normalizeStyle(__props.hiddenSubsystems.has(item.subsystem) ? {} : { backgroundColor: unref(SUBSYSTEM_CONFIG_MAP).get(item.subsystem)?.color }),
						onClick: ($event) => emit("toggleSubsystem", item.subsystem)
					}, toDisplayString(item.label), 15, _hoisted_2$3);
				}), 64)),
				_cache[9] || (_cache[9] = createBaseVNode("div", { class: normalizeClass(["w-px h-4 bg-neutral-200 dark:bg-neutral-700 mx-1"]) }, null, -1)),
				createVNode(unref(button_default), {
					disabled: __props.spanCount === 0,
					onClick: _cache[3] || (_cache[3] = ($event) => emit("exportOtlp"))
				}, {
					default: withCtx(() => [..._cache[6] || (_cache[6] = [createBaseVNode("div", { class: "i-solar:export-bold-duotone h-4 w-4" }, null, -1), createTextVNode(" Export OTLP ", -1)])]),
					_: 1
				}, 8, ["disabled"]),
				_cache[10] || (_cache[10] = createBaseVNode("div", { class: normalizeClass(["flex-1"]) }, null, -1)),
				createBaseVNode("span", _hoisted_3$2, toDisplayString(__props.turnCount) + " turn" + toDisplayString(__props.turnCount !== 1 ? "s" : "") + " · " + toDisplayString(__props.spanCount) + " span" + toDisplayString(__props.spanCount !== 1 ? "s" : ""), 1)
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/io-tracer/components/io-tracer-detail.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"w-72 flex-shrink-0",
		"border-l border-neutral-200 dark:border-neutral-700",
		"overflow-y-auto",
		"bg-white dark:bg-neutral-900"
	])
};
var _hoisted_2$2 = { class: /* @__PURE__ */ normalizeClass([
	"flex items-center justify-between",
	"px-3 py-2",
	"border-b border-neutral-200 dark:border-neutral-700"
]) };
var _hoisted_3$1 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-2 min-w-0"]) };
var _hoisted_4$1 = { class: /* @__PURE__ */ normalizeClass(["text-sm font-medium truncate"]) };
var _hoisted_5$1 = { class: /* @__PURE__ */ normalizeClass(["text-xs text-neutral-400"]) };
var _hoisted_6$1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["px-3 py-2", "border-b border-neutral-100 dark:border-neutral-800"])
};
var _hoisted_7$1 = { class: /* @__PURE__ */ normalizeClass(["h-3 rounded-full bg-neutral-100 dark:bg-neutral-800 relative overflow-hidden"]) };
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass([
	"px-3 py-2",
	"text-xs",
	"flex flex-col gap-3"
]) };
var _hoisted_9 = { class: /* @__PURE__ */ normalizeClass(["grid grid-cols-[auto_1fr] gap-x-3 gap-y-1"]) };
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass(["font-mono font-medium"]) };
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass(["font-mono"]) };
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass(["font-mono"]) };
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass(["font-mono text-purple-500 font-medium"]) };
var _hoisted_14 = { key: 0 };
var _hoisted_15 = { class: /* @__PURE__ */ normalizeClass([
	"p-2 rounded",
	"bg-neutral-50 dark:bg-neutral-800",
	"font-mono text-2.5 break-all whitespace-pre-wrap",
	"max-h-32 overflow-y-auto",
	"relative group"
]) };
var _hoisted_16 = { key: 1 };
var _hoisted_17 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1"]) };
var _hoisted_18 = { class: /* @__PURE__ */ normalizeClass(["text-neutral-400 text-2.5"]) };
var _hoisted_19 = { class: /* @__PURE__ */ normalizeClass(["flex items-start gap-1"]) };
var _hoisted_20 = ["onClick"];
var _hoisted_21 = { key: 2 };
var _hoisted_22 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-0.5"]) };
var _hoisted_23 = ["onClick"];
var _hoisted_24 = { class: /* @__PURE__ */ normalizeClass(["text-2.5 text-neutral-500 flex-shrink-0"]) };
var _hoisted_25 = { class: /* @__PURE__ */ normalizeClass(["text-2.5 truncate"]) };
var _hoisted_26 = { class: /* @__PURE__ */ normalizeClass(["text-2.5 text-neutral-400 ml-auto flex-shrink-0 font-mono"]) };
var _hoisted_27 = { class: /* @__PURE__ */ normalizeClass(["grid grid-cols-[auto_1fr] gap-x-3 gap-y-1"]) };
var _hoisted_28 = { class: /* @__PURE__ */ normalizeClass(["font-mono text-2.5"]) };
var _hoisted_29 = { class: /* @__PURE__ */ normalizeClass(["font-mono text-2.5"]) };
var _hoisted_30 = { class: /* @__PURE__ */ normalizeClass(["font-mono text-2.5"]) };
var _hoisted_31 = { class: /* @__PURE__ */ normalizeClass(["font-mono text-2.5"]) };
var _hoisted_32 = { class: /* @__PURE__ */ normalizeClass(["grid grid-cols-[auto_1fr] gap-x-3 gap-y-1"]) };
var _hoisted_33 = { class: /* @__PURE__ */ normalizeClass(["text-2.5"]) };
var _hoisted_34 = { class: /* @__PURE__ */ normalizeClass(["font-mono text-2.5"]) };
var _hoisted_35 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"w-72 flex-shrink-0",
		"border-l border-neutral-200 dark:border-neutral-700",
		"flex flex-col items-center justify-center",
		"text-neutral-400",
		"bg-white dark:bg-neutral-900"
	])
};
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/io-tracer/components/io-tracer-detail.vue
var io_tracer_detail_default = /* @__PURE__ */ defineComponent({
	__name: "io-tracer-detail",
	props: {
		span: {},
		turn: {}
	},
	emits: ["close", "selectSpan"],
	setup(__props) {
		const props = __props;
		function fmtMs(ms) {
			if (ms < .01) return "0ms";
			if (ms < 1) return `${(ms * 1e3).toFixed(0)}µs`;
			if (ms < 1e3) return `${ms.toFixed(ms < 10 ? 1 : 0)}ms`;
			return `${(ms / 1e3).toFixed(2)}s`;
		}
		const duration = computed(() => {
			if (!props.span?.endTs) return null;
			return props.span.endTs - props.span.startTs;
		});
		const relativeStart = computed(() => {
			if (!props.span || !props.turn) return 0;
			return props.span.startTs - props.turn.startTs;
		});
		const relativeEnd = computed(() => {
			if (!props.span?.endTs || !props.turn) return null;
			return props.span.endTs - props.turn.startTs;
		});
		const timingBar = computed(() => {
			if (!props.turn || !props.span) return null;
			const turnDur = (props.turn.endTs ?? performance.now()) - props.turn.startTs;
			if (turnDur <= 0) return null;
			const start = (props.span.startTs - props.turn.startTs) / turnDur;
			const end = ((props.span.endTs ?? performance.now()) - props.turn.startTs) / turnDur;
			return {
				startPct: `${(start * 100).toFixed(1)}%`,
				widthPct: `${((end - start) * 100).toFixed(1)}%`
			};
		});
		const relatedSpans = computed(() => {
			if (!props.turn || !props.span) return [];
			return props.turn.spans.filter((s) => s.id !== props.span.id).slice(0, 10).map((s) => ({
				id: s.id,
				lane: s.subsystem,
				name: s.name,
				label: SUBSYSTEM_CONFIG_MAP.get(s.subsystem)?.label ?? s.subsystem,
				color: SUBSYSTEM_CONFIG_MAP.get(s.subsystem)?.color ?? "#888",
				duration: s.endTs ? fmtMs(s.endTs - s.startTs) : "live"
			}));
		});
		const metaEntries = computed(() => {
			if (!props.span) return [];
			const skip = new Set(["endTs"]);
			return Object.entries(props.span.meta).filter(([k]) => !skip.has(k)).map(([key, value]) => ({
				key,
				value: typeof value === "object" ? JSON.stringify(value) : String(value),
				isLong: typeof value === "string" && value.length > 60
			}));
		});
		function copyValue(value) {
			navigator.clipboard.writeText(value);
		}
		return (_ctx, _cache) => {
			return props.span && props.turn ? (openBlock(), createElementBlock("div", _hoisted_1$2, [
				createBaseVNode("div", _hoisted_2$2, [createBaseVNode("div", _hoisted_3$1, [
					createBaseVNode("div", {
						class: normalizeClass(["w-2.5 h-2.5 rounded-sm flex-shrink-0"]),
						style: normalizeStyle({ backgroundColor: unref(SUBSYSTEM_CONFIG_MAP).get(props.span.subsystem)?.color })
					}, null, 4),
					createBaseVNode("span", _hoisted_4$1, toDisplayString(unref(SUBSYSTEM_CONFIG_MAP).get(props.span.subsystem)?.label), 1),
					createBaseVNode("span", _hoisted_5$1, toDisplayString(props.span.name), 1)
				]), createBaseVNode("button", {
					class: normalizeClass(["text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300", "p-1 flex-shrink-0"]),
					onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("close"))
				}, [..._cache[2] || (_cache[2] = [createBaseVNode("div", { class: "i-solar:close-circle-bold-duotone h-4 w-4" }, null, -1)])])]),
				timingBar.value ? (openBlock(), createElementBlock("div", _hoisted_6$1, [_cache[3] || (_cache[3] = createBaseVNode("div", { class: normalizeClass(["text-2.5 text-neutral-400 mb-1"]) }, " Position in turn ", -1)), createBaseVNode("div", _hoisted_7$1, [createBaseVNode("div", {
					class: normalizeClass(["absolute h-full rounded-full"]),
					style: normalizeStyle({
						left: timingBar.value.startPct,
						width: timingBar.value.widthPct,
						backgroundColor: unref(SUBSYSTEM_CONFIG_MAP).get(props.span.subsystem)?.color,
						opacity: .8
					})
				}, null, 4)])])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_8, [
					createBaseVNode("div", null, [_cache[10] || (_cache[10] = createBaseVNode("div", { class: normalizeClass(["text-neutral-500 font-medium mb-1.5 uppercase tracking-wider text-2.5"]) }, " Timing ", -1)), createBaseVNode("div", _hoisted_9, [
						duration.value !== null ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [_cache[4] || (_cache[4] = createBaseVNode("span", { class: normalizeClass(["text-neutral-400"]) }, "Duration", -1)), createBaseVNode("span", _hoisted_10, toDisplayString(fmtMs(duration.value)), 1)], 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [_cache[5] || (_cache[5] = createBaseVNode("span", { class: normalizeClass(["text-neutral-400"]) }, "Status", -1)), _cache[6] || (_cache[6] = createBaseVNode("span", { class: normalizeClass(["text-amber-500 font-medium"]) }, "In progress", -1))], 64)),
						_cache[9] || (_cache[9] = createBaseVNode("span", { class: normalizeClass(["text-neutral-400"]) }, "Start", -1)),
						createBaseVNode("span", _hoisted_11, "+" + toDisplayString(fmtMs(relativeStart.value)), 1),
						relativeEnd.value !== null ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [_cache[7] || (_cache[7] = createBaseVNode("span", { class: normalizeClass(["text-neutral-400"]) }, "End", -1)), createBaseVNode("span", _hoisted_12, "+" + toDisplayString(fmtMs(relativeEnd.value)), 1)], 64)) : createCommentVNode("", true),
						props.span.meta.ttftMs ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [_cache[8] || (_cache[8] = createBaseVNode("span", { class: normalizeClass(["text-purple-500"]) }, "TTFT", -1)), createBaseVNode("span", _hoisted_13, toDisplayString(fmtMs(props.span.meta.ttftMs)), 1)], 64)) : createCommentVNode("", true)
					])]),
					props.span.meta.text ? (openBlock(), createElementBlock("div", _hoisted_14, [_cache[12] || (_cache[12] = createBaseVNode("div", { class: normalizeClass(["text-neutral-500 font-medium mb-1.5 uppercase tracking-wider text-2.5"]) }, " Text ", -1)), createBaseVNode("div", _hoisted_15, [createTextVNode(toDisplayString(props.span.meta.text) + " ", 1), createBaseVNode("button", {
						class: normalizeClass([
							"absolute top-1 right-1",
							"opacity-0 group-hover:opacity-100 transition-opacity",
							"p-0.5 rounded bg-neutral-200 dark:bg-neutral-700",
							"text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
						]),
						title: "Copy text",
						onClick: _cache[1] || (_cache[1] = ($event) => copyValue(props.span.meta.text))
					}, [..._cache[11] || (_cache[11] = [createBaseVNode("div", { class: "i-solar:copy-bold-duotone h-3 w-3" }, null, -1)])])])])) : createCommentVNode("", true),
					metaEntries.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_16, [_cache[14] || (_cache[14] = createBaseVNode("div", { class: normalizeClass(["text-neutral-500 font-medium mb-1.5 uppercase tracking-wider text-2.5"]) }, " Attributes ", -1)), createBaseVNode("div", _hoisted_17, [(openBlock(true), createElementBlock(Fragment, null, renderList(metaEntries.value, (entry) => {
						return openBlock(), createElementBlock("div", {
							key: entry.key,
							class: normalizeClass(["grid grid-cols-[auto_1fr] gap-x-2 items-start group"])
						}, [createBaseVNode("span", _hoisted_18, toDisplayString(entry.key), 1), createBaseVNode("div", _hoisted_19, [createBaseVNode("span", { class: normalizeClass(["font-mono text-2.5", entry.isLong ? "break-all" : "truncate"]) }, toDisplayString(entry.value), 3), createBaseVNode("button", {
							class: normalizeClass(["opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0", "text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"]),
							title: "Copy value",
							onClick: ($event) => copyValue(entry.value)
						}, [..._cache[13] || (_cache[13] = [createBaseVNode("div", { class: "i-solar:copy-bold-duotone h-2.5 w-2.5" }, null, -1)])], 8, _hoisted_20)])]);
					}), 128))])])) : createCommentVNode("", true),
					relatedSpans.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_21, [_cache[15] || (_cache[15] = createBaseVNode("div", { class: normalizeClass(["text-neutral-500 font-medium mb-1.5 uppercase tracking-wider text-2.5"]) }, " Related spans in turn ", -1)), createBaseVNode("div", _hoisted_22, [(openBlock(true), createElementBlock(Fragment, null, renderList(relatedSpans.value, (rs) => {
						return openBlock(), createElementBlock("button", {
							key: rs.id,
							class: normalizeClass([
								"flex items-center gap-1.5 px-1.5 py-1 rounded text-left",
								"hover:bg-neutral-50 dark:hover:bg-neutral-800",
								"transition-colors"
							]),
							onClick: ($event) => _ctx.$emit("selectSpan", rs.id)
						}, [
							createBaseVNode("div", {
								class: normalizeClass(["w-1.5 h-1.5 rounded-sm flex-shrink-0"]),
								style: normalizeStyle({ backgroundColor: rs.color })
							}, null, 4),
							createBaseVNode("span", _hoisted_24, toDisplayString(rs.label), 1),
							createBaseVNode("span", _hoisted_25, toDisplayString(rs.name), 1),
							createBaseVNode("span", _hoisted_26, toDisplayString(rs.duration), 1)
						], 8, _hoisted_23);
					}), 128))])])) : createCommentVNode("", true),
					createBaseVNode("div", null, [_cache[20] || (_cache[20] = createBaseVNode("div", { class: normalizeClass(["text-neutral-500 font-medium mb-1.5 uppercase tracking-wider text-2.5"]) }, " Identity ", -1)), createBaseVNode("div", _hoisted_27, [
						_cache[18] || (_cache[18] = createBaseVNode("span", { class: normalizeClass(["text-neutral-400 text-2.5"]) }, "Trace", -1)),
						createBaseVNode("span", _hoisted_28, toDisplayString(props.span.traceId.slice(0, 16)) + "…", 1),
						_cache[19] || (_cache[19] = createBaseVNode("span", { class: normalizeClass(["text-neutral-400 text-2.5"]) }, "Span", -1)),
						createBaseVNode("span", _hoisted_29, toDisplayString(props.span.id.slice(0, 16)), 1),
						props.span.parentSpanId ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [_cache[16] || (_cache[16] = createBaseVNode("span", { class: normalizeClass(["text-neutral-400 text-2.5"]) }, "Parent", -1)), createBaseVNode("span", _hoisted_30, toDisplayString(props.span.parentSpanId.slice(0, 16)), 1)], 64)) : createCommentVNode("", true),
						props.span.ttsCorrelationId ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [_cache[17] || (_cache[17] = createBaseVNode("span", { class: normalizeClass(["text-neutral-400 text-2.5"]) }, "Segment", -1)), createBaseVNode("span", _hoisted_31, toDisplayString(props.span.ttsCorrelationId.slice(0, 16)), 1)], 64)) : createCommentVNode("", true)
					])]),
					createBaseVNode("div", null, [_cache[23] || (_cache[23] = createBaseVNode("div", { class: normalizeClass(["text-neutral-500 font-medium mb-1.5 uppercase tracking-wider text-2.5"]) }, " Turn ", -1)), createBaseVNode("div", _hoisted_32, [
						_cache[22] || (_cache[22] = createBaseVNode("span", { class: normalizeClass(["text-neutral-400 text-2.5"]) }, "Spans", -1)),
						createBaseVNode("span", _hoisted_33, toDisplayString(props.turn.spans.length), 1),
						props.turn.endTs ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [_cache[21] || (_cache[21] = createBaseVNode("span", { class: normalizeClass(["text-neutral-400 text-2.5"]) }, "Total", -1)), createBaseVNode("span", _hoisted_34, toDisplayString(fmtMs(props.turn.endTs - props.turn.startTs)), 1)], 64)) : createCommentVNode("", true)
					])])
				])
			])) : (openBlock(), createElementBlock("div", _hoisted_35, [..._cache[24] || (_cache[24] = [createBaseVNode("div", { class: "i-solar:cursor-bold-duotone mb-2 h-8 w-8 opacity-30" }, null, -1), createBaseVNode("span", { class: normalizeClass(["text-xs"]) }, "Click a span to inspect", -1)])]));
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/io-tracer/components/io-tracer-metrics.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex items-center gap-4 px-3 py-1.5",
		"border-b border-neutral-200 dark:border-neutral-700",
		"bg-neutral-50/50 dark:bg-neutral-900/50",
		"text-xs",
		"overflow-x-auto flex-shrink-0"
	])
};
var _hoisted_2$1 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-1.5"]) };
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass(["font-mono font-medium"]) };
var _hoisted_4 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["flex items-center gap-1.5"])
};
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass(["font-mono font-medium text-purple-600 dark:text-purple-400"]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass(["text-neutral-400"]) };
var _hoisted_7 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-2.5 text-red-400"])
};
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/io-tracer/components/io-tracer-metrics.vue
var io_tracer_metrics_default = /* @__PURE__ */ defineComponent({
	__name: "io-tracer-metrics",
	props: { turns: {} },
	setup(__props) {
		const props = __props;
		function fmtMs(ms) {
			if (ms < .01) return "—";
			if (ms < 1) return `${(ms * 1e3).toFixed(0)}µs`;
			if (ms < 1e3) return `${ms.toFixed(ms < 10 ? 1 : 0)}ms`;
			return `${(ms / 1e3).toFixed(2)}s`;
		}
		const metrics = computed(() => {
			if (props.turns.length === 0) return null;
			let e2eTotal = 0;
			let e2eCount = 0;
			let ttftTotal = 0;
			let ttftCount = 0;
			const subsystemAccum = /* @__PURE__ */ new Map();
			for (const turn of props.turns) {
				if (turn.endTs) {
					e2eTotal += turn.endTs - turn.startTs;
					e2eCount++;
				}
				for (const span of turn.spans) {
					if (span.meta.ttftMs) {
						ttftTotal += span.meta.ttftMs;
						ttftCount++;
					}
					if (span.endTs) {
						const acc = subsystemAccum.get(span.subsystem) ?? {
							totalMs: 0,
							count: 0
						};
						acc.totalMs += span.endTs - span.startTs;
						acc.count++;
						subsystemAccum.set(span.subsystem, acc);
					}
				}
			}
			const subsystems = [];
			let maxMs = 0;
			for (const [subsystem, acc] of subsystemAccum) {
				const config = SUBSYSTEM_CONFIG_MAP.get(subsystem);
				if (config) {
					const avg = acc.totalMs / acc.count;
					if (avg > maxMs) maxMs = avg;
					subsystems.push({
						subsystem,
						label: config.label,
						color: config.color,
						totalMs: avg,
						count: acc.count
					});
				}
			}
			const bottleneckSubsystem = subsystems.reduce((max, l) => !max || l.totalMs > max.totalMs ? l : max, null);
			return {
				e2eAvg: e2eCount > 0 ? e2eTotal / e2eCount : null,
				ttftAvg: ttftCount > 0 ? ttftTotal / ttftCount : null,
				subsystems,
				bottleneckSubsystem: bottleneckSubsystem?.subsystem ?? null,
				turnCount: props.turns.length,
				completedTurns: e2eCount
			};
		});
		return (_ctx, _cache) => {
			return metrics.value ? (openBlock(), createElementBlock("div", _hoisted_1$1, [
				createBaseVNode("div", _hoisted_2$1, [_cache[0] || (_cache[0] = createBaseVNode("span", { class: normalizeClass(["text-neutral-400"]) }, "E2E", -1)), createBaseVNode("span", _hoisted_3, toDisplayString(metrics.value.e2eAvg !== null ? fmtMs(metrics.value.e2eAvg) : "—"), 1)]),
				metrics.value.ttftAvg !== null ? (openBlock(), createElementBlock("div", _hoisted_4, [_cache[1] || (_cache[1] = createBaseVNode("span", { class: normalizeClass(["text-purple-500"]) }, "TTFT", -1)), createBaseVNode("span", _hoisted_5, toDisplayString(fmtMs(metrics.value.ttftAvg)), 1)])) : createCommentVNode("", true),
				_cache[2] || (_cache[2] = createBaseVNode("div", { class: normalizeClass(["w-px h-4 bg-neutral-200 dark:bg-neutral-700"]) }, null, -1)),
				(openBlock(true), createElementBlock(Fragment, null, renderList(metrics.value.subsystems, (ss) => {
					return openBlock(), createElementBlock("div", {
						key: ss.subsystem,
						class: normalizeClass(["flex items-center gap-1"])
					}, [
						createBaseVNode("div", {
							class: normalizeClass(["w-2 h-2 rounded-sm"]),
							style: normalizeStyle({ backgroundColor: ss.color })
						}, null, 4),
						createBaseVNode("span", _hoisted_6, toDisplayString(ss.label), 1),
						createBaseVNode("span", { class: normalizeClass(["font-mono", ss.subsystem === metrics.value.bottleneckSubsystem ? "font-medium text-red-500" : ""]) }, toDisplayString(fmtMs(ss.totalMs)), 3),
						ss.subsystem === metrics.value.bottleneckSubsystem ? (openBlock(), createElementBlock("span", _hoisted_7, " bottleneck ")) : createCommentVNode("", true)
					]);
				}), 128))
			])) : createCommentVNode("", true);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/io-tracer/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col h-full"]) };
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass(["flex flex-1 overflow-hidden"]) };
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const store = useIOTracerStore();
		const { turns, isRecording, selectedSpanId, selectedSpan, recordingStartTs, rawSpanCount } = storeToRefs(store);
		const chartRef = ref();
		const hiddenSubsystems = ref(/* @__PURE__ */ new Set());
		function toggleRecording() {
			if (isRecording.value) store.stopRecording();
			else store.startRecording();
		}
		function toggleSubsystem(subsystem) {
			const next = new Set(hiddenSubsystems.value);
			if (next.has(subsystem)) next.delete(subsystem);
			else next.add(subsystem);
			hiddenSubsystems.value = next;
		}
		onUnmounted(() => {
			store.stopRecording();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				createVNode(io_tracer_controls_default, {
					"is-recording": unref(isRecording),
					"turn-count": unref(turns).length,
					"span-count": unref(rawSpanCount),
					"hidden-subsystems": hiddenSubsystems.value,
					onToggleRecording: toggleRecording,
					onClear: _cache[0] || (_cache[0] = ($event) => unref(store).clear()),
					onAutoFit: _cache[1] || (_cache[1] = ($event) => chartRef.value?.autoFit()),
					onToggleSubsystem: toggleSubsystem,
					onExportOtlp: _cache[2] || (_cache[2] = ($event) => unref(store).exportOTLP())
				}, null, 8, [
					"is-recording",
					"turn-count",
					"span-count",
					"hidden-subsystems"
				]),
				createVNode(io_tracer_metrics_default, { turns: unref(turns) }, null, 8, ["turns"]),
				createBaseVNode("div", _hoisted_2, [createVNode(io_tracer_chart_default, {
					ref_key: "chartRef",
					ref: chartRef,
					turns: unref(turns),
					"selected-span-id": unref(selectedSpanId),
					"time-origin": unref(recordingStartTs),
					"hidden-subsystems": hiddenSubsystems.value,
					onSelectSpan: _cache[3] || (_cache[3] = ($event) => unref(store).selectSpan($event))
				}, null, 8, [
					"turns",
					"selected-span-id",
					"time-origin",
					"hidden-subsystems"
				]), createVNode(io_tracer_detail_default, {
					span: unref(selectedSpan)?.span,
					turn: unref(selectedSpan)?.turn,
					onClose: _cache[4] || (_cache[4] = ($event) => unref(store).selectSpan(null)),
					onSelectSpan: _cache[5] || (_cache[5] = ($event) => unref(store).selectSpan($event))
				}, null, 8, ["span", "turn"])])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/io-tracer/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var io_tracer_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { io_tracer_default as default };
