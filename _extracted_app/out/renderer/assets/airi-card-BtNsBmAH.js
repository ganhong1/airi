import { i as __toESM, t as __commonJSMin } from "./chunk-CZjH_9Fs.js";
import { A as defineComponent, B as nextTick, C as createCommentVNode, D as createTextVNode, Et as toRaw, It as toDisplayString, M as guardReactiveProps, Nt as normalizeClass, O as createVNode, Pt as normalizeProps, Q as resolveDirective, R as mergeModels, S as createBlock, St as ref, W as onMounted, X as renderSlot, Y as renderList, _t as isRef, b as computed, dt as withDirectives, h as Fragment, jt as unref, ot as watch, p as withModifiers, q as openBlock, rt as useModel, u as vModelText, ut as withCtx, w as createElementBlock, x as createBaseVNode, z as mergeProps } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { o as useRoute, s as useRouter } from "./vue-router-CDAOT5pG.js";
import { p as REPLICATE_IMAGEGEN_PRESETS } from "./src-BZC-xhvt.js";
import { C as field_input_default, O as combobox_select_default, at as useForwardPropsEmits, k as checkbox_default, mt as createContext, p as field_values_default, s as button_default, st as useForwardExpose, ut as useEmitAsProps, v as select_default, y as field_range_default, z as Teleport_default } from "./src-B9AWYGn3.js";
import { a as DialogRoot_default, i as DialogContent_default, n as DialogPortal_default, r as DialogOverlay_default, t as DialogTitle_default } from "./DialogTitle-wcu4825U.js";
import { t as DialogClose_default } from "./DialogClose-BoBwgI9n.js";
import { t as DialogDescription_default } from "./DialogDescription-hBD0wbdz.js";
import { N as cursor_floating_default, q as purify } from "./components-BbB614h0.js";
import { t as input_file_card_default } from "./input-file-card-C3kBmwhd.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { r as useDisplayModelsStore, t as useSettingsStageModel } from "./stage-model-lhrpAROA.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { i as useConsciousnessStore, n as useSpeechStore, t as useAiriCardStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { n as useArtistryStore } from "./artistry-D_ZvS45w.js";
import { t as useBackgroundStore } from "./background-D1k-jTSd.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/AlertDialog/AlertDialogAction.js
var AlertDialogAction_default = /* @__PURE__ */ defineComponent({
	__name: "AlertDialogAction",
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
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DialogClose_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/AlertDialog/AlertDialogContent.js
var [injectAlertDialogContentContext, provideAlertDialogContentContext] = /* @__PURE__ */ createContext("AlertDialogContent");
var AlertDialogContent_default = /* @__PURE__ */ defineComponent({
	__name: "AlertDialogContent",
	props: {
		forceMount: {
			type: Boolean,
			required: false
		},
		disableOutsidePointerEvents: {
			type: Boolean,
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
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emitsAsProps = useEmitAsProps(__emit);
		useForwardExpose();
		const cancelElement = ref();
		provideAlertDialogContentContext({ onCancelElementChange: (el) => {
			cancelElement.value = el;
		} });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DialogContent_default), mergeProps({
				...props,
				...unref(emitsAsProps)
			}, {
				role: "alertdialog",
				onPointerDownOutside: _cache[0] || (_cache[0] = withModifiers(() => {}, ["prevent"])),
				onInteractOutside: _cache[1] || (_cache[1] = withModifiers(() => {}, ["prevent"])),
				onOpenAutoFocus: _cache[2] || (_cache[2] = () => {
					nextTick(() => {
						cancelElement.value?.focus({ preventScroll: true });
					});
				})
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/AlertDialog/AlertDialogCancel.js
var AlertDialogCancel_default = /* @__PURE__ */ defineComponent({
	__name: "AlertDialogCancel",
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
		const contentContext = injectAlertDialogContentContext();
		const { forwardRef, currentElement } = useForwardExpose();
		onMounted(() => {
			contentContext.onCancelElementChange(currentElement.value);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DialogClose_default), mergeProps(props, { ref: unref(forwardRef) }), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/AlertDialog/AlertDialogDescription.js
var AlertDialogDescription_default = /* @__PURE__ */ defineComponent({
	__name: "AlertDialogDescription",
	props: {
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "p"
		}
	},
	setup(__props) {
		const props = __props;
		useForwardExpose();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DialogDescription_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/AlertDialog/AlertDialogOverlay.js
var AlertDialogOverlay_default = /* @__PURE__ */ defineComponent({
	__name: "AlertDialogOverlay",
	props: {
		forceMount: {
			type: Boolean,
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
	setup(__props) {
		const props = __props;
		useForwardExpose();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DialogOverlay_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/AlertDialog/AlertDialogPortal.js
var AlertDialogPortal_default = /* @__PURE__ */ defineComponent({
	__name: "AlertDialogPortal",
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
			return openBlock(), createBlock(unref(Teleport_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/AlertDialog/AlertDialogRoot.js
var AlertDialogRoot_default = /* @__PURE__ */ defineComponent({
	__name: "AlertDialogRoot",
	props: {
		open: {
			type: Boolean,
			required: false
		},
		defaultOpen: {
			type: Boolean,
			required: false
		}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const forwarded = useForwardPropsEmits(__props, __emit);
		useForwardExpose();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DialogRoot_default), mergeProps(unref(forwarded), { modal: true }), {
				default: withCtx((slotProps) => [renderSlot(_ctx.$slots, "default", normalizeProps(guardReactiveProps(slotProps)))]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/AlertDialog/AlertDialogTitle.js
var AlertDialogTitle_default = /* @__PURE__ */ defineComponent({
	__name: "AlertDialogTitle",
	props: {
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "h2"
		}
	},
	setup(__props) {
		const props = __props;
		useForwardExpose();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DialogTitle_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/CardCreate.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$6 = {
	relative: "",
	class: "min-h-[120px] flex flex-col cursor-pointer items-center justify-center border-neutral-200 rounded-xl bg-white/60 p-6 dark:border-neutral-700 hover:border-primary-300 dark:bg-black/30 hover:bg-white/80 dark:hover:border-primary-700 dark:hover:bg-black/40",
	border: "solid 2",
	transition: "all duration-300",
	"cursor-pointer": "",
	"opacity-95": "",
	hover: "scale-100 opacity-100 shadow-md dark:shadow-lg"
};
var _hoisted_2$5 = {
	"font-medium": "",
	text: "neutral-600 dark:neutral-300"
};
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/CardCreate.vue
var CardCreate_default = /* @__PURE__ */ defineComponent({
	__name: "CardCreate",
	setup(__props) {
		const { t } = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$6, [_cache[0] || (_cache[0] = createBaseVNode("div", {
				"i-solar:add-square-line-duotone": "",
				"mb-4": "",
				"text-5xl": "",
				text: "neutral-400 dark:neutral-500"
			}, null, -1)), createBaseVNode("p", _hoisted_2$5, toDisplayString(unref(t)("settings.pages.card.create_card")), 1)]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/@stdlib+string-base-lowercase@0.4.0/node_modules/@stdlib/string-base-lowercase/lib/main.js
/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var require_main$3 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* Converts a string to lowercase.
	*
	* @param {string} str - string to convert
	* @returns {string} lowercase string
	*
	* @example
	* var str = lowercase( 'bEEp' );
	* // returns 'beep'
	*/
	function lowercase(str) {
		return str.toLowerCase();
	}
	module.exports = lowercase;
}));
//#endregion
//#region ../../node_modules/.pnpm/@stdlib+string-base-lowercase@0.4.0/node_modules/@stdlib/string-base-lowercase/lib/index.js
/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var require_lib$3 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_main$3();
}));
//#endregion
//#region ../../node_modules/.pnpm/@stdlib+string-base-replace@0.2.2/node_modules/@stdlib/string-base-replace/lib/main.js
/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var require_main$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* Replaces search occurrences with a replacement string.
	*
	* @param {string} str - input string
	* @param {RegExp} search - search expression
	* @param {(string|Function)} newval - replacement value or function
	* @returns {string} new string containing replacement(s)
	*
	* @example
	* var str = 'Hello World';
	* var out = replace( str, /world/i, 'Mr. President' );
	* // returns 'Hello Mr. President'
	*
	* @example
	* var capitalize = require( '@stdlib/string-base-capitalize' );
	*
	* var str = 'Oranges and lemons say the bells of St. Clement\'s';
	*
	* function replacer( match, p1 ) {
	*     return capitalize( p1 );
	* }
	*
	* var out = replace( str, /([^\s]*)/gi, replacer );
	* // returns 'Oranges And Lemons Say The Bells Of St. Clement\'s'
	*/
	function replace(str, search, newval) {
		return str.replace(search, newval);
	}
	module.exports = replace;
}));
//#endregion
//#region ../../node_modules/.pnpm/@stdlib+string-base-replace@0.2.2/node_modules/@stdlib/string-base-replace/lib/index.js
/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var require_lib$2 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_main$2();
}));
//#endregion
//#region ../../node_modules/.pnpm/@stdlib+string-base-trim@0.2.3/node_modules/@stdlib/string-base-trim/lib/has_builtin.js
/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var require_has_builtin = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = typeof String.prototype.trim !== "undefined";
}));
//#endregion
//#region ../../node_modules/.pnpm/@stdlib+string-base-trim@0.2.3/node_modules/@stdlib/string-base-trim/lib/builtin.js
/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var require_builtin = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = String.prototype.trim;
}));
//#endregion
//#region ../../node_modules/.pnpm/@stdlib+string-base-trim@0.2.3/node_modules/@stdlib/string-base-trim/lib/check.js
/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var require_check = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var trim = require_builtin();
	var str1 = " \n	\r\n\f\v            \u2028\u2029  　﻿";
	var str2 = "᠎";
	/**
	* Tests the built-in `String.prototype.trim()` implementation when provided whitespace.
	*
	* ## Notes
	*
	* -   For context, see <https://github.com/stdlib-js/stdlib/commit/c3d6458aa08bbd4bd6bf13e3643422f3b2a65dd9>. In short, we can only rely on the built-in `trim` method when it does not consider the Mongolian space separator as whitespace.
	*
	* @private
	* @returns {boolean} boolean indicating whether the built-in implementation returns the expected value
	*
	* @example
	* var b = test();
	* // returns <boolean>
	*/
	function test() {
		return trim.call(str1) === "" && trim.call(str2) === str2;
	}
	module.exports = test;
}));
//#endregion
//#region ../../node_modules/.pnpm/@stdlib+string-base-trim@0.2.3/node_modules/@stdlib/string-base-trim/lib/polyfill.js
/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var require_polyfill = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var replace = require_lib$2();
	var RE = /^[\u0020\f\n\r\t\v\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]*([\S\s]*?)[\u0020\f\n\r\t\v\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]*$/;
	/**
	* Trims whitespace characters from the beginning and end of a string.
	*
	* @private
	* @param {string} str - input string
	* @returns {string} trimmed string
	*
	* @example
	* var out = trim( '   Whitespace   ' );
	* // returns 'Whitespace'
	*
	* @example
	* var out = trim( '\t\t\tTabs\t\t\t' );
	* // returns 'Tabs'
	*
	* @example
	* var out = trim( '\n\n\nNew Lines\n\n\n' );
	* // returns 'New Lines'
	*/
	function trim(str) {
		return replace(str, RE, "$1");
	}
	module.exports = trim;
}));
//#endregion
//#region ../../node_modules/.pnpm/@stdlib+string-base-trim@0.2.3/node_modules/@stdlib/string-base-trim/lib/main.js
/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var require_main$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var builtin = require_builtin();
	/**
	* Trims whitespace characters from the beginning and end of a string.
	*
	* @param {string} str - input string
	* @returns {string} trimmed string
	*
	* @example
	* var out = trim( '   Whitespace   ' );
	* // returns 'Whitespace'
	*
	* @example
	* var out = trim( '\t\t\tTabs\t\t\t' );
	* // returns 'Tabs'
	*
	* @example
	* var out = trim( '\n\n\nNew Lines\n\n\n' );
	* // returns 'New Lines'
	*/
	function trim(str) {
		return builtin.call(str);
	}
	module.exports = trim;
}));
//#endregion
//#region ../../node_modules/.pnpm/@stdlib+string-base-trim@0.2.3/node_modules/@stdlib/string-base-trim/lib/index.js
/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var require_lib$1 = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	/**
	* Trim whitespace characters from the beginning and end of a string.
	*
	* @module @stdlib/string-base-trim
	*
	* @example
	* var trim = require( '@stdlib/string-base-trim' );
	*
	* var out = trim( '   Whitespace   ' );
	* // returns 'Whitespace'
	*
	* out = trim( '\t\t\tTabs\t\t\t' );
	* // returns 'Tabs'
	*
	* out = trim( '\n\n\nNew Lines\n\n\n' );
	* // returns 'New Lines'
	*/
	var HAS_BUILTIN = require_has_builtin();
	var check = require_check();
	var polyfill = require_polyfill();
	var main = require_main$1();
	var trim;
	if (HAS_BUILTIN && check()) trim = main;
	else trim = polyfill;
	module.exports = trim;
}));
//#endregion
//#region ../../node_modules/.pnpm/@stdlib+string-base-kebabcase@0.2.3/node_modules/@stdlib/string-base-kebabcase/lib/main.js
/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var require_main = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var lowercase = require_lib$3();
	var replace = require_lib$2();
	var trim = require_lib$1();
	var RE_WHITESPACE = /\s+/g;
	var RE_SPECIAL = /[!"'(),–.:;<>?`{}|~\/\\\[\]_#$*&^@%]+/g;
	var RE_CAMEL = /([a-z0-9])([A-Z])/g;
	/**
	* Converts a string to kebab case.
	*
	* @param {string} str - string to convert
	* @returns {string} kebab-cased string
	*
	* @example
	* var str = kebabCase( 'Hello World!' );
	* // returns 'hello-world'
	*
	* @example
	* var str = kebabCase( 'foo bar' );
	* // returns 'foo-bar'
	*
	* @example
	* var str = kebabCase( 'I am a tiny little teapot' );
	* // returns 'i-am-a-tiny-little-teapot'
	*
	* @example
	* var str = kebabCase( 'BEEP boop' );
	* // returns 'beep-boop'
	*
	* @example
	* var str = kebabCase( 'isMobile' );
	* // returns 'is-mobile'
	*/
	function kebabCase(str) {
		str = replace(str, RE_SPECIAL, " ");
		str = replace(str, RE_CAMEL, "$1 $2");
		str = trim(str);
		str = replace(str, RE_WHITESPACE, "-");
		return lowercase(str);
	}
	module.exports = kebabCase;
}));
//#endregion
//#region ../../packages/stage-ui/src/constants/prompts/artistry-instruction.ts
var import_lib = /* @__PURE__ */ __toESM((/* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_main();
})))(), 1);
var DEFAULT_ARTISTRY_WIDGET_INSTRUCTION = `## Instruction: Widget Spawning (Image Generation)
You have the ability to spawn visual widgets on screen. You can create pictures by using the **artistry** widget system.

### How to Use
**Step 1: Spawn a canvas (do this once)**
Include a tool call to spawn a widget. Pick any unique ID you like and remember it.
- Component name: \`artistry\`
- Size: \`m\` (or \`l\` for bigger)
- Give it an ID like \`my-art-01\`

**Step 2: Generate an image**
Update your widget with a \`prompt\` and set \`status\` to \`"generating"\`:
- id: the same ID you picked in Step 1
- \`componentProps\`: \`{ "status": "generating", "prompt": "your image description here" }\`
The system will automatically generate the image and display it in the overlay. You will see progress updates and the final image will appear when done. The status will change to \`"done"\` automatically.

**Step 3: Generate another image (optional)**
To make a new image on the same canvas, just update it again with a new prompt and \`status: "generating"\`. You do not need to spawn a new widget.

### Rules
- Always use \`"artistry"\` as the component name
- Always include a descriptive \`prompt\` when generating
- Always set \`status\` to \`"generating"\` to trigger generation
- You can have multiple canvases by using different IDs
- Canvases stay on screen until removed — you do not need to re-spawn them`;
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/tabs/CardCreationTabArtistry.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$5 = { class: "tab-content ml-auto mr-auto w-95%" };
var _hoisted_2$4 = { class: "mb-3" };
var _hoisted_3$4 = { class: /* @__PURE__ */ normalizeClass([
	"mb-6",
	"p-4",
	"rounded-2xl",
	"bg-primary-500/5",
	"border-2",
	"border-primary-500/10"
]) };
var _hoisted_4$4 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between",
	"mb-2"
]) };
var _hoisted_5$4 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"gap-2",
	"font-bold",
	"text-primary-600",
	"dark:text-primary-400"
]) };
var _hoisted_6$4 = { class: /* @__PURE__ */ normalizeClass([
	"text-xs",
	"text-neutral-500",
	"mb-4"
]) };
var _hoisted_7$4 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"space-y-4",
		"animate-in",
		"fade-in",
		"slide-in-from-top-2"
	])
};
var _hoisted_8$4 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"grid-cols-1",
	"gap-4",
	"ml-auto",
	"mr-auto",
	"w-90%"
]) };
var _hoisted_9$4 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2"
]) };
var _hoisted_10$4 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-row",
	"items-center",
	"gap-2",
	"text-sm",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_11$4 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2"
]) };
var _hoisted_12$4 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-row",
	"items-center",
	"gap-2",
	"text-sm",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_13$3 = { class: /* @__PURE__ */ normalizeClass([
	"text-[10px]",
	"text-neutral-400",
	"px-1"
]) };
var _hoisted_14$2 = {
	key: 0,
	class: "grid grid-cols-3 mb-2 gap-3"
};
var _hoisted_15$2 = { class: "text-xs font-bold" };
var _hoisted_16$2 = { class: "mt-1 text-[10px] opacity-60" };
var _hoisted_17$2 = {
	key: 1,
	class: "mb-2 flex flex-col gap-3"
};
var _hoisted_18$2 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["flex flex-row items-center gap-3 rounded-xl border-2 border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-600 dark:text-amber-400"])
};
var _hoisted_19$2 = {
	key: 1,
	class: "grid grid-cols-2 gap-3"
};
var _hoisted_20$2 = { class: "text-xs font-bold" };
var _hoisted_21$2 = { class: "mt-1 text-[10px] opacity-60" };
var _hoisted_22$2 = { class: "mt-4 flex flex-col gap-5" };
var _hoisted_23$2 = { class: "relative" };
var _hoisted_24$2 = {
	key: 0,
	class: "flex flex-col gap-3 border-2 border-indigo-500/20 rounded-xl bg-indigo-500/5 p-4"
};
var _hoisted_25$2 = { class: "flex items-center gap-2 text-sm text-indigo-600 font-bold dark:text-indigo-400" };
var _hoisted_26$2 = { class: "text-xs text-neutral-600 dark:text-neutral-400" };
var _hoisted_27$2 = { class: "flex items-center gap-2" };
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/tabs/CardCreationTabArtistry.vue
var CardCreationTabArtistry_default = /* @__PURE__ */ defineComponent({
	__name: "CardCreationTabArtistry",
	props: /* @__PURE__ */ mergeModels({
		artistryProviderOptions: {},
		defaultArtistryProviderPlaceholder: {}
	}, {
		"selectedArtistryProvider": { required: true },
		"selectedArtistryProviderModifiers": {},
		"selectedArtistryModel": { required: true },
		"selectedArtistryModelModifiers": {},
		"selectedArtistryPromptPrefix": { required: true },
		"selectedArtistryPromptPrefixModifiers": {},
		"selectedArtistryWidgetInstruction": { required: true },
		"selectedArtistryWidgetInstructionModifiers": {},
		"selectedArtistryAutonomousEnabled": {
			type: Boolean,
			required: true
		},
		"selectedArtistryAutonomousEnabledModifiers": {},
		"selectedArtistryAutonomousThreshold": { required: true },
		"selectedArtistryAutonomousThresholdModifiers": {},
		"selectedArtistrySpawnMode": { required: true },
		"selectedArtistrySpawnModeModifiers": {},
		"selectedArtistryConfigStr": { required: true },
		"selectedArtistryConfigStrModifiers": {}
	}),
	emits: [
		"update:selectedArtistryProvider",
		"update:selectedArtistryModel",
		"update:selectedArtistryPromptPrefix",
		"update:selectedArtistryWidgetInstruction",
		"update:selectedArtistryAutonomousEnabled",
		"update:selectedArtistryAutonomousThreshold",
		"update:selectedArtistrySpawnMode",
		"update:selectedArtistryConfigStr"
	],
	setup(__props) {
		const selectedArtistryProvider = useModel(__props, "selectedArtistryProvider");
		const selectedArtistryModel = useModel(__props, "selectedArtistryModel");
		const selectedArtistryPromptPrefix = useModel(__props, "selectedArtistryPromptPrefix");
		const selectedArtistryWidgetInstruction = useModel(__props, "selectedArtistryWidgetInstruction");
		const selectedArtistryAutonomousEnabled = useModel(__props, "selectedArtistryAutonomousEnabled");
		const selectedArtistryAutonomousThreshold = useModel(__props, "selectedArtistryAutonomousThreshold");
		const selectedArtistrySpawnMode = useModel(__props, "selectedArtistrySpawnMode");
		const selectedArtistryConfigStr = useModel(__props, "selectedArtistryConfigStr");
		const { t } = useI18n();
		const artistryStore = useArtistryStore();
		const comfyuiWorkflows = computed(() => artistryStore.comfyuiSavedWorkflows || []);
		const spawnModeOptions = computed(() => [
			{
				value: "bg",
				label: t("settings.pages.modules.artistry.spawn_mode.options.bg")
			},
			{
				value: "inline",
				label: t("settings.pages.modules.artistry.spawn_mode.options.inline")
			},
			{
				value: "widget",
				label: t("settings.pages.modules.artistry.spawn_mode.options.widget")
			},
			{
				value: "bg_widget",
				label: t("settings.pages.modules.artistry.spawn_mode.options.bg_widget")
			}
		]);
		const pendingInstructionWf = ref(null);
		function handleModelSelect(model) {
			selectedArtistryModel.value = model.id;
			selectedArtistryPromptPrefix.value = model.prompt || "";
			selectedArtistryConfigStr.value = JSON.stringify(model.preset, null, 2);
		}
		function handleComfyWorkflowSelect(wf) {
			selectedArtistryModel.value = wf.id;
			selectedArtistryConfigStr.value = JSON.stringify({ template: wf.id }, null, 2);
			pendingInstructionWf.value = wf;
		}
		function generateAgentInstructions(wf) {
			let fieldsStr = "";
			for (const [node, fields] of Object.entries(wf.exposedFields)) fieldsStr += `- **${node}**: ${fields.join(", ")}\n`;
			const exampleKey = Object.keys(wf.exposedFields)[0] || "NodeTitle";
			const exampleField = wf.exposedFields[exampleKey]?.[0] || "field";
			return `## Instruction: Widget Spawning (ComfyUI)
You have the ability to generate images using a custom ComfyUI workflow: **${wf.name}**.

### How to Use
**Step 1: Spawn a canvas (do this once)**
- Component name: \`artistry\`
- Give it a unique ID (e.g. \`art-01\`)

**Step 2: Generate an image**
Update the widget with \`status: "generating"\`, a \`prompt\`, and optional field overrides in the root of \`componentProps\`.

**Exposed Fields you can override:**
${fieldsStr}

**Example Update:**
\`\`\`json
{
  "status": "generating",
  "prompt": "your description",
  "template": "${wf.id}",
  "${exampleKey}": {
    "${exampleField}": "value"
  }
}
\`\`\`
`;
		}
		function applyRecommendedInstructions() {
			if (!pendingInstructionWf.value) return;
			selectedArtistryWidgetInstruction.value = generateAgentInstructions(pendingInstructionWf.value);
			pendingInstructionWf.value = null;
		}
		function getExposedFieldsCount(wf) {
			if (!wf.exposedFields) return 0;
			return Object.values(wf.exposedFields).reduce((n, arr) => n + (arr?.length || 0), 0);
		}
		function openReplicateModel() {
			if (!selectedArtistryModel.value) return;
			window.open(`https://replicate.com/${selectedArtistryModel.value}`, "_blank");
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$5, [
				createBaseVNode("p", _hoisted_2$4, toDisplayString(unref(t)("settings.pages.modules.artistry.card.description")), 1),
				createBaseVNode("div", _hoisted_3$4, [
					createBaseVNode("div", _hoisted_4$4, [createBaseVNode("label", _hoisted_5$4, [_cache[9] || (_cache[9] = createBaseVNode("div", { "i-solar:magic-stick-bold-duotone": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.modules.artistry.autonomous.title")), 1)]), createVNode(unref(checkbox_default), {
						modelValue: selectedArtistryAutonomousEnabled.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedArtistryAutonomousEnabled.value = $event)
					}, null, 8, ["modelValue"])]),
					createBaseVNode("p", _hoisted_6$4, toDisplayString(unref(t)("settings.pages.modules.artistry.autonomous.description")), 1),
					selectedArtistryAutonomousEnabled.value ? (openBlock(), createElementBlock("div", _hoisted_7$4, [createVNode(unref(field_range_default), {
						modelValue: selectedArtistryAutonomousThreshold.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectedArtistryAutonomousThreshold.value = $event),
						label: unref(t)("settings.pages.modules.artistry.autonomous.threshold"),
						description: unref(t)("settings.pages.modules.artistry.autonomous.threshold_description", {
							min: unref(t)("settings.pages.modules.artistry.autonomous.threshold_min"),
							max: unref(t)("settings.pages.modules.artistry.autonomous.threshold_max")
						}),
						min: 0,
						max: 100,
						step: 1,
						"format-value": (value) => `${value}%`
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"format-value"
					])])) : createCommentVNode("", true)
				]),
				createBaseVNode("div", _hoisted_8$4, [
					createBaseVNode("div", _hoisted_9$4, [createBaseVNode("label", _hoisted_10$4, [_cache[10] || (_cache[10] = createBaseVNode("div", { "i-lucide:image": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.modules.artistry.provider")), 1)]), createVNode(unref(select_default), {
						modelValue: selectedArtistryProvider.value,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => selectedArtistryProvider.value = $event),
						options: __props.artistryProviderOptions,
						placeholder: __props.defaultArtistryProviderPlaceholder,
						class: "w-full"
					}, null, 8, [
						"modelValue",
						"options",
						"placeholder"
					])]),
					createBaseVNode("div", _hoisted_11$4, [
						createBaseVNode("label", _hoisted_12$4, [_cache[11] || (_cache[11] = createBaseVNode("div", { "i-solar:route-bold-duotone": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.modules.artistry.spawn_mode.label")), 1)]),
						createVNode(unref(select_default), {
							modelValue: selectedArtistrySpawnMode.value,
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => selectedArtistrySpawnMode.value = $event),
							options: spawnModeOptions.value,
							class: "w-full"
						}, null, 8, ["modelValue", "options"]),
						createBaseVNode("p", _hoisted_13$3, toDisplayString(unref(t)("settings.pages.modules.artistry.spawn_mode.description")), 1)
					]),
					selectedArtistryProvider.value === "replicate" ? (openBlock(), createElementBlock("div", _hoisted_14$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(REPLICATE_IMAGEGEN_PRESETS), (model) => {
						return openBlock(), createBlock(unref(button_default), {
							key: model.id,
							variant: "secondary",
							class: normalizeClass(["h-auto min-h-20 flex flex-col items-center justify-center rounded-xl border p-3 transition-all", selectedArtistryModel.value === model.id ? "border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400" : "border-neutral-200 bg-white hover:border-primary-300 dark:border-neutral-700 dark:bg-neutral-800"]),
							onClick: ($event) => handleModelSelect(model)
						}, {
							default: withCtx(() => [createBaseVNode("span", _hoisted_15$2, toDisplayString(model.label), 1), createBaseVNode("span", _hoisted_16$2, toDisplayString(model.cost), 1)]),
							_: 2
						}, 1032, ["class", "onClick"]);
					}), 128))])) : createCommentVNode("", true),
					selectedArtistryProvider.value === "comfyui" ? (openBlock(), createElementBlock("div", _hoisted_17$2, [comfyuiWorkflows.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_18$2, [_cache[12] || (_cache[12] = createBaseVNode("div", {
						"i-solar:info-circle-bold-duotone": "",
						class: "shrink-0 text-lg"
					}, null, -1)), createBaseVNode("p", null, toDisplayString(unref(t)("settings.pages.modules.artistry.card.comfyui_empty")), 1)])) : (openBlock(), createElementBlock("div", _hoisted_19$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(comfyuiWorkflows.value, (wf) => {
						return openBlock(), createBlock(unref(button_default), {
							key: wf.id,
							variant: "secondary",
							class: normalizeClass(["h-auto min-h-20 flex flex-col items-center justify-center rounded-xl border p-3 transition-all", selectedArtistryModel.value === wf.id ? "border-primary-500 bg-primary-500/10 text-primary-600 dark:text-primary-400" : "border-neutral-200 bg-white hover:border-primary-300 dark:border-neutral-700 dark:bg-neutral-800"]),
							onClick: ($event) => handleComfyWorkflowSelect(wf)
						}, {
							default: withCtx(() => [createBaseVNode("span", _hoisted_20$2, toDisplayString(wf.name), 1), createBaseVNode("span", _hoisted_21$2, toDisplayString(unref(t)("settings.pages.modules.artistry.card.exposed_fields", { count: getExposedFieldsCount(wf) })), 1)]),
							_: 2
						}, 1032, ["class", "onClick"]);
					}), 128))]))])) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_22$2, [
						createBaseVNode("div", _hoisted_23$2, [createVNode(unref(field_input_default), {
							modelValue: selectedArtistryModel.value,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => selectedArtistryModel.value = $event),
							label: unref(t)("settings.pages.modules.artistry.model.label"),
							description: unref(t)("settings.pages.modules.artistry.model.description"),
							placeholder: "e.g. black-forest-labs/flux-schnell"
						}, null, 8, [
							"modelValue",
							"label",
							"description"
						]), selectedArtistryProvider.value === "replicate" && selectedArtistryModel.value ? (openBlock(), createBlock(unref(button_default), {
							key: 0,
							variant: "ghost",
							size: "sm",
							shape: "square",
							class: normalizeClass(["absolute right-3 top-9"]),
							title: unref(t)("settings.pages.modules.artistry.card.open_on_replicate"),
							onClick: openReplicateModel
						}, {
							default: withCtx(() => [..._cache[13] || (_cache[13] = [createBaseVNode("div", {
								"i-solar:link-round-bold-duotone": "",
								class: "text-xl"
							}, null, -1)])]),
							_: 1
						}, 8, ["title"])) : createCommentVNode("", true)]),
						pendingInstructionWf.value ? (openBlock(), createElementBlock("div", _hoisted_24$2, [
							createBaseVNode("div", _hoisted_25$2, [_cache[14] || (_cache[14] = createBaseVNode("div", { "i-solar:magic-stick-bold-duotone": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.modules.artistry.card.instruction_sync.title")), 1)]),
							createBaseVNode("p", _hoisted_26$2, toDisplayString(unref(t)("settings.pages.modules.artistry.card.instruction_sync.description", { workflowName: pendingInstructionWf.value.name })), 1),
							createBaseVNode("div", _hoisted_27$2, [createVNode(unref(button_default), {
								variant: "primary",
								size: "sm",
								onClick: applyRecommendedInstructions
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.artistry.card.instruction_sync.apply")), 1)]),
								_: 1
							}), createVNode(unref(button_default), {
								variant: "secondary",
								size: "sm",
								onClick: _cache[5] || (_cache[5] = ($event) => pendingInstructionWf.value = null)
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.artistry.card.instruction_sync.keep")), 1)]),
								_: 1
							})])
						])) : createCommentVNode("", true),
						createVNode(unref(field_input_default), {
							modelValue: selectedArtistryPromptPrefix.value,
							"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => selectedArtistryPromptPrefix.value = $event),
							label: unref(t)("settings.pages.modules.artistry.prompt-prefix.label"),
							description: unref(t)("settings.pages.modules.artistry.prompt-prefix.description"),
							placeholder: "e.g. Masterpiece, high quality, 1girl, anime,"
						}, null, 8, [
							"modelValue",
							"label",
							"description"
						]),
						createVNode(unref(field_input_default), {
							modelValue: selectedArtistryWidgetInstruction.value,
							"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => selectedArtistryWidgetInstruction.value = $event),
							label: unref(t)("settings.pages.modules.artistry.widget-instructions.label"),
							description: unref(t)("settings.pages.modules.artistry.widget-instructions.description"),
							"single-line": false,
							rows: 12
						}, null, 8, [
							"modelValue",
							"label",
							"description"
						]),
						createVNode(unref(field_input_default), {
							modelValue: selectedArtistryConfigStr.value,
							"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => selectedArtistryConfigStr.value = $event),
							label: unref(t)("settings.pages.modules.artistry.options.label"),
							"single-line": false
						}, null, 8, ["modelValue", "label"])
					])
				])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/CardCreationDialog.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$4 = { class: "w-full flex flex-col gap-5" };
var _hoisted_2$3 = { class: "mt-4" };
var _hoisted_3$3 = { class: "border-b border-neutral-200 dark:border-neutral-700" };
var _hoisted_4$3 = { class: "flex justify-center -mb-px sm:justify-start space-x-1" };
var _hoisted_5$3 = ["onClick"];
var _hoisted_6$3 = { class: "flex items-center gap-1" };
var _hoisted_7$3 = {
	key: 0,
	class: "w-full rounded-xl bg-red900"
};
var _hoisted_8$3 = { class: "w-full p-4" };
var _hoisted_9$3 = {
	key: 1,
	class: "tab-content ml-auto mr-auto w-95%"
};
var _hoisted_10$3 = { class: "mb-3" };
var _hoisted_11$3 = { class: "input-list ml-auto mr-auto w-90% flex flex-row flex-wrap justify-center gap-8" };
var _hoisted_12$3 = {
	key: 2,
	class: "tab-content ml-auto mr-auto w-95%"
};
var _hoisted_13$2 = { class: "input-list ml-auto mr-auto w-90% flex flex-row flex-wrap justify-center gap-8" };
var _hoisted_14$1 = {
	key: 3,
	class: "tab-content ml-auto mr-auto w-95%"
};
var _hoisted_15$1 = { class: "mb-3" };
var _hoisted_16$1 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"grid-cols-1",
	"sm:grid-cols-2",
	"gap-4",
	"ml-auto",
	"mr-auto",
	"w-90%"
]) };
var _hoisted_17$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2"
]) };
var _hoisted_18$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-row",
	"items-center",
	"gap-2",
	"text-sm",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_19$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2"
]) };
var _hoisted_20$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-row",
	"items-center",
	"gap-2",
	"text-sm",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_21$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2"
]) };
var _hoisted_22$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-row",
	"items-center",
	"gap-2",
	"text-sm",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_23$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2"
]) };
var _hoisted_24$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-row",
	"items-center",
	"gap-2",
	"text-sm",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_25$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2"
]) };
var _hoisted_26$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-row",
	"items-center",
	"gap-2",
	"text-sm",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_27$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2",
	"sm:col-span-2"
]) };
var _hoisted_28$1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-row",
	"items-center",
	"gap-2",
	"text-sm",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_29$1 = {
	key: 4,
	class: "tab-content ml-auto mr-auto w-95%"
};
var _hoisted_30$1 = { class: "input-list ml-auto mr-auto w-90% flex flex-row flex-wrap justify-center gap-8" };
var _hoisted_31$1 = { class: "ml-auto mr-1 flex flex-row gap-2" };
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/CardCreationDialog.vue
var CardCreationDialog_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "CardCreationDialog",
	props: /* @__PURE__ */ mergeModels({
		modelValue: { type: Boolean },
		cardId: {},
		initialTab: {}
	}, {
		"modelValue": { type: Boolean },
		"modelModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels(["update:modelValue"], ["update:modelValue"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const modelValue = useModel(__props, "modelValue");
		const { t } = useI18n();
		const cardStore = useAiriCardStore();
		const consciousnessStore = useConsciousnessStore();
		const speechStore = useSpeechStore();
		const providersStore = useProvidersStore();
		const displayModelsStore = useDisplayModelsStore();
		const stageModelStore = useSettingsStageModel();
		const artistryStore = useArtistryStore();
		const { activeProvider: consciousnessProvider, activeModel: defaultConsciousnessModel } = storeToRefs(consciousnessStore);
		const { activeSpeechProvider: speechProvider, activeSpeechModel: defaultSpeechModel, activeSpeechVoiceId: defaultSpeechVoiceId } = storeToRefs(speechStore);
		const { displayModels } = storeToRefs(displayModelsStore);
		const { stageModelSelected: defaultDisplayModelId } = storeToRefs(stageModelStore);
		const { activeProvider: defaultArtistryProvider } = storeToRefs(artistryStore);
		const isEditMode = computed(() => !!props.cardId);
		const selectedConsciousnessProvider = ref("");
		const selectedConsciousnessModel = ref("");
		const selectedSpeechProvider = ref("");
		const selectedSpeechModel = ref("");
		const selectedSpeechVoiceId = ref("");
		const selectedDisplayModelId = ref("");
		const selectedArtistryProvider = ref("");
		const selectedArtistryModel = ref("");
		const selectedArtistryPromptPrefix = ref("");
		const selectedArtistryWidgetInstruction = ref("");
		const selectedArtistrySpawnMode = ref("bg_widget");
		const selectedArtistryAutonomousEnabled = ref(false);
		const selectedArtistryAutonomousThreshold = ref(70);
		const selectedArtistryConfigStr = ref("{\n  \n}");
		const displayModelOptions = computed(() => displayModels.value.map((model) => ({
			value: model.id,
			label: model.name
		})));
		const consciousnessProviderOptions = computed(() => {
			return providersStore.configuredChatProvidersMetadata.map((provider) => ({
				value: provider.id,
				label: provider.localizedName || provider.name
			}));
		});
		const consciousnessModelOptions = computed(() => {
			const provider = selectedConsciousnessProvider.value || consciousnessProvider.value;
			if (!provider) return [];
			return providersStore.getModelsForProvider(provider).map((model) => ({
				value: model.id,
				label: model.name || model.id
			}));
		});
		const speechProviderOptions = computed(() => {
			return providersStore.configuredSpeechProvidersMetadata.map((provider) => ({
				value: provider.id,
				label: provider.localizedName || provider.name
			}));
		});
		const speechModelOptions = computed(() => {
			const provider = selectedSpeechProvider.value || speechProvider.value;
			if (!provider) return [];
			return providersStore.getModelsForProvider(provider).map((model) => ({
				value: model.id,
				label: model.name || model.id
			}));
		});
		const speechVoiceOptions = computed(() => {
			const provider = selectedSpeechProvider.value || speechProvider.value;
			if (!provider) return [];
			return speechStore.getVoicesForProvider(provider).map((voice) => ({
				value: voice.id,
				label: voice.name || voice.id
			}));
		});
		const artistryProviderOptions = computed(() => {
			return [
				{
					value: "none",
					label: "None (Disabled)"
				},
				{
					value: "replicate",
					label: "Replicate"
				},
				{
					value: "comfyui",
					label: "ComfyUI"
				},
				{
					value: "nanobanana",
					label: "Nano Banana"
				}
			];
		});
		watch(() => [consciousnessProvider.value, speechProvider.value], async ([consProvider, spProvider]) => {
			if (consProvider) await consciousnessStore.loadModelsForProvider(consProvider);
			if (spProvider) {
				await speechStore.loadVoicesForProvider(spProvider);
				if (providersStore.getProviderMetadata(spProvider)?.capabilities.listModels) await providersStore.fetchModelsForProvider(spProvider);
			}
		}, { immediate: true });
		watch(selectedConsciousnessProvider, async (newProvider, oldProvider) => {
			if (oldProvider !== void 0 && newProvider !== oldProvider && newProvider) {
				await consciousnessStore.loadModelsForProvider(newProvider);
				selectedConsciousnessModel.value = "";
			}
		});
		watch(selectedSpeechProvider, async (newProvider, oldProvider) => {
			if (oldProvider !== void 0 && newProvider !== oldProvider && newProvider) {
				await speechStore.loadVoicesForProvider(newProvider);
				if (providersStore.getProviderMetadata(newProvider)?.capabilities.listModels) await providersStore.fetchModelsForProvider(newProvider);
				selectedSpeechModel.value = "";
				selectedSpeechVoiceId.value = "";
			}
		});
		watch(selectedSpeechModel, async (newModel, oldModel) => {
			const provider = selectedSpeechProvider.value || speechProvider.value;
			if (oldModel !== void 0 && newModel !== oldModel && provider) {
				await speechStore.loadVoicesForProvider(provider);
				selectedSpeechVoiceId.value = defaultSpeechVoiceId.value || "";
			}
		});
		const activeTabId = ref("");
		const tabs = [
			{
				id: "identity",
				label: t("settings.pages.card.creation.identity"),
				icon: "i-solar:emoji-funny-square-bold-duotone"
			},
			{
				id: "behavior",
				label: t("settings.pages.card.creation.behavior"),
				icon: "i-solar:chat-round-line-bold-duotone"
			},
			{
				id: "modules",
				label: t("settings.pages.card.modules"),
				icon: "i-solar:widget-4-bold-duotone"
			},
			{
				id: "artistry",
				label: t("settings.pages.modules.artistry.title"),
				icon: "i-solar:gallery-bold-duotone"
			},
			{
				id: "settings",
				label: t("settings.pages.card.creation.settings"),
				icon: "i-solar:settings-bold-duotone"
			}
		];
		const activeTab = computed({
			get: () => {
				if (!tabs.some((tab) => tab.id === activeTabId.value)) {
					if (props.initialTab && tabs.some((tab) => tab.id === props.initialTab)) return props.initialTab;
					return tabs[0]?.id || "";
				}
				return activeTabId.value;
			},
			set: (value) => {
				activeTabId.value = value;
			}
		});
		watch(() => props.modelValue, (isOpen) => {
			if (isOpen) if (props.initialTab && tabs.some((tab) => tab.id === props.initialTab)) activeTabId.value = props.initialTab;
			else activeTabId.value = "";
		});
		const showError = ref(false);
		const errorMessage = ref("");
		function saveCard(card) {
			const rawCard = toRaw(card);
			if (!((rawCard.name?.length ?? 0) > 0)) {
				showError.value = true;
				errorMessage.value = t("settings.pages.card.creation.errors.name");
				return false;
			} else if (!/^(?:\d+\.)+\d+$/.test(rawCard.version)) {
				showError.value = true;
				errorMessage.value = t("settings.pages.card.creation.errors.version");
				return false;
			} else if (!((rawCard.description?.length ?? 0) > 0)) {
				showError.value = true;
				errorMessage.value = t("settings.pages.card.creation.errors.description");
				return false;
			} else if (!((rawCard.personality?.length ?? 0) > 0)) {
				showError.value = true;
				errorMessage.value = t("settings.pages.card.creation.errors.personality");
				return false;
			} else if (!((rawCard.scenario?.length ?? 0) > 0)) {
				showError.value = true;
				errorMessage.value = t("settings.pages.card.creation.errors.scenario");
				return false;
			} else if (!((rawCard.systemPrompt?.length ?? 0) > 0)) {
				showError.value = true;
				errorMessage.value = t("settings.pages.card.creation.errors.systemprompt");
				return false;
			} else if (!((rawCard.postHistoryInstructions?.length ?? 0) > 0)) {
				showError.value = true;
				errorMessage.value = t("settings.pages.card.creation.errors.posthistoryinstructions");
				return false;
			}
			if (selectedArtistryConfigStr.value.trim()) try {
				const parsed = JSON.parse(selectedArtistryConfigStr.value);
				if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("Not an object");
			} catch (e) {
				showError.value = true;
				errorMessage.value = t("settings.pages.card.creation.errors.invalid_artistry_json");
				return false;
			}
			showError.value = false;
			let artistryOptions;
			if (selectedArtistryConfigStr.value.trim()) try {
				artistryOptions = JSON.parse(selectedArtistryConfigStr.value);
			} catch {
				artistryOptions = void 0;
			}
			const cardWithModules = {
				...rawCard,
				extensions: {
					...rawCard.extensions,
					airi: {
						modules: {
							consciousness: {
								provider: selectedConsciousnessProvider.value || consciousnessProvider.value,
								model: selectedConsciousnessModel.value || defaultConsciousnessModel.value
							},
							speech: {
								provider: selectedSpeechProvider.value || speechProvider.value,
								model: selectedSpeechModel.value || defaultSpeechModel.value,
								voice_id: selectedSpeechVoiceId.value || defaultSpeechVoiceId.value
							},
							displayModelId: selectedDisplayModelId.value || defaultDisplayModelId.value,
							artistry: {
								provider: selectedArtistryProvider.value || defaultArtistryProvider.value,
								model: selectedArtistryModel.value,
								promptPrefix: selectedArtistryPromptPrefix.value,
								widgetInstruction: selectedArtistryWidgetInstruction.value,
								spawnMode: selectedArtistrySpawnMode.value,
								options: artistryOptions,
								autonomousEnabled: selectedArtistryAutonomousEnabled.value,
								autonomousThreshold: selectedArtistryAutonomousThreshold.value
							}
						},
						agents: {}
					}
				}
			};
			if (isEditMode.value && props.cardId) cardStore.updateCard(props.cardId, cardWithModules);
			else cardStore.addCard(cardWithModules);
			modelValue.value = false;
			return true;
		}
		function initializeCard() {
			const existingCard = isEditMode.value && props.cardId ? cardStore.getCard(props.cardId) : void 0;
			const airiExt = existingCard?.extensions?.airi;
			selectedConsciousnessProvider.value = airiExt?.modules?.consciousness?.provider || consciousnessProvider.value;
			selectedConsciousnessModel.value = airiExt?.modules?.consciousness?.model || defaultConsciousnessModel.value;
			selectedSpeechProvider.value = airiExt?.modules?.speech?.provider || speechProvider.value;
			selectedSpeechModel.value = airiExt?.modules?.speech?.model || defaultSpeechModel.value;
			selectedSpeechVoiceId.value = airiExt?.modules?.speech?.voice_id || defaultSpeechVoiceId.value;
			selectedDisplayModelId.value = airiExt?.modules?.displayModelId || defaultDisplayModelId.value;
			const artistrySettings = airiExt?.modules?.artistry || airiExt?.artistry;
			selectedArtistryProvider.value = artistrySettings?.provider || defaultArtistryProvider.value;
			selectedArtistryModel.value = artistrySettings?.model || "";
			selectedArtistryPromptPrefix.value = artistrySettings?.promptPrefix || "";
			selectedArtistryWidgetInstruction.value = artistrySettings?.widgetInstruction || DEFAULT_ARTISTRY_WIDGET_INSTRUCTION;
			selectedArtistrySpawnMode.value = artistrySettings?.spawnMode || "bg_widget";
			selectedArtistryAutonomousEnabled.value = artistrySettings?.autonomousEnabled ?? false;
			selectedArtistryAutonomousThreshold.value = artistrySettings?.autonomousThreshold ?? 70;
			try {
				selectedArtistryConfigStr.value = artistrySettings?.options ? JSON.stringify(artistrySettings.options, null, 2) : "{\n  \n}";
			} catch {
				selectedArtistryConfigStr.value = "{\n  \n}";
			}
			if (existingCard) return { ...toRaw(existingCard) };
			return {
				name: t("settings.pages.card.creation.defaults.name"),
				nickname: void 0,
				version: "1.0",
				description: "",
				notes: void 0,
				personality: t("settings.pages.card.creation.defaults.personality"),
				scenario: t("settings.pages.card.creation.defaults.scenario"),
				systemPrompt: t("settings.pages.card.creation.defaults.systemprompt"),
				postHistoryInstructions: t("settings.pages.card.creation.defaults.posthistoryinstructions"),
				greetings: [],
				messageExample: []
			};
		}
		const card = ref(initializeCard());
		watch(() => [props.modelValue, props.cardId], () => {
			if (props.modelValue) card.value = initializeCard();
		});
		function makeComputed(key, transform) {
			return computed({
				get: () => {
					return card.value[key] ?? "";
				},
				set: (val) => {
					const input = val.trim();
					card.value[key] = input.length > 0 ? transform ? transform(input) : input : "";
				}
			});
		}
		const cardName = makeComputed("name", (input) => (0, import_lib.default)(input));
		const cardNickname = makeComputed("nickname");
		const cardDescription = makeComputed("description");
		const cardNotes = makeComputed("notes");
		const cardPersonality = makeComputed("personality");
		const cardScenario = makeComputed("scenario");
		const cardGreetings = computed({
			get: () => card.value.greetings ?? [],
			set: (val) => {
				card.value.greetings = val || [];
			}
		});
		const cardVersion = makeComputed("version");
		const cardSystemPrompt = makeComputed("systemPrompt");
		const cardPostHistoryInstructions = makeComputed("postHistoryInstructions");
		function getDefaultPlaceholder(defaultValue) {
			return defaultValue ? `${t("settings.pages.card.creation.use_default")} (${defaultValue})` : t("settings.pages.card.creation.use_default_not_configured");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DialogRoot_default), {
				open: modelValue.value,
				"onUpdate:open": _cache[27] || (_cache[27] = ($event) => emit("update:modelValue", $event))
			}, {
				default: withCtx(() => [createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(DialogOverlay_default), { class: "fixed inset-0 z-100 bg-black/50 backdrop-blur-sm data-[state=closed]:animate-fadeOut data-[state=open]:animate-fadeIn" }), createVNode(unref(DialogContent_default), {
						class: "fixed left-1/2 top-1/2 z-100 m-0 max-h-[90vh] max-w-6xl w-[92vw] flex flex-col overflow-auto border border-neutral-200 rounded-xl bg-white p-5 shadow-xl 2xl:w-[60vw] lg:w-[80vw] md:w-[85vw] xl:w-[70vw] -translate-x-1/2 -translate-y-1/2 data-[state=closed]:animate-contentHide data-[state=open]:animate-contentShow dark:border-neutral-700 dark:bg-neutral-800 sm:p-6",
						onInteractOutside: _cache[26] || (_cache[26] = withModifiers(() => {}, ["prevent"]))
					}, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_1$4, [
							createVNode(unref(DialogTitle_default), {
								"text-2xl": "",
								"font-normal": "",
								class: "from-primary-500 to-primary-400 bg-gradient-to-r bg-clip-text text-transparent"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(isEditMode.value ? unref(t)("settings.pages.card.edit_card") : unref(t)("settings.pages.card.create_card")), 1)]),
								_: 1
							}),
							createBaseVNode("div", _hoisted_2$3, [createBaseVNode("div", _hoisted_3$3, [createBaseVNode("div", _hoisted_4$3, [(openBlock(), createElementBlock(Fragment, null, renderList(tabs, (tab) => {
								return createBaseVNode("button", {
									key: tab.id,
									class: normalizeClass(["px-4 py-2 text-sm font-medium", [activeTab.value === tab.id ? "text-primary-600 dark:text-primary-400 border-b-2 border-primary-500 dark:border-primary-400" : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300"]]),
									onClick: ($event) => activeTab.value = tab.id
								}, [createBaseVNode("div", _hoisted_6$3, [createBaseVNode("div", { class: normalizeClass(tab.icon) }, null, 2), createTextVNode(" " + toDisplayString(tab.label), 1)])], 10, _hoisted_5$3);
							}), 64))])])]),
							showError.value ? (openBlock(), createElementBlock("div", _hoisted_7$3, [createBaseVNode("p", _hoisted_8$3, toDisplayString(errorMessage.value), 1)])) : createCommentVNode("", true),
							activeTab.value === "identity" ? (openBlock(), createElementBlock("div", _hoisted_9$3, [createBaseVNode("p", _hoisted_10$3, toDisplayString(unref(t)("settings.pages.card.creation.fields_info.subtitle")), 1), createBaseVNode("div", _hoisted_11$3, [
								createVNode(unref(field_input_default), {
									modelValue: unref(cardName),
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(cardName) ? cardName.value = $event : null),
									label: unref(t)("settings.pages.card.creation.name"),
									description: unref(t)("settings.pages.card.creation.fields_info.name"),
									required: true
								}, null, 8, [
									"modelValue",
									"label",
									"description"
								]),
								createVNode(unref(field_input_default), {
									modelValue: unref(cardNickname),
									"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(cardNickname) ? cardNickname.value = $event : null),
									label: unref(t)("settings.pages.card.creation.nickname"),
									description: unref(t)("settings.pages.card.creation.fields_info.nickname")
								}, null, 8, [
									"modelValue",
									"label",
									"description"
								]),
								createVNode(unref(field_input_default), {
									modelValue: unref(cardDescription),
									"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(cardDescription) ? cardDescription.value = $event : null),
									label: unref(t)("settings.pages.card.creation.description"),
									"single-line": false,
									required: true,
									description: unref(t)("settings.pages.card.creation.fields_info.description")
								}, null, 8, [
									"modelValue",
									"label",
									"description"
								]),
								createVNode(unref(field_input_default), {
									modelValue: unref(cardNotes),
									"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(cardNotes) ? cardNotes.value = $event : null),
									label: unref(t)("settings.pages.card.creator_notes"),
									"single-line": false,
									description: unref(t)("settings.pages.card.creation.fields_info.notes")
								}, null, 8, [
									"modelValue",
									"label",
									"description"
								])
							])])) : activeTab.value === "behavior" ? (openBlock(), createElementBlock("div", _hoisted_12$3, [createBaseVNode("div", _hoisted_13$2, [
								createVNode(unref(field_input_default), {
									modelValue: unref(cardPersonality),
									"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(cardPersonality) ? cardPersonality.value = $event : null),
									label: unref(t)("settings.pages.card.personality"),
									"single-line": false,
									required: true,
									description: unref(t)("settings.pages.card.creation.fields_info.personality")
								}, null, 8, [
									"modelValue",
									"label",
									"description"
								]),
								createVNode(unref(field_input_default), {
									modelValue: unref(cardScenario),
									"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isRef(cardScenario) ? cardScenario.value = $event : null),
									label: unref(t)("settings.pages.card.scenario"),
									"single-line": false,
									required: true,
									description: unref(t)("settings.pages.card.creation.fields_info.scenario")
								}, null, 8, [
									"modelValue",
									"label",
									"description"
								]),
								createVNode(unref(field_values_default), {
									modelValue: cardGreetings.value,
									"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => cardGreetings.value = $event),
									label: unref(t)("settings.pages.card.creation.greetings"),
									description: unref(t)("settings.pages.card.creation.fields_info.greetings")
								}, null, 8, [
									"modelValue",
									"label",
									"description"
								])
							])])) : activeTab.value === "modules" ? (openBlock(), createElementBlock("div", _hoisted_14$1, [createBaseVNode("p", _hoisted_15$1, toDisplayString(unref(t)("settings.pages.card.creation.modules_info")), 1), createBaseVNode("div", _hoisted_16$1, [
								createBaseVNode("div", _hoisted_17$1, [createBaseVNode("label", _hoisted_18$1, [_cache[28] || (_cache[28] = createBaseVNode("div", { "i-lucide:brain": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.chat.provider")), 1)]), createVNode(unref(combobox_select_default), {
									modelValue: selectedConsciousnessProvider.value,
									"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => selectedConsciousnessProvider.value = $event),
									options: consciousnessProviderOptions.value,
									placeholder: getDefaultPlaceholder(unref(consciousnessProvider)),
									class: "w-full"
								}, null, 8, [
									"modelValue",
									"options",
									"placeholder"
								])]),
								createBaseVNode("div", _hoisted_19$1, [createBaseVNode("label", _hoisted_20$1, [_cache[29] || (_cache[29] = createBaseVNode("div", { "i-lucide:ghost": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.consciousness.model")), 1)]), createVNode(unref(combobox_select_default), {
									modelValue: selectedConsciousnessModel.value,
									"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => selectedConsciousnessModel.value = $event),
									options: consciousnessModelOptions.value,
									placeholder: getDefaultPlaceholder(unref(defaultConsciousnessModel)),
									disabled: !selectedConsciousnessProvider.value && !unref(consciousnessProvider),
									class: "w-full"
								}, null, 8, [
									"modelValue",
									"options",
									"placeholder",
									"disabled"
								])]),
								createBaseVNode("div", _hoisted_21$1, [createBaseVNode("label", _hoisted_22$1, [_cache[30] || (_cache[30] = createBaseVNode("div", { "i-lucide:radio": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.speech.provider")), 1)]), createVNode(unref(combobox_select_default), {
									modelValue: selectedSpeechProvider.value,
									"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => selectedSpeechProvider.value = $event),
									options: speechProviderOptions.value,
									placeholder: getDefaultPlaceholder(unref(speechProvider)),
									class: "w-full"
								}, null, 8, [
									"modelValue",
									"options",
									"placeholder"
								])]),
								createBaseVNode("div", _hoisted_23$1, [createBaseVNode("label", _hoisted_24$1, [_cache[31] || (_cache[31] = createBaseVNode("div", { "i-lucide:mic": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.speech.model")), 1)]), createVNode(unref(combobox_select_default), {
									modelValue: selectedSpeechModel.value,
									"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => selectedSpeechModel.value = $event),
									options: speechModelOptions.value,
									placeholder: getDefaultPlaceholder(unref(defaultSpeechModel)),
									disabled: !selectedSpeechProvider.value && !unref(speechProvider),
									class: "w-full"
								}, null, 8, [
									"modelValue",
									"options",
									"placeholder",
									"disabled"
								])]),
								createBaseVNode("div", _hoisted_25$1, [createBaseVNode("label", _hoisted_26$1, [_cache[32] || (_cache[32] = createBaseVNode("div", { "i-lucide:music": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.speech.voice")), 1)]), createVNode(unref(combobox_select_default), {
									modelValue: selectedSpeechVoiceId.value,
									"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => selectedSpeechVoiceId.value = $event),
									options: speechVoiceOptions.value,
									placeholder: getDefaultPlaceholder(unref(defaultSpeechVoiceId)),
									disabled: !selectedSpeechProvider.value && !unref(speechProvider),
									class: "w-full"
								}, null, 8, [
									"modelValue",
									"options",
									"placeholder",
									"disabled"
								])]),
								createBaseVNode("div", _hoisted_27$1, [createBaseVNode("label", _hoisted_28$1, [_cache[33] || (_cache[33] = createBaseVNode("div", { "i-solar:ghost-bold-duotone": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.body-model")), 1)]), createVNode(unref(combobox_select_default), {
									modelValue: selectedDisplayModelId.value,
									"onUpdate:modelValue": _cache[12] || (_cache[12] = ($event) => selectedDisplayModelId.value = $event),
									options: displayModelOptions.value,
									placeholder: getDefaultPlaceholder(unref(defaultDisplayModelId)),
									class: "w-full"
								}, null, 8, [
									"modelValue",
									"options",
									"placeholder"
								])])
							])])) : activeTab.value === "settings" ? (openBlock(), createElementBlock("div", _hoisted_29$1, [createBaseVNode("div", _hoisted_30$1, [
								createVNode(unref(field_input_default), {
									modelValue: unref(cardSystemPrompt),
									"onUpdate:modelValue": _cache[13] || (_cache[13] = ($event) => isRef(cardSystemPrompt) ? cardSystemPrompt.value = $event : null),
									label: unref(t)("settings.pages.card.systemprompt"),
									"single-line": false,
									required: true,
									description: unref(t)("settings.pages.card.creation.fields_info.systemprompt")
								}, null, 8, [
									"modelValue",
									"label",
									"description"
								]),
								createVNode(unref(field_input_default), {
									modelValue: unref(cardPostHistoryInstructions),
									"onUpdate:modelValue": _cache[14] || (_cache[14] = ($event) => isRef(cardPostHistoryInstructions) ? cardPostHistoryInstructions.value = $event : null),
									label: unref(t)("settings.pages.card.posthistoryinstructions"),
									"single-line": false,
									required: true,
									description: unref(t)("settings.pages.card.creation.fields_info.posthistoryinstructions")
								}, null, 8, [
									"modelValue",
									"label",
									"description"
								]),
								createVNode(unref(field_input_default), {
									modelValue: unref(cardVersion),
									"onUpdate:modelValue": _cache[15] || (_cache[15] = ($event) => isRef(cardVersion) ? cardVersion.value = $event : null),
									label: unref(t)("settings.pages.card.creation.version"),
									required: true,
									description: unref(t)("settings.pages.card.creation.fields_info.version")
								}, null, 8, [
									"modelValue",
									"label",
									"description"
								])
							])])) : activeTab.value === "artistry" ? (openBlock(), createBlock(CardCreationTabArtistry_default, {
								key: 5,
								"selected-artistry-provider": selectedArtistryProvider.value,
								"onUpdate:selectedArtistryProvider": _cache[16] || (_cache[16] = ($event) => selectedArtistryProvider.value = $event),
								"selected-artistry-model": selectedArtistryModel.value,
								"onUpdate:selectedArtistryModel": _cache[17] || (_cache[17] = ($event) => selectedArtistryModel.value = $event),
								"selected-artistry-prompt-prefix": selectedArtistryPromptPrefix.value,
								"onUpdate:selectedArtistryPromptPrefix": _cache[18] || (_cache[18] = ($event) => selectedArtistryPromptPrefix.value = $event),
								"selected-artistry-widget-instruction": selectedArtistryWidgetInstruction.value,
								"onUpdate:selectedArtistryWidgetInstruction": _cache[19] || (_cache[19] = ($event) => selectedArtistryWidgetInstruction.value = $event),
								"selected-artistry-autonomous-enabled": selectedArtistryAutonomousEnabled.value,
								"onUpdate:selectedArtistryAutonomousEnabled": _cache[20] || (_cache[20] = ($event) => selectedArtistryAutonomousEnabled.value = $event),
								"selected-artistry-autonomous-threshold": selectedArtistryAutonomousThreshold.value,
								"onUpdate:selectedArtistryAutonomousThreshold": _cache[21] || (_cache[21] = ($event) => selectedArtistryAutonomousThreshold.value = $event),
								"selected-artistry-spawn-mode": selectedArtistrySpawnMode.value,
								"onUpdate:selectedArtistrySpawnMode": _cache[22] || (_cache[22] = ($event) => selectedArtistrySpawnMode.value = $event),
								"selected-artistry-config-str": selectedArtistryConfigStr.value,
								"onUpdate:selectedArtistryConfigStr": _cache[23] || (_cache[23] = ($event) => selectedArtistryConfigStr.value = $event),
								"artistry-provider-options": artistryProviderOptions.value,
								"default-artistry-provider-placeholder": getDefaultPlaceholder(unref(defaultArtistryProvider))
							}, null, 8, [
								"selected-artistry-provider",
								"selected-artistry-model",
								"selected-artistry-prompt-prefix",
								"selected-artistry-widget-instruction",
								"selected-artistry-autonomous-enabled",
								"selected-artistry-autonomous-threshold",
								"selected-artistry-spawn-mode",
								"selected-artistry-config-str",
								"artistry-provider-options",
								"default-artistry-provider-placeholder"
							])) : createCommentVNode("", true),
							createBaseVNode("div", _hoisted_31$1, [createVNode(unref(button_default), {
								variant: "secondary",
								icon: "i-solar:undo-left-bold-duotone",
								label: unref(t)("settings.pages.card.cancel"),
								disabled: false,
								onClick: _cache[24] || (_cache[24] = ($event) => modelValue.value = false)
							}, null, 8, ["label"]), createVNode(unref(button_default), {
								variant: "primary",
								icon: "i-solar:check-circle-bold-duotone",
								label: isEditMode.value ? unref(t)("settings.pages.card.save") : unref(t)("settings.pages.card.creation.create"),
								disabled: false,
								onClick: _cache[25] || (_cache[25] = ($event) => saveCard(card.value))
							}, null, 8, ["label"])])
						])]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"]);
		};
	}
}), [["__scopeId", "data-v-aaa24dd1"]]);
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/DeleteCardDialog.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$3 = { class: "flex flex-row justify-end gap-3" };
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/DeleteCardDialog.vue
var DeleteCardDialog_default = /* @__PURE__ */ defineComponent({
	__name: "DeleteCardDialog",
	props: {
		modelValue: { type: Boolean },
		cardName: {}
	},
	emits: [
		"update:modelValue",
		"confirm",
		"cancel"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { t } = useI18n();
		function handleCancel() {
			emit("update:modelValue", false);
			emit("cancel");
		}
		function handleConfirm() {
			emit("update:modelValue", false);
			emit("confirm");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(AlertDialogRoot_default), {
				open: __props.modelValue,
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => emit("update:modelValue", $event))
			}, {
				default: withCtx(() => [createVNode(unref(AlertDialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(AlertDialogOverlay_default), { class: "fixed inset-0 z-100 bg-black/50 data-[state=closed]:animate-fadeOut data-[state=open]:animate-fadeIn" }), createVNode(unref(AlertDialogContent_default), {
						class: "fixed left-1/2 top-1/2 z-100 max-w-md w-full border border-neutral-200 rounded-xl bg-white p-6 shadow-xl -translate-x-1/2 -translate-y-1/2 data-[state=closed]:animate-contentHide data-[state=open]:animate-contentShow dark:border-neutral-700 dark:bg-neutral-800",
						onInteractOutside: _cache[0] || (_cache[0] = withModifiers(() => {}, ["prevent"]))
					}, {
						default: withCtx(() => [
							createVNode(unref(AlertDialogTitle_default), { class: "mb-4 text-xl font-normal" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.card.delete_card")), 1)]),
								_: 1
							}),
							createVNode(unref(AlertDialogDescription_default), { class: "mb-6" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.card.delete_confirmation")) + " ", 1), createBaseVNode("b", null, "\"" + toDisplayString(__props.cardName || "") + "\"", 1)]),
								_: 1
							}),
							createBaseVNode("div", _hoisted_1$3, [createVNode(unref(AlertDialogCancel_default), { "as-child": "" }, {
								default: withCtx(() => [createVNode(unref(button_default), {
									variant: "secondary",
									label: unref(t)("settings.pages.card.cancel"),
									onClick: handleCancel
								}, null, 8, ["label"])]),
								_: 1
							}), createVNode(unref(AlertDialogAction_default), { "as-child": "" }, {
								default: withCtx(() => [createVNode(unref(button_default), {
									variant: "danger",
									label: unref(t)("settings.pages.card.delete"),
									onClick: handleConfirm
								}, null, 8, ["label"])]),
								_: 1
							})])
						]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/CardDetailDialog.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = {
	key: 0,
	class: "w-full flex flex-col gap-5"
};
var _hoisted_2$2 = {
	flex: "~ col",
	"gap-3": ""
};
var _hoisted_3$2 = {
	flex: "~ row",
	"items-center": "",
	"justify-between": ""
};
var _hoisted_4$2 = {
	flex: "~ row",
	"items-center": "",
	"gap-2": ""
};
var _hoisted_5$2 = {
	key: 0,
	class: "flex items-center gap-1 rounded-full bg-primary-100 px-2 py-0.5 text-xs text-primary-600 font-medium dark:bg-primary-900/40 dark:text-primary-400"
};
var _hoisted_6$2 = {
	"mt-1": "",
	"text-sm": "",
	"text-neutral-500": "",
	"dark:text-neutral-400": ""
};
var _hoisted_7$2 = { "font-medium": "" };
var _hoisted_8$2 = {
	flex: "~ row",
	"gap-2": ""
};
var _hoisted_9$2 = { class: "mt-4" };
var _hoisted_10$2 = { class: "border-b border-neutral-200 dark:border-neutral-700" };
var _hoisted_11$2 = { class: "flex justify-center -mb-px sm:justify-start space-x-1" };
var _hoisted_12$2 = ["onClick"];
var _hoisted_13$1 = { class: "flex items-center gap-1" };
var _hoisted_14 = { key: 0 };
var _hoisted_15 = ["innerHTML"];
var _hoisted_16 = { key: 1 };
var _hoisted_17 = ["innerHTML"];
var _hoisted_18 = { key: 2 };
var _hoisted_19 = {
	flex: "~ col",
	"max-h-60": "",
	"gap-4": "",
	"overflow-auto": "",
	"pr-1": "",
	"sm:max-h-80": ""
};
var _hoisted_20 = {
	key: 0,
	flex: "~ col",
	"gap-2": ""
};
var _hoisted_21 = {
	"text-lg": "",
	"text-neutral-500": "",
	"font-medium": "",
	"dark:text-neutral-400": ""
};
var _hoisted_22 = ["innerHTML"];
var _hoisted_23 = { key: 3 };
var _hoisted_24 = {
	grid: "~ cols-1 sm:cols-2",
	"gap-4": ""
};
var _hoisted_25 = {
	flex: "~ col",
	bg: "white/60 dark:black/30",
	"gap-1": "",
	"rounded-lg": "",
	"p-3": "",
	border: "~ neutral-200/50 dark:neutral-700/30",
	transition: "all duration-200",
	hover: "bg-white/80 dark:bg-black/40"
};
var _hoisted_26 = {
	flex: "~ row",
	"items-center": "",
	"gap-2": "",
	"text-sm": "",
	"text-neutral-500": "",
	"dark:text-neutral-400": ""
};
var _hoisted_27 = {
	truncate: "",
	"font-medium": ""
};
var _hoisted_28 = {
	flex: "~ col",
	bg: "white/60 dark:black/30",
	"gap-1": "",
	"rounded-lg": "",
	"p-3": "",
	border: "~ neutral-200/50 dark:neutral-700/30",
	transition: "all duration-200",
	hover: "bg-white/80 dark:bg-black/40"
};
var _hoisted_29 = {
	flex: "~ row",
	"items-center": "",
	"gap-2": "",
	"text-sm": "",
	"text-neutral-500": "",
	"dark:text-neutral-400": ""
};
var _hoisted_30 = {
	truncate: "",
	"font-medium": ""
};
var _hoisted_31 = {
	flex: "~ col",
	bg: "white/60 dark:black/30",
	"gap-1": "",
	"rounded-lg": "",
	"p-3": "",
	border: "~ neutral-200/50 dark:neutral-700/30",
	transition: "all duration-200",
	hover: "bg-white/80 dark:bg-black/40"
};
var _hoisted_32 = {
	flex: "~ row",
	"items-center": "",
	"gap-2": "",
	"text-sm": "",
	"text-neutral-500": "",
	"dark:text-neutral-400": ""
};
var _hoisted_33 = {
	truncate: "",
	"font-medium": ""
};
var _hoisted_34 = {
	flex: "~ col",
	bg: "white/60 dark:black/30",
	"gap-2": "",
	"rounded-lg": "",
	"p-3": "",
	border: "~ neutral-200/50 dark:neutral-700/30",
	transition: "all duration-200",
	hover: "bg-white/80 dark:bg-black/40"
};
var _hoisted_35 = {
	flex: "~ row",
	"items-center": "",
	"gap-2": "",
	"text-sm": "",
	"text-neutral-500": "",
	"dark:text-neutral-400": ""
};
var _hoisted_36 = {
	truncate: "",
	"font-medium": ""
};
var _hoisted_37 = {
	flex: "~ col",
	bg: "white/60 dark:black/30",
	"gap-2": "",
	"rounded-lg": "",
	"p-3": "",
	border: "~ neutral-200/50 dark:neutral-700/30",
	transition: "all duration-200",
	hover: "bg-white/80 dark:bg-black/40"
};
var _hoisted_38 = {
	flex: "~ row",
	"items-center": "",
	"gap-2": "",
	"text-sm": "",
	"text-neutral-500": "",
	"dark:text-neutral-400": ""
};
var _hoisted_39 = {
	truncate: "",
	"font-medium": ""
};
var _hoisted_40 = { key: 4 };
var _hoisted_41 = { class: /* @__PURE__ */ normalizeClass(["mb-6 flex flex-row items-center justify-between gap-4", "border-b border-neutral-100 pb-4 dark:border-neutral-700/50"]) };
var _hoisted_42 = { class: "flex flex-row items-center gap-3" };
var _hoisted_43 = ["disabled"];
var _hoisted_44 = { "w-64": "" };
var _hoisted_45 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex flex-col items-center justify-center",
		"border border-dashed border-neutral-200 rounded-xl",
		"bg-neutral-50/50 py-12 dark:border-neutral-700/50 dark:bg-neutral-900/50"
	])
};
var _hoisted_46 = {
	key: 1,
	class: "grid grid-cols-2 max-h-120 gap-4 overflow-y-auto pr-2 lg:grid-cols-4 sm:grid-cols-3"
};
var _hoisted_47 = ["src"];
var _hoisted_48 = { class: "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" };
var _hoisted_49 = ["onClick"];
var _hoisted_50 = ["onClick"];
var _hoisted_51 = ["onClick"];
var _hoisted_52 = { class: "pointer-events-none absolute bottom-1 left-1 right-1 truncate rounded bg-black/40 px-1.5 py-0.5 text-[9px] text-white/90 backdrop-blur-sm" };
var _hoisted_53 = {
	key: 0,
	class: "absolute left-1 top-1 rounded bg-primary-500 p-1 text-white shadow-lg"
};
var _hoisted_54 = {
	key: 1,
	bg: "neutral-50/50 dark:neutral-900/50",
	"rounded-xl": "",
	"p-8": "",
	"text-center": "",
	border: "~ neutral-200/50 dark:neutral-700/30",
	shadow: "sm"
};
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/CardDetailDialog.vue
var CardDetailDialog_default = /* @__PURE__ */ defineComponent({
	__name: "CardDetailDialog",
	props: {
		modelValue: { type: Boolean },
		cardId: {},
		initialTab: {}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { t } = useI18n();
		const cardStore = useAiriCardStore();
		const consciousnessStore = useConsciousnessStore();
		const speechStore = useSpeechStore();
		const backgroundStore = useBackgroundStore();
		const { removeCard } = cardStore;
		const { activeCardId } = storeToRefs(cardStore);
		const { activeProvider: consciousnessProvider, activeModel: defaultConsciousnessModel } = storeToRefs(consciousnessStore);
		const { activeSpeechProvider: speechProvider, activeSpeechModel: defaultSpeechModel, activeSpeechVoiceId: defaultVoiceId } = storeToRefs(speechStore);
		const isRefreshingGallery = ref(false);
		const selectedCard = computed(() => {
			if (!props.cardId) return void 0;
			return cardStore.getCard(props.cardId);
		});
		const journalEntries = computed(() => {
			return backgroundStore.getCharacterJournalEntries(props.cardId);
		});
		const moduleSettings = computed(() => {
			if (!selectedCard.value || !selectedCard.value.extensions?.airi?.modules) return {
				consciousnessProvider: "",
				consciousness: "",
				speechProvider: "",
				speech: "",
				voice: ""
			};
			const airiExt = selectedCard.value.extensions.airi.modules;
			return {
				consciousnessProvider: airiExt.consciousness?.provider || "",
				consciousness: airiExt.consciousness?.model || "",
				speechProvider: airiExt.speech?.provider || "",
				speech: airiExt.speech?.model || "",
				voice: airiExt.speech?.voice_id || ""
			};
		});
		const characterSettings = computed(() => {
			if (!selectedCard.value) return {};
			return {
				personality: selectedCard.value.personality,
				scenario: selectedCard.value.scenario,
				systemPrompt: selectedCard.value.systemPrompt,
				postHistoryInstructions: selectedCard.value.postHistoryInstructions
			};
		});
		const isActive = computed(() => props.cardId === activeCardId.value);
		const isActivating = ref(false);
		function handleActivate() {
			isActivating.value = true;
			setTimeout(() => {
				activeCardId.value = props.cardId;
				isActivating.value = false;
			}, 300);
		}
		function highlightTagToHtml(text) {
			return purify.sanitize(text?.replace(/\{\{(.*?)\}\}/g, "<span class=\"bg-primary-500/20 inline-block\">{{ $1 }}</span>").trim());
		}
		const showDeleteConfirm = ref(false);
		function handleDeleteConfirm() {
			if (selectedCard.value) {
				removeCard(props.cardId);
				emit("update:modelValue", false);
			}
			showDeleteConfirm.value = false;
		}
		const backgroundOptions = computed(() => {
			const backgrounds = backgroundStore.getCharacterBackgrounds(props.cardId);
			return [{
				value: "none",
				label: t("settings.pages.card.creation.none")
			}, ...backgrounds.map((bg) => ({
				value: bg.id,
				label: bg.type === "journal" ? `Journal: ${bg.title}` : bg.title
			}))];
		});
		const activeBackgroundId = computed({
			get: () => selectedCard.value?.extensions?.airi?.modules?.activeBackgroundId || "none",
			set: async (val) => {
				if (!selectedCard.value) return;
				const extension = JSON.parse(JSON.stringify(selectedCard.value.extensions));
				if (!extension.airi.modules) extension.airi.modules = {};
				extension.airi.modules.activeBackgroundId = val;
				cardStore.updateCard(props.cardId, {
					...selectedCard.value,
					extensions: extension
				});
			}
		});
		const activeTabId = ref("");
		const tabs = computed(() => {
			const availableTabs = [];
			if (selectedCard.value?.description) availableTabs.push({
				id: "description",
				label: t("settings.pages.card.description_label"),
				icon: "i-solar:document-text-linear"
			});
			if (selectedCard.value?.notes) availableTabs.push({
				id: "notes",
				label: t("settings.pages.card.creator_notes"),
				icon: "i-solar:notes-linear"
			});
			if (Object.values(characterSettings.value).some((value) => !!value)) availableTabs.push({
				id: "character",
				label: t("settings.pages.card.character"),
				icon: "i-solar:user-rounded-linear"
			});
			availableTabs.push({
				id: "modules",
				label: t("settings.pages.card.modules"),
				icon: "i-solar:tuning-square-linear"
			});
			availableTabs.push({
				id: "gallery",
				label: "Gallery",
				icon: "i-solar:gallery-linear"
			});
			return availableTabs;
		});
		async function handleSetAsBackground(entry) {
			activeBackgroundId.value = entry.id;
		}
		async function handleDeleteEntry(id) {
			if (confirm("Are you sure you want to delete this image from the journal?")) await backgroundStore.removeBackground(id);
		}
		async function handleRefreshGallery() {
			isRefreshingGallery.value = true;
			try {
				await backgroundStore.initializeStore();
			} finally {
				isRefreshingGallery.value = false;
			}
		}
		async function handleDownloadEntry(id, title) {
			const url = backgroundStore.getBackgroundUrl(id);
			if (!url) return;
			const link = document.createElement("a");
			link.href = url;
			link.download = `${title || "image"}.png`;
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
		}
		const activeTab = computed({
			get: () => {
				if (!tabs.value.some((tab) => tab.id === activeTabId.value)) {
					if (props.initialTab && tabs.value.some((tab) => tab.id === props.initialTab)) return props.initialTab;
					return tabs.value[0]?.id || "";
				}
				return activeTabId.value;
			},
			set: (value) => {
				activeTabId.value = value;
			}
		});
		watch(() => props.modelValue, (isOpen) => {
			if (isOpen) if (props.initialTab && tabs.value.some((tab) => tab.id === props.initialTab)) activeTabId.value = props.initialTab;
			else activeTabId.value = "";
		});
		function getDefaultPlaceholder(defaultValue) {
			return defaultValue ? `${t("settings.pages.card.creation.use_default")} (${defaultValue})` : t("settings.pages.card.creation.use_default_not_configured");
		}
		function getModuleDisplayValue(value, defaultValue) {
			return value || getDefaultPlaceholder(defaultValue);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createVNode(unref(DialogRoot_default), {
				open: __props.modelValue,
				"onUpdate:open": _cache[3] || (_cache[3] = ($event) => emit("update:modelValue", $event))
			}, {
				default: withCtx(() => [createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(DialogOverlay_default), { class: "fixed inset-0 z-100 bg-black/50 backdrop-blur-sm data-[state=closed]:animate-fadeOut data-[state=open]:animate-fadeIn" }), createVNode(unref(DialogContent_default), {
						class: "fixed left-1/2 top-1/2 z-100 m-0 max-h-[90vh] max-w-6xl w-[92vw] flex flex-col overflow-auto border border-neutral-200 rounded-xl bg-white p-5 shadow-xl 2xl:w-[60vw] lg:w-[80vw] md:w-[85vw] xl:w-[70vw] -translate-x-1/2 -translate-y-1/2 data-[state=closed]:animate-contentHide data-[state=open]:animate-contentShow dark:border-neutral-700 dark:bg-neutral-800 sm:p-6",
						onInteractOutside: _cache[2] || (_cache[2] = withModifiers(() => {}, ["prevent"]))
					}, {
						default: withCtx(() => [selectedCard.value ? (openBlock(), createElementBlock("div", _hoisted_1$2, [createBaseVNode("div", _hoisted_2$2, [
							createBaseVNode("div", _hoisted_3$2, [createBaseVNode("div", null, [createBaseVNode("div", _hoisted_4$2, [createVNode(unref(DialogTitle_default), {
								"text-2xl": "",
								"font-normal": "",
								class: "from-primary-500 to-primary-400 bg-gradient-to-r bg-clip-text text-transparent"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(selectedCard.value.name), 1)]),
								_: 1
							}), isActive.value ? (openBlock(), createElementBlock("div", _hoisted_5$2, [_cache[6] || (_cache[6] = createBaseVNode("div", {
								"i-solar:check-circle-bold-duotone": "",
								"text-xs": ""
							}, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.active_badge")), 1)])) : createCommentVNode("", true)]), createBaseVNode("div", _hoisted_6$2, [createTextVNode(" v" + toDisplayString(selectedCard.value.version) + " ", 1), selectedCard.value.creator ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(" · " + toDisplayString(unref(t)("settings.pages.card.created_by")) + " ", 1), createBaseVNode("span", _hoisted_7$2, toDisplayString(selectedCard.value.creator), 1)], 64)) : createCommentVNode("", true)])]), createBaseVNode("div", _hoisted_8$2, [createVNode(unref(button_default), {
								variant: "primary",
								icon: isActive.value ? "i-solar:check-circle-bold-duotone" : "i-solar:play-circle-broken",
								label: isActive.value ? unref(t)("settings.pages.card.active") : unref(t)("settings.pages.card.activate"),
								disabled: isActive.value,
								class: normalizeClass({ "animate-pulse": isActivating.value }),
								onClick: handleActivate
							}, null, 8, [
								"icon",
								"label",
								"disabled",
								"class"
							]), createVNode(unref(button_default), {
								variant: "secondary",
								icon: "i-solar:close-circle-bold-duotone",
								label: unref(t)("settings.pages.card.cancel"),
								onClick: _cache[0] || (_cache[0] = ($event) => emit("update:modelValue", false))
							}, null, 8, ["label"])])]),
							createBaseVNode("div", _hoisted_9$2, [createBaseVNode("div", _hoisted_10$2, [createBaseVNode("div", _hoisted_11$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(tabs.value, (tab) => {
								return openBlock(), createElementBlock("button", {
									key: tab.id,
									class: normalizeClass(["px-4 py-2 text-sm font-medium", [activeTab.value === tab.id ? "text-primary-600 dark:text-primary-400 border-b-2 border-primary-500 dark:border-primary-400" : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300"]]),
									onClick: ($event) => activeTab.value = tab.id
								}, [createBaseVNode("div", _hoisted_13$1, [createBaseVNode("div", { class: normalizeClass(tab.icon) }, null, 2), createTextVNode(" " + toDisplayString(tab.label), 1)])], 10, _hoisted_12$2);
							}), 128))])])]),
							activeTab.value === "notes" && selectedCard.value.notes ? (openBlock(), createElementBlock("div", _hoisted_14, [createBaseVNode("div", {
								bg: "white/60 dark:black/30",
								border: "~ neutral-200/50 dark:neutral-700/30",
								"max-h-60": "",
								"overflow-auto": "",
								"whitespace-pre-line": "",
								"rounded-lg": "",
								"p-4": "",
								"text-neutral-700": "",
								"sm:max-h-80": "",
								"dark:text-neutral-300": "",
								transition: "all duration-200",
								hover: "bg-white/80 dark:bg-black/40",
								innerHTML: highlightTagToHtml(selectedCard.value.notes)
							}, null, 8, _hoisted_15)])) : createCommentVNode("", true),
							activeTab.value === "description" && selectedCard.value.description ? (openBlock(), createElementBlock("div", _hoisted_16, [createBaseVNode("div", {
								bg: "white/60 dark:black/30",
								"max-h-60": "",
								"overflow-auto": "",
								"whitespace-pre-line": "",
								"rounded-lg": "",
								"p-4": "",
								"sm:max-h-80": "",
								text: "neutral-600 dark:neutral-300",
								border: "~ neutral-200/50 dark:neutral-700/30",
								innerHTML: highlightTagToHtml(selectedCard.value.description)
							}, null, 8, _hoisted_17)])) : createCommentVNode("", true),
							activeTab.value === "character" && Object.values(characterSettings.value).some((value) => !!value) ? (openBlock(), createElementBlock("div", _hoisted_18, [createBaseVNode("div", _hoisted_19, [(openBlock(true), createElementBlock(Fragment, null, renderList(characterSettings.value, (value, key) => {
								return openBlock(), createElementBlock(Fragment, { key }, [value ? (openBlock(), createElementBlock("div", _hoisted_20, [createBaseVNode("h2", _hoisted_21, toDisplayString(unref(t)(`settings.pages.card.${key.toLowerCase()}`)), 1), createBaseVNode("div", {
									bg: "white/60 dark:black/30",
									border: "~ neutral-200/50 dark:neutral-700/30",
									transition: "all duration-200",
									hover: "bg-white/80 dark:bg-black/40",
									"max-h-none": "",
									"overflow-auto": "",
									"whitespace-pre-line": "",
									"rounded-lg": "",
									"p-3": "",
									"text-neutral-700": "",
									"dark:text-neutral-300": "",
									innerHTML: highlightTagToHtml(value)
								}, null, 8, _hoisted_22)])) : createCommentVNode("", true)], 64);
							}), 128))])])) : createCommentVNode("", true),
							activeTab.value === "modules" ? (openBlock(), createElementBlock("div", _hoisted_23, [createBaseVNode("div", _hoisted_24, [
								createBaseVNode("div", _hoisted_25, [createBaseVNode("span", _hoisted_26, [_cache[7] || (_cache[7] = createBaseVNode("div", { "i-lucide:brain": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.chat.provider")), 1)]), createBaseVNode("div", _hoisted_27, toDisplayString(getModuleDisplayValue(moduleSettings.value.consciousnessProvider, unref(consciousnessProvider))), 1)]),
								createBaseVNode("div", _hoisted_28, [createBaseVNode("span", _hoisted_29, [_cache[8] || (_cache[8] = createBaseVNode("div", { "i-lucide:ghost": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.consciousness.model")), 1)]), createBaseVNode("div", _hoisted_30, toDisplayString(getModuleDisplayValue(moduleSettings.value.consciousness, unref(defaultConsciousnessModel))), 1)]),
								createBaseVNode("div", _hoisted_31, [createBaseVNode("span", _hoisted_32, [_cache[9] || (_cache[9] = createBaseVNode("div", { "i-lucide:radio": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.speech.provider")), 1)]), createBaseVNode("div", _hoisted_33, toDisplayString(getModuleDisplayValue(moduleSettings.value.speechProvider, unref(speechProvider))), 1)]),
								createBaseVNode("div", _hoisted_34, [createBaseVNode("span", _hoisted_35, [_cache[10] || (_cache[10] = createBaseVNode("div", { "i-lucide:mic": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.speech.model")), 1)]), createBaseVNode("div", _hoisted_36, toDisplayString(getModuleDisplayValue(moduleSettings.value.speech, unref(defaultSpeechModel))), 1)]),
								createBaseVNode("div", _hoisted_37, [createBaseVNode("span", _hoisted_38, [_cache[11] || (_cache[11] = createBaseVNode("div", { "i-lucide:music": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.speech.voice")), 1)]), createBaseVNode("div", _hoisted_39, toDisplayString(getModuleDisplayValue(moduleSettings.value.voice, unref(defaultVoiceId))), 1)])
							])])) : createCommentVNode("", true),
							activeTab.value === "gallery" ? (openBlock(), createElementBlock("div", _hoisted_40, [createBaseVNode("div", _hoisted_41, [createBaseVNode("div", _hoisted_42, [_cache[12] || (_cache[12] = createBaseVNode("div", { class: "flex flex-col gap-1" }, [createBaseVNode("h3", {
								"text-sm": "",
								"font-medium": ""
							}, " Pinned Background "), createBaseVNode("p", {
								"text-xs": "",
								"text-neutral-500": ""
							}, " Select the image to show when this character is active. ")], -1)), createBaseVNode("button", {
								class: normalizeClass([
									"flex items-center justify-center size-7 rounded-md",
									"bg-neutral-100 dark:bg-neutral-800 text-neutral-500",
									"hover:bg-neutral-200 dark:hover:bg-neutral-700 hover:text-neutral-700 dark:hover:text-neutral-300",
									"transition-all duration-200 active:scale-90"
								]),
								disabled: isRefreshingGallery.value,
								title: "Refresh gallery",
								onClick: handleRefreshGallery
							}, [createBaseVNode("div", { class: normalizeClass(["i-lucide:refresh-cw text-sm", { "animate-spin": isRefreshingGallery.value }]) }, null, 2)], 8, _hoisted_43)]), createBaseVNode("div", _hoisted_44, [createVNode(unref(select_default), {
								modelValue: activeBackgroundId.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => activeBackgroundId.value = $event),
								options: backgroundOptions.value,
								placeholder: "Select background"
							}, null, 8, ["modelValue", "options"])])]), journalEntries.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_45, [..._cache[13] || (_cache[13] = [createBaseVNode("div", { class: "i-solar:gallery-wide-broken mb-3 text-5xl text-neutral-300 dark:text-neutral-600" }, null, -1), createBaseVNode("p", { class: "text-neutral-500 dark:text-neutral-400" }, " No images in the journal yet. ", -1)])])) : (openBlock(), createElementBlock("div", _hoisted_46, [(openBlock(true), createElementBlock(Fragment, null, renderList(journalEntries.value, (entry) => {
								return openBlock(), createElementBlock("div", {
									key: entry.id,
									class: normalizeClass(["group relative aspect-square overflow-hidden border border-neutral-200 rounded-lg bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900", { "ring-2 ring-primary-500 border-primary-500": activeBackgroundId.value === entry.id }])
								}, [
									createBaseVNode("img", {
										src: unref(backgroundStore).getBackgroundUrl(entry.id) ?? void 0,
										class: "h-full w-full object-cover transition-transform duration-300 group-hover:scale-110",
										loading: "lazy"
									}, null, 8, _hoisted_47),
									createBaseVNode("div", _hoisted_48, [
										createBaseVNode("button", {
											class: normalizeClass(["flex items-center gap-1 rounded-full px-3 py-1.5 text-[10px] text-white font-bold backdrop-blur-md transition-all active:scale-95", activeBackgroundId.value === entry.id ? "bg-primary-500 hover:bg-primary-600" : "bg-white/20 hover:bg-white/30"]),
											onClick: ($event) => handleSetAsBackground(entry)
										}, [createBaseVNode("div", { class: normalizeClass(activeBackgroundId.value === entry.id ? "i-solar:pin-bold" : "i-solar:pin-linear") }, null, 2), createTextVNode(" " + toDisplayString(activeBackgroundId.value === entry.id ? "ACTIVE BG" : "SET AS BG"), 1)], 10, _hoisted_49),
										createBaseVNode("button", {
											class: "flex items-center gap-1 rounded-full bg-blue-500/80 px-3 py-1.5 text-[10px] text-white font-bold backdrop-blur-md transition-all active:scale-95 hover:bg-blue-500",
											onClick: ($event) => handleDownloadEntry(entry.id, entry.title)
										}, [..._cache[14] || (_cache[14] = [createBaseVNode("div", { class: "i-solar:download-square-linear" }, null, -1), createTextVNode(" DOWNLOAD ", -1)])], 8, _hoisted_50),
										createBaseVNode("button", {
											class: "flex items-center gap-1 rounded-full bg-red-500/80 px-3 py-1.5 text-[10px] text-white font-bold backdrop-blur-md transition-all active:scale-95 hover:bg-red-500",
											onClick: ($event) => handleDeleteEntry(entry.id)
										}, [..._cache[15] || (_cache[15] = [createBaseVNode("div", { class: "i-solar:trash-bin-trash-linear" }, null, -1), createTextVNode(" DELETE ", -1)])], 8, _hoisted_51)
									]),
									createBaseVNode("div", _hoisted_52, toDisplayString(entry.title), 1),
									activeBackgroundId.value === entry.id ? (openBlock(), createElementBlock("div", _hoisted_53, [..._cache[16] || (_cache[16] = [createBaseVNode("div", { class: "i-solar:pin-bold text-[10px]" }, null, -1)])])) : createCommentVNode("", true)
								], 2);
							}), 128))]))])) : createCommentVNode("", true)
						])])) : (openBlock(), createElementBlock("div", _hoisted_54, [_cache[17] || (_cache[17] = createBaseVNode("div", {
							"i-solar:card-search-broken": "",
							"mx-auto": "",
							"mb-3": "",
							"text-6xl": "",
							"text-neutral-400": ""
						}, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.card.card_not_found")), 1)]))]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"]), createVNode(DeleteCardDialog_default, {
				modelValue: showDeleteConfirm.value,
				"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => showDeleteConfirm.value = $event),
				"card-name": selectedCard.value?.name,
				onConfirm: handleDeleteConfirm,
				onCancel: _cache[5] || (_cache[5] = ($event) => showDeleteConfirm.value = false)
			}, null, 8, ["modelValue", "card-name"])], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/CardListItem.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = {
	relative: "",
	flex: "~ col 1",
	"justify-between": "",
	"gap-3": "",
	"overflow-hidden": "",
	"rounded-lg": "",
	bg: "white dark:neutral-900",
	"p-5": "",
	transition: "all ease-in-out duration-400",
	after: "content-empty absolute inset-0 z--2 w-full h-full bg-dotted-[neutral-200/80] bg-size-10px mask-image-[linear-gradient(165deg,white_30%,transparent_50%)] transition-all duration-400 ease-in-out",
	hover: "after:bg-dotted-[primary-300/50] dark:after:bg-dotted-[primary-200/20] text-primary-600/80 dark:text-primary-300/80"
};
var _hoisted_2$1 = {
	"z-1": "",
	flex: "",
	"items-start": "",
	"justify-between": "",
	"gap-2": ""
};
var _hoisted_3$1 = {
	"flex-1": "",
	truncate: "",
	"text-lg": "",
	"font-normal": ""
};
var _hoisted_4$1 = {
	flex: "",
	"shrink-0": "",
	"items-center": "",
	"gap-2": ""
};
var _hoisted_5$1 = {
	key: 0,
	"rounded-md": "",
	"p-1": "",
	bg: "primary-100 dark:primary-900/40",
	text: "primary-600 dark:primary-400"
};
var _hoisted_6$1 = {
	key: 0,
	"line-clamp-3": "",
	"min-h-40px": "",
	"flex-1": "",
	"text-sm": "",
	text: "neutral-500 dark:neutral-400"
};
var _hoisted_7$1 = {
	"z-1": "",
	flex: "",
	"items-center": "",
	"justify-between": "",
	"text-xs": "",
	text: "neutral-500 dark:neutral-400"
};
var _hoisted_8$1 = {
	flex: "",
	"items-center": "",
	"gap-1.5": ""
};
var _hoisted_9$1 = {
	flex: "",
	"items-center": "",
	"gap-0.5": ""
};
var _hoisted_10$1 = {
	flex: "",
	"items-center": "",
	"gap-0.5": ""
};
var _hoisted_11$1 = {
	flex: "",
	"items-center": "",
	"justify-end": "",
	"px-2": "",
	"py-1.5": ""
};
var _hoisted_12$1 = ["disabled"];
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/components/CardListItem.vue
var CardListItem_default = /* @__PURE__ */ defineComponent({
	__name: "CardListItem",
	props: {
		id: {},
		name: {},
		description: {},
		isActive: { type: Boolean },
		isSelected: { type: Boolean },
		version: {},
		consciousnessModel: {},
		voiceModel: {}
	},
	emits: [
		"select",
		"activate",
		"delete",
		"edit"
	],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(cursor_floating_default), {
				relative: "",
				"min-h-120px": "",
				flex: "~ col",
				"cursor-pointer": "",
				"overflow-hidden": "",
				"rounded-xl": "",
				class: normalizeClass([__props.isSelected ? "border-2 border-primary-400 dark:border-primary-600" : "border-2 border-neutral-100 dark:border-neutral-800/25"]),
				bg: "neutral-200/50 dark:neutral-800/50",
				"drop-shadow": "none hover:[0px_4px_4px_rgba(220,220,220,0.4)] active:[0px_0px_0px_rgba(220,220,220,0.25)] dark:hover:none",
				transition: "all ease-in-out duration-400",
				before: "content-empty absolute inset-0 z-0 w-25% h-full transition-all duration-400 ease-in-out bg-gradient-to-r from-primary-500/0 to-primary-500/0 dark:from-primary-400/0 dark:to-primary-400/0 mask-image-[linear-gradient(120deg,white_100%)] opacity-0",
				hover: "before:opacity-100 before:bg-gradient-to-r before:from-primary-500/20 before:via-primary-500/10 before:to-transparent before:dark:from-primary-400/20 before:dark:via-primary-400/10 before:dark:to-transparent",
				onClick: _cache[3] || (_cache[3] = ($event) => emit("select"))
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_1$1, [
					createBaseVNode("div", _hoisted_2$1, [createBaseVNode("h3", _hoisted_3$1, toDisplayString(__props.name), 1), createBaseVNode("div", _hoisted_4$1, [createBaseVNode("button", {
						"rounded-lg": "",
						"p-1": "",
						"text-neutral-500": "",
						"transition-colors": "",
						"dark:text-neutral-400": "",
						hover: "bg-neutral-200 dark:bg-neutral-700/50",
						title: "Edit card",
						onClick: _cache[0] || (_cache[0] = withModifiers(($event) => emit("edit"), ["stop"]))
					}, [..._cache[4] || (_cache[4] = [createBaseVNode("div", {
						"i-solar:pen-2-bold-duotone": "",
						"text-sm": ""
					}, null, -1)])]), __props.isActive ? (openBlock(), createElementBlock("div", _hoisted_5$1, [..._cache[5] || (_cache[5] = [createBaseVNode("div", {
						"i-solar:check-circle-bold-duotone": "",
						"text-sm": ""
					}, null, -1)])])) : createCommentVNode("", true)])]),
					__props.description ? (openBlock(), createElementBlock("p", _hoisted_6$1, toDisplayString(__props.description), 1)) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_7$1, [createBaseVNode("div", null, "v" + toDisplayString(__props.version), 1), createBaseVNode("div", _hoisted_8$1, [createBaseVNode("div", _hoisted_9$1, [_cache[6] || (_cache[6] = createBaseVNode("div", {
						"i-lucide:ghost": "",
						"text-xs": ""
					}, null, -1)), createBaseVNode("span", null, toDisplayString(__props.consciousnessModel), 1)]), createBaseVNode("div", _hoisted_10$1, [_cache[7] || (_cache[7] = createBaseVNode("div", {
						"i-lucide:mic": "",
						"text-xs": ""
					}, null, -1)), createBaseVNode("span", null, toDisplayString(__props.voiceModel), 1)])])])
				]), createBaseVNode("div", _hoisted_11$1, [createBaseVNode("button", {
					"rounded-lg": "",
					"p-1.5": "",
					"transition-colors": "",
					hover: "bg-neutral-200 dark:bg-neutral-700/50",
					disabled: __props.isActive,
					onClick: _cache[1] || (_cache[1] = withModifiers(($event) => emit("activate"), ["stop"]))
				}, [createBaseVNode("div", { class: normalizeClass([__props.isActive ? "i-solar:check-circle-bold-duotone text-primary-500 dark:text-primary-400" : "i-solar:play-circle-broken text-neutral-500 dark:text-neutral-400"]) }, null, 2)], 8, _hoisted_12$1), __props.id !== "default" ? (openBlock(), createElementBlock("button", {
					key: 0,
					"rounded-lg": "",
					"p-1.5": "",
					"transition-colors": "",
					hover: "bg-neutral-200 dark:bg-neutral-700/50",
					onClick: _cache[2] || (_cache[2] = withModifiers(($event) => emit("delete"), ["stop"]))
				}, [..._cache[8] || (_cache[8] = [createBaseVNode("div", {
					"i-solar:trash-bin-trash-linear": "",
					text: "neutral-500 dark:neutral-400"
				}, null, -1)])])) : createCommentVNode("", true)])]),
				_: 1
			}, 8, ["class"]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	"rounded-xl": "",
	"p-4": "",
	flex: "~ col gap-4"
};
var _hoisted_2 = {
	flex: "~ row",
	"flex-wrap": "",
	"items-center": "",
	"justify-between": "",
	"gap-4": ""
};
var _hoisted_3 = {
	class: "relative min-w-[200px] flex-1",
	"inline-flex": "~",
	"w-full": "",
	"items-center": ""
};
var _hoisted_4 = ["placeholder"];
var _hoisted_5 = { class: "relative flex flex-row justify-start gap-2 lg:flex-col" };
var _hoisted_6 = { class: "top-[-32px] whitespace-nowrap text-sm text-neutral-500 leading-10 lg:absolute dark:text-neutral-400" };
var _hoisted_7 = {
	key: 0,
	flex: "",
	"flex-col": "",
	"items-center": ""
};
var _hoisted_8 = {
	"font-medium": "",
	text: "neutral-600 dark:neutral-300"
};
var _hoisted_9 = {
	text: "neutral-500 dark:neutral-400",
	"mt-2": "",
	"text-sm": ""
};
var _hoisted_10 = {
	key: 1,
	flex: "",
	"flex-col": "",
	"items-center": ""
};
var _hoisted_11 = {
	"font-medium": "",
	text: "primary-600 dark:primary-300"
};
var _hoisted_12 = {
	key: 1,
	class: "col-span-full rounded-xl p-8 text-center",
	border: "~ neutral-200/50 dark:neutral-700/30",
	bg: "neutral-50/50 dark:neutral-900/50"
};
var _hoisted_13 = {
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
	"size-60": "",
	flex: "",
	"items-center": "",
	"justify-center": ""
};
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const { t } = useI18n();
		const cardStore = useAiriCardStore();
		const { addCard, removeCard } = cardStore;
		const { cards, activeCardId } = storeToRefs(cardStore);
		const route = useRoute();
		const router = useRouter();
		const selectedCardId = ref("");
		const editingCardId = ref("");
		const initialTabId = ref("");
		const isCardDialogOpen = ref(false);
		const isCardCreationDialogOpen = ref(false);
		const searchQuery = ref("");
		const sortOption = ref("nameAsc");
		const inputFiles = ref([]);
		watch(inputFiles, async (newFiles) => {
			const file = newFiles[0];
			if (!file) return;
			try {
				const content = await file.text();
				selectedCardId.value = addCard(JSON.parse(content));
				isCardDialogOpen.value = true;
			} catch (error) {
				console.error("Error processing card file:", error);
			}
		});
		const cardsArray = computed(() => Array.from(cards.value.entries()).map(([id, card]) => ({
			id,
			name: card.name,
			description: card.description
		})));
		const filteredCards = computed(() => {
			if (!searchQuery.value) return cardsArray.value;
			const query = searchQuery.value.toLowerCase();
			return cardsArray.value.filter((item) => item.name.toLowerCase().includes(query) || item.description && item.description.toLowerCase().includes(query));
		});
		const sortedFilteredCards = computed(() => {
			const sorted = [...filteredCards.value];
			if (sortOption.value === "nameAsc") return sorted.sort((a, b) => a.name.localeCompare(b.name));
			else if (sortOption.value === "nameDesc") return sorted.sort((a, b) => b.name.localeCompare(a.name));
			else if (sortOption.value === "recent") return sorted.sort((a, b) => b.id.localeCompare(a.id));
			else return sorted;
		});
		const showDeleteConfirm = ref(false);
		const cardToDelete = ref(null);
		function handleDeleteConfirm() {
			if (cardToDelete.value) {
				removeCard(cardToDelete.value);
				cardToDelete.value = null;
				showDeleteConfirm.value = false;
			}
		}
		function confirmDelete(id) {
			cardToDelete.value = id;
			showDeleteConfirm.value = true;
		}
		function handleSelectCard(cardId) {
			if (!cards.value.has(cardId)) {
				console.error(`Card with id ${cardId} not found`);
				return;
			}
			selectedCardId.value = cardId;
			isCardDialogOpen.value = true;
		}
		function handleEditCard(cardId) {
			if (!cards.value.has(cardId)) {
				console.error(`Card with id ${cardId} not found`);
				return;
			}
			editingCardId.value = cardId;
			isCardCreationDialogOpen.value = true;
		}
		function handleCardCreationDialog() {
			editingCardId.value = "";
			isCardCreationDialogOpen.value = true;
		}
		function activateCard(id) {
			activeCardId.value = id;
		}
		watch(isCardCreationDialogOpen, (isOpen) => {
			if (!isOpen) {
				editingCardId.value = "";
				initialTabId.value = "";
			}
		});
		watch(isCardDialogOpen, (isOpen) => {
			if (!isOpen) initialTabId.value = "";
		});
		watch(() => [route.query.cardId, route.query.tab], ([cardId, tab]) => {
			if (!cardId || typeof cardId !== "string" || !cards.value.has(cardId)) return;
			const targetTab = typeof tab === "string" ? tab : "";
			selectedCardId.value = cardId;
			initialTabId.value = targetTab;
			if ([
				"gallery",
				"description",
				"notes",
				"character"
			].includes(targetTab)) {
				isCardDialogOpen.value = true;
				isCardCreationDialogOpen.value = false;
			} else if ([
				"artistry",
				"identity",
				"behavior",
				"modules",
				"settings"
			].includes(targetTab)) {
				editingCardId.value = cardId;
				isCardCreationDialogOpen.value = true;
				isCardDialogOpen.value = false;
			} else {
				isCardDialogOpen.value = true;
				isCardCreationDialogOpen.value = false;
			}
			router.replace({ query: {} });
		}, { immediate: true });
		function getVersionNumber(id) {
			return cards.value.get(id)?.version || "1.0.0";
		}
		function getModuleShortName(id, module) {
			const card = cards.value.get(id);
			if (!card || !card.extensions?.airi?.modules) return "default";
			const airiExt = card.extensions.airi.modules;
			if (module === "consciousness") return airiExt.consciousness?.model ? airiExt.consciousness.model.split("-").pop() || "default" : "default";
			else if (module === "voice") return airiExt.speech?.voice_id || "default";
			return "default";
		}
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock(Fragment, null, [
				createBaseVNode("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [_cache[7] || (_cache[7] = createBaseVNode("div", { class: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3" }, [createBaseVNode("div", {
					"i-solar:magnifer-line-duotone": "",
					class: "text-neutral-500 dark:text-neutral-400"
				})], -1)), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchQuery.value = $event),
					type: "search",
					class: "w-full rounded-xl p-2.5 pl-10 text-sm outline-none",
					border: "focus:primary-100 dark:focus:primary-400/50 2 solid neutral-200 dark:neutral-800",
					transition: "all duration-200 ease-in-out",
					bg: "white dark:neutral-900",
					placeholder: unref(t)("settings.pages.card.search")
				}, null, 8, _hoisted_4), [[vModelText, searchQuery.value]])]), createBaseVNode("div", _hoisted_5, [createBaseVNode("div", _hoisted_6, toDisplayString(unref(t)("settings.pages.card.sort_by")) + ": ", 1), createVNode(unref(combobox_select_default), {
					modelValue: sortOption.value,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => sortOption.value = $event),
					options: [
						{
							value: "nameAsc",
							label: unref(t)("settings.pages.card.name_asc")
						},
						{
							value: "nameDesc",
							label: unref(t)("settings.pages.card.name_desc")
						},
						{
							value: "recent",
							label: unref(t)("settings.pages.card.recent")
						}
					],
					placeholder: "Select sort option",
					class: "min-w-[150px]"
				}, null, 8, ["modelValue", "options"])])]), createBaseVNode("div", { class: normalizeClass(["mt-4", { "grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4 grid-auto-rows-[minmax(min-content,max-content)] grid-auto-flow-dense sm:grid-cols-[repeat(auto-fill,minmax(240px,1fr))] sm:gap-5 md:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(250px,1fr))]": unref(cards).size > 0 }]) }, [
					createVNode(unref(input_file_card_default), {
						modelValue: inputFiles.value,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => inputFiles.value = $event),
						accept: "*.json"
					}, {
						default: withCtx(({ isDragging }) => [!isDragging ? (openBlock(), createElementBlock("div", _hoisted_7, [
							_cache[8] || (_cache[8] = createBaseVNode("div", {
								"i-solar:upload-square-line-duotone": "",
								"mb-4": "",
								"text-5xl": "",
								text: "neutral-400 dark:neutral-500"
							}, null, -1)),
							createBaseVNode("p", _hoisted_8, toDisplayString(unref(t)("settings.pages.card.upload")), 1),
							createBaseVNode("p", _hoisted_9, toDisplayString(unref(t)("settings.pages.card.upload_desc")), 1)
						])) : (openBlock(), createElementBlock("div", _hoisted_10, [_cache[9] || (_cache[9] = createBaseVNode("div", {
							"i-solar:upload-minimalistic-bold": "",
							class: "mb-2 text-5xl text-primary-500 dark:text-primary-400"
						}, null, -1)), createBaseVNode("p", _hoisted_11, toDisplayString(unref(t)("settings.pages.card.drop_here")), 1)]))]),
						_: 1
					}, 8, ["modelValue"]),
					createVNode(CardCreate_default, { onClick: handleCardCreationDialog }),
					unref(cards).size > 0 ? (openBlock(true), createElementBlock(Fragment, { key: 0 }, renderList(sortedFilteredCards.value, (item) => {
						return openBlock(), createBlock(CardListItem_default, {
							id: item.id,
							key: item.id,
							name: item.name,
							description: item.description,
							"is-active": item.id === unref(activeCardId),
							"is-selected": item.id === selectedCardId.value && isCardDialogOpen.value,
							version: getVersionNumber(item.id),
							"consciousness-model": getModuleShortName(item.id, "consciousness"),
							"voice-model": getModuleShortName(item.id, "voice"),
							onSelect: ($event) => handleSelectCard(item.id),
							onActivate: ($event) => activateCard(item.id),
							onDelete: ($event) => confirmDelete(item.id),
							onEdit: ($event) => handleEditCard(item.id)
						}, null, 8, [
							"id",
							"name",
							"description",
							"is-active",
							"is-selected",
							"version",
							"consciousness-model",
							"voice-model",
							"onSelect",
							"onActivate",
							"onDelete",
							"onEdit"
						]);
					}), 128)) : createCommentVNode("", true),
					unref(cards).size === 0 ? (openBlock(), createElementBlock("div", _hoisted_12, [_cache[10] || (_cache[10] = createBaseVNode("div", {
						"i-solar:card-search-broken": "",
						"mx-auto": "",
						"mb-3": "",
						"text-6xl": "",
						"text-neutral-400": ""
					}, null, -1)), createBaseVNode("p", null, toDisplayString(unref(t)("settings.pages.card.no_cards")), 1)])) : createCommentVNode("", true),
					searchQuery.value && sortedFilteredCards.value.length === 0 ? (openBlock(), createBlock(unref(alert_default), {
						key: 2,
						type: "warning"
					}, {
						title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.card.no_results")), 1)]),
						content: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.card.try_different_search")), 1)]),
						_: 1
					})) : createCommentVNode("", true)
				], 2)]),
				createVNode(DeleteCardDialog_default, {
					modelValue: showDeleteConfirm.value,
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => showDeleteConfirm.value = $event),
					"card-name": cardToDelete.value ? unref(cardStore).getCard(cardToDelete.value)?.name : "",
					onConfirm: handleDeleteConfirm,
					onCancel: _cache[4] || (_cache[4] = ($event) => cardToDelete.value = null)
				}, null, 8, ["modelValue", "card-name"]),
				createVNode(CardDetailDialog_default, {
					modelValue: isCardDialogOpen.value,
					"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isCardDialogOpen.value = $event),
					"card-id": selectedCardId.value,
					"initial-tab": initialTabId.value
				}, null, 8, [
					"modelValue",
					"card-id",
					"initial-tab"
				]),
				createVNode(CardCreationDialog_default, {
					modelValue: isCardCreationDialogOpen.value,
					"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => isCardCreationDialogOpen.value = $event),
					"card-id": editingCardId.value,
					"initial-tab": initialTabId.value
				}, null, 8, [
					"modelValue",
					"card-id",
					"initial-tab"
				]),
				withDirectives((openBlock(), createElementBlock("div", _hoisted_13, [..._cache[11] || (_cache[11] = [createBaseVNode("div", {
					text: "60",
					"i-solar:emoji-funny-square-bold-duotone": ""
				}, null, -1)])])), [[_directive_motion]])
			], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/airi-card/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var airi_card_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { airi_card_default as default };
