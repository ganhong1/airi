import { A as defineComponent, S as createBlock, X as renderSlot, jt as unref, q as openBlock, ut as withCtx, z as mergeProps } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { $ as Primitive, st as useForwardExpose } from "./src-B9AWYGn3.js";
import { o as injectDialogRootContext } from "./DialogTitle-wcu4825U.js";
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Dialog/DialogClose.js
var DialogClose_default = /* @__PURE__ */ defineComponent({
	__name: "DialogClose",
	props: {
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "button"
		}
	},
	setup(__props) {
		const props = __props;
		useForwardExpose();
		const rootContext = injectDialogRootContext();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Primitive), mergeProps(props, {
				type: _ctx.as === "button" ? "button" : void 0,
				onClick: _cache[0] || (_cache[0] = ($event) => unref(rootContext).onOpenChange(false))
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, ["type"]);
		};
	}
});
//#endregion
export { DialogClose_default as t };
