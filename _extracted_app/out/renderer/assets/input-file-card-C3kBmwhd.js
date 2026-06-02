import { A as defineComponent, Nt as normalizeClass, S as createBlock, St as ref, X as renderSlot, it as useSlots, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { B as useDebounce } from "./dist-BtQB_GF6.js";
//#region ../../packages/ui/src/components/form/input/basic-input-file.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = ["accept", "multiple"];
//#endregion
//#region ../../packages/ui/src/components/form/input/basic-input-file.vue
var basic_input_file_default = /* @__PURE__ */ defineComponent({
	__name: "basic-input-file",
	props: {
		class: {},
		isDraggingClasses: {},
		isNotDraggingClasses: {},
		accept: {},
		multiple: { type: Boolean },
		modelValue: {}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const files = ref([]);
		const firstFile = ref();
		const isDragging = ref(false);
		const isDraggingDebounced = useDebounce(isDragging, 150);
		function handleFileChange(e) {
			const input = e.target;
			if (!input.files) return;
			files.value = [];
			for (let i = 0; i < input.files.length; i++) files.value.push(input.files[i]);
			emit("update:modelValue", files.value);
			if (files.value.length > 0) firstFile.value = files.value[0];
			isDragging.value = false;
			input.value = "";
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("label", {
				class: normalizeClass([
					"relative",
					"cursor-pointer",
					props.class,
					isDragging.value ? [...Array.isArray(__props.isDraggingClasses) ? __props.isDraggingClasses : [__props.isDraggingClasses]] : [...Array.isArray(__props.isNotDraggingClasses) ? __props.isNotDraggingClasses : [__props.isNotDraggingClasses]]
				]),
				onDragover: _cache[0] || (_cache[0] = ($event) => isDragging.value = true),
				onDragleave: _cache[1] || (_cache[1] = ($event) => isDragging.value = false)
			}, [createBaseVNode("input", {
				type: "file",
				accept: __props.accept,
				multiple: __props.multiple,
				class: "absolute inset-0 h-0 w-0 cursor-pointer appearance-none opacity-0",
				onChange: handleFileChange
			}, null, 40, _hoisted_1$1), renderSlot(_ctx.$slots, "default", {
				isDragging: unref(isDraggingDebounced),
				firstFile: firstFile.value,
				files: files.value
			})], 34);
		};
	}
});
//#endregion
//#region ../../packages/ui/src/components/form/input/input-file-card.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	key: 0,
	text: "center",
	"text-sm": ""
};
var _hoisted_2 = {
	key: 1,
	text: "center",
	"text-sm": ""
};
//#endregion
//#region ../../packages/ui/src/components/form/input/input-file-card.vue
var input_file_card_default = /* @__PURE__ */ defineComponent({
	__name: "input-file-card",
	props: {
		accept: {},
		multiple: { type: Boolean }
	},
	setup(__props) {
		const slots = useSlots();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(basic_input_file_default, {
				class: normalizeClass([
					"min-h-[120px] flex flex-col cursor-pointer items-center justify-center rounded-xl p-6",
					"border-dashed border-2",
					"transition-all duration-300",
					"opacity-95",
					"hover:scale-100 hover:opacity-100 hover:shadow-md hover:dark:shadow-lg"
				]),
				"is-not-dragging-classes": ["border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-700", "bg-white/60 dark:bg-black/30 hover:bg-white/80 dark:hover:bg-black/40"],
				"is-dragging-classes": ["border-primary-400 dark:border-primary-600 hover:border-primary-300 dark:hover:border-primary-700", "bg-primary-50/5 dark:bg-primary-900/5"],
				accept: __props.accept,
				multiple: __props.multiple
			}, {
				default: withCtx(({ isDragging }) => [unref(slots).default ? renderSlot(_ctx.$slots, "default", {
					key: 0,
					isDragging
				}) : (openBlock(), createElementBlock("div", {
					key: 1,
					class: normalizeClass(["flex flex-col items-center", [isDragging ? "text-primary-500 dark:text-primary-400" : "text-neutral-400 dark:text-neutral-500"]])
				}, [
					_cache[0] || (_cache[0] = createBaseVNode("div", {
						"i-solar:upload-square-line-duotone": "",
						"mb-2": "",
						"text-5xl": ""
					}, null, -1)),
					_cache[1] || (_cache[1] = createBaseVNode("p", {
						"font-medium": "",
						text: "center lg"
					}, " Upload ", -1)),
					isDragging ? (openBlock(), createElementBlock("p", _hoisted_1, " Release to upload ")) : (openBlock(), createElementBlock("p", _hoisted_2, " Click or drag and drop a file here "))
				], 2))]),
				_: 3
			}, 8, ["accept", "multiple"]);
		};
	}
});
//#endregion
export { input_file_card_default as t };
