import { A as defineComponent, Ft as normalizeStyle, It as toDisplayString, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { d as useElectronWindowBounds, o as useElectronMouse, u as useElectronRelativeMouse } from "./dist-INtvO99j.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/devtools/use-electron-relative-mouse.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "space-y-6" };
var _hoisted_2 = { class: "rounded bg-neutral-100 p-3 text-xs font-mono space-y-2 dark:bg-neutral-800" };
var _hoisted_3 = { class: "border-t border-neutral-300 pt-2 dark:border-neutral-700" };
var _hoisted_4 = {
	class: "relative border-2 border-neutral-300 rounded bg-white p-8 dark:border-neutral-700 dark:bg-neutral-950",
	style: { "height": "400px" }
};
var _hoisted_5 = { class: "absolute inset-8 border-2 border-primary-500 rounded bg-primary-50/20 dark:bg-primary-950/20" };
var _hoisted_6 = { class: "absolute left-0 text-xs text-primary-600 font-semibold -top-6" };
var _hoisted_7 = { class: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" };
var _hoisted_8 = { class: "absolute left-1/2 top-6 whitespace-nowrap text-[10px] text-neutral-500 -translate-x-1/2" };
var _hoisted_9 = { class: "absolute left-4 whitespace-nowrap text-[10px] text-green-600 font-semibold -top-1" };
var _hoisted_10 = { class: "absolute text-[10px] text-neutral-500 -right-5 -top-5" };
var _hoisted_11 = { class: "absolute text-[10px] text-neutral-500 -bottom-5 -left-5" };
var _hoisted_12 = { class: "absolute text-[10px] text-neutral-500 -bottom-5 -right-5" };
var use_electron_relative_mouse_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "use-electron-relative-mouse",
	setup(__props) {
		const { x: cursorX, y: cursorY } = useElectronMouse();
		const windowRelativeMouse = useElectronRelativeMouse();
		const windowBounds = useElectronWindowBounds();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [
				_cache[0] || (_cache[0] = createBaseVNode("div", null, "windowX = screenX - windowBounds.x", -1)),
				_cache[1] || (_cache[1] = createBaseVNode("div", null, "windowY = screenY - windowBounds.y", -1)),
				createBaseVNode("div", _hoisted_3, [createBaseVNode("div", null, toDisplayString(unref(windowRelativeMouse).x.value) + " = " + toDisplayString(unref(cursorX)) + " - " + toDisplayString(unref(windowBounds).x.value), 1), createBaseVNode("div", null, toDisplayString(unref(windowRelativeMouse).y.value) + " = " + toDisplayString(unref(cursorY)) + " - " + toDisplayString(unref(windowBounds).y.value), 1)])
			]), createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [
				createBaseVNode("div", _hoisted_6, " Window (" + toDisplayString(unref(windowBounds).width.value) + "×" + toDisplayString(unref(windowBounds).height.value) + ") ", 1),
				createBaseVNode("div", _hoisted_7, [
					_cache[2] || (_cache[2] = createBaseVNode("div", { class: "h-8 w-0.5 bg-neutral-300 dark:bg-neutral-700" }, null, -1)),
					_cache[3] || (_cache[3] = createBaseVNode("div", { class: "absolute left-1/2 top-1/2 h-0.5 w-8 bg-neutral-300 -translate-x-1/2 -translate-y-1/2 dark:bg-neutral-700" }, null, -1)),
					createBaseVNode("div", _hoisted_8, " Center (" + toDisplayString(Math.round(unref(windowBounds).width.value / 2)) + ", " + toDisplayString(Math.round(unref(windowBounds).height.value / 2)) + ") ", 1)
				]),
				createBaseVNode("div", {
					class: "absolute h-3 w-3 border-2 border-green-600 rounded-full bg-green-500 -translate-x-1/2 -translate-y-1/2",
					style: normalizeStyle({
						left: `${Math.max(0, Math.min(100, unref(windowRelativeMouse).x.value / unref(windowBounds).width.value * 100))}%`,
						top: `${Math.max(0, Math.min(100, unref(windowRelativeMouse).y.value / unref(windowBounds).height.value * 100))}%`
					})
				}, [createBaseVNode("div", _hoisted_9, " (" + toDisplayString(Math.round(unref(windowRelativeMouse).x.value)) + ", " + toDisplayString(Math.round(unref(windowRelativeMouse).y.value)) + ") ", 1)], 4),
				_cache[4] || (_cache[4] = createBaseVNode("div", { class: "absolute text-[10px] text-neutral-500 -left-5 -top-5" }, " (0, 0) ", -1)),
				createBaseVNode("div", _hoisted_10, " (" + toDisplayString(unref(windowBounds).width.value) + ", 0) ", 1),
				createBaseVNode("div", _hoisted_11, " (0, " + toDisplayString(unref(windowBounds).height.value) + ") ", 1),
				createBaseVNode("div", _hoisted_12, " (" + toDisplayString(unref(windowBounds).width.value) + ", " + toDisplayString(unref(windowBounds).height.value) + ") ", 1)
			]), _cache[5] || (_cache[5] = createBaseVNode("div", { class: "absolute left-0 text-xs text-neutral-600 -bottom-6 dark:text-neutral-400" }, " Green dot shows current window-relative cursor position ", -1))])]);
		};
	}
});
//#endregion
//#region src/renderer/pages/devtools/use-electron-relative-mouse.vue
if (typeof route_block_default === "function") route_block_default(use_electron_relative_mouse_vue_vue_type_script_setup_true_lang_default);
var use_electron_relative_mouse_default = use_electron_relative_mouse_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { use_electron_relative_mouse_default as default };
