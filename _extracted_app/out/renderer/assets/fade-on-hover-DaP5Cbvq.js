import { A as defineComponent, C as createCommentVNode, D as createTextVNode, H as onBeforeUnmount, It as toDisplayString, Nt as normalizeClass, O as createVNode, Q as resolveDirective, S as createBlock, St as ref, W as onMounted, Z as resolveComponent, b as computed, dt as withDirectives, h as Fragment, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { o as useRoute } from "./vue-router-CDAOT5pG.js";
import { ht as transition_vertical_default, k as checkbox_default, s as button_default } from "./src-B9AWYGn3.js";
import { F as refDebounced, b as useMouseInElement, d as useDark } from "./dist-BtQB_GF6.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { a as useElectronEventaInvoke, i as useElectronEventaContext } from "./dist-INtvO99j.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { V as noticeWindowEventa } from "./eventa-BjVtX3qO.js";
import { t as useControlsIslandStore } from "./controls-island-dmWyDWeg.js";
//#region src/renderer/assets/videos/tutorial/tutorial-fade-on-hover.dark.mp4
var tutorial_fade_on_hover_dark_default = "" + new URL("tutorial-fade-on-hover.dark-yBlXCqO4.mp4", import.meta.url).href;
//#endregion
//#region src/renderer/assets/videos/tutorial/tutorial-fade-on-hover.light.mp4
var tutorial_fade_on_hover_light_default = "" + new URL("tutorial-fade-on-hover.light-wgLkG6Mq.mp4", import.meta.url).href;
//#endregion
//#region src/renderer/pages/notice/fade-on-hover.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "h-100dvh w-100dvw" };
var _hoisted_2 = { class: "relative h-full w-full flex flex-col gap-4 text-neutral-900 dark:text-neutral-100" };
var _hoisted_3 = { class: "absolute inset-0 z-0 h-full w-full overflow-hidden text-xs text-neutral-600 dark:text-neutral-400" };
var _hoisted_4 = ["src"];
var _hoisted_5 = { class: "relative z-1 h-full w-full flex flex-col" };
var _hoisted_6 = { class: "mb-2 flex items-center justify-between gap-2 px-4 pt-4" };
var _hoisted_7 = {
	initial: { opacity: 0 },
	enter: { opacity: 1 },
	duration: 250,
	class: "inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-[11px] text-primary-900 font-semibold tracking-[0.14em] uppercase dark:bg-primary-500 dark:text-primary-100"
};
var _hoisted_8 = {
	initial: {
		opacity: 0,
		x: -28
	},
	enter: {
		opacity: 1,
		x: 0
	},
	duration: 500,
	transition: "all ease-out",
	class: /* @__PURE__ */ normalizeClass([
		"w-fit",
		"pl-4 pr-5 py-4 text-2xl font-semibold leading-tight",
		"rounded-r-xl",
		"bg-neutral-200/80 dark:bg-neutral-800/80",
		"backdrop-blur-sm"
	])
};
var _hoisted_9 = { class: "w-full px-4 pb-4" };
var _hoisted_10 = { class: "flex flex-col gap-3" };
var _hoisted_11 = { class: "flex items-center gap-3" };
var _hoisted_12 = { class: "line-clamp-1 min-h-full flex-1 overflow-hidden text-ellipsis text-lg font-semibold" };
var _hoisted_13 = { class: "text-primary-600 font-semibold dark:text-primary-100" };
var _hoisted_14 = { class: "text-primary-600 font-semibold dark:text-primary-100" };
var _hoisted_15 = { class: "inline text-nowrap text-primary-600 font-semibold dark:text-primary-100" };
var _hoisted_16 = ["aria-label"];
var _hoisted_17 = {
	key: 0,
	class: "overflow-hidden space-y-2"
};
var _hoisted_18 = { class: "text-primary-600 font-semibold dark:text-primary-100" };
var _hoisted_19 = { class: "text-primary-600 font-semibold dark:text-primary-100" };
var _hoisted_20 = { class: "inline text-nowrap text-primary-600 font-semibold dark:text-primary-100" };
var _hoisted_21 = ["aria-label"];
var _hoisted_22 = { class: "mt-3 flex flex-col gap-2 sm:flex-row" };
var _hoisted_23 = { class: "flex items-center gap-2 whitespace-nowrap px-2" };
var _hoisted_24 = { class: "whitespace-nowrap text-sm" };
//#endregion
//#region src/renderer/pages/notice/fade-on-hover.vue
var fade_on_hover_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "fade-on-hover",
	setup(__props) {
		const context = useElectronEventaContext();
		const sendAction = useElectronEventaInvoke(noticeWindowEventa.windowAction, context.value);
		const notifyMounted = useElectronEventaInvoke(noticeWindowEventa.pageMounted, context.value);
		const notifyUnmounted = useElectronEventaInvoke(noticeWindowEventa.pageUnmounted, context.value);
		const route = useRoute();
		const { t } = useI18n();
		const controlsIslandStore = useControlsIslandStore();
		const dontShowItAgainNoticeFadeOnHoverPending = ref(false);
		const { dontShowItAgainNoticeFadeOnHover } = storeToRefs(controlsIslandStore);
		const descriptionContainerRef = ref();
		const { isOutside } = useMouseInElement(descriptionContainerRef);
		const descriptionOpen = refDebounced(computed(() => !isOutside.value), 80);
		const isDark = useDark({ disableTransition: false });
		const requestId = ref(null);
		const waitingForRequest = computed(() => !requestId.value);
		onMounted(async () => {
			try {
				const pending = await notifyMounted({ id: (typeof route.query.id === "string" ? route.query.id : Array.isArray(route.query.id) ? route.query.id[0] : null) ?? void 0 });
				if (pending?.id && pending.type === "fade-on-hover") requestId.value = pending.id;
			} catch (error) {
				console.warn("Failed to notify notice window mounted:", error);
			}
		});
		onBeforeUnmount(async () => {
			try {
				await notifyUnmounted({ id: void 0 });
			} catch {}
		});
		async function handleAction(action) {
			const id = requestId.value;
			if (!id) {
				window.close();
				return;
			}
			try {
				if (action === "confirm") dontShowItAgainNoticeFadeOnHover.value = dontShowItAgainNoticeFadeOnHoverPending.value;
				await sendAction({
					id,
					action
				});
			} catch (error) {
				console.warn("Failed to notify main process of notice action:", error);
			} finally {
				window.close();
			}
		}
		return (_ctx, _cache) => {
			const _component_i18n_t = resolveComponent("i18n-t");
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [
				createBaseVNode("div", _hoisted_3, [createBaseVNode("video", {
					src: unref(isDark) ? unref(tutorial_fade_on_hover_dark_default) : unref(tutorial_fade_on_hover_light_default),
					autoplay: "",
					muted: "",
					loop: "",
					class: "h-full w-full object-cover"
				}, null, 8, _hoisted_4)]),
				createBaseVNode("div", { class: normalizeClass([["pointer-events-none absolute left-0 top-0", "h-100dvh w-100dvw"], "heading-backdrop"]) }),
				createBaseVNode("div", _hoisted_5, [
					createBaseVNode("div", _hoisted_6, [withDirectives((openBlock(), createElementBlock("div", _hoisted_7, [..._cache[2] || (_cache[2] = [createTextVNode(" Tutorial ", -1), createBaseVNode("div", { class: "h-1.5 w-1.5 rounded-full bg-primary-300 shadow-[0_0_12px_rgba(0,0,0,0.35)]" }, null, -1)])])), [[_directive_motion]])]),
					withDirectives((openBlock(), createElementBlock("div", _hoisted_8, [createTextVNode(toDisplayString(unref(t)("tamagotchi.stage.notice.fade-on-hover.title")), 1)])), [[_directive_motion]]),
					_cache[3] || (_cache[3] = createBaseVNode("div", { class: "flex-1" }, null, -1)),
					createBaseVNode("div", _hoisted_9, [withDirectives((openBlock(), createElementBlock("div", {
						ref_key: "descriptionContainerRef",
						ref: descriptionContainerRef,
						initial: {
							opacity: 0,
							x: -16,
							width: "25%"
						},
						enter: {
							opacity: 1,
							x: 0,
							width: "75%"
						},
						duration: 650,
						delay: 100,
						transition: "all ease-out",
						class: normalizeClass([
							"flex flex-col overflow-hidden",
							"w-full",
							"bg-white/90 dark:bg-neutral-700/90",
							"backdrop-blur-sm shadow-lg",
							"px-3 py-2 sm:px-4 sm:py-3",
							"rounded-lg"
						])
					}, [createBaseVNode("div", _hoisted_10, [createBaseVNode("div", _hoisted_11, [createBaseVNode("div", _hoisted_12, [!unref(descriptionOpen) ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(_component_i18n_t, {
						keypath: "tamagotchi.stage.notice.fade-on-hover.opacity",
						tag: "div"
					}, {
						value: withCtx(() => [createBaseVNode("span", _hoisted_13, toDisplayString(unref(t)("tamagotchi.stage.notice.fade-on-hover.value")), 1)]),
						targets: withCtx(() => [createBaseVNode("span", _hoisted_14, toDisplayString(unref(t)("tamagotchi.stage.notice.fade-on-hover.targets")), 1)]),
						_: 1
					}), createVNode(_component_i18n_t, {
						keypath: "tamagotchi.stage.notice.fade-on-hover.toggle",
						tag: "div"
					}, {
						controls: withCtx(() => [createBaseVNode("span", _hoisted_15, toDisplayString(unref(t)("tamagotchi.stage.notice.fade-on-hover.controls-label")), 1)]),
						icon: withCtx(() => [createBaseVNode("div", {
							"i-ph:eye-slash": "",
							class: "inline-block align-middle",
							"aria-label": unref(t)("tamagotchi.stage.notice.fade-on-hover.icon-label")
						}, null, 8, _hoisted_16)]),
						_: 1
					})], 64)) : createCommentVNode("", true)]), !unref(descriptionOpen) ? (openBlock(), createBlock(unref(button_default), {
						key: 0,
						size: "sm",
						label: unref(t)("tamagotchi.stage.notice.fade-on-hover.confirm")
					}, null, 8, ["label"])) : createCommentVNode("", true)]), createVNode(unref(transition_vertical_default), null, {
						default: withCtx(() => [unref(descriptionOpen) ? (openBlock(), createElementBlock("div", _hoisted_17, [
							createBaseVNode("div", null, toDisplayString(unref(t)("tamagotchi.stage.notice.fade-on-hover.intro")), 1),
							createVNode(_component_i18n_t, {
								keypath: "tamagotchi.stage.notice.fade-on-hover.opacity",
								tag: "div"
							}, {
								value: withCtx(() => [createBaseVNode("span", _hoisted_18, toDisplayString(unref(t)("tamagotchi.stage.notice.fade-on-hover.value")), 1)]),
								targets: withCtx(() => [createBaseVNode("span", _hoisted_19, toDisplayString(unref(t)("tamagotchi.stage.notice.fade-on-hover.targets")), 1)]),
								_: 1
							}),
							createVNode(_component_i18n_t, {
								keypath: "tamagotchi.stage.notice.fade-on-hover.toggle",
								tag: "div"
							}, {
								controls: withCtx(() => [createBaseVNode("span", _hoisted_20, toDisplayString(unref(t)("tamagotchi.stage.notice.fade-on-hover.controls-label")), 1)]),
								icon: withCtx(() => [createBaseVNode("div", {
									"i-ph:eye-slash": "",
									class: "inline-block align-middle text-primary-600 dark:text-primary-100",
									"aria-label": unref(t)("tamagotchi.stage.notice.fade-on-hover.icon-label")
								}, null, 8, _hoisted_21)]),
								_: 1
							}),
							createBaseVNode("div", _hoisted_22, [createVNode(unref(button_default), {
								variant: "primary",
								size: "md",
								block: "",
								label: unref(t)("tamagotchi.stage.notice.fade-on-hover.confirm"),
								disabled: waitingForRequest.value,
								loading: waitingForRequest.value,
								onClick: _cache[0] || (_cache[0] = ($event) => handleAction("confirm"))
							}, null, 8, [
								"label",
								"disabled",
								"loading"
							]), createBaseVNode("div", _hoisted_23, [createVNode(unref(checkbox_default), {
								modelValue: dontShowItAgainNoticeFadeOnHoverPending.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => dontShowItAgainNoticeFadeOnHoverPending.value = $event)
							}, null, 8, ["modelValue"]), createBaseVNode("div", _hoisted_24, toDisplayString(unref(t)("tamagotchi.stage.notice.fade-on-hover.dont-show-again")), 1)])])
						])) : createCommentVNode("", true)]),
						_: 1
					})])])), [[_directive_motion]])])
				])
			])]);
		};
	}
}), [["__scopeId", "data-v-7d850c7f"]]);
//#endregion
export { fade_on_hover_default as default };
