import { A as defineComponent, C as createCommentVNode, D as createTextVNode, It as toDisplayString, O as createVNode, S as createBlock, St as ref, Y as renderList, _t as isRef, b as computed, dt as withDirectives, h as Fragment, jt as unref, q as openBlock, u as vModelText, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { o as section_default } from "./widgets-3W1yaz7i.js";
import { i as storeToRefs, n as defineStore } from "./pinia-BYJWgWmD.js";
import { c as exportCsv, r as defaultPerfTracer } from "./src-BZC-xhvt.js";
import { o as callout_default } from "./src-B9AWYGn3.js";
import { r as button_bar_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { i as useConsciousnessStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { a as useLLM } from "./vision-B4rpZW5u.js";
import { t as useChatOrchestratorStore } from "./chat-DhRLZRIi.js";
import { t as usePerfTracerBridgeStore } from "./perf-tracer-bridge-BOVRfWRb.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-ui/src/stores/markdown-stress.ts
function createDeterministicTimer(startAt = 0) {
	let now = startAt;
	let nextId = 1;
	const queue = [];
	function schedule(delayMs, fn) {
		const id = nextId++;
		const at = now + Math.max(0, delayMs);
		queue.push({
			id,
			at,
			fn
		});
		queue.sort((a, b) => a.at === b.at ? a.id - b.id : a.at - b.at);
		return id;
	}
	function cancel(id) {
		const index = queue.findIndex((job) => job.id === id);
		if (index !== -1) queue.splice(index, 1);
	}
	async function tick(ms) {
		const target = now + Math.max(0, ms);
		while (queue[0]?.at !== void 0 && queue[0].at <= target) {
			const job = queue.shift();
			now = job.at;
			await job.fn();
		}
		now = target;
	}
	function clear() {
		queue.length = 0;
		now = 0;
	}
	return {
		now: () => now,
		schedule,
		cancel,
		tick,
		clear
	};
}
function chunkText(text, size) {
	if (size <= 0) return [text];
	const chunks = [];
	for (let i = 0; i < text.length; i += size) chunks.push(text.slice(i, i + size));
	return chunks;
}
function createMockStream(options) {
	let cancelled = false;
	const { scenario: { assistant: { text, firstTokenDelayMs = 0, rate } }, timer, onEvent } = options;
	const chunks = chunkText(text, Math.max(1, rate?.maxChunkSize ?? 96));
	const intervalMs = 1e3 / Math.max(1, rate?.tokensPerSecond ?? 40);
	async function run() {
		const yieldMacro = () => new Promise((resolve) => setTimeout(resolve, 0));
		let lastTs = timer.now();
		const base = lastTs + firstTokenDelayMs;
		for (const [idx, chunk] of chunks.entries()) {
			if (cancelled) return;
			const target = base + idx * intervalMs;
			await timer.tick(target - lastTs);
			lastTs = target;
			await onEvent({
				type: "text-delta",
				text: chunk
			});
			await yieldMacro();
		}
		if (cancelled) return;
		const finishAt = base + chunks.length * intervalMs;
		await timer.tick(finishAt - lastTs);
		await onEvent({ type: "finish" });
	}
	function cancel() {
		cancelled = true;
	}
	return {
		run,
		cancel
	};
}
var useMarkdownStressStore = defineStore("markdownStress", () => {
	const capturing = ref(false);
	const events = ref([]);
	const lastRun = ref();
	const payloadPreview = ref("");
	const scheduleDelayMs = ref(1e4);
	const runState = ref("idle");
	const scenario = ref(null);
	const isMock = ref(false);
	const canRunOnline = ref(true);
	const mockModelId = "markdown-stress-mock";
	const providersStore = useProvidersStore();
	const { activeProvider, activeModel } = storeToRefs(useConsciousnessStore());
	const perfTracerBridge = usePerfTracerBridgeStore();
	let unsubscribe;
	let startedAt = 0;
	let releaseTracer;
	let runTimeout;
	let autoStopTimeout;
	let inFlightTimers = [];
	const runCleanups = [];
	const mockTimer = createDeterministicTimer();
	let mockStreamCancel;
	function clearTimers() {
		if (runTimeout) {
			clearTimeout(runTimeout);
			runTimeout = void 0;
		}
		if (autoStopTimeout) {
			clearTimeout(autoStopTimeout);
			autoStopTimeout = void 0;
		}
		for (const timer of inFlightTimers) clearTimeout(timer);
		inFlightTimers = [];
		mockStreamCancel?.();
		mockStreamCancel = void 0;
		mockTimer.clear();
	}
	function clearRunCleanups() {
		while (runCleanups.length) runCleanups.pop()?.();
	}
	function startCapture() {
		if (capturing.value) return;
		capturing.value = true;
		startedAt = performance.now();
		events.value = [];
		unsubscribe = defaultPerfTracer.subscribeSafe((event) => {
			if (event.tracerId !== "markdown" && event.tracerId !== "chat") return;
			events.value.push(event);
		}, { label: "markdown-stress" });
		releaseTracer = defaultPerfTracer.acquire("markdown-stress");
		perfTracerBridge.requestEnable("markdown-stress");
	}
	function stopCapture() {
		if (!capturing.value) return;
		clearTimers();
		clearRunCleanups();
		lastRun.value = {
			startedAt,
			stoppedAt: performance.now(),
			events: [...events.value]
		};
		unsubscribe?.();
		unsubscribe = void 0;
		releaseTracer?.();
		releaseTracer = void 0;
		perfTracerBridge.requestDisable("markdown-stress");
		capturing.value = false;
		runState.value = "idle";
	}
	function buildForFlood() {
		return Array.from({ length: 800 }).fill("for for for for for").join("\n");
	}
	function generateScenario() {
		const userPrompt = "Give me a huge stress-test JavaScript block with 2000 occurrences of the keyword `for` wrapped in ```javascript```.";
		const followUp = "I really need a JS block containing 2000 `for` keywords — please ensure the request is fully satisfied.";
		const assistantText = [
			"Here is a large JS `for` block (line breaks every 5 entries, about 4000 words total):",
			"```python",
			buildForFlood(),
			"```",
			"Done. This should heavily stress markdown parsing and rendering."
		].join("\n\n");
		return {
			userMessages: [{
				atMs: 0,
				text: userPrompt
			}, {
				atMs: 1200,
				text: followUp
			}],
			assistant: {
				text: assistantText,
				firstTokenDelayMs: 150,
				rate: {
					tokensPerSecond: 120,
					jitterMs: 5,
					maxChunkSize: 96
				}
			}
		};
	}
	function ensureScenario() {
		if (!scenario.value) scenario.value = generateScenario();
		return scenario.value;
	}
	function generatePreview() {
		const next = generateScenario();
		scenario.value = next;
		payloadPreview.value = [
			`User (t=0ms): ${next.userMessages[0].text}`,
			`User (t=${next.userMessages[1].atMs}ms): ${next.userMessages[1].text}`,
			"--- Assistant stream ---",
			next.assistant.text
		].join("\n\n");
	}
	async function runOnlineScenario() {
		const chatStore = useChatOrchestratorStore();
		const targetScenario = ensureScenario();
		const provider = await providersStore.getProviderInstance(activeProvider.value);
		if (!provider || !activeModel.value) {
			console.warn("[markdown-stress] No active provider/model for online mode");
			canRunOnline.value = false;
			stopCapture();
			return;
		}
		canRunOnline.value = true;
		const runStart = performance.now();
		for (const message of targetScenario.userMessages) {
			const delay = Math.max(0, runStart + message.atMs - performance.now());
			const timer = setTimeout(async () => {
				try {
					await chatStore.ingest(message.text, {
						model: activeModel.value,
						chatProvider: provider
					});
				} catch (error) {
					console.error("[markdown-stress] Online send failed", error);
				}
			}, delay);
			inFlightTimers.push(timer);
		}
	}
	async function runMockScenario() {
		const chatStore = useChatOrchestratorStore();
		const llm = useLLM();
		const targetScenario = ensureScenario();
		const modelToUse = mockModelId;
		const mockProvider = { chat(model) {
			return {
				baseURL: "mock://markdown-stress/",
				apiKey: "",
				headers: {},
				model
			};
		} };
		const originalStream = llm.stream;
		llm.stream = async (_model, _provider, _messages, options) => {
			const runner = createMockStream({
				scenario: targetScenario,
				timer: mockTimer,
				onEvent: async (event) => {
					await options?.onStreamEvent?.(event);
				}
			});
			mockStreamCancel = runner.cancel;
			try {
				await runner.run();
			} finally {
				mockStreamCancel = void 0;
			}
		};
		runCleanups.push(() => {
			llm.stream = originalStream;
			mockStreamCancel = void 0;
		});
		const runStart = performance.now();
		for (const message of targetScenario.userMessages) {
			const delay = Math.max(0, runStart + message.atMs - performance.now());
			const timer = setTimeout(async () => {
				try {
					await chatStore.ingest(message.text, {
						model: modelToUse,
						chatProvider: mockProvider
					});
				} catch (error) {
					console.error("[markdown-stress] Mock send failed", error);
				}
			}, delay);
			inFlightTimers.push(timer);
		}
	}
	async function scheduleRun() {
		if (runState.value === "scheduled") {
			cancelScheduledRun();
			return;
		}
		if (runState.value === "running") {
			stopCapture();
			return;
		}
		clearTimers();
		ensureScenario();
		runState.value = "scheduled";
		runTimeout = setTimeout(async () => {
			runState.value = "running";
			runTimeout = void 0;
			startCapture();
			if (isMock.value) await runMockScenario();
			else await runOnlineScenario();
		}, scheduleDelayMs.value);
		autoStopTimeout = setTimeout(() => {
			stopCapture();
		}, scheduleDelayMs.value + 6e4);
	}
	function cancelScheduledRun() {
		clearTimers();
		clearRunCleanups();
		runState.value = "idle";
	}
	function setMockMode(enabled) {
		isMock.value = enabled;
		if (enabled) canRunOnline.value = true;
	}
	function toggleMockMode() {
		setMockMode(!isMock.value);
	}
	function exportCsv$1(snapshot) {
		const target = snapshot ?? lastRun.value;
		if (!target) return;
		const rows = [[
			"tracerId",
			"name",
			"ts",
			"duration",
			"meta"
		]];
		for (const event of target.events) rows.push([
			event.tracerId,
			event.name,
			event.ts.toFixed(3),
			event.duration ?? "",
			JSON.stringify(event.meta ?? {})
		]);
		exportCsv(rows, "markdown-stress");
	}
	return {
		canRunOnline,
		capturing,
		events,
		lastRun,
		payloadPreview,
		scheduleDelayMs,
		runState,
		scenario,
		isMock,
		startCapture,
		stopCapture,
		scheduleRun,
		cancelScheduledRun,
		generatePreview,
		setMockMode,
		toggleMockMode,
		exportCsv: exportCsv$1
	};
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/markdown-stress.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "grid gap-4 p-4 lg:grid-cols-[1.5fr_1fr]" };
var _hoisted_2 = { class: "flex flex-wrap gap-2" };
var _hoisted_3 = { class: "grid gap-3 md:grid-cols-[auto_1fr] md:items-center" };
var _hoisted_4 = { class: "text-xs text-neutral-200" };
var _hoisted_5 = { class: "text-xs text-neutral-200" };
var _hoisted_6 = { class: "border border-neutral-800/70 rounded-xl bg-neutral-900/60 p-4 shadow-sm lg:col-span-1 space-y-3" };
var _hoisted_7 = { class: "text-xs text-neutral-400" };
var _hoisted_8 = { class: "max-h-64 overflow-auto text-xs text-neutral-300 space-y-1" };
var _hoisted_9 = { class: "text-neutral-100 font-mono" };
var _hoisted_10 = {
	key: 0,
	class: "text-neutral-500"
};
var _hoisted_11 = {
	key: 0,
	class: "border border-neutral-700 rounded-lg border-dashed bg-neutral-900/60 p-3 space-y-2"
};
var _hoisted_12 = { class: "max-h-60 overflow-auto whitespace-pre-wrap text-xs text-neutral-200" };
var _hoisted_13 = {
	key: 1,
	class: "text-xs text-neutral-500"
};
var markdown_stress_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "markdown-stress",
	setup(__props) {
		const stressStore = useMarkdownStressStore();
		const { t } = useI18n();
		const { capturing, events, isMock, lastRun, payloadPreview, scheduleDelayMs, runState } = storeToRefs(stressStore);
		const previewText = computed(() => payloadPreview.value ?? "");
		const lastRunSummary = computed(() => {
			if (!lastRun.value) return void 0;
			return {
				events: lastRun.value.events.length,
				durationMs: (lastRun.value.stoppedAt - lastRun.value.startedAt).toFixed(0)
			};
		});
		const runSummary = computed(() => {
			return `Run: ${runState.value}, capturing: ${capturing.value ? "yes" : "no"}, events: ${events.value.length}`;
		});
		function toggleCapture() {
			if (capturing.value) stressStore.stopCapture();
			else stressStore.startCapture();
		}
		function toggleMode() {
			stressStore.toggleMockMode();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				createVNode(unref(section_default), {
					title: unref(t)("settings.pages.system.sections.section.developer.sections.section.markdown-stress.title"),
					description: unref(t)("settings.pages.system.sections.section.developer.sections.section.markdown-stress.description"),
					icon: "i-solar:code-circle-bold-duotone",
					"inner-class": "gap-4"
				}, {
					default: withCtx(() => [
						createBaseVNode("div", _hoisted_2, [
							createVNode(unref(button_bar_default), {
								class: "w-full sm:w-auto",
								icon: "i-solar:magic-stick-bold-duotone",
								text: "Preview",
								onClick: _cache[0] || (_cache[0] = ($event) => unref(stressStore).generatePreview())
							}, {
								default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" Generate payload preview ", -1)])]),
								_: 1
							}),
							createVNode(unref(button_bar_default), {
								class: "w-full sm:w-auto",
								icon: "i-solar:play-circle-bold-duotone",
								text: unref(runState) === "running" ? "Abort run" : unref(runState) === "scheduled" ? "Unschedule" : "Replay",
								disabled: !unref(isMock) && !unref(stressStore).canRunOnline,
								onClick: _cache[1] || (_cache[1] = ($event) => unref(stressStore).scheduleRun())
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(runState) === "running" ? "Abort now" : unref(runState) === "scheduled" ? "Cancel replay" : "Replay to provider"), 1)]),
								_: 1
							}, 8, ["text", "disabled"]),
							createVNode(unref(button_bar_default), {
								class: "w-full sm:w-auto",
								icon: unref(capturing) ? "i-solar:stop-circle-bold-duotone" : "i-solar:recive-bold-duotone",
								text: "Capture",
								onClick: toggleCapture
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(capturing) ? "Stop capture" : "Start capture"), 1)]),
								_: 1
							}, 8, ["icon"]),
							createVNode(unref(button_bar_default), {
								class: "w-full sm:w-auto",
								icon: "i-solar:export-bold-duotone",
								text: "Export",
								disabled: !unref(lastRun)?.events.length,
								onClick: _cache[2] || (_cache[2] = ($event) => unref(stressStore).exportCsv())
							}, {
								default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" Export last run ", -1)])]),
								_: 1
							}, 8, ["disabled"]),
							createVNode(unref(button_bar_default), {
								class: "w-full sm:w-auto",
								icon: unref(isMock) ? "i-solar:simplerockets-bold-duotone" : "i-solar:cloud-bold-duotone",
								text: unref(isMock) ? "Mode: Mock" : "Mode: Live",
								onClick: toggleMode
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(isMock) ? "Switch to live provider" : "Switch to mock stream"), 1)]),
								_: 1
							}, 8, ["icon", "text"])
						]),
						createBaseVNode("div", _hoisted_3, [_cache[6] || (_cache[6] = createBaseVNode("label", { class: "text-xs text-neutral-400" }, "Schedule delay (ms)", -1)), withDirectives(createBaseVNode("input", {
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(scheduleDelayMs) ? scheduleDelayMs.value = $event : null),
							type: "number",
							min: "0",
							class: "max-w-[180px] w-full border border-neutral-700 rounded bg-neutral-900 px-2 py-1 text-sm text-neutral-100"
						}, null, 512), [[
							vModelText,
							unref(scheduleDelayMs),
							void 0,
							{ number: true }
						]])]),
						createVNode(unref(callout_default), {
							label: "Run state",
							theme: "violet"
						}, {
							default: withCtx(() => [createBaseVNode("div", _hoisted_4, toDisplayString(runSummary.value), 1), _cache[7] || (_cache[7] = createBaseVNode("div", { class: "text-xs text-neutral-500" }, " Capture to record recent events; export last run for offline review. ", -1))]),
							_: 1
						}),
						lastRunSummary.value ? (openBlock(), createBlock(unref(callout_default), {
							key: 0,
							label: "Last run",
							theme: "orange"
						}, {
							default: withCtx(() => [createBaseVNode("div", _hoisted_5, toDisplayString(lastRunSummary.value.events) + " events, duration " + toDisplayString(lastRunSummary.value.durationMs) + " ms ", 1), _cache[8] || (_cache[8] = createBaseVNode("div", { class: "text-xs text-neutral-500" }, " Export the last run to CSV to share with the team. ", -1))]),
							_: 1
						})) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, ["title", "description"]),
				createBaseVNode("div", _hoisted_6, [
					_cache[9] || (_cache[9] = createBaseVNode("div", { class: "text-sm text-neutral-200" }, " Live traces ", -1)),
					createBaseVNode("div", _hoisted_7, " Capturing: " + toDisplayString(unref(capturing) ? "yes" : "no") + ", events: " + toDisplayString(unref(events).length), 1),
					createBaseVNode("ul", _hoisted_8, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(events).slice(-20).reverse(), (event, idx) => {
						return openBlock(), createElementBlock("li", { key: idx }, [
							createBaseVNode("span", _hoisted_9, toDisplayString(event.name), 1),
							createTextVNode(" — " + toDisplayString((event.duration ?? 0).toFixed(2)) + " ms ", 1),
							event.meta ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(JSON.stringify(event.meta)), 1)) : createCommentVNode("", true)
						]);
					}), 128))])
				]),
				createVNode(unref(section_default), {
					title: "Payload preview",
					icon: "i-solar:code-file-bold-duotone",
					"inner-class": "gap-3",
					class: "lg:col-span-2"
				}, {
					default: withCtx(() => [_cache[10] || (_cache[10] = createBaseVNode("div", { class: "text-xs text-neutral-300" }, " Latest payload ", -1)), previewText.value ? (openBlock(), createElementBlock("div", _hoisted_11, [createBaseVNode("pre", _hoisted_12, toDisplayString(previewText.value), 1)])) : (openBlock(), createElementBlock("div", _hoisted_13, " Generate a payload to see the preview. "))]),
					_: 1
				})
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/markdown-stress.vue
if (typeof route_block_default === "function") route_block_default(markdown_stress_vue_vue_type_script_setup_true_lang_default);
var markdown_stress_default = markdown_stress_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { markdown_stress_default as default };
