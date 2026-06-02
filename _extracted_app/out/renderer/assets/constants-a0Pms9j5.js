import { St as ref, b as computed, bt as reactive } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs, n as defineStore } from "./pinia-BYJWgWmD.js";
import { n as useModsServerChannelStore } from "./dist-Cgx67nNE.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as nanoid } from "./index.browser-BEBO2Ea3.js";
import { i as useConsciousnessStore, t as useAiriCardStore } from "./airi-card-DdZKKh1E.js";
import { o as useLlmmarkerParser } from "./composables-Sq_jp5XP.js";
import { a as useLLM, c as setupAgentSparkNotifyHandler } from "./vision-B4rpZW5u.js";
import { t as useSpeechRuntimeStore } from "./speech-runtime-gW5AyAnk.js";
//#region ../../packages/stage-ui/src/stores/character/notebook.ts
var useCharacterNotebookStore = defineStore("character-notebook", () => {
	const entries = ref([]);
	const tasks = ref([]);
	const partitionDiary = computed(() => entries.value.filter((entry) => entry.kind === "diary"));
	const partitionFocus = computed(() => entries.value.filter((entry) => entry.kind === "focus"));
	function addEntry(kind, text, options) {
		const entry = {
			id: nanoid(),
			kind,
			text,
			createdAt: Date.now(),
			tags: options?.tags,
			metadata: options?.metadata
		};
		entries.value.push(entry);
		return entry;
	}
	function addNote(text, options) {
		return addEntry("note", text, options);
	}
	function addDiaryEntry(text, options) {
		return addEntry("diary", text, options);
	}
	function addFocusEntry(text, options) {
		return addEntry("focus", text, options);
	}
	function scheduleTask(payload) {
		const now = Date.now();
		const task = {
			id: nanoid(),
			title: payload.title,
			details: payload.details,
			priority: payload.priority ?? "normal",
			status: payload.dueAt ? "scheduled" : "queued",
			dueAt: payload.dueAt,
			createdAt: now,
			updatedAt: now,
			metadata: payload.metadata
		};
		tasks.value.push(task);
		return task;
	}
	function markTaskDone(taskId) {
		const task = tasks.value.find((item) => item.id === taskId);
		if (!task) return;
		task.status = "done";
		task.updatedAt = Date.now();
	}
	function requeueTask(taskId, options) {
		const task = tasks.value.find((item) => item.id === taskId);
		if (!task) return;
		task.status = "queued";
		task.dueAt = options?.dueAt;
		task.updatedAt = Date.now();
		task.metadata = {
			...task.metadata,
			requeueReason: options?.reason
		};
	}
	function markTaskNotified(taskId, nextNotifyAt) {
		const task = tasks.value.find((item) => item.id === taskId);
		if (!task) return;
		task.lastNotifiedAt = Date.now();
		task.nextNotifyAt = nextNotifyAt;
		task.updatedAt = Date.now();
	}
	function getDueTasks(now, windowMs) {
		return tasks.value.filter((task) => {
			if (task.status === "done" || task.status === "dropped") return false;
			if ((task.dueAt ?? now) > now + windowMs) return false;
			if (typeof task.nextNotifyAt === "number" && task.nextNotifyAt > now) return false;
			return true;
		});
	}
	return {
		entries,
		tasks,
		partitionDiary,
		partitionFocus,
		addNote,
		addDiaryEntry,
		addFocusEntry,
		scheduleTask,
		markTaskDone,
		requeueTask,
		markTaskNotified,
		getDueTasks
	};
});
//#endregion
//#region ../../packages/stage-ui/src/stores/character/orchestrator/store.ts
var useCharacterOrchestratorStore = defineStore("character-orchestrator", () => {
	const { stream } = useLLM();
	const { activeProvider, activeModel } = storeToRefs(useConsciousnessStore());
	const providersStore = useProvidersStore();
	const characterStore = useCharacterStore();
	const notebookStore = useCharacterNotebookStore();
	const { systemPrompt } = storeToRefs(characterStore);
	const modsServerChannelStore = useModsServerChannelStore();
	const processing = ref(false);
	const pendingNotifies = ref([]);
	const scheduledNotifies = ref([]);
	const attentionConfig = ref({
		tickIntervalMs: 2e3,
		taskNotifyWindowMs: 6e4,
		requeueDelayMs: 3e4,
		maxAttempts: 3
	});
	let tickTimer;
	let initialized = false;
	const eventUnsubscribes = [];
	const sparkNotifyAgent = setupAgentSparkNotifyHandler({
		stream,
		getActiveProvider: () => activeProvider.value,
		getActiveModel: () => activeModel.value,
		getProviderInstance: (name) => providersStore.getProviderInstance(name),
		onReactionDelta: (eventId, text) => characterStore.onSparkNotifyReactionStreamEvent(eventId, text),
		onReactionEnd: (eventId, text) => characterStore.onSparkNotifyReactionStreamEnd(eventId, text),
		getSystemPrompt: () => systemPrompt.value,
		getProcessing: () => processing.value,
		setProcessing: (next) => processing.value = next,
		getPending: () => pendingNotifies.value,
		setPending: (next) => pendingNotifies.value = next
	});
	function computeNextRunAt(event, attempts) {
		return Date.now() + (() => {
			switch (event.data.urgency) {
				case "immediate": return 0;
				case "soon": return 1e4;
				case "later": return 6e4;
				default: return 3e4;
			}
		})() + attempts * attentionConfig.value.requeueDelayMs;
	}
	function removePending(eventId) {
		pendingNotifies.value = pendingNotifies.value.filter((item) => item.data.id !== eventId);
	}
	function enqueueSparkNotify(event, options) {
		if (!pendingNotifies.value.some((item) => item.data.id === event.data.id)) pendingNotifies.value.push(event);
		scheduledNotifies.value.push({
			event,
			control: options?.control,
			enqueuedAt: Date.now(),
			nextRunAt: options?.nextRunAt ?? computeNextRunAt(event, 0),
			attempts: 0,
			maxAttempts: options?.maxAttempts ?? attentionConfig.value.maxAttempts,
			reason: options?.reason
		});
	}
	async function processSparkNotify(event, control) {
		const result = await sparkNotifyAgent.handle(event, control);
		if (!result?.commands?.length) return result;
		for (const command of result.commands) modsServerChannelStore.send({
			type: "spark:command",
			data: command
		});
		return result;
	}
	async function handleIncomingSparkNotify(event, control) {
		if (event.data.urgency === "immediate" && !processing.value) return await processSparkNotify(event, control);
		enqueueSparkNotify(event, {
			reason: "spark:notify",
			control
		});
	}
	async function handleSparkNotifyWithReaction(event, options) {
		await handleIncomingSparkNotify(event, options);
		return [...characterStore.reactions].reverse().find((item) => item.sourceEventId === event.data.id)?.message?.trim() || options?.fallbackText || "";
	}
	function enqueueDueTasks(now) {
		const dueTasks = notebookStore.getDueTasks(now, attentionConfig.value.taskNotifyWindowMs);
		if (!dueTasks.length) return;
		for (const task of dueTasks) {
			enqueueSparkNotify({
				type: "spark:notify",
				source: "character:task-scheduler",
				data: {
					id: `task-${task.id}`,
					eventId: task.id,
					kind: "reminder",
					urgency: task.priority === "critical" ? "immediate" : "soon",
					headline: `Task reminder: ${task.title}`,
					note: task.details,
					destinations: ["character"],
					payload: {
						taskId: task.id,
						dueAt: task.dueAt,
						priority: task.priority
					}
				}
			}, { reason: "task:due" });
			notebookStore.markTaskNotified(task.id, now + attentionConfig.value.requeueDelayMs);
		}
	}
	async function tick() {
		if (processing.value) return;
		const now = Date.now();
		enqueueDueTasks(now);
		const nextIndex = scheduledNotifies.value.findIndex((item) => item.nextRunAt <= now);
		if (nextIndex < 0) return;
		const [next] = scheduledNotifies.value.splice(nextIndex, 1);
		removePending(next.event.data.id);
		try {
			await processSparkNotify(next.event, next.control);
		} catch (error) {
			if (next.attempts + 1 < next.maxAttempts) {
				scheduledNotifies.value = [...scheduledNotifies.value, {
					...next,
					attempts: next.attempts + 1,
					nextRunAt: computeNextRunAt(next.event, next.attempts + 1)
				}];
				pendingNotifies.value = [...pendingNotifies.value, next.event];
			} else console.warn("Dropped spark:notify after max attempts:", error);
		}
	}
	function startTicker() {
		if (tickTimer) return;
		tickTimer = setInterval(() => {
			tick();
		}, attentionConfig.value.tickIntervalMs);
	}
	function stopTicker() {
		if (!tickTimer) return;
		clearInterval(tickTimer);
		tickTimer = void 0;
	}
	async function handleSparkEmit(_) {}
	function initialize() {
		if (initialized) return;
		initialized = true;
		eventUnsubscribes.push(modsServerChannelStore.onEvent("spark:notify", async (event) => {
			try {
				await handleIncomingSparkNotify(event);
			} catch (error) {
				console.warn("Failed to handle spark:notify event:", error);
			}
		}));
		eventUnsubscribes.push(modsServerChannelStore.onEvent("spark:emit", async (event) => {
			try {
				await handleSparkEmit(event);
			} catch (error) {
				console.warn("Failed to handle spark:emit event:", error);
			}
		}));
		startTicker();
	}
	function dispose() {
		stopTicker();
		for (const unsubscribe of eventUnsubscribes) unsubscribe();
		eventUnsubscribes.length = 0;
		initialized = false;
	}
	return {
		processing,
		pendingNotifies,
		scheduledNotifies,
		attentionConfig,
		initialize,
		startTicker,
		stopTicker,
		dispose,
		handleSparkNotify: handleIncomingSparkNotify,
		handleSparkNotifyWithReaction,
		handleSparkEmit
	};
});
//#endregion
//#region ../../packages/stage-ui/src/stores/character/index.ts
var MAX_REACTIONS = 200;
var parserFactory = useLlmmarkerParser;
var useCharacterStore = defineStore("character", () => {
	const { activeCard, systemPrompt } = storeToRefs(useAiriCardStore());
	const name = computed(() => activeCard.value?.name ?? "");
	const ownerId = computed(() => activeCard.value?.name ?? "default");
	const reactions = ref([]);
	const streamingReactions = ref(/* @__PURE__ */ new Map());
	const speechRuntimeStore = useSpeechRuntimeStore();
	async function emitTextOutput(text) {
		const intent = speechRuntimeStore.openIntent({
			ownerId: ownerId.value,
			priority: "normal",
			behavior: "queue"
		});
		const parser = parserFactory({
			onLiteral: async (literal) => {
				if (literal) intent.writeLiteral(literal);
			},
			onSpecial: async (special) => {
				if (special) intent.writeSpecial(special);
			}
		});
		await parser.consume(text);
		await parser.end();
		intent.writeFlush();
		intent.end();
	}
	function onSparkNotifyReactionStreamEvent(sparkEventId, chunk, options) {
		if (!streamingReactions.value.has(sparkEventId)) {
			const newReaction = reactive({
				id: nanoid(),
				message: "",
				createdAt: Date.now(),
				sourceEventId: sparkEventId,
				metadata: options?.metadata
			});
			const intent = speechRuntimeStore.openIntent({
				intentId: `spark:${sparkEventId}`,
				ownerId: ownerId.value,
				priority: "high",
				behavior: "interrupt"
			});
			const parser = parserFactory({
				onLiteral: async (literal) => {
					if (literal) intent.writeLiteral(literal);
				},
				onSpecial: async (special) => {
					if (special) intent.writeSpecial(special);
				}
			});
			streamingReactions.value.set(sparkEventId, {
				reaction: newReaction,
				intent,
				parser
			});
		}
		const state = streamingReactions.value.get(sparkEventId);
		state.reaction.message += chunk;
		state.parser.consume(chunk);
	}
	function onSparkNotifyReactionStreamEnd(sparkEventId, fullText, options) {
		const state = streamingReactions.value.get(sparkEventId);
		if (!state) return;
		state.reaction.message = fullText;
		recordSparkNotifyReaction(sparkEventId, fullText, { metadata: options?.metadata });
		state.parser.end().then(() => {
			state.intent.writeFlush();
			state.intent.end();
			streamingReactions.value.delete(sparkEventId);
		});
	}
	function recordSparkNotifyReaction(sparkEventId, message, options) {
		const newReaction = {
			id: nanoid(),
			message,
			createdAt: Date.now(),
			sourceEventId: sparkEventId,
			metadata: options?.metadata
		};
		reactions.value.push(newReaction);
		if (reactions.value.length > MAX_REACTIONS) reactions.value.splice(0, reactions.value.length - MAX_REACTIONS);
	}
	function clearReactions() {
		reactions.value = [];
	}
	return {
		name,
		reactions,
		systemPrompt,
		recordSparkNotifyReaction,
		onSparkNotifyReactionStreamEvent,
		onSparkNotifyReactionStreamEnd,
		clearReactions,
		emitTextOutput
	};
});
//#endregion
//#region ../../packages/stage-ui/src/stores/chat/constants.ts
var CONTEXT_CHANNEL_NAME = "airi-context-update";
var CHAT_STREAM_CHANNEL_NAME = "airi-chat-stream";
//#endregion
export { useCharacterOrchestratorStore as i, CONTEXT_CHANNEL_NAME as n, useCharacterStore as r, CHAT_STREAM_CHANNEL_NAME as t };
