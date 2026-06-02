import { A as defineComponent, O as createVNode, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as RouterView } from "./vue-router-CDAOT5pG.js";
//#region ../../packages/stage-layouts/src/layouts/home.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	style: {
		paddingBottom: "env(safe-area-inset-bottom, 0px)",
		paddingTop: "env(safe-area-inset-top, 0px)",
		paddingRight: "env(safe-area-inset-right, 0px)",
		paddingLeft: "env(safe-area-inset-left, 0px)"
	},
	"h-full": ""
};
var _hoisted_2 = {
	class: "px-3 py-2 md:px-5 md:py-5",
	flex: "~ col",
	"h-full": ""
};
//#endregion
//#region ../../packages/stage-layouts/src/layouts/home.vue
var home_default = /* @__PURE__ */ defineComponent({
	__name: "home",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createVNode(unref(RouterView))])]);
		};
	}
});
//#endregion
export { home_default as default };
