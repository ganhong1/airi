import { A as defineComponent, B as nextTick, C as createCommentVNode, D as createTextVNode, G as onUnmounted, It as toDisplayString, Nt as normalizeClass, O as createVNode, Q as resolveDirective, R as mergeModels, S as createBlock, St as ref, W as onMounted, Y as renderList, b as computed, dt as withDirectives, h as Fragment, jt as unref, ot as watch, q as openBlock, rt as useModel, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { o as section_default } from "./widgets-3W1yaz7i.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { n as useModsServerChannelStore, r as ContextUpdateStrategy } from "./dist-Cgx67nNE.js";
import { C as field_input_default, D as field_checkbox_default, T as input_default, f as select_tab_default, m as field_text_area_default, s as button_default } from "./src-B9AWYGn3.js";
import { c as useBroadcastChannel } from "./dist-BtQB_GF6.js";
import "./components-BbB614h0.js";
import { n as nanoid } from "./index.browser-BEBO2Ea3.js";
import { i as useCharacterOrchestratorStore, n as CONTEXT_CHANNEL_NAME, r as useCharacterStore, t as CHAT_STREAM_CHANNEL_NAME } from "./constants-a0Pms9j5.js";
import { a as formatContextPromptText, i as useChatContextStore, n as useContextObservabilityStore, o as getEventSourceKey, s as useChatSessionStore, t as useChatOrchestratorStore } from "./chat-DhRLZRIi.js";
import { n as toast } from "./lib-CLzknZsE.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import "./eye-motions-YTEMqkiz.js";
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-actions.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$10 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2"
]) };
var _hoisted_2$10 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2"
]) };
var _hoisted_3$10 = { class: /* @__PURE__ */ normalizeClass(["flex", "justify-end"]) };
var _hoisted_4$10 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"gap-3",
	"sm:grid-cols-2"
]) };
var _hoisted_5$8 = { class: /* @__PURE__ */ normalizeClass(["flex", "justify-end"]) };
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-actions.vue
var context_flow_actions_default = /* @__PURE__ */ defineComponent({
	__name: "context-flow-actions",
	props: {
		"testStrategy": { required: true },
		"testStrategyModifiers": {},
		"testPayload": { required: true },
		"testPayloadModifiers": {},
		"testSparkNotifyPayload": { required: true },
		"testSparkNotifyPayloadModifiers": {},
		"attentionTickInterval": { required: true },
		"attentionTickIntervalModifiers": {},
		"attentionTaskWindow": { required: true },
		"attentionTaskWindowModifiers": {},
		"attentionRequeueDelay": { required: true },
		"attentionRequeueDelayModifiers": {},
		"attentionMaxAttempts": { required: true },
		"attentionMaxAttemptsModifiers": {}
	},
	emits: /* @__PURE__ */ mergeModels(["sendContextUpdate", "sendSparkNotify"], [
		"update:testStrategy",
		"update:testPayload",
		"update:testSparkNotifyPayload",
		"update:attentionTickInterval",
		"update:attentionTaskWindow",
		"update:attentionRequeueDelay",
		"update:attentionMaxAttempts"
	]),
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const testStrategy = useModel(__props, "testStrategy");
		const testPayload = useModel(__props, "testPayload");
		const testSparkNotifyPayload = useModel(__props, "testSparkNotifyPayload");
		const attentionTickInterval = useModel(__props, "attentionTickInterval");
		const attentionTaskWindow = useModel(__props, "attentionTaskWindow");
		const attentionRequeueDelay = useModel(__props, "attentionRequeueDelay");
		const attentionMaxAttempts = useModel(__props, "attentionMaxAttempts");
		const strategyOptions = [{
			label: "Replace",
			value: ContextUpdateStrategy.ReplaceSelf
		}, {
			label: "Append",
			value: ContextUpdateStrategy.AppendSelf
		}];
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$10, [
				createVNode(unref(section_default), {
					title: "Send",
					icon: "i-solar:plain-2-bold-duotone",
					"inner-class": "gap-3",
					expand: false
				}, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_2$10, [
						_cache[9] || (_cache[9] = createBaseVNode("div", { class: normalizeClass([
							"text-xs",
							"font-medium",
							"text-neutral-500",
							"dark:text-neutral-400"
						]) }, " Strategy ", -1)),
						createVNode(unref(select_tab_default), {
							modelValue: testStrategy.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => testStrategy.value = $event),
							size: "sm",
							options: strategyOptions
						}, null, 8, ["modelValue"]),
						createVNode(unref(field_text_area_default), {
							modelValue: testPayload.value,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => testPayload.value = $event),
							label: "Payload",
							description: "Raw text payload sent as ContextUpdate.text. JSON is allowed.",
							"input-class": ["font-mono", "min-h-32"]
						}, null, 8, ["modelValue"]),
						createBaseVNode("div", _hoisted_3$10, [createVNode(unref(button_default), {
							label: "Send context update",
							icon: "i-solar:plain-2-bold-duotone",
							size: "sm",
							onClick: _cache[2] || (_cache[2] = ($event) => emit("sendContextUpdate"))
						})])
					])]),
					_: 1
				}),
				createVNode(unref(section_default), {
					title: "Attention",
					icon: "i-solar:settings-bold-duotone",
					"inner-class": "gap-3",
					expand: false
				}, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_4$10, [
						createVNode(unref(field_input_default), {
							modelValue: attentionTickInterval.value,
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => attentionTickInterval.value = $event),
							modelModifiers: { number: true },
							label: "Tick interval (ms)",
							description: "How often the attention loop wakes up.",
							type: "number"
						}, null, 8, ["modelValue"]),
						createVNode(unref(field_input_default), {
							modelValue: attentionTaskWindow.value,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => attentionTaskWindow.value = $event),
							modelModifiers: { number: true },
							label: "Task notify window (ms)",
							description: "How far ahead tasks should be reminded.",
							type: "number"
						}, null, 8, ["modelValue"]),
						createVNode(unref(field_input_default), {
							modelValue: attentionRequeueDelay.value,
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => attentionRequeueDelay.value = $event),
							modelModifiers: { number: true },
							label: "Requeue delay (ms)",
							description: "Delay added when retries are scheduled.",
							type: "number"
						}, null, 8, ["modelValue"]),
						createVNode(unref(field_input_default), {
							modelValue: attentionMaxAttempts.value,
							"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => attentionMaxAttempts.value = $event),
							modelModifiers: { number: true },
							label: "Max attempts",
							description: "How many times to retry a spark:notify.",
							type: "number"
						}, null, 8, ["modelValue"])
					])]),
					_: 1
				}),
				createVNode(unref(section_default), {
					title: "Simulate incoming",
					icon: "i-solar:plain-2-bold-duotone",
					"inner-class": "gap-3",
					expand: false
				}, {
					default: withCtx(() => [createVNode(unref(field_text_area_default), {
						modelValue: testSparkNotifyPayload.value,
						"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => testSparkNotifyPayload.value = $event),
						label: "spark:notify",
						description: "Raw JSON payload for spark:notify. Required: headline, destinations[]. id/eventId will be auto-filled if missing.",
						"input-class": [
							"font-mono",
							"min-h-44",
							"overflow-hidden"
						]
					}, null, 8, ["modelValue"]), createBaseVNode("div", _hoisted_5$8, [createVNode(unref(button_default), {
						label: "Send spark:notify",
						icon: "i-solar:bell-bing-bold-duotone",
						size: "sm",
						onClick: _cache[8] || (_cache[8] = ($event) => emit("sendSparkNotify"))
					})])]),
					_: 1
				})
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-active-contexts.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$9 = { class: /* @__PURE__ */ normalizeClass([
	"text-xs",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_2$9 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"text-sm",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_3$9 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["grid", "gap-3"])
};
var _hoisted_4$9 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"justify-between",
	"gap-3"
]) };
var _hoisted_5$7 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"gap-2"
]) };
var _hoisted_6$6 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-full",
	"border",
	"border-neutral-300/70",
	"bg-neutral-100/80",
	"px-2",
	"py-0.5",
	"font-mono",
	"text-xs",
	"text-neutral-700",
	"dark:border-neutral-700",
	"dark:bg-neutral-900/80",
	"dark:text-neutral-200"
]) };
var _hoisted_7$6 = { class: /* @__PURE__ */ normalizeClass([
	"text-xs",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_8$6 = { class: /* @__PURE__ */ normalizeClass([
	"mt-3",
	"grid",
	"gap-2"
]) };
var _hoisted_9$6 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"gap-2",
	"text-[11px]",
	"uppercase",
	"tracking-[0.06em]",
	"text-neutral-400",
	"dark:text-neutral-500"
]) };
var _hoisted_10$4 = { key: 0 };
var _hoisted_11$4 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"whitespace-pre-wrap",
	"break-words",
	"text-xs",
	"font-mono",
	"text-neutral-800",
	"dark:text-neutral-100"
]) };
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-active-contexts.vue
var context_flow_active_contexts_default = /* @__PURE__ */ defineComponent({
	__name: "context-flow-active-contexts",
	props: {
		buckets: {},
		filterText: {},
		now: {}
	},
	setup(__props) {
		const props = __props;
		const filteredBuckets = computed(() => {
			const query = props.filterText.trim().toLowerCase();
			if (!query) return props.buckets;
			return props.buckets.filter((bucket) => {
				return [bucket.sourceKey, ...bucket.messages.map((message) => [
					message.text,
					message.contextId,
					message.id,
					message.lane,
					message.strategy
				].filter(Boolean).join(" "))].join(" ").toLowerCase().includes(query);
			});
		});
		function formatAge(timestamp) {
			if (!timestamp) return "n/a";
			const ageMs = Math.max(0, props.now - timestamp);
			if (ageMs < 1e3) return "now";
			if (ageMs < 6e4) return `${Math.floor(ageMs / 1e3)}s ago`;
			return `${Math.floor(ageMs / 6e4)}m ago`;
		}
		function isAged(timestamp) {
			if (!timestamp) return false;
			return props.now - timestamp >= 6e4;
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(section_default), {
				title: "Active Context State",
				icon: "i-solar:database-bold-duotone",
				"inner-class": "gap-3",
				expand: true
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1$9, toDisplayString(filteredBuckets.value.length) + " source bucket(s) currently retained in `chat-context`. ", 1), !filteredBuckets.value.length ? (openBlock(), createElementBlock("div", _hoisted_2$9, " No retained contexts match the current filter. ")) : (openBlock(), createElementBlock("div", _hoisted_3$9, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredBuckets.value, (bucket) => {
					return openBlock(), createElementBlock("div", {
						key: bucket.sourceKey,
						class: normalizeClass([
							"rounded-xl",
							"border",
							"border-neutral-200/70",
							"bg-white/80",
							"p-4",
							"dark:border-neutral-800/80",
							"dark:bg-neutral-950/60"
						])
					}, [createBaseVNode("div", _hoisted_4$9, [createBaseVNode("div", _hoisted_5$7, [createBaseVNode("span", _hoisted_6$6, toDisplayString(bucket.sourceKey), 1), createBaseVNode("span", _hoisted_7$6, toDisplayString(bucket.entryCount) + " entr" + toDisplayString(bucket.entryCount === 1 ? "y" : "ies"), 1)]), createBaseVNode("span", { class: normalizeClass(["text-xs", isAged(bucket.latestCreatedAt) ? "text-orange-600 dark:text-orange-300" : "text-neutral-500 dark:text-neutral-400"]) }, " Latest " + toDisplayString(formatAge(bucket.latestCreatedAt)), 3)]), createBaseVNode("div", _hoisted_8$6, [(openBlock(true), createElementBlock(Fragment, null, renderList(bucket.messages, (message) => {
						return openBlock(), createElementBlock("div", {
							key: message.id,
							class: normalizeClass([
								"rounded-lg",
								"bg-neutral-50/90",
								"p-3",
								"dark:bg-neutral-900/70"
							])
						}, [createBaseVNode("div", _hoisted_9$6, [
							createBaseVNode("span", null, toDisplayString(message.strategy), 1),
							message.lane ? (openBlock(), createElementBlock("span", _hoisted_10$4, toDisplayString(message.lane), 1)) : createCommentVNode("", true),
							createBaseVNode("span", null, toDisplayString(message.contextId), 1)
						]), createBaseVNode("pre", _hoisted_11$4, toDisplayString(message.text), 1)]);
					}), 128))])]);
				}), 128))]))]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-filters.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$8 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-6",
	"rounded-xl",
	"bg-neutral-50",
	"p-4",
	"dark:bg-[rgba(0,0,0,0.3)]",
	"h-fit"
]) };
var _hoisted_2$8 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-3"
]) };
var _hoisted_3$8 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2",
	"w-full"
]) };
var _hoisted_4$8 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2",
	"w-full"
]) };
var _hoisted_5$6 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"gap-2"
]) };
var _hoisted_6$5 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2",
	"w-full"
]) };
var _hoisted_7$5 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"gap-2"
]) };
var _hoisted_8$5 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2",
	"w-full"
]) };
var _hoisted_9$5 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-end",
	"justify-end",
	"w-full"
]) };
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-filters.vue
var context_flow_filters_default = /* @__PURE__ */ defineComponent({
	__name: "context-flow-filters",
	props: {
		"directionFilter": { required: true },
		"directionFilterModifiers": {},
		"showIncoming": {
			type: Boolean,
			required: true
		},
		"showIncomingModifiers": {},
		"showOutgoing": {
			type: Boolean,
			required: true
		},
		"showOutgoingModifiers": {},
		"showServer": {
			type: Boolean,
			required: true
		},
		"showServerModifiers": {},
		"showBroadcast": {
			type: Boolean,
			required: true
		},
		"showBroadcastModifiers": {},
		"showChat": {
			type: Boolean,
			required: true
		},
		"showChatModifiers": {},
		"showDevtools": {
			type: Boolean,
			required: true
		},
		"showDevtoolsModifiers": {},
		"maxEntries": { required: true },
		"maxEntriesModifiers": {}
	},
	emits: /* @__PURE__ */ mergeModels(["clear"], [
		"update:directionFilter",
		"update:showIncoming",
		"update:showOutgoing",
		"update:showServer",
		"update:showBroadcast",
		"update:showChat",
		"update:showDevtools",
		"update:maxEntries"
	]),
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const directionFilter = useModel(__props, "directionFilter");
		const showIncoming = useModel(__props, "showIncoming");
		const showOutgoing = useModel(__props, "showOutgoing");
		const showServer = useModel(__props, "showServer");
		const showBroadcast = useModel(__props, "showBroadcast");
		const showChat = useModel(__props, "showChat");
		const showDevtools = useModel(__props, "showDevtools");
		const maxEntries = useModel(__props, "maxEntries");
		const directionOptions = [
			{
				label: "All",
				value: "all"
			},
			{
				label: "Incoming",
				value: "incoming"
			},
			{
				label: "Outgoing",
				value: "outgoing"
			}
		];
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$8, [_cache[12] || (_cache[12] = createBaseVNode("div", { class: normalizeClass([
				"flex",
				"items-center",
				"gap-2",
				"text-sm",
				"font-semibold",
				"text-neutral-600",
				"dark:text-neutral-300"
			]) }, [createBaseVNode("div", { class: normalizeClass(["size-5", "i-solar:filter-bold-duotone"]) }), createTextVNode(" Filters ")], -1)), createBaseVNode("div", _hoisted_2$8, [
				createBaseVNode("div", _hoisted_3$8, [_cache[9] || (_cache[9] = createBaseVNode("div", { class: normalizeClass([
					"text-xs",
					"font-medium",
					"text-neutral-500",
					"dark:text-neutral-400"
				]) }, " Direction ", -1)), createVNode(unref(select_tab_default), {
					modelValue: directionFilter.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => directionFilter.value = $event),
					size: "sm",
					options: directionOptions
				}, null, 8, ["modelValue"])]),
				createBaseVNode("div", _hoisted_4$8, [_cache[10] || (_cache[10] = createBaseVNode("div", { class: normalizeClass([
					"text-xs",
					"font-medium",
					"text-neutral-500",
					"dark:text-neutral-400"
				]) }, " Visibility ", -1)), createBaseVNode("div", _hoisted_5$6, [createVNode(unref(field_checkbox_default), {
					modelValue: showIncoming.value,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => showIncoming.value = $event),
					label: "Show incoming"
				}, null, 8, ["modelValue"]), createVNode(unref(field_checkbox_default), {
					modelValue: showOutgoing.value,
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => showOutgoing.value = $event),
					label: "Show outgoing"
				}, null, 8, ["modelValue"])])]),
				createBaseVNode("div", _hoisted_6$5, [_cache[11] || (_cache[11] = createBaseVNode("div", { class: normalizeClass([
					"text-xs",
					"font-medium",
					"text-neutral-500",
					"dark:text-neutral-400"
				]) }, " Channels ", -1)), createBaseVNode("div", _hoisted_7$5, [
					createVNode(unref(field_checkbox_default), {
						modelValue: showServer.value,
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => showServer.value = $event),
						label: "Server"
					}, null, 8, ["modelValue"]),
					createVNode(unref(field_checkbox_default), {
						modelValue: showBroadcast.value,
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => showBroadcast.value = $event),
						label: "Broadcast"
					}, null, 8, ["modelValue"]),
					createVNode(unref(field_checkbox_default), {
						modelValue: showChat.value,
						"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => showChat.value = $event),
						label: "Chat"
					}, null, 8, ["modelValue"]),
					createVNode(unref(field_checkbox_default), {
						modelValue: showDevtools.value,
						"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => showDevtools.value = $event),
						label: "Devtools"
					}, null, 8, ["modelValue"])
				])]),
				createBaseVNode("div", _hoisted_8$5, [createVNode(unref(field_input_default), {
					modelValue: maxEntries.value,
					"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => maxEntries.value = $event),
					label: "Max entries",
					description: "50-1000 (default 200)",
					type: "number"
				}, null, 8, ["modelValue"])]),
				createBaseVNode("div", _hoisted_9$5, [createVNode(unref(button_default), {
					label: "Clear",
					icon: "i-solar:trash-bin-trash-bold-duotone",
					size: "sm",
					onClick: _cache[8] || (_cache[8] = ($event) => emit("clear"))
				})])
			])]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-lifecycle.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$7 = { class: /* @__PURE__ */ normalizeClass([
	"text-xs",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_2$7 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"text-sm",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_3$7 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["grid", "gap-3"])
};
var _hoisted_4$7 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"justify-between",
	"gap-2"
]) };
var _hoisted_5$5 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"gap-2"
]) };
var _hoisted_6$4 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-full",
	"bg-neutral-400/15",
	"px-2",
	"py-0.5",
	"text-xs",
	"text-neutral-600",
	"dark:text-neutral-300"
]) };
var _hoisted_7$4 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"font-mono",
		"text-xs",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_8$4 = { class: /* @__PURE__ */ normalizeClass([
	"text-xs",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_9$4 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"grid",
	"gap-1",
	"text-xs",
	"text-neutral-600",
	"dark:text-neutral-300"
]) };
var _hoisted_10$3 = { key: 0 };
var _hoisted_11$3 = { key: 1 };
var _hoisted_12$3 = { key: 2 };
var _hoisted_13$3 = { key: 3 };
var _hoisted_14$3 = { key: 4 };
var _hoisted_15$3 = { class: /* @__PURE__ */ normalizeClass(["mt-3"]) };
var _hoisted_16$3 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"max-h-72",
	"overflow-auto",
	"rounded-lg",
	"bg-neutral-900/90",
	"p-3",
	"text-xs",
	"text-neutral-100"
]) };
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-lifecycle.vue
var context_flow_lifecycle_default = /* @__PURE__ */ defineComponent({
	__name: "context-flow-lifecycle",
	props: {
		records: {},
		filterText: {}
	},
	setup(__props) {
		const props = __props;
		const filteredRecords = computed(() => {
			const query = props.filterText.trim().toLowerCase();
			if (!query) return props.records;
			return props.records.filter((record) => {
				return [
					record.phase,
					record.channel,
					record.sourceKey,
					record.sessionId,
					record.strategy,
					record.lane,
					record.contextId,
					record.eventId,
					record.mutation,
					record.textPreview,
					record.sourceLabel,
					(() => {
						try {
							return JSON.stringify(record.details);
						} catch {
							return "";
						}
					})()
				].filter(Boolean).join(" ").toLowerCase().includes(query);
			});
		});
		function phaseBadgeClass(phase) {
			switch (phase) {
				case "server-received": return [
					"bg-orange-500/15",
					"text-orange-600",
					"dark:text-orange-300"
				];
				case "broadcast-received":
				case "broadcast-posted": return [
					"bg-violet-500/15",
					"text-violet-600",
					"dark:text-violet-300"
				];
				case "before-compose":
				case "prompt-context-built":
				case "after-compose": return [
					"bg-lime-500/15",
					"text-lime-600",
					"dark:text-lime-300"
				];
				default: return [
					"bg-sky-500/15",
					"text-sky-600",
					"dark:text-sky-300"
				];
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(section_default), {
				title: "Context Lifecycle",
				icon: "i-solar:history-bold-duotone",
				"inner-class": "gap-3",
				expand: false
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1$7, toDisplayString(filteredRecords.value.length) + " lifecycle record(s). ", 1), !filteredRecords.value.length ? (openBlock(), createElementBlock("div", _hoisted_2$7, " No lifecycle record matches the current filter. ")) : (openBlock(), createElementBlock("div", _hoisted_3$7, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredRecords.value, (record) => {
					return openBlock(), createElementBlock("div", {
						key: record.id,
						class: normalizeClass([
							"rounded-xl",
							"border",
							"border-neutral-200/70",
							"bg-white/80",
							"p-4",
							"dark:border-neutral-800/80",
							"dark:bg-neutral-950/60"
						])
					}, [
						createBaseVNode("div", _hoisted_4$7, [createBaseVNode("div", _hoisted_5$5, [
							createBaseVNode("span", { class: normalizeClass([
								"rounded-full",
								"px-2",
								"py-0.5",
								"text-xs",
								...phaseBadgeClass(record.phase)
							]) }, toDisplayString(record.phase), 3),
							createBaseVNode("span", _hoisted_6$4, toDisplayString(record.channel), 1),
							record.sourceKey ? (openBlock(), createElementBlock("span", _hoisted_7$4, toDisplayString(record.sourceKey), 1)) : createCommentVNode("", true)
						]), createBaseVNode("span", _hoisted_8$4, toDisplayString(new Date(record.timestamp).toLocaleTimeString()), 1)]),
						createBaseVNode("div", _hoisted_9$4, [
							record.textPreview ? (openBlock(), createElementBlock("div", _hoisted_10$3, toDisplayString(record.textPreview), 1)) : createCommentVNode("", true),
							record.contextId ? (openBlock(), createElementBlock("div", _hoisted_11$3, " contextId=" + toDisplayString(record.contextId), 1)) : createCommentVNode("", true),
							record.mutation ? (openBlock(), createElementBlock("div", _hoisted_12$3, " mutation=" + toDisplayString(record.mutation), 1)) : createCommentVNode("", true),
							record.sessionId ? (openBlock(), createElementBlock("div", _hoisted_13$3, " session=" + toDisplayString(record.sessionId), 1)) : createCommentVNode("", true),
							record.sourceLabel ? (openBlock(), createElementBlock("div", _hoisted_14$3, " source=" + toDisplayString(record.sourceLabel), 1)) : createCommentVNode("", true)
						]),
						createBaseVNode("details", _hoisted_15$3, [_cache[0] || (_cache[0] = createBaseVNode("summary", { class: normalizeClass([
							"cursor-pointer",
							"text-xs",
							"text-neutral-500",
							"dark:text-neutral-400"
						]) }, " Details ", -1)), createBaseVNode("pre", _hoisted_16$3, toDisplayString(JSON.stringify(record, null, 2)), 1)])
					]);
				}), 128))]))]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-prompt-projection.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$6 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"mt-2",
		"text-sm",
		"text-neutral-700",
		"dark:text-neutral-200"
	])
};
var _hoisted_2$6 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"mt-2",
		"text-sm",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_3$6 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"gap-3",
	"xl:grid-cols-2"
]) };
var _hoisted_4$6 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"border",
	"border-neutral-200/70",
	"bg-white/80",
	"p-4",
	"dark:border-neutral-800/80",
	"dark:bg-neutral-950/60"
]) };
var _hoisted_5$4 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"mt-3",
		"max-h-80",
		"overflow-auto",
		"whitespace-pre-wrap",
		"break-words",
		"rounded-lg",
		"bg-neutral-900/90",
		"p-3",
		"text-xs",
		"font-mono",
		"text-neutral-100"
	])
};
var _hoisted_6$3 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"mt-3",
		"text-sm",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_7$3 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"border",
	"border-neutral-200/70",
	"bg-white/80",
	"p-4",
	"dark:border-neutral-800/80",
	"dark:bg-neutral-950/60"
]) };
var _hoisted_8$3 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"justify-between",
	"gap-2"
]) };
var _hoisted_9$3 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"text-xs",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_10$2 = { class: /* @__PURE__ */ normalizeClass([
	"mt-3",
	"text-xs",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_11$2 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"mt-3",
		"max-h-80",
		"overflow-auto",
		"whitespace-pre-wrap",
		"break-words",
		"rounded-lg",
		"bg-neutral-900/90",
		"p-3",
		"text-xs",
		"font-mono",
		"text-neutral-100"
	])
};
var _hoisted_12$2 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"mt-3",
		"text-sm",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_13$2 = { class: /* @__PURE__ */ normalizeClass(["mt-3"]) };
var _hoisted_14$2 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"max-h-72",
	"overflow-auto",
	"rounded-lg",
	"bg-neutral-900/90",
	"p-3",
	"text-xs",
	"text-neutral-100"
]) };
var _hoisted_15$2 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"mt-3",
		"text-sm",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_16$2 = {
	key: 2,
	class: /* @__PURE__ */ normalizeClass([
		"mt-3",
		"text-sm",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-prompt-projection.vue
var context_flow_prompt_projection_default = /* @__PURE__ */ defineComponent({
	__name: "context-flow-prompt-projection",
	props: {
		currentPromptText: {},
		currentSourceCount: {},
		lastProjection: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(section_default), {
				title: "Next Prompt Projection",
				icon: "i-solar:document-text-bold-duotone",
				"inner-class": "gap-3",
				expand: true
			}, {
				default: withCtx(() => [createBaseVNode("div", { class: normalizeClass([
					"rounded-xl",
					"border",
					__props.currentPromptText ? "border-emerald-200/80 bg-emerald-50/80 dark:border-emerald-900/80 dark:bg-emerald-950/30" : "border-neutral-200/70 bg-white/70 dark:border-neutral-800/80 dark:bg-neutral-950/40",
					"p-4"
				]) }, [createBaseVNode("div", { class: normalizeClass([
					"text-xs",
					"font-medium",
					"uppercase",
					"tracking-[0.08em]",
					__props.currentPromptText ? "text-emerald-600 dark:text-emerald-400" : "text-neutral-400 dark:text-neutral-500"
				]) }, " Prompt Readiness ", 2), __props.currentPromptText ? (openBlock(), createElementBlock("div", _hoisted_1$6, toDisplayString(__props.currentSourceCount) + " retained source bucket" + toDisplayString(__props.currentSourceCount === 1 ? "" : "s") + " are ready for the next compose in this runtime. `Last Actual Compose` stays empty until a real send starts. ", 1)) : (openBlock(), createElementBlock("div", _hoisted_2$6, " No retained contexts are ready to inject right now. "))], 2), createBaseVNode("div", _hoisted_3$6, [createBaseVNode("div", _hoisted_4$6, [
					_cache[0] || (_cache[0] = createBaseVNode("div", { class: normalizeClass([
						"text-xs",
						"font-medium",
						"uppercase",
						"tracking-[0.08em]",
						"text-neutral-400",
						"dark:text-neutral-500"
					]) }, " Current Derived Prompt Block ", -1)),
					_cache[1] || (_cache[1] = createBaseVNode("div", { class: normalizeClass([
						"mt-2",
						"text-xs",
						"text-neutral-500",
						"dark:text-neutral-400"
					]) }, " Built directly from the current `chat-context` snapshot. This does not require a compose to have started yet. ", -1)),
					__props.currentPromptText ? (openBlock(), createElementBlock("pre", _hoisted_5$4, toDisplayString(__props.currentPromptText), 1)) : (openBlock(), createElementBlock("div", _hoisted_6$3, " No retained contexts to inject right now. "))
				]), createBaseVNode("div", _hoisted_7$3, [
					createBaseVNode("div", _hoisted_8$3, [_cache[2] || (_cache[2] = createBaseVNode("div", { class: normalizeClass([
						"text-xs",
						"font-medium",
						"uppercase",
						"tracking-[0.08em]",
						"text-neutral-400",
						"dark:text-neutral-500"
					]) }, " Last Actual Compose ", -1)), __props.lastProjection ? (openBlock(), createElementBlock("span", _hoisted_9$3, toDisplayString(new Date(__props.lastProjection.capturedAt).toLocaleTimeString()) + " · " + toDisplayString(__props.lastProjection.sessionId), 1)) : createCommentVNode("", true)]),
					_cache[4] || (_cache[4] = createBaseVNode("div", { class: normalizeClass([
						"mt-2",
						"text-xs",
						"text-neutral-500",
						"dark:text-neutral-400"
					]) }, " Captured only after the chat orchestrator begins a real compose/send flow. ", -1)),
					__props.lastProjection ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
						createBaseVNode("div", _hoisted_10$2, " Message: " + toDisplayString(__props.lastProjection.message), 1),
						__props.lastProjection.promptText ? (openBlock(), createElementBlock("pre", _hoisted_11$2, toDisplayString(__props.lastProjection.promptText), 1)) : (openBlock(), createElementBlock("div", _hoisted_12$2, " The last compose had no injected context block. ")),
						createBaseVNode("details", _hoisted_13$2, [_cache[3] || (_cache[3] = createBaseVNode("summary", { class: normalizeClass([
							"cursor-pointer",
							"text-xs",
							"text-neutral-500",
							"dark:text-neutral-400"
						]) }, " Details ", -1)), createBaseVNode("pre", _hoisted_14$2, toDisplayString(JSON.stringify(__props.lastProjection, null, 2)), 1)])
					], 64)) : __props.currentPromptText ? (openBlock(), createElementBlock("div", _hoisted_15$2, " Retained context is ready, but no real compose has started in this runtime yet. ")) : (openBlock(), createElementBlock("div", _hoisted_16$2, " No compose snapshot recorded yet, and there is no retained context ready to inject. "))
				])])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-runtime.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$5 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"gap-3",
	"sm:grid-cols-2",
	"xl:grid-cols-4"
]) };
var _hoisted_2$5 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-white/80",
	"p-4",
	"dark:bg-neutral-950/60"
]) };
var _hoisted_3$5 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-white/80",
	"p-4",
	"dark:bg-neutral-950/60"
]) };
var _hoisted_4$5 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"text-sm",
	"font-semibold",
	"text-neutral-800",
	"dark:text-neutral-100"
]) };
var _hoisted_5$3 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-white/80",
	"p-4",
	"dark:bg-neutral-950/60"
]) };
var _hoisted_6$2 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"text-sm",
	"font-semibold",
	"text-neutral-800",
	"dark:text-neutral-100"
]) };
var _hoisted_7$2 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-white/80",
	"p-4",
	"dark:bg-neutral-950/60"
]) };
var _hoisted_8$2 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"truncate",
	"font-mono",
	"text-sm",
	"text-neutral-800",
	"dark:text-neutral-100"
]) };
var _hoisted_9$2 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"gap-3",
	"xl:grid-cols-2"
]) };
var _hoisted_10$1 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-white/80",
	"p-4",
	"dark:bg-neutral-950/60"
]) };
var _hoisted_11$1 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"grid",
	"gap-2",
	"text-sm",
	"text-neutral-700",
	"dark:text-neutral-200"
]) };
var _hoisted_12$1 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-white/80",
	"p-4",
	"dark:bg-neutral-950/60"
]) };
var _hoisted_13$1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"mt-2",
		"grid",
		"gap-2"
	])
};
var _hoisted_14$1 = { class: /* @__PURE__ */ normalizeClass([
	"font-mono",
	"text-xs",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_15$1 = { class: /* @__PURE__ */ normalizeClass([
	"mt-1",
	"text-xs",
	"text-neutral-800",
	"dark:text-neutral-100"
]) };
var _hoisted_16$1 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"mt-2",
		"text-sm",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-runtime.vue
var context_flow_runtime_default = /* @__PURE__ */ defineComponent({
	__name: "context-flow-runtime",
	props: {
		connected: { type: Boolean },
		pendingSendCount: {},
		pendingQueuedSendCount: {},
		pendingQueuedSends: {},
		activeSessionId: {},
		lastBroadcastPostedAt: {},
		lastBroadcastReceivedAt: {},
		now: {}
	},
	setup(__props) {
		function formatAge(now, timestamp) {
			if (!timestamp) return "never";
			const ageMs = Math.max(0, now - timestamp);
			if (ageMs < 1e3) return "now";
			if (ageMs < 6e4) return `${Math.floor(ageMs / 1e3)}s ago`;
			return `${Math.floor(ageMs / 6e4)}m ago`;
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(section_default), {
				title: "Runtime Coordination",
				icon: "i-solar:radar-2-bold-duotone",
				"inner-class": "gap-3",
				expand: false
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1$5, [
					createBaseVNode("div", _hoisted_2$5, [_cache[0] || (_cache[0] = createBaseVNode("div", { class: normalizeClass([
						"text-[11px]",
						"uppercase",
						"tracking-[0.08em]",
						"text-neutral-400",
						"dark:text-neutral-500"
					]) }, " WebSocket ", -1)), createBaseVNode("div", { class: normalizeClass([
						"mt-2",
						__props.connected ? "text-emerald-600 dark:text-emerald-300" : "text-rose-600 dark:text-rose-300",
						"text-sm",
						"font-semibold"
					]) }, toDisplayString(__props.connected ? "connected" : "disconnected"), 3)]),
					createBaseVNode("div", _hoisted_3$5, [_cache[1] || (_cache[1] = createBaseVNode("div", { class: normalizeClass([
						"text-[11px]",
						"uppercase",
						"tracking-[0.08em]",
						"text-neutral-400",
						"dark:text-neutral-500"
					]) }, " Unsent Buffer ", -1)), createBaseVNode("div", _hoisted_4$5, toDisplayString(__props.pendingSendCount), 1)]),
					createBaseVNode("div", _hoisted_5$3, [_cache[2] || (_cache[2] = createBaseVNode("div", { class: normalizeClass([
						"text-[11px]",
						"uppercase",
						"tracking-[0.08em]",
						"text-neutral-400",
						"dark:text-neutral-500"
					]) }, " Queued Sends ", -1)), createBaseVNode("div", _hoisted_6$2, toDisplayString(__props.pendingQueuedSendCount), 1)]),
					createBaseVNode("div", _hoisted_7$2, [_cache[3] || (_cache[3] = createBaseVNode("div", { class: normalizeClass([
						"text-[11px]",
						"uppercase",
						"tracking-[0.08em]",
						"text-neutral-400",
						"dark:text-neutral-500"
					]) }, " Active Session ", -1)), createBaseVNode("div", _hoisted_8$2, toDisplayString(__props.activeSessionId), 1)])
				]), createBaseVNode("div", _hoisted_9$2, [createBaseVNode("div", _hoisted_10$1, [_cache[4] || (_cache[4] = createBaseVNode("div", { class: normalizeClass([
					"text-[11px]",
					"uppercase",
					"tracking-[0.08em]",
					"text-neutral-400",
					"dark:text-neutral-500"
				]) }, " Broadcast Activity ", -1)), createBaseVNode("div", _hoisted_11$1, [createBaseVNode("div", null, "Posted: " + toDisplayString(formatAge(__props.now, __props.lastBroadcastPostedAt)), 1), createBaseVNode("div", null, "Received: " + toDisplayString(formatAge(__props.now, __props.lastBroadcastReceivedAt)), 1)])]), createBaseVNode("div", _hoisted_12$1, [_cache[5] || (_cache[5] = createBaseVNode("div", { class: normalizeClass([
					"text-[11px]",
					"uppercase",
					"tracking-[0.08em]",
					"text-neutral-400",
					"dark:text-neutral-500"
				]) }, " Pending Queue Snapshot ", -1)), __props.pendingQueuedSends.length ? (openBlock(), createElementBlock("div", _hoisted_13$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.pendingQueuedSends, (queued) => {
					return openBlock(), createElementBlock("div", {
						key: `${queued.sessionId}-${queued.generation}-${queued.messagePreview}`,
						class: normalizeClass([
							"rounded-lg",
							"bg-neutral-50/90",
							"p-3",
							"dark:bg-neutral-900/70"
						])
					}, [createBaseVNode("div", _hoisted_14$1, toDisplayString(queued.sessionId) + " · gen " + toDisplayString(queued.generation) + " · " + toDisplayString(queued.inputType ?? "manual"), 1), createBaseVNode("div", _hoisted_15$1, toDisplayString(queued.messagePreview || "(empty)"), 1)]);
				}), 128))])) : (openBlock(), createElementBlock("div", _hoisted_16$1, " No queued sends. "))])])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/composables/use-context-flow-formatters.ts
var previewMaxLength = 420;
function truncateText(value, limit = 160) {
	if (value.length <= limit) return value;
	return `${value.slice(0, limit)}...`;
}
function formatDestinations(destinations) {
	if (!destinations) return "";
	if (Array.isArray(destinations)) return destinations.join(", ");
	if (typeof destinations === "string") return destinations;
	try {
		return JSON.stringify(destinations);
	} catch {
		return String(destinations);
	}
}
function getPayloadData(entry) {
	const payload = entry.payload;
	if (!payload) return void 0;
	return payload.data ?? payload;
}
function getEventSource(entry) {
	const payload = entry.payload;
	if (!payload) return void 0;
	return payload.source;
}
function summarizeContextUpdate(update) {
	const summaryParts = [];
	if (update.text) summaryParts.push(`text="${truncateText(update.text, 120)}"`);
	if (update.content !== void 0) {
		const contentText = typeof update.content === "string" ? update.content : (() => {
			try {
				return JSON.stringify(update.content);
			} catch {
				return "[unserializable]";
			}
		})();
		summaryParts.push(`content="${truncateText(contentText, 120)}"`);
	}
	if (update.destinations !== void 0) summaryParts.push(`destinations="${truncateText(formatDestinations(update.destinations), 120)}"`);
	return summaryParts.join(" ");
}
function toPreviewValue(value) {
	if (value === void 0 || value === null) return "";
	if (typeof value === "string") return value;
	try {
		return JSON.stringify(value, null, 2);
	} catch {
		return String(value);
	}
}
function formatPreviewValue(value) {
	const text = toPreviewValue(value);
	if (!text) return "";
	return truncateText(text, previewMaxLength);
}
function getContextUpdatePreview(entry) {
	const candidate = getPayloadData(entry);
	if (!candidate || candidate.text === void 0 && candidate.content === void 0 && candidate.destinations === void 0) return null;
	return {
		text: candidate.text,
		content: candidate.content,
		destinations: candidate.destinations
	};
}
function buildPreviewItems(entry) {
	const items = [];
	const contextPreview = getContextUpdatePreview(entry);
	if (contextPreview) {
		if (contextPreview.text) items.push({
			label: "Text",
			value: formatPreviewValue(contextPreview.text)
		});
		if (contextPreview.content !== void 0) items.push({
			label: "Content",
			value: formatPreviewValue(contextPreview.content)
		});
		if (contextPreview.destinations !== void 0) items.push({
			label: "Destinations",
			value: formatPreviewValue(formatDestinations(contextPreview.destinations))
		});
		return items;
	}
	const payload = getPayloadData(entry);
	if (payload?.destinations !== void 0) items.push({
		label: "Destinations",
		value: formatPreviewValue(formatDestinations(payload.destinations))
	});
	if (entry.type.startsWith("spark:")) {
		if (payload?.headline) items.push({
			label: "Headline",
			value: formatPreviewValue(payload.headline)
		});
		if (payload?.state) items.push({
			label: "State",
			value: formatPreviewValue(payload.state)
		});
		if (payload?.intent) items.push({
			label: "Intent",
			value: formatPreviewValue(payload.intent)
		});
	}
	if (payload?.messageText) items.push({
		label: "Message",
		value: formatPreviewValue(payload.messageText)
	});
	else if (payload?.literal) items.push({
		label: "Token",
		value: formatPreviewValue(payload.literal)
	});
	else if (payload?.special) items.push({
		label: "Token",
		value: formatPreviewValue(payload.special)
	});
	else if (payload?.message) items.push({
		label: "Message",
		value: formatPreviewValue(payload.message)
	});
	else if (payload?.name && entry.type === "module:announce") items.push({
		label: "Module",
		value: formatPreviewValue(payload.name)
	});
	else if (payload?.text) items.push({
		label: "Text",
		value: formatPreviewValue(payload.text)
	});
	else if (payload?.transcription) items.push({
		label: "Transcription",
		value: formatPreviewValue(payload.transcription)
	});
	else if (entry.summary) items.push({
		label: "Summary",
		value: formatPreviewValue(entry.summary)
	});
	return items;
}
function buildSparkCommandPreview(command) {
	const items = [];
	if (command.intent) items.push({
		label: "Intent",
		value: formatPreviewValue(command.intent)
	});
	if (command.priority) items.push({
		label: "Priority",
		value: formatPreviewValue(command.priority)
	});
	if (command.interrupt !== void 0) items.push({
		label: "Interrupt",
		value: formatPreviewValue(command.interrupt)
	});
	if (command.destinations?.length) items.push({
		label: "Destinations",
		value: formatPreviewValue(formatDestinations(command.destinations))
	});
	if (command.ack) items.push({
		label: "Ack",
		value: formatPreviewValue(command.ack)
	});
	if (command.guidance !== void 0) items.push({
		label: "Guidance",
		value: formatPreviewValue(command.guidance)
	});
	if (command.contexts !== void 0) items.push({
		label: "Contexts",
		value: formatPreviewValue(command.contexts)
	});
	return items;
}
function formatTimestamp(value) {
	return new Date(value).toLocaleTimeString("en-US", { hour12: false });
}
function formatPayload(payload) {
	if (payload === void 0) return "-";
	if (typeof payload === "string") return payload;
	try {
		return JSON.stringify(payload, null, 2);
	} catch {
		return String(payload);
	}
}
function useContextFlowFormatters() {
	return {
		buildPreviewItems,
		buildSparkCommandPreview,
		formatDestinations,
		formatPayload,
		formatTimestamp,
		getEventSource,
		getPayloadData,
		summarizeContextUpdate,
		truncateText
	};
}
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-preview.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$4 = { class: /* @__PURE__ */ normalizeClass([
	"mt-3",
	"grid",
	"gap-2"
]) };
var _hoisted_2$4 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"grid",
		"gap-2",
		"sm:grid-cols-2"
	])
};
var _hoisted_3$4 = { class: /* @__PURE__ */ normalizeClass([
	"text-[11px]",
	"uppercase",
	"tracking-[0.06em]",
	"text-neutral-400",
	"dark:text-neutral-500"
]) };
var _hoisted_4$4 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"max-h-40",
	"overflow-auto",
	"whitespace-pre-wrap",
	"break-words",
	"text-xs",
	"font-mono",
	"text-neutral-800",
	"dark:text-neutral-100"
]) };
var _hoisted_5$2 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"text-xs",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-preview.vue
var context_flow_preview_default = /* @__PURE__ */ defineComponent({
	__name: "context-flow-preview",
	props: { entry: {} },
	setup(__props) {
		const { buildPreviewItems } = useContextFlowFormatters();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$4, [_cache[0] || (_cache[0] = createBaseVNode("div", { class: normalizeClass([
				"text-[11px]",
				"uppercase",
				"tracking-[0.08em]",
				"text-neutral-400",
				"dark:text-neutral-500"
			]) }, " Preview ", -1)), unref(buildPreviewItems)(__props.entry).length ? (openBlock(), createElementBlock("div", _hoisted_2$4, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(buildPreviewItems)(__props.entry), (item) => {
				return openBlock(), createElementBlock("div", {
					key: `${__props.entry.id}-${item.label}`,
					class: normalizeClass([
						"rounded-lg",
						"bg-white/80",
						"p-3",
						"dark:bg-neutral-900/70"
					])
				}, [createBaseVNode("div", _hoisted_3$4, toDisplayString(item.label), 1), createBaseVNode("pre", _hoisted_4$4, "" + toDisplayString(item.value || "-") + "\n        ", 1)]);
			}), 128))])) : (openBlock(), createElementBlock("div", _hoisted_5$2, " No preview available. "))]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-spark-notify.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$3 = { class: /* @__PURE__ */ normalizeClass([
	"mt-3",
	"rounded-lg",
	"bg-white/80",
	"p-3",
	"text-xs",
	"dark:bg-neutral-900/70",
	"grid",
	"gap-3"
]) };
var _hoisted_2$3 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["grid", "gap-3"])
};
var _hoisted_3$3 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between",
	"gap-2"
]) };
var _hoisted_4$3 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"gap-2",
	"text-neutral-700",
	"dark:text-neutral-200"
]) };
var _hoisted_5$1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"size-3.5",
		"i-svg-spinners:ring-resize",
		"animate-spin"
	])
};
var _hoisted_6$1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"text-[11px]",
		"text-neutral-400",
		"dark:text-neutral-500"
	])
};
var _hoisted_7$1 = { class: /* @__PURE__ */ normalizeClass([
	"text-[11px]",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_8$1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"rounded-md",
		"border",
		"border-rose-500/40",
		"bg-rose-500/10",
		"px-2",
		"py-1.5",
		"text-rose-600",
		"dark:text-rose-300"
	])
};
var _hoisted_9$1 = { class: /* @__PURE__ */ normalizeClass(["grid", "gap-2"]) };
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass([
	"max-h-40",
	"overflow-auto",
	"whitespace-pre-wrap",
	"break-words",
	"text-xs",
	"font-mono",
	"text-neutral-800",
	"dark:text-neutral-100"
]) };
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass(["grid", "gap-2"]) };
var _hoisted_12 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["grid", "gap-2"])
};
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass([
	"text-xs",
	"font-semibold",
	"text-neutral-700",
	"dark:text-neutral-200"
]) };
var _hoisted_14 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"grid",
		"gap-2",
		"sm:grid-cols-2"
	])
};
var _hoisted_15 = { class: /* @__PURE__ */ normalizeClass([
	"text-[11px]",
	"uppercase",
	"tracking-[0.06em]",
	"text-neutral-400",
	"dark:text-neutral-500"
]) };
var _hoisted_16 = { class: /* @__PURE__ */ normalizeClass([
	"mt-1.5",
	"max-h-32",
	"overflow-auto",
	"whitespace-pre-wrap",
	"break-words",
	"text-xs",
	"font-mono",
	"text-neutral-800",
	"dark:text-neutral-100"
]) };
var _hoisted_17 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"text-xs",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_18 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"text-xs",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_19 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"text-xs",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-spark-notify.vue
var context_flow_spark_notify_default = /* @__PURE__ */ defineComponent({
	__name: "context-flow-spark-notify",
	props: {
		entryId: {},
		state: {}
	},
	setup(__props) {
		const { buildSparkCommandPreview } = useContextFlowFormatters();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$3, [__props.state ? (openBlock(), createElementBlock("div", _hoisted_2$3, [
				createBaseVNode("div", _hoisted_3$3, [createBaseVNode("div", _hoisted_4$3, [__props.state.handling ? (openBlock(), createElementBlock("span", _hoisted_5$1)) : createCommentVNode("", true), createBaseVNode("span", null, toDisplayString(__props.state.handling ? "Handling spark:notify..." : "spark:notify handled"), 1)]), __props.state.endedAt ? (openBlock(), createElementBlock("span", _hoisted_6$1, toDisplayString(Math.max(0, (__props.state.endedAt ?? 0) - (__props.state.startedAt ?? 0))) + "ms ", 1)) : createCommentVNode("", true)]),
				createBaseVNode("div", _hoisted_7$1, " eventId: " + toDisplayString(__props.state.eventId) + " · sparkId: " + toDisplayString(__props.state.sparkId ?? "-"), 1),
				__props.state.error ? (openBlock(), createElementBlock("div", _hoisted_8$1, toDisplayString(__props.state.error), 1)) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_9$1, [_cache[0] || (_cache[0] = createBaseVNode("div", { class: normalizeClass([
					"text-[11px]",
					"uppercase",
					"tracking-[0.06em]",
					"text-neutral-400",
					"dark:text-neutral-500"
				]) }, " Output text ", -1)), createBaseVNode("pre", _hoisted_10, "" + toDisplayString(__props.state.reaction || "-") + "\n        ", 1)]),
				createBaseVNode("div", _hoisted_11, [_cache[1] || (_cache[1] = createBaseVNode("div", { class: normalizeClass([
					"text-[11px]",
					"uppercase",
					"tracking-[0.06em]",
					"text-neutral-400",
					"dark:text-neutral-500"
				]) }, " Commands ", -1)), __props.state.commands.length ? (openBlock(), createElementBlock("div", _hoisted_12, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.state.commands, (command, index) => {
					return openBlock(), createElementBlock("div", {
						key: command.commandId ?? `${__props.entryId}-${index}`,
						class: normalizeClass([
							"rounded-lg",
							"border",
							"border-neutral-200/70",
							"bg-white/80",
							"p-3",
							"dark:border-neutral-800/80",
							"dark:bg-neutral-950/60",
							"grid",
							"gap-2"
						])
					}, [createBaseVNode("div", _hoisted_13, " Command " + toDisplayString(index + 1), 1), unref(buildSparkCommandPreview)(command).length ? (openBlock(), createElementBlock("div", _hoisted_14, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(buildSparkCommandPreview)(command), (item) => {
						return openBlock(), createElementBlock("div", {
							key: `${__props.entryId}-${index}-${item.label}`,
							class: normalizeClass([
								"rounded-lg",
								"border",
								"border-neutral-200/70",
								"bg-white/80",
								"p-2.5",
								"dark:border-neutral-800/80",
								"dark:bg-neutral-900/70"
							])
						}, [createBaseVNode("div", _hoisted_15, toDisplayString(item.label), 1), createBaseVNode("pre", _hoisted_16, "" + toDisplayString(item.value || "-") + "\n                ", 1)]);
					}), 128))])) : (openBlock(), createElementBlock("div", _hoisted_17, " No command details available. "))]);
				}), 128))])) : (openBlock(), createElementBlock("div", _hoisted_18, " No commands returned. "))])
			])) : (openBlock(), createElementBlock("div", _hoisted_19, " No spark:notify handling data yet. "))]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-entry-card.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"border",
	"border-neutral-200/70",
	"bg-neutral-50/80",
	"p-4",
	"shadow-sm",
	"dark:border-neutral-800/80",
	"dark:bg-neutral-950/60"
]) };
var _hoisted_2$2 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-start",
	"justify-between",
	"gap-3"
]) };
var _hoisted_3$2 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"gap-2",
	"text-xs"
]) };
var _hoisted_4$2 = ["aria-label"];
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass([
	"font-semibold",
	"text-neutral-800",
	"dark:text-neutral-100"
]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass([
	"font-mono",
	"text-xs",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_7 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"mt-2",
		"text-xs",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass(["mt-3"]) };
var _hoisted_9 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"max-h-64",
	"overflow-auto",
	"rounded-lg",
	"bg-neutral-900/90",
	"p-3",
	"text-xs",
	"text-neutral-100"
]) };
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-entry-card.vue
var context_flow_entry_card_default = /* @__PURE__ */ defineComponent({
	__name: "context-flow-entry-card",
	props: {
		entry: {},
		sparkNotifyState: {}
	},
	setup(__props) {
		const { formatPayload, formatTimestamp, getEventSource } = useContextFlowFormatters();
		const directionBadgeClassMap = {
			incoming: [
				"bg-complementary-500/15",
				"text-complementary-600",
				"dark:text-complementary-300",
				"border-complementary-500/30"
			],
			outgoing: [
				"bg-primary-500/15",
				"text-primary-600",
				"dark:text-primary-300",
				"border-primary-500/30"
			]
		};
		const channelBadgeClassMap = {
			server: [
				"bg-orange-500/15",
				"text-orange-600",
				"dark:text-orange-300",
				"border-orange-500/30"
			],
			broadcast: [
				"bg-violet-500/15",
				"text-violet-600",
				"dark:text-violet-300",
				"border-violet-500/30"
			],
			chat: [
				"bg-lime-500/15",
				"text-lime-600",
				"dark:text-lime-300",
				"border-lime-500/30"
			],
			devtools: [
				"bg-neutral-400/15",
				"text-neutral-600",
				"dark:text-neutral-300",
				"border-neutral-500/30"
			]
		};
		const directionIconClassMap = {
			incoming: "i-solar:arrow-down-linear",
			outgoing: "i-solar:arrow-up-linear"
		};
		const sourceBadgeClasses = [
			"bg-neutral-400/15",
			"text-neutral-600",
			"dark:text-neutral-300",
			"border-neutral-500/30"
		];
		function directionBadgeClasses(direction) {
			return directionBadgeClassMap[direction];
		}
		function channelBadgeClasses(channel) {
			return channelBadgeClassMap[channel];
		}
		function directionIconClass(direction) {
			return directionIconClassMap[direction];
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$2, [
				createBaseVNode("div", _hoisted_2$2, [createBaseVNode("div", _hoisted_3$2, [
					createBaseVNode("span", { class: normalizeClass([
						"rounded-full",
						"border",
						"px-2",
						"py-0.5",
						"flex",
						"items-center",
						"justify-center",
						...directionBadgeClasses(__props.entry.direction)
					]) }, [createBaseVNode("span", {
						class: normalizeClass(["size-3.5", directionIconClass(__props.entry.direction)]),
						"aria-label": __props.entry.direction
					}, null, 10, _hoisted_4$2)], 2),
					createBaseVNode("span", { class: normalizeClass([
						"rounded-full",
						"border",
						"px-2",
						"py-0.5",
						...channelBadgeClasses(__props.entry.channel)
					]) }, toDisplayString(__props.entry.channel), 3),
					unref(getEventSource)(__props.entry) ? (openBlock(), createElementBlock("span", {
						key: 0,
						class: normalizeClass([
							"rounded-full",
							"border",
							"px-2",
							"py-0.5",
							...sourceBadgeClasses
						])
					}, toDisplayString(unref(getEventSource)(__props.entry)), 3)) : createCommentVNode("", true),
					createBaseVNode("span", _hoisted_5, toDisplayString(__props.entry.type), 1)
				]), createBaseVNode("span", _hoisted_6, toDisplayString(unref(formatTimestamp)(__props.entry.timestamp)), 1)]),
				__props.entry.summary ? (openBlock(), createElementBlock("div", _hoisted_7, toDisplayString(__props.entry.summary), 1)) : createCommentVNode("", true),
				__props.entry.type === "spark:notify" ? (openBlock(), createBlock(context_flow_spark_notify_default, {
					key: 1,
					"entry-id": __props.entry.id,
					state: __props.sparkNotifyState
				}, null, 8, ["entry-id", "state"])) : createCommentVNode("", true),
				createVNode(context_flow_preview_default, { entry: __props.entry }, null, 8, ["entry"]),
				createBaseVNode("details", _hoisted_8, [_cache[0] || (_cache[0] = createBaseVNode("summary", { class: normalizeClass([
					"cursor-pointer",
					"text-xs",
					"text-neutral-500",
					"dark:text-neutral-400"
				]) }, " Details ", -1)), createBaseVNode("pre", _hoisted_9, "" + toDisplayString(unref(formatPayload)(__props.entry.payload)) + "\n      ", 1)])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-stream.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2"
]) };
var _hoisted_2$1 = { class: /* @__PURE__ */ normalizeClass(["flex"]) };
var _hoisted_3$1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"h-full",
		"w-full",
		"flex",
		"items-center",
		"justify-center",
		"text-sm",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_4$1 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["grid", "gap-3"])
};
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/components/context-flow-stream.vue
var context_flow_stream_default = /* @__PURE__ */ defineComponent({
	__name: "context-flow-stream",
	props: /* @__PURE__ */ mergeModels({
		entries: {},
		getSparkNotifyState: { type: Function }
	}, {
		"filterText": { required: true },
		"filterTextModifiers": {}
	}),
	emits: ["update:filterText"],
	setup(__props) {
		const props = __props;
		const filterText = useModel(__props, "filterText");
		const streamContainer = ref();
		async function scrollToTop() {
			await nextTick();
			if (streamContainer.value) streamContainer.value.scrollTop = 0;
		}
		watch(() => props.entries.length, scrollToTop);
		watch(() => filterText.value, scrollToTop);
		return (_ctx, _cache) => {
			const _directive_auto_animate = resolveDirective("auto-animate");
			return openBlock(), createElementBlock("div", _hoisted_1$1, [createBaseVNode("div", _hoisted_2$1, [createVNode(unref(input_default), {
				modelValue: filterText.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => filterText.value = $event),
				placeholder: "Search type, source, text..."
			}, null, 8, ["modelValue"])]), createBaseVNode("div", {
				ref_key: "streamContainer",
				ref: streamContainer,
				class: normalizeClass([
					"max-h-[60vh]",
					"min-h-[360px]",
					"overflow-y-auto",
					"rounded-lg",
					"bg-white/70",
					"p-3",
					"dark:bg-neutral-950/50"
				])
			}, [!__props.entries.length ? (openBlock(), createElementBlock("div", _hoisted_3$1, " No data yet. Trigger a chat, send a context update, or enable broadcast capture. ")) : withDirectives((openBlock(), createElementBlock("div", _hoisted_4$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.entries, (entry) => {
				return openBlock(), createBlock(context_flow_entry_card_default, {
					key: entry.id,
					entry,
					"spark-notify-state": __props.getSparkNotifyState(entry)
				}, null, 8, ["entry", "spark-notify-state"]);
			}), 128))])), [[_directive_auto_animate]])], 512)]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-6"
]) };
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"gap-6",
	"lg:grid-cols-[360px_1fr]"
]) };
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2"
]) };
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"gap-2",
	"xl:grid-cols-2"
]) };
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const { formatDestinations, getPayloadData, summarizeContextUpdate, truncateText } = useContextFlowFormatters();
		const chatStore = useChatOrchestratorStore();
		const chatContextStore = useChatContextStore();
		const chatSessionStore = useChatSessionStore();
		const characterStore = useCharacterStore();
		const characterOrchestratorStore = useCharacterOrchestratorStore();
		const contextObservabilityStore = useContextObservabilityStore();
		const serverChannelStore = useModsServerChannelStore();
		const { activeSessionId } = storeToRefs(chatSessionStore);
		const { connected, pendingSendCount } = storeToRefs(serverChannelStore);
		const { lastPromptProjection, lastBroadcastPostedAt, lastBroadcastReceivedAt } = storeToRefs(contextObservabilityStore);
		const entries = ref([]);
		const showIncoming = ref(true);
		const showOutgoing = ref(true);
		const showServer = ref(true);
		const showBroadcast = ref(false);
		const showChat = ref(false);
		const showDevtools = ref(false);
		const filterText = ref("");
		const maxEntries = ref("200");
		const testPayload = ref("{\"type\":\"coding:context\",\"data\":{\"file\":{\"path\":\"README.md\"}}}");
		const testStrategy = ref(ContextUpdateStrategy.ReplaceSelf);
		const testSparkNotifyPayload = ref(JSON.stringify({
			kind: "ping",
			urgency: "immediate",
			headline: "Minecraft entity `zombie` attacked you, health dropped 2 points.",
			note: "Triggered from minecraft",
			destinations: ["character"],
			payload: { message: "Hello from Context Flow devtools" }
		}, null, 2));
		const directionFilter = ref("all");
		const sparkNotifyStates = ref(/* @__PURE__ */ new Map());
		const now = ref(Date.now());
		let nowTimer = null;
		const maxEntriesValue = computed(() => {
			const parsed = Number.parseInt(maxEntries.value, 10);
			if (!Number.isFinite(parsed)) return 200;
			return Math.min(Math.max(parsed, 50), 1e3);
		});
		const filteredEntries = computed(() => {
			const query = filterText.value.trim().toLowerCase();
			return entries.value.filter((entry) => {
				if (directionFilter.value !== "all" && entry.direction !== directionFilter.value) return false;
				if (!showIncoming.value && entry.direction === "incoming") return false;
				if (!showOutgoing.value && entry.direction === "outgoing") return false;
				if (!showServer.value && entry.channel === "server") return false;
				if (!showBroadcast.value && entry.channel === "broadcast") return false;
				if (!showChat.value && entry.channel === "chat") return false;
				if (!showDevtools.value && entry.channel === "devtools") return false;
				if (!query) return true;
				return entry.searchText.includes(query);
			}).slice().reverse();
		});
		const activeContextBuckets = computed(() => chatContextStore.getContextBucketsSnapshot());
		const currentPromptText = computed(() => formatContextPromptText(chatContextStore.getContextsSnapshot()));
		const pendingQueuedSends = computed(() => chatStore.getPendingQueuedSendSnapshot());
		function normalizePayload(payload) {
			try {
				return JSON.parse(JSON.stringify(payload));
			} catch {
				return payload;
			}
		}
		function getSparkNotifyReaction(eventId) {
			const reactions = characterStore.reactions;
			for (let index = reactions.length - 1; index >= 0; index -= 1) {
				const reaction = reactions[index];
				if (reaction.sourceEventId === eventId) return reaction;
			}
		}
		function getSparkNotifyEntryState(entry) {
			if (entry.type !== "spark:notify") return void 0;
			const payload = getPayloadData(entry);
			if (!payload?.id) return void 0;
			return sparkNotifyStates.value.get(payload.id);
		}
		function setSparkNotifyState(nextState) {
			const nextMap = new Map(sparkNotifyStates.value);
			nextMap.set(nextState.eventId, nextState);
			sparkNotifyStates.value = nextMap;
		}
		function updateSparkNotifyState(eventId, updater) {
			const current = sparkNotifyStates.value.get(eventId);
			if (!current) return;
			setSparkNotifyState(updater(current));
		}
		function summarizeServerEvent(event) {
			switch (event.type) {
				case "module:announce": return `name=${event.data.name} events=${event.data.possibleEvents?.length ?? 0}`;
				case "spark:notify": return [event.data.headline ? `headline="${truncateText(String(event.data.headline), 120)}"` : "", event.data.destinations ? `destinations="${truncateText(formatDestinations(event.data.destinations), 120)}"` : ""].filter(Boolean).join(" ");
				case "spark:emit": return [event.data.state ? `state=${event.data.state}` : "", event.data.destinations ? `destinations="${truncateText(formatDestinations(event.data.destinations), 120)}"` : ""].filter(Boolean).join(" ");
				case "spark:command": return [
					event.data.intent ? `intent=${event.data.intent}` : "",
					event.data.priority ? `priority=${event.data.priority}` : "",
					event.data.destinations ? `destinations="${truncateText(formatDestinations(event.data.destinations), 120)}"` : ""
				].filter(Boolean).join(" ");
				default:
					if (event.data.text) return `text="${truncateText(String(event.data.text), 120)}"`;
					if (event.data.transcription) return `transcription="${truncateText(String(event.data.transcription), 120)}"`;
					return "";
			}
		}
		function buildSearchText(entry) {
			const payloadText = typeof entry.payload === "string" ? entry.payload : (() => {
				try {
					return JSON.stringify(entry.payload);
				} catch {
					return "";
				}
			})();
			return [
				entry.direction,
				entry.channel,
				entry.type,
				entry.summary ?? "",
				payloadText
			].join(" ").toLowerCase();
		}
		let entryId = 0;
		function pushEntry(entry) {
			const normalizedPayload = normalizePayload(entry.payload);
			const nextEntry = {
				...entry,
				id: entryId++,
				timestamp: Date.now(),
				payload: normalizedPayload,
				searchText: ""
			};
			nextEntry.searchText = buildSearchText(nextEntry);
			entries.value.push(nextEntry);
			if (entries.value.length > maxEntriesValue.value) entries.value.splice(0, entries.value.length - maxEntriesValue.value);
		}
		function clearEntries() {
			entries.value = [];
			contextObservabilityStore.clearHistory();
		}
		function sendTestContextUpdate() {
			const text = testPayload.value.trim();
			if (!text) return;
			serverChannelStore.sendContextUpdate({
				strategy: testStrategy.value,
				text
			});
			pushEntry({
				direction: "outgoing",
				channel: "devtools",
				type: "context:update",
				summary: `strategy=${testStrategy.value} length=${text.length}`,
				payload: {
					strategy: testStrategy.value,
					text
				}
			});
		}
		async function sendTestSparkNotify() {
			const raw = testSparkNotifyPayload.value.trim();
			if (!raw) return;
			let parsed;
			try {
				parsed = JSON.parse(raw);
			} catch (err) {
				toast(`Invalid spark:notify: ${errorMessageFrom(err)}`);
				return;
			}
			const destinations = Array.isArray(parsed?.destinations) ? parsed.destinations.filter((d) => typeof d === "string") : [];
			if (!parsed?.headline || !destinations.length) {
				toast("Missing required fields (headline, destinations[]) for spark:notify");
				return;
			}
			const notify = {
				id: typeof parsed.id === "string" && parsed.id ? parsed.id : nanoid(),
				eventId: typeof parsed.eventId === "string" && parsed.eventId ? parsed.eventId : nanoid(),
				lane: typeof parsed.lane === "string" ? parsed.lane : void 0,
				kind: parsed.kind === "alarm" || parsed.kind === "ping" || parsed.kind === "reminder" ? parsed.kind : "ping",
				urgency: parsed.urgency === "immediate" || parsed.urgency === "soon" || parsed.urgency === "later" ? parsed.urgency : "immediate",
				headline: String(parsed.headline),
				note: typeof parsed.note === "string" ? parsed.note : void 0,
				payload: parsed.payload && typeof parsed.payload === "object" ? parsed.payload : void 0,
				ttlMs: typeof parsed.ttlMs === "number" ? parsed.ttlMs : void 0,
				requiresAck: typeof parsed.requiresAck === "boolean" ? parsed.requiresAck : void 0,
				destinations,
				metadata: parsed.metadata && typeof parsed.metadata === "object" ? parsed.metadata : void 0
			};
			const simulatedEvent = {
				type: "spark:notify",
				source: "devtools",
				data: notify
			};
			pushEntry({
				direction: "incoming",
				channel: "server",
				type: "spark:notify",
				summary: summarizeServerEvent(simulatedEvent),
				payload: simulatedEvent
			});
			try {
				setSparkNotifyState({
					eventId: notify.id,
					sparkId: notify.eventId,
					handling: true,
					commands: [],
					reaction: "",
					startedAt: Date.now()
				});
				const result = await characterOrchestratorStore.handleSparkNotify(simulatedEvent);
				const reaction = getSparkNotifyReaction(notify.id);
				updateSparkNotifyState(notify.id, (current) => ({
					...current,
					sparkId: notify.eventId,
					handling: false,
					commands: result?.commands ?? [],
					reaction: reaction?.message ?? "",
					endedAt: Date.now()
				}));
				if (result?.commands?.length) for (const command of result.commands) serverChannelStore.send({
					type: "spark:command",
					data: command
				});
			} catch (error) {
				toast(`Error handling spark:notify: ${errorMessageFrom(error)}`);
				updateSparkNotifyState(notify.id, (current) => ({
					...current,
					handling: false,
					endedAt: Date.now(),
					error: errorMessageFrom(error)
				}));
			}
		}
		const { data: incomingContext } = useBroadcastChannel({ name: CONTEXT_CHANNEL_NAME });
		const { data: incomingStreamEvent } = useBroadcastChannel({ name: CHAT_STREAM_CHANNEL_NAME });
		const cleanupFns = [];
		onMounted(() => {
			nowTimer = setInterval(() => {
				now.value = Date.now();
			}, 1e3);
			cleanupFns.push(serverChannelStore.onContextUpdate((event) => {
				pushEntry({
					direction: "incoming",
					channel: "server",
					type: event.type,
					summary: [
						`source=${getEventSourceKey(event)}`,
						`strategy=${event.data.strategy}`,
						summarizeContextUpdate(event.data)
					].filter(Boolean).join(" "),
					payload: event
				});
			}));
			for (const type of [
				"module:announce",
				"module:configure",
				"module:authenticated",
				"error",
				"spark:notify",
				"spark:emit",
				"spark:command",
				"input:text",
				"input:text:voice",
				"output:gen-ai:chat:message",
				"output:gen-ai:chat:complete",
				"output:gen-ai:chat:tool-call"
			]) cleanupFns.push(serverChannelStore.onEvent(type, (event) => {
				if (event.type === "spark:notify") {
					const eventId = event.data?.id;
					if (eventId && !sparkNotifyStates.value.has(eventId)) {
						const sparkId = event.data?.eventId;
						setSparkNotifyState({
							eventId,
							sparkId,
							handling: true,
							commands: [],
							reaction: "",
							startedAt: Date.now()
						});
					}
				}
				pushEntry({
					direction: "incoming",
					channel: "server",
					type: event.type,
					summary: summarizeServerEvent(event),
					payload: event
				});
			}));
			cleanupFns.push(chatStore.onBeforeMessageComposed(async (message, context) => {
				pushEntry({
					direction: "outgoing",
					channel: "chat",
					type: "before-compose",
					summary: truncateText(message),
					payload: {
						message,
						context
					}
				});
			}), chatStore.onAfterMessageComposed(async (message, context) => {
				pushEntry({
					direction: "outgoing",
					channel: "chat",
					type: "after-compose",
					summary: truncateText(message),
					payload: {
						message,
						context
					}
				});
			}), chatStore.onBeforeSend(async (message, context) => {
				pushEntry({
					direction: "outgoing",
					channel: "chat",
					type: "before-send",
					summary: truncateText(message),
					payload: {
						message,
						context
					}
				});
			}), chatStore.onAfterSend(async (message, context) => {
				pushEntry({
					direction: "outgoing",
					channel: "chat",
					type: "after-send",
					summary: truncateText(message),
					payload: {
						message,
						context
					}
				});
			}), chatStore.onTokenLiteral(async (literal, context) => {
				pushEntry({
					direction: "outgoing",
					channel: "chat",
					type: "token-literal",
					summary: truncateText(literal, 80),
					payload: {
						literal,
						context
					}
				});
			}), chatStore.onTokenSpecial(async (special, context) => {
				pushEntry({
					direction: "outgoing",
					channel: "chat",
					type: "token-special",
					summary: truncateText(special, 80),
					payload: {
						special,
						context
					}
				});
			}), chatStore.onStreamEnd(async (context) => {
				pushEntry({
					direction: "outgoing",
					channel: "chat",
					type: "stream-end",
					summary: "stream completed",
					payload: { context }
				});
			}), chatStore.onAssistantResponseEnd(async (message, context) => {
				pushEntry({
					direction: "outgoing",
					channel: "chat",
					type: "assistant-end",
					summary: truncateText(message),
					payload: {
						message,
						context
					}
				});
			}), chatStore.onAssistantMessage(async (message, messageText, context) => {
				pushEntry({
					direction: "outgoing",
					channel: "chat",
					type: "assistant-message",
					summary: truncateText(messageText),
					payload: {
						message,
						messageText,
						context
					}
				});
			}), chatStore.onChatTurnComplete(async (chat, context) => {
				pushEntry({
					direction: "outgoing",
					channel: "chat",
					type: "chat-turn-complete",
					summary: truncateText(chat.outputText),
					payload: {
						chat,
						context
					}
				});
			}));
		});
		watch(incomingContext, (event) => {
			if (!event) return;
			pushEntry({
				direction: "incoming",
				channel: "broadcast",
				type: "context:broadcast",
				summary: [
					`source=${getEventSourceKey(event)}`,
					`strategy=${event.strategy}`,
					summarizeContextUpdate(event)
				].filter(Boolean).join(" "),
				payload: event
			});
		});
		watch(incomingStreamEvent, (event) => {
			if (!event) return;
			pushEntry({
				direction: "incoming",
				channel: "broadcast",
				type: `stream:${event.type}`,
				summary: event.type === "token-literal" ? truncateText(event.literal, 80) : event.type === "token-special" ? truncateText(event.special, 80) : event.type === "assistant-message" ? truncateText(event.messageText ?? "", 120) : `session=${event.sessionId}`,
				payload: event
			});
		});
		watch(() => characterStore.reactions.length, () => {
			for (const state of sparkNotifyStates.value.values()) {
				if (state.reaction) continue;
				const reaction = getSparkNotifyReaction(state.eventId);
				if (!reaction) continue;
				updateSparkNotifyState(state.eventId, (current) => ({
					...current,
					reaction: reaction.message,
					handling: false,
					endedAt: current.endedAt ?? Date.now()
				}));
			}
		});
		watch(maxEntriesValue, () => {
			if (entries.value.length > maxEntriesValue.value) entries.value.splice(0, entries.value.length - maxEntriesValue.value);
		});
		onUnmounted(() => {
			for (const cleanup of cleanupFns) cleanup();
			if (nowTimer) {
				clearInterval(nowTimer);
				nowTimer = null;
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createVNode(context_flow_filters_default, {
				"direction-filter": directionFilter.value,
				"onUpdate:directionFilter": _cache[0] || (_cache[0] = ($event) => directionFilter.value = $event),
				"show-incoming": showIncoming.value,
				"onUpdate:showIncoming": _cache[1] || (_cache[1] = ($event) => showIncoming.value = $event),
				"show-outgoing": showOutgoing.value,
				"onUpdate:showOutgoing": _cache[2] || (_cache[2] = ($event) => showOutgoing.value = $event),
				"show-server": showServer.value,
				"onUpdate:showServer": _cache[3] || (_cache[3] = ($event) => showServer.value = $event),
				"show-broadcast": showBroadcast.value,
				"onUpdate:showBroadcast": _cache[4] || (_cache[4] = ($event) => showBroadcast.value = $event),
				"show-chat": showChat.value,
				"onUpdate:showChat": _cache[5] || (_cache[5] = ($event) => showChat.value = $event),
				"show-devtools": showDevtools.value,
				"onUpdate:showDevtools": _cache[6] || (_cache[6] = ($event) => showDevtools.value = $event),
				"max-entries": maxEntries.value,
				"onUpdate:maxEntries": _cache[7] || (_cache[7] = ($event) => maxEntries.value = $event),
				onClear: clearEntries
			}, null, 8, [
				"direction-filter",
				"show-incoming",
				"show-outgoing",
				"show-server",
				"show-broadcast",
				"show-chat",
				"show-devtools",
				"max-entries"
			]), createBaseVNode("div", _hoisted_3, [
				createVNode(context_flow_actions_default, {
					"test-strategy": testStrategy.value,
					"onUpdate:testStrategy": _cache[8] || (_cache[8] = ($event) => testStrategy.value = $event),
					"test-payload": testPayload.value,
					"onUpdate:testPayload": _cache[9] || (_cache[9] = ($event) => testPayload.value = $event),
					"test-spark-notify-payload": testSparkNotifyPayload.value,
					"onUpdate:testSparkNotifyPayload": _cache[10] || (_cache[10] = ($event) => testSparkNotifyPayload.value = $event),
					"attention-tick-interval": unref(characterOrchestratorStore).attentionConfig.tickIntervalMs,
					"onUpdate:attentionTickInterval": _cache[11] || (_cache[11] = ($event) => unref(characterOrchestratorStore).attentionConfig.tickIntervalMs = $event),
					"attention-task-window": unref(characterOrchestratorStore).attentionConfig.taskNotifyWindowMs,
					"onUpdate:attentionTaskWindow": _cache[12] || (_cache[12] = ($event) => unref(characterOrchestratorStore).attentionConfig.taskNotifyWindowMs = $event),
					"attention-requeue-delay": unref(characterOrchestratorStore).attentionConfig.requeueDelayMs,
					"onUpdate:attentionRequeueDelay": _cache[13] || (_cache[13] = ($event) => unref(characterOrchestratorStore).attentionConfig.requeueDelayMs = $event),
					"attention-max-attempts": unref(characterOrchestratorStore).attentionConfig.maxAttempts,
					"onUpdate:attentionMaxAttempts": _cache[14] || (_cache[14] = ($event) => unref(characterOrchestratorStore).attentionConfig.maxAttempts = $event),
					onSendContextUpdate: sendTestContextUpdate,
					onSendSparkNotify: sendTestSparkNotify
				}, null, 8, [
					"test-strategy",
					"test-payload",
					"test-spark-notify-payload",
					"attention-tick-interval",
					"attention-task-window",
					"attention-requeue-delay",
					"attention-max-attempts"
				]),
				createVNode(context_flow_runtime_default, {
					connected: unref(connected),
					"pending-send-count": unref(pendingSendCount),
					"pending-queued-send-count": unref(chatStore).pendingQueuedSendCount,
					"pending-queued-sends": pendingQueuedSends.value,
					"active-session-id": unref(activeSessionId),
					"last-broadcast-posted-at": unref(lastBroadcastPostedAt),
					"last-broadcast-received-at": unref(lastBroadcastReceivedAt),
					now: now.value
				}, null, 8, [
					"connected",
					"pending-send-count",
					"pending-queued-send-count",
					"pending-queued-sends",
					"active-session-id",
					"last-broadcast-posted-at",
					"last-broadcast-received-at",
					"now"
				]),
				createBaseVNode("div", _hoisted_4, [createVNode(context_flow_active_contexts_default, {
					buckets: activeContextBuckets.value,
					"filter-text": filterText.value,
					now: now.value
				}, null, 8, [
					"buckets",
					"filter-text",
					"now"
				]), createVNode(context_flow_prompt_projection_default, {
					"current-prompt-text": currentPromptText.value,
					"current-source-count": activeContextBuckets.value.length,
					"last-projection": unref(lastPromptProjection)
				}, null, 8, [
					"current-prompt-text",
					"current-source-count",
					"last-projection"
				])]),
				createVNode(context_flow_lifecycle_default, {
					records: unref(contextObservabilityStore).history,
					"filter-text": filterText.value
				}, null, 8, ["records", "filter-text"]),
				createVNode(unref(section_default), {
					title: "Raw Event Stream",
					icon: "i-solar:inbox-line-bold-duotone",
					"inner-class": "gap-3",
					expand: true
				}, {
					default: withCtx(() => [createVNode(context_flow_stream_default, {
						"filter-text": filterText.value,
						"onUpdate:filterText": _cache[15] || (_cache[15] = ($event) => filterText.value = $event),
						entries: filteredEntries.value,
						"get-spark-notify-state": getSparkNotifyEntryState
					}, null, 8, ["filter-text", "entries"])]),
					_: 1
				})
			])])]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/context-flow/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var context_flow_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { context_flow_default as default };
