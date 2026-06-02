import { A as defineComponent, C as createCommentVNode, D as createTextVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, Q as resolveDirective, S as createBlock, X as renderSlot, _t as isRef, b as computed, dt as withDirectives, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { D as field_checkbox_default, E as field_combobox_select_default, n as useTheme } from "./src-B9AWYGn3.js";
import { t as useSettings } from "./settings-CiQYUc5J.js";
import { n as all } from "./general-BPCcXF0a.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { r as isPosthogAvailableInBuild, t as useAnalytics } from "./use-analytics-CgPAuwLD.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/components/settings-general-fields.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "flex flex-col gap-4 rounded-lg bg-neutral-50 p-4 dark:bg-neutral-800" };
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2",
	"text-xs",
	"leading-relaxed"
]) };
var _hoisted_3 = ["href"];
var _hoisted_4 = {
	class: /* @__PURE__ */ normalizeClass([
		"text-neutral-200/50",
		"dark:text-neutral-600/20",
		"pointer-events-none",
		"fixed",
		"top-[65dvh]",
		"right--15",
		"z--1",
		"flex",
		"items-center",
		"justify-center"
	]),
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
	duration: 250
};
//#endregion
//#region ../../packages/stage-pages/src/components/settings-general-fields.vue
var settings_general_fields_default = /* @__PURE__ */ defineComponent({
	__name: "settings-general-fields",
	props: { needsControlsIslandIconSizeSetting: {
		type: Boolean,
		default: true
	} },
	setup(__props) {
		const props = __props;
		const settings = useSettings();
		const showControlsIsland = computed(() => props.needsControlsIslandIconSizeSetting);
		const showAnalyticsSettings = computed(() => isPosthogAvailableInBuild());
		const analyticsToggleValue = computed({
			get: () => showAnalyticsSettings.value ? settings.analyticsEnabled : false,
			set: (value) => settings.analyticsEnabled = value
		});
		const { t } = useI18n();
		const { isDark: dark } = useTheme();
		const { privacyPolicyUrl } = useAnalytics();
		const languages = computed(() => {
			return Object.entries(all).map(([value, label]) => ({
				value,
				label
			}));
		});
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock("div", _hoisted_1, [
				withDirectives(createVNode(unref(field_checkbox_default), {
					modelValue: unref(dark),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(dark) ? dark.value = $event : null),
					class: normalizeClass(["mb-2"]),
					initial: {
						opacity: 0,
						y: 10
					},
					enter: {
						opacity: 1,
						y: 0
					},
					duration: 270,
					delay: 100,
					label: unref(t)("settings.theme.title"),
					description: unref(t)("settings.theme.description")
				}, null, 8, [
					"modelValue",
					"label",
					"description"
				]), [[_directive_motion]]),
				withDirectives(createVNode(unref(field_combobox_select_default), {
					modelValue: unref(settings).language,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(settings).language = $event),
					initial: {
						opacity: 0,
						y: 10
					},
					enter: {
						opacity: 1,
						y: 0
					},
					duration: 280,
					delay: 150,
					class: normalizeClass([
						"transition-all",
						"ease-in-out",
						"duration-250"
					]),
					label: unref(t)("settings.language.title"),
					description: unref(t)("settings.language.description"),
					layout: "horizontal",
					options: languages.value
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"options"
				]), [[_directive_motion]]),
				showControlsIsland.value ? withDirectives((openBlock(), createBlock(unref(field_combobox_select_default), {
					key: 0,
					modelValue: unref(settings).controlsIslandIconSize,
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(settings).controlsIslandIconSize = $event),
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
					class: normalizeClass([
						"transition-all",
						"ease-in-out",
						"duration-250"
					]),
					label: unref(t)("settings.controls-island.icon-size.title"),
					description: unref(t)("settings.controls-island.icon-size.description"),
					options: [
						{
							value: "auto",
							label: unref(t)("settings.controls-island.icon-size.auto")
						},
						{
							value: "large",
							label: unref(t)("settings.controls-island.icon-size.large")
						},
						{
							value: "small",
							label: unref(t)("settings.controls-island.icon-size.small")
						}
					]
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"options"
				])), [[_directive_motion]]) : createCommentVNode("", true),
				withDirectives((openBlock(), createBlock(unref(field_checkbox_default), {
					modelValue: analyticsToggleValue.value,
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => analyticsToggleValue.value = $event),
					disabled: !showAnalyticsSettings.value,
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
					label: unref(t)("settings.analytics.toggle.title")
				}, {
					description: withCtx(() => [createBaseVNode("div", _hoisted_2, [
						createBaseVNode("p", null, toDisplayString(unref(t)("settings.analytics.notice.description")), 1),
						createBaseVNode("p", null, [
							createTextVNode(toDisplayString(unref(t)("settings.analytics.notice.privacyPrefix")) + " ", 1),
							createBaseVNode("a", {
								href: unref(privacyPolicyUrl),
								target: "_blank",
								rel: "noopener noreferrer",
								class: normalizeClass(["underline", "decoration-dotted"])
							}, toDisplayString(unref(t)("settings.analytics.notice.privacyLink")), 9, _hoisted_3),
							_cache[4] || (_cache[4] = createTextVNode(". ", -1))
						]),
						createBaseVNode("p", null, toDisplayString(showAnalyticsSettings.value ? unref(t)("settings.analytics.notice.settingsHint") : unref(t)("settings.analytics.disabled.title")), 1)
					])]),
					_: 1
				}, 8, [
					"modelValue",
					"disabled",
					"label"
				])), [[_directive_motion]]),
				renderSlot(_ctx.$slots, "additional-fields"),
				withDirectives((openBlock(), createElementBlock("div", _hoisted_4, [..._cache[5] || (_cache[5] = [createBaseVNode("div", { class: normalizeClass(["text-60", "i-solar:emoji-funny-square-bold-duotone"]) }, null, -1)])])), [[_directive_motion]])
			]);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/system/general.vue?vue&type=script&setup=true&lang.ts
var general_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "general",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(settings_general_fields_default);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/system/general.vue
if (typeof route_block_default === "function") route_block_default(general_vue_vue_type_script_setup_true_lang_default);
var general_default = general_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { general_default as default };
