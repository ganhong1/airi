import { A as defineComponent, B as nextTick, C as createCommentVNode, D as createTextVNode, Ft as normalizeStyle, G as onUnmounted, It as toDisplayString, Nt as normalizeClass, O as createVNode, Ot as toRefs, Q as resolveDirective, R as mergeModels, S as createBlock, St as ref, W as onMounted, X as renderSlot, Y as renderList, _t as isRef, b as computed, dt as withDirectives, f as withKeys, h as Fragment, jt as unref, ot as watch, q as openBlock, rt as useModel, ut as withCtx, w as createElementBlock, x as createBaseVNode, z as mergeProps } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { D as DialogTrigger_default, _ as DropdownMenuTrigger_default, a as St, b as DropdownMenuContent_default, c as property_point_default, d as container_default, i as Nt, l as property_number_default, n as Bt, o as section_default, r as Ct, t as ColorPalette_default, u as property_color_default, v as DropdownMenuPortal_default, x as DropdownMenuRoot_default, y as DropdownMenuItem_default } from "./widgets-3W1yaz7i.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { $ as Primitive, D as field_checkbox_default, E as field_combobox_select_default, I as VisuallyHiddenInput_default, L as VisuallyHidden_default, Q as usePrimitiveElement, X as useFocusOutside, Z as usePointerDownOutside, ct as useFormControl, dt as useDirection, f as select_tab_default, k as checkbox_default, mt as createContext, nt as useKbd, o as callout_default, s as button_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { c as useBroadcastChannel, w as useVModel } from "./dist-BtQB_GF6.js";
import { a as DialogRoot_default, i as DialogContent_default, n as DialogPortal_default, r as DialogOverlay_default, t as DialogTitle_default } from "./DialogTitle-wcu4825U.js";
import { b as useScreenSafeArea, g as useMediaQuery, m as useFileDialog, y as useResizeObserver } from "./dist-DIYAkTi9.js";
import { a as useElectronEventaInvoke } from "./dist-INtvO99j.js";
import { t as useSettings } from "./settings-CiQYUc5J.js";
import { s as useBreakpoints } from "./auth-CumuFchV.js";
import { n as DisplayModelFormat, r as useDisplayModelsStore } from "./stage-model-lhrpAROA.js";
import { t as useAiriCardStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { g as electronGodotStageStart, h as electronGodotStageGetStatus, m as electronGodotStageApplySceneInput, v as electronGodotStageStop } from "./eventa-BjVtX3qO.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { r as useModelStore } from "./src-DqY8Uw6a.js";
import { n as createEmptyModelSettingsRuntimeSnapshot, t as modelSettingsRuntimeSnapshotChannelName } from "./model-settings-runtime-pWwEL5Su.js";
import { i as useExpressionStore, n as defaultModelParameters, o as validateLive2DZip, r as useLive2d } from "./src-mEK1UAhH.js";
import { t as OPFSCache } from "./live2d-opfs-registration-D-NdHuJg.js";

//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Editable/EditableRoot.js
var [injectEditableRootContext, provideEditableRootContext] = /* @__PURE__ */ createContext("EditableRoot");
var EditableRoot_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "EditableRoot",
	props: {
		defaultValue: {
			type: String,
			required: false
		},
		modelValue: {
			type: [String, null],
			required: false
		},
		placeholder: {
			type: [String, Object],
			required: false,
			default: "Enter text..."
		},
		dir: {
			type: String,
			required: false
		},
		disabled: {
			type: Boolean,
			required: false,
			default: false
		},
		readonly: {
			type: Boolean,
			required: false
		},
		activationMode: {
			type: String,
			required: false,
			default: "focus"
		},
		selectOnFocus: {
			type: Boolean,
			required: false,
			default: false
		},
		submitMode: {
			type: String,
			required: false,
			default: "blur"
		},
		startWithEditMode: {
			type: Boolean,
			required: false
		},
		maxLength: {
			type: Number,
			required: false
		},
		autoResize: {
			type: Boolean,
			required: false,
			default: false
		},
		id: {
			type: String,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "div"
		},
		name: {
			type: String,
			required: false
		},
		required: {
			type: Boolean,
			required: false,
			default: false
		}
	},
	emits: [
		"update:modelValue",
		"submit",
		"update:state"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const { id, name, defaultValue, startWithEditMode, placeholder: propPlaceholder, maxLength, disabled, dir: propDir, submitMode, activationMode, selectOnFocus, readonly, autoResize, required } = toRefs(props);
		const inputRef = ref();
		const dir = useDirection(propDir);
		const isEditing = ref(startWithEditMode.value ?? false);
		const modelValue = useVModel(props, "modelValue", emits, {
			defaultValue: defaultValue.value ?? "",
			passive: props.modelValue === void 0
		});
		const { primitiveElement, currentElement } = usePrimitiveElement();
		const isFormControl = useFormControl(currentElement);
		const placeholder = computed(() => {
			return typeof propPlaceholder.value === "string" ? {
				edit: propPlaceholder.value,
				preview: propPlaceholder.value
			} : propPlaceholder.value;
		});
		const inputValue = ref(modelValue.value);
		watch(() => modelValue.value, () => {
			inputValue.value = modelValue.value;
		}, {
			immediate: true,
			deep: true
		});
		function cancel() {
			isEditing.value = false;
			emits("update:state", "cancel");
		}
		function edit() {
			isEditing.value = true;
			inputValue.value = modelValue.value;
			emits("update:state", "edit");
		}
		function submit() {
			modelValue.value = inputValue.value;
			isEditing.value = false;
			emits("update:state", "submit");
			emits("submit", inputValue.value);
		}
		function handleDismiss() {
			if (isEditing.value) if (submitMode.value === "blur" || submitMode.value === "both") submit();
			else cancel();
		}
		const pointerDownOutside = usePointerDownOutside(() => handleDismiss(), currentElement, isEditing);
		const focusOutside = useFocusOutside(() => handleDismiss(), currentElement, isEditing);
		const isEmpty = computed(() => modelValue.value === "");
		__expose({
			submit,
			cancel,
			edit
		});
		provideEditableRootContext({
			id,
			name,
			disabled,
			isEditing,
			maxLength,
			modelValue,
			inputValue,
			placeholder,
			edit,
			cancel,
			submit,
			activationMode,
			submitMode,
			selectOnFocus,
			inputRef,
			startWithEditMode,
			isEmpty,
			readonly,
			autoResize
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Primitive), mergeProps(_ctx.$attrs, {
				ref_key: "primitiveElement",
				ref: primitiveElement,
				as: _ctx.as,
				"as-child": _ctx.asChild,
				dir: unref(dir),
				"data-dismissable-layer": "",
				onFocusCapture: unref(focusOutside).onFocusCapture,
				onBlurCapture: unref(focusOutside).onBlurCapture,
				onPointerdownCapture: unref(pointerDownOutside).onPointerDownCapture
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", {
					modelValue: unref(modelValue),
					isEditing: isEditing.value,
					isEmpty: isEmpty.value,
					submit,
					cancel,
					edit
				}), unref(isFormControl) && unref(name) ? (openBlock(), createBlock(unref(VisuallyHiddenInput_default), {
					key: 0,
					type: "text",
					value: unref(modelValue),
					name: unref(name),
					disabled: unref(disabled),
					required: unref(required)
				}, null, 8, [
					"value",
					"name",
					"disabled",
					"required"
				])) : createCommentVNode("v-if", true)]),
				_: 3
			}, 16, [
				"as",
				"as-child",
				"dir",
				"onFocusCapture",
				"onBlurCapture",
				"onPointerdownCapture"
			]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Editable/EditableArea.js
var EditableArea_default = /* @__PURE__ */ defineComponent({
	__name: "EditableArea",
	props: {
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "div"
		}
	},
	setup(__props) {
		const props = __props;
		const context = injectEditableRootContext();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Primitive), mergeProps(props, {
				"data-placeholder-shown": unref(context).isEditing.value ? void 0 : "",
				"data-focus": unref(context).isEditing.value ? "" : void 0,
				"data-focused": unref(context).isEditing.value ? "" : void 0,
				"data-empty": unref(context).isEmpty.value ? "" : void 0,
				"data-readonly": unref(context).readonly.value ? "" : void 0,
				"data-disabled": unref(context).disabled.value ? "" : void 0,
				style: unref(context).autoResize.value ? { display: "inline-grid" } : void 0
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, [
				"data-placeholder-shown",
				"data-focus",
				"data-focused",
				"data-empty",
				"data-readonly",
				"data-disabled",
				"style"
			]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Editable/EditableEditTrigger.js
var EditableEditTrigger_default = /* @__PURE__ */ defineComponent({
	__name: "EditableEditTrigger",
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
		const context = injectEditableRootContext();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Primitive), mergeProps(props, {
				"aria-label": "edit",
				"aria-disabled": unref(context).disabled.value ? "" : void 0,
				"data-disabled": unref(context).disabled.value ? "" : void 0,
				disabled: unref(context).disabled.value,
				type: _ctx.as === "button" ? "button" : void 0,
				hidden: unref(context).isEditing.value ? "" : void 0,
				onClick: unref(context).edit
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, () => [_cache[0] || (_cache[0] = createTextVNode("Edit"))])]),
				_: 3
			}, 16, [
				"aria-disabled",
				"data-disabled",
				"disabled",
				"type",
				"hidden",
				"onClick"
			]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Editable/EditableInput.js
var EditableInput_default = /* @__PURE__ */ defineComponent({
	__name: "EditableInput",
	props: {
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "input"
		}
	},
	setup(__props) {
		const props = __props;
		const kbd = useKbd();
		const context = injectEditableRootContext();
		const disabled = computed(() => context.disabled.value);
		const placeholder = computed(() => context.placeholder.value?.edit);
		const { primitiveElement, currentElement: inputRef } = usePrimitiveElement();
		onMounted(() => {
			context.inputRef.value = inputRef.value;
			if (context.startWithEditMode.value) {
				context.inputRef.value?.focus({ preventScroll: true });
				if (context.selectOnFocus.value) context.inputRef.value?.select();
			}
		});
		watch(context.isEditing, (value) => {
			if (value) nextTick(() => {
				context.inputRef.value?.focus({ preventScroll: true });
				if (context.selectOnFocus.value) context.inputRef.value?.select();
			});
		});
		function handleSubmitKeyDown(event) {
			if ((context.submitMode.value === "enter" || context.submitMode.value === "both") && event.key === kbd.ENTER && !event.shiftKey && !event.metaKey && !event.isComposing) context.submit();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Primitive), mergeProps({
				ref_key: "primitiveElement",
				ref: primitiveElement
			}, props, {
				value: unref(context).inputValue.value,
				placeholder: placeholder.value,
				disabled: disabled.value,
				maxlength: unref(context).maxLength.value,
				"data-disabled": disabled.value ? "" : void 0,
				"data-readonly": unref(context).readonly.value ? "" : void 0,
				readonly: unref(context).readonly.value,
				"aria-label": "editable input",
				hidden: unref(context).autoResize.value ? void 0 : !unref(context).isEditing.value,
				style: unref(context).autoResize.value ? {
					all: "unset",
					gridArea: "1 / 1 / auto / auto",
					visibility: !unref(context).isEditing.value ? "hidden" : void 0
				} : void 0,
				onInput: _cache[0] || (_cache[0] = ($event) => unref(context).inputValue.value = $event.target.value),
				onKeydown: [withKeys(handleSubmitKeyDown, ["enter", "space"]), withKeys(unref(context).cancel, ["esc"])]
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, [
				"value",
				"placeholder",
				"disabled",
				"maxlength",
				"data-disabled",
				"data-readonly",
				"readonly",
				"hidden",
				"style",
				"onKeydown"
			]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Editable/EditablePreview.js
var EditablePreview_default = /* @__PURE__ */ defineComponent({
	__name: "EditablePreview",
	props: {
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "span"
		}
	},
	setup(__props) {
		const props = __props;
		const context = injectEditableRootContext();
		const placeholder = computed(() => context.placeholder.value?.preview);
		function handleFocus() {
			if (context.activationMode.value === "focus") context.edit();
		}
		function handleDoubleClick() {
			if (context.activationMode.value === "dblclick") context.edit();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Primitive), mergeProps(props, {
				tabindex: "0",
				"data-placeholder-shown": unref(context).isEditing.value ? void 0 : "",
				hidden: unref(context).autoResize.value ? void 0 : unref(context).isEditing.value,
				style: unref(context).autoResize.value ? {
					whiteSpace: "pre",
					userSelect: "none",
					gridArea: "1 / 1 / auto / auto",
					visibility: unref(context).isEditing.value ? "hidden" : void 0,
					overflow: "hidden",
					textOverflow: "ellipsis"
				} : void 0,
				onFocusin: handleFocus,
				onDblclick: handleDoubleClick
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, () => [createTextVNode(toDisplayString(unref(context).modelValue.value || placeholder.value), 1)])]),
				_: 3
			}, 16, [
				"data-placeholder-shown",
				"hidden",
				"style"
			]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Editable/EditableSubmitTrigger.js
var EditableSubmitTrigger_default = /* @__PURE__ */ defineComponent({
	__name: "EditableSubmitTrigger",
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
		const context = injectEditableRootContext();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Primitive), mergeProps(props, {
				"aria-label": "submit",
				"aria-disabled": unref(context).disabled.value ? "" : void 0,
				"data-disabled": unref(context).disabled.value ? "" : void 0,
				disabled: unref(context).disabled.value,
				type: _ctx.as === "button" ? "button" : void 0,
				hidden: unref(context).isEditing.value ? void 0 : "",
				onClick: unref(context).submit
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, () => [_cache[0] || (_cache[0] = createTextVNode("Submit"))])]),
				_: 3
			}, 16, [
				"aria-disabled",
				"data-disabled",
				"disabled",
				"type",
				"hidden",
				"onClick"
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/model-settings/godot.vue
var godot_default = /* @__PURE__ */ defineComponent({
	__name: "godot",
	props: { runtimeSnapshot: {} },
	setup(__props) {
		const props = __props;
		const statusText = computed(() => {
			if (props.runtimeSnapshot.phase === "no-model") return "Select Model continues to update the active scene input. Godot-specific stage controls will land here later.";
			return "Model selection stays active while the embedded scene renderer is paused. Godot-specific stage controls will land here later.";
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(callout_default), { label: "Godot Stage (Experimental)" }, {
				default: withCtx(() => [createBaseVNode("p", null, toDisplayString(statusText.value), 1)]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/model-settings/live2d.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$5 = {
	flex: "",
	"items-center": ""
};
var _hoisted_2$4 = {
	flex: "",
	"items-center": ""
};
var _hoisted_3$4 = {
	flex: "",
	"items-center": ""
};
var _hoisted_4$3 = { class: "flex flex-col gap-4" };
var _hoisted_5$3 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-2", "flex-row"]) };
var _hoisted_6$3 = { class: "flex-1" };
var _hoisted_7$3 = { class: "flex items-center gap-1 text-sm font-medium" };
var _hoisted_8$3 = { class: "text-xs text-neutral-500 dark:text-neutral-400" };
var _hoisted_9$2 = {
	"mt-4": "",
	flex: "",
	"items-center": "",
	"justify-between": ""
};
var _hoisted_10$2 = {
	"mt-3": "",
	flex: "",
	"items-center": "",
	"justify-between": ""
};
var _hoisted_11$2 = {
	"mt-4": "",
	flex: "",
	"items-center": "",
	"justify-between": ""
};
var _hoisted_12$2 = {
	flex: "",
	"items-center": ""
};
var _hoisted_13$2 = {
	flex: "",
	"items-center": ""
};
var _hoisted_14$2 = {
	flex: "",
	"items-center": ""
};
var _hoisted_15$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_16$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_17$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_18$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_19$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_20$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_21$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_22$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_23$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_24$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_25$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_26$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_27$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_28$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_29$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_30$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_31 = {
	flex: "",
	"items-center": ""
};
var _hoisted_32 = {
	flex: "",
	"items-center": ""
};
var _hoisted_33 = {
	flex: "",
	"items-center": ""
};
var _hoisted_34 = {
	flex: "",
	"items-center": "",
	"justify-between": ""
};
var _hoisted_35 = {
	key: 0,
	"py-2": "",
	"text-xs": "",
	"text-neutral-500": "",
	"dark:text-neutral-400": ""
};
var _hoisted_36 = {
	key: 1,
	"py-2": "",
	"text-sm": "",
	"text-neutral-500": "",
	"dark:text-neutral-400": ""
};
var _hoisted_37 = {
	flex: "",
	"flex-col": "",
	"gap-2": ""
};
var _hoisted_38 = {
	"text-sm": "",
	"text-neutral-700": "",
	"dark:text-neutral-300": ""
};
var _hoisted_39 = {
	"mt-4": "",
	flex: "",
	"items-center": "",
	"gap-3": ""
};
var _hoisted_40 = {
	key: 0,
	"text-xs": "",
	"text-neutral-500": "",
	"dark:text-neutral-400": ""
};
var _hoisted_41 = {
	key: 1,
	"mt-2": "",
	flex: "",
	"flex-col": "",
	"gap-2": "",
	"border-l-2": "",
	"border-neutral-200": "",
	"pl-3": "",
	"dark:border-neutral-700": ""
};
var _hoisted_42 = {
	"text-xs": "",
	"text-neutral-600": "",
	"dark:text-neutral-400": ""
};
var _hoisted_43 = {
	"mt-4": "",
	flex: "",
	"gap-2": ""
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/model-settings/live2d.vue
var live2d_default = /* @__PURE__ */ defineComponent({
	__name: "live2d",
	props: {
		palette: {},
		allowExtractColors: {
			type: Boolean,
			default: true
		},
		runtimeSnapshot: {}
	},
	emits: ["extractColorsFromModel"],
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const { live2dDisableFocus, live2dIdleAnimationEnabled, live2dAutoBlinkEnabled, live2dForceAutoBlinkEnabled, live2dExpressionEnabled, live2dShadowEnabled, live2dMaxFps, live2dRenderScale } = storeToRefs(useSettings());
		const live2d = useLive2d();
		const { scale, position, modelParameters, currentMotion } = storeToRefs(live2d);
		const expressionStore = useExpressionStore();
		const { expressions, expressionGroups, _activeGroup } = storeToRefs(expressionStore); function _toggleExprGroup(groupName) { expressionStore.toggle(groupName); }
		// Populate expression data from localStorage when Pinia store is empty (cross-context fallback)
		watch(expressionGroups, function(val) { try { var raw = localStorage.getItem("__AIRI_EXPR_DATA"); if (raw) { var data = JSON.parse(raw); var gs = expressionStore.expressionGroups; var es = expressionStore.expressions; var gList = data.groups || []; for (var i = 0; i < gList.length; i++) { var g = gList[i]; gs.set(g.name, {name:g.name, parameters:g.params||[]}); } var eList = data.entries || []; for (var j = 0; j < eList.length; j++) { var _ej = eList[j]; var _ejName = typeof _ej === "string" ? _ej : (_ej.name || _ej.parameterId); es.set(_ejName, typeof _ej === "string" ? {name:_ejName} : {name:_ejName,parameterId:_ej.parameterId,blend:_ej.blend,modelDefault:_ej.modelDefault,defaultValue:_ej.defaultValue,targetValue:_ej.targetValue,currentValue:_ej.modelDefault}); } } } catch(e) {}  }, { immediate: true });window.addEventListener("storage",function(e){if(e.key==="__AIRI_EXPR_DATA"){var xs=useExpressionStore();var gs=xs.expressionGroups;var es=xs.expressions;gs.clear();es.clear();try{if(e.newValue){var d=JSON.parse(e.newValue);var gL=d.groups||[];for(var i=0;i<gL.length;i++){var g=gL[i];gs.set(g.name,{name:g.name,parameters:g.params||[]})}var eL=d.entries||[];for(var j=0;j<eL.length;j++){var _ejj=eL[j];var _ejjName=typeof _ejj==="string"?_ejj:(_ejj.name||_ejj.parameterId);es.set(_ejjName,typeof _ejj==="string"?{name:_ejjName}:{name:_ejjName,parameterId:_ejj.parameterId,blend:_ejj.blend,modelDefault:_ejj.modelDefault,defaultValue:_ejj.defaultValue,targetValue:_ejj.targetValue,currentValue:_ejj.modelDefault})}}}catch(err){}}})

		/**
		* Check if an expression group is currently active.
		* Only considers non-zero exp3 params (zero-valued params are "reset" instructions).
		* A group is active when at least one of its activation params matches the exp3 value.
		*/
		const selectedRuntimeMotion = ref("");
		const runtimeMotions = ref([]);
		const canExtractColors = computed(() => props.runtimeSnapshot.canCapturePreview);
		const runtimeMotionOptions = computed(() => runtimeMotions.value.map((motion) => ({
			label: motion.name,
			value: motion.displayPath,
			description: motion.displayPath
		})));
		const fpsOptions = computed(() => [
			{
				value: 0,
				label: t("settings.live2d.fps.options.unlimited")
			},
			{
				value: 60,
				label: "60"
			},
			{
				value: 30,
				label: "30"
			}
		]);
		watch(() => live2d.availableMotions, (motions) => {
			runtimeMotions.value = motions.map((m) => ({
				name: m.fileName.split("/").pop() || m.fileName,
				displayPath: m.fileName,
				group: m.motionName,
				index: m.motionIndex
			}));
			console.info("Available motions:", runtimeMotions.value);
		}, { immediate: true });
		const llmModeOptions = [
			{
				value: "none",
				label: "None"
			},
			{
				value: "all",
				label: "All"
			},
			{
				value: "custom",
				label: "Custom"
			}
		];
		onMounted(() => {
			const savedPath = localStorage.getItem("selected-runtime-motion");
			if (savedPath) selectedRuntimeMotion.value = savedPath;
		});
		function resetToDefaultParameters() {
			modelParameters.value = { ...defaultModelParameters };
		}
		// --- Emotion Mapping Registry State ---
		const emotionRouteForm = ref({});
		const durationOptions = [
			{ value: 1, label: "1s" },
			{ value: 2, label: "2s" },
			{ value: 3, label: "3s" },
			{ value: 5, label: "5s" },
			{ value: 10, label: "10s" }
		];
		const _motionOpts = ref([{ value: null, label: "None" }]);
		watch(function() { return live2d.availableMotions; }, function(motions) {
			var seen = new Set();
			var opts = [{ value: null, label: "None" }];
			var list = motions || [];
			for (var i = 0; i < list.length; i++) {
				var m = list[i];
				if (!seen.has(m.motionName)) {
					seen.add(m.motionName);
					opts.push({ value: m.motionName + "|" + (m.motionIndex != null ? m.motionIndex : 0), label: m.motionName });
				}
			}
			_motionOpts.value = opts;
		}, { immediate: true });
		const motionSelectOptions = computed(function() { return _motionOpts.value; });
		const _exprOpts = ref([{ value: null, label: "None" }]);
		watch(function() {
			var seen = new Set();
			var opts = [{ value: null, label: "None" }];
			var groups = expressionGroups.value;
			if (groups && groups.size > 0) {
				groups.forEach(function(_val, key) {
					seen.add(key);
					opts.push({ value: key, label: key + " (group)" });
				});
			}
			var entries = expressions.value;
			if (entries && entries.size > 0) {
				entries.forEach(function(_val, key) {
					if (!seen.has(key)) {
						seen.add(key);
						opts.push({ value: key, label: key });
					}
				});
			}
			// Fallback: read from localStorage when Pinia store is empty (cross-context)
			try { var raw = localStorage.getItem("__AIRI_EXPR_DATA"); if (raw) { var data = JSON.parse(raw); var gs = data.groups || []; var es = data.entries || []; for (var gi = 0; gi < gs.length; gi++) { var gn = typeof gs[gi] === "string" ? gs[gi] : gs[gi].name; if (!seen.has(gn)) { seen.add(gn); opts.push({ value: gn, label: gn + " (group)" }); } } for (var ei = 0; ei < es.length; ei++) { var en = typeof es[ei] === "string" ? es[ei] : (es[ei].name || es[ei].parameterId); if (!seen.has(en)) { seen.add(en); opts.push({ value: en, label: en }); } } } } catch(e) {} 
			return opts;
		}, function(v) { _exprOpts.value = v; }, { immediate: true, deep: true });
		const expressionSelectOptions = computed(function() { return _exprOpts.value; });
		function loadEmotionRoutes() { console.log("[EMR] loadEmotionRoutes called");
			var mid = useSettings().stageModelSelected;
			if (!mid) { emotionRouteForm.value = {}; return; }
			var entry = live2d.emotionMapRegistry[mid];
			if (entry && entry.routes) {
				emotionRouteForm.value = JSON.parse(JSON.stringify(entry.routes));
			} else {
				var routes = {};
			var groups = Array.from(expressionStore.expressionGroups.keys());
			var entries = Array.from(expressionStore.expressions.keys());
			var allExprs = groups.concat(entries.filter(function(e) { return groups.indexOf(e) === -1; }));
			for (var i = 0; i < allExprs.length; i++) {
				routes[allExprs[i]] = { expression: { target: allExprs[i], intensity: 1, duration: 3 }, concurrent: false };
			}
			var displayName = (useSettings().stageModelSelectedDisplayModel && useSettings().stageModelSelectedDisplayModel.name) || mid;
			live2d.emotionMapRegistry[mid] = { name: displayName, routes: routes, _lastUpdated: Date.now() };
			emotionRouteForm.value = JSON.parse(JSON.stringify(routes));
			}
		}
		function saveEmotionRoute(emotion) {
			var mid = useSettings().stageModelSelected;
			if (!mid) return;
			var slot = emotionRouteForm.value[emotion];
			if (!slot) return;
			var reg = live2d.emotionMapRegistry;
			var displayName = (useSettings().stageModelSelectedDisplayModel && useSettings().stageModelSelectedDisplayModel.name) || mid;
			if (!reg[mid]) reg[mid] = { name: displayName, routes: {} };
			reg[mid].routes[emotion] = JSON.parse(JSON.stringify(slot));
			reg[mid]._lastUpdated = Date.now();
		}
		function removeEmotionRoute(emotion) {
			var mid = useSettings().stageModelSelected;
			if (!mid || !live2d.emotionMapRegistry[mid]) return;
			delete live2d.emotionMapRegistry[mid].routes[emotion];
			delete emotionRouteForm.value[emotion];
			emotionRouteForm.value = JSON.parse(JSON.stringify(emotionRouteForm.value));
		}
		function addKeywordRoute() { console.log("[EMR] addKeywordRoute called");
			var mid = useSettings().stageModelSelected;
			if (!mid) return;
			var keyword = prompt("Enter keyword name:");
			if (!keyword || !keyword.trim()) return;
			var kw = keyword.trim().toLowerCase();
			if (emotionRouteForm.value[kw]) { alert("Keyword '" + kw + "' already exists."); return; }
			var form = JSON.parse(JSON.stringify(emotionRouteForm.value));
			form[kw] = { concurrent: false };
			emotionRouteForm.value = form;
			saveEmotionRoute(kw);
		}
		function manageRegistries() {
			var reg = unref(live2d).emotionMapRegistry || {};
			var entries = Object.keys(reg).filter(function(k) { return reg.hasOwnProperty(k); });
			var lines = [];
			lines.push("=== Emotion Mapping Registry Manager ===" + "\n");
			lines.push("Registered models: " + entries.length + "\n\n");
			if (entries.length === 0) {
				alert("No registered models. Registry is empty.");
				return;
			}
			var currentMid = useSettings().stageModelSelected || "";
			for (var i = 0; i < entries.length; i++) {
				var mid = entries[i];
				var entry = reg[mid] || {};
				var name = entry.name || mid;
				var kwCount = entry.routes ? Object.keys(entry.routes).length : 0;
				var lastUpd = entry._lastUpdated ? new Date(entry._lastUpdated).toLocaleString() : "N/A";
				var isActive = mid === currentMid;
				lines.push((i + 1) + ". " + name + (isActive ? " [ACTIVE]" : "") + "\n");
				lines.push("   Model ID: " + mid + "\n");
				lines.push("   Keywords: " + kwCount + "\n");
				lines.push("   Updated: " + lastUpd + "\n\n");
			}
			lines.push("---\nEnter a number to DELETE that model's registry, or 0 to cancel.\n");
			lines.push("Type \"purge\" to remove orphaned registries.\n");
			var action = prompt(lines.join(""));
			if (!action) return;
			if (action.toLowerCase() === "purge") {
				if (confirm("Remove all registries for models that no longer exist?")) {
					var knownIds = [currentMid];
					var displayModels = useSettings().displayModels || [];
					for (var dm = 0; dm < displayModels.length; dm++) {
						if (displayModels[dm].id) knownIds.push(displayModels[dm].id);
					}
					unref(live2d).purgeOrphanedRegistries(knownIds);
					alert("Orphaned registries cleaned.");
				}
				return;
			}
			var num = parseInt(action, 10);
			if (num > 0 && num <= entries.length) {
				var targetId = entries[num - 1];
				if (targetId === currentMid) {
					alert("Cannot delete the currently active model registry. Switch models first.");
					return;
				}
				var targetName = reg[targetId] ? reg[targetId].name || targetId : targetId;
				if (confirm("Delete ENTIRE registry for \"" + targetName + "\"?\nThis removes all " + (reg[targetId] && reg[targetId].routes ? Object.keys(reg[targetId].routes).length : 0) + " keyword mappings.\nThis action cannot be undone.")) {
					unref(live2d).deleteModelRegistry(targetId);
					alert("Deleted registry for: " + targetName);
					manageRegistries();
				}
			}
		}
				function resetEmotionRoutes() {
			var mid = useSettings().stageModelSelected;
			if (!mid || !live2d.DEFAULT_EMOTION_MAP) return;
			var reg = live2d.emotionMapRegistry;
			var displayName = (useSettings().stageModelSelectedDisplayModel && useSettings().stageModelSelectedDisplayModel.name) || mid;
			reg[mid] = { name: displayName, routes: JSON.parse(JSON.stringify(live2d.DEFAULT_EMOTION_MAP)) };
			emotionRouteForm.value = JSON.parse(JSON.stringify(reg[mid].routes));
		}
		var _emotionTimers = {};
		function previewEmotion(emotion) {
			var slot = emotionRouteForm.value[emotion];
			if (!slot) { return; }
			if (slot.expression && slot.expression.target) {
				var intensity = slot.expression.intensity != null ? slot.expression.intensity : 1;
				var store = useExpressionStore();
				var target = slot.expression.target;
				var tid = _emotionTimers[emotion];
				if (tid) { clearTimeout(tid); delete _emotionTimers[emotion]; store.toggle(target, 0); return; }
				store.toggle(target, 0, intensity);
				_emotionTimers[emotion] = 1;
			}
			if (slot.motion && slot.motion.group) {
				var idx = slot.motion.index != null ? slot.motion.index : 0;
				live2d.currentMotion = { group: slot.motion.group, index: idx };
			}
		}
		function updateEmotionRouteForm(emotion, field, value) {
			var form = JSON.parse(JSON.stringify(emotionRouteForm.value));
			if (!form[emotion]) form[emotion] = { concurrent: false };
			if (field === "motionGroup") {
				if (value) {
					var parts = String(value).split("|");
					form[emotion].motion = { group: parts[0], index: parseInt(parts[1]) || 0 };
				} else { delete form[emotion].motion; }
			} else if (field === "expressionTarget") {
				if (value) {
					var defs = live2d.globalEmotionDefaults;
					form[emotion].expression = { target: value, intensity: defs ? defs.intensity : 1, duration: defs ? defs.duration : 3 };
				} else { delete form[emotion].expression; }
			} else if (field === "intensity") {
				if (form[emotion].expression) form[emotion].expression.intensity = value;
			} else if (field === "duration") {
				if (form[emotion].expression) form[emotion].expression.duration = value;
			} else if (field === "concurrent") {
				form[emotion].concurrent = value;
			}
			emotionRouteForm.value = form;
				saveEmotionRoute(emotion);
			}
		watch(function() { return useSettings().stageModelSelected; }, function() { loadEmotionRoutes(); }, { immediate: true });

		const clearingCache = ref(false);
		async function clearModelCache() {
			clearingCache.value = true;
			try {
				await OPFSCache.clearAll();
			} finally {
				clearingCache.value = false;
			}
		}
		function handleMotionSelect(selectedMotionPath) {
			if (typeof selectedMotionPath !== "string") return;
			const motion = runtimeMotions.value.find((item) => item.displayPath === selectedMotionPath);
			if (!motion) return;
			localStorage.setItem("selected-runtime-motion", motion.displayPath);
			localStorage.setItem("selected-runtime-motion-group", motion.group);
			localStorage.setItem("selected-runtime-motion-index", motion.index.toString());
			live2dIdleAnimationEnabled.value = true;
			currentMotion.value = {
				group: motion.group,
				index: motion.index
			};
			console.info("Selected runtime motion:", motion.name);
			console.info("Full path:", motion.displayPath);
			console.info("Group:", motion.group, "Index:", motion.index);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [
				createVNode(unref(section_default), {
					title: unref(t)("settings.live2d.scale-and-position.title"),
					icon: "i-solar:scale-bold-duotone",
					class: normalizeClass([
						"rounded-xl",
						"bg-white/80  dark:bg-black/75",
						"backdrop-blur-lg"
					]),
					size: "sm",
					expand: true
				}, {
					default: withCtx(() => [
						createVNode(unref(field_range_default), {
							modelValue: unref(scale),
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(scale) ? scale.value = $event : null),
							as: "div",
							min: .1,
							max: 3,
							step: .01,
							label: unref(t)("settings.live2d.scale-and-position.scale")
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_1$5, [createBaseVNode("div", null, toDisplayString(unref(t)("settings.live2d.scale-and-position.scale")), 1), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[0] || (_cache[0] = () => scale.value = 1)
							}, [..._cache[62] || (_cache[62] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue", "label"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(position).x,
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(position).x = $event),
							as: "div",
							min: -3e3,
							max: 3e3,
							step: 1,
							label: unref(t)("settings.live2d.scale-and-position.x")
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_2$4, [createBaseVNode("div", null, toDisplayString(unref(t)("settings.live2d.scale-and-position.x")), 1), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[2] || (_cache[2] = () => unref(position).x = 0)
							}, [..._cache[63] || (_cache[63] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue", "label"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(position).y,
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(position).y = $event),
							as: "div",
							min: -3e3,
							max: 3e3,
							step: 1,
							label: unref(t)("settings.live2d.scale-and-position.y")
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_3$4, [createBaseVNode("div", null, toDisplayString(unref(t)("settings.live2d.scale-and-position.y")), 1), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[4] || (_cache[4] = () => unref(position).y = 0)
							}, [..._cache[64] || (_cache[64] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue", "label"])
					]),
					_: 1
				}, 8, ["title"]),
				__props.allowExtractColors ? (openBlock(), createBlock(unref(section_default), {
					key: 0,
					title: unref(t)("settings.live2d.theme-color-from-model.title"),
					icon: "i-solar:magic-stick-3-bold-duotone",
					"inner-class": "text-sm",
					class: normalizeClass([
						"rounded-xl",
						"bg-white/80  dark:bg-black/75",
						"backdrop-blur-lg"
					]),
					size: "sm",
					expand: false
				}, {
					default: withCtx(() => [createVNode(unref(ColorPalette_default), {
						class: "mb-4 mt-2",
						colors: __props.palette.map((hex) => ({
							hex,
							name: hex
						})),
						"mx-auto": ""
					}, null, 8, ["colors"]), createVNode(unref(button_default), {
					variant: "ghost",
					size: "sm",
					onClick: manageRegistries,
					class: "mb-2 text-xs"
				}, {
					default: withCtx(function() { return [ createTextVNode(" Manage Registries ") ]; }),
					_: 1
				}),
					createVNode(unref(button_default), {
						variant: "secondary",
						disabled: !canExtractColors.value,
						onClick: _cache[6] || (_cache[6] = ($event) => _ctx.$emit("extractColorsFromModel"))
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.live2d.theme-color-from-model.button-extract.title")), 1)]),
						_: 1
					}, 8, ["disabled"])]),
					_: 1
				}, 8, ["title"])) : createCommentVNode("", true),
				createVNode(unref(section_default), {
					title: "Parameters",
					icon: "i-solar:settings-bold-duotone",
					class: normalizeClass([
						"rounded-xl",
						"bg-white/80  dark:bg-black/75",
						"backdrop-blur-lg"
					]),
					size: "sm",
					expand: false
				}, {
					default: withCtx(() => [
						createVNode(unref(field_checkbox_default), {
							modelValue: unref(live2dDisableFocus),
							"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => isRef(live2dDisableFocus) ? live2dDisableFocus.value = $event : null),
							label: unref(t)("settings.live2d.focus.button-disable.title"),
							placement: "right"
						}, null, 8, ["modelValue", "label"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(live2dRenderScale),
							"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => isRef(live2dRenderScale) ? live2dRenderScale.value = $event : null),
							as: "div",
							min: .5,
							max: 2,
							step: .25,
							label: unref(t)("settings.live2d.render-scale.title")
						}, null, 8, ["modelValue", "label"]),
						createVNode(unref(field_combobox_select_default), {
							modelValue: selectedRuntimeMotion.value,
							"onUpdate:modelValue": [_cache[9] || (_cache[9] = ($event) => selectedRuntimeMotion.value = $event), handleMotionSelect],
							label: "Idle Animation",
							options: runtimeMotionOptions.value,
							placeholder: "Select Motion",
							"select-class": ["w-full"],
							"content-min-width": 256
						}, {
							empty: withCtx(() => [..._cache[65] || (_cache[65] = [createTextVNode(" No motions available ", -1)])]),
							_: 1
						}, 8, ["modelValue", "options"]),
						createBaseVNode("label", _hoisted_4$3, [createBaseVNode("div", _hoisted_5$3, [createBaseVNode("div", _hoisted_6$3, [createBaseVNode("div", _hoisted_7$3, [renderSlot(_ctx.$slots, "label", {}, () => [createTextVNode(toDisplayString(unref(t)("settings.live2d.fps.title")), 1)])]), createBaseVNode("div", _hoisted_8$3, [renderSlot(_ctx.$slots, "description", {}, () => [createTextVNode(toDisplayString(unref(t)("settings.live2d.fps.description")), 1)])])]), createVNode(unref(select_tab_default), {
							modelValue: unref(live2dMaxFps),
							"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => isRef(live2dMaxFps) ? live2dMaxFps.value = $event : null),
							options: fpsOptions.value,
							size: "sm",
							class: normalizeClass(["shrink-0"])
						}, null, 8, ["modelValue", "options"])])]),
						createBaseVNode("div", _hoisted_9$2, [_cache[66] || (_cache[66] = createBaseVNode("span", {
							"text-sm": "",
							"text-neutral-600": "",
							"dark:text-neutral-400": ""
						}, "Auto Blink", -1)), createVNode(unref(checkbox_default), {
							modelValue: unref(live2dAutoBlinkEnabled),
							"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => isRef(live2dAutoBlinkEnabled) ? live2dAutoBlinkEnabled.value = $event : null)
						}, null, 8, ["modelValue"])]),
						createBaseVNode("div", _hoisted_10$2, [_cache[67] || (_cache[67] = createBaseVNode("span", {
							"text-sm": "",
							"text-neutral-600": "",
							"dark:text-neutral-400": ""
						}, "Force Auto Blink (fallback timer)", -1)), createVNode(unref(checkbox_default), {
							modelValue: unref(live2dForceAutoBlinkEnabled),
							"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => isRef(live2dForceAutoBlinkEnabled) ? live2dForceAutoBlinkEnabled.value = $event : null)
						}, null, 8, ["modelValue"])]),
						createBaseVNode("div", _hoisted_11$2, [_cache[68] || (_cache[68] = createBaseVNode("span", {
							"text-sm": "",
							"text-neutral-600": "",
							"dark:text-neutral-400": ""
						}, "Shadow", -1)), createVNode(unref(checkbox_default), {
							modelValue: unref(live2dShadowEnabled),
							"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => isRef(live2dShadowEnabled) ? live2dShadowEnabled.value = $event : null)
						}, null, 8, ["modelValue"])]),
						createVNode(unref(button_default), {
							variant: "secondary",
							class: "mt-4 w-full",
							onClick: resetToDefaultParameters
						}, {
							default: withCtx(() => [..._cache[69] || (_cache[69] = [createTextVNode(" Reset To Default Parameters ", -1)])]),
							_: 1
						}),
						createVNode(unref(button_default), {
							variant: "secondary",
							class: "mt-2 w-full",
							disabled: clearingCache.value,
							loading: clearingCache.value,
							onClick: clearModelCache
						}, {
							default: withCtx(() => [..._cache[70] || (_cache[70] = [createTextVNode(" Clear Model Cache ", -1)])]),
							_: 1
						}, 8, ["disabled", "loading"]),
						_cache[115] || (_cache[115] = createBaseVNode("div", {
							"mb-2": "",
							"mt-4": "",
							"text-xs": "",
							"text-neutral-500": "",
							"font-semibold": "",
							"dark:text-neutral-400": ""
						}, " Head Rotation ", -1)),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).angleX,
							"onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => unref(modelParameters).angleX = $event),
							as: "div",
							min: -30,
							max: 30,
							step: .1,
							label: "Angle X"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_12$2, [_cache[72] || (_cache[72] = createBaseVNode("div", null, "Angle X", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[14] || (_cache[14] = () => unref(modelParameters).angleX = 0)
							}, [..._cache[71] || (_cache[71] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).angleY,
							"onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => unref(modelParameters).angleY = $event),
							as: "div",
							min: -30,
							max: 30,
							step: .1,
							label: "Angle Y"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_13$2, [_cache[74] || (_cache[74] = createBaseVNode("div", null, "Angle Y", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[16] || (_cache[16] = () => unref(modelParameters).angleY = 0)
							}, [..._cache[73] || (_cache[73] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).angleZ,
							"onUpdate:modelValue": _cache[19] || (_cache[19] = ($event) => unref(modelParameters).angleZ = $event),
							as: "div",
							min: -30,
							max: 30,
							step: .1,
							label: "Angle Z"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_14$2, [_cache[76] || (_cache[76] = createBaseVNode("div", null, "Angle Z", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[18] || (_cache[18] = () => unref(modelParameters).angleZ = 0)
							}, [..._cache[75] || (_cache[75] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						_cache[116] || (_cache[116] = createBaseVNode("div", {
							"mb-2": "",
							"mt-4": "",
							"text-xs": "",
							"text-neutral-500": "",
							"font-semibold": "",
							"dark:text-neutral-400": ""
						}, " Eyes ", -1)),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).leftEyeOpen,
							"onUpdate:modelValue": _cache[21] || (_cache[21] = ($event) => unref(modelParameters).leftEyeOpen = $event),
							as: "div",
							min: 0,
							max: 1,
							step: .01,
							label: "Left Eye Open/Close"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_15$1, [_cache[78] || (_cache[78] = createBaseVNode("div", null, "Left Eye Open/Close", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[20] || (_cache[20] = () => unref(modelParameters).leftEyeOpen = 0)
							}, [..._cache[77] || (_cache[77] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).rightEyeOpen,
							"onUpdate:modelValue": _cache[23] || (_cache[23] = ($event) => unref(modelParameters).rightEyeOpen = $event),
							as: "div",
							min: 0,
							max: 1,
							step: .01,
							label: "Right Eye Open/Close"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_16$1, [_cache[80] || (_cache[80] = createBaseVNode("div", null, "Right Eye Open/Close", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[22] || (_cache[22] = () => unref(modelParameters).rightEyeOpen = 0)
							}, [..._cache[79] || (_cache[79] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).leftEyeSmile,
							"onUpdate:modelValue": _cache[25] || (_cache[25] = ($event) => unref(modelParameters).leftEyeSmile = $event),
							as: "div",
							min: 0,
							max: 1,
							step: .01,
							label: "Left Eye Smiling"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_17$1, [_cache[82] || (_cache[82] = createBaseVNode("div", null, "Left Eye Smiling", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[24] || (_cache[24] = () => unref(modelParameters).leftEyeSmile = 0)
							}, [..._cache[81] || (_cache[81] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).rightEyeSmile,
							"onUpdate:modelValue": _cache[27] || (_cache[27] = ($event) => unref(modelParameters).rightEyeSmile = $event),
							as: "div",
							min: 0,
							max: 1,
							step: .01,
							label: "Right Eye Smiling"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_18$1, [_cache[84] || (_cache[84] = createBaseVNode("div", null, "Right Eye Smiling", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[26] || (_cache[26] = () => unref(modelParameters).rightEyeSmile = 0)
							}, [..._cache[83] || (_cache[83] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						_cache[117] || (_cache[117] = createBaseVNode("div", {
							"mb-2": "",
							"mt-4": "",
							"text-xs": "",
							"text-neutral-500": "",
							"font-semibold": "",
							"dark:text-neutral-400": ""
						}, " Eyebrows ", -1)),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).leftEyebrowLR,
							"onUpdate:modelValue": _cache[29] || (_cache[29] = ($event) => unref(modelParameters).leftEyebrowLR = $event),
							as: "div",
							min: -1,
							max: 1,
							step: .01,
							label: "Left eyebrow Left/Right"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_19$1, [_cache[86] || (_cache[86] = createBaseVNode("div", null, "Left eyebrow Left/Right", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[28] || (_cache[28] = () => unref(modelParameters).leftEyebrowLR = 0)
							}, [..._cache[85] || (_cache[85] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).rightEyebrowLR,
							"onUpdate:modelValue": _cache[31] || (_cache[31] = ($event) => unref(modelParameters).rightEyebrowLR = $event),
							as: "div",
							min: -1,
							max: 1,
							step: .01,
							label: "Right eyebrow Left/Right"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_20$1, [_cache[88] || (_cache[88] = createBaseVNode("div", null, "Right eyebrow Left/Right", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[30] || (_cache[30] = () => unref(modelParameters).rightEyebrowLR = 0)
							}, [..._cache[87] || (_cache[87] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).leftEyebrowY,
							"onUpdate:modelValue": _cache[33] || (_cache[33] = ($event) => unref(modelParameters).leftEyebrowY = $event),
							as: "div",
							min: -1,
							max: 1,
							step: .01,
							label: "Left Eyebrow Y (Up/Down)"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_21$1, [_cache[90] || (_cache[90] = createBaseVNode("div", null, "Left Eyebrow Y", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[32] || (_cache[32] = () => unref(modelParameters).leftEyebrowY = 0)
							}, [..._cache[89] || (_cache[89] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).rightEyebrowY,
							"onUpdate:modelValue": _cache[35] || (_cache[35] = ($event) => unref(modelParameters).rightEyebrowY = $event),
							as: "div",
							min: -1,
							max: 1,
							step: .01,
							label: "Right Eyebrow Y (Up/Down)"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_22$1, [_cache[92] || (_cache[92] = createBaseVNode("div", null, "Right Eyebrow Y", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[34] || (_cache[34] = () => unref(modelParameters).rightEyebrowY = 0)
							}, [..._cache[91] || (_cache[91] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).leftEyebrowAngle,
							"onUpdate:modelValue": _cache[37] || (_cache[37] = ($event) => unref(modelParameters).leftEyebrowAngle = $event),
							as: "div",
							min: -1,
							max: 1,
							step: .01,
							label: "Left Eyebrow Angle"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_23$1, [_cache[94] || (_cache[94] = createBaseVNode("div", null, "Left Eyebrow Angle", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[36] || (_cache[36] = () => unref(modelParameters).leftEyebrowAngle = 0)
							}, [..._cache[93] || (_cache[93] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).rightEyebrowAngle,
							"onUpdate:modelValue": _cache[39] || (_cache[39] = ($event) => unref(modelParameters).rightEyebrowAngle = $event),
							as: "div",
							min: -1,
							max: 1,
							step: .01,
							label: "Right Eyebrow Angle"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_24$1, [_cache[96] || (_cache[96] = createBaseVNode("div", null, "Right Eyebrow Angle", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[38] || (_cache[38] = () => unref(modelParameters).rightEyebrowAngle = 0)
							}, [..._cache[95] || (_cache[95] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).leftEyebrowForm,
							"onUpdate:modelValue": _cache[41] || (_cache[41] = ($event) => unref(modelParameters).leftEyebrowForm = $event),
							as: "div",
							min: -1,
							max: 1,
							step: .01,
							label: "Left Eyebrow Form (Deformation)"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_25$1, [_cache[98] || (_cache[98] = createBaseVNode("div", null, "Left Eyebrow Form", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[40] || (_cache[40] = () => unref(modelParameters).leftEyebrowForm = 0)
							}, [..._cache[97] || (_cache[97] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).rightEyebrowForm,
							"onUpdate:modelValue": _cache[43] || (_cache[43] = ($event) => unref(modelParameters).rightEyebrowForm = $event),
							as: "div",
							min: -1,
							max: 1,
							step: .01,
							label: "Right Eyebrow Form (Deformation)"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_26$1, [_cache[100] || (_cache[100] = createBaseVNode("div", null, "Right Eyebrow Form", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[42] || (_cache[42] = () => unref(modelParameters).rightEyebrowForm = 0)
							}, [..._cache[99] || (_cache[99] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						_cache[118] || (_cache[118] = createBaseVNode("div", {
							"mb-2": "",
							"mt-4": "",
							"text-xs": "",
							"text-neutral-500": "",
							"font-semibold": "",
							"dark:text-neutral-400": ""
						}, " Mouth ", -1)),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).mouthOpen,
							"onUpdate:modelValue": _cache[45] || (_cache[45] = ($event) => unref(modelParameters).mouthOpen = $event),
							as: "div",
							min: 0,
							max: 1,
							step: .01,
							label: "Mouth Open/Close"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_27$1, [_cache[102] || (_cache[102] = createBaseVNode("div", null, "Mouth Open/Close", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[44] || (_cache[44] = () => unref(modelParameters).mouthOpen = 0)
							}, [..._cache[101] || (_cache[101] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).mouthForm,
							"onUpdate:modelValue": _cache[47] || (_cache[47] = ($event) => unref(modelParameters).mouthForm = $event),
							as: "div",
							min: -1,
							max: 1,
							step: .01,
							label: "Mouth Form (Deformation)"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_28$1, [_cache[104] || (_cache[104] = createBaseVNode("div", null, "Mouth Form", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[46] || (_cache[46] = () => unref(modelParameters).mouthForm = 0)
							}, [..._cache[103] || (_cache[103] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						_cache[119] || (_cache[119] = createBaseVNode("div", {
							"mb-2": "",
							"mt-4": "",
							"text-xs": "",
							"text-neutral-500": "",
							"font-semibold": "",
							"dark:text-neutral-400": ""
						}, " Face ", -1)),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).cheek,
							"onUpdate:modelValue": _cache[49] || (_cache[49] = ($event) => unref(modelParameters).cheek = $event),
							as: "div",
							min: 0,
							max: 1,
							step: .01,
							label: "Cheek"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_29$1, [_cache[106] || (_cache[106] = createBaseVNode("div", null, "Cheek", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[48] || (_cache[48] = () => unref(modelParameters).cheek = 0)
							}, [..._cache[105] || (_cache[105] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						_cache[120] || (_cache[120] = createBaseVNode("div", {
							"mb-2": "",
							"mt-4": "",
							"text-xs": "",
							"text-neutral-500": "",
							"font-semibold": "",
							"dark:text-neutral-400": ""
						}, " Body ", -1)),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).bodyAngleX,
							"onUpdate:modelValue": _cache[51] || (_cache[51] = ($event) => unref(modelParameters).bodyAngleX = $event),
							as: "div",
							min: -10,
							max: 10,
							step: .1,
							label: "Body rotation X"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_30$1, [_cache[108] || (_cache[108] = createBaseVNode("div", null, "Body rotation X", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[50] || (_cache[50] = () => unref(modelParameters).bodyAngleX = 0)
							}, [..._cache[107] || (_cache[107] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).bodyAngleY,
							"onUpdate:modelValue": _cache[53] || (_cache[53] = ($event) => unref(modelParameters).bodyAngleY = $event),
							as: "div",
							min: -10,
							max: 10,
							step: .1,
							label: "Body rotation Y"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_31, [_cache[110] || (_cache[110] = createBaseVNode("div", null, "Body rotation Y", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[52] || (_cache[52] = () => unref(modelParameters).bodyAngleY = 0)
							}, [..._cache[109] || (_cache[109] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).bodyAngleZ,
							"onUpdate:modelValue": _cache[55] || (_cache[55] = ($event) => unref(modelParameters).bodyAngleZ = $event),
							as: "div",
							min: -10,
							max: 10,
							step: .1,
							label: "Body rotation Z"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_32, [_cache[112] || (_cache[112] = createBaseVNode("div", null, "Body rotation Z", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[54] || (_cache[54] = () => unref(modelParameters).bodyAngleZ = 0)
							}, [..._cache[111] || (_cache[111] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: unref(modelParameters).breath,
							"onUpdate:modelValue": _cache[57] || (_cache[57] = ($event) => unref(modelParameters).breath = $event),
							as: "div",
							min: 0,
							max: 1,
							step: .01,
							label: "Breath"
						}, {
							label: withCtx(() => [createBaseVNode("div", _hoisted_33, [_cache[114] || (_cache[114] = createBaseVNode("div", null, "Breath", -1)), createBaseVNode("button", {
								"px-2": "",
								"text-xs": "",
								"outline-none": "",
								title: "Reset value to default",
								onClick: _cache[56] || (_cache[56] = () => unref(modelParameters).breath = 0)
							}, [..._cache[113] || (_cache[113] = [createBaseVNode("div", {
								"i-solar:forward-linear": "",
								"transform-scale-x--100": "",
								text: "neutral-500 dark:neutral-400"
							}, null, -1)])])])]),
							_: 1
						}, 8, ["modelValue"])
					]),
					_: 3
				}),
				createVNode(unref(section_default), {
					title: "Expressions",
					icon: "i-solar:face-scan-circle-bold-duotone",
					class: normalizeClass([
						"rounded-xl",
						"bg-white/80  dark:bg-black/75",
						"backdrop-blur-lg"
					]),
					size: "sm",
					expand: false
				}, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_34, [_cache[121] || (_cache[121] = createBaseVNode("span", {
						"text-sm": "",
						"text-neutral-600": "",
						"dark:text-neutral-400": ""
					}, "Expression System", -1)), createVNode(unref(checkbox_default), {
						modelValue: unref(live2dExpressionEnabled),
						"onUpdate:modelValue": _cache[58] || (_cache[58] = ($event) => isRef(live2dExpressionEnabled) ? live2dExpressionEnabled.value = $event : null)
					}, null, 8, ["modelValue"])]), !unref(live2dExpressionEnabled) ? (openBlock(), createElementBlock("div", _hoisted_35, " SDK expression manager and eye blink are preserved when disabled. ")) : unref(expressionGroups).size === 0 ? (openBlock(), createElementBlock("div", _hoisted_36, " No expressions available for this model. ")) : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
						createBaseVNode("div", _hoisted_37, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(expressionGroups), ([groupName, group]) => {
							return openBlock(), createElementBlock("div", {
								key: groupName,
								flex: "",
								"items-center": "",
								"justify-between": ""
							}, [createBaseVNode("span", _hoisted_38, toDisplayString(groupName), 1), createVNode(unref(checkbox_default), {
								"model-value": unref(expressionStore)._activeGroup === groupName,
								"onUpdate:modelValue": ($event) => _toggleExprGroup(groupName)
							}, null, 8, ["model-value", "onUpdate:modelValue"])]);
						}), 128))]),
						createBaseVNode("div", _hoisted_39, [_cache[122] || (_cache[122] = createBaseVNode("span", {
							"whitespace-nowrap": "",
							"text-sm": "",
							"text-neutral-600": "",
							"dark:text-neutral-400": ""
						}, "Expose to LLM", -1)), createVNode(unref(select_tab_default), {
							"model-value": unref(expressionStore).llmMode,
							options: llmModeOptions,
							size: "sm",
							"onUpdate:modelValue": _cache[59] || (_cache[59] = (v) => unref(expressionStore).setLlmMode(v))
						}, null, 8, ["model-value"])]),
						unref(expressionStore).llmMode !== "none" ? (openBlock(), createElementBlock("span", _hoisted_40, " LLM tool integration is not yet wired up. ")) : createCommentVNode("", true),
						unref(expressionStore).llmMode === "custom" ? (openBlock(), createElementBlock("div", _hoisted_41, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(expressionGroups), ([groupName]) => {
							return openBlock(), createElementBlock("div", {
								key: `llm-${groupName}`,
								flex: "",
								"items-center": "",
								"justify-between": ""
							}, [createBaseVNode("span", _hoisted_42, toDisplayString(groupName), 1), createVNode(unref(checkbox_default), {
								"model-value": unref(expressionStore).llmExposed.get(groupName) ?? false,
								"onUpdate:modelValue": (v) => unref(expressionStore).setLlmExposed(groupName, v)
							}, null, 8, ["model-value", "onUpdate:modelValue"])]);
						}), 128))])) : createCommentVNode("", true),
						createBaseVNode("div", _hoisted_43, [createVNode(unref(button_default), {
							variant: "secondary",
							onClick: _cache[60] || (_cache[60] = ($event) => unref(expressionStore).saveDefaults())
						}, {
							default: withCtx(() => [..._cache[123] || (_cache[123] = [createTextVNode(" Save Expression Defaults ", -1)])]),
							_: 1
						}), createVNode(unref(button_default), {
							variant: "secondary",
							onClick: _cache[61] || (_cache[61] = ($event) => unref(expressionStore).resetAll())
						}, {
							default: withCtx(() => [..._cache[124] || (_cache[124] = [createTextVNode(" Reset All Expressions ", -1)])]),
							_: 1
						})])
					], 64))]),
					_: 1
				}),
				createVNode(unref(section_default), {
					title: "Emotion Mapping Registry", onBeforeMount: function() { console.log("[EMR] Section mounting, emotionRouteForm keys:", Object.keys(emotionRouteForm.value)); },
					icon: "i-solar:emoji-funny-square-bold-duotone",
					class: normalizeClass([
						"rounded-xl",
						"bg-white/80  dark:bg-black/75",
						"backdrop-blur-lg"
					]),
					size: "sm",
					expand: true
				}, {
					default: withCtx(function() { return [
						createBaseVNode("div", { class: "flex flex-col gap-2 mb-4" }, [
							createBaseVNode("span", { class: "text-xs font-semibold text-neutral-500" }, "Global Defaults"),
							createBaseVNode("div", { class: "flex items-center gap-4" }, [
								createVNode(unref(field_range_default), {
									modelValue: unref(live2d).globalEmotionDefaults ? unref(live2d).globalEmotionDefaults.intensity : 1,
									"onUpdate:modelValue": function($event) { var gd = unref(live2d).globalEmotionDefaults; if (gd) gd.intensity = $event; },
									min: 0, max: 2, step: 0.1,
									label: "Default Intensity"
								}, null, 8, ["modelValue"]),
								createVNode(unref(field_combobox_select_default), {
									modelValue: unref(live2d).globalEmotionDefaults ? unref(live2d).globalEmotionDefaults.duration : 3,
									"onUpdate:modelValue": function($event) { var gd = unref(live2d).globalEmotionDefaults; if (gd) gd.duration = $event; },
									options: durationOptions,
									label: "Default Duration",
									"select-class": ["w-16"],
									"content-min-width": 120
								}, null, 8, ["modelValue", "options"])
							])
						]),
						createVNode(unref(button_default), {
					variant: "ghost",
					size: "sm",
					onClick: manageRegistries,
					class: "mb-2 text-xs"
				}, {
					default: withCtx(function() { return [ createTextVNode(" Manage Registries ") ]; }),
					_: 1
				}),
					createBaseVNode("button", {
							class: "mb-2 rounded-lg backdrop-blur-md bg-neutral-100/55 hover:bg-neutral-400/20 active:bg-neutral-400/30 dark:bg-neutral-700/60 dark:hover:bg-neutral-700/80 dark:active:bg-neutral-700/60 focus:ring-none border-2 border-solid border-neutral-300/30 dark:border-neutral-700/30 text-neutral-950 dark:text-neutral-100 focus:ring-2 font-medium outline-none transition-all duration-200 ease-in-out px-4 py-2 text-sm",
							onClick: function() { addKeywordRoute(); }
						}, " + Add Keyword "),
					createVNode(unref(button_default), {
							variant: "secondary",
							onClick: resetEmotionRoutes,
							class: "mb-3"
						}, {
							default: withCtx(function() { return [ createTextVNode(" Reset to Defaults ") ]; }),
							_: 1
						}),
						(openBlock(true), createElementBlock(Fragment, null, renderList(Object.keys(emotionRouteForm.value).sort(), function(emotion) {
							var route = emotionRouteForm.value[emotion] || {};
							return (openBlock(), createElementBlock("div", {
								key: emotion,
								class: "flex items-center gap-2 py-1 border-b border-neutral-100 dark:border-neutral-800 last:border-0 flex-wrap"
							}, [
								createBaseVNode("span", { class: "text-xs font-medium w-16 shrink-0 text-neutral-600 capitalize" }, emotion),
								createVNode(unref(field_combobox_select_default), {
									modelValue: route.motion ? route.motion.group + "|" + (route.motion.index || 0) : null,
									"onUpdate:modelValue": function($event) { updateEmotionRouteForm(emotion, "motionGroup", $event); },
									options: unref(motionSelectOptions),
									placeholder: "Motion",
									"select-class": ["w-20"],
									"content-min-width": 160
								}, null, 8, ["modelValue", "options"]),
								createVNode(unref(field_combobox_select_default), {
									modelValue: route.expression ? route.expression.target : null,
									"onUpdate:modelValue": function($event) { updateEmotionRouteForm(emotion, "expressionTarget", $event); },
									options: unref(expressionSelectOptions),
									placeholder: "Expr",
									"select-class": ["w-20"],
									"content-min-width": 160
								}, null, 8, ["modelValue", "options"]),
								createVNode(unref(field_range_default), {
									modelValue: (route.expression && route.expression.intensity != null) ? route.expression.intensity : 1,
									"onUpdate:modelValue": function($event) { updateEmotionRouteForm(emotion, "intensity", $event); },
									min: 0, max: 2, step: 0.1,
									label: ""
								}, null, 8, ["modelValue"]),
								createVNode(unref(field_combobox_select_default), {
									modelValue: (route.expression && route.expression.duration != null) ? route.expression.duration : 3,
									"onUpdate:modelValue": function($event) { updateEmotionRouteForm(emotion, "duration", $event); },
									options: durationOptions,
									placeholder: "Dur",
									"select-class": ["w-16"],
									"content-min-width": 100
								}, null, 8, ["modelValue", "options"]),
								createVNode(unref(checkbox_default), {
									modelValue: route.concurrent || false,
									"onUpdate:modelValue": function($event) { updateEmotionRouteForm(emotion, "concurrent", $event); },
									title: "C"
								}, null, 8, ["modelValue"]),
								createVNode(unref(button_default), {
									size: "xs",
									onClick: function() { previewEmotion(emotion); }
								}, {
									default: withCtx(function() { return [ createTextVNode(" Test ") ]; }),
									_: 1
								}),
								createVNode(unref(button_default), {
									size: "xs",
									variant: "ghost",
									onClick: function() { if (confirm("Delete keyword '" + emotion + "'?")) { var md = useSettings().stageModelSelected; if (md) { live2d.deleteKeywordRoute(md, emotion); delete emotionRouteForm.value[emotion]; emotionRouteForm.value = JSON.parse(JSON.stringify(emotionRouteForm.value)); } } }
								}, {
									default: withCtx(function() { return [ createTextVNode(" × ") ]; }),
									_: 1
								})
						]));
						}), 128)),
						createVNode(unref(button_default), {
							variant: "ghost",
							size: "sm",
							onClick: function() {
								var gd = unref(live2d).globalEmotionDefaults || { intensity: 1, duration: 3 };
								var form = JSON.parse(JSON.stringify(emotionRouteForm.value));
								for (var e in form) {
									if (!form.hasOwnProperty(e)) continue;
									if (form[e].expression) {
										form[e].expression.intensity = gd.intensity;
										form[e].expression.duration = gd.duration;
									}
								}
								emotionRouteForm.value = form;
								var _mid = useSettings().stageModelSelected;
								if (_mid) {
									var _reg = live2d.emotionMapRegistry;
									var _dn = (useSettings().stageModelSelectedDisplayModel && useSettings().stageModelSelectedDisplayModel.name) || _mid;
									if (!_reg[_mid]) _reg[_mid] = { name: _dn, routes: {} };
									for (var _e in form) { if (form.hasOwnProperty(_e)) _reg[_mid].routes[_e] = JSON.parse(JSON.stringify(form[_e])); }
								}
							},
							class: "mt-2"
						}, {
							default: withCtx(function() { return [ createTextVNode(" Apply Global Defaults to All ") ]; }),
							_: 1
						})
					]; }),
					_: 1
				}),

			], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/model-settings/vrm.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$4 = { class: "text-xs" };
var _hoisted_2$3 = { key: 0 };
var _hoisted_3$3 = { key: 1 };
var _hoisted_4$2 = { class: "text-sm text-neutral-600 space-y-1 dark:text-neutral-400" };
var _hoisted_5$2 = { class: "flex justify-between" };
var _hoisted_6$2 = { class: "flex justify-between" };
var _hoisted_7$2 = { class: "flex justify-between" };
var _hoisted_8$2 = { class: "text-sm text-neutral-600 space-y-1 dark:text-neutral-400" };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/model-settings/vrm.vue
var vrm_default = /* @__PURE__ */ defineComponent({
	__name: "vrm",
	props: {
		palette: {},
		allowExtractColors: {
			type: Boolean,
			default: true
		},
		runtimeSnapshot: {}
	},
	emits: ["extractColorsFromModel"],
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const { modelSize, modelOffset, cameraFOV, modelRotationY, cameraDistance, trackingMode, directionalLightRotation, directionalLightIntensity, directionalLightColor, ambientLightIntensity, ambientLightColor, hemisphereLightIntensity, hemisphereSkyColor, hemisphereGroundColor, envSelect, skyBoxIntensity, renderScale } = storeToRefs(useModelStore());
		const controlsLocked = computed(() => props.runtimeSnapshot.controlsLocked);
		const canExtractColors = computed(() => props.runtimeSnapshot.canCapturePreview);
		const trackingOptions = computed(() => [
			{
				value: "camera",
				label: t("settings.vrm.scale-and-position.eye-tracking-mode.options.option.camera"),
				class: "col-start-3"
			},
			{
				value: "mouse",
				label: t("settings.vrm.scale-and-position.eye-tracking-mode.options.option.mouse"),
				class: "col-start-4"
			},
			{
				value: "none",
				label: t("settings.vrm.scale-and-position.eye-tracking-mode.options.option.disabled"),
				class: "col-start-5"
			}
		]);
		const settingsLockClass = computed(() => {
			return controlsLocked.value ? ["pointer-events-none", "opacity-60"] : [];
		});
		const envOptions = computed(() => [{
			value: "hemisphere",
			label: "Hemisphere",
			icon: envSelect.value === "hemisphere" ? "i-solar:forbidden-circle-bold rotate-45" : "i-solar:forbidden-circle-linear rotate-45"
		}, {
			value: "skyBox",
			label: "SkyBox",
			icon: envSelect.value === "skyBox" ? "i-solar:gallery-circle-bold" : "i-solar:gallery-circle-linear"
		}]);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createVNode(unref(container_default), {
				title: unref(t)("settings.pages.models.sections.section.scene"),
				icon: "i-solar:people-nearby-bold-duotone",
				class: normalizeClass([
					"rounded-xl",
					"bg-white/80  dark:bg-black/75",
					"backdrop-blur-lg"
				])
			}, {
				default: withCtx(() => [
					__props.allowExtractColors ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(ColorPalette_default), {
						class: "mb-4 mt-2",
						colors: __props.palette.map((hex) => ({
							hex,
							name: hex
						})),
						"mx-auto": ""
					}, null, 8, ["colors"]),
					createVNode(unref(button_default), {
						variant: "secondary",
						disabled: controlsLocked.value || !canExtractColors.value,
						onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("extractColorsFromModel"))
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.vrm.theme-color-from-model.button-extract.title")), 1)]),
						_: 1
					}, 8, ["disabled"])], 64)) : createCommentVNode("", true),
					createBaseVNode("div", {
						grid: "~ cols-5 gap-1",
						"p-2": "",
						class: normalizeClass(settingsLockClass.value)
					}, [
						createVNode(unref(property_point_default), {
							x: unref(modelOffset).x,
							"onUpdate:x": _cache[1] || (_cache[1] = ($event) => unref(modelOffset).x = $event),
							y: unref(modelOffset).y,
							"onUpdate:y": _cache[2] || (_cache[2] = ($event) => unref(modelOffset).y = $event),
							z: unref(modelOffset).z,
							"onUpdate:z": _cache[3] || (_cache[3] = ($event) => unref(modelOffset).z = $event),
							disabled: controlsLocked.value,
							label: "Model Position",
							"x-config": {
								min: -unref(modelSize).x * 2,
								max: unref(modelSize).x * 2,
								step: unref(modelSize).x / 1e4,
								label: "X",
								formatValue: (val) => val?.toFixed(4)
							},
							"y-config": {
								min: -unref(modelSize).y * 2,
								max: unref(modelSize).y * 2,
								step: unref(modelSize).y / 1e4,
								label: "Y",
								formatValue: (val) => val?.toFixed(4)
							},
							"z-config": {
								min: -unref(modelSize).z * 2,
								max: unref(modelSize).z * 2,
								step: unref(modelSize).z / 1e4,
								label: "Z",
								formatValue: (val) => val?.toFixed(4)
							}
						}, null, 8, [
							"x",
							"y",
							"z",
							"disabled",
							"x-config",
							"y-config",
							"z-config"
						]),
						createVNode(unref(property_number_default), {
							modelValue: unref(renderScale),
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(renderScale) ? renderScale.value = $event : null),
							config: {
								min: .5,
								max: 2,
								step: .25,
								label: unref(t)("settings.vrm.render-scale.title"),
								formatValue: (val) => val?.toFixed(2),
								disabled: controlsLocked.value
							},
							label: unref(t)("settings.vrm.render-scale.title")
						}, null, 8, [
							"modelValue",
							"config",
							"label"
						]),
						createVNode(unref(property_number_default), {
							modelValue: unref(cameraFOV),
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isRef(cameraFOV) ? cameraFOV.value = $event : null),
							config: {
								min: 1,
								max: 180,
								step: 1,
								label: unref(t)("settings.vrm.scale-and-position.fov"),
								disabled: controlsLocked.value
							},
							label: unref(t)("settings.vrm.scale-and-position.fov")
						}, null, 8, [
							"modelValue",
							"config",
							"label"
						]),
						createVNode(unref(property_number_default), {
							modelValue: unref(cameraDistance),
							"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => isRef(cameraDistance) ? cameraDistance.value = $event : null),
							config: {
								min: unref(modelSize).z,
								max: unref(modelSize).z * 20,
								step: unref(modelSize).z / 100,
								label: unref(t)("settings.vrm.scale-and-position.camera-distance"),
								formatValue: (val) => val?.toFixed(4),
								disabled: controlsLocked.value
							},
							label: unref(t)("settings.vrm.scale-and-position.camera-distance")
						}, null, 8, [
							"modelValue",
							"config",
							"label"
						]),
						createVNode(unref(property_number_default), {
							modelValue: unref(modelRotationY),
							"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => isRef(modelRotationY) ? modelRotationY.value = $event : null),
							config: {
								min: -180,
								max: 180,
								step: 1,
								label: unref(t)("settings.vrm.scale-and-position.rotation-y"),
								disabled: controlsLocked.value
							},
							label: unref(t)("settings.vrm.scale-and-position.rotation-y")
						}, null, 8, [
							"modelValue",
							"config",
							"label"
						]),
						createBaseVNode("div", _hoisted_1$4, toDisplayString(unref(t)("settings.vrm.scale-and-position.eye-tracking-mode.title")) + ": ", 1),
						_cache[19] || (_cache[19] = createBaseVNode("div", null, null, -1)),
						(openBlock(true), createElementBlock(Fragment, null, renderList(trackingOptions.value, (option) => {
							return openBlock(), createBlock(unref(button_default), {
								key: option.value,
								class: normalizeClass([option.class, "w-auto"]),
								disabled: controlsLocked.value,
								size: "sm",
								variant: unref(trackingMode) === option.value ? "primary" : "secondary",
								label: option.label,
								onClick: ($event) => trackingMode.value = option.value
							}, null, 8, [
								"class",
								"disabled",
								"variant",
								"label",
								"onClick"
							]);
						}), 128)),
						createVNode(unref(property_number_default), {
							modelValue: unref(directionalLightRotation).x,
							"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(directionalLightRotation).x = $event),
							config: {
								min: -180,
								max: 180,
								step: 1,
								label: "RotationXDeg",
								formatValue: (val) => val?.toFixed(0),
								disabled: controlsLocked.value
							},
							label: "Directional Light Rotation - X"
						}, null, 8, ["modelValue", "config"]),
						createVNode(unref(property_number_default), {
							modelValue: unref(directionalLightRotation).y,
							"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => unref(directionalLightRotation).y = $event),
							config: {
								min: -180,
								max: 180,
								step: 1,
								label: "RotationYDeg",
								formatValue: (val) => val?.toFixed(0),
								disabled: controlsLocked.value
							},
							label: "Directional Light Rotation - Y"
						}, null, 8, ["modelValue", "config"]),
						createVNode(unref(property_color_default), {
							modelValue: unref(directionalLightColor),
							"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => isRef(directionalLightColor) ? directionalLightColor.value = $event : null),
							disabled: controlsLocked.value,
							label: "Directional Light Color"
						}, null, 8, ["modelValue", "disabled"]),
						createVNode(unref(property_number_default), {
							modelValue: unref(directionalLightIntensity),
							"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => isRef(directionalLightIntensity) ? directionalLightIntensity.value = $event : null),
							config: {
								min: 0,
								max: 10,
								step: .01,
								label: "Intensity",
								disabled: controlsLocked.value
							},
							label: "Directional Light Intensity"
						}, null, 8, ["modelValue", "config"]),
						createVNode(unref(property_number_default), {
							modelValue: unref(ambientLightIntensity),
							"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => isRef(ambientLightIntensity) ? ambientLightIntensity.value = $event : null),
							config: {
								min: 0,
								max: 10,
								step: .01,
								label: "Intensity",
								disabled: controlsLocked.value
							},
							label: "Ambient Light Intensity"
						}, null, 8, ["modelValue", "config"]),
						createVNode(unref(property_color_default), {
							modelValue: unref(ambientLightColor),
							"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => isRef(ambientLightColor) ? ambientLightColor.value = $event : null),
							disabled: controlsLocked.value,
							label: "Ambient Light Color"
						}, null, 8, ["modelValue", "disabled"])
					], 2),
					createBaseVNode("div", null, [
						_cache[20] || (_cache[20] = createBaseVNode("div", { class: normalizeClass([
							"px-2",
							"pt-2",
							"text-xs",
							"text-neutral-500",
							"dark:text-neutral-400"
						]) }, " Environment ", -1)),
						createBaseVNode("div", { class: normalizeClass(["p-2", ...settingsLockClass.value]) }, [createVNode(unref(select_tab_default), {
							modelValue: unref(envSelect),
							"onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => isRef(envSelect) ? envSelect.value = $event : null),
							options: envOptions.value,
							disabled: controlsLocked.value,
							size: "sm"
						}, null, 8, [
							"modelValue",
							"options",
							"disabled"
						])], 2),
						unref(envSelect) === "hemisphere" ? (openBlock(), createElementBlock("div", _hoisted_2$3, [createBaseVNode("div", {
							grid: "~ cols-5 gap-1",
							"p-2": "",
							class: normalizeClass(settingsLockClass.value)
						}, [
							createVNode(unref(property_number_default), {
								modelValue: unref(hemisphereLightIntensity),
								"onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => isRef(hemisphereLightIntensity) ? hemisphereLightIntensity.value = $event : null),
								config: {
									min: 0,
									max: 10,
									step: .01,
									label: "Intensity",
									disabled: controlsLocked.value
								},
								label: "Hemisphere Light Intensity"
							}, null, 8, ["modelValue", "config"]),
							createVNode(unref(property_color_default), {
								modelValue: unref(hemisphereSkyColor),
								"onUpdate:modelValue": _cache[16] || (_cache[16] = ($event) => isRef(hemisphereSkyColor) ? hemisphereSkyColor.value = $event : null),
								disabled: controlsLocked.value,
								label: "Hemisphere Sky Color"
							}, null, 8, ["modelValue", "disabled"]),
							createVNode(unref(property_color_default), {
								modelValue: unref(hemisphereGroundColor),
								"onUpdate:modelValue": _cache[17] || (_cache[17] = ($event) => isRef(hemisphereGroundColor) ? hemisphereGroundColor.value = $event : null),
								disabled: controlsLocked.value,
								label: "Hemisphere Ground Color"
							}, null, 8, ["modelValue", "disabled"])
						], 2)])) : (openBlock(), createElementBlock("div", _hoisted_3$3, [createBaseVNode("div", {
							grid: "~ cols-5 gap-1",
							"p-2": "",
							class: normalizeClass(settingsLockClass.value)
						}, [createVNode(unref(property_number_default), {
							modelValue: unref(skyBoxIntensity),
							"onUpdate:modelValue": _cache[18] || (_cache[18] = ($event) => isRef(skyBoxIntensity) ? skyBoxIntensity.value = $event : null),
							config: {
								min: 0,
								max: 1,
								step: .01,
								label: "Intensity",
								disabled: controlsLocked.value
							},
							label: unref(t)("settings.vrm.skybox.skybox-intensity")
						}, null, 8, [
							"modelValue",
							"config",
							"label"
						])], 2)]))
					])
				]),
				_: 1
			}, 8, ["title"]), createVNode(unref(container_default), {
				title: unref(t)("settings.vrm.change-model.title"),
				icon: "i-solar:magic-stick-3-bold-duotone",
				"inner-class": "text-sm",
				class: normalizeClass([
					"rounded-xl",
					"bg-white/80  dark:bg-black/75",
					"backdrop-blur-lg"
				])
			}, {
				default: withCtx(() => [createVNode(unref(callout_default), { label: unref(t)("settings.vrm.scale-and-position.model-info-title") }, {
					default: withCtx(() => [createBaseVNode("div", null, [createBaseVNode("div", _hoisted_4$2, [
						createBaseVNode("div", _hoisted_5$2, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.vrm.scale-and-position.model-info-x")), 1), createBaseVNode("span", null, toDisplayString(unref(modelSize).x.toFixed(4)), 1)]),
						createBaseVNode("div", _hoisted_6$2, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.vrm.scale-and-position.model-info-y")), 1), createBaseVNode("span", null, toDisplayString(unref(modelSize).y.toFixed(4)), 1)]),
						createBaseVNode("div", _hoisted_7$2, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.vrm.scale-and-position.model-info-z")), 1), createBaseVNode("span", null, toDisplayString(unref(modelSize).z.toFixed(4)), 1)])
					])])]),
					_: 1
				}, 8, ["label"]), createVNode(unref(callout_default), {
					theme: "lime",
					label: "Tips!"
				}, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_8$2, toDisplayString(unref(t)("settings.vrm.scale-and-position.tips")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["title"])], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/model-selector/Live2DReportModal.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$3 = { class: "mb-4 flex items-center justify-between gap-2" };
var _hoisted_2$2 = {
	key: 0,
	class: "flex flex-col gap-4"
};
var _hoisted_3$2 = {
	key: 0,
	"i-solar:check-circle-bold-duotone": "",
	"text-2xl": ""
};
var _hoisted_4$1 = {
	key: 1,
	"i-solar:danger-bold-duotone": "",
	"text-2xl": ""
};
var _hoisted_5$1 = {
	key: 2,
	"i-solar:close-circle-bold-duotone": "",
	"text-2xl": ""
};
var _hoisted_6$1 = {
	flex: "",
	"flex-col": ""
};
var _hoisted_7$1 = {
	"text-xs": "",
	"opacity-80": ""
};
var _hoisted_8$1 = { class: "max-h-96 overflow-y-auto pr-2 text-sm space-y-4" };
var _hoisted_9$1 = { class: "grid grid-cols-2 gap-2 rounded bg-neutral-100/50 p-2 dark:bg-neutral-800/50" };
var _hoisted_10$1 = { "font-mono": "" };
var _hoisted_11$1 = { "font-mono": "" };
var _hoisted_12$1 = {
	key: 0,
	class: "col-span-2 border-t border-neutral-200 pt-1 dark:border-neutral-700"
};
var _hoisted_13$1 = { "font-mono": "" };
var _hoisted_14$1 = {
	key: 0,
	class: "space-y-1"
};
var _hoisted_15 = { class: "list-none pl-0 space-y-1" };
var _hoisted_16 = {
	key: 1,
	class: "space-y-1"
};
var _hoisted_17 = { class: "list-none pl-0 space-y-1" };
var _hoisted_18 = { class: "mt-2 flex justify-end gap-2" };
var _hoisted_19 = {
	key: 1,
	class: "flex items-center gap-1 text-xs text-red-500 italic"
};
var _hoisted_20 = { class: "mb-4 flex items-center justify-between gap-2" };
var _hoisted_21 = {
	key: 0,
	class: "flex flex-1 flex-col gap-4 overflow-y-auto pb-4"
};
var _hoisted_22 = {
	key: 0,
	"i-solar:check-circle-bold-duotone": "",
	"text-2xl": ""
};
var _hoisted_23 = {
	key: 1,
	"i-solar:danger-bold-duotone": "",
	"text-2xl": ""
};
var _hoisted_24 = {
	key: 2,
	"i-solar:close-circle-bold-duotone": "",
	"text-2xl": ""
};
var _hoisted_25 = { class: "text-sm space-y-4" };
var _hoisted_26 = {
	key: 0,
	class: "space-y-1"
};
var _hoisted_27 = { class: "list-none pl-0 space-y-1" };
var _hoisted_28 = {
	key: 1,
	class: "space-y-1"
};
var _hoisted_29 = { class: "list-none pl-0 space-y-1" };
var _hoisted_30 = { class: "mt-auto flex flex-col gap-2 pt-4" };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/model-selector/Live2DReportModal.vue
var Live2DReportModal_default = /* @__PURE__ */ defineComponent({
	__name: "Live2DReportModal",
	props: /* @__PURE__ */ mergeModels({ report: {} }, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels([
		"close",
		"confirm",
		"fix-error"
	], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const emits = __emit;
		const showDialog = useModel(__props, "open");
		const isDesktop = useMediaQuery("(min-width: 768px)");
		const screenSafeArea = useScreenSafeArea();
		useResizeObserver(document.documentElement, () => screenSafeArea.update());
		onMounted(() => screenSafeArea.update());
		function handleConfirm() {
			emits("confirm");
			showDialog.value = false;
		}
		function handleClose() {
			emits("close");
			showDialog.value = false;
		}
		function canFixError(err) {
			const e = err.toLowerCase();
			return e.includes("preview") || e.includes("thumbnail") || e.includes("icon") || e.includes("expression");
		}
		function handleFix(err) {
			emits("fix-error", err);
		}
		return (_ctx, _cache) => {
			return unref(isDesktop) ? (openBlock(), createBlock(unref(DialogRoot_default), {
				key: 0,
				open: showDialog.value,
				"onUpdate:open": _cache[0] || (_cache[0] = (value) => showDialog.value = value)
			}, {
				default: withCtx(() => [createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(DialogOverlay_default), { class: "fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm data-[state=closed]:animate-fadeOut data-[state=open]:animate-fadeIn" }), createVNode(unref(DialogContent_default), { class: "fixed left-1/2 top-1/2 z-[9999] max-h-full max-w-xl w-[92dvw] transform overflow-y-scroll rounded-2xl bg-white p-6 shadow-xl outline-none backdrop-blur-md scrollbar-none -translate-x-1/2 -translate-y-1/2 data-[state=closed]:animate-contentHide data-[state=open]:animate-contentShow dark:bg-neutral-900" }, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_1$3, [createVNode(unref(DialogTitle_default), { class: "text-lg text-neutral-900 font-semibold dark:text-neutral-100" }, {
							default: withCtx(() => [..._cache[2] || (_cache[2] = [createTextVNode(" Live2D Model Audit Report ", -1)])]),
							_: 1
						}), createVNode(unref(button_default), {
							size: "sm",
							variant: "secondary",
							onClick: handleClose
						}, {
							default: withCtx(() => [..._cache[3] || (_cache[3] = [createTextVNode(" Close ", -1)])]),
							_: 1
						})]), __props.report ? (openBlock(), createElementBlock("div", _hoisted_2$2, [
							createBaseVNode("div", { class: normalizeClass([
								"flex items-center gap-3 rounded-lg p-4 font-bold",
								__props.report.status === "VALID" ? "bg-green-100/50 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "",
								__props.report.status === "WARNING" ? "bg-yellow-100/50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400" : "",
								__props.report.status === "INVALID" ? "bg-red-100/50 text-red-700 dark:bg-red-900/30 dark:text-red-400" : ""
							]) }, [__props.report.status === "VALID" ? (openBlock(), createElementBlock("div", _hoisted_3$2)) : __props.report.status === "WARNING" ? (openBlock(), createElementBlock("div", _hoisted_4$1)) : (openBlock(), createElementBlock("div", _hoisted_5$1)), createBaseVNode("div", _hoisted_6$1, [createBaseVNode("span", null, "Status: " + toDisplayString(__props.report.status), 1), createBaseVNode("span", _hoisted_7$1, toDisplayString(__props.report.fileName), 1)])], 2),
							createBaseVNode("div", _hoisted_8$1, [
								createBaseVNode("div", _hoisted_9$1, [
									createBaseVNode("div", null, [_cache[4] || (_cache[4] = createTextVNode("Structure: ", -1)), createBaseVNode("span", _hoisted_10$1, toDisplayString(__props.report.structureType), 1)]),
									createBaseVNode("div", null, [_cache[5] || (_cache[5] = createTextVNode("Files: ", -1)), createBaseVNode("span", _hoisted_11$1, toDisplayString(__props.report.totalFiles), 1)]),
									__props.report.mocInfo ? (openBlock(), createElementBlock("div", _hoisted_12$1, [
										_cache[6] || (_cache[6] = createTextVNode(" MOC3: ", -1)),
										createBaseVNode("span", _hoisted_13$1, "v" + toDisplayString(__props.report.mocInfo.ver), 1),
										createTextVNode(" (" + toDisplayString((__props.report.mocInfo.size / 1024 / 1024).toFixed(2)) + " MB) ", 1)
									])) : createCommentVNode("", true)
								]),
								__props.report.errors.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_14$1, [_cache[8] || (_cache[8] = createBaseVNode("div", { class: "flex items-center gap-1 text-red-600 font-bold dark:text-red-400" }, [createBaseVNode("div", { "i-solar:bug-bold-duotone": "" }), createTextVNode(" Critical Issues ")], -1)), createBaseVNode("ul", _hoisted_15, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.report.errors, (err, i) => {
									return openBlock(), createElementBlock("li", {
										key: i,
										class: "flex items-center justify-between gap-2 rounded bg-red-50/50 p-2 text-red-800 dark:bg-red-900/20 dark:text-red-300"
									}, [createBaseVNode("span", null, toDisplayString(err), 1), canFixError(err) ? (openBlock(), createBlock(unref(button_default), {
										key: 0,
										size: "sm",
										variant: "secondary-muted",
										class: "h-6 px-2 text-[10px] tracking-wider uppercase",
										onClick: ($event) => handleFix(err)
									}, {
										default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode(" Quick Fix ", -1)])]),
										_: 1
									}, 8, ["onClick"])) : createCommentVNode("", true)]);
								}), 128))])])) : createCommentVNode("", true),
								__props.report.warnings.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_16, [_cache[9] || (_cache[9] = createBaseVNode("div", { class: "flex items-center gap-1 text-yellow-600 font-bold dark:text-yellow-400" }, [createBaseVNode("div", { "i-solar:danger-bold-duotone": "" }), createTextVNode(" Warnings ")], -1)), createBaseVNode("ul", _hoisted_17, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.report.warnings, (w, i) => {
									return openBlock(), createElementBlock("li", {
										key: i,
										class: "rounded bg-yellow-50/50 p-2 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"
									}, toDisplayString(w), 1);
								}), 128))])])) : createCommentVNode("", true)
							]),
							createBaseVNode("div", _hoisted_18, [createVNode(unref(button_default), {
								variant: "secondary",
								onClick: handleClose
							}, {
								default: withCtx(() => [..._cache[10] || (_cache[10] = [createTextVNode(" Cancel ", -1)])]),
								_: 1
							}), __props.report.status !== "INVALID" ? (openBlock(), createBlock(unref(button_default), {
								key: 0,
								onClick: handleConfirm
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.report.status === "WARNING" ? "Import Anyway" : "Confirm Import"), 1)]),
								_: 1
							})) : (openBlock(), createElementBlock("div", _hoisted_19, [..._cache[11] || (_cache[11] = [createBaseVNode("div", { "i-solar:danger-triangle-bold": "" }, null, -1), createTextVNode(" Invalid models cannot be imported ", -1)])]))])
						])) : createCommentVNode("", true)]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"])) : (openBlock(), createBlock(unref(St), {
				key: 1,
				open: showDialog.value,
				"should-scale-background": "",
				"onUpdate:open": _cache[1] || (_cache[1] = (value) => showDialog.value = value)
			}, {
				default: withCtx(() => [createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(Bt), { class: "fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm" }), createVNode(unref(Ct), {
						class: "fixed bottom-0 left-0 right-0 z-[9999] mt-20 h-full max-h-[85%] flex flex-col rounded-t-2xl bg-neutral-50 px-4 pt-4 outline-none backdrop-blur-md dark:bg-neutral-900/95",
						style: normalizeStyle({ paddingBottom: `${Math.max(Number.parseFloat(unref(screenSafeArea).bottom.value.replace("px", "")), 24)}px` })
					}, {
						default: withCtx(() => [
							createVNode(unref(Nt)),
							createBaseVNode("div", _hoisted_20, [_cache[13] || (_cache[13] = createBaseVNode("div", { class: "text-lg text-neutral-900 font-semibold dark:text-neutral-100" }, " Model Audit Report ", -1)), createVNode(unref(button_default), {
								size: "sm",
								variant: "secondary",
								onClick: handleClose
							}, {
								default: withCtx(() => [..._cache[12] || (_cache[12] = [createTextVNode(" Close ", -1)])]),
								_: 1
							})]),
							__props.report ? (openBlock(), createElementBlock("div", _hoisted_21, [
								createBaseVNode("div", { class: normalizeClass([
									"flex items-center gap-3 rounded-lg p-4 font-bold",
									__props.report.status === "VALID" ? "bg-green-100/50 text-green-700 dark:bg-green-900/30" : "",
									__props.report.status === "WARNING" ? "bg-yellow-100/50 text-yellow-700 dark:bg-yellow-900/30" : "",
									__props.report.status === "INVALID" ? "bg-red-100/50 text-red-700 dark:bg-red-900/30" : ""
								]) }, [__props.report.status === "VALID" ? (openBlock(), createElementBlock("div", _hoisted_22)) : __props.report.status === "WARNING" ? (openBlock(), createElementBlock("div", _hoisted_23)) : (openBlock(), createElementBlock("div", _hoisted_24)), createBaseVNode("span", null, toDisplayString(__props.report.status) + ": " + toDisplayString(__props.report.fileName.slice(0, 20)) + toDisplayString(__props.report.fileName.length > 20 ? "..." : ""), 1)], 2),
								createBaseVNode("div", _hoisted_25, [__props.report.errors.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_26, [createBaseVNode("ul", _hoisted_27, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.report.errors, (err, i) => {
									return openBlock(), createElementBlock("li", {
										key: i,
										class: "flex items-center justify-between gap-2 rounded bg-red-50/50 p-2 text-red-800 dark:bg-red-900/20 dark:text-red-300"
									}, [createBaseVNode("span", null, toDisplayString(err), 1), canFixError(err) ? (openBlock(), createBlock(unref(button_default), {
										key: 0,
										size: "sm",
										variant: "secondary-muted",
										class: "h-6 px-2 text-[10px] tracking-wider uppercase",
										onClick: ($event) => handleFix(err)
									}, {
										default: withCtx(() => [..._cache[14] || (_cache[14] = [createTextVNode(" Fix ", -1)])]),
										_: 1
									}, 8, ["onClick"])) : createCommentVNode("", true)]);
								}), 128))])])) : createCommentVNode("", true), __props.report.warnings.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_28, [createBaseVNode("ul", _hoisted_29, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.report.warnings, (w, i) => {
									return openBlock(), createElementBlock("li", {
										key: i,
										class: "rounded bg-yellow-50/50 p-2 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300"
									}, toDisplayString(w), 1);
								}), 128))])])) : createCommentVNode("", true)]),
								createBaseVNode("div", _hoisted_30, [__props.report.status !== "INVALID" ? (openBlock(), createBlock(unref(button_default), {
									key: 0,
									onClick: handleConfirm
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(__props.report.status === "WARNING" ? "Import Anyway" : "Confirm Import"), 1)]),
									_: 1
								})) : createCommentVNode("", true), createVNode(unref(button_default), {
									variant: "secondary",
									onClick: handleClose
								}, {
									default: withCtx(() => [..._cache[15] || (_cache[15] = [createTextVNode(" Cancel ", -1)])]),
									_: 1
								})])
							])) : createCommentVNode("", true)
						]),
						_: 1
					}, 8, ["style"])]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"]));
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/model-selector/model-selector.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = {
	pt: "4 sm:0",
	gap: "4 sm:6",
	"h-full": "",
	flex: "",
	"flex-col": ""
};
var _hoisted_2$1 = {
	flex: "",
	"items-center": ""
};
var _hoisted_3$1 = { key: 0 };
var _hoisted_4 = {
	class: "flex-1 overflow-x-auto overflow-y-hidden md:flex-none sm:overflow-x-hidden sm:overflow-y-scroll",
	"h-full": "",
	"w-full": ""
};
var _hoisted_5 = { class: "w-full flex gap-2 md:grid lg:grid-cols-2 md:grid-cols-1 lg:max-h-80dvh" };
var _hoisted_6 = ["onClick"];
var _hoisted_7 = {
	absolute: "",
	"left-3": "",
	"top-4": "",
	"z-1": ""
};
var _hoisted_8 = ["onClick"];
var _hoisted_9 = {
	class: "h-full min-w-80 w-full lg:min-h-60 md:min-w-70 sm:min-w-65",
	aspect: "12/16",
	"px-1": "",
	"py-2": ""
};
var _hoisted_10 = ["src"];
var _hoisted_11 = {
	"w-full": "",
	flex: "",
	"flex-col": ""
};
var _hoisted_12 = {
	"w-full": "",
	"flex-1": "",
	"px-2": "",
	"py-4": ""
};
var _hoisted_13 = {
	key: 1,
	class: "flex gap-2"
};
var _hoisted_14 = {
	flex: "",
	"items-center": "",
	"gap-1": "",
	text: "neutral-400 dark:neutral-600"
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/model-selector/model-selector.vue
var model_selector_default = /* @__PURE__ */ defineComponent({
	__name: "model-selector",
	props: { selectedModel: {} },
	emits: ["close", "pick"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const displayModelStore = useDisplayModelsStore();
		const { displayModelsFromIndexedDBLoading, displayModels } = storeToRefs(displayModelStore);
		function handleRemoveModel(model) {
			displayModelStore.removeDisplayModel(model.id);
		}
		const highlightDisplayModelCard = ref(props.selectedModel?.id);
		const showReportModal = ref(false);
		const pendingFile = ref(null);
		const validationReport = ref(null);
		watch(() => props.selectedModel?.id, (modelId) => {
			highlightDisplayModelCard.value = modelId;
		}, { immediate: true });
		async function handleAddLive2DModel(file) {
			if (file === null || file.length === 0) return;
			if (!file[0].name.endsWith(".zip")) return;
			const report = await validateLive2DZip(file[0]);
			validationReport.value = report;
			pendingFile.value = file[0];
			if (report.status === "VALID" && report.errors.length === 0) {
				await confirmImport();
				return;
			}
			showReportModal.value = true;
		}
		async function confirmImport() {
			if (pendingFile.value === null) return;
			highlightDisplayModelCard.value = (await displayModelStore.addDisplayModel(DisplayModelFormat.Live2dZip, pendingFile.value)).id;
			pendingFile.value = null;
		}
		function handleFixError(error) {}
		function handlePick(m) {
			highlightDisplayModelCard.value = m.id;
			emits("pick", m);
			emits("close", void 0);
		}
		function handleMobilePick() {
			emits("pick", displayModels.value.find((model) => model.id === highlightDisplayModelCard.value));
			emits("close", void 0);
		}
		async function handleAddVRMModel(file) {
			if (file === null || file.length === 0) return;
			if (!file[0].name.endsWith(".vrm")) return;
			highlightDisplayModelCard.value = (await displayModelStore.addDisplayModel(DisplayModelFormat.VRM, file[0])).id;
		}
		const mapFormatRenderer = {
			[DisplayModelFormat.Live2dZip]: "Live2D",
			[DisplayModelFormat.Live2dDirectory]: "Live2D",
			[DisplayModelFormat.VRM]: "VRM",
			[DisplayModelFormat.PMXDirectory]: "MMD",
			[DisplayModelFormat.PMXZip]: "MMD",
			[DisplayModelFormat.PMD]: "MMD"
		};
		const live2dDialog = useFileDialog({
			accept: ".zip",
			multiple: false,
			reset: true
		});
		const vrmDialog = useFileDialog({
			accept: ".vrm",
			multiple: false,
			reset: true
		});
		live2dDialog.onChange(handleAddLive2DModel);
		vrmDialog.onChange(handleAddVRMModel);
		return (_ctx, _cache) => {
			const _directive_auto_animate = resolveDirective("auto-animate");
			return openBlock(), createElementBlock("div", _hoisted_1$2, [
				createVNode(Live2DReportModal_default, {
					open: showReportModal.value,
					"onUpdate:open": _cache[0] || (_cache[0] = ($event) => showReportModal.value = $event),
					report: validationReport.value,
					onConfirm: confirmImport,
					onFixError: handleFixError
				}, null, 8, ["open", "report"]),
				createBaseVNode("div", _hoisted_2$1, [_cache[7] || (_cache[7] = createBaseVNode("div", {
					"w-full": "",
					"flex-1": "",
					"text-xl": ""
				}, " Model Selector ", -1)), createBaseVNode("div", null, [createVNode(unref(DropdownMenuRoot_default), null, {
					default: withCtx(() => [createVNode(unref(DropdownMenuTrigger_default), {
						bg: "neutral-400/20 hover:neutral-400/45 active:neutral-400/60 dark:neutral-700/50 hover:dark:neutral-700/65 active:dark:neutral-700/90",
						flex: "",
						"items-center": "",
						"justify-center": "",
						"gap-1": "",
						"rounded-lg": "",
						"px-2": "",
						"py-1": "",
						"backdrop-blur-sm": "",
						transition: "colors duration-200 ease-in-out",
						"aria-label": "Options for Display Models"
					}, {
						default: withCtx(() => [..._cache[4] || (_cache[4] = [createBaseVNode("div", { "i-solar:add-circle-bold": "" }, null, -1), createBaseVNode("div", null, "Add", -1)])]),
						_: 1
					}), createVNode(unref(DropdownMenuPortal_default), null, {
						default: withCtx(() => [createVNode(unref(DropdownMenuContent_default), {
							class: "will-change-[opacity,transform] z-10000 max-w-45 rounded-lg p-0.5 shadow-md outline-none data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade data-[side=right]:animate-slideLeftAndFade data-[side=top]:animate-slideDownAndFade",
							bg: "neutral-100/50 dark:neutral-950/50",
							transition: "colors duration-200 ease-in-out",
							"backdrop-blur-sm": "",
							align: "end",
							side: "bottom",
							"side-offset": 8
						}, {
							default: withCtx(() => [createVNode(unref(DropdownMenuItem_default), {
								class: normalizeClass([
									"data-[disabled]:text-mauve8 relative flex cursor-pointer select-none items-center rounded-md px-3 py-2 leading-none outline-none data-[disabled]:pointer-events-none",
									"text-base sm:text-sm",
									"data-[highlighted]:bg-primary-300/20 dark:data-[highlighted]:bg-primary-100/20",
									"data-[highlighted]:text-primary-400 dark:data-[highlighted]:text-primary-200"
								]),
								transition: "colors duration-200 ease-in-out",
								onClick: _cache[1] || (_cache[1] = ($event) => unref(live2dDialog).open())
							}, {
								default: withCtx(() => [..._cache[5] || (_cache[5] = [createTextVNode(" Live2D ", -1)])]),
								_: 1
							}), createVNode(unref(DropdownMenuItem_default), {
								class: normalizeClass([
									"data-[disabled]:text-mauve8 relative flex cursor-pointer select-none items-center rounded-md px-3 py-2 leading-none outline-none data-[disabled]:pointer-events-none",
									"text-base sm:text-sm",
									"data-[highlighted]:bg-primary-300/20 dark:data-[highlighted]:bg-primary-100/20",
									"data-[highlighted]:text-primary-400 dark:data-[highlighted]:text-primary-200"
								]),
								transition: "colors duration-200 ease-in-out",
								onClick: _cache[2] || (_cache[2] = ($event) => unref(vrmDialog).open())
							}, {
								default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode(" VRM ", -1)])]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					})]),
					_: 1
				})])]),
				unref(displayModelsFromIndexedDBLoading) ? (openBlock(), createElementBlock("div", _hoisted_3$1, " Loading display models... ")) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(displayModels), (model) => {
					return withDirectives((openBlock(), createElementBlock("div", {
						key: model.id,
						relative: "",
						"gap-2": "",
						class: "block h-full w-full md:flex md:flex-row",
						onClick: () => highlightDisplayModelCard.value = model.id
					}, [
						createBaseVNode("div", _hoisted_7, [createVNode(unref(DropdownMenuRoot_default), null, {
							default: withCtx(() => [createVNode(unref(DropdownMenuTrigger_default), {
								class: normalizeClass(["bg-neutral-900/20 hover:bg-neutral-900/45 active:bg-neutral-900/60 dark:bg-neutral-950/50 hover:dark:bg-neutral-900/65 active:dark:bg-neutral-900/90"]),
								text: "white",
								"h-7": "",
								"w-7": "",
								flex: "",
								"items-center": "",
								"justify-center": "",
								"rounded-lg": "",
								"backdrop-blur-sm": "",
								transition: "colors duration-200 ease-in-out",
								"aria-label": "Options for Display Models"
							}, {
								default: withCtx(() => [..._cache[8] || (_cache[8] = [createBaseVNode("div", { "i-solar:menu-dots-bold": "" }, null, -1)])]),
								_: 1
							}), createVNode(unref(DropdownMenuPortal_default), null, {
								default: withCtx(() => [createVNode(unref(DropdownMenuContent_default), {
									class: normalizeClass([
										"will-change-[opacity,transform] z-10000 max-w-45 rounded-lg p-0.5 text-white shadow-md outline-none data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade data-[side=right]:animate-slideLeftAndFade data-[side=top]:animate-slideDownAndFade dark:text-black",
										"bg-neutral-900/30 dark:bg-neutral-950/50",
										"backdrop-blur-sm"
									]),
									transition: "colors duration-200 ease-in-out",
									align: "start",
									side: "bottom",
									"side-offset": 4
								}, {
									default: withCtx(() => [createVNode(unref(DropdownMenuItem_default), {
										class: normalizeClass([
											"relative flex cursor-pointer select-none items-center rounded-md px-3 py-2 text-base leading-none outline-none data-[disabled]:pointer-events-none sm:text-sm",
											"data-[highlighted]:bg-red-900/20 dark:data-[highlighted]:bg-red-100/20",
											"text-white dark:text-white data-[highlighted]:text-red-200 dark:data-[highlighted]:text-red-200"
										]),
										transition: "colors duration-200 ease-in-out"
									}, {
										default: withCtx(() => [createBaseVNode("button", {
											flex: "",
											"items-center": "",
											"gap-1": "",
											"outline-none": "",
											onClick: ($event) => handleRemoveModel(model)
										}, [..._cache[9] || (_cache[9] = [createBaseVNode("div", { "i-solar:trash-bin-minimalistic-bold-duotone": "" }, null, -1), createBaseVNode("div", null, "Remove", -1)])], 8, _hoisted_8)]),
										_: 2
									}, 1024)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1024)]),
							_: 2
						}, 1024)]),
						createBaseVNode("div", _hoisted_9, [model.previewImage ? (openBlock(), createElementBlock("img", {
							key: 0,
							src: model.previewImage,
							class: normalizeClass([
								"h-full w-full rounded-xl object-cover",
								"transition-all duration-200 ease-in-out",
								highlightDisplayModelCard.value && highlightDisplayModelCard.value === model.id ? "ring-3 ring-primary-400" : "ring-0 ring-transparent"
							])
						}, null, 10, _hoisted_10)) : (openBlock(), createElementBlock("div", {
							key: 1,
							bg: "neutral-100 dark:neutral-900",
							relative: "",
							"h-full": "",
							"w-full": "",
							flex: "",
							"flex-col": "",
							"items-center": "",
							"justify-center": "",
							"gap-2": "",
							"overflow-hidden": "",
							"rounded-xl": "",
							class: normalizeClass([highlightDisplayModelCard.value && highlightDisplayModelCard.value === model.id ? "ring-3 ring-primary-400" : "ring-0 ring-transparent"]),
							transition: "all duration-200 ease-in-out"
						}, [..._cache[10] || (_cache[10] = [createBaseVNode("div", {
							"i-solar:question-square-bold-duotone": "",
							"text-4xl": "",
							"opacity-75": ""
						}, null, -1), createBaseVNode("div", {
							"translate-y": "100%",
							absolute: "",
							"top-0": "",
							flex: "",
							"flex-col": "",
							"translate-x--7": "",
							"rotate-45": "",
							"scale-250": "",
							"gap-0": "",
							"opacity-5": ""
						}, [
							createBaseVNode("div", {
								text: "sm sm:sm",
								"translate-x-7": "",
								"translate-y--2": "",
								"text-nowrap": ""
							}, " unavailable Preview unavailable Preview "),
							createBaseVNode("div", {
								text: "sm sm:sm",
								"translate-x-0": "",
								"translate-y--0": "",
								"text-nowrap": ""
							}, " Preview unavailable Preview unavailable "),
							createBaseVNode("div", {
								text: "sm sm:sm",
								"translate-x--7": "",
								"translate-y-2": "",
								"text-nowrap": ""
							}, " unavailable Preview unavailable Preview ")
						], -1)])], 2))]),
						createBaseVNode("div", _hoisted_11, [createBaseVNode("div", _hoisted_12, [createVNode(unref(EditableRoot_default), {
							"default-value": model.name,
							placeholder: "Model Name...",
							class: "flex gap-2",
							"auto-resize": ""
						}, {
							default: withCtx(({ isEditing }) => [createVNode(unref(EditableArea_default), { class: "w-[calc(100%-8px-1rem)] dark:text-white" }, {
								default: withCtx(() => [createVNode(unref(EditablePreview_default), { class: "line-clamp-1 w-[calc(100%-8px)] overflow-hidden text-ellipsis" }), createVNode(unref(EditableInput_default), { class: "w-[calc(100%-8px)]! placeholder:text-neutral-700 dark:placeholder:text-neutral-600" })]),
								_: 1
							}), !isEditing ? (openBlock(), createBlock(unref(EditableEditTrigger_default), { key: 0 }, {
								default: withCtx(() => [..._cache[11] || (_cache[11] = [createBaseVNode("div", {
									"i-solar:pen-2-line-duotone": "",
									"opacity-50": ""
								}, null, -1)])]),
								_: 1
							})) : (openBlock(), createElementBlock("div", _hoisted_13, [createVNode(unref(EditableSubmitTrigger_default), null, {
								default: withCtx(() => [..._cache[12] || (_cache[12] = [createBaseVNode("div", {
									"i-solar:check-read-line-duotone": "",
									"opacity-50": ""
								}, null, -1)])]),
								_: 1
							})]))]),
							_: 1
						}, 8, ["default-value"]), createBaseVNode("div", _hoisted_14, [_cache[13] || (_cache[13] = createBaseVNode("div", { "i-solar:tag-horizontal-bold": "" }, null, -1)), createBaseVNode("div", null, toDisplayString(mapFormatRenderer[model.format]), 1)])]), createVNode(unref(button_default), {
							class: "hidden md:block",
							variant: "secondary",
							onClick: ($event) => handlePick(model)
						}, {
							default: withCtx(() => [..._cache[14] || (_cache[14] = [createTextVNode(" Pick ", -1)])]),
							_: 1
						}, 8, ["onClick"])])
					], 8, _hoisted_6)), [[_directive_auto_animate]]);
				}), 128))])]),
				createVNode(unref(button_default), {
					class: "block md:hidden",
					onClick: _cache[3] || (_cache[3] = ($event) => handleMobilePick())
				}, {
					default: withCtx(() => [..._cache[15] || (_cache[15] = [createTextVNode(" Confirm ", -1)])]),
					_: 1
				})
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/model-selector/model-selector-dialog.vue
var model_selector_dialog_default = /* @__PURE__ */ defineComponent({
	__name: "model-selector-dialog",
	props: /* @__PURE__ */ mergeModels({ selectedModel: {} }, {
		"show": {
			type: Boolean,
			default: false,
			required: false
		},
		"showModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels(["pick"], ["update:show"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const showDialog = useModel(__props, "show");
		const { isDesktop } = useBreakpoints();
		const screenSafeArea = useScreenSafeArea();
		useResizeObserver(document.documentElement, () => screenSafeArea.update());
		onMounted(() => screenSafeArea.update());
		return (_ctx, _cache) => {
			return unref(isDesktop) ? (openBlock(), createBlock(unref(DialogRoot_default), {
				key: 0,
				open: showDialog.value,
				"onUpdate:open": _cache[2] || (_cache[2] = (value) => showDialog.value = value)
			}, {
				default: withCtx(() => [createVNode(unref(DialogTrigger_default), { "as-child": "" }, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}), showDialog.value ? (openBlock(), createBlock(unref(DialogPortal_default), { key: 0 }, {
					default: withCtx(() => [createVNode(unref(DialogOverlay_default), { class: "fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm data-[state=closed]:animate-fadeOut data-[state=open]:animate-fadeIn" }), createVNode(unref(DialogContent_default), { class: "fixed left-1/2 top-1/2 z-[9999] max-h-full max-w-5xl w-[92dvw] transform overflow-y-scroll rounded-2xl bg-white p-6 shadow-xl outline-none backdrop-blur-md scrollbar-none -translate-x-1/2 -translate-y-1/2 data-[state=closed]:animate-contentHide data-[state=open]:animate-contentShow dark:bg-neutral-900" }, {
						default: withCtx(() => [createVNode(unref(VisuallyHidden_default), null, {
							default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
								default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode("Models", -1)])]),
								_: 1
							})]),
							_: 1
						}), createVNode(model_selector_default, {
							"selected-model": props.selectedModel,
							onClose: _cache[0] || (_cache[0] = ($event) => showDialog.value = false),
							onPick: _cache[1] || (_cache[1] = (value) => emits("pick", value))
						}, null, 8, ["selected-model"])]),
						_: 1
					})]),
					_: 1
				})) : createCommentVNode("", true)]),
				_: 3
			}, 8, ["open"])) : (openBlock(), createBlock(unref(St), {
				key: 1,
				open: showDialog.value,
				"should-scale-background": "",
				"onUpdate:open": _cache[5] || (_cache[5] = (value) => showDialog.value = value)
			}, {
				default: withCtx(() => [createVNode(unref(DialogTrigger_default), { "as-child": "" }, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}), showDialog.value ? (openBlock(), createBlock(unref(DialogPortal_default), { key: 0 }, {
					default: withCtx(() => [createVNode(unref(Bt), { class: "fixed inset-0" }), createVNode(unref(Ct), {
						class: normalizeClass([
							"fixed bottom-0 left-0 right-0 z-1000",
							"mt-20 px-4 pt-4",
							"flex flex-col",
							"h-full max-h-170",
							"rounded-t-[32px] outline-none backdrop-blur-md",
							"bg-neutral-50/85 dark:bg-neutral-900/90"
						]),
						style: normalizeStyle({ paddingBottom: `${Math.max(Number.parseFloat(unref(screenSafeArea).bottom.value.replace("px", "")), 24)}px` })
					}, {
						default: withCtx(() => [createVNode(unref(Nt)), createVNode(model_selector_default, {
							"selected-model": props.selectedModel,
							onClose: _cache[3] || (_cache[3] = ($event) => showDialog.value = false),
							onPick: _cache[4] || (_cache[4] = (value) => emits("pick", value))
						}, null, 8, ["selected-model"])]),
						_: 1
					}, 8, ["style"])]),
					_: 1
				})) : createCommentVNode("", true)]),
				_: 3
			}, 8, ["open"]));
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/model-settings/panel.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = { class: /* @__PURE__ */ normalizeClass(["flex flex-wrap items-center gap-2"]) };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/model-settings/panel.vue
var panel_default = /* @__PURE__ */ defineComponent({
	__name: "panel",
	props: {
		palette: {},
		settingsClass: {},
		allowExtractColors: {
			type: Boolean,
			default: true
		},
		runtimeSnapshot: {}
	},
	emits: ["extractColorsFromModel"],
	setup(__props) {
		const props = __props;
		const modelSelectorOpen = ref(false);
		const settingsStore = useSettings();
		const airiCardStore = useAiriCardStore();
		const { stageModelSelected, stageModelSelectedDisplayModel } = storeToRefs(settingsStore);
		const currentSelectedDisplayModel = computed(() => stageModelSelectedDisplayModel.value);
		const effectiveRenderer = computed(() => props.runtimeSnapshot.renderer);
		const settingsClassList = computed(() => {
			if (!props.settingsClass) return [];
			return typeof props.settingsClass === "string" ? [props.settingsClass] : props.settingsClass;
		});
		async function handleModelPick(selectedModel) {
			stageModelSelected.value = selectedModel?.id ?? "";
			airiCardStore.updateActiveCardDisplayModel(selectedModel?.id);
			await settingsStore.updateStageModel();
			if (selectedModel?.format === DisplayModelFormat.Live2dZip) useLive2d().shouldUpdateView();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([
				"flex flex-col gap-2",
				"z-10 overflow-y-scroll p-2",
				...settingsClassList.value
			]) }, [
				createVNode(unref(callout_default), { label: "We support both 2D and 3D models" }, {
					default: withCtx(() => [..._cache[3] || (_cache[3] = [createBaseVNode("p", null, [
						createTextVNode(" Click "),
						createBaseVNode("strong", null, "Select Model"),
						createTextVNode(" to import different formats of models into catalog, currently, "),
						createBaseVNode("code", null, ".zip"),
						createTextVNode(" (Live2D) and "),
						createBaseVNode("code", null, ".vrm"),
						createTextVNode(" (VRM) are supported. ")
					], -1), createBaseVNode("p", null, " Neuro-sama uses 2D model driven by Live2D Inc. developed framework. While Grok Ani (first female character announced in Grok Companion) uses 3D model that is driven by VRM / MMD open formats. ", -1)])]),
					_: 1
				}),
				createBaseVNode("div", _hoisted_1$1, [createVNode(unref(model_selector_dialog_default), {
					show: modelSelectorOpen.value,
					"onUpdate:show": _cache[0] || (_cache[0] = ($event) => modelSelectorOpen.value = $event),
					"selected-model": currentSelectedDisplayModel.value,
					onPick: handleModelPick
				}, {
					default: withCtx(() => [createVNode(unref(button_default), { variant: "secondary" }, {
						default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" Select Model ", -1)])]),
						_: 1
					})]),
					_: 1
				}, 8, ["show", "selected-model"]), renderSlot(_ctx.$slots, "actions")]),
				effectiveRenderer.value === "live2d" ? (openBlock(), createBlock(live2d_default, {
					key: 0,
					"allow-extract-colors": __props.allowExtractColors,
					palette: __props.palette,
					"runtime-snapshot": __props.runtimeSnapshot,
					onExtractColorsFromModel: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("extractColorsFromModel"))
				}, null, 8, [
					"allow-extract-colors",
					"palette",
					"runtime-snapshot"
				])) : createCommentVNode("", true),
				effectiveRenderer.value === "vrm" ? (openBlock(), createBlock(vrm_default, {
					key: 1,
					"allow-extract-colors": __props.allowExtractColors,
					palette: __props.palette,
					"runtime-snapshot": __props.runtimeSnapshot,
					onExtractColorsFromModel: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("extractColorsFromModel"))
				}, null, 8, [
					"allow-extract-colors",
					"palette",
					"runtime-snapshot"
				])) : createCommentVNode("", true),
				effectiveRenderer.value === "godot" ? (openBlock(), createBlock(godot_default, {
					key: 2,
					"runtime-snapshot": __props.runtimeSnapshot
				}, null, 8, ["runtime-snapshot"])) : createCommentVNode("", true)
			], 2);
		};
	}
});
//#endregion
//#region src/renderer/composables/model-settings-runtime-snapshot.ts
function useModelSettingsRuntimeSnapshot() {
	const runtimeSnapshot = ref(createEmptyModelSettingsRuntimeSnapshot());
	const { data, post } = useBroadcastChannel({ name: modelSettingsRuntimeSnapshotChannelName });
	const requestCurrent = () => {
		post({ type: "request-current" });
	};
	const syncFromOwner = () => {
		requestCurrent();
	};
	const syncFromOwnerWhenVisible = () => {
		if (document.visibilityState === "visible") requestCurrent();
	};
	onMounted(() => {
		requestCurrent();
		window.addEventListener("focus", syncFromOwner);
		document.addEventListener("visibilitychange", syncFromOwnerWhenVisible);
	});
	onUnmounted(() => {
		window.removeEventListener("focus", syncFromOwner);
		document.removeEventListener("visibilitychange", syncFromOwnerWhenVisible);
	});
	watch(data, (event) => {
		if (!event) return;
		if (event.type === "snapshot") {
			runtimeSnapshot.value = event.snapshot;
			return;
		}
		if (event.type === "owner-gone") {
			if (runtimeSnapshot.value.ownerInstanceId !== event.ownerInstanceId) return;
			runtimeSnapshot.value = createEmptyModelSettingsRuntimeSnapshot();
		}
	});
	return {
		runtimeSnapshot,
		requestCurrent
	};
}
//#endregion
//#region src/renderer/pages/settings/models/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass([
	"relative",
	"h-full",
	"flex flex-col items-center gap-3"
]) };
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass([
	"relative",
	"h-full",
	"flex justify-center",
	"w-full"
]) };
var _hoisted_3 = {
	class: /* @__PURE__ */ normalizeClass([
		"fixed",
		"right--5 top-[calc(100dvh-15rem)] bottom-0 z--1",
		"pointer-events-none flex size-60 items-center justify-center",
		"text-neutral-200/50 dark:text-neutral-600/20"
	]),
	initial: {
		scale: .9,
		opacity: 0,
		y: 15
	},
	enter: {
		scale: 1,
		opacity: 1,
		y: 0
	},
	duration: 500
};
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const settingsStore = useSettings();
		const { stageModelRenderer, stageModelSelectedDisplayModel } = storeToRefs(settingsStore);
		const applyGodotStageSceneInput = useElectronEventaInvoke(electronGodotStageApplySceneInput);
		const getGodotStageStatus = useElectronEventaInvoke(electronGodotStageGetStatus);
		const startGodotStage = useElectronEventaInvoke(electronGodotStageStart);
		const stopGodotStage = useElectronEventaInvoke(electronGodotStageStop);
		const palette = ref([]);
		const godotStageError = ref();
		const godotStageStatus = ref({
			state: "stopped",
			pid: null,
			updatedAt: 0
		});
		const switchingGodotStage = ref(false);
		const { runtimeSnapshot } = useModelSettingsRuntimeSnapshot();
		let latestSceneSyncRequest = 0;
		const usesGodotStage = computed(() => stageModelRenderer.value === "godot");
		const godotToggleLabel = computed(() => usesGodotStage.value ? "Back to Built-in Stage" : "Switch to Godot Stage (Experimental)");
		const godotStatusMessage = computed(() => {
			if (godotStageError.value) return godotStageError.value;
			if (godotStageStatus.value.state === "error") return godotStageStatus.value.lastError;
		});
		function createEmptyGodotStageStatus() {
			return {
				state: "stopped",
				pid: null,
				updatedAt: Date.now()
			};
		}
		function inferModelFileExtension(format) {
			switch (format) {
				case DisplayModelFormat.Live2dZip: return ".zip";
				case DisplayModelFormat.Live2dDirectory: return ".live2d";
				case DisplayModelFormat.VRM: return ".vrm";
				case DisplayModelFormat.PMXZip: return ".zip";
				case DisplayModelFormat.PMXDirectory: return ".pmxdir";
				case DisplayModelFormat.PMD: return ".pmd";
				default: return ".bin";
			}
		}
		function inferModelFileName(model) {
			if (model.type === "file") return model.file.name;
			try {
				const parsedName = new URL(model.url).pathname.split("/").pop();
				if (parsedName) return parsedName;
			} catch {}
			return `${model.id}${inferModelFileExtension(model.format)}`;
		}
		async function readSceneInputData(model) {
			if (model.type === "file") return new Uint8Array(await model.file.arrayBuffer());
			const response = await fetch(model.url);
			if (!response.ok) throw new Error(`Failed to fetch model asset (${response.status} ${response.statusText})`);
			return new Uint8Array(await response.arrayBuffer());
		}
		async function createSceneInputPayload(model) {
			return {
				modelId: model.id,
				format: model.format,
				name: model.name,
				fileName: inferModelFileName(model),
				data: await readSceneInputData(model)
			};
		}
		async function refreshGodotStageStatus() {
			try {
				godotStageStatus.value = await getGodotStageStatus();
			} catch (error) {
				godotStageStatus.value = createEmptyGodotStageStatus();
				godotStageError.value = errorMessageFrom(error) ?? "Failed to query Godot stage status.";
			}
		}
		async function syncGodotSceneInput(model) {
			const requestId = ++latestSceneSyncRequest;
			try {
				const payload = await createSceneInputPayload(model);
				if (requestId !== latestSceneSyncRequest) return;
				await applyGodotStageSceneInput(payload);
				if (requestId !== latestSceneSyncRequest) return;
				godotStageError.value = void 0;
			} catch (error) {
				if (requestId !== latestSceneSyncRequest) return;
				godotStageError.value = errorMessageFrom(error) ?? "Failed to apply model input to Godot stage.";
			}
		}
		async function handleGodotStageToggle() {
			switchingGodotStage.value = true;
			godotStageError.value = void 0;
			try {
				if (usesGodotStage.value) {
					godotStageStatus.value = await stopGodotStage();
					settingsStore.restoreBuiltInStageModelRenderer();
					return;
				}
				godotStageStatus.value = await startGodotStage();
				settingsStore.setStageModelRenderer("godot");
			} catch (error) {
				godotStageError.value = errorMessageFrom(error) ?? "Failed to switch Godot stage mode.";
				await refreshGodotStageStatus();
			} finally {
				switchingGodotStage.value = false;
			}
		}
		watch([
			stageModelRenderer,
			stageModelSelectedDisplayModel,
			() => godotStageStatus.value.state
		], ([renderer, model, stageState]) => {
			if (renderer !== "godot" || stageState !== "running" || !model) return;
			syncGodotSceneInput(model);
		}, { immediate: true });
		onMounted(async () => {
			await refreshGodotStageStatus();
		});
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1, [godotStatusMessage.value ? (openBlock(), createBlock(unref(callout_default), {
				key: 0,
				class: normalizeClass(["w-full max-w-6xl"]),
				label: "Godot Stage",
				theme: "orange"
			}, {
				default: withCtx(() => [createBaseVNode("p", null, toDisplayString(godotStatusMessage.value), 1)]),
				_: 1
			})) : createCommentVNode("", true), createBaseVNode("div", _hoisted_2, [createVNode(unref(panel_default), {
				"allow-extract-colors": false,
				palette: palette.value,
				"runtime-snapshot": unref(runtimeSnapshot),
				"settings-class": [
					"w-full",
					"max-w-6xl",
					"h-fit",
					"sm:max-h-[80dvh]",
					"overflow-y-scroll",
					"relative"
				]
			}, {
				actions: withCtx(() => [createVNode(unref(button_default), {
					variant: "secondary",
					loading: switchingGodotStage.value,
					toggled: usesGodotStage.value,
					onClick: handleGodotStageToggle
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(godotToggleLabel.value), 1)]),
					_: 1
				}, 8, ["loading", "toggled"])]),
				_: 1
			}, 8, ["palette", "runtime-snapshot"])])]), withDirectives((openBlock(), createElementBlock("div", _hoisted_3, [..._cache[0] || (_cache[0] = [createBaseVNode("div", { class: "i-solar:people-nearby-bold-duotone text-60" }, null, -1)])])), [[_directive_motion]])], 64);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/models/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var models_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { models_default as default };
