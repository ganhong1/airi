import { A as defineComponent, It as toDisplayString, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { o as useElectronMouse } from "./dist-INtvO99j.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/devtools/use-window-mouse.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "flex flex-col md:flex-row" };
var _hoisted_2 = { class: "flex justify-center gap-3" };
var use_window_mouse_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "use-window-mouse",
	setup(__props) {
		const { x, y } = useElectronMouse();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", null, [createBaseVNode("div", _hoisted_2, toDisplayString(unref(x)) + ", " + toDisplayString(unref(y)), 1)])]);
		};
	}
});
//#endregion
//#region src/renderer/pages/devtools/use-window-mouse.vue
if (typeof route_block_default === "function") route_block_default(use_window_mouse_vue_vue_type_script_setup_true_lang_default);
var use_window_mouse_default = use_window_mouse_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { use_window_mouse_default as default };
