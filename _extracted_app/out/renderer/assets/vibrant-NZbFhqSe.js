import { A as defineComponent, C as createCommentVNode, Ft as normalizeStyle, It as toDisplayString, O as createVNode, St as ref, Y as renderList, h as Fragment, jt as unref, ot as watch, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import "./src-B9AWYGn3.js";
import { t as input_file_card_default } from "./input-file-card-C3kBmwhd.js";
import { t as Vibrant } from "./browser-DgoL7Ktq.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/devtools/vibrant.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	flex: "",
	"flex-col": "",
	"gap-4": ""
};
var _hoisted_2 = {
	border: "2 solid neutral-200 dark:neutral-800",
	bg: "neutral-50 dark:neutral-900",
	"w-full": "",
	flex: "",
	"gap-2": "",
	"rounded-lg": "",
	"p-4": ""
};
var _hoisted_3 = {
	border: "2 solid neutral-200 dark:neutral-800",
	bg: "neutral-50 dark:neutral-900",
	"w-full": "",
	flex: "",
	"gap-2": "",
	"rounded-lg": "",
	"p-4": ""
};
var _hoisted_4 = {
	flex: "",
	"gap-2": ""
};
var _hoisted_5 = {
	"h-60": "",
	border: "2 solid neutral-200 dark:neutral-800",
	bg: "neutral-50 dark:neutral-900",
	"rounded-lg": ""
};
var _hoisted_6 = ["src"];
var vibrant_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "vibrant",
	setup(__props) {
		const files = ref([]);
		const image = ref();
		const colors = ref([]);
		const colorsDebug = ref([]);
		function handleFileChange(file) {
			const img = new Image();
			img.src = URL.createObjectURL(file);
			img.onload = handleImageLoad;
			image.value = img;
		}
		async function handleImageLoad() {
			if (!image.value) return;
			const palette = await new Vibrant(image.value).getPalette();
			colors.value = Object.values(palette).map((color) => color?.hex).filter((it) => typeof it === "string");
			colorsDebug.value = Object.values(palette).map((color) => JSON.stringify(color));
		}
		watch(files, (files) => {
			handleFileChange(files[0]);
		}, { deep: true });
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [(openBlock(true), createElementBlock(Fragment, null, renderList(colors.value, (color, index) => {
					return openBlock(), createElementBlock("div", {
						key: index,
						style: normalizeStyle({ backgroundColor: color }),
						"size-20": "",
						"rounded-full": ""
					}, null, 4);
				}), 128))]),
				createBaseVNode("div", _hoisted_3, toDisplayString(colorsDebug.value), 1),
				createBaseVNode("div", _hoisted_4, [createVNode(unref(input_file_card_default), {
					modelValue: files.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => files.value = $event),
					"h-60": "",
					"w-full": ""
				}, null, 8, ["modelValue"])]),
				createBaseVNode("div", _hoisted_5, [image.value ? (openBlock(), createElementBlock("img", {
					key: 0,
					src: image.value.src,
					"h-full": "",
					"w-full": "",
					"object-contain": ""
				}, null, 8, _hoisted_6)) : createCommentVNode("", true)])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/vibrant.vue
if (typeof route_block_default === "function") route_block_default(vibrant_vue_vue_type_script_setup_true_lang_default);
var vibrant_default = vibrant_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { vibrant_default as default };
