import { A as defineComponent, B as nextTick, It as toDisplayString, Nt as normalizeClass, O as createVNode, Q as resolveDirective, St as ref, Y as renderList, b as computed, dt as withDirectives, h as Fragment, jt as unref, ot as watch, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { D as field_checkbox_default, T as input_default, s as button_default } from "./src-B9AWYGn3.js";
import { t as useWebSocketInspectorStore } from "./websocket-inspector-Dfea4XZr.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/devtools/websocket-inspector.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "h-full flex flex-col gap-4 overflow-hidden p-4" };
var _hoisted_2 = { class: "flex flex-col gap-4 rounded-xl bg-neutral-50 p-4 dark:bg-[rgba(0,0,0,0.3)]" };
var _hoisted_3 = { class: "flex items-center gap-2" };
var _hoisted_4 = { class: "flex gap-2" };
var _hoisted_5 = { class: "flex flex-shrink-0 items-center text-xs" };
var _hoisted_6 = {
	key: 0,
	class: "h-full w-full flex justify-center p-3 text-sm"
};
var _hoisted_7 = {
	key: 1,
	class: "grid gap-3"
};
var _hoisted_8 = { class: "flex items-start justify-between gap-3" };
var _hoisted_9 = { class: "flex flex-wrap items-center gap-2 text-sm" };
var _hoisted_10 = ["aria-label"];
var _hoisted_11 = { class: "ml-1 font-bold tracking-wider uppercase" };
var _hoisted_12 = { class: "font-semibold" };
var _hoisted_13 = { class: "text-sm font-mono" };
var _hoisted_14 = ["open"];
var _hoisted_15 = ["onClick"];
var websocket_inspector_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "websocket-inspector",
	setup(__props) {
		const store = useWebSocketInspectorStore();
		const filter = ref("");
		const showIncoming = ref(true);
		const showOutgoing = ref(true);
		const showHeartbeats = ref(true);
		const streamContainer = ref();
		const showingDetails = ref("");
		const filteredHistory = computed(() => {
			return store.history.filter((item) => {
				if (!showIncoming.value && item.direction === "incoming") return false;
				if (!showOutgoing.value && item.direction === "outgoing") return false;
				if (!showHeartbeats.value && item.event.type === "transport:connection:heartbeat") return false;
				if (filter.value && !JSON.stringify(item.event).toLowerCase().includes(filter.value.toLowerCase())) return false;
				return true;
			});
		});
		function formatTime(ts) {
			return new Date(ts).toLocaleTimeString();
		}
		async function scrollToTop() {
			await nextTick();
			if (streamContainer.value) streamContainer.value.scrollTop = 0;
		}
		watch(() => filteredHistory.value.length, scrollToTop);
		const directionBadgeClassMap = {
			incoming: [
				"bg-pink-100 dark:bg-pink-900",
				"text-pink-600",
				"dark:text-pink-300",
				"border-pink-300 dark:border-pink-900"
			],
			outgoing: [
				"bg-blue-100 dark:bg-blue-900",
				"text-blue-600",
				"dark:text-blue-300",
				"border-blue-300 dark:border-blue-900"
			]
		};
		const directionIconClassMap = {
			incoming: "i-solar:arrow-down-linear",
			outgoing: "i-solar:arrow-up-linear"
		};
		function directionBadgeClasses(direction) {
			return directionBadgeClassMap[direction];
		}
		function directionIconClass(direction) {
			return directionIconClassMap[direction];
		}
		const cardClassMap = {
			incoming: [
				"bg-pink-50",
				"dark:bg-pink-950",
				"border-pink-300",
				"text-pink-700",
				"dark:border-pink-800",
				"dark:text-pink-100"
			],
			outgoing: [
				"bg-blue-50",
				"dark:bg-blue-950",
				"border-blue-300",
				"text-blue-700",
				"dark:border-blue-800",
				"dark:text-blue-100"
			]
		};
		function cardClasses(direction) {
			return cardClassMap[direction];
		}
		const payloadClassMap = {
			incoming: [
				"bg-pink-100",
				"border-pink-300 border-1 border-solid",
				"dark:bg-pink-900",
				"dark:border-pink-700"
			],
			outgoing: [
				"bg-blue-100",
				"border-blue-300 border-1 border-solid",
				"dark:bg-blue-900",
				"dark:border-blue-700"
			]
		};
		function payloadClasses(direction) {
			return payloadClassMap[direction];
		}
		return (_ctx, _cache) => {
			const _directive_auto_animate = resolveDirective("auto-animate");
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [
				createVNode(unref(field_checkbox_default), {
					modelValue: showIncoming.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => showIncoming.value = $event),
					label: "Incoming"
				}, null, 8, ["modelValue"]),
				createVNode(unref(field_checkbox_default), {
					modelValue: showOutgoing.value,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => showOutgoing.value = $event),
					label: "Outgoing"
				}, null, 8, ["modelValue"]),
				createVNode(unref(field_checkbox_default), {
					modelValue: showHeartbeats.value,
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => showHeartbeats.value = $event),
					label: "Heartbeats"
				}, null, 8, ["modelValue"])
			]), createBaseVNode("div", _hoisted_4, [
				createVNode(unref(input_default), {
					modelValue: filter.value,
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => filter.value = $event),
					placeholder: "Filter payload...",
					class: "w-64"
				}, null, 8, ["modelValue"]),
				createVNode(unref(button_default), {
					label: "Clear",
					icon: "i-solar:trash-bin-trash-bold-duotone",
					size: "sm",
					variant: "ghost",
					onClick: _cache[4] || (_cache[4] = ($event) => unref(store).clear())
				}),
				createBaseVNode("div", _hoisted_5, toDisplayString(filteredHistory.value.length) + " / " + toDisplayString(unref(store).history.length), 1)
			])]), createBaseVNode("div", {
				ref_key: "streamContainer",
				ref: streamContainer,
				class: "flex-1 overflow-y-auto rounded-xl bg-white/70 dark:bg-neutral-950/50"
			}, [filteredHistory.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_6, " No messages found. ")) : withDirectives((openBlock(), createElementBlock("div", _hoisted_7, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredHistory.value, (item) => {
				return openBlock(), createElementBlock("div", {
					key: item.id,
					class: normalizeClass(["border rounded-xl p-4 transition-colors", cardClasses(item.direction)])
				}, [createBaseVNode("div", _hoisted_8, [createBaseVNode("div", _hoisted_9, [createBaseVNode("span", { class: normalizeClass([
					"rounded-full",
					"border",
					"px-2",
					"py-0.5",
					"text-xs",
					"flex",
					"items-center",
					"justify-center",
					...directionBadgeClasses(item.direction)
				]) }, [createBaseVNode("span", {
					class: normalizeClass(["size-3.5", directionIconClass(item.direction)]),
					"aria-label": item.direction
				}, null, 10, _hoisted_10), createBaseVNode("span", _hoisted_11, toDisplayString(item.direction), 1)], 2), createBaseVNode("span", _hoisted_12, toDisplayString(item.event.type), 1)]), createBaseVNode("span", _hoisted_13, toDisplayString(formatTime(item.timestamp)), 1)]), createBaseVNode("details", {
					class: "group mt-2",
					open: showingDetails.value === item.id
				}, [createBaseVNode("summary", {
					class: "cursor-pointer select-none text-sm font-medium",
					onClick: ($event) => showingDetails.value = showingDetails.value === item.id ? "" : item.id
				}, " Payload ", 8, _hoisted_15), createBaseVNode("pre", { class: normalizeClass(["mt-2 w-full overflow-auto whitespace-pre-wrap rounded-lg p-3 text-sm", payloadClasses(item.direction)]) }, toDisplayString(JSON.stringify(item.event, null, 2)), 3)], 8, _hoisted_14)], 2);
			}), 128))])), [[_directive_auto_animate]])], 512)]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/websocket-inspector.vue
if (typeof route_block_default === "function") route_block_default(websocket_inspector_vue_vue_type_script_setup_true_lang_default);
var websocket_inspector_default = websocket_inspector_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { websocket_inspector_default as default };
