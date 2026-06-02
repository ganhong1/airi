import { A as defineComponent, C as createCommentVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, St as ref, W as onMounted, b as computed, d as vShow, dt as withDirectives, jt as unref, n as Transition, ot as watch, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { t as defineInvoke } from "./src-CTs6h4Ci-FQd70Q66.js";
import { F as refDebounced, c as useBroadcastChannel } from "./dist-BtQB_GF6.js";
import { i as useElectronEventaContext, l as useElectronMouseInWindow, s as useElectronMouseAroundWindowBorder } from "./dist-INtvO99j.js";
import { n as captionIsFollowingWindowChanged, t as captionGetIsFollowingWindow } from "./eventa-BjVtX3qO.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/caption.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "pointer-events-none relative h-full w-full flex items-end justify-center" };
var _hoisted_2 = {
	class: "[-webkit-app-region:drag] absolute left-1/2 h-[14px] w-[36px] border border-[rgba(125,125,125,0.35)] rounded-[10px] bg-[rgba(125,125,125,0.28)] backdrop-blur-[6px] -top-2 -translate-x-1/2",
	title: "Drag to move"
};
var _hoisted_3 = { class: "max-w-[80vw] flex flex-col gap-1" };
var _hoisted_4 = {
	key: 0,
	class: "rounded-md px-2 py-1 text-[1.1rem] text-neutral-50 font-medium text-shadow-lg text-shadow-color-neutral-900/60"
};
var _hoisted_5 = {
	key: 1,
	class: "rounded-md px-2 py-1 text-[1.35rem] text-primary-50 font-semibold text-stroke-4 text-stroke-primary-300/50 text-shadow-lg text-shadow-color-primary-700/50",
	style: { paintOrder: "stroke fill" }
};
var _hoisted_6 = {
	key: 0,
	class: "pointer-events-none absolute left-0 top-0 z-999 h-full w-full"
};
var caption_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "caption",
	setup(__props) {
		const attached = ref(true);
		const speakerText = ref("");
		const assistantText = ref("");
		const { isOutside: isOutsideWindow } = useElectronMouseInWindow();
		const isOutsideWindowFor250Ms = refDebounced(isOutsideWindow, 250);
		const shouldFadeOnCursorWithin = computed(() => !isOutsideWindowFor250Ms.value);
		const { isNearAnyBorder: isAroundWindowBorder } = useElectronMouseAroundWindowBorder({ threshold: 30 });
		const isAroundWindowBorderFor250Ms = refDebounced(isAroundWindowBorder, 250);
		const { data } = useBroadcastChannel({ name: "airi-caption-overlay" });
		const context = useElectronEventaContext();
		const getAttached = defineInvoke(context.value, captionGetIsFollowingWindow);
		onMounted(async () => {
			try {
				const isAttached = await getAttached();
				attached.value = Boolean(isAttached);
			} catch {}
			try {
				context.value.on(captionIsFollowingWindowChanged, (event) => {
					attached.value = Boolean(event?.body);
				});
			} catch {}
			try {
				watch(data, (event) => {
					if (!event) return;
					if (event.type === "caption-speaker") speakerText.value = event.text;
					else if (event.type === "caption-assistant") assistantText.value = event.text;
				}, { immediate: true });
			} catch {}
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", { class: normalizeClass([
				shouldFadeOnCursorWithin.value ? "op-0" : "op-100",
				"pointer-events-auto relative select-none rounded-xl px-3 py-2",
				"transition-opacity duration-250 ease-in-out"
			]) }, [withDirectives(createBaseVNode("div", _hoisted_2, [..._cache[0] || (_cache[0] = [createBaseVNode("div", { class: "absolute left-1/2 top-1/2 h-[3px] w-4 rounded-full bg-[rgba(255,255,255,0.85)] -translate-x-1/2 -translate-y-1/2" }, null, -1)])], 512), [[vShow, !attached.value]]), createBaseVNode("div", _hoisted_3, [speakerText.value ? (openBlock(), createElementBlock("div", _hoisted_4, toDisplayString(speakerText.value), 1)) : createCommentVNode("", true), assistantText.value ? (openBlock(), createElementBlock("div", _hoisted_5, toDisplayString(assistantText.value), 1)) : createCommentVNode("", true)])], 2), createVNode(Transition, {
				"enter-active-class": "transition-opacity duration-250 ease-in-out",
				"enter-from-class": "opacity-50",
				"enter-to-class": "opacity-100",
				"leave-active-class": "transition-opacity duration-250 ease-in-out",
				"leave-from-class": "opacity-100",
				"leave-to-class": "opacity-50"
			}, {
				default: withCtx(() => [unref(isAroundWindowBorderFor250Ms) ? (openBlock(), createElementBlock("div", _hoisted_6, [..._cache[1] || (_cache[1] = [createBaseVNode("div", { class: normalizeClass(["b-primary/50", "h-full w-full animate-flash animate-duration-3s animate-count-infinite b-4 rounded-2xl"]) }, null, -1)])])) : createCommentVNode("", true)]),
				_: 1
			})]);
		};
	}
});
//#endregion
//#region src/renderer/pages/caption.vue
if (typeof route_block_default === "function") route_block_default(caption_vue_vue_type_script_setup_true_lang_default);
var caption_default = caption_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { caption_default as default };
