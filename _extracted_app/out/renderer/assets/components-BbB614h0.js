import { t as __commonJSMin } from "./chunk-CZjH_9Fs.js";
import { $ as resolveDynamicComponent, A as defineComponent, B as nextTick, C as createCommentVNode, D as createTextVNode, Dt as toRef, E as createSlots, Et as toRaw, F as inject, Ft as normalizeStyle, G as onUnmounted, H as onBeforeUnmount, It as toDisplayString, J as provide, M as guardReactiveProps, Nt as normalizeClass, O as createVNode, Ot as toRefs, Pt as normalizeProps, Q as resolveDirective, R as mergeModels, S as createBlock, St as ref, Tt as shallowRef, W as onMounted, X as renderSlot, Y as renderList, Z as resolveComponent, _ as Teleport, _t as isRef, at as useTemplateRef, b as computed, bt as reactive, c as vModelRadio, dt as withDirectives, f as withKeys, h as Fragment, jt as unref, kt as toValue, n as Transition, o as vModelCheckbox, ot as watch, p as withModifiers, q as openBlock, rt as useModel, st as watchEffect, u as vModelText, ut as withCtx, w as createElementBlock, x as createBaseVNode, xt as readonly, yt as onScopeDispose, z as mergeProps } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { C as globals, D as tickModes, E as relativeValuesExecRgx, S as stringStartsWith, T as minValue, _ as isObj, a as Timer, b as mergeObjects, c as tick, d as addChild, f as clampInfinity, g as isNum, h as isNil, i as parseTargets, l as getRelativeValue, m as isFnc, n as animate, o as removeTargetsFromRenderable, p as forEachChildren, r as parseEase, s as cleanInlineStyles, t as JSAnimation, u as setValue, v as isStr, w as compositionTypes, x as normalizeTime, y as isUnd } from "./animation-tyD7eYjS.js";
import { C as MenuContent_default, D as DialogTrigger_default, E as MenuAnchor_default, S as MenuPortal_default, T as MenuRoot_default, _ as DropdownMenuTrigger_default, a as St, b as DropdownMenuContent_default, i as Nt, n as Bt, r as Ct, v as DropdownMenuPortal_default, w as MenuItem_default, x as DropdownMenuRoot_default, y as DropdownMenuItem_default } from "./widgets-3W1yaz7i.js";
import { i as storeToRefs, n as defineStore } from "./pinia-BYJWgWmD.js";
import { s as useRouter } from "./vue-router-CDAOT5pG.js";
import { f as isStageWeb, u as isStageCapacitor } from "./src-BZC-xhvt.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { i as useMarkdown, n as useModsServerChannelStore, t as createQueue } from "./dist-Cgx67nNE.js";
import { $ as Primitive, C as field_input_default, D as field_checkbox_default, E as field_combobox_select_default, L as VisuallyHidden_default, T as input_default, a as container_error_default, at as useForwardPropsEmits, c as truncatable_default, d as collapsible_default, dt as useDirection, h as textarea_default, ht as transition_vertical_default, mt as createContext, o as callout_default, s as button_default, st as useForwardExpose, ut as useEmitAsProps, v as select_default, w as field_input_file_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { a as DialogRoot_default, i as DialogContent_default, n as DialogPortal_default, r as DialogOverlay_default, t as DialogTitle_default } from "./DialogTitle-wcu4825U.js";
import { t as DialogDescription_default } from "./DialogDescription-hBD0wbdz.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { D as useDebounceFn, E as until, O as useIntervalFn, S as useWindowSize, a as onClickOutside, b as useScreenSafeArea, d as useElementBounding, f as useElementVisibility, k as useThrottleFn, p as useEventListener, y as useResizeObserver } from "./dist-DIYAkTi9.js";
import { c as formatHex, f as converter, i as useAudioDevice, o as oklch, s as formatCss } from "./settings-CiQYUc5J.js";
import "./browser-DgoL7Ktq.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as ZodDefault } from "./schemas-DfwkrYzY.js";
import { t as clamp$1 } from "./clamp-CG59hNBp.js";
import { o as useAuthStore, s as useBreakpoints } from "./auth-CumuFchV.js";
import { n as all, t as useSettingsGeneral } from "./general-BPCcXF0a.js";
import { t as require___vite_browser_external } from "./__vite-browser-external-CyyXBCP1.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { i as useConsciousnessStore, n as useSpeechStore, t as useAiriCardStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { a as useFactorioStore, i as useMinecraftStore, n as useTwitterStore, r as useDiscordStore, t as useOnboardingStore } from "./onboarding-C9uQ3dCK.js";
import { t as useAudioContext } from "./audio-vEBuLOxJ.js";
import { t as useAnalytics } from "./use-analytics-CgPAuwLD.js";
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/ContextMenu/ContextMenuRoot.js
var [injectContextMenuRootContext, provideContextMenuRootContext] = /* @__PURE__ */ createContext("ContextMenuRoot");
var ContextMenuRoot_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "ContextMenuRoot",
	props: {
		pressOpenDelay: {
			type: Number,
			required: false,
			default: 700
		},
		dir: {
			type: String,
			required: false
		},
		modal: {
			type: Boolean,
			required: false,
			default: true
		}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const { dir: propDir, modal, pressOpenDelay } = toRefs(props);
		useForwardExpose();
		const dir = useDirection(propDir);
		const open = ref(false);
		provideContextMenuRootContext({
			open,
			onOpenChange: (value) => {
				open.value = value;
			},
			dir,
			modal,
			triggerElement: ref(),
			pressOpenDelay
		});
		watch(open, (value) => {
			emits("update:open", value);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(MenuRoot_default), {
				open: open.value,
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => open.value = $event),
				dir: unref(dir),
				modal: unref(modal)
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 8, [
				"open",
				"dir",
				"modal"
			]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/ContextMenu/ContextMenuContent.js
var ContextMenuContent_default = /* @__PURE__ */ defineComponent({
	__name: "ContextMenuContent",
	props: {
		forceMount: {
			type: Boolean,
			required: false
		},
		loop: {
			type: Boolean,
			required: false
		},
		sideFlip: {
			type: Boolean,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false,
			default: 0
		},
		alignFlip: {
			type: Boolean,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false,
			default: true
		},
		collisionBoundary: {
			type: null,
			required: false,
			default: () => []
		},
		collisionPadding: {
			type: [Number, Object],
			required: false,
			default: 0
		},
		hideShiftedArrow: {
			type: Boolean,
			required: false
		},
		sticky: {
			type: String,
			required: false,
			default: "partial"
		},
		hideWhenDetached: {
			type: Boolean,
			required: false,
			default: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: false
		},
		prioritizePosition: {
			type: Boolean,
			required: false
		},
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const forwarded = useForwardPropsEmits(__props, __emit);
		useForwardExpose();
		const rootContext = injectContextMenuRootContext();
		const hasInteractedOutside = ref(false);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(MenuContent_default), mergeProps(unref(forwarded), {
				side: "right",
				"side-offset": 2,
				align: "start",
				"update-position-strategy": "always",
				style: {
					"--reka-context-menu-content-transform-origin": "var(--reka-popper-transform-origin)",
					"--reka-context-menu-content-available-width": "var(--reka-popper-available-width)",
					"--reka-context-menu-content-available-height": "var(--reka-popper-available-height)",
					"--reka-context-menu-trigger-width": "var(--reka-popper-anchor-width)",
					"--reka-context-menu-trigger-height": "var(--reka-popper-anchor-height)"
				},
				onCloseAutoFocus: _cache[0] || (_cache[0] = (event) => {
					if (!event.defaultPrevented && hasInteractedOutside.value) event.preventDefault();
					hasInteractedOutside.value = false;
				}),
				onInteractOutside: _cache[1] || (_cache[1] = (event) => {
					if (event.detail.originalEvent.button === 2 && event.target === unref(rootContext).triggerElement.value) event.preventDefault();
					if (!event.defaultPrevented && !unref(rootContext).modal.value) hasInteractedOutside.value = true;
				})
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/ContextMenu/ContextMenuItem.js
var ContextMenuItem_default = /* @__PURE__ */ defineComponent({
	__name: "ContextMenuItem",
	props: {
		disabled: {
			type: Boolean,
			required: false
		},
		textValue: {
			type: String,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emitsAsProps = useEmitAsProps(__emit);
		useForwardExpose();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(MenuItem_default), normalizeProps(guardReactiveProps({
				...props,
				...unref(emitsAsProps)
			})), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/ContextMenu/ContextMenuPortal.js
var ContextMenuPortal_default = /* @__PURE__ */ defineComponent({
	__name: "ContextMenuPortal",
	props: {
		to: {
			type: null,
			required: false
		},
		disabled: {
			type: Boolean,
			required: false
		},
		defer: {
			type: Boolean,
			required: false
		},
		forceMount: {
			type: Boolean,
			required: false
		}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(MenuPortal_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/ContextMenu/utils.js
function isTouchOrPen(event) {
	return event.pointerType !== "mouse";
}
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/ContextMenu/ContextMenuTrigger.js
var ContextMenuTrigger_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "ContextMenuTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: false,
			default: false
		},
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
		const { disabled } = toRefs(__props);
		const { forwardRef, currentElement } = useForwardExpose();
		const rootContext = injectContextMenuRootContext();
		const point = ref({
			x: 0,
			y: 0
		});
		const virtualEl = computed(() => ({ getBoundingClientRect: () => ({
			width: 0,
			height: 0,
			left: point.value.x,
			right: point.value.x,
			top: point.value.y,
			bottom: point.value.y,
			...point.value
		}) }));
		const longPressTimer = ref(0);
		function clearLongPress() {
			window.clearTimeout(longPressTimer.value);
		}
		function handleOpen(event) {
			point.value = {
				x: event.clientX,
				y: event.clientY
			};
			rootContext.onOpenChange(true);
		}
		async function handleContextMenu(event) {
			if (!disabled.value) {
				await nextTick();
				if (!event.defaultPrevented) {
					clearLongPress();
					handleOpen(event);
					event.preventDefault();
				}
			}
		}
		async function handlePointerDown(event) {
			if (!disabled.value) {
				await nextTick();
				if (isTouchOrPen(event) && !event.defaultPrevented) {
					clearLongPress();
					longPressTimer.value = window.setTimeout(handleOpen, rootContext.pressOpenDelay.value, event);
				}
			}
		}
		async function handlePointerEvent(event) {
			if (!disabled.value) {
				await nextTick();
				if (isTouchOrPen(event) && !event.defaultPrevented) clearLongPress();
			}
		}
		onMounted(() => {
			if (currentElement.value) rootContext.triggerElement.value = currentElement.value;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createVNode(unref(MenuAnchor_default), {
				as: "template",
				reference: virtualEl.value
			}, null, 8, ["reference"]), createVNode(unref(Primitive), mergeProps({
				ref: unref(forwardRef),
				as: _ctx.as,
				"as-child": _ctx.asChild,
				"data-state": unref(rootContext).open.value ? "open" : "closed",
				"data-disabled": unref(disabled) ? "" : void 0,
				style: {
					WebkitTouchCallout: "none",
					pointerEvents: "auto"
				}
			}, _ctx.$attrs, {
				onContextmenu: handleContextMenu,
				onPointerdown: handlePointerDown,
				onPointermove: handlePointerEvent,
				onPointercancel: handlePointerEvent,
				onPointerup: handlePointerEvent
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, [
				"as",
				"as-child",
				"data-state",
				"data-disabled"
			])], 64);
		};
	}
});
(/* @__PURE__ */ __commonJSMin(((exports, module) => {
	/*!
	* html2canvas 1.4.1 <https://html2canvas.hertzen.com>
	* Copyright (c) 2022 Niklas von Hertzen <https://hertzen.com>
	* Released under MIT License
	*/
	(function(global, factory) {
		typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : (global = typeof globalThis !== "undefined" ? globalThis : global || self, global.html2canvas = factory());
	})(exports, (function() {
		"use strict";
		/*! *****************************************************************************
		Copyright (c) Microsoft Corporation.
		
		Permission to use, copy, modify, and/or distribute this software for any
		purpose with or without fee is hereby granted.
		
		THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
		REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
		AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
		INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
		LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
		OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
		PERFORMANCE OF THIS SOFTWARE.
		***************************************************************************** */
		var extendStatics = function(d, b) {
			extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
				d.__proto__ = b;
			} || function(d, b) {
				for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
			};
			return extendStatics(d, b);
		};
		function __extends(d, b) {
			if (typeof b !== "function" && b !== null) throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
			extendStatics(d, b);
			function __() {
				this.constructor = d;
			}
			d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
		}
		var __assign = function() {
			__assign = Object.assign || function __assign(t) {
				for (var s, i = 1, n = arguments.length; i < n; i++) {
					s = arguments[i];
					for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
				}
				return t;
			};
			return __assign.apply(this, arguments);
		};
		function __awaiter(thisArg, _arguments, P, generator) {
			function adopt(value) {
				return value instanceof P ? value : new P(function(resolve) {
					resolve(value);
				});
			}
			return new (P || (P = Promise))(function(resolve, reject) {
				function fulfilled(value) {
					try {
						step(generator.next(value));
					} catch (e) {
						reject(e);
					}
				}
				function rejected(value) {
					try {
						step(generator["throw"](value));
					} catch (e) {
						reject(e);
					}
				}
				function step(result) {
					result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
				}
				step((generator = generator.apply(thisArg, _arguments || [])).next());
			});
		}
		function __generator(thisArg, body) {
			var _ = {
				label: 0,
				sent: function() {
					if (t[0] & 1) throw t[1];
					return t[1];
				},
				trys: [],
				ops: []
			}, f, y, t, g;
			return g = {
				next: verb(0),
				"throw": verb(1),
				"return": verb(2)
			}, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
				return this;
			}), g;
			function verb(n) {
				return function(v) {
					return step([n, v]);
				};
			}
			function step(op) {
				if (f) throw new TypeError("Generator is already executing.");
				while (_) try {
					if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
					if (y = 0, t) op = [op[0] & 2, t.value];
					switch (op[0]) {
						case 0:
						case 1:
							t = op;
							break;
						case 4:
							_.label++;
							return {
								value: op[1],
								done: false
							};
						case 5:
							_.label++;
							y = op[1];
							op = [0];
							continue;
						case 7:
							op = _.ops.pop();
							_.trys.pop();
							continue;
						default:
							if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
								_ = 0;
								continue;
							}
							if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
								_.label = op[1];
								break;
							}
							if (op[0] === 6 && _.label < t[1]) {
								_.label = t[1];
								t = op;
								break;
							}
							if (t && _.label < t[2]) {
								_.label = t[2];
								_.ops.push(op);
								break;
							}
							if (t[2]) _.ops.pop();
							_.trys.pop();
							continue;
					}
					op = body.call(thisArg, _);
				} catch (e) {
					op = [6, e];
					y = 0;
				} finally {
					f = t = 0;
				}
				if (op[0] & 5) throw op[1];
				return {
					value: op[0] ? op[1] : void 0,
					done: true
				};
			}
		}
		function __spreadArray(to, from, pack) {
			if (pack || arguments.length === 2) {
				for (var i = 0, l = from.length, ar; i < l; i++) if (ar || !(i in from)) {
					if (!ar) ar = Array.prototype.slice.call(from, 0, i);
					ar[i] = from[i];
				}
			}
			return to.concat(ar || from);
		}
		var Bounds = function() {
			function Bounds(left, top, width, height) {
				this.left = left;
				this.top = top;
				this.width = width;
				this.height = height;
			}
			Bounds.prototype.add = function(x, y, w, h) {
				return new Bounds(this.left + x, this.top + y, this.width + w, this.height + h);
			};
			Bounds.fromClientRect = function(context, clientRect) {
				return new Bounds(clientRect.left + context.windowBounds.left, clientRect.top + context.windowBounds.top, clientRect.width, clientRect.height);
			};
			Bounds.fromDOMRectList = function(context, domRectList) {
				var domRect = Array.from(domRectList).find(function(rect) {
					return rect.width !== 0;
				});
				return domRect ? new Bounds(domRect.left + context.windowBounds.left, domRect.top + context.windowBounds.top, domRect.width, domRect.height) : Bounds.EMPTY;
			};
			Bounds.EMPTY = new Bounds(0, 0, 0, 0);
			return Bounds;
		}();
		var parseBounds = function(context, node) {
			return Bounds.fromClientRect(context, node.getBoundingClientRect());
		};
		var parseDocumentSize = function(document) {
			var body = document.body;
			var documentElement = document.documentElement;
			if (!body || !documentElement) throw new Error("Unable to get document size");
			return new Bounds(0, 0, Math.max(Math.max(body.scrollWidth, documentElement.scrollWidth), Math.max(body.offsetWidth, documentElement.offsetWidth), Math.max(body.clientWidth, documentElement.clientWidth)), Math.max(Math.max(body.scrollHeight, documentElement.scrollHeight), Math.max(body.offsetHeight, documentElement.offsetHeight), Math.max(body.clientHeight, documentElement.clientHeight)));
		};
		var toCodePoints$1 = function(str) {
			var codePoints = [];
			var i = 0;
			var length = str.length;
			while (i < length) {
				var value = str.charCodeAt(i++);
				if (value >= 55296 && value <= 56319 && i < length) {
					var extra = str.charCodeAt(i++);
					if ((extra & 64512) === 56320) codePoints.push(((value & 1023) << 10) + (extra & 1023) + 65536);
					else {
						codePoints.push(value);
						i--;
					}
				} else codePoints.push(value);
			}
			return codePoints;
		};
		var fromCodePoint$1 = function() {
			var codePoints = [];
			for (var _i = 0; _i < arguments.length; _i++) codePoints[_i] = arguments[_i];
			if (String.fromCodePoint) return String.fromCodePoint.apply(String, codePoints);
			var length = codePoints.length;
			if (!length) return "";
			var codeUnits = [];
			var index = -1;
			var result = "";
			while (++index < length) {
				var codePoint = codePoints[index];
				if (codePoint <= 65535) codeUnits.push(codePoint);
				else {
					codePoint -= 65536;
					codeUnits.push((codePoint >> 10) + 55296, codePoint % 1024 + 56320);
				}
				if (index + 1 === length || codeUnits.length > 16384) {
					result += String.fromCharCode.apply(String, codeUnits);
					codeUnits.length = 0;
				}
			}
			return result;
		};
		var chars$2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
		var lookup$2 = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
		for (var i$2 = 0; i$2 < chars$2.length; i$2++) lookup$2[chars$2.charCodeAt(i$2)] = i$2;
		var chars$1$1 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
		var lookup$1$1 = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
		for (var i$1$1 = 0; i$1$1 < chars$1$1.length; i$1$1++) lookup$1$1[chars$1$1.charCodeAt(i$1$1)] = i$1$1;
		var decode$1 = function(base64) {
			var bufferLength = base64.length * .75, len = base64.length, i, p = 0, encoded1, encoded2, encoded3, encoded4;
			if (base64[base64.length - 1] === "=") {
				bufferLength--;
				if (base64[base64.length - 2] === "=") bufferLength--;
			}
			var buffer = typeof ArrayBuffer !== "undefined" && typeof Uint8Array !== "undefined" && typeof Uint8Array.prototype.slice !== "undefined" ? new ArrayBuffer(bufferLength) : new Array(bufferLength);
			var bytes = Array.isArray(buffer) ? buffer : new Uint8Array(buffer);
			for (i = 0; i < len; i += 4) {
				encoded1 = lookup$1$1[base64.charCodeAt(i)];
				encoded2 = lookup$1$1[base64.charCodeAt(i + 1)];
				encoded3 = lookup$1$1[base64.charCodeAt(i + 2)];
				encoded4 = lookup$1$1[base64.charCodeAt(i + 3)];
				bytes[p++] = encoded1 << 2 | encoded2 >> 4;
				bytes[p++] = (encoded2 & 15) << 4 | encoded3 >> 2;
				bytes[p++] = (encoded3 & 3) << 6 | encoded4 & 63;
			}
			return buffer;
		};
		var polyUint16Array$1 = function(buffer) {
			var length = buffer.length;
			var bytes = [];
			for (var i = 0; i < length; i += 2) bytes.push(buffer[i + 1] << 8 | buffer[i]);
			return bytes;
		};
		var polyUint32Array$1 = function(buffer) {
			var length = buffer.length;
			var bytes = [];
			for (var i = 0; i < length; i += 4) bytes.push(buffer[i + 3] << 24 | buffer[i + 2] << 16 | buffer[i + 1] << 8 | buffer[i]);
			return bytes;
		};
		/** Shift size for getting the index-2 table offset. */
		var UTRIE2_SHIFT_2$1 = 5;
		/** Shift size for getting the index-1 table offset. */
		var UTRIE2_SHIFT_1$1 = 11;
		/**
		* Shift size for shifting left the index array values.
		* Increases possible data size with 16-bit index values at the cost
		* of compactability.
		* This requires data blocks to be aligned by UTRIE2_DATA_GRANULARITY.
		*/
		var UTRIE2_INDEX_SHIFT$1 = 2;
		/**
		* Difference between the two shift sizes,
		* for getting an index-1 offset from an index-2 offset. 6=11-5
		*/
		var UTRIE2_SHIFT_1_2$1 = UTRIE2_SHIFT_1$1 - UTRIE2_SHIFT_2$1;
		/**
		* The part of the index-2 table for U+D800..U+DBFF stores values for
		* lead surrogate code _units_ not code _points_.
		* Values for lead surrogate code _points_ are indexed with this portion of the table.
		* Length=32=0x20=0x400>>UTRIE2_SHIFT_2. (There are 1024=0x400 lead surrogates.)
		*/
		var UTRIE2_LSCP_INDEX_2_OFFSET$1 = 65536 >> UTRIE2_SHIFT_2$1;
		/** Mask for getting the lower bits for the in-data-block offset. */
		var UTRIE2_DATA_MASK$1 = (1 << UTRIE2_SHIFT_2$1) - 1;
		/**
		* The index-1 table, only used for supplementary code points, at offset 2112=0x840.
		* Variable length, for code points up to highStart, where the last single-value range starts.
		* Maximum length 512=0x200=0x100000>>UTRIE2_SHIFT_1.
		* (For 0x100000 supplementary code points U+10000..U+10ffff.)
		*
		* The part of the index-2 table for supplementary code points starts
		* after this index-1 table.
		*
		* Both the index-1 table and the following part of the index-2 table
		* are omitted completely if there is only BMP data.
		*/
		var UTRIE2_INDEX_1_OFFSET$1 = UTRIE2_LSCP_INDEX_2_OFFSET$1 + (1024 >> UTRIE2_SHIFT_2$1) + 32;
		/**
		* Number of index-1 entries for the BMP. 32=0x20
		* This part of the index-1 table is omitted from the serialized form.
		*/
		var UTRIE2_OMITTED_BMP_INDEX_1_LENGTH$1 = 65536 >> UTRIE2_SHIFT_1$1;
		/** Mask for getting the lower bits for the in-index-2-block offset. */
		var UTRIE2_INDEX_2_MASK$1 = (1 << UTRIE2_SHIFT_1_2$1) - 1;
		var slice16$1 = function(view, start, end) {
			if (view.slice) return view.slice(start, end);
			return new Uint16Array(Array.prototype.slice.call(view, start, end));
		};
		var slice32$1 = function(view, start, end) {
			if (view.slice) return view.slice(start, end);
			return new Uint32Array(Array.prototype.slice.call(view, start, end));
		};
		var createTrieFromBase64$1 = function(base64, _byteLength) {
			var buffer = decode$1(base64);
			var view32 = Array.isArray(buffer) ? polyUint32Array$1(buffer) : new Uint32Array(buffer);
			var view16 = Array.isArray(buffer) ? polyUint16Array$1(buffer) : new Uint16Array(buffer);
			var headerLength = 24;
			var index = slice16$1(view16, headerLength / 2, view32[4] / 2);
			var data = view32[5] === 2 ? slice16$1(view16, (headerLength + view32[4]) / 2) : slice32$1(view32, Math.ceil((headerLength + view32[4]) / 4));
			return new Trie$1(view32[0], view32[1], view32[2], view32[3], index, data);
		};
		var Trie$1 = function() {
			function Trie(initialValue, errorValue, highStart, highValueIndex, index, data) {
				this.initialValue = initialValue;
				this.errorValue = errorValue;
				this.highStart = highStart;
				this.highValueIndex = highValueIndex;
				this.index = index;
				this.data = data;
			}
			/**
			* Get the value for a code point as stored in the Trie.
			*
			* @param codePoint the code point
			* @return the value
			*/
			Trie.prototype.get = function(codePoint) {
				var ix;
				if (codePoint >= 0) {
					if (codePoint < 55296 || codePoint > 56319 && codePoint <= 65535) {
						ix = this.index[codePoint >> UTRIE2_SHIFT_2$1];
						ix = (ix << UTRIE2_INDEX_SHIFT$1) + (codePoint & UTRIE2_DATA_MASK$1);
						return this.data[ix];
					}
					if (codePoint <= 65535) {
						ix = this.index[UTRIE2_LSCP_INDEX_2_OFFSET$1 + (codePoint - 55296 >> UTRIE2_SHIFT_2$1)];
						ix = (ix << UTRIE2_INDEX_SHIFT$1) + (codePoint & UTRIE2_DATA_MASK$1);
						return this.data[ix];
					}
					if (codePoint < this.highStart) {
						ix = UTRIE2_INDEX_1_OFFSET$1 - UTRIE2_OMITTED_BMP_INDEX_1_LENGTH$1 + (codePoint >> UTRIE2_SHIFT_1$1);
						ix = this.index[ix];
						ix += codePoint >> UTRIE2_SHIFT_2$1 & UTRIE2_INDEX_2_MASK$1;
						ix = this.index[ix];
						ix = (ix << UTRIE2_INDEX_SHIFT$1) + (codePoint & UTRIE2_DATA_MASK$1);
						return this.data[ix];
					}
					if (codePoint <= 1114111) return this.data[this.highValueIndex];
				}
				return this.errorValue;
			};
			return Trie;
		}();
		var chars$3 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
		var lookup$3 = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
		for (var i$3 = 0; i$3 < chars$3.length; i$3++) lookup$3[chars$3.charCodeAt(i$3)] = i$3;
		var base64$1 = "KwAAAAAAAAAACA4AUD0AADAgAAACAAAAAAAIABAAGABAAEgAUABYAGAAaABgAGgAYgBqAF8AZwBgAGgAcQB5AHUAfQCFAI0AlQCdAKIAqgCyALoAYABoAGAAaABgAGgAwgDKAGAAaADGAM4A0wDbAOEA6QDxAPkAAQEJAQ8BFwF1AH0AHAEkASwBNAE6AUIBQQFJAVEBWQFhAWgBcAF4ATAAgAGGAY4BlQGXAZ8BpwGvAbUBvQHFAc0B0wHbAeMB6wHxAfkBAQIJAvEBEQIZAiECKQIxAjgCQAJGAk4CVgJeAmQCbAJ0AnwCgQKJApECmQKgAqgCsAK4ArwCxAIwAMwC0wLbAjAA4wLrAvMC+AIAAwcDDwMwABcDHQMlAy0DNQN1AD0DQQNJA0kDSQNRA1EDVwNZA1kDdQB1AGEDdQBpA20DdQN1AHsDdQCBA4kDkQN1AHUAmQOhA3UAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AKYDrgN1AHUAtgO+A8YDzgPWAxcD3gPjA+sD8wN1AHUA+wMDBAkEdQANBBUEHQQlBCoEFwMyBDgEYABABBcDSARQBFgEYARoBDAAcAQzAXgEgASIBJAEdQCXBHUAnwSnBK4EtgS6BMIEyAR1AHUAdQB1AHUAdQCVANAEYABgAGAAYABgAGAAYABgANgEYADcBOQEYADsBPQE/AQEBQwFFAUcBSQFLAU0BWQEPAVEBUsFUwVbBWAAYgVgAGoFcgV6BYIFigWRBWAAmQWfBaYFYABgAGAAYABgAKoFYACxBbAFuQW6BcEFwQXHBcEFwQXPBdMF2wXjBeoF8gX6BQIGCgYSBhoGIgYqBjIGOgZgAD4GRgZMBmAAUwZaBmAAYABgAGAAYABgAGAAYABgAGAAYABgAGIGYABpBnAGYABgAGAAYABgAGAAYABgAGAAYAB4Bn8GhQZgAGAAYAB1AHcDFQSLBmAAYABgAJMGdQA9A3UAmwajBqsGqwaVALMGuwbDBjAAywbSBtIG1QbSBtIG0gbSBtIG0gbdBuMG6wbzBvsGAwcLBxMHAwcbByMHJwcsBywHMQcsB9IGOAdAB0gHTgfSBkgHVgfSBtIG0gbSBtIG0gbSBtIG0gbSBiwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdgAGAALAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdbB2MHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB2kH0gZwB64EdQB1AHUAdQB1AHUAdQB1AHUHfQdgAIUHjQd1AHUAlQedB2AAYAClB6sHYACzB7YHvgfGB3UAzgfWBzMB3gfmB1EB7gf1B/0HlQENAQUIDQh1ABUIHQglCBcDLQg1CD0IRQhNCEEDUwh1AHUAdQBbCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIcAh3CHoIMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIgggwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAALAcsBywHLAcsBywHLAcsBywHLAcsB4oILAcsB44I0gaWCJ4Ipgh1AHUAqgiyCHUAdQB1AHUAdQB1AHUAdQB1AHUAtwh8AXUAvwh1AMUIyQjRCNkI4AjoCHUAdQB1AO4I9gj+CAYJDgkTCS0HGwkjCYIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiAAIAAAAFAAYABgAGIAXwBgAHEAdQBFAJUAogCyAKAAYABgAEIA4ABGANMA4QDxAMEBDwE1AFwBLAE6AQEBUQF4QkhCmEKoQrhCgAHIQsAB0MLAAcABwAHAAeDC6ABoAHDCwMMAAcABwAHAAdDDGMMAAcAB6MM4wwjDWMNow3jDaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAEjDqABWw6bDqABpg6gAaABoAHcDvwOPA+gAaABfA/8DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DpcPAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcAB9cPKwkyCToJMAB1AHUAdQBCCUoJTQl1AFUJXAljCWcJawkwADAAMAAwAHMJdQB2CX4JdQCECYoJjgmWCXUAngkwAGAAYABxAHUApgn3A64JtAl1ALkJdQDACTAAMAAwADAAdQB1AHUAdQB1AHUAdQB1AHUAowYNBMUIMAAwADAAMADICcsJ0wnZCRUE4QkwAOkJ8An4CTAAMAB1AAAKvwh1AAgKDwoXCh8KdQAwACcKLgp1ADYKqAmICT4KRgowADAAdQB1AE4KMAB1AFYKdQBeCnUAZQowADAAMAAwADAAMAAwADAAMAAVBHUAbQowADAAdQC5CXUKMAAwAHwBxAijBogEMgF9CoQKiASMCpQKmgqIBKIKqgquCogEDQG2Cr4KxgrLCjAAMADTCtsKCgHjCusK8Qr5CgELMAAwADAAMAB1AIsECQsRC3UANAEZCzAAMAAwADAAMAB1ACELKQswAHUANAExCzkLdQBBC0kLMABRC1kLMAAwADAAMAAwADAAdQBhCzAAMAAwAGAAYABpC3ELdwt/CzAAMACHC4sLkwubC58Lpwt1AK4Ltgt1APsDMAAwADAAMAAwADAAMAAwAL4LwwvLC9IL1wvdCzAAMADlC+kL8Qv5C/8LSQswADAAMAAwADAAMAAwADAAMAAHDDAAMAAwADAAMAAODBYMHgx1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1ACYMMAAwADAAdQB1AHUALgx1AHUAdQB1AHUAdQA2DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AD4MdQBGDHUAdQB1AHUAdQB1AEkMdQB1AHUAdQB1AFAMMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQBYDHUAdQB1AF8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUA+wMVBGcMMAAwAHwBbwx1AHcMfwyHDI8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAYABgAJcMMAAwADAAdQB1AJ8MlQClDDAAMACtDCwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB7UMLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AA0EMAC9DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAsBywHLAcsBywHLAcsBywHLQcwAMEMyAwsBywHLAcsBywHLAcsBywHLAcsBywHzAwwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1ANQM2QzhDDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMABgAGAAYABgAGAAYABgAOkMYADxDGAA+AwADQYNYABhCWAAYAAODTAAMAAwADAAFg1gAGAAHg37AzAAMAAwADAAYABgACYNYAAsDTQNPA1gAEMNPg1LDWAAYABgAGAAYABgAGAAYABgAGAAUg1aDYsGVglhDV0NcQBnDW0NdQ15DWAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAlQCBDZUAiA2PDZcNMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAnw2nDTAAMAAwADAAMAAwAHUArw23DTAAMAAwADAAMAAwADAAMAAwADAAMAB1AL8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQDHDTAAYABgAM8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA1w11ANwNMAAwAD0B5A0wADAAMAAwADAAMADsDfQN/A0EDgwOFA4wABsOMAAwADAAMAAwADAAMAAwANIG0gbSBtIG0gbSBtIG0gYjDigOwQUuDsEFMw7SBjoO0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGQg5KDlIOVg7SBtIGXg5lDm0OdQ7SBtIGfQ6EDooOjQ6UDtIGmg6hDtIG0gaoDqwO0ga0DrwO0gZgAGAAYADEDmAAYAAkBtIGzA5gANIOYADaDokO0gbSBt8O5w7SBu8O0gb1DvwO0gZgAGAAxA7SBtIG0gbSBtIGYABgAGAAYAAED2AAsAUMD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHJA8sBywHLAcsBywHLAccDywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywPLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAc0D9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHPA/SBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gYUD0QPlQCVAJUAMAAwADAAMACVAJUAlQCVAJUAlQCVAEwPMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA//8EAAQABAAEAAQABAAEAAQABAANAAMAAQABAAIABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACgATABcAHgAbABoAHgAXABYAEgAeABsAGAAPABgAHABLAEsASwBLAEsASwBLAEsASwBLABgAGAAeAB4AHgATAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABYAGwASAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWAA0AEQAeAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAFAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJABYAGgAbABsAGwAeAB0AHQAeAE8AFwAeAA0AHgAeABoAGwBPAE8ADgBQAB0AHQAdAE8ATwAXAE8ATwBPABYAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAFAATwBAAE8ATwBPAEAATwBQAFAATwBQAB4AHgAeAB4AHgAeAB0AHQAdAB0AHgAdAB4ADgBQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgBQAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAkACQAJAAkACQAJAAkABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAFAAHgAeAB4AKwArAFAAUABQAFAAGABQACsAKwArACsAHgAeAFAAHgBQAFAAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUAAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAYAA0AKwArAB4AHgAbACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAB4ABAAEAB4ABAAEABMABAArACsAKwArACsAKwArACsAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAKwArACsAKwBWAFYAVgBWAB4AHgArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AGgAaABoAGAAYAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQAEwAEACsAEwATAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABLAEsASwBLAEsASwBLAEsASwBLABoAGQAZAB4AUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABMAUAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABABQAFAABAAEAB4ABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUAAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAFAABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQAUABQAB4AHgAYABMAUAArACsABAAbABsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAFAABAAEAAQABAAEAFAABAAEAAQAUAAEAAQABAAEAAQAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArACsAHgArAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAUAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEAA0ADQBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUAArACsAKwBQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABABQACsAKwArACsAKwArACsAKwAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUAAaABoAUABQAFAAUABQAEwAHgAbAFAAHgAEACsAKwAEAAQABAArAFAAUABQAFAAUABQACsAKwArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQACsAUABQACsAKwAEACsABAAEAAQABAAEACsAKwArACsABAAEACsAKwAEAAQABAArACsAKwAEACsAKwArACsAKwArACsAUABQAFAAUAArAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLAAQABABQAFAAUAAEAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAArACsAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AGwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAKwArACsAKwArAAQABAAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAAQAUAArAFAAUABQAFAAUABQACsAKwArAFAAUABQACsAUABQAFAAUAArACsAKwBQAFAAKwBQACsAUABQACsAKwArAFAAUAArACsAKwBQAFAAUAArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArAAQABAAEAAQABAArACsAKwAEAAQABAArAAQABAAEAAQAKwArAFAAKwArACsAKwArACsABAArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAHgAeAB4AHgAeAB4AGwAeACsAKwArACsAKwAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAUABQAFAAKwArACsAKwArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwAOAFAAUABQAFAAUABQAFAAHgBQAAQABAAEAA4AUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAKwArAAQAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAKwArACsAKwArACsAUAArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAFAABAAEAAQABAAEAAQABAArAAQABAAEACsABAAEAAQABABQAB4AKwArACsAKwBQAFAAUAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQABoAUABQAFAAUABQAFAAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQACsAUAArACsAUABQAFAAUABQAFAAUAArACsAKwAEACsAKwArACsABAAEAAQABAAEAAQAKwAEACsABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArAAQABAAeACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAXAAqACoAKgAqACoAKgAqACsAKwArACsAGwBcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAeAEsASwBLAEsASwBLAEsASwBLAEsADQANACsAKwArACsAKwBcAFwAKwBcACsAXABcAFwAXABcACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAXAArAFwAXABcAFwAXABcAFwAXABcAFwAKgBcAFwAKgAqACoAKgAqACoAKgAqACoAXAArACsAXABcAFwAXABcACsAXAArACoAKgAqACoAKgAqACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwBcAFwAXABcAFAADgAOAA4ADgAeAA4ADgAJAA4ADgANAAkAEwATABMAEwATAAkAHgATAB4AHgAeAAQABAAeAB4AHgAeAB4AHgBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQAFAADQAEAB4ABAAeAAQAFgARABYAEQAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAAQABAAEAAQADQAEAAQAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAA0ADQAeAB4AHgAeAB4AHgAEAB4AHgAeAB4AHgAeACsAHgAeAA4ADgANAA4AHgAeAB4AHgAeAAkACQArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgBcAEsASwBLAEsASwBLAEsASwBLAEsADQANAB4AHgAeAB4AXABcAFwAXABcAFwAKgAqACoAKgBcAFwAXABcACoAKgAqAFwAKgAqACoAXABcACoAKgAqACoAKgAqACoAXABcAFwAKgAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqAFwAKgBLAEsASwBLAEsASwBLAEsASwBLACoAKgAqACoAKgAqAFAAUABQAFAAUABQACsAUAArACsAKwArACsAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAKwBQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsABAAEAAQAHgANAB4AHgAeAB4AHgAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUAArACsADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWABEAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQANAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAANAA0AKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUAArAAQABAArACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqAA0ADQAVAFwADQAeAA0AGwBcACoAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwAeAB4AEwATAA0ADQAOAB4AEwATAB4ABAAEAAQACQArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAHgArACsAKwATABMASwBLAEsASwBLAEsASwBLAEsASwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAXABcAFwAXABcACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAXAArACsAKwAqACoAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsAHgAeAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKwAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKwArAAQASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACoAKgAqACoAKgAqACoAXAAqACoAKgAqACoAKgArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABABQAFAAUABQAFAAUABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwANAA0AHgANAA0ADQANAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwAeAB4AHgAeAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArAA0ADQANAA0ADQBLAEsASwBLAEsASwBLAEsASwBLACsAKwArAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUAAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAAQAUABQAFAAUABQAFAABABQAFAABAAEAAQAUAArACsAKwArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQACsAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAFAAUABQACsAHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQACsAKwAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQACsAHgAeAB4AHgAeAB4AHgAOAB4AKwANAA0ADQANAA0ADQANAAkADQANAA0ACAAEAAsABAAEAA0ACQANAA0ADAAdAB0AHgAXABcAFgAXABcAFwAWABcAHQAdAB4AHgAUABQAFAANAAEAAQAEAAQABAAEAAQACQAaABoAGgAaABoAGgAaABoAHgAXABcAHQAVABUAHgAeAB4AHgAeAB4AGAAWABEAFQAVABUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ADQAeAA0ADQANAA0AHgANAA0ADQAHAB4AHgAeAB4AKwAEAAQABAAEAAQABAAEAAQABAAEAFAAUAArACsATwBQAFAAUABQAFAAHgAeAB4AFgARAE8AUABPAE8ATwBPAFAAUABQAFAAUAAeAB4AHgAWABEAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArABsAGwAbABsAGwAbABsAGgAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGgAbABsAGwAbABoAGwAbABoAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAHgAeAFAAGgAeAB0AHgBQAB4AGgAeAB4AHgAeAB4AHgAeAB4AHgBPAB4AUAAbAB4AHgBQAFAAUABQAFAAHgAeAB4AHQAdAB4AUAAeAFAAHgBQAB4AUABPAFAAUAAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgBQAFAAUABQAE8ATwBQAFAAUABQAFAATwBQAFAATwBQAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAUABQAFAATwBPAE8ATwBPAE8ATwBPAE8ATwBQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABPAB4AHgArACsAKwArAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHQAdAB4AHgAeAB0AHQAeAB4AHQAeAB4AHgAdAB4AHQAbABsAHgAdAB4AHgAeAB4AHQAeAB4AHQAdAB0AHQAeAB4AHQAeAB0AHgAdAB0AHQAdAB0AHQAeAB0AHgAeAB4AHgAeAB0AHQAdAB0AHgAeAB4AHgAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHgAeAB0AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAeAB0AHQAdAB0AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAdAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAWABEAHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAWABEAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AHQAdAB0AHgAeAB0AHgAeAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlAB4AHQAdAB4AHgAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AJQAlAB0AHQAlAB4AJQAlACUAIAAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAdAB0AHQAeAB0AJQAdAB0AHgAdAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAdAB0AHQAdACUAHgAlACUAJQAdACUAJQAdAB0AHQAlACUAHQAdACUAHQAdACUAJQAlAB4AHQAeAB4AHgAeAB0AHQAlAB0AHQAdAB0AHQAdACUAJQAlACUAJQAdACUAJQAgACUAHQAdACUAJQAlACUAJQAlACUAJQAeAB4AHgAlACUAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AFwAXABcAFwAXABcAHgATABMAJQAeAB4AHgAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARABYAEQAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAEAAQABAAeAB4AKwArACsAKwArABMADQANAA0AUAATAA0AUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUAANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAA0ADQANAA0ADQANAA0ADQAeAA0AFgANAB4AHgAXABcAHgAeABcAFwAWABEAFgARABYAEQAWABEADQANAA0ADQATAFAADQANAB4ADQANAB4AHgAeAB4AHgAMAAwADQANAA0AHgANAA0AFgANAA0ADQANAA0ADQANAA0AHgANAB4ADQANAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArAA0AEQARACUAJQBHAFcAVwAWABEAFgARABYAEQAWABEAFgARACUAJQAWABEAFgARABYAEQAWABEAFQAWABEAEQAlAFcAVwBXAFcAVwBXAFcAVwBXAAQABAAEAAQABAAEACUAVwBXAFcAVwA2ACUAJQBXAFcAVwBHAEcAJQAlACUAKwBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBRAFcAUQBXAFEAVwBXAFcAVwBXAFcAUQBXAFcAVwBXAFcAVwBRAFEAKwArAAQABAAVABUARwBHAFcAFQBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBRAFcAVwBXAFcAVwBXAFEAUQBXAFcAVwBXABUAUQBHAEcAVwArACsAKwArACsAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwAlACUAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACsAKwArACsAKwArACsAKwArACsAKwArAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBPAE8ATwBPAE8ATwBPAE8AJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADQATAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABLAEsASwBLAEsASwBLAEsASwBLAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAABAAEAAQABAAeAAQABAAEAAQABAAEAAQABAAEAAQAHgBQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAeAA0ADQANAA0ADQArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAAQAUABQAFAABABQAFAAUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAeAB4AHgAeAAQAKwArACsAUABQAFAAUABQAFAAHgAeABoAHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADgAOABMAEwArACsAKwArACsAKwArACsABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwANAA0ASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUAAeAB4AHgBQAA4AUABQAAQAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArAB4AWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYACsAKwArAAQAHgAeAB4AHgAeAB4ADQANAA0AHgAeAB4AHgArAFAASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArAB4AHgBcAFwAXABcAFwAKgBcAFwAXABcAFwAXABcAFwAXABcAEsASwBLAEsASwBLAEsASwBLAEsAXABcAFwAXABcACsAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAFAAUABQAAQAUABQAFAAUABQAFAAUABQAAQABAArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAHgANAA0ADQBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAXAAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAKgAqACoAXABcACoAKgBcAFwAXABcAFwAKgAqAFwAKgBcACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcACoAKgBQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAA0ADQBQAFAAUAAEAAQAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQADQAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAVABVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBUAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVACsAKwArACsAKwArACsAKwArACsAKwArAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAKwArACsAKwBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAKwArACsAKwAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAKwArACsAKwArAFYABABWAFYAVgBWAFYAVgBWAFYAVgBWAB4AVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgArAFYAVgBWAFYAVgArAFYAKwBWAFYAKwBWAFYAKwBWAFYAVgBWAFYAVgBWAFYAVgBWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAEQAWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAaAB4AKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAGAARABEAGAAYABMAEwAWABEAFAArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACUAJQAlACUAJQAWABEAFgARABYAEQAWABEAFgARABYAEQAlACUAFgARACUAJQAlACUAJQAlACUAEQAlABEAKwAVABUAEwATACUAFgARABYAEQAWABEAJQAlACUAJQAlACUAJQAlACsAJQAbABoAJQArACsAKwArAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAcAKwATACUAJQAbABoAJQAlABYAEQAlACUAEQAlABEAJQBXAFcAVwBXAFcAVwBXAFcAVwBXABUAFQAlACUAJQATACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXABYAJQARACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAWACUAEQAlABYAEQARABYAEQARABUAVwBRAFEAUQBRAFEAUQBRAFEAUQBRAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcARwArACsAVwBXAFcAVwBXAFcAKwArAFcAVwBXAFcAVwBXACsAKwBXAFcAVwBXAFcAVwArACsAVwBXAFcAKwArACsAGgAbACUAJQAlABsAGwArAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAAQAB0AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsADQANAA0AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAA0AUABQAFAAUAArACsAKwArAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwArAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwBQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAUABQAFAAUABQAAQABAAEACsABAAEACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAKwBQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAA0ADQANAA0ADQANAA0ADQAeACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAArACsAKwArAFAAUABQAFAAUAANAA0ADQANAA0ADQAUACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsADQANAA0ADQANAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArAAQABAANACsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAB4AHgAeAB4AHgArACsAKwArACsAKwAEAAQABAAEAAQABAAEAA0ADQAeAB4AHgAeAB4AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsASwBLAEsASwBLAEsASwBLAEsASwANAA0ADQANAFAABAAEAFAAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAeAA4AUAArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAADQANAB4ADQAEAAQABAAEAB4ABAAEAEsASwBLAEsASwBLAEsASwBLAEsAUAAOAFAADQANAA0AKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAANAA0AHgANAA0AHgAEACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAA0AKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsABAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsABAAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAUAArACsAKwArACsAKwAEACsAKwArACsAKwBQAFAAUABQAFAABAAEACsAKwAEAAQABAAEAAQABAAEACsAKwArAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAAQABABQAFAAUABQAA0ADQANAA0AHgBLAEsASwBLAEsASwBLAEsASwBLAA0ADQArAB4ABABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUAAeAFAAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABAAEAAQADgANAA0AEwATAB4AHgAeAA0ADQANAA0ADQANAA0ADQANAA0ADQANAA0ADQANAFAAUABQAFAABAAEACsAKwAEAA0ADQAeAFAAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKwArACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBcAFwADQANAA0AKgBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAKwArAFAAKwArAFAAUABQAFAAUABQAFAAUAArAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQAKwAEAAQAKwArAAQABAAEAAQAUAAEAFAABAAEAA0ADQANACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABABQAA4AUAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAFAABAAEAAQABAAOAB4ADQANAA0ADQAOAB4ABAArACsAKwArACsAKwArACsAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAA0ADQANAFAADgAOAA4ADQANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAAQABAAEAFAADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAOABMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAArACsAKwAEACsABAAEACsABAAEAAQABAAEAAQABABQAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAaABoAGgAaAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABIAEgAQwBDAEMAUABQAFAAUABDAFAAUABQAEgAQwBIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABDAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAJAAkACQAJAAkACQAJABYAEQArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwANAA0AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAANACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAA0ADQANAB4AHgAeAB4AHgAeAFAAUABQAFAADQAeACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAA0AHgAeACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAARwBHABUARwAJACsAKwArACsAKwArACsAKwArACsAKwAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUQBRAFEAKwArACsAKwArACsAKwArACsAKwArACsAKwBRAFEAUQBRACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAHgAEAAQADQAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQABAAEAAQABAAeAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQAHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAKwArAFAAKwArAFAAUAArACsAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUAArAFAAUABQAFAAUABQAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAHgAeAFAAUABQAFAAUAArAFAAKwArACsAUABQAFAAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeACsAKwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4ABAAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAHgAeAA0ADQANAA0AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArAAQABAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwBQAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArABsAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAB4AHgAeAB4ABAAEAAQABAAEAAQABABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArABYAFgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAGgBQAFAAUAAaAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUAArACsAKwArACsAKwBQACsAKwArACsAUAArAFAAKwBQACsAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUAArAFAAKwBQACsAUAArAFAAUAArAFAAKwArAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAKwBQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8AJQAlACUAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB4AHgAeACUAJQAlAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAlACUAJQAlACUAHgAlACUAJQAlACUAIAAgACAAJQAlACAAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACEAIQAhACEAIQAlACUAIAAgACUAJQAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAIAAlACUAJQAlACAAIAAgACUAIAAgACAAJQAlACUAJQAlACUAJQAgACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAlAB4AJQAeACUAJQAlACUAJQAgACUAJQAlACUAHgAlAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACAAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABcAFwAXABUAFQAVAB4AHgAeAB4AJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAgACUAJQAgACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAIAAgACUAJQAgACAAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACAAIAAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACAAIAAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAA==";
		var LETTER_NUMBER_MODIFIER = 50;
		var BK = 1;
		var CR$1 = 2;
		var LF$1 = 3;
		var CM = 4;
		var NL = 5;
		var WJ = 7;
		var ZW = 8;
		var GL = 9;
		var SP = 10;
		var ZWJ$1 = 11;
		var B2 = 12;
		var BA = 13;
		var BB = 14;
		var HY = 15;
		var CB = 16;
		var CL = 17;
		var CP = 18;
		var EX = 19;
		var IN = 20;
		var NS = 21;
		var OP = 22;
		var QU = 23;
		var IS = 24;
		var NU = 25;
		var PO = 26;
		var PR = 27;
		var SY = 28;
		var AI = 29;
		var AL = 30;
		var CJ = 31;
		var EB = 32;
		var EM = 33;
		var H2 = 34;
		var H3 = 35;
		var HL = 36;
		var ID = 37;
		var JL = 38;
		var JV = 39;
		var JT = 40;
		var RI$1 = 41;
		var SA = 42;
		var XX = 43;
		var ea_OP = [9001, 65288];
		var BREAK_MANDATORY = "!";
		var BREAK_NOT_ALLOWED$1 = "×";
		var BREAK_ALLOWED$1 = "÷";
		var UnicodeTrie$1 = createTrieFromBase64$1(base64$1);
		var ALPHABETICS = [AL, HL];
		var HARD_LINE_BREAKS = [
			BK,
			CR$1,
			LF$1,
			NL
		];
		var SPACE$1 = [SP, ZW];
		var PREFIX_POSTFIX = [PR, PO];
		var LINE_BREAKS = HARD_LINE_BREAKS.concat(SPACE$1);
		var KOREAN_SYLLABLE_BLOCK = [
			JL,
			JV,
			JT,
			H2,
			H3
		];
		var HYPHEN = [HY, BA];
		var codePointsToCharacterClasses = function(codePoints, lineBreak) {
			if (lineBreak === void 0) lineBreak = "strict";
			var types = [];
			var indices = [];
			var categories = [];
			codePoints.forEach(function(codePoint, index) {
				var classType = UnicodeTrie$1.get(codePoint);
				if (classType > LETTER_NUMBER_MODIFIER) {
					categories.push(true);
					classType -= LETTER_NUMBER_MODIFIER;
				} else categories.push(false);
				if ([
					"normal",
					"auto",
					"loose"
				].indexOf(lineBreak) !== -1) {
					if ([
						8208,
						8211,
						12316,
						12448
					].indexOf(codePoint) !== -1) {
						indices.push(index);
						return types.push(CB);
					}
				}
				if (classType === CM || classType === ZWJ$1) {
					if (index === 0) {
						indices.push(index);
						return types.push(AL);
					}
					var prev = types[index - 1];
					if (LINE_BREAKS.indexOf(prev) === -1) {
						indices.push(indices[index - 1]);
						return types.push(prev);
					}
					indices.push(index);
					return types.push(AL);
				}
				indices.push(index);
				if (classType === CJ) return types.push(lineBreak === "strict" ? NS : ID);
				if (classType === SA) return types.push(AL);
				if (classType === AI) return types.push(AL);
				if (classType === XX) if (codePoint >= 131072 && codePoint <= 196605 || codePoint >= 196608 && codePoint <= 262141) return types.push(ID);
				else return types.push(AL);
				types.push(classType);
			});
			return [
				indices,
				types,
				categories
			];
		};
		var isAdjacentWithSpaceIgnored = function(a, b, currentIndex, classTypes) {
			var current = classTypes[currentIndex];
			if (Array.isArray(a) ? a.indexOf(current) !== -1 : a === current) {
				var i = currentIndex;
				while (i <= classTypes.length) {
					i++;
					var next = classTypes[i];
					if (next === b) return true;
					if (next !== SP) break;
				}
			}
			if (current === SP) {
				var i = currentIndex;
				while (i > 0) {
					i--;
					var prev = classTypes[i];
					if (Array.isArray(a) ? a.indexOf(prev) !== -1 : a === prev) {
						var n = currentIndex;
						while (n <= classTypes.length) {
							n++;
							var next = classTypes[n];
							if (next === b) return true;
							if (next !== SP) break;
						}
					}
					if (prev !== SP) break;
				}
			}
			return false;
		};
		var previousNonSpaceClassType = function(currentIndex, classTypes) {
			var i = currentIndex;
			while (i >= 0) {
				var type = classTypes[i];
				if (type === SP) i--;
				else return type;
			}
			return 0;
		};
		var _lineBreakAtIndex = function(codePoints, classTypes, indicies, index, forbiddenBreaks) {
			if (indicies[index] === 0) return BREAK_NOT_ALLOWED$1;
			var currentIndex = index - 1;
			if (Array.isArray(forbiddenBreaks) && forbiddenBreaks[currentIndex] === true) return BREAK_NOT_ALLOWED$1;
			var beforeIndex = currentIndex - 1;
			var afterIndex = currentIndex + 1;
			var current = classTypes[currentIndex];
			var before = beforeIndex >= 0 ? classTypes[beforeIndex] : 0;
			var next = classTypes[afterIndex];
			if (current === CR$1 && next === LF$1) return BREAK_NOT_ALLOWED$1;
			if (HARD_LINE_BREAKS.indexOf(current) !== -1) return BREAK_MANDATORY;
			if (HARD_LINE_BREAKS.indexOf(next) !== -1) return BREAK_NOT_ALLOWED$1;
			if (SPACE$1.indexOf(next) !== -1) return BREAK_NOT_ALLOWED$1;
			if (previousNonSpaceClassType(currentIndex, classTypes) === ZW) return BREAK_ALLOWED$1;
			if (UnicodeTrie$1.get(codePoints[currentIndex]) === ZWJ$1) return BREAK_NOT_ALLOWED$1;
			if ((current === EB || current === EM) && UnicodeTrie$1.get(codePoints[afterIndex]) === ZWJ$1) return BREAK_NOT_ALLOWED$1;
			if (current === WJ || next === WJ) return BREAK_NOT_ALLOWED$1;
			if (current === GL) return BREAK_NOT_ALLOWED$1;
			if ([
				SP,
				BA,
				HY
			].indexOf(current) === -1 && next === GL) return BREAK_NOT_ALLOWED$1;
			if ([
				CL,
				CP,
				EX,
				IS,
				SY
			].indexOf(next) !== -1) return BREAK_NOT_ALLOWED$1;
			if (previousNonSpaceClassType(currentIndex, classTypes) === OP) return BREAK_NOT_ALLOWED$1;
			if (isAdjacentWithSpaceIgnored(QU, OP, currentIndex, classTypes)) return BREAK_NOT_ALLOWED$1;
			if (isAdjacentWithSpaceIgnored([CL, CP], NS, currentIndex, classTypes)) return BREAK_NOT_ALLOWED$1;
			if (isAdjacentWithSpaceIgnored(B2, B2, currentIndex, classTypes)) return BREAK_NOT_ALLOWED$1;
			if (current === SP) return BREAK_ALLOWED$1;
			if (current === QU || next === QU) return BREAK_NOT_ALLOWED$1;
			if (next === CB || current === CB) return BREAK_ALLOWED$1;
			if ([
				BA,
				HY,
				NS
			].indexOf(next) !== -1 || current === BB) return BREAK_NOT_ALLOWED$1;
			if (before === HL && HYPHEN.indexOf(current) !== -1) return BREAK_NOT_ALLOWED$1;
			if (current === SY && next === HL) return BREAK_NOT_ALLOWED$1;
			if (next === IN) return BREAK_NOT_ALLOWED$1;
			if (ALPHABETICS.indexOf(next) !== -1 && current === NU || ALPHABETICS.indexOf(current) !== -1 && next === NU) return BREAK_NOT_ALLOWED$1;
			if (current === PR && [
				ID,
				EB,
				EM
			].indexOf(next) !== -1 || [
				ID,
				EB,
				EM
			].indexOf(current) !== -1 && next === PO) return BREAK_NOT_ALLOWED$1;
			if (ALPHABETICS.indexOf(current) !== -1 && PREFIX_POSTFIX.indexOf(next) !== -1 || PREFIX_POSTFIX.indexOf(current) !== -1 && ALPHABETICS.indexOf(next) !== -1) return BREAK_NOT_ALLOWED$1;
			if ([PR, PO].indexOf(current) !== -1 && (next === NU || [OP, HY].indexOf(next) !== -1 && classTypes[afterIndex + 1] === NU) || [OP, HY].indexOf(current) !== -1 && next === NU || current === NU && [
				NU,
				SY,
				IS
			].indexOf(next) !== -1) return BREAK_NOT_ALLOWED$1;
			if ([
				NU,
				SY,
				IS,
				CL,
				CP
			].indexOf(next) !== -1) {
				var prevIndex = currentIndex;
				while (prevIndex >= 0) {
					var type = classTypes[prevIndex];
					if (type === NU) return BREAK_NOT_ALLOWED$1;
					else if ([SY, IS].indexOf(type) !== -1) prevIndex--;
					else break;
				}
			}
			if ([PR, PO].indexOf(next) !== -1) {
				var prevIndex = [CL, CP].indexOf(current) !== -1 ? beforeIndex : currentIndex;
				while (prevIndex >= 0) {
					var type = classTypes[prevIndex];
					if (type === NU) return BREAK_NOT_ALLOWED$1;
					else if ([SY, IS].indexOf(type) !== -1) prevIndex--;
					else break;
				}
			}
			if (JL === current && [
				JL,
				JV,
				H2,
				H3
			].indexOf(next) !== -1 || [JV, H2].indexOf(current) !== -1 && [JV, JT].indexOf(next) !== -1 || [JT, H3].indexOf(current) !== -1 && next === JT) return BREAK_NOT_ALLOWED$1;
			if (KOREAN_SYLLABLE_BLOCK.indexOf(current) !== -1 && [IN, PO].indexOf(next) !== -1 || KOREAN_SYLLABLE_BLOCK.indexOf(next) !== -1 && current === PR) return BREAK_NOT_ALLOWED$1;
			if (ALPHABETICS.indexOf(current) !== -1 && ALPHABETICS.indexOf(next) !== -1) return BREAK_NOT_ALLOWED$1;
			if (current === IS && ALPHABETICS.indexOf(next) !== -1) return BREAK_NOT_ALLOWED$1;
			if (ALPHABETICS.concat(NU).indexOf(current) !== -1 && next === OP && ea_OP.indexOf(codePoints[afterIndex]) === -1 || ALPHABETICS.concat(NU).indexOf(next) !== -1 && current === CP) return BREAK_NOT_ALLOWED$1;
			if (current === RI$1 && next === RI$1) {
				var i = indicies[currentIndex];
				var count = 1;
				while (i > 0) {
					i--;
					if (classTypes[i] === RI$1) count++;
					else break;
				}
				if (count % 2 !== 0) return BREAK_NOT_ALLOWED$1;
			}
			if (current === EB && next === EM) return BREAK_NOT_ALLOWED$1;
			return BREAK_ALLOWED$1;
		};
		var cssFormattedClasses = function(codePoints, options) {
			if (!options) options = {
				lineBreak: "normal",
				wordBreak: "normal"
			};
			var _a = codePointsToCharacterClasses(codePoints, options.lineBreak), indicies = _a[0], classTypes = _a[1], isLetterNumber = _a[2];
			if (options.wordBreak === "break-all" || options.wordBreak === "break-word") classTypes = classTypes.map(function(type) {
				return [
					NU,
					AL,
					SA
				].indexOf(type) !== -1 ? ID : type;
			});
			var forbiddenBreakpoints = options.wordBreak === "keep-all" ? isLetterNumber.map(function(letterNumber, i) {
				return letterNumber && codePoints[i] >= 19968 && codePoints[i] <= 40959;
			}) : void 0;
			return [
				indicies,
				classTypes,
				forbiddenBreakpoints
			];
		};
		var Break = function() {
			function Break(codePoints, lineBreak, start, end) {
				this.codePoints = codePoints;
				this.required = lineBreak === BREAK_MANDATORY;
				this.start = start;
				this.end = end;
			}
			Break.prototype.slice = function() {
				return fromCodePoint$1.apply(void 0, this.codePoints.slice(this.start, this.end));
			};
			return Break;
		}();
		var LineBreaker = function(str, options) {
			var codePoints = toCodePoints$1(str);
			var _a = cssFormattedClasses(codePoints, options), indicies = _a[0], classTypes = _a[1], forbiddenBreakpoints = _a[2];
			var length = codePoints.length;
			var lastEnd = 0;
			var nextIndex = 0;
			return { next: function() {
				if (nextIndex >= length) return {
					done: true,
					value: null
				};
				var lineBreak = BREAK_NOT_ALLOWED$1;
				while (nextIndex < length && (lineBreak = _lineBreakAtIndex(codePoints, classTypes, indicies, ++nextIndex, forbiddenBreakpoints)) === BREAK_NOT_ALLOWED$1);
				if (lineBreak !== BREAK_NOT_ALLOWED$1 || nextIndex === length) {
					var value = new Break(codePoints, lineBreak, lastEnd, nextIndex);
					lastEnd = nextIndex;
					return {
						value,
						done: false
					};
				}
				return {
					done: true,
					value: null
				};
			} };
		};
		var FLAG_UNRESTRICTED = 1;
		var FLAG_ID = 2;
		var FLAG_INTEGER = 4;
		var FLAG_NUMBER = 8;
		var LINE_FEED = 10;
		var SOLIDUS = 47;
		var REVERSE_SOLIDUS = 92;
		var CHARACTER_TABULATION = 9;
		var SPACE = 32;
		var QUOTATION_MARK = 34;
		var EQUALS_SIGN = 61;
		var NUMBER_SIGN = 35;
		var DOLLAR_SIGN = 36;
		var PERCENTAGE_SIGN = 37;
		var APOSTROPHE = 39;
		var LEFT_PARENTHESIS = 40;
		var RIGHT_PARENTHESIS = 41;
		var LOW_LINE = 95;
		var HYPHEN_MINUS = 45;
		var EXCLAMATION_MARK = 33;
		var LESS_THAN_SIGN = 60;
		var GREATER_THAN_SIGN = 62;
		var COMMERCIAL_AT = 64;
		var LEFT_SQUARE_BRACKET = 91;
		var RIGHT_SQUARE_BRACKET = 93;
		var CIRCUMFLEX_ACCENT = 61;
		var LEFT_CURLY_BRACKET = 123;
		var QUESTION_MARK = 63;
		var RIGHT_CURLY_BRACKET = 125;
		var VERTICAL_LINE = 124;
		var TILDE = 126;
		var CONTROL = 128;
		var REPLACEMENT_CHARACTER = 65533;
		var ASTERISK = 42;
		var PLUS_SIGN = 43;
		var COMMA = 44;
		var COLON = 58;
		var SEMICOLON = 59;
		var FULL_STOP = 46;
		var NULL = 0;
		var BACKSPACE = 8;
		var LINE_TABULATION = 11;
		var SHIFT_OUT = 14;
		var INFORMATION_SEPARATOR_ONE = 31;
		var DELETE = 127;
		var EOF = -1;
		var ZERO = 48;
		var a = 97;
		var e = 101;
		var f = 102;
		var u = 117;
		var z = 122;
		var A = 65;
		var E = 69;
		var F = 70;
		var U = 85;
		var Z = 90;
		var isDigit = function(codePoint) {
			return codePoint >= ZERO && codePoint <= 57;
		};
		var isSurrogateCodePoint = function(codePoint) {
			return codePoint >= 55296 && codePoint <= 57343;
		};
		var isHex = function(codePoint) {
			return isDigit(codePoint) || codePoint >= A && codePoint <= F || codePoint >= a && codePoint <= f;
		};
		var isLowerCaseLetter = function(codePoint) {
			return codePoint >= a && codePoint <= z;
		};
		var isUpperCaseLetter = function(codePoint) {
			return codePoint >= A && codePoint <= Z;
		};
		var isLetter = function(codePoint) {
			return isLowerCaseLetter(codePoint) || isUpperCaseLetter(codePoint);
		};
		var isNonASCIICodePoint = function(codePoint) {
			return codePoint >= CONTROL;
		};
		var isWhiteSpace = function(codePoint) {
			return codePoint === LINE_FEED || codePoint === CHARACTER_TABULATION || codePoint === SPACE;
		};
		var isNameStartCodePoint = function(codePoint) {
			return isLetter(codePoint) || isNonASCIICodePoint(codePoint) || codePoint === LOW_LINE;
		};
		var isNameCodePoint = function(codePoint) {
			return isNameStartCodePoint(codePoint) || isDigit(codePoint) || codePoint === HYPHEN_MINUS;
		};
		var isNonPrintableCodePoint = function(codePoint) {
			return codePoint >= NULL && codePoint <= BACKSPACE || codePoint === LINE_TABULATION || codePoint >= SHIFT_OUT && codePoint <= INFORMATION_SEPARATOR_ONE || codePoint === DELETE;
		};
		var isValidEscape = function(c1, c2) {
			if (c1 !== REVERSE_SOLIDUS) return false;
			return c2 !== LINE_FEED;
		};
		var isIdentifierStart = function(c1, c2, c3) {
			if (c1 === HYPHEN_MINUS) return isNameStartCodePoint(c2) || isValidEscape(c2, c3);
			else if (isNameStartCodePoint(c1)) return true;
			else if (c1 === REVERSE_SOLIDUS && isValidEscape(c1, c2)) return true;
			return false;
		};
		var isNumberStart = function(c1, c2, c3) {
			if (c1 === PLUS_SIGN || c1 === HYPHEN_MINUS) {
				if (isDigit(c2)) return true;
				return c2 === FULL_STOP && isDigit(c3);
			}
			if (c1 === FULL_STOP) return isDigit(c2);
			return isDigit(c1);
		};
		var stringToNumber = function(codePoints) {
			var c = 0;
			var sign = 1;
			if (codePoints[c] === PLUS_SIGN || codePoints[c] === HYPHEN_MINUS) {
				if (codePoints[c] === HYPHEN_MINUS) sign = -1;
				c++;
			}
			var integers = [];
			while (isDigit(codePoints[c])) integers.push(codePoints[c++]);
			var int = integers.length ? parseInt(fromCodePoint$1.apply(void 0, integers), 10) : 0;
			if (codePoints[c] === FULL_STOP) c++;
			var fraction = [];
			while (isDigit(codePoints[c])) fraction.push(codePoints[c++]);
			var fracd = fraction.length;
			var frac = fracd ? parseInt(fromCodePoint$1.apply(void 0, fraction), 10) : 0;
			if (codePoints[c] === E || codePoints[c] === e) c++;
			var expsign = 1;
			if (codePoints[c] === PLUS_SIGN || codePoints[c] === HYPHEN_MINUS) {
				if (codePoints[c] === HYPHEN_MINUS) expsign = -1;
				c++;
			}
			var exponent = [];
			while (isDigit(codePoints[c])) exponent.push(codePoints[c++]);
			var exp = exponent.length ? parseInt(fromCodePoint$1.apply(void 0, exponent), 10) : 0;
			return sign * (int + frac * Math.pow(10, -fracd)) * Math.pow(10, expsign * exp);
		};
		var LEFT_PARENTHESIS_TOKEN = { type: 2 };
		var RIGHT_PARENTHESIS_TOKEN = { type: 3 };
		var COMMA_TOKEN = { type: 4 };
		var SUFFIX_MATCH_TOKEN = { type: 13 };
		var PREFIX_MATCH_TOKEN = { type: 8 };
		var COLUMN_TOKEN = { type: 21 };
		var DASH_MATCH_TOKEN = { type: 9 };
		var INCLUDE_MATCH_TOKEN = { type: 10 };
		var LEFT_CURLY_BRACKET_TOKEN = { type: 11 };
		var RIGHT_CURLY_BRACKET_TOKEN = { type: 12 };
		var SUBSTRING_MATCH_TOKEN = { type: 14 };
		var BAD_URL_TOKEN = { type: 23 };
		var BAD_STRING_TOKEN = { type: 1 };
		var CDO_TOKEN = { type: 25 };
		var CDC_TOKEN = { type: 24 };
		var COLON_TOKEN = { type: 26 };
		var SEMICOLON_TOKEN = { type: 27 };
		var LEFT_SQUARE_BRACKET_TOKEN = { type: 28 };
		var RIGHT_SQUARE_BRACKET_TOKEN = { type: 29 };
		var WHITESPACE_TOKEN = { type: 31 };
		var EOF_TOKEN = { type: 32 };
		var Tokenizer = function() {
			function Tokenizer() {
				this._value = [];
			}
			Tokenizer.prototype.write = function(chunk) {
				this._value = this._value.concat(toCodePoints$1(chunk));
			};
			Tokenizer.prototype.read = function() {
				var tokens = [];
				var token = this.consumeToken();
				while (token !== EOF_TOKEN) {
					tokens.push(token);
					token = this.consumeToken();
				}
				return tokens;
			};
			Tokenizer.prototype.consumeToken = function() {
				var codePoint = this.consumeCodePoint();
				switch (codePoint) {
					case QUOTATION_MARK: return this.consumeStringToken(QUOTATION_MARK);
					case NUMBER_SIGN:
						var c1 = this.peekCodePoint(0);
						var c2 = this.peekCodePoint(1);
						var c3 = this.peekCodePoint(2);
						if (isNameCodePoint(c1) || isValidEscape(c2, c3)) {
							var flags = isIdentifierStart(c1, c2, c3) ? FLAG_ID : FLAG_UNRESTRICTED;
							var value = this.consumeName();
							return {
								type: 5,
								value,
								flags
							};
						}
						break;
					case DOLLAR_SIGN:
						if (this.peekCodePoint(0) === EQUALS_SIGN) {
							this.consumeCodePoint();
							return SUFFIX_MATCH_TOKEN;
						}
						break;
					case APOSTROPHE: return this.consumeStringToken(APOSTROPHE);
					case LEFT_PARENTHESIS: return LEFT_PARENTHESIS_TOKEN;
					case RIGHT_PARENTHESIS: return RIGHT_PARENTHESIS_TOKEN;
					case ASTERISK:
						if (this.peekCodePoint(0) === EQUALS_SIGN) {
							this.consumeCodePoint();
							return SUBSTRING_MATCH_TOKEN;
						}
						break;
					case PLUS_SIGN:
						if (isNumberStart(codePoint, this.peekCodePoint(0), this.peekCodePoint(1))) {
							this.reconsumeCodePoint(codePoint);
							return this.consumeNumericToken();
						}
						break;
					case COMMA: return COMMA_TOKEN;
					case HYPHEN_MINUS:
						var e1 = codePoint;
						var e2 = this.peekCodePoint(0);
						var e3 = this.peekCodePoint(1);
						if (isNumberStart(e1, e2, e3)) {
							this.reconsumeCodePoint(codePoint);
							return this.consumeNumericToken();
						}
						if (isIdentifierStart(e1, e2, e3)) {
							this.reconsumeCodePoint(codePoint);
							return this.consumeIdentLikeToken();
						}
						if (e2 === HYPHEN_MINUS && e3 === GREATER_THAN_SIGN) {
							this.consumeCodePoint();
							this.consumeCodePoint();
							return CDC_TOKEN;
						}
						break;
					case FULL_STOP:
						if (isNumberStart(codePoint, this.peekCodePoint(0), this.peekCodePoint(1))) {
							this.reconsumeCodePoint(codePoint);
							return this.consumeNumericToken();
						}
						break;
					case SOLIDUS:
						if (this.peekCodePoint(0) === ASTERISK) {
							this.consumeCodePoint();
							while (true) {
								var c = this.consumeCodePoint();
								if (c === ASTERISK) {
									c = this.consumeCodePoint();
									if (c === SOLIDUS) return this.consumeToken();
								}
								if (c === EOF) return this.consumeToken();
							}
						}
						break;
					case COLON: return COLON_TOKEN;
					case SEMICOLON: return SEMICOLON_TOKEN;
					case LESS_THAN_SIGN:
						if (this.peekCodePoint(0) === EXCLAMATION_MARK && this.peekCodePoint(1) === HYPHEN_MINUS && this.peekCodePoint(2) === HYPHEN_MINUS) {
							this.consumeCodePoint();
							this.consumeCodePoint();
							return CDO_TOKEN;
						}
						break;
					case COMMERCIAL_AT:
						if (isIdentifierStart(this.peekCodePoint(0), this.peekCodePoint(1), this.peekCodePoint(2))) {
							var value = this.consumeName();
							return {
								type: 7,
								value
							};
						}
						break;
					case LEFT_SQUARE_BRACKET: return LEFT_SQUARE_BRACKET_TOKEN;
					case REVERSE_SOLIDUS:
						if (isValidEscape(codePoint, this.peekCodePoint(0))) {
							this.reconsumeCodePoint(codePoint);
							return this.consumeIdentLikeToken();
						}
						break;
					case RIGHT_SQUARE_BRACKET: return RIGHT_SQUARE_BRACKET_TOKEN;
					case CIRCUMFLEX_ACCENT:
						if (this.peekCodePoint(0) === EQUALS_SIGN) {
							this.consumeCodePoint();
							return PREFIX_MATCH_TOKEN;
						}
						break;
					case LEFT_CURLY_BRACKET: return LEFT_CURLY_BRACKET_TOKEN;
					case RIGHT_CURLY_BRACKET: return RIGHT_CURLY_BRACKET_TOKEN;
					case u:
					case U:
						var u1 = this.peekCodePoint(0);
						var u2 = this.peekCodePoint(1);
						if (u1 === PLUS_SIGN && (isHex(u2) || u2 === QUESTION_MARK)) {
							this.consumeCodePoint();
							this.consumeUnicodeRangeToken();
						}
						this.reconsumeCodePoint(codePoint);
						return this.consumeIdentLikeToken();
					case VERTICAL_LINE:
						if (this.peekCodePoint(0) === EQUALS_SIGN) {
							this.consumeCodePoint();
							return DASH_MATCH_TOKEN;
						}
						if (this.peekCodePoint(0) === VERTICAL_LINE) {
							this.consumeCodePoint();
							return COLUMN_TOKEN;
						}
						break;
					case TILDE:
						if (this.peekCodePoint(0) === EQUALS_SIGN) {
							this.consumeCodePoint();
							return INCLUDE_MATCH_TOKEN;
						}
						break;
					case EOF: return EOF_TOKEN;
				}
				if (isWhiteSpace(codePoint)) {
					this.consumeWhiteSpace();
					return WHITESPACE_TOKEN;
				}
				if (isDigit(codePoint)) {
					this.reconsumeCodePoint(codePoint);
					return this.consumeNumericToken();
				}
				if (isNameStartCodePoint(codePoint)) {
					this.reconsumeCodePoint(codePoint);
					return this.consumeIdentLikeToken();
				}
				return {
					type: 6,
					value: fromCodePoint$1(codePoint)
				};
			};
			Tokenizer.prototype.consumeCodePoint = function() {
				var value = this._value.shift();
				return typeof value === "undefined" ? -1 : value;
			};
			Tokenizer.prototype.reconsumeCodePoint = function(codePoint) {
				this._value.unshift(codePoint);
			};
			Tokenizer.prototype.peekCodePoint = function(delta) {
				if (delta >= this._value.length) return -1;
				return this._value[delta];
			};
			Tokenizer.prototype.consumeUnicodeRangeToken = function() {
				var digits = [];
				var codePoint = this.consumeCodePoint();
				while (isHex(codePoint) && digits.length < 6) {
					digits.push(codePoint);
					codePoint = this.consumeCodePoint();
				}
				var questionMarks = false;
				while (codePoint === QUESTION_MARK && digits.length < 6) {
					digits.push(codePoint);
					codePoint = this.consumeCodePoint();
					questionMarks = true;
				}
				if (questionMarks) {
					var start_1 = parseInt(fromCodePoint$1.apply(void 0, digits.map(function(digit) {
						return digit === QUESTION_MARK ? ZERO : digit;
					})), 16);
					var end = parseInt(fromCodePoint$1.apply(void 0, digits.map(function(digit) {
						return digit === QUESTION_MARK ? F : digit;
					})), 16);
					return {
						type: 30,
						start: start_1,
						end
					};
				}
				var start = parseInt(fromCodePoint$1.apply(void 0, digits), 16);
				if (this.peekCodePoint(0) === HYPHEN_MINUS && isHex(this.peekCodePoint(1))) {
					this.consumeCodePoint();
					codePoint = this.consumeCodePoint();
					var endDigits = [];
					while (isHex(codePoint) && endDigits.length < 6) {
						endDigits.push(codePoint);
						codePoint = this.consumeCodePoint();
					}
					var end = parseInt(fromCodePoint$1.apply(void 0, endDigits), 16);
					return {
						type: 30,
						start,
						end
					};
				} else return {
					type: 30,
					start,
					end: start
				};
			};
			Tokenizer.prototype.consumeIdentLikeToken = function() {
				var value = this.consumeName();
				if (value.toLowerCase() === "url" && this.peekCodePoint(0) === LEFT_PARENTHESIS) {
					this.consumeCodePoint();
					return this.consumeUrlToken();
				} else if (this.peekCodePoint(0) === LEFT_PARENTHESIS) {
					this.consumeCodePoint();
					return {
						type: 19,
						value
					};
				}
				return {
					type: 20,
					value
				};
			};
			Tokenizer.prototype.consumeUrlToken = function() {
				var value = [];
				this.consumeWhiteSpace();
				if (this.peekCodePoint(0) === EOF) return {
					type: 22,
					value: ""
				};
				var next = this.peekCodePoint(0);
				if (next === APOSTROPHE || next === QUOTATION_MARK) {
					var stringToken = this.consumeStringToken(this.consumeCodePoint());
					if (stringToken.type === 0) {
						this.consumeWhiteSpace();
						if (this.peekCodePoint(0) === EOF || this.peekCodePoint(0) === RIGHT_PARENTHESIS) {
							this.consumeCodePoint();
							return {
								type: 22,
								value: stringToken.value
							};
						}
					}
					this.consumeBadUrlRemnants();
					return BAD_URL_TOKEN;
				}
				while (true) {
					var codePoint = this.consumeCodePoint();
					if (codePoint === EOF || codePoint === RIGHT_PARENTHESIS) return {
						type: 22,
						value: fromCodePoint$1.apply(void 0, value)
					};
					else if (isWhiteSpace(codePoint)) {
						this.consumeWhiteSpace();
						if (this.peekCodePoint(0) === EOF || this.peekCodePoint(0) === RIGHT_PARENTHESIS) {
							this.consumeCodePoint();
							return {
								type: 22,
								value: fromCodePoint$1.apply(void 0, value)
							};
						}
						this.consumeBadUrlRemnants();
						return BAD_URL_TOKEN;
					} else if (codePoint === QUOTATION_MARK || codePoint === APOSTROPHE || codePoint === LEFT_PARENTHESIS || isNonPrintableCodePoint(codePoint)) {
						this.consumeBadUrlRemnants();
						return BAD_URL_TOKEN;
					} else if (codePoint === REVERSE_SOLIDUS) if (isValidEscape(codePoint, this.peekCodePoint(0))) value.push(this.consumeEscapedCodePoint());
					else {
						this.consumeBadUrlRemnants();
						return BAD_URL_TOKEN;
					}
					else value.push(codePoint);
				}
			};
			Tokenizer.prototype.consumeWhiteSpace = function() {
				while (isWhiteSpace(this.peekCodePoint(0))) this.consumeCodePoint();
			};
			Tokenizer.prototype.consumeBadUrlRemnants = function() {
				while (true) {
					var codePoint = this.consumeCodePoint();
					if (codePoint === RIGHT_PARENTHESIS || codePoint === EOF) return;
					if (isValidEscape(codePoint, this.peekCodePoint(0))) this.consumeEscapedCodePoint();
				}
			};
			Tokenizer.prototype.consumeStringSlice = function(count) {
				var SLICE_STACK_SIZE = 5e4;
				var value = "";
				while (count > 0) {
					var amount = Math.min(SLICE_STACK_SIZE, count);
					value += fromCodePoint$1.apply(void 0, this._value.splice(0, amount));
					count -= amount;
				}
				this._value.shift();
				return value;
			};
			Tokenizer.prototype.consumeStringToken = function(endingCodePoint) {
				var value = "";
				var i = 0;
				do {
					var codePoint = this._value[i];
					if (codePoint === EOF || codePoint === void 0 || codePoint === endingCodePoint) {
						value += this.consumeStringSlice(i);
						return {
							type: 0,
							value
						};
					}
					if (codePoint === LINE_FEED) {
						this._value.splice(0, i);
						return BAD_STRING_TOKEN;
					}
					if (codePoint === REVERSE_SOLIDUS) {
						var next = this._value[i + 1];
						if (next !== EOF && next !== void 0) {
							if (next === LINE_FEED) {
								value += this.consumeStringSlice(i);
								i = -1;
								this._value.shift();
							} else if (isValidEscape(codePoint, next)) {
								value += this.consumeStringSlice(i);
								value += fromCodePoint$1(this.consumeEscapedCodePoint());
								i = -1;
							}
						}
					}
					i++;
				} while (true);
			};
			Tokenizer.prototype.consumeNumber = function() {
				var repr = [];
				var type = FLAG_INTEGER;
				var c1 = this.peekCodePoint(0);
				if (c1 === PLUS_SIGN || c1 === HYPHEN_MINUS) repr.push(this.consumeCodePoint());
				while (isDigit(this.peekCodePoint(0))) repr.push(this.consumeCodePoint());
				c1 = this.peekCodePoint(0);
				var c2 = this.peekCodePoint(1);
				if (c1 === FULL_STOP && isDigit(c2)) {
					repr.push(this.consumeCodePoint(), this.consumeCodePoint());
					type = FLAG_NUMBER;
					while (isDigit(this.peekCodePoint(0))) repr.push(this.consumeCodePoint());
				}
				c1 = this.peekCodePoint(0);
				c2 = this.peekCodePoint(1);
				var c3 = this.peekCodePoint(2);
				if ((c1 === E || c1 === e) && ((c2 === PLUS_SIGN || c2 === HYPHEN_MINUS) && isDigit(c3) || isDigit(c2))) {
					repr.push(this.consumeCodePoint(), this.consumeCodePoint());
					type = FLAG_NUMBER;
					while (isDigit(this.peekCodePoint(0))) repr.push(this.consumeCodePoint());
				}
				return [stringToNumber(repr), type];
			};
			Tokenizer.prototype.consumeNumericToken = function() {
				var _a = this.consumeNumber(), number = _a[0], flags = _a[1];
				var c1 = this.peekCodePoint(0);
				if (isIdentifierStart(c1, this.peekCodePoint(1), this.peekCodePoint(2))) return {
					type: 15,
					number,
					flags,
					unit: this.consumeName()
				};
				if (c1 === PERCENTAGE_SIGN) {
					this.consumeCodePoint();
					return {
						type: 16,
						number,
						flags
					};
				}
				return {
					type: 17,
					number,
					flags
				};
			};
			Tokenizer.prototype.consumeEscapedCodePoint = function() {
				var codePoint = this.consumeCodePoint();
				if (isHex(codePoint)) {
					var hex = fromCodePoint$1(codePoint);
					while (isHex(this.peekCodePoint(0)) && hex.length < 6) hex += fromCodePoint$1(this.consumeCodePoint());
					if (isWhiteSpace(this.peekCodePoint(0))) this.consumeCodePoint();
					var hexCodePoint = parseInt(hex, 16);
					if (hexCodePoint === 0 || isSurrogateCodePoint(hexCodePoint) || hexCodePoint > 1114111) return REPLACEMENT_CHARACTER;
					return hexCodePoint;
				}
				if (codePoint === EOF) return REPLACEMENT_CHARACTER;
				return codePoint;
			};
			Tokenizer.prototype.consumeName = function() {
				var result = "";
				while (true) {
					var codePoint = this.consumeCodePoint();
					if (isNameCodePoint(codePoint)) result += fromCodePoint$1(codePoint);
					else if (isValidEscape(codePoint, this.peekCodePoint(0))) result += fromCodePoint$1(this.consumeEscapedCodePoint());
					else {
						this.reconsumeCodePoint(codePoint);
						return result;
					}
				}
			};
			return Tokenizer;
		}();
		var Parser = function() {
			function Parser(tokens) {
				this._tokens = tokens;
			}
			Parser.create = function(value) {
				var tokenizer = new Tokenizer();
				tokenizer.write(value);
				return new Parser(tokenizer.read());
			};
			Parser.parseValue = function(value) {
				return Parser.create(value).parseComponentValue();
			};
			Parser.parseValues = function(value) {
				return Parser.create(value).parseComponentValues();
			};
			Parser.prototype.parseComponentValue = function() {
				var token = this.consumeToken();
				while (token.type === 31) token = this.consumeToken();
				if (token.type === 32) throw new SyntaxError("Error parsing CSS component value, unexpected EOF");
				this.reconsumeToken(token);
				var value = this.consumeComponentValue();
				do
					token = this.consumeToken();
				while (token.type === 31);
				if (token.type === 32) return value;
				throw new SyntaxError("Error parsing CSS component value, multiple values found when expecting only one");
			};
			Parser.prototype.parseComponentValues = function() {
				var values = [];
				while (true) {
					var value = this.consumeComponentValue();
					if (value.type === 32) return values;
					values.push(value);
					values.push();
				}
			};
			Parser.prototype.consumeComponentValue = function() {
				var token = this.consumeToken();
				switch (token.type) {
					case 11:
					case 28:
					case 2: return this.consumeSimpleBlock(token.type);
					case 19: return this.consumeFunction(token);
				}
				return token;
			};
			Parser.prototype.consumeSimpleBlock = function(type) {
				var block = {
					type,
					values: []
				};
				var token = this.consumeToken();
				while (true) {
					if (token.type === 32 || isEndingTokenFor(token, type)) return block;
					this.reconsumeToken(token);
					block.values.push(this.consumeComponentValue());
					token = this.consumeToken();
				}
			};
			Parser.prototype.consumeFunction = function(functionToken) {
				var cssFunction = {
					name: functionToken.value,
					values: [],
					type: 18
				};
				while (true) {
					var token = this.consumeToken();
					if (token.type === 32 || token.type === 3) return cssFunction;
					this.reconsumeToken(token);
					cssFunction.values.push(this.consumeComponentValue());
				}
			};
			Parser.prototype.consumeToken = function() {
				var token = this._tokens.shift();
				return typeof token === "undefined" ? EOF_TOKEN : token;
			};
			Parser.prototype.reconsumeToken = function(token) {
				this._tokens.unshift(token);
			};
			return Parser;
		}();
		var isDimensionToken = function(token) {
			return token.type === 15;
		};
		var isNumberToken = function(token) {
			return token.type === 17;
		};
		var isIdentToken = function(token) {
			return token.type === 20;
		};
		var isStringToken = function(token) {
			return token.type === 0;
		};
		var isIdentWithValue = function(token, value) {
			return isIdentToken(token) && token.value === value;
		};
		var nonWhiteSpace = function(token) {
			return token.type !== 31;
		};
		var nonFunctionArgSeparator = function(token) {
			return token.type !== 31 && token.type !== 4;
		};
		var parseFunctionArgs = function(tokens) {
			var args = [];
			var arg = [];
			tokens.forEach(function(token) {
				if (token.type === 4) {
					if (arg.length === 0) throw new Error("Error parsing function args, zero tokens for arg");
					args.push(arg);
					arg = [];
					return;
				}
				if (token.type !== 31) arg.push(token);
			});
			if (arg.length) args.push(arg);
			return args;
		};
		var isEndingTokenFor = function(token, type) {
			if (type === 11 && token.type === 12) return true;
			if (type === 28 && token.type === 29) return true;
			return type === 2 && token.type === 3;
		};
		var isLength = function(token) {
			return token.type === 17 || token.type === 15;
		};
		var isLengthPercentage = function(token) {
			return token.type === 16 || isLength(token);
		};
		var parseLengthPercentageTuple = function(tokens) {
			return tokens.length > 1 ? [tokens[0], tokens[1]] : [tokens[0]];
		};
		var ZERO_LENGTH = {
			type: 17,
			number: 0,
			flags: FLAG_INTEGER
		};
		var FIFTY_PERCENT = {
			type: 16,
			number: 50,
			flags: FLAG_INTEGER
		};
		var HUNDRED_PERCENT = {
			type: 16,
			number: 100,
			flags: FLAG_INTEGER
		};
		var getAbsoluteValueForTuple = function(tuple, width, height) {
			var x = tuple[0], y = tuple[1];
			return [getAbsoluteValue(x, width), getAbsoluteValue(typeof y !== "undefined" ? y : x, height)];
		};
		var getAbsoluteValue = function(token, parent) {
			if (token.type === 16) return token.number / 100 * parent;
			if (isDimensionToken(token)) switch (token.unit) {
				case "rem":
				case "em": return 16 * token.number;
				default: return token.number;
			}
			return token.number;
		};
		var DEG = "deg";
		var GRAD = "grad";
		var RAD = "rad";
		var TURN = "turn";
		var angle = {
			name: "angle",
			parse: function(_context, value) {
				if (value.type === 15) switch (value.unit) {
					case DEG: return Math.PI * value.number / 180;
					case GRAD: return Math.PI / 200 * value.number;
					case RAD: return value.number;
					case TURN: return Math.PI * 2 * value.number;
				}
				throw new Error("Unsupported angle type");
			}
		};
		var isAngle = function(value) {
			if (value.type === 15) {
				if (value.unit === DEG || value.unit === GRAD || value.unit === RAD || value.unit === TURN) return true;
			}
			return false;
		};
		var parseNamedSide = function(tokens) {
			switch (tokens.filter(isIdentToken).map(function(ident) {
				return ident.value;
			}).join(" ")) {
				case "to bottom right":
				case "to right bottom":
				case "left top":
				case "top left": return [ZERO_LENGTH, ZERO_LENGTH];
				case "to top":
				case "bottom": return deg(0);
				case "to bottom left":
				case "to left bottom":
				case "right top":
				case "top right": return [ZERO_LENGTH, HUNDRED_PERCENT];
				case "to right":
				case "left": return deg(90);
				case "to top left":
				case "to left top":
				case "right bottom":
				case "bottom right": return [HUNDRED_PERCENT, HUNDRED_PERCENT];
				case "to bottom":
				case "top": return deg(180);
				case "to top right":
				case "to right top":
				case "left bottom":
				case "bottom left": return [HUNDRED_PERCENT, ZERO_LENGTH];
				case "to left":
				case "right": return deg(270);
			}
			return 0;
		};
		var deg = function(deg) {
			return Math.PI * deg / 180;
		};
		var color$1 = {
			name: "color",
			parse: function(context, value) {
				if (value.type === 18) {
					var colorFunction = SUPPORTED_COLOR_FUNCTIONS[value.name];
					if (typeof colorFunction === "undefined") throw new Error("Attempting to parse an unsupported color function \"" + value.name + "\"");
					return colorFunction(context, value.values);
				}
				if (value.type === 5) {
					if (value.value.length === 3) {
						var r = value.value.substring(0, 1);
						var g = value.value.substring(1, 2);
						var b = value.value.substring(2, 3);
						return pack(parseInt(r + r, 16), parseInt(g + g, 16), parseInt(b + b, 16), 1);
					}
					if (value.value.length === 4) {
						var r = value.value.substring(0, 1);
						var g = value.value.substring(1, 2);
						var b = value.value.substring(2, 3);
						var a = value.value.substring(3, 4);
						return pack(parseInt(r + r, 16), parseInt(g + g, 16), parseInt(b + b, 16), parseInt(a + a, 16) / 255);
					}
					if (value.value.length === 6) {
						var r = value.value.substring(0, 2);
						var g = value.value.substring(2, 4);
						var b = value.value.substring(4, 6);
						return pack(parseInt(r, 16), parseInt(g, 16), parseInt(b, 16), 1);
					}
					if (value.value.length === 8) {
						var r = value.value.substring(0, 2);
						var g = value.value.substring(2, 4);
						var b = value.value.substring(4, 6);
						var a = value.value.substring(6, 8);
						return pack(parseInt(r, 16), parseInt(g, 16), parseInt(b, 16), parseInt(a, 16) / 255);
					}
				}
				if (value.type === 20) {
					var namedColor = COLORS[value.value.toUpperCase()];
					if (typeof namedColor !== "undefined") return namedColor;
				}
				return COLORS.TRANSPARENT;
			}
		};
		var isTransparent = function(color) {
			return (255 & color) === 0;
		};
		var asString = function(color) {
			var alpha = 255 & color;
			var blue = 255 & color >> 8;
			var green = 255 & color >> 16;
			var red = 255 & color >> 24;
			return alpha < 255 ? "rgba(" + red + "," + green + "," + blue + "," + alpha / 255 + ")" : "rgb(" + red + "," + green + "," + blue + ")";
		};
		var pack = function(r, g, b, a) {
			return (r << 24 | g << 16 | b << 8 | Math.round(a * 255) << 0) >>> 0;
		};
		var getTokenColorValue = function(token, i) {
			if (token.type === 17) return token.number;
			if (token.type === 16) {
				var max = i === 3 ? 1 : 255;
				return i === 3 ? token.number / 100 * max : Math.round(token.number / 100 * max);
			}
			return 0;
		};
		var rgb = function(_context, args) {
			var tokens = args.filter(nonFunctionArgSeparator);
			if (tokens.length === 3) {
				var _a = tokens.map(getTokenColorValue), r = _a[0], g = _a[1], b = _a[2];
				return pack(r, g, b, 1);
			}
			if (tokens.length === 4) {
				var _b = tokens.map(getTokenColorValue), r = _b[0], g = _b[1], b = _b[2], a = _b[3];
				return pack(r, g, b, a);
			}
			return 0;
		};
		function hue2rgb(t1, t2, hue) {
			if (hue < 0) hue += 1;
			if (hue >= 1) hue -= 1;
			if (hue < 1 / 6) return (t2 - t1) * hue * 6 + t1;
			else if (hue < 1 / 2) return t2;
			else if (hue < 2 / 3) return (t2 - t1) * 6 * (2 / 3 - hue) + t1;
			else return t1;
		}
		var hsl = function(context, args) {
			var tokens = args.filter(nonFunctionArgSeparator);
			var hue = tokens[0], saturation = tokens[1], lightness = tokens[2], alpha = tokens[3];
			var h = (hue.type === 17 ? deg(hue.number) : angle.parse(context, hue)) / (Math.PI * 2);
			var s = isLengthPercentage(saturation) ? saturation.number / 100 : 0;
			var l = isLengthPercentage(lightness) ? lightness.number / 100 : 0;
			var a = typeof alpha !== "undefined" && isLengthPercentage(alpha) ? getAbsoluteValue(alpha, 1) : 1;
			if (s === 0) return pack(l * 255, l * 255, l * 255, 1);
			var t2 = l <= .5 ? l * (s + 1) : l + s - l * s;
			var t1 = l * 2 - t2;
			var r = hue2rgb(t1, t2, h + 1 / 3);
			var g = hue2rgb(t1, t2, h);
			var b = hue2rgb(t1, t2, h - 1 / 3);
			return pack(r * 255, g * 255, b * 255, a);
		};
		var SUPPORTED_COLOR_FUNCTIONS = {
			hsl,
			hsla: hsl,
			rgb,
			rgba: rgb
		};
		var parseColor = function(context, value) {
			return color$1.parse(context, Parser.create(value).parseComponentValue());
		};
		var COLORS = {
			ALICEBLUE: 4042850303,
			ANTIQUEWHITE: 4209760255,
			AQUA: 16777215,
			AQUAMARINE: 2147472639,
			AZURE: 4043309055,
			BEIGE: 4126530815,
			BISQUE: 4293182719,
			BLACK: 255,
			BLANCHEDALMOND: 4293643775,
			BLUE: 65535,
			BLUEVIOLET: 2318131967,
			BROWN: 2771004159,
			BURLYWOOD: 3736635391,
			CADETBLUE: 1604231423,
			CHARTREUSE: 2147418367,
			CHOCOLATE: 3530104575,
			CORAL: 4286533887,
			CORNFLOWERBLUE: 1687547391,
			CORNSILK: 4294499583,
			CRIMSON: 3692313855,
			CYAN: 16777215,
			DARKBLUE: 35839,
			DARKCYAN: 9145343,
			DARKGOLDENROD: 3095837695,
			DARKGRAY: 2846468607,
			DARKGREEN: 6553855,
			DARKGREY: 2846468607,
			DARKKHAKI: 3182914559,
			DARKMAGENTA: 2332068863,
			DARKOLIVEGREEN: 1433087999,
			DARKORANGE: 4287365375,
			DARKORCHID: 2570243327,
			DARKRED: 2332033279,
			DARKSALMON: 3918953215,
			DARKSEAGREEN: 2411499519,
			DARKSLATEBLUE: 1211993087,
			DARKSLATEGRAY: 793726975,
			DARKSLATEGREY: 793726975,
			DARKTURQUOISE: 13554175,
			DARKVIOLET: 2483082239,
			DEEPPINK: 4279538687,
			DEEPSKYBLUE: 12582911,
			DIMGRAY: 1768516095,
			DIMGREY: 1768516095,
			DODGERBLUE: 512819199,
			FIREBRICK: 2988581631,
			FLORALWHITE: 4294635775,
			FORESTGREEN: 579543807,
			FUCHSIA: 4278255615,
			GAINSBORO: 3705462015,
			GHOSTWHITE: 4177068031,
			GOLD: 4292280575,
			GOLDENROD: 3668254975,
			GRAY: 2155905279,
			GREEN: 8388863,
			GREENYELLOW: 2919182335,
			GREY: 2155905279,
			HONEYDEW: 4043305215,
			HOTPINK: 4285117695,
			INDIANRED: 3445382399,
			INDIGO: 1258324735,
			IVORY: 4294963455,
			KHAKI: 4041641215,
			LAVENDER: 3873897215,
			LAVENDERBLUSH: 4293981695,
			LAWNGREEN: 2096890111,
			LEMONCHIFFON: 4294626815,
			LIGHTBLUE: 2916673279,
			LIGHTCORAL: 4034953471,
			LIGHTCYAN: 3774873599,
			LIGHTGOLDENRODYELLOW: 4210742015,
			LIGHTGRAY: 3553874943,
			LIGHTGREEN: 2431553791,
			LIGHTGREY: 3553874943,
			LIGHTPINK: 4290167295,
			LIGHTSALMON: 4288707327,
			LIGHTSEAGREEN: 548580095,
			LIGHTSKYBLUE: 2278488831,
			LIGHTSLATEGRAY: 2005441023,
			LIGHTSLATEGREY: 2005441023,
			LIGHTSTEELBLUE: 2965692159,
			LIGHTYELLOW: 4294959359,
			LIME: 16711935,
			LIMEGREEN: 852308735,
			LINEN: 4210091775,
			MAGENTA: 4278255615,
			MAROON: 2147483903,
			MEDIUMAQUAMARINE: 1724754687,
			MEDIUMBLUE: 52735,
			MEDIUMORCHID: 3126187007,
			MEDIUMPURPLE: 2473647103,
			MEDIUMSEAGREEN: 1018393087,
			MEDIUMSLATEBLUE: 2070474495,
			MEDIUMSPRINGGREEN: 16423679,
			MEDIUMTURQUOISE: 1221709055,
			MEDIUMVIOLETRED: 3340076543,
			MIDNIGHTBLUE: 421097727,
			MINTCREAM: 4127193855,
			MISTYROSE: 4293190143,
			MOCCASIN: 4293178879,
			NAVAJOWHITE: 4292783615,
			NAVY: 33023,
			OLDLACE: 4260751103,
			OLIVE: 2155872511,
			OLIVEDRAB: 1804477439,
			ORANGE: 4289003775,
			ORANGERED: 4282712319,
			ORCHID: 3664828159,
			PALEGOLDENROD: 4008225535,
			PALEGREEN: 2566625535,
			PALETURQUOISE: 2951671551,
			PALEVIOLETRED: 3681588223,
			PAPAYAWHIP: 4293907967,
			PEACHPUFF: 4292524543,
			PERU: 3448061951,
			PINK: 4290825215,
			PLUM: 3718307327,
			POWDERBLUE: 2967529215,
			PURPLE: 2147516671,
			REBECCAPURPLE: 1714657791,
			RED: 4278190335,
			ROSYBROWN: 3163525119,
			ROYALBLUE: 1097458175,
			SADDLEBROWN: 2336560127,
			SALMON: 4202722047,
			SANDYBROWN: 4104413439,
			SEAGREEN: 780883967,
			SEASHELL: 4294307583,
			SIENNA: 2689740287,
			SILVER: 3233857791,
			SKYBLUE: 2278484991,
			SLATEBLUE: 1784335871,
			SLATEGRAY: 1887473919,
			SLATEGREY: 1887473919,
			SNOW: 4294638335,
			SPRINGGREEN: 16744447,
			STEELBLUE: 1182971135,
			TAN: 3535047935,
			TEAL: 8421631,
			THISTLE: 3636451583,
			TOMATO: 4284696575,
			TRANSPARENT: 0,
			TURQUOISE: 1088475391,
			VIOLET: 4001558271,
			WHEAT: 4125012991,
			WHITE: 4294967295,
			WHITESMOKE: 4126537215,
			YELLOW: 4294902015,
			YELLOWGREEN: 2597139199
		};
		var backgroundClip = {
			name: "background-clip",
			initialValue: "border-box",
			prefix: false,
			type: 1,
			parse: function(_context, tokens) {
				return tokens.map(function(token) {
					if (isIdentToken(token)) switch (token.value) {
						case "padding-box": return 1;
						case "content-box": return 2;
					}
					return 0;
				});
			}
		};
		var backgroundColor = {
			name: "background-color",
			initialValue: "transparent",
			prefix: false,
			type: 3,
			format: "color"
		};
		var parseColorStop = function(context, args) {
			var color = color$1.parse(context, args[0]);
			var stop = args[1];
			return stop && isLengthPercentage(stop) ? {
				color,
				stop
			} : {
				color,
				stop: null
			};
		};
		var processColorStops = function(stops, lineLength) {
			var first = stops[0];
			var last = stops[stops.length - 1];
			if (first.stop === null) first.stop = ZERO_LENGTH;
			if (last.stop === null) last.stop = HUNDRED_PERCENT;
			var processStops = [];
			var previous = 0;
			for (var i = 0; i < stops.length; i++) {
				var stop_1 = stops[i].stop;
				if (stop_1 !== null) {
					var absoluteValue = getAbsoluteValue(stop_1, lineLength);
					if (absoluteValue > previous) processStops.push(absoluteValue);
					else processStops.push(previous);
					previous = absoluteValue;
				} else processStops.push(null);
			}
			var gapBegin = null;
			for (var i = 0; i < processStops.length; i++) {
				var stop_2 = processStops[i];
				if (stop_2 === null) {
					if (gapBegin === null) gapBegin = i;
				} else if (gapBegin !== null) {
					var gapLength = i - gapBegin;
					var gapValue = (stop_2 - processStops[gapBegin - 1]) / (gapLength + 1);
					for (var g = 1; g <= gapLength; g++) processStops[gapBegin + g - 1] = gapValue * g;
					gapBegin = null;
				}
			}
			return stops.map(function(_a, i) {
				return {
					color: _a.color,
					stop: Math.max(Math.min(1, processStops[i] / lineLength), 0)
				};
			});
		};
		var getAngleFromCorner = function(corner, width, height) {
			var centerX = width / 2;
			var centerY = height / 2;
			var x = getAbsoluteValue(corner[0], width) - centerX;
			var y = centerY - getAbsoluteValue(corner[1], height);
			return (Math.atan2(y, x) + Math.PI * 2) % (Math.PI * 2);
		};
		var calculateGradientDirection = function(angle, width, height) {
			var radian = typeof angle === "number" ? angle : getAngleFromCorner(angle, width, height);
			var lineLength = Math.abs(width * Math.sin(radian)) + Math.abs(height * Math.cos(radian));
			var halfWidth = width / 2;
			var halfHeight = height / 2;
			var halfLineLength = lineLength / 2;
			var yDiff = Math.sin(radian - Math.PI / 2) * halfLineLength;
			var xDiff = Math.cos(radian - Math.PI / 2) * halfLineLength;
			return [
				lineLength,
				halfWidth - xDiff,
				halfWidth + xDiff,
				halfHeight - yDiff,
				halfHeight + yDiff
			];
		};
		var distance = function(a, b) {
			return Math.sqrt(a * a + b * b);
		};
		var findCorner = function(width, height, x, y, closest) {
			return [
				[0, 0],
				[0, height],
				[width, 0],
				[width, height]
			].reduce(function(stat, corner) {
				var cx = corner[0], cy = corner[1];
				var d = distance(x - cx, y - cy);
				if (closest ? d < stat.optimumDistance : d > stat.optimumDistance) return {
					optimumCorner: corner,
					optimumDistance: d
				};
				return stat;
			}, {
				optimumDistance: closest ? Infinity : -Infinity,
				optimumCorner: null
			}).optimumCorner;
		};
		var calculateRadius = function(gradient, x, y, width, height) {
			var rx = 0;
			var ry = 0;
			switch (gradient.size) {
				case 0:
					if (gradient.shape === 0) rx = ry = Math.min(Math.abs(x), Math.abs(x - width), Math.abs(y), Math.abs(y - height));
					else if (gradient.shape === 1) {
						rx = Math.min(Math.abs(x), Math.abs(x - width));
						ry = Math.min(Math.abs(y), Math.abs(y - height));
					}
					break;
				case 2:
					if (gradient.shape === 0) rx = ry = Math.min(distance(x, y), distance(x, y - height), distance(x - width, y), distance(x - width, y - height));
					else if (gradient.shape === 1) {
						var c = Math.min(Math.abs(y), Math.abs(y - height)) / Math.min(Math.abs(x), Math.abs(x - width));
						var _a = findCorner(width, height, x, y, true), cx = _a[0], cy = _a[1];
						rx = distance(cx - x, (cy - y) / c);
						ry = c * rx;
					}
					break;
				case 1:
					if (gradient.shape === 0) rx = ry = Math.max(Math.abs(x), Math.abs(x - width), Math.abs(y), Math.abs(y - height));
					else if (gradient.shape === 1) {
						rx = Math.max(Math.abs(x), Math.abs(x - width));
						ry = Math.max(Math.abs(y), Math.abs(y - height));
					}
					break;
				case 3:
					if (gradient.shape === 0) rx = ry = Math.max(distance(x, y), distance(x, y - height), distance(x - width, y), distance(x - width, y - height));
					else if (gradient.shape === 1) {
						var c = Math.max(Math.abs(y), Math.abs(y - height)) / Math.max(Math.abs(x), Math.abs(x - width));
						var _b = findCorner(width, height, x, y, false), cx = _b[0], cy = _b[1];
						rx = distance(cx - x, (cy - y) / c);
						ry = c * rx;
					}
					break;
			}
			if (Array.isArray(gradient.size)) {
				rx = getAbsoluteValue(gradient.size[0], width);
				ry = gradient.size.length === 2 ? getAbsoluteValue(gradient.size[1], height) : rx;
			}
			return [rx, ry];
		};
		var linearGradient = function(context, tokens) {
			var angle$1 = deg(180);
			var stops = [];
			parseFunctionArgs(tokens).forEach(function(arg, i) {
				if (i === 0) {
					var firstToken = arg[0];
					if (firstToken.type === 20 && firstToken.value === "to") {
						angle$1 = parseNamedSide(arg);
						return;
					} else if (isAngle(firstToken)) {
						angle$1 = angle.parse(context, firstToken);
						return;
					}
				}
				var colorStop = parseColorStop(context, arg);
				stops.push(colorStop);
			});
			return {
				angle: angle$1,
				stops,
				type: 1
			};
		};
		var prefixLinearGradient = function(context, tokens) {
			var angle$1 = deg(180);
			var stops = [];
			parseFunctionArgs(tokens).forEach(function(arg, i) {
				if (i === 0) {
					var firstToken = arg[0];
					if (firstToken.type === 20 && [
						"top",
						"left",
						"right",
						"bottom"
					].indexOf(firstToken.value) !== -1) {
						angle$1 = parseNamedSide(arg);
						return;
					} else if (isAngle(firstToken)) {
						angle$1 = (angle.parse(context, firstToken) + deg(270)) % deg(360);
						return;
					}
				}
				var colorStop = parseColorStop(context, arg);
				stops.push(colorStop);
			});
			return {
				angle: angle$1,
				stops,
				type: 1
			};
		};
		var webkitGradient = function(context, tokens) {
			var angle = deg(180);
			var stops = [];
			var type = 1;
			var shape = 0;
			var size = 3;
			var position = [];
			parseFunctionArgs(tokens).forEach(function(arg, i) {
				var firstToken = arg[0];
				if (i === 0) {
					if (isIdentToken(firstToken) && firstToken.value === "linear") {
						type = 1;
						return;
					} else if (isIdentToken(firstToken) && firstToken.value === "radial") {
						type = 2;
						return;
					}
				}
				if (firstToken.type === 18) {
					if (firstToken.name === "from") {
						var color = color$1.parse(context, firstToken.values[0]);
						stops.push({
							stop: ZERO_LENGTH,
							color
						});
					} else if (firstToken.name === "to") {
						var color = color$1.parse(context, firstToken.values[0]);
						stops.push({
							stop: HUNDRED_PERCENT,
							color
						});
					} else if (firstToken.name === "color-stop") {
						var values = firstToken.values.filter(nonFunctionArgSeparator);
						if (values.length === 2) {
							var color = color$1.parse(context, values[1]);
							var stop_1 = values[0];
							if (isNumberToken(stop_1)) stops.push({
								stop: {
									type: 16,
									number: stop_1.number * 100,
									flags: stop_1.flags
								},
								color
							});
						}
					}
				}
			});
			return type === 1 ? {
				angle: (angle + deg(180)) % deg(360),
				stops,
				type
			} : {
				size,
				shape,
				stops,
				position,
				type
			};
		};
		var CLOSEST_SIDE = "closest-side";
		var FARTHEST_SIDE = "farthest-side";
		var CLOSEST_CORNER = "closest-corner";
		var FARTHEST_CORNER = "farthest-corner";
		var CIRCLE = "circle";
		var ELLIPSE = "ellipse";
		var COVER = "cover";
		var CONTAIN = "contain";
		var radialGradient = function(context, tokens) {
			var shape = 0;
			var size = 3;
			var stops = [];
			var position = [];
			parseFunctionArgs(tokens).forEach(function(arg, i) {
				var isColorStop = true;
				if (i === 0) {
					var isAtPosition_1 = false;
					isColorStop = arg.reduce(function(acc, token) {
						if (isAtPosition_1) {
							if (isIdentToken(token)) switch (token.value) {
								case "center":
									position.push(FIFTY_PERCENT);
									return acc;
								case "top":
								case "left":
									position.push(ZERO_LENGTH);
									return acc;
								case "right":
								case "bottom":
									position.push(HUNDRED_PERCENT);
									return acc;
							}
							else if (isLengthPercentage(token) || isLength(token)) position.push(token);
						} else if (isIdentToken(token)) switch (token.value) {
							case CIRCLE:
								shape = 0;
								return false;
							case ELLIPSE:
								shape = 1;
								return false;
							case "at":
								isAtPosition_1 = true;
								return false;
							case CLOSEST_SIDE:
								size = 0;
								return false;
							case COVER:
							case FARTHEST_SIDE:
								size = 1;
								return false;
							case CONTAIN:
							case CLOSEST_CORNER:
								size = 2;
								return false;
							case FARTHEST_CORNER:
								size = 3;
								return false;
						}
						else if (isLength(token) || isLengthPercentage(token)) {
							if (!Array.isArray(size)) size = [];
							size.push(token);
							return false;
						}
						return acc;
					}, isColorStop);
				}
				if (isColorStop) {
					var colorStop = parseColorStop(context, arg);
					stops.push(colorStop);
				}
			});
			return {
				size,
				shape,
				stops,
				position,
				type: 2
			};
		};
		var prefixRadialGradient = function(context, tokens) {
			var shape = 0;
			var size = 3;
			var stops = [];
			var position = [];
			parseFunctionArgs(tokens).forEach(function(arg, i) {
				var isColorStop = true;
				if (i === 0) isColorStop = arg.reduce(function(acc, token) {
					if (isIdentToken(token)) switch (token.value) {
						case "center":
							position.push(FIFTY_PERCENT);
							return false;
						case "top":
						case "left":
							position.push(ZERO_LENGTH);
							return false;
						case "right":
						case "bottom":
							position.push(HUNDRED_PERCENT);
							return false;
					}
					else if (isLengthPercentage(token) || isLength(token)) {
						position.push(token);
						return false;
					}
					return acc;
				}, isColorStop);
				else if (i === 1) isColorStop = arg.reduce(function(acc, token) {
					if (isIdentToken(token)) switch (token.value) {
						case CIRCLE:
							shape = 0;
							return false;
						case ELLIPSE:
							shape = 1;
							return false;
						case CONTAIN:
						case CLOSEST_SIDE:
							size = 0;
							return false;
						case FARTHEST_SIDE:
							size = 1;
							return false;
						case CLOSEST_CORNER:
							size = 2;
							return false;
						case COVER:
						case FARTHEST_CORNER:
							size = 3;
							return false;
					}
					else if (isLength(token) || isLengthPercentage(token)) {
						if (!Array.isArray(size)) size = [];
						size.push(token);
						return false;
					}
					return acc;
				}, isColorStop);
				if (isColorStop) {
					var colorStop = parseColorStop(context, arg);
					stops.push(colorStop);
				}
			});
			return {
				size,
				shape,
				stops,
				position,
				type: 2
			};
		};
		var isLinearGradient = function(background) {
			return background.type === 1;
		};
		var isRadialGradient = function(background) {
			return background.type === 2;
		};
		var image = {
			name: "image",
			parse: function(context, value) {
				if (value.type === 22) {
					var image_1 = {
						url: value.value,
						type: 0
					};
					context.cache.addImage(value.value);
					return image_1;
				}
				if (value.type === 18) {
					var imageFunction = SUPPORTED_IMAGE_FUNCTIONS[value.name];
					if (typeof imageFunction === "undefined") throw new Error("Attempting to parse an unsupported image function \"" + value.name + "\"");
					return imageFunction(context, value.values);
				}
				throw new Error("Unsupported image type " + value.type);
			}
		};
		function isSupportedImage(value) {
			return !(value.type === 20 && value.value === "none") && (value.type !== 18 || !!SUPPORTED_IMAGE_FUNCTIONS[value.name]);
		}
		var SUPPORTED_IMAGE_FUNCTIONS = {
			"linear-gradient": linearGradient,
			"-moz-linear-gradient": prefixLinearGradient,
			"-ms-linear-gradient": prefixLinearGradient,
			"-o-linear-gradient": prefixLinearGradient,
			"-webkit-linear-gradient": prefixLinearGradient,
			"radial-gradient": radialGradient,
			"-moz-radial-gradient": prefixRadialGradient,
			"-ms-radial-gradient": prefixRadialGradient,
			"-o-radial-gradient": prefixRadialGradient,
			"-webkit-radial-gradient": prefixRadialGradient,
			"-webkit-gradient": webkitGradient
		};
		var backgroundImage = {
			name: "background-image",
			initialValue: "none",
			type: 1,
			prefix: false,
			parse: function(context, tokens) {
				if (tokens.length === 0) return [];
				var first = tokens[0];
				if (first.type === 20 && first.value === "none") return [];
				return tokens.filter(function(value) {
					return nonFunctionArgSeparator(value) && isSupportedImage(value);
				}).map(function(value) {
					return image.parse(context, value);
				});
			}
		};
		var backgroundOrigin = {
			name: "background-origin",
			initialValue: "border-box",
			prefix: false,
			type: 1,
			parse: function(_context, tokens) {
				return tokens.map(function(token) {
					if (isIdentToken(token)) switch (token.value) {
						case "padding-box": return 1;
						case "content-box": return 2;
					}
					return 0;
				});
			}
		};
		var backgroundPosition = {
			name: "background-position",
			initialValue: "0% 0%",
			type: 1,
			prefix: false,
			parse: function(_context, tokens) {
				return parseFunctionArgs(tokens).map(function(values) {
					return values.filter(isLengthPercentage);
				}).map(parseLengthPercentageTuple);
			}
		};
		var backgroundRepeat = {
			name: "background-repeat",
			initialValue: "repeat",
			prefix: false,
			type: 1,
			parse: function(_context, tokens) {
				return parseFunctionArgs(tokens).map(function(values) {
					return values.filter(isIdentToken).map(function(token) {
						return token.value;
					}).join(" ");
				}).map(parseBackgroundRepeat);
			}
		};
		var parseBackgroundRepeat = function(value) {
			switch (value) {
				case "no-repeat": return 1;
				case "repeat-x":
				case "repeat no-repeat": return 2;
				case "repeat-y":
				case "no-repeat repeat": return 3;
				default: return 0;
			}
		};
		var BACKGROUND_SIZE;
		(function(BACKGROUND_SIZE) {
			BACKGROUND_SIZE["AUTO"] = "auto";
			BACKGROUND_SIZE["CONTAIN"] = "contain";
			BACKGROUND_SIZE["COVER"] = "cover";
		})(BACKGROUND_SIZE || (BACKGROUND_SIZE = {}));
		var backgroundSize = {
			name: "background-size",
			initialValue: "0",
			prefix: false,
			type: 1,
			parse: function(_context, tokens) {
				return parseFunctionArgs(tokens).map(function(values) {
					return values.filter(isBackgroundSizeInfoToken);
				});
			}
		};
		var isBackgroundSizeInfoToken = function(value) {
			return isIdentToken(value) || isLengthPercentage(value);
		};
		var borderColorForSide = function(side) {
			return {
				name: "border-" + side + "-color",
				initialValue: "transparent",
				prefix: false,
				type: 3,
				format: "color"
			};
		};
		var borderTopColor = borderColorForSide("top");
		var borderRightColor = borderColorForSide("right");
		var borderBottomColor = borderColorForSide("bottom");
		var borderLeftColor = borderColorForSide("left");
		var borderRadiusForSide = function(side) {
			return {
				name: "border-radius-" + side,
				initialValue: "0 0",
				prefix: false,
				type: 1,
				parse: function(_context, tokens) {
					return parseLengthPercentageTuple(tokens.filter(isLengthPercentage));
				}
			};
		};
		var borderTopLeftRadius = borderRadiusForSide("top-left");
		var borderTopRightRadius = borderRadiusForSide("top-right");
		var borderBottomRightRadius = borderRadiusForSide("bottom-right");
		var borderBottomLeftRadius = borderRadiusForSide("bottom-left");
		var borderStyleForSide = function(side) {
			return {
				name: "border-" + side + "-style",
				initialValue: "solid",
				prefix: false,
				type: 2,
				parse: function(_context, style) {
					switch (style) {
						case "none": return 0;
						case "dashed": return 2;
						case "dotted": return 3;
						case "double": return 4;
					}
					return 1;
				}
			};
		};
		var borderTopStyle = borderStyleForSide("top");
		var borderRightStyle = borderStyleForSide("right");
		var borderBottomStyle = borderStyleForSide("bottom");
		var borderLeftStyle = borderStyleForSide("left");
		var borderWidthForSide = function(side) {
			return {
				name: "border-" + side + "-width",
				initialValue: "0",
				type: 0,
				prefix: false,
				parse: function(_context, token) {
					if (isDimensionToken(token)) return token.number;
					return 0;
				}
			};
		};
		var borderTopWidth = borderWidthForSide("top");
		var borderRightWidth = borderWidthForSide("right");
		var borderBottomWidth = borderWidthForSide("bottom");
		var borderLeftWidth = borderWidthForSide("left");
		var color = {
			name: "color",
			initialValue: "transparent",
			prefix: false,
			type: 3,
			format: "color"
		};
		var direction = {
			name: "direction",
			initialValue: "ltr",
			prefix: false,
			type: 2,
			parse: function(_context, direction) {
				switch (direction) {
					case "rtl": return 1;
					default: return 0;
				}
			}
		};
		var display = {
			name: "display",
			initialValue: "inline-block",
			prefix: false,
			type: 1,
			parse: function(_context, tokens) {
				return tokens.filter(isIdentToken).reduce(function(bit, token) {
					return bit | parseDisplayValue(token.value);
				}, 0);
			}
		};
		var parseDisplayValue = function(display) {
			switch (display) {
				case "block":
				case "-webkit-box": return 2;
				case "inline": return 4;
				case "run-in": return 8;
				case "flow": return 16;
				case "flow-root": return 32;
				case "table": return 64;
				case "flex":
				case "-webkit-flex": return 128;
				case "grid":
				case "-ms-grid": return 256;
				case "ruby": return 512;
				case "subgrid": return 1024;
				case "list-item": return 2048;
				case "table-row-group": return 4096;
				case "table-header-group": return 8192;
				case "table-footer-group": return 16384;
				case "table-row": return 32768;
				case "table-cell": return 65536;
				case "table-column-group": return 131072;
				case "table-column": return 262144;
				case "table-caption": return 524288;
				case "ruby-base": return 1048576;
				case "ruby-text": return 2097152;
				case "ruby-base-container": return 4194304;
				case "ruby-text-container": return 8388608;
				case "contents": return 16777216;
				case "inline-block": return 33554432;
				case "inline-list-item": return 67108864;
				case "inline-table": return 134217728;
				case "inline-flex": return 268435456;
				case "inline-grid": return 536870912;
			}
			return 0;
		};
		var float = {
			name: "float",
			initialValue: "none",
			prefix: false,
			type: 2,
			parse: function(_context, float) {
				switch (float) {
					case "left": return 1;
					case "right": return 2;
					case "inline-start": return 3;
					case "inline-end": return 4;
				}
				return 0;
			}
		};
		var letterSpacing = {
			name: "letter-spacing",
			initialValue: "0",
			prefix: false,
			type: 0,
			parse: function(_context, token) {
				if (token.type === 20 && token.value === "normal") return 0;
				if (token.type === 17) return token.number;
				if (token.type === 15) return token.number;
				return 0;
			}
		};
		var LINE_BREAK;
		(function(LINE_BREAK) {
			LINE_BREAK["NORMAL"] = "normal";
			LINE_BREAK["STRICT"] = "strict";
		})(LINE_BREAK || (LINE_BREAK = {}));
		var lineBreak = {
			name: "line-break",
			initialValue: "normal",
			prefix: false,
			type: 2,
			parse: function(_context, lineBreak) {
				switch (lineBreak) {
					case "strict": return LINE_BREAK.STRICT;
					default: return LINE_BREAK.NORMAL;
				}
			}
		};
		var lineHeight = {
			name: "line-height",
			initialValue: "normal",
			prefix: false,
			type: 4
		};
		var computeLineHeight = function(token, fontSize) {
			if (isIdentToken(token) && token.value === "normal") return 1.2 * fontSize;
			else if (token.type === 17) return fontSize * token.number;
			else if (isLengthPercentage(token)) return getAbsoluteValue(token, fontSize);
			return fontSize;
		};
		var listStyleImage = {
			name: "list-style-image",
			initialValue: "none",
			type: 0,
			prefix: false,
			parse: function(context, token) {
				if (token.type === 20 && token.value === "none") return null;
				return image.parse(context, token);
			}
		};
		var listStylePosition = {
			name: "list-style-position",
			initialValue: "outside",
			prefix: false,
			type: 2,
			parse: function(_context, position) {
				switch (position) {
					case "inside": return 0;
					default: return 1;
				}
			}
		};
		var listStyleType = {
			name: "list-style-type",
			initialValue: "none",
			prefix: false,
			type: 2,
			parse: function(_context, type) {
				switch (type) {
					case "disc": return 0;
					case "circle": return 1;
					case "square": return 2;
					case "decimal": return 3;
					case "cjk-decimal": return 4;
					case "decimal-leading-zero": return 5;
					case "lower-roman": return 6;
					case "upper-roman": return 7;
					case "lower-greek": return 8;
					case "lower-alpha": return 9;
					case "upper-alpha": return 10;
					case "arabic-indic": return 11;
					case "armenian": return 12;
					case "bengali": return 13;
					case "cambodian": return 14;
					case "cjk-earthly-branch": return 15;
					case "cjk-heavenly-stem": return 16;
					case "cjk-ideographic": return 17;
					case "devanagari": return 18;
					case "ethiopic-numeric": return 19;
					case "georgian": return 20;
					case "gujarati": return 21;
					case "gurmukhi": return 22;
					case "hebrew": return 22;
					case "hiragana": return 23;
					case "hiragana-iroha": return 24;
					case "japanese-formal": return 25;
					case "japanese-informal": return 26;
					case "kannada": return 27;
					case "katakana": return 28;
					case "katakana-iroha": return 29;
					case "khmer": return 30;
					case "korean-hangul-formal": return 31;
					case "korean-hanja-formal": return 32;
					case "korean-hanja-informal": return 33;
					case "lao": return 34;
					case "lower-armenian": return 35;
					case "malayalam": return 36;
					case "mongolian": return 37;
					case "myanmar": return 38;
					case "oriya": return 39;
					case "persian": return 40;
					case "simp-chinese-formal": return 41;
					case "simp-chinese-informal": return 42;
					case "tamil": return 43;
					case "telugu": return 44;
					case "thai": return 45;
					case "tibetan": return 46;
					case "trad-chinese-formal": return 47;
					case "trad-chinese-informal": return 48;
					case "upper-armenian": return 49;
					case "disclosure-open": return 50;
					case "disclosure-closed": return 51;
					default: return -1;
				}
			}
		};
		var marginForSide = function(side) {
			return {
				name: "margin-" + side,
				initialValue: "0",
				prefix: false,
				type: 4
			};
		};
		var marginTop = marginForSide("top");
		var marginRight = marginForSide("right");
		var marginBottom = marginForSide("bottom");
		var marginLeft = marginForSide("left");
		var overflow = {
			name: "overflow",
			initialValue: "visible",
			prefix: false,
			type: 1,
			parse: function(_context, tokens) {
				return tokens.filter(isIdentToken).map(function(overflow) {
					switch (overflow.value) {
						case "hidden": return 1;
						case "scroll": return 2;
						case "clip": return 3;
						case "auto": return 4;
						default: return 0;
					}
				});
			}
		};
		var overflowWrap = {
			name: "overflow-wrap",
			initialValue: "normal",
			prefix: false,
			type: 2,
			parse: function(_context, overflow) {
				switch (overflow) {
					case "break-word": return "break-word";
					default: return "normal";
				}
			}
		};
		var paddingForSide = function(side) {
			return {
				name: "padding-" + side,
				initialValue: "0",
				prefix: false,
				type: 3,
				format: "length-percentage"
			};
		};
		var paddingTop = paddingForSide("top");
		var paddingRight = paddingForSide("right");
		var paddingBottom = paddingForSide("bottom");
		var paddingLeft = paddingForSide("left");
		var textAlign = {
			name: "text-align",
			initialValue: "left",
			prefix: false,
			type: 2,
			parse: function(_context, textAlign) {
				switch (textAlign) {
					case "right": return 2;
					case "center":
					case "justify": return 1;
					default: return 0;
				}
			}
		};
		var position = {
			name: "position",
			initialValue: "static",
			prefix: false,
			type: 2,
			parse: function(_context, position) {
				switch (position) {
					case "relative": return 1;
					case "absolute": return 2;
					case "fixed": return 3;
					case "sticky": return 4;
				}
				return 0;
			}
		};
		var textShadow = {
			name: "text-shadow",
			initialValue: "none",
			type: 1,
			prefix: false,
			parse: function(context, tokens) {
				if (tokens.length === 1 && isIdentWithValue(tokens[0], "none")) return [];
				return parseFunctionArgs(tokens).map(function(values) {
					var shadow = {
						color: COLORS.TRANSPARENT,
						offsetX: ZERO_LENGTH,
						offsetY: ZERO_LENGTH,
						blur: ZERO_LENGTH
					};
					var c = 0;
					for (var i = 0; i < values.length; i++) {
						var token = values[i];
						if (isLength(token)) {
							if (c === 0) shadow.offsetX = token;
							else if (c === 1) shadow.offsetY = token;
							else shadow.blur = token;
							c++;
						} else shadow.color = color$1.parse(context, token);
					}
					return shadow;
				});
			}
		};
		var textTransform = {
			name: "text-transform",
			initialValue: "none",
			prefix: false,
			type: 2,
			parse: function(_context, textTransform) {
				switch (textTransform) {
					case "uppercase": return 2;
					case "lowercase": return 1;
					case "capitalize": return 3;
				}
				return 0;
			}
		};
		var transform$1 = {
			name: "transform",
			initialValue: "none",
			prefix: true,
			type: 0,
			parse: function(_context, token) {
				if (token.type === 20 && token.value === "none") return null;
				if (token.type === 18) {
					var transformFunction = SUPPORTED_TRANSFORM_FUNCTIONS[token.name];
					if (typeof transformFunction === "undefined") throw new Error("Attempting to parse an unsupported transform function \"" + token.name + "\"");
					return transformFunction(token.values);
				}
				return null;
			}
		};
		var matrix = function(args) {
			var values = args.filter(function(arg) {
				return arg.type === 17;
			}).map(function(arg) {
				return arg.number;
			});
			return values.length === 6 ? values : null;
		};
		var matrix3d = function(args) {
			var values = args.filter(function(arg) {
				return arg.type === 17;
			}).map(function(arg) {
				return arg.number;
			});
			var a1 = values[0], b1 = values[1];
			values[2];
			values[3];
			var a2 = values[4], b2 = values[5];
			values[6];
			values[7];
			values[8];
			values[9];
			values[10];
			values[11];
			var a4 = values[12], b4 = values[13];
			values[14];
			values[15];
			return values.length === 16 ? [
				a1,
				b1,
				a2,
				b2,
				a4,
				b4
			] : null;
		};
		var SUPPORTED_TRANSFORM_FUNCTIONS = {
			matrix,
			matrix3d
		};
		var DEFAULT_VALUE = {
			type: 16,
			number: 50,
			flags: FLAG_INTEGER
		};
		var DEFAULT = [DEFAULT_VALUE, DEFAULT_VALUE];
		var transformOrigin = {
			name: "transform-origin",
			initialValue: "50% 50%",
			prefix: true,
			type: 1,
			parse: function(_context, tokens) {
				var origins = tokens.filter(isLengthPercentage);
				if (origins.length !== 2) return DEFAULT;
				return [origins[0], origins[1]];
			}
		};
		var visibility = {
			name: "visible",
			initialValue: "none",
			prefix: false,
			type: 2,
			parse: function(_context, visibility) {
				switch (visibility) {
					case "hidden": return 1;
					case "collapse": return 2;
					default: return 0;
				}
			}
		};
		var WORD_BREAK;
		(function(WORD_BREAK) {
			WORD_BREAK["NORMAL"] = "normal";
			WORD_BREAK["BREAK_ALL"] = "break-all";
			WORD_BREAK["KEEP_ALL"] = "keep-all";
		})(WORD_BREAK || (WORD_BREAK = {}));
		var wordBreak = {
			name: "word-break",
			initialValue: "normal",
			prefix: false,
			type: 2,
			parse: function(_context, wordBreak) {
				switch (wordBreak) {
					case "break-all": return WORD_BREAK.BREAK_ALL;
					case "keep-all": return WORD_BREAK.KEEP_ALL;
					default: return WORD_BREAK.NORMAL;
				}
			}
		};
		var zIndex = {
			name: "z-index",
			initialValue: "auto",
			prefix: false,
			type: 0,
			parse: function(_context, token) {
				if (token.type === 20) return {
					auto: true,
					order: 0
				};
				if (isNumberToken(token)) return {
					auto: false,
					order: token.number
				};
				throw new Error("Invalid z-index number parsed");
			}
		};
		var time = {
			name: "time",
			parse: function(_context, value) {
				if (value.type === 15) switch (value.unit.toLowerCase()) {
					case "s": return 1e3 * value.number;
					case "ms": return value.number;
				}
				throw new Error("Unsupported time type");
			}
		};
		var opacity = {
			name: "opacity",
			initialValue: "1",
			type: 0,
			prefix: false,
			parse: function(_context, token) {
				if (isNumberToken(token)) return token.number;
				return 1;
			}
		};
		var textDecorationColor = {
			name: "text-decoration-color",
			initialValue: "transparent",
			prefix: false,
			type: 3,
			format: "color"
		};
		var textDecorationLine = {
			name: "text-decoration-line",
			initialValue: "none",
			prefix: false,
			type: 1,
			parse: function(_context, tokens) {
				return tokens.filter(isIdentToken).map(function(token) {
					switch (token.value) {
						case "underline": return 1;
						case "overline": return 2;
						case "line-through": return 3;
						case "none": return 4;
					}
					return 0;
				}).filter(function(line) {
					return line !== 0;
				});
			}
		};
		var fontFamily = {
			name: "font-family",
			initialValue: "",
			prefix: false,
			type: 1,
			parse: function(_context, tokens) {
				var accumulator = [];
				var results = [];
				tokens.forEach(function(token) {
					switch (token.type) {
						case 20:
						case 0:
							accumulator.push(token.value);
							break;
						case 17:
							accumulator.push(token.number.toString());
							break;
						case 4:
							results.push(accumulator.join(" "));
							accumulator.length = 0;
							break;
					}
				});
				if (accumulator.length) results.push(accumulator.join(" "));
				return results.map(function(result) {
					return result.indexOf(" ") === -1 ? result : "'" + result + "'";
				});
			}
		};
		var fontSize = {
			name: "font-size",
			initialValue: "0",
			prefix: false,
			type: 3,
			format: "length"
		};
		var fontWeight = {
			name: "font-weight",
			initialValue: "normal",
			type: 0,
			prefix: false,
			parse: function(_context, token) {
				if (isNumberToken(token)) return token.number;
				if (isIdentToken(token)) switch (token.value) {
					case "bold": return 700;
					default: return 400;
				}
				return 400;
			}
		};
		var fontVariant = {
			name: "font-variant",
			initialValue: "none",
			type: 1,
			prefix: false,
			parse: function(_context, tokens) {
				return tokens.filter(isIdentToken).map(function(token) {
					return token.value;
				});
			}
		};
		var fontStyle = {
			name: "font-style",
			initialValue: "normal",
			prefix: false,
			type: 2,
			parse: function(_context, overflow) {
				switch (overflow) {
					case "oblique": return "oblique";
					case "italic": return "italic";
					default: return "normal";
				}
			}
		};
		var contains = function(bit, value) {
			return (bit & value) !== 0;
		};
		var content = {
			name: "content",
			initialValue: "none",
			type: 1,
			prefix: false,
			parse: function(_context, tokens) {
				if (tokens.length === 0) return [];
				var first = tokens[0];
				if (first.type === 20 && first.value === "none") return [];
				return tokens;
			}
		};
		var counterIncrement = {
			name: "counter-increment",
			initialValue: "none",
			prefix: true,
			type: 1,
			parse: function(_context, tokens) {
				if (tokens.length === 0) return null;
				var first = tokens[0];
				if (first.type === 20 && first.value === "none") return null;
				var increments = [];
				var filtered = tokens.filter(nonWhiteSpace);
				for (var i = 0; i < filtered.length; i++) {
					var counter = filtered[i];
					var next = filtered[i + 1];
					if (counter.type === 20) {
						var increment = next && isNumberToken(next) ? next.number : 1;
						increments.push({
							counter: counter.value,
							increment
						});
					}
				}
				return increments;
			}
		};
		var counterReset = {
			name: "counter-reset",
			initialValue: "none",
			prefix: true,
			type: 1,
			parse: function(_context, tokens) {
				if (tokens.length === 0) return [];
				var resets = [];
				var filtered = tokens.filter(nonWhiteSpace);
				for (var i = 0; i < filtered.length; i++) {
					var counter = filtered[i];
					var next = filtered[i + 1];
					if (isIdentToken(counter) && counter.value !== "none") {
						var reset = next && isNumberToken(next) ? next.number : 0;
						resets.push({
							counter: counter.value,
							reset
						});
					}
				}
				return resets;
			}
		};
		var duration = {
			name: "duration",
			initialValue: "0s",
			prefix: false,
			type: 1,
			parse: function(context, tokens) {
				return tokens.filter(isDimensionToken).map(function(token) {
					return time.parse(context, token);
				});
			}
		};
		var quotes = {
			name: "quotes",
			initialValue: "none",
			prefix: true,
			type: 1,
			parse: function(_context, tokens) {
				if (tokens.length === 0) return null;
				var first = tokens[0];
				if (first.type === 20 && first.value === "none") return null;
				var quotes = [];
				var filtered = tokens.filter(isStringToken);
				if (filtered.length % 2 !== 0) return null;
				for (var i = 0; i < filtered.length; i += 2) {
					var open_1 = filtered[i].value;
					var close_1 = filtered[i + 1].value;
					quotes.push({
						open: open_1,
						close: close_1
					});
				}
				return quotes;
			}
		};
		var getQuote = function(quotes, depth, open) {
			if (!quotes) return "";
			var quote = quotes[Math.min(depth, quotes.length - 1)];
			if (!quote) return "";
			return open ? quote.open : quote.close;
		};
		var boxShadow = {
			name: "box-shadow",
			initialValue: "none",
			type: 1,
			prefix: false,
			parse: function(context, tokens) {
				if (tokens.length === 1 && isIdentWithValue(tokens[0], "none")) return [];
				return parseFunctionArgs(tokens).map(function(values) {
					var shadow = {
						color: 255,
						offsetX: ZERO_LENGTH,
						offsetY: ZERO_LENGTH,
						blur: ZERO_LENGTH,
						spread: ZERO_LENGTH,
						inset: false
					};
					var c = 0;
					for (var i = 0; i < values.length; i++) {
						var token = values[i];
						if (isIdentWithValue(token, "inset")) shadow.inset = true;
						else if (isLength(token)) {
							if (c === 0) shadow.offsetX = token;
							else if (c === 1) shadow.offsetY = token;
							else if (c === 2) shadow.blur = token;
							else shadow.spread = token;
							c++;
						} else shadow.color = color$1.parse(context, token);
					}
					return shadow;
				});
			}
		};
		var paintOrder = {
			name: "paint-order",
			initialValue: "normal",
			prefix: false,
			type: 1,
			parse: function(_context, tokens) {
				var DEFAULT_VALUE = [
					0,
					1,
					2
				];
				var layers = [];
				tokens.filter(isIdentToken).forEach(function(token) {
					switch (token.value) {
						case "stroke":
							layers.push(1);
							break;
						case "fill":
							layers.push(0);
							break;
						case "markers":
							layers.push(2);
							break;
					}
				});
				DEFAULT_VALUE.forEach(function(value) {
					if (layers.indexOf(value) === -1) layers.push(value);
				});
				return layers;
			}
		};
		var webkitTextStrokeColor = {
			name: "-webkit-text-stroke-color",
			initialValue: "currentcolor",
			prefix: false,
			type: 3,
			format: "color"
		};
		var webkitTextStrokeWidth = {
			name: "-webkit-text-stroke-width",
			initialValue: "0",
			type: 0,
			prefix: false,
			parse: function(_context, token) {
				if (isDimensionToken(token)) return token.number;
				return 0;
			}
		};
		var CSSParsedDeclaration = function() {
			function CSSParsedDeclaration(context, declaration) {
				var _a, _b;
				this.animationDuration = parse(context, duration, declaration.animationDuration);
				this.backgroundClip = parse(context, backgroundClip, declaration.backgroundClip);
				this.backgroundColor = parse(context, backgroundColor, declaration.backgroundColor);
				this.backgroundImage = parse(context, backgroundImage, declaration.backgroundImage);
				this.backgroundOrigin = parse(context, backgroundOrigin, declaration.backgroundOrigin);
				this.backgroundPosition = parse(context, backgroundPosition, declaration.backgroundPosition);
				this.backgroundRepeat = parse(context, backgroundRepeat, declaration.backgroundRepeat);
				this.backgroundSize = parse(context, backgroundSize, declaration.backgroundSize);
				this.borderTopColor = parse(context, borderTopColor, declaration.borderTopColor);
				this.borderRightColor = parse(context, borderRightColor, declaration.borderRightColor);
				this.borderBottomColor = parse(context, borderBottomColor, declaration.borderBottomColor);
				this.borderLeftColor = parse(context, borderLeftColor, declaration.borderLeftColor);
				this.borderTopLeftRadius = parse(context, borderTopLeftRadius, declaration.borderTopLeftRadius);
				this.borderTopRightRadius = parse(context, borderTopRightRadius, declaration.borderTopRightRadius);
				this.borderBottomRightRadius = parse(context, borderBottomRightRadius, declaration.borderBottomRightRadius);
				this.borderBottomLeftRadius = parse(context, borderBottomLeftRadius, declaration.borderBottomLeftRadius);
				this.borderTopStyle = parse(context, borderTopStyle, declaration.borderTopStyle);
				this.borderRightStyle = parse(context, borderRightStyle, declaration.borderRightStyle);
				this.borderBottomStyle = parse(context, borderBottomStyle, declaration.borderBottomStyle);
				this.borderLeftStyle = parse(context, borderLeftStyle, declaration.borderLeftStyle);
				this.borderTopWidth = parse(context, borderTopWidth, declaration.borderTopWidth);
				this.borderRightWidth = parse(context, borderRightWidth, declaration.borderRightWidth);
				this.borderBottomWidth = parse(context, borderBottomWidth, declaration.borderBottomWidth);
				this.borderLeftWidth = parse(context, borderLeftWidth, declaration.borderLeftWidth);
				this.boxShadow = parse(context, boxShadow, declaration.boxShadow);
				this.color = parse(context, color, declaration.color);
				this.direction = parse(context, direction, declaration.direction);
				this.display = parse(context, display, declaration.display);
				this.float = parse(context, float, declaration.cssFloat);
				this.fontFamily = parse(context, fontFamily, declaration.fontFamily);
				this.fontSize = parse(context, fontSize, declaration.fontSize);
				this.fontStyle = parse(context, fontStyle, declaration.fontStyle);
				this.fontVariant = parse(context, fontVariant, declaration.fontVariant);
				this.fontWeight = parse(context, fontWeight, declaration.fontWeight);
				this.letterSpacing = parse(context, letterSpacing, declaration.letterSpacing);
				this.lineBreak = parse(context, lineBreak, declaration.lineBreak);
				this.lineHeight = parse(context, lineHeight, declaration.lineHeight);
				this.listStyleImage = parse(context, listStyleImage, declaration.listStyleImage);
				this.listStylePosition = parse(context, listStylePosition, declaration.listStylePosition);
				this.listStyleType = parse(context, listStyleType, declaration.listStyleType);
				this.marginTop = parse(context, marginTop, declaration.marginTop);
				this.marginRight = parse(context, marginRight, declaration.marginRight);
				this.marginBottom = parse(context, marginBottom, declaration.marginBottom);
				this.marginLeft = parse(context, marginLeft, declaration.marginLeft);
				this.opacity = parse(context, opacity, declaration.opacity);
				var overflowTuple = parse(context, overflow, declaration.overflow);
				this.overflowX = overflowTuple[0];
				this.overflowY = overflowTuple[overflowTuple.length > 1 ? 1 : 0];
				this.overflowWrap = parse(context, overflowWrap, declaration.overflowWrap);
				this.paddingTop = parse(context, paddingTop, declaration.paddingTop);
				this.paddingRight = parse(context, paddingRight, declaration.paddingRight);
				this.paddingBottom = parse(context, paddingBottom, declaration.paddingBottom);
				this.paddingLeft = parse(context, paddingLeft, declaration.paddingLeft);
				this.paintOrder = parse(context, paintOrder, declaration.paintOrder);
				this.position = parse(context, position, declaration.position);
				this.textAlign = parse(context, textAlign, declaration.textAlign);
				this.textDecorationColor = parse(context, textDecorationColor, (_a = declaration.textDecorationColor) !== null && _a !== void 0 ? _a : declaration.color);
				this.textDecorationLine = parse(context, textDecorationLine, (_b = declaration.textDecorationLine) !== null && _b !== void 0 ? _b : declaration.textDecoration);
				this.textShadow = parse(context, textShadow, declaration.textShadow);
				this.textTransform = parse(context, textTransform, declaration.textTransform);
				this.transform = parse(context, transform$1, declaration.transform);
				this.transformOrigin = parse(context, transformOrigin, declaration.transformOrigin);
				this.visibility = parse(context, visibility, declaration.visibility);
				this.webkitTextStrokeColor = parse(context, webkitTextStrokeColor, declaration.webkitTextStrokeColor);
				this.webkitTextStrokeWidth = parse(context, webkitTextStrokeWidth, declaration.webkitTextStrokeWidth);
				this.wordBreak = parse(context, wordBreak, declaration.wordBreak);
				this.zIndex = parse(context, zIndex, declaration.zIndex);
			}
			CSSParsedDeclaration.prototype.isVisible = function() {
				return this.display > 0 && this.opacity > 0 && this.visibility === 0;
			};
			CSSParsedDeclaration.prototype.isTransparent = function() {
				return isTransparent(this.backgroundColor);
			};
			CSSParsedDeclaration.prototype.isTransformed = function() {
				return this.transform !== null;
			};
			CSSParsedDeclaration.prototype.isPositioned = function() {
				return this.position !== 0;
			};
			CSSParsedDeclaration.prototype.isPositionedWithZIndex = function() {
				return this.isPositioned() && !this.zIndex.auto;
			};
			CSSParsedDeclaration.prototype.isFloating = function() {
				return this.float !== 0;
			};
			CSSParsedDeclaration.prototype.isInlineLevel = function() {
				return contains(this.display, 4) || contains(this.display, 33554432) || contains(this.display, 268435456) || contains(this.display, 536870912) || contains(this.display, 67108864) || contains(this.display, 134217728);
			};
			return CSSParsedDeclaration;
		}();
		var CSSParsedPseudoDeclaration = function() {
			function CSSParsedPseudoDeclaration(context, declaration) {
				this.content = parse(context, content, declaration.content);
				this.quotes = parse(context, quotes, declaration.quotes);
			}
			return CSSParsedPseudoDeclaration;
		}();
		var CSSParsedCounterDeclaration = function() {
			function CSSParsedCounterDeclaration(context, declaration) {
				this.counterIncrement = parse(context, counterIncrement, declaration.counterIncrement);
				this.counterReset = parse(context, counterReset, declaration.counterReset);
			}
			return CSSParsedCounterDeclaration;
		}();
		var parse = function(context, descriptor, style) {
			var tokenizer = new Tokenizer();
			var value = style !== null && typeof style !== "undefined" ? style.toString() : descriptor.initialValue;
			tokenizer.write(value);
			var parser = new Parser(tokenizer.read());
			switch (descriptor.type) {
				case 2:
					var token = parser.parseComponentValue();
					return descriptor.parse(context, isIdentToken(token) ? token.value : descriptor.initialValue);
				case 0: return descriptor.parse(context, parser.parseComponentValue());
				case 1: return descriptor.parse(context, parser.parseComponentValues());
				case 4: return parser.parseComponentValue();
				case 3:
					switch (descriptor.format) {
						case "angle": return angle.parse(context, parser.parseComponentValue());
						case "color": return color$1.parse(context, parser.parseComponentValue());
						case "image": return image.parse(context, parser.parseComponentValue());
						case "length":
							var length_1 = parser.parseComponentValue();
							return isLength(length_1) ? length_1 : ZERO_LENGTH;
						case "length-percentage":
							var value_1 = parser.parseComponentValue();
							return isLengthPercentage(value_1) ? value_1 : ZERO_LENGTH;
						case "time": return time.parse(context, parser.parseComponentValue());
					}
					break;
			}
		};
		var elementDebuggerAttribute = "data-html2canvas-debug";
		var getElementDebugType = function(element) {
			switch (element.getAttribute(elementDebuggerAttribute)) {
				case "all": return 1;
				case "clone": return 2;
				case "parse": return 3;
				case "render": return 4;
				default: return 0;
			}
		};
		var isDebugging = function(element, type) {
			var elementType = getElementDebugType(element);
			return elementType === 1 || type === elementType;
		};
		var ElementContainer = function() {
			function ElementContainer(context, element) {
				this.context = context;
				this.textNodes = [];
				this.elements = [];
				this.flags = 0;
				if (isDebugging(element, 3)) debugger;
				this.styles = new CSSParsedDeclaration(context, window.getComputedStyle(element, null));
				if (isHTMLElementNode(element)) {
					if (this.styles.animationDuration.some(function(duration) {
						return duration > 0;
					})) element.style.animationDuration = "0s";
					if (this.styles.transform !== null) element.style.transform = "none";
				}
				this.bounds = parseBounds(this.context, element);
				if (isDebugging(element, 4)) this.flags |= 16;
			}
			return ElementContainer;
		}();
		var base64 = "AAAAAAAAAAAAEA4AGBkAAFAaAAACAAAAAAAIABAAGAAwADgACAAQAAgAEAAIABAACAAQAAgAEAAIABAACAAQAAgAEAAIABAAQABIAEQATAAIABAACAAQAAgAEAAIABAAVABcAAgAEAAIABAACAAQAGAAaABwAHgAgACIAI4AlgAIABAAmwCjAKgAsAC2AL4AvQDFAMoA0gBPAVYBWgEIAAgACACMANoAYgFkAWwBdAF8AX0BhQGNAZUBlgGeAaMBlQGWAasBswF8AbsBwwF0AcsBYwHTAQgA2wG/AOMBdAF8AekB8QF0AfkB+wHiAHQBfAEIAAMC5gQIAAsCEgIIAAgAFgIeAggAIgIpAggAMQI5AkACygEIAAgASAJQAlgCYAIIAAgACAAKBQoFCgUTBRMFGQUrBSsFCAAIAAgACAAIAAgACAAIAAgACABdAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABoAmgCrwGvAQgAbgJ2AggAHgEIAAgACADnAXsCCAAIAAgAgwIIAAgACAAIAAgACACKAggAkQKZAggAPADJAAgAoQKkAqwCsgK6AsICCADJAggA0AIIAAgACAAIANYC3gIIAAgACAAIAAgACABAAOYCCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAkASoB+QIEAAgACAA8AEMCCABCBQgACABJBVAFCAAIAAgACAAIAAgACAAIAAgACABTBVoFCAAIAFoFCABfBWUFCAAIAAgACAAIAAgAbQUIAAgACAAIAAgACABzBXsFfQWFBYoFigWKBZEFigWKBYoFmAWfBaYFrgWxBbkFCAAIAAgACAAIAAgACAAIAAgACAAIAMEFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAMgFCADQBQgACAAIAAgACAAIAAgACAAIAAgACAAIAO4CCAAIAAgAiQAIAAgACABAAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAD0AggACAD8AggACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIANYFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAMDvwAIAAgAJAIIAAgACAAIAAgACAAIAAgACwMTAwgACAB9BOsEGwMjAwgAKwMyAwsFYgE3A/MEPwMIAEUDTQNRAwgAWQOsAGEDCAAIAAgACAAIAAgACABpAzQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFIQUoBSwFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABtAwgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABMAEwACAAIAAgACAAIABgACAAIAAgACAC/AAgACAAyAQgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACAAIAAwAAgACAAIAAgACAAIAAgACAAIAAAARABIAAgACAAIABQASAAIAAgAIABwAEAAjgCIABsAqAC2AL0AigDQAtwC+IJIQqVAZUBWQqVAZUBlQGVAZUBlQGrC5UBlQGVAZUBlQGVAZUBlQGVAXsKlQGVAbAK6wsrDGUMpQzlDJUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAfAKAAuZA64AtwCJALoC6ADwAAgAuACgA/oEpgO6AqsD+AAIAAgAswMIAAgACAAIAIkAuwP5AfsBwwPLAwgACAAIAAgACADRA9kDCAAIAOED6QMIAAgACAAIAAgACADuA/YDCAAIAP4DyQAIAAgABgQIAAgAXQAOBAgACAAIAAgACAAIABMECAAIAAgACAAIAAgACAD8AAQBCAAIAAgAGgQiBCoECAExBAgAEAEIAAgACAAIAAgACAAIAAgACAAIAAgACAA4BAgACABABEYECAAIAAgATAQYAQgAVAQIAAgACAAIAAgACAAIAAgACAAIAFoECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAOQEIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAB+BAcACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAEABhgSMBAgACAAIAAgAlAQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAwAEAAQABAADAAMAAwADAAQABAAEAAQABAAEAAQABHATAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAdQMIAAgACAAIAAgACAAIAMkACAAIAAgAfQMIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACFA4kDCAAIAAgACAAIAOcBCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAIcDCAAIAAgACAAIAAgACAAIAAgACAAIAJEDCAAIAAgACADFAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABgBAgAZgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAbAQCBXIECAAIAHkECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABAAJwEQACjBKoEsgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAC6BMIECAAIAAgACAAIAAgACABmBAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAxwQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAGYECAAIAAgAzgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBd0FXwUIAOIF6gXxBYoF3gT5BQAGCAaKBYoFigWKBYoFigWKBYoFigWKBYoFigXWBIoFigWKBYoFigWKBYoFigWKBYsFEAaKBYoFigWKBYoFigWKBRQGCACKBYoFigWKBQgACAAIANEECAAIABgGigUgBggAJgYIAC4GMwaKBYoF0wQ3Bj4GigWKBYoFigWKBYoFigWKBYoFigWKBYoFigUIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWLBf///////wQABAAEAAQABAAEAAQABAAEAAQAAwAEAAQAAgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAQADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUAAAAFAAUAAAAFAAUAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAQAAAAUABQAFAAUABQAFAAAAAAAFAAUAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAFAAUAAQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAAABwAHAAcAAAAHAAcABwAFAAEAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAcABwAFAAUAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAQABAAAAAAAAAAAAAAAFAAUABQAFAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAHAAcAAAAHAAcAAAAAAAUABQAHAAUAAQAHAAEABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwABAAUABQAFAAUAAAAAAAAAAAAAAAEAAQABAAEAAQABAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABQANAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAABQAHAAUABQAFAAAAAAAAAAcABQAFAAUABQAFAAQABAAEAAQABAAEAAQABAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUAAAAFAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAUAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAcABwAFAAcABwAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUABwAHAAUABQAFAAUAAAAAAAcABwAAAAAABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAAAAAAAAAAABQAFAAAAAAAFAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAFAAUABQAFAAUAAAAFAAUABwAAAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABwAFAAUABQAFAAAAAAAHAAcAAAAAAAcABwAFAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAAAAAAAAAHAAcABwAAAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAUABQAFAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAHAAcABQAHAAcAAAAFAAcABwAAAAcABwAFAAUAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAFAAcABwAFAAUABQAAAAUAAAAHAAcABwAHAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAHAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUAAAAFAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAUAAAAFAAUAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABwAFAAUABQAFAAUABQAAAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABQAFAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAFAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAHAAUABQAFAAUABQAFAAUABwAHAAcABwAHAAcABwAHAAUABwAHAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABwAHAAcABwAFAAUABwAHAAcAAAAAAAAAAAAHAAcABQAHAAcABwAHAAcABwAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAUABQAFAAUABQAFAAUAAAAFAAAABQAAAAAABQAFAAUABQAFAAUABQAFAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAUABQAFAAUABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABwAFAAcABwAHAAcABwAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAUABQAFAAUABwAHAAUABQAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABQAFAAcABwAHAAUABwAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAcABQAFAAUABQAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAAAAAABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAAAAAAAAAFAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAUABQAHAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAFAAUABQAFAAcABwAFAAUABwAHAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAcABwAFAAUABwAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABQAAAAAABQAFAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAcABwAAAAAAAAAAAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAcABwAFAAcABwAAAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAFAAUABQAAAAUABQAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABwAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAHAAcABQAHAAUABQAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAAABwAHAAAAAAAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAFAAUABwAFAAcABwAFAAcABQAFAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAAAAAABwAHAAcABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAFAAcABwAFAAUABQAFAAUABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAUABQAFAAcABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABQAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAAAAAAFAAUABwAHAAcABwAFAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAHAAUABQAFAAUABQAFAAUABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAABQAAAAUABQAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAHAAcAAAAFAAUAAAAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABQAFAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAABQAFAAUABQAFAAUABQAAAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAFAAUABQAFAAUADgAOAA4ADgAOAA4ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAMAAwADAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAAAAAAAAAAAAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAAAAAAAAAAAAsADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwACwAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAADgAOAA4AAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAAAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4AAAAOAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAAAAAAAAAAAA4AAAAOAAAAAAAAAAAADgAOAA4AAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAA=";
		var chars$1 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
		var lookup$1 = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
		for (var i$1 = 0; i$1 < chars$1.length; i$1++) lookup$1[chars$1.charCodeAt(i$1)] = i$1;
		var decode = function(base64) {
			var bufferLength = base64.length * .75, len = base64.length, i, p = 0, encoded1, encoded2, encoded3, encoded4;
			if (base64[base64.length - 1] === "=") {
				bufferLength--;
				if (base64[base64.length - 2] === "=") bufferLength--;
			}
			var buffer = typeof ArrayBuffer !== "undefined" && typeof Uint8Array !== "undefined" && typeof Uint8Array.prototype.slice !== "undefined" ? new ArrayBuffer(bufferLength) : new Array(bufferLength);
			var bytes = Array.isArray(buffer) ? buffer : new Uint8Array(buffer);
			for (i = 0; i < len; i += 4) {
				encoded1 = lookup$1[base64.charCodeAt(i)];
				encoded2 = lookup$1[base64.charCodeAt(i + 1)];
				encoded3 = lookup$1[base64.charCodeAt(i + 2)];
				encoded4 = lookup$1[base64.charCodeAt(i + 3)];
				bytes[p++] = encoded1 << 2 | encoded2 >> 4;
				bytes[p++] = (encoded2 & 15) << 4 | encoded3 >> 2;
				bytes[p++] = (encoded3 & 3) << 6 | encoded4 & 63;
			}
			return buffer;
		};
		var polyUint16Array = function(buffer) {
			var length = buffer.length;
			var bytes = [];
			for (var i = 0; i < length; i += 2) bytes.push(buffer[i + 1] << 8 | buffer[i]);
			return bytes;
		};
		var polyUint32Array = function(buffer) {
			var length = buffer.length;
			var bytes = [];
			for (var i = 0; i < length; i += 4) bytes.push(buffer[i + 3] << 24 | buffer[i + 2] << 16 | buffer[i + 1] << 8 | buffer[i]);
			return bytes;
		};
		/** Shift size for getting the index-2 table offset. */
		var UTRIE2_SHIFT_2 = 5;
		/** Shift size for getting the index-1 table offset. */
		var UTRIE2_SHIFT_1 = 11;
		/**
		* Shift size for shifting left the index array values.
		* Increases possible data size with 16-bit index values at the cost
		* of compactability.
		* This requires data blocks to be aligned by UTRIE2_DATA_GRANULARITY.
		*/
		var UTRIE2_INDEX_SHIFT = 2;
		/**
		* Difference between the two shift sizes,
		* for getting an index-1 offset from an index-2 offset. 6=11-5
		*/
		var UTRIE2_SHIFT_1_2 = UTRIE2_SHIFT_1 - UTRIE2_SHIFT_2;
		/**
		* The part of the index-2 table for U+D800..U+DBFF stores values for
		* lead surrogate code _units_ not code _points_.
		* Values for lead surrogate code _points_ are indexed with this portion of the table.
		* Length=32=0x20=0x400>>UTRIE2_SHIFT_2. (There are 1024=0x400 lead surrogates.)
		*/
		var UTRIE2_LSCP_INDEX_2_OFFSET = 65536 >> UTRIE2_SHIFT_2;
		/** Mask for getting the lower bits for the in-data-block offset. */
		var UTRIE2_DATA_MASK = (1 << UTRIE2_SHIFT_2) - 1;
		/**
		* The index-1 table, only used for supplementary code points, at offset 2112=0x840.
		* Variable length, for code points up to highStart, where the last single-value range starts.
		* Maximum length 512=0x200=0x100000>>UTRIE2_SHIFT_1.
		* (For 0x100000 supplementary code points U+10000..U+10ffff.)
		*
		* The part of the index-2 table for supplementary code points starts
		* after this index-1 table.
		*
		* Both the index-1 table and the following part of the index-2 table
		* are omitted completely if there is only BMP data.
		*/
		var UTRIE2_INDEX_1_OFFSET = UTRIE2_LSCP_INDEX_2_OFFSET + (1024 >> UTRIE2_SHIFT_2) + 32;
		/**
		* Number of index-1 entries for the BMP. 32=0x20
		* This part of the index-1 table is omitted from the serialized form.
		*/
		var UTRIE2_OMITTED_BMP_INDEX_1_LENGTH = 65536 >> UTRIE2_SHIFT_1;
		/** Mask for getting the lower bits for the in-index-2-block offset. */
		var UTRIE2_INDEX_2_MASK = (1 << UTRIE2_SHIFT_1_2) - 1;
		var slice16 = function(view, start, end) {
			if (view.slice) return view.slice(start, end);
			return new Uint16Array(Array.prototype.slice.call(view, start, end));
		};
		var slice32 = function(view, start, end) {
			if (view.slice) return view.slice(start, end);
			return new Uint32Array(Array.prototype.slice.call(view, start, end));
		};
		var createTrieFromBase64 = function(base64, _byteLength) {
			var buffer = decode(base64);
			var view32 = Array.isArray(buffer) ? polyUint32Array(buffer) : new Uint32Array(buffer);
			var view16 = Array.isArray(buffer) ? polyUint16Array(buffer) : new Uint16Array(buffer);
			var headerLength = 24;
			var index = slice16(view16, headerLength / 2, view32[4] / 2);
			var data = view32[5] === 2 ? slice16(view16, (headerLength + view32[4]) / 2) : slice32(view32, Math.ceil((headerLength + view32[4]) / 4));
			return new Trie(view32[0], view32[1], view32[2], view32[3], index, data);
		};
		var Trie = function() {
			function Trie(initialValue, errorValue, highStart, highValueIndex, index, data) {
				this.initialValue = initialValue;
				this.errorValue = errorValue;
				this.highStart = highStart;
				this.highValueIndex = highValueIndex;
				this.index = index;
				this.data = data;
			}
			/**
			* Get the value for a code point as stored in the Trie.
			*
			* @param codePoint the code point
			* @return the value
			*/
			Trie.prototype.get = function(codePoint) {
				var ix;
				if (codePoint >= 0) {
					if (codePoint < 55296 || codePoint > 56319 && codePoint <= 65535) {
						ix = this.index[codePoint >> UTRIE2_SHIFT_2];
						ix = (ix << UTRIE2_INDEX_SHIFT) + (codePoint & UTRIE2_DATA_MASK);
						return this.data[ix];
					}
					if (codePoint <= 65535) {
						ix = this.index[UTRIE2_LSCP_INDEX_2_OFFSET + (codePoint - 55296 >> UTRIE2_SHIFT_2)];
						ix = (ix << UTRIE2_INDEX_SHIFT) + (codePoint & UTRIE2_DATA_MASK);
						return this.data[ix];
					}
					if (codePoint < this.highStart) {
						ix = UTRIE2_INDEX_1_OFFSET - UTRIE2_OMITTED_BMP_INDEX_1_LENGTH + (codePoint >> UTRIE2_SHIFT_1);
						ix = this.index[ix];
						ix += codePoint >> UTRIE2_SHIFT_2 & UTRIE2_INDEX_2_MASK;
						ix = this.index[ix];
						ix = (ix << UTRIE2_INDEX_SHIFT) + (codePoint & UTRIE2_DATA_MASK);
						return this.data[ix];
					}
					if (codePoint <= 1114111) return this.data[this.highValueIndex];
				}
				return this.errorValue;
			};
			return Trie;
		}();
		var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
		var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);
		for (var i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;
		var Prepend = 1;
		var CR = 2;
		var LF = 3;
		var Control = 4;
		var Extend = 5;
		var SpacingMark = 7;
		var L = 8;
		var V = 9;
		var T = 10;
		var LV = 11;
		var LVT = 12;
		var ZWJ = 13;
		var Extended_Pictographic = 14;
		var RI = 15;
		var toCodePoints = function(str) {
			var codePoints = [];
			var i = 0;
			var length = str.length;
			while (i < length) {
				var value = str.charCodeAt(i++);
				if (value >= 55296 && value <= 56319 && i < length) {
					var extra = str.charCodeAt(i++);
					if ((extra & 64512) === 56320) codePoints.push(((value & 1023) << 10) + (extra & 1023) + 65536);
					else {
						codePoints.push(value);
						i--;
					}
				} else codePoints.push(value);
			}
			return codePoints;
		};
		var fromCodePoint = function() {
			var codePoints = [];
			for (var _i = 0; _i < arguments.length; _i++) codePoints[_i] = arguments[_i];
			if (String.fromCodePoint) return String.fromCodePoint.apply(String, codePoints);
			var length = codePoints.length;
			if (!length) return "";
			var codeUnits = [];
			var index = -1;
			var result = "";
			while (++index < length) {
				var codePoint = codePoints[index];
				if (codePoint <= 65535) codeUnits.push(codePoint);
				else {
					codePoint -= 65536;
					codeUnits.push((codePoint >> 10) + 55296, codePoint % 1024 + 56320);
				}
				if (index + 1 === length || codeUnits.length > 16384) {
					result += String.fromCharCode.apply(String, codeUnits);
					codeUnits.length = 0;
				}
			}
			return result;
		};
		var UnicodeTrie = createTrieFromBase64(base64);
		var BREAK_NOT_ALLOWED = "×";
		var BREAK_ALLOWED = "÷";
		var codePointToClass = function(codePoint) {
			return UnicodeTrie.get(codePoint);
		};
		var _graphemeBreakAtIndex = function(_codePoints, classTypes, index) {
			var prevIndex = index - 2;
			var prev = classTypes[prevIndex];
			var current = classTypes[index - 1];
			var next = classTypes[index];
			if (current === CR && next === LF) return BREAK_NOT_ALLOWED;
			if (current === CR || current === LF || current === Control) return BREAK_ALLOWED;
			if (next === CR || next === LF || next === Control) return BREAK_ALLOWED;
			if (current === L && [
				L,
				V,
				LV,
				LVT
			].indexOf(next) !== -1) return BREAK_NOT_ALLOWED;
			if ((current === LV || current === V) && (next === V || next === T)) return BREAK_NOT_ALLOWED;
			if ((current === LVT || current === T) && next === T) return BREAK_NOT_ALLOWED;
			if (next === ZWJ || next === Extend) return BREAK_NOT_ALLOWED;
			if (next === SpacingMark) return BREAK_NOT_ALLOWED;
			if (current === Prepend) return BREAK_NOT_ALLOWED;
			if (current === ZWJ && next === Extended_Pictographic) {
				while (prev === Extend) prev = classTypes[--prevIndex];
				if (prev === Extended_Pictographic) return BREAK_NOT_ALLOWED;
			}
			if (current === RI && next === RI) {
				var countRI = 0;
				while (prev === RI) {
					countRI++;
					prev = classTypes[--prevIndex];
				}
				if (countRI % 2 === 0) return BREAK_NOT_ALLOWED;
			}
			return BREAK_ALLOWED;
		};
		var GraphemeBreaker = function(str) {
			var codePoints = toCodePoints(str);
			var length = codePoints.length;
			var index = 0;
			var lastEnd = 0;
			var classTypes = codePoints.map(codePointToClass);
			return { next: function() {
				if (index >= length) return {
					done: true,
					value: null
				};
				var graphemeBreak = BREAK_NOT_ALLOWED;
				while (index < length && (graphemeBreak = _graphemeBreakAtIndex(codePoints, classTypes, ++index)) === BREAK_NOT_ALLOWED);
				if (graphemeBreak !== BREAK_NOT_ALLOWED || index === length) {
					var value = fromCodePoint.apply(null, codePoints.slice(lastEnd, index));
					lastEnd = index;
					return {
						value,
						done: false
					};
				}
				return {
					done: true,
					value: null
				};
			} };
		};
		var splitGraphemes = function(str) {
			var breaker = GraphemeBreaker(str);
			var graphemes = [];
			var bk;
			while (!(bk = breaker.next()).done) if (bk.value) graphemes.push(bk.value.slice());
			return graphemes;
		};
		var testRangeBounds = function(document) {
			var TEST_HEIGHT = 123;
			if (document.createRange) {
				var range = document.createRange();
				if (range.getBoundingClientRect) {
					var testElement = document.createElement("boundtest");
					testElement.style.height = TEST_HEIGHT + "px";
					testElement.style.display = "block";
					document.body.appendChild(testElement);
					range.selectNode(testElement);
					var rangeBounds = range.getBoundingClientRect();
					var rangeHeight = Math.round(rangeBounds.height);
					document.body.removeChild(testElement);
					if (rangeHeight === TEST_HEIGHT) return true;
				}
			}
			return false;
		};
		var testIOSLineBreak = function(document) {
			var testElement = document.createElement("boundtest");
			testElement.style.width = "50px";
			testElement.style.display = "block";
			testElement.style.fontSize = "12px";
			testElement.style.letterSpacing = "0px";
			testElement.style.wordSpacing = "0px";
			document.body.appendChild(testElement);
			var range = document.createRange();
			testElement.innerHTML = typeof "".repeat === "function" ? "&#128104;".repeat(10) : "";
			var node = testElement.firstChild;
			var textList = toCodePoints$1(node.data).map(function(i) {
				return fromCodePoint$1(i);
			});
			var offset = 0;
			var prev = {};
			var supports = textList.every(function(text, i) {
				range.setStart(node, offset);
				range.setEnd(node, offset + text.length);
				var rect = range.getBoundingClientRect();
				offset += text.length;
				var boundAhead = rect.x > prev.x || rect.y > prev.y;
				prev = rect;
				if (i === 0) return true;
				return boundAhead;
			});
			document.body.removeChild(testElement);
			return supports;
		};
		var testCORS = function() {
			return typeof new Image().crossOrigin !== "undefined";
		};
		var testResponseType = function() {
			return typeof new XMLHttpRequest().responseType === "string";
		};
		var testSVG = function(document) {
			var img = new Image();
			var canvas = document.createElement("canvas");
			var ctx = canvas.getContext("2d");
			if (!ctx) return false;
			img.src = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'></svg>";
			try {
				ctx.drawImage(img, 0, 0);
				canvas.toDataURL();
			} catch (e) {
				return false;
			}
			return true;
		};
		var isGreenPixel = function(data) {
			return data[0] === 0 && data[1] === 255 && data[2] === 0 && data[3] === 255;
		};
		var testForeignObject = function(document) {
			var canvas = document.createElement("canvas");
			var size = 100;
			canvas.width = size;
			canvas.height = size;
			var ctx = canvas.getContext("2d");
			if (!ctx) return Promise.reject(false);
			ctx.fillStyle = "rgb(0, 255, 0)";
			ctx.fillRect(0, 0, size, size);
			var img = new Image();
			var greenImageSrc = canvas.toDataURL();
			img.src = greenImageSrc;
			var svg = createForeignObjectSVG(size, size, 0, 0, img);
			ctx.fillStyle = "red";
			ctx.fillRect(0, 0, size, size);
			return loadSerializedSVG$1(svg).then(function(img) {
				ctx.drawImage(img, 0, 0);
				var data = ctx.getImageData(0, 0, size, size).data;
				ctx.fillStyle = "red";
				ctx.fillRect(0, 0, size, size);
				var node = document.createElement("div");
				node.style.backgroundImage = "url(" + greenImageSrc + ")";
				node.style.height = size + "px";
				return isGreenPixel(data) ? loadSerializedSVG$1(createForeignObjectSVG(size, size, 0, 0, node)) : Promise.reject(false);
			}).then(function(img) {
				ctx.drawImage(img, 0, 0);
				return isGreenPixel(ctx.getImageData(0, 0, size, size).data);
			}).catch(function() {
				return false;
			});
		};
		var createForeignObjectSVG = function(width, height, x, y, node) {
			var xmlns = "http://www.w3.org/2000/svg";
			var svg = document.createElementNS(xmlns, "svg");
			var foreignObject = document.createElementNS(xmlns, "foreignObject");
			svg.setAttributeNS(null, "width", width.toString());
			svg.setAttributeNS(null, "height", height.toString());
			foreignObject.setAttributeNS(null, "width", "100%");
			foreignObject.setAttributeNS(null, "height", "100%");
			foreignObject.setAttributeNS(null, "x", x.toString());
			foreignObject.setAttributeNS(null, "y", y.toString());
			foreignObject.setAttributeNS(null, "externalResourcesRequired", "true");
			svg.appendChild(foreignObject);
			foreignObject.appendChild(node);
			return svg;
		};
		var loadSerializedSVG$1 = function(svg) {
			return new Promise(function(resolve, reject) {
				var img = new Image();
				img.onload = function() {
					return resolve(img);
				};
				img.onerror = reject;
				img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
			});
		};
		var FEATURES = {
			get SUPPORT_RANGE_BOUNDS() {
				var value = testRangeBounds(document);
				Object.defineProperty(FEATURES, "SUPPORT_RANGE_BOUNDS", { value });
				return value;
			},
			get SUPPORT_WORD_BREAKING() {
				var value = FEATURES.SUPPORT_RANGE_BOUNDS && testIOSLineBreak(document);
				Object.defineProperty(FEATURES, "SUPPORT_WORD_BREAKING", { value });
				return value;
			},
			get SUPPORT_SVG_DRAWING() {
				var value = testSVG(document);
				Object.defineProperty(FEATURES, "SUPPORT_SVG_DRAWING", { value });
				return value;
			},
			get SUPPORT_FOREIGNOBJECT_DRAWING() {
				var value = typeof Array.from === "function" && typeof window.fetch === "function" ? testForeignObject(document) : Promise.resolve(false);
				Object.defineProperty(FEATURES, "SUPPORT_FOREIGNOBJECT_DRAWING", { value });
				return value;
			},
			get SUPPORT_CORS_IMAGES() {
				var value = testCORS();
				Object.defineProperty(FEATURES, "SUPPORT_CORS_IMAGES", { value });
				return value;
			},
			get SUPPORT_RESPONSE_TYPE() {
				var value = testResponseType();
				Object.defineProperty(FEATURES, "SUPPORT_RESPONSE_TYPE", { value });
				return value;
			},
			get SUPPORT_CORS_XHR() {
				var value = "withCredentials" in new XMLHttpRequest();
				Object.defineProperty(FEATURES, "SUPPORT_CORS_XHR", { value });
				return value;
			},
			get SUPPORT_NATIVE_TEXT_SEGMENTATION() {
				var value = !!(typeof Intl !== "undefined" && Intl.Segmenter);
				Object.defineProperty(FEATURES, "SUPPORT_NATIVE_TEXT_SEGMENTATION", { value });
				return value;
			}
		};
		var TextBounds = function() {
			function TextBounds(text, bounds) {
				this.text = text;
				this.bounds = bounds;
			}
			return TextBounds;
		}();
		var parseTextBounds = function(context, value, styles, node) {
			var textList = breakText(value, styles);
			var textBounds = [];
			var offset = 0;
			textList.forEach(function(text) {
				if (styles.textDecorationLine.length || text.trim().length > 0) if (FEATURES.SUPPORT_RANGE_BOUNDS) {
					var clientRects = createRange(node, offset, text.length).getClientRects();
					if (clientRects.length > 1) {
						var subSegments = segmentGraphemes(text);
						var subOffset_1 = 0;
						subSegments.forEach(function(subSegment) {
							textBounds.push(new TextBounds(subSegment, Bounds.fromDOMRectList(context, createRange(node, subOffset_1 + offset, subSegment.length).getClientRects())));
							subOffset_1 += subSegment.length;
						});
					} else textBounds.push(new TextBounds(text, Bounds.fromDOMRectList(context, clientRects)));
				} else {
					var replacementNode = node.splitText(text.length);
					textBounds.push(new TextBounds(text, getWrapperBounds(context, node)));
					node = replacementNode;
				}
				else if (!FEATURES.SUPPORT_RANGE_BOUNDS) node = node.splitText(text.length);
				offset += text.length;
			});
			return textBounds;
		};
		var getWrapperBounds = function(context, node) {
			var ownerDocument = node.ownerDocument;
			if (ownerDocument) {
				var wrapper = ownerDocument.createElement("html2canvaswrapper");
				wrapper.appendChild(node.cloneNode(true));
				var parentNode = node.parentNode;
				if (parentNode) {
					parentNode.replaceChild(wrapper, node);
					var bounds = parseBounds(context, wrapper);
					if (wrapper.firstChild) parentNode.replaceChild(wrapper.firstChild, wrapper);
					return bounds;
				}
			}
			return Bounds.EMPTY;
		};
		var createRange = function(node, offset, length) {
			var ownerDocument = node.ownerDocument;
			if (!ownerDocument) throw new Error("Node has no owner document");
			var range = ownerDocument.createRange();
			range.setStart(node, offset);
			range.setEnd(node, offset + length);
			return range;
		};
		var segmentGraphemes = function(value) {
			if (FEATURES.SUPPORT_NATIVE_TEXT_SEGMENTATION) {
				var segmenter = new Intl.Segmenter(void 0, { granularity: "grapheme" });
				return Array.from(segmenter.segment(value)).map(function(segment) {
					return segment.segment;
				});
			}
			return splitGraphemes(value);
		};
		var segmentWords = function(value, styles) {
			if (FEATURES.SUPPORT_NATIVE_TEXT_SEGMENTATION) {
				var segmenter = new Intl.Segmenter(void 0, { granularity: "word" });
				return Array.from(segmenter.segment(value)).map(function(segment) {
					return segment.segment;
				});
			}
			return breakWords(value, styles);
		};
		var breakText = function(value, styles) {
			return styles.letterSpacing !== 0 ? segmentGraphemes(value) : segmentWords(value, styles);
		};
		var wordSeparators = [
			32,
			160,
			4961,
			65792,
			65793,
			4153,
			4241
		];
		var breakWords = function(str, styles) {
			var breaker = LineBreaker(str, {
				lineBreak: styles.lineBreak,
				wordBreak: styles.overflowWrap === "break-word" ? "break-word" : styles.wordBreak
			});
			var words = [];
			var bk;
			var _loop_1 = function() {
				if (bk.value) {
					var codePoints = toCodePoints$1(bk.value.slice());
					var word_1 = "";
					codePoints.forEach(function(codePoint) {
						if (wordSeparators.indexOf(codePoint) === -1) word_1 += fromCodePoint$1(codePoint);
						else {
							if (word_1.length) words.push(word_1);
							words.push(fromCodePoint$1(codePoint));
							word_1 = "";
						}
					});
					if (word_1.length) words.push(word_1);
				}
			};
			while (!(bk = breaker.next()).done) _loop_1();
			return words;
		};
		var TextContainer = function() {
			function TextContainer(context, node, styles) {
				this.text = transform(node.data, styles.textTransform);
				this.textBounds = parseTextBounds(context, this.text, styles, node);
			}
			return TextContainer;
		}();
		var transform = function(text, transform) {
			switch (transform) {
				case 1: return text.toLowerCase();
				case 3: return text.replace(CAPITALIZE, capitalize);
				case 2: return text.toUpperCase();
				default: return text;
			}
		};
		var CAPITALIZE = /(^|\s|:|-|\(|\))([a-z])/g;
		var capitalize = function(m, p1, p2) {
			if (m.length > 0) return p1 + p2.toUpperCase();
			return m;
		};
		var ImageElementContainer = function(_super) {
			__extends(ImageElementContainer, _super);
			function ImageElementContainer(context, img) {
				var _this = _super.call(this, context, img) || this;
				_this.src = img.currentSrc || img.src;
				_this.intrinsicWidth = img.naturalWidth;
				_this.intrinsicHeight = img.naturalHeight;
				_this.context.cache.addImage(_this.src);
				return _this;
			}
			return ImageElementContainer;
		}(ElementContainer);
		var CanvasElementContainer = function(_super) {
			__extends(CanvasElementContainer, _super);
			function CanvasElementContainer(context, canvas) {
				var _this = _super.call(this, context, canvas) || this;
				_this.canvas = canvas;
				_this.intrinsicWidth = canvas.width;
				_this.intrinsicHeight = canvas.height;
				return _this;
			}
			return CanvasElementContainer;
		}(ElementContainer);
		var SVGElementContainer = function(_super) {
			__extends(SVGElementContainer, _super);
			function SVGElementContainer(context, img) {
				var _this = _super.call(this, context, img) || this;
				var s = new XMLSerializer();
				var bounds = parseBounds(context, img);
				img.setAttribute("width", bounds.width + "px");
				img.setAttribute("height", bounds.height + "px");
				_this.svg = "data:image/svg+xml," + encodeURIComponent(s.serializeToString(img));
				_this.intrinsicWidth = img.width.baseVal.value;
				_this.intrinsicHeight = img.height.baseVal.value;
				_this.context.cache.addImage(_this.svg);
				return _this;
			}
			return SVGElementContainer;
		}(ElementContainer);
		var LIElementContainer = function(_super) {
			__extends(LIElementContainer, _super);
			function LIElementContainer(context, element) {
				var _this = _super.call(this, context, element) || this;
				_this.value = element.value;
				return _this;
			}
			return LIElementContainer;
		}(ElementContainer);
		var OLElementContainer = function(_super) {
			__extends(OLElementContainer, _super);
			function OLElementContainer(context, element) {
				var _this = _super.call(this, context, element) || this;
				_this.start = element.start;
				_this.reversed = typeof element.reversed === "boolean" && element.reversed === true;
				return _this;
			}
			return OLElementContainer;
		}(ElementContainer);
		var CHECKBOX_BORDER_RADIUS = [{
			type: 15,
			flags: 0,
			unit: "px",
			number: 3
		}];
		var RADIO_BORDER_RADIUS = [{
			type: 16,
			flags: 0,
			number: 50
		}];
		var reformatInputBounds = function(bounds) {
			if (bounds.width > bounds.height) return new Bounds(bounds.left + (bounds.width - bounds.height) / 2, bounds.top, bounds.height, bounds.height);
			else if (bounds.width < bounds.height) return new Bounds(bounds.left, bounds.top + (bounds.height - bounds.width) / 2, bounds.width, bounds.width);
			return bounds;
		};
		var getInputValue = function(node) {
			var value = node.type === PASSWORD ? new Array(node.value.length + 1).join("•") : node.value;
			return value.length === 0 ? node.placeholder || "" : value;
		};
		var CHECKBOX = "checkbox";
		var RADIO = "radio";
		var PASSWORD = "password";
		var INPUT_COLOR = 707406591;
		var InputElementContainer = function(_super) {
			__extends(InputElementContainer, _super);
			function InputElementContainer(context, input) {
				var _this = _super.call(this, context, input) || this;
				_this.type = input.type.toLowerCase();
				_this.checked = input.checked;
				_this.value = getInputValue(input);
				if (_this.type === CHECKBOX || _this.type === RADIO) {
					_this.styles.backgroundColor = 3739148031;
					_this.styles.borderTopColor = _this.styles.borderRightColor = _this.styles.borderBottomColor = _this.styles.borderLeftColor = 2779096575;
					_this.styles.borderTopWidth = _this.styles.borderRightWidth = _this.styles.borderBottomWidth = _this.styles.borderLeftWidth = 1;
					_this.styles.borderTopStyle = _this.styles.borderRightStyle = _this.styles.borderBottomStyle = _this.styles.borderLeftStyle = 1;
					_this.styles.backgroundClip = [0];
					_this.styles.backgroundOrigin = [0];
					_this.bounds = reformatInputBounds(_this.bounds);
				}
				switch (_this.type) {
					case CHECKBOX:
						_this.styles.borderTopRightRadius = _this.styles.borderTopLeftRadius = _this.styles.borderBottomRightRadius = _this.styles.borderBottomLeftRadius = CHECKBOX_BORDER_RADIUS;
						break;
					case RADIO:
						_this.styles.borderTopRightRadius = _this.styles.borderTopLeftRadius = _this.styles.borderBottomRightRadius = _this.styles.borderBottomLeftRadius = RADIO_BORDER_RADIUS;
						break;
				}
				return _this;
			}
			return InputElementContainer;
		}(ElementContainer);
		var SelectElementContainer = function(_super) {
			__extends(SelectElementContainer, _super);
			function SelectElementContainer(context, element) {
				var _this = _super.call(this, context, element) || this;
				var option = element.options[element.selectedIndex || 0];
				_this.value = option ? option.text || "" : "";
				return _this;
			}
			return SelectElementContainer;
		}(ElementContainer);
		var TextareaElementContainer = function(_super) {
			__extends(TextareaElementContainer, _super);
			function TextareaElementContainer(context, element) {
				var _this = _super.call(this, context, element) || this;
				_this.value = element.value;
				return _this;
			}
			return TextareaElementContainer;
		}(ElementContainer);
		var IFrameElementContainer = function(_super) {
			__extends(IFrameElementContainer, _super);
			function IFrameElementContainer(context, iframe) {
				var _this = _super.call(this, context, iframe) || this;
				_this.src = iframe.src;
				_this.width = parseInt(iframe.width, 10) || 0;
				_this.height = parseInt(iframe.height, 10) || 0;
				_this.backgroundColor = _this.styles.backgroundColor;
				try {
					if (iframe.contentWindow && iframe.contentWindow.document && iframe.contentWindow.document.documentElement) {
						_this.tree = parseTree(context, iframe.contentWindow.document.documentElement);
						var documentBackgroundColor = iframe.contentWindow.document.documentElement ? parseColor(context, getComputedStyle(iframe.contentWindow.document.documentElement).backgroundColor) : COLORS.TRANSPARENT;
						var bodyBackgroundColor = iframe.contentWindow.document.body ? parseColor(context, getComputedStyle(iframe.contentWindow.document.body).backgroundColor) : COLORS.TRANSPARENT;
						_this.backgroundColor = isTransparent(documentBackgroundColor) ? isTransparent(bodyBackgroundColor) ? _this.styles.backgroundColor : bodyBackgroundColor : documentBackgroundColor;
					}
				} catch (e) {}
				return _this;
			}
			return IFrameElementContainer;
		}(ElementContainer);
		var LIST_OWNERS = [
			"OL",
			"UL",
			"MENU"
		];
		var parseNodeTree = function(context, node, parent, root) {
			for (var childNode = node.firstChild, nextNode = void 0; childNode; childNode = nextNode) {
				nextNode = childNode.nextSibling;
				if (isTextNode(childNode) && childNode.data.trim().length > 0) parent.textNodes.push(new TextContainer(context, childNode, parent.styles));
				else if (isElementNode(childNode)) if (isSlotElement(childNode) && childNode.assignedNodes) childNode.assignedNodes().forEach(function(childNode) {
					return parseNodeTree(context, childNode, parent, root);
				});
				else {
					var container = createContainer(context, childNode);
					if (container.styles.isVisible()) {
						if (createsRealStackingContext(childNode, container, root)) container.flags |= 4;
						else if (createsStackingContext(container.styles)) container.flags |= 2;
						if (LIST_OWNERS.indexOf(childNode.tagName) !== -1) container.flags |= 8;
						parent.elements.push(container);
						childNode.slot;
						if (childNode.shadowRoot) parseNodeTree(context, childNode.shadowRoot, container, root);
						else if (!isTextareaElement(childNode) && !isSVGElement(childNode) && !isSelectElement(childNode)) parseNodeTree(context, childNode, container, root);
					}
				}
			}
		};
		var createContainer = function(context, element) {
			if (isImageElement(element)) return new ImageElementContainer(context, element);
			if (isCanvasElement(element)) return new CanvasElementContainer(context, element);
			if (isSVGElement(element)) return new SVGElementContainer(context, element);
			if (isLIElement(element)) return new LIElementContainer(context, element);
			if (isOLElement(element)) return new OLElementContainer(context, element);
			if (isInputElement(element)) return new InputElementContainer(context, element);
			if (isSelectElement(element)) return new SelectElementContainer(context, element);
			if (isTextareaElement(element)) return new TextareaElementContainer(context, element);
			if (isIFrameElement(element)) return new IFrameElementContainer(context, element);
			return new ElementContainer(context, element);
		};
		var parseTree = function(context, element) {
			var container = createContainer(context, element);
			container.flags |= 4;
			parseNodeTree(context, element, container, container);
			return container;
		};
		var createsRealStackingContext = function(node, container, root) {
			return container.styles.isPositionedWithZIndex() || container.styles.opacity < 1 || container.styles.isTransformed() || isBodyElement(node) && root.styles.isTransparent();
		};
		var createsStackingContext = function(styles) {
			return styles.isPositioned() || styles.isFloating();
		};
		var isTextNode = function(node) {
			return node.nodeType === Node.TEXT_NODE;
		};
		var isElementNode = function(node) {
			return node.nodeType === Node.ELEMENT_NODE;
		};
		var isHTMLElementNode = function(node) {
			return isElementNode(node) && typeof node.style !== "undefined" && !isSVGElementNode(node);
		};
		var isSVGElementNode = function(element) {
			return typeof element.className === "object";
		};
		var isLIElement = function(node) {
			return node.tagName === "LI";
		};
		var isOLElement = function(node) {
			return node.tagName === "OL";
		};
		var isInputElement = function(node) {
			return node.tagName === "INPUT";
		};
		var isHTMLElement = function(node) {
			return node.tagName === "HTML";
		};
		var isSVGElement = function(node) {
			return node.tagName === "svg";
		};
		var isBodyElement = function(node) {
			return node.tagName === "BODY";
		};
		var isCanvasElement = function(node) {
			return node.tagName === "CANVAS";
		};
		var isVideoElement = function(node) {
			return node.tagName === "VIDEO";
		};
		var isImageElement = function(node) {
			return node.tagName === "IMG";
		};
		var isIFrameElement = function(node) {
			return node.tagName === "IFRAME";
		};
		var isStyleElement = function(node) {
			return node.tagName === "STYLE";
		};
		var isScriptElement = function(node) {
			return node.tagName === "SCRIPT";
		};
		var isTextareaElement = function(node) {
			return node.tagName === "TEXTAREA";
		};
		var isSelectElement = function(node) {
			return node.tagName === "SELECT";
		};
		var isSlotElement = function(node) {
			return node.tagName === "SLOT";
		};
		var isCustomElement = function(node) {
			return node.tagName.indexOf("-") > 0;
		};
		var CounterState = function() {
			function CounterState() {
				this.counters = {};
			}
			CounterState.prototype.getCounterValue = function(name) {
				var counter = this.counters[name];
				if (counter && counter.length) return counter[counter.length - 1];
				return 1;
			};
			CounterState.prototype.getCounterValues = function(name) {
				var counter = this.counters[name];
				return counter ? counter : [];
			};
			CounterState.prototype.pop = function(counters) {
				var _this = this;
				counters.forEach(function(counter) {
					return _this.counters[counter].pop();
				});
			};
			CounterState.prototype.parse = function(style) {
				var _this = this;
				var counterIncrement = style.counterIncrement;
				var counterReset = style.counterReset;
				var canReset = true;
				if (counterIncrement !== null) counterIncrement.forEach(function(entry) {
					var counter = _this.counters[entry.counter];
					if (counter && entry.increment !== 0) {
						canReset = false;
						if (!counter.length) counter.push(1);
						counter[Math.max(0, counter.length - 1)] += entry.increment;
					}
				});
				var counterNames = [];
				if (canReset) counterReset.forEach(function(entry) {
					var counter = _this.counters[entry.counter];
					counterNames.push(entry.counter);
					if (!counter) counter = _this.counters[entry.counter] = [];
					counter.push(entry.reset);
				});
				return counterNames;
			};
			return CounterState;
		}();
		var ROMAN_UPPER = {
			integers: [
				1e3,
				900,
				500,
				400,
				100,
				90,
				50,
				40,
				10,
				9,
				5,
				4,
				1
			],
			values: [
				"M",
				"CM",
				"D",
				"CD",
				"C",
				"XC",
				"L",
				"XL",
				"X",
				"IX",
				"V",
				"IV",
				"I"
			]
		};
		var ARMENIAN = {
			integers: [
				9e3,
				8e3,
				7e3,
				6e3,
				5e3,
				4e3,
				3e3,
				2e3,
				1e3,
				900,
				800,
				700,
				600,
				500,
				400,
				300,
				200,
				100,
				90,
				80,
				70,
				60,
				50,
				40,
				30,
				20,
				10,
				9,
				8,
				7,
				6,
				5,
				4,
				3,
				2,
				1
			],
			values: [
				"Ք",
				"Փ",
				"Ւ",
				"Ց",
				"Ր",
				"Տ",
				"Վ",
				"Ս",
				"Ռ",
				"Ջ",
				"Պ",
				"Չ",
				"Ո",
				"Շ",
				"Ն",
				"Յ",
				"Մ",
				"Ճ",
				"Ղ",
				"Ձ",
				"Հ",
				"Կ",
				"Ծ",
				"Խ",
				"Լ",
				"Ի",
				"Ժ",
				"Թ",
				"Ը",
				"Է",
				"Զ",
				"Ե",
				"Դ",
				"Գ",
				"Բ",
				"Ա"
			]
		};
		var HEBREW = {
			integers: [
				1e4,
				9e3,
				8e3,
				7e3,
				6e3,
				5e3,
				4e3,
				3e3,
				2e3,
				1e3,
				400,
				300,
				200,
				100,
				90,
				80,
				70,
				60,
				50,
				40,
				30,
				20,
				19,
				18,
				17,
				16,
				15,
				10,
				9,
				8,
				7,
				6,
				5,
				4,
				3,
				2,
				1
			],
			values: [
				"י׳",
				"ט׳",
				"ח׳",
				"ז׳",
				"ו׳",
				"ה׳",
				"ד׳",
				"ג׳",
				"ב׳",
				"א׳",
				"ת",
				"ש",
				"ר",
				"ק",
				"צ",
				"פ",
				"ע",
				"ס",
				"נ",
				"מ",
				"ל",
				"כ",
				"יט",
				"יח",
				"יז",
				"טז",
				"טו",
				"י",
				"ט",
				"ח",
				"ז",
				"ו",
				"ה",
				"ד",
				"ג",
				"ב",
				"א"
			]
		};
		var GEORGIAN = {
			integers: [
				1e4,
				9e3,
				8e3,
				7e3,
				6e3,
				5e3,
				4e3,
				3e3,
				2e3,
				1e3,
				900,
				800,
				700,
				600,
				500,
				400,
				300,
				200,
				100,
				90,
				80,
				70,
				60,
				50,
				40,
				30,
				20,
				10,
				9,
				8,
				7,
				6,
				5,
				4,
				3,
				2,
				1
			],
			values: [
				"ჵ",
				"ჰ",
				"ჯ",
				"ჴ",
				"ხ",
				"ჭ",
				"წ",
				"ძ",
				"ც",
				"ჩ",
				"შ",
				"ყ",
				"ღ",
				"ქ",
				"ფ",
				"ჳ",
				"ტ",
				"ს",
				"რ",
				"ჟ",
				"პ",
				"ო",
				"ჲ",
				"ნ",
				"მ",
				"ლ",
				"კ",
				"ი",
				"თ",
				"ჱ",
				"ზ",
				"ვ",
				"ე",
				"დ",
				"გ",
				"ბ",
				"ა"
			]
		};
		var createAdditiveCounter = function(value, min, max, symbols, fallback, suffix) {
			if (value < min || value > max) return createCounterText(value, fallback, suffix.length > 0);
			return symbols.integers.reduce(function(string, integer, index) {
				while (value >= integer) {
					value -= integer;
					string += symbols.values[index];
				}
				return string;
			}, "") + suffix;
		};
		var createCounterStyleWithSymbolResolver = function(value, codePointRangeLength, isNumeric, resolver) {
			var string = "";
			do {
				if (!isNumeric) value--;
				string = resolver(value) + string;
				value /= codePointRangeLength;
			} while (value * codePointRangeLength >= codePointRangeLength);
			return string;
		};
		var createCounterStyleFromRange = function(value, codePointRangeStart, codePointRangeEnd, isNumeric, suffix) {
			var codePointRangeLength = codePointRangeEnd - codePointRangeStart + 1;
			return (value < 0 ? "-" : "") + (createCounterStyleWithSymbolResolver(Math.abs(value), codePointRangeLength, isNumeric, function(codePoint) {
				return fromCodePoint$1(Math.floor(codePoint % codePointRangeLength) + codePointRangeStart);
			}) + suffix);
		};
		var createCounterStyleFromSymbols = function(value, symbols, suffix) {
			if (suffix === void 0) suffix = ". ";
			var codePointRangeLength = symbols.length;
			return createCounterStyleWithSymbolResolver(Math.abs(value), codePointRangeLength, false, function(codePoint) {
				return symbols[Math.floor(codePoint % codePointRangeLength)];
			}) + suffix;
		};
		var CJK_ZEROS = 1;
		var CJK_TEN_COEFFICIENTS = 2;
		var CJK_TEN_HIGH_COEFFICIENTS = 4;
		var CJK_HUNDRED_COEFFICIENTS = 8;
		var createCJKCounter = function(value, numbers, multipliers, negativeSign, suffix, flags) {
			if (value < -9999 || value > 9999) return createCounterText(value, 4, suffix.length > 0);
			var tmp = Math.abs(value);
			var string = suffix;
			if (tmp === 0) return numbers[0] + string;
			for (var digit = 0; tmp > 0 && digit <= 4; digit++) {
				var coefficient = tmp % 10;
				if (coefficient === 0 && contains(flags, CJK_ZEROS) && string !== "") string = numbers[coefficient] + string;
				else if (coefficient > 1 || coefficient === 1 && digit === 0 || coefficient === 1 && digit === 1 && contains(flags, CJK_TEN_COEFFICIENTS) || coefficient === 1 && digit === 1 && contains(flags, CJK_TEN_HIGH_COEFFICIENTS) && value > 100 || coefficient === 1 && digit > 1 && contains(flags, CJK_HUNDRED_COEFFICIENTS)) string = numbers[coefficient] + (digit > 0 ? multipliers[digit - 1] : "") + string;
				else if (coefficient === 1 && digit > 0) string = multipliers[digit - 1] + string;
				tmp = Math.floor(tmp / 10);
			}
			return (value < 0 ? negativeSign : "") + string;
		};
		var CHINESE_INFORMAL_MULTIPLIERS = "十百千萬";
		var CHINESE_FORMAL_MULTIPLIERS = "拾佰仟萬";
		var JAPANESE_NEGATIVE = "マイナス";
		var KOREAN_NEGATIVE = "마이너스";
		var createCounterText = function(value, type, appendSuffix) {
			var defaultSuffix = appendSuffix ? ". " : "";
			var cjkSuffix = appendSuffix ? "、" : "";
			var koreanSuffix = appendSuffix ? ", " : "";
			var spaceSuffix = appendSuffix ? " " : "";
			switch (type) {
				case 0: return "•" + spaceSuffix;
				case 1: return "◦" + spaceSuffix;
				case 2: return "◾" + spaceSuffix;
				case 5:
					var string = createCounterStyleFromRange(value, 48, 57, true, defaultSuffix);
					return string.length < 4 ? "0" + string : string;
				case 4: return createCounterStyleFromSymbols(value, "〇一二三四五六七八九", cjkSuffix);
				case 6: return createAdditiveCounter(value, 1, 3999, ROMAN_UPPER, 3, defaultSuffix).toLowerCase();
				case 7: return createAdditiveCounter(value, 1, 3999, ROMAN_UPPER, 3, defaultSuffix);
				case 8: return createCounterStyleFromRange(value, 945, 969, false, defaultSuffix);
				case 9: return createCounterStyleFromRange(value, 97, 122, false, defaultSuffix);
				case 10: return createCounterStyleFromRange(value, 65, 90, false, defaultSuffix);
				case 11: return createCounterStyleFromRange(value, 1632, 1641, true, defaultSuffix);
				case 12:
				case 49: return createAdditiveCounter(value, 1, 9999, ARMENIAN, 3, defaultSuffix);
				case 35: return createAdditiveCounter(value, 1, 9999, ARMENIAN, 3, defaultSuffix).toLowerCase();
				case 13: return createCounterStyleFromRange(value, 2534, 2543, true, defaultSuffix);
				case 14:
				case 30: return createCounterStyleFromRange(value, 6112, 6121, true, defaultSuffix);
				case 15: return createCounterStyleFromSymbols(value, "子丑寅卯辰巳午未申酉戌亥", cjkSuffix);
				case 16: return createCounterStyleFromSymbols(value, "甲乙丙丁戊己庚辛壬癸", cjkSuffix);
				case 17:
				case 48: return createCJKCounter(value, "零一二三四五六七八九", CHINESE_INFORMAL_MULTIPLIERS, "負", cjkSuffix, CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS | CJK_HUNDRED_COEFFICIENTS);
				case 47: return createCJKCounter(value, "零壹貳參肆伍陸柒捌玖", CHINESE_FORMAL_MULTIPLIERS, "負", cjkSuffix, CJK_ZEROS | CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS | CJK_HUNDRED_COEFFICIENTS);
				case 42: return createCJKCounter(value, "零一二三四五六七八九", CHINESE_INFORMAL_MULTIPLIERS, "负", cjkSuffix, CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS | CJK_HUNDRED_COEFFICIENTS);
				case 41: return createCJKCounter(value, "零壹贰叁肆伍陆柒捌玖", CHINESE_FORMAL_MULTIPLIERS, "负", cjkSuffix, CJK_ZEROS | CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS | CJK_HUNDRED_COEFFICIENTS);
				case 26: return createCJKCounter(value, "〇一二三四五六七八九", "十百千万", JAPANESE_NEGATIVE, cjkSuffix, 0);
				case 25: return createCJKCounter(value, "零壱弐参四伍六七八九", "拾百千万", JAPANESE_NEGATIVE, cjkSuffix, CJK_ZEROS | CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS);
				case 31: return createCJKCounter(value, "영일이삼사오육칠팔구", "십백천만", KOREAN_NEGATIVE, koreanSuffix, CJK_ZEROS | CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS);
				case 33: return createCJKCounter(value, "零一二三四五六七八九", "十百千萬", KOREAN_NEGATIVE, koreanSuffix, 0);
				case 32: return createCJKCounter(value, "零壹貳參四五六七八九", "拾百千", KOREAN_NEGATIVE, koreanSuffix, CJK_ZEROS | CJK_TEN_COEFFICIENTS | CJK_TEN_HIGH_COEFFICIENTS);
				case 18: return createCounterStyleFromRange(value, 2406, 2415, true, defaultSuffix);
				case 20: return createAdditiveCounter(value, 1, 19999, GEORGIAN, 3, defaultSuffix);
				case 21: return createCounterStyleFromRange(value, 2790, 2799, true, defaultSuffix);
				case 22: return createCounterStyleFromRange(value, 2662, 2671, true, defaultSuffix);
				case 22: return createAdditiveCounter(value, 1, 10999, HEBREW, 3, defaultSuffix);
				case 23: return createCounterStyleFromSymbols(value, "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわゐゑをん");
				case 24: return createCounterStyleFromSymbols(value, "いろはにほへとちりぬるをわかよたれそつねならむうゐのおくやまけふこえてあさきゆめみしゑひもせす");
				case 27: return createCounterStyleFromRange(value, 3302, 3311, true, defaultSuffix);
				case 28: return createCounterStyleFromSymbols(value, "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヰヱヲン", cjkSuffix);
				case 29: return createCounterStyleFromSymbols(value, "イロハニホヘトチリヌルヲワカヨタレソツネナラムウヰノオクヤマケフコエテアサキユメミシヱヒモセス", cjkSuffix);
				case 34: return createCounterStyleFromRange(value, 3792, 3801, true, defaultSuffix);
				case 37: return createCounterStyleFromRange(value, 6160, 6169, true, defaultSuffix);
				case 38: return createCounterStyleFromRange(value, 4160, 4169, true, defaultSuffix);
				case 39: return createCounterStyleFromRange(value, 2918, 2927, true, defaultSuffix);
				case 40: return createCounterStyleFromRange(value, 1776, 1785, true, defaultSuffix);
				case 43: return createCounterStyleFromRange(value, 3046, 3055, true, defaultSuffix);
				case 44: return createCounterStyleFromRange(value, 3174, 3183, true, defaultSuffix);
				case 45: return createCounterStyleFromRange(value, 3664, 3673, true, defaultSuffix);
				case 46: return createCounterStyleFromRange(value, 3872, 3881, true, defaultSuffix);
				default: return createCounterStyleFromRange(value, 48, 57, true, defaultSuffix);
			}
		};
		var IGNORE_ATTRIBUTE = "data-html2canvas-ignore";
		var DocumentCloner = function() {
			function DocumentCloner(context, element, options) {
				this.context = context;
				this.options = options;
				this.scrolledElements = [];
				this.referenceElement = element;
				this.counters = new CounterState();
				this.quoteDepth = 0;
				if (!element.ownerDocument) throw new Error("Cloned element does not have an owner document");
				this.documentElement = this.cloneNode(element.ownerDocument.documentElement, false);
			}
			DocumentCloner.prototype.toIFrame = function(ownerDocument, windowSize) {
				var _this = this;
				var iframe = createIFrameContainer(ownerDocument, windowSize);
				if (!iframe.contentWindow) return Promise.reject("Unable to find iframe window");
				var scrollX = ownerDocument.defaultView.pageXOffset;
				var scrollY = ownerDocument.defaultView.pageYOffset;
				var cloneWindow = iframe.contentWindow;
				var documentClone = cloneWindow.document;
				var iframeLoad = iframeLoader(iframe).then(function() {
					return __awaiter(_this, void 0, void 0, function() {
						var onclone, referenceElement;
						return __generator(this, function(_a) {
							switch (_a.label) {
								case 0:
									this.scrolledElements.forEach(restoreNodeScroll);
									if (cloneWindow) {
										cloneWindow.scrollTo(windowSize.left, windowSize.top);
										if (/(iPad|iPhone|iPod)/g.test(navigator.userAgent) && (cloneWindow.scrollY !== windowSize.top || cloneWindow.scrollX !== windowSize.left)) {
											this.context.logger.warn("Unable to restore scroll position for cloned document");
											this.context.windowBounds = this.context.windowBounds.add(cloneWindow.scrollX - windowSize.left, cloneWindow.scrollY - windowSize.top, 0, 0);
										}
									}
									onclone = this.options.onclone;
									referenceElement = this.clonedReferenceElement;
									if (typeof referenceElement === "undefined") return [2, Promise.reject("Error finding the " + this.referenceElement.nodeName + " in the cloned document")];
									if (!(documentClone.fonts && documentClone.fonts.ready)) return [3, 2];
									return [4, documentClone.fonts.ready];
								case 1:
									_a.sent();
									_a.label = 2;
								case 2:
									if (!/(AppleWebKit)/g.test(navigator.userAgent)) return [3, 4];
									return [4, imagesReady(documentClone)];
								case 3:
									_a.sent();
									_a.label = 4;
								case 4:
									if (typeof onclone === "function") return [2, Promise.resolve().then(function() {
										return onclone(documentClone, referenceElement);
									}).then(function() {
										return iframe;
									})];
									return [2, iframe];
							}
						});
					});
				});
				documentClone.open();
				documentClone.write(serializeDoctype(document.doctype) + "<html></html>");
				restoreOwnerScroll(this.referenceElement.ownerDocument, scrollX, scrollY);
				documentClone.replaceChild(documentClone.adoptNode(this.documentElement), documentClone.documentElement);
				documentClone.close();
				return iframeLoad;
			};
			DocumentCloner.prototype.createElementClone = function(node) {
				if (isDebugging(node, 2)) debugger;
				if (isCanvasElement(node)) return this.createCanvasClone(node);
				if (isVideoElement(node)) return this.createVideoClone(node);
				if (isStyleElement(node)) return this.createStyleClone(node);
				var clone = node.cloneNode(false);
				if (isImageElement(clone)) {
					if (isImageElement(node) && node.currentSrc && node.currentSrc !== node.src) {
						clone.src = node.currentSrc;
						clone.srcset = "";
					}
					if (clone.loading === "lazy") clone.loading = "eager";
				}
				if (isCustomElement(clone)) return this.createCustomElementClone(clone);
				return clone;
			};
			DocumentCloner.prototype.createCustomElementClone = function(node) {
				var clone = document.createElement("html2canvascustomelement");
				copyCSSStyles(node.style, clone);
				return clone;
			};
			DocumentCloner.prototype.createStyleClone = function(node) {
				try {
					var sheet = node.sheet;
					if (sheet && sheet.cssRules) {
						var css = [].slice.call(sheet.cssRules, 0).reduce(function(css, rule) {
							if (rule && typeof rule.cssText === "string") return css + rule.cssText;
							return css;
						}, "");
						var style = node.cloneNode(false);
						style.textContent = css;
						return style;
					}
				} catch (e) {
					this.context.logger.error("Unable to access cssRules property", e);
					if (e.name !== "SecurityError") throw e;
				}
				return node.cloneNode(false);
			};
			DocumentCloner.prototype.createCanvasClone = function(canvas) {
				var _a;
				if (this.options.inlineImages && canvas.ownerDocument) {
					var img = canvas.ownerDocument.createElement("img");
					try {
						img.src = canvas.toDataURL();
						return img;
					} catch (e) {
						this.context.logger.info("Unable to inline canvas contents, canvas is tainted", canvas);
					}
				}
				var clonedCanvas = canvas.cloneNode(false);
				try {
					clonedCanvas.width = canvas.width;
					clonedCanvas.height = canvas.height;
					var ctx = canvas.getContext("2d");
					var clonedCtx = clonedCanvas.getContext("2d");
					if (clonedCtx) if (!this.options.allowTaint && ctx) clonedCtx.putImageData(ctx.getImageData(0, 0, canvas.width, canvas.height), 0, 0);
					else {
						var gl = (_a = canvas.getContext("webgl2")) !== null && _a !== void 0 ? _a : canvas.getContext("webgl");
						if (gl) {
							var attribs = gl.getContextAttributes();
							if ((attribs === null || attribs === void 0 ? void 0 : attribs.preserveDrawingBuffer) === false) this.context.logger.warn("Unable to clone WebGL context as it has preserveDrawingBuffer=false", canvas);
						}
						clonedCtx.drawImage(canvas, 0, 0);
					}
					return clonedCanvas;
				} catch (e) {
					this.context.logger.info("Unable to clone canvas as it is tainted", canvas);
				}
				return clonedCanvas;
			};
			DocumentCloner.prototype.createVideoClone = function(video) {
				var canvas = video.ownerDocument.createElement("canvas");
				canvas.width = video.offsetWidth;
				canvas.height = video.offsetHeight;
				var ctx = canvas.getContext("2d");
				try {
					if (ctx) {
						ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
						if (!this.options.allowTaint) ctx.getImageData(0, 0, canvas.width, canvas.height);
					}
					return canvas;
				} catch (e) {
					this.context.logger.info("Unable to clone video as it is tainted", video);
				}
				var blankCanvas = video.ownerDocument.createElement("canvas");
				blankCanvas.width = video.offsetWidth;
				blankCanvas.height = video.offsetHeight;
				return blankCanvas;
			};
			DocumentCloner.prototype.appendChildNode = function(clone, child, copyStyles) {
				if (!isElementNode(child) || !isScriptElement(child) && !child.hasAttribute(IGNORE_ATTRIBUTE) && (typeof this.options.ignoreElements !== "function" || !this.options.ignoreElements(child))) {
					if (!this.options.copyStyles || !isElementNode(child) || !isStyleElement(child)) clone.appendChild(this.cloneNode(child, copyStyles));
				}
			};
			DocumentCloner.prototype.cloneChildNodes = function(node, clone, copyStyles) {
				var _this = this;
				for (var child = node.shadowRoot ? node.shadowRoot.firstChild : node.firstChild; child; child = child.nextSibling) if (isElementNode(child) && isSlotElement(child) && typeof child.assignedNodes === "function") {
					var assignedNodes = child.assignedNodes();
					if (assignedNodes.length) assignedNodes.forEach(function(assignedNode) {
						return _this.appendChildNode(clone, assignedNode, copyStyles);
					});
				} else this.appendChildNode(clone, child, copyStyles);
			};
			DocumentCloner.prototype.cloneNode = function(node, copyStyles) {
				if (isTextNode(node)) return document.createTextNode(node.data);
				if (!node.ownerDocument) return node.cloneNode(false);
				var window = node.ownerDocument.defaultView;
				if (window && isElementNode(node) && (isHTMLElementNode(node) || isSVGElementNode(node))) {
					var clone = this.createElementClone(node);
					clone.style.transitionProperty = "none";
					var style = window.getComputedStyle(node);
					var styleBefore = window.getComputedStyle(node, ":before");
					var styleAfter = window.getComputedStyle(node, ":after");
					if (this.referenceElement === node && isHTMLElementNode(clone)) this.clonedReferenceElement = clone;
					if (isBodyElement(clone)) createPseudoHideStyles(clone);
					var counters = this.counters.parse(new CSSParsedCounterDeclaration(this.context, style));
					var before = this.resolvePseudoContent(node, clone, styleBefore, PseudoElementType.BEFORE);
					if (isCustomElement(node)) copyStyles = true;
					if (!isVideoElement(node)) this.cloneChildNodes(node, clone, copyStyles);
					if (before) clone.insertBefore(before, clone.firstChild);
					var after = this.resolvePseudoContent(node, clone, styleAfter, PseudoElementType.AFTER);
					if (after) clone.appendChild(after);
					this.counters.pop(counters);
					if (style && (this.options.copyStyles || isSVGElementNode(node)) && !isIFrameElement(node) || copyStyles) copyCSSStyles(style, clone);
					if (node.scrollTop !== 0 || node.scrollLeft !== 0) this.scrolledElements.push([
						clone,
						node.scrollLeft,
						node.scrollTop
					]);
					if ((isTextareaElement(node) || isSelectElement(node)) && (isTextareaElement(clone) || isSelectElement(clone))) clone.value = node.value;
					return clone;
				}
				return node.cloneNode(false);
			};
			DocumentCloner.prototype.resolvePseudoContent = function(node, clone, style, pseudoElt) {
				var _this = this;
				if (!style) return;
				var value = style.content;
				var document = clone.ownerDocument;
				if (!document || !value || value === "none" || value === "-moz-alt-content" || style.display === "none") return;
				this.counters.parse(new CSSParsedCounterDeclaration(this.context, style));
				var declaration = new CSSParsedPseudoDeclaration(this.context, style);
				var anonymousReplacedElement = document.createElement("html2canvaspseudoelement");
				copyCSSStyles(style, anonymousReplacedElement);
				declaration.content.forEach(function(token) {
					if (token.type === 0) anonymousReplacedElement.appendChild(document.createTextNode(token.value));
					else if (token.type === 22) {
						var img = document.createElement("img");
						img.src = token.value;
						img.style.opacity = "1";
						anonymousReplacedElement.appendChild(img);
					} else if (token.type === 18) {
						if (token.name === "attr") {
							var attr = token.values.filter(isIdentToken);
							if (attr.length) anonymousReplacedElement.appendChild(document.createTextNode(node.getAttribute(attr[0].value) || ""));
						} else if (token.name === "counter") {
							var _a = token.values.filter(nonFunctionArgSeparator), counter = _a[0], counterStyle = _a[1];
							if (counter && isIdentToken(counter)) {
								var counterState = _this.counters.getCounterValue(counter.value);
								var counterType = counterStyle && isIdentToken(counterStyle) ? listStyleType.parse(_this.context, counterStyle.value) : 3;
								anonymousReplacedElement.appendChild(document.createTextNode(createCounterText(counterState, counterType, false)));
							}
						} else if (token.name === "counters") {
							var _b = token.values.filter(nonFunctionArgSeparator), counter = _b[0], delim = _b[1], counterStyle = _b[2];
							if (counter && isIdentToken(counter)) {
								var counterStates = _this.counters.getCounterValues(counter.value);
								var counterType_1 = counterStyle && isIdentToken(counterStyle) ? listStyleType.parse(_this.context, counterStyle.value) : 3;
								var separator = delim && delim.type === 0 ? delim.value : "";
								var text = counterStates.map(function(value) {
									return createCounterText(value, counterType_1, false);
								}).join(separator);
								anonymousReplacedElement.appendChild(document.createTextNode(text));
							}
						}
					} else if (token.type === 20) switch (token.value) {
						case "open-quote":
							anonymousReplacedElement.appendChild(document.createTextNode(getQuote(declaration.quotes, _this.quoteDepth++, true)));
							break;
						case "close-quote":
							anonymousReplacedElement.appendChild(document.createTextNode(getQuote(declaration.quotes, --_this.quoteDepth, false)));
							break;
						default: anonymousReplacedElement.appendChild(document.createTextNode(token.value));
					}
				});
				anonymousReplacedElement.className = PSEUDO_HIDE_ELEMENT_CLASS_BEFORE + " " + PSEUDO_HIDE_ELEMENT_CLASS_AFTER;
				var newClassName = pseudoElt === PseudoElementType.BEFORE ? " " + PSEUDO_HIDE_ELEMENT_CLASS_BEFORE : " " + PSEUDO_HIDE_ELEMENT_CLASS_AFTER;
				if (isSVGElementNode(clone)) clone.className.baseValue += newClassName;
				else clone.className += newClassName;
				return anonymousReplacedElement;
			};
			DocumentCloner.destroy = function(container) {
				if (container.parentNode) {
					container.parentNode.removeChild(container);
					return true;
				}
				return false;
			};
			return DocumentCloner;
		}();
		var PseudoElementType;
		(function(PseudoElementType) {
			PseudoElementType[PseudoElementType["BEFORE"] = 0] = "BEFORE";
			PseudoElementType[PseudoElementType["AFTER"] = 1] = "AFTER";
		})(PseudoElementType || (PseudoElementType = {}));
		var createIFrameContainer = function(ownerDocument, bounds) {
			var cloneIframeContainer = ownerDocument.createElement("iframe");
			cloneIframeContainer.className = "html2canvas-container";
			cloneIframeContainer.style.visibility = "hidden";
			cloneIframeContainer.style.position = "fixed";
			cloneIframeContainer.style.left = "-10000px";
			cloneIframeContainer.style.top = "0px";
			cloneIframeContainer.style.border = "0";
			cloneIframeContainer.width = bounds.width.toString();
			cloneIframeContainer.height = bounds.height.toString();
			cloneIframeContainer.scrolling = "no";
			cloneIframeContainer.setAttribute(IGNORE_ATTRIBUTE, "true");
			ownerDocument.body.appendChild(cloneIframeContainer);
			return cloneIframeContainer;
		};
		var imageReady = function(img) {
			return new Promise(function(resolve) {
				if (img.complete) {
					resolve();
					return;
				}
				if (!img.src) {
					resolve();
					return;
				}
				img.onload = resolve;
				img.onerror = resolve;
			});
		};
		var imagesReady = function(document) {
			return Promise.all([].slice.call(document.images, 0).map(imageReady));
		};
		var iframeLoader = function(iframe) {
			return new Promise(function(resolve, reject) {
				var cloneWindow = iframe.contentWindow;
				if (!cloneWindow) return reject("No window assigned for iframe");
				var documentClone = cloneWindow.document;
				cloneWindow.onload = iframe.onload = function() {
					cloneWindow.onload = iframe.onload = null;
					var interval = setInterval(function() {
						if (documentClone.body.childNodes.length > 0 && documentClone.readyState === "complete") {
							clearInterval(interval);
							resolve(iframe);
						}
					}, 50);
				};
			});
		};
		var ignoredStyleProperties = [
			"all",
			"d",
			"content"
		];
		var copyCSSStyles = function(style, target) {
			for (var i = style.length - 1; i >= 0; i--) {
				var property = style.item(i);
				if (ignoredStyleProperties.indexOf(property) === -1) target.style.setProperty(property, style.getPropertyValue(property));
			}
			return target;
		};
		var serializeDoctype = function(doctype) {
			var str = "";
			if (doctype) {
				str += "<!DOCTYPE ";
				if (doctype.name) str += doctype.name;
				if (doctype.internalSubset) str += doctype.internalSubset;
				if (doctype.publicId) str += "\"" + doctype.publicId + "\"";
				if (doctype.systemId) str += "\"" + doctype.systemId + "\"";
				str += ">";
			}
			return str;
		};
		var restoreOwnerScroll = function(ownerDocument, x, y) {
			if (ownerDocument && ownerDocument.defaultView && (x !== ownerDocument.defaultView.pageXOffset || y !== ownerDocument.defaultView.pageYOffset)) ownerDocument.defaultView.scrollTo(x, y);
		};
		var restoreNodeScroll = function(_a) {
			var element = _a[0], x = _a[1], y = _a[2];
			element.scrollLeft = x;
			element.scrollTop = y;
		};
		var PSEUDO_BEFORE = ":before";
		var PSEUDO_AFTER = ":after";
		var PSEUDO_HIDE_ELEMENT_CLASS_BEFORE = "___html2canvas___pseudoelement_before";
		var PSEUDO_HIDE_ELEMENT_CLASS_AFTER = "___html2canvas___pseudoelement_after";
		var PSEUDO_HIDE_ELEMENT_STYLE = "{\n    content: \"\" !important;\n    display: none !important;\n}";
		var createPseudoHideStyles = function(body) {
			createStyles(body, "." + PSEUDO_HIDE_ELEMENT_CLASS_BEFORE + PSEUDO_BEFORE + PSEUDO_HIDE_ELEMENT_STYLE + "\n         ." + PSEUDO_HIDE_ELEMENT_CLASS_AFTER + PSEUDO_AFTER + PSEUDO_HIDE_ELEMENT_STYLE);
		};
		var createStyles = function(body, styles) {
			var document = body.ownerDocument;
			if (document) {
				var style = document.createElement("style");
				style.textContent = styles;
				body.appendChild(style);
			}
		};
		var CacheStorage = function() {
			function CacheStorage() {}
			CacheStorage.getOrigin = function(url) {
				var link = CacheStorage._link;
				if (!link) return "about:blank";
				link.href = url;
				link.href = link.href;
				return link.protocol + link.hostname + link.port;
			};
			CacheStorage.isSameOrigin = function(src) {
				return CacheStorage.getOrigin(src) === CacheStorage._origin;
			};
			CacheStorage.setContext = function(window) {
				CacheStorage._link = window.document.createElement("a");
				CacheStorage._origin = CacheStorage.getOrigin(window.location.href);
			};
			CacheStorage._origin = "about:blank";
			return CacheStorage;
		}();
		var Cache = function() {
			function Cache(context, _options) {
				this.context = context;
				this._options = _options;
				this._cache = {};
			}
			Cache.prototype.addImage = function(src) {
				var result = Promise.resolve();
				if (this.has(src)) return result;
				if (isBlobImage(src) || isRenderable(src)) {
					(this._cache[src] = this.loadImage(src)).catch(function() {});
					return result;
				}
				return result;
			};
			Cache.prototype.match = function(src) {
				return this._cache[src];
			};
			Cache.prototype.loadImage = function(key) {
				return __awaiter(this, void 0, void 0, function() {
					var isSameOrigin, useCORS, useProxy, src;
					var _this = this;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								isSameOrigin = CacheStorage.isSameOrigin(key);
								useCORS = !isInlineImage(key) && this._options.useCORS === true && FEATURES.SUPPORT_CORS_IMAGES && !isSameOrigin;
								useProxy = !isInlineImage(key) && !isSameOrigin && !isBlobImage(key) && typeof this._options.proxy === "string" && FEATURES.SUPPORT_CORS_XHR && !useCORS;
								if (!isSameOrigin && this._options.allowTaint === false && !isInlineImage(key) && !isBlobImage(key) && !useProxy && !useCORS) return [2];
								src = key;
								if (!useProxy) return [3, 2];
								return [4, this.proxy(src)];
							case 1:
								src = _a.sent();
								_a.label = 2;
							case 2:
								this.context.logger.debug("Added image " + key.substring(0, 256));
								return [4, new Promise(function(resolve, reject) {
									var img = new Image();
									img.onload = function() {
										return resolve(img);
									};
									img.onerror = reject;
									if (isInlineBase64Image(src) || useCORS) img.crossOrigin = "anonymous";
									img.src = src;
									if (img.complete === true) setTimeout(function() {
										return resolve(img);
									}, 500);
									if (_this._options.imageTimeout > 0) setTimeout(function() {
										return reject("Timed out (" + _this._options.imageTimeout + "ms) loading image");
									}, _this._options.imageTimeout);
								})];
							case 3: return [2, _a.sent()];
						}
					});
				});
			};
			Cache.prototype.has = function(key) {
				return typeof this._cache[key] !== "undefined";
			};
			Cache.prototype.keys = function() {
				return Promise.resolve(Object.keys(this._cache));
			};
			Cache.prototype.proxy = function(src) {
				var _this = this;
				var proxy = this._options.proxy;
				if (!proxy) throw new Error("No proxy defined");
				var key = src.substring(0, 256);
				return new Promise(function(resolve, reject) {
					var responseType = FEATURES.SUPPORT_RESPONSE_TYPE ? "blob" : "text";
					var xhr = new XMLHttpRequest();
					xhr.onload = function() {
						if (xhr.status === 200) if (responseType === "text") resolve(xhr.response);
						else {
							var reader_1 = new FileReader();
							reader_1.addEventListener("load", function() {
								return resolve(reader_1.result);
							}, false);
							reader_1.addEventListener("error", function(e) {
								return reject(e);
							}, false);
							reader_1.readAsDataURL(xhr.response);
						}
						else reject("Failed to proxy resource " + key + " with status code " + xhr.status);
					};
					xhr.onerror = reject;
					var queryString = proxy.indexOf("?") > -1 ? "&" : "?";
					xhr.open("GET", "" + proxy + queryString + "url=" + encodeURIComponent(src) + "&responseType=" + responseType);
					if (responseType !== "text" && xhr instanceof XMLHttpRequest) xhr.responseType = responseType;
					if (_this._options.imageTimeout) {
						var timeout_1 = _this._options.imageTimeout;
						xhr.timeout = timeout_1;
						xhr.ontimeout = function() {
							return reject("Timed out (" + timeout_1 + "ms) proxying " + key);
						};
					}
					xhr.send();
				});
			};
			return Cache;
		}();
		var INLINE_SVG = /^data:image\/svg\+xml/i;
		var INLINE_BASE64 = /^data:image\/.*;base64,/i;
		var INLINE_IMG = /^data:image\/.*/i;
		var isRenderable = function(src) {
			return FEATURES.SUPPORT_SVG_DRAWING || !isSVG(src);
		};
		var isInlineImage = function(src) {
			return INLINE_IMG.test(src);
		};
		var isInlineBase64Image = function(src) {
			return INLINE_BASE64.test(src);
		};
		var isBlobImage = function(src) {
			return src.substr(0, 4) === "blob";
		};
		var isSVG = function(src) {
			return src.substr(-3).toLowerCase() === "svg" || INLINE_SVG.test(src);
		};
		var Vector = function() {
			function Vector(x, y) {
				this.type = 0;
				this.x = x;
				this.y = y;
			}
			Vector.prototype.add = function(deltaX, deltaY) {
				return new Vector(this.x + deltaX, this.y + deltaY);
			};
			return Vector;
		}();
		var lerp = function(a, b, t) {
			return new Vector(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
		};
		var BezierCurve = function() {
			function BezierCurve(start, startControl, endControl, end) {
				this.type = 1;
				this.start = start;
				this.startControl = startControl;
				this.endControl = endControl;
				this.end = end;
			}
			BezierCurve.prototype.subdivide = function(t, firstHalf) {
				var ab = lerp(this.start, this.startControl, t);
				var bc = lerp(this.startControl, this.endControl, t);
				var cd = lerp(this.endControl, this.end, t);
				var abbc = lerp(ab, bc, t);
				var bccd = lerp(bc, cd, t);
				var dest = lerp(abbc, bccd, t);
				return firstHalf ? new BezierCurve(this.start, ab, abbc, dest) : new BezierCurve(dest, bccd, cd, this.end);
			};
			BezierCurve.prototype.add = function(deltaX, deltaY) {
				return new BezierCurve(this.start.add(deltaX, deltaY), this.startControl.add(deltaX, deltaY), this.endControl.add(deltaX, deltaY), this.end.add(deltaX, deltaY));
			};
			BezierCurve.prototype.reverse = function() {
				return new BezierCurve(this.end, this.endControl, this.startControl, this.start);
			};
			return BezierCurve;
		}();
		var isBezierCurve = function(path) {
			return path.type === 1;
		};
		var BoundCurves = function() {
			function BoundCurves(element) {
				var styles = element.styles;
				var bounds = element.bounds;
				var _a = getAbsoluteValueForTuple(styles.borderTopLeftRadius, bounds.width, bounds.height), tlh = _a[0], tlv = _a[1];
				var _b = getAbsoluteValueForTuple(styles.borderTopRightRadius, bounds.width, bounds.height), trh = _b[0], trv = _b[1];
				var _c = getAbsoluteValueForTuple(styles.borderBottomRightRadius, bounds.width, bounds.height), brh = _c[0], brv = _c[1];
				var _d = getAbsoluteValueForTuple(styles.borderBottomLeftRadius, bounds.width, bounds.height), blh = _d[0], blv = _d[1];
				var factors = [];
				factors.push((tlh + trh) / bounds.width);
				factors.push((blh + brh) / bounds.width);
				factors.push((tlv + blv) / bounds.height);
				factors.push((trv + brv) / bounds.height);
				var maxFactor = Math.max.apply(Math, factors);
				if (maxFactor > 1) {
					tlh /= maxFactor;
					tlv /= maxFactor;
					trh /= maxFactor;
					trv /= maxFactor;
					brh /= maxFactor;
					brv /= maxFactor;
					blh /= maxFactor;
					blv /= maxFactor;
				}
				var topWidth = bounds.width - trh;
				var rightHeight = bounds.height - brv;
				var bottomWidth = bounds.width - brh;
				var leftHeight = bounds.height - blv;
				var borderTopWidth = styles.borderTopWidth;
				var borderRightWidth = styles.borderRightWidth;
				var borderBottomWidth = styles.borderBottomWidth;
				var borderLeftWidth = styles.borderLeftWidth;
				var paddingTop = getAbsoluteValue(styles.paddingTop, element.bounds.width);
				var paddingRight = getAbsoluteValue(styles.paddingRight, element.bounds.width);
				var paddingBottom = getAbsoluteValue(styles.paddingBottom, element.bounds.width);
				var paddingLeft = getAbsoluteValue(styles.paddingLeft, element.bounds.width);
				this.topLeftBorderDoubleOuterBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth / 3, bounds.top + borderTopWidth / 3, tlh - borderLeftWidth / 3, tlv - borderTopWidth / 3, CORNER.TOP_LEFT) : new Vector(bounds.left + borderLeftWidth / 3, bounds.top + borderTopWidth / 3);
				this.topRightBorderDoubleOuterBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top + borderTopWidth / 3, trh - borderRightWidth / 3, trv - borderTopWidth / 3, CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth / 3, bounds.top + borderTopWidth / 3);
				this.bottomRightBorderDoubleOuterBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh - borderRightWidth / 3, brv - borderBottomWidth / 3, CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth / 3, bounds.top + bounds.height - borderBottomWidth / 3);
				this.bottomLeftBorderDoubleOuterBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth / 3, bounds.top + leftHeight, blh - borderLeftWidth / 3, blv - borderBottomWidth / 3, CORNER.BOTTOM_LEFT) : new Vector(bounds.left + borderLeftWidth / 3, bounds.top + bounds.height - borderBottomWidth / 3);
				this.topLeftBorderDoubleInnerBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth * 2 / 3, bounds.top + borderTopWidth * 2 / 3, tlh - borderLeftWidth * 2 / 3, tlv - borderTopWidth * 2 / 3, CORNER.TOP_LEFT) : new Vector(bounds.left + borderLeftWidth * 2 / 3, bounds.top + borderTopWidth * 2 / 3);
				this.topRightBorderDoubleInnerBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top + borderTopWidth * 2 / 3, trh - borderRightWidth * 2 / 3, trv - borderTopWidth * 2 / 3, CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth * 2 / 3, bounds.top + borderTopWidth * 2 / 3);
				this.bottomRightBorderDoubleInnerBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh - borderRightWidth * 2 / 3, brv - borderBottomWidth * 2 / 3, CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth * 2 / 3, bounds.top + bounds.height - borderBottomWidth * 2 / 3);
				this.bottomLeftBorderDoubleInnerBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth * 2 / 3, bounds.top + leftHeight, blh - borderLeftWidth * 2 / 3, blv - borderBottomWidth * 2 / 3, CORNER.BOTTOM_LEFT) : new Vector(bounds.left + borderLeftWidth * 2 / 3, bounds.top + bounds.height - borderBottomWidth * 2 / 3);
				this.topLeftBorderStroke = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth / 2, bounds.top + borderTopWidth / 2, tlh - borderLeftWidth / 2, tlv - borderTopWidth / 2, CORNER.TOP_LEFT) : new Vector(bounds.left + borderLeftWidth / 2, bounds.top + borderTopWidth / 2);
				this.topRightBorderStroke = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top + borderTopWidth / 2, trh - borderRightWidth / 2, trv - borderTopWidth / 2, CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth / 2, bounds.top + borderTopWidth / 2);
				this.bottomRightBorderStroke = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh - borderRightWidth / 2, brv - borderBottomWidth / 2, CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth / 2, bounds.top + bounds.height - borderBottomWidth / 2);
				this.bottomLeftBorderStroke = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth / 2, bounds.top + leftHeight, blh - borderLeftWidth / 2, blv - borderBottomWidth / 2, CORNER.BOTTOM_LEFT) : new Vector(bounds.left + borderLeftWidth / 2, bounds.top + bounds.height - borderBottomWidth / 2);
				this.topLeftBorderBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left, bounds.top, tlh, tlv, CORNER.TOP_LEFT) : new Vector(bounds.left, bounds.top);
				this.topRightBorderBox = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + topWidth, bounds.top, trh, trv, CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width, bounds.top);
				this.bottomRightBorderBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + bottomWidth, bounds.top + rightHeight, brh, brv, CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width, bounds.top + bounds.height);
				this.bottomLeftBorderBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left, bounds.top + leftHeight, blh, blv, CORNER.BOTTOM_LEFT) : new Vector(bounds.left, bounds.top + bounds.height);
				this.topLeftPaddingBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth, bounds.top + borderTopWidth, Math.max(0, tlh - borderLeftWidth), Math.max(0, tlv - borderTopWidth), CORNER.TOP_LEFT) : new Vector(bounds.left + borderLeftWidth, bounds.top + borderTopWidth);
				this.topRightPaddingBox = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + Math.min(topWidth, bounds.width - borderRightWidth), bounds.top + borderTopWidth, topWidth > bounds.width + borderRightWidth ? 0 : Math.max(0, trh - borderRightWidth), Math.max(0, trv - borderTopWidth), CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth, bounds.top + borderTopWidth);
				this.bottomRightPaddingBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + Math.min(bottomWidth, bounds.width - borderLeftWidth), bounds.top + Math.min(rightHeight, bounds.height - borderBottomWidth), Math.max(0, brh - borderRightWidth), Math.max(0, brv - borderBottomWidth), CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width - borderRightWidth, bounds.top + bounds.height - borderBottomWidth);
				this.bottomLeftPaddingBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth, bounds.top + Math.min(leftHeight, bounds.height - borderBottomWidth), Math.max(0, blh - borderLeftWidth), Math.max(0, blv - borderBottomWidth), CORNER.BOTTOM_LEFT) : new Vector(bounds.left + borderLeftWidth, bounds.top + bounds.height - borderBottomWidth);
				this.topLeftContentBox = tlh > 0 || tlv > 0 ? getCurvePoints(bounds.left + borderLeftWidth + paddingLeft, bounds.top + borderTopWidth + paddingTop, Math.max(0, tlh - (borderLeftWidth + paddingLeft)), Math.max(0, tlv - (borderTopWidth + paddingTop)), CORNER.TOP_LEFT) : new Vector(bounds.left + borderLeftWidth + paddingLeft, bounds.top + borderTopWidth + paddingTop);
				this.topRightContentBox = trh > 0 || trv > 0 ? getCurvePoints(bounds.left + Math.min(topWidth, bounds.width + borderLeftWidth + paddingLeft), bounds.top + borderTopWidth + paddingTop, topWidth > bounds.width + borderLeftWidth + paddingLeft ? 0 : trh - borderLeftWidth + paddingLeft, trv - (borderTopWidth + paddingTop), CORNER.TOP_RIGHT) : new Vector(bounds.left + bounds.width - (borderRightWidth + paddingRight), bounds.top + borderTopWidth + paddingTop);
				this.bottomRightContentBox = brh > 0 || brv > 0 ? getCurvePoints(bounds.left + Math.min(bottomWidth, bounds.width - (borderLeftWidth + paddingLeft)), bounds.top + Math.min(rightHeight, bounds.height + borderTopWidth + paddingTop), Math.max(0, brh - (borderRightWidth + paddingRight)), brv - (borderBottomWidth + paddingBottom), CORNER.BOTTOM_RIGHT) : new Vector(bounds.left + bounds.width - (borderRightWidth + paddingRight), bounds.top + bounds.height - (borderBottomWidth + paddingBottom));
				this.bottomLeftContentBox = blh > 0 || blv > 0 ? getCurvePoints(bounds.left + borderLeftWidth + paddingLeft, bounds.top + leftHeight, Math.max(0, blh - (borderLeftWidth + paddingLeft)), blv - (borderBottomWidth + paddingBottom), CORNER.BOTTOM_LEFT) : new Vector(bounds.left + borderLeftWidth + paddingLeft, bounds.top + bounds.height - (borderBottomWidth + paddingBottom));
			}
			return BoundCurves;
		}();
		var CORNER;
		(function(CORNER) {
			CORNER[CORNER["TOP_LEFT"] = 0] = "TOP_LEFT";
			CORNER[CORNER["TOP_RIGHT"] = 1] = "TOP_RIGHT";
			CORNER[CORNER["BOTTOM_RIGHT"] = 2] = "BOTTOM_RIGHT";
			CORNER[CORNER["BOTTOM_LEFT"] = 3] = "BOTTOM_LEFT";
		})(CORNER || (CORNER = {}));
		var getCurvePoints = function(x, y, r1, r2, position) {
			var kappa = 4 * ((Math.sqrt(2) - 1) / 3);
			var ox = r1 * kappa;
			var oy = r2 * kappa;
			var xm = x + r1;
			var ym = y + r2;
			switch (position) {
				case CORNER.TOP_LEFT: return new BezierCurve(new Vector(x, ym), new Vector(x, ym - oy), new Vector(xm - ox, y), new Vector(xm, y));
				case CORNER.TOP_RIGHT: return new BezierCurve(new Vector(x, y), new Vector(x + ox, y), new Vector(xm, ym - oy), new Vector(xm, ym));
				case CORNER.BOTTOM_RIGHT: return new BezierCurve(new Vector(xm, y), new Vector(xm, y + oy), new Vector(x + ox, ym), new Vector(x, ym));
				case CORNER.BOTTOM_LEFT:
				default: return new BezierCurve(new Vector(xm, ym), new Vector(xm - ox, ym), new Vector(x, y + oy), new Vector(x, y));
			}
		};
		var calculateBorderBoxPath = function(curves) {
			return [
				curves.topLeftBorderBox,
				curves.topRightBorderBox,
				curves.bottomRightBorderBox,
				curves.bottomLeftBorderBox
			];
		};
		var calculateContentBoxPath = function(curves) {
			return [
				curves.topLeftContentBox,
				curves.topRightContentBox,
				curves.bottomRightContentBox,
				curves.bottomLeftContentBox
			];
		};
		var calculatePaddingBoxPath = function(curves) {
			return [
				curves.topLeftPaddingBox,
				curves.topRightPaddingBox,
				curves.bottomRightPaddingBox,
				curves.bottomLeftPaddingBox
			];
		};
		var TransformEffect = function() {
			function TransformEffect(offsetX, offsetY, matrix) {
				this.offsetX = offsetX;
				this.offsetY = offsetY;
				this.matrix = matrix;
				this.type = 0;
				this.target = 6;
			}
			return TransformEffect;
		}();
		var ClipEffect = function() {
			function ClipEffect(path, target) {
				this.path = path;
				this.target = target;
				this.type = 1;
			}
			return ClipEffect;
		}();
		var OpacityEffect = function() {
			function OpacityEffect(opacity) {
				this.opacity = opacity;
				this.type = 2;
				this.target = 6;
			}
			return OpacityEffect;
		}();
		var isTransformEffect = function(effect) {
			return effect.type === 0;
		};
		var isClipEffect = function(effect) {
			return effect.type === 1;
		};
		var isOpacityEffect = function(effect) {
			return effect.type === 2;
		};
		var equalPath = function(a, b) {
			if (a.length === b.length) return a.some(function(v, i) {
				return v === b[i];
			});
			return false;
		};
		var transformPath = function(path, deltaX, deltaY, deltaW, deltaH) {
			return path.map(function(point, index) {
				switch (index) {
					case 0: return point.add(deltaX, deltaY);
					case 1: return point.add(deltaX + deltaW, deltaY);
					case 2: return point.add(deltaX + deltaW, deltaY + deltaH);
					case 3: return point.add(deltaX, deltaY + deltaH);
				}
				return point;
			});
		};
		var StackingContext = function() {
			function StackingContext(container) {
				this.element = container;
				this.inlineLevel = [];
				this.nonInlineLevel = [];
				this.negativeZIndex = [];
				this.zeroOrAutoZIndexOrTransformedOrOpacity = [];
				this.positiveZIndex = [];
				this.nonPositionedFloats = [];
				this.nonPositionedInlineLevel = [];
			}
			return StackingContext;
		}();
		var ElementPaint = function() {
			function ElementPaint(container, parent) {
				this.container = container;
				this.parent = parent;
				this.effects = [];
				this.curves = new BoundCurves(this.container);
				if (this.container.styles.opacity < 1) this.effects.push(new OpacityEffect(this.container.styles.opacity));
				if (this.container.styles.transform !== null) {
					var offsetX = this.container.bounds.left + this.container.styles.transformOrigin[0].number;
					var offsetY = this.container.bounds.top + this.container.styles.transformOrigin[1].number;
					var matrix = this.container.styles.transform;
					this.effects.push(new TransformEffect(offsetX, offsetY, matrix));
				}
				if (this.container.styles.overflowX !== 0) {
					var borderBox = calculateBorderBoxPath(this.curves);
					var paddingBox = calculatePaddingBoxPath(this.curves);
					if (equalPath(borderBox, paddingBox)) this.effects.push(new ClipEffect(borderBox, 6));
					else {
						this.effects.push(new ClipEffect(borderBox, 2));
						this.effects.push(new ClipEffect(paddingBox, 4));
					}
				}
			}
			ElementPaint.prototype.getEffects = function(target) {
				var inFlow = [2, 3].indexOf(this.container.styles.position) === -1;
				var parent = this.parent;
				var effects = this.effects.slice(0);
				while (parent) {
					var croplessEffects = parent.effects.filter(function(effect) {
						return !isClipEffect(effect);
					});
					if (inFlow || parent.container.styles.position !== 0 || !parent.parent) {
						effects.unshift.apply(effects, croplessEffects);
						inFlow = [2, 3].indexOf(parent.container.styles.position) === -1;
						if (parent.container.styles.overflowX !== 0) {
							var borderBox = calculateBorderBoxPath(parent.curves);
							var paddingBox = calculatePaddingBoxPath(parent.curves);
							if (!equalPath(borderBox, paddingBox)) effects.unshift(new ClipEffect(paddingBox, 6));
						}
					} else effects.unshift.apply(effects, croplessEffects);
					parent = parent.parent;
				}
				return effects.filter(function(effect) {
					return contains(effect.target, target);
				});
			};
			return ElementPaint;
		}();
		var parseStackTree = function(parent, stackingContext, realStackingContext, listItems) {
			parent.container.elements.forEach(function(child) {
				var treatAsRealStackingContext = contains(child.flags, 4);
				var createsStackingContext = contains(child.flags, 2);
				var paintContainer = new ElementPaint(child, parent);
				if (contains(child.styles.display, 2048)) listItems.push(paintContainer);
				var listOwnerItems = contains(child.flags, 8) ? [] : listItems;
				if (treatAsRealStackingContext || createsStackingContext) {
					var parentStack = treatAsRealStackingContext || child.styles.isPositioned() ? realStackingContext : stackingContext;
					var stack = new StackingContext(paintContainer);
					if (child.styles.isPositioned() || child.styles.opacity < 1 || child.styles.isTransformed()) {
						var order_1 = child.styles.zIndex.order;
						if (order_1 < 0) {
							var index_1 = 0;
							parentStack.negativeZIndex.some(function(current, i) {
								if (order_1 > current.element.container.styles.zIndex.order) {
									index_1 = i;
									return false;
								} else if (index_1 > 0) return true;
								return false;
							});
							parentStack.negativeZIndex.splice(index_1, 0, stack);
						} else if (order_1 > 0) {
							var index_2 = 0;
							parentStack.positiveZIndex.some(function(current, i) {
								if (order_1 >= current.element.container.styles.zIndex.order) {
									index_2 = i + 1;
									return false;
								} else if (index_2 > 0) return true;
								return false;
							});
							parentStack.positiveZIndex.splice(index_2, 0, stack);
						} else parentStack.zeroOrAutoZIndexOrTransformedOrOpacity.push(stack);
					} else if (child.styles.isFloating()) parentStack.nonPositionedFloats.push(stack);
					else parentStack.nonPositionedInlineLevel.push(stack);
					parseStackTree(paintContainer, stack, treatAsRealStackingContext ? stack : realStackingContext, listOwnerItems);
				} else {
					if (child.styles.isInlineLevel()) stackingContext.inlineLevel.push(paintContainer);
					else stackingContext.nonInlineLevel.push(paintContainer);
					parseStackTree(paintContainer, stackingContext, realStackingContext, listOwnerItems);
				}
				if (contains(child.flags, 8)) processListItems(child, listOwnerItems);
			});
		};
		var processListItems = function(owner, elements) {
			var numbering = owner instanceof OLElementContainer ? owner.start : 1;
			var reversed = owner instanceof OLElementContainer ? owner.reversed : false;
			for (var i = 0; i < elements.length; i++) {
				var item = elements[i];
				if (item.container instanceof LIElementContainer && typeof item.container.value === "number" && item.container.value !== 0) numbering = item.container.value;
				item.listValue = createCounterText(numbering, item.container.styles.listStyleType, true);
				numbering += reversed ? -1 : 1;
			}
		};
		var parseStackingContexts = function(container) {
			var paintContainer = new ElementPaint(container, null);
			var root = new StackingContext(paintContainer);
			var listItems = [];
			parseStackTree(paintContainer, root, root, listItems);
			processListItems(paintContainer.container, listItems);
			return root;
		};
		var parsePathForBorder = function(curves, borderSide) {
			switch (borderSide) {
				case 0: return createPathFromCurves(curves.topLeftBorderBox, curves.topLeftPaddingBox, curves.topRightBorderBox, curves.topRightPaddingBox);
				case 1: return createPathFromCurves(curves.topRightBorderBox, curves.topRightPaddingBox, curves.bottomRightBorderBox, curves.bottomRightPaddingBox);
				case 2: return createPathFromCurves(curves.bottomRightBorderBox, curves.bottomRightPaddingBox, curves.bottomLeftBorderBox, curves.bottomLeftPaddingBox);
				default: return createPathFromCurves(curves.bottomLeftBorderBox, curves.bottomLeftPaddingBox, curves.topLeftBorderBox, curves.topLeftPaddingBox);
			}
		};
		var parsePathForBorderDoubleOuter = function(curves, borderSide) {
			switch (borderSide) {
				case 0: return createPathFromCurves(curves.topLeftBorderBox, curves.topLeftBorderDoubleOuterBox, curves.topRightBorderBox, curves.topRightBorderDoubleOuterBox);
				case 1: return createPathFromCurves(curves.topRightBorderBox, curves.topRightBorderDoubleOuterBox, curves.bottomRightBorderBox, curves.bottomRightBorderDoubleOuterBox);
				case 2: return createPathFromCurves(curves.bottomRightBorderBox, curves.bottomRightBorderDoubleOuterBox, curves.bottomLeftBorderBox, curves.bottomLeftBorderDoubleOuterBox);
				default: return createPathFromCurves(curves.bottomLeftBorderBox, curves.bottomLeftBorderDoubleOuterBox, curves.topLeftBorderBox, curves.topLeftBorderDoubleOuterBox);
			}
		};
		var parsePathForBorderDoubleInner = function(curves, borderSide) {
			switch (borderSide) {
				case 0: return createPathFromCurves(curves.topLeftBorderDoubleInnerBox, curves.topLeftPaddingBox, curves.topRightBorderDoubleInnerBox, curves.topRightPaddingBox);
				case 1: return createPathFromCurves(curves.topRightBorderDoubleInnerBox, curves.topRightPaddingBox, curves.bottomRightBorderDoubleInnerBox, curves.bottomRightPaddingBox);
				case 2: return createPathFromCurves(curves.bottomRightBorderDoubleInnerBox, curves.bottomRightPaddingBox, curves.bottomLeftBorderDoubleInnerBox, curves.bottomLeftPaddingBox);
				default: return createPathFromCurves(curves.bottomLeftBorderDoubleInnerBox, curves.bottomLeftPaddingBox, curves.topLeftBorderDoubleInnerBox, curves.topLeftPaddingBox);
			}
		};
		var parsePathForBorderStroke = function(curves, borderSide) {
			switch (borderSide) {
				case 0: return createStrokePathFromCurves(curves.topLeftBorderStroke, curves.topRightBorderStroke);
				case 1: return createStrokePathFromCurves(curves.topRightBorderStroke, curves.bottomRightBorderStroke);
				case 2: return createStrokePathFromCurves(curves.bottomRightBorderStroke, curves.bottomLeftBorderStroke);
				default: return createStrokePathFromCurves(curves.bottomLeftBorderStroke, curves.topLeftBorderStroke);
			}
		};
		var createStrokePathFromCurves = function(outer1, outer2) {
			var path = [];
			if (isBezierCurve(outer1)) path.push(outer1.subdivide(.5, false));
			else path.push(outer1);
			if (isBezierCurve(outer2)) path.push(outer2.subdivide(.5, true));
			else path.push(outer2);
			return path;
		};
		var createPathFromCurves = function(outer1, inner1, outer2, inner2) {
			var path = [];
			if (isBezierCurve(outer1)) path.push(outer1.subdivide(.5, false));
			else path.push(outer1);
			if (isBezierCurve(outer2)) path.push(outer2.subdivide(.5, true));
			else path.push(outer2);
			if (isBezierCurve(inner2)) path.push(inner2.subdivide(.5, true).reverse());
			else path.push(inner2);
			if (isBezierCurve(inner1)) path.push(inner1.subdivide(.5, false).reverse());
			else path.push(inner1);
			return path;
		};
		var paddingBox = function(element) {
			var bounds = element.bounds;
			var styles = element.styles;
			return bounds.add(styles.borderLeftWidth, styles.borderTopWidth, -(styles.borderRightWidth + styles.borderLeftWidth), -(styles.borderTopWidth + styles.borderBottomWidth));
		};
		var contentBox = function(element) {
			var styles = element.styles;
			var bounds = element.bounds;
			var paddingLeft = getAbsoluteValue(styles.paddingLeft, bounds.width);
			var paddingRight = getAbsoluteValue(styles.paddingRight, bounds.width);
			var paddingTop = getAbsoluteValue(styles.paddingTop, bounds.width);
			var paddingBottom = getAbsoluteValue(styles.paddingBottom, bounds.width);
			return bounds.add(paddingLeft + styles.borderLeftWidth, paddingTop + styles.borderTopWidth, -(styles.borderRightWidth + styles.borderLeftWidth + paddingLeft + paddingRight), -(styles.borderTopWidth + styles.borderBottomWidth + paddingTop + paddingBottom));
		};
		var calculateBackgroundPositioningArea = function(backgroundOrigin, element) {
			if (backgroundOrigin === 0) return element.bounds;
			if (backgroundOrigin === 2) return contentBox(element);
			return paddingBox(element);
		};
		var calculateBackgroundPaintingArea = function(backgroundClip, element) {
			if (backgroundClip === 0) return element.bounds;
			if (backgroundClip === 2) return contentBox(element);
			return paddingBox(element);
		};
		var calculateBackgroundRendering = function(container, index, intrinsicSize) {
			var backgroundPositioningArea = calculateBackgroundPositioningArea(getBackgroundValueForIndex(container.styles.backgroundOrigin, index), container);
			var backgroundPaintingArea = calculateBackgroundPaintingArea(getBackgroundValueForIndex(container.styles.backgroundClip, index), container);
			var backgroundImageSize = calculateBackgroundSize(getBackgroundValueForIndex(container.styles.backgroundSize, index), intrinsicSize, backgroundPositioningArea);
			var sizeWidth = backgroundImageSize[0], sizeHeight = backgroundImageSize[1];
			var position = getAbsoluteValueForTuple(getBackgroundValueForIndex(container.styles.backgroundPosition, index), backgroundPositioningArea.width - sizeWidth, backgroundPositioningArea.height - sizeHeight);
			return [
				calculateBackgroundRepeatPath(getBackgroundValueForIndex(container.styles.backgroundRepeat, index), position, backgroundImageSize, backgroundPositioningArea, backgroundPaintingArea),
				Math.round(backgroundPositioningArea.left + position[0]),
				Math.round(backgroundPositioningArea.top + position[1]),
				sizeWidth,
				sizeHeight
			];
		};
		var isAuto = function(token) {
			return isIdentToken(token) && token.value === BACKGROUND_SIZE.AUTO;
		};
		var hasIntrinsicValue = function(value) {
			return typeof value === "number";
		};
		var calculateBackgroundSize = function(size, _a, bounds) {
			var intrinsicWidth = _a[0], intrinsicHeight = _a[1], intrinsicProportion = _a[2];
			var first = size[0], second = size[1];
			if (!first) return [0, 0];
			if (isLengthPercentage(first) && second && isLengthPercentage(second)) return [getAbsoluteValue(first, bounds.width), getAbsoluteValue(second, bounds.height)];
			var hasIntrinsicProportion = hasIntrinsicValue(intrinsicProportion);
			if (isIdentToken(first) && (first.value === BACKGROUND_SIZE.CONTAIN || first.value === BACKGROUND_SIZE.COVER)) {
				if (hasIntrinsicValue(intrinsicProportion)) return bounds.width / bounds.height < intrinsicProportion !== (first.value === BACKGROUND_SIZE.COVER) ? [bounds.width, bounds.width / intrinsicProportion] : [bounds.height * intrinsicProportion, bounds.height];
				return [bounds.width, bounds.height];
			}
			var hasIntrinsicWidth = hasIntrinsicValue(intrinsicWidth);
			var hasIntrinsicHeight = hasIntrinsicValue(intrinsicHeight);
			var hasIntrinsicDimensions = hasIntrinsicWidth || hasIntrinsicHeight;
			if (isAuto(first) && (!second || isAuto(second))) {
				if (hasIntrinsicWidth && hasIntrinsicHeight) return [intrinsicWidth, intrinsicHeight];
				if (!hasIntrinsicProportion && !hasIntrinsicDimensions) return [bounds.width, bounds.height];
				if (hasIntrinsicDimensions && hasIntrinsicProportion) return [hasIntrinsicWidth ? intrinsicWidth : intrinsicHeight * intrinsicProportion, hasIntrinsicHeight ? intrinsicHeight : intrinsicWidth / intrinsicProportion];
				return [hasIntrinsicWidth ? intrinsicWidth : bounds.width, hasIntrinsicHeight ? intrinsicHeight : bounds.height];
			}
			if (hasIntrinsicProportion) {
				var width_3 = 0;
				var height_3 = 0;
				if (isLengthPercentage(first)) width_3 = getAbsoluteValue(first, bounds.width);
				else if (isLengthPercentage(second)) height_3 = getAbsoluteValue(second, bounds.height);
				if (isAuto(first)) width_3 = height_3 * intrinsicProportion;
				else if (!second || isAuto(second)) height_3 = width_3 / intrinsicProportion;
				return [width_3, height_3];
			}
			var width = null;
			var height = null;
			if (isLengthPercentage(first)) width = getAbsoluteValue(first, bounds.width);
			else if (second && isLengthPercentage(second)) height = getAbsoluteValue(second, bounds.height);
			if (width !== null && (!second || isAuto(second))) height = hasIntrinsicWidth && hasIntrinsicHeight ? width / intrinsicWidth * intrinsicHeight : bounds.height;
			if (height !== null && isAuto(first)) width = hasIntrinsicWidth && hasIntrinsicHeight ? height / intrinsicHeight * intrinsicWidth : bounds.width;
			if (width !== null && height !== null) return [width, height];
			throw new Error("Unable to calculate background-size for element");
		};
		var getBackgroundValueForIndex = function(values, index) {
			var value = values[index];
			if (typeof value === "undefined") return values[0];
			return value;
		};
		var calculateBackgroundRepeatPath = function(repeat, _a, _b, backgroundPositioningArea, backgroundPaintingArea) {
			var x = _a[0], y = _a[1];
			var width = _b[0], height = _b[1];
			switch (repeat) {
				case 2: return [
					new Vector(Math.round(backgroundPositioningArea.left), Math.round(backgroundPositioningArea.top + y)),
					new Vector(Math.round(backgroundPositioningArea.left + backgroundPositioningArea.width), Math.round(backgroundPositioningArea.top + y)),
					new Vector(Math.round(backgroundPositioningArea.left + backgroundPositioningArea.width), Math.round(height + backgroundPositioningArea.top + y)),
					new Vector(Math.round(backgroundPositioningArea.left), Math.round(height + backgroundPositioningArea.top + y))
				];
				case 3: return [
					new Vector(Math.round(backgroundPositioningArea.left + x), Math.round(backgroundPositioningArea.top)),
					new Vector(Math.round(backgroundPositioningArea.left + x + width), Math.round(backgroundPositioningArea.top)),
					new Vector(Math.round(backgroundPositioningArea.left + x + width), Math.round(backgroundPositioningArea.height + backgroundPositioningArea.top)),
					new Vector(Math.round(backgroundPositioningArea.left + x), Math.round(backgroundPositioningArea.height + backgroundPositioningArea.top))
				];
				case 1: return [
					new Vector(Math.round(backgroundPositioningArea.left + x), Math.round(backgroundPositioningArea.top + y)),
					new Vector(Math.round(backgroundPositioningArea.left + x + width), Math.round(backgroundPositioningArea.top + y)),
					new Vector(Math.round(backgroundPositioningArea.left + x + width), Math.round(backgroundPositioningArea.top + y + height)),
					new Vector(Math.round(backgroundPositioningArea.left + x), Math.round(backgroundPositioningArea.top + y + height))
				];
				default: return [
					new Vector(Math.round(backgroundPaintingArea.left), Math.round(backgroundPaintingArea.top)),
					new Vector(Math.round(backgroundPaintingArea.left + backgroundPaintingArea.width), Math.round(backgroundPaintingArea.top)),
					new Vector(Math.round(backgroundPaintingArea.left + backgroundPaintingArea.width), Math.round(backgroundPaintingArea.height + backgroundPaintingArea.top)),
					new Vector(Math.round(backgroundPaintingArea.left), Math.round(backgroundPaintingArea.height + backgroundPaintingArea.top))
				];
			}
		};
		var SMALL_IMAGE = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
		var SAMPLE_TEXT = "Hidden Text";
		var FontMetrics = function() {
			function FontMetrics(document) {
				this._data = {};
				this._document = document;
			}
			FontMetrics.prototype.parseMetrics = function(fontFamily, fontSize) {
				var container = this._document.createElement("div");
				var img = this._document.createElement("img");
				var span = this._document.createElement("span");
				var body = this._document.body;
				container.style.visibility = "hidden";
				container.style.fontFamily = fontFamily;
				container.style.fontSize = fontSize;
				container.style.margin = "0";
				container.style.padding = "0";
				container.style.whiteSpace = "nowrap";
				body.appendChild(container);
				img.src = SMALL_IMAGE;
				img.width = 1;
				img.height = 1;
				img.style.margin = "0";
				img.style.padding = "0";
				img.style.verticalAlign = "baseline";
				span.style.fontFamily = fontFamily;
				span.style.fontSize = fontSize;
				span.style.margin = "0";
				span.style.padding = "0";
				span.appendChild(this._document.createTextNode(SAMPLE_TEXT));
				container.appendChild(span);
				container.appendChild(img);
				var baseline = img.offsetTop - span.offsetTop + 2;
				container.removeChild(span);
				container.appendChild(this._document.createTextNode(SAMPLE_TEXT));
				container.style.lineHeight = "normal";
				img.style.verticalAlign = "super";
				var middle = img.offsetTop - container.offsetTop + 2;
				body.removeChild(container);
				return {
					baseline,
					middle
				};
			};
			FontMetrics.prototype.getMetrics = function(fontFamily, fontSize) {
				var key = fontFamily + " " + fontSize;
				if (typeof this._data[key] === "undefined") this._data[key] = this.parseMetrics(fontFamily, fontSize);
				return this._data[key];
			};
			return FontMetrics;
		}();
		var Renderer = function() {
			function Renderer(context, options) {
				this.context = context;
				this.options = options;
			}
			return Renderer;
		}();
		var MASK_OFFSET = 1e4;
		var CanvasRenderer = function(_super) {
			__extends(CanvasRenderer, _super);
			function CanvasRenderer(context, options) {
				var _this = _super.call(this, context, options) || this;
				_this._activeEffects = [];
				_this.canvas = options.canvas ? options.canvas : document.createElement("canvas");
				_this.ctx = _this.canvas.getContext("2d");
				if (!options.canvas) {
					_this.canvas.width = Math.floor(options.width * options.scale);
					_this.canvas.height = Math.floor(options.height * options.scale);
					_this.canvas.style.width = options.width + "px";
					_this.canvas.style.height = options.height + "px";
				}
				_this.fontMetrics = new FontMetrics(document);
				_this.ctx.scale(_this.options.scale, _this.options.scale);
				_this.ctx.translate(-options.x, -options.y);
				_this.ctx.textBaseline = "bottom";
				_this._activeEffects = [];
				_this.context.logger.debug("Canvas renderer initialized (" + options.width + "x" + options.height + ") with scale " + options.scale);
				return _this;
			}
			CanvasRenderer.prototype.applyEffects = function(effects) {
				var _this = this;
				while (this._activeEffects.length) this.popEffect();
				effects.forEach(function(effect) {
					return _this.applyEffect(effect);
				});
			};
			CanvasRenderer.prototype.applyEffect = function(effect) {
				this.ctx.save();
				if (isOpacityEffect(effect)) this.ctx.globalAlpha = effect.opacity;
				if (isTransformEffect(effect)) {
					this.ctx.translate(effect.offsetX, effect.offsetY);
					this.ctx.transform(effect.matrix[0], effect.matrix[1], effect.matrix[2], effect.matrix[3], effect.matrix[4], effect.matrix[5]);
					this.ctx.translate(-effect.offsetX, -effect.offsetY);
				}
				if (isClipEffect(effect)) {
					this.path(effect.path);
					this.ctx.clip();
				}
				this._activeEffects.push(effect);
			};
			CanvasRenderer.prototype.popEffect = function() {
				this._activeEffects.pop();
				this.ctx.restore();
			};
			CanvasRenderer.prototype.renderStack = function(stack) {
				return __awaiter(this, void 0, void 0, function() {
					var styles;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								styles = stack.element.container.styles;
								if (!styles.isVisible()) return [3, 2];
								return [4, this.renderStackContent(stack)];
							case 1:
								_a.sent();
								_a.label = 2;
							case 2: return [2];
						}
					});
				});
			};
			CanvasRenderer.prototype.renderNode = function(paint) {
				return __awaiter(this, void 0, void 0, function() {
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								if (contains(paint.container.flags, 16)) debugger;
								if (!paint.container.styles.isVisible()) return [3, 3];
								return [4, this.renderNodeBackgroundAndBorders(paint)];
							case 1:
								_a.sent();
								return [4, this.renderNodeContent(paint)];
							case 2:
								_a.sent();
								_a.label = 3;
							case 3: return [2];
						}
					});
				});
			};
			CanvasRenderer.prototype.renderTextWithLetterSpacing = function(text, letterSpacing, baseline) {
				var _this = this;
				if (letterSpacing === 0) this.ctx.fillText(text.text, text.bounds.left, text.bounds.top + baseline);
				else segmentGraphemes(text.text).reduce(function(left, letter) {
					_this.ctx.fillText(letter, left, text.bounds.top + baseline);
					return left + _this.ctx.measureText(letter).width;
				}, text.bounds.left);
			};
			CanvasRenderer.prototype.createFontStyle = function(styles) {
				var fontVariant = styles.fontVariant.filter(function(variant) {
					return variant === "normal" || variant === "small-caps";
				}).join("");
				var fontFamily = fixIOSSystemFonts(styles.fontFamily).join(", ");
				var fontSize = isDimensionToken(styles.fontSize) ? "" + styles.fontSize.number + styles.fontSize.unit : styles.fontSize.number + "px";
				return [
					[
						styles.fontStyle,
						fontVariant,
						styles.fontWeight,
						fontSize,
						fontFamily
					].join(" "),
					fontFamily,
					fontSize
				];
			};
			CanvasRenderer.prototype.renderTextNode = function(text, styles) {
				return __awaiter(this, void 0, void 0, function() {
					var _a, font, fontFamily, fontSize, _b, baseline, middle, paintOrder;
					var _this = this;
					return __generator(this, function(_c) {
						_a = this.createFontStyle(styles), font = _a[0], fontFamily = _a[1], fontSize = _a[2];
						this.ctx.font = font;
						this.ctx.direction = styles.direction === 1 ? "rtl" : "ltr";
						this.ctx.textAlign = "left";
						this.ctx.textBaseline = "alphabetic";
						_b = this.fontMetrics.getMetrics(fontFamily, fontSize), baseline = _b.baseline, middle = _b.middle;
						paintOrder = styles.paintOrder;
						text.textBounds.forEach(function(text) {
							paintOrder.forEach(function(paintOrderLayer) {
								switch (paintOrderLayer) {
									case 0:
										_this.ctx.fillStyle = asString(styles.color);
										_this.renderTextWithLetterSpacing(text, styles.letterSpacing, baseline);
										var textShadows = styles.textShadow;
										if (textShadows.length && text.text.trim().length) {
											textShadows.slice(0).reverse().forEach(function(textShadow) {
												_this.ctx.shadowColor = asString(textShadow.color);
												_this.ctx.shadowOffsetX = textShadow.offsetX.number * _this.options.scale;
												_this.ctx.shadowOffsetY = textShadow.offsetY.number * _this.options.scale;
												_this.ctx.shadowBlur = textShadow.blur.number;
												_this.renderTextWithLetterSpacing(text, styles.letterSpacing, baseline);
											});
											_this.ctx.shadowColor = "";
											_this.ctx.shadowOffsetX = 0;
											_this.ctx.shadowOffsetY = 0;
											_this.ctx.shadowBlur = 0;
										}
										if (styles.textDecorationLine.length) {
											_this.ctx.fillStyle = asString(styles.textDecorationColor || styles.color);
											styles.textDecorationLine.forEach(function(textDecorationLine) {
												switch (textDecorationLine) {
													case 1:
														_this.ctx.fillRect(text.bounds.left, Math.round(text.bounds.top + baseline), text.bounds.width, 1);
														break;
													case 2:
														_this.ctx.fillRect(text.bounds.left, Math.round(text.bounds.top), text.bounds.width, 1);
														break;
													case 3:
														_this.ctx.fillRect(text.bounds.left, Math.ceil(text.bounds.top + middle), text.bounds.width, 1);
														break;
												}
											});
										}
										break;
									case 1:
										if (styles.webkitTextStrokeWidth && text.text.trim().length) {
											_this.ctx.strokeStyle = asString(styles.webkitTextStrokeColor);
											_this.ctx.lineWidth = styles.webkitTextStrokeWidth;
											_this.ctx.lineJoin = !!window.chrome ? "miter" : "round";
											_this.ctx.strokeText(text.text, text.bounds.left, text.bounds.top + baseline);
										}
										_this.ctx.strokeStyle = "";
										_this.ctx.lineWidth = 0;
										_this.ctx.lineJoin = "miter";
										break;
								}
							});
						});
						return [2];
					});
				});
			};
			CanvasRenderer.prototype.renderReplacedElement = function(container, curves, image) {
				if (image && container.intrinsicWidth > 0 && container.intrinsicHeight > 0) {
					var box = contentBox(container);
					var path = calculatePaddingBoxPath(curves);
					this.path(path);
					this.ctx.save();
					this.ctx.clip();
					this.ctx.drawImage(image, 0, 0, container.intrinsicWidth, container.intrinsicHeight, box.left, box.top, box.width, box.height);
					this.ctx.restore();
				}
			};
			CanvasRenderer.prototype.renderNodeContent = function(paint) {
				return __awaiter(this, void 0, void 0, function() {
					var container, curves, styles, _i, _a, child, image, image, iframeRenderer, canvas, size, _b, fontFamily, fontSize, baseline, bounds, x, textBounds, img, image, url, fontFamily, bounds;
					return __generator(this, function(_c) {
						switch (_c.label) {
							case 0:
								this.applyEffects(paint.getEffects(4));
								container = paint.container;
								curves = paint.curves;
								styles = container.styles;
								_i = 0, _a = container.textNodes;
								_c.label = 1;
							case 1:
								if (!(_i < _a.length)) return [3, 4];
								child = _a[_i];
								return [4, this.renderTextNode(child, styles)];
							case 2:
								_c.sent();
								_c.label = 3;
							case 3:
								_i++;
								return [3, 1];
							case 4:
								if (!(container instanceof ImageElementContainer)) return [3, 8];
								_c.label = 5;
							case 5:
								_c.trys.push([
									5,
									7,
									,
									8
								]);
								return [4, this.context.cache.match(container.src)];
							case 6:
								image = _c.sent();
								this.renderReplacedElement(container, curves, image);
								return [3, 8];
							case 7:
								_c.sent();
								this.context.logger.error("Error loading image " + container.src);
								return [3, 8];
							case 8:
								if (container instanceof CanvasElementContainer) this.renderReplacedElement(container, curves, container.canvas);
								if (!(container instanceof SVGElementContainer)) return [3, 12];
								_c.label = 9;
							case 9:
								_c.trys.push([
									9,
									11,
									,
									12
								]);
								return [4, this.context.cache.match(container.svg)];
							case 10:
								image = _c.sent();
								this.renderReplacedElement(container, curves, image);
								return [3, 12];
							case 11:
								_c.sent();
								this.context.logger.error("Error loading svg " + container.svg.substring(0, 255));
								return [3, 12];
							case 12:
								if (!(container instanceof IFrameElementContainer && container.tree)) return [3, 14];
								iframeRenderer = new CanvasRenderer(this.context, {
									scale: this.options.scale,
									backgroundColor: container.backgroundColor,
									x: 0,
									y: 0,
									width: container.width,
									height: container.height
								});
								return [4, iframeRenderer.render(container.tree)];
							case 13:
								canvas = _c.sent();
								if (container.width && container.height) this.ctx.drawImage(canvas, 0, 0, container.width, container.height, container.bounds.left, container.bounds.top, container.bounds.width, container.bounds.height);
								_c.label = 14;
							case 14:
								if (container instanceof InputElementContainer) {
									size = Math.min(container.bounds.width, container.bounds.height);
									if (container.type === CHECKBOX) {
										if (container.checked) {
											this.ctx.save();
											this.path([
												new Vector(container.bounds.left + size * .39363, container.bounds.top + size * .79),
												new Vector(container.bounds.left + size * .16, container.bounds.top + size * .5549),
												new Vector(container.bounds.left + size * .27347, container.bounds.top + size * .44071),
												new Vector(container.bounds.left + size * .39694, container.bounds.top + size * .5649),
												new Vector(container.bounds.left + size * .72983, container.bounds.top + size * .23),
												new Vector(container.bounds.left + size * .84, container.bounds.top + size * .34085),
												new Vector(container.bounds.left + size * .39363, container.bounds.top + size * .79)
											]);
											this.ctx.fillStyle = asString(INPUT_COLOR);
											this.ctx.fill();
											this.ctx.restore();
										}
									} else if (container.type === RADIO) {
										if (container.checked) {
											this.ctx.save();
											this.ctx.beginPath();
											this.ctx.arc(container.bounds.left + size / 2, container.bounds.top + size / 2, size / 4, 0, Math.PI * 2, true);
											this.ctx.fillStyle = asString(INPUT_COLOR);
											this.ctx.fill();
											this.ctx.restore();
										}
									}
								}
								if (isTextInputElement(container) && container.value.length) {
									_b = this.createFontStyle(styles), fontFamily = _b[0], fontSize = _b[1];
									baseline = this.fontMetrics.getMetrics(fontFamily, fontSize).baseline;
									this.ctx.font = fontFamily;
									this.ctx.fillStyle = asString(styles.color);
									this.ctx.textBaseline = "alphabetic";
									this.ctx.textAlign = canvasTextAlign(container.styles.textAlign);
									bounds = contentBox(container);
									x = 0;
									switch (container.styles.textAlign) {
										case 1:
											x += bounds.width / 2;
											break;
										case 2:
											x += bounds.width;
											break;
									}
									textBounds = bounds.add(x, 0, 0, -bounds.height / 2 + 1);
									this.ctx.save();
									this.path([
										new Vector(bounds.left, bounds.top),
										new Vector(bounds.left + bounds.width, bounds.top),
										new Vector(bounds.left + bounds.width, bounds.top + bounds.height),
										new Vector(bounds.left, bounds.top + bounds.height)
									]);
									this.ctx.clip();
									this.renderTextWithLetterSpacing(new TextBounds(container.value, textBounds), styles.letterSpacing, baseline);
									this.ctx.restore();
									this.ctx.textBaseline = "alphabetic";
									this.ctx.textAlign = "left";
								}
								if (!contains(container.styles.display, 2048)) return [3, 20];
								if (!(container.styles.listStyleImage !== null)) return [3, 19];
								img = container.styles.listStyleImage;
								if (!(img.type === 0)) return [3, 18];
								image = void 0;
								url = img.url;
								_c.label = 15;
							case 15:
								_c.trys.push([
									15,
									17,
									,
									18
								]);
								return [4, this.context.cache.match(url)];
							case 16:
								image = _c.sent();
								this.ctx.drawImage(image, container.bounds.left - (image.width + 10), container.bounds.top);
								return [3, 18];
							case 17:
								_c.sent();
								this.context.logger.error("Error loading list-style-image " + url);
								return [3, 18];
							case 18: return [3, 20];
							case 19:
								if (paint.listValue && container.styles.listStyleType !== -1) {
									fontFamily = this.createFontStyle(styles)[0];
									this.ctx.font = fontFamily;
									this.ctx.fillStyle = asString(styles.color);
									this.ctx.textBaseline = "middle";
									this.ctx.textAlign = "right";
									bounds = new Bounds(container.bounds.left, container.bounds.top + getAbsoluteValue(container.styles.paddingTop, container.bounds.width), container.bounds.width, computeLineHeight(styles.lineHeight, styles.fontSize.number) / 2 + 1);
									this.renderTextWithLetterSpacing(new TextBounds(paint.listValue, bounds), styles.letterSpacing, computeLineHeight(styles.lineHeight, styles.fontSize.number) / 2 + 2);
									this.ctx.textBaseline = "bottom";
									this.ctx.textAlign = "left";
								}
								_c.label = 20;
							case 20: return [2];
						}
					});
				});
			};
			CanvasRenderer.prototype.renderStackContent = function(stack) {
				return __awaiter(this, void 0, void 0, function() {
					var _i, _a, child, _b, _c, child, _d, _e, child, _f, _g, child, _h, _j, child, _k, _l, child, _m, _o, child;
					return __generator(this, function(_p) {
						switch (_p.label) {
							case 0:
								if (contains(stack.element.container.flags, 16)) debugger;
								return [4, this.renderNodeBackgroundAndBorders(stack.element)];
							case 1:
								_p.sent();
								_i = 0, _a = stack.negativeZIndex;
								_p.label = 2;
							case 2:
								if (!(_i < _a.length)) return [3, 5];
								child = _a[_i];
								return [4, this.renderStack(child)];
							case 3:
								_p.sent();
								_p.label = 4;
							case 4:
								_i++;
								return [3, 2];
							case 5: return [4, this.renderNodeContent(stack.element)];
							case 6:
								_p.sent();
								_b = 0, _c = stack.nonInlineLevel;
								_p.label = 7;
							case 7:
								if (!(_b < _c.length)) return [3, 10];
								child = _c[_b];
								return [4, this.renderNode(child)];
							case 8:
								_p.sent();
								_p.label = 9;
							case 9:
								_b++;
								return [3, 7];
							case 10:
								_d = 0, _e = stack.nonPositionedFloats;
								_p.label = 11;
							case 11:
								if (!(_d < _e.length)) return [3, 14];
								child = _e[_d];
								return [4, this.renderStack(child)];
							case 12:
								_p.sent();
								_p.label = 13;
							case 13:
								_d++;
								return [3, 11];
							case 14:
								_f = 0, _g = stack.nonPositionedInlineLevel;
								_p.label = 15;
							case 15:
								if (!(_f < _g.length)) return [3, 18];
								child = _g[_f];
								return [4, this.renderStack(child)];
							case 16:
								_p.sent();
								_p.label = 17;
							case 17:
								_f++;
								return [3, 15];
							case 18:
								_h = 0, _j = stack.inlineLevel;
								_p.label = 19;
							case 19:
								if (!(_h < _j.length)) return [3, 22];
								child = _j[_h];
								return [4, this.renderNode(child)];
							case 20:
								_p.sent();
								_p.label = 21;
							case 21:
								_h++;
								return [3, 19];
							case 22:
								_k = 0, _l = stack.zeroOrAutoZIndexOrTransformedOrOpacity;
								_p.label = 23;
							case 23:
								if (!(_k < _l.length)) return [3, 26];
								child = _l[_k];
								return [4, this.renderStack(child)];
							case 24:
								_p.sent();
								_p.label = 25;
							case 25:
								_k++;
								return [3, 23];
							case 26:
								_m = 0, _o = stack.positiveZIndex;
								_p.label = 27;
							case 27:
								if (!(_m < _o.length)) return [3, 30];
								child = _o[_m];
								return [4, this.renderStack(child)];
							case 28:
								_p.sent();
								_p.label = 29;
							case 29:
								_m++;
								return [3, 27];
							case 30: return [2];
						}
					});
				});
			};
			CanvasRenderer.prototype.mask = function(paths) {
				this.ctx.beginPath();
				this.ctx.moveTo(0, 0);
				this.ctx.lineTo(this.canvas.width, 0);
				this.ctx.lineTo(this.canvas.width, this.canvas.height);
				this.ctx.lineTo(0, this.canvas.height);
				this.ctx.lineTo(0, 0);
				this.formatPath(paths.slice(0).reverse());
				this.ctx.closePath();
			};
			CanvasRenderer.prototype.path = function(paths) {
				this.ctx.beginPath();
				this.formatPath(paths);
				this.ctx.closePath();
			};
			CanvasRenderer.prototype.formatPath = function(paths) {
				var _this = this;
				paths.forEach(function(point, index) {
					var start = isBezierCurve(point) ? point.start : point;
					if (index === 0) _this.ctx.moveTo(start.x, start.y);
					else _this.ctx.lineTo(start.x, start.y);
					if (isBezierCurve(point)) _this.ctx.bezierCurveTo(point.startControl.x, point.startControl.y, point.endControl.x, point.endControl.y, point.end.x, point.end.y);
				});
			};
			CanvasRenderer.prototype.renderRepeat = function(path, pattern, offsetX, offsetY) {
				this.path(path);
				this.ctx.fillStyle = pattern;
				this.ctx.translate(offsetX, offsetY);
				this.ctx.fill();
				this.ctx.translate(-offsetX, -offsetY);
			};
			CanvasRenderer.prototype.resizeImage = function(image, width, height) {
				var _a;
				if (image.width === width && image.height === height) return image;
				var canvas = ((_a = this.canvas.ownerDocument) !== null && _a !== void 0 ? _a : document).createElement("canvas");
				canvas.width = Math.max(1, width);
				canvas.height = Math.max(1, height);
				canvas.getContext("2d").drawImage(image, 0, 0, image.width, image.height, 0, 0, width, height);
				return canvas;
			};
			CanvasRenderer.prototype.renderBackgroundImage = function(container) {
				return __awaiter(this, void 0, void 0, function() {
					var index, _loop_1, this_1, _i, _a, backgroundImage;
					return __generator(this, function(_b) {
						switch (_b.label) {
							case 0:
								index = container.styles.backgroundImage.length - 1;
								_loop_1 = function(backgroundImage) {
									var image, url, _c, path, x, y, width, height, pattern, _d, path, x, y, width, height, _e, lineLength, x0, x1, y0, y1, canvas, ctx, gradient_1, pattern, _f, path, left, top_1, width, height, position, x, y, _g, rx, ry, radialGradient_1, midX, midY, f, invF;
									return __generator(this, function(_h) {
										switch (_h.label) {
											case 0:
												if (!(backgroundImage.type === 0)) return [3, 5];
												image = void 0;
												url = backgroundImage.url;
												_h.label = 1;
											case 1:
												_h.trys.push([
													1,
													3,
													,
													4
												]);
												return [4, this_1.context.cache.match(url)];
											case 2:
												image = _h.sent();
												return [3, 4];
											case 3:
												_h.sent();
												this_1.context.logger.error("Error loading background-image " + url);
												return [3, 4];
											case 4:
												if (image) {
													_c = calculateBackgroundRendering(container, index, [
														image.width,
														image.height,
														image.width / image.height
													]), path = _c[0], x = _c[1], y = _c[2], width = _c[3], height = _c[4];
													pattern = this_1.ctx.createPattern(this_1.resizeImage(image, width, height), "repeat");
													this_1.renderRepeat(path, pattern, x, y);
												}
												return [3, 6];
											case 5:
												if (isLinearGradient(backgroundImage)) {
													_d = calculateBackgroundRendering(container, index, [
														null,
														null,
														null
													]), path = _d[0], x = _d[1], y = _d[2], width = _d[3], height = _d[4];
													_e = calculateGradientDirection(backgroundImage.angle, width, height), lineLength = _e[0], x0 = _e[1], x1 = _e[2], y0 = _e[3], y1 = _e[4];
													canvas = document.createElement("canvas");
													canvas.width = width;
													canvas.height = height;
													ctx = canvas.getContext("2d");
													gradient_1 = ctx.createLinearGradient(x0, y0, x1, y1);
													processColorStops(backgroundImage.stops, lineLength).forEach(function(colorStop) {
														return gradient_1.addColorStop(colorStop.stop, asString(colorStop.color));
													});
													ctx.fillStyle = gradient_1;
													ctx.fillRect(0, 0, width, height);
													if (width > 0 && height > 0) {
														pattern = this_1.ctx.createPattern(canvas, "repeat");
														this_1.renderRepeat(path, pattern, x, y);
													}
												} else if (isRadialGradient(backgroundImage)) {
													_f = calculateBackgroundRendering(container, index, [
														null,
														null,
														null
													]), path = _f[0], left = _f[1], top_1 = _f[2], width = _f[3], height = _f[4];
													position = backgroundImage.position.length === 0 ? [FIFTY_PERCENT] : backgroundImage.position;
													x = getAbsoluteValue(position[0], width);
													y = getAbsoluteValue(position[position.length - 1], height);
													_g = calculateRadius(backgroundImage, x, y, width, height), rx = _g[0], ry = _g[1];
													if (rx > 0 && ry > 0) {
														radialGradient_1 = this_1.ctx.createRadialGradient(left + x, top_1 + y, 0, left + x, top_1 + y, rx);
														processColorStops(backgroundImage.stops, rx * 2).forEach(function(colorStop) {
															return radialGradient_1.addColorStop(colorStop.stop, asString(colorStop.color));
														});
														this_1.path(path);
														this_1.ctx.fillStyle = radialGradient_1;
														if (rx !== ry) {
															midX = container.bounds.left + .5 * container.bounds.width;
															midY = container.bounds.top + .5 * container.bounds.height;
															f = ry / rx;
															invF = 1 / f;
															this_1.ctx.save();
															this_1.ctx.translate(midX, midY);
															this_1.ctx.transform(1, 0, 0, f, 0, 0);
															this_1.ctx.translate(-midX, -midY);
															this_1.ctx.fillRect(left, invF * (top_1 - midY) + midY, width, height * invF);
															this_1.ctx.restore();
														} else this_1.ctx.fill();
													}
												}
												_h.label = 6;
											case 6:
												index--;
												return [2];
										}
									});
								};
								this_1 = this;
								_i = 0, _a = container.styles.backgroundImage.slice(0).reverse();
								_b.label = 1;
							case 1:
								if (!(_i < _a.length)) return [3, 4];
								backgroundImage = _a[_i];
								return [5, _loop_1(backgroundImage)];
							case 2:
								_b.sent();
								_b.label = 3;
							case 3:
								_i++;
								return [3, 1];
							case 4: return [2];
						}
					});
				});
			};
			CanvasRenderer.prototype.renderSolidBorder = function(color, side, curvePoints) {
				return __awaiter(this, void 0, void 0, function() {
					return __generator(this, function(_a) {
						this.path(parsePathForBorder(curvePoints, side));
						this.ctx.fillStyle = asString(color);
						this.ctx.fill();
						return [2];
					});
				});
			};
			CanvasRenderer.prototype.renderDoubleBorder = function(color, width, side, curvePoints) {
				return __awaiter(this, void 0, void 0, function() {
					var outerPaths, innerPaths;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								if (!(width < 3)) return [3, 2];
								return [4, this.renderSolidBorder(color, side, curvePoints)];
							case 1:
								_a.sent();
								return [2];
							case 2:
								outerPaths = parsePathForBorderDoubleOuter(curvePoints, side);
								this.path(outerPaths);
								this.ctx.fillStyle = asString(color);
								this.ctx.fill();
								innerPaths = parsePathForBorderDoubleInner(curvePoints, side);
								this.path(innerPaths);
								this.ctx.fill();
								return [2];
						}
					});
				});
			};
			CanvasRenderer.prototype.renderNodeBackgroundAndBorders = function(paint) {
				return __awaiter(this, void 0, void 0, function() {
					var styles, hasBackground, borders, backgroundPaintingArea, side, _i, borders_1, border;
					var _this = this;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								this.applyEffects(paint.getEffects(2));
								styles = paint.container.styles;
								hasBackground = !isTransparent(styles.backgroundColor) || styles.backgroundImage.length;
								borders = [
									{
										style: styles.borderTopStyle,
										color: styles.borderTopColor,
										width: styles.borderTopWidth
									},
									{
										style: styles.borderRightStyle,
										color: styles.borderRightColor,
										width: styles.borderRightWidth
									},
									{
										style: styles.borderBottomStyle,
										color: styles.borderBottomColor,
										width: styles.borderBottomWidth
									},
									{
										style: styles.borderLeftStyle,
										color: styles.borderLeftColor,
										width: styles.borderLeftWidth
									}
								];
								backgroundPaintingArea = calculateBackgroundCurvedPaintingArea(getBackgroundValueForIndex(styles.backgroundClip, 0), paint.curves);
								if (!(hasBackground || styles.boxShadow.length)) return [3, 2];
								this.ctx.save();
								this.path(backgroundPaintingArea);
								this.ctx.clip();
								if (!isTransparent(styles.backgroundColor)) {
									this.ctx.fillStyle = asString(styles.backgroundColor);
									this.ctx.fill();
								}
								return [4, this.renderBackgroundImage(paint.container)];
							case 1:
								_a.sent();
								this.ctx.restore();
								styles.boxShadow.slice(0).reverse().forEach(function(shadow) {
									_this.ctx.save();
									var borderBoxArea = calculateBorderBoxPath(paint.curves);
									var maskOffset = shadow.inset ? 0 : MASK_OFFSET;
									var shadowPaintingArea = transformPath(borderBoxArea, -maskOffset + (shadow.inset ? 1 : -1) * shadow.spread.number, (shadow.inset ? 1 : -1) * shadow.spread.number, shadow.spread.number * (shadow.inset ? -2 : 2), shadow.spread.number * (shadow.inset ? -2 : 2));
									if (shadow.inset) {
										_this.path(borderBoxArea);
										_this.ctx.clip();
										_this.mask(shadowPaintingArea);
									} else {
										_this.mask(borderBoxArea);
										_this.ctx.clip();
										_this.path(shadowPaintingArea);
									}
									_this.ctx.shadowOffsetX = shadow.offsetX.number + maskOffset;
									_this.ctx.shadowOffsetY = shadow.offsetY.number;
									_this.ctx.shadowColor = asString(shadow.color);
									_this.ctx.shadowBlur = shadow.blur.number;
									_this.ctx.fillStyle = shadow.inset ? asString(shadow.color) : "rgba(0,0,0,1)";
									_this.ctx.fill();
									_this.ctx.restore();
								});
								_a.label = 2;
							case 2:
								side = 0;
								_i = 0, borders_1 = borders;
								_a.label = 3;
							case 3:
								if (!(_i < borders_1.length)) return [3, 13];
								border = borders_1[_i];
								if (!(border.style !== 0 && !isTransparent(border.color) && border.width > 0)) return [3, 11];
								if (!(border.style === 2)) return [3, 5];
								return [4, this.renderDashedDottedBorder(border.color, border.width, side, paint.curves, 2)];
							case 4:
								_a.sent();
								return [3, 11];
							case 5:
								if (!(border.style === 3)) return [3, 7];
								return [4, this.renderDashedDottedBorder(border.color, border.width, side, paint.curves, 3)];
							case 6:
								_a.sent();
								return [3, 11];
							case 7:
								if (!(border.style === 4)) return [3, 9];
								return [4, this.renderDoubleBorder(border.color, border.width, side, paint.curves)];
							case 8:
								_a.sent();
								return [3, 11];
							case 9: return [4, this.renderSolidBorder(border.color, side, paint.curves)];
							case 10:
								_a.sent();
								_a.label = 11;
							case 11:
								side++;
								_a.label = 12;
							case 12:
								_i++;
								return [3, 3];
							case 13: return [2];
						}
					});
				});
			};
			CanvasRenderer.prototype.renderDashedDottedBorder = function(color, width, side, curvePoints, style) {
				return __awaiter(this, void 0, void 0, function() {
					var strokePaths, boxPaths, startX, startY, endX, endY, length, dashLength, spaceLength, useLineDash, multiplier, numberOfDashes, minSpace, maxSpace, path1, path2, path1, path2;
					return __generator(this, function(_a) {
						this.ctx.save();
						strokePaths = parsePathForBorderStroke(curvePoints, side);
						boxPaths = parsePathForBorder(curvePoints, side);
						if (style === 2) {
							this.path(boxPaths);
							this.ctx.clip();
						}
						if (isBezierCurve(boxPaths[0])) {
							startX = boxPaths[0].start.x;
							startY = boxPaths[0].start.y;
						} else {
							startX = boxPaths[0].x;
							startY = boxPaths[0].y;
						}
						if (isBezierCurve(boxPaths[1])) {
							endX = boxPaths[1].end.x;
							endY = boxPaths[1].end.y;
						} else {
							endX = boxPaths[1].x;
							endY = boxPaths[1].y;
						}
						if (side === 0 || side === 2) length = Math.abs(startX - endX);
						else length = Math.abs(startY - endY);
						this.ctx.beginPath();
						if (style === 3) this.formatPath(strokePaths);
						else this.formatPath(boxPaths.slice(0, 2));
						dashLength = width < 3 ? width * 3 : width * 2;
						spaceLength = width < 3 ? width * 2 : width;
						if (style === 3) {
							dashLength = width;
							spaceLength = width;
						}
						useLineDash = true;
						if (length <= dashLength * 2) useLineDash = false;
						else if (length <= dashLength * 2 + spaceLength) {
							multiplier = length / (2 * dashLength + spaceLength);
							dashLength *= multiplier;
							spaceLength *= multiplier;
						} else {
							numberOfDashes = Math.floor((length + spaceLength) / (dashLength + spaceLength));
							minSpace = (length - numberOfDashes * dashLength) / (numberOfDashes - 1);
							maxSpace = (length - (numberOfDashes + 1) * dashLength) / numberOfDashes;
							spaceLength = maxSpace <= 0 || Math.abs(spaceLength - minSpace) < Math.abs(spaceLength - maxSpace) ? minSpace : maxSpace;
						}
						if (useLineDash) if (style === 3) this.ctx.setLineDash([0, dashLength + spaceLength]);
						else this.ctx.setLineDash([dashLength, spaceLength]);
						if (style === 3) {
							this.ctx.lineCap = "round";
							this.ctx.lineWidth = width;
						} else this.ctx.lineWidth = width * 2 + 1.1;
						this.ctx.strokeStyle = asString(color);
						this.ctx.stroke();
						this.ctx.setLineDash([]);
						if (style === 2) {
							if (isBezierCurve(boxPaths[0])) {
								path1 = boxPaths[3];
								path2 = boxPaths[0];
								this.ctx.beginPath();
								this.formatPath([new Vector(path1.end.x, path1.end.y), new Vector(path2.start.x, path2.start.y)]);
								this.ctx.stroke();
							}
							if (isBezierCurve(boxPaths[1])) {
								path1 = boxPaths[1];
								path2 = boxPaths[2];
								this.ctx.beginPath();
								this.formatPath([new Vector(path1.end.x, path1.end.y), new Vector(path2.start.x, path2.start.y)]);
								this.ctx.stroke();
							}
						}
						this.ctx.restore();
						return [2];
					});
				});
			};
			CanvasRenderer.prototype.render = function(element) {
				return __awaiter(this, void 0, void 0, function() {
					var stack;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								if (this.options.backgroundColor) {
									this.ctx.fillStyle = asString(this.options.backgroundColor);
									this.ctx.fillRect(this.options.x, this.options.y, this.options.width, this.options.height);
								}
								stack = parseStackingContexts(element);
								return [4, this.renderStack(stack)];
							case 1:
								_a.sent();
								this.applyEffects([]);
								return [2, this.canvas];
						}
					});
				});
			};
			return CanvasRenderer;
		}(Renderer);
		var isTextInputElement = function(container) {
			if (container instanceof TextareaElementContainer) return true;
			else if (container instanceof SelectElementContainer) return true;
			else if (container instanceof InputElementContainer && container.type !== RADIO && container.type !== CHECKBOX) return true;
			return false;
		};
		var calculateBackgroundCurvedPaintingArea = function(clip, curves) {
			switch (clip) {
				case 0: return calculateBorderBoxPath(curves);
				case 2: return calculateContentBoxPath(curves);
				default: return calculatePaddingBoxPath(curves);
			}
		};
		var canvasTextAlign = function(textAlign) {
			switch (textAlign) {
				case 1: return "center";
				case 2: return "right";
				default: return "left";
			}
		};
		var iOSBrokenFonts = ["-apple-system", "system-ui"];
		var fixIOSSystemFonts = function(fontFamilies) {
			return /iPhone OS 15_(0|1)/.test(window.navigator.userAgent) ? fontFamilies.filter(function(fontFamily) {
				return iOSBrokenFonts.indexOf(fontFamily) === -1;
			}) : fontFamilies;
		};
		var ForeignObjectRenderer = function(_super) {
			__extends(ForeignObjectRenderer, _super);
			function ForeignObjectRenderer(context, options) {
				var _this = _super.call(this, context, options) || this;
				_this.canvas = options.canvas ? options.canvas : document.createElement("canvas");
				_this.ctx = _this.canvas.getContext("2d");
				_this.options = options;
				_this.canvas.width = Math.floor(options.width * options.scale);
				_this.canvas.height = Math.floor(options.height * options.scale);
				_this.canvas.style.width = options.width + "px";
				_this.canvas.style.height = options.height + "px";
				_this.ctx.scale(_this.options.scale, _this.options.scale);
				_this.ctx.translate(-options.x, -options.y);
				_this.context.logger.debug("EXPERIMENTAL ForeignObject renderer initialized (" + options.width + "x" + options.height + " at " + options.x + "," + options.y + ") with scale " + options.scale);
				return _this;
			}
			ForeignObjectRenderer.prototype.render = function(element) {
				return __awaiter(this, void 0, void 0, function() {
					var svg, img;
					return __generator(this, function(_a) {
						switch (_a.label) {
							case 0:
								svg = createForeignObjectSVG(this.options.width * this.options.scale, this.options.height * this.options.scale, this.options.scale, this.options.scale, element);
								return [4, loadSerializedSVG(svg)];
							case 1:
								img = _a.sent();
								if (this.options.backgroundColor) {
									this.ctx.fillStyle = asString(this.options.backgroundColor);
									this.ctx.fillRect(0, 0, this.options.width * this.options.scale, this.options.height * this.options.scale);
								}
								this.ctx.drawImage(img, -this.options.x * this.options.scale, -this.options.y * this.options.scale);
								return [2, this.canvas];
						}
					});
				});
			};
			return ForeignObjectRenderer;
		}(Renderer);
		var loadSerializedSVG = function(svg) {
			return new Promise(function(resolve, reject) {
				var img = new Image();
				img.onload = function() {
					resolve(img);
				};
				img.onerror = reject;
				img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
			});
		};
		var Logger = function() {
			function Logger(_a) {
				var id = _a.id, enabled = _a.enabled;
				this.id = id;
				this.enabled = enabled;
				this.start = Date.now();
			}
			Logger.prototype.debug = function() {
				var args = [];
				for (var _i = 0; _i < arguments.length; _i++) args[_i] = arguments[_i];
				if (this.enabled) if (typeof window !== "undefined" && window.console && typeof console.debug === "function") console.debug.apply(console, __spreadArray([this.id, this.getTime() + "ms"], args));
				else this.info.apply(this, args);
			};
			Logger.prototype.getTime = function() {
				return Date.now() - this.start;
			};
			Logger.prototype.info = function() {
				var args = [];
				for (var _i = 0; _i < arguments.length; _i++) args[_i] = arguments[_i];
				if (this.enabled) {
					if (typeof window !== "undefined" && window.console && typeof console.info === "function") console.info.apply(console, __spreadArray([this.id, this.getTime() + "ms"], args));
				}
			};
			Logger.prototype.warn = function() {
				var args = [];
				for (var _i = 0; _i < arguments.length; _i++) args[_i] = arguments[_i];
				if (this.enabled) if (typeof window !== "undefined" && window.console && typeof console.warn === "function") console.warn.apply(console, __spreadArray([this.id, this.getTime() + "ms"], args));
				else this.info.apply(this, args);
			};
			Logger.prototype.error = function() {
				var args = [];
				for (var _i = 0; _i < arguments.length; _i++) args[_i] = arguments[_i];
				if (this.enabled) if (typeof window !== "undefined" && window.console && typeof console.error === "function") console.error.apply(console, __spreadArray([this.id, this.getTime() + "ms"], args));
				else this.info.apply(this, args);
			};
			Logger.instances = {};
			return Logger;
		}();
		var Context = function() {
			function Context(options, windowBounds) {
				var _a;
				this.windowBounds = windowBounds;
				this.instanceName = "#" + Context.instanceCount++;
				this.logger = new Logger({
					id: this.instanceName,
					enabled: options.logging
				});
				this.cache = (_a = options.cache) !== null && _a !== void 0 ? _a : new Cache(this, options);
			}
			Context.instanceCount = 1;
			return Context;
		}();
		var html2canvas = function(element, options) {
			if (options === void 0) options = {};
			return renderElement(element, options);
		};
		if (typeof window !== "undefined") CacheStorage.setContext(window);
		var renderElement = function(element, opts) {
			return __awaiter(void 0, void 0, void 0, function() {
				var ownerDocument, defaultView, resourceOptions, contextOptions, windowOptions, windowBounds, context, foreignObjectRendering, cloneOptions, documentCloner, clonedElement, container, _a, width, height, left, top, backgroundColor, renderOptions, canvas, renderer, root, renderer;
				var _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
				return __generator(this, function(_u) {
					switch (_u.label) {
						case 0:
							if (!element || typeof element !== "object") return [2, Promise.reject("Invalid element provided as first argument")];
							ownerDocument = element.ownerDocument;
							if (!ownerDocument) throw new Error("Element is not attached to a Document");
							defaultView = ownerDocument.defaultView;
							if (!defaultView) throw new Error("Document is not attached to a Window");
							resourceOptions = {
								allowTaint: (_b = opts.allowTaint) !== null && _b !== void 0 ? _b : false,
								imageTimeout: (_c = opts.imageTimeout) !== null && _c !== void 0 ? _c : 15e3,
								proxy: opts.proxy,
								useCORS: (_d = opts.useCORS) !== null && _d !== void 0 ? _d : false
							};
							contextOptions = __assign({
								logging: (_e = opts.logging) !== null && _e !== void 0 ? _e : true,
								cache: opts.cache
							}, resourceOptions);
							windowOptions = {
								windowWidth: (_f = opts.windowWidth) !== null && _f !== void 0 ? _f : defaultView.innerWidth,
								windowHeight: (_g = opts.windowHeight) !== null && _g !== void 0 ? _g : defaultView.innerHeight,
								scrollX: (_h = opts.scrollX) !== null && _h !== void 0 ? _h : defaultView.pageXOffset,
								scrollY: (_j = opts.scrollY) !== null && _j !== void 0 ? _j : defaultView.pageYOffset
							};
							windowBounds = new Bounds(windowOptions.scrollX, windowOptions.scrollY, windowOptions.windowWidth, windowOptions.windowHeight);
							context = new Context(contextOptions, windowBounds);
							foreignObjectRendering = (_k = opts.foreignObjectRendering) !== null && _k !== void 0 ? _k : false;
							cloneOptions = {
								allowTaint: (_l = opts.allowTaint) !== null && _l !== void 0 ? _l : false,
								onclone: opts.onclone,
								ignoreElements: opts.ignoreElements,
								inlineImages: foreignObjectRendering,
								copyStyles: foreignObjectRendering
							};
							context.logger.debug("Starting document clone with size " + windowBounds.width + "x" + windowBounds.height + " scrolled to " + -windowBounds.left + "," + -windowBounds.top);
							documentCloner = new DocumentCloner(context, element, cloneOptions);
							clonedElement = documentCloner.clonedReferenceElement;
							if (!clonedElement) return [2, Promise.reject("Unable to find element in cloned iframe")];
							return [4, documentCloner.toIFrame(ownerDocument, windowBounds)];
						case 1:
							container = _u.sent();
							_a = isBodyElement(clonedElement) || isHTMLElement(clonedElement) ? parseDocumentSize(clonedElement.ownerDocument) : parseBounds(context, clonedElement), width = _a.width, height = _a.height, left = _a.left, top = _a.top;
							backgroundColor = parseBackgroundColor(context, clonedElement, opts.backgroundColor);
							renderOptions = {
								canvas: opts.canvas,
								backgroundColor,
								scale: (_o = (_m = opts.scale) !== null && _m !== void 0 ? _m : defaultView.devicePixelRatio) !== null && _o !== void 0 ? _o : 1,
								x: ((_p = opts.x) !== null && _p !== void 0 ? _p : 0) + left,
								y: ((_q = opts.y) !== null && _q !== void 0 ? _q : 0) + top,
								width: (_r = opts.width) !== null && _r !== void 0 ? _r : Math.ceil(width),
								height: (_s = opts.height) !== null && _s !== void 0 ? _s : Math.ceil(height)
							};
							if (!foreignObjectRendering) return [3, 3];
							context.logger.debug("Document cloned, using foreign object rendering");
							renderer = new ForeignObjectRenderer(context, renderOptions);
							return [4, renderer.render(clonedElement)];
						case 2:
							canvas = _u.sent();
							return [3, 5];
						case 3:
							context.logger.debug("Document cloned, element located at " + left + "," + top + " with size " + width + "x" + height + " using computed rendering");
							context.logger.debug("Starting DOM parsing");
							root = parseTree(context, clonedElement);
							if (backgroundColor === root.styles.backgroundColor) root.styles.backgroundColor = COLORS.TRANSPARENT;
							context.logger.debug("Starting renderer for element at " + renderOptions.x + "," + renderOptions.y + " with size " + renderOptions.width + "x" + renderOptions.height);
							renderer = new CanvasRenderer(context, renderOptions);
							return [4, renderer.render(root)];
						case 4:
							canvas = _u.sent();
							_u.label = 5;
						case 5:
							if ((_t = opts.removeContainer) !== null && _t !== void 0 ? _t : true) {
								if (!DocumentCloner.destroy(container)) context.logger.error("Cannot detach cloned iframe as it is not in the DOM anymore");
							}
							context.logger.debug("Finished rendering");
							return [2, canvas];
					}
				});
			});
		};
		var parseBackgroundColor = function(context, element, backgroundColorOverride) {
			var ownerDocument = element.ownerDocument;
			var documentBackgroundColor = ownerDocument.documentElement ? parseColor(context, getComputedStyle(ownerDocument.documentElement).backgroundColor) : COLORS.TRANSPARENT;
			var bodyBackgroundColor = ownerDocument.body ? parseColor(context, getComputedStyle(ownerDocument.body).backgroundColor) : COLORS.TRANSPARENT;
			var defaultBackgroundColor = typeof backgroundColorOverride === "string" ? parseColor(context, backgroundColorOverride) : backgroundColorOverride === null ? COLORS.TRANSPARENT : 4294967295;
			return element === ownerDocument.documentElement ? isTransparent(documentBackgroundColor) ? isTransparent(bodyBackgroundColor) ? defaultBackgroundColor : bodyBackgroundColor : documentBackgroundColor : defaultBackgroundColor;
		};
		return html2canvas;
	}));
})))();
//#endregion
//#region ../../packages/stage-ui/src/libs/zod/index.ts
function getSchemaDefault(schema) {
	if (!schema) return {};
	return Object.fromEntries(Object.entries(schema.shape).map(([k, v]) => [k, v instanceof ZodDefault ? v._def.defaultValue : void 0]).filter(([_, v]) => v !== void 0));
}
//#endregion
//#region ../../packages/stage-ui/src/composables/audio/audio-analyzer.ts
function useAudioAnalyzer() {
	const analyzer = ref();
	const dataArray = ref();
	const animationFrame = ref();
	const onAnalyzerUpdateHooks = ref([]);
	const volumeLevel = ref(0);
	const error = ref();
	const amplification = 3;
	function onAnalyzerUpdate(callback) {
		onAnalyzerUpdateHooks.value.push(callback);
		return () => {
			onAnalyzerUpdateHooks.value = onAnalyzerUpdateHooks.value.filter((cb) => cb !== callback);
		};
	}
	function start() {
		if (animationFrame.value) return;
		const analyze = () => {
			if (!analyzer.value || !dataArray.value) return;
			analyzer.value.getByteFrequencyData(dataArray.value);
			let sum = 0;
			for (let i = 0; i < dataArray.value.length; i++) sum += dataArray.value[i] * dataArray.value[i];
			const rms = Math.sqrt(sum / dataArray.value.length);
			volumeLevel.value = Math.min(100, rms / 255 * 100 * amplification);
			for (const hook of onAnalyzerUpdateHooks.value) hook(volumeLevel.value);
			animationFrame.value = requestAnimationFrame(analyze);
		};
		analyze();
	}
	function startAnalyzer(audioContext) {
		if (!audioContext) throw new Error("AudioContext is not initialized");
		try {
			analyzer.value = audioContext.createAnalyser();
			analyzer.value.fftSize = 256;
			analyzer.value.smoothingTimeConstant = .3;
			const bufferLength = analyzer.value.frequencyBinCount;
			dataArray.value = new Uint8Array(bufferLength);
			start();
			return analyzer.value;
		} catch (err) {
			console.error("Error setting up audio monitoring:", err);
			error.value = err instanceof Error ? err.message : String(err);
		}
	}
	function stopAnalyzer() {
		if (animationFrame.value) {
			cancelAnimationFrame(animationFrame.value);
			animationFrame.value = void 0;
		}
		analyzer.value = void 0;
		dataArray.value = void 0;
	}
	onUnmounted(() => {
		stopAnalyzer();
	});
	return {
		volumeLevel,
		error,
		startAnalyzer,
		stopAnalyzer,
		onAnalyzerUpdate
	};
}
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/misc.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
function assert(x) {
	if (!x) throw new Error("Assertion failed.");
}
var last = (arr) => {
	return arr && arr[arr.length - 1];
};
var toUint8Array = (source) => {
	if (source.constructor === Uint8Array) return source;
	else if (ArrayBuffer.isView(source)) return new Uint8Array(source.buffer, source.byteOffset, source.byteLength);
	else return new Uint8Array(source);
};
var toDataView = (source) => {
	if (source.constructor === DataView) return source;
	else if (ArrayBuffer.isView(source)) return new DataView(source.buffer, source.byteOffset, source.byteLength);
	else return new DataView(source);
};
var textEncoder = /* @__PURE__ */ new TextEncoder();
var isIso88591Compatible = (text) => {
	for (let i = 0; i < text.length; i++) if (text.charCodeAt(i) > 255) return false;
	return true;
};
var isAllowSharedBufferSource = (x) => {
	return x instanceof ArrayBuffer || typeof SharedArrayBuffer !== "undefined" && x instanceof SharedArrayBuffer || ArrayBuffer.isView(x);
};
var AsyncMutex = class {
	constructor() {
		this.currentPromise = Promise.resolve();
		this.pending = 0;
	}
	async acquire() {
		let resolver;
		const nextPromise = new Promise((resolve) => {
			let resolved = false;
			resolver = () => {
				if (resolved) return;
				resolve();
				this.pending--;
				resolved = true;
			};
		});
		const currentPromiseAlias = this.currentPromise;
		this.currentPromise = nextPromise;
		this.pending++;
		await currentPromiseAlias;
		return resolver;
	}
};
var promiseWithResolvers = () => {
	let resolve;
	let reject;
	return {
		promise: new Promise((res, rej) => {
			resolve = res;
			reject = rej;
		}),
		resolve,
		reject
	};
};
var assertNever = (x) => {
	throw new Error(`Unexpected value: ${x}`);
};
var setUint24 = (view, byteOffset, value, littleEndian) => {
	value = value >>> 0;
	value = value & 16777215;
	if (littleEndian) {
		view.setUint8(byteOffset, value & 255);
		view.setUint8(byteOffset + 1, value >>> 8 & 255);
		view.setUint8(byteOffset + 2, value >>> 16 & 255);
	} else {
		view.setUint8(byteOffset, value >>> 16 & 255);
		view.setUint8(byteOffset + 1, value >>> 8 & 255);
		view.setUint8(byteOffset + 2, value & 255);
	}
};
var setInt24 = (view, byteOffset, value, littleEndian) => {
	value = clamp(value, -8388608, 8388607);
	if (value < 0) value = value + 16777216 & 16777215;
	setUint24(view, byteOffset, value, littleEndian);
};
var clamp = (value, min, max) => {
	return Math.max(min, Math.min(max, value));
};
var ISO_639_2_REGEX = /^[a-z]{3}$/;
var isIso639Dash2LanguageCode = (x) => {
	return ISO_639_2_REGEX.test(x);
};
var SECOND_TO_MICROSECOND_FACTOR = 1e6 * (1 + Number.EPSILON);
var CallSerializer = class {
	constructor() {
		this.currentPromise = Promise.resolve();
	}
	call(fn) {
		return this.currentPromise = this.currentPromise.then(fn);
	}
};
var isWebKitCache = null;
var isWebKit = () => {
	if (isWebKitCache !== null) return isWebKitCache;
	return isWebKitCache = !!(typeof navigator !== "undefined" && (navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
};
var keyValueIterator = function* (object) {
	for (const key in object) {
		const value = object[key];
		if (value === void 0) continue;
		yield {
			key,
			value
		};
	}
};
var polyfillSymbolDispose = () => {
	Symbol.dispose ??= Symbol("Symbol.dispose");
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/metadata.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
/**
* Image data with additional metadata.
*
* @group Metadata tags
* @public
*/
var RichImageData = class {
	/** Creates a new {@link RichImageData}. */
	constructor(data, mimeType) {
		this.data = data;
		this.mimeType = mimeType;
		if (!(data instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
		if (typeof mimeType !== "string") throw new TypeError("mimeType must be a string.");
	}
};
/**
* A file attached to a media file.
*
* @group Metadata tags
* @public
*/
var AttachedFile = class {
	/** Creates a new {@link AttachedFile}. */
	constructor(data, mimeType, name, description) {
		this.data = data;
		this.mimeType = mimeType;
		this.name = name;
		this.description = description;
		if (!(data instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
		if (mimeType !== void 0 && typeof mimeType !== "string") throw new TypeError("mimeType, when provided, must be a string.");
		if (name !== void 0 && typeof name !== "string") throw new TypeError("name, when provided, must be a string.");
		if (description !== void 0 && typeof description !== "string") throw new TypeError("description, when provided, must be a string.");
	}
};
var validateMetadataTags = (tags) => {
	if (!tags || typeof tags !== "object") throw new TypeError("tags must be an object.");
	if (tags.title !== void 0 && typeof tags.title !== "string") throw new TypeError("tags.title, when provided, must be a string.");
	if (tags.description !== void 0 && typeof tags.description !== "string") throw new TypeError("tags.description, when provided, must be a string.");
	if (tags.artist !== void 0 && typeof tags.artist !== "string") throw new TypeError("tags.artist, when provided, must be a string.");
	if (tags.album !== void 0 && typeof tags.album !== "string") throw new TypeError("tags.album, when provided, must be a string.");
	if (tags.albumArtist !== void 0 && typeof tags.albumArtist !== "string") throw new TypeError("tags.albumArtist, when provided, must be a string.");
	if (tags.trackNumber !== void 0 && (!Number.isInteger(tags.trackNumber) || tags.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
	if (tags.tracksTotal !== void 0 && (!Number.isInteger(tags.tracksTotal) || tags.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
	if (tags.discNumber !== void 0 && (!Number.isInteger(tags.discNumber) || tags.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
	if (tags.discsTotal !== void 0 && (!Number.isInteger(tags.discsTotal) || tags.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
	if (tags.genre !== void 0 && typeof tags.genre !== "string") throw new TypeError("tags.genre, when provided, must be a string.");
	if (tags.date !== void 0 && (!(tags.date instanceof Date) || Number.isNaN(tags.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
	if (tags.lyrics !== void 0 && typeof tags.lyrics !== "string") throw new TypeError("tags.lyrics, when provided, must be a string.");
	if (tags.images !== void 0) {
		if (!Array.isArray(tags.images)) throw new TypeError("tags.images, when provided, must be an array.");
		for (const image of tags.images) {
			if (!image || typeof image !== "object") throw new TypeError("Each image in tags.images must be an object.");
			if (!(image.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
			if (typeof image.mimeType !== "string") throw new TypeError("Each image.mimeType must be a string.");
			if (![
				"coverFront",
				"coverBack",
				"unknown"
			].includes(image.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.");
		}
	}
	if (tags.comment !== void 0 && typeof tags.comment !== "string") throw new TypeError("tags.comment, when provided, must be a string.");
	if (tags.raw !== void 0) {
		if (!tags.raw || typeof tags.raw !== "object") throw new TypeError("tags.raw, when provided, must be an object.");
		for (const value of Object.values(tags.raw)) if (value !== null && typeof value !== "string" && !(value instanceof Uint8Array) && !(value instanceof RichImageData) && !(value instanceof AttachedFile)) throw new TypeError("Each value in tags.raw must be a string, Uint8Array, RichImageData, AttachedFile, or null.");
	}
};
var metadataTagsAreEmpty = (tags) => {
	return tags.title === void 0 && tags.description === void 0 && tags.artist === void 0 && tags.album === void 0 && tags.albumArtist === void 0 && tags.trackNumber === void 0 && tags.tracksTotal === void 0 && tags.discNumber === void 0 && tags.discsTotal === void 0 && tags.genre === void 0 && tags.date === void 0 && tags.lyrics === void 0 && (!tags.images || tags.images.length === 0) && tags.comment === void 0 && (tags.raw === void 0 || Object.keys(tags.raw).length === 0);
};
var validateTrackDisposition = (disposition) => {
	if (!disposition || typeof disposition !== "object") throw new TypeError("disposition must be an object.");
	if (disposition.default !== void 0 && typeof disposition.default !== "boolean") throw new TypeError("disposition.default must be a boolean.");
	if (disposition.forced !== void 0 && typeof disposition.forced !== "boolean") throw new TypeError("disposition.forced must be a boolean.");
	if (disposition.original !== void 0 && typeof disposition.original !== "boolean") throw new TypeError("disposition.original must be a boolean.");
	if (disposition.commentary !== void 0 && typeof disposition.commentary !== "boolean") throw new TypeError("disposition.commentary must be a boolean.");
	if (disposition.hearingImpaired !== void 0 && typeof disposition.hearingImpaired !== "boolean") throw new TypeError("disposition.hearingImpaired must be a boolean.");
	if (disposition.visuallyImpaired !== void 0 && typeof disposition.visuallyImpaired !== "boolean") throw new TypeError("disposition.visuallyImpaired must be a boolean.");
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/shared/bitstream.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var Bitstream = class Bitstream {
	constructor(bytes) {
		this.bytes = bytes;
		/** Current offset in bits. */
		this.pos = 0;
	}
	seekToByte(byteOffset) {
		this.pos = 8 * byteOffset;
	}
	readBit() {
		const byteIndex = Math.floor(this.pos / 8);
		const byte = this.bytes[byteIndex] ?? 0;
		const bitIndex = 7 - (this.pos & 7);
		const bit = (byte & 1 << bitIndex) >> bitIndex;
		this.pos++;
		return bit;
	}
	readBits(n) {
		if (n === 1) return this.readBit();
		let result = 0;
		for (let i = 0; i < n; i++) {
			result <<= 1;
			result |= this.readBit();
		}
		return result;
	}
	writeBits(n, value) {
		const end = this.pos + n;
		for (let i = this.pos; i < end; i++) {
			const byteIndex = Math.floor(i / 8);
			let byte = this.bytes[byteIndex];
			const bitIndex = 7 - (i & 7);
			byte &= ~(1 << bitIndex);
			byte |= (value & 1 << end - i - 1) >> end - i - 1 << bitIndex;
			this.bytes[byteIndex] = byte;
		}
		this.pos = end;
	}
	readAlignedByte() {
		if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
		const byteIndex = this.pos / 8;
		const byte = this.bytes[byteIndex] ?? 0;
		this.pos += 8;
		return byte;
	}
	skipBits(n) {
		this.pos += n;
	}
	getBitsLeft() {
		return this.bytes.length * 8 - this.pos;
	}
	clone() {
		const clone = new Bitstream(this.bytes);
		clone.pos = this.pos;
		return clone;
	}
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/shared/aac-misc.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var aacFrequencyTable = [
	96e3,
	88200,
	64e3,
	48e3,
	44100,
	32e3,
	24e3,
	22050,
	16e3,
	12e3,
	11025,
	8e3,
	7350
];
var aacChannelMap = [
	-1,
	1,
	2,
	3,
	4,
	5,
	6,
	8
];
var parseAacAudioSpecificConfig = (bytes) => {
	if (!bytes || bytes.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
	const bitstream = new Bitstream(bytes);
	let objectType = bitstream.readBits(5);
	if (objectType === 31) objectType = 32 + bitstream.readBits(6);
	const frequencyIndex = bitstream.readBits(4);
	let sampleRate = null;
	if (frequencyIndex === 15) sampleRate = bitstream.readBits(24);
	else if (frequencyIndex < aacFrequencyTable.length) sampleRate = aacFrequencyTable[frequencyIndex];
	const channelConfiguration = bitstream.readBits(4);
	let numberOfChannels = null;
	if (channelConfiguration >= 1 && channelConfiguration <= 7) numberOfChannels = aacChannelMap[channelConfiguration];
	return {
		objectType,
		frequencyIndex,
		sampleRate,
		channelConfiguration,
		numberOfChannels
	};
};
var buildAacAudioSpecificConfig = (config) => {
	let frequencyIndex = aacFrequencyTable.indexOf(config.sampleRate);
	let customSampleRate = null;
	if (frequencyIndex === -1) {
		frequencyIndex = 15;
		customSampleRate = config.sampleRate;
	}
	const channelConfiguration = aacChannelMap.indexOf(config.numberOfChannels);
	if (channelConfiguration === -1) throw new TypeError(`Unsupported number of channels: ${config.numberOfChannels}`);
	let bitCount = 13;
	if (config.objectType >= 32) bitCount += 6;
	if (frequencyIndex === 15) bitCount += 24;
	const byteCount = Math.ceil(bitCount / 8);
	const bytes = new Uint8Array(byteCount);
	const bitstream = new Bitstream(bytes);
	if (config.objectType < 32) bitstream.writeBits(5, config.objectType);
	else {
		bitstream.writeBits(5, 31);
		bitstream.writeBits(6, config.objectType - 32);
	}
	bitstream.writeBits(4, frequencyIndex);
	if (frequencyIndex === 15) bitstream.writeBits(24, customSampleRate);
	bitstream.writeBits(4, channelConfiguration);
	return bytes;
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/codec.js
/**
* List of known video codecs, ordered by encoding preference.
* @group Codecs
* @public
*/
var VIDEO_CODECS = [
	"avc",
	"hevc",
	"vp9",
	"av1",
	"vp8"
];
/**
* List of known PCM (uncompressed) audio codecs, ordered by encoding preference.
* @group Codecs
* @public
*/
var PCM_AUDIO_CODECS = [
	"pcm-s16",
	"pcm-s16be",
	"pcm-s24",
	"pcm-s24be",
	"pcm-s32",
	"pcm-s32be",
	"pcm-f32",
	"pcm-f32be",
	"pcm-f64",
	"pcm-f64be",
	"pcm-u8",
	"pcm-s8",
	"ulaw",
	"alaw"
];
/**
* List of known audio codecs, ordered by encoding preference.
* @group Codecs
* @public
*/
var AUDIO_CODECS = [...[
	"aac",
	"opus",
	"mp3",
	"vorbis",
	"flac",
	"ac3",
	"eac3"
], ...PCM_AUDIO_CODECS];
/**
* List of known subtitle codecs, ordered by encoding preference.
* @group Codecs
* @public
*/
var SUBTITLE_CODECS = ["webvtt"];
var buildAudioCodecString = (codec, numberOfChannels, sampleRate) => {
	if (codec === "aac") {
		if (numberOfChannels >= 2 && sampleRate <= 24e3) return "mp4a.40.29";
		if (sampleRate <= 24e3) return "mp4a.40.5";
		return "mp4a.40.2";
	} else if (codec === "mp3") return "mp3";
	else if (codec === "opus") return "opus";
	else if (codec === "vorbis") return "vorbis";
	else if (codec === "flac") return "flac";
	else if (codec === "ac3") return "ac-3";
	else if (codec === "eac3") return "ec-3";
	else if (PCM_AUDIO_CODECS.includes(codec)) return codec;
	throw new TypeError(`Unhandled codec '${codec}'.`);
};
var PCM_CODEC_REGEX = /^pcm-([usf])(\d+)+(be)?$/;
var parsePcmCodec = (codec) => {
	assert(PCM_AUDIO_CODECS.includes(codec));
	if (codec === "ulaw") return {
		dataType: "ulaw",
		sampleSize: 1,
		littleEndian: true,
		silentValue: 255
	};
	else if (codec === "alaw") return {
		dataType: "alaw",
		sampleSize: 1,
		littleEndian: true,
		silentValue: 213
	};
	const match = PCM_CODEC_REGEX.exec(codec);
	assert(match);
	let dataType;
	if (match[1] === "u") dataType = "unsigned";
	else if (match[1] === "s") dataType = "signed";
	else dataType = "float";
	const sampleSize = Number(match[2]) / 8;
	const littleEndian = match[3] !== "be";
	return {
		dataType,
		sampleSize,
		littleEndian,
		silentValue: codec === "pcm-u8" ? 2 ** 7 : 0
	};
};
var inferCodecFromCodecString = (codecString) => {
	if (codecString.startsWith("avc1") || codecString.startsWith("avc3")) return "avc";
	else if (codecString.startsWith("hev1") || codecString.startsWith("hvc1")) return "hevc";
	else if (codecString === "vp8") return "vp8";
	else if (codecString.startsWith("vp09")) return "vp9";
	else if (codecString.startsWith("av01")) return "av1";
	if (codecString.startsWith("mp4a.40") || codecString === "mp4a.67") return "aac";
	else if (codecString === "mp3" || codecString === "mp4a.69" || codecString === "mp4a.6B" || codecString === "mp4a.6b") return "mp3";
	else if (codecString === "opus") return "opus";
	else if (codecString === "vorbis") return "vorbis";
	else if (codecString === "flac") return "flac";
	else if (codecString === "ac-3" || codecString === "ac3") return "ac3";
	else if (codecString === "ec-3" || codecString === "eac3") return "eac3";
	else if (codecString === "ulaw") return "ulaw";
	else if (codecString === "alaw") return "alaw";
	else if (PCM_CODEC_REGEX.test(codecString)) return codecString;
	if (codecString === "webvtt") return "webvtt";
	return null;
};
var getAudioEncoderConfigExtension = (codec) => {
	if (codec === "aac") return { aac: { format: "aac" } };
	else if (codec === "opus") return { opus: { format: "opus" } };
	return {};
};
var VALID_AUDIO_CODEC_STRING_PREFIXES = [
	"mp4a",
	"mp3",
	"opus",
	"vorbis",
	"flac",
	"ulaw",
	"alaw",
	"pcm",
	"ac-3",
	"ec-3"
];
var validateAudioChunkMetadata = (metadata) => {
	if (!metadata) throw new TypeError("Audio chunk metadata must be provided.");
	if (typeof metadata !== "object") throw new TypeError("Audio chunk metadata must be an object.");
	if (!metadata.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
	if (typeof metadata.decoderConfig !== "object") throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
	if (typeof metadata.decoderConfig.codec !== "string") throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
	if (!VALID_AUDIO_CODEC_STRING_PREFIXES.some((prefix) => metadata.decoderConfig.codec.startsWith(prefix))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
	if (!Number.isInteger(metadata.decoderConfig.sampleRate) || metadata.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
	if (!Number.isInteger(metadata.decoderConfig.numberOfChannels) || metadata.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
	if (metadata.decoderConfig.description !== void 0) {
		if (!isAllowSharedBufferSource(metadata.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
	}
	if (metadata.decoderConfig.codec.startsWith("mp4a") && metadata.decoderConfig.codec !== "mp4a.69" && metadata.decoderConfig.codec !== "mp4a.6B" && metadata.decoderConfig.codec !== "mp4a.6b") {
		if (![
			"mp4a.40.2",
			"mp4a.40.02",
			"mp4a.40.5",
			"mp4a.40.05",
			"mp4a.40.29",
			"mp4a.67"
		].includes(metadata.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.");
	} else if (metadata.decoderConfig.codec.startsWith("mp3") || metadata.decoderConfig.codec.startsWith("mp4a")) {
		if (metadata.decoderConfig.codec !== "mp3" && metadata.decoderConfig.codec !== "mp4a.69" && metadata.decoderConfig.codec !== "mp4a.6B" && metadata.decoderConfig.codec !== "mp4a.6b") throw new TypeError("Audio chunk metadata decoder configuration codec string for MP3 must be \"mp3\", \"mp4a.69\" or \"mp4a.6B\".");
	} else if (metadata.decoderConfig.codec.startsWith("opus")) {
		if (metadata.decoderConfig.codec !== "opus") throw new TypeError("Audio chunk metadata decoder configuration codec string for Opus must be \"opus\".");
		if (metadata.decoderConfig.description && metadata.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.");
	} else if (metadata.decoderConfig.codec.startsWith("vorbis")) {
		if (metadata.decoderConfig.codec !== "vorbis") throw new TypeError("Audio chunk metadata decoder configuration codec string for Vorbis must be \"vorbis\".");
		if (!metadata.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.");
	} else if (metadata.decoderConfig.codec.startsWith("flac")) {
		if (metadata.decoderConfig.codec !== "flac") throw new TypeError("Audio chunk metadata decoder configuration codec string for FLAC must be \"flac\".");
		if (!metadata.decoderConfig.description || metadata.decoderConfig.description.byteLength < 42) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.");
	} else if (metadata.decoderConfig.codec.startsWith("ac-3") || metadata.decoderConfig.codec.startsWith("ac3")) {
		if (metadata.decoderConfig.codec !== "ac-3") throw new TypeError("Audio chunk metadata decoder configuration codec string for AC-3 must be \"ac-3\".");
	} else if (metadata.decoderConfig.codec.startsWith("ec-3") || metadata.decoderConfig.codec.startsWith("eac3")) {
		if (metadata.decoderConfig.codec !== "ec-3") throw new TypeError("Audio chunk metadata decoder configuration codec string for EC-3 must be \"ec-3\".");
	} else if (metadata.decoderConfig.codec.startsWith("pcm") || metadata.decoderConfig.codec.startsWith("ulaw") || metadata.decoderConfig.codec.startsWith("alaw")) {
		if (!PCM_AUDIO_CODECS.includes(metadata.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${PCM_AUDIO_CODECS.join(", ")}).`);
	}
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/shared/mp3-misc.js
var encodeSynchsafe = (unsynchsafed) => {
	let mask = 127;
	let synchsafed = 0;
	let unsynchsafedRest = unsynchsafed;
	while ((mask ^ 2147483647) !== 0) {
		synchsafed = unsynchsafedRest & ~mask;
		synchsafed <<= 1;
		synchsafed |= unsynchsafedRest & mask;
		mask = (mask + 1 << 8) - 1;
		unsynchsafedRest = synchsafed;
	}
	return synchsafed;
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/custom-coder.js
var customAudioEncoders = [];
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/packet.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var PLACEHOLDER_DATA = /* @__PURE__ */ new Uint8Array(0);
/**
* Represents an encoded chunk of media. Mainly used as an expressive wrapper around WebCodecs API's
* [`EncodedVideoChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedVideoChunk) and
* [`EncodedAudioChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedAudioChunk), but can also be used
* standalone.
* @group Packets
* @public
*/
var EncodedPacket = class EncodedPacket {
	/** Creates a new {@link EncodedPacket} from raw bytes and timing information. */
	constructor(data, type, timestamp, duration, sequenceNumber = -1, byteLength, sideData) {
		this.data = data;
		this.type = type;
		this.timestamp = timestamp;
		this.duration = duration;
		this.sequenceNumber = sequenceNumber;
		if (data === PLACEHOLDER_DATA && byteLength === void 0) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
		if (byteLength === void 0) byteLength = data.byteLength;
		if (!(data instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
		if (type !== "key" && type !== "delta") throw new TypeError("type must be either \"key\" or \"delta\".");
		if (!Number.isFinite(timestamp)) throw new TypeError("timestamp must be a number.");
		if (!Number.isFinite(duration) || duration < 0) throw new TypeError("duration must be a non-negative number.");
		if (!Number.isFinite(sequenceNumber)) throw new TypeError("sequenceNumber must be a number.");
		if (!Number.isInteger(byteLength) || byteLength < 0) throw new TypeError("byteLength must be a non-negative integer.");
		if (sideData !== void 0 && (typeof sideData !== "object" || !sideData)) throw new TypeError("sideData, when provided, must be an object.");
		if (sideData?.alpha !== void 0 && !(sideData.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
		if (sideData?.alphaByteLength !== void 0 && (!Number.isInteger(sideData.alphaByteLength) || sideData.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
		this.byteLength = byteLength;
		this.sideData = sideData ?? {};
		if (this.sideData.alpha && this.sideData.alphaByteLength === void 0) this.sideData.alphaByteLength = this.sideData.alpha.byteLength;
	}
	/**
	* If this packet is a metadata-only packet. Metadata-only packets don't contain their packet data. They are the
	* result of retrieving packets with {@link PacketRetrievalOptions.metadataOnly} set to `true`.
	*/
	get isMetadataOnly() {
		return this.data === PLACEHOLDER_DATA;
	}
	/** The timestamp of this packet in microseconds. */
	get microsecondTimestamp() {
		return Math.trunc(SECOND_TO_MICROSECOND_FACTOR * this.timestamp);
	}
	/** The duration of this packet in microseconds. */
	get microsecondDuration() {
		return Math.trunc(SECOND_TO_MICROSECOND_FACTOR * this.duration);
	}
	/** Converts this packet to an
	* [`EncodedVideoChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedVideoChunk) for use with the
	* WebCodecs API. */
	toEncodedVideoChunk() {
		if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
		if (typeof EncodedVideoChunk === "undefined") throw new Error("Your browser does not support EncodedVideoChunk.");
		return new EncodedVideoChunk({
			data: this.data,
			type: this.type,
			timestamp: this.microsecondTimestamp,
			duration: this.microsecondDuration
		});
	}
	/**
	* Converts this packet to an
	* [`EncodedVideoChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedVideoChunk) for use with the
	* WebCodecs API, using the alpha side data instead of the color data. Throws if no alpha side data is defined.
	*/
	alphaToEncodedVideoChunk(type = this.type) {
		if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
		if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
		if (typeof EncodedVideoChunk === "undefined") throw new Error("Your browser does not support EncodedVideoChunk.");
		return new EncodedVideoChunk({
			data: this.sideData.alpha,
			type,
			timestamp: this.microsecondTimestamp,
			duration: this.microsecondDuration
		});
	}
	/** Converts this packet to an
	* [`EncodedAudioChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedAudioChunk) for use with the
	* WebCodecs API. */
	toEncodedAudioChunk() {
		if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");
		if (typeof EncodedAudioChunk === "undefined") throw new Error("Your browser does not support EncodedAudioChunk.");
		return new EncodedAudioChunk({
			data: this.data,
			type: this.type,
			timestamp: this.microsecondTimestamp,
			duration: this.microsecondDuration
		});
	}
	/**
	* Creates an {@link EncodedPacket} from an
	* [`EncodedVideoChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedVideoChunk) or
	* [`EncodedAudioChunk`](https://developer.mozilla.org/en-US/docs/Web/API/EncodedAudioChunk). This method is useful
	* for converting chunks from the WebCodecs API to `EncodedPacket` instances.
	*/
	static fromEncodedChunk(chunk, sideData) {
		if (!(chunk instanceof EncodedVideoChunk || chunk instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
		const data = new Uint8Array(chunk.byteLength);
		chunk.copyTo(data);
		return new EncodedPacket(data, chunk.type, chunk.timestamp / 1e6, (chunk.duration ?? 0) / 1e6, void 0, void 0, sideData);
	}
	/** Clones this packet while optionally modifying the new packet's data. */
	clone(options) {
		if (options !== void 0 && (typeof options !== "object" || options === null)) throw new TypeError("options, when provided, must be an object.");
		if (options?.data !== void 0 && !(options.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
		if (options?.type !== void 0 && options.type !== "key" && options.type !== "delta") throw new TypeError("options.type, when provided, must be either \"key\" or \"delta\".");
		if (options?.timestamp !== void 0 && !Number.isFinite(options.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
		if (options?.duration !== void 0 && !Number.isFinite(options.duration)) throw new TypeError("options.duration, when provided, must be a number.");
		if (options?.sequenceNumber !== void 0 && !Number.isFinite(options.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
		if (options?.sideData !== void 0 && (typeof options.sideData !== "object" || options.sideData === null)) throw new TypeError("options.sideData, when provided, must be an object.");
		return new EncodedPacket(options?.data ?? this.data, options?.type ?? this.type, options?.timestamp ?? this.timestamp, options?.duration ?? this.duration, options?.sequenceNumber ?? this.sequenceNumber, this.byteLength, options?.sideData ?? this.sideData);
	}
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/pcm.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var toUlaw = (s16) => {
	const MULAW_MAX = 8191;
	const MULAW_BIAS = 33;
	let number = s16;
	let mask = 4096;
	let sign = 0;
	let position = 12;
	let lsb = 0;
	if (number < 0) {
		number = -number;
		sign = 128;
	}
	number += MULAW_BIAS;
	if (number > MULAW_MAX) number = MULAW_MAX;
	while ((number & mask) !== mask && position >= 5) {
		mask >>= 1;
		position--;
	}
	lsb = number >> position - 4 & 15;
	return ~(sign | position - 5 << 4 | lsb) & 255;
};
var toAlaw = (s16) => {
	const ALAW_MAX = 4095;
	let mask = 2048;
	let sign = 0;
	let position = 11;
	let lsb = 0;
	let number = s16;
	if (number < 0) {
		number = -number;
		sign = 128;
	}
	if (number > ALAW_MAX) number = ALAW_MAX;
	while ((number & mask) !== mask && position >= 5) {
		mask >>= 1;
		position--;
	}
	lsb = number >> (position === 4 ? 1 : position - 4) & 15;
	return (sign | position - 4 << 4 | lsb) ^ 85;
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/sample.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
polyfillSymbolDispose();
var lastVideoGcErrorLog = -Infinity;
var lastAudioGcErrorLog = -Infinity;
var finalizationRegistry = null;
if (typeof FinalizationRegistry !== "undefined") finalizationRegistry = new FinalizationRegistry((value) => {
	const now = Date.now();
	if (value.type === "video") {
		if (now - lastVideoGcErrorLog >= 1e3) {
			console.error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them.");
			lastVideoGcErrorLog = now;
		}
		if (typeof VideoFrame !== "undefined" && value.data instanceof VideoFrame) value.data.close();
	} else {
		if (now - lastAudioGcErrorLog >= 1e3) {
			console.error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them.");
			lastAudioGcErrorLog = now;
		}
		if (typeof AudioData !== "undefined" && value.data instanceof AudioData) value.data.close();
	}
});
var AUDIO_SAMPLE_FORMATS = new Set([
	"f32",
	"f32-planar",
	"s16",
	"s16-planar",
	"s32",
	"s32-planar",
	"u8",
	"u8-planar"
]);
/**
* Represents a raw, unencoded audio sample. Mainly used as an expressive wrapper around WebCodecs API's
* [`AudioData`](https://developer.mozilla.org/en-US/docs/Web/API/AudioData), but can also be used standalone.
* @group Samples
* @public
*/
var AudioSample = class AudioSample {
	/** The presentation timestamp of the sample in microseconds. */
	get microsecondTimestamp() {
		return Math.trunc(SECOND_TO_MICROSECOND_FACTOR * this.timestamp);
	}
	/** The duration of the sample in microseconds. */
	get microsecondDuration() {
		return Math.trunc(SECOND_TO_MICROSECOND_FACTOR * this.duration);
	}
	/**
	* Creates a new {@link AudioSample}, either from an existing
	* [`AudioData`](https://developer.mozilla.org/en-US/docs/Web/API/AudioData) or from raw bytes specified in
	* {@link AudioSampleInit}.
	*/
	constructor(init) {
		/** @internal */
		this._closed = false;
		if (isAudioData(init)) {
			if (init.format === null) throw new TypeError("AudioData with null format is not supported.");
			this._data = init;
			this.format = init.format;
			this.sampleRate = init.sampleRate;
			this.numberOfFrames = init.numberOfFrames;
			this.numberOfChannels = init.numberOfChannels;
			this.timestamp = init.timestamp / 1e6;
			this.duration = init.numberOfFrames / init.sampleRate;
		} else {
			if (!init || typeof init !== "object") throw new TypeError("Invalid AudioDataInit: must be an object.");
			if (!AUDIO_SAMPLE_FORMATS.has(init.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
			if (!Number.isFinite(init.sampleRate) || init.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
			if (!Number.isInteger(init.numberOfChannels) || init.numberOfChannels === 0) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
			if (!Number.isFinite(init?.timestamp)) throw new TypeError("init.timestamp must be a number.");
			const numberOfFrames = init.data.byteLength / (getBytesPerSample(init.format) * init.numberOfChannels);
			if (!Number.isInteger(numberOfFrames)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
			this.format = init.format;
			this.sampleRate = init.sampleRate;
			this.numberOfFrames = numberOfFrames;
			this.numberOfChannels = init.numberOfChannels;
			this.timestamp = init.timestamp;
			this.duration = numberOfFrames / init.sampleRate;
			let dataBuffer;
			if (init.data instanceof ArrayBuffer) dataBuffer = new Uint8Array(init.data);
			else if (ArrayBuffer.isView(init.data)) dataBuffer = new Uint8Array(init.data.buffer, init.data.byteOffset, init.data.byteLength);
			else throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
			const expectedSize = this.numberOfFrames * this.numberOfChannels * getBytesPerSample(this.format);
			if (dataBuffer.byteLength < expectedSize) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
			this._data = dataBuffer;
		}
		finalizationRegistry?.register(this, {
			type: "audio",
			data: this._data
		}, this);
	}
	/** Returns the number of bytes required to hold the audio sample's data as specified by the given options. */
	allocationSize(options) {
		if (!options || typeof options !== "object") throw new TypeError("options must be an object.");
		if (!Number.isInteger(options.planeIndex) || options.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
		if (options.format !== void 0 && !AUDIO_SAMPLE_FORMATS.has(options.format)) throw new TypeError("Invalid format.");
		if (options.frameOffset !== void 0 && (!Number.isInteger(options.frameOffset) || options.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
		if (options.frameCount !== void 0 && (!Number.isInteger(options.frameCount) || options.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
		if (this._closed) throw new Error("AudioSample is closed.");
		const destFormat = options.format ?? this.format;
		const frameOffset = options.frameOffset ?? 0;
		if (frameOffset >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
		const copyFrameCount = options.frameCount !== void 0 ? options.frameCount : this.numberOfFrames - frameOffset;
		if (copyFrameCount > this.numberOfFrames - frameOffset) throw new RangeError("frameCount out of range");
		const bytesPerSample = getBytesPerSample(destFormat);
		const isPlanar = formatIsPlanar(destFormat);
		if (isPlanar && options.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
		if (!isPlanar && options.planeIndex !== 0) throw new RangeError("planeIndex out of range");
		return (isPlanar ? copyFrameCount : copyFrameCount * this.numberOfChannels) * bytesPerSample;
	}
	/** Copies the audio sample's data to an ArrayBuffer or ArrayBufferView as specified by the given options. */
	copyTo(destination, options) {
		if (!isAllowSharedBufferSource(destination)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
		if (!options || typeof options !== "object") throw new TypeError("options must be an object.");
		if (!Number.isInteger(options.planeIndex) || options.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
		if (options.format !== void 0 && !AUDIO_SAMPLE_FORMATS.has(options.format)) throw new TypeError("Invalid format.");
		if (options.frameOffset !== void 0 && (!Number.isInteger(options.frameOffset) || options.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
		if (options.frameCount !== void 0 && (!Number.isInteger(options.frameCount) || options.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
		if (this._closed) throw new Error("AudioSample is closed.");
		const { planeIndex, format, frameCount: optFrameCount, frameOffset: optFrameOffset } = options;
		const srcFormat = this.format;
		const destFormat = format ?? this.format;
		if (!destFormat) throw new Error("Destination format not determined");
		const numFrames = this.numberOfFrames;
		const numChannels = this.numberOfChannels;
		const frameOffset = optFrameOffset ?? 0;
		if (frameOffset >= numFrames) throw new RangeError("frameOffset out of range");
		const copyFrameCount = optFrameCount !== void 0 ? optFrameCount : numFrames - frameOffset;
		if (copyFrameCount > numFrames - frameOffset) throw new RangeError("frameCount out of range");
		const destBytesPerSample = getBytesPerSample(destFormat);
		const destIsPlanar = formatIsPlanar(destFormat);
		if (destIsPlanar && planeIndex >= numChannels) throw new RangeError("planeIndex out of range");
		if (!destIsPlanar && planeIndex !== 0) throw new RangeError("planeIndex out of range");
		const requiredSize = (destIsPlanar ? copyFrameCount : copyFrameCount * numChannels) * destBytesPerSample;
		if (destination.byteLength < requiredSize) throw new RangeError("Destination buffer is too small");
		const destView = toDataView(destination);
		const writeFn = getWriteFunction(destFormat);
		if (isAudioData(this._data)) if (isWebKit() && numChannels > 2 && destFormat !== srcFormat) doAudioDataCopyToWebKitWorkaround(this._data, destView, srcFormat, destFormat, numChannels, planeIndex, frameOffset, copyFrameCount);
		else this._data.copyTo(destination, {
			planeIndex,
			frameOffset,
			frameCount: copyFrameCount,
			format: destFormat
		});
		else {
			const uint8Data = this._data;
			const srcView = toDataView(uint8Data);
			const readFn = getReadFunction(srcFormat);
			const srcBytesPerSample = getBytesPerSample(srcFormat);
			const srcIsPlanar = formatIsPlanar(srcFormat);
			for (let i = 0; i < copyFrameCount; i++) if (destIsPlanar) {
				const destOffset = i * destBytesPerSample;
				let srcOffset;
				if (srcIsPlanar) srcOffset = (planeIndex * numFrames + (i + frameOffset)) * srcBytesPerSample;
				else srcOffset = ((i + frameOffset) * numChannels + planeIndex) * srcBytesPerSample;
				writeFn(destView, destOffset, readFn(srcView, srcOffset));
			} else for (let ch = 0; ch < numChannels; ch++) {
				const destOffset = (i * numChannels + ch) * destBytesPerSample;
				let srcOffset;
				if (srcIsPlanar) srcOffset = (ch * numFrames + (i + frameOffset)) * srcBytesPerSample;
				else srcOffset = ((i + frameOffset) * numChannels + ch) * srcBytesPerSample;
				writeFn(destView, destOffset, readFn(srcView, srcOffset));
			}
		}
	}
	/** Clones this audio sample. */
	clone() {
		if (this._closed) throw new Error("AudioSample is closed.");
		if (isAudioData(this._data)) {
			const sample = new AudioSample(this._data.clone());
			sample.setTimestamp(this.timestamp);
			return sample;
		} else return new AudioSample({
			format: this.format,
			sampleRate: this.sampleRate,
			numberOfFrames: this.numberOfFrames,
			numberOfChannels: this.numberOfChannels,
			timestamp: this.timestamp,
			data: this._data
		});
	}
	/**
	* Closes this audio sample, releasing held resources. Audio samples should be closed as soon as they are not
	* needed anymore.
	*/
	close() {
		if (this._closed) return;
		finalizationRegistry?.unregister(this);
		if (isAudioData(this._data)) this._data.close();
		else this._data = new Uint8Array(0);
		this._closed = true;
	}
	/**
	* Converts this audio sample to an AudioData for use with the WebCodecs API. The AudioData returned by this
	* method *must* be closed separately from this audio sample.
	*/
	toAudioData() {
		if (this._closed) throw new Error("AudioSample is closed.");
		if (isAudioData(this._data)) if (this._data.timestamp === this.microsecondTimestamp) return this._data.clone();
		else if (formatIsPlanar(this.format)) {
			const size = this.allocationSize({
				planeIndex: 0,
				format: this.format
			});
			const data = new ArrayBuffer(size * this.numberOfChannels);
			for (let i = 0; i < this.numberOfChannels; i++) this.copyTo(new Uint8Array(data, i * size, size), {
				planeIndex: i,
				format: this.format
			});
			return new AudioData({
				format: this.format,
				sampleRate: this.sampleRate,
				numberOfFrames: this.numberOfFrames,
				numberOfChannels: this.numberOfChannels,
				timestamp: this.microsecondTimestamp,
				data
			});
		} else {
			const data = new ArrayBuffer(this.allocationSize({
				planeIndex: 0,
				format: this.format
			}));
			this.copyTo(data, {
				planeIndex: 0,
				format: this.format
			});
			return new AudioData({
				format: this.format,
				sampleRate: this.sampleRate,
				numberOfFrames: this.numberOfFrames,
				numberOfChannels: this.numberOfChannels,
				timestamp: this.microsecondTimestamp,
				data
			});
		}
		else return new AudioData({
			format: this.format,
			sampleRate: this.sampleRate,
			numberOfFrames: this.numberOfFrames,
			numberOfChannels: this.numberOfChannels,
			timestamp: this.microsecondTimestamp,
			data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
		});
	}
	/** Convert this audio sample to an AudioBuffer for use with the Web Audio API. */
	toAudioBuffer() {
		if (this._closed) throw new Error("AudioSample is closed.");
		const audioBuffer = new AudioBuffer({
			numberOfChannels: this.numberOfChannels,
			length: this.numberOfFrames,
			sampleRate: this.sampleRate
		});
		const dataBytes = new Float32Array(this.allocationSize({
			planeIndex: 0,
			format: "f32-planar"
		}) / 4);
		for (let i = 0; i < this.numberOfChannels; i++) {
			this.copyTo(dataBytes, {
				planeIndex: i,
				format: "f32-planar"
			});
			audioBuffer.copyToChannel(dataBytes, i);
		}
		return audioBuffer;
	}
	/** Sets the presentation timestamp of this audio sample, in seconds. */
	setTimestamp(newTimestamp) {
		if (!Number.isFinite(newTimestamp)) throw new TypeError("newTimestamp must be a number.");
		this.timestamp = newTimestamp;
	}
	/** Calls `.close()`. */
	[Symbol.dispose]() {
		this.close();
	}
	/** @internal */
	static *_fromAudioBuffer(audioBuffer, timestamp) {
		if (!(audioBuffer instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
		const MAX_FLOAT_COUNT = 48e3 * 5;
		const numberOfChannels = audioBuffer.numberOfChannels;
		const sampleRate = audioBuffer.sampleRate;
		const totalFrames = audioBuffer.length;
		const maxFramesPerChunk = Math.floor(MAX_FLOAT_COUNT / numberOfChannels);
		let currentRelativeFrame = 0;
		let remainingFrames = totalFrames;
		while (remainingFrames > 0) {
			const framesToCopy = Math.min(maxFramesPerChunk, remainingFrames);
			const chunkData = new Float32Array(numberOfChannels * framesToCopy);
			for (let channel = 0; channel < numberOfChannels; channel++) audioBuffer.copyFromChannel(chunkData.subarray(channel * framesToCopy, (channel + 1) * framesToCopy), channel, currentRelativeFrame);
			yield new AudioSample({
				format: "f32-planar",
				sampleRate,
				numberOfFrames: framesToCopy,
				numberOfChannels,
				timestamp: timestamp + currentRelativeFrame / sampleRate,
				data: chunkData
			});
			currentRelativeFrame += framesToCopy;
			remainingFrames -= framesToCopy;
		}
	}
	/**
	* Creates AudioSamples from an AudioBuffer, starting at the given timestamp in seconds. Typically creates exactly
	* one sample, but may create multiple if the AudioBuffer is exceedingly large.
	*/
	static fromAudioBuffer(audioBuffer, timestamp) {
		if (!(audioBuffer instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
		const MAX_FLOAT_COUNT = 48e3 * 5;
		const numberOfChannels = audioBuffer.numberOfChannels;
		const sampleRate = audioBuffer.sampleRate;
		const totalFrames = audioBuffer.length;
		const maxFramesPerChunk = Math.floor(MAX_FLOAT_COUNT / numberOfChannels);
		let currentRelativeFrame = 0;
		let remainingFrames = totalFrames;
		const result = [];
		while (remainingFrames > 0) {
			const framesToCopy = Math.min(maxFramesPerChunk, remainingFrames);
			const chunkData = new Float32Array(numberOfChannels * framesToCopy);
			for (let channel = 0; channel < numberOfChannels; channel++) audioBuffer.copyFromChannel(chunkData.subarray(channel * framesToCopy, (channel + 1) * framesToCopy), channel, currentRelativeFrame);
			const audioSample = new AudioSample({
				format: "f32-planar",
				sampleRate,
				numberOfFrames: framesToCopy,
				numberOfChannels,
				timestamp: timestamp + currentRelativeFrame / sampleRate,
				data: chunkData
			});
			result.push(audioSample);
			currentRelativeFrame += framesToCopy;
			remainingFrames -= framesToCopy;
		}
		return result;
	}
};
var getBytesPerSample = (format) => {
	switch (format) {
		case "u8":
		case "u8-planar": return 1;
		case "s16":
		case "s16-planar": return 2;
		case "s32":
		case "s32-planar": return 4;
		case "f32":
		case "f32-planar": return 4;
		default: throw new Error("Unknown AudioSampleFormat");
	}
};
var formatIsPlanar = (format) => {
	switch (format) {
		case "u8-planar":
		case "s16-planar":
		case "s32-planar":
		case "f32-planar": return true;
		default: return false;
	}
};
var getReadFunction = (format) => {
	switch (format) {
		case "u8":
		case "u8-planar": return (view, offset) => (view.getUint8(offset) - 128) / 128;
		case "s16":
		case "s16-planar": return (view, offset) => view.getInt16(offset, true) / 32768;
		case "s32":
		case "s32-planar": return (view, offset) => view.getInt32(offset, true) / 2147483648;
		case "f32":
		case "f32-planar": return (view, offset) => view.getFloat32(offset, true);
	}
};
var getWriteFunction = (format) => {
	switch (format) {
		case "u8":
		case "u8-planar": return (view, offset, value) => view.setUint8(offset, clamp((value + 1) * 127.5, 0, 255));
		case "s16":
		case "s16-planar": return (view, offset, value) => view.setInt16(offset, clamp(Math.round(value * 32767), -32768, 32767), true);
		case "s32":
		case "s32-planar": return (view, offset, value) => view.setInt32(offset, clamp(Math.round(value * 2147483647), -2147483648, 2147483647), true);
		case "f32":
		case "f32-planar": return (view, offset, value) => view.setFloat32(offset, value, true);
	}
};
var isAudioData = (x) => {
	return typeof AudioData !== "undefined" && x instanceof AudioData;
};
/**
* WebKit has a bug where calling AudioData.copyTo with a format different from the source format
* crashes the tab when there are more than 2 channels. This function works around that by always
* copying with the source format and then manually converting to the destination format.
*
* See https://bugs.webkit.org/show_bug.cgi?id=302521.
*/
var doAudioDataCopyToWebKitWorkaround = (audioData, destView, srcFormat, destFormat, numChannels, planeIndex, frameOffset, copyFrameCount) => {
	const readFn = getReadFunction(srcFormat);
	const writeFn = getWriteFunction(destFormat);
	const srcBytesPerSample = getBytesPerSample(srcFormat);
	const destBytesPerSample = getBytesPerSample(destFormat);
	const srcIsPlanar = formatIsPlanar(srcFormat);
	if (formatIsPlanar(destFormat)) if (srcIsPlanar) {
		const data = new ArrayBuffer(copyFrameCount * srcBytesPerSample);
		const dataView = toDataView(data);
		audioData.copyTo(data, {
			planeIndex,
			frameOffset,
			frameCount: copyFrameCount,
			format: srcFormat
		});
		for (let i = 0; i < copyFrameCount; i++) {
			const srcOffset = i * srcBytesPerSample;
			writeFn(destView, i * destBytesPerSample, readFn(dataView, srcOffset));
		}
	} else {
		const data = new ArrayBuffer(copyFrameCount * numChannels * srcBytesPerSample);
		const dataView = toDataView(data);
		audioData.copyTo(data, {
			planeIndex: 0,
			frameOffset,
			frameCount: copyFrameCount,
			format: srcFormat
		});
		for (let i = 0; i < copyFrameCount; i++) {
			const srcOffset = (i * numChannels + planeIndex) * srcBytesPerSample;
			writeFn(destView, i * destBytesPerSample, readFn(dataView, srcOffset));
		}
	}
	else if (srcIsPlanar) {
		const planeSize = copyFrameCount * srcBytesPerSample;
		const data = new ArrayBuffer(planeSize);
		const dataView = toDataView(data);
		for (let ch = 0; ch < numChannels; ch++) {
			audioData.copyTo(data, {
				planeIndex: ch,
				frameOffset,
				frameCount: copyFrameCount,
				format: srcFormat
			});
			for (let i = 0; i < copyFrameCount; i++) {
				const srcOffset = i * srcBytesPerSample;
				writeFn(destView, (i * numChannels + ch) * destBytesPerSample, readFn(dataView, srcOffset));
			}
		}
	} else {
		const data = new ArrayBuffer(copyFrameCount * numChannels * srcBytesPerSample);
		const dataView = toDataView(data);
		audioData.copyTo(data, {
			planeIndex: 0,
			frameOffset,
			frameCount: copyFrameCount,
			format: srcFormat
		});
		for (let i = 0; i < copyFrameCount; i++) for (let ch = 0; ch < numChannels; ch++) {
			const idx = i * numChannels + ch;
			const srcOffset = idx * srcBytesPerSample;
			writeFn(destView, idx * destBytesPerSample, readFn(dataView, srcOffset));
		}
	}
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/wave/wave-demuxer.js
var WaveFormat;
(function(WaveFormat) {
	WaveFormat[WaveFormat["PCM"] = 1] = "PCM";
	WaveFormat[WaveFormat["IEEE_FLOAT"] = 3] = "IEEE_FLOAT";
	WaveFormat[WaveFormat["ALAW"] = 6] = "ALAW";
	WaveFormat[WaveFormat["MULAW"] = 7] = "MULAW";
	WaveFormat[WaveFormat["EXTENSIBLE"] = 65534] = "EXTENSIBLE";
})(WaveFormat || (WaveFormat = {}));
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/id3.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var Id3V2HeaderFlags;
(function(Id3V2HeaderFlags) {
	Id3V2HeaderFlags[Id3V2HeaderFlags["Unsynchronisation"] = 128] = "Unsynchronisation";
	Id3V2HeaderFlags[Id3V2HeaderFlags["ExtendedHeader"] = 64] = "ExtendedHeader";
	Id3V2HeaderFlags[Id3V2HeaderFlags["ExperimentalIndicator"] = 32] = "ExperimentalIndicator";
	Id3V2HeaderFlags[Id3V2HeaderFlags["Footer"] = 16] = "Footer";
})(Id3V2HeaderFlags || (Id3V2HeaderFlags = {}));
var Id3V2TextEncoding;
(function(Id3V2TextEncoding) {
	Id3V2TextEncoding[Id3V2TextEncoding["ISO_8859_1"] = 0] = "ISO_8859_1";
	Id3V2TextEncoding[Id3V2TextEncoding["UTF_16_WITH_BOM"] = 1] = "UTF_16_WITH_BOM";
	Id3V2TextEncoding[Id3V2TextEncoding["UTF_16_BE_NO_BOM"] = 2] = "UTF_16_BE_NO_BOM";
	Id3V2TextEncoding[Id3V2TextEncoding["UTF_8"] = 3] = "UTF_8";
})(Id3V2TextEncoding || (Id3V2TextEncoding = {}));
var Id3V2Writer = class {
	constructor(writer) {
		this.helper = new Uint8Array(8);
		this.helperView = toDataView(this.helper);
		this.writer = writer;
	}
	writeId3V2Tag(metadata) {
		const tagStartPos = this.writer.getPos();
		this.writeAscii("ID3");
		this.writeU8(4);
		this.writeU8(0);
		this.writeU8(0);
		this.writeSynchsafeU32(0);
		const framesStartPos = this.writer.getPos();
		const writtenTags = /* @__PURE__ */ new Set();
		for (const { key, value } of keyValueIterator(metadata)) switch (key) {
			case "title":
				this.writeId3V2TextFrame("TIT2", value);
				writtenTags.add("TIT2");
				break;
			case "description":
				this.writeId3V2TextFrame("TIT3", value);
				writtenTags.add("TIT3");
				break;
			case "artist":
				this.writeId3V2TextFrame("TPE1", value);
				writtenTags.add("TPE1");
				break;
			case "album":
				this.writeId3V2TextFrame("TALB", value);
				writtenTags.add("TALB");
				break;
			case "albumArtist":
				this.writeId3V2TextFrame("TPE2", value);
				writtenTags.add("TPE2");
				break;
			case "trackNumber":
				{
					const string = metadata.tracksTotal !== void 0 ? `${value}/${metadata.tracksTotal}` : value.toString();
					this.writeId3V2TextFrame("TRCK", string);
					writtenTags.add("TRCK");
				}
				break;
			case "discNumber":
				{
					const string = metadata.discsTotal !== void 0 ? `${value}/${metadata.discsTotal}` : value.toString();
					this.writeId3V2TextFrame("TPOS", string);
					writtenTags.add("TPOS");
				}
				break;
			case "genre":
				this.writeId3V2TextFrame("TCON", value);
				writtenTags.add("TCON");
				break;
			case "date":
				this.writeId3V2TextFrame("TDRC", value.toISOString().slice(0, 10));
				writtenTags.add("TDRC");
				break;
			case "lyrics":
				this.writeId3V2LyricsFrame(value);
				writtenTags.add("USLT");
				break;
			case "comment":
				this.writeId3V2CommentFrame(value);
				writtenTags.add("COMM");
				break;
			case "images":
				{
					const pictureTypeMap = {
						coverFront: 3,
						coverBack: 4,
						unknown: 0
					};
					for (const image of value) {
						const pictureType = pictureTypeMap[image.kind] ?? 0;
						const description = image.description ?? "";
						this.writeId3V2ApicFrame(image.mimeType, pictureType, description, image.data);
					}
				}
				break;
			case "tracksTotal":
			case "discsTotal": break;
			case "raw": break;
			default: assertNever(key);
		}
		if (metadata.raw) for (const key in metadata.raw) {
			const value = metadata.raw[key];
			if (value == null || key.length !== 4 || writtenTags.has(key)) continue;
			let bytes;
			if (typeof value === "string") {
				const encoded = textEncoder.encode(value);
				bytes = new Uint8Array(encoded.byteLength + 2);
				bytes[0] = Id3V2TextEncoding.UTF_8;
				bytes.set(encoded, 1);
			} else if (value instanceof Uint8Array) bytes = value;
			else continue;
			this.writeAscii(key);
			this.writeSynchsafeU32(bytes.byteLength);
			this.writeU16(0);
			this.writer.write(bytes);
		}
		const framesEndPos = this.writer.getPos();
		const framesSize = framesEndPos - framesStartPos;
		this.writer.seek(tagStartPos + 6);
		this.writeSynchsafeU32(framesSize);
		this.writer.seek(framesEndPos);
		return framesSize + 10;
	}
	writeU8(value) {
		this.helper[0] = value;
		this.writer.write(this.helper.subarray(0, 1));
	}
	writeU16(value) {
		this.helperView.setUint16(0, value, false);
		this.writer.write(this.helper.subarray(0, 2));
	}
	writeU32(value) {
		this.helperView.setUint32(0, value, false);
		this.writer.write(this.helper.subarray(0, 4));
	}
	writeAscii(text) {
		for (let i = 0; i < text.length; i++) this.helper[i] = text.charCodeAt(i);
		this.writer.write(this.helper.subarray(0, text.length));
	}
	writeSynchsafeU32(value) {
		this.writeU32(encodeSynchsafe(value));
	}
	writeIsoString(text) {
		const bytes = new Uint8Array(text.length + 1);
		for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i);
		bytes[text.length] = 0;
		this.writer.write(bytes);
	}
	writeUtf8String(text) {
		const utf8Data = textEncoder.encode(text);
		this.writer.write(utf8Data);
		this.writeU8(0);
	}
	writeId3V2TextFrame(frameId, text) {
		const useIso88591 = isIso88591Compatible(text);
		const frameSize = 1 + (useIso88591 ? text.length : textEncoder.encode(text).byteLength) + 1;
		this.writeAscii(frameId);
		this.writeSynchsafeU32(frameSize);
		this.writeU16(0);
		this.writeU8(useIso88591 ? Id3V2TextEncoding.ISO_8859_1 : Id3V2TextEncoding.UTF_8);
		if (useIso88591) this.writeIsoString(text);
		else this.writeUtf8String(text);
	}
	writeId3V2LyricsFrame(lyrics) {
		const useIso88591 = isIso88591Compatible(lyrics);
		const shortDescription = "";
		const frameSize = 5 + lyrics.length + 1;
		this.writeAscii("USLT");
		this.writeSynchsafeU32(frameSize);
		this.writeU16(0);
		this.writeU8(useIso88591 ? Id3V2TextEncoding.ISO_8859_1 : Id3V2TextEncoding.UTF_8);
		this.writeAscii("und");
		if (useIso88591) {
			this.writeIsoString(shortDescription);
			this.writeIsoString(lyrics);
		} else {
			this.writeUtf8String(shortDescription);
			this.writeUtf8String(lyrics);
		}
	}
	writeId3V2CommentFrame(comment) {
		const useIso88591 = isIso88591Compatible(comment);
		const textDataLength = useIso88591 ? comment.length : textEncoder.encode(comment).byteLength;
		const shortDescription = "";
		const frameSize = 5 + textDataLength + 1;
		this.writeAscii("COMM");
		this.writeSynchsafeU32(frameSize);
		this.writeU16(0);
		this.writeU8(useIso88591 ? Id3V2TextEncoding.ISO_8859_1 : Id3V2TextEncoding.UTF_8);
		this.writeU8(117);
		this.writeU8(110);
		this.writeU8(100);
		if (useIso88591) {
			this.writeIsoString(shortDescription);
			this.writeIsoString(comment);
		} else {
			this.writeUtf8String(shortDescription);
			this.writeUtf8String(comment);
		}
	}
	writeId3V2ApicFrame(mimeType, pictureType, description, imageData) {
		const useIso88591 = isIso88591Compatible(mimeType) && isIso88591Compatible(description);
		const descriptionDataLength = useIso88591 ? description.length : textEncoder.encode(description).byteLength;
		const frameSize = 1 + mimeType.length + 1 + 1 + descriptionDataLength + 1 + imageData.byteLength;
		this.writeAscii("APIC");
		this.writeSynchsafeU32(frameSize);
		this.writeU16(0);
		this.writeU8(useIso88591 ? Id3V2TextEncoding.ISO_8859_1 : Id3V2TextEncoding.UTF_8);
		if (useIso88591) this.writeIsoString(mimeType);
		else this.writeUtf8String(mimeType);
		this.writeU8(pictureType);
		if (useIso88591) this.writeIsoString(description);
		else this.writeUtf8String(description);
		this.writer.write(imageData);
	}
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/muxer.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var Muxer = class {
	constructor(output) {
		this.mutex = new AsyncMutex();
		/**
		* This field is used to synchronize multiple MediaStreamTracks. They use the same time coordinate system across
		* tracks, and to ensure correct audio-video sync, we must use the same offset for all of them. The reason an offset
		* is needed at all is because the timestamps typically don't start at zero.
		*/
		this.firstMediaStreamTimestamp = null;
		this.trackTimestampInfo = /* @__PURE__ */ new WeakMap();
		this.output = output;
	}
	onTrackClose(track) {}
	validateAndNormalizeTimestamp(track, timestampInSeconds, isKeyPacket) {
		timestampInSeconds += track.source._timestampOffset;
		if (timestampInSeconds < 0) throw new Error(`Timestamps must be non-negative (got ${timestampInSeconds}s).`);
		let timestampInfo = this.trackTimestampInfo.get(track);
		if (!timestampInfo) {
			if (!isKeyPacket) throw new Error("First packet must be a key packet.");
			timestampInfo = {
				maxTimestamp: timestampInSeconds,
				maxTimestampBeforeLastKeyPacket: null
			};
			this.trackTimestampInfo.set(track, timestampInfo);
		} else {
			if (isKeyPacket) timestampInfo.maxTimestampBeforeLastKeyPacket = timestampInfo.maxTimestamp;
			if (timestampInfo.maxTimestampBeforeLastKeyPacket !== null && timestampInSeconds < timestampInfo.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${timestampInSeconds}s, but largest timestamp is ${timestampInfo.maxTimestampBeforeLastKeyPacket}s.`);
			timestampInfo.maxTimestamp = Math.max(timestampInfo.maxTimestamp, timestampInSeconds);
		}
		return timestampInSeconds;
	}
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/writer.js
var Writer = class {
	constructor() {
		/** Setting this to true will cause the writer to ensure data is written in a strictly monotonic, streamable way. */
		this.ensureMonotonicity = false;
		this.trackedWrites = null;
		this.trackedStart = -1;
		this.trackedEnd = -1;
	}
	start() {}
	maybeTrackWrites(data) {
		if (!this.trackedWrites) return;
		let pos = this.getPos();
		if (pos < this.trackedStart) {
			if (pos + data.byteLength <= this.trackedStart) return;
			data = data.subarray(this.trackedStart - pos);
			pos = 0;
		}
		const neededSize = pos + data.byteLength - this.trackedStart;
		let newLength = this.trackedWrites.byteLength;
		while (newLength < neededSize) newLength *= 2;
		if (newLength !== this.trackedWrites.byteLength) {
			const copy = new Uint8Array(newLength);
			copy.set(this.trackedWrites, 0);
			this.trackedWrites = copy;
		}
		this.trackedWrites.set(data, pos - this.trackedStart);
		this.trackedEnd = Math.max(this.trackedEnd, pos + data.byteLength);
	}
	startTrackingWrites() {
		this.trackedWrites = new Uint8Array(2 ** 10);
		this.trackedStart = this.getPos();
		this.trackedEnd = this.trackedStart;
	}
	stopTrackingWrites() {
		if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
		const result = {
			data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
			start: this.trackedStart,
			end: this.trackedEnd
		};
		this.trackedWrites = null;
		return result;
	}
};
var ARRAY_BUFFER_INITIAL_SIZE = 2 ** 16;
var ARRAY_BUFFER_MAX_SIZE = 2 ** 32;
var BufferTargetWriter = class extends Writer {
	constructor(target) {
		super();
		this.pos = 0;
		this.maxPos = 0;
		this.target = target;
		this.supportsResize = "resize" in /* @__PURE__ */ new ArrayBuffer(0);
		if (this.supportsResize) try {
			this.buffer = new ArrayBuffer(ARRAY_BUFFER_INITIAL_SIZE, { maxByteLength: ARRAY_BUFFER_MAX_SIZE });
		} catch {
			this.buffer = new ArrayBuffer(ARRAY_BUFFER_INITIAL_SIZE);
			this.supportsResize = false;
		}
		else this.buffer = new ArrayBuffer(ARRAY_BUFFER_INITIAL_SIZE);
		this.bytes = new Uint8Array(this.buffer);
	}
	ensureSize(size) {
		let newLength = this.buffer.byteLength;
		while (newLength < size) newLength *= 2;
		if (newLength === this.buffer.byteLength) return;
		if (newLength > ARRAY_BUFFER_MAX_SIZE) throw new Error(`ArrayBuffer exceeded maximum size of ${ARRAY_BUFFER_MAX_SIZE} bytes. Please consider using another target.`);
		if (this.supportsResize) this.buffer.resize(newLength);
		else {
			const newBuffer = new ArrayBuffer(newLength);
			const newBytes = new Uint8Array(newBuffer);
			newBytes.set(this.bytes, 0);
			this.buffer = newBuffer;
			this.bytes = newBytes;
		}
	}
	write(data) {
		this.maybeTrackWrites(data);
		this.ensureSize(this.pos + data.byteLength);
		this.bytes.set(data, this.pos);
		this.target.onwrite?.(this.pos, this.pos + data.byteLength);
		this.pos += data.byteLength;
		this.maxPos = Math.max(this.maxPos, this.pos);
	}
	seek(newPos) {
		this.pos = newPos;
	}
	getPos() {
		return this.pos;
	}
	async flush() {}
	async finalize() {
		this.ensureSize(this.pos);
		this.target.buffer = this.buffer.slice(0, Math.max(this.maxPos, this.pos));
	}
	async close() {}
	getSlice(start, end) {
		return this.bytes.slice(start, end);
	}
};
require___vite_browser_external();
/**
* Base class for targets, specifying where output files are written.
* @group Output targets
* @public
*/
var Target = class {
	constructor() {
		/** @internal */
		this._output = null;
		/**
		* Called each time data is written to the target. Will be called with the byte range into which data was written.
		*
		* Use this callback to track the size of the output file as it grows. But be warned, this function is chatty and
		* gets called *extremely* often.
		*/
		this.onwrite = null;
	}
};
/**
* A target that writes data directly into an ArrayBuffer in memory. Great for performance, but not suitable for very
* large files. The buffer will be available once the output has been finalized.
* @group Output targets
* @public
*/
var BufferTarget = class extends Target {
	constructor() {
		super(...arguments);
		/** Stores the final output buffer. Until the output is finalized, this will be `null`. */
		this.buffer = null;
	}
	/** @internal */
	_createWriter() {
		return new BufferTargetWriter(this);
	}
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/wave/riff-writer.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var RiffWriter = class {
	constructor(writer) {
		this.writer = writer;
		this.helper = new Uint8Array(8);
		this.helperView = new DataView(this.helper.buffer);
	}
	writeU16(value) {
		this.helperView.setUint16(0, value, true);
		this.writer.write(this.helper.subarray(0, 2));
	}
	writeU32(value) {
		this.helperView.setUint32(0, value, true);
		this.writer.write(this.helper.subarray(0, 4));
	}
	writeU64(value) {
		this.helperView.setUint32(0, value, true);
		this.helperView.setUint32(4, Math.floor(value / 2 ** 32), true);
		this.writer.write(this.helper);
	}
	writeAscii(text) {
		this.writer.write(new TextEncoder().encode(text));
	}
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/wave/wave-muxer.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var WaveMuxer = class extends Muxer {
	constructor(output, format) {
		super(output);
		this.headerWritten = false;
		this.dataSize = 0;
		this.sampleRate = null;
		this.sampleCount = 0;
		this.riffSizePos = null;
		this.dataSizePos = null;
		this.ds64RiffSizePos = null;
		this.ds64DataSizePos = null;
		this.ds64SampleCountPos = null;
		this.format = format;
		this.writer = output._writer;
		this.riffWriter = new RiffWriter(output._writer);
		this.isRf64 = !!format._options.large;
	}
	async start() {}
	async getMimeType() {
		return "audio/wav";
	}
	async addEncodedVideoPacket() {
		throw new Error("WAVE does not support video.");
	}
	async addEncodedAudioPacket(track, packet, meta) {
		const release = await this.mutex.acquire();
		try {
			if (!this.headerWritten) {
				validateAudioChunkMetadata(meta);
				assert(meta);
				assert(meta.decoderConfig);
				this.writeHeader(track, meta.decoderConfig);
				this.sampleRate = meta.decoderConfig.sampleRate;
				this.headerWritten = true;
			}
			this.validateAndNormalizeTimestamp(track, packet.timestamp, packet.type === "key");
			if (!this.isRf64 && this.writer.getPos() + packet.data.byteLength >= 2 ** 32) throw new Error("Adding more audio data would exceed the maximum RIFF size of 4 GiB. To write larger files, use RF64 by setting `large: true` in the WavOutputFormatOptions.");
			this.writer.write(packet.data);
			this.dataSize += packet.data.byteLength;
			this.sampleCount += Math.round(packet.duration * this.sampleRate);
			await this.writer.flush();
		} finally {
			release();
		}
	}
	async addSubtitleCue() {
		throw new Error("WAVE does not support subtitles.");
	}
	writeHeader(track, config) {
		if (this.format._options.onHeader) this.writer.startTrackingWrites();
		let format;
		const codec = track.source._codec;
		const pcmInfo = parsePcmCodec(codec);
		if (pcmInfo.dataType === "ulaw") format = WaveFormat.MULAW;
		else if (pcmInfo.dataType === "alaw") format = WaveFormat.ALAW;
		else if (pcmInfo.dataType === "float") format = WaveFormat.IEEE_FLOAT;
		else format = WaveFormat.PCM;
		const channels = config.numberOfChannels;
		const sampleRate = config.sampleRate;
		const blockSize = pcmInfo.sampleSize * channels;
		this.riffWriter.writeAscii(this.isRf64 ? "RF64" : "RIFF");
		if (this.isRf64) this.riffWriter.writeU32(4294967295);
		else {
			this.riffSizePos = this.writer.getPos();
			this.riffWriter.writeU32(0);
		}
		this.riffWriter.writeAscii("WAVE");
		if (this.isRf64) {
			this.riffWriter.writeAscii("ds64");
			this.riffWriter.writeU32(28);
			this.ds64RiffSizePos = this.writer.getPos();
			this.riffWriter.writeU64(0);
			this.ds64DataSizePos = this.writer.getPos();
			this.riffWriter.writeU64(0);
			this.ds64SampleCountPos = this.writer.getPos();
			this.riffWriter.writeU64(0);
			this.riffWriter.writeU32(0);
		}
		this.riffWriter.writeAscii("fmt ");
		this.riffWriter.writeU32(16);
		this.riffWriter.writeU16(format);
		this.riffWriter.writeU16(channels);
		this.riffWriter.writeU32(sampleRate);
		this.riffWriter.writeU32(sampleRate * blockSize);
		this.riffWriter.writeU16(blockSize);
		this.riffWriter.writeU16(8 * pcmInfo.sampleSize);
		if (!metadataTagsAreEmpty(this.output._metadataTags)) {
			const metadataFormat = this.format._options.metadataFormat ?? "info";
			if (metadataFormat === "info") this.writeInfoChunk(this.output._metadataTags);
			else if (metadataFormat === "id3") this.writeId3Chunk(this.output._metadataTags);
			else assertNever(metadataFormat);
		}
		this.riffWriter.writeAscii("data");
		if (this.isRf64) this.riffWriter.writeU32(4294967295);
		else {
			this.dataSizePos = this.writer.getPos();
			this.riffWriter.writeU32(0);
		}
		if (this.format._options.onHeader) {
			const { data, start } = this.writer.stopTrackingWrites();
			this.format._options.onHeader(data, start);
		}
	}
	writeInfoChunk(metadata) {
		const startPos = this.writer.getPos();
		this.riffWriter.writeAscii("LIST");
		this.riffWriter.writeU32(0);
		this.riffWriter.writeAscii("INFO");
		const writtenTags = /* @__PURE__ */ new Set();
		const writeInfoTag = (tag, value) => {
			if (!isIso88591Compatible(value)) {
				console.warn(`Didn't write tag '${tag}' because '${value}' is not ISO 8859-1-compatible.`);
				return;
			}
			const size = value.length + 1;
			const bytes = new Uint8Array(size);
			for (let i = 0; i < value.length; i++) bytes[i] = value.charCodeAt(i);
			this.riffWriter.writeAscii(tag);
			this.riffWriter.writeU32(size);
			this.writer.write(bytes);
			if (size & 1) this.writer.write(new Uint8Array(1));
			writtenTags.add(tag);
		};
		for (const { key, value } of keyValueIterator(metadata)) switch (key) {
			case "title":
				writeInfoTag("INAM", value);
				writtenTags.add("INAM");
				break;
			case "artist":
				writeInfoTag("IART", value);
				writtenTags.add("IART");
				break;
			case "album":
				writeInfoTag("IPRD", value);
				writtenTags.add("IPRD");
				break;
			case "trackNumber":
				writeInfoTag("ITRK", metadata.tracksTotal !== void 0 ? `${value}/${metadata.tracksTotal}` : value.toString());
				writtenTags.add("ITRK");
				break;
			case "genre":
				writeInfoTag("IGNR", value);
				writtenTags.add("IGNR");
				break;
			case "date":
				writeInfoTag("ICRD", value.toISOString().slice(0, 10));
				writtenTags.add("ICRD");
				break;
			case "comment":
				writeInfoTag("ICMT", value);
				writtenTags.add("ICMT");
				break;
			case "albumArtist":
			case "discNumber":
			case "tracksTotal":
			case "discsTotal":
			case "description":
			case "lyrics":
			case "images": break;
			case "raw": break;
			default: assertNever(key);
		}
		if (metadata.raw) for (const key in metadata.raw) {
			const value = metadata.raw[key];
			if (value == null || key.length !== 4 || writtenTags.has(key)) continue;
			if (typeof value === "string") writeInfoTag(key, value);
		}
		const endPos = this.writer.getPos();
		const chunkSize = endPos - startPos - 8;
		this.writer.seek(startPos + 4);
		this.riffWriter.writeU32(chunkSize);
		this.writer.seek(endPos);
		if (chunkSize & 1) this.writer.write(new Uint8Array(1));
	}
	writeId3Chunk(metadata) {
		const startPos = this.writer.getPos();
		this.riffWriter.writeAscii("ID3 ");
		this.riffWriter.writeU32(0);
		const id3TagSize = new Id3V2Writer(this.writer).writeId3V2Tag(metadata);
		const endPos = this.writer.getPos();
		this.writer.seek(startPos + 4);
		this.riffWriter.writeU32(id3TagSize);
		this.writer.seek(endPos);
		if (id3TagSize & 1) this.writer.write(new Uint8Array(1));
	}
	async finalize() {
		const release = await this.mutex.acquire();
		const endPos = this.writer.getPos();
		if (this.isRf64) {
			assert(this.ds64RiffSizePos !== null);
			this.writer.seek(this.ds64RiffSizePos);
			this.riffWriter.writeU64(endPos - 8);
			assert(this.ds64DataSizePos !== null);
			this.writer.seek(this.ds64DataSizePos);
			this.riffWriter.writeU64(this.dataSize);
			assert(this.ds64SampleCountPos !== null);
			this.writer.seek(this.ds64SampleCountPos);
			this.riffWriter.writeU64(this.sampleCount);
		} else {
			assert(this.riffSizePos !== null);
			this.writer.seek(this.riffSizePos);
			this.riffWriter.writeU32(endPos - 8);
			assert(this.dataSizePos !== null);
			this.writer.seek(this.dataSizePos);
			this.riffWriter.writeU32(this.dataSize);
		}
		this.writer.seek(endPos);
		release();
	}
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/output-format.js
/**
* Base class representing an output media file format.
* @group Output formats
* @public
*/
var OutputFormat = class {
	/** Returns a list of video codecs that this output format can contain. */
	getSupportedVideoCodecs() {
		return this.getSupportedCodecs().filter((codec) => VIDEO_CODECS.includes(codec));
	}
	/** Returns a list of audio codecs that this output format can contain. */
	getSupportedAudioCodecs() {
		return this.getSupportedCodecs().filter((codec) => AUDIO_CODECS.includes(codec));
	}
	/** Returns a list of subtitle codecs that this output format can contain. */
	getSupportedSubtitleCodecs() {
		return this.getSupportedCodecs().filter((codec) => SUBTITLE_CODECS.includes(codec));
	}
	/** @internal */
	_codecUnsupportedHint(codec) {
		return "";
	}
};
/**
* WAVE file format, based on RIFF.
* @group Output formats
* @public
*/
var WavOutputFormat = class extends OutputFormat {
	/** Creates a new {@link WavOutputFormat} configured with the specified `options`. */
	constructor(options = {}) {
		if (!options || typeof options !== "object") throw new TypeError("options must be an object.");
		if (options.large !== void 0 && typeof options.large !== "boolean") throw new TypeError("options.large, when provided, must be a boolean.");
		if (options.metadataFormat !== void 0 && !["info", "id3"].includes(options.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'info' or 'id3'.");
		if (options.onHeader !== void 0 && typeof options.onHeader !== "function") throw new TypeError("options.onHeader, when provided, must be a function.");
		super();
		this._options = options;
	}
	/** @internal */
	_createMuxer(output) {
		return new WaveMuxer(output, this);
	}
	/** @internal */
	get _name() {
		return "WAVE";
	}
	getSupportedTrackCounts() {
		return {
			video: {
				min: 0,
				max: 0
			},
			audio: {
				min: 1,
				max: 1
			},
			subtitle: {
				min: 0,
				max: 0
			},
			total: {
				min: 1,
				max: 1
			}
		};
	}
	get fileExtension() {
		return ".wav";
	}
	get mimeType() {
		return "audio/wav";
	}
	getSupportedCodecs() {
		return [...PCM_AUDIO_CODECS.filter((codec) => [
			"pcm-s16",
			"pcm-s24",
			"pcm-s32",
			"pcm-f32",
			"pcm-u8",
			"ulaw",
			"alaw"
		].includes(codec))];
	}
	get supportsVideoRotationMetadata() {
		return false;
	}
	get supportsTimestampedMediaData() {
		return false;
	}
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/encode.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var validateAudioEncodingConfig = (config) => {
	if (!config || typeof config !== "object") throw new TypeError("Encoding config must be an object.");
	if (!AUDIO_CODECS.includes(config.codec)) throw new TypeError(`Invalid audio codec '${config.codec}'. Must be one of: ${AUDIO_CODECS.join(", ")}.`);
	if (config.bitrate === void 0 && (!PCM_AUDIO_CODECS.includes(config.codec) || config.codec === "flac")) throw new TypeError("config.bitrate must be provided for compressed audio codecs.");
	if (config.bitrate !== void 0 && !(config.bitrate instanceof Quality) && (!Number.isInteger(config.bitrate) || config.bitrate <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
	if (config.onEncodedPacket !== void 0 && typeof config.onEncodedPacket !== "function") throw new TypeError("config.onEncodedChunk, when provided, must be a function.");
	if (config.onEncoderConfig !== void 0 && typeof config.onEncoderConfig !== "function") throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
	validateAudioEncodingAdditionalOptions(config.codec, config);
};
var validateAudioEncodingAdditionalOptions = (codec, options) => {
	if (!options || typeof options !== "object") throw new TypeError("Encoding options must be an object.");
	if (options.bitrateMode !== void 0 && !["constant", "variable"].includes(options.bitrateMode)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
	if (options.fullCodecString !== void 0 && typeof options.fullCodecString !== "string") throw new TypeError("fullCodecString, when provided, must be a string.");
	if (options.fullCodecString !== void 0 && inferCodecFromCodecString(options.fullCodecString) !== codec) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${codec}).`);
};
var buildAudioEncoderConfig = (options) => {
	const resolvedBitrate = options.bitrate instanceof Quality ? options.bitrate._toAudioBitrate(options.codec) : options.bitrate;
	return {
		codec: options.fullCodecString ?? buildAudioCodecString(options.codec, options.numberOfChannels, options.sampleRate),
		numberOfChannels: options.numberOfChannels,
		sampleRate: options.sampleRate,
		bitrate: resolvedBitrate,
		bitrateMode: options.bitrateMode,
		...getAudioEncoderConfigExtension(options.codec)
	};
};
/**
* Represents a subjective media quality level.
* @group Encoding
* @public
*/
var Quality = class {
	/** @internal */
	constructor(factor) {
		this._factor = factor;
	}
	/** @internal */
	_toVideoBitrate(codec, width, height) {
		const pixels = width * height;
		const finalBitrate = 3e6 * Math.pow(pixels / (1920 * 1080), .95) * {
			avc: 1,
			hevc: .6,
			vp9: .6,
			av1: .4,
			vp8: 1.2
		}[codec] * this._factor;
		return Math.ceil(finalBitrate / 1e3) * 1e3;
	}
	/** @internal */
	_toAudioBitrate(codec) {
		if (PCM_AUDIO_CODECS.includes(codec) || codec === "flac") return;
		const baseBitrate = {
			aac: 128e3,
			opus: 64e3,
			mp3: 16e4,
			vorbis: 64e3,
			ac3: 384e3,
			eac3: 192e3
		}[codec];
		if (!baseBitrate) throw new Error(`Unhandled codec: ${codec}`);
		let finalBitrate = baseBitrate * this._factor;
		if (codec === "aac") finalBitrate = [
			96e3,
			128e3,
			16e4,
			192e3
		].reduce((prev, curr) => Math.abs(curr - finalBitrate) < Math.abs(prev - finalBitrate) ? curr : prev);
		else if (codec === "opus" || codec === "vorbis") finalBitrate = Math.max(6e3, finalBitrate);
		else if (codec === "mp3") finalBitrate = [
			8e3,
			16e3,
			24e3,
			32e3,
			4e4,
			48e3,
			64e3,
			8e4,
			96e3,
			112e3,
			128e3,
			16e4,
			192e3,
			224e3,
			256e3,
			32e4
		].reduce((prev, curr) => Math.abs(curr - finalBitrate) < Math.abs(prev - finalBitrate) ? curr : prev);
		return Math.round(finalBitrate / 1e3) * 1e3;
	}
};
/**
* Represents a medium media quality.
* @group Encoding
* @public
*/
var QUALITY_MEDIUM = /* @__PURE__ */ new Quality(1);
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/media-source.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
/**
* Base class for media sources. Media sources are used to add media samples to an output file.
* @group Media sources
* @public
*/
var MediaSource = class {
	constructor() {
		/** @internal */
		this._connectedTrack = null;
		/** @internal */
		this._closingPromise = null;
		/** @internal */
		this._closed = false;
		/**
		* @internal
		* A time offset in seconds that is added to all timestamps generated by this source.
		*/
		this._timestampOffset = 0;
	}
	/** @internal */
	_ensureValidAdd() {
		if (!this._connectedTrack) throw new Error("Source is not connected to an output track.");
		if (this._connectedTrack.output.state === "canceled") throw new Error("Output has been canceled.");
		if (this._connectedTrack.output.state === "finalizing" || this._connectedTrack.output.state === "finalized") throw new Error("Output has been finalized.");
		if (this._connectedTrack.output.state === "pending") throw new Error("Output has not started.");
		if (this._closed) throw new Error("Source is closed.");
	}
	/** @internal */
	async _start() {}
	/** @internal */
	async _flushAndClose(forceClose) {}
	/**
	* Closes this source. This prevents future samples from being added and signals to the output file that no further
	* samples will come in for this track. Calling `.close()` is optional but recommended after adding the
	* last sample - for improved performance and reduced memory usage.
	*/
	close() {
		if (this._closingPromise) return;
		const connectedTrack = this._connectedTrack;
		if (!connectedTrack) throw new Error("Cannot call close without connecting the source to an output track.");
		if (connectedTrack.output.state === "pending") throw new Error("Cannot call close before output has been started.");
		this._closingPromise = (async () => {
			await this._flushAndClose(false);
			this._closed = true;
			if (connectedTrack.output.state === "finalizing" || connectedTrack.output.state === "finalized") return;
			connectedTrack.output._muxer.onTrackClose(connectedTrack);
		})();
	}
	/** @internal */
	async _flushOrWaitForOngoingClose(forceClose) {
		return this._closingPromise ??= (async () => {
			await this._flushAndClose(forceClose);
			this._closed = true;
		})();
	}
};
/**
* Base class for video sources - sources for video tracks.
* @group Media sources
* @public
*/
var VideoSource = class extends MediaSource {
	/** Internal constructor. */
	constructor(codec) {
		super();
		/** @internal */
		this._connectedTrack = null;
		if (!VIDEO_CODECS.includes(codec)) throw new TypeError(`Invalid video codec '${codec}'. Must be one of: ${VIDEO_CODECS.join(", ")}.`);
		this._codec = codec;
	}
};
/**
* Base class for audio sources - sources for audio tracks.
* @group Media sources
* @public
*/
var AudioSource = class extends MediaSource {
	/** Internal constructor. */
	constructor(codec) {
		super();
		/** @internal */
		this._connectedTrack = null;
		if (!AUDIO_CODECS.includes(codec)) throw new TypeError(`Invalid audio codec '${codec}'. Must be one of: ${AUDIO_CODECS.join(", ")}.`);
		this._codec = codec;
	}
};
var AudioEncoderWrapper = class {
	constructor(source, encodingConfig) {
		this.source = source;
		this.encodingConfig = encodingConfig;
		this.ensureEncoderPromise = null;
		this.encoderInitialized = false;
		this.encoder = null;
		this.muxer = null;
		this.lastNumberOfChannels = null;
		this.lastSampleRate = null;
		this.isPcmEncoder = false;
		this.outputSampleSize = null;
		this.writeOutputValue = null;
		this.customEncoder = null;
		this.customEncoderCallSerializer = new CallSerializer();
		this.customEncoderQueueSize = 0;
		this.lastEndSampleIndex = null;
		/**
		* Encoders typically throw their errors "out of band", meaning asynchronously in some other execution context.
		* However, we want to surface these errors to the user within the normal control flow, so they don't go uncaught.
		* So, we keep track of the encoder error and throw it as soon as we get the chance.
		*/
		this.error = null;
	}
	async add(audioSample, shouldClose) {
		try {
			this.checkForEncoderError();
			this.source._ensureValidAdd();
			if (this.lastNumberOfChannels !== null && this.lastSampleRate !== null) {
				if (audioSample.numberOfChannels !== this.lastNumberOfChannels || audioSample.sampleRate !== this.lastSampleRate) throw new Error(`Audio parameters must remain constant. Expected ${this.lastNumberOfChannels} channels at ${this.lastSampleRate} Hz, got ${audioSample.numberOfChannels} channels at ${audioSample.sampleRate} Hz.`);
			} else {
				this.lastNumberOfChannels = audioSample.numberOfChannels;
				this.lastSampleRate = audioSample.sampleRate;
			}
			if (!this.encoderInitialized) {
				if (!this.ensureEncoderPromise) this.ensureEncoder(audioSample);
				if (!this.encoderInitialized) await this.ensureEncoderPromise;
			}
			assert(this.encoderInitialized);
			{
				const startSampleIndex = Math.round(audioSample.timestamp * audioSample.sampleRate);
				const endSampleIndex = Math.round((audioSample.timestamp + audioSample.duration) * audioSample.sampleRate);
				if (this.lastEndSampleIndex === null) this.lastEndSampleIndex = endSampleIndex;
				else {
					const sampleDiff = startSampleIndex - this.lastEndSampleIndex;
					if (sampleDiff >= 64) {
						const fillSample = new AudioSample({
							data: new Float32Array(sampleDiff * audioSample.numberOfChannels),
							format: "f32-planar",
							sampleRate: audioSample.sampleRate,
							numberOfChannels: audioSample.numberOfChannels,
							numberOfFrames: sampleDiff,
							timestamp: this.lastEndSampleIndex / audioSample.sampleRate
						});
						await this.add(fillSample, true);
					}
					this.lastEndSampleIndex += audioSample.numberOfFrames;
				}
			}
			if (this.customEncoder) {
				this.customEncoderQueueSize++;
				const clonedSample = audioSample.clone();
				const promise = this.customEncoderCallSerializer.call(() => this.customEncoder.encode(clonedSample)).then(() => this.customEncoderQueueSize--).catch((error) => this.error ??= error).finally(() => {
					clonedSample.close();
				});
				if (this.customEncoderQueueSize >= 4) await promise;
				await this.muxer.mutex.currentPromise;
			} else if (this.isPcmEncoder) await this.doPcmEncoding(audioSample, shouldClose);
			else {
				assert(this.encoder);
				const audioData = audioSample.toAudioData();
				this.encoder.encode(audioData);
				audioData.close();
				if (shouldClose) audioSample.close();
				if (this.encoder.encodeQueueSize >= 4) await new Promise((resolve) => this.encoder.addEventListener("dequeue", resolve, { once: true }));
				await this.muxer.mutex.currentPromise;
			}
		} finally {
			if (shouldClose) audioSample.close();
		}
	}
	async doPcmEncoding(audioSample, shouldClose) {
		assert(this.outputSampleSize);
		assert(this.writeOutputValue);
		const { numberOfChannels, numberOfFrames, sampleRate, timestamp } = audioSample;
		const CHUNK_SIZE = 2048;
		const outputs = [];
		for (let frame = 0; frame < numberOfFrames; frame += CHUNK_SIZE) {
			const frameCount = Math.min(CHUNK_SIZE, audioSample.numberOfFrames - frame);
			const outputSize = frameCount * numberOfChannels * this.outputSampleSize;
			const outputBuffer = new ArrayBuffer(outputSize);
			const outputView = new DataView(outputBuffer);
			outputs.push({
				frameCount,
				view: outputView
			});
		}
		const allocationSize = audioSample.allocationSize({
			planeIndex: 0,
			format: "f32-planar"
		});
		const floats = new Float32Array(allocationSize / Float32Array.BYTES_PER_ELEMENT);
		for (let i = 0; i < numberOfChannels; i++) {
			audioSample.copyTo(floats, {
				planeIndex: i,
				format: "f32-planar"
			});
			for (let j = 0; j < outputs.length; j++) {
				const { frameCount, view } = outputs[j];
				for (let k = 0; k < frameCount; k++) this.writeOutputValue(view, (k * numberOfChannels + i) * this.outputSampleSize, floats[j * CHUNK_SIZE + k]);
			}
		}
		if (shouldClose) audioSample.close();
		const meta = { decoderConfig: {
			codec: this.encodingConfig.codec,
			numberOfChannels,
			sampleRate
		} };
		for (let i = 0; i < outputs.length; i++) {
			const { frameCount, view } = outputs[i];
			const outputBuffer = view.buffer;
			const startFrame = i * CHUNK_SIZE;
			const packet = new EncodedPacket(new Uint8Array(outputBuffer), "key", timestamp + startFrame / sampleRate, frameCount / sampleRate);
			this.encodingConfig.onEncodedPacket?.(packet, meta);
			await this.muxer.addEncodedAudioPacket(this.source._connectedTrack, packet, meta);
		}
	}
	ensureEncoder(audioSample) {
		this.ensureEncoderPromise = (async () => {
			const { numberOfChannels, sampleRate } = audioSample;
			const encoderConfig = buildAudioEncoderConfig({
				numberOfChannels,
				sampleRate,
				...this.encodingConfig
			});
			this.encodingConfig.onEncoderConfig?.(encoderConfig);
			const MatchingCustomEncoder = customAudioEncoders.find((x) => x.supports(this.encodingConfig.codec, encoderConfig));
			if (MatchingCustomEncoder) {
				this.customEncoder = new MatchingCustomEncoder();
				this.customEncoder.codec = this.encodingConfig.codec;
				this.customEncoder.config = encoderConfig;
				this.customEncoder.onPacket = (packet, meta) => {
					if (!(packet instanceof EncodedPacket)) throw new TypeError("The first argument passed to onPacket must be an EncodedPacket.");
					if (meta !== void 0 && (!meta || typeof meta !== "object")) throw new TypeError("The second argument passed to onPacket must be an object or undefined.");
					this.encodingConfig.onEncodedPacket?.(packet, meta);
					this.muxer.addEncodedAudioPacket(this.source._connectedTrack, packet, meta).catch((error) => {
						this.error ??= error;
					});
				};
				await this.customEncoder.init();
			} else if (PCM_AUDIO_CODECS.includes(this.encodingConfig.codec)) this.initPcmEncoder();
			else {
				if (typeof AudioEncoder === "undefined") throw new Error("AudioEncoder is not supported by this browser.");
				if (!(await AudioEncoder.isConfigSupported(encoderConfig)).supported) throw new Error(`This specific encoder configuration (${encoderConfig.codec}, ${encoderConfig.bitrate} bps, ${encoderConfig.numberOfChannels} channels, ${encoderConfig.sampleRate} Hz) is not supported by this browser. Consider using another codec or changing your audio parameters.`);
				const stack = (/* @__PURE__ */ new Error("Encoding error")).stack;
				this.encoder = new AudioEncoder({
					output: (chunk, meta) => {
						if (this.encodingConfig.codec === "aac" && meta?.decoderConfig) {
							let needsDescriptionOverwrite = false;
							if (!meta.decoderConfig.description || meta.decoderConfig.description.byteLength < 2) needsDescriptionOverwrite = true;
							else needsDescriptionOverwrite = parseAacAudioSpecificConfig(toUint8Array(meta.decoderConfig.description)).objectType === 0;
							if (needsDescriptionOverwrite) {
								const objectType = Number(last(encoderConfig.codec.split(".")));
								meta.decoderConfig.description = buildAacAudioSpecificConfig({
									objectType,
									numberOfChannels: meta.decoderConfig.numberOfChannels,
									sampleRate: meta.decoderConfig.sampleRate
								});
							}
						}
						const packet = EncodedPacket.fromEncodedChunk(chunk);
						this.encodingConfig.onEncodedPacket?.(packet, meta);
						this.muxer.addEncodedAudioPacket(this.source._connectedTrack, packet, meta).catch((error) => {
							this.error ??= error;
						});
					},
					error: (error) => {
						error.stack = stack;
						this.error ??= error;
					}
				});
				this.encoder.configure(encoderConfig);
			}
			assert(this.source._connectedTrack);
			this.muxer = this.source._connectedTrack.output._muxer;
			this.encoderInitialized = true;
		})();
	}
	initPcmEncoder() {
		this.isPcmEncoder = true;
		const codec = this.encodingConfig.codec;
		const { dataType, sampleSize, littleEndian } = parsePcmCodec(codec);
		this.outputSampleSize = sampleSize;
		switch (sampleSize) {
			case 1:
				if (dataType === "unsigned") this.writeOutputValue = (view, byteOffset, value) => view.setUint8(byteOffset, clamp((value + 1) * 127.5, 0, 255));
				else if (dataType === "signed") this.writeOutputValue = (view, byteOffset, value) => {
					view.setInt8(byteOffset, clamp(Math.round(value * 128), -128, 127));
				};
				else if (dataType === "ulaw") this.writeOutputValue = (view, byteOffset, value) => {
					const int16 = clamp(Math.floor(value * 32767), -32768, 32767);
					view.setUint8(byteOffset, toUlaw(int16));
				};
				else if (dataType === "alaw") this.writeOutputValue = (view, byteOffset, value) => {
					const int16 = clamp(Math.floor(value * 32767), -32768, 32767);
					view.setUint8(byteOffset, toAlaw(int16));
				};
				else assert(false);
				break;
			case 2:
				if (dataType === "unsigned") this.writeOutputValue = (view, byteOffset, value) => view.setUint16(byteOffset, clamp((value + 1) * 32767.5, 0, 65535), littleEndian);
				else if (dataType === "signed") this.writeOutputValue = (view, byteOffset, value) => view.setInt16(byteOffset, clamp(Math.round(value * 32767), -32768, 32767), littleEndian);
				else assert(false);
				break;
			case 3:
				if (dataType === "unsigned") this.writeOutputValue = (view, byteOffset, value) => setUint24(view, byteOffset, clamp((value + 1) * 8388607.5, 0, 16777215), littleEndian);
				else if (dataType === "signed") this.writeOutputValue = (view, byteOffset, value) => setInt24(view, byteOffset, clamp(Math.round(value * 8388607), -8388608, 8388607), littleEndian);
				else assert(false);
				break;
			case 4:
				if (dataType === "unsigned") this.writeOutputValue = (view, byteOffset, value) => view.setUint32(byteOffset, clamp((value + 1) * 2147483647.5, 0, 4294967295), littleEndian);
				else if (dataType === "signed") this.writeOutputValue = (view, byteOffset, value) => view.setInt32(byteOffset, clamp(Math.round(value * 2147483647), -2147483648, 2147483647), littleEndian);
				else if (dataType === "float") this.writeOutputValue = (view, byteOffset, value) => view.setFloat32(byteOffset, value, littleEndian);
				else assert(false);
				break;
			case 8:
				if (dataType === "float") this.writeOutputValue = (view, byteOffset, value) => view.setFloat64(byteOffset, value, littleEndian);
				else assert(false);
				break;
			default:
				assertNever(sampleSize);
				assert(false);
		}
	}
	async flushAndClose(forceClose) {
		if (!forceClose) this.checkForEncoderError();
		if (this.customEncoder) {
			if (!forceClose) this.customEncoderCallSerializer.call(() => this.customEncoder.flush());
			await this.customEncoderCallSerializer.call(() => this.customEncoder.close());
		} else if (this.encoder) {
			if (!forceClose) await this.encoder.flush();
			if (this.encoder.state !== "closed") this.encoder.close();
		}
		if (!forceClose) this.checkForEncoderError();
	}
	getQueueSize() {
		if (this.customEncoder) return this.customEncoderQueueSize;
		else if (this.isPcmEncoder) return 0;
		else return this.encoder?.encodeQueueSize ?? 0;
	}
	checkForEncoderError() {
		if (this.error) throw this.error;
	}
};
/**
* Audio source that encodes the data of a
* [`MediaStreamAudioTrack`](https://developer.mozilla.org/en-US/docs/Web/API/MediaStreamTrack) and pipes it into the
* output. This is useful for capturing live or real-time audio such as microphones or audio from other media elements.
* Audio will automatically start being captured once the connected {@link Output} is started, and will keep being
* captured until the {@link Output} is finalized or this source is closed.
* @group Media sources
* @public
*/
var MediaStreamAudioTrackSource = class extends AudioSource {
	/** A promise that rejects upon any error within this source. This promise never resolves. */
	get errorPromise() {
		this._errorPromiseAccessed = true;
		return this._promiseWithResolvers.promise;
	}
	/** Whether this source is currently paused as a result of calling `.pause()`. */
	get paused() {
		return this._paused;
	}
	/**
	* Creates a new {@link MediaStreamAudioTrackSource} from a `MediaStreamAudioTrack`, which will pull audio samples
	* from the stream in real time and encode them according to {@link AudioEncodingConfig}.
	*/
	constructor(track, encodingConfig) {
		if (!(track instanceof MediaStreamTrack) || track.kind !== "audio") throw new TypeError("track must be an audio MediaStreamTrack.");
		validateAudioEncodingConfig(encodingConfig);
		super(encodingConfig.codec);
		/** @internal */
		this._abortController = null;
		/** @internal */
		this._audioContext = null;
		/** @internal */
		this._scriptProcessorNode = null;
		/** @internal */
		this._promiseWithResolvers = promiseWithResolvers();
		/** @internal */
		this._errorPromiseAccessed = false;
		/** @internal */
		this._paused = false;
		this._encoder = new AudioEncoderWrapper(this, encodingConfig);
		this._track = track;
	}
	/** @internal */
	async _start() {
		if (!this._errorPromiseAccessed) console.warn("Make sure not to ignore the `errorPromise` field on MediaStreamAudioTrackSource, so that any internal errors get bubbled up properly.");
		this._abortController = new AbortController();
		let firstAudioDataTimestamp = null;
		let errored = false;
		let lastSampleTimestamp = null;
		let pauseOffset = 0;
		const onAudioSample = (audioSample) => {
			if (errored) {
				audioSample.close();
				return;
			}
			const currentTimestamp = audioSample.timestamp;
			if (this._paused) {
				if (firstAudioDataTimestamp !== null) {
					if (lastSampleTimestamp !== null) {
						const timeDelta = currentTimestamp - lastSampleTimestamp;
						pauseOffset -= timeDelta;
					}
					lastSampleTimestamp = currentTimestamp;
				}
				audioSample.close();
				return;
			}
			if (firstAudioDataTimestamp === null) {
				firstAudioDataTimestamp = audioSample.timestamp;
				const muxer = this._connectedTrack.output._muxer;
				if (muxer.firstMediaStreamTimestamp === null) {
					muxer.firstMediaStreamTimestamp = performance.now() / 1e3;
					this._timestampOffset = -firstAudioDataTimestamp;
				} else this._timestampOffset = performance.now() / 1e3 - muxer.firstMediaStreamTimestamp - firstAudioDataTimestamp;
			}
			lastSampleTimestamp = currentTimestamp;
			if (this._encoder.getQueueSize() >= 8) {
				audioSample.close();
				return;
			}
			audioSample.setTimestamp(currentTimestamp + pauseOffset);
			this._encoder.add(audioSample, true).catch((error) => {
				errored = true;
				this._abortController?.abort();
				this._promiseWithResolvers.reject(error);
				this._audioContext?.suspend();
			});
		};
		if (typeof MediaStreamTrackProcessor !== "undefined") {
			const processor = new MediaStreamTrackProcessor({ track: this._track });
			const consumer = new WritableStream({ write: (audioData) => onAudioSample(new AudioSample(audioData)) });
			processor.readable.pipeTo(consumer, { signal: this._abortController.signal }).catch((error) => {
				if (error instanceof DOMException && error.name === "AbortError") return;
				this._promiseWithResolvers.reject(error);
			});
		} else {
			this._audioContext = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: this._track.getSettings().sampleRate });
			const sourceNode = this._audioContext.createMediaStreamSource(new MediaStream([this._track]));
			this._scriptProcessorNode = this._audioContext.createScriptProcessor(4096);
			if (this._audioContext.state === "suspended") await this._audioContext.resume();
			sourceNode.connect(this._scriptProcessorNode);
			this._scriptProcessorNode.connect(this._audioContext.destination);
			let totalDuration = 0;
			this._scriptProcessorNode.onaudioprocess = (event) => {
				const iterator = AudioSample._fromAudioBuffer(event.inputBuffer, totalDuration);
				totalDuration += event.inputBuffer.duration;
				for (const audioSample of iterator) onAudioSample(audioSample);
			};
		}
	}
	/**
	* Pauses the capture of audio data - any audio data emitted by the underlying media stream will be ignored
	* while paused. This does *not* close the underlying `MediaStreamAudioTrack`, it just ignores its output.
	*/
	pause() {
		this._paused = true;
	}
	/** Resumes the capture of audio data after being paused. */
	resume() {
		this._paused = false;
	}
	/** @internal */
	async _flushAndClose(forceClose) {
		if (this._abortController) {
			this._abortController.abort();
			this._abortController = null;
		}
		if (this._audioContext) {
			assert(this._scriptProcessorNode);
			this._scriptProcessorNode.disconnect();
			await this._audioContext.suspend();
		}
		await this._encoder.flushAndClose(forceClose);
	}
};
/**
* Base class for subtitle sources - sources for subtitle tracks.
* @group Media sources
* @public
*/
var SubtitleSource = class extends MediaSource {
	/** Internal constructor. */
	constructor(codec) {
		super();
		/** @internal */
		this._connectedTrack = null;
		if (!SUBTITLE_CODECS.includes(codec)) throw new TypeError(`Invalid subtitle codec '${codec}'. Must be one of: ${SUBTITLE_CODECS.join(", ")}.`);
		this._codec = codec;
	}
};
//#endregion
//#region ../../node_modules/.pnpm/mediabunny@1.40.1/node_modules/mediabunny/dist/modules/src/output.js
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
/**
* List of all track types.
* @group Miscellaneous
* @public
*/
var ALL_TRACK_TYPES = [
	"video",
	"audio",
	"subtitle"
];
var validateBaseTrackMetadata = (metadata) => {
	if (!metadata || typeof metadata !== "object") throw new TypeError("metadata must be an object.");
	if (metadata.languageCode !== void 0 && !isIso639Dash2LanguageCode(metadata.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
	if (metadata.name !== void 0 && typeof metadata.name !== "string") throw new TypeError("metadata.name, when provided, must be a string.");
	if (metadata.disposition !== void 0) validateTrackDisposition(metadata.disposition);
	if (metadata.maximumPacketCount !== void 0 && (!Number.isInteger(metadata.maximumPacketCount) || metadata.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
};
/**
* Main class orchestrating the creation of a new media file.
* @group Output files
* @public
*/
var Output = class {
	/**
	* Creates a new instance of {@link Output} which can then be used to create a new media file according to the
	* specified {@link OutputOptions}.
	*/
	constructor(options) {
		/** The current state of the output. */
		this.state = "pending";
		/** @internal */
		this._tracks = [];
		/** @internal */
		this._startPromise = null;
		/** @internal */
		this._cancelPromise = null;
		/** @internal */
		this._finalizePromise = null;
		/** @internal */
		this._mutex = new AsyncMutex();
		/** @internal */
		this._metadataTags = {};
		if (!options || typeof options !== "object") throw new TypeError("options must be an object.");
		if (!(options.format instanceof OutputFormat)) throw new TypeError("options.format must be an OutputFormat.");
		if (!(options.target instanceof Target)) throw new TypeError("options.target must be a Target.");
		if (options.target._output) throw new Error("Target is already used for another output.");
		options.target._output = this;
		this.format = options.format;
		this.target = options.target;
		this._writer = options.target._createWriter();
		this._muxer = options.format._createMuxer(this);
	}
	/** Adds a video track to the output with the given source. Can only be called before the output is started. */
	addVideoTrack(source, metadata = {}) {
		if (!(source instanceof VideoSource)) throw new TypeError("source must be a VideoSource.");
		validateBaseTrackMetadata(metadata);
		if (metadata.rotation !== void 0 && ![
			0,
			90,
			180,
			270
		].includes(metadata.rotation)) throw new TypeError(`Invalid video rotation: ${metadata.rotation}. Has to be 0, 90, 180 or 270.`);
		if (!this.format.supportsVideoRotationMetadata && metadata.rotation) throw new Error(`${this.format._name} does not support video rotation metadata.`);
		if (metadata.frameRate !== void 0 && (!Number.isFinite(metadata.frameRate) || metadata.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${metadata.frameRate}. Must be a positive number.`);
		this._addTrack("video", source, metadata);
	}
	/** Adds an audio track to the output with the given source. Can only be called before the output is started. */
	addAudioTrack(source, metadata = {}) {
		if (!(source instanceof AudioSource)) throw new TypeError("source must be an AudioSource.");
		validateBaseTrackMetadata(metadata);
		this._addTrack("audio", source, metadata);
	}
	/** Adds a subtitle track to the output with the given source. Can only be called before the output is started. */
	addSubtitleTrack(source, metadata = {}) {
		if (!(source instanceof SubtitleSource)) throw new TypeError("source must be a SubtitleSource.");
		validateBaseTrackMetadata(metadata);
		this._addTrack("subtitle", source, metadata);
	}
	/**
	* Sets descriptive metadata tags about the media file, such as title, author, date, or cover art. When called
	* multiple times, only the metadata from the last call will be used.
	*
	* Can only be called before the output is started.
	*/
	setMetadataTags(tags) {
		validateMetadataTags(tags);
		if (this.state !== "pending") throw new Error("Cannot set metadata tags after output has been started or canceled.");
		this._metadataTags = tags;
	}
	/** @internal */
	_addTrack(type, source, metadata) {
		if (this.state !== "pending") throw new Error("Cannot add track after output has been started or canceled.");
		if (source._connectedTrack) throw new Error("Source is already used for a track.");
		const supportedTrackCounts = this.format.getSupportedTrackCounts();
		const presentTracksOfThisType = this._tracks.reduce((count, track) => count + (track.type === type ? 1 : 0), 0);
		const maxCount = supportedTrackCounts[type].max;
		if (presentTracksOfThisType === maxCount) throw new Error(maxCount === 0 ? `${this.format._name} does not support ${type} tracks.` : `${this.format._name} does not support more than ${maxCount} ${type} track${maxCount === 1 ? "" : "s"}.`);
		const maxTotalCount = supportedTrackCounts.total.max;
		if (this._tracks.length === maxTotalCount) throw new Error(`${this.format._name} does not support more than ${maxTotalCount} tracks${maxTotalCount === 1 ? "" : "s"} in total.`);
		const track = {
			id: this._tracks.length + 1,
			output: this,
			type,
			source,
			metadata
		};
		if (track.type === "video") {
			const supportedVideoCodecs = this.format.getSupportedVideoCodecs();
			if (supportedVideoCodecs.length === 0) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(track.source._codec));
			else if (!supportedVideoCodecs.includes(track.source._codec)) throw new Error(`Codec '${track.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${supportedVideoCodecs.map((codec) => `'${codec}'`).join(", ")}.` + this.format._codecUnsupportedHint(track.source._codec));
		} else if (track.type === "audio") {
			const supportedAudioCodecs = this.format.getSupportedAudioCodecs();
			if (supportedAudioCodecs.length === 0) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(track.source._codec));
			else if (!supportedAudioCodecs.includes(track.source._codec)) throw new Error(`Codec '${track.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${supportedAudioCodecs.map((codec) => `'${codec}'`).join(", ")}.` + this.format._codecUnsupportedHint(track.source._codec));
		} else if (track.type === "subtitle") {
			const supportedSubtitleCodecs = this.format.getSupportedSubtitleCodecs();
			if (supportedSubtitleCodecs.length === 0) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(track.source._codec));
			else if (!supportedSubtitleCodecs.includes(track.source._codec)) throw new Error(`Codec '${track.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${supportedSubtitleCodecs.map((codec) => `'${codec}'`).join(", ")}.` + this.format._codecUnsupportedHint(track.source._codec));
		}
		this._tracks.push(track);
		source._connectedTrack = track;
	}
	/**
	* Starts the creation of the output file. This method should be called after all tracks have been added. Only after
	* the output has started can media samples be added to the tracks.
	*
	* @returns A promise that resolves when the output has successfully started and is ready to receive media samples.
	*/
	async start() {
		const supportedTrackCounts = this.format.getSupportedTrackCounts();
		for (const trackType of ALL_TRACK_TYPES) {
			const presentTracksOfThisType = this._tracks.reduce((count, track) => count + (track.type === trackType ? 1 : 0), 0);
			const minCount = supportedTrackCounts[trackType].min;
			if (presentTracksOfThisType < minCount) throw new Error(minCount === supportedTrackCounts[trackType].max ? `${this.format._name} requires exactly ${minCount} ${trackType} track${minCount === 1 ? "" : "s"}.` : `${this.format._name} requires at least ${minCount} ${trackType} track${minCount === 1 ? "" : "s"}.`);
		}
		const totalMinCount = supportedTrackCounts.total.min;
		if (this._tracks.length < totalMinCount) throw new Error(totalMinCount === supportedTrackCounts.total.max ? `${this.format._name} requires exactly ${totalMinCount} track${totalMinCount === 1 ? "" : "s"}.` : `${this.format._name} requires at least ${totalMinCount} track${totalMinCount === 1 ? "" : "s"}.`);
		if (this.state === "canceled") throw new Error("Output has been canceled.");
		if (this._startPromise) {
			console.warn("Output has already been started.");
			return this._startPromise;
		}
		return this._startPromise = (async () => {
			this.state = "started";
			this._writer.start();
			const release = await this._mutex.acquire();
			await this._muxer.start();
			const promises = this._tracks.map((track) => track.source._start());
			await Promise.all(promises);
			release();
		})();
	}
	/**
	* Resolves with the full MIME type of the output file, including track codecs.
	*
	* The returned promise will resolve only once the precise codec strings of all tracks are known.
	*/
	getMimeType() {
		return this._muxer.getMimeType();
	}
	/**
	* Cancels the creation of the output file, releasing internal resources like encoders and preventing further
	* samples from being added.
	*
	* @returns A promise that resolves once all internal resources have been released.
	*/
	async cancel() {
		if (this._cancelPromise) {
			console.warn("Output has already been canceled.");
			return this._cancelPromise;
		} else if (this.state === "finalizing" || this.state === "finalized") {
			console.warn("Output has already been finalized.");
			return;
		}
		return this._cancelPromise = (async () => {
			this.state = "canceled";
			const release = await this._mutex.acquire();
			const promises = this._tracks.map((x) => x.source._flushOrWaitForOngoingClose(true));
			await Promise.all(promises);
			await this._writer.close();
			release();
		})();
	}
	/**
	* Finalizes the output file. This method must be called after all media samples across all tracks have been added.
	* Once the Promise returned by this method completes, the output file is ready.
	*/
	async finalize() {
		if (this.state === "pending") throw new Error("Cannot finalize before starting.");
		if (this.state === "canceled") throw new Error("Cannot finalize after canceling.");
		if (this._finalizePromise) {
			console.warn("Output has already been finalized.");
			return this._finalizePromise;
		}
		return this._finalizePromise = (async () => {
			this.state = "finalizing";
			const release = await this._mutex.acquire();
			const promises = this._tracks.map((x) => x.source._flushOrWaitForOngoingClose(false));
			await Promise.all(promises);
			await this._muxer.finalize();
			await this._writer.flush();
			await this._writer.finalize();
			this.state = "finalized";
			release();
		})();
	}
};
//#endregion
//#region ../../packages/stage-ui/src/composables/audio/audio-recorder.ts
function getMediaStreamTrack(stream) {
	const tracks = stream.getAudioTracks();
	if (!tracks.length) throw new Error("No audio tracks found in stream");
	return tracks[0];
}
function useAudioRecorder(media) {
	const mediaRef = toRef(media);
	const recording = shallowRef();
	const mediaOutput = ref();
	const mediaFormat = ref();
	const onStopRecordHooks = ref([]);
	function onStopRecord(callback) {
		onStopRecordHooks.value.push(callback);
		return () => {
			onStopRecordHooks.value = onStopRecordHooks.value.filter((h) => h !== callback);
		};
	}
	async function startRecord() {
		await until(mediaRef).toBeTruthy();
		const track = await getMediaStreamTrack(mediaRef.value);
		mediaOutput.value = new Output({
			format: new WavOutputFormat(),
			target: new BufferTarget()
		});
		const audioSource = new MediaStreamAudioTrackSource(track, {
			codec: "pcm-f32",
			bitrate: QUALITY_MEDIUM
		});
		audioSource.errorPromise.catch(console.error);
		mediaOutput.value.addAudioTrack(audioSource);
		mediaFormat.value = await mediaOutput.value.getMimeType();
		await mediaOutput.value.start();
	}
	async function stopRecord() {
		if (!mediaOutput.value) return;
		await mediaOutput.value.finalize();
		const buffer = mediaOutput.value.target?.buffer;
		const audioBlob = buffer ? new Blob([buffer], { type: mediaFormat.value }) : void 0;
		recording.value = audioBlob;
		for (const hook of onStopRecordHooks.value) try {
			await hook(audioBlob);
		} catch (err) {
			console.error("onStopRecord hook failed:", err);
		}
		mediaOutput.value = void 0;
		return audioBlob;
	}
	return {
		startRecord,
		stopRecord,
		onStopRecord,
		recording
	};
}
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/audio-spectrum-visualizer.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$50 = {
	"h-full": "",
	flex: "",
	"items-center": "",
	"gap-1": ""
};
var AMPLIFICATION = 5;
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/audio-spectrum-visualizer.vue
var audio_spectrum_visualizer_default = /* @__PURE__ */ defineComponent({
	__name: "audio-spectrum-visualizer",
	props: {
		frequencies: {},
		barsClass: {},
		scale: { default: "logarithm" }
	},
	setup(__props) {
		const props = __props;
		function getReductionFactor(index, totalBars) {
			const minFactor = .1;
			return minFactor + (1 - minFactor) * (index / totalBars);
		}
		function getHeightBounds(totalBars) {
			const dynamicMin = 2 + 12 / Math.max(1, Math.sqrt(totalBars || 1));
			const minHeight = Math.min(18, dynamicMin);
			return {
				minHeight,
				maxHeight: Math.max(minHeight + 8, 100 - minHeight * .15)
			};
		}
		function toLogScale(normalized) {
			const logMax = Math.log1p(AMPLIFICATION);
			return logMax === 0 ? 0 : Math.log1p(Math.max(0, normalized) * AMPLIFICATION) / logMax;
		}
		function getBarHeight(frequency, index) {
			const reductionFactor = getReductionFactor(index, props.frequencies.length);
			const { minHeight, maxHeight } = getHeightBounds(props.frequencies.length);
			const normalizedFrequency = Math.min(1, Math.max(0, frequency)) * reductionFactor;
			const scaled = (props.scale === "linear" ? Math.min(1, normalizedFrequency * AMPLIFICATION) : toLogScale(normalizedFrequency)) * 100;
			return Math.min(maxHeight, Math.max(minHeight, scaled));
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$50, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.frequencies, (frequency, index) => {
				return openBlock(), createElementBlock("div", {
					key: index,
					"h-full": "",
					flex: "",
					"flex-1": "",
					"items-end": ""
				}, [createBaseVNode("div", {
					transition: "all 100 ease-in-out",
					"mx-auto": "",
					"my-0": "",
					"w-full": "",
					"rounded-full": "",
					class: normalizeClass(__props.barsClass),
					style: normalizeStyle({ height: `${getBarHeight(frequency, index)}%` })
				}, null, 6)]);
			}), 128))]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/audio-spectrum.vue
var audio_spectrum_default = /* @__PURE__ */ defineComponent({
	__name: "audio-spectrum",
	props: {
		stream: {},
		bars: { default: 32 },
		minFreq: { default: 60 },
		maxFreq: { default: 4e3 }
	},
	setup(__props) {
		const props = __props;
		const frequencies = ref(Array.from({ length: props.bars }).fill(0));
		onMounted(() => {
			handleAnalyze();
		});
		watch(() => props.stream, handleAnalyze);
		function handleAnalyze() {
			if (!props.stream) return;
			const audioContext = new (window.AudioContext || window.webkitAudioContext)();
			const source = audioContext.createMediaStreamSource(props.stream);
			const analyser = audioContext.createAnalyser();
			analyser.fftSize = 2048;
			source.connect(analyser);
			const bufferLength = analyser.frequencyBinCount;
			const dataArray = new Uint8Array(bufferLength);
			const frequencyResolution = audioContext.sampleRate / analyser.fftSize;
			const minBin = Math.floor(props.minFreq / frequencyResolution);
			const maxBin = Math.floor(props.maxFreq / frequencyResolution);
			const usableBins = maxBin - minBin;
			const binsPerBar = Math.floor(usableBins / props.bars);
			const analyze = () => {
				try {
					requestAnimationFrame(analyze);
					analyser.getByteFrequencyData(dataArray);
					const bars = Array.from({ length: props.bars }).fill(0);
					for (let i = 0; i < props.bars; i++) {
						let sum = 0;
						const startBin = minBin + i * binsPerBar;
						for (let j = 0; j < binsPerBar; j++) {
							const binIndex = startBin + j;
							if (binIndex < maxBin) sum += dataArray[binIndex];
						}
						bars[i] = sum / binsPerBar / 255;
					}
					frequencies.value = bars;
				} catch (err) {
					console.error(err);
				}
			};
			analyze();
		}
		return (_ctx, _cache) => {
			return renderSlot(_ctx.$slots, "default", { frequencies: frequencies.value });
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/level-meter.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$49 = {
	key: 0,
	class: "mb-2 flex items-center justify-between"
};
var _hoisted_2$40 = { class: "text-sm font-medium" };
var _hoisted_3$36 = { class: "text-sm text-neutral-500" };
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/level-meter.vue
var level_meter_default = /* @__PURE__ */ defineComponent({
	__name: "level-meter",
	props: {
		level: {},
		min: { default: 0 },
		max: { default: 100 },
		numBars: { default: 20 },
		label: { default: "Level" },
		unit: { default: "%" },
		height: { default: 24 },
		showHeader: {
			type: Boolean,
			default: true
		},
		animationSpeed: { default: 75 },
		colorThresholds: { default: () => [
			{
				value: 60,
				color: "bg-green-500"
			},
			{
				value: 80,
				color: "bg-yellow-500"
			},
			{
				value: 100,
				color: "bg-red-500"
			}
		] },
		formatValue: {}
	},
	setup(__props) {
		const props = __props;
		const levelBars = computed(() => {
			const normalizedLevel = Math.max(0, Math.min(100, (props.level - props.min) / (props.max - props.min) * 100));
			const activeBars = Math.floor(normalizedLevel / 100 * props.numBars);
			return Array.from({ length: props.numBars }, (_, i) => ({
				active: i < activeBars,
				level: i / props.numBars * 100
			}));
		});
		function getBarColor(_index, barLevel) {
			const thresholds = [...props.colorThresholds].sort((a, b) => a.value - b.value);
			for (const threshold of thresholds) if (barLevel <= threshold.value) return threshold.color;
			return thresholds.at(-1)?.color || "bg-green-500";
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [__props.showHeader ? (openBlock(), createElementBlock("div", _hoisted_1$49, [createBaseVNode("span", _hoisted_2$40, toDisplayString(__props.label), 1), createBaseVNode("span", _hoisted_3$36, toDisplayString(__props.formatValue ? __props.formatValue(__props.level) : `${Math.round(__props.level)}${__props.unit}`), 1)])) : createCommentVNode("", true), createBaseVNode("div", {
				class: "flex items-end gap-1 rounded bg-neutral-200/45 p-1 dark:bg-neutral-700",
				style: normalizeStyle({ height: `${__props.height}px` })
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(levelBars.value, (bar, index) => {
				return openBlock(), createElementBlock("div", {
					key: index,
					class: normalizeClass(["flex-1 rounded-sm transition-all", [bar.active ? getBarColor(index, bar.level) : "bg-neutral-200 dark:bg-neutral-600", `duration-${__props.animationSpeed}`]]),
					style: normalizeStyle({ height: bar.active ? "100%" : "20%" })
				}, null, 6);
			}), 128))], 4)]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/@proj-airi+chromatic@1.1.1/node_modules/@proj-airi/chromatic/dist/index.mjs
var toRgb = converter("rgb");
var symbolicShadeConfig = {
	50: {
		lightness: .95,
		chromaMultiplier: .3,
		mixWithWhite: .3
	},
	100: {
		lightness: .95,
		chromaMultiplier: .5,
		mixWithWhite: .8
	},
	200: {
		lightness: .9,
		chromaMultiplier: .6
	},
	300: {
		lightness: .85,
		chromaMultiplier: .75
	},
	400: {
		lightness: .74,
		chromaMultiplier: .85
	},
	500: {
		lightness: .62,
		chromaMultiplier: 1
	},
	600: {
		lightness: .54,
		chromaMultiplier: 1.15
	},
	700: {
		lightness: .49,
		chromaMultiplier: 1.1
	},
	800: {
		lightness: .42,
		chromaMultiplier: .85
	},
	900: {
		lightness: .37,
		chromaMultiplier: .7
	},
	950: {
		lightness: .29,
		chromaMultiplier: .5
	}
};
function colorToChromaticColor(color) {
	return {
		color,
		withAlpha: (alpha) => {
			const rgba = oklch(color);
			if (!rgba) throw new Error("Invalid color provided for alpha adjustment");
			return colorToChromaticColor(oklch({
				mode: "oklch",
				l: rgba.l,
				c: rgba.c,
				h: rgba.h,
				alpha
			}));
		},
		toHex: () => formatHex(color),
		toCSS: () => formatCss(color)
	};
}
function clampPercentToRatio(value) {
	return Math.min(200, Math.max(0, Number.isFinite(value) ? value : 100)) / 100;
}
function wrapHue(hue) {
	return (hue % 360 + 360) % 360;
}
function clampChannel(channel) {
	return Math.min(1, Math.max(0, channel));
}
function mixSrgbWithWhite(color, baseRatio) {
	const rgb = toRgb(color);
	if (!rgb) throw new Error("Invalid color provided for rgb conversion");
	const whiteRatio = 1 - baseRatio;
	return {
		mode: "rgb",
		r: clampChannel(rgb.r * baseRatio + whiteRatio),
		g: clampChannel(rgb.g * baseRatio + whiteRatio),
		b: clampChannel(rgb.b * baseRatio + whiteRatio),
		alpha: rgb.alpha
	};
}
/**
* Estimate the base chroma for a hue in the Chromatic palette model.
*
* @param baseHue Base hue in degrees. Typical values are `0` to `360`.
* Example: `220.25` for a blue-leaning base hue.
* @returns Base chroma scalar used before shade/brightness/saturation adjustments.
* Example output: around `0.15` to `0.22`.
*
* @example
* const c = baseChromaByHue(220.25) // ~0.15-0.16
*/
function baseChromaByHue(baseHue) {
	return .18 + Math.cos(baseHue * Math.PI / 180) * .04;
}
/**
* Build one chromatic color from hue + shade + optional symbolic adjustments.
*
* @param baseHue Base hue in degrees. Defaults to `200`.
* Example values: `30` (orange), `120` (green), `220.25` (blue).
* @param options Optional per-color controls.
* - `shade`: one of `50|100|200|300|400|500|600|700|800|900|950` (defaults to `500`)
* - `hueOffset`: hue shift in degrees (example: `60` for secondary color)
* - `brightness`: percentage where `100` is unchanged, `120` is brighter, `80` is dimmer
* - `saturation`: percentage where `100` is unchanged, `0` is grayscale-ish, `150` is more vivid
* - `alpha`: opacity from `0` to `1` (example: `0.5`)
* - `baseChroma`: optional override for computed base chroma (advanced use)
* @returns `ChromaticColor` wrapper with `.toHex()`, `.toCSS()`, and `.withAlpha()`.
*
* @example
* const accent = chromaticColorFrom(220.25, {
*   shade: 500,
*   hueOffset: 60,
*   brightness: 115,
*   saturation: 90,
*   alpha: 1,
* })
* accent.toHex()
*/
function chromaticColorFrom(baseHue = 200, options = {}) {
	const { baseChroma = baseChromaByHue(baseHue), hueOffset = 0, shade = 500, brightness = 100, saturation = 100, alpha = 1 } = options;
	const config = symbolicShadeConfig[shade];
	const color = oklch({
		mode: "oklch",
		l: Math.min(1, Math.max(0, config.lightness * clampPercentToRatio(brightness))),
		c: Math.max(0, baseChroma * config.chromaMultiplier * clampPercentToRatio(saturation)),
		h: wrapHue(baseHue + hueOffset),
		alpha
	});
	if (config.mixWithWhite != null) return colorToChromaticColor(mixSrgbWithWhite(color, config.mixWithWhite));
	return colorToChromaticColor(color);
}
/**
* Create a reusable palette object for one base hue.
*
* @param baseHue Base hue in degrees. Defaults to `200`.
* @param baseChroma Optional manual chroma override. If omitted, it is computed from `baseHue`.
* @returns `ChromaticPalette` with `shadeBy()` and `getAllShades()`.
*
* @example
* const palette = chromaticPaletteFrom(220.25)
* const primary500 = palette.shadeBy(500).toHex()
* const shifted = palette.getAllShades(60) // all shades with +60 hue offset
*/
function chromaticPaletteFrom(baseHue = 200, baseChroma) {
	const chroma = baseChroma ?? baseChromaByHue(baseHue);
	const shadeBy = (shade, alpha = 1, hueOffset = 0) => chromaticColorFrom(baseHue, {
		baseChroma: chroma,
		hueOffset,
		shade,
		alpha
	});
	return {
		baseHue,
		chroma,
		getAllShades: (hueOffset = 0, alpha = 1) => {
			const shades = {};
			for (const shadeKey of Object.keys(symbolicShadeConfig)) {
				const shade = Number.parseInt(shadeKey);
				shades[shade] = shadeBy(shade, alpha, hueOffset);
			}
			return shades;
		},
		shadeBy
	};
}
//#endregion
//#region ../../packages/stage-ui/src/constants/inject.ts
var chromaticHue = Symbol("@proj-airi/chromatic-hue");
//#endregion
//#region ../../packages/stage-ui/src/constants/theme.ts
var chromaticHueDefault = 220.44;
//#endregion
//#region ../../packages/stage-ui/src/constants/index.ts
var llmInferenceEndToken = "<|llm_inference_end|>";
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/time-series-chart.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$48 = {
	key: 0,
	class: "flex items-center justify-between"
};
var _hoisted_2$39 = { class: "text-sm font-medium" };
var _hoisted_3$35 = { class: "text-xs text-neutral-500" };
var _hoisted_4$29 = { class: "h-full w-full" };
var _hoisted_5$24 = {
	id: "below-threshold-gradient",
	x1: "0%",
	y1: "0%",
	x2: "0%",
	y2: "100%"
};
var _hoisted_6$20 = ["fill"];
var _hoisted_7$17 = [
	"y",
	"height",
	"fill"
];
var _hoisted_8$12 = [
	"y1",
	"y2",
	"stroke",
	"fill"
];
var _hoisted_9$10 = ["d", "fill"];
var _hoisted_10$8 = [
	"d",
	"stroke",
	"stroke-width"
];
var _hoisted_11$7 = {
	key: 0,
	class: "absolute left-2 top-2 flex items-center gap-1.5 border border-primary-200 rounded-md bg-primary-50 px-2 py-1 dark:border-primary-800 dark:bg-primary-900"
};
var _hoisted_12$6 = { class: "text-xs text-primary-700 font-medium dark:text-primary-300" };
var _hoisted_13$3 = {
	key: 1,
	class: "flex flex-wrap items-center justify-between text-xs text-neutral-500"
};
var _hoisted_14$1 = { class: "flex items-center gap-3" };
var _hoisted_15$1 = { class: "flex items-center gap-1 text-nowrap" };
var _hoisted_16$1 = { class: "flex items-center gap-1 text-nowrap" };
var _hoisted_17$1 = {
	key: 0,
	class: "text-nowrap"
};
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/time-series-chart.vue
var time_series_chart_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "time-series-chart",
	props: {
		history: {},
		currentValue: {},
		threshold: { default: null },
		isActive: { type: Boolean },
		title: { default: "Time Series" },
		colorsHue: {},
		lineColor: {},
		thresholdColor: {},
		activeColor: {},
		inactiveColor: {},
		subtitle: { default: "Recent data" },
		activeLabel: { default: "Active" },
		activeLegendLabel: { default: "Active state" },
		inactiveLegendLabel: { default: "Inactive state" },
		thresholdLabel: { default: "Threshold" },
		height: { default: 80 },
		lineWidth: { default: 1.5 },
		chartHeight: {},
		minDataPoints: { default: 5 },
		precision: { default: 0 },
		unit: { default: "%" },
		showHeader: {
			type: Boolean,
			default: true
		},
		showThreshold: {
			type: Boolean,
			default: true
		},
		showArea: {
			type: Boolean,
			default: true
		},
		showThresholdAreas: {
			type: Boolean,
			default: true
		},
		showCurrentValue: {
			type: Boolean,
			default: true
		},
		showActiveIndicator: {
			type: Boolean,
			default: true
		},
		showLegend: {
			type: Boolean,
			default: true
		},
		formatValue: {},
		formatThreshold: {}
	},
	setup(__props) {
		const props = __props;
		const chartHeight = computed(() => props.height);
		const timeSeriesChartRef = ref();
		const chromaticHue$1 = inject(chromaticHue, chromaticHueDefault);
		const chromaticHueOrDefault = toRef(() => props.colorsHue || chromaticHue$1 || 220.44);
		const chromaticShades = computed(() => chromaticPaletteFrom(chromaticHueOrDefault.value));
		const timeSeriesChartContainerBounding = useElementBounding(timeSeriesChartRef, { windowResize: true });
		const throttledWidth = ref(0);
		watch(() => timeSeriesChartContainerBounding.width.value, useThrottleFn(() => {
			throttledWidth.value = Math.max(0, Math.floor(timeSeriesChartContainerBounding.width.value || 0));
		}, 100, true, true), { immediate: true });
		watch([chromaticHueOrDefault, timeSeriesChartRef], () => {
			if (timeSeriesChartRef.value) timeSeriesChartRef.value.style.setProperty("--chromatic-hue", chromaticHueOrDefault.value.toString());
		}, { immediate: true });
		const lineColorProps = toRef(() => props.lineColor);
		const lineColor = computed(() => {
			if (!lineColorProps.value) return chromaticShades.value.shadeBy(500).toHex();
			return lineColorProps.value;
		});
		const thresholdColorProps = toRef(() => props.thresholdColor);
		const thresholdColor = computed(() => {
			if (!thresholdColorProps.value) {
				const color = chromaticShades.value.shadeBy(500).withAlpha(.1).color;
				return `oklch(${color.l} ${color.c} ${color.h} / ${color.alpha})`;
			}
			return thresholdColorProps.value;
		});
		const activeColorProps = toRef(() => props.activeColor);
		const activeColor = computed(() => {
			if (!activeColorProps.value) return chromaticShades.value.shadeBy(600).toHex();
			return activeColorProps.value;
		});
		const inactiveColorProps = toRef(() => props.inactiveColor);
		const inactiveColor = computed(() => {
			if (!inactiveColorProps.value) return chromaticShades.value.shadeBy(400).toHex();
			return inactiveColorProps.value;
		});
		const componentId = Math.random().toString(36).substring(2, 9);
		const gridPatternId = `grid-${componentId}`;
		const areaGradientId = `area-gradient-${componentId}`;
		const thresholdGradientId = `threshold-gradient-${componentId}`;
		const normalizedThreshold = computed(() => props.threshold !== null ? Math.max(0, Math.min(1, props.threshold)) : 0);
		const thresholdLineY = computed(() => {
			if (props.threshold === null) return 0;
			return chartHeight.value - normalizedThreshold.value * chartHeight.value;
		});
		const chartWidth = computed(() => throttledWidth.value);
		function downsampleSeries(values, maxPoints) {
			if (values.length <= maxPoints || maxPoints < 2) return values;
			const result = [];
			const bucketSize = (values.length - 1) / (maxPoints - 1);
			for (let i = 0; i < maxPoints; i++) {
				const start = Math.floor(i * bucketSize);
				const end = Math.min(values.length, Math.floor((i + 1) * bucketSize));
				if (end <= start) {
					result.push(values[start]);
					continue;
				}
				let sum = 0;
				for (let j = start; j < end; j++) sum += values[j];
				result.push(sum / (end - start));
			}
			result[result.length - 1] = values.at(-1);
			return result;
		}
		const downsampledHistory = computed(() => {
			const targetPoints = Math.max(props.minDataPoints, Math.min(400, chartWidth.value));
			return downsampleSeries(props.history, targetPoints);
		});
		const smoothPath = computed(() => {
			const history = downsampledHistory.value;
			if (history.length < 2 || chartWidth.value === 0) return "";
			const width = chartWidth.value;
			const height = chartHeight.value;
			let path = `M0,${height - history[0] * height}`;
			for (let i = 1; i < history.length; i++) {
				const x = i / (history.length - 1) * width;
				const y = height - history[i] * height;
				if (i === 1) path += ` Q${x / 2},${height - history[0] * height} ${x},${y}`;
				else {
					const cpX = ((i - 1) / (history.length - 1) * width + x) / 2;
					const prevY = height - history[i - 1] * height;
					path += ` Q${cpX},${prevY} ${x},${y}`;
				}
			}
			return path;
		});
		const dataAreaPath = computed(() => {
			const history = downsampledHistory.value;
			if (history.length < 2 || chartWidth.value === 0) return "";
			const width = chartWidth.value;
			const height = chartHeight.value;
			let path = `M0,${height} L0,${height - history[0] * height}`;
			for (let i = 1; i < history.length; i++) {
				const x = i / (history.length - 1) * width;
				const y = height - history[i] * height;
				if (i === 1) path += ` Q${x / 2},${height - history[0] * height} ${x},${y}`;
				else {
					const cpX = ((i - 1) / (history.length - 1) * width + x) / 2;
					const prevY = height - history[i - 1] * height;
					path += ` Q${cpX},${prevY} ${x},${y}`;
				}
			}
			path += ` L${width},${height} Z`;
			return path;
		});
		return (_ctx, _cache) => {
			return __props.history.length > __props.minDataPoints ? (openBlock(), createElementBlock("div", {
				key: 0,
				ref_key: "timeSeriesChartRef",
				ref: timeSeriesChartRef,
				class: "time-series-chart space-y-3"
			}, [
				__props.showHeader ? (openBlock(), createElementBlock("div", _hoisted_1$48, [createBaseVNode("div", _hoisted_2$39, toDisplayString(__props.title), 1), createBaseVNode("div", _hoisted_3$35, toDisplayString(__props.subtitle), 1)])) : createCommentVNode("", true),
				createBaseVNode("div", {
					class: "relative overflow-hidden border border-neutral-200 rounded-lg from-neutral-50 to-neutral-100 bg-gradient-to-b dark:border-neutral-800 dark:from-neutral-800 dark:to-neutral-900",
					style: normalizeStyle({ height: `${chartHeight.value}px` })
				}, [
					(openBlock(), createElementBlock("svg", _hoisted_4$29, [
						createBaseVNode("defs", null, [
							createBaseVNode("pattern", {
								id: gridPatternId,
								width: "20",
								height: "10",
								patternUnits: "userSpaceOnUse"
							}, [..._cache[0] || (_cache[0] = [createBaseVNode("path", {
								d: "M 20 0 L 0 0 0 10",
								fill: "none",
								stroke: "rgb(156 163 175 / 0.1)",
								"stroke-width": "0.5"
							}, null, -1)])]),
							createBaseVNode("linearGradient", {
								id: areaGradientId,
								x1: "0%",
								y1: "0%",
								x2: "0%",
								y2: "100%"
							}, [
								createBaseVNode("stop", {
									offset: "0%",
									style: normalizeStyle(`stop-color:${lineColor.value};stop-opacity:0.3`)
								}, null, 4),
								createBaseVNode("stop", {
									offset: "50%",
									style: normalizeStyle(`stop-color:${lineColor.value};stop-opacity:0.15`)
								}, null, 4),
								createBaseVNode("stop", {
									offset: "100%",
									style: normalizeStyle(`stop-color:${lineColor.value};stop-opacity:0.05`)
								}, null, 4)
							]),
							createBaseVNode("linearGradient", {
								id: thresholdGradientId,
								x1: "0%",
								y1: "0%",
								x2: "0%",
								y2: "100%"
							}, [
								createBaseVNode("stop", {
									offset: "0%",
									style: normalizeStyle(`stop-color:${activeColor.value};stop-opacity:0.3`)
								}, null, 4),
								createBaseVNode("stop", {
									offset: "50%",
									style: normalizeStyle(`stop-color:${activeColor.value};stop-opacity:0.15`)
								}, null, 4),
								createBaseVNode("stop", {
									offset: "100%",
									style: normalizeStyle(`stop-color:${activeColor.value};stop-opacity:0.05`)
								}, null, 4)
							]),
							createBaseVNode("linearGradient", _hoisted_5$24, [
								createBaseVNode("stop", {
									offset: "0%",
									style: normalizeStyle(`stop-color:${thresholdColor.value};stop-opacity:0.2`)
								}, null, 4),
								createBaseVNode("stop", {
									offset: "50%",
									style: normalizeStyle(`stop-color:${thresholdColor.value};stop-opacity:0.1`)
								}, null, 4),
								createBaseVNode("stop", {
									offset: "100%",
									style: normalizeStyle(`stop-color:${thresholdColor.value};stop-opacity:0.05`)
								}, null, 4)
							])
						]),
						createBaseVNode("rect", {
							width: "100%",
							height: "100%",
							fill: `url(#${gridPatternId})`
						}, null, 8, _hoisted_6$20),
						__props.showThreshold && __props.threshold !== null ? (openBlock(), createElementBlock("rect", {
							key: 0,
							x: "0",
							y: thresholdLineY.value,
							width: "100%",
							height: chartHeight.value - thresholdLineY.value,
							fill: thresholdColor.value
						}, null, 8, _hoisted_7$17)) : createCommentVNode("", true),
						__props.showThreshold && __props.threshold !== null ? (openBlock(), createElementBlock("line", {
							key: 1,
							x1: "0",
							y1: thresholdLineY.value,
							x2: "100%",
							y2: thresholdLineY.value,
							stroke: thresholdColor.value,
							"stroke-width": "1.5",
							"stroke-dasharray": "4,4",
							fill: thresholdColor.value
						}, null, 8, _hoisted_8$12)) : createCommentVNode("", true),
						dataAreaPath.value && __props.showArea ? (openBlock(), createElementBlock("path", {
							key: 2,
							d: dataAreaPath.value,
							fill: `url(#${areaGradientId})`
						}, null, 8, _hoisted_9$10)) : createCommentVNode("", true),
						smoothPath.value ? (openBlock(), createElementBlock("path", {
							key: 3,
							d: smoothPath.value,
							fill: "none",
							stroke: lineColor.value,
							"stroke-width": __props.lineWidth,
							"stroke-linecap": "round",
							"stroke-linejoin": "round",
							class: "drop-shadow-sm"
						}, null, 8, _hoisted_10$8)) : createCommentVNode("", true)
					])),
					__props.showCurrentValue ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(["absolute right-2 top-2 border border-neutral-200 rounded-md bg-white px-2 py-1 shadow-sm transition-all duration-200 dark:border-neutral-700 dark:bg-neutral-800", __props.isActive ? `bg-primary-50 dark:bg-primary-900 border-primary-200 dark:border-primary-800` : ""])
					}, [createBaseVNode("div", { class: normalizeClass(["text-xs font-medium", __props.isActive ? "text-primary-700 dark:text-primary-300" : "text-neutral-600 dark:text-neutral-400"]) }, toDisplayString(__props.formatValue ? __props.formatValue(__props.currentValue) : `${(__props.currentValue * 100).toFixed(__props.precision)}${__props.unit}`), 3)], 2)) : createCommentVNode("", true),
					createVNode(Transition, { name: "fade" }, {
						default: withCtx(() => [__props.isActive && __props.showActiveIndicator ? (openBlock(), createElementBlock("div", _hoisted_11$7, [_cache[1] || (_cache[1] = createBaseVNode("div", { class: "h-1.5 w-1.5 animate-pulse rounded-full bg-primary-500" }, null, -1)), createBaseVNode("span", _hoisted_12$6, toDisplayString(__props.activeLabel), 1)])) : createCommentVNode("", true)]),
						_: 1
					})
				], 4),
				__props.showLegend ? (openBlock(), createElementBlock("div", _hoisted_13$3, [createBaseVNode("div", _hoisted_14$1, [createBaseVNode("span", _hoisted_15$1, [createBaseVNode("div", {
					class: "h-2 w-2 rounded-full",
					style: normalizeStyle({ backgroundColor: activeColor.value })
				}, null, 4), createTextVNode(" " + toDisplayString(__props.activeLegendLabel), 1)]), createBaseVNode("span", _hoisted_16$1, [createBaseVNode("div", {
					class: "h-2 w-2 rounded-full",
					style: normalizeStyle({ backgroundColor: inactiveColor.value })
				}, null, 4), createTextVNode(" " + toDisplayString(__props.inactiveLegendLabel), 1)])]), __props.threshold !== null ? (openBlock(), createElementBlock("span", _hoisted_17$1, toDisplayString(__props.thresholdLabel) + ": " + toDisplayString(__props.formatThreshold ? __props.formatThreshold(__props.threshold) : `${(__props.threshold * 100).toFixed(0)}%`), 1)) : createCommentVNode("", true)])) : createCommentVNode("", true)
			], 512)) : createCommentVNode("", true);
		};
	}
}), [["__scopeId", "data-v-8a0d5597"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/processing-meter.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$47 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4",
	"rounded-2xl",
	"bg-white/70",
	"p-4",
	"shadow-sm",
	"dark:bg-neutral-900/50"
]) };
var _hoisted_2$38 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between"
]) };
var _hoisted_3$34 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-1"
]) };
var _hoisted_4$28 = { class: /* @__PURE__ */ normalizeClass([
	"text-xs",
	"uppercase",
	"tracking-wide",
	"text-neutral-400"
]) };
var _hoisted_5$23 = { class: /* @__PURE__ */ normalizeClass([
	"text-base",
	"font-semibold",
	"text-neutral-700",
	"dark:text-neutral-200"
]) };
var _hoisted_6$19 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_7$16 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"gap-4",
	"md:grid-cols-2"
]) };
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/processing-meter.vue
var processing_meter_default = /* @__PURE__ */ defineComponent({
	__name: "processing-meter",
	props: {
		title: { default: "Processing" },
		processingHistory: {},
		processingValue: { default: null },
		processingUnit: { default: "ms" },
		processingLabel: { default: "Inference latency" },
		processingMax: { default: 0 },
		rateValue: { default: 0 },
		rateMax: { default: 60 },
		rateLabel: { default: "Context updates" },
		rateUnit: { default: "/min" },
		secondaryRateValue: { default: void 0 },
		secondaryRateMax: { default: 60 },
		secondaryRateLabel: { default: "Capture rate" },
		secondaryRateUnit: { default: "/min" }
	},
	setup(__props) {
		const props = __props;
		const resolvedProcessingMax = computed(() => {
			const historyMax = props.processingHistory.length > 0 ? Math.max(...props.processingHistory) : 0;
			return Math.max(1, props.processingMax || 0, historyMax);
		});
		const processingValueResolved = computed(() => {
			if (props.processingValue !== null && props.processingValue !== void 0) return props.processingValue;
			return props.processingHistory.at(-1) ?? 0;
		});
		const normalizedProcessingHistory = computed(() => {
			const maxValue = resolvedProcessingMax.value;
			return props.processingHistory.map((value) => Math.min(1, value / maxValue));
		});
		const normalizedProcessingValue = computed(() => {
			return Math.min(1, processingValueResolved.value / resolvedProcessingMax.value);
		});
		const formattedProcessingValue = computed(() => {
			return `${processingValueResolved.value.toFixed(0)}${props.processingUnit}`;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$47, [
				createBaseVNode("div", _hoisted_2$38, [createBaseVNode("div", _hoisted_3$34, [createBaseVNode("div", _hoisted_4$28, toDisplayString(__props.title), 1), createBaseVNode("div", _hoisted_5$23, toDisplayString(__props.processingLabel), 1)]), createBaseVNode("div", _hoisted_6$19, toDisplayString(formattedProcessingValue.value), 1)]),
				createVNode(time_series_chart_default, {
					"is-active": false,
					history: normalizedProcessingHistory.value,
					"current-value": normalizedProcessingValue.value,
					"show-legend": false,
					"show-header": false,
					"show-area": true,
					"show-active-indicator": false,
					"show-current-value": false,
					height: 72,
					precision: 0,
					unit: __props.processingUnit
				}, null, 8, [
					"history",
					"current-value",
					"unit"
				]),
				createBaseVNode("div", _hoisted_7$16, [createVNode(level_meter_default, {
					level: __props.rateValue,
					min: 0,
					max: __props.rateMax,
					label: __props.rateLabel,
					unit: __props.rateUnit
				}, null, 8, [
					"level",
					"max",
					"label",
					"unit"
				]), __props.secondaryRateValue !== void 0 ? (openBlock(), createBlock(level_meter_default, {
					key: 0,
					level: __props.secondaryRateValue,
					min: 0,
					max: __props.secondaryRateMax,
					label: __props.secondaryRateLabel,
					unit: __props.secondaryRateUnit
				}, null, 8, [
					"level",
					"max",
					"label",
					"unit"
				])) : createCommentVNode("", true)])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/graphics/volumed.vue
var volumed_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "volumed",
	props: {
		perspective: {},
		transform: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: "volumed",
				style: normalizeStyle({
					perspective: `${__props.perspective}px`,
					transform: __props.transform
				})
			}, [renderSlot(_ctx.$slots, "default", {}, void 0, true)], 4);
		};
	}
}), [["__scopeId", "data-v-70763134"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/physics/cursor-momentum.vue
var cursor_momentum_default = /* @__PURE__ */ defineComponent({
	__name: "cursor-momentum",
	props: {
		baseSpeed: { default: .1 },
		friction: { default: .95 },
		momentumFactor: { default: .005 }
	},
	setup(__props, { expose: __expose }) {
		const props = __props;
		const momentum = ref(1);
		const currentValue = ref(0);
		let lastTimestamp = 0;
		const FRICTION = toRef(() => props.friction);
		const BASE_SPEED = toRef(() => props.baseSpeed);
		const MOMENTUM_FACTOR = toRef(() => props.momentumFactor);
		function updateMomentum(timestamp) {
			if (!lastTimestamp) lastTimestamp = timestamp;
			const deltaTime = timestamp - lastTimestamp;
			lastTimestamp = timestamp;
			momentum.value = BASE_SPEED.value + (momentum.value - BASE_SPEED.value) * FRICTION.value;
			currentValue.value += momentum.value * deltaTime;
			requestAnimationFrame(updateMomentum);
		}
		function handleMouseMove(event) {
			const speed = Math.sqrt(event.movementX ** 2 + event.movementY ** 2);
			momentum.value += speed * MOMENTUM_FACTOR.value;
		}
		onMounted(() => {
			window.addEventListener("mousemove", handleMouseMove);
			requestAnimationFrame(updateMomentum);
		});
		onUnmounted(() => {
			window.removeEventListener("mousemove", handleMouseMove);
		});
		__expose({
			momentum,
			currentValue
		});
		return (_ctx, _cache) => {
			return renderSlot(_ctx.$slots, "default", {
				momentum: momentum.value,
				currentValue: currentValue.value
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/test-dummy-marker-flat.vue
var test_dummy_marker_flat_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "test-dummy-marker-flat",
	props: { size: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: "test-dummy-flat",
				style: normalizeStyle({
					width: `${__props.size}px`,
					height: `${__props.size}px`
				})
			}, [..._cache[0] || (_cache[0] = [createBaseVNode("div", { class: "marker" }, null, -1)])], 4);
		};
	}
}), [["__scopeId", "data-v-b87a5ada"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/test-dummy-marker.vue
var test_dummy_marker_default = /* @__PURE__ */ defineComponent({
	__name: "test-dummy-marker",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(cursor_momentum_default, {
				"base-speed": .1,
				friction: .95,
				"momentum-factor": 5e-4
			}, {
				default: withCtx(({ currentValue }) => [createVNode(volumed_default, {
					perspective: 800,
					transform: "rotateX(45deg) translateY(3px)"
				}, {
					default: withCtx(() => [createVNode(test_dummy_marker_flat_default, {
						size: 24,
						style: normalizeStyle({ transform: `rotate(${currentValue}deg)` })
					}, null, 8, ["style"])]),
					_: 2
				}, 1024)]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/threshold-meter.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$46 = {
	key: 0,
	class: "mb-2 flex items-center justify-between"
};
var _hoisted_2$37 = { class: "text-sm font-medium" };
var _hoisted_3$33 = { class: "text-sm text-neutral-500" };
var _hoisted_4$27 = {
	key: 1,
	class: "mt-1 flex gap-3 text-xs text-neutral-500"
};
var _hoisted_5$22 = { class: "flex items-center gap-1" };
var _hoisted_6$18 = { class: "flex items-center gap-1" };
var _hoisted_7$15 = { class: "flex items-center gap-1" };
//#endregion
//#region ../../packages/stage-ui/src/components/gadgets/threshold-meter.vue
var threshold_meter_default = /* @__PURE__ */ defineComponent({
	__name: "threshold-meter",
	props: {
		value: {},
		threshold: {},
		min: { default: 0 },
		max: { default: 1 },
		numBars: { default: 20 },
		label: { default: "Value" },
		unit: { default: "%" },
		precision: { default: 1 },
		height: { default: 24 },
		showHeader: {
			type: Boolean,
			default: true
		},
		showLegend: {
			type: Boolean,
			default: true
		},
		animationSpeed: { default: 100 },
		belowThresholdClass: { default: "bg-primary-300 dark:bg-primary-600" },
		aboveThresholdClass: { default: "bg-green-500" },
		thresholdBarClass: { default: "bg-white dark:bg-neutral-800" },
		inactiveBarClass: { default: "bg-neutral-300 dark:bg-neutral-600" },
		belowLabel: { default: "Below" },
		aboveLabel: { default: "Above" },
		thresholdLabel: { default: "Threshold" },
		formatValue: {}
	},
	setup(__props) {
		const props = __props;
		const thresholdBars = computed(() => {
			const normalizedValue = Math.max(0, Math.min(1, (props.value - props.min) / (props.max - props.min)));
			const normalizedThreshold = Math.max(0, Math.min(1, (props.threshold - props.min) / (props.max - props.min)));
			const activeBars = Math.floor(normalizedValue * props.numBars);
			const thresholdBar = Math.floor(normalizedThreshold * props.numBars);
			return Array.from({ length: props.numBars }, (_, i) => ({
				active: i < activeBars,
				isThreshold: i === thresholdBar,
				isAboveThreshold: i < activeBars && i >= thresholdBar,
				isBelowThreshold: i < activeBars && i < thresholdBar
			}));
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [
				__props.showHeader ? (openBlock(), createElementBlock("div", _hoisted_1$46, [createBaseVNode("span", _hoisted_2$37, toDisplayString(__props.label), 1), createBaseVNode("span", _hoisted_3$33, toDisplayString(__props.formatValue ? __props.formatValue(__props.value) : `${(__props.value * 100).toFixed(__props.precision)}${__props.unit}`), 1)])) : createCommentVNode("", true),
				createBaseVNode("div", {
					class: "flex items-end gap-1 rounded bg-neutral-200/45 p-1 p-1 dark:bg-neutral-700",
					style: normalizeStyle({ height: `${__props.height}px` })
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(thresholdBars.value, (bar, index) => {
					return openBlock(), createElementBlock("div", {
						key: `threshold-${index}`,
						class: normalizeClass(["flex-1 rounded-sm transition-all", [bar.isThreshold ? __props.thresholdBarClass : bar.isAboveThreshold ? __props.aboveThresholdClass : bar.isBelowThreshold ? __props.belowThresholdClass : __props.inactiveBarClass, `duration-${__props.animationSpeed}`]]),
						style: normalizeStyle({ height: bar.active || bar.isThreshold ? "100%" : "20%" })
					}, null, 6);
				}), 128))], 4),
				__props.showLegend ? (openBlock(), createElementBlock("div", _hoisted_4$27, [
					createBaseVNode("span", _hoisted_5$22, [createBaseVNode("div", { class: normalizeClass(`inline-block h-0.5lh w-1lh rounded-full ${__props.belowThresholdClass}`) }, null, 2), createTextVNode(" " + toDisplayString(__props.belowLabel), 1)]),
					createBaseVNode("span", _hoisted_6$18, [createBaseVNode("div", { class: normalizeClass(`inline-block h-0.5lh w-1lh rounded-full border border-neutral-400 ${__props.thresholdBarClass}`) }, null, 2), createTextVNode(" " + toDisplayString(__props.thresholdLabel), 1)]),
					createBaseVNode("span", _hoisted_7$15, [createBaseVNode("div", { class: normalizeClass(`inline-block h-0.5lh w-1lh rounded-full ${__props.aboveThresholdClass}`) }, null, 2), createTextVNode(" " + toDisplayString(__props.aboveLabel), 1)])
				])) : createCommentVNode("", true)
			]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/dompurify@3.4.0/node_modules/dompurify/dist/purify.es.mjs
/*! @license DOMPurify 3.4.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.4.0/LICENSE */
var { entries, setPrototypeOf, isFrozen, getPrototypeOf, getOwnPropertyDescriptor } = Object;
var { freeze, seal, create } = Object;
var { apply, construct } = typeof Reflect !== "undefined" && Reflect;
if (!freeze) freeze = function freeze(x) {
	return x;
};
if (!seal) seal = function seal(x) {
	return x;
};
if (!apply) apply = function apply(func, thisArg) {
	for (var _len = arguments.length, args = new Array(_len > 2 ? _len - 2 : 0), _key = 2; _key < _len; _key++) args[_key - 2] = arguments[_key];
	return func.apply(thisArg, args);
};
if (!construct) construct = function construct(Func) {
	for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) args[_key2 - 1] = arguments[_key2];
	return new Func(...args);
};
var arrayForEach = unapply(Array.prototype.forEach);
var arrayLastIndexOf = unapply(Array.prototype.lastIndexOf);
var arrayPop = unapply(Array.prototype.pop);
var arrayPush = unapply(Array.prototype.push);
var arraySplice = unapply(Array.prototype.splice);
var stringToLowerCase = unapply(String.prototype.toLowerCase);
var stringToString = unapply(String.prototype.toString);
var stringMatch = unapply(String.prototype.match);
var stringReplace = unapply(String.prototype.replace);
var stringIndexOf = unapply(String.prototype.indexOf);
var stringTrim = unapply(String.prototype.trim);
var objectHasOwnProperty = unapply(Object.prototype.hasOwnProperty);
var regExpTest = unapply(RegExp.prototype.test);
var typeErrorCreate = unconstruct(TypeError);
/**
* Creates a new function that calls the given function with a specified thisArg and arguments.
*
* @param func - The function to be wrapped and called.
* @returns A new function that calls the given function with a specified thisArg and arguments.
*/
function unapply(func) {
	return function(thisArg) {
		if (thisArg instanceof RegExp) thisArg.lastIndex = 0;
		for (var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) args[_key3 - 1] = arguments[_key3];
		return apply(func, thisArg, args);
	};
}
/**
* Creates a new function that constructs an instance of the given constructor function with the provided arguments.
*
* @param func - The constructor function to be wrapped and called.
* @returns A new function that constructs an instance of the given constructor function with the provided arguments.
*/
function unconstruct(Func) {
	return function() {
		for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) args[_key4] = arguments[_key4];
		return construct(Func, args);
	};
}
/**
* Add properties to a lookup table
*
* @param set - The set to which elements will be added.
* @param array - The array containing elements to be added to the set.
* @param transformCaseFunc - An optional function to transform the case of each element before adding to the set.
* @returns The modified set with added elements.
*/
function addToSet(set, array) {
	let transformCaseFunc = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : stringToLowerCase;
	if (setPrototypeOf) setPrototypeOf(set, null);
	let l = array.length;
	while (l--) {
		let element = array[l];
		if (typeof element === "string") {
			const lcElement = transformCaseFunc(element);
			if (lcElement !== element) {
				if (!isFrozen(array)) array[l] = lcElement;
				element = lcElement;
			}
		}
		set[element] = true;
	}
	return set;
}
/**
* Clean up an array to harden against CSPP
*
* @param array - The array to be cleaned.
* @returns The cleaned version of the array
*/
function cleanArray(array) {
	for (let index = 0; index < array.length; index++) if (!objectHasOwnProperty(array, index)) array[index] = null;
	return array;
}
/**
* Shallow clone an object
*
* @param object - The object to be cloned.
* @returns A new object that copies the original.
*/
function clone(object) {
	const newObject = create(null);
	for (const [property, value] of entries(object)) if (objectHasOwnProperty(object, property)) if (Array.isArray(value)) newObject[property] = cleanArray(value);
	else if (value && typeof value === "object" && value.constructor === Object) newObject[property] = clone(value);
	else newObject[property] = value;
	return newObject;
}
/**
* This method automatically checks if the prop is function or getter and behaves accordingly.
*
* @param object - The object to look up the getter function in its prototype chain.
* @param prop - The property name for which to find the getter function.
* @returns The getter function found in the prototype chain or a fallback function.
*/
function lookupGetter(object, prop) {
	while (object !== null) {
		const desc = getOwnPropertyDescriptor(object, prop);
		if (desc) {
			if (desc.get) return unapply(desc.get);
			if (typeof desc.value === "function") return unapply(desc.value);
		}
		object = getPrototypeOf(object);
	}
	function fallbackValue() {
		return null;
	}
	return fallbackValue;
}
var html$1 = freeze([
	"a",
	"abbr",
	"acronym",
	"address",
	"area",
	"article",
	"aside",
	"audio",
	"b",
	"bdi",
	"bdo",
	"big",
	"blink",
	"blockquote",
	"body",
	"br",
	"button",
	"canvas",
	"caption",
	"center",
	"cite",
	"code",
	"col",
	"colgroup",
	"content",
	"data",
	"datalist",
	"dd",
	"decorator",
	"del",
	"details",
	"dfn",
	"dialog",
	"dir",
	"div",
	"dl",
	"dt",
	"element",
	"em",
	"fieldset",
	"figcaption",
	"figure",
	"font",
	"footer",
	"form",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"head",
	"header",
	"hgroup",
	"hr",
	"html",
	"i",
	"img",
	"input",
	"ins",
	"kbd",
	"label",
	"legend",
	"li",
	"main",
	"map",
	"mark",
	"marquee",
	"menu",
	"menuitem",
	"meter",
	"nav",
	"nobr",
	"ol",
	"optgroup",
	"option",
	"output",
	"p",
	"picture",
	"pre",
	"progress",
	"q",
	"rp",
	"rt",
	"ruby",
	"s",
	"samp",
	"search",
	"section",
	"select",
	"shadow",
	"slot",
	"small",
	"source",
	"spacer",
	"span",
	"strike",
	"strong",
	"style",
	"sub",
	"summary",
	"sup",
	"table",
	"tbody",
	"td",
	"template",
	"textarea",
	"tfoot",
	"th",
	"thead",
	"time",
	"tr",
	"track",
	"tt",
	"u",
	"ul",
	"var",
	"video",
	"wbr"
]);
var svg$1 = freeze([
	"svg",
	"a",
	"altglyph",
	"altglyphdef",
	"altglyphitem",
	"animatecolor",
	"animatemotion",
	"animatetransform",
	"circle",
	"clippath",
	"defs",
	"desc",
	"ellipse",
	"enterkeyhint",
	"exportparts",
	"filter",
	"font",
	"g",
	"glyph",
	"glyphref",
	"hkern",
	"image",
	"inputmode",
	"line",
	"lineargradient",
	"marker",
	"mask",
	"metadata",
	"mpath",
	"part",
	"path",
	"pattern",
	"polygon",
	"polyline",
	"radialgradient",
	"rect",
	"stop",
	"style",
	"switch",
	"symbol",
	"text",
	"textpath",
	"title",
	"tref",
	"tspan",
	"view",
	"vkern"
]);
var svgFilters = freeze([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]);
var svgDisallowed = freeze([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]);
var mathMl$1 = freeze([
	"math",
	"menclose",
	"merror",
	"mfenced",
	"mfrac",
	"mglyph",
	"mi",
	"mlabeledtr",
	"mmultiscripts",
	"mn",
	"mo",
	"mover",
	"mpadded",
	"mphantom",
	"mroot",
	"mrow",
	"ms",
	"mspace",
	"msqrt",
	"mstyle",
	"msub",
	"msup",
	"msubsup",
	"mtable",
	"mtd",
	"mtext",
	"mtr",
	"munder",
	"munderover",
	"mprescripts"
]);
var mathMlDisallowed = freeze([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]);
var text = freeze(["#text"]);
var html = freeze([
	"accept",
	"action",
	"align",
	"alt",
	"autocapitalize",
	"autocomplete",
	"autopictureinpicture",
	"autoplay",
	"background",
	"bgcolor",
	"border",
	"capture",
	"cellpadding",
	"cellspacing",
	"checked",
	"cite",
	"class",
	"clear",
	"color",
	"cols",
	"colspan",
	"controls",
	"controlslist",
	"coords",
	"crossorigin",
	"datetime",
	"decoding",
	"default",
	"dir",
	"disabled",
	"disablepictureinpicture",
	"disableremoteplayback",
	"download",
	"draggable",
	"enctype",
	"enterkeyhint",
	"exportparts",
	"face",
	"for",
	"headers",
	"height",
	"hidden",
	"high",
	"href",
	"hreflang",
	"id",
	"inert",
	"inputmode",
	"integrity",
	"ismap",
	"kind",
	"label",
	"lang",
	"list",
	"loading",
	"loop",
	"low",
	"max",
	"maxlength",
	"media",
	"method",
	"min",
	"minlength",
	"multiple",
	"muted",
	"name",
	"nonce",
	"noshade",
	"novalidate",
	"nowrap",
	"open",
	"optimum",
	"part",
	"pattern",
	"placeholder",
	"playsinline",
	"popover",
	"popovertarget",
	"popovertargetaction",
	"poster",
	"preload",
	"pubdate",
	"radiogroup",
	"readonly",
	"rel",
	"required",
	"rev",
	"reversed",
	"role",
	"rows",
	"rowspan",
	"spellcheck",
	"scope",
	"selected",
	"shape",
	"size",
	"sizes",
	"slot",
	"span",
	"srclang",
	"start",
	"src",
	"srcset",
	"step",
	"style",
	"summary",
	"tabindex",
	"title",
	"translate",
	"type",
	"usemap",
	"valign",
	"value",
	"width",
	"wrap",
	"xmlns",
	"slot"
]);
var svg = freeze([
	"accent-height",
	"accumulate",
	"additive",
	"alignment-baseline",
	"amplitude",
	"ascent",
	"attributename",
	"attributetype",
	"azimuth",
	"basefrequency",
	"baseline-shift",
	"begin",
	"bias",
	"by",
	"class",
	"clip",
	"clippathunits",
	"clip-path",
	"clip-rule",
	"color",
	"color-interpolation",
	"color-interpolation-filters",
	"color-profile",
	"color-rendering",
	"cx",
	"cy",
	"d",
	"dx",
	"dy",
	"diffuseconstant",
	"direction",
	"display",
	"divisor",
	"dur",
	"edgemode",
	"elevation",
	"end",
	"exponent",
	"fill",
	"fill-opacity",
	"fill-rule",
	"filter",
	"filterunits",
	"flood-color",
	"flood-opacity",
	"font-family",
	"font-size",
	"font-size-adjust",
	"font-stretch",
	"font-style",
	"font-variant",
	"font-weight",
	"fx",
	"fy",
	"g1",
	"g2",
	"glyph-name",
	"glyphref",
	"gradientunits",
	"gradienttransform",
	"height",
	"href",
	"id",
	"image-rendering",
	"in",
	"in2",
	"intercept",
	"k",
	"k1",
	"k2",
	"k3",
	"k4",
	"kerning",
	"keypoints",
	"keysplines",
	"keytimes",
	"lang",
	"lengthadjust",
	"letter-spacing",
	"kernelmatrix",
	"kernelunitlength",
	"lighting-color",
	"local",
	"marker-end",
	"marker-mid",
	"marker-start",
	"markerheight",
	"markerunits",
	"markerwidth",
	"maskcontentunits",
	"maskunits",
	"max",
	"mask",
	"mask-type",
	"media",
	"method",
	"mode",
	"min",
	"name",
	"numoctaves",
	"offset",
	"operator",
	"opacity",
	"order",
	"orient",
	"orientation",
	"origin",
	"overflow",
	"paint-order",
	"path",
	"pathlength",
	"patterncontentunits",
	"patterntransform",
	"patternunits",
	"points",
	"preservealpha",
	"preserveaspectratio",
	"primitiveunits",
	"r",
	"rx",
	"ry",
	"radius",
	"refx",
	"refy",
	"repeatcount",
	"repeatdur",
	"restart",
	"result",
	"rotate",
	"scale",
	"seed",
	"shape-rendering",
	"slope",
	"specularconstant",
	"specularexponent",
	"spreadmethod",
	"startoffset",
	"stddeviation",
	"stitchtiles",
	"stop-color",
	"stop-opacity",
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-linecap",
	"stroke-linejoin",
	"stroke-miterlimit",
	"stroke-opacity",
	"stroke",
	"stroke-width",
	"style",
	"surfacescale",
	"systemlanguage",
	"tabindex",
	"tablevalues",
	"targetx",
	"targety",
	"transform",
	"transform-origin",
	"text-anchor",
	"text-decoration",
	"text-rendering",
	"textlength",
	"type",
	"u1",
	"u2",
	"unicode",
	"values",
	"viewbox",
	"visibility",
	"version",
	"vert-adv-y",
	"vert-origin-x",
	"vert-origin-y",
	"width",
	"word-spacing",
	"wrap",
	"writing-mode",
	"xchannelselector",
	"ychannelselector",
	"x",
	"x1",
	"x2",
	"xmlns",
	"y",
	"y1",
	"y2",
	"z",
	"zoomandpan"
]);
var mathMl = freeze([
	"accent",
	"accentunder",
	"align",
	"bevelled",
	"close",
	"columnalign",
	"columnlines",
	"columnspacing",
	"columnspan",
	"denomalign",
	"depth",
	"dir",
	"display",
	"displaystyle",
	"encoding",
	"fence",
	"frame",
	"height",
	"href",
	"id",
	"largeop",
	"length",
	"linethickness",
	"lquote",
	"lspace",
	"mathbackground",
	"mathcolor",
	"mathsize",
	"mathvariant",
	"maxsize",
	"minsize",
	"movablelimits",
	"notation",
	"numalign",
	"open",
	"rowalign",
	"rowlines",
	"rowspacing",
	"rowspan",
	"rspace",
	"rquote",
	"scriptlevel",
	"scriptminsize",
	"scriptsizemultiplier",
	"selection",
	"separator",
	"separators",
	"stretchy",
	"subscriptshift",
	"supscriptshift",
	"symmetric",
	"voffset",
	"width",
	"xmlns"
]);
var xml = freeze([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]);
var MUSTACHE_EXPR = seal(/\{\{[\w\W]*|[\w\W]*\}\}/gm);
var ERB_EXPR = seal(/<%[\w\W]*|[\w\W]*%>/gm);
var TMPLIT_EXPR = seal(/\$\{[\w\W]*/gm);
var DATA_ATTR = seal(/^data-[\-\w.\u00B7-\uFFFF]+$/);
var ARIA_ATTR = seal(/^aria-[\-\w]+$/);
var IS_ALLOWED_URI = seal(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i);
var IS_SCRIPT_OR_DATA = seal(/^(?:\w+script|data):/i);
var ATTR_WHITESPACE = seal(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g);
var DOCTYPE_NAME = seal(/^html$/i);
var CUSTOM_ELEMENT = seal(/^[a-z][.\w]*(-[.\w]+)+$/i);
var EXPRESSIONS = /* @__PURE__ */ Object.freeze({
	__proto__: null,
	ARIA_ATTR,
	ATTR_WHITESPACE,
	CUSTOM_ELEMENT,
	DATA_ATTR,
	DOCTYPE_NAME,
	ERB_EXPR,
	IS_ALLOWED_URI,
	IS_SCRIPT_OR_DATA,
	MUSTACHE_EXPR,
	TMPLIT_EXPR
});
var NODE_TYPE = {
	element: 1,
	text: 3,
	progressingInstruction: 7,
	comment: 8,
	document: 9
};
var getGlobal = function getGlobal() {
	return typeof window === "undefined" ? null : window;
};
/**
* Creates a no-op policy for internal use only.
* Don't export this function outside this module!
* @param trustedTypes The policy factory.
* @param purifyHostElement The Script element used to load DOMPurify (to determine policy name suffix).
* @return The policy created (or null, if Trusted Types
* are not supported or creating the policy failed).
*/
var _createTrustedTypesPolicy = function _createTrustedTypesPolicy(trustedTypes, purifyHostElement) {
	if (typeof trustedTypes !== "object" || typeof trustedTypes.createPolicy !== "function") return null;
	let suffix = null;
	const ATTR_NAME = "data-tt-policy-suffix";
	if (purifyHostElement && purifyHostElement.hasAttribute(ATTR_NAME)) suffix = purifyHostElement.getAttribute(ATTR_NAME);
	const policyName = "dompurify" + (suffix ? "#" + suffix : "");
	try {
		return trustedTypes.createPolicy(policyName, {
			createHTML(html) {
				return html;
			},
			createScriptURL(scriptUrl) {
				return scriptUrl;
			}
		});
	} catch (_) {
		console.warn("TrustedTypes policy " + policyName + " could not be created.");
		return null;
	}
};
var _createHooksMap = function _createHooksMap() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
};
function createDOMPurify() {
	let window = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : getGlobal();
	const DOMPurify = (root) => createDOMPurify(root);
	DOMPurify.version = "3.4.0";
	DOMPurify.removed = [];
	if (!window || !window.document || window.document.nodeType !== NODE_TYPE.document || !window.Element) {
		DOMPurify.isSupported = false;
		return DOMPurify;
	}
	let { document } = window;
	const originalDocument = document;
	const currentScript = originalDocument.currentScript;
	const { DocumentFragment, HTMLTemplateElement, Node, Element, NodeFilter, NamedNodeMap = window.NamedNodeMap || window.MozNamedAttrMap, HTMLFormElement, DOMParser, trustedTypes } = window;
	const ElementPrototype = Element.prototype;
	const cloneNode = lookupGetter(ElementPrototype, "cloneNode");
	const remove = lookupGetter(ElementPrototype, "remove");
	const getNextSibling = lookupGetter(ElementPrototype, "nextSibling");
	const getChildNodes = lookupGetter(ElementPrototype, "childNodes");
	const getParentNode = lookupGetter(ElementPrototype, "parentNode");
	if (typeof HTMLTemplateElement === "function") {
		const template = document.createElement("template");
		if (template.content && template.content.ownerDocument) document = template.content.ownerDocument;
	}
	let trustedTypesPolicy;
	let emptyHTML = "";
	const { implementation, createNodeIterator, createDocumentFragment, getElementsByTagName } = document;
	const { importNode } = originalDocument;
	let hooks = _createHooksMap();
	/**
	* Expose whether this browser supports running the full DOMPurify.
	*/
	DOMPurify.isSupported = typeof entries === "function" && typeof getParentNode === "function" && implementation && implementation.createHTMLDocument !== void 0;
	const { MUSTACHE_EXPR, ERB_EXPR, TMPLIT_EXPR, DATA_ATTR, ARIA_ATTR, IS_SCRIPT_OR_DATA, ATTR_WHITESPACE, CUSTOM_ELEMENT } = EXPRESSIONS;
	let { IS_ALLOWED_URI: IS_ALLOWED_URI$1 } = EXPRESSIONS;
	/**
	* We consider the elements and attributes below to be safe. Ideally
	* don't add any new ones but feel free to remove unwanted ones.
	*/
	let ALLOWED_TAGS = null;
	const DEFAULT_ALLOWED_TAGS = addToSet({}, [
		...html$1,
		...svg$1,
		...svgFilters,
		...mathMl$1,
		...text
	]);
	let ALLOWED_ATTR = null;
	const DEFAULT_ALLOWED_ATTR = addToSet({}, [
		...html,
		...svg,
		...mathMl,
		...xml
	]);
	let CUSTOM_ELEMENT_HANDLING = Object.seal(create(null, {
		tagNameCheck: {
			writable: true,
			configurable: false,
			enumerable: true,
			value: null
		},
		attributeNameCheck: {
			writable: true,
			configurable: false,
			enumerable: true,
			value: null
		},
		allowCustomizedBuiltInElements: {
			writable: true,
			configurable: false,
			enumerable: true,
			value: false
		}
	}));
	let FORBID_TAGS = null;
	let FORBID_ATTR = null;
	const EXTRA_ELEMENT_HANDLING = Object.seal(create(null, {
		tagCheck: {
			writable: true,
			configurable: false,
			enumerable: true,
			value: null
		},
		attributeCheck: {
			writable: true,
			configurable: false,
			enumerable: true,
			value: null
		}
	}));
	let ALLOW_ARIA_ATTR = true;
	let ALLOW_DATA_ATTR = true;
	let ALLOW_UNKNOWN_PROTOCOLS = false;
	let ALLOW_SELF_CLOSE_IN_ATTR = true;
	let SAFE_FOR_TEMPLATES = false;
	let SAFE_FOR_XML = true;
	let WHOLE_DOCUMENT = false;
	let SET_CONFIG = false;
	let FORCE_BODY = false;
	let RETURN_DOM = false;
	let RETURN_DOM_FRAGMENT = false;
	let RETURN_TRUSTED_TYPE = false;
	let SANITIZE_DOM = true;
	let SANITIZE_NAMED_PROPS = false;
	const SANITIZE_NAMED_PROPS_PREFIX = "user-content-";
	let KEEP_CONTENT = true;
	let IN_PLACE = false;
	let USE_PROFILES = {};
	let FORBID_CONTENTS = null;
	const DEFAULT_FORBID_CONTENTS = addToSet({}, [
		"annotation-xml",
		"audio",
		"colgroup",
		"desc",
		"foreignobject",
		"head",
		"iframe",
		"math",
		"mi",
		"mn",
		"mo",
		"ms",
		"mtext",
		"noembed",
		"noframes",
		"noscript",
		"plaintext",
		"script",
		"style",
		"svg",
		"template",
		"thead",
		"title",
		"video",
		"xmp"
	]);
	let DATA_URI_TAGS = null;
	const DEFAULT_DATA_URI_TAGS = addToSet({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]);
	let URI_SAFE_ATTRIBUTES = null;
	const DEFAULT_URI_SAFE_ATTRIBUTES = addToSet({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]);
	const MATHML_NAMESPACE = "http://www.w3.org/1998/Math/MathML";
	const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
	const HTML_NAMESPACE = "http://www.w3.org/1999/xhtml";
	let NAMESPACE = HTML_NAMESPACE;
	let IS_EMPTY_INPUT = false;
	let ALLOWED_NAMESPACES = null;
	const DEFAULT_ALLOWED_NAMESPACES = addToSet({}, [
		MATHML_NAMESPACE,
		SVG_NAMESPACE,
		HTML_NAMESPACE
	], stringToString);
	let MATHML_TEXT_INTEGRATION_POINTS = addToSet({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	]);
	let HTML_INTEGRATION_POINTS = addToSet({}, ["annotation-xml"]);
	const COMMON_SVG_AND_HTML_ELEMENTS = addToSet({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]);
	let PARSER_MEDIA_TYPE = null;
	const SUPPORTED_PARSER_MEDIA_TYPES = ["application/xhtml+xml", "text/html"];
	const DEFAULT_PARSER_MEDIA_TYPE = "text/html";
	let transformCaseFunc = null;
	let CONFIG = null;
	const formElement = document.createElement("form");
	const isRegexOrFunction = function isRegexOrFunction(testValue) {
		return testValue instanceof RegExp || testValue instanceof Function;
	};
	/**
	* _parseConfig
	*
	* @param cfg optional config literal
	*/
	const _parseConfig = function _parseConfig() {
		let cfg = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		if (CONFIG && CONFIG === cfg) return;
		if (!cfg || typeof cfg !== "object") cfg = {};
		cfg = clone(cfg);
		PARSER_MEDIA_TYPE = SUPPORTED_PARSER_MEDIA_TYPES.indexOf(cfg.PARSER_MEDIA_TYPE) === -1 ? DEFAULT_PARSER_MEDIA_TYPE : cfg.PARSER_MEDIA_TYPE;
		transformCaseFunc = PARSER_MEDIA_TYPE === "application/xhtml+xml" ? stringToString : stringToLowerCase;
		ALLOWED_TAGS = objectHasOwnProperty(cfg, "ALLOWED_TAGS") ? addToSet({}, cfg.ALLOWED_TAGS, transformCaseFunc) : DEFAULT_ALLOWED_TAGS;
		ALLOWED_ATTR = objectHasOwnProperty(cfg, "ALLOWED_ATTR") ? addToSet({}, cfg.ALLOWED_ATTR, transformCaseFunc) : DEFAULT_ALLOWED_ATTR;
		ALLOWED_NAMESPACES = objectHasOwnProperty(cfg, "ALLOWED_NAMESPACES") ? addToSet({}, cfg.ALLOWED_NAMESPACES, stringToString) : DEFAULT_ALLOWED_NAMESPACES;
		URI_SAFE_ATTRIBUTES = objectHasOwnProperty(cfg, "ADD_URI_SAFE_ATTR") ? addToSet(clone(DEFAULT_URI_SAFE_ATTRIBUTES), cfg.ADD_URI_SAFE_ATTR, transformCaseFunc) : DEFAULT_URI_SAFE_ATTRIBUTES;
		DATA_URI_TAGS = objectHasOwnProperty(cfg, "ADD_DATA_URI_TAGS") ? addToSet(clone(DEFAULT_DATA_URI_TAGS), cfg.ADD_DATA_URI_TAGS, transformCaseFunc) : DEFAULT_DATA_URI_TAGS;
		FORBID_CONTENTS = objectHasOwnProperty(cfg, "FORBID_CONTENTS") ? addToSet({}, cfg.FORBID_CONTENTS, transformCaseFunc) : DEFAULT_FORBID_CONTENTS;
		FORBID_TAGS = objectHasOwnProperty(cfg, "FORBID_TAGS") ? addToSet({}, cfg.FORBID_TAGS, transformCaseFunc) : clone({});
		FORBID_ATTR = objectHasOwnProperty(cfg, "FORBID_ATTR") ? addToSet({}, cfg.FORBID_ATTR, transformCaseFunc) : clone({});
		USE_PROFILES = objectHasOwnProperty(cfg, "USE_PROFILES") ? cfg.USE_PROFILES : false;
		ALLOW_ARIA_ATTR = cfg.ALLOW_ARIA_ATTR !== false;
		ALLOW_DATA_ATTR = cfg.ALLOW_DATA_ATTR !== false;
		ALLOW_UNKNOWN_PROTOCOLS = cfg.ALLOW_UNKNOWN_PROTOCOLS || false;
		ALLOW_SELF_CLOSE_IN_ATTR = cfg.ALLOW_SELF_CLOSE_IN_ATTR !== false;
		SAFE_FOR_TEMPLATES = cfg.SAFE_FOR_TEMPLATES || false;
		SAFE_FOR_XML = cfg.SAFE_FOR_XML !== false;
		WHOLE_DOCUMENT = cfg.WHOLE_DOCUMENT || false;
		RETURN_DOM = cfg.RETURN_DOM || false;
		RETURN_DOM_FRAGMENT = cfg.RETURN_DOM_FRAGMENT || false;
		RETURN_TRUSTED_TYPE = cfg.RETURN_TRUSTED_TYPE || false;
		FORCE_BODY = cfg.FORCE_BODY || false;
		SANITIZE_DOM = cfg.SANITIZE_DOM !== false;
		SANITIZE_NAMED_PROPS = cfg.SANITIZE_NAMED_PROPS || false;
		KEEP_CONTENT = cfg.KEEP_CONTENT !== false;
		IN_PLACE = cfg.IN_PLACE || false;
		IS_ALLOWED_URI$1 = cfg.ALLOWED_URI_REGEXP || IS_ALLOWED_URI;
		NAMESPACE = cfg.NAMESPACE || HTML_NAMESPACE;
		MATHML_TEXT_INTEGRATION_POINTS = cfg.MATHML_TEXT_INTEGRATION_POINTS || MATHML_TEXT_INTEGRATION_POINTS;
		HTML_INTEGRATION_POINTS = cfg.HTML_INTEGRATION_POINTS || HTML_INTEGRATION_POINTS;
		CUSTOM_ELEMENT_HANDLING = cfg.CUSTOM_ELEMENT_HANDLING || create(null);
		if (cfg.CUSTOM_ELEMENT_HANDLING && isRegexOrFunction(cfg.CUSTOM_ELEMENT_HANDLING.tagNameCheck)) CUSTOM_ELEMENT_HANDLING.tagNameCheck = cfg.CUSTOM_ELEMENT_HANDLING.tagNameCheck;
		if (cfg.CUSTOM_ELEMENT_HANDLING && isRegexOrFunction(cfg.CUSTOM_ELEMENT_HANDLING.attributeNameCheck)) CUSTOM_ELEMENT_HANDLING.attributeNameCheck = cfg.CUSTOM_ELEMENT_HANDLING.attributeNameCheck;
		if (cfg.CUSTOM_ELEMENT_HANDLING && typeof cfg.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements === "boolean") CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements = cfg.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements;
		if (SAFE_FOR_TEMPLATES) ALLOW_DATA_ATTR = false;
		if (RETURN_DOM_FRAGMENT) RETURN_DOM = true;
		if (USE_PROFILES) {
			ALLOWED_TAGS = addToSet({}, text);
			ALLOWED_ATTR = create(null);
			if (USE_PROFILES.html === true) {
				addToSet(ALLOWED_TAGS, html$1);
				addToSet(ALLOWED_ATTR, html);
			}
			if (USE_PROFILES.svg === true) {
				addToSet(ALLOWED_TAGS, svg$1);
				addToSet(ALLOWED_ATTR, svg);
				addToSet(ALLOWED_ATTR, xml);
			}
			if (USE_PROFILES.svgFilters === true) {
				addToSet(ALLOWED_TAGS, svgFilters);
				addToSet(ALLOWED_ATTR, svg);
				addToSet(ALLOWED_ATTR, xml);
			}
			if (USE_PROFILES.mathMl === true) {
				addToSet(ALLOWED_TAGS, mathMl$1);
				addToSet(ALLOWED_ATTR, mathMl);
				addToSet(ALLOWED_ATTR, xml);
			}
		}
		EXTRA_ELEMENT_HANDLING.tagCheck = null;
		EXTRA_ELEMENT_HANDLING.attributeCheck = null;
		if (cfg.ADD_TAGS) if (typeof cfg.ADD_TAGS === "function") EXTRA_ELEMENT_HANDLING.tagCheck = cfg.ADD_TAGS;
		else {
			if (ALLOWED_TAGS === DEFAULT_ALLOWED_TAGS) ALLOWED_TAGS = clone(ALLOWED_TAGS);
			addToSet(ALLOWED_TAGS, cfg.ADD_TAGS, transformCaseFunc);
		}
		if (cfg.ADD_ATTR) if (typeof cfg.ADD_ATTR === "function") EXTRA_ELEMENT_HANDLING.attributeCheck = cfg.ADD_ATTR;
		else {
			if (ALLOWED_ATTR === DEFAULT_ALLOWED_ATTR) ALLOWED_ATTR = clone(ALLOWED_ATTR);
			addToSet(ALLOWED_ATTR, cfg.ADD_ATTR, transformCaseFunc);
		}
		if (cfg.ADD_URI_SAFE_ATTR) addToSet(URI_SAFE_ATTRIBUTES, cfg.ADD_URI_SAFE_ATTR, transformCaseFunc);
		if (cfg.FORBID_CONTENTS) {
			if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = clone(FORBID_CONTENTS);
			addToSet(FORBID_CONTENTS, cfg.FORBID_CONTENTS, transformCaseFunc);
		}
		if (cfg.ADD_FORBID_CONTENTS) {
			if (FORBID_CONTENTS === DEFAULT_FORBID_CONTENTS) FORBID_CONTENTS = clone(FORBID_CONTENTS);
			addToSet(FORBID_CONTENTS, cfg.ADD_FORBID_CONTENTS, transformCaseFunc);
		}
		if (KEEP_CONTENT) ALLOWED_TAGS["#text"] = true;
		if (WHOLE_DOCUMENT) addToSet(ALLOWED_TAGS, [
			"html",
			"head",
			"body"
		]);
		if (ALLOWED_TAGS.table) {
			addToSet(ALLOWED_TAGS, ["tbody"]);
			delete FORBID_TAGS.tbody;
		}
		if (cfg.TRUSTED_TYPES_POLICY) {
			if (typeof cfg.TRUSTED_TYPES_POLICY.createHTML !== "function") throw typeErrorCreate("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof cfg.TRUSTED_TYPES_POLICY.createScriptURL !== "function") throw typeErrorCreate("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			trustedTypesPolicy = cfg.TRUSTED_TYPES_POLICY;
			emptyHTML = trustedTypesPolicy.createHTML("");
		} else {
			if (trustedTypesPolicy === void 0) trustedTypesPolicy = _createTrustedTypesPolicy(trustedTypes, currentScript);
			if (trustedTypesPolicy !== null && typeof emptyHTML === "string") emptyHTML = trustedTypesPolicy.createHTML("");
		}
		if (freeze) freeze(cfg);
		CONFIG = cfg;
	};
	const ALL_SVG_TAGS = addToSet({}, [
		...svg$1,
		...svgFilters,
		...svgDisallowed
	]);
	const ALL_MATHML_TAGS = addToSet({}, [...mathMl$1, ...mathMlDisallowed]);
	/**
	* @param element a DOM element whose namespace is being checked
	* @returns Return false if the element has a
	*  namespace that a spec-compliant parser would never
	*  return. Return true otherwise.
	*/
	const _checkValidNamespace = function _checkValidNamespace(element) {
		let parent = getParentNode(element);
		if (!parent || !parent.tagName) parent = {
			namespaceURI: NAMESPACE,
			tagName: "template"
		};
		const tagName = stringToLowerCase(element.tagName);
		const parentTagName = stringToLowerCase(parent.tagName);
		if (!ALLOWED_NAMESPACES[element.namespaceURI]) return false;
		if (element.namespaceURI === SVG_NAMESPACE) {
			if (parent.namespaceURI === HTML_NAMESPACE) return tagName === "svg";
			if (parent.namespaceURI === MATHML_NAMESPACE) return tagName === "svg" && (parentTagName === "annotation-xml" || MATHML_TEXT_INTEGRATION_POINTS[parentTagName]);
			return Boolean(ALL_SVG_TAGS[tagName]);
		}
		if (element.namespaceURI === MATHML_NAMESPACE) {
			if (parent.namespaceURI === HTML_NAMESPACE) return tagName === "math";
			if (parent.namespaceURI === SVG_NAMESPACE) return tagName === "math" && HTML_INTEGRATION_POINTS[parentTagName];
			return Boolean(ALL_MATHML_TAGS[tagName]);
		}
		if (element.namespaceURI === HTML_NAMESPACE) {
			if (parent.namespaceURI === SVG_NAMESPACE && !HTML_INTEGRATION_POINTS[parentTagName]) return false;
			if (parent.namespaceURI === MATHML_NAMESPACE && !MATHML_TEXT_INTEGRATION_POINTS[parentTagName]) return false;
			return !ALL_MATHML_TAGS[tagName] && (COMMON_SVG_AND_HTML_ELEMENTS[tagName] || !ALL_SVG_TAGS[tagName]);
		}
		if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && ALLOWED_NAMESPACES[element.namespaceURI]) return true;
		return false;
	};
	/**
	* _forceRemove
	*
	* @param node a DOM node
	*/
	const _forceRemove = function _forceRemove(node) {
		arrayPush(DOMPurify.removed, { element: node });
		try {
			getParentNode(node).removeChild(node);
		} catch (_) {
			remove(node);
		}
	};
	/**
	* _removeAttribute
	*
	* @param name an Attribute name
	* @param element a DOM node
	*/
	const _removeAttribute = function _removeAttribute(name, element) {
		try {
			arrayPush(DOMPurify.removed, {
				attribute: element.getAttributeNode(name),
				from: element
			});
		} catch (_) {
			arrayPush(DOMPurify.removed, {
				attribute: null,
				from: element
			});
		}
		element.removeAttribute(name);
		if (name === "is") if (RETURN_DOM || RETURN_DOM_FRAGMENT) try {
			_forceRemove(element);
		} catch (_) {}
		else try {
			element.setAttribute(name, "");
		} catch (_) {}
	};
	/**
	* _initDocument
	*
	* @param dirty - a string of dirty markup
	* @return a DOM, filled with the dirty markup
	*/
	const _initDocument = function _initDocument(dirty) {
		let doc = null;
		let leadingWhitespace = null;
		if (FORCE_BODY) dirty = "<remove></remove>" + dirty;
		else {
			const matches = stringMatch(dirty, /^[\r\n\t ]+/);
			leadingWhitespace = matches && matches[0];
		}
		if (PARSER_MEDIA_TYPE === "application/xhtml+xml" && NAMESPACE === HTML_NAMESPACE) dirty = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + dirty + "</body></html>";
		const dirtyPayload = trustedTypesPolicy ? trustedTypesPolicy.createHTML(dirty) : dirty;
		if (NAMESPACE === HTML_NAMESPACE) try {
			doc = new DOMParser().parseFromString(dirtyPayload, PARSER_MEDIA_TYPE);
		} catch (_) {}
		if (!doc || !doc.documentElement) {
			doc = implementation.createDocument(NAMESPACE, "template", null);
			try {
				doc.documentElement.innerHTML = IS_EMPTY_INPUT ? emptyHTML : dirtyPayload;
			} catch (_) {}
		}
		const body = doc.body || doc.documentElement;
		if (dirty && leadingWhitespace) body.insertBefore(document.createTextNode(leadingWhitespace), body.childNodes[0] || null);
		if (NAMESPACE === HTML_NAMESPACE) return getElementsByTagName.call(doc, WHOLE_DOCUMENT ? "html" : "body")[0];
		return WHOLE_DOCUMENT ? doc.documentElement : body;
	};
	/**
	* Creates a NodeIterator object that you can use to traverse filtered lists of nodes or elements in a document.
	*
	* @param root The root element or node to start traversing on.
	* @return The created NodeIterator
	*/
	const _createNodeIterator = function _createNodeIterator(root) {
		return createNodeIterator.call(root.ownerDocument || root, root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_COMMENT | NodeFilter.SHOW_TEXT | NodeFilter.SHOW_PROCESSING_INSTRUCTION | NodeFilter.SHOW_CDATA_SECTION, null);
	};
	/**
	* _isClobbered
	*
	* @param element element to check for clobbering attacks
	* @return true if clobbered, false if safe
	*/
	const _isClobbered = function _isClobbered(element) {
		return element instanceof HTMLFormElement && (typeof element.nodeName !== "string" || typeof element.textContent !== "string" || typeof element.removeChild !== "function" || !(element.attributes instanceof NamedNodeMap) || typeof element.removeAttribute !== "function" || typeof element.setAttribute !== "function" || typeof element.namespaceURI !== "string" || typeof element.insertBefore !== "function" || typeof element.hasChildNodes !== "function");
	};
	/**
	* Checks whether the given object is a DOM node.
	*
	* @param value object to check whether it's a DOM node
	* @return true is object is a DOM node
	*/
	const _isNode = function _isNode(value) {
		return typeof Node === "function" && value instanceof Node;
	};
	function _executeHooks(hooks, currentNode, data) {
		arrayForEach(hooks, (hook) => {
			hook.call(DOMPurify, currentNode, data, CONFIG);
		});
	}
	/**
	* _sanitizeElements
	*
	* @protect nodeName
	* @protect textContent
	* @protect removeChild
	* @param currentNode to check for permission to exist
	* @return true if node was killed, false if left alive
	*/
	const _sanitizeElements = function _sanitizeElements(currentNode) {
		let content = null;
		_executeHooks(hooks.beforeSanitizeElements, currentNode, null);
		if (_isClobbered(currentNode)) {
			_forceRemove(currentNode);
			return true;
		}
		const tagName = transformCaseFunc(currentNode.nodeName);
		_executeHooks(hooks.uponSanitizeElement, currentNode, {
			tagName,
			allowedTags: ALLOWED_TAGS
		});
		if (SAFE_FOR_XML && currentNode.hasChildNodes() && !_isNode(currentNode.firstElementChild) && regExpTest(/<[/\w!]/g, currentNode.innerHTML) && regExpTest(/<[/\w!]/g, currentNode.textContent)) {
			_forceRemove(currentNode);
			return true;
		}
		if (SAFE_FOR_XML && currentNode.namespaceURI === HTML_NAMESPACE && tagName === "style" && _isNode(currentNode.firstElementChild)) {
			_forceRemove(currentNode);
			return true;
		}
		if (currentNode.nodeType === NODE_TYPE.progressingInstruction) {
			_forceRemove(currentNode);
			return true;
		}
		if (SAFE_FOR_XML && currentNode.nodeType === NODE_TYPE.comment && regExpTest(/<[/\w]/g, currentNode.data)) {
			_forceRemove(currentNode);
			return true;
		}
		if (FORBID_TAGS[tagName] || !(EXTRA_ELEMENT_HANDLING.tagCheck instanceof Function && EXTRA_ELEMENT_HANDLING.tagCheck(tagName)) && !ALLOWED_TAGS[tagName]) {
			if (!FORBID_TAGS[tagName] && _isBasicCustomElement(tagName)) {
				if (CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof RegExp && regExpTest(CUSTOM_ELEMENT_HANDLING.tagNameCheck, tagName)) return false;
				if (CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof Function && CUSTOM_ELEMENT_HANDLING.tagNameCheck(tagName)) return false;
			}
			if (KEEP_CONTENT && !FORBID_CONTENTS[tagName]) {
				const parentNode = getParentNode(currentNode) || currentNode.parentNode;
				const childNodes = getChildNodes(currentNode) || currentNode.childNodes;
				if (childNodes && parentNode) {
					const childCount = childNodes.length;
					for (let i = childCount - 1; i >= 0; --i) {
						const childClone = cloneNode(childNodes[i], true);
						childClone.__removalCount = (currentNode.__removalCount || 0) + 1;
						parentNode.insertBefore(childClone, getNextSibling(currentNode));
					}
				}
			}
			_forceRemove(currentNode);
			return true;
		}
		if (currentNode instanceof Element && !_checkValidNamespace(currentNode)) {
			_forceRemove(currentNode);
			return true;
		}
		if ((tagName === "noscript" || tagName === "noembed" || tagName === "noframes") && regExpTest(/<\/no(script|embed|frames)/i, currentNode.innerHTML)) {
			_forceRemove(currentNode);
			return true;
		}
		if (SAFE_FOR_TEMPLATES && currentNode.nodeType === NODE_TYPE.text) {
			content = currentNode.textContent;
			arrayForEach([
				MUSTACHE_EXPR,
				ERB_EXPR,
				TMPLIT_EXPR
			], (expr) => {
				content = stringReplace(content, expr, " ");
			});
			if (currentNode.textContent !== content) {
				arrayPush(DOMPurify.removed, { element: currentNode.cloneNode() });
				currentNode.textContent = content;
			}
		}
		_executeHooks(hooks.afterSanitizeElements, currentNode, null);
		return false;
	};
	/**
	* _isValidAttribute
	*
	* @param lcTag Lowercase tag name of containing element.
	* @param lcName Lowercase attribute name.
	* @param value Attribute value.
	* @return Returns true if `value` is valid, otherwise false.
	*/
	const _isValidAttribute = function _isValidAttribute(lcTag, lcName, value) {
		if (FORBID_ATTR[lcName]) return false;
		if (SANITIZE_DOM && (lcName === "id" || lcName === "name") && (value in document || value in formElement)) return false;
		if (ALLOW_DATA_ATTR && !FORBID_ATTR[lcName] && regExpTest(DATA_ATTR, lcName));
		else if (ALLOW_ARIA_ATTR && regExpTest(ARIA_ATTR, lcName));
		else if (EXTRA_ELEMENT_HANDLING.attributeCheck instanceof Function && EXTRA_ELEMENT_HANDLING.attributeCheck(lcName, lcTag));
		else if (!ALLOWED_ATTR[lcName] || FORBID_ATTR[lcName]) if (_isBasicCustomElement(lcTag) && (CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof RegExp && regExpTest(CUSTOM_ELEMENT_HANDLING.tagNameCheck, lcTag) || CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof Function && CUSTOM_ELEMENT_HANDLING.tagNameCheck(lcTag)) && (CUSTOM_ELEMENT_HANDLING.attributeNameCheck instanceof RegExp && regExpTest(CUSTOM_ELEMENT_HANDLING.attributeNameCheck, lcName) || CUSTOM_ELEMENT_HANDLING.attributeNameCheck instanceof Function && CUSTOM_ELEMENT_HANDLING.attributeNameCheck(lcName, lcTag)) || lcName === "is" && CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements && (CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof RegExp && regExpTest(CUSTOM_ELEMENT_HANDLING.tagNameCheck, value) || CUSTOM_ELEMENT_HANDLING.tagNameCheck instanceof Function && CUSTOM_ELEMENT_HANDLING.tagNameCheck(value)));
		else return false;
		else if (URI_SAFE_ATTRIBUTES[lcName]);
		else if (regExpTest(IS_ALLOWED_URI$1, stringReplace(value, ATTR_WHITESPACE, "")));
		else if ((lcName === "src" || lcName === "xlink:href" || lcName === "href") && lcTag !== "script" && stringIndexOf(value, "data:") === 0 && DATA_URI_TAGS[lcTag]);
		else if (ALLOW_UNKNOWN_PROTOCOLS && !regExpTest(IS_SCRIPT_OR_DATA, stringReplace(value, ATTR_WHITESPACE, "")));
		else if (value) return false;
		return true;
	};
	/**
	* _isBasicCustomElement
	* checks if at least one dash is included in tagName, and it's not the first char
	* for more sophisticated checking see https://github.com/sindresorhus/validate-element-name
	*
	* @param tagName name of the tag of the node to sanitize
	* @returns Returns true if the tag name meets the basic criteria for a custom element, otherwise false.
	*/
	const _isBasicCustomElement = function _isBasicCustomElement(tagName) {
		return tagName !== "annotation-xml" && stringMatch(tagName, CUSTOM_ELEMENT);
	};
	/**
	* _sanitizeAttributes
	*
	* @protect attributes
	* @protect nodeName
	* @protect removeAttribute
	* @protect setAttribute
	*
	* @param currentNode to sanitize
	*/
	const _sanitizeAttributes = function _sanitizeAttributes(currentNode) {
		_executeHooks(hooks.beforeSanitizeAttributes, currentNode, null);
		const { attributes } = currentNode;
		if (!attributes || _isClobbered(currentNode)) return;
		const hookEvent = {
			attrName: "",
			attrValue: "",
			keepAttr: true,
			allowedAttributes: ALLOWED_ATTR,
			forceKeepAttr: void 0
		};
		let l = attributes.length;
		while (l--) {
			const { name, namespaceURI, value: attrValue } = attributes[l];
			const lcName = transformCaseFunc(name);
			const initValue = attrValue;
			let value = name === "value" ? initValue : stringTrim(initValue);
			hookEvent.attrName = lcName;
			hookEvent.attrValue = value;
			hookEvent.keepAttr = true;
			hookEvent.forceKeepAttr = void 0;
			_executeHooks(hooks.uponSanitizeAttribute, currentNode, hookEvent);
			value = hookEvent.attrValue;
			if (SANITIZE_NAMED_PROPS && (lcName === "id" || lcName === "name")) {
				_removeAttribute(name, currentNode);
				value = SANITIZE_NAMED_PROPS_PREFIX + value;
			}
			if (SAFE_FOR_XML && regExpTest(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i, value)) {
				_removeAttribute(name, currentNode);
				continue;
			}
			if (lcName === "attributename" && stringMatch(value, "href")) {
				_removeAttribute(name, currentNode);
				continue;
			}
			if (hookEvent.forceKeepAttr) continue;
			if (!hookEvent.keepAttr) {
				_removeAttribute(name, currentNode);
				continue;
			}
			if (!ALLOW_SELF_CLOSE_IN_ATTR && regExpTest(/\/>/i, value)) {
				_removeAttribute(name, currentNode);
				continue;
			}
			if (SAFE_FOR_TEMPLATES) arrayForEach([
				MUSTACHE_EXPR,
				ERB_EXPR,
				TMPLIT_EXPR
			], (expr) => {
				value = stringReplace(value, expr, " ");
			});
			const lcTag = transformCaseFunc(currentNode.nodeName);
			if (!_isValidAttribute(lcTag, lcName, value)) {
				_removeAttribute(name, currentNode);
				continue;
			}
			if (trustedTypesPolicy && typeof trustedTypes === "object" && typeof trustedTypes.getAttributeType === "function") if (namespaceURI);
			else switch (trustedTypes.getAttributeType(lcTag, lcName)) {
				case "TrustedHTML":
					value = trustedTypesPolicy.createHTML(value);
					break;
				case "TrustedScriptURL":
					value = trustedTypesPolicy.createScriptURL(value);
					break;
			}
			if (value !== initValue) try {
				if (namespaceURI) currentNode.setAttributeNS(namespaceURI, name, value);
				else currentNode.setAttribute(name, value);
				if (_isClobbered(currentNode)) _forceRemove(currentNode);
				else arrayPop(DOMPurify.removed);
			} catch (_) {
				_removeAttribute(name, currentNode);
			}
		}
		_executeHooks(hooks.afterSanitizeAttributes, currentNode, null);
	};
	/**
	* _sanitizeShadowDOM
	*
	* @param fragment to iterate over recursively
	*/
	const _sanitizeShadowDOM2 = function _sanitizeShadowDOM(fragment) {
		let shadowNode = null;
		const shadowIterator = _createNodeIterator(fragment);
		_executeHooks(hooks.beforeSanitizeShadowDOM, fragment, null);
		while (shadowNode = shadowIterator.nextNode()) {
			_executeHooks(hooks.uponSanitizeShadowNode, shadowNode, null);
			_sanitizeElements(shadowNode);
			_sanitizeAttributes(shadowNode);
			if (shadowNode.content instanceof DocumentFragment) _sanitizeShadowDOM2(shadowNode.content);
		}
		_executeHooks(hooks.afterSanitizeShadowDOM, fragment, null);
	};
	DOMPurify.sanitize = function(dirty) {
		let cfg = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
		let body = null;
		let importedNode = null;
		let currentNode = null;
		let returnNode = null;
		IS_EMPTY_INPUT = !dirty;
		if (IS_EMPTY_INPUT) dirty = "<!-->";
		if (typeof dirty !== "string" && !_isNode(dirty)) if (typeof dirty.toString === "function") {
			dirty = dirty.toString();
			if (typeof dirty !== "string") throw typeErrorCreate("dirty is not a string, aborting");
		} else throw typeErrorCreate("toString is not a function");
		if (!DOMPurify.isSupported) return dirty;
		if (!SET_CONFIG) _parseConfig(cfg);
		DOMPurify.removed = [];
		if (typeof dirty === "string") IN_PLACE = false;
		if (IN_PLACE) {
			if (dirty.nodeName) {
				const tagName = transformCaseFunc(dirty.nodeName);
				if (!ALLOWED_TAGS[tagName] || FORBID_TAGS[tagName]) throw typeErrorCreate("root node is forbidden and cannot be sanitized in-place");
			}
		} else if (dirty instanceof Node) {
			body = _initDocument("<!---->");
			importedNode = body.ownerDocument.importNode(dirty, true);
			if (importedNode.nodeType === NODE_TYPE.element && importedNode.nodeName === "BODY") body = importedNode;
			else if (importedNode.nodeName === "HTML") body = importedNode;
			else body.appendChild(importedNode);
		} else {
			if (!RETURN_DOM && !SAFE_FOR_TEMPLATES && !WHOLE_DOCUMENT && dirty.indexOf("<") === -1) return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? trustedTypesPolicy.createHTML(dirty) : dirty;
			body = _initDocument(dirty);
			if (!body) return RETURN_DOM ? null : RETURN_TRUSTED_TYPE ? emptyHTML : "";
		}
		if (body && FORCE_BODY) _forceRemove(body.firstChild);
		const nodeIterator = _createNodeIterator(IN_PLACE ? dirty : body);
		while (currentNode = nodeIterator.nextNode()) {
			_sanitizeElements(currentNode);
			_sanitizeAttributes(currentNode);
			if (currentNode.content instanceof DocumentFragment) _sanitizeShadowDOM2(currentNode.content);
		}
		if (IN_PLACE) return dirty;
		if (RETURN_DOM) {
			if (SAFE_FOR_TEMPLATES) {
				body.normalize();
				let html = body.innerHTML;
				arrayForEach([
					MUSTACHE_EXPR,
					ERB_EXPR,
					TMPLIT_EXPR
				], (expr) => {
					html = stringReplace(html, expr, " ");
				});
				body.innerHTML = html;
			}
			if (RETURN_DOM_FRAGMENT) {
				returnNode = createDocumentFragment.call(body.ownerDocument);
				while (body.firstChild) returnNode.appendChild(body.firstChild);
			} else returnNode = body;
			if (ALLOWED_ATTR.shadowroot || ALLOWED_ATTR.shadowrootmode) returnNode = importNode.call(originalDocument, returnNode, true);
			return returnNode;
		}
		let serializedHTML = WHOLE_DOCUMENT ? body.outerHTML : body.innerHTML;
		if (WHOLE_DOCUMENT && ALLOWED_TAGS["!doctype"] && body.ownerDocument && body.ownerDocument.doctype && body.ownerDocument.doctype.name && regExpTest(DOCTYPE_NAME, body.ownerDocument.doctype.name)) serializedHTML = "<!DOCTYPE " + body.ownerDocument.doctype.name + ">\n" + serializedHTML;
		if (SAFE_FOR_TEMPLATES) arrayForEach([
			MUSTACHE_EXPR,
			ERB_EXPR,
			TMPLIT_EXPR
		], (expr) => {
			serializedHTML = stringReplace(serializedHTML, expr, " ");
		});
		return trustedTypesPolicy && RETURN_TRUSTED_TYPE ? trustedTypesPolicy.createHTML(serializedHTML) : serializedHTML;
	};
	DOMPurify.setConfig = function() {
		_parseConfig(arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {});
		SET_CONFIG = true;
	};
	DOMPurify.clearConfig = function() {
		CONFIG = null;
		SET_CONFIG = false;
	};
	DOMPurify.isValidAttribute = function(tag, attr, value) {
		if (!CONFIG) _parseConfig({});
		return _isValidAttribute(transformCaseFunc(tag), transformCaseFunc(attr), value);
	};
	DOMPurify.addHook = function(entryPoint, hookFunction) {
		if (typeof hookFunction !== "function") return;
		arrayPush(hooks[entryPoint], hookFunction);
	};
	DOMPurify.removeHook = function(entryPoint, hookFunction) {
		if (hookFunction !== void 0) {
			const index = arrayLastIndexOf(hooks[entryPoint], hookFunction);
			return index === -1 ? void 0 : arraySplice(hooks[entryPoint], index, 1)[0];
		}
		return arrayPop(hooks[entryPoint]);
	};
	DOMPurify.removeHooks = function(entryPoint) {
		hooks[entryPoint] = [];
	};
	DOMPurify.removeAllHooks = function() {
		hooks = _createHooksMap();
	};
	return DOMPurify;
}
var purify = createDOMPurify();
//#endregion
//#region ../../packages/stage-ui/src/components/markdown/markdown-renderer.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$45 = ["innerHTML"];
//#endregion
//#region ../../packages/stage-ui/src/components/markdown/markdown-renderer.vue
var markdown_renderer_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "markdown-renderer",
	props: {
		content: {},
		class: {}
	},
	setup(__props) {
		const props = __props;
		const processedContent = ref("");
		const { process, processSync } = useMarkdown();
		async function processContent() {
			if (!props.content) {
				processedContent.value = "";
				return;
			}
			try {
				processedContent.value = purify.sanitize(await process(props.content));
			} catch (error) {
				console.warn("Failed to process markdown with syntax highlighting, using fallback:", error);
				processedContent.value = purify.sanitize(processSync(props.content));
			}
		}
		watch(() => props.content, processContent, { immediate: true });
		onMounted(() => {
			processContent();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass([props.class, "markdown-content"]),
				innerHTML: processedContent.value
			}, null, 10, _hoisted_1$45);
		};
	}
}), [["__scopeId", "data-v-fe6c4780"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/menu/icon-item.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$44 = {
	"z-1": "",
	"flex-1": ""
};
var _hoisted_2$36 = {
	"text-lg": "",
	"font-normal": "",
	class: "menu-icon-item-title",
	transition: "all ease-in-out duration-400"
};
var _hoisted_3$32 = {
	text: "sm neutral-500 dark:neutral-400",
	class: "menu-icon-item-description",
	transition: "all ease-in-out duration-400"
};
//#endregion
//#region ../../packages/stage-ui/src/components/menu/icon-item.vue
var icon_item_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "icon-item",
	props: {
		title: {},
		description: {},
		icon: {},
		iconTemplate: { type: Boolean },
		to: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			return openBlock(), createBlock(_component_RouterLink, {
				box: "border",
				flex: "~ row",
				bg: "neutral-50 dark:neutral-900",
				border: "neutral-100 dark:neutral-800/25 hover:primary-500/30 dark:hover:primary-400/30 solid 2",
				"drop-shadow": "none hover:[0px_4px_4px_rgba(220,220,220,0.4)] active:[0px_0px_0px_rgba(220,220,220,0.25)] dark:hover:none",
				class: "menu-icon-item",
				transition: "all ease-in-out duration-400",
				relative: "",
				"w-full": "",
				"items-center": "",
				"overflow-hidden": "",
				"rounded-lg": "",
				"p-5": "",
				"text-left": "",
				cursor: "pointer",
				to: __props.to
			}, {
				default: withCtx(() => [
					createBaseVNode("div", _hoisted_1$44, [createBaseVNode("div", _hoisted_2$36, toDisplayString(__props.title), 1), createBaseVNode("div", _hoisted_3$32, [createBaseVNode("span", null, toDisplayString(__props.description), 1)])]),
					typeof __props.icon === "string" ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(["menu-icon-item-icon", [__props.icon]]),
						transition: "all ease-in-out duration-400",
						absolute: "",
						"right-0": "",
						"size-24": "",
						"translate-y-4": "",
						text: "neutral-400/50 dark:neutral-600/50"
					}, null, 2)) : createCommentVNode("", true),
					__props.iconTemplate ? renderSlot(_ctx.$slots, "icon", { key: 1 }, void 0, true) : createCommentVNode("", true)
				]),
				_: 3
			}, 8, ["to"]);
		};
	}
}), [["__scopeId", "data-v-268de0cf"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/menu/icon-status-item.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$43 = {
	flex: "~ col",
	bg: "neutral-50 dark:neutral-800",
	border: "neutral-100 dark:neutral-800/25 hover:primary-500/30 dark:hover:primary-400/30 solid 2",
	"drop-shadow": "none hover:[0px_4px_4px_rgba(220,220,220,0.4)] active:[0px_0px_0px_rgba(220,220,220,0.25)] dark:hover:none",
	class: "menu-icon-status-item",
	transition: "all ease-in-out duration-400",
	"w-full": "",
	"cursor-pointer": "",
	"of-hidden": "",
	"rounded-xl": ""
};
var _hoisted_2$35 = {
	"z-1": "",
	"flex-1": ""
};
var _hoisted_3$31 = {
	"text-lg": "",
	"font-normal": "",
	class: "menu-icon-status-item-title",
	transition: "all ease-in-out duration-400"
};
var _hoisted_4$26 = {
	text: "sm neutral-500 dark:neutral-400",
	class: "menu-icon-status-item-description",
	transition: "all ease-in-out duration-400"
};
var _hoisted_5$21 = {
	key: 0,
	"mt-2": "",
	flex: "",
	"flex-wrap": "",
	"gap-1.5": ""
};
var _hoisted_6$17 = {
	key: 0,
	text: "[10px] white",
	"rounded-md": "",
	"bg-green-500": "",
	"px-1.5": "",
	"py-0.5": "",
	"font-bold": "",
	"tracking-wider": "",
	uppercase: ""
};
var _hoisted_7$14 = {
	key: 1,
	text: "[10px] neutral-600 dark:neutral-300",
	border: "1 neutral-200 dark:neutral-700",
	"rounded-md": "",
	"px-1.5": "",
	"py-0.5": "",
	"font-bold": "",
	"tracking-wider": "",
	uppercase: ""
};
var _hoisted_8$11 = {
	key: 2,
	text: "[10px] neutral-600 dark:neutral-300",
	border: "1 neutral-200 dark:neutral-700",
	"rounded-md": "",
	"px-1.5": "",
	"py-0.5": "",
	"font-bold": "",
	"tracking-wider": "",
	uppercase: ""
};
var _hoisted_9$9 = ["src"];
var _hoisted_10$7 = { "p-2": "" };
var _hoisted_11$6 = {
	key: 0,
	"size-4": "",
	bg: "green-500",
	"rounded-full": "",
	shadow: "lg"
};
var _hoisted_12$5 = {
	key: 1,
	"size-4": "",
	border: "2 neutral-200 dark:neutral-700",
	"rounded-full": "",
	bg: "white dark:neutral-900"
};
//#endregion
//#region ../../packages/stage-ui/src/components/menu/icon-status-item.vue
var icon_status_item_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "icon-status-item",
	props: {
		title: {},
		description: {},
		icon: {},
		iconColor: {},
		iconImage: {},
		to: {},
		configured: { type: Boolean },
		pricing: {},
		deployment: {},
		beginnerRecommended: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _cache) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			return openBlock(), createElementBlock("div", _hoisted_1$43, [createVNode(_component_RouterLink, {
				flex: "~ row",
				class: "menu-icon-status-item-link",
				bg: "white dark:neutral-900",
				transition: "all ease-in-out duration-400",
				relative: "",
				"h-full": "",
				"w-full": "",
				"items-center": "",
				"overflow-hidden": "",
				"rounded-lg": "",
				"p-5": "",
				"text-left": "",
				to: props.to
			}, {
				default: withCtx(() => [
					createBaseVNode("div", _hoisted_2$35, [
						createBaseVNode("div", _hoisted_3$31, toDisplayString(props.title), 1),
						createBaseVNode("div", _hoisted_4$26, [createBaseVNode("span", null, toDisplayString(props.description || ""), 1)]),
						props.pricing || props.deployment || props.beginnerRecommended ? (openBlock(), createElementBlock("div", _hoisted_5$21, [
							props.beginnerRecommended ? (openBlock(), createElementBlock("div", _hoisted_6$17, toDisplayString(_ctx.$t("settings.pages.providers.labels.recommended")), 1)) : createCommentVNode("", true),
							props.pricing ? (openBlock(), createElementBlock("div", _hoisted_7$14, toDisplayString(_ctx.$t(`settings.pages.providers.filters.${props.pricing}`)), 1)) : createCommentVNode("", true),
							props.deployment ? (openBlock(), createElementBlock("div", _hoisted_8$11, toDisplayString(_ctx.$t(`settings.pages.providers.filters.${props.deployment}`)), 1)) : createCommentVNode("", true)
						])) : createCommentVNode("", true)
					]),
					props.icon ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(["menu-icon-status-item-icon", props.icon]),
						transition: "all ease-in-out duration-400",
						absolute: "",
						"right-0": "",
						"size-16": "",
						"translate-y-2": "",
						text: "neutral-400/50 dark:neutral-600/50",
						"grayscale-100": ""
					}, null, 2)) : createCommentVNode("", true),
					props.iconColor ? (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(["menu-icon-status-item-icon-color", [props.iconColor]]),
						transition: "all ease-in-out duration-400",
						absolute: "",
						"right-0": "",
						"size-16": "",
						"translate-y-2": "",
						text: "neutral-400/50 dark:neutral-600/50",
						"grayscale-100": ""
					}, null, 2)) : createCommentVNode("", true),
					props.iconImage ? (openBlock(), createElementBlock("img", {
						key: 2,
						src: props.iconImage,
						class: "menu-icon-status-item-icon-image",
						transition: "all ease-in-out duration-400",
						absolute: "",
						"right-0": "",
						"size-16": "",
						"translate-y-2": "",
						"grayscale-100": ""
					}, null, 8, _hoisted_9$9)) : createCommentVNode("", true)
				]),
				_: 1
			}, 8, ["to"]), createBaseVNode("div", _hoisted_10$7, [props.configured ? (openBlock(), createElementBlock("div", _hoisted_11$6)) : (openBlock(), createElementBlock("div", _hoisted_12$5))])]);
		};
	}
}), [["__scopeId", "data-v-15fbbe91"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/menu/radio-card-detail.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$42 = [
	"checked",
	"name",
	"value"
];
var _hoisted_2$34 = { class: "relative mr-3 mt-0.5 flex-shrink-0" };
var _hoisted_3$30 = { class: "w-full flex flex-col gap-2" };
var _hoisted_4$25 = { class: "flex items-center" };
var _hoisted_5$20 = {
	key: 0,
	class: "relative"
};
var _hoisted_6$16 = ["title"];
var _hoisted_7$13 = {
	key: 1,
	class: "mt-2"
};
//#endregion
//#region ../../packages/stage-ui/src/components/menu/radio-card-detail.vue
var radio_card_detail_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "radio-card-detail",
	props: /* @__PURE__ */ mergeModels({
		id: {},
		name: {},
		value: {},
		title: {},
		description: {},
		deprecated: {
			type: Boolean,
			default: false
		},
		showExpandCollapse: {
			type: Boolean,
			default: true
		},
		expandCollapseThreshold: { default: 100 },
		customInputValue: { default: "" },
		customInputPlaceholder: { default: "" },
		showCustomInput: {
			type: Boolean,
			default: false
		}
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const modelValue = useModel(__props, "modelValue");
		const isExpanded = ref(false);
		function toggleExpansion() {
			isExpanded.value = !isExpanded.value;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("label", {
				key: __props.id,
				class: normalizeClass(["form_radio-card-detail relative flex cursor-pointer items-start rounded-xl p-3 pr-[20px]", [
					modelValue.value === __props.value ? "bg-primary-50 dark:bg-primary-900/20 border-primary-100 dark:border-primary-900 hover:border-primary-500/30 dark:hover:border-primary-400/30" : "bg-white dark:bg-neutral-900/20 border-neutral-100 dark:border-neutral-900 hover:border-primary-500/30 dark:hover:border-primary-400/30",
					modelValue.value === __props.value ? "form_radio-card-detail-active" : "",
					__props.deprecated ? "opacity-60" : ""
				]]),
				transition: "all duration-200 ease-in-out",
				border: "2 solid"
			}, [
				withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
					checked: modelValue.value === __props.value,
					type: "radio",
					name: __props.name,
					value: __props.value,
					class: "absolute opacity-0"
				}, null, 8, _hoisted_1$42), [[vModelRadio, modelValue.value]]),
				createBaseVNode("div", _hoisted_2$34, [createBaseVNode("div", { class: normalizeClass(["size-5 border-2 rounded-full transition-colors duration-200", [modelValue.value === __props.value ? "border-primary-500 dark:border-primary-400" : "border-neutral-300 dark:border-neutral-600"]]) }, [createBaseVNode("div", { class: normalizeClass(["absolute left-1/2 top-1/2 size-3 rounded-full transition-opacity duration-200 -translate-x-1/2 -translate-y-1/2", [modelValue.value === __props.value ? "opacity-100 bg-primary-500 dark:bg-primary-400" : "opacity-0"]]) }, null, 2)], 2)]),
				createBaseVNode("div", _hoisted_3$30, [
					createBaseVNode("div", _hoisted_4$25, [createBaseVNode("span", { class: normalizeClass(["line-clamp-1 font-normal", [modelValue.value === __props.value ? "text-neutral-700 dark:text-neutral-300" : "text-neutral-700 dark:text-neutral-400"]]) }, toDisplayString(__props.title), 3)]),
					__props.description ? (openBlock(), createElementBlock("div", _hoisted_5$20, [createVNode(unref(transition_vertical_default), null, {
						default: withCtx(() => [!isExpanded.value || !__props.showExpandCollapse ? (openBlock(), createElementBlock("div", {
							key: 0,
							class: normalizeClass(["line-clamp-2 cursor-pointer text-xs", [modelValue.value === __props.value ? "text-neutral-600 dark:text-neutral-400" : "text-neutral-500 dark:text-neutral-500"]]),
							title: __props.description,
							onClick: withModifiers(toggleExpansion, ["prevent"])
						}, toDisplayString(__props.description), 11, _hoisted_6$16)) : (openBlock(), createElementBlock("div", {
							key: 1,
							class: normalizeClass(["cursor-pointer text-xs", [modelValue.value === __props.value ? "text-neutral-600 dark:text-neutral-400" : "text-neutral-500 dark:text-neutral-500"]]),
							onClick: withModifiers(toggleExpansion, ["prevent"])
						}, toDisplayString(__props.description), 3))]),
						_: 1
					}), __props.showExpandCollapse && __props.description.length > __props.expandCollapseThreshold ? (openBlock(), createElementBlock("button", {
						key: 0,
						class: "mt-0.5 inline-flex items-center text-xs text-primary-500 dark:text-primary-600",
						onClick: withModifiers(toggleExpansion, ["prevent"])
					}, [createBaseVNode("span", null, toDisplayString(isExpanded.value ? "Show less" : "Show more"), 1), createBaseVNode("div", { class: normalizeClass([{ "rotate-180": isExpanded.value }, "transition-transform duration-200"]) }, [..._cache[2] || (_cache[2] = [createBaseVNode("div", {
						"i-solar:alt-arrow-down-linear": "",
						"ml-0.5": "",
						"text-xs": ""
					}, null, -1)])], 2)])) : createCommentVNode("", true)])) : createCommentVNode("", true),
					__props.showCustomInput && modelValue.value === __props.value ? (openBlock(), createElementBlock("div", _hoisted_7$13, [createVNode(unref(input_default), {
						modelValue: modelValue.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => modelValue.value = $event),
						type: "text",
						class: "w-full border border-neutral-300 rounded bg-white px-2 py-1 text-sm dark:border-neutral-700 dark:bg-neutral-900",
						placeholder: __props.customInputPlaceholder
					}, null, 8, ["modelValue", "placeholder"])])) : createCommentVNode("", true)
				])
			], 2);
		};
	}
}), [["__scopeId", "data-v-e3061811"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/menu/radio-card-many-select.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$41 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["relative inline-flex w-full flex-shrink-0 items-center"])
};
var _hoisted_2$33 = ["placeholder"];
var _hoisted_3$29 = {
	key: 0,
	class: "text-sm text-neutral-500 dark:text-neutral-400"
};
//#endregion
//#region ../../packages/stage-ui/src/components/menu/radio-card-many-select.vue
var radio_card_many_select_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "radio-card-many-select",
	props: /* @__PURE__ */ mergeModels({
		items: {},
		columns: { default: 2 },
		searchable: {
			type: Boolean,
			default: true
		},
		searchPlaceholder: { default: "Search..." },
		searchNoResultsTitle: { default: "No results found" },
		searchNoResultsDescription: { default: "Try a different search term" },
		searchResultsText: { default: "{count} of {total} results" },
		customInputPlaceholder: { default: "Enter custom value" },
		expandButtonText: { default: "Show more" },
		collapseButtonText: { default: "Show less" },
		showMore: {
			type: Boolean,
			default: true
		},
		listClass: { default: "" },
		allowCustom: {
			type: Boolean,
			default: false
		},
		customOptionDescription: { default: "Custom Value" },
		expandedClass: {},
		fillAvailableHeight: {
			type: Boolean,
			default: false
		}
	}, {
		"modelValue": { required: true },
		"modelModifiers": {},
		"searchQuery": {},
		"searchQueryModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels(["update:customValue"], ["update:modelValue", "update:searchQuery"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const modelValue = useModel(__props, "modelValue");
		const searchQuery = useModel(__props, "searchQuery");
		const isListExpanded = ref(false);
		const customValue = ref("");
		const filteredItems = computed(() => {
			let result = [...props.items];
			if (modelValue.value && !props.items.some((i) => i.id.toLowerCase() === modelValue.value.toLowerCase())) result.unshift({
				id: modelValue.value,
				name: modelValue.value,
				description: props.customOptionDescription,
				customizable: false
			});
			if (searchQuery.value) {
				const query = searchQuery.value.toLowerCase();
				result = result.filter((item) => item.name.toLowerCase().includes(query) || item.description && item.description.toLowerCase().includes(query));
			}
			if (props.allowCustom && searchQuery.value) {
				const query = searchQuery.value;
				if (!result.some((i) => i.id.toLowerCase() === query.toLowerCase())) result.push({
					id: query,
					name: query,
					description: props.customOptionDescription,
					customizable: false
				});
			}
			return result;
		});
		const showExpandCollapseBtn = computed(() => {
			return filteredItems.value.length > props.columns;
		});
		/**
		* Centralized layout classes for every structural element.
		* `fillAvailableHeight` fills a flex parent and scrolls only the grid;
		* the default mode uses a max-height scroll cap or a horizontal collapsed strip.
		*/
		const layout = computed(() => {
			const fill = props.fillAvailableHeight;
			const expanded = isListExpanded.value;
			let scrollContainer;
			if (props.listClass) scrollContainer = `mb-2 ${props.listClass}`;
			else if (expanded) scrollContainer = fill ? "mb-2 min-h-0 flex-1 overflow-y-auto" : "mb-2 max-h-[calc(100dvh-22lh)] overflow-y-auto snap-y snap-proximity";
			else scrollContainer = fill ? "mb-2 flex-shrink-0" : "mb-2";
			return {
				root: fill ? "min-h-0 flex flex-1 flex-col" : "",
				itemsArea: fill ? "flex min-h-0 flex-1 flex-col gap-2" : "space-y-2",
				gridArea: fill ? "flex min-h-0 flex-1 flex-col" : "",
				scrollContainer,
				grid: expanded ? "grid grid-cols-1 gap-4 md:grid-cols-[repeat(var(--cols),minmax(0,1fr))]" : "grid gap-4 grid-flow-col auto-cols-[calc((100%-(var(--cols)-1)*1rem)/var(--cols))] overflow-x-auto scrollbar-none snap-x snap-proximity",
				gridItem: expanded && !fill ? "snap-start" : "",
				expandWrapper: fill ? "flex-shrink-0" : ""
			};
		});
		function updateCustomValue(value) {
			customValue.value = value;
			emit("update:customValue", value);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([
				"radio-card-detail-many-select",
				layout.value.root,
				isListExpanded.value ? props.expandedClass : ""
			]) }, [__props.searchable ? (openBlock(), createElementBlock("div", _hoisted_1$41, [_cache[4] || (_cache[4] = createBaseVNode("div", { class: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3" }, [createBaseVNode("div", { class: "i-solar:magnifer-line-duotone text-neutral-500 dark:text-neutral-400" })], -1)), withDirectives(createBaseVNode("input", {
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchQuery.value = $event),
				type: "search",
				class: normalizeClass([
					"w-full rounded-xl border-2 border-solid border-neutral-200 bg-white p-2.5 pl-10 text-sm outline-none",
					"transition-all duration-200 ease-in-out",
					"focus:border-primary-100 dark:border-neutral-800 dark:bg-neutral-900 dark:focus:border-primary-400/50"
				]),
				placeholder: __props.searchPlaceholder
			}, null, 8, _hoisted_2$33), [[vModelText, searchQuery.value]])])) : createCommentVNode("", true), createBaseVNode("div", { class: normalizeClass(["mt-4", layout.value.itemsArea]) }, [
				searchQuery.value ? (openBlock(), createElementBlock("div", _hoisted_3$29, toDisplayString(__props.searchResultsText.replace("{count}", filteredItems.value.length.toString()).replace("{total}", __props.items.length.toString())), 1)) : createCommentVNode("", true),
				searchQuery.value && filteredItems.value.length === 0 ? (openBlock(), createBlock(alert_default, {
					key: 1,
					type: "warning"
				}, {
					title: withCtx(() => [createTextVNode(toDisplayString(__props.searchNoResultsTitle), 1)]),
					content: withCtx(() => [createTextVNode(toDisplayString(__props.searchNoResultsDescription.replace("{query}", searchQuery.value)), 1)]),
					_: 1
				})) : createCommentVNode("", true),
				createBaseVNode("div", { class: normalizeClass(["relative", layout.value.gridArea]) }, [createBaseVNode("div", { class: normalizeClass(layout.value.scrollContainer) }, [createBaseVNode("div", {
					class: normalizeClass([layout.value.grid, "transition-all duration-200 ease-in-out"]),
					style: normalizeStyle({ "--cols": props.columns })
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredItems.value, (item) => {
					return openBlock(), createBlock(radio_card_detail_default, {
						id: item.id,
						key: item.id,
						modelValue: modelValue.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => modelValue.value = $event),
						value: item.id,
						title: item.name,
						description: item.description,
						deprecated: item.deprecated,
						"show-expand-collapse": __props.showMore,
						"expand-collapse-threshold": 100,
						"show-custom-input": item.customizable,
						"custom-input-value": customValue.value,
						"custom-input-placeholder": __props.customInputPlaceholder,
						name: "radio-card-detail-many-select",
						class: normalizeClass(layout.value.gridItem),
						"onUpdate:customInputValue": _cache[2] || (_cache[2] = ($event) => updateCustomValue($event))
					}, null, 8, [
						"id",
						"modelValue",
						"value",
						"title",
						"description",
						"deprecated",
						"show-expand-collapse",
						"show-custom-input",
						"custom-input-value",
						"custom-input-placeholder",
						"class"
					]);
				}), 128))], 6)], 2), showExpandCollapseBtn.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass([
						"rounded-xl bg-neutral-100 dark:bg-[rgba(0,0,0,0.3)]",
						isListExpanded.value ? "w-full" : "mt-4 w-full rounded-lg",
						layout.value.expandWrapper
					])
				}, [createBaseVNode("button", {
					class: normalizeClass([
						"w-full flex items-center justify-center gap-2 rounded-lg py-2",
						"transition-all duration-200 ease-in-out",
						isListExpanded.value ? "bg-primary-500 text-white hover:bg-primary-600" : "bg-white hover:bg-neutral-100 dark:bg-neutral-900 dark:hover:bg-neutral-800"
					]),
					onClick: _cache[3] || (_cache[3] = ($event) => isListExpanded.value = !isListExpanded.value)
				}, [createBaseVNode("span", null, toDisplayString(isListExpanded.value ? __props.collapseButtonText : __props.expandButtonText), 1), createBaseVNode("div", { class: normalizeClass([
					"i-solar:alt-arrow-down-linear text-lg",
					"transition-transform duration-200 ease-in-out",
					isListExpanded.value ? "rotate-180" : ""
				]) }, null, 2)], 2)], 2)) : createCommentVNode("", true)], 2)
			], 2)], 2);
		};
	}
}), [["__scopeId", "data-v-620aa78a"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/menu/radio-card-simple.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$40 = [
	"checked",
	"name",
	"value"
];
var _hoisted_2$32 = {
	flex: "~ col",
	"min-h-16": "",
	"w-full": "",
	"items-start": "",
	"justify-center": "",
	"pb-2": "",
	"pl-5": "",
	"pr-4": "",
	"pt-2": ""
};
var _hoisted_3$28 = ["title"];
var _hoisted_4$24 = {
	key: 0,
	class: "absolute right-2 top-2 z-10"
};
var _hoisted_5$19 = {
	key: 1,
	class: "absolute bottom-2 right-2 z-10"
};
//#endregion
//#region ../../packages/stage-ui/src/components/menu/radio-card-simple.vue
var radio_card_simple_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "radio-card-simple",
	props: /* @__PURE__ */ mergeModels({
		id: {},
		name: {},
		value: {},
		title: {},
		description: {}
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const modelValue = useModel(__props, "modelValue");
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("label", {
				key: __props.id,
				border: "2px solid",
				class: normalizeClass(["form_radio-card-simple relative", [modelValue.value === __props.value ? "bg-primary-50 dark:bg-primary-900/20 border-primary-100 dark:border-primary-900 hover:border-primary-500/30 dark:hover:border-primary-400/30" : "bg-white dark:bg-neutral-900/20 border-neutral-100 dark:border-neutral-900 hover:border-primary-500/30 dark:hover:border-primary-400/30", modelValue.value === __props.value ? "form_radio-card-simple-active" : ""]]),
				transition: "all duration-200 ease-in-out",
				flex: "~ col",
				block: "",
				"min-w-50": "",
				"w-fit": "",
				"cursor-pointer": "",
				"items-start": "",
				"rounded-xl": "",
				"p-4": "",
				"text-left": ""
			}, [
				withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
					checked: modelValue.value === __props.value,
					type: "radio",
					name: __props.name,
					value: __props.value,
					class: "absolute opacity-0 [&:checked+div]:border-primary-500 [&:checked+div_.radio-dot]:opacity-100 dark:[&:checked+div]:border-primary-400"
				}, null, 8, _hoisted_1$40), [[vModelRadio, modelValue.value]]),
				_cache[1] || (_cache[1] = createBaseVNode("div", {
					class: "radio-circle absolute left-2 top-2 size-5 rounded-full",
					border: "2 solid neutral-300 dark:neutral-600",
					transition: "all duration-200 ease-in-out"
				}, [createBaseVNode("div", {
					class: "radio-dot absolute left-1/2 top-1/2 size-3 rounded-full opacity-0 -translate-x-1/2 -translate-y-1/2",
					transition: "all duration-200 ease-in-out",
					bg: "primary-500 dark:primary-400"
				})], -1)),
				createBaseVNode("div", _hoisted_2$32, [createBaseVNode("span", {
					class: normalizeClass(["radio-item-name font-normal", [modelValue.value === __props.value ? "text-neutral-700 dark:text-neutral-300" : "text-neutral-500 dark:text-neutral-500"]]),
					text: "md",
					transition: "all duration-200 ease-in-out"
				}, toDisplayString(__props.title), 3), __props.description ? (openBlock(), createElementBlock("span", {
					key: 0,
					class: normalizeClass(["radio-item-description line-clamp-2", [modelValue.value === __props.value ? "text-neutral-600 dark:text-neutral-400" : "text-neutral-400 dark:text-neutral-600"]]),
					text: "xs",
					transition: "all duration-200 ease-in-out",
					title: __props.description
				}, toDisplayString(__props.description), 11, _hoisted_3$28)) : createCommentVNode("", true)]),
				_cache[2] || (_cache[2] = createBaseVNode("div", {
					class: "bg-dotted-neutral-200/80 dark:bg-dotted-neutral-700/50 [input:checked~&]:bg-dotted-primary-300/50 dark:[input:checked~&]:bg-dotted-primary-200/20",
					absolute: "",
					"inset-0": "",
					"z--1": "",
					style: {
						"background-size": "10px 10px",
						"mask-image": "linear-gradient(165deg, white 30%, transparent 50%)"
					}
				}, null, -1)),
				_ctx.$slots.topRight ? (openBlock(), createElementBlock("div", _hoisted_4$24, [renderSlot(_ctx.$slots, "topRight", {}, void 0, true)])) : createCommentVNode("", true),
				_ctx.$slots.bottomRight ? (openBlock(), createElementBlock("div", _hoisted_5$19, [renderSlot(_ctx.$slots, "bottomRight", {}, void 0, true)])) : createCommentVNode("", true)
			], 2);
		};
	}
}), [["__scopeId", "data-v-dc45b094"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/menu/voice-card.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$39 = { class: "p-3" };
var _hoisted_2$31 = { class: "flex items-start" };
var _hoisted_3$27 = [
	"checked",
	"name",
	"value"
];
var _hoisted_4$23 = { class: "relative mr-3 mt-0.5 flex-shrink-0" };
var _hoisted_5$18 = {
	key: 0,
	class: "i-solar:pause-circle-bold-duotone text-xl text-neutral-400 dark:text-neutral-500"
};
var _hoisted_6$15 = {
	key: 1,
	class: "i-solar:play-circle-bold-duotone text-xl text-neutral-400 dark:text-neutral-500"
};
var _hoisted_7$12 = { class: "flex-1 cursor-pointer" };
var _hoisted_8$10 = { class: "flex items-center" };
var _hoisted_9$8 = {
	key: 0,
	class: "mt-1 flex flex-wrap gap-1"
};
var _hoisted_10$6 = {
	key: 1,
	class: "mt-3"
};
var _hoisted_11$5 = { relative: "" };
var _hoisted_12$4 = {
	key: 0,
	class: "h-16 px-3 pb-2"
};
//#endregion
//#region ../../packages/stage-ui/src/components/menu/voice-card.vue
var voice_card_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "voice-card",
	props: /* @__PURE__ */ mergeModels({
		name: {},
		voice: {},
		currentlyPlayingId: {},
		customInputPlaceholder: { default: "Enter custom voice name" },
		showVisualizer: {
			type: Boolean,
			default: true
		},
		audioStream: { default: null }
	}, {
		"voice-id": {
			required: false,
			default: ""
		},
		"voice-idModifiers": {},
		"custom-voice-name": {
			required: false,
			default: ""
		},
		"custom-voice-nameModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels(["togglePlayback"], ["update:voice-id", "update:custom-voice-name"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const voiceId = useModel(__props, "voice-id");
		const customVoiceName = useModel(__props, "custom-voice-name");
		function getPreviewUrl(voice) {
			return voice.previewURL || voice.preview_audio_url;
		}
		function formatVoiceAttributes(voice) {
			const attributes = [];
			if (voice.labels?.gender) attributes.push(voice.labels.gender);
			if (voice.labels?.age) attributes.push(voice.labels.age);
			if (voice.labels?.accent) attributes.push(voice.labels.accent);
			if (voice.languages && voice.languages.length > 0) {
				const languageNames = voice.languages.map((lang) => lang.name).join(", ");
				attributes.push(languageNames);
			}
			return attributes;
		}
		function togglePlayback() {
			emit("togglePlayback", props.voice);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("label", {
				border: "2px solid",
				class: normalizeClass(["scroll-snap-align-start form_voice-card relative flex flex-col overflow-hidden rounded-xl", [voiceId.value === props.voice.id ? "bg-primary-50 dark:bg-primary-900/20 border-primary-100 dark:border-primary-900 hover:border-primary-500/30 dark:hover:border-primary-400/30" : "bg-white dark:bg-neutral-900/20 border-neutral-100 dark:border-neutral-900 hover:border-primary-500/30 dark:hover:border-primary-400/30", voiceId.value === props.voice.id ? "form_voice-card-active" : ""]]),
				transition: "all duration-200 ease-in-out"
			}, [createBaseVNode("div", _hoisted_1$39, [createBaseVNode("div", _hoisted_2$31, [
				withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => voiceId.value = $event),
					checked: voiceId.value === props.voice.id,
					type: "radio",
					name: __props.name,
					value: props.voice.id,
					class: "absolute cursor-pointer opacity-0"
				}, null, 8, _hoisted_3$27), [[vModelRadio, voiceId.value]]),
				createBaseVNode("div", _hoisted_4$23, [createBaseVNode("div", { class: normalizeClass(["size-5 border-2 rounded-full transition-colors duration-200", [voiceId.value === props.voice.id ? "border-primary-500 dark:border-primary-400" : "border-neutral-300 dark:border-neutral-600"]]) }, [createBaseVNode("div", { class: normalizeClass(["absolute left-1/2 top-1/2 size-3 rounded-full transition-opacity duration-200 -translate-x-1/2 -translate-y-1/2", [voiceId.value === props.voice.id ? "opacity-100 bg-primary-500 dark:bg-primary-400" : "opacity-0"]]) }, null, 2)], 2)]),
				getPreviewUrl(__props.voice) ? (openBlock(), createElementBlock("button", {
					key: 0,
					absolute: "",
					"right-0": "",
					top: "0",
					"z-3": "",
					class: normalizeClass(["translate-x-[-50%] translate-y-[50%]", [__props.currentlyPlayingId === __props.voice.id ? "text-white dark:text-white" : ""]]),
					onClick: togglePlayback
				}, [__props.currentlyPlayingId === __props.voice.id ? (openBlock(), createElementBlock("div", _hoisted_5$18)) : (openBlock(), createElementBlock("div", _hoisted_6$15))], 2)) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_7$12, [
					createBaseVNode("div", _hoisted_8$10, [createBaseVNode("span", { class: normalizeClass(["line-clamp-1 font-medium", [voiceId.value === __props.voice.id ? "text-neutral-700 dark:text-neutral-300" : "text-neutral-700 dark:text-neutral-400"]]) }, toDisplayString(__props.voice.name), 3)]),
					formatVoiceAttributes(__props.voice).length > 0 ? (openBlock(), createElementBlock("div", _hoisted_9$8, [(openBlock(true), createElementBlock(Fragment, null, renderList(formatVoiceAttributes(__props.voice), (attribute, attrIndex) => {
						return openBlock(), createElementBlock("span", {
							key: attrIndex,
							class: normalizeClass(["inline-flex items-center rounded-md px-1.5 py-0.5 text-xs", [voiceId.value === __props.voice.id ? "bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400" : "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"]])
						}, toDisplayString(attribute), 3);
					}), 128))])) : createCommentVNode("", true),
					__props.voice.customizable && voiceId.value === __props.voice.id ? (openBlock(), createElementBlock("div", _hoisted_10$6, [createVNode(unref(input_default), {
						modelValue: customVoiceName.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => customVoiceName.value = $event),
						type: "text",
						class: "w-full border border-neutral-300 rounded bg-white px-2 py-1 text-sm dark:border-neutral-700 dark:bg-neutral-900",
						placeholder: __props.customInputPlaceholder
					}, null, 8, ["modelValue", "placeholder"])])) : createCommentVNode("", true),
					__props.voice.description ? (openBlock(), createElementBlock("div", {
						key: 2,
						class: normalizeClass(["line-clamp-2 mt-1 text-xs", [voiceId.value === __props.voice.id ? "text-neutral-600 dark:text-neutral-400" : "text-neutral-500 dark:text-neutral-500"]])
					}, toDisplayString(__props.voice.description), 3)) : createCommentVNode("", true)
				])
			])]), createBaseVNode("div", _hoisted_11$5, [createVNode(unref(transition_vertical_default), null, {
				default: withCtx(() => [__props.showVisualizer && __props.currentlyPlayingId === __props.voice.id && __props.audioStream ? (openBlock(), createElementBlock("div", _hoisted_12$4, [createVNode(unref(audio_spectrum_default), {
					stream: __props.audioStream,
					bars: 24,
					"min-freq": 60,
					"max-freq": 4e3
				}, {
					default: withCtx(({ frequencies }) => [createVNode(unref(audio_spectrum_visualizer_default), {
						frequencies,
						"bars-class": voiceId.value === __props.voice.id ? "bg-primary-500 dark:bg-primary-400" : "bg-neutral-400 dark:bg-neutral-600"
					}, null, 8, ["frequencies", "bars-class"])]),
					_: 1
				}, 8, ["stream"])])) : createCommentVNode("", true)]),
				_: 1
			})])], 2);
		};
	}
}), [["__scopeId", "data-v-71c8a34c"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/menu/voice-card-many-select.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$38 = { class: "voice-preview-player" };
var _hoisted_2$30 = {
	key: 0,
	class: "relative",
	"inline-flex": "~",
	"w-full": "",
	"items-center": ""
};
var _hoisted_3$26 = ["placeholder"];
var _hoisted_4$22 = { class: "mt-4 space-y-2" };
var _hoisted_5$17 = {
	key: 0,
	class: "text-sm text-neutral-500 dark:text-neutral-400"
};
var _hoisted_6$14 = { class: "relative" };
//#endregion
//#region ../../packages/stage-ui/src/components/menu/voice-card-many-select.vue
var voice_card_many_select_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "voice-card-many-select",
	props: /* @__PURE__ */ mergeModels({
		voices: {},
		columns: { default: 2 },
		searchable: {
			type: Boolean,
			default: true
		},
		searchPlaceholder: { default: "Search voices..." },
		searchNoResultsTitle: { default: "No voices found" },
		searchNoResultsDescription: { default: "Try a different search term" },
		searchResultsText: { default: "{count} of {total} voices" },
		unsupportedVoiceWarningTitle: { default: "No voices" },
		unsupportedVoiceWarningContent: { default: "Try a different model or provider. We are working on supporting all the voice for this model as quickly as possible. If you need it urgently, please let us know on GitHub." },
		customInputPlaceholder: { default: "Enter custom voice name" },
		expandButtonText: { default: "Show more" },
		collapseButtonText: { default: "Show less" },
		playButtonText: { default: "Play sample" },
		pauseButtonText: { default: "Pause" },
		showVisualizer: {
			type: Boolean,
			default: true
		},
		listClass: { default: "" }
	}, {
		"search-query": {
			required: false,
			default: ""
		},
		"search-queryModifiers": {},
		"voice-id": {
			required: false,
			default: ""
		},
		"voice-idModifiers": {}
	}),
	emits: ["update:search-query", "update:voice-id"],
	setup(__props) {
		const props = __props;
		const isListExpanded = ref(false);
		const currentlyPlayingId = ref();
		const audioElements = ref(/* @__PURE__ */ new Map());
		const audioStreams = ref(/* @__PURE__ */ new Map());
		const audioContexts = ref(/* @__PURE__ */ new Map());
		const audioSources = ref(/* @__PURE__ */ new Map());
		const sharedAudioContext = ref(null);
		function initAudioContext() {
			if (!sharedAudioContext.value) sharedAudioContext.value = new (window.AudioContext || window.webkitAudioContext)();
			return sharedAudioContext.value;
		}
		const searchQuery = useModel(__props, "search-query");
		const voiceId = useModel(__props, "voice-id");
		const filteredVoices = computed(() => {
			if (!searchQuery.value) return props.voices;
			const query = searchQuery.value.toLowerCase();
			return props.voices.filter((voice) => {
				const nameMatch = voice.name.toLowerCase().includes(query);
				const descMatch = voice.description && voice.description.toLowerCase().includes(query);
				const tagMatch = voice.tags && voice.tags.some((tag) => tag.toLowerCase().includes(query));
				const labelMatch = voice.labels && Object.values(voice.labels).some((value) => typeof value === "string" && value.toLowerCase().includes(query));
				const langMatch = voice.languages && voice.languages.some((lang) => lang.name.toLowerCase().includes(query) || lang.code.toLowerCase().includes(query));
				return nameMatch || descMatch || tagMatch || labelMatch || langMatch;
			});
		});
		const showExpandCollapseBtn = computed(() => {
			return filteredVoices.value.length > props.columns;
		});
		function getPreviewUrl(voice) {
			return voice.previewURL || voice.preview_audio_url;
		}
		function getAudioElement(voice) {
			const previewUrl = getPreviewUrl(voice);
			if (!previewUrl) return null;
			if (audioElements.value.has(voice.id)) return audioElements.value.get(voice.id) || null;
			const audio = new Audio(previewUrl);
			if (props.showVisualizer) audio.crossOrigin = "anonymous";
			audio.preload = "auto";
			audio.addEventListener("ended", () => {
				if (currentlyPlayingId.value === voice.id) {
					currentlyPlayingId.value = void 0;
					const stream = audioStreams.value.get(voice.id);
					if (stream) {
						stream.getTracks().forEach((track) => track.stop());
						audioStreams.value.delete(voice.id);
					}
				}
			});
			audioElements.value.set(voice.id, audio);
			return audio;
		}
		function createAudioStream(audio, voiceId) {
			try {
				if (audioStreams.value.has(voiceId)) return audioStreams.value.get(voiceId) || null;
				const audioContext = initAudioContext();
				if (audioSources.value.has(voiceId)) {
					const source = audioSources.value.get(voiceId);
					const destination = audioContext.createMediaStreamDestination();
					source.connect(destination);
					const stream = destination.stream;
					audioStreams.value.set(voiceId, stream);
					return stream;
				}
				const source = audioContext.createMediaElementSource(audio);
				audioSources.value.set(voiceId, source);
				source.connect(audioContext.destination);
				const destination = audioContext.createMediaStreamDestination();
				source.connect(destination);
				const stream = destination.stream;
				audioStreams.value.set(voiceId, stream);
				return stream;
			} catch (error) {
				console.error("Failed to create audio stream for visualizer:", error);
				return null;
			}
		}
		function togglePlayback(voice) {
			try {
				if (!getPreviewUrl(voice)) return;
				const audio = getAudioElement(voice);
				if (!audio) return;
				if (currentlyPlayingId.value === voice.id) {
					audio.pause();
					currentlyPlayingId.value = void 0;
					const stream = audioStreams.value.get(voice.id);
					if (stream) {
						stream.getTracks().forEach((track) => track.stop());
						audioStreams.value.delete(voice.id);
					}
					return;
				}
				if (currentlyPlayingId.value) {
					const currentAudio = audioElements.value.get(currentlyPlayingId.value);
					if (currentAudio) currentAudio.pause();
					const stream = audioStreams.value.get(currentlyPlayingId.value);
					if (stream) {
						stream.getTracks().forEach((track) => track.stop());
						audioStreams.value.delete(currentlyPlayingId.value);
					}
				}
				if (props.showVisualizer && !audioStreams.value.has(voice.id)) createAudioStream(audio, voice.id);
				audio.currentTime = 0;
				audio.play().catch((error) => {
					console.error("Failed to play audio:", error);
				});
				currentlyPlayingId.value = voice.id;
			} catch (err) {
				console.error(err);
				currentlyPlayingId.value = void 0;
			}
		}
		function cleanup() {
			audioElements.value.forEach((audio) => {
				audio.pause();
				audio.src = "";
			});
			audioElements.value.clear();
			audioStreams.value.forEach((stream) => {
				stream.getTracks().forEach((track) => track.stop());
			});
			audioStreams.value.clear();
			audioContexts.value.forEach((context) => {
				if (context.state !== "closed") context.close();
			});
			audioContexts.value.clear();
			audioSources.value.clear();
			currentlyPlayingId.value = void 0;
		}
		watch(searchQuery, () => {
			if (currentlyPlayingId.value) {
				const audio = audioElements.value.get(currentlyPlayingId.value);
				if (audio) audio.pause();
				const stream = audioStreams.value.get(currentlyPlayingId.value);
				if (stream) {
					stream.getTracks().forEach((track) => track.stop());
					audioStreams.value.delete(currentlyPlayingId.value);
				}
				currentlyPlayingId.value = void 0;
			}
		});
		onBeforeUnmount(cleanup);
		const customVoiceName = ref("");
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$38, [__props.searchable ? (openBlock(), createElementBlock("div", _hoisted_2$30, [_cache[4] || (_cache[4] = createBaseVNode("div", { class: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3" }, [createBaseVNode("div", {
				"i-solar:magnifer-line-duotone": "",
				class: "text-neutral-500 dark:text-neutral-400"
			})], -1)), withDirectives(createBaseVNode("input", {
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchQuery.value = $event),
				type: "search",
				class: "w-full rounded-xl p-2.5 pl-10 text-sm outline-none",
				border: "focus:primary-100 dark:focus:primary-400/50 2 solid neutral-200 dark:neutral-800",
				transition: "all duration-200 ease-in-out",
				bg: "white dark:neutral-900",
				placeholder: __props.searchPlaceholder
			}, null, 8, _hoisted_3$26), [[vModelText, searchQuery.value]])])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_4$22, [
				searchQuery.value ? (openBlock(), createElementBlock("div", _hoisted_5$17, toDisplayString(__props.searchResultsText.replace("{count}", filteredVoices.value.length.toString()).replace("{total}", __props.voices.length.toString())), 1)) : createCommentVNode("", true),
				searchQuery.value && filteredVoices.value.length === 0 ? (openBlock(), createBlock(alert_default, {
					key: 1,
					type: "warning"
				}, {
					title: withCtx(() => [createTextVNode(toDisplayString(__props.searchNoResultsTitle), 1)]),
					content: withCtx(() => [createTextVNode(toDisplayString(__props.searchNoResultsDescription.replace("{query}", searchQuery.value)), 1)]),
					_: 1
				})) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_6$14, [createBaseVNode("div", {
					class: normalizeClass([
						"grid gap-4 mb-2",
						isListExpanded.value ? "grid-cols-1 md:grid-cols-[repeat(var(--cols),minmax(0,1fr))] snap-y snap-proximity" : "grid-flow-col auto-cols-[calc((100%-(var(--cols)-1)*1rem)/var(--cols))] overflow-x-auto scrollbar-none snap-x snap-proximity",
						...props.listClass ? typeof props.listClass === "string" ? [props.listClass] : props.listClass : isListExpanded.value ? ["max-h-[calc(100dvh-7lh)] overflow-y-auto"] : []
					]),
					transition: "all duration-200 ease-in-out",
					style: normalizeStyle({ "--cols": props.columns })
				}, [!searchQuery.value && filteredVoices.value.length === 0 ? (openBlock(), createBlock(alert_default, {
					key: 0,
					type: "warning"
				}, {
					title: withCtx(() => [createTextVNode(toDisplayString(__props.unsupportedVoiceWarningTitle), 1)]),
					content: withCtx(() => [createTextVNode(toDisplayString(__props.unsupportedVoiceWarningContent), 1)]),
					_: 1
				})) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(filteredVoices.value, (voice) => {
					return openBlock(), createBlock(voice_card_default, {
						key: voice.id,
						"voice-id": voiceId.value,
						"onUpdate:voiceId": _cache[1] || (_cache[1] = ($event) => voiceId.value = $event),
						"custom-voice-name": customVoiceName.value,
						"onUpdate:customVoiceName": _cache[2] || (_cache[2] = ($event) => customVoiceName.value = $event),
						name: "voice",
						class: "snap-start",
						voice,
						"currently-playing-id": currentlyPlayingId.value,
						"custom-input-placeholder": __props.customInputPlaceholder,
						"show-visualizer": __props.showVisualizer,
						"audio-stream": audioStreams.value.get(voice.id),
						onTogglePlayback: togglePlayback
					}, null, 8, [
						"voice-id",
						"custom-voice-name",
						"voice",
						"currently-playing-id",
						"custom-input-placeholder",
						"show-visualizer",
						"audio-stream"
					]);
				}), 128))], 6), showExpandCollapseBtn.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					bg: "neutral-100 dark:[rgba(0,0,0,0.3)]",
					"rounded-xl": "",
					class: normalizeClass([isListExpanded.value ? "w-full" : "mt-4 w-full rounded-lg"])
				}, [createBaseVNode("button", {
					"w-full": "",
					flex: "",
					"items-center": "",
					"justify-center": "",
					"gap-2": "",
					"rounded-lg": "",
					"py-2": "",
					transition: "all duration-200 ease-in-out",
					class: normalizeClass([isListExpanded.value ? "bg-primary-500 hover:bg-primary-600 text-white" : "bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800"]),
					onClick: _cache[3] || (_cache[3] = ($event) => isListExpanded.value = !isListExpanded.value)
				}, [createBaseVNode("span", null, toDisplayString(isListExpanded.value ? __props.collapseButtonText : __props.expandButtonText), 1), createBaseVNode("div", {
					class: normalizeClass([isListExpanded.value ? "rotate-180" : "", "text-lg"]),
					"i-solar:alt-arrow-down-linear": "",
					transition: "transform duration-200 ease-in-out"
				}, null, 2)], 2)], 2)) : createCommentVNode("", true)])
			])]);
		};
	}
}), [["__scopeId", "data-v-97282e8e"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/misc/error-container.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$37 = { class: "whitespace-pre-wrap break-all" };
//#endregion
//#region ../../packages/stage-ui/src/components/misc/error-container.vue
var error_container_default = /* @__PURE__ */ defineComponent({
	__name: "error-container",
	props: {
		title: {},
		error: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(alert_default, { type: "error" }, createSlots({
				title: withCtx(() => [createTextVNode(toDisplayString(__props.title), 1)]),
				_: 2
			}, [__props.error ? {
				name: "content",
				fn: withCtx(() => [createBaseVNode("pre", _hoisted_1$37, toDisplayString(String(__props.error)), 1)]),
				key: "0"
			} : void 0]), 1024);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/misc/profile-switcher-popover.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$36 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["profile-switcher-select-overlay", "relative inline-flex"])
};
var _hoisted_2$29 = { class: /* @__PURE__ */ normalizeClass([
	"min-w-0",
	"flex",
	"items-center",
	"gap-2",
	"p-1"
]) };
var _hoisted_3$25 = { class: /* @__PURE__ */ normalizeClass([
	"min-w-0",
	"flex",
	"flex-1",
	"items-center",
	"gap-2.5",
	"py-1"
]) };
var _hoisted_4$21 = { class: /* @__PURE__ */ normalizeClass([
	"min-w-0",
	"flex",
	"items-center",
	"gap-2",
	"px-1 py-1.5"
]) };
var _hoisted_5$16 = { class: /* @__PURE__ */ normalizeClass([
	"min-w-0",
	"flex",
	"flex-1",
	"items-center",
	"gap-2.5",
	"py-1"
]) };
var _hoisted_6$13 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-2"]) };
var _hoisted_7$11 = ["placeholder"];
var CREATE_PROFILE_ACTION = "__create-profile__";
var MANAGE_PROFILE_ACTION = "__manage-profile__";
//#endregion
//#region ../../packages/stage-ui/src/components/misc/profile-switcher-popover.vue
var profile_switcher_popover_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "profile-switcher-popover",
	props: /* @__PURE__ */ mergeModels({ placement: { default: "down" } }, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels(["manage"], ["update:open"]),
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const open = useModel(__props, "open");
		const { t } = useI18n();
		const cardStore = useAiriCardStore();
		const { cards, activeCardId, activeCard } = storeToRefs(cardStore);
		const creatingNew = ref(false);
		const newProfileName = ref("");
		const nameInputRef = ref();
		const containerRef = ref();
		const cardsList = computed(() => Array.from(cards.value.entries()).map(([id, card]) => ({
			id,
			name: card.name
		})));
		const selectedProfile = ref(activeCardId.value);
		const isDuplicateName = computed(() => {
			const name = newProfileName.value.trim();
			return name !== "" && Array.from(cards.value.values()).some((card) => card.name === name);
		});
		const selectOptions = computed(() => [{
			groupLabel: cardsList.value.length ? void 0 : t("stage.profile-switcher.no-profiles"),
			children: cardsList.value.map((card) => ({
				label: card.name,
				value: card.id,
				icon: card.id === activeCardId.value ? "i-solar:check-circle-bold-duotone" : "i-solar:emoji-funny-square-broken"
			}))
		}, {
			groupLabel: "",
			children: [{
				label: t("stage.profile-switcher.save-as-new"),
				value: CREATE_PROFILE_ACTION,
				icon: "i-solar:add-circle-bold-duotone"
			}, {
				label: t("stage.profile-switcher.manage"),
				value: MANAGE_PROFILE_ACTION,
				icon: "i-solar:settings-minimalistic-bold-duotone"
			}]
		}]);
		watch(open, (isOpen) => {
			if (!isOpen) cancelCreate();
		});
		watch(activeCardId, (value) => {
			selectedProfile.value = value;
		}, { immediate: true });
		watch(selectedProfile, (value, previousValue) => {
			if (!value || value === previousValue) return;
			handleSelection(value);
		});
		onClickOutside(containerRef, () => {
			open.value = false;
			cancelCreate();
		});
		function handleSelection(value) {
			if (value === CREATE_PROFILE_ACTION) {
				selectedProfile.value = activeCardId.value;
				showCreateInput();
				return;
			}
			if (value === MANAGE_PROFILE_ACTION) {
				selectedProfile.value = activeCardId.value;
				handleManage();
				return;
			}
			activeCardId.value = value;
		}
		async function showCreateInput() {
			open.value = false;
			creatingNew.value = true;
			newProfileName.value = activeCard.value?.name ?? "";
			await nextTick();
			nameInputRef.value?.focus();
			nameInputRef.value?.select();
		}
		function confirmCreate() {
			const current = activeCard.value;
			const name = newProfileName.value.trim();
			if (!current || !name || isDuplicateName.value) return;
			activeCardId.value = cardStore.addCard({
				...structuredClone(toRaw(current)),
				name
			});
			cancelCreate();
		}
		function cancelCreate() {
			creatingNew.value = false;
			newProfileName.value = "";
		}
		function handleManage() {
			open.value = false;
			cancelCreate();
			emit("manage");
		}
		function toggleOpen() {
			open.value = !open.value;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "containerRef",
				ref: containerRef,
				class: normalizeClass(["relative inline-flex flex-col items-end gap-2"])
			}, [_ctx.$slots.default ? (openBlock(), createElementBlock("div", _hoisted_1$36, [renderSlot(_ctx.$slots, "default", {
				open: open.value,
				toggle: toggleOpen,
				activeCard: unref(activeCard)
			}, void 0, true), createVNode(unref(select_default), {
				modelValue: selectedProfile.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedProfile.value = $event),
				open: open.value,
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => open.value = $event),
				options: selectOptions.value,
				placeholder: unref(t)("stage.profile-switcher.no-profile"),
				"content-min-width": 224
			}, {
				value: withCtx(({ option, placeholder }) => [createBaseVNode("div", _hoisted_2$29, [createBaseVNode("div", { class: normalizeClass(["size-6 shrink-0", option?.value === unref(activeCardId) ? "i-solar:check-circle-bold-duotone text-primary-500" : option?.icon ?? "i-solar:emoji-funny-square-broken text-neutral-400"]) }, null, 2), createBaseVNode("span", { class: normalizeClass([
					"block truncate",
					"text-sm",
					"select-none",
					option ? "text-neutral-700 dark:text-neutral-200" : "text-neutral-400 dark:text-neutral-500"
				]) }, toDisplayString(option?.label ?? placeholder), 3)])]),
				option: withCtx(({ option }) => [createBaseVNode("div", _hoisted_3$25, [option.icon ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass([
						"size-5 shrink-0",
						option.value === unref(activeCardId) ? "text-primary-500" : "text-neutral-400",
						option.icon
					])
				}, null, 2)) : createCommentVNode("", true), createBaseVNode("span", { class: normalizeClass([
					"inline-block w-full flex-1",
					"truncate",
					"text-sm",
					"select-none",
					option.value === unref(activeCardId) ? "text-primary-700 dark:text-primary-300" : ""
				]) }, toDisplayString(option.label), 3)])]),
				_: 1
			}, 8, [
				"modelValue",
				"open",
				"options",
				"placeholder"
			])])) : (openBlock(), createBlock(unref(select_default), {
				key: 1,
				modelValue: selectedProfile.value,
				"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => selectedProfile.value = $event),
				open: open.value,
				"onUpdate:open": _cache[3] || (_cache[3] = ($event) => open.value = $event),
				options: selectOptions.value,
				placeholder: unref(t)("stage.profile-switcher.no-profile"),
				"content-min-width": 224,
				variant: "blurry",
				shape: "rounded"
			}, {
				value: withCtx(({ option, placeholder }) => [createBaseVNode("div", _hoisted_4$21, [createBaseVNode("div", { class: normalizeClass(["size-6 shrink-0", option?.value === unref(activeCardId) ? "i-solar:check-circle-bold-duotone text-primary-500" : option?.icon ?? "i-solar:emoji-funny-square-broken text-neutral-400"]) }, null, 2), createBaseVNode("span", { class: normalizeClass([
					"inline-block w-full flex-1",
					"text-sm",
					"select-none",
					option ? "text-neutral-700 dark:text-neutral-200" : "text-neutral-400 dark:text-neutral-500"
				]) }, toDisplayString(option?.label ?? placeholder), 3)])]),
				option: withCtx(({ option }) => [createBaseVNode("div", _hoisted_5$16, [option.icon ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass([
						"size-5 shrink-0",
						option.value === unref(activeCardId) ? "text-primary-500" : "text-neutral-400",
						option.icon
					])
				}, null, 2)) : createCommentVNode("", true), createBaseVNode("span", { class: normalizeClass([
					"inline-block w-full flex-1",
					"truncate",
					"text-sm",
					"select-none",
					option.value === unref(activeCardId) ? "text-primary-700 dark:text-primary-300" : ""
				]) }, toDisplayString(option.label), 3)])]),
				_: 1
			}, 8, [
				"modelValue",
				"open",
				"options",
				"placeholder"
			])), createVNode(Transition, {
				"enter-active-class": "transition-[opacity,transform] duration-150 ease-out",
				"enter-from-class": "opacity-0 scale-95",
				"enter-to-class": "opacity-100 scale-100",
				"leave-active-class": "transition-[opacity,transform] duration-100 ease-in",
				"leave-from-class": "opacity-100 scale-100",
				"leave-to-class": "opacity-0 scale-95"
			}, {
				default: withCtx(() => [creatingNew.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass([
						"absolute right-0 z-[10011] w-56 rounded-xl border-2 p-2 shadow-sm backdrop-blur-xl",
						__props.placement === "up" ? "bottom-full mb-2 origin-bottom-right" : "top-full mt-2 origin-top-right",
						"border-neutral-200 bg-white/95 dark:border-neutral-800 dark:bg-neutral-900/95"
					])
				}, [createBaseVNode("div", _hoisted_6$13, [
					withDirectives(createBaseVNode("input", {
						ref_key: "nameInputRef",
						ref: nameInputRef,
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => newProfileName.value = $event),
						type: "text",
						placeholder: unref(t)("stage.profile-switcher.new-profile-name"),
						class: normalizeClass([
							"min-w-0 flex-1 rounded-lg border-2 px-2 py-1 text-sm outline-none transition-colors",
							"bg-neutral-50 text-neutral-800 placeholder:text-neutral-400",
							"dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-500",
							isDuplicateName.value ? "border-red-400 dark:border-red-600" : "border-neutral-100 focus:border-primary-300 dark:border-neutral-900 dark:focus:border-primary-400/50"
						]),
						onKeydown: [withKeys(confirmCreate, ["enter"]), withKeys(cancelCreate, ["escape"])]
					}, null, 42, _hoisted_7$11), [[vModelText, newProfileName.value]]),
					createBaseVNode("button", {
						class: normalizeClass([
							"shrink-0 p-1.5 transition",
							"text-primary-500 hover:text-primary-600 dark:hover:text-primary-400",
							newProfileName.value.trim() && !isDuplicateName.value ? "" : "pointer-events-none opacity-30"
						]),
						type: "button",
						onClick: confirmCreate
					}, [..._cache[5] || (_cache[5] = [createBaseVNode("div", { class: "i-solar:check-circle-bold size-4.5" }, null, -1)])], 2),
					createBaseVNode("button", {
						class: normalizeClass(["shrink-0 p-1.5 transition", "text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"]),
						type: "button",
						onClick: cancelCreate
					}, [..._cache[6] || (_cache[6] = [createBaseVNode("div", { class: "i-solar:close-circle-bold size-4.5" }, null, -1)])])
				])], 2)) : createCommentVNode("", true)]),
				_: 1
			})], 512);
		};
	}
}), [["__scopeId", "data-v-1042c87e"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/misc/wip.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$35 = {
	flex: "",
	"items-center": "",
	"gap-2": "",
	text: "orange-600 dark:orange-400"
};
var _hoisted_2$28 = { "font-semibold": "" };
var _hoisted_3$24 = { text: "sm neutral-700 dark:neutral-300" };
//#endregion
//#region ../../packages/stage-ui/src/components/misc/wip.vue
var wip_default = /* @__PURE__ */ defineComponent({
	__name: "wip",
	setup(__props) {
		const { t } = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(callout_default), { theme: "orange" }, {
				label: withCtx(() => [createBaseVNode("div", _hoisted_1$35, [_cache[0] || (_cache[0] = createBaseVNode("div", {
					"i-solar:usb-circle-bold-duotone": "",
					"text-xl": ""
				}, null, -1)), createBaseVNode("span", _hoisted_2$28, toDisplayString(unref(t)("settings.wip.title")), 1)])]),
				default: withCtx(() => [createBaseVNode("p", _hoisted_3$24, toDisplayString(unref(t)("settings.wip.description")), 1)]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/composables/use-number-string.ts
function useNumberString(numberRef) {
	return computed({
		get: () => numberRef.value?.toString() ?? "",
		set: (value) => {
			if (value === "") {
				numberRef.value = null;
				return;
			}
			const numValue = Number.parseInt(value, 10);
			if (!Number.isNaN(numValue)) numberRef.value = numValue;
		}
	});
}
//#endregion
//#region ../../packages/stage-ui/src/components/modules/GamingModuleSettings.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$34 = { flex: "~ col gap-6" };
var _hoisted_2$27 = {
	key: 0,
	class: "mt-4 rounded-lg bg-green-100 p-4 text-green-800"
};
//#endregion
//#region ../../packages/stage-ui/src/components/modules/GamingModuleSettings.vue
var GamingModuleSettings_default = /* @__PURE__ */ defineComponent({
	__name: "GamingModuleSettings",
	props: {
		store: {},
		i18nKeyPrefix: {}
	},
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const { enabled, serverAddress, serverPort, username, configured } = storeToRefs(props.store);
		const serverPortString = useNumberString(serverPort);
		function saveSettings() {
			props.store.saveSettings();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$34, [
				createVNode(unref(field_checkbox_default), {
					modelValue: unref(enabled),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(enabled) ? enabled.value = $event : null),
					label: unref(t)(`${__props.i18nKeyPrefix}.enable`),
					description: unref(t)(`${__props.i18nKeyPrefix}.enable-description`)
				}, null, 8, [
					"modelValue",
					"label",
					"description"
				]),
				createVNode(unref(field_input_default), {
					modelValue: unref(serverAddress),
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(serverAddress) ? serverAddress.value = $event : null),
					label: unref(t)(`${__props.i18nKeyPrefix}.server-address`),
					description: unref(t)(`${__props.i18nKeyPrefix}.server-address-description`),
					placeholder: unref(t)(`${__props.i18nKeyPrefix}.server-address-placeholder`)
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createVNode(unref(field_input_default), {
					modelValue: unref(serverPortString),
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(serverPortString) ? serverPortString.value = $event : null),
					type: "number",
					min: 1,
					max: 65535,
					step: 1,
					label: unref(t)(`${__props.i18nKeyPrefix}.server-port`),
					description: unref(t)(`${__props.i18nKeyPrefix}.server-port-description`)
				}, null, 8, [
					"modelValue",
					"label",
					"description"
				]),
				createVNode(unref(field_input_default), {
					modelValue: unref(username),
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(username) ? username.value = $event : null),
					label: unref(t)(`${__props.i18nKeyPrefix}.username`),
					description: unref(t)(`${__props.i18nKeyPrefix}.username-description`),
					placeholder: unref(t)(`${__props.i18nKeyPrefix}.username-placeholder`)
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createBaseVNode("div", null, [createVNode(unref(button_default), {
					label: unref(t)("settings.common.save"),
					variant: "primary",
					onClick: saveSettings
				}, null, 8, ["label"])]),
				unref(configured) ? (openBlock(), createElementBlock("div", _hoisted_2$27, toDisplayString(unref(t)(`${__props.i18nKeyPrefix}.configured`)), 1)) : createCommentVNode("", true)
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/modules/GamingFactorio.vue
var GamingFactorio_default = /* @__PURE__ */ defineComponent({
	__name: "GamingFactorio",
	setup(__props) {
		const factorioStore = useFactorioStore();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(GamingModuleSettings_default, {
				store: unref(factorioStore),
				"i18n-key-prefix": "settings.pages.modules.gaming-factorio"
			}, null, 8, ["store"]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/modules/GamingMinecraft.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$33 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-6"]) };
var _hoisted_2$26 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-2 text-sm"]) };
var _hoisted_3$23 = { class: /* @__PURE__ */ normalizeClass(["rounded-2xl border border-neutral-200 bg-neutral-50/80 p-4 dark:border-neutral-800 dark:bg-neutral-900/50"]) };
var _hoisted_4$20 = { class: /* @__PURE__ */ normalizeClass(["mb-3 text-sm font-medium text-neutral-900 dark:text-neutral-100"]) };
var _hoisted_5$15 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-2 text-sm text-neutral-600 dark:text-neutral-300"]) };
var _hoisted_6$12 = { class: /* @__PURE__ */ normalizeClass(["rounded-2xl border border-neutral-200 bg-neutral-50/80 p-4 dark:border-neutral-800 dark:bg-neutral-900/50"]) };
var _hoisted_7$10 = { class: /* @__PURE__ */ normalizeClass(["mb-3 text-sm font-medium text-neutral-900 dark:text-neutral-100"]) };
var _hoisted_8$9 = { class: /* @__PURE__ */ normalizeClass(["grid gap-3 text-sm text-neutral-600 dark:text-neutral-300"]) };
var _hoisted_9$7 = { class: /* @__PURE__ */ normalizeClass(["text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_10$5 = { class: /* @__PURE__ */ normalizeClass(["text-xs uppercase tracking-wide text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_11$4 = { class: /* @__PURE__ */ normalizeClass(["mt-2 whitespace-pre-wrap rounded-lg bg-neutral-950/90 p-3 text-xs text-neutral-100"]) };
var _hoisted_12$3 = { class: /* @__PURE__ */ normalizeClass(["rounded-2xl border border-neutral-200 bg-neutral-50/80 p-4 dark:border-neutral-800 dark:bg-neutral-900/50"]) };
var _hoisted_13$2 = { class: /* @__PURE__ */ normalizeClass(["mb-3 text-sm font-medium text-neutral-900 dark:text-neutral-100"]) };
var _hoisted_14 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-500 dark:text-neutral-400"])
};
var _hoisted_15 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-3"])
};
var _hoisted_16 = { class: /* @__PURE__ */ normalizeClass(["flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_17 = { class: /* @__PURE__ */ normalizeClass(["mt-2 text-sm font-medium text-neutral-900 dark:text-neutral-100"]) };
var _hoisted_18 = { class: /* @__PURE__ */ normalizeClass(["mt-1 text-xs text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_19 = { class: /* @__PURE__ */ normalizeClass(["mt-3 overflow-x-auto rounded-lg bg-neutral-950/90 p-3 text-xs text-neutral-100"]) };
//#endregion
//#region ../../packages/stage-ui/src/components/modules/GamingMinecraft.vue
var GamingMinecraft_default = /* @__PURE__ */ defineComponent({
	__name: "GamingMinecraft",
	setup(__props) {
		const minecraftStore = useMinecraftStore();
		const { t } = useI18n();
		const { serviceConnected, latestRuntimeContextText, lastRuntimeContextAt, runtimeContextAgeMs, trafficEntries } = storeToRefs(minecraftStore);
		const statusTheme = computed(() => serviceConnected.value ? "lime" : "orange");
		const statusLabel = computed(() => {
			return serviceConnected.value ? t("settings.pages.modules.gaming-minecraft.status.service-online") : t("settings.pages.modules.gaming-minecraft.status.service-offline");
		});
		const lastRuntimeUpdate = computed(() => {
			if (!lastRuntimeContextAt.value) return t("settings.pages.modules.gaming-minecraft.status.no-runtime-context");
			const seconds = Math.floor(runtimeContextAgeMs.value / 1e3);
			if (seconds > 60) return t("settings.pages.modules.gaming-minecraft.status.last-context-stale");
			return t("settings.pages.modules.gaming-minecraft.status.last-context-seconds", { seconds });
		});
		function formatTrafficTime(timestamp) {
			return new Intl.DateTimeFormat(void 0, {
				hour: "2-digit",
				minute: "2-digit",
				second: "2-digit"
			}).format(timestamp);
		}
		function formatTrafficPayload(payload) {
			return JSON.stringify(payload, null, 2);
		}
		onMounted(() => {
			minecraftStore.initialize();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$33, [
				createVNode(unref(callout_default), {
					theme: statusTheme.value,
					label: statusLabel.value
				}, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_2$26, [createBaseVNode("div", null, toDisplayString(lastRuntimeUpdate.value), 1)])]),
					_: 1
				}, 8, ["theme", "label"]),
				createBaseVNode("div", _hoisted_3$23, [createBaseVNode("div", _hoisted_4$20, toDisplayString(unref(t)("settings.pages.modules.gaming-minecraft.setup.title")), 1), createBaseVNode("div", _hoisted_5$15, [createBaseVNode("p", null, toDisplayString(unref(t)("settings.pages.modules.gaming-minecraft.setup.description")), 1), _cache[0] || (_cache[0] = createBaseVNode("code", { class: normalizeClass(["w-fit rounded-md bg-neutral-950/90 px-2 py-1 text-xs text-neutral-100"]) }, "services/minecraft/README.md", -1))])]),
				createBaseVNode("div", _hoisted_6$12, [createBaseVNode("div", _hoisted_7$10, toDisplayString(unref(t)("settings.pages.modules.gaming-minecraft.runtime.title")), 1), createBaseVNode("div", _hoisted_8$9, [createBaseVNode("div", null, [createBaseVNode("div", _hoisted_9$7, toDisplayString(unref(t)("settings.pages.modules.gaming-minecraft.runtime.connection")), 1), createBaseVNode("div", null, toDisplayString(statusLabel.value), 1)]), createBaseVNode("div", null, [createBaseVNode("div", _hoisted_10$5, toDisplayString(unref(t)("settings.pages.modules.gaming-minecraft.runtime.latest-context")), 1), createBaseVNode("pre", _hoisted_11$4, toDisplayString(unref(latestRuntimeContextText) || unref(t)("settings.pages.modules.gaming-minecraft.runtime.waiting")), 1)])])]),
				createBaseVNode("div", _hoisted_12$3, [createBaseVNode("div", _hoisted_13$2, toDisplayString(unref(t)("settings.pages.modules.gaming-minecraft.debug.title")), 1), unref(trafficEntries).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_14, toDisplayString(unref(t)("settings.pages.modules.gaming-minecraft.debug.empty")), 1)) : (openBlock(), createElementBlock("div", _hoisted_15, [(openBlock(true), createElementBlock(Fragment, null, renderList([...unref(trafficEntries)].reverse(), (entry) => {
					return openBlock(), createElementBlock("div", {
						key: entry.id,
						class: normalizeClass(["rounded-xl border border-neutral-200 bg-white/80 p-3 dark:border-neutral-800 dark:bg-black/20"])
					}, [
						createBaseVNode("div", _hoisted_16, [createBaseVNode("span", null, toDisplayString(entry.type), 1), createBaseVNode("span", null, toDisplayString(formatTrafficTime(entry.receivedAt)), 1)]),
						createBaseVNode("div", _hoisted_17, toDisplayString(entry.summary), 1),
						createBaseVNode("div", _hoisted_18, toDisplayString(unref(t)("settings.pages.modules.gaming-minecraft.debug.source", { source: entry.source })), 1),
						createBaseVNode("pre", _hoisted_19, toDisplayString(formatTrafficPayload(entry.payload)), 1)
					]);
				}), 128))]))])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/modules/MessagingDiscord.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$32 = { flex: "~ col gap-6" };
var _hoisted_2$25 = {
	key: 0,
	class: "mt-4 rounded-lg bg-green-100 p-4 text-green-800"
};
//#endregion
//#region ../../packages/stage-ui/src/components/modules/MessagingDiscord.vue
var MessagingDiscord_default = /* @__PURE__ */ defineComponent({
	__name: "MessagingDiscord",
	setup(__props) {
		const { t } = useI18n();
		const discordStore = useDiscordStore();
		const { enabled, token, configured } = storeToRefs(discordStore);
		function saveSettings() {
			discordStore.saveSettings();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$32, [
				createVNode(unref(field_checkbox_default), {
					modelValue: unref(enabled),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(enabled) ? enabled.value = $event : null),
					label: unref(t)("settings.pages.modules.messaging-discord.enable"),
					description: unref(t)("settings.pages.modules.messaging-discord.enable-description")
				}, null, 8, [
					"modelValue",
					"label",
					"description"
				]),
				createVNode(unref(field_input_default), {
					modelValue: unref(token),
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(token) ? token.value = $event : null),
					type: "password",
					label: unref(t)("settings.pages.modules.messaging-discord.token"),
					description: unref(t)("settings.pages.modules.messaging-discord.token-description"),
					placeholder: unref(t)("settings.pages.modules.messaging-discord.token-placeholder")
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createBaseVNode("div", null, [createVNode(unref(button_default), {
					label: unref(t)("settings.common.save"),
					variant: "primary",
					onClick: saveSettings
				}, null, 8, ["label"])]),
				unref(configured) ? (openBlock(), createElementBlock("div", _hoisted_2$25, toDisplayString(unref(t)("settings.pages.modules.messaging-discord.configured")), 1)) : createCommentVNode("", true)
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/modules/X.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$31 = { flex: "~ col gap-6" };
var _hoisted_2$24 = {
	key: 0,
	class: "mt-4 rounded-lg bg-green-100 p-4 text-green-800"
};
//#endregion
//#region ../../packages/stage-ui/src/components/modules/X.vue
var X_default = /* @__PURE__ */ defineComponent({
	__name: "X",
	setup(__props) {
		const { t } = useI18n();
		const twitterStore = useTwitterStore();
		const { enabled, apiKey, apiSecret, accessToken, accessTokenSecret, configured } = storeToRefs(twitterStore);
		function saveSettings() {
			twitterStore.saveSettings();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$31, [
				createVNode(unref(field_checkbox_default), {
					modelValue: unref(enabled),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(enabled) ? enabled.value = $event : null),
					label: unref(t)("settings.pages.modules.x.enable"),
					description: unref(t)("settings.pages.modules.x.enable-description")
				}, null, 8, [
					"modelValue",
					"label",
					"description"
				]),
				createVNode(unref(field_input_default), {
					modelValue: unref(apiKey),
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(apiKey) ? apiKey.value = $event : null),
					type: "password",
					label: unref(t)("settings.pages.modules.x.api-key"),
					description: unref(t)("settings.pages.modules.x.api-key-description"),
					placeholder: unref(t)("settings.pages.modules.x.api-key-placeholder")
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createVNode(unref(field_input_default), {
					modelValue: unref(apiSecret),
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(apiSecret) ? apiSecret.value = $event : null),
					type: "password",
					label: unref(t)("settings.pages.modules.x.api-secret"),
					description: unref(t)("settings.pages.modules.x.api-secret-description"),
					placeholder: unref(t)("settings.pages.modules.x.api-secret-placeholder")
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createVNode(unref(field_input_default), {
					modelValue: unref(accessToken),
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(accessToken) ? accessToken.value = $event : null),
					type: "password",
					label: unref(t)("settings.pages.modules.x.access-token"),
					description: unref(t)("settings.pages.modules.x.access-token-description"),
					placeholder: unref(t)("settings.pages.modules.x.access-token-placeholder")
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createVNode(unref(field_input_default), {
					modelValue: unref(accessTokenSecret),
					"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(accessTokenSecret) ? accessTokenSecret.value = $event : null),
					type: "password",
					label: unref(t)("settings.pages.modules.x.access-token-secret"),
					description: unref(t)("settings.pages.modules.x.access-token-secret-description"),
					placeholder: unref(t)("settings.pages.modules.x.access-token-secret-placeholder")
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createBaseVNode("div", null, [createVNode(unref(button_default), {
					label: unref(t)("settings.common.save"),
					variant: "primary",
					onClick: saveSettings
				}, null, 8, ["label"])]),
				unref(configured) ? (openBlock(), createElementBlock("div", _hoisted_2$24, toDisplayString(unref(t)("settings.pages.modules.x.configured")), 1)) : createCommentVNode("", true)
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/physics/cursor-floating.vue
var cursor_floating_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "cursor-floating",
	props: { intensity: { default: 1.5 } },
	setup(__props) {
		const props = __props;
		const cardRef = ref(null);
		const transformStyle = ref("");
		const cardPositionX = ref("50%");
		const cardPositionY = ref("50%");
		const sparklePositionX = ref("50%");
		const sparklePositionY = ref("50%");
		const sparkleOpacity = ref(.5);
		function handleMouseMove(event) {
			if (!cardRef.value) return;
			const card = cardRef.value;
			const rect = card.getBoundingClientRect();
			const x = event.clientX - rect.left;
			const y = event.clientY - rect.top;
			const cardWidth = card.offsetWidth;
			const cardHeight = card.offsetHeight;
			const xPercent = Math.abs(Math.floor(100 / cardWidth * x) - 100);
			const yPercent = Math.abs(Math.floor(100 / cardHeight * y) - 100);
			const leftPos = 50 + (xPercent - 50) / 1.5;
			const topPos = 50 + (yPercent - 50) / 1.5;
			const sparkleX = 50 + (xPercent - 50) / 7;
			const sparkleY = 50 + (yPercent - 50) / 7;
			const rotateY = (leftPos - 50) / 1.5 * .2 * props.intensity;
			const rotateX = (topPos - 50) / 2 * -1 * .2 * props.intensity;
			const pAngle = 50 - xPercent + (50 - yPercent);
			const opacity = .5 + Math.abs(pAngle) * .008 * props.intensity;
			transformStyle.value = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${1 + .015 * props.intensity}, ${1 + .015 * props.intensity}, ${1 + .015 * props.intensity})`;
			cardPositionX.value = `${leftPos}%`;
			cardPositionY.value = `${topPos}%`;
			sparklePositionX.value = `${sparkleX}%`;
			sparklePositionY.value = `${sparkleY}%`;
			sparkleOpacity.value = opacity;
		}
		function resetCard() {
			transformStyle.value = "perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
			cardPositionX.value = "50%";
			cardPositionY.value = "50%";
			sparklePositionX.value = "50%";
			sparklePositionY.value = "50%";
			sparkleOpacity.value = .5;
		}
		onMounted(() => {
			transformStyle.value = "perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "cardRef",
				ref: cardRef,
				class: "card-hover-effect",
				style: normalizeStyle({
					"transform": transformStyle.value,
					"--effect-intensity": __props.intensity,
					"--card-position-x": cardPositionX.value,
					"--card-position-y": cardPositionY.value,
					"--sparkle-position-x": sparklePositionX.value,
					"--sparkle-position-y": sparklePositionY.value,
					"--sparkle-opacity": sparkleOpacity.value
				}),
				onMousemove: handleMouseMove,
				onMouseleave: resetCard
			}, [renderSlot(_ctx.$slots, "default", {}, void 0, true)], 36);
		};
	}
}), [["__scopeId", "data-v-4bfa19c7"]]);
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/timeline/position.js
/**
* Anime.js - timeline - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   Tickable,
*   TimelinePosition,
* } from '../types/index.js'
*/
/**
* @import {
*   Timeline,
* } from './timeline.js'
*/
/**
* Timeline's children offsets positions parser
* @param  {Timeline} timeline
* @param  {String} timePosition
* @return {Number}
*/
var getPrevChildOffset = (timeline, timePosition) => {
	if (stringStartsWith(timePosition, "<")) {
		const goToPrevAnimationOffset = timePosition[1] === "<";
		const prevAnimation = timeline._tail;
		const prevOffset = prevAnimation ? prevAnimation._offset + prevAnimation._delay : 0;
		return goToPrevAnimationOffset ? prevOffset : prevOffset + prevAnimation.duration;
	}
};
/**
* @param  {Timeline} timeline
* @param  {TimelinePosition} [timePosition]
* @return {Number}
*/
var parseTimelinePosition = (timeline, timePosition) => {
	let tlDuration = timeline.iterationDuration;
	if (tlDuration === 1e-11) tlDuration = 0;
	if (isUnd(timePosition)) return tlDuration;
	if (isNum(+timePosition)) return +timePosition;
	const timePosStr = timePosition;
	const tlLabels = timeline ? timeline.labels : null;
	const hasLabels = !isNil(tlLabels);
	const prevOffset = getPrevChildOffset(timeline, timePosStr);
	const hasSibling = !isUnd(prevOffset);
	const matchedRelativeOperator = relativeValuesExecRgx.exec(timePosStr);
	if (matchedRelativeOperator) {
		const fullOperator = matchedRelativeOperator[0];
		const split = timePosStr.split(fullOperator);
		const labelOffset = hasLabels && split[0] ? tlLabels[split[0]] : tlDuration;
		return getRelativeValue(hasSibling ? prevOffset : hasLabels ? labelOffset : tlDuration, +split[1], fullOperator[0]);
	} else return hasSibling ? prevOffset : hasLabels ? !isUnd(tlLabels[timePosStr]) ? tlLabels[timePosStr] : tlDuration : tlDuration;
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/timeline/timeline.js
/**
* Anime.js - timeline - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   TargetsParam,
*   Callback,
*   Tickable,
*   TimerParams,
*   AnimationParams,
*   Target,
*   Renderable,
*   TimelineParams,
*   DefaultsParams,
*   TimelinePosition,
*   StaggerFunction,
* } from '../types/index.js'
*/
/**
* @import {
*   WAAPIAnimation,
* } from '../waapi/waapi.js'
*/
/**
* @param {Timeline} tl
* @return {Number}
*/
function getTimelineTotalDuration(tl) {
	return clampInfinity((tl.iterationDuration + tl._loopDelay) * tl.iterationCount - tl._loopDelay) || 1e-11;
}
/**
* @overload
* @param  {TimerParams} childParams
* @param  {Timeline} tl
* @param  {Number} timePosition
* @return {Timeline}
*
* @overload
* @param  {AnimationParams} childParams
* @param  {Timeline} tl
* @param  {Number} timePosition
* @param  {TargetsParam} targets
* @param  {Number} [index]
* @param  {Number} [length]
* @return {Timeline}
*
* @param  {TimerParams|AnimationParams} childParams
* @param  {Timeline} tl
* @param  {Number} timePosition
* @param  {TargetsParam} [targets]
* @param  {Number} [index]
* @param  {Number} [length]
*/
function addTlChild(childParams, tl, timePosition, targets, index, length) {
	const adjustedPosition = isNum(childParams.duration) && childParams.duration <= 1e-11 ? timePosition - minValue : timePosition;
	if (tl.composition) tick(tl, adjustedPosition, 1, 1, tickModes.AUTO);
	const tlChild = targets ? new JSAnimation(targets, childParams, tl, adjustedPosition, false, index, length) : new Timer(childParams, tl, adjustedPosition);
	if (tl.composition) tlChild.init(true);
	addChild(tl, tlChild);
	forEachChildren(tl, (child) => {
		const childDur = child._offset + child._delay + child.duration;
		if (childDur > tl.iterationDuration) tl.iterationDuration = childDur;
	});
	tl.duration = getTimelineTotalDuration(tl);
	return tl;
}
var TLId = 0;
var Timeline = class extends Timer {
	/**
	* @param {TimelineParams} [parameters]
	*/
	constructor(parameters = {}) {
		super(parameters, null, 0);
		++TLId;
		/** @type {String|Number} */
		this.id = !isUnd(parameters.id) ? parameters.id : TLId;
		/** @type {Number} */
		this.duration = 0;
		/** @type {Record<String, Number>} */
		this.labels = {};
		const defaultsParams = parameters.defaults;
		const globalDefaults = globals.defaults;
		/** @type {DefaultsParams} */
		this.defaults = defaultsParams ? mergeObjects(defaultsParams, globalDefaults) : globalDefaults;
		/** @type {Boolean} */
		this.composition = setValue(parameters.composition, true);
		/** @type {Callback<this>} */
		this.onRender = parameters.onRender || globalDefaults.onRender;
		const tlPlaybackEase = setValue(parameters.playbackEase, globalDefaults.playbackEase);
		this._ease = tlPlaybackEase ? parseEase(tlPlaybackEase) : null;
		/** @type {Number} */
		this.iterationDuration = 0;
	}
	/**
	* @overload
	* @param {TargetsParam} a1
	* @param {AnimationParams} a2
	* @param {TimelinePosition|StaggerFunction<Number|String>} [a3]
	* @return {this}
	*
	* @overload
	* @param {TimerParams} a1
	* @param {TimelinePosition} [a2]
	* @return {this}
	*
	* @param {TargetsParam|TimerParams} a1
	* @param {TimelinePosition|AnimationParams} a2
	* @param {TimelinePosition|StaggerFunction<Number|String>} [a3]
	*/
	add(a1, a2, a3) {
		const isAnim = isObj(a2);
		const isTimer = isObj(a1);
		if (isAnim || isTimer) {
			this._hasChildren = true;
			if (isAnim) {
				const childParams = a2;
				if (isFnc(a3)) {
					const staggeredPosition = a3;
					const parsedTargetsArray = parseTargets(a1);
					const tlDuration = this.duration;
					const tlIterationDuration = this.iterationDuration;
					const id = childParams.id;
					let i = 0;
					/** @type {Number} */
					const parsedLength = parsedTargetsArray.length;
					parsedTargetsArray.forEach((target) => {
						const staggeredChildParams = { ...childParams };
						this.duration = tlDuration;
						this.iterationDuration = tlIterationDuration;
						if (!isUnd(id)) staggeredChildParams.id = id + "-" + i;
						addTlChild(staggeredChildParams, this, parseTimelinePosition(this, staggeredPosition(target, i, parsedLength, this)), target, i, parsedLength);
						i++;
					});
				} else addTlChild(childParams, this, parseTimelinePosition(this, a3), a1);
			} else addTlChild(a1, this, parseTimelinePosition(this, a2));
			if (this.composition) this.init(true);
			return this;
		}
	}
	/**
	* @overload
	* @param {Tickable} [synced]
	* @param {TimelinePosition} [position]
	* @return {this}
	*
	* @overload
	* @param {globalThis.Animation} [synced]
	* @param {TimelinePosition} [position]
	* @return {this}
	*
	* @overload
	* @param {WAAPIAnimation} [synced]
	* @param {TimelinePosition} [position]
	* @return {this}
	*
	* @param {Tickable|WAAPIAnimation|globalThis.Animation} [synced]
	* @param {TimelinePosition} [position]
	*/
	sync(synced, position) {
		if (isUnd(synced) || synced && isUnd(synced.pause)) return this;
		synced.pause();
		const duration = +(synced.effect ? synced.effect.getTiming().duration : 		/** @type {Tickable} */ synced.duration);
		if (!isUnd(synced) && !isUnd(
			/** @type {WAAPIAnimation} */
			synced.persist
		))
 /** @type {WAAPIAnimation} */ synced.persist = true;
		return this.add(synced, {
			currentTime: [0, duration],
			duration,
			delay: 0,
			ease: "linear",
			playbackEase: "linear"
		}, position);
	}
	/**
	* @param  {TargetsParam} targets
	* @param  {AnimationParams} parameters
	* @param  {TimelinePosition} [position]
	* @return {this}
	*/
	set(targets, parameters, position) {
		if (isUnd(parameters)) return this;
		parameters.duration = minValue;
		parameters.composition = compositionTypes.replace;
		return this.add(targets, parameters, position);
	}
	/**
	* @param {Callback<Timer>} callback
	* @param {TimelinePosition} [position]
	* @return {this}
	*/
	call(callback, position) {
		if (isUnd(callback) || callback && !isFnc(callback)) return this;
		return this.add({
			duration: 0,
			delay: 0,
			onComplete: () => callback(this)
		}, position);
	}
	/**
	* @param {String} labelName
	* @param {TimelinePosition} [position]
	* @return {this}
	*
	*/
	label(labelName, position) {
		if (isUnd(labelName) || labelName && !isStr(labelName)) return this;
		this.labels[labelName] = parseTimelinePosition(this, position);
		return this;
	}
	/**
	* @param  {TargetsParam} targets
	* @param  {String} [propertyName]
	* @return {this}
	*/
	remove(targets, propertyName) {
		removeTargetsFromRenderable(parseTargets(targets), this, propertyName);
		return this;
	}
	/**
	* @param  {Number} newDuration
	* @return {this}
	*/
	stretch(newDuration) {
		const currentDuration = this.duration;
		if (currentDuration === normalizeTime(newDuration)) return this;
		const timeScale = newDuration / currentDuration;
		const labels = this.labels;
		forEachChildren(this, (child) => child.stretch(child.duration * timeScale));
		for (let labelName in labels) labels[labelName] *= timeScale;
		return super.stretch(newDuration);
	}
	/**
	* @return {this}
	*/
	refresh() {
		forEachChildren(this, (child) => {
			if (child.refresh) /** @type {JSAnimation} */ child.refresh();
		});
		return this;
	}
	/**
	* @return {this}
	*/
	revert() {
		super.revert();
		forEachChildren(this, (child) => child.revert, true);
		return cleanInlineStyles(this);
	}
	/**
	* @typedef {this & {then: null}} ResolvedTimeline
	*/
	/**
	* @param  {Callback<ResolvedTimeline>} [callback]
	* @return Promise<this>
	*/
	then(callback) {
		return super.then(callback);
	}
};
/**
* @param {TimelineParams} [parameters]
* @return {Timeline}
*/
var createTimeline = (parameters) => new Timeline(parameters).init();
//#endregion
//#region ../../node_modules/.pnpm/web-haptics@0.0.6_react@19.2.3_vue@3.5.32_typescript@5.9.3_/node_modules/web-haptics/dist/vue/index.mjs
var m = {
	success: { pattern: [{
		duration: 30,
		intensity: .5
	}, {
		delay: 60,
		duration: 40,
		intensity: 1
	}] },
	warning: { pattern: [{
		duration: 40,
		intensity: .8
	}, {
		delay: 100,
		duration: 40,
		intensity: .6
	}] },
	error: { pattern: [
		{
			duration: 40,
			intensity: .9
		},
		{
			delay: 40,
			duration: 40,
			intensity: .9
		},
		{
			delay: 40,
			duration: 40,
			intensity: .9
		}
	] },
	light: { pattern: [{
		duration: 15,
		intensity: .4
	}] },
	medium: { pattern: [{
		duration: 25,
		intensity: .7
	}] },
	heavy: { pattern: [{
		duration: 35,
		intensity: 1
	}] },
	soft: { pattern: [{
		duration: 40,
		intensity: .5
	}] },
	rigid: { pattern: [{
		duration: 10,
		intensity: 1
	}] },
	selection: { pattern: [{
		duration: 8,
		intensity: .3
	}] },
	nudge: { pattern: [{
		duration: 80,
		intensity: .8
	}, {
		delay: 80,
		duration: 50,
		intensity: .3
	}] },
	buzz: { pattern: [{
		duration: 1e3,
		intensity: 1
	}] }
};
var v = 16, x = 184, g = 1e3, b = 20;
function C(o) {
	if (typeof o == "number") return { vibrations: [{ duration: o }] };
	if (typeof o == "string") {
		let i = m[o];
		return i ? { vibrations: i.pattern.map((t) => ({ ...t })) } : (console.warn(`[web-haptics] Unknown preset: "${o}"`), null);
	}
	if (Array.isArray(o)) {
		if (o.length === 0) return { vibrations: [] };
		if (typeof o[0] == "number") {
			let i = o, t = [];
			for (let e = 0; e < i.length; e += 2) {
				let n = e > 0 ? i[e - 1] : 0;
				t.push({
					...n > 0 && { delay: n },
					duration: i[e]
				});
			}
			return { vibrations: t };
		}
		return { vibrations: o.map((i) => ({ ...i })) };
	}
	return { vibrations: o.pattern.map((i) => ({ ...i })) };
}
function w(o, i) {
	if (i >= 1) return [o];
	if (i <= 0) return [];
	let t = Math.max(1, Math.round(b * i)), e = b - t, n = [], s = o;
	for (; s >= b;) n.push(t), n.push(e), s -= b;
	if (s > 0) {
		let a = Math.max(1, Math.round(s * i));
		n.push(a);
		let r = s - a;
		r > 0 && n.push(r);
	}
	return n;
}
function I(o, i) {
	let t = [];
	for (let e = 0; e < o.length; e++) {
		let n = o[e], s = Math.max(0, Math.min(1, n.intensity ?? i)), a = n.delay ?? 0;
		a > 0 && (t.length > 0 && t.length % 2 === 0 ? t[t.length - 1] += a : (t.length === 0 && t.push(0), t.push(a)));
		let r = w(n.duration, s);
		if (r.length === 0) {
			t.length > 0 && t.length % 2 === 0 ? t[t.length - 1] += n.duration : n.duration > 0 && (t.push(0), t.push(n.duration));
			continue;
		}
		for (let d of r) t.push(d);
	}
	return t;
}
var M = 0, h = class o {
	hapticLabel = null;
	domInitialized = !1;
	instanceId;
	debug;
	showSwitch;
	rafId = null;
	patternResolve = null;
	audioCtx = null;
	audioFilter = null;
	audioGain = null;
	audioBuffer = null;
	constructor(i) {
		this.instanceId = ++M, this.debug = i?.debug ?? !1, this.showSwitch = i?.showSwitch ?? !1;
	}
	static isSupported = typeof navigator < "u" && typeof navigator.vibrate == "function";
	async trigger(i = [{
		duration: 25,
		intensity: .7
	}], t) {
		let e = C(i);
		if (!e) return;
		let { vibrations: n } = e;
		if (n.length === 0) return;
		let s = Math.max(0, Math.min(1, t?.intensity ?? .5));
		for (let a of n) if (a.duration > g && (a.duration = g), !Number.isFinite(a.duration) || a.duration < 0 || a.delay !== void 0 && (!Number.isFinite(a.delay) || a.delay < 0)) {
			console.warn("[web-haptics] Invalid vibration values. Durations and delays must be finite non-negative numbers.");
			return;
		}
		if (o.isSupported && navigator.vibrate(I(n, s)), !o.isSupported || this.debug) {
			if (this.ensureDOM(), !this.hapticLabel) return;
			this.debug && await this.ensureAudio(), this.stopPattern();
			let r = (n[0]?.delay ?? 0) === 0;
			if (r && (this.hapticLabel.click(), this.debug && this.audioCtx)) {
				let d = Math.max(0, Math.min(1, n[0].intensity ?? s));
				this.playClick(d);
			}
			await this.runPattern(n, s, r);
		}
	}
	cancel() {
		this.stopPattern(), o.isSupported && navigator.vibrate(0);
	}
	destroy() {
		this.stopPattern(), this.hapticLabel && (this.hapticLabel.remove(), this.hapticLabel = null, this.domInitialized = !1), this.audioCtx && (this.audioCtx.close(), this.audioCtx = null, this.audioFilter = null, this.audioGain = null, this.audioBuffer = null);
	}
	setDebug(i) {
		this.debug = i, !i && this.audioCtx && (this.audioCtx.close(), this.audioCtx = null, this.audioFilter = null, this.audioGain = null, this.audioBuffer = null);
	}
	setShowSwitch(i) {
		if (this.showSwitch = i, this.hapticLabel) {
			let t = this.hapticLabel.querySelector("input");
			this.hapticLabel.style.display = i ? "" : "none", t && (t.style.display = i ? "" : "none");
		}
	}
	stopPattern() {
		this.rafId !== null && (cancelAnimationFrame(this.rafId), this.rafId = null), this.patternResolve?.(), this.patternResolve = null;
	}
	runPattern(i, t, e) {
		return new Promise((n) => {
			this.patternResolve = n;
			let s = [], a = 0;
			for (let u of i) {
				let p = Math.max(0, Math.min(1, u.intensity ?? t)), l = u.delay ?? 0;
				l > 0 && (a += l, s.push({
					end: a,
					isOn: !1,
					intensity: 0
				})), a += u.duration, s.push({
					end: a,
					isOn: !0,
					intensity: p
				});
			}
			let r = a, d = 0, c = -1, y = (u) => {
				d === 0 && (d = u);
				let p = u - d;
				if (p >= r) {
					this.rafId = null, this.patternResolve = null, n();
					return;
				}
				let l = s[0];
				for (let f of s) if (p < f.end) {
					l = f;
					break;
				}
				if (l.isOn) {
					let f = v + (1 - l.intensity) * x;
					c === -1 ? (c = u, e || (this.hapticLabel?.click(), this.debug && this.audioCtx && this.playClick(l.intensity), e = !0)) : u - c >= f && (this.hapticLabel?.click(), this.debug && this.audioCtx && this.playClick(l.intensity), c = u);
				}
				this.rafId = requestAnimationFrame(y);
			};
			this.rafId = requestAnimationFrame(y);
		});
	}
	playClick(i) {
		if (!this.audioCtx || !this.audioFilter || !this.audioGain || !this.audioBuffer) return;
		let t = this.audioBuffer.getChannelData(0);
		for (let a = 0; a < t.length; a++) t[a] = (Math.random() * 2 - 1) * Math.exp(-a / 25);
		this.audioGain.gain.value = .5 * i;
		let e = 2e3 + i * 2e3, n = 1 + (Math.random() - .5) * .3;
		this.audioFilter.frequency.value = e * n;
		let s = this.audioCtx.createBufferSource();
		s.buffer = this.audioBuffer, s.connect(this.audioFilter), s.onended = () => s.disconnect(), s.start();
	}
	async ensureAudio() {
		if (!this.audioCtx && typeof AudioContext < "u") {
			this.audioCtx = new AudioContext(), this.audioFilter = this.audioCtx.createBiquadFilter(), this.audioFilter.type = "bandpass", this.audioFilter.frequency.value = 4e3, this.audioFilter.Q.value = 8, this.audioGain = this.audioCtx.createGain(), this.audioFilter.connect(this.audioGain), this.audioGain.connect(this.audioCtx.destination);
			this.audioBuffer = this.audioCtx.createBuffer(1, this.audioCtx.sampleRate * .004, this.audioCtx.sampleRate);
			let t = this.audioBuffer.getChannelData(0);
			for (let e = 0; e < t.length; e++) t[e] = (Math.random() * 2 - 1) * Math.exp(-e / 25);
		}
		this.audioCtx?.state === "suspended" && await this.audioCtx.resume();
	}
	ensureDOM() {
		if (this.domInitialized || typeof document > "u") return;
		let i = `web-haptics-${this.instanceId}`, t = document.createElement("label");
		t.setAttribute("for", i), t.textContent = "Haptic feedback", t.style.position = "fixed", t.style.bottom = "10px", t.style.left = "10px", t.style.padding = "5px 10px", t.style.backgroundColor = "rgba(0, 0, 0, 0.7)", t.style.color = "white", t.style.fontFamily = "sans-serif", t.style.fontSize = "14px", t.style.borderRadius = "4px", t.style.zIndex = "9999", t.style.userSelect = "none", this.hapticLabel = t;
		let e = document.createElement("input");
		e.type = "checkbox", e.setAttribute("switch", ""), e.id = i, e.style.all = "initial", e.style.appearance = "auto", this.showSwitch || (t.style.display = "none", e.style.display = "none"), t.appendChild(e), document.body.appendChild(t), this.domInitialized = !0;
	}
};
function O(o) {
	let i = null;
	onMounted(() => {
		i = new h(o);
	}), onUnmounted(() => {
		i?.destroy(), i = null;
	}), watch(() => o?.debug, (s) => {
		i?.setDebug(s ?? !1);
	});
	let t = (s, a) => i?.trigger(s, a), e = () => i?.cancel();
	return {
		trigger: t,
		cancel: e,
		isSupported: h.isSupported
	};
}
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/composables/use-element-scroll.ts
function useElementScroll(element, scrollTarget) {
	const scrollOffset = shallowRef(0);
	const effectiveScrollTarget = shallowRef(null);
	const stopScrollListener = shallowRef(null);
	const { height: windowHeight } = useWindowSize();
	const { top: elementTop, height: elementHeight, update: updateElementBounds } = useElementBounding(element, {
		immediate: true,
		reset: false,
		windowResize: true,
		windowScroll: true
	});
	const { top: scrollViewportTop, bottom: scrollViewportBottom, update: updateScrollViewportBounds } = useElementBounding(scrollTarget, {
		immediate: true,
		reset: true,
		windowResize: true,
		windowScroll: true
	});
	const resolvedScrollTarget = computed(() => toValue(scrollTarget) ?? null);
	function syncEffectiveScrollTarget() {
		const target = resolvedScrollTarget.value;
		effectiveScrollTarget.value = target && target.scrollHeight > target.clientHeight ? target : null;
	}
	function bindScrollTarget(target) {
		stopScrollListener.value?.();
		stopScrollListener.value = null;
		scrollOffset.value = target?.scrollTop ?? 0;
		updateScrollViewportBounds();
		if (!target) return;
		stopScrollListener.value = useEventListener(target, "scroll", () => {
			scrollOffset.value = target.scrollTop;
			updateElementBounds();
			updateScrollViewportBounds();
		}, { passive: true });
	}
	const viewportTop = computed(() => effectiveScrollTarget.value ? scrollViewportTop.value : 0);
	const viewportBottom = computed(() => effectiveScrollTarget.value ? scrollViewportBottom.value : windowHeight.value);
	const viewportHeight = computed(() => effectiveScrollTarget.value?.clientHeight ?? windowHeight.value);
	const elementTopInScrollContent = computed(() => {
		if (!effectiveScrollTarget.value) return elementTop.value;
		return elementTop.value - scrollViewportTop.value + scrollOffset.value;
	});
	const visibleStart = computed(() => {
		if (!effectiveScrollTarget.value) return Math.max(viewportTop.value - elementTop.value, 0);
		return clamp$1(scrollOffset.value - elementTopInScrollContent.value, 0, elementHeight.value);
	});
	const visibleEnd = computed(() => {
		if (!effectiveScrollTarget.value) return Math.min(viewportBottom.value - elementTop.value, elementHeight.value);
		return clamp$1(scrollOffset.value + viewportHeight.value - elementTopInScrollContent.value, 0, elementHeight.value);
	});
	const innerTop = computed(() => elementTop.value + visibleStart.value);
	const innerBottom = computed(() => elementTop.value + visibleEnd.value);
	const innerHeight = computed(() => Math.max(0, visibleEnd.value - visibleStart.value));
	const hasMeasuredElement = computed(() => elementHeight.value > 0);
	const isVisible = computed(() => hasMeasuredElement.value && innerHeight.value > 0);
	watchEffect(() => {
		syncEffectiveScrollTarget();
		bindScrollTarget(effectiveScrollTarget.value);
		updateElementBounds();
		updateScrollViewportBounds();
	});
	useResizeObserver(element, () => {
		syncEffectiveScrollTarget();
		updateElementBounds();
		updateScrollViewportBounds();
	});
	useEventListener(window, "resize", () => {
		syncEffectiveScrollTarget();
		bindScrollTarget(effectiveScrollTarget.value);
		updateElementBounds();
		updateScrollViewportBounds();
	}, { passive: true });
	onBeforeUnmount(() => {
		stopScrollListener.value?.();
	});
	return {
		scrollOffset,
		viewportTop,
		viewportBottom,
		viewportHeight,
		elementTop,
		elementHeight,
		elementTopInScrollContent,
		visibleStart,
		visibleEnd,
		innerTop,
		innerBottom,
		innerHeight,
		hasMeasuredElement,
		isVisible,
		scrollTarget: effectiveScrollTarget,
		updateElementBounds,
		updateScrollViewportBounds
	};
}
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/constants.ts
var chatScrollContainerKey = Symbol("chat-scroll-container");
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/action-menu/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$30 = {
	ref: "topSentinel",
	"aria-hidden": "true",
	class: "pointer-events-none absolute inset-x-0 top-0 h-px opacity-0"
};
var _hoisted_2$23 = {
	ref: "bottomSentinel",
	"aria-hidden": "true",
	class: "pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-0"
};
var _hoisted_3$22 = ["aria-label"];
var _hoisted_4$19 = ["aria-label"];
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/action-menu/index.vue
var action_menu_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	props: {
		canCopy: {
			type: Boolean,
			default: true
		},
		canRetry: {
			type: Boolean,
			default: false
		},
		canDelete: {
			type: Boolean,
			default: true
		},
		copyText: { default: "" },
		menuLabel: { default: "Message actions" },
		placement: { default: "right" }
	},
	emits: [
		"copy",
		"retry",
		"delete"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const measuredElementRef = shallowRef(null);
		const contextMenuContainerElementRef = useTemplateRef("contextMenuContainer");
		const topSentinelRef = useTemplateRef("topSentinel");
		const bottomSentinelRef = useTemplateRef("bottomSentinel");
		const injectedScrollContainer = inject(chatScrollContainerKey, void 0);
		const scrollTarget = computed(() => injectedScrollContainer?.value ?? null);
		const contextMenuOpen = shallowRef(false);
		const { innerHeight, innerTop, elementHeight, elementTop, hasMeasuredElement, isVisible: messageIsVisible, scrollTarget: effectiveScrollTarget } = useElementScroll(measuredElementRef, scrollTarget);
		const topSentinelVisible = useElementVisibility(topSentinelRef, {
			initialValue: false,
			scrollTarget: effectiveScrollTarget
		});
		const bottomSentinelVisible = useElementVisibility(bottomSentinelRef, {
			initialValue: false,
			scrollTarget: effectiveScrollTarget
		});
		const { trigger } = O();
		const { isMobile } = useBreakpoints();
		const { t } = useI18n();
		const shouldDisableDropdownMenu = computed(() => (isStageWeb() || isStageCapacitor()) && isMobile.value);
		const menuItems = computed(() => createChatActionMenuItems({
			canCopy: props.canCopy && props.copyText.trim().length > 0,
			canRetry: props.canRetry,
			canDelete: props.canDelete,
			retryLabel: t("stage.chat.actions.retry")
		}));
		const hasMenuItems = computed(() => menuItems.value.length > 0);
		const forceVisible = computed(() => contextMenuOpen.value);
		const contentClasses = [
			"z-10000 min-w-36 rounded-xl p-1 shadow-md outline-none",
			"border border-neutral-100/70 bg-white/90 text-neutral-700 backdrop-blur-md",
			"dark:border-neutral-900/80 dark:bg-neutral-900/90 dark:text-neutral-100",
			"data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade",
			"data-[side=right]:animate-slideLeftAndFade data-[side=top]:animate-slideDownAndFade"
		];
		const itemClasses = [
			"relative flex cursor-pointer select-none items-center gap-2 rounded-lg px-3 py-2 text-sm leading-none outline-none",
			"data-[disabled]:pointer-events-none data-[highlighted]:bg-primary-50/80 dark:data-[highlighted]:bg-primary-900/40",
			"transition-colors duration-150 ease-in-out"
		];
		const topIsVisible = computed(() => topSentinelVisible.value);
		const bottomIsVisible = computed(() => bottomSentinelVisible.value);
		const floatingInMiddle = computed(() => !topIsVisible.value && !bottomIsVisible.value);
		const floatingTop = computed(() => {
			if (!hasMeasuredElement.value || !messageIsVisible.value || !floatingInMiddle.value) return 0;
			const buttonSize = 32;
			return clamp$1(innerTop.value - elementTop.value + innerHeight.value / 2 - buttonSize / 2, 0, Math.max(elementHeight.value - buttonSize, 0));
		});
		const showFloatingTrigger = computed(() => {
			if (!hasMenuItems.value || !messageIsVisible.value) return false;
			return !topIsVisible.value || forceVisible.value;
		});
		const floatingTriggerStyle = computed(() => bottomIsVisible.value ? void 0 : { top: `${floatingTop.value}px` });
		const inlineTriggerStyle = computed(() => bottomIsVisible.value ? void 0 : { top: `${floatingTop.value}px` });
		async function handleAction(action) {
			if (action === "copy") {
				if (props.copyText.trim()) {
					await navigator.clipboard.writeText(props.copyText);
					emit("copy");
				}
				return;
			}
			if (action === "retry") {
				emit("retry");
				return;
			}
			emit("delete");
		}
		function handleContextMenuOpenChange(open) {
			contextMenuOpen.value = open;
		}
		function setMeasuredElement(element) {
			measuredElementRef.value = element instanceof HTMLElement ? element : null;
		}
		function useTouching(element) {
			const elementRef = toRef(element);
			const pressStartTime = ref(0);
			const pressNow = ref(0);
			const { resume, pause } = useIntervalFn(() => pressNow.value = Date.now(), 50);
			const isTouching = ref(false);
			const pressedFor = computed(() => {
				if (!isTouching.value || pressStartTime.value === 0) return 0;
				const result = pressNow.value - pressStartTime.value;
				if (result < 0) return 0;
				return result;
			});
			function handleTouchStart() {
				isTouching.value = true;
				pressStartTime.value = Date.now();
				resume();
			}
			function handleTouchMove() {
				isTouching.value = true;
			}
			function handleTouchEnd() {
				isTouching.value = false;
				pressStartTime.value = 0;
				pause();
			}
			function handleTouchCancel() {
				isTouching.value = false;
				pressStartTime.value = 0;
				pause();
			}
			watch(elementRef, (newElement) => {
				if (newElement) {
					const el = newElement;
					el.addEventListener("touchstart", handleTouchStart, { passive: true });
					el.addEventListener("touchmove", handleTouchMove, { passive: true });
					el.addEventListener("touchend", handleTouchEnd, { passive: true });
					el.addEventListener("touchcancel", handleTouchCancel, { passive: true });
				} else if (elementRef.value) {
					const el = elementRef.value;
					el.removeEventListener("touchstart", handleTouchStart);
					el.removeEventListener("touchmove", handleTouchMove);
					el.removeEventListener("touchend", handleTouchEnd);
					el.removeEventListener("touchcancel", handleTouchCancel);
				}
			}, { immediate: true });
			return {
				isTouching,
				pressedFor
			};
		}
		function useSetTimeoutFn(fn, options) {
			let timeoutId = null;
			const delay = options?.delay ?? 1e3;
			function trigger(options) {
				if (timeoutId !== null) return;
				const effectiveDelay = options?.delay ?? delay;
				timeoutId = setTimeout(() => {
					fn();
					timeoutId = null;
				}, effectiveDelay);
			}
			function clear() {
				if (timeoutId !== null) {
					clearTimeout(timeoutId);
					timeoutId = null;
					options?.onClear?.();
				}
			}
			return {
				trigger,
				clear
			};
		}
		const { isTouching } = useTouching(contextMenuContainerElementRef);
		const pressedAnimatable = reactive({ scale: 100 });
		const tl = createTimeline({ defaults: {
			duration: 500,
			autoplay: false
		} }).add(pressedAnimatable, {
			scale: 90,
			ease: "inOut",
			autoplay: false
		}).reset();
		const { trigger: triggerTimer, clear: clearTimer } = useSetTimeoutFn(() => {
			trigger("medium");
			tl.reset();
		}, { delay: 700 });
		watch(isTouching, (val) => {
			if (val) {
				if (tl.completed || tl.paused) tl.restart();
				else tl.play();
				triggerTimer();
			} else {
				tl.reset();
				clearTimer();
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(ContextMenuRoot_default), { "onUpdate:open": handleContextMenuOpenChange }, {
				default: withCtx(() => [createVNode(unref(ContextMenuTrigger_default), { "as-child": "" }, {
					default: withCtx(() => [createBaseVNode("div", {
						ref: "contextMenuContainer",
						class: normalizeClass(["group/chat-action relative w-fit", "transition-transform duration-150 ease-in-out"]),
						style: normalizeStyle({ transform: `scale(${pressedAnimatable.scale / 100})` })
					}, [
						createBaseVNode("div", _hoisted_1$30, null, 512),
						createBaseVNode("div", _hoisted_2$23, null, 512),
						createVNode(unref(DropdownMenuRoot_default), null, {
							default: withCtx(() => [
								!shouldDisableDropdownMenu.value ? (openBlock(), createBlock(unref(DropdownMenuTrigger_default), {
									key: 0,
									"as-child": "",
									class: normalizeClass([
										"absolute z-10 opacity-0 transition-opacity duration-200",
										"group-hover/chat-action:opacity-100 group-focus-within/chat-action:opacity-100",
										forceVisible.value ? "opacity-100" : "",
										props.placement === "left" ? "left-0 top-0 translate-x-[calc(-100%-8px)]" : "right-0 top-0 translate-x-[calc(100%+8px)]"
									]),
									style: normalizeStyle(inlineTriggerStyle.value)
								}, {
									default: withCtx(() => [createBaseVNode("button", {
										class: normalizeClass([
											"pointer-events-auto h-8 w-8 flex items-center justify-center rounded-lg",
											"bg-white/85 text-neutral-500 backdrop-blur-sm",
											"dark:bg-neutral-900/85 dark:text-neutral-300",
											"transition-colors hover:text-primary-500 dark:hover:text-primary-300"
										]),
										"aria-label": __props.menuLabel
									}, [..._cache[0] || (_cache[0] = [createBaseVNode("div", { class: "i-solar:menu-dots-bold text-base" }, null, -1)])], 8, _hoisted_3$22)]),
									_: 1
								}, 8, ["class", "style"])) : createCommentVNode("", true),
								renderSlot(_ctx.$slots, "default", { setMeasuredElement }),
								createVNode(unref(DropdownMenuPortal_default), null, {
									default: withCtx(() => [createVNode(unref(DropdownMenuContent_default), {
										align: "end",
										side: "bottom",
										"side-offset": 6,
										class: normalizeClass(contentClasses)
									}, {
										default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(menuItems.value, (item) => {
											return openBlock(), createBlock(unref(DropdownMenuItem_default), {
												key: item.action,
												class: normalizeClass([...itemClasses, item.danger ? "text-red-500 data-[highlighted]:bg-red-50/80 dark:data-[highlighted]:bg-red-950/40" : ""]),
												onSelect: () => void handleAction(item.action)
											}, {
												default: withCtx(() => [createBaseVNode("div", { class: normalizeClass([item.icon, "text-xs"]) }, null, 2), createBaseVNode("span", null, toDisplayString(item.label), 1)]),
												_: 2
											}, 1032, ["class", "onSelect"]);
										}), 128))]),
										_: 1
									})]),
									_: 1
								})
							]),
							_: 3
						}),
						showFloatingTrigger.value ? (openBlock(), createBlock(unref(DropdownMenuRoot_default), { key: 0 }, {
							default: withCtx(() => [createBaseVNode("div", {
								class: normalizeClass([
									"pointer-events-none flex absolute",
									"group-hover/chat-action:opacity-100 group-focus-within/chat-action:opacity-100",
									"transition-opacity duration-200",
									forceVisible.value ? "opacity-100" : "",
									props.placement === "left" ? "left-0" : "right-0",
									props.placement === "left" ? "translate-x-[calc(-100%-8px)]" : "translate-x-[calc(100%+8px)]",
									bottomIsVisible.value ? "bottom-0" : "top-0"
								]),
								style: normalizeStyle(floatingTriggerStyle.value)
							}, [!shouldDisableDropdownMenu.value ? (openBlock(), createBlock(unref(DropdownMenuTrigger_default), {
								key: 0,
								"as-child": ""
							}, {
								default: withCtx(() => [createBaseVNode("button", {
									class: normalizeClass([
										"pointer-events-auto h-8 w-8 flex items-center justify-center rounded-lg",
										"bg-white/85 text-neutral-500 backdrop-blur-sm",
										"dark:bg-neutral-900/85 dark:text-neutral-300",
										"transition-colors hover:text-primary-500 dark:hover:text-primary-300"
									]),
									"aria-label": __props.menuLabel
								}, [..._cache[1] || (_cache[1] = [createBaseVNode("div", { class: "i-solar:menu-dots-bold text-base" }, null, -1)])], 8, _hoisted_4$19)]),
								_: 1
							})) : createCommentVNode("", true)], 6), createVNode(unref(DropdownMenuPortal_default), null, {
								default: withCtx(() => [createVNode(unref(DropdownMenuContent_default), {
									align: "end",
									side: "bottom",
									"side-offset": 6,
									class: normalizeClass(contentClasses)
								}, {
									default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(menuItems.value, (item) => {
										return openBlock(), createBlock(unref(DropdownMenuItem_default), {
											key: `${item.action}-floating`,
											class: normalizeClass([...itemClasses, item.danger ? "text-red-500 data-[highlighted]:bg-red-50/80 dark:data-[highlighted]:bg-red-950/40" : ""]),
											onSelect: () => void handleAction(item.action)
										}, {
											default: withCtx(() => [createBaseVNode("div", { class: normalizeClass([item.icon, "text-xs"]) }, null, 2), createBaseVNode("span", null, toDisplayString(item.label), 1)]),
											_: 2
										}, 1032, ["class", "onSelect"]);
									}), 128))]),
									_: 1
								})]),
								_: 1
							})]),
							_: 1
						})) : createCommentVNode("", true)
					], 4)]),
					_: 3
				}), createVNode(unref(ContextMenuPortal_default), null, {
					default: withCtx(() => [createVNode(unref(ContextMenuContent_default), { class: normalizeClass([...contentClasses]) }, {
						default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(menuItems.value, (item) => {
							return openBlock(), createBlock(unref(ContextMenuItem_default), {
								key: item.action,
								class: normalizeClass([...itemClasses, item.danger ? "text-red-500 data-[highlighted]:bg-red-50/80 dark:data-[highlighted]:bg-red-950/40" : ""]),
								onSelect: () => void handleAction(item.action)
							}, {
								default: withCtx(() => [createBaseVNode("div", { class: normalizeClass([item.icon, "text-xs"]) }, null, 2), createBaseVNode("span", null, toDisplayString(item.label), 1)]),
								_: 2
							}, 1032, ["class", "onSelect"]);
						}), 128))]),
						_: 1
					}, 8, ["class"])]),
					_: 1
				})]),
				_: 3
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/action-menu/menu-items.ts
function createChatActionMenuItems(options) {
	return [
		options.canCopy ? {
			action: "copy",
			label: "Copy",
			icon: "i-solar:copy-bold"
		} : null,
		options.canRetry ? {
			action: "retry",
			label: options.retryLabel ?? "Retry",
			icon: "i-solar:refresh-bold"
		} : null,
		options.canDelete ? {
			action: "delete",
			label: "Delete",
			icon: "i-solar:trash-bin-minimalistic-bold",
			danger: true
		} : null
	].filter(Boolean);
}
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/response-part.vue
var response_part_default = /* @__PURE__ */ defineComponent({
	__name: "response-part",
	props: {
		message: {},
		variant: {}
	},
	setup(__props) {
		const props = __props;
		const reasoningContent = computed(() => props.message.categorization?.reasoning?.trim() ?? "");
		const hasReasoning = computed(() => reasoningContent.value.length > 0);
		const containerClasses = computed(() => ["mt-2", props.variant === "mobile" ? "text-xs" : "text-sm"]);
		return (_ctx, _cache) => {
			return hasReasoning.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass(containerClasses.value),
				flex: "~ col",
				"gap-1": ""
			}, [createVNode(unref(truncatable_default), { "line-clamp": 1 }, {
				default: withCtx(() => [createVNode(unref(markdown_renderer_default), {
					content: reasoningContent.value,
					class: normalizeClass(["break-words"]),
					text: "sm neutral-700/50 dark:neutral-300/50"
				}, null, 8, ["content"])]),
				_: 1
			})], 2)) : createCommentVNode("", true);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/tool-call-display.ts
/**
* Normalizes a tool result into readable text for compact chat UI.
*
* Before:
* - { ok: true, mode: "focus" }
* - "Tool call error for \"play_chess\": failed"
*
* After:
* - "{\n  \"ok\": true,\n  \"mode\": \"focus\"\n}"
* - "Tool call error for \"play_chess\": failed"
*/
function normalizeToolResultText(result) {
	if (result == null) return "";
	if (typeof result === "string") return result.trim();
	try {
		return JSON.stringify(result, null, 2).trim();
	} catch {
		return String(result).trim();
	}
}
/**
* Creates a displayable `Error` from a failed tool result.
*
* Use when:
* - A tool call block needs to reuse the shared copyable error panel
*
* Expects:
* - Tool failures may arrive as strings or structured values
*
* Returns:
* - `Error` when there is readable text, otherwise `undefined`
*/
function createToolResultError(result) {
	const message = normalizeToolResultText(result);
	if (!message) return;
	return new Error(message);
}
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/tool-call-block.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$29 = ["onClick"];
var _hoisted_2$22 = {
	key: 0,
	"i-eos-icons:loading": "",
	class: "mr-1 inline-block op-50"
};
var _hoisted_3$21 = {
	key: 1,
	"i-solar:danger-circle-bold-duotone": "",
	class: "mr-1 inline-block text-red-500"
};
var _hoisted_4$18 = {
	key: 2,
	"i-solar:check-circle-bold-duotone": "",
	class: "mr-1 inline-block text-emerald-500"
};
var _hoisted_5$14 = {
	key: 3,
	"i-solar:sledgehammer-bold-duotone": "",
	class: "mr-1 inline-block translate-y-1 op-50"
};
var _hoisted_6$11 = { class: "text-xs" };
var _hoisted_7$9 = { class: /* @__PURE__ */ normalizeClass(["rounded-md p-2 w-full", "bg-neutral-100/80 text-sm text-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-200"]) };
var _hoisted_8$8 = { class: /* @__PURE__ */ normalizeClass(["mt-2 whitespace-pre-wrap break-words font-mono"]) };
var _hoisted_9$6 = {
	key: 1,
	class: "whitespace-pre-wrap break-words font-mono"
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/tool-call-block.vue
var tool_call_block_default = /* @__PURE__ */ defineComponent({
	__name: "tool-call-block",
	props: {
		toolName: {},
		args: {},
		state: {},
		result: {}
	},
	setup(__props) {
		const props = __props;
		const resultError = computed(() => props.state === "error" ? createToolResultError(props.result) : void 0);
		const formattedArgs = computed(() => {
			try {
				const parsed = JSON.parse(props.args);
				return JSON.stringify(parsed, null, 2).trim();
			} catch {
				return props.args;
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(collapsible_default), { class: normalizeClass(["bg-primary-100/40 dark:bg-primary-900/60 rounded-lg px-1 pb-1 pt-1", "flex flex-col gap-2 items-start"]) }, {
				trigger: withCtx(({ visible, setVisible }) => [createBaseVNode("button", {
					class: normalizeClass(["w-full text-start", "inline-flex items-center"]),
					onClick: ($event) => setVisible(!visible)
				}, [__props.state === "executing" ? (openBlock(), createElementBlock("div", _hoisted_2$22)) : __props.state === "error" ? (openBlock(), createElementBlock("div", _hoisted_3$21)) : __props.state === "done" ? (openBlock(), createElementBlock("div", _hoisted_4$18)) : (openBlock(), createElementBlock("div", _hoisted_5$14)), createBaseVNode("code", _hoisted_6$11, toDisplayString(__props.toolName), 1)], 8, _hoisted_1$29)]),
				default: withCtx(() => [createBaseVNode("div", _hoisted_7$9, [resultError.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(container_error_default), {
					error: resultError.value,
					"include-stack": false,
					"show-feedback-button": false,
					"height-preset": "auto"
				}, null, 8, ["error"]), createBaseVNode("div", _hoisted_8$8, toDisplayString(formattedArgs.value), 1)], 64)) : (openBlock(), createElementBlock("div", _hoisted_9$6, toDisplayString(formattedArgs.value), 1))])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/utils.ts
function isTextPart(part) {
	return typeof part === "object" && part !== null && "type" in part && part.type === "text" && "text" in part;
}
function getTextFromContentParts(parts) {
	return parts.reduce((texts, part) => {
		if (!isTextPart(part)) return texts;
		const text = part.text?.trim();
		if (text) texts.push(text);
		return texts;
	}, []).join("\n\n");
}
function getChatHistoryItemCopyText(message) {
	if (message.role === "error") return message.content;
	if (message.role === "assistant") {
		if (message.slices?.length) {
			const text = message.slices.filter((slice) => slice.type === "text").map((slice) => slice.text.trim()).filter(Boolean).join("\n\n");
			if (text) return text;
		}
		if (typeof message.content === "string") return message.content;
		if (Array.isArray(message.content)) {
			const text = getTextFromContentParts(message.content);
			if (text) return text;
			return message.content.map((entry) => JSON.stringify(entry)).join("\n");
		}
		return "";
	}
	if (typeof message.content === "string") return message.content;
	if (Array.isArray(message.content)) {
		const text = getTextFromContentParts(message.content);
		if (text) return text;
		return message.content.map((entry) => JSON.stringify(entry)).join("\n");
	}
	return "";
}
function getChatHistoryItemKey(message, index) {
	if (!message) return index;
	if (message.id) return message.id;
	if (message.createdAt != null) return `${message.role}:${message.createdAt}:${index}`;
	return `${message.role}:${index}`;
}
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/tool-call-results.ts
/**
* Creates a lookup from tool-call id to its latest result slice.
*
* Use when:
* - Rendering assistant messages with separate `tool-call` and `tool-call-result` data
* - Streaming messages store tool results on `tool_results` instead of inline slices
*
* Expects:
* - Tool call ids use `toolCall.toolCallId`
* - Tool result ids use `id`
*
* Returns:
* - A map keyed by tool call id, preferring inline result slices over stored results
*/
function createToolCallResultLookup(slices, toolResults = []) {
	const resultMap = /* @__PURE__ */ new Map();
	for (const result of toolResults) resultMap.set(result.id, {
		type: "tool-call-result",
		...result
	});
	for (const slice of slices) if (slice.type === "tool-call-result") resultMap.set(slice.id, slice);
	return resultMap;
}
/**
* Resolves the visual state for a tool call block from its result.
*
* Use when:
* - Tool call UI needs to show success or failure without replacing the assistant message
*
* Expects:
* - Missing result means the call is still running
*
* Returns:
* - `executing` for missing results, `error` for failed results, or `done` for successful results
*/
function resolveToolCallBlockState(result) {
	if (!result) return "executing";
	return result.isError ? "error" : "done";
}
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/assistant-item.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$28 = { class: "<sm:hidden" };
var _hoisted_2$21 = {
	"text-sm": "",
	text: "black/60 dark:white/65",
	"font-normal": ""
};
var _hoisted_3$20 = {
	key: 1,
	class: "flex flex-col gap-2 break-words",
	text: "primary-700 dark:primary-100"
};
var _hoisted_4$17 = {
	key: 2,
	"i-eos-icons:three-dots-loading": ""
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/assistant-item.vue
var assistant_item_default = /* @__PURE__ */ defineComponent({
	__name: "assistant-item",
	props: {
		message: {},
		label: {},
		showPlaceholder: {
			type: Boolean,
			default: false
		},
		variant: { default: "desktop" },
		toolCallRenderers: { default: () => ({}) }
	},
	emits: ["copy", "delete"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const resolvedSlices = computed(() => {
			if (props.message.slices?.length) return props.message.slices;
			if (typeof props.message.content === "string" && props.message.content.trim()) return [{
				type: "text",
				text: props.message.content
			}];
			if (Array.isArray(props.message.content)) {
				const textPart = props.message.content.find((part) => "type" in part && part.type === "text");
				if (textPart?.text) return [{
					type: "text",
					text: textPart.text
				}];
			}
			return [];
		});
		const toolResultById = computed(() => {
			return createToolCallResultLookup(resolvedSlices.value, props.message.tool_results);
		});
		function getToolCallResult(slice) {
			if (slice.type !== "tool-call") return;
			return toolResultById.value.get(slice.toolCall.toolCallId);
		}
		function getToolCallState(slice) {
			return resolveToolCallBlockState(getToolCallResult(slice));
		}
		function getToolCallRenderer(slice) {
			if (slice.type !== "tool-call") return tool_call_block_default;
			return props.toolCallRenderers[slice.toolCall.toolName] ?? tool_call_block_default;
		}
		const showLoader = computed(() => props.showPlaceholder && resolvedSlices.value.length === 0);
		const containerClass = computed(() => props.variant === "mobile" ? "mr-0" : "mr-12");
		const boxClasses = computed(() => [props.variant === "mobile" ? "px-2 py-2 text-sm bg-primary-50/90 dark:bg-primary-950/90" : "px-3 py-3 bg-primary-50/80 dark:bg-primary-950/80"]);
		const copyText = computed(() => getChatHistoryItemCopyText(props.message));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				flex: "",
				class: normalizeClass([containerClass.value, "ph-no-capture"])
			}, [createVNode(unref(action_menu_default), {
				"copy-text": copyText.value,
				"can-delete": !__props.showPlaceholder,
				onCopy: _cache[0] || (_cache[0] = ($event) => emit("copy")),
				onDelete: _cache[1] || (_cache[1] = ($event) => emit("delete"))
			}, {
				default: withCtx(({ setMeasuredElement }) => [createBaseVNode("div", {
					ref: setMeasuredElement,
					flex: "~ col",
					shadow: "sm primary-200/50 dark:none",
					"min-w-20": "",
					"gap-2": "",
					"rounded-xl": "",
					h: "unset <sm:fit",
					class: normalizeClass([boxClasses.value, (unref(isStageWeb)() || unref(isStageCapacitor)()) && props.variant === "mobile" ? "select-none sm:select-auto" : ""])
				}, [
					__props.message.categorization ? (openBlock(), createBlock(response_part_default, {
						key: 0,
						message: __props.message,
						variant: __props.variant
					}, null, 8, ["message", "variant"])) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_1$28, [createBaseVNode("span", _hoisted_2$21, toDisplayString(__props.label), 1)]),
					resolvedSlices.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_3$20, [(openBlock(true), createElementBlock(Fragment, null, renderList(resolvedSlices.value, (slice, sliceIndex) => {
						return openBlock(), createElementBlock(Fragment, { key: sliceIndex }, [slice.type === "tool-call" ? (openBlock(), createBlock(resolveDynamicComponent(getToolCallRenderer(slice)), {
							key: 0,
							"tool-name": slice.toolCall.toolName,
							args: slice.toolCall.args,
							state: getToolCallState(slice),
							result: getToolCallResult(slice)?.result
						}, null, 8, [
							"tool-name",
							"args",
							"state",
							"result"
						])) : slice.type === "tool-call-result" ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [], 64)) : slice.type === "text" ? (openBlock(), createBlock(unref(markdown_renderer_default), {
							key: 2,
							content: slice.text
						}, null, 8, ["content"])) : createCommentVNode("", true)], 64);
					}), 128))])) : showLoader.value ? (openBlock(), createElementBlock("div", _hoisted_4$17)) : createCommentVNode("", true)
				], 2)]),
				_: 1
			}, 8, ["copy-text", "can-delete"])], 2);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/error-item.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$27 = {
	flex: "~ row",
	"gap-2": ""
};
var _hoisted_2$20 = {
	"flex-1": "",
	class: "inline <sm:hidden"
};
var _hoisted_3$19 = {
	"text-sm": "",
	text: "black/60 dark:white/65",
	"font-normal": ""
};
var _hoisted_4$16 = {
	key: 0,
	"i-eos-icons:three-dots-loading": ""
};
var _hoisted_5$13 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["self-end mt-1"])
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/error-item.vue
var error_item_default = /* @__PURE__ */ defineComponent({
	__name: "error-item",
	props: {
		message: {},
		label: {},
		retryLabel: {},
		canRetry: {
			type: Boolean,
			default: false
		},
		showPlaceholder: {
			type: Boolean,
			default: false
		},
		variant: { default: "desktop" }
	},
	emits: [
		"copy",
		"retry",
		"delete"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const boxClasses = computed(() => [
			"min-w-0",
			"max-w-full",
			props.variant === "mobile" ? "px-2 py-2 text-sm" : "px-3 py-3"
		]);
		const copyText = computed(() => getChatHistoryItemCopyText(props.message));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(["flex flex-col", __props.variant === "mobile" ? "mr-0" : "mr-12"]) }, [createVNode(unref(action_menu_default), {
				"copy-text": copyText.value,
				"can-delete": !__props.showPlaceholder,
				"can-retry": __props.canRetry && !__props.showPlaceholder,
				onCopy: _cache[0] || (_cache[0] = ($event) => emit("copy")),
				onRetry: _cache[1] || (_cache[1] = ($event) => emit("retry")),
				onDelete: _cache[2] || (_cache[2] = ($event) => emit("delete"))
			}, {
				default: withCtx(({ setMeasuredElement }) => [createBaseVNode("div", {
					ref: setMeasuredElement,
					class: normalizeClass([
						boxClasses.value,
						"relative",
						"flex flex-col",
						"min-w-20 rounded-xl",
						"h-unset <sm:h-fit",
						"shadow-sm shadow-violet-200/50 dark:shadow-none",
						"bg-violet-100/80 dark:bg-violet-950/80",
						(unref(isStageWeb)() || unref(isStageCapacitor)()) && props.variant === "mobile" ? "select-none sm:select-auto" : ""
					])
				}, [createBaseVNode("div", _hoisted_1$27, [createBaseVNode("div", _hoisted_2$20, [createBaseVNode("span", _hoisted_3$19, toDisplayString(__props.label), 1)]), _cache[4] || (_cache[4] = createBaseVNode("div", {
					"i-solar:danger-triangle-bold-duotone": "",
					"text-violet-500": ""
				}, null, -1))]), __props.showPlaceholder ? (openBlock(), createElementBlock("div", _hoisted_4$16)) : (openBlock(), createBlock(unref(markdown_renderer_default), {
					key: 1,
					content: __props.message.content,
					class: "whitespace-pre-wrap break-all text-violet-500 dark:text-violet-300"
				}, null, 8, ["content"]))], 2)]),
				_: 1
			}, 8, [
				"copy-text",
				"can-delete",
				"can-retry"
			]), __props.canRetry && !__props.showPlaceholder ? (openBlock(), createElementBlock("div", _hoisted_5$13, [createVNode(unref(button_default), {
				size: "sm",
				variant: "ghost",
				shape: "square",
				icon: "i-solar:refresh-bold",
				"aria-label": __props.retryLabel,
				onClick: _cache[3] || (_cache[3] = ($event) => emit("retry"))
			}, null, 8, ["aria-label"])])) : createCommentVNode("", true)], 2);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/user-item.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$26 = {
	"text-sm": "",
	text: "black/60 dark:white/65",
	"font-normal": "",
	class: "inline <sm:hidden"
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/user-item.vue
var user_item_default = /* @__PURE__ */ defineComponent({
	__name: "user-item",
	props: {
		message: {},
		label: {},
		variant: { default: "desktop" }
	},
	emits: ["copy", "delete"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const content = computed(() => {
			const raw = props.message.content;
			if (typeof raw === "string") return raw;
			if (Array.isArray(raw)) {
				const textPart = raw.find((part) => "type" in part && part.type === "text");
				if (textPart?.text) return textPart.text;
				return raw.map((entry) => JSON.stringify(entry)).join("\n");
			}
			return "";
		});
		const containerClasses = computed(() => ["flex", props.variant === "mobile" ? "ml-0 flex-row" : "ml-12 flex-row-reverse"]);
		const boxClasses = computed(() => [props.variant === "mobile" ? "px-2 py-2 text-sm bg-neutral-100/90 dark:bg-neutral-800/90" : "px-3 py-3 bg-neutral-100/80 dark:bg-neutral-800/80"]);
		const copyText = computed(() => getChatHistoryItemCopyText(props.message));
		return (_ctx, _cache) => {
			return __props.message.role === "user" ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: normalizeClass([containerClasses.value, "ph-no-capture"])
			}, [createVNode(unref(action_menu_default), {
				"copy-text": copyText.value,
				placement: "left",
				onCopy: _cache[0] || (_cache[0] = ($event) => emit("copy")),
				onDelete: _cache[1] || (_cache[1] = ($event) => emit("delete"))
			}, {
				default: withCtx(({ setMeasuredElement }) => [createBaseVNode("div", {
					ref: setMeasuredElement,
					flex: "~ col",
					shadow: "sm neutral-200/50 dark:none",
					"min-w-20": "",
					"rounded-xl": "",
					h: "unset <sm:fit",
					class: normalizeClass([boxClasses.value, (unref(isStageWeb)() || unref(isStageCapacitor)()) && props.variant === "mobile" ? "select-none sm:select-auto" : ""])
				}, [createBaseVNode("div", null, [createBaseVNode("span", _hoisted_1$26, toDisplayString(__props.label), 1)]), createVNode(unref(markdown_renderer_default), {
					content: content.value,
					class: "break-words"
				}, null, 8, ["content"])], 2)]),
				_: 1
			}, 8, ["copy-text"])], 2)) : createCommentVNode("", true);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/composables/use-chat-history-scroll.ts
var TAIL_THRESHOLD = 24;
function scheduleAfterLayoutSettles(task) {
	const requestFrame = globalThis.requestAnimationFrame?.bind(globalThis);
	if (!requestFrame) {
		queueMicrotask(task);
		return;
	}
	requestFrame(() => {
		requestFrame(() => {
			task();
		});
	});
}
/**
* Keeps chat history scrolling aligned with user intent instead of raw message churn.
*
* Design purpose:
*
* - Show the latest history on first mount, even if the final layout settles a bit later.
* - Follow a live conversation while the user is still reading at the tail.
* - Stop automatic movement once the user starts inspecting older history.
* - Distinguish a newly inserted tail message from streaming growth of the same tail.
* - Align newly inserted messages to their top edge so long replies start in view.
*
* When to use:
*
* Use this composable for vertically scrolling chat or timeline surfaces where the
* latest item normally appears at the bottom and the UI should remain polite about
* moving the viewport. It is a good fit when messages can arrive from local input,
* remote sync, IPC, streaming generation, or any other reactive source.
*
* How to use:
*
* 1. Render the history inside a single scrolling container.
* 2. Add `data-chat-message-key` to each rendered message wrapper.
* 3. Pass the container ref, rendered message list, and stable key getter.
* 4. Optionally provide `shouldScroll` if the caller needs extra veto logic.
*
* The composable tracks several signals of user intent, including tail proximity,
* pointer/focus inspection of older messages, and text selection in history.
* Automatic follow is preserved only while those signals still indicate that the
* user wants to stay with the live edge.
*/
function useChatHistoryScroll({ containerRef, messages, getKey, shouldScroll }) {
	const isFollowingTail = shallowRef(true);
	const isFollowingConversation = shallowRef(true);
	const isInspectingOlderMessage = shallowRef(false);
	const isSelectionInspectingHistory = shallowRef(false);
	const isInspectingHistory = computed(() => !isFollowingTail.value || isInspectingOlderMessage.value || isSelectionInspectingHistory.value);
	const pendingScrollKey = shallowRef(null);
	const pendingStreamingFollow = shallowRef(false);
	const previousLastMessageKey = shallowRef(null);
	const stopListening = shallowRef(null);
	const didInitialScroll = shallowRef(false);
	const isProgrammaticScroll = shallowRef(false);
	function getContainer() {
		return containerRef.value;
	}
	function getLastMessageKey() {
		const lastIndex = messages.value.length - 1;
		if (lastIndex < 0) return null;
		return getKey(messages.value[lastIndex], lastIndex);
	}
	/**
	* Keep chat auto-scroll tied to user intent instead of raw data churn.
	*
	* Criteria:
	* - Scroll to the bottom once on mount so the latest history is visible initially.
	* - Only auto-scroll when a genuinely new tail message is inserted.
	* - Never treat streaming growth of the current tail message like a new tail insertion;
	*   keep bottom-follow only while the user is already following the conversation.
	* - Only follow the live edge while the user is already near the tail.
	* - Stop automatic movement while the user is inspecting older messages through
	*   scrolling, pointer interaction, focus, or text selection.
	* - Scroll new messages to their top edge so the beginning of long replies stays visible.
	*
	* This is especially important in Electron, where the chat list can be updated by
	* external synced sources and broadcast events, not just by the local input area.
	*/
	function isNearTail(container) {
		return container.scrollTop + container.clientHeight >= container.scrollHeight - TAIL_THRESHOLD;
	}
	function updateFollowingTail() {
		const container = getContainer();
		if (!container) {
			isFollowingTail.value = true;
			return;
		}
		isFollowingTail.value = isNearTail(container);
	}
	function disengageConversationFollow() {
		isFollowingConversation.value = false;
	}
	function syncConversationFollowFromTail() {
		if (isFollowingTail.value) isFollowingConversation.value = true;
	}
	function findMessageElement(target) {
		if (!(target instanceof Node)) return null;
		if (!getContainer()) return null;
		const element = target instanceof Element ? target : target.parentElement;
		if (!element) return null;
		return element.closest("[data-chat-message-key]");
	}
	function isLastMessageElement(element) {
		return element?.dataset.chatMessageKey === `${getLastMessageKey() ?? ""}`;
	}
	function syncPointerOrFocusInspection(target) {
		const element = findMessageElement(target);
		isInspectingOlderMessage.value = !!element && !isLastMessageElement(element);
	}
	function syncSelectionInspection() {
		const selection = document.getSelection();
		if (!selection?.anchorNode) {
			isSelectionInspectingHistory.value = false;
			return;
		}
		const element = findMessageElement(selection.anchorNode);
		isSelectionInspectingHistory.value = !!element && !isLastMessageElement(element);
	}
	function scrollToBottom() {
		const container = getContainer();
		if (!container) return;
		isProgrammaticScroll.value = true;
		container.scrollTo({ top: container.scrollHeight });
		nextTick(() => {
			isProgrammaticScroll.value = false;
			updateFollowingTail();
			syncConversationFollowFromTail();
		});
	}
	function findMessageElementByKey(key) {
		const container = getContainer();
		if (!container) return null;
		const messageElements = Array.from(container.querySelectorAll("[data-chat-message-key]"));
		for (const element of messageElements) if (element.dataset.chatMessageKey === `${key}`) return element;
		return null;
	}
	function bindContainer(container) {
		const handleScroll = () => {
			updateFollowingTail();
			if (!isFollowingTail.value && !isProgrammaticScroll.value) disengageConversationFollow();
			else syncConversationFollowFromTail();
			if (isFollowingTail.value && !isSelectionInspectingHistory.value) isInspectingOlderMessage.value = false;
		};
		const handlePointerOver = (event) => {
			syncPointerOrFocusInspection(event.target);
		};
		const handlePointerOut = (event) => {
			syncPointerOrFocusInspection(event instanceof PointerEvent ? event.relatedTarget : null);
		};
		const handleFocusIn = (event) => {
			syncPointerOrFocusInspection(event.target);
		};
		const handleFocusOut = (event) => {
			syncPointerOrFocusInspection(event.relatedTarget);
		};
		const handleSelectionChange = () => {
			syncSelectionInspection();
		};
		container.addEventListener("scroll", handleScroll, { passive: true });
		container.addEventListener("pointerover", handlePointerOver);
		container.addEventListener("pointerout", handlePointerOut);
		container.addEventListener("focusin", handleFocusIn);
		container.addEventListener("focusout", handleFocusOut);
		document.addEventListener("selectionchange", handleSelectionChange);
		stopListening.value = () => {
			container.removeEventListener("scroll", handleScroll);
			container.removeEventListener("pointerover", handlePointerOver);
			container.removeEventListener("pointerout", handlePointerOut);
			container.removeEventListener("focusin", handleFocusIn);
			container.removeEventListener("focusout", handleFocusOut);
			document.removeEventListener("selectionchange", handleSelectionChange);
		};
	}
	watch(containerRef, (container) => {
		stopListening.value?.();
		stopListening.value = null;
		if (!container) return;
		bindContainer(container);
		updateFollowingTail();
		syncConversationFollowFromTail();
		syncSelectionInspection();
		if (!didInitialScroll.value) {
			didInitialScroll.value = true;
			nextTick(() => {
				scheduleAfterLayoutSettles(() => {
					scrollToBottom();
				});
			});
		}
	}, { immediate: true });
	watch(messages, (currentMessages) => {
		const currentLastIndex = currentMessages.length - 1;
		if (currentLastIndex < 0) {
			previousLastMessageKey.value = null;
			pendingScrollKey.value = null;
			isInspectingOlderMessage.value = false;
			isSelectionInspectingHistory.value = false;
			return;
		}
		const currentLastMessage = currentMessages[currentLastIndex];
		const currentLastKey = getKey(currentLastMessage, currentLastIndex);
		const previousTailKey = previousLastMessageKey.value;
		previousLastMessageKey.value = currentLastKey;
		if (previousTailKey == null) {
			pendingScrollKey.value = null;
			pendingStreamingFollow.value = false;
			return;
		}
		if (previousTailKey === currentLastKey) {
			pendingScrollKey.value = null;
			if (!isFollowingConversation.value || isInspectingOlderMessage.value || isSelectionInspectingHistory.value) {
				pendingStreamingFollow.value = false;
				return;
			}
			pendingStreamingFollow.value = true;
			return;
		}
		if (!isFollowingConversation.value || isInspectingOlderMessage.value || isSelectionInspectingHistory.value) {
			pendingScrollKey.value = null;
			pendingStreamingFollow.value = false;
			return;
		}
		if (shouldScroll?.({
			reason: "new-message",
			messageKey: currentLastKey,
			role: currentLastMessage.role,
			isFollowingTail: isFollowingConversation.value,
			isInspectingHistory: isInspectingOlderMessage.value || isSelectionInspectingHistory.value
		}) === false) {
			pendingScrollKey.value = null;
			pendingStreamingFollow.value = false;
			return;
		}
		pendingScrollKey.value = currentLastKey;
		pendingStreamingFollow.value = false;
	}, {
		deep: false,
		immediate: true
	});
	watch(pendingScrollKey, async (messageKey) => {
		if (messageKey == null) return;
		await nextTick();
		const target = findMessageElementByKey(messageKey);
		pendingScrollKey.value = null;
		if (!target) return;
		isProgrammaticScroll.value = true;
		target.scrollIntoView({ block: "start" });
		nextTick(() => {
			isProgrammaticScroll.value = false;
			isFollowingConversation.value = true;
			updateFollowingTail();
		});
	}, { flush: "post" });
	watch(pendingStreamingFollow, async (shouldFollow) => {
		if (!shouldFollow) return;
		await nextTick();
		pendingStreamingFollow.value = false;
		scrollToBottom();
	}, { flush: "post" });
	onScopeDispose(() => {
		stopListening.value?.();
	});
	return {
		isFollowingTail: readonly(isFollowingTail),
		isInspectingHistory: readonly(isInspectingHistory),
		scrollToBottom
	};
}
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/history.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$25 = [
	"data-chat-message-index",
	"data-chat-message-key",
	"data-chat-message-role"
];
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/components/history.vue
var history_default = /* @__PURE__ */ defineComponent({
	__name: "history",
	props: {
		messages: {},
		streamingMessage: {},
		sending: {
			type: Boolean,
			default: false
		},
		assistantLabel: {},
		userLabel: {},
		errorLabel: {},
		retryLabel: {},
		variant: { default: "desktop" },
		toolCallRenderers: { default: () => ({}) }
	},
	emits: [
		"copyMessage",
		"deleteMessage",
		"retryMessage"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const chatHistoryRef = ref();
		provide(chatScrollContainerKey, chatHistoryRef);
		const { t } = useI18n();
		const labels = computed(() => ({
			assistant: props.assistantLabel ?? t("stage.chat.message.character-name.airi"),
			user: props.userLabel ?? t("stage.chat.message.character-name.you"),
			error: props.errorLabel ?? t("stage.chat.message.character-name.core-system"),
			retry: props.retryLabel ?? t("stage.chat.actions.retry")
		}));
		const streaming = computed(() => props.streamingMessage ?? {
			role: "assistant",
			content: "",
			slices: [],
			tool_results: [],
			createdAt: Date.now()
		});
		const showStreamingPlaceholder = computed(() => (streaming.value.slices?.length ?? 0) === 0 && !streaming.value.content);
		const streamingTs = computed(() => streaming.value?.createdAt);
		function shouldShowPlaceholder(message) {
			const ts = streamingTs.value;
			if (ts == null) return false;
			return message.context?.createdAt === ts || message.createdAt === ts;
		}
		const renderMessages = computed(() => {
			if (!props.sending) return props.messages;
			const streamTs = streamingTs.value;
			if (!streamTs) return props.messages;
			if (streamTs && props.messages.some((msg) => msg?.role === "assistant" && msg?.createdAt === streamTs)) return props.messages;
			return [...props.messages, streaming.value];
		});
		useChatHistoryScroll({
			containerRef: chatHistoryRef,
			messages: renderMessages,
			getKey: getChatHistoryItemKey
		});
		function emitCopyMessage(message, index) {
			emit("copyMessage", {
				message,
				index,
				key: getChatHistoryItemKey(message, index)
			});
		}
		function emitDeleteMessage(message, index) {
			emit("deleteMessage", {
				message,
				index,
				key: getChatHistoryItemKey(message, index)
			});
		}
		function emitRetryMessage(message, index) {
			emit("retryMessage", {
				message,
				index,
				key: getChatHistoryItemKey(message, index)
			});
		}
		return (_ctx, _cache) => {
			const _directive_auto_animate = resolveDirective("auto-animate");
			return withDirectives((openBlock(), createElementBlock("div", {
				ref_key: "chatHistoryRef",
				ref: chatHistoryRef,
				flex: "~ col",
				relative: "",
				"h-full": "",
				"w-full": "",
				"overflow-y-auto": "",
				"rounded-xl": "",
				px: "<sm:2",
				py: "<sm:2",
				class: normalizeClass(__props.variant === "mobile" ? "gap-1" : "gap-2")
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(renderMessages.value, (message, index) => {
				return openBlock(), createElementBlock("div", {
					key: unref(getChatHistoryItemKey)(message, index),
					"data-chat-message-index": index,
					"data-chat-message-key": String(unref(getChatHistoryItemKey)(message, index)),
					"data-chat-message-role": message.role
				}, [message.role === "error" ? (openBlock(), createBlock(error_item_default, {
					key: 0,
					message,
					label: labels.value.error,
					"retry-label": labels.value.retry,
					"can-retry": renderMessages.value[index - 1]?.role === "user",
					"show-placeholder": __props.sending && index === renderMessages.value.length - 1,
					variant: __props.variant,
					onCopy: ($event) => emitCopyMessage(message, index),
					onRetry: ($event) => emitRetryMessage(message, index),
					onDelete: ($event) => emitDeleteMessage(message, index)
				}, null, 8, [
					"message",
					"label",
					"retry-label",
					"can-retry",
					"show-placeholder",
					"variant",
					"onCopy",
					"onRetry",
					"onDelete"
				])) : message.role === "assistant" ? (openBlock(), createBlock(assistant_item_default, {
					key: 1,
					message,
					label: labels.value.assistant,
					"show-placeholder": shouldShowPlaceholder(message) && showStreamingPlaceholder.value,
					variant: __props.variant,
					"tool-call-renderers": __props.toolCallRenderers,
					onCopy: ($event) => emitCopyMessage(message, index),
					onDelete: ($event) => emitDeleteMessage(message, index)
				}, null, 8, [
					"message",
					"label",
					"show-placeholder",
					"variant",
					"tool-call-renderers",
					"onCopy",
					"onDelete"
				])) : message.role === "user" ? (openBlock(), createBlock(user_item_default, {
					key: 2,
					message,
					label: labels.value.user,
					variant: __props.variant,
					onCopy: ($event) => emitCopyMessage(message, index),
					onDelete: ($event) => emitDeleteMessage(message, index)
				}, null, 8, [
					"message",
					"label",
					"variant",
					"onCopy",
					"onDelete"
				])) : createCommentVNode("", true)], 8, _hoisted_1$25);
			}), 128))], 2)), [[_directive_auto_animate]]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/stores/journal-preview.ts
var useJournalPreviewStore = defineStore("journal-preview", () => {
	const previewModal = ref(null);
	function openTextPreview(entry) {
		previewModal.value = {
			type: "text",
			title: entry.title,
			content: entry.content
		};
	}
	function openImagePreview(entry) {
		if (!entry.url) return;
		previewModal.value = {
			type: "image",
			title: entry.title,
			content: entry.url
		};
	}
	function closePreview() {
		previewModal.value = null;
	}
	function downloadImage(url, title) {
		if (!url) return;
		const link = document.createElement("a");
		link.href = url;
		link.download = `AIRI-Journal-${(title || "Image").replace(/[<>:"/\\|?*]/g, "_")}.png`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	}
	return {
		previewModal,
		openTextPreview,
		openImagePreview,
		closePreview,
		downloadImage
	};
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/JournalPreviewModal.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$24 = { class: /* @__PURE__ */ normalizeClass([
	"relative mx-4 max-h-[80vh] max-w-md w-full overflow-hidden rounded-2xl",
	"bg-white shadow-2xl dark:bg-neutral-900",
	"animate-scale-in"
]) };
var _hoisted_2$19 = { class: /* @__PURE__ */ normalizeClass(["flex items-center justify-between border-b border-neutral-200/50 px-4 py-3", "dark:border-neutral-700/50"]) };
var _hoisted_3$18 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-2 text-sm font-bold", "text-neutral-800 dark:text-neutral-100"]) };
var _hoisted_4$15 = { class: "truncate" };
var _hoisted_5$12 = { class: "flex items-center gap-1" };
var _hoisted_6$10 = {
	key: 0,
	class: "max-h-[60vh] overflow-y-auto px-4 py-3"
};
var _hoisted_7$8 = {
	key: 1,
	class: "flex items-center justify-center p-2"
};
var _hoisted_8$7 = ["src"];
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/chat/JournalPreviewModal.vue
var JournalPreviewModal_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "JournalPreviewModal",
	setup(__props) {
		const store = useJournalPreviewStore();
		const { previewModal } = storeToRefs(store);
		const { closePreview, downloadImage } = store;
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Teleport, { to: "body" }, [createVNode(Transition, { name: "modal-fade" }, {
				default: withCtx(() => [unref(previewModal) ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm",
					onClick: _cache[2] || (_cache[2] = withModifiers((...args) => unref(closePreview) && unref(closePreview)(...args), ["self"]))
				}, [createBaseVNode("div", _hoisted_1$24, [createBaseVNode("div", _hoisted_2$19, [createBaseVNode("div", _hoisted_3$18, [createBaseVNode("div", { class: normalizeClass(unref(previewModal).type === "text" ? "i-solar:notebook-bold-duotone" : "i-solar:gallery-bold-duotone") }, null, 2), createBaseVNode("span", _hoisted_4$15, toDisplayString(unref(previewModal).title), 1)]), createBaseVNode("div", _hoisted_5$12, [unref(previewModal).type === "image" ? (openBlock(), createElementBlock("button", {
					key: 0,
					class: normalizeClass([
						"rounded-full p-1 text-neutral-400 transition-colors",
						"hover:bg-neutral-100 hover:text-neutral-600",
						"dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
					]),
					title: "Download image",
					onClick: _cache[0] || (_cache[0] = ($event) => unref(downloadImage)(unref(previewModal).content, unref(previewModal).title))
				}, [..._cache[3] || (_cache[3] = [createBaseVNode("div", {
					"i-solar:download-minimalistic-bold-duotone": "",
					class: "text-lg"
				}, null, -1)])])) : createCommentVNode("", true), createBaseVNode("button", {
					class: normalizeClass([
						"rounded-full p-1 text-neutral-400 transition-colors",
						"hover:bg-neutral-100 hover:text-neutral-600",
						"dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
					]),
					onClick: _cache[1] || (_cache[1] = (...args) => unref(closePreview) && unref(closePreview)(...args))
				}, [..._cache[4] || (_cache[4] = [createBaseVNode("div", {
					"i-solar:close-circle-bold-duotone": "",
					class: "text-lg"
				}, null, -1)])])])]), unref(previewModal).type === "text" ? (openBlock(), createElementBlock("div", _hoisted_6$10, [createVNode(unref(markdown_renderer_default), {
					content: unref(previewModal).content,
					class: "max-w-none prose prose-sm dark:prose-invert"
				}, null, 8, ["content"])])) : (openBlock(), createElementBlock("div", _hoisted_7$8, [createBaseVNode("img", {
					src: unref(previewModal).content,
					class: "max-h-[60vh] w-auto rounded-lg object-contain"
				}, null, 8, _hoisted_8$7)]))])])) : createCommentVNode("", true)]),
				_: 1
			})]);
		};
	}
}), [["__scopeId", "data-v-622f701c"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/connection/settings/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$23 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-lg",
	"bg-neutral-50",
	"p-4",
	"dark:bg-neutral-800",
	"flex flex-col",
	"gap-4"
]) };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/connection/settings/index.vue
var settings_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const { t } = useI18n();
		const { websocketUrl } = storeToRefs(useModsServerChannelStore());
		const websocketUrlModel = computed({
			get() {
				return websocketUrl.value;
			},
			set(value) {
				if (value === void 0) return;
				websocketUrl.value = value;
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$23, [createVNode(unref(field_input_default), {
				modelValue: websocketUrlModel.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => websocketUrlModel.value = $event),
				label: unref(t)("settings.pages.connection.websocket-url.label"),
				description: unref(t)("settings.pages.connection.websocket-url.description"),
				placeholder: unref(t)("settings.pages.connection.websocket-url.placeholder")
			}, null, 8, [
				"modelValue",
				"label",
				"description",
				"placeholder"
			]), renderSlot(_ctx.$slots, "platform-specific")]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/audio-input/hearing-config.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$22 = { class: "space-y-2" };
var _hoisted_2$18 = { class: "flex flex-col items-center justify-center py-2" };
var _hoisted_3$17 = { class: "relative h-28 w-28 select-none" };
var _hoisted_4$14 = {
	key: 0,
	class: "mt-3 w-full"
};
var _hoisted_5$11 = { class: "mt-3 w-full" };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/audio-input/hearing-config.vue
var hearing_config_default = /* @__PURE__ */ defineComponent({
	__name: "hearing-config",
	props: /* @__PURE__ */ mergeModels({
		enabled: {
			type: Boolean,
			default: false
		},
		granted: {
			type: Boolean,
			default: false
		},
		audioInputs: { default: () => [] },
		volumeLevel: { default: 0 }
	}, {
		"enabled": { type: Boolean },
		"enabledModifiers": {},
		"selectedAudioInput": {},
		"selectedAudioInputModifiers": {}
	}),
	emits: ["update:enabled", "update:selectedAudioInput"],
	setup(__props) {
		const props = __props;
		const enabled = useModel(__props, "enabled");
		const selectedAudioInput = useModel(__props, "selectedAudioInput");
		const ringEnabledClass = computed(() => enabled.value ? "bg-primary-500/15 dark:bg-primary-600/20" : "bg-neutral-300/20 dark:bg-neutral-700/20");
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$22, [createBaseVNode("div", _hoisted_2$18, [
				createBaseVNode("div", _hoisted_3$17, [
					createBaseVNode("div", {
						class: normalizeClass(["absolute left-1/2 top-1/2 h-20 w-20 rounded-full transition-all duration-150 -translate-x-1/2 -translate-y-1/2", ringEnabledClass.value]),
						style: normalizeStyle({
							transform: `translate(-50%, -50%) scale(${1 + props.volumeLevel / 100 * .35})`,
							opacity: String(.25 + props.volumeLevel / 100 * .25)
						})
					}, null, 6),
					createBaseVNode("div", {
						class: normalizeClass(["absolute left-1/2 top-1/2 h-24 w-24 rounded-full transition-all duration-200 -translate-x-1/2 -translate-y-1/2", props.enabled ? "bg-primary-500/10 dark:bg-primary-600/15" : "bg-neutral-300/10 dark:bg-neutral-700/10"]),
						style: normalizeStyle({
							transform: `translate(-50%, -50%) scale(${1.2 + props.volumeLevel / 100 * .55})`,
							opacity: String(.15 + props.volumeLevel / 100 * .2)
						})
					}, null, 6),
					createBaseVNode("div", {
						class: normalizeClass(["absolute left-1/2 top-1/2 h-28 w-28 rounded-full transition-all duration-300 -translate-x-1/2 -translate-y-1/2", props.enabled ? "bg-primary-500/5 dark:bg-primary-600/10" : "bg-neutral-300/5 dark:bg-neutral-700/5"]),
						style: normalizeStyle({
							transform: `translate(-50%, -50%) scale(${1.5 + props.volumeLevel / 100 * .8})`,
							opacity: String(.08 + props.volumeLevel / 100 * .15)
						})
					}, null, 6),
					createBaseVNode("button", {
						class: normalizeClass(["absolute left-1/2 top-1/2 grid h-16 w-16 place-items-center rounded-full shadow-md outline-none transition-all duration-200 -translate-x-1/2 -translate-y-1/2", [props.enabled ? "bg-primary-500 text-white hover:bg-primary-600 active:scale-95" : "bg-neutral-200 text-neutral-600 hover:bg-neutral-300 active:scale-95 dark:bg-neutral-700 dark:text-neutral-200"]]),
						onClick: _cache[0] || (_cache[0] = () => enabled.value = !enabled.value)
					}, [createBaseVNode("div", { class: normalizeClass([enabled.value ? "i-ph:microphone" : "i-ph:microphone-slash", "h-6 w-6"]) }, null, 2)], 2)
				]),
				_cache[3] || (_cache[3] = createBaseVNode("div", { class: "mt-3 h-1" }, null, -1)),
				!props.granted ? (openBlock(), createElementBlock("div", _hoisted_4$14, [createVNode(unref(callout_default), {
					theme: "orange",
					label: "Microphone permission required"
				}, {
					default: withCtx(() => [..._cache[2] || (_cache[2] = [createBaseVNode("div", { class: "text-sm" }, " The app doesn't have permission to access your microphone. Please grant microphone access in your system settings to enable audio input. ", -1)])]),
					_: 1
				})])) : createCommentVNode("", true)
			]), createBaseVNode("div", _hoisted_5$11, [createVNode(unref(field_combobox_select_default), {
				modelValue: selectedAudioInput.value,
				"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectedAudioInput.value = $event),
				label: "Input device",
				description: "Select the microphone you want to use.",
				options: props.audioInputs.map((device) => ({
					label: device.label || "Unknown Device",
					value: device.deviceId
				})),
				placeholder: "Select microphone",
				layout: "vertical"
			}, null, 8, ["modelValue", "options"])])]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/audio-input/hearing-config-dialog.vue
var hearing_config_dialog_default = /* @__PURE__ */ defineComponent({
	__name: "hearing-config-dialog",
	props: /* @__PURE__ */ mergeModels({
		overlayDim: { type: Boolean },
		overlayBlur: { type: Boolean },
		granted: { type: Boolean },
		audioInputs: {},
		volumeLevel: {}
	}, {
		"show": {
			type: Boolean,
			default: false,
			required: false
		},
		"showModifiers": {},
		"selectedAudioInput": {},
		"selectedAudioInputModifiers": {},
		"enabled": {
			type: Boolean,
			default: false
		},
		"enabledModifiers": {}
	}),
	emits: [
		"update:show",
		"update:selectedAudioInput",
		"update:enabled"
	],
	setup(__props) {
		const props = __props;
		const showDialog = useModel(__props, "show");
		const selectedAudioInput = useModel(__props, "selectedAudioInput");
		const enabled = useModel(__props, "enabled");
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
				}), createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(DialogOverlay_default), { class: normalizeClass([[props.overlayDim ? "bg-black/50" : "", props.overlayBlur ? "backdrop-blur-sm" : ""], "fixed inset-0 z-[9999] data-[state=closed]:animate-fadeOut data-[state=open]:animate-fadeIn"]) }, null, 8, ["class"]), createVNode(unref(DialogContent_default), { class: "fixed left-1/2 top-1/2 z-[9999] max-h-full max-w-5xl w-[92dvw] transform overflow-y-scroll rounded-2xl bg-white p-6 shadow-xl outline-none backdrop-blur-md scrollbar-none -translate-x-1/2 -translate-y-1/2 data-[state=closed]:animate-contentHide data-[state=open]:animate-contentShow dark:bg-neutral-900" }, {
						default: withCtx(() => [
							createVNode(unref(VisuallyHidden_default), null, {
								default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
									default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode("Hearing Input", -1)])]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(hearing_config_default, {
								enabled: enabled.value,
								"onUpdate:enabled": _cache[0] || (_cache[0] = ($event) => enabled.value = $event),
								"selected-audio-input": selectedAudioInput.value,
								"onUpdate:selectedAudioInput": _cache[1] || (_cache[1] = ($event) => selectedAudioInput.value = $event),
								"audio-inputs": props.audioInputs,
								granted: props.granted,
								"volume-level": props.volumeLevel
							}, null, 8, [
								"enabled",
								"selected-audio-input",
								"audio-inputs",
								"granted",
								"volume-level"
							]),
							renderSlot(_ctx.$slots, "extra")
						]),
						_: 3
					})]),
					_: 3
				})]),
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
				}), createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(Bt), { class: "fixed inset-0" }), createVNode(unref(Ct), {
						class: normalizeClass([
							"fixed bottom-0 left-0 right-0 z-1000",
							"mt-20 px-4 pt-4",
							"flex flex-col",
							"h-full max-h-80",
							"rounded-t-[32px] outline-none backdrop-blur-md",
							"bg-neutral-50/85 dark:bg-neutral-900/90"
						]),
						style: normalizeStyle({ paddingBottom: `${Math.max(Number.parseFloat(unref(screenSafeArea).bottom.value.replace("px", "")), 24)}px` })
					}, {
						default: withCtx(() => [
							createVNode(unref(Nt), { class: normalizeClass(["[div&]:bg-neutral-400 [div&]:dark:bg-neutral-600"]) }),
							createVNode(hearing_config_default, {
								enabled: enabled.value,
								"onUpdate:enabled": _cache[3] || (_cache[3] = ($event) => enabled.value = $event),
								"selected-audio-input": selectedAudioInput.value,
								"onUpdate:selectedAudioInput": _cache[4] || (_cache[4] = ($event) => selectedAudioInput.value = $event),
								"audio-inputs": props.audioInputs,
								granted: props.granted,
								"volume-level": props.volumeLevel
							}, null, 8, [
								"enabled",
								"selected-audio-input",
								"audio-inputs",
								"granted",
								"volume-level"
							]),
							renderSlot(_ctx.$slots, "extra")
						]),
						_: 3
					}, 8, ["style"])]),
					_: 3
				})]),
				_: 3
			}, 8, ["open"]));
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/bug-report/bug-report-form.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$21 = { class: /* @__PURE__ */ normalizeClass(["min-h-0 min-w-0 w-full flex flex-1 flex-col gap-4"]) };
var _hoisted_2$17 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-2"])
};
var _hoisted_3$16 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["text-xs text-neutral-500 dark:text-neutral-400"])
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/bug-report/bug-report-form.vue
var bug_report_form_default = /* @__PURE__ */ defineComponent({
	__name: "bug-report-form",
	props: /* @__PURE__ */ mergeModels({
		sending: {
			type: Boolean,
			default: false
		},
		submitError: { default: void 0 },
		submitLabel: {},
		triageContextSummary: { default: "" }
	}, {
		"description": { default: "" },
		"descriptionModifiers": {},
		"includeTriageContext": {
			type: Boolean,
			default: false
		},
		"includeTriageContextModifiers": {},
		"uploadMediaFromLibrary": {
			type: Boolean,
			default: false
		},
		"uploadMediaFromLibraryModifiers": {},
		"screenshotFiles": { default: void 0 },
		"screenshotFilesModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels([
		"submit",
		"requestTriageContext",
		"feedback"
	], [
		"update:description",
		"update:includeTriageContext",
		"update:uploadMediaFromLibrary",
		"update:screenshotFiles"
	]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const description = useModel(__props, "description");
		const includeTriageContext = useModel(__props, "includeTriageContext");
		const uploadMediaFromLibrary = useModel(__props, "uploadMediaFromLibrary");
		const screenshotFiles = useModel(__props, "screenshotFiles");
		const { t } = useI18n();
		const canSubmit = computed(() => description.value.trim().length > 0 && !props.sending);
		const triageDescription = computed(() => props.triageContextSummary || t("settings.dialogs.bug-report.triage-description"));
		const resolvedSubmitLabel = computed(() => props.submitLabel || t("settings.dialogs.bug-report.submit-label"));
		const selectedScreenshotCount = computed(() => screenshotFiles.value?.length ?? 0);
		function onIncludeTriageContextChange(next) {
			if (next) {
				emit("requestTriageContext");
				return;
			}
			uploadMediaFromLibrary.value = false;
			screenshotFiles.value = void 0;
		}
		function onUploadMediaFromLibraryChange(next) {
			if (!next) screenshotFiles.value = void 0;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$21, [
				createVNode(unref(textarea_default), {
					modelValue: description.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => description.value = $event),
					class: normalizeClass(["min-h-44 text-sm"]),
					placeholder: unref(t)("settings.dialogs.bug-report.description-placeholder")
				}, null, 8, ["modelValue", "placeholder"]),
				createVNode(unref(field_checkbox_default), {
					modelValue: includeTriageContext.value,
					"onUpdate:modelValue": [_cache[1] || (_cache[1] = ($event) => includeTriageContext.value = $event), onIncludeTriageContextChange],
					label: unref(t)("settings.dialogs.bug-report.include-current-page-screenshot"),
					description: triageDescription.value
				}, null, 8, [
					"modelValue",
					"label",
					"description"
				]),
				includeTriageContext.value ? (openBlock(), createElementBlock("div", _hoisted_2$17, [
					createVNode(unref(field_checkbox_default), {
						modelValue: uploadMediaFromLibrary.value,
						"onUpdate:modelValue": [_cache[2] || (_cache[2] = ($event) => uploadMediaFromLibrary.value = $event), onUploadMediaFromLibraryChange],
						label: unref(t)("settings.dialogs.bug-report.manual-media.label"),
						description: unref(t)("settings.dialogs.bug-report.manual-media.optional")
					}, null, 8, [
						"modelValue",
						"label",
						"description"
					]),
					uploadMediaFromLibrary.value ? (openBlock(), createBlock(unref(field_input_file_default), {
						key: 0,
						modelValue: screenshotFiles.value,
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => screenshotFiles.value = $event),
						label: unref(t)("settings.dialogs.bug-report.media-files.label"),
						description: unref(t)("settings.dialogs.bug-report.media-files.description"),
						accept: "image/*,video/*",
						multiple: "",
						placeholder: unref(t)("settings.dialogs.bug-report.media-files.placeholder")
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"placeholder"
					])) : createCommentVNode("", true),
					uploadMediaFromLibrary.value && selectedScreenshotCount.value > 0 ? (openBlock(), createElementBlock("div", _hoisted_3$16, toDisplayString(unref(t)("settings.dialogs.bug-report.media-files.selected-count", { count: selectedScreenshotCount.value })), 1)) : createCommentVNode("", true)
				])) : createCommentVNode("", true),
				_cache[6] || (_cache[6] = createBaseVNode("div", { class: normalizeClass(["min-h-0 flex-1"]) }, null, -1)),
				__props.submitError ? (openBlock(), createBlock(unref(container_error_default), {
					key: 1,
					error: __props.submitError,
					"height-preset": "sm",
					onFeedback: _cache[4] || (_cache[4] = ($event) => emit("feedback"))
				}, null, 8, ["error"])) : createCommentVNode("", true),
				createVNode(unref(button_default), {
					loading: __props.sending,
					disabled: !canSubmit.value,
					size: "lg",
					block: "",
					class: normalizeClass(["min-h-14 text-base font-semibold"]),
					onClick: _cache[5] || (_cache[5] = ($event) => emit("submit"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(resolvedSubmitLabel.value), 1)]),
					_: 1
				}, 8, ["loading", "disabled"])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/bug-report/bug-report-payload.ts
function createBugReportPageContext(win = globalThis.window) {
	if (!win) return null;
	const now = win.Date?.now?.() ?? Date.now();
	const timeZone = win.Intl?.DateTimeFormat?.()?.resolvedOptions?.()?.timeZone ?? "unknown";
	return {
		url: win.location?.href ?? "unknown",
		title: win.document?.title ?? "",
		userAgent: win.navigator?.userAgent ?? "unknown",
		viewport: `${win.innerWidth ?? 0}x${win.innerHeight ?? 0}`,
		language: win.navigator?.language ?? "unknown",
		timeZone,
		timestamp: new Date(now).toISOString()
	};
}
function buildBugReportPayload(options) {
	const sections = [
		"## Bug Report",
		"",
		options.description.trim() || "_No description provided._"
	];
	if (!options.includeTriageContext) return sections.join("\n");
	sections.push("", "## Triage Context");
	if (options.context) sections.push(`- URL: ${options.context.url}`, `- Title: ${options.context.title || "unknown"}`, `- Viewport: ${options.context.viewport}`, `- User Agent: ${options.context.userAgent}`, `- Language: ${options.context.language}`, `- Time Zone: ${options.context.timeZone}`, `- Captured At: ${options.context.timestamp}`);
	else sections.push("- Page context unavailable");
	sections.push(`- Screenshot attached: ${options.screenshotAttached ? "yes" : "no"}`);
	return sections.join("\n");
}
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/bug-report/bug-report-dialog.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$20 = { class: /* @__PURE__ */ normalizeClass(["mb-4 flex flex-col gap-1"]) };
var _hoisted_2$16 = { class: /* @__PURE__ */ normalizeClass(["mb-4 mt-2 flex flex-col gap-1"]) };
var _hoisted_3$15 = { class: /* @__PURE__ */ normalizeClass(["text-lg font-semibold text-neutral-900 dark:text-neutral-100"]) };
var _hoisted_4$13 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-600 dark:text-neutral-300"]) };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/bug-report/bug-report-dialog.vue
var bug_report_dialog_default = /* @__PURE__ */ defineComponent({
	__name: "bug-report-dialog",
	props: /* @__PURE__ */ mergeModels({
		sending: {
			type: Boolean,
			default: false
		},
		submitError: { default: void 0 },
		title: {},
		subtitle: {},
		submitLabel: {},
		triageContextSummary: { default: "" },
		pageContext: { default: null },
		screenshotAttached: {
			type: Boolean,
			default: false
		}
	}, {
		"modelValue": {
			type: Boolean,
			default: false,
			required: false
		},
		"modelModifiers": {},
		"description": { default: "" },
		"descriptionModifiers": {},
		"includeTriageContext": {
			type: Boolean,
			default: false
		},
		"includeTriageContextModifiers": {},
		"uploadMediaFromLibrary": {
			type: Boolean,
			default: false
		},
		"uploadMediaFromLibraryModifiers": {},
		"screenshotFiles": { default: void 0 },
		"screenshotFilesModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels([
		"submit",
		"requestTriageContext",
		"feedback"
	], [
		"update:modelValue",
		"update:description",
		"update:includeTriageContext",
		"update:uploadMediaFromLibrary",
		"update:screenshotFiles"
	]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const showDialog = useModel(__props, "modelValue");
		const description = useModel(__props, "description");
		const includeTriageContext = useModel(__props, "includeTriageContext");
		const uploadMediaFromLibrary = useModel(__props, "uploadMediaFromLibrary");
		const screenshotFiles = useModel(__props, "screenshotFiles");
		const { t } = useI18n();
		const { isDesktop } = useBreakpoints();
		const screenSafeArea = useScreenSafeArea();
		useResizeObserver(document.documentElement, () => screenSafeArea.update());
		onMounted(() => screenSafeArea.update());
		const effectiveTriageSummary = computed(() => {
			if (props.triageContextSummary) return props.triageContextSummary;
			return t("settings.dialogs.bug-report.triage-description");
		});
		const resolvedTitle = computed(() => props.title || t("settings.dialogs.bug-report.title"));
		const resolvedSubtitle = computed(() => props.subtitle || t("settings.dialogs.bug-report.subtitle"));
		const resolvedSubmitLabel = computed(() => props.submitLabel || t("settings.dialogs.bug-report.submit-label"));
		function onSubmit() {
			const trimmedDescription = description.value.trim();
			if (!trimmedDescription) return;
			const includeContext = includeTriageContext.value;
			const selectedScreenshotFiles = screenshotFiles.value ?? [];
			const context = includeContext ? props.pageContext ?? createBugReportPageContext() : null;
			const screenshotAttached = includeContext && (props.screenshotAttached || selectedScreenshotFiles.length > 0);
			emit("submit", {
				description: trimmedDescription,
				includeTriageContext: includeContext,
				context,
				screenshotAttached,
				screenshotFiles: selectedScreenshotFiles,
				formattedReport: buildBugReportPayload({
					description: trimmedDescription,
					includeTriageContext: includeContext,
					context,
					screenshotAttached
				})
			});
		}
		function onRequestTriageContext() {
			includeTriageContext.value = true;
			emit("requestTriageContext");
		}
		return (_ctx, _cache) => {
			return unref(isDesktop) ? (openBlock(), createBlock(unref(DialogRoot_default), {
				key: 0,
				open: showDialog.value,
				"onUpdate:open": _cache[5] || (_cache[5] = (value) => showDialog.value = value)
			}, {
				default: withCtx(() => [createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(DialogOverlay_default), { class: normalizeClass(["fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm", "data-[state=closed]:animate-fadeOut data-[state=open]:animate-fadeIn"]) }), createVNode(unref(DialogContent_default), { class: normalizeClass([
						"fixed left-1/2 top-1/2 z-[9999] max-h-full max-w-2xl w-[92dvw] transform",
						"flex flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-xl outline-none",
						"backdrop-blur-md -translate-x-1/2 -translate-y-1/2",
						"data-[state=closed]:animate-contentHide data-[state=open]:animate-contentShow",
						"dark:bg-neutral-900"
					]) }, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_1$20, [createVNode(unref(DialogTitle_default), { class: normalizeClass(["text-lg font-semibold text-neutral-900 dark:text-neutral-100"]) }, {
							default: withCtx(() => [createTextVNode(toDisplayString(resolvedTitle.value), 1)]),
							_: 1
						}), createVNode(unref(DialogDescription_default), { class: normalizeClass(["text-sm text-neutral-600 dark:text-neutral-300"]) }, {
							default: withCtx(() => [createTextVNode(toDisplayString(resolvedSubtitle.value), 1)]),
							_: 1
						})]), createVNode(bug_report_form_default, {
							description: description.value,
							"onUpdate:description": _cache[0] || (_cache[0] = ($event) => description.value = $event),
							"include-triage-context": includeTriageContext.value,
							"onUpdate:includeTriageContext": _cache[1] || (_cache[1] = ($event) => includeTriageContext.value = $event),
							"upload-media-from-library": uploadMediaFromLibrary.value,
							"onUpdate:uploadMediaFromLibrary": _cache[2] || (_cache[2] = ($event) => uploadMediaFromLibrary.value = $event),
							"screenshot-files": screenshotFiles.value,
							"onUpdate:screenshotFiles": _cache[3] || (_cache[3] = ($event) => screenshotFiles.value = $event),
							sending: __props.sending,
							"submit-error": __props.submitError,
							"submit-label": resolvedSubmitLabel.value,
							"triage-context-summary": effectiveTriageSummary.value,
							onSubmit,
							onRequestTriageContext,
							onFeedback: _cache[4] || (_cache[4] = ($event) => emit("feedback"))
						}, null, 8, [
							"description",
							"include-triage-context",
							"upload-media-from-library",
							"screenshot-files",
							"sending",
							"submit-error",
							"submit-label",
							"triage-context-summary"
						])]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"])) : (openBlock(), createBlock(unref(St), {
				key: 1,
				open: showDialog.value,
				"should-scale-background": "",
				"onUpdate:open": _cache[11] || (_cache[11] = (value) => showDialog.value = value)
			}, {
				default: withCtx(() => [createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(Bt), { class: normalizeClass(["fixed inset-0 z-1000 bg-black/35 backdrop-blur-sm"]) }), createVNode(unref(Ct), {
						class: normalizeClass([
							"fixed bottom-0 left-0 right-0 z-1000 mt-20 h-full max-h-[90%]",
							"flex flex-col rounded-t-[32px] bg-neutral-50/95 px-4 pt-4 outline-none",
							"backdrop-blur-md dark:bg-neutral-900/95"
						]),
						style: normalizeStyle({ paddingBottom: `${Math.max(Number.parseFloat(unref(screenSafeArea).bottom.value.replace("px", "")), 24)}px` })
					}, {
						default: withCtx(() => [
							createVNode(unref(VisuallyHidden_default), null, {
								default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
									default: withCtx(() => [createTextVNode(toDisplayString(resolvedTitle.value), 1)]),
									_: 1
								})]),
								_: 1
							}),
							createVNode(unref(Nt), { class: normalizeClass(["[div&]:bg-neutral-400 [div&]:dark:bg-neutral-600"]) }),
							createBaseVNode("div", _hoisted_2$16, [createBaseVNode("div", _hoisted_3$15, toDisplayString(resolvedTitle.value), 1), createBaseVNode("div", _hoisted_4$13, toDisplayString(resolvedSubtitle.value), 1)]),
							createVNode(bug_report_form_default, {
								description: description.value,
								"onUpdate:description": _cache[6] || (_cache[6] = ($event) => description.value = $event),
								"include-triage-context": includeTriageContext.value,
								"onUpdate:includeTriageContext": _cache[7] || (_cache[7] = ($event) => includeTriageContext.value = $event),
								"upload-media-from-library": uploadMediaFromLibrary.value,
								"onUpdate:uploadMediaFromLibrary": _cache[8] || (_cache[8] = ($event) => uploadMediaFromLibrary.value = $event),
								"screenshot-files": screenshotFiles.value,
								"onUpdate:screenshotFiles": _cache[9] || (_cache[9] = ($event) => screenshotFiles.value = $event),
								sending: __props.sending,
								"submit-error": __props.submitError,
								"submit-label": resolvedSubmitLabel.value,
								"triage-context-summary": effectiveTriageSummary.value,
								onSubmit,
								onRequestTriageContext,
								onFeedback: _cache[10] || (_cache[10] = ($event) => emit("feedback"))
							}, null, 8, [
								"description",
								"include-triage-context",
								"upload-media-from-library",
								"screenshot-files",
								"sending",
								"submit-error",
								"submit-label",
								"triage-context-summary"
							])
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
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/step-model-selection.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$19 = { class: /* @__PURE__ */ normalizeClass(["min-h-0 flex min-w-0 flex-1 flex-col gap-4"]) };
var _hoisted_2$15 = {
	sticky: "",
	"top-0": "",
	"z-100": "",
	flex: "",
	"flex-shrink-0": "",
	"items-center": "",
	"gap-2": ""
};
var _hoisted_3$14 = { class: "flex-1 text-center text-xl text-neutral-800 font-semibold md:text-left md:text-2xl dark:text-neutral-100" };
var _hoisted_4$12 = { class: "min-h-0 flex flex-1 flex-col gap-4 overflow-hidden" };
var _hoisted_5$10 = { class: "whitespace-pre-wrap break-all" };
var _hoisted_6$9 = { class: "whitespace-pre-wrap break-all" };
var _hoisted_7$7 = { class: "w-full flex-shrink-0" };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/step-model-selection.vue
var step_model_selection_default = /* @__PURE__ */ defineComponent({
	__name: "step-model-selection",
	props: {
		onNext: { type: Function },
		onPrevious: { type: Function }
	},
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const { activeModel, modelSearchQuery, providerModels, isLoadingActiveProviderModels, activeProviderModelError } = storeToRefs(useConsciousnessStore());
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$19, [
				createBaseVNode("div", _hoisted_2$15, [
					createBaseVNode("button", {
						"outline-none": "",
						onClick: _cache[0] || (_cache[0] = (...args) => props.onPrevious && props.onPrevious(...args))
					}, [..._cache[3] || (_cache[3] = [createBaseVNode("div", {
						"i-solar:alt-arrow-left-line-duotone": "",
						"h-5": "",
						"w-5": ""
					}, null, -1)])]),
					createBaseVNode("h2", _hoisted_3$14, toDisplayString(unref(t)("settings.dialogs.onboarding.select-model")), 1),
					_cache[4] || (_cache[4] = createBaseVNode("div", {
						"h-5": "",
						"w-5": ""
					}, null, -1))
				]),
				createBaseVNode("div", _hoisted_4$12, [
					unref(providerModels).length === 0 && !unref(isLoadingActiveProviderModels) ? (openBlock(), createBlock(alert_default, {
						key: 0,
						type: "error"
					}, {
						title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.dialogs.onboarding.no-models")), 1)]),
						content: withCtx(() => [createBaseVNode("div", _hoisted_5$10, toDisplayString(unref(t)("settings.dialogs.onboarding.no-models-help")), 1)]),
						_: 1
					})) : createCommentVNode("", true),
					createVNode(unref(radio_card_many_select_default), {
						modelValue: unref(activeModel),
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(activeModel) ? activeModel.value = $event : null),
						"search-query": unref(modelSearchQuery),
						"onUpdate:searchQuery": _cache[2] || (_cache[2] = ($event) => isRef(modelSearchQuery) ? modelSearchQuery.value = $event : null),
						class: "min-h-0 flex flex-1 flex-col",
						"fill-available-height": "",
						items: unref(providerModels).toSorted((a, b) => a.id === unref(activeModel) ? -1 : b.id === unref(activeModel) ? 1 : 0),
						searchable: true,
						"allow-custom": true,
						"search-placeholder": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.search_placeholder"),
						"search-no-results-title": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_search_results"),
						"search-no-results-description": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_search_results_description", { query: unref(modelSearchQuery) }),
						"search-results-text": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.search_results", {
							count: "{count}",
							total: "{total}"
						}),
						"custom-input-placeholder": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.custom_model_placeholder"),
						"expand-button-text": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.expand"),
						"collapse-button-text": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.collapse")
					}, null, 8, [
						"modelValue",
						"search-query",
						"items",
						"search-placeholder",
						"search-no-results-title",
						"search-no-results-description",
						"search-results-text",
						"custom-input-placeholder",
						"expand-button-text",
						"collapse-button-text"
					]),
					unref(activeProviderModelError) ? (openBlock(), createBlock(alert_default, {
						key: 1,
						type: "error"
					}, {
						title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.dialogs.onboarding.validationFailed")), 1)]),
						content: withCtx(() => [createBaseVNode("div", _hoisted_6$9, toDisplayString(unref(activeProviderModelError)), 1)]),
						_: 1
					})) : createCommentVNode("", true)
				]),
				createBaseVNode("div", _hoisted_7$7, [createVNode(unref(button_default), {
					variant: "primary",
					class: "w-full",
					disabled: !unref(activeModel),
					loading: unref(isLoadingActiveProviderModels),
					label: unref(t)("settings.dialogs.onboarding.saveAndContinue"),
					onClick: props.onNext
				}, null, 8, [
					"disabled",
					"loading",
					"label",
					"onClick"
				])])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-account-id-input.vue
var provider_account_id_input_default = /* @__PURE__ */ defineComponent({
	__name: "provider-account-id-input",
	props: /* @__PURE__ */ mergeModels({
		placeholder: {},
		required: { type: Boolean },
		label: {},
		description: {}
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const props = __props;
		const modelValue = useModel(__props, "modelValue");
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(field_input_default), {
				modelValue: modelValue.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
				label: props.label || "Account ID",
				description: props.description || "Account ID",
				placeholder: props.placeholder,
				required: props.required,
				type: "text"
			}, null, 8, [
				"modelValue",
				"label",
				"description",
				"placeholder",
				"required"
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-advanced-settings.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$18 = ["onClick"];
var _hoisted_2$14 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-400" };
var _hoisted_3$13 = {
	"mt-4": "",
	"space-y-2": ""
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-advanced-settings.vue
var provider_advanced_settings_default = /* @__PURE__ */ defineComponent({
	__name: "provider-advanced-settings",
	props: {
		title: {},
		initialVisible: { type: Boolean }
	},
	setup(__props) {
		const visible = ref(__props.initialVisible || false);
		function toggleVisible() {
			visible.value = !visible.value;
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(collapsible_default), { "w-full": "" }, {
				trigger: withCtx((slotProps) => [createBaseVNode("button", {
					transition: "all ease-in-out duration-250",
					"w-full": "",
					flex: "",
					"items-center": "",
					"gap-1.5": "",
					"outline-none": "",
					class: "[&_.provider-icon]:grayscale-100 [&_.provider-icon]:hover:grayscale-0",
					onClick: () => slotProps.setVisible(!slotProps.visible) && toggleVisible()
				}, [createBaseVNode("h2", _hoisted_2$14, [createBaseVNode("span", null, toDisplayString(__props.title || "Advanced"), 1)]), createBaseVNode("div", {
					transform: "",
					transition: "transform duration-250",
					class: normalizeClass({ "rotate-180": slotProps.visible })
				}, [..._cache[0] || (_cache[0] = [createBaseVNode("div", { "i-solar:alt-arrow-down-linear": "" }, null, -1)])], 2)], 8, _hoisted_1$18)]),
				default: withCtx(() => [createBaseVNode("div", _hoisted_3$13, [renderSlot(_ctx.$slots, "default")])]),
				_: 3
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-api-key-input.vue
var provider_api_key_input_default = /* @__PURE__ */ defineComponent({
	__name: "provider-api-key-input",
	props: /* @__PURE__ */ mergeModels({
		providerName: {},
		placeholder: {},
		required: { type: Boolean },
		label: {},
		description: {}
	}, {
		"modelValue": {
			required: false,
			default: ""
		},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const modelValue = useModel(__props, "modelValue");
		const computedDescription = computed(() => {
			return props.description || `API Key for ${props.providerName}`;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(field_input_default), {
				modelValue: modelValue.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
				label: __props.label || unref(t)("settings.pages.providers.common.fields.field.api-key.label"),
				description: computedDescription.value,
				placeholder: __props.placeholder,
				required: __props.required,
				type: "password"
			}, null, 8, [
				"modelValue",
				"label",
				"description",
				"placeholder",
				"required"
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-base-url-input.vue
var provider_base_url_input_default = /* @__PURE__ */ defineComponent({
	__name: "provider-base-url-input",
	props: /* @__PURE__ */ mergeModels({
		placeholder: {},
		required: { type: Boolean },
		label: {},
		description: {}
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const props = __props;
		const modelValue = useModel(__props, "modelValue");
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(field_input_default), {
				modelValue: modelValue.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
				label: props.label || "Base URL",
				description: props.description || (props.required ? "Base URL" : "Custom base URL (optional)"),
				placeholder: props.placeholder,
				required: props.required,
				type: "text"
			}, null, 8, [
				"modelValue",
				"label",
				"description",
				"placeholder",
				"required"
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-basic-settings.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$17 = { flex: "~ col gap-6" };
var _hoisted_2$13 = {
	flex: "~ row",
	"items-center": "",
	"justify-between": ""
};
var _hoisted_3$12 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-400" };
var _hoisted_4$11 = { text: "neutral-400 dark:neutral-500" };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-basic-settings.vue
var provider_basic_settings_default = /* @__PURE__ */ defineComponent({
	__name: "provider-basic-settings",
	props: {
		title: {},
		description: {},
		onReset: { type: Function }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$17, [createBaseVNode("div", _hoisted_2$13, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_3$12, toDisplayString(__props.title || "Basic"), 1), createBaseVNode("div", _hoisted_4$11, [createBaseVNode("span", null, toDisplayString(__props.description || "Essential settings"), 1)])]), __props.onReset ? (openBlock(), createElementBlock("button", {
				key: 0,
				title: "Reset settings",
				flex: "",
				"items-center": "",
				"justify-center": "",
				"rounded-full": "",
				"p-2": "",
				transition: "all duration-250 ease-in-out",
				text: "neutral-500 dark:neutral-400",
				bg: "transparent dark:transparent hover:neutral-200 dark:hover:neutral-800 active:neutral-300 dark:active:neutral-700",
				onClick: _cache[0] || (_cache[0] = (...args) => __props.onReset && __props.onReset(...args))
			}, [..._cache[1] || (_cache[1] = [createBaseVNode("div", {
				"i-solar:refresh-bold-duotone": "",
				"text-xl": ""
			}, null, -1)])])) : createCommentVNode("", true)]), renderSlot(_ctx.$slots, "default")]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-settings-container.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$16 = {
	bg: "neutral-50 dark:[rgba(0,0,0,0.3)]",
	"rounded-xl": "",
	"p-4": "",
	flex: "~ col gap-6"
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-settings-container.vue
var provider_settings_container_default = /* @__PURE__ */ defineComponent({
	__name: "provider-settings-container",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$16, [renderSlot(_ctx.$slots, "default")]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-settings-layout.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$15 = {
	text: "neutral-200/50 dark:neutral-600/20",
	"pointer-events-none": "",
	fixed: "",
	top: "[calc(100dvh-15rem)]",
	"bottom-0": "",
	"right--5": "",
	"z--1": "",
	initial: {
		scale: .9,
		opacity: 0,
		x: 20
	},
	enter: {
		scale: 1,
		opacity: 1,
		x: 0
	},
	duration: 500,
	"size-60": ""
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-settings-layout.vue
var provider_settings_layout_default = /* @__PURE__ */ defineComponent({
	__name: "provider-settings-layout",
	props: {
		providerName: {},
		providerIcon: {},
		providerIconColor: {},
		onBack: { type: Function }
	},
	setup(__props) {
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock(Fragment, null, [renderSlot(_ctx.$slots, "default"), withDirectives((openBlock(), createElementBlock("div", _hoisted_1$15, [createBaseVNode("div", {
				text: "60",
				class: normalizeClass(__props.providerIcon || __props.providerIconColor)
			}, null, 2)])), [[_directive_motion]])], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-validation-alerts.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$14 = { class: /* @__PURE__ */ normalizeClass(["w-full flex items-center justify-between"]) };
var _hoisted_2$12 = { class: /* @__PURE__ */ normalizeClass(["whitespace-pre-wrap break-all"]) };
var _hoisted_3$11 = { class: /* @__PURE__ */ normalizeClass(["w-full flex items-center justify-between"]) };
var _hoisted_4$10 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-2"]) };
var _hoisted_5$9 = ["disabled"];
var _hoisted_6$8 = { class: /* @__PURE__ */ normalizeClass(["w-full flex items-center justify-between"]) };
var _hoisted_7$6 = { class: /* @__PURE__ */ normalizeClass(["w-full flex items-center justify-between"]) };
var _hoisted_8$6 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-2"]) };
var _hoisted_9$5 = { class: /* @__PURE__ */ normalizeClass(["whitespace-pre-wrap break-all"]) };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/provider-validation-alerts.vue
var provider_validation_alerts_default = /* @__PURE__ */ defineComponent({
	__name: "provider-validation-alerts",
	props: {
		isValid: { type: Boolean },
		isValidating: {},
		validationMessage: {},
		hasManualValidators: { type: Boolean },
		isManualTesting: { type: Boolean },
		manualTestPassed: { type: Boolean },
		manualTestMessage: {},
		onRunTest: { type: Function },
		onForceValid: { type: Function },
		onGoToModelSelection: { type: Function }
	},
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		return (_ctx, _cache) => {
			return __props.isValidating > 0 ? (openBlock(), createBlock(alert_default, {
				key: 0,
				type: "loading"
			}, {
				title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.dialogs.onboarding.validationRunning")), 1)]),
				_: 1
			})) : !__props.isValid && __props.isValidating === 0 && __props.validationMessage ? (openBlock(), createBlock(alert_default, {
				key: 1,
				type: "error"
			}, createSlots({
				title: withCtx(() => [createBaseVNode("div", _hoisted_1$14, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.dialogs.onboarding.validationFailed")), 1), createBaseVNode("button", {
					type: "button",
					class: normalizeClass([
						"ml-2 rounded px-2 py-0.5 text-xs font-medium transition-colors",
						"bg-red-100 text-red-600 hover:bg-red-200",
						"dark:bg-red-800/30 dark:text-red-300 dark:hover:bg-red-700/40"
					]),
					onClick: _cache[0] || (_cache[0] = (...args) => props.onForceValid && props.onForceValid(...args))
				}, toDisplayString(unref(t)("settings.pages.providers.common.continueAnyway")), 1)])]),
				_: 2
			}, [__props.validationMessage ? {
				name: "content",
				fn: withCtx(() => [createBaseVNode("div", _hoisted_2$12, toDisplayString(__props.validationMessage), 1)]),
				key: "0"
			} : void 0]), 1024)) : __props.isValid && __props.isValidating === 0 && __props.hasManualValidators && !__props.manualTestPassed && !__props.manualTestMessage ? (openBlock(), createBlock(alert_default, {
				key: 2,
				type: "info"
			}, {
				title: withCtx(() => [createBaseVNode("div", _hoisted_3$11, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.dialogs.onboarding.validationPartial")), 1), createBaseVNode("div", _hoisted_4$10, [createBaseVNode("button", {
					type: "button",
					disabled: __props.isManualTesting,
					class: normalizeClass([
						"rounded px-2 py-0.5 text-xs font-medium transition-colors",
						"bg-blue-100 text-blue-600 hover:bg-blue-200",
						"dark:bg-blue-800/30 dark:text-blue-300 dark:hover:bg-blue-700/40",
						__props.isManualTesting ? "cursor-not-allowed opacity-50" : ""
					]),
					onClick: _cache[1] || (_cache[1] = (...args) => props.onRunTest && props.onRunTest(...args))
				}, toDisplayString(__props.isManualTesting ? unref(t)("settings.dialogs.onboarding.testGenerationRunning") : unref(t)("settings.dialogs.onboarding.testGeneration")), 11, _hoisted_5$9), createBaseVNode("button", {
					type: "button",
					class: normalizeClass([
						"rounded px-2 py-0.5 text-xs font-medium transition-colors",
						"bg-blue-100 text-blue-600 hover:bg-blue-200",
						"dark:bg-blue-800/30 dark:text-blue-300 dark:hover:bg-blue-700/40"
					]),
					onClick: _cache[2] || (_cache[2] = (...args) => props.onGoToModelSelection && props.onGoToModelSelection(...args))
				}, toDisplayString(unref(t)("settings.pages.providers.common.goToModelSelection")), 1)])])]),
				_: 1
			})) : __props.isValid && __props.isValidating === 0 && (!__props.hasManualValidators || __props.manualTestPassed) ? (openBlock(), createBlock(alert_default, {
				key: 3,
				type: "success"
			}, {
				title: withCtx(() => [createBaseVNode("div", _hoisted_6$8, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.dialogs.onboarding.validationSuccess")), 1), createBaseVNode("button", {
					type: "button",
					class: normalizeClass([
						"ml-2 rounded px-2 py-0.5 text-xs font-medium transition-colors",
						"bg-green-100 text-green-600 hover:bg-green-200",
						"dark:bg-green-800/30 dark:text-green-300 dark:hover:bg-green-700/40"
					]),
					onClick: _cache[3] || (_cache[3] = (...args) => props.onGoToModelSelection && props.onGoToModelSelection(...args))
				}, toDisplayString(unref(t)("settings.pages.providers.common.goToModelSelection")), 1)])]),
				_: 1
			})) : __props.hasManualValidators && !__props.manualTestPassed && __props.manualTestMessage && !__props.isManualTesting ? (openBlock(), createBlock(alert_default, {
				key: 4,
				type: "error"
			}, {
				title: withCtx(() => [createBaseVNode("div", _hoisted_7$6, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.dialogs.onboarding.testGenerationFailed")), 1), createBaseVNode("div", _hoisted_8$6, [createBaseVNode("button", {
					type: "button",
					class: normalizeClass([
						"rounded px-2 py-0.5 text-xs font-medium transition-colors",
						"bg-red-100 text-red-600 hover:bg-red-200",
						"dark:bg-red-800/30 dark:text-red-300 dark:hover:bg-red-700/40"
					]),
					onClick: _cache[4] || (_cache[4] = (...args) => props.onRunTest && props.onRunTest(...args))
				}, toDisplayString(unref(t)("settings.dialogs.onboarding.retryPingCheck")), 1), createBaseVNode("button", {
					type: "button",
					class: normalizeClass([
						"rounded px-2 py-0.5 text-xs font-medium transition-colors",
						"bg-red-100 text-red-600 hover:bg-red-200",
						"dark:bg-red-800/30 dark:text-red-300 dark:hover:bg-red-700/40"
					]),
					onClick: _cache[5] || (_cache[5] = (...args) => props.onForceValid && props.onForceValid(...args))
				}, toDisplayString(unref(t)("settings.pages.providers.common.continueAnyway")), 1)])])]),
				content: withCtx(() => [createBaseVNode("div", _hoisted_9$5, toDisplayString(__props.manualTestMessage), 1)]),
				_: 1
			})) : createCommentVNode("", true);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/speech-playground-openai-compatible.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$13 = {
	"w-full": "",
	"rounded-xl": ""
};
var _hoisted_2$11 = {
	class: "mb-4 text-lg text-neutral-500 md:text-2xl dark:text-neutral-400",
	"w-full": ""
};
var _hoisted_3$10 = { class: "inline-flex items-center gap-4" };
var _hoisted_4$9 = { flex: "~ col gap-4" };
var _hoisted_5$8 = ["placeholder"];
var _hoisted_6$7 = ["placeholder"];
var _hoisted_7$5 = ["disabled"];
var _hoisted_8$5 = {
	flex: "~ row",
	"items-center": "",
	"gap-2": ""
};
var _hoisted_9$4 = {
	key: 2,
	class: "mt-2 text-sm text-red-500"
};
var _hoisted_10$4 = {
	key: 3,
	class: "mt-2 text-sm text-red-500"
};
var _hoisted_11$3 = ["src"];
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/speech-playground-openai-compatible.vue
var speech_playground_openai_compatible_default = /* @__PURE__ */ defineComponent({
	__name: "speech-playground-openai-compatible",
	props: {
		defaultText: {},
		modelValue: {},
		voice: {},
		generateSpeech: { type: Function },
		apiKeyConfigured: { type: Boolean }
	},
	emits: ["update:modelValue", "update:voice"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { t } = useI18n();
		const model = computed({
			get: () => props.modelValue,
			set: (value) => emit("update:modelValue", value)
		});
		const voice = computed({
			get: () => props.voice,
			set: (value) => emit("update:voice", value)
		});
		const testText = ref(props.defaultText || "Hello! This is a test of the voice synthesis.");
		const isGenerating = ref(false);
		const audioUrl = ref("");
		const errorMessage = ref("");
		const audioPlayer = ref(null);
		const useSSML = ref(false);
		const ssmlText = ref("");
		async function handleGenerateTestSpeech() {
			if (!testText.value.trim() && !useSSML.value || useSSML.value && !ssmlText.value.trim()) return;
			isGenerating.value = true;
			errorMessage.value = "";
			try {
				if (audioUrl.value) stopTestAudio();
				const input = useSSML.value ? ssmlText.value : testText.value;
				const response = await props.generateSpeech(input, voice.value, useSSML.value, model.value);
				audioUrl.value = URL.createObjectURL(new Blob([response]));
				setTimeout(() => {
					if (audioPlayer.value) audioPlayer.value.play();
				}, 100);
			} catch (error) {
				console.error("Error generating speech:", error);
				errorMessage.value = error instanceof Error ? error.message : "An unknown error occurred";
			} finally {
				isGenerating.value = false;
			}
		}
		function stopTestAudio() {
			if (audioPlayer.value) {
				audioPlayer.value.pause();
				audioPlayer.value.currentTime = 0;
			}
			if (audioUrl.value) {
				URL.revokeObjectURL(audioUrl.value);
				audioUrl.value = "";
			}
		}
		onUnmounted(() => {
			if (audioUrl.value) URL.revokeObjectURL(audioUrl.value);
		});
		__expose({
			testText,
			ssmlText,
			useSSML,
			isGenerating,
			audioUrl,
			errorMessage,
			audioPlayer,
			generateTestSpeech: handleGenerateTestSpeech,
			stopTestAudio
		});
		return (_ctx, _cache) => {
			const _component_SpeechStreamingPlayground = resolveComponent("SpeechStreamingPlayground");
			return openBlock(), createElementBlock("div", _hoisted_1$13, [
				createBaseVNode("h2", _hoisted_2$11, [createBaseVNode("div", _hoisted_3$10, [createVNode(unref(test_dummy_marker_default)), createBaseVNode("div", null, toDisplayString(unref(t)("settings.pages.providers.provider.elevenlabs.playground.title")), 1)])]),
				createBaseVNode("div", _hoisted_4$9, [
					createVNode(unref(field_input_default), {
						modelValue: voice.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => voice.value = $event),
						label: "Voice",
						description: "Enter the voice ID for your OpenAI-compatible API",
						placeholder: "alloy"
					}, null, 8, ["modelValue"]),
					createVNode(unref(field_checkbox_default), {
						modelValue: useSSML.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => useSSML.value = $event),
						label: unref(t)("settings.pages.modules.speech.sections.section.voice-settings.use-ssml.label"),
						description: unref(t)("settings.pages.modules.speech.sections.section.voice-settings.use-ssml.description")
					}, null, 8, [
						"modelValue",
						"label",
						"description"
					]),
					!useSSML.value ? withDirectives((openBlock(), createElementBlock("textarea", {
						key: 0,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => testText.value = $event),
						placeholder: unref(t)("settings.pages.providers.provider.elevenlabs.playground.fields.field.input.placeholder"),
						border: "neutral-100 dark:neutral-800 solid 2 focus:neutral-200 dark:focus:neutral-700",
						transition: "all duration-250 ease-in-out",
						bg: "neutral-100 dark:neutral-800 focus:neutral-50 dark:focus:neutral-900",
						"h-24": "",
						"w-full": "",
						"rounded-lg": "",
						"px-3": "",
						"py-2": "",
						"text-sm": "",
						"outline-none": ""
					}, null, 8, _hoisted_5$8)), [[vModelText, testText.value]]) : withDirectives((openBlock(), createElementBlock("textarea", {
						key: 1,
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => ssmlText.value = $event),
						placeholder: unref(t)("settings.pages.modules.speech.sections.section.voice-settings.input-ssml.placeholder"),
						border: "neutral-100 dark:neutral-800 solid 2 focus:neutral-200 dark:focus:neutral-700",
						transition: "all duration-250 ease-in-out",
						bg: "neutral-100 dark:neutral-800 focus:neutral-50 dark:focus:neutral-900",
						"h-48": "",
						"w-full": "",
						"rounded-lg": "",
						"px-3": "",
						"py-2": "",
						"text-sm": "",
						"font-mono": "",
						"outline-none": ""
					}, null, 8, _hoisted_6$7)), [[vModelText, ssmlText.value]]),
					createBaseVNode("button", {
						border: "neutral-800 dark:neutral-200 solid 2",
						transition: "border duration-250 ease-in-out",
						"rounded-lg": "",
						"px-3": "",
						text: "neutral-100 dark:neutral-900",
						"py-1.5": "",
						"text-sm": "",
						disabled: isGenerating.value || !testText.value.trim() && !useSSML.value || useSSML.value && !ssmlText.value.trim() || !__props.apiKeyConfigured,
						class: normalizeClass({ "opacity-50 cursor-not-allowed": isGenerating.value || !testText.value.trim() && !useSSML.value || useSSML.value && !ssmlText.value.trim() || !__props.apiKeyConfigured }),
						bg: "neutral-700 dark:neutral-300",
						onClick: handleGenerateTestSpeech
					}, [createBaseVNode("div", _hoisted_8$5, [_cache[4] || (_cache[4] = createBaseVNode("div", { "i-solar:play-circle-bold-duotone": "" }, null, -1)), createBaseVNode("span", null, toDisplayString(isGenerating.value ? unref(t)("settings.pages.providers.provider.elevenlabs.playground.buttons.button.test-voice.generating") : unref(t)("settings.pages.providers.provider.elevenlabs.playground.buttons.button.test-voice.label")), 1)])], 10, _hoisted_7$5),
					!__props.apiKeyConfigured ? (openBlock(), createElementBlock("div", _hoisted_9$4, toDisplayString(unref(t)("settings.pages.providers.provider.elevenlabs.playground.validation.error-missing-api-key")), 1)) : createCommentVNode("", true),
					errorMessage.value ? (openBlock(), createElementBlock("div", _hoisted_10$4, toDisplayString(errorMessage.value), 1)) : createCommentVNode("", true),
					audioUrl.value ? (openBlock(), createElementBlock("audio", {
						key: 4,
						ref_key: "audioPlayer",
						ref: audioPlayer,
						src: audioUrl.value,
						controls: "",
						class: "mt-2 w-full"
					}, null, 8, _hoisted_11$3)) : createCommentVNode("", true),
					createVNode(_component_SpeechStreamingPlayground, {
						text: testText.value,
						voice: voice.value,
						"generate-speech": __props.generateSpeech
					}, null, 8, [
						"text",
						"voice",
						"generate-speech"
					])
				]),
				renderSlot(_ctx.$slots, "default")
			]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/clustr@1.0.2/node_modules/clustr/dist/index.js
function e(e, t) {
	if (e?.aborted) {
		t?.();
		let n = Error(`Operation canceled`);
		throw n.name = e?.reason, n;
	}
}
function t(t, n) {
	let r = new Intl.Segmenter(void 0, { granularity: `grapheme` }), i = new TextDecoder(`utf-8`, { fatal: !1 }), a = n?.signal;
	return async function* () {
		let n = ``;
		for (;;) {
			e(a, t.close);
			let { done: o, value: s } = await new Promise((e, n) => {
				a?.addEventListener(`abort`, () => {
					t.close?.();
					let e = Error(`Operation canceled`);
					e.name = a.reason, n(e);
				}, { once: !0 }), Promise.resolve(t.read()).then(e).catch(n);
			});
			n += i.decode(s, { stream: !0 });
			let c = r.segment(n);
			if (o) {
				for (let n of c) e(a, t.close), yield n.segment;
				return;
			}
			let l = c[Symbol.iterator](), u = 0, d = l.next();
			for (; !d.done;) {
				e(a, t.close);
				let n = l.next();
				if (n.done) break;
				u = n.value.index, yield d.value.segment, d = n;
			}
			o || (n = n.slice(u));
		}
	}();
}
var keptPunctuations = /* @__PURE__ */ new Set("?？!！");
var hardPunctuations = /* @__PURE__ */ new Set(".。?？!！…⋯～~\n	\r");
var softPunctuations = /* @__PURE__ */ new Set(",，、–—:：;；《》「」");
/**
* Processes the input string or UTF-8 byte stream reader into chunks suitable for TTS synthesis.
*
* @param input A string or a ReaderLike object that reads from an underlying UTF-8 byte stream.
* @param options
* @param options.boost Specifies the number of chunks to yield using greedier rules. This may help
*                      reduce the initial delay when processing long input text.
* @param options.minimumWords Minimum number of words in a chunk.
* @param options.maximumWords Maximum number of words in a chunk.
*/
async function* chunkTTSInput(input, options) {
	const { boost = 2, minimumWords = 4, maximumWords = 12 } = options ?? {};
	const iterator = t(typeof input === "string" ? new ReadableStream({ start(controller) {
		controller.enqueue(new TextEncoder().encode(input));
		controller.close();
	} }).getReader() : input);
	const segmenter = new Intl.Segmenter(void 0, { granularity: "word" });
	let yieldCount = 0;
	let buffer = "";
	let chunk = "";
	let chunkWordsCount = 0;
	let previousValue;
	let current = await iterator.next();
	while (!current.done) {
		let value = current.value;
		if (value.length > 1) {
			previousValue = value;
			current = await iterator.next();
			continue;
		}
		const flush = value === "​";
		const special = value === "⁣";
		const hard = hardPunctuations.has(value);
		const soft = softPunctuations.has(value);
		const kept = keptPunctuations.has(value);
		let next;
		let afterNext;
		if (flush || special || hard || soft) {
			switch (value) {
				case ".":
				case ",": if (previousValue !== void 0 && /\d/.test(previousValue)) {
					next = await iterator.next();
					if (!next.done && next.value && /\d/.test(next.value)) {
						buffer += value;
						current = next;
						next = void 0;
						continue;
					}
				} else if (value === ".") {
					next = await iterator.next();
					if (!next.done && next.value && next.value === ".") {
						afterNext = await iterator.next();
						if (!afterNext.done && afterNext.value && afterNext.value === ".") {
							value = "…";
							next = void 0;
							afterNext = void 0;
						}
					}
				}
			}
			if (buffer.length === 0) {
				if (special) {
					yield {
						text: "",
						words: 0,
						reason: "special"
					};
					yieldCount++;
					chunkWordsCount = 0;
				}
				previousValue = value;
				current = await iterator.next();
				continue;
			}
			const words = [...segmenter.segment(buffer)].filter((w) => w.isWordLike);
			if (chunkWordsCount > minimumWords && chunkWordsCount + words.length > maximumWords) {
				yield {
					text: kept ? chunk.trim() + value : chunk.trim(),
					words: chunkWordsCount,
					reason: "limit"
				};
				yieldCount++;
				chunk = "";
				chunkWordsCount = 0;
			}
			chunk += buffer + value;
			chunkWordsCount += words.length;
			buffer = "";
			if (special) {
				yield {
					text: chunk.slice(0, -1).trim(),
					words: chunkWordsCount,
					reason: "special"
				};
				yieldCount++;
				chunk = "";
				chunkWordsCount = 0;
			} else if (flush || hard || chunkWordsCount > maximumWords || yieldCount < boost) {
				yield {
					text: chunk.trim(),
					words: chunkWordsCount,
					reason: flush ? "flush" : hard ? "hard" : chunkWordsCount > maximumWords ? "limit" : "boost"
				};
				yieldCount++;
				chunk = "";
				chunkWordsCount = 0;
			}
			previousValue = value;
			if (next !== void 0) if (afterNext !== void 0) {
				current = afterNext;
				next = void 0;
				afterNext = void 0;
			} else {
				current = next;
				next = void 0;
			}
			else current = await iterator.next();
			continue;
		}
		buffer += value;
		previousValue = value;
		next = await iterator.next();
		current = next;
	}
	console.debug("while loop ends, chunk/buffer:", chunk, buffer);
	if (chunk.length > 0 || buffer.length > 0) yield {
		text: (chunk + buffer).trim(),
		words: chunkWordsCount + [...segmenter.segment(buffer)].filter((w) => w.isWordLike).length,
		reason: "flush"
	};
}
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/speech-streaming-playground.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$12 = {
	flex: "~ row",
	"gap-4": ""
};
var _hoisted_2$10 = {
	flex: "~ col gap-2 items-start",
	"py-4": ""
};
var _hoisted_3$9 = { "ml-1": "" };
var _hoisted_4$8 = {
	key: 0,
	tag: "div",
	flex: "~ row items-center gap-1",
	"text-sm": ""
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/speech-streaming-playground.vue
var speech_streaming_playground_default = /* @__PURE__ */ defineComponent({
	__name: "speech-streaming-playground",
	props: {
		text: {},
		generateSpeech: { type: Function },
		voice: {}
	},
	setup(__props) {
		const props = __props;
		const { audioContext } = useAudioContext();
		const nowSpeaking = ref(false);
		const ttsInputChunks = ref([]);
		const speechGenerationIndex = ref(-1);
		const audioQueue = createQueue({ handlers: [(ctx) => {
			return new Promise((resolve) => {
				const source = audioContext.createBufferSource();
				source.buffer = ctx.data.audioBuffer;
				source.connect(audioContext.destination);
				nowSpeaking.value = true;
				source.start(0);
				source.onended = () => {
					nowSpeaking.value = false;
					resolve();
				};
			});
		}] });
		async function handleSpeechGeneration(ctx) {
			speechGenerationIndex.value++;
			try {
				const input = ctx.data;
				const res = await props.generateSpeech(input, props.voice, false);
				const audioBuffer = await audioContext.decodeAudioData(res);
				audioQueue.enqueue({
					audioBuffer,
					text: ctx.data
				});
			} catch (error) {
				console.error("Speech generation failed:", error);
			}
		}
		const ttsQueue = createQueue({ handlers: [handleSpeechGeneration] });
		async function testStreaming() {
			speechGenerationIndex.value = -1;
			for await (const chunk of chunkTTSInput(props.text, {
				boost: 1,
				minimumWords: 4,
				maximumWords: 12
			})) {
				if (!chunk.text) continue;
				ttsQueue.enqueue(chunk.text);
			}
		}
		async function testChunking() {
			const chunks = [];
			const stream = new ReadableStream({ start(controller) {
				controller.enqueue(new TextEncoder().encode(props.text));
				controller.close();
			} });
			for await (const chunk of chunkTTSInput(stream.getReader(), {
				boost: 1,
				minimumWords: 4,
				maximumWords: 12
			})) chunks.push(chunk);
			ttsInputChunks.value = chunks;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [
				_cache[4] || (_cache[4] = createBaseVNode("div", { class: "flex items-center gap-1 text-sm font-medium" }, " Streaming Playground ", -1)),
				createBaseVNode("div", _hoisted_1$12, [createBaseVNode("button", {
					border: "neutral-800 dark:neutral-200 solid 2",
					transition: "border duration-250 ease-in-out",
					"rounded-lg": "",
					"px-4": "",
					text: "neutral-100 dark:neutral-900",
					"py-2": "",
					"text-sm": "",
					bg: "neutral-700 dark:neutral-300",
					onClick: testChunking
				}, [..._cache[1] || (_cache[1] = [createBaseVNode("div", {
					flex: "~ row",
					"items-center": "",
					"gap-2": ""
				}, [createBaseVNode("div", { "i-solar:round-double-alt-arrow-right-bold-duotone": "" }), createBaseVNode("span", null, "Test chunking")], -1)])]), ttsInputChunks.value.length > 0 ? (openBlock(), createElementBlock("button", {
					key: 0,
					border: "neutral-800 dark:neutral-200 solid 2",
					transition: "border duration-250 ease-in-out",
					"rounded-lg": "",
					"px-4": "",
					text: "neutral-100 dark:neutral-900",
					"py-2": "",
					"text-sm": "",
					bg: "neutral-700 dark:neutral-300",
					onClick: testStreaming
				}, [..._cache[2] || (_cache[2] = [createBaseVNode("div", {
					flex: "~ row",
					"items-center": "",
					"gap-2": ""
				}, [createBaseVNode("div", { "i-solar:round-double-alt-arrow-right-bold-duotone": "" }), createBaseVNode("span", null, "Test streaming")], -1)])])) : createCommentVNode("", true)]),
				createBaseVNode("div", _hoisted_2$10, [(openBlock(true), createElementBlock(Fragment, null, renderList(ttsInputChunks.value, (chunk, i) => {
					return openBlock(), createElementBlock("div", {
						key: i,
						flex: "~ row gap-2 items-center"
					}, [createBaseVNode("div", {
						flex: "~ row gap-2 items-center",
						"rounded-xl": "",
						"px-2": "",
						"py-1.5": "",
						class: normalizeClass({
							"bg-neutral-100 dark:bg-neutral-800": speechGenerationIndex.value < i,
							"bg-neutral-200 dark:bg-neutral-700": speechGenerationIndex.value >= i
						})
					}, [createBaseVNode("span", _hoisted_3$9, toDisplayString(chunk.text), 1), createBaseVNode("span", {
						"rounded-full": "",
						"px-2": "",
						"py-.5": "",
						"text-nowrap": "",
						"text-xs": "",
						b: "~ dashed",
						class: normalizeClass({
							"b-green text-green": chunk.reason === "boost",
							"b-orange text-orange": chunk.reason === "limit",
							"b-red text-red": chunk.reason === "hard",
							"b-purple text-purple": chunk.reason === "flush"
						})
					}, toDisplayString(chunk.words) + " words, " + toDisplayString(chunk.reason), 3)], 2), createVNode(Transition, {
						css: false,
						onEnter: _cache[0] || (_cache[0] = (el) => unref(animate)(el, {
							opacity: [0, 1],
							translateX: [10, 0],
							duration: 200,
							ease: "inOut"
						}))
					}, {
						default: withCtx(() => [speechGenerationIndex.value >= i ? (openBlock(), createElementBlock("div", _hoisted_4$8, [..._cache[3] || (_cache[3] = [createBaseVNode("div", { "i-solar-check-circle-line-duotone": "" }, null, -1), createBaseVNode("div", null, "Queued", -1)])])) : createCommentVNode("", true)]),
						_: 2
					}, 1024)]);
				}), 128))])
			], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/speech-playground.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$11 = {
	"w-full": "",
	"rounded-xl": ""
};
var _hoisted_2$9 = {
	class: "mb-4 text-lg text-neutral-500 md:text-2xl dark:text-neutral-400",
	"w-full": ""
};
var _hoisted_3$8 = { class: "inline-flex items-center gap-4" };
var _hoisted_4$7 = { flex: "~ col gap-4" };
var _hoisted_5$7 = ["placeholder"];
var _hoisted_6$6 = ["placeholder"];
var _hoisted_7$4 = ["disabled"];
var _hoisted_8$4 = {
	flex: "~ row",
	"items-center": "",
	"gap-2": ""
};
var _hoisted_9$3 = {
	key: 2,
	class: "mt-2 text-sm text-red-500"
};
var _hoisted_10$3 = {
	key: 3,
	class: "mt-2 text-sm text-red-500"
};
var _hoisted_11$2 = {
	key: 4,
	class: "mt-2 text-sm text-red-500"
};
var _hoisted_12$2 = ["src"];
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/speech-playground.vue
var speech_playground_default = /* @__PURE__ */ defineComponent({
	__name: "speech-playground",
	props: {
		defaultText: {},
		availableVoices: {},
		generateSpeech: { type: Function },
		apiKeyConfigured: { type: Boolean },
		voicesLoading: { type: Boolean }
	},
	setup(__props, { expose: __expose }) {
		const props = __props;
		const { t } = useI18n();
		const testText = ref(props.defaultText || "Hello! This is a test of the voice synthesis.");
		const isGenerating = ref(false);
		const audioUrl = ref("");
		const errorMessage = ref("");
		const audioPlayer = ref(null);
		const useSSML = ref(false);
		const ssmlText = ref("");
		const selectedVoice = ref("");
		watch(() => props.availableVoices, (newVoices) => {
			if (newVoices.length > 0 && !selectedVoice.value) selectedVoice.value = newVoices[0]?.id || "";
		}, { immediate: true });
		const voiceOptions = computed(() => {
			return props.availableVoices.map((voice) => ({
				value: voice.id,
				label: voice.name
			}));
		});
		async function handleGenerateTestSpeech() {
			if (!testText.value.trim() && !useSSML.value || useSSML.value && !ssmlText.value.trim() || !selectedVoice.value) return;
			isGenerating.value = true;
			errorMessage.value = "";
			try {
				if (audioUrl.value) stopTestAudio();
				const input = useSSML.value ? ssmlText.value : testText.value;
				const response = await props.generateSpeech(input, selectedVoice.value, useSSML.value);
				audioUrl.value = URL.createObjectURL(new Blob([response]));
				setTimeout(() => {
					if (audioPlayer.value) audioPlayer.value.play();
				}, 100);
			} catch (error) {
				console.error("Error generating speech:", error);
				errorMessage.value = error instanceof Error ? error.message : "An unknown error occurred";
			} finally {
				isGenerating.value = false;
			}
		}
		function stopTestAudio() {
			if (audioPlayer.value) {
				audioPlayer.value.pause();
				audioPlayer.value.currentTime = 0;
			}
			if (audioUrl.value) {
				URL.revokeObjectURL(audioUrl.value);
				audioUrl.value = "";
			}
		}
		onUnmounted(() => {
			if (audioUrl.value) URL.revokeObjectURL(audioUrl.value);
		});
		__expose({
			testText,
			ssmlText,
			useSSML,
			selectedVoice,
			isGenerating,
			audioUrl,
			errorMessage,
			audioPlayer,
			generateTestSpeech: handleGenerateTestSpeech,
			stopTestAudio
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$11, [
				createBaseVNode("h2", _hoisted_2$9, [createBaseVNode("div", _hoisted_3$8, [createVNode(unref(test_dummy_marker_default)), createBaseVNode("div", null, toDisplayString(unref(t)("settings.pages.providers.provider.elevenlabs.playground.title")), 1)])]),
				createBaseVNode("div", _hoisted_4$7, [
					createVNode(unref(field_checkbox_default), {
						modelValue: useSSML.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => useSSML.value = $event),
						label: unref(t)("settings.pages.modules.speech.sections.section.voice-settings.use-ssml.label"),
						description: unref(t)("settings.pages.modules.speech.sections.section.voice-settings.use-ssml.description")
					}, null, 8, [
						"modelValue",
						"label",
						"description"
					]),
					!useSSML.value ? withDirectives((openBlock(), createElementBlock("textarea", {
						key: 0,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => testText.value = $event),
						placeholder: unref(t)("settings.pages.providers.provider.elevenlabs.playground.fields.field.input.placeholder"),
						border: "neutral-100 dark:neutral-800 solid 2 focus:neutral-200 dark:focus:neutral-700",
						transition: "all duration-250 ease-in-out",
						bg: "neutral-100 dark:neutral-800 focus:neutral-50 dark:focus:neutral-900",
						"h-24": "",
						"w-full": "",
						"rounded-lg": "",
						"px-3": "",
						"py-2": "",
						"text-sm": "",
						"outline-none": ""
					}, null, 8, _hoisted_5$7)), [[vModelText, testText.value]]) : withDirectives((openBlock(), createElementBlock("textarea", {
						key: 1,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => ssmlText.value = $event),
						placeholder: unref(t)("settings.pages.modules.speech.sections.section.voice-settings.input-ssml.placeholder"),
						border: "neutral-100 dark:neutral-800 solid 2 focus:neutral-200 dark:focus:neutral-700",
						transition: "all duration-250 ease-in-out",
						bg: "neutral-100 dark:neutral-800 focus:neutral-50 dark:focus:neutral-900",
						"h-48": "",
						"w-full": "",
						"rounded-lg": "",
						"px-3": "",
						"py-2": "",
						"text-sm": "",
						"font-mono": "",
						"outline-none": ""
					}, null, 8, _hoisted_6$6)), [[vModelText, ssmlText.value]]),
					createVNode(unref(field_combobox_select_default), {
						modelValue: selectedVoice.value,
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => selectedVoice.value = $event),
						options: voiceOptions.value,
						label: unref(t)("settings.pages.providers.provider.elevenlabs.playground.fields.field.voice.label"),
						description: unref(t)("settings.pages.providers.provider.elevenlabs.playground.fields.field.voice.description"),
						layout: "horizontal"
					}, null, 8, [
						"modelValue",
						"options",
						"label",
						"description"
					]),
					createBaseVNode("button", {
						border: "neutral-800 dark:neutral-200 solid 2",
						transition: "border duration-250 ease-in-out",
						"rounded-lg": "",
						"px-3": "",
						text: "neutral-100 dark:neutral-900",
						"py-1.5": "",
						"text-sm": "",
						disabled: isGenerating.value || __props.voicesLoading || !testText.value.trim() && !useSSML.value || useSSML.value && !ssmlText.value.trim() || !selectedVoice.value || !__props.apiKeyConfigured,
						class: normalizeClass({ "opacity-50 cursor-not-allowed": isGenerating.value || __props.voicesLoading || !testText.value.trim() && !useSSML.value || useSSML.value && !ssmlText.value.trim() || !selectedVoice.value || !__props.apiKeyConfigured }),
						bg: "neutral-700 dark:neutral-300",
						onClick: handleGenerateTestSpeech
					}, [createBaseVNode("div", _hoisted_8$4, [_cache[4] || (_cache[4] = createBaseVNode("div", { "i-solar:play-circle-bold-duotone": "" }, null, -1)), createBaseVNode("span", null, toDisplayString(isGenerating.value ? unref(t)("settings.pages.providers.provider.elevenlabs.playground.buttons.button.test-voice.generating") : unref(t)("settings.pages.providers.provider.elevenlabs.playground.buttons.button.test-voice.label")), 1)])], 10, _hoisted_7$4),
					!__props.apiKeyConfigured ? (openBlock(), createElementBlock("div", _hoisted_9$3, toDisplayString(unref(t)("settings.pages.providers.provider.elevenlabs.playground.validation.error-missing-api-key")), 1)) : createCommentVNode("", true),
					__props.voicesLoading || !selectedVoice.value ? (openBlock(), createElementBlock("div", _hoisted_10$3, toDisplayString(__props.voicesLoading ? unref(t)("settings.pages.modules.speech.sections.section.playground.select-voice.loading") : unref(t)("settings.pages.modules.speech.sections.section.playground.select-voice.required")), 1)) : createCommentVNode("", true),
					errorMessage.value ? (openBlock(), createElementBlock("div", _hoisted_11$2, toDisplayString(errorMessage.value), 1)) : createCommentVNode("", true),
					audioUrl.value ? (openBlock(), createElementBlock("audio", {
						key: 5,
						ref_key: "audioPlayer",
						ref: audioPlayer,
						src: audioUrl.value,
						controls: "",
						class: "mt-2 w-full"
					}, null, 8, _hoisted_12$2)) : createCommentVNode("", true),
					createVNode(speech_streaming_playground_default, {
						text: testText.value,
						voice: selectedVoice.value,
						"generate-speech": __props.generateSpeech
					}, null, 8, [
						"text",
						"voice",
						"generate-speech"
					])
				]),
				renderSlot(_ctx.$slots, "default")
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/speech-provider-settings.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$10 = { flex: "~ col md:row gap-6" };
var _hoisted_2$8 = { flex: "~ col gap-6" };
var _hoisted_3$7 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-400" };
var _hoisted_4$6 = { flex: "~ col gap-4" };
var _hoisted_5$6 = {
	flex: "~ col gap-6",
	class: "w-full md:w-[60%]"
};
var _hoisted_6$5 = {
	"w-full": "",
	"rounded-xl": ""
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/speech-provider-settings.vue
var speech_provider_settings_default = /* @__PURE__ */ defineComponent({
	__name: "speech-provider-settings",
	props: {
		providerId: {},
		defaultModel: {},
		additionalSettings: {},
		placeholder: {}
	},
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const router = useRouter();
		const providersStore = useProvidersStore();
		const speechStore = useSpeechStore();
		const { providers } = storeToRefs(providersStore);
		const providerMetadata = computed(() => providersStore.getProviderMetadata(props.providerId));
		const apiKey = computed({
			get: () => providers.value[props.providerId]?.apiKey || "",
			set: (value) => {
				if (!providers.value[props.providerId]) providers.value[props.providerId] = {};
				providers.value[props.providerId].apiKey = value;
			}
		});
		const baseUrl = computed({
			get: () => providers.value[props.providerId]?.baseUrl || providerMetadata.value?.defaultOptions?.().baseUrl || "",
			set: (value) => {
				if (!providers.value[props.providerId]) providers.value[props.providerId] = {};
				providers.value[props.providerId].baseUrl = value;
			}
		});
		const voiceSettings = ref({});
		function initializeVoiceSettings() {
			if (providers.value[props.providerId]?.voiceSettings) voiceSettings.value = { ...providers.value[props.providerId].voiceSettings };
			else voiceSettings.value = {
				pitch: 0,
				speed: 1,
				volume: 0,
				...props.additionalSettings
			};
		}
		onMounted(() => {
			providersStore.initializeProvider(props.providerId);
			apiKey.value = providers.value[props.providerId]?.apiKey || "";
			baseUrl.value = providers.value[props.providerId]?.baseUrl || providerMetadata.value?.defaultOptions?.().baseUrl || "";
			initializeVoiceSettings();
			if (providersStore.configuredProviders[props.providerId]) speechStore.loadVoicesForProvider(props.providerId);
		});
		const debouncedUpdate = useDebounceFn(() => {
			providers.value[props.providerId] = {
				...providers.value[props.providerId],
				apiKey: apiKey.value,
				baseUrl: baseUrl.value || providerMetadata.value?.defaultOptions?.().baseUrl || "",
				voiceSettings: { ...voiceSettings.value }
			};
		}, 1e3);
		watch([apiKey, baseUrl], debouncedUpdate);
		watch(voiceSettings, debouncedUpdate, { deep: true });
		function handleResetVoiceSettings() {
			voiceSettings.value = { ...providerMetadata.value?.defaultOptions?.().voiceSettings };
			debouncedUpdate();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(provider_settings_layout_default, {
				"provider-name": providerMetadata.value?.localizedName,
				"provider-icon": providerMetadata.value?.icon,
				"provider-icon-color": providerMetadata.value?.iconColor,
				"on-back": () => unref(router).back()
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1$10, [createVNode(unref(provider_settings_container_default), { class: "w-full md:w-[40%]" }, {
					default: withCtx(() => [
						createVNode(unref(provider_basic_settings_default), {
							title: unref(t)("settings.pages.providers.common.section.basic.title"),
							description: unref(t)("settings.pages.providers.common.section.basic.description"),
							"on-reset": handleResetVoiceSettings
						}, {
							default: withCtx(() => [createVNode(unref(provider_api_key_input_default), {
								modelValue: apiKey.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => apiKey.value = $event),
								"provider-name": providerMetadata.value?.localizedName,
								placeholder: props.placeholder || "API Key"
							}, null, 8, [
								"modelValue",
								"provider-name",
								"placeholder"
							]), renderSlot(_ctx.$slots, "basic-settings")]),
							_: 3
						}, 8, ["title", "description"]),
						createBaseVNode("div", _hoisted_2$8, [createBaseVNode("h2", _hoisted_3$7, toDisplayString(unref(t)("settings.pages.providers.common.section.voice.title")), 1), createBaseVNode("div", _hoisted_4$6, [renderSlot(_ctx.$slots, "voice-settings")])]),
						createVNode(unref(provider_advanced_settings_default), { title: unref(t)("settings.pages.providers.common.section.advanced.title") }, {
							default: withCtx(() => [createVNode(unref(provider_base_url_input_default), {
								modelValue: baseUrl.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => baseUrl.value = $event),
								placeholder: providerMetadata.value?.defaultOptions?.().baseUrl || "",
								required: ""
							}, null, 8, ["modelValue", "placeholder"]), renderSlot(_ctx.$slots, "advanced-settings")]),
							_: 3
						}, 8, ["title"])
					]),
					_: 3
				}), createBaseVNode("div", _hoisted_5$6, [createBaseVNode("div", _hoisted_6$5, [renderSlot(_ctx.$slots, "playground")])])])]),
				_: 3
			}, 8, [
				"provider-name",
				"provider-icon",
				"provider-icon-color",
				"on-back"
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/transcription-playground.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$9 = {
	"w-full": "",
	"pt-1": ""
};
var _hoisted_2$7 = {
	class: "mb-4 text-lg text-neutral-500 md:text-2xl dark:text-neutral-400",
	"w-full": ""
};
var _hoisted_3$6 = { class: "inline-flex items-center gap-4" };
var _hoisted_4$5 = { "mb-2": "" };
var _hoisted_5$5 = {
	key: 0,
	class: "mb-4 border border-red-200 rounded-lg bg-red-50 p-3 dark:border-red-800 dark:bg-red-900/20"
};
var _hoisted_6$4 = { class: "flex items-center gap-2 text-red-700 dark:text-red-400" };
var _hoisted_7$3 = { class: "text-sm font-medium" };
var _hoisted_8$3 = ["src"];
var _hoisted_9$2 = {
	key: 0,
	class: "mt-2 text-sm text-neutral-500 dark:text-neutral-400"
};
var _hoisted_10$2 = { class: "space-y-3" };
var _hoisted_11$1 = { class: "space-y-3" };
var _hoisted_12$1 = { class: "flex items-center gap-3" };
var _hoisted_13$1 = { class: "text-sm font-medium" };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/transcription-playground.vue
var transcription_playground_default = /* @__PURE__ */ defineComponent({
	__name: "transcription-playground",
	props: {
		generateTranscription: { type: Function },
		apiKeyConfigured: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const { audioInputs, selectedAudioInput, stream, stopStream, startStream } = useAudioDevice();
		const { volumeLevel, stopAnalyzer, startAnalyzer } = useAudioAnalyzer();
		const { startRecord, stopRecord, onStopRecord } = useAudioRecorder(stream);
		const speakingThreshold = ref(25);
		const isMonitoring = ref(false);
		const isSpeaking = ref(false);
		const errorMessage = ref("");
		const audioContext = shallowRef();
		const dataArray = ref();
		const animationFrame = ref();
		const audios = ref([]);
		const audioCleanups = ref([]);
		const audioURLs = computed(() => {
			return audios.value.map((blob) => {
				const url = URL.createObjectURL(blob);
				audioCleanups.value.push(() => URL.revokeObjectURL(url));
				return url;
			});
		});
		const transcriptions = ref([]);
		watch(selectedAudioInput, async () => {
			if (isMonitoring.value) await setupAudioMonitoring();
		});
		watch(audioInputs, () => {
			if (!selectedAudioInput.value && audioInputs.value.length > 0) selectedAudioInput.value = audioInputs.value.find((input) => input.deviceId === "default")?.deviceId || audioInputs.value[0].deviceId;
		});
		async function setupAudioMonitoring() {
			try {
				await stopAudioMonitoring();
				await startStream();
				await until(stream).toBeTruthy();
				audioContext.value = new AudioContext();
				const source = audioContext.value.createMediaStreamSource(stream.value);
				const analyzer = startAnalyzer(audioContext.value);
				source.connect(analyzer);
				const bufferLength = analyzer.frequencyBinCount;
				dataArray.value = new Uint8Array(bufferLength);
			} catch (error) {
				console.error("Error setting up audio monitoring:", error);
				errorMessage.value = error instanceof Error ? error.message : String(error);
			}
		}
		async function stopAudioMonitoring() {
			if (animationFrame.value) {
				cancelAnimationFrame(animationFrame.value);
				animationFrame.value = void 0;
			}
			if (stream.value) {
				stream.value.getTracks().forEach((track) => track.stop());
				stream.value = void 0;
			}
			if (audioContext.value) {
				await audioContext.value.close();
				audioContext.value = void 0;
			}
			await stopRecord();
			await stopStream();
			await stopAnalyzer();
			dataArray.value = void 0;
			isSpeaking.value = false;
		}
		onStopRecord(async (recording) => {
			try {
				if (recording && recording.size > 0) {
					audios.value.push(recording);
					errorMessage.value = "";
					const result = await props.generateTranscription(new File([recording], "recording.wav"));
					const text = result.mode === "stream" ? await result.text : result.text;
					transcriptions.value.push(text);
					errorMessage.value = "";
				}
			} catch (err) {
				errorMessage.value = err instanceof Error ? err.message : String(err);
				console.error("Error generating transcription:", errorMessage.value);
			}
		});
		async function toggleMonitoring() {
			if (!isMonitoring.value) {
				audioCleanups.value.forEach((cleanup) => cleanup());
				audioCleanups.value = [];
				audios.value = [];
				transcriptions.value = [];
				errorMessage.value = "";
				await setupAudioMonitoring();
				await startRecord();
				isMonitoring.value = true;
			} else {
				await stopAudioMonitoring();
				await stopRecord();
				isMonitoring.value = false;
			}
		}
		const speakingIndicatorClass = computed(() => {
			return isSpeaking.value ? "bg-green-500 shadow-lg shadow-green-500/50" : "bg-white dark:bg-neutral-900 border-2 border-neutral-300 dark:border-neutral-600";
		});
		onUnmounted(() => {
			stopAudioMonitoring();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$9, [
				createBaseVNode("h2", _hoisted_2$7, [createBaseVNode("div", _hoisted_3$6, [createVNode(unref(test_dummy_marker_default)), createBaseVNode("div", null, toDisplayString(unref(t)("settings.pages.providers.provider.transcriptions.playground.title")), 1)])]),
				createBaseVNode("div", _hoisted_4$5, [createVNode(unref(field_combobox_select_default), {
					modelValue: unref(selectedAudioInput),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(selectedAudioInput) ? selectedAudioInput.value = $event : null),
					label: "Audio Input Device",
					description: "Select the audio input device for your hearing module.",
					options: unref(audioInputs).map((input) => ({
						label: input.label || input.deviceId,
						value: input.deviceId
					})),
					placeholder: "Select an audio input device",
					layout: "vertical",
					"h-fit": "",
					"w-full": ""
				}, null, 8, ["modelValue", "options"])]),
				createVNode(unref(button_default), {
					class: "my-4",
					"w-full": "",
					onClick: toggleMonitoring
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(isMonitoring.value ? "Stop Monitoring" : "Start Monitoring"), 1)]),
					_: 1
				}),
				errorMessage.value ? (openBlock(), createElementBlock("div", _hoisted_5$5, [createBaseVNode("div", _hoisted_6$4, [_cache[2] || (_cache[2] = createBaseVNode("div", {
					"i-solar:warning-circle-line-duotone": "",
					class: "text-lg"
				}, null, -1)), createBaseVNode("span", _hoisted_7$3, toDisplayString(errorMessage.value), 1)])])) : createCommentVNode("", true),
				createBaseVNode("div", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(audioURLs.value, (audio, index) => {
					return openBlock(), createElementBlock("div", {
						key: index,
						class: "mb-2"
					}, [createBaseVNode("audio", {
						src: audio,
						controls: "",
						class: "w-full"
					}, null, 8, _hoisted_8$3), transcriptions.value[index] ? (openBlock(), createElementBlock("div", _hoisted_9$2, toDisplayString(transcriptions.value[index]), 1)) : createCommentVNode("", true)]);
				}), 128))]),
				createBaseVNode("div", _hoisted_10$2, [
					createVNode(unref(level_meter_default), {
						level: unref(volumeLevel),
						label: "Input Level"
					}, null, 8, ["level"]),
					createVNode(unref(threshold_meter_default), {
						value: unref(volumeLevel) / 100,
						threshold: speakingThreshold.value / 100,
						label: "Probability of Speech",
						"below-label": "Silence",
						"above-label": "Speech",
						"threshold-label": "Detection threshold"
					}, null, 8, ["value", "threshold"]),
					createBaseVNode("div", _hoisted_11$1, [createVNode(unref(field_range_default), {
						modelValue: speakingThreshold.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => speakingThreshold.value = $event),
						label: "Sensitivity",
						description: "Adjust the threshold for speech detection",
						min: 1,
						max: 80,
						step: 1,
						"format-value": (value) => `${value}%`
					}, null, 8, ["modelValue", "format-value"])]),
					createBaseVNode("div", _hoisted_12$1, [createBaseVNode("div", { class: normalizeClass(["h-4 w-4 rounded-full transition-all duration-200", speakingIndicatorClass.value]) }, null, 2), createBaseVNode("span", _hoisted_13$1, toDisplayString(isSpeaking.value ? "Speaking Detected" : "Silence"), 1)])
				])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/transcription-provider-settings.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$8 = { flex: "~ col md:row gap-6" };
var _hoisted_2$6 = {
	flex: "~ col gap-6",
	class: "w-full md:w-[60%]"
};
var _hoisted_3$5 = {
	"w-full": "",
	"rounded-xl": ""
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/providers/transcription-provider-settings.vue
var transcription_provider_settings_default = /* @__PURE__ */ defineComponent({
	__name: "transcription-provider-settings",
	props: {
		providerId: {},
		defaultModel: {},
		additionalSettings: {},
		placeholder: {}
	},
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const router = useRouter();
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		const providerMetadata = computed(() => providersStore.getProviderMetadata(props.providerId));
		const apiKey = computed({
			get: () => providers.value[props.providerId]?.apiKey || "",
			set: (value) => {
				if (!providers.value[props.providerId]) providers.value[props.providerId] = {};
				providers.value[props.providerId].apiKey = value;
			}
		});
		const baseUrl = computed({
			get: () => providers.value[props.providerId]?.baseUrl || providerMetadata.value?.defaultOptions?.().baseUrl || "",
			set: (value) => {
				if (!providers.value[props.providerId]) providers.value[props.providerId] = {};
				providers.value[props.providerId].baseUrl = value;
			}
		});
		onMounted(() => {
			providersStore.initializeProvider(props.providerId);
			apiKey.value = providers.value[props.providerId]?.apiKey || "";
			baseUrl.value = providers.value[props.providerId]?.baseUrl || providerMetadata.value?.defaultOptions?.().baseUrl || "";
		});
		function handleResetTranscriptionSettings() {
			apiKey.value = "";
			baseUrl.value = providerMetadata.value?.defaultOptions?.().baseUrl || "";
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(provider_settings_layout_default), {
				"provider-name": providerMetadata.value?.localizedName,
				"provider-icon": providerMetadata.value?.icon,
				"provider-icon-color": providerMetadata.value?.iconColor,
				"on-back": () => unref(router).back()
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1$8, [createVNode(unref(provider_settings_container_default), { class: "w-full md:w-[40%]" }, {
					default: withCtx(() => [createVNode(unref(provider_basic_settings_default), {
						title: unref(t)("settings.pages.providers.common.section.basic.title"),
						description: unref(t)("settings.pages.providers.common.section.basic.description"),
						"on-reset": handleResetTranscriptionSettings
					}, {
						default: withCtx(() => [createVNode(unref(provider_api_key_input_default), {
							modelValue: apiKey.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => apiKey.value = $event),
							"provider-name": providerMetadata.value?.localizedName,
							placeholder: props.placeholder || "API Key"
						}, null, 8, [
							"modelValue",
							"provider-name",
							"placeholder"
						]), renderSlot(_ctx.$slots, "basic-settings")]),
						_: 3
					}, 8, ["title", "description"]), createVNode(unref(provider_advanced_settings_default), { title: unref(t)("settings.pages.providers.common.section.advanced.title") }, {
						default: withCtx(() => [createVNode(unref(provider_base_url_input_default), {
							modelValue: baseUrl.value,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => baseUrl.value = $event),
							placeholder: providerMetadata.value?.defaultOptions?.().baseUrl || "",
							required: ""
						}, null, 8, ["modelValue", "placeholder"]), renderSlot(_ctx.$slots, "advanced-settings")]),
						_: 3
					}, 8, ["title"])]),
					_: 3
				}), createBaseVNode("div", _hoisted_2$6, [createBaseVNode("div", _hoisted_3$5, [renderSlot(_ctx.$slots, "playground")])])])]),
				_: 3
			}, 8, [
				"provider-name",
				"provider-icon",
				"provider-icon-color",
				"on-back"
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/step-provider-configuration.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$7 = {
	"h-full": "",
	flex: "",
	"flex-col": "",
	"gap-4": ""
};
var _hoisted_2$5 = {
	sticky: "",
	"top-0": "",
	"z-100": "",
	flex: "",
	"flex-shrink-0": "",
	"items-center": "",
	"gap-2": ""
};
var _hoisted_3$4 = { class: "flex-1 text-center text-xl text-neutral-800 font-semibold md:text-left md:text-2xl dark:text-neutral-100" };
var _hoisted_4$4 = {
	key: 0,
	"flex-1": "",
	"overflow-y-auto": "",
	"space-y-4": ""
};
var _hoisted_5$4 = { class: "space-y-4" };
var _hoisted_6$3 = { key: 0 };
var _hoisted_7$2 = { key: 1 };
var _hoisted_8$2 = { key: 2 };
var _hoisted_9$1 = { class: "w-full flex items-center justify-between" };
var _hoisted_10$1 = { class: "whitespace-pre-wrap break-all" };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/step-provider-configuration.vue
var step_provider_configuration_default = /* @__PURE__ */ defineComponent({
	__name: "step-provider-configuration",
	props: {
		selectedProviderId: {},
		selectedProvider: {},
		onNext: { type: Function },
		onPrevious: { type: Function }
	},
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const providersStore = useProvidersStore();
		const apiKey = ref("");
		const baseUrl = ref("");
		const accountId = ref("");
		const enableChatCheck = ref(true);
		const customFieldValues = ref({});
		const validation = ref("unchecked");
		const validationError = ref();
		const hasOnboardingFields = computed(() => (props.selectedProvider?.onboardingFields?.length ?? 0) > 0);
		function initializeForm() {
			const provider = props.selectedProvider;
			if (!provider) return;
			const defaultOptions = provider.defaultOptions?.() ?? {};
			baseUrl.value = ("baseUrl" in defaultOptions ? String(defaultOptions.baseUrl) : "") || "";
			apiKey.value = "";
			accountId.value = "";
			const fields = {};
			for (const field of provider.onboardingFields ?? []) fields[field.key] = field.defaultValue ?? "";
			customFieldValues.value = fields;
			validation.value = "unchecked";
			validationError.value = void 0;
			enableChatCheck.value = true;
		}
		watch(() => props.selectedProvider?.id, initializeForm);
		watch([
			apiKey,
			baseUrl,
			accountId,
			customFieldValues
		], () => {
			if (validation.value === "failed" || validation.value === "succeed") {
				validation.value = "unchecked";
				validationError.value = void 0;
			}
		}, { deep: true });
		const needsApiKey = computed(() => {
			if (!props.selectedProvider) return false;
			if (hasOnboardingFields.value) return false;
			return props.selectedProvider.id !== "ollama" && props.selectedProvider.id !== "player2";
		});
		const needsBaseUrl = computed(() => {
			if (!props.selectedProvider) return false;
			if (hasOnboardingFields.value) return false;
			return props.selectedProvider.id !== "cloudflare-workers-ai";
		});
		const showChatCheckOption = computed(() => {
			return props.selectedProvider?.validators.chatPingCheckAvailable;
		});
		const canProceed = computed(() => {
			if (!props.selectedProviderId) return false;
			if (hasOnboardingFields.value) {
				const fields = props.selectedProvider?.onboardingFields ?? [];
				for (const field of fields) if (field.required && !customFieldValues.value[field.key]?.trim()) return false;
			} else if (needsApiKey.value && !apiKey.value.trim()) return false;
			return validation.value !== "pending";
		});
		const primaryActionLabel = computed(() => {
			return validation.value === "failed" ? t("settings.dialogs.onboarding.retry") : t("settings.dialogs.onboarding.next");
		});
		async function validateConfiguration() {
			if (!props.selectedProvider) return;
			validation.value = "pending";
			validationError.value = void 0;
			try {
				const config = {};
				if (hasOnboardingFields.value) {
					for (const [key, value] of Object.entries(customFieldValues.value)) if (value) config[key] = value.trim();
				} else {
					if (needsApiKey.value) config.apiKey = apiKey.value.trim();
					if (needsBaseUrl.value) config.baseUrl = baseUrl.value.trim();
					if (props.selectedProvider.id === "cloudflare-workers-ai") config.accountId = accountId.value.trim();
				}
				const validationResult = await providersStore.getProviderMetadata(props.selectedProvider.id).validators.validateProviderConfig(config, { skipChatPingCheck: !enableChatCheck.value });
				validation.value = validationResult.valid ? "succeed" : "failed";
				if (validation.value === "failed") validationError.value = validationResult.reason;
			} catch (error) {
				validation.value = "failed";
				validationError.value = t("settings.dialogs.onboarding.validationError", { error: errorMessageFrom(error) ?? "Unknown error" });
			}
		}
		async function handleNext() {
			await validateConfiguration();
			if (validation.value === "succeed") await props.onNext({
				apiKey: apiKey.value,
				baseUrl: baseUrl.value,
				accountId: accountId.value,
				customFields: hasOnboardingFields.value ? { ...customFieldValues.value } : void 0
			});
		}
		async function handleContinueAnyway() {
			if (!props.selectedProvider) return;
			await props.onNext({
				apiKey: apiKey.value,
				baseUrl: baseUrl.value,
				accountId: accountId.value,
				customFields: hasOnboardingFields.value ? { ...customFieldValues.value } : void 0
			});
			providersStore.forceProviderConfigured(props.selectedProvider.id);
		}
		function getApiKeyPlaceholder(providerId) {
			return {
				"openai": "sk-...",
				"azure-openai": "Azure OpenAI API Key",
				"anthropic": "sk-ant-...",
				"google-generative-ai": "AI...",
				"openrouter-ai": "sk-or-...",
				"deepseek": "sk-...",
				"xai": "xai-...",
				"together-ai": "togetherapi-...",
				"mistral-ai": "mis-...",
				"moonshot-ai": "ms-...",
				"modelscope": "ms-...",
				"fireworks-ai": "fw-...",
				"featherless-ai": "fw-...",
				"nvidia": "nvapi-...",
				"novita-ai": "nvt-..."
			}[providerId] || "API Key";
		}
		function getBaseUrlPlaceholder(_providerId) {
			return (props.selectedProvider?.defaultOptions?.() || {})?.baseUrl || "https://api.example.com/v1/";
		}
		initializeForm();
		return (_ctx, _cache) => {
			const _component_i18n_t = resolveComponent("i18n-t");
			return openBlock(), createElementBlock("div", _hoisted_1$7, [
				createBaseVNode("div", _hoisted_2$5, [
					createBaseVNode("button", {
						"outline-none": "",
						onClick: _cache[0] || (_cache[0] = (...args) => props.onPrevious && props.onPrevious(...args))
					}, [..._cache[5] || (_cache[5] = [createBaseVNode("div", {
						"i-solar:alt-arrow-left-line-duotone": "",
						"h-5": "",
						"w-5": ""
					}, null, -1)])]),
					createBaseVNode("h2", _hoisted_3$4, toDisplayString(unref(t)("settings.dialogs.onboarding.configureProvider", { provider: props.selectedProvider?.localizedName })), 1),
					_cache[6] || (_cache[6] = createBaseVNode("div", {
						"h-5": "",
						"w-5": ""
					}, null, -1))
				]),
				props.selectedProvider ? (openBlock(), createElementBlock("div", _hoisted_4$4, [
					createVNode(unref(callout_default), {
						label: unref(t)("settings.dialogs.onboarding.credentialsSafeLabel"),
						theme: "violet"
					}, {
						default: withCtx(() => [createBaseVNode("div", null, [createBaseVNode("div", null, toDisplayString(unref(t)("settings.dialogs.onboarding.credentialsSafeLocal")), 1), createBaseVNode("div", null, [createVNode(_component_i18n_t, {
							keypath: "settings.dialogs.onboarding.credentialsSafeOpenSource",
							tag: "span"
						}, {
							github: withCtx(() => [..._cache[7] || (_cache[7] = [createBaseVNode("span", {
								"inline-flex": "",
								"translate-y-1": "",
								"items-center": "",
								"gap-1": ""
							}, [createBaseVNode("span", {
								"i-simple-icons:github": "",
								"inline-block": ""
							}), createBaseVNode("a", {
								"decoration-underline": "",
								"decoration-dashed": "",
								href: "https://github.com/moeru-ai/airi",
								target: "_blank",
								rel: "noopener noreferrer"
							}, "GitHub")], -1)])]),
							_: 1
						})])])]),
						_: 1
					}, 8, ["label"]),
					createBaseVNode("div", _hoisted_5$4, [hasOnboardingFields.value ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(props.selectedProvider.onboardingFields, (field) => {
						return openBlock(), createBlock(unref(field_input_default), {
							key: field.key,
							modelValue: customFieldValues.value[field.key],
							"onUpdate:modelValue": ($event) => customFieldValues.value[field.key] = $event,
							type: field.type,
							label: field.label,
							description: field.description,
							placeholder: field.placeholder || "",
							required: field.required
						}, null, 8, [
							"modelValue",
							"onUpdate:modelValue",
							"type",
							"label",
							"description",
							"placeholder",
							"required"
						]);
					}), 128)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
						needsApiKey.value ? (openBlock(), createElementBlock("div", _hoisted_6$3, [createVNode(unref(field_input_default), {
							modelValue: apiKey.value,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => apiKey.value = $event),
							placeholder: getApiKeyPlaceholder(props.selectedProvider.id),
							type: "password",
							label: "API Key",
							description: "Enter your API key for the selected provider.",
							required: ""
						}, null, 8, ["modelValue", "placeholder"])])) : createCommentVNode("", true),
						needsBaseUrl.value ? (openBlock(), createElementBlock("div", _hoisted_7$2, [createVNode(unref(field_input_default), {
							modelValue: baseUrl.value,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => baseUrl.value = $event),
							placeholder: getBaseUrlPlaceholder(props.selectedProvider.id),
							type: "text",
							label: "Base URL",
							description: "Enter the base URL for the provider's API."
						}, null, 8, ["modelValue", "placeholder"])])) : createCommentVNode("", true),
						props.selectedProvider.id === "cloudflare-workers-ai" ? (openBlock(), createElementBlock("div", _hoisted_8$2, [createVNode(unref(provider_account_id_input_default), {
							modelValue: accountId.value,
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => accountId.value = $event)
						}, null, 8, ["modelValue"])])) : createCommentVNode("", true)
					], 64))]),
					showChatCheckOption.value ? (openBlock(), createBlock(unref(field_checkbox_default), {
						key: 0,
						modelValue: enableChatCheck.value,
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => enableChatCheck.value = $event),
						label: unref(t)("settings.dialogs.onboarding.enableChatCheck"),
						placement: "left"
					}, null, 8, ["modelValue", "label"])) : createCommentVNode("", true),
					validation.value === "failed" ? (openBlock(), createBlock(unref(alert_default), {
						key: 1,
						type: "error"
					}, createSlots({
						title: withCtx(() => [createBaseVNode("div", _hoisted_9$1, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.dialogs.onboarding.validationFailed")), 1), createBaseVNode("button", {
							type: "button",
							class: "ml-2 rounded bg-red-100 px-2 py-0.5 text-xs text-red-600 font-medium transition-colors dark:bg-red-800/30 hover:bg-red-200 dark:text-red-300 dark:hover:bg-red-700/40",
							onClick: handleContinueAnyway
						}, toDisplayString(unref(t)("settings.pages.providers.common.continueAnyway")), 1)])]),
						_: 2
					}, [validationError.value ? {
						name: "content",
						fn: withCtx(() => [createBaseVNode("pre", _hoisted_10$1, toDisplayString(String(validationError.value)), 1)]),
						key: "0"
					} : void 0]), 1024)) : createCommentVNode("", true)
				])) : createCommentVNode("", true),
				createVNode(unref(button_default), {
					label: primaryActionLabel.value,
					loading: validation.value === "pending",
					disabled: !canProceed.value,
					onClick: handleNext
				}, null, 8, [
					"label",
					"loading",
					"disabled"
				])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/step-provider-selection.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$6 = {
	"h-full": "",
	flex: "",
	"flex-col": "",
	"gap-4": ""
};
var _hoisted_2$4 = {
	sticky: "",
	"top-0": "",
	"z-100": "",
	flex: "",
	"flex-shrink-0": "",
	"items-center": "",
	"gap-2": ""
};
var _hoisted_3$3 = { class: "flex-1 text-center text-xl text-neutral-800 font-semibold md:text-left md:text-2xl dark:text-neutral-100" };
var _hoisted_4$3 = { class: "flex-1 overflow-y-auto" };
var _hoisted_5$3 = { class: "grid grid-cols-1 gap-3 sm:grid-cols-2" };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/step-provider-selection.vue
var step_provider_selection_default = /* @__PURE__ */ defineComponent({
	__name: "step-provider-selection",
	props: {
		popularProviders: {},
		selectedProviderId: {},
		onSelectProvider: { type: Function },
		onNext: { type: Function },
		onPrevious: { type: Function }
	},
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const selectedProviderIdModel = computed({
			get: () => props.selectedProviderId,
			set: (providerId) => {
				const provider = props.popularProviders.find((item) => item.id === providerId);
				if (provider) props.onSelectProvider(provider);
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$6, [
				createBaseVNode("div", _hoisted_2$4, [
					createBaseVNode("button", {
						"outline-none": "",
						onClick: _cache[0] || (_cache[0] = (...args) => props.onPrevious && props.onPrevious(...args))
					}, [..._cache[2] || (_cache[2] = [createBaseVNode("div", { class: "i-solar:alt-arrow-left-line-duotone h-5 w-5" }, null, -1)])]),
					createBaseVNode("h2", _hoisted_3$3, toDisplayString(unref(t)("settings.dialogs.onboarding.selectProvider")), 1),
					_cache[3] || (_cache[3] = createBaseVNode("div", { class: "h-5 w-5" }, null, -1))
				]),
				createBaseVNode("div", _hoisted_4$3, [createBaseVNode("div", _hoisted_5$3, [(openBlock(true), createElementBlock(Fragment, null, renderList(props.popularProviders, (provider) => {
					return openBlock(), createBlock(unref(radio_card_detail_default), {
						id: provider.id,
						key: provider.id,
						modelValue: selectedProviderIdModel.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectedProviderIdModel.value = $event),
						name: "provider-selection",
						value: provider.id,
						title: provider.localizedName || provider.id,
						description: provider.localizedDescription || "",
						onClick: ($event) => props.onSelectProvider(provider)
					}, null, 8, [
						"id",
						"modelValue",
						"value",
						"title",
						"description",
						"onClick"
					]);
				}), 128))])]),
				createVNode(unref(button_default), {
					label: unref(t)("settings.dialogs.onboarding.next"),
					disabled: !selectedProviderIdModel.value,
					onClick: props.onNext
				}, null, 8, [
					"label",
					"disabled",
					"onClick"
				])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/assets/onboarding.avif
var onboarding_default$1 = "" + new URL("onboarding-S2C4LIWw.avif", import.meta.url).href;
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/step-welcome.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$5 = {
	relative: "",
	"h-full": "",
	flex: "",
	"flex-col": ""
};
var _hoisted_2$3 = { class: /* @__PURE__ */ normalizeClass([
	"absolute",
	"right-0",
	"top-0",
	"z-10"
]) };
var _hoisted_3$2 = { class: /* @__PURE__ */ normalizeClass([
	"mb-2",
	"flex",
	"flex-1",
	"flex-col",
	"justify-center",
	"text-center",
	"md:mb-8"
]) };
var _hoisted_4$2 = {
	initial: {
		opacity: 0,
		scale: .5
	},
	enter: {
		opacity: 1,
		scale: 1
	},
	duration: 500,
	class: /* @__PURE__ */ normalizeClass([
		"mb-1",
		"flex",
		"justify-center",
		"md:mb-4",
		"md:pt-8",
		"lg:pt-16"
	])
};
var _hoisted_5$2 = ["src"];
var _hoisted_6$2 = {
	initial: {
		opacity: 0,
		y: 10
	},
	enter: {
		opacity: 1,
		y: 0
	},
	duration: 500,
	class: /* @__PURE__ */ normalizeClass([
		"mb-0",
		"text-3xl",
		"text-neutral-800",
		"font-bold",
		"md:mb-2",
		"dark:text-neutral-100"
	])
};
var _hoisted_7$1 = {
	initial: {
		opacity: 0,
		y: 10
	},
	enter: {
		opacity: 1,
		y: 0
	},
	duration: 500,
	delay: 100,
	class: /* @__PURE__ */ normalizeClass([
		"text-sm",
		"text-neutral-600",
		"md:text-lg",
		"dark:text-neutral-400"
	])
};
var _hoisted_8$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-3",
	"md:flex-row"
]) };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/step-welcome.vue
var step_welcome_default = /* @__PURE__ */ defineComponent({
	__name: "step-welcome",
	props: { onNext: { type: Function } },
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const authStore = useAuthStore();
		const onboardingStore = useOnboardingStore();
		const { language } = storeToRefs(useSettingsGeneral());
		const languages = computed(() => {
			return Object.entries(all).map(([value, label]) => ({
				value,
				label
			}));
		});
		function handleLogin() {
			onboardingStore.showingSetup = false;
			authStore.needsLogin = true;
		}
		function handleLocalSetup() {
			props.onNext();
		}
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock("div", _hoisted_1$5, [
				createBaseVNode("div", _hoisted_2$3, [createVNode(unref(DropdownMenuRoot_default), null, {
					default: withCtx(() => [createVNode(unref(DropdownMenuTrigger_default), {
						class: normalizeClass([
							"h-8 w-8",
							"flex items-center justify-center",
							"rounded-lg",
							"text-neutral-500 transition-colors duration-200",
							"hover:bg-neutral-100/80 hover:text-neutral-700",
							"dark:text-neutral-400 dark:hover:bg-neutral-800/80 dark:hover:text-neutral-200"
						]),
						"aria-label": unref(t)("settings.language.title")
					}, {
						default: withCtx(() => [..._cache[0] || (_cache[0] = [createBaseVNode("div", {
							class: "i-lucide:globe",
							"h-5": "",
							"w-5": ""
						}, null, -1)])]),
						_: 1
					}, 8, ["aria-label"]), createVNode(unref(DropdownMenuPortal_default), null, {
						default: withCtx(() => [createVNode(unref(DropdownMenuContent_default), {
							align: "end",
							side: "bottom",
							"side-offset": 6,
							class: normalizeClass([
								"z-10000 min-w-36 rounded-xl border p-1 shadow-lg outline-none backdrop-blur-md",
								"border-neutral-200/80 bg-neutral-100/80 text-neutral-700",
								"dark:border-neutral-700/60 dark:bg-neutral-800/80 dark:text-neutral-100"
							])
						}, {
							default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(languages.value, (lang) => {
								return openBlock(), createBlock(unref(DropdownMenuItem_default), {
									key: lang.value,
									class: normalizeClass([
										"flex cursor-pointer select-none items-center rounded-lg px-3 py-2",
										"text-sm leading-none outline-none",
										"data-[highlighted]:bg-primary-50/80 dark:data-[highlighted]:bg-primary-900/40",
										"transition-colors duration-150 ease-in-out",
										lang.value === unref(language) ? "text-primary-500 dark:text-primary-300" : ""
									]),
									onSelect: () => language.value = lang.value
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(lang.label), 1)]),
									_: 2
								}, 1032, ["class", "onSelect"]);
							}), 128))]),
							_: 1
						})]),
						_: 1
					})]),
					_: 1
				})]),
				createBaseVNode("div", _hoisted_3$2, [
					withDirectives((openBlock(), createElementBlock("div", _hoisted_4$2, [createBaseVNode("img", {
						src: unref(onboarding_default$1),
						"max-h": "50",
						"aspect-square": "",
						"h-auto": "",
						"w-auto": "",
						"object-cover": ""
					}, null, 8, _hoisted_5$2)])), [[_directive_motion]]),
					withDirectives((openBlock(), createElementBlock("h2", _hoisted_6$2, [createTextVNode(toDisplayString(unref(t)("settings.dialogs.onboarding.title")), 1)])), [[_directive_motion]]),
					withDirectives((openBlock(), createElementBlock("p", _hoisted_7$1, [createTextVNode(toDisplayString(unref(t)("settings.dialogs.onboarding.description")), 1)])), [[_directive_motion]])
				]),
				createBaseVNode("div", _hoisted_8$1, [withDirectives(createVNode(unref(button_default), {
					initial: { opacity: 0 },
					enter: { opacity: 1 },
					duration: 500,
					delay: 200,
					label: unref(t)("settings.dialogs.onboarding.loginAction"),
					class: normalizeClass(["flex-1"]),
					onClick: handleLogin
				}, null, 8, ["label"]), [[_directive_motion]]), withDirectives(createVNode(unref(button_default), {
					initial: { opacity: 0 },
					enter: { opacity: 1 },
					duration: 500,
					delay: 250,
					variant: "secondary",
					label: unref(t)("settings.dialogs.onboarding.setupWithoutSigningIn"),
					class: normalizeClass(["flex-1"]),
					onClick: handleLocalSetup
				}, null, 8, ["label"]), [[_directive_motion]])])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/onboarding.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$4 = {
	class: "onboarding-step-container",
	"min-h-0": "",
	"w-full": "",
	flex: "",
	"flex-1": "",
	"flex-col": "",
	"overflow-hidden": ""
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/onboarding.vue
var onboarding_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "onboarding",
	props: { extraSteps: { default: () => [] } },
	emits: ["configured", "skipped"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const step = ref(0);
		const direction = ref("next");
		const pendingProviderConfig = ref(null);
		const { providers, allChatProvidersMetadata } = storeToRefs(useProvidersStore());
		const consciousnessStore = useConsciousnessStore();
		const { activeProvider } = storeToRefs(consciousnessStore);
		const popularProviders = computed(() => {
			const popular = [
				"openai",
				"azure-openai",
				"anthropic",
				"amazon-bedrock",
				"google-generative-ai",
				"groq",
				"nvidia",
				"openrouter-ai",
				"ollama",
				"deepseek",
				"player2",
				"openai-compatible"
			];
			return allChatProvidersMetadata.value.filter((provider) => popular.includes(provider.id)).sort((a, b) => popular.indexOf(a.id) - popular.indexOf(b.id));
		});
		const selectedProviderId = ref("");
		const selectedProvider = computed(() => {
			return allChatProvidersMetadata.value.find((p) => p.id === selectedProviderId.value) || null;
		});
		function selectProvider(provider) {
			selectedProviderId.value = provider.id;
		}
		const requestPreviousStep = () => {
			return navigatePrevious();
		};
		const requestNextStep = async (configData) => {
			pendingProviderConfig.value = configData ?? null;
			await navigateNext();
		};
		async function saveProviderConfiguration(data) {
			if (!selectedProvider.value) return;
			const config = {};
			if (data.apiKey) config.apiKey = data.apiKey.trim();
			if (data.baseUrl) config.baseUrl = data.baseUrl.trim();
			if (data.accountId) config.accountId = data.accountId.trim();
			if (data.customFields) {
				for (const [key, value] of Object.entries(data.customFields)) if (value) config[key] = value.trim();
			}
			providers.value[selectedProvider.value.id] = {
				...providers.value[selectedProvider.value.id],
				...config
			};
			activeProvider.value = selectedProvider.value.id;
			await nextTick();
			try {
				await consciousnessStore.loadModelsForProvider(selectedProvider.value.id);
			} catch (err) {
				console.error("[onboarding] Failed to load models for provider:", err);
			}
		}
		async function handleSave() {
			emit("configured");
		}
		const allSteps = computed(() => {
			return [
				{
					id: "welcome",
					component: step_welcome_default
				},
				{
					id: "provider-selection",
					component: step_provider_selection_default,
					props: () => ({
						selectedProviderId: selectedProviderId.value,
						popularProviders: popularProviders.value,
						onSelectProvider: selectProvider
					})
				},
				{
					id: "provider-configuration",
					component: step_provider_configuration_default,
					props: () => ({
						selectedProviderId: selectedProviderId.value,
						selectedProvider: selectedProvider.value
					}),
					beforeNext: async () => {
						if (!pendingProviderConfig.value) return false;
						await saveProviderConfiguration(pendingProviderConfig.value);
						pendingProviderConfig.value = null;
						return true;
					}
				},
				...props.extraSteps.map((step) => ({
					...step,
					props: () => ({ ...step.props?.() })
				})),
				{
					id: "model-selection",
					component: step_model_selection_default
				}
			];
		});
		const currentStep = computed(() => allSteps.value[step.value] ?? null);
		const isLastStep = computed(() => step.value === allSteps.value.length - 1);
		const currentStepProps = computed(() => currentStep.value?.props?.() ?? {});
		async function canPassGuard(guard) {
			if (!guard) return true;
			return await guard();
		}
		async function navigateNext() {
			if (!currentStep.value) return;
			if (!await canPassGuard(currentStep.value.beforeNext)) return;
			if (isLastStep.value) {
				await handleSave();
				return;
			}
			direction.value = "next";
			step.value++;
		}
		async function navigatePrevious() {
			if (!currentStep.value || step.value <= 0) return;
			if (!await canPassGuard(currentStep.value.beforePrev)) return;
			direction.value = "previous";
			step.value--;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$4, [createVNode(Transition, {
				name: direction.value === "next" ? "slide-next" : "slide-prev",
				mode: "out-in"
			}, {
				default: withCtx(() => [currentStep.value ? (openBlock(), createBlock(resolveDynamicComponent(currentStep.value.component), mergeProps({
					key: currentStep.value.id,
					class: "min-h-0 min-w-0 flex flex-1 flex-col overflow-hidden"
				}, currentStepProps.value, {
					"on-next": requestNextStep,
					"on-previous": requestPreviousStep
				}), null, 16)) : createCommentVNode("", true)]),
				_: 1
			}, 8, ["name"])]);
		};
	}
}), [["__scopeId", "data-v-979b79d4"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/step-analytics-notice.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$3 = {
	"h-full": "",
	flex: "",
	"flex-col": "",
	"gap-4": ""
};
var _hoisted_2$2 = {
	sticky: "",
	"top-0": "",
	"z-100": "",
	flex: "",
	"flex-shrink-0": "",
	"items-center": "",
	"gap-2": ""
};
var _hoisted_3$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex-1",
	"text-center",
	"text-xl",
	"text-neutral-800",
	"font-semibold",
	"md:text-left",
	"md:text-2xl",
	"dark:text-neutral-100"
]) };
var _hoisted_4$1 = {
	flex: "",
	"flex-1": "",
	"flex-col": "",
	"justify-center": "",
	"gap-4": ""
};
var _hoisted_5$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-3",
	"text-sm",
	"leading-relaxed",
	"md:text-base"
]) };
var _hoisted_6$1 = ["href"];
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/onboarding/step-analytics-notice.vue
var step_analytics_notice_default = /* @__PURE__ */ defineComponent({
	__name: "step-analytics-notice",
	props: {
		onNext: { type: Function },
		onPrevious: { type: Function }
	},
	setup(__props) {
		const props = __props;
		const { t } = useI18n();
		const { privacyPolicyUrl } = useAnalytics();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$3, [
				createBaseVNode("div", _hoisted_2$2, [
					createBaseVNode("button", {
						type: "button",
						class: normalizeClass(["outline-none", props.onPrevious ? "" : "invisible"]),
						onClick: _cache[0] || (_cache[0] = ($event) => props.onPrevious?.())
					}, [..._cache[1] || (_cache[1] = [createBaseVNode("div", { class: normalizeClass([
						"i-solar:alt-arrow-left-line-duotone",
						"h-5",
						"w-5"
					]) }, null, -1)])], 2),
					createBaseVNode("h2", _hoisted_3$1, toDisplayString(unref(t)("settings.analytics.notice.title")), 1),
					_cache[2] || (_cache[2] = createBaseVNode("div", {
						"h-5": "",
						"w-5": ""
					}, null, -1))
				]),
				createBaseVNode("div", _hoisted_4$1, [createVNode(unref(callout_default), {
					theme: "primary",
					label: unref(t)("settings.analytics.notice.title")
				}, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_5$1, [
						createBaseVNode("p", null, toDisplayString(unref(t)("settings.analytics.notice.description")), 1),
						createBaseVNode("p", null, [
							createTextVNode(toDisplayString(unref(t)("settings.analytics.notice.privacyPrefix")) + " ", 1),
							createBaseVNode("a", {
								href: unref(privacyPolicyUrl),
								target: "_blank",
								rel: "noopener noreferrer",
								class: normalizeClass(["underline", "decoration-dotted"])
							}, toDisplayString(unref(t)("settings.analytics.notice.privacyLink")), 9, _hoisted_6$1),
							_cache[3] || (_cache[3] = createTextVNode(". ", -1))
						]),
						createBaseVNode("p", null, toDisplayString(unref(t)("settings.analytics.notice.onboardingHint")), 1)
					])]),
					_: 1
				}, 8, ["label"])]),
				createVNode(unref(button_default), {
					variant: "primary",
					label: unref(t)("settings.dialogs.onboarding.next"),
					onClick: props.onNext
				}, null, 8, ["label", "onClick"])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/validation-details/provider-validation-details-dialog.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between",
	"gap-2",
	"mb-4"
]) };
var _hoisted_2$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-3"
]) };
var _hoisted_3 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"text-sm",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"gap-2"
]) };
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"font-medium",
	"text-neutral-900",
	"dark:text-neutral-100"
]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass([
	"mt-1",
	"text-xs",
	"text-neutral-600",
	"dark:text-neutral-300"
]) };
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between",
	"gap-2",
	"mb-4"
]) };
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass([
	"text-lg",
	"font-semibold",
	"text-neutral-900",
	"dark:text-neutral-100"
]) };
var _hoisted_9 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-3",
	"overflow-y-auto"
]) };
var _hoisted_10 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"text-sm",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"gap-2"
]) };
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"font-medium",
	"text-neutral-900",
	"dark:text-neutral-100"
]) };
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass([
	"mt-1",
	"text-xs",
	"text-neutral-600",
	"dark:text-neutral-300"
]) };
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/dialogs/validation-details/provider-validation-details-dialog.vue
var provider_validation_details_dialog_default = /* @__PURE__ */ defineComponent({
	__name: "provider-validation-details-dialog",
	props: /* @__PURE__ */ mergeModels({
		steps: {},
		stepId: {},
		title: { default: "Validation details" }
	}, {
		"modelValue": {
			type: Boolean,
			default: false,
			required: false
		},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const props = __props;
		const showDialog = useModel(__props, "modelValue");
		const { isDesktop } = useBreakpoints();
		const screenSafeArea = useScreenSafeArea();
		useResizeObserver(document.documentElement, () => screenSafeArea.update());
		onMounted(() => screenSafeArea.update());
		const failedSteps = computed(() => props.steps.filter((step) => step.status === "invalid"));
		const selectedSteps = computed(() => {
			if (!props.stepId) return failedSteps.value;
			return failedSteps.value.filter((step) => step.id === props.stepId);
		});
		return (_ctx, _cache) => {
			return unref(isDesktop) ? (openBlock(), createBlock(unref(DialogRoot_default), {
				key: 0,
				open: showDialog.value,
				"onUpdate:open": _cache[1] || (_cache[1] = (value) => showDialog.value = value)
			}, {
				default: withCtx(() => [createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(DialogOverlay_default), { class: normalizeClass([
						"fixed",
						"inset-0",
						"z-[9999]",
						"bg-black/50",
						"backdrop-blur-sm",
						"data-[state=closed]:animate-fadeOut",
						"data-[state=open]:animate-fadeIn"
					]) }), createVNode(unref(DialogContent_default), { class: normalizeClass([
						"fixed",
						"left-1/2",
						"top-1/2",
						"z-[9999]",
						"max-h-full",
						"max-w-2xl",
						"w-[92dvw]",
						"transform",
						"overflow-y-scroll",
						"rounded-2xl",
						"bg-white",
						"p-6",
						"shadow-xl",
						"outline-none",
						"backdrop-blur-md",
						"scrollbar-none",
						"-translate-x-1/2",
						"-translate-y-1/2",
						"data-[state=closed]:animate-contentHide",
						"data-[state=open]:animate-contentShow",
						"dark:bg-neutral-900"
					]) }, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_1$2, [createVNode(unref(DialogTitle_default), { class: normalizeClass([
							"text-lg",
							"font-semibold",
							"text-neutral-900",
							"dark:text-neutral-100"
						]) }, {
							default: withCtx(() => [createTextVNode(toDisplayString(props.title), 1)]),
							_: 1
						}), createVNode(unref(button_default), {
							size: "sm",
							variant: "secondary",
							onClick: _cache[0] || (_cache[0] = () => showDialog.value = false)
						}, {
							default: withCtx(() => [..._cache[4] || (_cache[4] = [createTextVNode(" Close ", -1)])]),
							_: 1
						})]), createBaseVNode("div", _hoisted_2$1, [selectedSteps.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_3, " No failed checks. ")) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(selectedSteps.value, (step) => {
							return openBlock(), createElementBlock("div", {
								key: step.id,
								class: normalizeClass([
									"rounded-lg",
									"bg-red-50",
									"p-3",
									"dark:border-red-800/40",
									"dark:bg-red-900/20"
								])
							}, [createBaseVNode("div", _hoisted_4, [_cache[5] || (_cache[5] = createBaseVNode("div", { class: normalizeClass([
								"i-solar:close-circle-line-duotone",
								"text-lg",
								"text-red-600",
								"dark:text-red-500"
							]) }, null, -1)), createBaseVNode("div", _hoisted_5, toDisplayString(step.label), 1)]), createBaseVNode("div", _hoisted_6, toDisplayString(step.reason || "Validation failed."), 1)]);
						}), 128))])]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"])) : (openBlock(), createBlock(unref(St), {
				key: 1,
				open: showDialog.value,
				"should-scale-background": "",
				"onUpdate:open": _cache[3] || (_cache[3] = (value) => showDialog.value = value)
			}, {
				default: withCtx(() => [createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(Bt), { class: normalizeClass(["fixed", "inset-0"]) }), createVNode(unref(Ct), {
						class: normalizeClass([
							"fixed",
							"bottom-0",
							"left-0",
							"right-0",
							"z-1000",
							"mt-20",
							"h-full",
							"max-h-[70%]",
							"flex",
							"flex-col",
							"rounded-t-2xl",
							"bg-neutral-50",
							"px-4",
							"pt-4",
							"outline-none",
							"backdrop-blur-md",
							"dark:bg-neutral-900/95"
						]),
						style: normalizeStyle({ paddingBottom: `${Math.max(Number.parseFloat(unref(screenSafeArea).bottom.value.replace("px", "")), 24)}px` })
					}, {
						default: withCtx(() => [
							createVNode(unref(Nt)),
							createBaseVNode("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, toDisplayString(props.title), 1), createVNode(unref(button_default), {
								size: "sm",
								variant: "secondary",
								onClick: _cache[2] || (_cache[2] = () => showDialog.value = false)
							}, {
								default: withCtx(() => [..._cache[6] || (_cache[6] = [createTextVNode(" Close ", -1)])]),
								_: 1
							})]),
							createBaseVNode("div", _hoisted_9, [selectedSteps.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_10, " No failed checks. ")) : createCommentVNode("", true), (openBlock(true), createElementBlock(Fragment, null, renderList(selectedSteps.value, (step) => {
								return openBlock(), createElementBlock("div", {
									key: step.id,
									class: normalizeClass([
										"rounded-lg",
										"bg-red-50",
										"p-3",
										"dark:border-red-800/40",
										"dark:bg-red-900/20"
									])
								}, [createBaseVNode("div", _hoisted_11, [_cache[7] || (_cache[7] = createBaseVNode("div", { class: normalizeClass([
									"i-solar:close-circle-line-duotone",
									"text-lg",
									"text-red-600",
									"dark:text-red-500"
								]) }, null, -1)), createBaseVNode("div", _hoisted_12, toDisplayString(step.label), 1)]), createBaseVNode("div", _hoisted_13, toDisplayString(step.reason || "Validation failed."), 1)]);
							}), 128))])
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
//#region ../../node_modules/.pnpm/embla-carousel-reactive-uti_4edf822acf24884fe76ee59c81a41919/node_modules/embla-carousel-reactive-utils/esm/embla-carousel-reactive-utils.esm.js
function isObject$1(subject) {
	return Object.prototype.toString.call(subject) === "[object Object]";
}
function isRecord(subject) {
	return isObject$1(subject) || Array.isArray(subject);
}
function areOptionsEqual(optionsA, optionsB) {
	const optionsAKeys = Object.keys(optionsA);
	const optionsBKeys = Object.keys(optionsB);
	if (optionsAKeys.length !== optionsBKeys.length) return false;
	if (JSON.stringify(Object.keys(optionsA.breakpoints || {})) !== JSON.stringify(Object.keys(optionsB.breakpoints || {}))) return false;
	return optionsAKeys.every((key) => {
		const valueA = optionsA[key];
		const valueB = optionsB[key];
		if (typeof valueA === "function") return `${valueA}` === `${valueB}`;
		if (!isRecord(valueA) || !isRecord(valueB)) return valueA === valueB;
		return areOptionsEqual(valueA, valueB);
	});
}
function sortAndMapPluginToOptions(plugins) {
	return plugins.concat().sort((a, b) => a.name > b.name ? 1 : -1).map((plugin) => plugin.options);
}
function arePluginsEqual(pluginsA, pluginsB) {
	if (pluginsA.length !== pluginsB.length) return false;
	const optionsA = sortAndMapPluginToOptions(pluginsA);
	const optionsB = sortAndMapPluginToOptions(pluginsB);
	return optionsA.every((optionA, index) => {
		const optionB = optionsB[index];
		return areOptionsEqual(optionA, optionB);
	});
}
//#endregion
//#region ../../node_modules/.pnpm/embla-carousel@9.0.0-rc02/node_modules/embla-carousel/esm/embla-carousel.esm.js
function mapStoreToNumber(callback) {
	return (input) => {
		return callback(isNumber(input) ? input : input.get());
	};
}
function getSsrHandler(pluginList) {
	return pluginList.find(({ name }) => name === "ssr");
}
function isNumber(subject) {
	return typeof subject === "number";
}
function isString(subject) {
	return typeof subject === "string";
}
function isObject(subject) {
	return Object.prototype.toString.call(subject) === "[object Object]";
}
function mathAbs(input) {
	return Math.abs(input);
}
function mathSign(input) {
	return Math.sign(input);
}
function deltaAbs(inputB, inputA) {
	return mathAbs(inputB - inputA);
}
function factorAbs(inputB, inputA) {
	if (inputB === 0 || inputA === 0) return 0;
	if (mathAbs(inputB) <= mathAbs(inputA)) return 0;
	return mathAbs(deltaAbs(mathAbs(inputB), mathAbs(inputA)) / inputB);
}
function roundToTwoDecimals(input) {
	return Math.round(input * 100) / 100;
}
function arrayKeys(array) {
	return objectKeys(array).map(Number);
}
function arrayLast(array) {
	return array[arrayLastIndex(array)];
}
function arrayLastIndex(array) {
	return Math.max(0, array.length - 1);
}
function arrayIsLastIndex(array, index) {
	return index === arrayLastIndex(array);
}
function arrayFromRange(end, start = 0) {
	return Array.from(Array(end - start + 1), (_, index) => start + index);
}
function objectKeys(object) {
	return Object.keys(object);
}
function objectsMergeDeep(objectA, objectB) {
	return [objectA, objectB].reduce((mergedObjects, currentObject) => {
		objectKeys(currentObject).forEach((key) => {
			const valueA = mergedObjects[key];
			const valueB = currentObject[key];
			mergedObjects[key] = isObject(valueA) && isObject(valueB) ? objectsMergeDeep(valueA, valueB) : valueB;
		});
		return mergedObjects;
	}, {});
}
function isMouseEvent(evt, ownerWindow) {
	return typeof ownerWindow.MouseEvent !== "undefined" && evt instanceof ownerWindow.MouseEvent;
}
function Alignment(align, viewSize) {
	const predefined = {
		start,
		center,
		end
	};
	function start() {
		return 0;
	}
	function center(input) {
		return end(input) / 2;
	}
	function end(input) {
		return viewSize - input;
	}
	function measure(input, index) {
		if (isString(align)) return predefined[align](input);
		return align(viewSize, input, index);
	}
	return { measure };
}
function EventStore() {
	let listeners = [];
	function add(node, type, handler, options = { passive: true }) {
		let removeListener;
		if ("addEventListener" in node) {
			node.addEventListener(type, handler, options);
			removeListener = () => node.removeEventListener(type, handler, options);
		} else {
			const legacyMediaQueryList = node;
			legacyMediaQueryList.addListener(handler);
			removeListener = () => legacyMediaQueryList.removeListener(handler);
		}
		listeners.push(removeListener);
		return self;
	}
	function clear() {
		listeners = listeners.filter((remove) => remove());
	}
	const self = {
		add,
		clear
	};
	return self;
}
function Animations(update, render) {
	const documentVisibleHandler = EventStore();
	const fixedTimeStep = 1e3 / 60;
	let windowInstance;
	let lastTimeStamp = null;
	let accumulatedTime = 0;
	let animationId = 0;
	function init(ownerWindow) {
		const ownerDocument = ownerWindow.document;
		windowInstance = ownerWindow;
		documentVisibleHandler.add(ownerDocument, "visibilitychange", () => {
			if (ownerDocument.hidden) reset();
		});
	}
	function destroy() {
		stop();
		documentVisibleHandler.clear();
	}
	function animate(timeStamp) {
		if (!animationId) return;
		if (!lastTimeStamp) {
			lastTimeStamp = timeStamp;
			update();
			update();
		}
		const timeElapsed = timeStamp - lastTimeStamp;
		lastTimeStamp = timeStamp;
		accumulatedTime += timeElapsed;
		while (accumulatedTime >= fixedTimeStep) {
			update();
			accumulatedTime -= fixedTimeStep;
		}
		render(accumulatedTime / fixedTimeStep);
		if (animationId) animationId = windowInstance.requestAnimationFrame(animate);
	}
	function start() {
		if (animationId) return;
		animationId = windowInstance.requestAnimationFrame(animate);
	}
	function stop() {
		if (!animationId) return;
		windowInstance.cancelAnimationFrame(animationId);
		lastTimeStamp = null;
		accumulatedTime = 0;
		animationId = 0;
	}
	function reset() {
		lastTimeStamp = null;
		accumulatedTime = 0;
	}
	return {
		init,
		destroy,
		start,
		stop,
		update,
		render
	};
}
function Axis(axis, contentDirection) {
	const isRightToLeft = contentDirection === "rtl";
	const isVertical = axis === "y";
	const scroll = isVertical ? "y" : "x";
	const cross = isVertical ? "x" : "y";
	const sign = !isVertical && isRightToLeft ? -1 : 1;
	const startEdge = getStartEdge();
	const endEdge = getEndEdge();
	const nativeScroll = isVertical ? "scrollTop" : "scrollLeft";
	function getSize(nodeRect) {
		const { height, width } = nodeRect;
		return isVertical ? height : width;
	}
	function getStartEdge() {
		if (isVertical) return "top";
		return isRightToLeft ? "right" : "left";
	}
	function getEndEdge() {
		if (isVertical) return "bottom";
		return isRightToLeft ? "left" : "right";
	}
	function direction(input) {
		return input * sign;
	}
	return {
		scroll,
		cross,
		startEdge,
		endEdge,
		nativeScroll,
		getSize,
		direction: mapStoreToNumber(direction)
	};
}
function Limit(min = 0, max = 0) {
	const length = mathAbs(min - max);
	function pastMinBound(input) {
		return input < min;
	}
	function pastMaxBound(input) {
		return input > max;
	}
	function pastAnyBound(input) {
		return pastMinBound(input) || pastMaxBound(input);
	}
	function clamp(input) {
		if (!pastAnyBound(input)) return input;
		return pastMinBound(input) ? min : max;
	}
	function removeOffset(input) {
		if (!length) return input;
		return input - length * Math.ceil((input - max) / length);
	}
	return {
		length,
		max,
		min,
		clamp: mapStoreToNumber(clamp),
		pastAnyBound: mapStoreToNumber(pastAnyBound),
		pastMaxBound: mapStoreToNumber(pastMaxBound),
		pastMinBound: mapStoreToNumber(pastMinBound),
		removeOffset: mapStoreToNumber(removeOffset)
	};
}
function Counter(max, start, loop) {
	const { clamp } = Limit(0, max);
	const loopEnd = max + 1;
	let counter = normalize(start);
	function normalize(input) {
		return !loop ? clamp(input) : mathAbs((loopEnd + input) % loopEnd);
	}
	function get() {
		return counter;
	}
	function set(input) {
		counter = normalize(input);
		return self;
	}
	function add(input) {
		return clone().set(get() + input);
	}
	function clone() {
		return Counter(max, get(), loop);
	}
	const self = {
		get,
		set,
		add,
		clone
	};
	return self;
}
function DragHandler(active, axis, rootNode, target, dragTracker, location, animation, scrollTo, scrollBody, scrollTarget, indexCurrent, eventHandler, percentOfView, dragFree, dragThreshold, skipSnaps, baseFriction) {
	const { cross: crossAxis, direction } = axis;
	const focusNodes = [
		"INPUT",
		"SELECT",
		"TEXTAREA"
	];
	const nonPassiveEvent = { passive: false };
	const initEvents = EventStore();
	const mouseEvents = EventStore();
	const goToNextThreshold = Limit(50, 225).clamp(percentOfView.measure(20));
	const snapForceBoost = {
		mouse: 300,
		touch: 400
	};
	const freeForceBoost = {
		mouse: 500,
		touch: 600
	};
	const baseDuration = dragFree ? 43 : 25;
	let documentInstance;
	let windowInstance;
	let isMoving = false;
	let startScroll = 0;
	let startCross = 0;
	let runTouchEvents = false;
	let pointerIsDown = false;
	let preventScroll = false;
	let preventClick = false;
	let isMouse = false;
	function init(ownerWindow) {
		if (!active) return;
		documentInstance = ownerWindow.document;
		windowInstance = ownerWindow;
		dragTracker.init(ownerWindow);
		const node = rootNode;
		initEvents.add(node, "dragstart", (evt) => evt.preventDefault(), nonPassiveEvent).add(node, "touchmove", (e) => runTouchEvents && move(e), nonPassiveEvent).add(node, "touchend", (e) => runTouchEvents && up(e)).add(node, "touchstart", down).add(node, "mousedown", down).add(node, "touchcancel", up).add(node, "contextmenu", up).add(node, "click", click, true);
	}
	function destroy() {
		initEvents.clear();
		mouseEvents.clear();
		runTouchEvents = false;
	}
	function addMouseEvents() {
		const node = isMouse ? documentInstance : rootNode;
		mouseEvents.add(node, "mousemove", move, nonPassiveEvent).add(node, "mouseup", up);
	}
	function isFocusNode(node) {
		const nodeName = node.nodeName || "";
		return focusNodes.includes(nodeName);
	}
	function forceBoost() {
		return (dragFree ? freeForceBoost : snapForceBoost)[isMouse ? "mouse" : "touch"];
	}
	function indexChanged() {
		return scrollTarget.byDistance(0, false).index !== indexCurrent.get();
	}
	function baseForce(force) {
		return scrollTarget.byDistance(force, !dragFree).distance;
	}
	function allowedForce(force) {
		const next = indexCurrent.add(mathSign(force) * -1);
		if (dragFree || mathAbs(force) < goToNextThreshold) return baseForce(force);
		if (skipSnaps && indexChanged()) return baseForce(force) * .5;
		return scrollTarget.byIndex(next.get(), 0).distance;
	}
	function down(evt) {
		if (!eventHandler.createEvent("pointerdown", evt).emit()) return;
		const isMouseEvt = isMouseEvent(evt, windowInstance);
		const isNotLeftButton = isMouseEvt && evt.button !== 0;
		isMouse = isMouseEvt;
		preventClick = dragFree && isMouseEvt && !evt.buttons && isMoving;
		isMoving = deltaAbs(target.get(), location.get()) >= 2;
		if (isNotLeftButton) return;
		if (isFocusNode(evt.target)) return;
		pointerIsDown = true;
		dragTracker.pointerDown(evt);
		scrollBody.useFriction(0).useDuration(0);
		target.set(location);
		startScroll = dragTracker.readPoint(evt);
		startCross = dragTracker.readPoint(evt, crossAxis);
		addMouseEvents();
		runTouchEvents = true;
	}
	function move(evt) {
		if (!eventHandler.createEvent("pointermove", evt).emit()) return up(evt);
		if (!isMouseEvent(evt, windowInstance) && evt.touches.length >= 2) return up(evt);
		const lastScroll = dragTracker.readPoint(evt);
		const lastCross = dragTracker.readPoint(evt, crossAxis);
		const diffScroll = deltaAbs(lastScroll, startScroll);
		const diffCross = deltaAbs(lastCross, startCross);
		if (!preventScroll && !isMouse) {
			if (!evt.cancelable) return up(evt);
			preventScroll = diffScroll > diffCross;
			if (!preventScroll) return up(evt);
		}
		const diff = dragTracker.pointerMove(evt);
		if (diffScroll > dragThreshold) preventClick = true;
		scrollBody.useFriction(.3).useDuration(.75);
		animation.start();
		target.add(direction(diff));
		if (evt.cancelable) evt.preventDefault();
	}
	function up(evt) {
		const event = eventHandler.createEvent("pointerup", evt);
		const rawForce = dragTracker.pointerUp(evt) * forceBoost();
		const force = allowedForce(direction(rawForce));
		const forceFactor = factorAbs(rawForce, force);
		const duration = baseDuration - 10 * forceFactor;
		const friction = baseFriction + forceFactor / 50;
		preventScroll = false;
		pointerIsDown = false;
		runTouchEvents = false;
		isMouse = false;
		mouseEvents.clear();
		scrollBody.useDuration(duration).useFriction(friction);
		scrollTo.distance(force, !dragFree);
		event.emit();
	}
	function click(evt) {
		if (preventClick) {
			evt.stopPropagation();
			evt.preventDefault();
			preventClick = false;
		}
	}
	function pointerDown() {
		return pointerIsDown;
	}
	return {
		init,
		destroy,
		pointerDown
	};
}
function DragTracker(axis) {
	const logInterval = 170;
	let windowInstance;
	let startEvent;
	let lastEvent;
	function init(ownerWindow) {
		windowInstance = ownerWindow;
	}
	function readTime(evt) {
		return evt.timeStamp;
	}
	function readPoint(evt, evtAxis) {
		const coord = `client${(evtAxis || axis.scroll) === "x" ? "X" : "Y"}`;
		return (isMouseEvent(evt, windowInstance) ? evt : evt.touches[0])[coord];
	}
	function pointerDown(evt) {
		startEvent = evt;
		lastEvent = evt;
		return readPoint(evt);
	}
	function pointerMove(evt) {
		const diff = readPoint(evt) - readPoint(lastEvent);
		const expired = readTime(evt) - readTime(startEvent) > logInterval;
		lastEvent = evt;
		if (expired) startEvent = evt;
		return diff;
	}
	function pointerUp(evt) {
		if (!startEvent || !lastEvent) return 0;
		const diffDrag = readPoint(lastEvent) - readPoint(startEvent);
		const diffTime = readTime(evt) - readTime(startEvent);
		const expired = readTime(evt) - readTime(lastEvent) > logInterval;
		const force = diffDrag / diffTime;
		return diffTime && !expired && mathAbs(force) > .1 ? force : 0;
	}
	return {
		init,
		pointerDown,
		pointerMove,
		pointerUp,
		readPoint
	};
}
function PercentOfView(viewSize) {
	function measure(input) {
		return viewSize * (input / 100);
	}
	return { measure };
}
function ResizeHandler(active, container, eventHandler, slides, axis, nodeHandler) {
	const observeNodes = [container, ...slides];
	let resizeObserver;
	let containerSize;
	let slideSizes = [];
	let destroyed = false;
	function readSize(node) {
		return axis.getSize(nodeHandler.getRect(node));
	}
	function init(ownerWindow) {
		if (!active) return;
		containerSize = readSize(container);
		slideSizes = slides.map(readSize);
		resizeObserver = new ownerWindow.ResizeObserver(onResize);
		ownerWindow.requestAnimationFrame(() => {
			observeNodes.forEach((node) => resizeObserver.observe(node));
		});
	}
	function destroy() {
		destroyed = true;
		if (resizeObserver) resizeObserver.disconnect();
	}
	function onResize(entries) {
		const event = eventHandler.createEvent("resize", entries);
		if (!event.emit()) return;
		for (const entry of entries) {
			if (destroyed) return;
			const isContainer = entry.target === container;
			const slideIndex = slides.indexOf(entry.target);
			const lastSize = isContainer ? containerSize : slideSizes[slideIndex];
			if (mathAbs(readSize(isContainer ? container : slides[slideIndex]) - lastSize) >= .5) {
				event.api.reInit();
				break;
			}
		}
	}
	return {
		init,
		destroy
	};
}
function ScrollAnimator() {
	function update(engine) {
		const { dragHandler, scrollBody, scrollBounds, options: { loop } } = engine;
		if (!loop) scrollBounds.constrain(dragHandler.pointerDown());
		scrollBody.seek();
	}
	function render(engine, alpha) {
		const { scrollBody, translate, location, offsetLocation, previousLocation, scrollLooper, slideLooper, dragHandler, animation, eventHandler, scrollBounds, options: { loop } } = engine;
		const isIdle = scrollBody.settled();
		const isWithinBounds = !scrollBounds.shouldConstrain();
		const isPointerDown = dragHandler.pointerDown();
		const isIdleAndCanSettle = isIdle && (loop || isWithinBounds);
		const isScrolling = !isIdleAndCanSettle;
		const isDragging = isScrolling && isPointerDown;
		const isSettled = isIdleAndCanSettle && !isPointerDown;
		if (isSettled) animation.stop();
		const interpolatedLocation = location.get() * alpha + previousLocation.get() * (1 - alpha);
		offsetLocation.set(interpolatedLocation);
		if (loop) {
			scrollLooper.loop(scrollBody.direction());
			slideLooper.loop();
		}
		translate.to(offsetLocation);
		if (isSettled) eventHandler.createEvent("settle", null).emit();
		if (isScrolling) eventHandler.createEvent("scroll", { isDragging }).emit();
	}
	return {
		update,
		render
	};
}
function ScrollBody(location, offsetLocation, previousLocation, target, baseDuration, baseFriction) {
	let scrollVelocity = 0;
	let scrollDirection = 0;
	let scrollDuration = baseDuration;
	let scrollFriction = baseFriction;
	let rawLocation = location.get();
	let rawLocationPrevious = 0;
	function seek() {
		const displacement = target.minus(location);
		const isInstant = !scrollDuration;
		let scrollDistance = 0;
		if (isInstant) {
			scrollVelocity = 0;
			previousLocation.set(target);
			location.set(target);
			scrollDistance = displacement;
		} else {
			previousLocation.set(location);
			scrollVelocity += displacement / scrollDuration;
			scrollVelocity *= scrollFriction;
			rawLocation += scrollVelocity;
			location.add(scrollVelocity);
			scrollDistance = rawLocation - rawLocationPrevious;
		}
		scrollDirection = mathSign(scrollDistance);
		rawLocationPrevious = rawLocation;
		return self;
	}
	function settled() {
		return mathAbs(target.minus(offsetLocation)) < .001;
	}
	function duration() {
		return scrollDuration;
	}
	function direction() {
		return scrollDirection;
	}
	function velocity() {
		return scrollVelocity;
	}
	function useBaseDuration() {
		return useDuration(baseDuration);
	}
	function useBaseFriction() {
		return useFriction(baseFriction);
	}
	function useDuration(input) {
		scrollDuration = input;
		return self;
	}
	function useFriction(input) {
		scrollFriction = input;
		return self;
	}
	const self = {
		direction,
		duration,
		velocity,
		seek,
		settled,
		useBaseFriction,
		useBaseDuration,
		useFriction,
		useDuration
	};
	return self;
}
function ScrollBounds(limit, location, target, scrollBody, percentOfView) {
	const { pastAnyBound, pastMinBound, clamp } = limit;
	const pullBackThreshold = percentOfView.measure(10);
	const edgeOffsetTolerance = percentOfView.measure(50);
	const frictionLimit = Limit(.1, .99);
	let disabled = false;
	function shouldConstrain() {
		if (disabled) return false;
		if (!pastAnyBound(target)) return false;
		if (!pastAnyBound(location)) return false;
		return true;
	}
	function constrain(pointerDown) {
		if (!shouldConstrain()) return;
		const diffToEdge = mathAbs(limit[pastMinBound(location) ? "min" : "max"] - location.get());
		const displacement = target.minus(location);
		const friction = frictionLimit.clamp(diffToEdge / edgeOffsetTolerance);
		target.subtract(displacement * friction);
		if (!pointerDown && mathAbs(displacement) < pullBackThreshold) {
			target.set(clamp(target));
			scrollBody.useDuration(25).useBaseFriction();
		}
	}
	function toggleActive(active) {
		disabled = !active;
	}
	return {
		shouldConstrain,
		constrain,
		toggleActive
	};
}
function ScrollContain(viewSize, contentSize, snapsAligned, containScroll, pixelTolerance) {
	const scrollBounds = Limit(-contentSize + viewSize, 0);
	const snapsBounded = getSnapsBounded();
	const scrollContainLimit = getScrollContainLimit();
	const snapsContained = getSnapsContained();
	function usePixelTolerance(bound, snap) {
		return pixelTolerance ? deltaAbs(bound, snap) <= 1 : false;
	}
	function getScrollContainLimit() {
		const startSnap = snapsBounded[0];
		const endSnap = arrayLast(snapsBounded);
		return Limit(snapsBounded.lastIndexOf(startSnap), snapsBounded.indexOf(endSnap) + 1);
	}
	function getSnapsBounded() {
		return snapsAligned.map((snapAligned, index) => {
			const { min, max } = scrollBounds;
			const snap = scrollBounds.clamp(snapAligned);
			const isFirst = !index;
			const isLast = arrayIsLastIndex(snapsAligned, index);
			if (isFirst) return max;
			if (isLast) return min;
			if (usePixelTolerance(min, snap)) return min;
			if (usePixelTolerance(max, snap)) return max;
			return snap;
		}).map((scrollBound) => parseFloat(scrollBound.toFixed(3)));
	}
	function getSnapsContained() {
		if (contentSize <= viewSize + pixelTolerance) return [scrollBounds.max];
		if (containScroll === "keepSnaps") return snapsBounded;
		const { min, max } = scrollContainLimit;
		return snapsBounded.slice(min, max);
	}
	return {
		snapsContained,
		scrollContainLimit
	};
}
function ScrollLimit(contentSize, scrollSnaps, loop) {
	const max = scrollSnaps[0];
	return { limit: Limit(loop ? max - contentSize : arrayLast(scrollSnaps), max) };
}
function ScrollLooper(contentSize, limit, location, loopEntities) {
	const jointSafety = .1;
	const { pastMinBound, pastMaxBound } = Limit(limit.min + jointSafety, limit.max + jointSafety);
	function shouldLoop(direction) {
		if (direction === 1) return pastMaxBound(location);
		if (direction === -1) return pastMinBound(location);
		return false;
	}
	function loop(direction) {
		if (!shouldLoop(direction)) return;
		const loopDistance = contentSize * (direction * -1);
		loopEntities.forEach((loopEntity) => loopEntity.add(loopDistance));
	}
	return { loop };
}
function ScrollProgress(limit) {
	const { max, length } = limit;
	function get(input) {
		const currentLocation = input - max;
		return length ? currentLocation / -length : 0;
	}
	return { get: mapStoreToNumber(get) };
}
function ScrollSnaps(axis, alignment, containerRect, slideRects, slidesToScroll) {
	const { startEdge, endEdge } = axis;
	const { groupSlides } = slidesToScroll;
	const alignments = measureSizes().map(alignment.measure);
	const snaps = measureUnaligned();
	const snapsAligned = measureAligned();
	function measureSizes() {
		return groupSlides(slideRects).map((rects) => arrayLast(rects)[endEdge] - rects[0][startEdge]).map(mathAbs);
	}
	function measureUnaligned() {
		return slideRects.map((rect) => containerRect[startEdge] - rect[startEdge]).map((snap) => -mathAbs(snap));
	}
	function measureAligned() {
		return groupSlides(snaps).map((g) => g[0]).map((snap, index) => snap + alignments[index]);
	}
	return {
		snaps,
		snapsAligned
	};
}
function ScrollSnapList(containSnaps, containScroll, scrollSnaps, scrollContainLimit, slidesToScroll, slideIndexes, scrollProgress) {
	const { groupSlides } = slidesToScroll;
	const { min, max } = scrollContainLimit;
	const slidesBySnap = getSlidesBySnap();
	const snapBySlide = getSnapsBySlide();
	const progressBySnap = scrollSnaps.map(scrollProgress.get);
	const length = scrollSnaps.length;
	function getSlidesBySnap() {
		const groupedSlideIndexes = groupSlides(slideIndexes);
		const doNotContain = !containSnaps || containScroll === "keepSnaps";
		if (scrollSnaps.length === 1) return [slideIndexes];
		if (doNotContain) return groupedSlideIndexes;
		return groupedSlideIndexes.slice(min, max).map((group, index, groups) => {
			const isFirst = !index;
			const isLast = arrayIsLastIndex(groups, index);
			if (isFirst) return arrayFromRange(arrayLast(group));
			if (isLast) return arrayFromRange(arrayLastIndex(slideIndexes), group[0]);
			return group;
		});
	}
	function getSnapsBySlide() {
		const snapBySlide = {};
		slidesBySnap.forEach((slideGroup, snapIndex) => {
			slideGroup.forEach((slideIndex) => {
				snapBySlide[slideIndex] = snapIndex;
			});
		});
		return snapBySlide;
	}
	return {
		slidesBySnap,
		snapBySlide,
		progressBySnap,
		length
	};
}
function ScrollTarget(loop, scrollSnaps, contentSize, limit, targetVector) {
	const { pastAnyBound, removeOffset, clamp } = limit;
	function minDistance(distances) {
		return distances.sort((a, b) => mathAbs(a) - mathAbs(b))[0];
	}
	function getClosestSnap(target) {
		const distance = loop ? removeOffset(target) : clamp(target);
		const { index } = scrollSnaps.reduce((result, snap, snapIndex) => {
			const displacementAbs = mathAbs(shortcut(snap - distance, 0));
			if (displacementAbs >= result.smallestDisplacement) return result;
			return {
				smallestDisplacement: displacementAbs,
				index: snapIndex
			};
		}, {
			smallestDisplacement: Infinity,
			index: 0
		});
		return {
			index,
			distance
		};
	}
	function shortcut(target, direction) {
		if (!loop) return target;
		const targets = [
			target,
			target + contentSize,
			target - contentSize
		];
		if (!direction) return minDistance(targets);
		const validTargets = targets.filter((t) => mathSign(t) === direction);
		if (validTargets.length) return minDistance(validTargets);
		return arrayLast(targets) - contentSize;
	}
	function byIndex(index, direction) {
		return {
			index,
			distance: shortcut(scrollSnaps[index] - targetVector.get(), direction)
		};
	}
	function byDistance(distance, snapToClosest) {
		const target = targetVector.plus(distance);
		const { index, distance: targetSnapDistance } = getClosestSnap(target);
		const isPastAnyBound = !loop && pastAnyBound(target);
		if (!snapToClosest || isPastAnyBound) return {
			index,
			distance
		};
		return {
			index,
			distance: distance + shortcut(scrollSnaps[index] - targetSnapDistance, 0)
		};
	}
	return {
		byDistance,
		byIndex,
		shortcut
	};
}
function ScrollTo(animation, indexCurrent, indexPrevious, scrollBody, scrollTarget, targetVector, eventHandler) {
	function scrollTo(target) {
		const { index: targetSnap, distance: targetDisplacement } = target;
		const sourceSnap = indexCurrent.get();
		const hasIndexChanged = targetSnap !== sourceSnap;
		if (targetDisplacement) {
			targetVector.add(targetDisplacement);
			if (scrollBody.duration()) animation.start();
			else {
				animation.update();
				animation.render(1);
				animation.update();
			}
		}
		if (hasIndexChanged) {
			indexPrevious.set(sourceSnap);
			indexCurrent.set(targetSnap);
			eventHandler.createEvent("select", {
				targetSnap,
				sourceSnap
			}).emit();
		}
	}
	function distance(input, snapToClosest) {
		scrollTo(scrollTarget.byDistance(input, snapToClosest));
	}
	function index(input, direction) {
		const targetIndex = indexCurrent.clone().set(input).get();
		scrollTo(scrollTarget.byIndex(targetIndex, getDirection(direction)));
	}
	function getDirection(direction) {
		if (!direction) return 0;
		if (isNumber(direction)) return direction;
		return direction === "forward" ? -1 : 1;
	}
	return {
		distance,
		index
	};
}
function SlideFocus(axis, active, root, slides, scrollSnapList, scrollTo, scrollBody, eventStore, eventHandler) {
	const focusListenerOptions = {
		passive: true,
		capture: true
	};
	let lastTabPressTime = 0;
	function init(ownerWindow) {
		if (!active) return;
		eventStore.add(ownerWindow.document, "keydown", onKeyDown, false);
		slides.forEach((slide, slideIndex) => {
			eventStore.add(slide, "focus", (evt) => onFocus(evt, slideIndex), focusListenerOptions);
		});
	}
	function onFocus(evt, slideIndex) {
		if ((/* @__PURE__ */ new Date()).getTime() - lastTabPressTime > 10) return;
		if (!eventHandler.createEvent("slidefocus", evt).emit()) return;
		root[axis.nativeScroll] = 0;
		const snapIndex = scrollSnapList.snapBySlide[slideIndex];
		if (!isNumber(snapIndex)) return;
		scrollBody.useDuration(0);
		scrollTo.index(snapIndex, 0);
	}
	function onKeyDown(event) {
		if (event.code === "Tab") lastTabPressTime = (/* @__PURE__ */ new Date()).getTime();
	}
	return { init };
}
function NumberStore(initialValue) {
	let value = initialValue || 0;
	function get() {
		return value;
	}
	function set(input) {
		value = input;
	}
	function add(input) {
		value += input;
	}
	function subtract(input) {
		add(-input);
	}
	function plus(input) {
		return value + input;
	}
	function minus(input) {
		return plus(-input);
	}
	return {
		get,
		set: mapStoreToNumber(set),
		add: mapStoreToNumber(add),
		subtract: mapStoreToNumber(subtract),
		plus: mapStoreToNumber(plus),
		minus: mapStoreToNumber(minus)
	};
}
function SlideLooper(viewSize, contentSize, slideSizes, slideSizesWithGaps, snaps, scrollSnaps, location, slideTranslates) {
	const roundingSafety = .5;
	const ascItems = arrayKeys(slideSizesWithGaps);
	const descItems = arrayKeys(slideSizesWithGaps).reverse();
	const loopPoints = startPoints().concat(endPoints());
	function getRemainingGapAfterSlides(indexes, from) {
		return indexes.reduce((remainingGap, index) => {
			return remainingGap - slideSizesWithGaps[index];
		}, from);
	}
	function getSlidesThatFitGap(indexes, gap) {
		return indexes.reduce((slidesThatFit, index) => {
			return getRemainingGapAfterSlides(slidesThatFit, gap) > 0 ? [...slidesThatFit, index] : slidesThatFit;
		}, []);
	}
	function getSlideBounds(offset) {
		return snaps.map((snap, index) => ({
			start: snap - slideSizes[index] + roundingSafety + offset,
			end: snap + viewSize - roundingSafety + offset
		}));
	}
	function getLoopPoints(indexes, offset, isEndEdge) {
		const slideBounds = getSlideBounds(offset);
		return indexes.map((index) => {
			const initial = isEndEdge ? 0 : -contentSize;
			const altered = isEndEdge ? contentSize : 0;
			const boundEdge = isEndEdge ? "end" : "start";
			const loopPoint = slideBounds[index][boundEdge];
			return {
				index,
				loopPoint,
				slideLocation: NumberStore(-1),
				translate: slideTranslates[index],
				target: () => location.get() > loopPoint ? initial : altered
			};
		});
	}
	function startPoints() {
		const gap = scrollSnaps[0];
		return getLoopPoints(getSlidesThatFitGap(descItems, gap), contentSize, false);
	}
	function endPoints() {
		return getLoopPoints(getSlidesThatFitGap(ascItems, viewSize - scrollSnaps[0] - 1), -contentSize, true);
	}
	function canLoop() {
		return loopPoints.every(({ index }) => {
			return getRemainingGapAfterSlides(ascItems.filter((i) => i !== index), viewSize) <= .1;
		});
	}
	function loop() {
		loopPoints.forEach((loopPoint) => {
			const { target, translate, slideLocation } = loopPoint;
			const shiftLocation = target();
			if (shiftLocation === slideLocation.get()) return;
			translate.to(shiftLocation);
			slideLocation.set(shiftLocation);
		});
	}
	return {
		canLoop,
		loop,
		loopPoints
	};
}
function SlidesHandler(active, container, eventHandler) {
	let mutationObserver;
	let destroyed = false;
	function init(ownerWindow) {
		if (!active) return;
		mutationObserver = new ownerWindow.MutationObserver(onSlidesChange);
		mutationObserver.observe(container, { childList: true });
	}
	function destroy() {
		if (mutationObserver) mutationObserver.disconnect();
		destroyed = true;
	}
	function onSlidesChange(mutations) {
		const event = eventHandler.createEvent("slideschanged", mutations);
		if (!event.emit()) return;
		for (const mutation of mutations) {
			if (destroyed) return;
			if (mutation.type === "childList") {
				event.api.reInit();
				break;
			}
		}
	}
	return {
		init,
		destroy
	};
}
function SlidesInView(container, slides, eventHandler, threshold, rootMargin) {
	const slidesInView = /* @__PURE__ */ new Set();
	let intersectionObserver;
	let destroyed = false;
	function init(ownerWindow) {
		intersectionObserver = new ownerWindow.IntersectionObserver(onIntersection, {
			root: container.parentElement,
			threshold,
			rootMargin
		});
		slides.forEach((slide) => intersectionObserver.observe(slide));
	}
	function destroy() {
		if (intersectionObserver) intersectionObserver.disconnect();
		destroyed = true;
	}
	function onIntersection(entries) {
		const slidesEnterView = [];
		const slidesLeftView = [];
		for (const entry of entries) {
			if (destroyed) return;
			const index = slides.indexOf(entry.target);
			if (entry.isIntersecting) {
				slidesInView.add(index);
				slidesEnterView.push(index);
			} else {
				slidesInView.delete(index);
				slidesLeftView.push(index);
			}
		}
		eventHandler.createEvent("slidesinview", {
			slidesInView: get(),
			slidesLeftView,
			slidesEnterView
		}).emit();
	}
	function get() {
		return [...slidesInView];
	}
	return {
		init,
		destroy,
		get
	};
}
function SlideSizes(axis, containerRect, slideRects, slides, readEdgeGap, nodeHandler) {
	const { ownerWindow } = nodeHandler;
	const { getSize, startEdge, endEdge } = axis;
	const withEdgeGap = slideRects[0] && readEdgeGap && ownerWindow;
	const startGap = getStartGap();
	const endGap = getEndGap();
	const slideSizes = slideRects.map(getSize);
	const slideSizesWithGaps = getSlideSizesWithGaps();
	function getStartGap() {
		if (!withEdgeGap) return 0;
		const slideRect = slideRects[0];
		return mathAbs(containerRect[startEdge] - slideRect[startEdge]);
	}
	function getEndGap() {
		if (!withEdgeGap) return 0;
		const style = ownerWindow.getComputedStyle(arrayLast(slides));
		return parseFloat(style.getPropertyValue(`margin-${endEdge}`));
	}
	function getSlideSizesWithGaps() {
		return slideRects.map((rect, index, rects) => {
			const isFirst = !index;
			const isLast = arrayIsLastIndex(rects, index);
			if (isFirst) return slideSizes[index] + startGap;
			if (isLast) return slideSizes[index] + endGap;
			return rects[index + 1][startEdge] - rect[startEdge];
		}).map(mathAbs);
	}
	return {
		slideSizes,
		slideSizesWithGaps,
		startGap,
		endGap
	};
}
function SlidesToScroll(axis, viewSize, slidesToScroll, loop, containerRect, slideRects, startGap, endGap, pixelTolerance) {
	const { startEdge, endEdge, direction } = axis;
	const groupByNumber = isNumber(slidesToScroll);
	function byNumber(array, groupSize) {
		return arrayKeys(array).filter((i) => i % groupSize === 0).map((i) => array.slice(i, i + groupSize));
	}
	function bySize(array) {
		if (!array.length) return [];
		return arrayKeys(array).reduce((groups, rectB, index) => {
			const rectA = arrayLast(groups) || 0;
			const isFirst = rectA === 0;
			const isLast = rectB === arrayLastIndex(array);
			const edgeA = containerRect[startEdge] - slideRects[rectA][startEdge];
			const edgeB = containerRect[startEdge] - slideRects[rectB][endEdge];
			const gapA = !loop && isFirst ? direction(startGap) : 0;
			const chunkSize = mathAbs(edgeB - (!loop && isLast ? direction(endGap) : 0) - (edgeA + gapA));
			if (index && chunkSize > viewSize + pixelTolerance) groups.push(rectB);
			if (isLast) groups.push(array.length);
			return groups;
		}, []).map((currentSize, index, groups) => {
			const previousSize = Math.max(groups[index - 1] || 0);
			return array.slice(previousSize, currentSize);
		});
	}
	function groupSlides(array) {
		return groupByNumber ? byNumber(array, slidesToScroll) : bySize(array);
	}
	return { groupSlides };
}
function Translate(axis, node) {
	const getTranslate = axis.scroll === "x" ? x : y;
	const nodeStyle = node.style;
	let previousTarget;
	let disabled = false;
	function x(input) {
		return `translate3d(${input}px,0px,0px)`;
	}
	function y(input) {
		return `translate3d(0px,${input}px,0px)`;
	}
	function to(input) {
		if (disabled) return;
		const newTarget = roundToTwoDecimals(axis.direction(input));
		if (newTarget === previousTarget) return;
		nodeStyle.transform = getTranslate(newTarget);
		previousTarget = newTarget;
	}
	function toggleActive(active) {
		disabled = !active;
	}
	function clear() {
		nodeStyle.transform = "";
		if (!node.getAttribute("style")) node.removeAttribute("style");
	}
	return {
		clear,
		to: mapStoreToNumber(to),
		toggleActive
	};
}
function Engine(root, container, slides, options, nodeHandler, eventHandler, rects, isSsr) {
	const { align, axis: scrollAxis, direction, startSnap, loop, duration, dragFree, dragThreshold, inViewThreshold, inViewMargin, slidesToScroll: groupSlides, skipSnaps, containScroll, draggable, resize, slideChanges, focus } = options;
	const pixelTolerance = isSsr ? 0 : 2;
	const axis = Axis(scrollAxis, direction);
	const { containerRect, slideRects } = rects;
	const viewSize = axis.getSize(containerRect);
	const percentOfView = PercentOfView(viewSize);
	const alignment = Alignment(align, viewSize);
	const containSnaps = !loop && !!containScroll;
	const { slideSizes, slideSizesWithGaps, startGap, endGap } = SlideSizes(axis, containerRect, slideRects, slides, loop || !!containScroll, nodeHandler);
	const slidesToScroll = SlidesToScroll(axis, viewSize, groupSlides, loop, containerRect, slideRects, startGap, endGap, pixelTolerance);
	const { snaps, snapsAligned } = ScrollSnaps(axis, alignment, containerRect, slideRects, slidesToScroll);
	const contentSize = -arrayLast(snaps) + arrayLast(slideSizesWithGaps);
	const { snapsContained, scrollContainLimit } = ScrollContain(viewSize, contentSize, snapsAligned, containScroll, pixelTolerance);
	const scrollSnaps = containSnaps ? snapsContained : snapsAligned;
	const { limit } = ScrollLimit(contentSize, scrollSnaps, loop);
	const indexCurrent = Counter(arrayLastIndex(scrollSnaps), startSnap, loop);
	const indexPrevious = indexCurrent.clone();
	const slideIndexes = arrayKeys(slides);
	const scrollAnimator = ScrollAnimator();
	const animation = Animations(() => scrollAnimator.update(engine), (alpha) => scrollAnimator.render(engine, alpha));
	const friction = .68;
	const startLocation = scrollSnaps[indexCurrent.get()];
	const location = NumberStore(startLocation);
	const previousLocation = NumberStore(startLocation);
	const offsetLocation = NumberStore(startLocation);
	const target = NumberStore(startLocation);
	const translate = Translate(axis, container);
	const slideTranslates = slides.map((slide) => Translate(axis, slide));
	const scrollProgress = ScrollProgress(limit);
	const scrollBody = ScrollBody(location, offsetLocation, previousLocation, target, duration, friction);
	const scrollSnapList = ScrollSnapList(containSnaps, containScroll, scrollSnaps, scrollContainLimit, slidesToScroll, slideIndexes, scrollProgress);
	const slideLooper = SlideLooper(viewSize, contentSize, slideSizes, slideSizesWithGaps, snaps, scrollSnaps, offsetLocation, slideTranslates);
	const scrollTarget = ScrollTarget(loop, scrollSnaps, contentSize, limit, target);
	const scrollTo = ScrollTo(animation, indexCurrent, indexPrevious, scrollBody, scrollTarget, target, eventHandler);
	const eventStore = EventStore();
	const slidesInView = SlidesInView(container, slides, eventHandler, inViewThreshold, inViewMargin);
	const slideFocus = SlideFocus(axis, focus, root, slides, scrollSnapList, scrollTo, scrollBody, eventStore, eventHandler);
	const engine = {
		eventHandler,
		containerRect,
		contentSize,
		slideRects,
		nodeHandler,
		animation,
		slideSizes,
		isSsr,
		axis,
		dragHandler: DragHandler(draggable, axis, root, target, DragTracker(axis), location, animation, scrollTo, scrollBody, scrollTarget, indexCurrent, eventHandler, percentOfView, dragFree, dragThreshold, skipSnaps, friction),
		eventStore,
		percentOfView,
		indexCurrent,
		indexPrevious,
		limit,
		location,
		offsetLocation,
		previousLocation,
		options,
		resizeHandler: ResizeHandler(resize, container, eventHandler, slides, axis, nodeHandler),
		scrollBody,
		scrollBounds: ScrollBounds(limit, offsetLocation, target, scrollBody, percentOfView),
		scrollLooper: ScrollLooper(contentSize, limit, offsetLocation, [
			location,
			offsetLocation,
			previousLocation,
			target
		]),
		scrollProgress,
		scrollSnaps,
		scrollTarget,
		scrollTo,
		slideLooper,
		slideFocus,
		slidesHandler: SlidesHandler(slideChanges, container, eventHandler),
		slidesInView,
		slideIndexes,
		slidesToScroll,
		slideTranslates,
		scrollSnapList,
		translate,
		target
	};
	return engine;
}
function EventHandler() {
	let eventStore = {};
	let api;
	function init(emblaApi) {
		api = emblaApi;
	}
	function getStore(type) {
		return eventStore[type] || [];
	}
	function setStore(type, update) {
		eventStore = Object.assign(Object.assign({}, eventStore), { [type]: update(getStore(type)) });
		return self;
	}
	function createEventModel(type, detail) {
		return {
			api,
			type,
			detail
		};
	}
	function createEvent(type, detail) {
		return {
			api,
			emit: () => emit(type, detail)
		};
	}
	function emit(type, detail) {
		const event = createEventModel(type, detail);
		return getStore(type).every((handler) => handler(api, event) !== false);
	}
	function on(type, callback) {
		setStore(type, (handlers) => {
			return handlers.includes(callback) ? handlers : [...handlers, callback];
		});
		return self;
	}
	function off(type, callback) {
		setStore(type, (handlers) => {
			return handlers.filter((handler) => handler !== callback);
		});
		return self;
	}
	function clear() {
		eventStore = {};
	}
	const self = {
		init,
		clear,
		createEvent,
		on,
		off
	};
	return self;
}
var defaultOptions = {
	align: "center",
	axis: "x",
	container: null,
	slides: null,
	containScroll: "trimSnaps",
	direction: "ltr",
	slidesToScroll: 1,
	inViewThreshold: 0,
	inViewMargin: "0px",
	breakpoints: {},
	dragFree: false,
	dragThreshold: 10,
	loop: false,
	skipSnaps: false,
	duration: 25,
	startSnap: 0,
	active: true,
	draggable: true,
	resize: true,
	focus: true,
	slideChanges: true
};
function NodeHandler(root) {
	const ownerDocument = root ? root.ownerDocument : null;
	const ownerWindow = ownerDocument ? ownerDocument.defaultView : null;
	let rects;
	function getRect(node) {
		const { offsetTop: top, offsetLeft: left, offsetWidth, offsetHeight } = node;
		return {
			top,
			right: left + offsetWidth,
			bottom: top + offsetHeight,
			left,
			width: offsetWidth,
			height: offsetHeight
		};
	}
	function getRects(container, slides, fromCache) {
		if (fromCache && rects) return rects;
		const containerStyle = root ? container.style : { transform: "" };
		const previousTransform = containerStyle.transform;
		containerStyle.transform = "none";
		const containerRect = getRect(container);
		const slideRects = slides.map(getRect);
		containerStyle.transform = previousTransform;
		rects = {
			containerRect,
			slideRects
		};
		return rects;
	}
	function getNodes(options) {
		if (!root) return {
			root: {},
			container: {},
			slides: []
		};
		const { container: userContainer, slides: userSlides } = options;
		const container = (isString(userContainer) ? root.querySelector(userContainer) : userContainer) || root.children[0];
		const slideNodes = isString(userSlides) ? container.querySelectorAll(userSlides) : userSlides;
		return {
			root,
			container,
			slides: Array.from(slideNodes || container.children)
		};
	}
	return {
		ownerDocument,
		ownerWindow,
		getNodes,
		getRect,
		getRects
	};
}
function OptionsHandler() {
	let windowInstance;
	function init(ownerWindow) {
		if (ownerWindow) windowInstance = ownerWindow;
	}
	function mergeOptions(optionsA, optionsB) {
		return objectsMergeDeep(optionsA, optionsB || {});
	}
	function optionsAtMedia(options) {
		if (!windowInstance) return options;
		const optionsAtMedia = options.breakpoints || {};
		return mergeOptions(options, objectKeys(optionsAtMedia).filter((media) => windowInstance.matchMedia(media).matches).map((media) => optionsAtMedia[media]).reduce((mediaOptions, mediaOption) => mergeOptions(mediaOptions, mediaOption), {}));
	}
	function optionsMediaQueries(optionsList) {
		if (!windowInstance) return [];
		return optionsList.map((options) => objectKeys(options.breakpoints || {})).reduce((mediaQueries, mediaQuery) => mediaQueries.concat(mediaQuery), []).map(windowInstance.matchMedia);
	}
	return {
		init,
		mergeOptions,
		optionsAtMedia,
		optionsMediaQueries
	};
}
function PluginsHandler(optionsHandler) {
	let activePlugins = [];
	function init(emblaApi, plugins) {
		activePlugins = plugins;
		return plugins.reduce((pluginList, plugin) => {
			plugin.init(emblaApi, optionsHandler);
			return Object.assign(Object.assign({}, pluginList), { [plugin.name]: plugin });
		}, {});
	}
	function destroy() {
		activePlugins = activePlugins.filter((plugin) => plugin.destroy());
	}
	return {
		init,
		destroy
	};
}
function EmblaCarousel(userRoot, userOptions, userPlugins) {
	const isSsr = !userRoot;
	const optionsHandler = OptionsHandler();
	const pluginsHandler = PluginsHandler(optionsHandler);
	const mediaHandlers = EventStore();
	const eventHandler = EventHandler();
	const { mergeOptions, optionsAtMedia, optionsMediaQueries } = optionsHandler;
	const { on, off, createEvent } = eventHandler;
	const reInit = reActivate;
	let destroyed = false;
	let engine;
	let nodeHandler;
	let optionsBase = mergeOptions(defaultOptions, EmblaCarousel.globalOptions);
	let options = mergeOptions(optionsBase);
	let pluginList = [];
	let pluginApis = {};
	let root;
	let container;
	let slides;
	function cloneEngine(userOptions) {
		return createEngine(mergeOptions(options, userOptions), container, slides, true);
	}
	function createEngine(options, container, slides, useCachedRects) {
		const rects = nodeHandler.getRects(container, slides, useCachedRects);
		const engine = Engine(root, container, slides, options, nodeHandler, eventHandler, rects, isSsr);
		if (options.loop && !engine.slideLooper.canLoop()) return cloneEngine({ loop: false });
		return engine;
	}
	function activate(withOptions, withPlugins) {
		if (destroyed) return;
		nodeHandler = NodeHandler(userRoot);
		const { ownerWindow } = nodeHandler;
		optionsHandler.init(ownerWindow);
		optionsBase = mergeOptions(optionsBase, withOptions);
		options = optionsAtMedia(optionsBase);
		pluginList = withPlugins || pluginList;
		let engineOptions = options;
		let nodes = nodeHandler.getNodes(options);
		const ssrHandler = getSsrHandler(pluginList);
		if (isSsr && ssrHandler) {
			ssrHandler.setup(createEngine, mergeOptions, optionsBase);
			engineOptions = mergeOptions(engineOptions, { direction: "ltr" });
			nodes = ssrHandler.getNodes();
		}
		root = nodes.root;
		container = nodes.container;
		slides = nodes.slides;
		engine = createEngine(engineOptions, container, slides);
		optionsMediaQueries([optionsBase, ...pluginList.map(({ options }) => options)]).forEach((query) => mediaHandlers.add(query, "change", reActivate));
		if (!options.active) return;
		if (!isSsr && ownerWindow) {
			engine.translate.to(engine.location);
			if (engine.options.loop) engine.slideLooper.loop();
			engine.animation.init(ownerWindow);
			engine.resizeHandler.init(ownerWindow);
			engine.slidesInView.init(ownerWindow);
			engine.slidesHandler.init(ownerWindow);
			engine.slideFocus.init(ownerWindow);
			engine.eventHandler.init(self);
			if (container.offsetParent && slides.length) engine.dragHandler.init(ownerWindow);
		}
		pluginApis = pluginsHandler.init(self, pluginList);
	}
	function reActivate(withOptions, withPlugins) {
		const event = eventHandler.createEvent("reinit", null);
		const startSnap = selectedSnap();
		deActivate();
		activate(mergeOptions({ startSnap }, withOptions), withPlugins);
		event.emit();
	}
	function deActivate() {
		engine.dragHandler.destroy();
		engine.resizeHandler.destroy();
		engine.slidesHandler.destroy();
		engine.slidesInView.destroy();
		engine.animation.destroy();
		pluginsHandler.destroy();
		engine.eventStore.clear();
		mediaHandlers.clear();
		engine.translate.clear();
		engine.slideTranslates.forEach((translate) => translate.clear());
	}
	function destroy() {
		if (destroyed) return;
		if (isSsr) return;
		const event = eventHandler.createEvent("destroy", null);
		destroyed = true;
		mediaHandlers.clear();
		deActivate();
		event.emit();
		eventHandler.clear();
	}
	function goTo(index, instant, direction) {
		if (destroyed) return;
		if (isSsr) return;
		if (!options.active) return;
		engine.scrollBody.useBaseFriction().useDuration(instant === true ? 0 : options.duration);
		engine.scrollTo.index(index, direction);
	}
	function goToNext(instant) {
		goTo(snapIndex(1), instant, -1);
	}
	function goToPrev(instant) {
		goTo(snapIndex(-1), instant, 1);
	}
	function canGoToNext() {
		return snapIndex(1) !== selectedSnap();
	}
	function canGoToPrev() {
		return snapIndex(-1) !== selectedSnap();
	}
	function scrollProgress() {
		return engine.scrollProgress.get(engine.offsetLocation);
	}
	function snapIndex(offset) {
		return engine.indexCurrent.add(offset).get();
	}
	function snapList() {
		return engine.scrollSnapList.progressBySnap;
	}
	function selectedSnap() {
		return snapIndex(0);
	}
	function previousSnap() {
		return engine.indexPrevious.get();
	}
	function slidesInView() {
		return engine.slidesInView.get();
	}
	function plugins() {
		return pluginApis;
	}
	function internalEngine() {
		return engine;
	}
	function rootNode() {
		return root;
	}
	function containerNode() {
		return container;
	}
	function slideNodes() {
		return slides;
	}
	const self = {
		canGoToNext,
		canGoToPrev,
		cloneEngine,
		containerNode,
		createEvent,
		internalEngine,
		destroy,
		on,
		off,
		plugins,
		previousSnap,
		reInit,
		rootNode,
		goToNext,
		goToPrev,
		scrollProgress,
		goTo,
		selectedSnap,
		slideNodes,
		slidesInView,
		snapIndex,
		snapList
	};
	activate(userOptions || {}, userPlugins || []);
	return self;
}
EmblaCarousel.globalOptions = void 0;
//#endregion
//#region ../../node_modules/.pnpm/embla-carousel-vue@9.0.0-rc02_vue@3.5.32_typescript@5.9.3_/node_modules/embla-carousel-vue/esm/embla-carousel-vue.esm.js
function useEmblaCarousel(options = {}, plugins = []) {
	EmblaCarousel.globalOptions = useEmblaCarousel.globalOptions;
	const isRefOptions = isRef(options);
	const isRefPlugins = isRef(plugins);
	let storedOptions = isRefOptions ? options.value : options;
	let storedPlugins = isRefPlugins ? plugins.value : plugins;
	const serverApi = EmblaCarousel(null, storedOptions, storedPlugins);
	const clientApi = shallowRef();
	const rootNode = shallowRef();
	function reInit() {
		if (!clientApi.value) return;
		clientApi.value.reInit(storedOptions, storedPlugins);
	}
	watch(() => rootNode.value, (node) => {
		if (clientApi.value) {
			clientApi.value.destroy();
			clientApi.value = void 0;
		}
		if (node) {
			EmblaCarousel.globalOptions = useEmblaCarousel.globalOptions;
			clientApi.value = EmblaCarousel(node, storedOptions, storedPlugins);
		}
	}, { immediate: true });
	onBeforeUnmount(() => {
		if (clientApi.value) clientApi.value.destroy();
	});
	if (isRefOptions) watch(options, (newOptions) => {
		if (areOptionsEqual(storedOptions, newOptions)) return;
		storedOptions = newOptions;
		reInit();
	});
	if (isRefPlugins) watch(plugins, (newPlugins) => {
		if (arePluginsEqual(storedPlugins, newPlugins)) return;
		storedPlugins = newPlugins;
		reInit();
	});
	return [
		rootNode,
		clientApi,
		serverApi
	];
}
useEmblaCarousel.globalOptions = void 0;
//#endregion
//#region ../../packages/stage-ui/src/assets/factorio-simple.png
var factorio_simple_default = "" + new URL("factorio-simple-D4WnFgHt.png", import.meta.url).href;
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/hologram/promo-banner.ts
var promoBannerVisuals = [
	{
		key: "signin",
		image: onboarding_default$1,
		action: { type: "login" },
		accentClass: "from-fuchsia-500/30 via-rose-400/18 to-transparent",
		fallbackIcon: "i-solar:stars-line-duotone",
		fallbackIconClass: "text-amber-100",
		fallbackClass: "from-fuchsia-300/25 via-rose-300/14 to-violet-400/20"
	},
	{
		key: "build",
		image: factorio_simple_default,
		action: {
			type: "route",
			to: "/settings/modules/consciousness"
		},
		accentClass: "from-cyan-500/30 via-sky-400/18 to-transparent",
		fallbackIcon: "i-solar:box-bold-duotone",
		fallbackIconClass: "text-cyan-100",
		fallbackClass: "from-cyan-300/25 via-sky-300/14 to-blue-400/20"
	},
	{
		key: "spring",
		image: "",
		action: {
			type: "route",
			to: "/settings/flux"
		},
		accentClass: "from-amber-400/30 via-orange-300/18 to-transparent",
		fallbackIcon: "i-solar:gift-bold-duotone",
		fallbackIconClass: "text-white/88",
		fallbackClass: "from-amber-300/25 via-rose-300/14 to-fuchsia-400/20"
	},
	{
		key: "coupon",
		image: "",
		action: {
			type: "route",
			to: "/settings/flux"
		},
		accentClass: "from-emerald-400/28 via-teal-300/16 to-transparent",
		fallbackIcon: "i-solar:ticket-sale-bold-duotone",
		fallbackIconClass: "text-emerald-100",
		fallbackClass: "from-emerald-300/24 via-cyan-300/12 to-teal-400/18"
	},
	{
		key: "home",
		image: "",
		action: {
			type: "route",
			to: "/settings/scene"
		},
		accentClass: "from-sky-400/28 via-indigo-300/14 to-transparent",
		fallbackIcon: "i-solar:home-angle-bold-duotone",
		fallbackIconClass: "text-sky-100",
		fallbackClass: "from-sky-300/25 via-indigo-300/14 to-violet-400/18"
	}
];
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/hologram/use-promo-banner-layout.ts
var cjkLocalePrefixes = [
	"zh",
	"ja",
	"ko"
];
function usePromoBannerLayout(locale) {
	const isCjkLocale = computed(() => cjkLocalePrefixes.some((prefix) => locale.value.startsWith(prefix)));
	const titleClass = computed(() => isCjkLocale.value ? "text-[28px] leading-none font-700" : "font-sans text-[22px] leading-tight font-600 tracking-normal");
	const descriptionClass = computed(() => isCjkLocale.value ? "max-w-58 text-[13px] leading-5" : "max-w-60 font-sans text-[12px] leading-4.5 font-500");
	const metaClass = computed(() => isCjkLocale.value ? "text-[11px]" : "font-sans text-[11px] font-500");
	return {
		buttonClass: computed(() => isCjkLocale.value ? "text-xs font-700" : "font-sans text-[12px] font-600 tracking-normal"),
		descriptionClass,
		isCjkLocale,
		metaClass,
		titleClass,
		watermarkClass: computed(() => isCjkLocale.value ? "text-5xl font-600" : "font-sans text-[44px] font-500 tracking-[0.08em]")
	};
}
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/hologram/holo-coupon.vue
var holo_coupon_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "holo-coupon",
	setup(__props) {
		useRouter();
		const { locale, t } = useI18n();
		useAuthStore();
		ref(false);
		function translateBannerItem(key) {
			const prefix = `stage.promo-banner.items.${key}`;
			return {
				watermark: t(`${prefix}.watermark`),
				title: t(`${prefix}.title`),
				eventName: t(`${prefix}.eventName`),
				date: t(`${prefix}.date`),
				reward: t(`${prefix}.reward`),
				cta: t(`${prefix}.cta`)
			};
		}
		const items = computed(() => promoBannerVisuals.map((item) => ({
			...item,
			...translateBannerItem(item.key)
		})));
		const currentIndex = ref(0);
		let autoplayTimer;
		const [_emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
		function stopAutoplay() {
			if (autoplayTimer !== void 0) {
				clearInterval(autoplayTimer);
				autoplayTimer = void 0;
			}
		}
		function startAutoplay() {
			stopAutoplay();
			autoplayTimer = setInterval(() => {
				emblaApi.value?.goToNext();
			}, 5e3);
		}
		watch(emblaApi, (api, _, onCleanup) => {
			if (!api) return;
			const syncIndex = () => {
				currentIndex.value = api.selectedSnap();
			};
			syncIndex();
			api.on("select", syncIndex);
			const rootNode = api.rootNode();
			rootNode.addEventListener("mouseenter", stopAutoplay);
			rootNode.addEventListener("mouseleave", startAutoplay);
			startAutoplay();
			onCleanup(() => {
				api.off?.("select", syncIndex);
				rootNode.removeEventListener("mouseenter", stopAutoplay);
				rootNode.removeEventListener("mouseleave", startAutoplay);
				stopAutoplay();
			});
		}, { immediate: true });
		computed(() => items.value[currentIndex.value] ?? items.value[0]);
		const { buttonClass, descriptionClass, metaClass, titleClass, watermarkClass } = usePromoBannerLayout(locale);
		onBeforeUnmount(() => {
			stopAutoplay();
		});
		return (_ctx, _cache) => {
			return createCommentVNode("", true);
		};
	}
}), [["__scopeId", "data-v-b34a572b"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/bar.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = {
	class: "w-full flex cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-sm outline-none transition-all duration-250 ease-in-out",
	bg: "neutral-50 dark:neutral-800",
	hover: "bg-neutral-200 dark:bg-neutral-700"
};
var _hoisted_2 = {
	key: 0,
	text: "sm neutral-500"
};
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/bar.vue
var bar_default = /* @__PURE__ */ defineComponent({
	__name: "bar",
	props: {
		text: {},
		description: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("label", _hoisted_1$1, [createBaseVNode("div", null, [createTextVNode(toDisplayString(_ctx.$t(__props.text)) + " ", 1), __props.description ? (openBlock(), createElementBlock("div", _hoisted_2, toDisplayString(_ctx.$t(__props.description)), 1)) : createCommentVNode("", true)]), renderSlot(_ctx.$slots, "default")]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/button-bar.vue
var button_bar_default = /* @__PURE__ */ defineComponent({
	__name: "button-bar",
	props: {
		text: {},
		icon: {},
		description: {}
	},
	emits: ["click"],
	setup(__props, { emit: __emit }) {
		const emits = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createBlock(bar_default, {
				text: __props.text,
				description: __props.description
			}, {
				default: withCtx(() => [createVNode(unref(button_default), { onClick: _cache[0] || (_cache[0] = ($event) => emits("click")) }, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				})]),
				_: 3
			}, 8, ["text", "description"]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/check-bar.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = ["aria-checked"];
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/settings/check-bar.vue
var check_bar_default = /* @__PURE__ */ defineComponent({
	__name: "check-bar",
	props: /* @__PURE__ */ mergeModels({
		text: {},
		iconOn: {},
		iconOff: {},
		description: {}
	}, {
		"modelValue": { type: Boolean },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const model = useModel(__props, "modelValue");
		return (_ctx, _cache) => {
			return openBlock(), createBlock(bar_default, {
				text: __props.text,
				description: __props.description
			}, {
				default: withCtx(() => [withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value = $event),
					"aria-checked": model.value,
					type: "checkbox",
					hidden: ""
				}, null, 8, _hoisted_1), [[vModelCheckbox, model.value]]), createVNode(Transition, {
					name: "slide-away",
					mode: "out-in"
				}, {
					default: withCtx(() => [model.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(__props.iconOn),
						transition: "all ease-in-out duration-250"
					}, null, 2)) : (openBlock(), createElementBlock("div", {
						key: 1,
						class: normalizeClass(__props.iconOff),
						transition: "all ease-in-out duration-250"
					}, null, 2))]),
					_: 1
				})]),
				_: 1
			}, 8, ["text", "description"]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/toasters/constants.ts
var ToasterRootInjectionKey = Symbol("ToasterRoot");
//#endregion
//#region ../../packages/stage-ui/src/components/scenarios/toasters/toaster-root.vue
var toaster_root_default = /* @__PURE__ */ defineComponent({
	__name: "toaster-root",
	emits: ["close"],
	setup(__props, { emit: __emit }) {
		const emits = __emit;
		provide(ToasterRootInjectionKey, { close: (id) => emits("close", id) });
		return (_ctx, _cache) => {
			return renderSlot(_ctx.$slots, "default");
		};
	}
});
//#endregion
export { level_meter_default as $, createToolResultError as A, error_container_default as B, bug_report_dialog_default as C, JournalPreviewModal_default as D, settings_default as E, MessagingDiscord_default as F, icon_item_default as G, radio_card_simple_default as H, GamingMinecraft_default as I, threshold_meter_default as J, markdown_renderer_default as K, GamingFactorio_default as L, createTimeline as M, cursor_floating_default as N, useJournalPreviewStore as O, X_default as P, llmInferenceEndToken as Q, wip_default as R, provider_account_id_input_default as S, hearing_config_dialog_default as T, radio_card_many_select_default as U, voice_card_many_select_default as V, icon_status_item_default as W, processing_meter_default as X, test_dummy_marker_default as Y, time_series_chart_default as Z, provider_settings_container_default as _, factorio_simple_default as a, provider_api_key_input_default as b, onboarding_default as c, speech_provider_settings_default as d, audio_spectrum_visualizer_default as et, speech_playground_default as f, provider_settings_layout_default as g, provider_validation_alerts_default as h, holo_coupon_default as i, normalizeToolResultText as j, history_default as k, transcription_provider_settings_default as l, speech_playground_openai_compatible_default as m, check_bar_default as n, useAudioAnalyzer as nt, provider_validation_details_dialog_default as o, t as p, purify as q, button_bar_default as r, getSchemaDefault as rt, step_analytics_notice_default as s, toaster_root_default as t, useAudioRecorder as tt, transcription_playground_default as u, provider_basic_settings_default as v, createBugReportPageContext as w, provider_advanced_settings_default as x, provider_base_url_input_default as y, profile_switcher_popover_default as z };
