import { A as defineComponent, C as createCommentVNode, Nt as normalizeClass, X as renderSlot, b as computed, it as useSlots, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import "./src-B9AWYGn3.js";
//#region ../../packages/stage-ui/src/components/auth/providers.ts
var defaultSignInProviders = [{
	id: "google",
	name: "Google",
	icon: "i-simple-icons-google"
}, {
	id: "github",
	name: "GitHub",
	icon: "i-simple-icons-github"
}];
//#endregion
//#region ../../packages/stage-ui/src/components/misc/alert.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "flex items-center gap-1.5 font-medium" };
var _hoisted_2 = {
	key: 0,
	class: "px-1 text-sm"
};
//#endregion
//#region ../../packages/stage-ui/src/components/misc/alert.vue
var alert_default = /* @__PURE__ */ defineComponent({
	__name: "alert",
	props: { type: {} },
	setup(__props) {
		const props = __props;
		const slots = useSlots();
		const containerClass = computed(() => {
			switch (props.type) {
				case "error": return " bg-red-50/50 dark:bg-red-900/20";
				case "warning": return " bg-amber-50/50 dark:bg-amber-900/20";
				case "success": return " bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300";
				case "info": return " bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
				case "loading": return " bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300";
			}
			return "";
		});
		const iconClass = computed(() => {
			switch (props.type) {
				case "error": return "i-solar:close-circle-bold-duotone text-red-400 dark:text-red-400";
				case "warning": return "i-solar:danger-circle-bold-duotone text-amber-400 dark:text-amber-400";
				case "success": return "i-solar:check-circle-bold-duotone text-green-400 dark:text-green-400";
				case "info": return "i-solar:info-circle-bold-duotone text-blue-400 dark:text-blue-400";
				case "loading": return "i-svg-spinners:3-dots-fade text-blue-400 dark:text-blue-400";
			}
			return "";
		});
		const titleClass = computed(() => {
			switch (props.type) {
				case "error": return "text-red-600 dark:text-red-400";
				case "warning": return "text-amber-600 dark:text-amber-400";
				case "success": return "text-green-600 dark:text-green-400";
				case "info": return "text-blue-600 dark:text-blue-400";
				case "loading": return "text-blue-600 dark:text-blue-400";
			}
			return "";
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(["flex flex-col gap-3 rounded-xl p-2", containerClass.value]) }, [createBaseVNode("div", _hoisted_1, [createBaseVNode("div", { class: normalizeClass(["text-2xl", iconClass.value]) }, null, 2), createBaseVNode("div", { class: normalizeClass(titleClass.value) }, [renderSlot(_ctx.$slots, "title")], 2)]), unref(slots).content ? (openBlock(), createElementBlock("div", _hoisted_2, [renderSlot(_ctx.$slots, "content")])) : createCommentVNode("", true)], 2);
		};
	}
});
//#endregion
export { defaultSignInProviders as n, alert_default as t };
