import { A as defineComponent, O as createVNode, St as ref, jt as unref, ot as watch, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { E as field_combobox_select_default } from "./src-B9AWYGn3.js";
import { a as useElectronEventaInvoke } from "./dist-INtvO99j.js";
import { t as electron } from "./dist-D_dVQJ30.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/inlay/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "p-4" };
var _hoisted_2 = { class: "space-y-2" };
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const setVibrancy = useElectronEventaInvoke(electron.window.setVibrancy);
		const setBackgroundMaterial = useElectronEventaInvoke(electron.window.setBackgroundMaterial);
		const vibrancy = ref();
		const backgroundMaterial = ref();
		watch(vibrancy, (newVibrancy) => {
			setVibrancy([newVibrancy ?? null]);
		});
		watch(backgroundMaterial, (newBackgroundMaterial) => {
			if (!newBackgroundMaterial) return;
			setBackgroundMaterial([newBackgroundMaterial]);
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				_cache[2] || (_cache[2] = createBaseVNode("div", { class: "drag-region" }, null, -1)),
				_cache[3] || (_cache[3] = createBaseVNode("div", { class: "py-4" }, [createBaseVNode("h1", null, "Spotlight"), createBaseVNode("p", null, "This is the Spotlight page.")], -1)),
				createBaseVNode("div", _hoisted_2, [createVNode(unref(field_combobox_select_default), {
					modelValue: vibrancy.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => vibrancy.value = $event),
					label: "Vibrancy",
					description: "Set the vibrancy effect of the window.",
					options: [
						{
							label: "titlebar",
							value: "titlebar"
						},
						{
							label: "selection",
							value: "selection"
						},
						{
							label: "menu",
							value: "menu"
						},
						{
							label: "popover",
							value: "popover"
						},
						{
							label: "sidebar",
							value: "sidebar"
						},
						{
							label: "header",
							value: "header"
						},
						{
							label: "sheet",
							value: "sheet"
						},
						{
							label: "window",
							value: "window"
						},
						{
							label: "hud",
							value: "hud"
						},
						{
							label: "fullscreen-ui",
							value: "fullscreen-ui"
						},
						{
							label: "tooltip",
							value: "tooltip"
						},
						{
							label: "content",
							value: "content"
						},
						{
							label: "under-window",
							value: "under-window"
						},
						{
							label: "under-page",
							value: "under-page"
						}
					]
				}, null, 8, ["modelValue"]), createVNode(unref(field_combobox_select_default), {
					modelValue: backgroundMaterial.value,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => backgroundMaterial.value = $event),
					label: "Background Material",
					description: "Set the background material of the window.",
					options: [
						{
							label: "auto",
							value: "auto"
						},
						{
							label: "none",
							value: "none"
						},
						{
							label: "mica",
							value: "mica"
						},
						{
							label: "acrylic",
							value: "acrylic"
						},
						{
							label: "tabbed",
							value: "tabbed"
						}
					]
				}, null, 8, ["modelValue"])])
			]);
		};
	}
});
//#endregion
//#region src/renderer/pages/inlay/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var inlay_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { inlay_default as default };
