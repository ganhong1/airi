import { A as defineComponent, D as createTextVNode, It as toDisplayString, O as createVNode, Q as resolveDirective, S as createBlock, Y as renderList, b as computed, dt as withDirectives, h as Fragment, jt as unref, o as vModelCheckbox, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { o as section_default, t as ColorPalette_default } from "./widgets-3W1yaz7i.js";
import { x as color_hue_range_default } from "./src-B9AWYGn3.js";
import "./components-BbB614h0.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { t as useSettings } from "./settings-CiQYUc5J.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
var color_presets_default = {
	"default": { "color-1": null },
	morandi: {
		"color-1": "#A5978B",
		"color-2": "#D8CAAF",
		"color-3": "#B8B4A7",
		"color-4": "#C4BCB1",
		"color-5": "#E5DED8",
		"color-6": "#9A8F7D",
		"color-7": "#BEB5A7",
		"color-8": "#C9C0B6"
	},
	monet: {
		"color-1": "#7A9EAF",
		"color-2": "#B8C7CC",
		"color-3": "#D4B79C",
		"color-4": "#8B9D77",
		"color-5": "#C7D5CB",
		"color-6": "#E6D0B1",
		"color-7": "#94A7B1",
		"color-8": "#B4C8C3"
	},
	japanese: {
		"color-1": "#D9B48F",
		"color-2": "#B5917A",
		"color-3": "#8C7A6B",
		"color-4": "#A17F5F",
		"color-5": "#B98C46",
		"color-6": "#C7A252",
		"color-7": "#DAB300",
		"color-8": "#D19826"
	},
	nordic: {
		"color-1": "#9BA7B0",
		"color-2": "#C1CBD4",
		"color-3": "#A5ADB6",
		"color-4": "#8B959E",
		"color-5": "#D4DCE4",
		"color-6": "#7F8A94",
		"color-7": "#B3BCC6",
		"color-8": "#98A4AE"
	},
	chinese: {
		"color-1": "#E4C6D0",
		"color-2": "#A61B29",
		"color-3": "#5D513C",
		"color-4": "#789262",
		"color-5": "#1C0D1A",
		"color-6": "#F7C242",
		"color-7": "#62A9DD",
		"color-8": "#8C4B3C"
	}
};
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/system/color-scheme.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	flex: "",
	"items-center": "",
	"justify-between": "",
	initial: {
		opacity: 0,
		y: 10
	},
	enter: {
		opacity: 1,
		y: 0
	},
	duration: 300,
	delay: 250,
	transition: "all ease-in-out duration-250"
};
var _hoisted_2 = {
	"text-lg": "",
	"font-normal": ""
};
var _hoisted_3 = {
	relative: "",
	flex: "",
	"cursor-pointer": "",
	"items-center": "",
	"gap-2": ""
};
var _hoisted_4 = {
	class: "color-bar text-[10px] md:text-base sm:text-xs",
	initial: {
		opacity: 0,
		y: 10
	},
	enter: {
		opacity: 1,
		y: 0
	},
	duration: 320,
	delay: 350,
	transition: "all ease-in-out duration-250"
};
var _hoisted_5 = {
	"text-white": "",
	initial: {
		opacity: 0,
		y: 10
	},
	enter: {
		opacity: 1,
		y: 0
	},
	duration: 330,
	delay: 400,
	transition: "all ease-in-out duration-250"
};
var _hoisted_6 = {
	class: "color-bar transparency-grid text-[10px] md:text-base sm:text-xs",
	initial: {
		opacity: 0,
		y: 10
	},
	enter: {
		opacity: 1,
		y: 0
	},
	duration: 340,
	delay: 450,
	transition: "all ease-in-out duration-250"
};
var _hoisted_7 = ["duration", "delay"];
var _hoisted_8 = { "font-medium": "" };
var _hoisted_9 = { text: "sm neutral-500" };
var _hoisted_10 = {
	text: "neutral-200/50 dark:neutral-600/20",
	"pointer-events-none": "",
	fixed: "",
	top: "[65dvh]",
	"right--15": "",
	"z--1": "",
	initial: {
		scale: .9,
		opacity: 0,
		rotate: 30
	},
	enter: {
		scale: 1,
		opacity: 1,
		rotate: 0
	},
	duration: 250,
	flex: "",
	"items-center": "",
	"justify-center": ""
};
var color_scheme_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "color-scheme",
	setup(__props) {
		const settings = useSettings();
		const { t, tm } = useI18n();
		const themePresetOrder = [
			"default",
			"morandi",
			"monet",
			"japanese",
			"nordic",
			"chinese"
		];
		const themePresets = computed(() => {
			const presets = tm("settings.pages.system.sections.section.theme-presets.presets");
			if (!presets || typeof presets !== "object") return [];
			return themePresetOrder.map((key) => {
				const preset = presets[key];
				if (!preset) return null;
				const presetColors = color_presets_default[key] || {};
				const colors = Object.entries(preset.colors ?? {}).map(([colorKey, name]) => {
					const hex = presetColors[colorKey];
					return {
						key: colorKey,
						name,
						hex: typeof hex === "string" && hex.length ? hex : void 0
					};
				});
				return {
					key,
					title: preset.title,
					description: preset.description,
					colors
				};
			}).filter((preset) => Boolean(preset));
		});
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock(Fragment, null, [
				withDirectives((openBlock(), createBlock(unref(section_default), {
					"mb-2": "",
					title: unref(t)("settings.pages.system.sections.section.custom-color.title"),
					icon: "i-solar:pallete-2-bold-duotone",
					initial: {
						opacity: 0,
						y: 10
					},
					enter: {
						opacity: 1,
						y: 0
					},
					duration: 290,
					delay: 200,
					transition: "all ease-in-out duration-250"
				}, {
					default: withCtx(() => [
						withDirectives((openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("span", _hoisted_2, toDisplayString(_ctx.$t("settings.pages.system.sections.section.custom-color.fields.field.primary-color.label")), 1), createBaseVNode("label", _hoisted_3, [
							withDirectives(createBaseVNode("input", {
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(settings).themeColorsHueDynamic = $event),
								type: "checkbox",
								class: "peer sr-only"
							}, null, 512), [[vModelCheckbox, unref(settings).themeColorsHueDynamic]]),
							_cache[2] || (_cache[2] = createBaseVNode("div", { class: "h-6 w-11 rounded-full bg-neutral-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white dark:bg-neutral-600 peer-checked:bg-primary-500 after:transition-all after:content-[''] peer-checked:after:translate-x-full peer-checked:after:border-white" }, null, -1)),
							createTextVNode(" " + toDisplayString(_ctx.$t("settings.pages.system.sections.section.custom-color.fields.field.primary-color.rgb-on.title")), 1)
						])])), [[_directive_motion]]),
						withDirectives(createVNode(unref(color_hue_range_default), {
							modelValue: unref(settings).themeColorsHue,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(settings).themeColorsHue = $event),
							initial: {
								opacity: 0,
								y: 10
							},
							enter: {
								opacity: 1,
								y: 0
							},
							duration: 310,
							delay: 300,
							disabled: unref(settings).themeColorsHueDynamic
						}, null, 8, ["modelValue", "disabled"]), [[_directive_motion]]),
						withDirectives((openBlock(), createElementBlock("div", _hoisted_4, [
							_cache[4] || (_cache[4] = createBaseVNode("span", { "bg-primary-50": "" }, "50", -1)),
							_cache[5] || (_cache[5] = createBaseVNode("span", { "bg-primary-100": "" }, "100", -1)),
							_cache[6] || (_cache[6] = createBaseVNode("span", { "bg-primary-200": "" }, "200", -1)),
							_cache[7] || (_cache[7] = createBaseVNode("span", { "bg-primary-300": "" }, "300", -1)),
							_cache[8] || (_cache[8] = createBaseVNode("span", { "bg-primary-400": "" }, "400", -1)),
							_cache[9] || (_cache[9] = createBaseVNode("span", { "bg-primary-500": "" }, "500", -1)),
							withDirectives((openBlock(), createElementBlock("div", _hoisted_5, [..._cache[3] || (_cache[3] = [
								createBaseVNode("span", { "bg-primary-600": "" }, "600", -1),
								createBaseVNode("span", { "bg-primary-700": "" }, "700", -1),
								createBaseVNode("span", { "bg-primary-800": "" }, "800", -1),
								createBaseVNode("span", { "bg-primary-900": "" }, "900", -1),
								createBaseVNode("span", { "bg-primary-950": "" }, "950", -1)
							])])), [[_directive_motion]])
						])), [[_directive_motion]]),
						withDirectives((openBlock(), createElementBlock("div", _hoisted_6, [..._cache[10] || (_cache[10] = [
							createBaseVNode("span", { bg: "primary-500/5" }, "500/5", -1),
							createBaseVNode("span", { bg: "primary-500/10" }, "500/10", -1),
							createBaseVNode("span", { bg: "primary-500/20" }, "500/20", -1),
							createBaseVNode("span", { bg: "primary-500/30" }, "500/30", -1),
							createBaseVNode("span", { bg: "primary-500/40" }, "500/40", -1),
							createBaseVNode("span", { bg: "primary-500/50" }, "500/50", -1),
							createBaseVNode("span", { bg: "primary-500/60" }, "500/60", -1),
							createBaseVNode("span", { bg: "primary-500/70" }, "500/70", -1),
							createBaseVNode("span", { bg: "primary-500/80" }, "500/80", -1),
							createBaseVNode("span", { bg: "primary-500/90" }, "500/90", -1),
							createBaseVNode("span", { bg: "primary-500" }, "500", -1)
						])])), [[_directive_motion]])
					]),
					_: 1
				}, 8, ["title"])), [[_directive_motion]]),
				withDirectives((openBlock(), createBlock(unref(section_default), {
					"mb-2": "",
					title: unref(t)("settings.pages.system.sections.section.theme-presets.title"),
					icon: "i-solar:magic-stick-2-bold-duotone",
					initial: {
						opacity: 0,
						y: 10
					},
					enter: {
						opacity: 1,
						y: 0
					},
					duration: 350,
					delay: 500,
					transition: "all ease-in-out duration-250"
				}, {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(themePresets.value, (preset, i) => {
						return withDirectives((openBlock(), createElementBlock("div", {
							key: preset.key,
							class: "w-full flex flex-col items-start justify-between gap-2 rounded-lg px-4 py-3 outline-none transition-all duration-250 ease-in-out md:flex-row md:items-center md:gap-0",
							bg: "neutral-100 dark:neutral-800",
							hover: "bg-neutral-200 dark:bg-neutral-700",
							initial: {
								opacity: 0,
								y: 10
							},
							enter: {
								opacity: 1,
								y: 0
							},
							duration: 360 + i * 10,
							delay: 550 + i * 50,
							transition: "all ease-in-out duration-250"
						}, [createBaseVNode("div", null, [createBaseVNode("span", _hoisted_8, toDisplayString(_ctx.$rt(preset.title)), 1), createBaseVNode("div", _hoisted_9, toDisplayString(_ctx.$rt(preset.description)), 1)]), createVNode(unref(ColorPalette_default), { colors: preset.colors.map(({ hex, name }) => ({
							hex,
							name: _ctx.$rt(name)
						})) }, null, 8, ["colors"])], 8, _hoisted_7)), [[_directive_motion]]);
					}), 128))]),
					_: 1
				}, 8, ["title"])), [[_directive_motion]]),
				withDirectives((openBlock(), createElementBlock("div", _hoisted_10, [..._cache[11] || (_cache[11] = [createBaseVNode("div", {
					text: "60",
					"i-solar:pallete-2-bold-duotone": ""
				}, null, -1)])])), [[_directive_motion]])
			], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/system/color-scheme.vue
if (typeof route_block_default === "function") route_block_default(color_scheme_vue_vue_type_script_setup_true_lang_default);
var color_scheme_default = /* @__PURE__ */ _plugin_vue_export_helper_default(color_scheme_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-bc4f9335"]]);
//#endregion
export { color_scheme_default as default };
