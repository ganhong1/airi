import { A as defineComponent, C as createCommentVNode, It as toDisplayString, St as ref, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { l as useClipboard } from "./dist-BtQB_GF6.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/devtools/image.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	bg: "neutral-100",
	flex: "~ col",
	"items-center": "",
	"justify-center": "",
	"rounded-lg": "",
	"px-4": "",
	"py-3": ""
};
var _hoisted_2 = { key: 0 };
var _hoisted_3 = ["src"];
var _hoisted_4 = {
	bg: "neutral-100",
	class: "text-wrap-any",
	"max-h": "100",
	"overflow-scroll": "",
	"rounded-lg": "",
	"text-wrap": "",
	"text-black": "",
	"font-mono": ""
};
var image_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "image",
	setup(__props) {
		const image = ref();
		const imageDataURL = ref("");
		const { copy } = useClipboard({ source: imageDataURL });
		async function readAsDataURL(file) {
			return new Promise((resolve, reject) => {
				const reader = new FileReader();
				reader.onload = (e) => {
					resolve(e.target?.result?.toString() || "");
				};
				reader.onerror = (e) => {
					reject(e);
				};
				reader.readAsDataURL(file);
			});
		}
		async function handleFileChange(event) {
			const file = event.target.files?.[0];
			if (file) {
				image.value = file;
				imageDataURL.value = await readAsDataURL(file);
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [createBaseVNode("label", _hoisted_1, [createBaseVNode("input", {
				type: "file",
				accept: "image/*",
				hidden: "",
				onChange: handleFileChange
			}, null, 32), _cache[1] || (_cache[1] = createBaseVNode("span", null, "Upload Image", -1))]), imageDataURL.value ? (openBlock(), createElementBlock("div", _hoisted_2, [
				createBaseVNode("img", {
					src: imageDataURL.value,
					alt: "Uploaded Image",
					"w-100": ""
				}, null, 8, _hoisted_3),
				createBaseVNode("pre", _hoisted_4, "        " + toDisplayString(imageDataURL.value) + "\n      ", 1),
				createBaseVNode("button", {
					bg: "primary-500",
					text: "white",
					"mt-4": "",
					"rounded-lg": "",
					"px-4": "",
					"py-2": "",
					onClick: _cache[0] || (_cache[0] = () => unref(copy)())
				}, " Copy Data URL ")
			])) : createCommentVNode("", true)]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/image.vue
if (typeof route_block_default === "function") route_block_default(image_vue_vue_type_script_setup_true_lang_default);
var image_default = /* @__PURE__ */ _plugin_vue_export_helper_default(image_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b17b0808"]]);
//#endregion
export { image_default as default };
