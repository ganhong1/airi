import { ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { r as defaultPerfTracer } from "./src-BZC-xhvt.js";
import { l as useBroadcastChannel } from "./dist-DIYAkTi9.js";
//#region ../../packages/stage-ui/src/stores/perf-tracer-bridge.ts
var PERF_TRACER_CHANNEL = "airi-perf-tracer";
var RELAY_META_KEY = "__perfTracerRelayedFrom";
var BRIDGE_TOKEN = "perf-bridge";
var FORWARDED_TRACERS = new Set(["chat", "markdown"]);
var usePerfTracerBridgeStore = defineStore("perfTracerBridge", () => {
	const instanceId = Math.random().toString(36).slice(2, 10);
	const { post, data } = useBroadcastChannel({ name: PERF_TRACER_CHANNEL });
	let release;
	let unsubscribe;
	let state = "idle";
	function enableLocal(token = BRIDGE_TOKEN) {
		if (release) return;
		release = defaultPerfTracer.acquire(token);
	}
	function disableLocal() {
		release?.();
		release = void 0;
	}
	function startForwarding() {
		if (unsubscribe) return;
		unsubscribe = defaultPerfTracer.subscribeSafe((event) => {
			if (!FORWARDED_TRACERS.has(event.tracerId)) return;
			if (event.meta?.[RELAY_META_KEY]) return;
			post({
				type: "event",
				event: {
					...event,
					meta: {
						...event.meta,
						[RELAY_META_KEY]: instanceId
					}
				},
				origin: instanceId
			});
		}, { label: "perf-bridge" });
	}
	function stopForwarding() {
		unsubscribe?.();
		unsubscribe = void 0;
	}
	function transition(next, token = BRIDGE_TOKEN) {
		if (state === next) return;
		if (next === "idle") {
			stopForwarding();
			disableLocal();
		} else if (next === "receive") {
			enableLocal(token);
			stopForwarding();
		} else if (next === "forward") {
			enableLocal(token);
			startForwarding();
		}
		state = next;
	}
	watch(data, (message) => {
		if (!message) return;
		if (message.origin === instanceId) return;
		if (message.type === "enable") transition(message.mode ?? "forward", message.token ?? BRIDGE_TOKEN);
		else if (message.type === "disable") transition("idle");
		else if (message.type === "event") {
			if (state === "idle") return;
			const relayedFrom = message.event.meta?.[RELAY_META_KEY] ?? message.origin;
			defaultPerfTracer.emit({
				...message.event,
				meta: {
					...message.event.meta,
					[RELAY_META_KEY]: relayedFrom
				}
			});
		}
	});
	function requestEnable(token, mode = "forward", localState = mode) {
		const tokenToUse = token ?? BRIDGE_TOKEN;
		transition(localState, tokenToUse);
		post({
			type: "enable",
			token: tokenToUse,
			origin: instanceId,
			mode
		});
	}
	function requestDisable(token) {
		transition("idle");
		post({
			type: "disable",
			token: token ?? BRIDGE_TOKEN,
			origin: instanceId
		});
	}
	return {
		requestEnable,
		requestDisable,
		enableLocal,
		disableLocal,
		startForwarding,
		stopForwarding
	};
});
//#endregion
export { usePerfTracerBridgeStore as t };
