import { A as defineComponent, O as createVNode, jt as unref, q as openBlock, w as createElementBlock } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as RouterView } from "./vue-router-CDAOT5pG.js";
//#region ../../packages/stage-layouts/src/layouts/stage.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	"h-full": "",
	"font-cute": ""
};
//#endregion
//#region ../../packages/stage-layouts/src/layouts/stage.vue
var stage_default = /* @__PURE__ */ defineComponent({
	__name: "stage",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("main", _hoisted_1, [createVNode(unref(RouterView))]);
		};
	}
});
//#endregion
export { stage_default as default };
