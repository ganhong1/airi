import { A as defineComponent, D as createTextVNode, Ft as normalizeStyle, It as toDisplayString, O as createVNode, Q as resolveDirective, S as createBlock, Y as renderList, b as computed, dt as withDirectives, h as Fragment, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { s as useRouter } from "./vue-router-CDAOT5pG.js";
import { G as icon_item_default, n as check_bar_default, r as button_bar_default } from "./components-BbB614h0.js";
import { a as useElectronEventaInvoke } from "./dist-INtvO99j.js";
import { t as useSettings } from "./settings-CiQYUc5J.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { A as electronOpenMainDevtools, k as electronOpenDevtoolsWindow } from "./eventa-BjVtX3qO.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/settings/system/developer.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	flex: "~ col gap-4",
	"mt-2": "",
	"pb-12": ""
};
var _hoisted_2 = {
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
var developer_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "developer",
	setup(__props) {
		const { t } = useI18n();
		const settings = useSettings();
		const router = useRouter();
		const menu = computed(() => [
			{
				title: t("settings.pages.system.sections.section.developer.sections.section.use-magic-keys.title"),
				description: t("settings.pages.system.sections.section.developer.sections.section.use-magic-keys.description"),
				icon: "i-solar:sledgehammer-bold-duotone",
				to: "/devtools/use-magic-keys"
			},
			{
				title: t("tamagotchi.settings.pages.system.developer.sections.section.use-window-mouse.title"),
				description: t("tamagotchi.settings.pages.system.developer.sections.section.use-window-mouse.description"),
				icon: "i-solar:sledgehammer-bold-duotone",
				to: "/devtools/use-window-mouse"
			},
			{
				title: "Displays",
				description: "Visualize connected displays and cursor position",
				icon: "i-solar:sledgehammer-bold-duotone",
				to: "/devtools/use-electron-all-displays"
			},
			{
				title: "Widgets Calling",
				description: "Spawn overlay widgets and test component props",
				icon: "i-solar:sledgehammer-bold-duotone",
				to: "/devtools/widgets-calling"
			},
			{
				title: t("tamagotchi.settings.devtools.pages.context-flow.title"),
				description: "Inspect incoming context updates and outgoing chat stream events",
				icon: "i-solar:chat-square-call-bold-duotone",
				to: "/devtools/context-flow"
			},
			{
				title: "Relative Mouse",
				description: "Get mouse position relative to the window",
				icon: "i-solar:sledgehammer-bold-duotone",
				to: "/devtools/use-electron-relative-mouse"
			},
			{
				title: "Aliyun Real-time Transcriber",
				description: "Stream microphone audio to Aliyun NLS and inspect live transcripts",
				icon: "i-solar:sledgehammer-bold-duotone",
				to: "/devtools/providers-transcription-realtime-aliyun-nls"
			},
			{
				title: "Beat Sync Visualizer",
				description: "Plot V-motion targets, trajectory, and scalar Y/Z over time",
				icon: "i-solar:chart-bold-duotone",
				to: "/devtools/beat-sync"
			},
			{
				title: "WebSocket Inspector",
				description: "Inspect raw WebSocket traffic",
				icon: "i-solar:transfer-horizontal-bold-duotone",
				to: "/devtools/websocket-inspector"
			},
			{
				title: "Plugin Host Debug",
				description: "Inspect discovered/enabled/loaded plugins and control load/unload lifecycle",
				icon: "i-solar:bug-bold-duotone",
				to: "/devtools/plugin-host"
			},
			{
				title: "Updater",
				description: "Inspect updater state, explicit feed overrides, and install actions",
				icon: "i-solar:restart-bold-duotone",
				to: "/devtools/updater"
			},
			{
				title: "Screen Capture",
				description: "Capture screen or window as video and/or audio streams",
				icon: "i-solar:screen-share-bold-duotone",
				to: "/devtools/screen-capture"
			},
			{
				title: "Vision Capture",
				description: "Capture a screen frame and inspect the output payload",
				icon: "i-solar:eye-closed-bold-duotone",
				to: "/devtools/vision"
			}
		]);
		const openDevTools = useElectronEventaInvoke(electronOpenMainDevtools);
		const openDevtoolsWindow = useElectronEventaInvoke(electronOpenDevtoolsWindow);
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock(Fragment, null, [
				createVNode(unref(button_bar_default), {
					modelValue: unref(settings).disableTransitions,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(settings).disableTransitions = $event),
					"mb-2": "",
					icon: "i-solar:settings-minimalistic-outline",
					text: "settings.pages.page.developers.open-devtools.title",
					transition: "all ease-in-out duration-250",
					onClick: _cache[1] || (_cache[1] = () => unref(openDevTools)())
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.page.developers.open-devtools.button")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				createVNode(unref(button_bar_default), {
					"mb-2": "",
					icon: "i-solar:code-bold-duotone",
					text: unref(t)("tamagotchi.settings.devtools.pages.markdown-stress.title"),
					transition: "all ease-in-out duration-250",
					onClick: _cache[2] || (_cache[2] = () => unref(openDevtoolsWindow)({
						key: "markdown-stress",
						route: "/devtools/markdown-stress"
					}))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("tamagotchi.settings.devtools.pages.markdown-stress.title")), 1)]),
					_: 1
				}, 8, ["text"]),
				createVNode(unref(button_bar_default), {
					"mb-2": "",
					icon: "i-solar:chart-2-bold-duotone",
					text: unref(t)("tamagotchi.settings.devtools.pages.io-tracer.title"),
					transition: "all ease-in-out duration-250",
					onClick: _cache[3] || (_cache[3] = () => unref(openDevtoolsWindow)({
						key: "io-tracer",
						route: "/devtools/io-tracer",
						width: 1600,
						height: 900
					}))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("tamagotchi.settings.devtools.pages.io-tracer.title")), 1)]),
					_: 1
				}, 8, ["text"]),
				createVNode(unref(button_bar_default), {
					"mb-2": "",
					icon: "i-solar:chart-square-bold-duotone",
					text: unref(t)("tamagotchi.settings.devtools.pages.lag-visualizer.title"),
					transition: "all ease-in-out duration-250",
					onClick: _cache[4] || (_cache[4] = () => unref(router).push("/devtools/performance-visualizer"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("tamagotchi.settings.devtools.pages.lag-visualizer.title")), 1)]),
					_: 1
				}, 8, ["text"]),
				createVNode(unref(check_bar_default), {
					modelValue: unref(settings).disableTransitions,
					"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(settings).disableTransitions = $event),
					"mb-2": "",
					"icon-on": "i-solar:people-nearby-bold-duotone",
					"icon-off": "i-solar:running-2-line-duotone",
					text: "settings.animations.stage-transitions.title",
					transition: "all ease-in-out duration-250"
				}, null, 8, ["modelValue"]),
				createVNode(unref(check_bar_default), {
					modelValue: unref(settings).usePageSpecificTransitions,
					"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(settings).usePageSpecificTransitions = $event),
					disabled: unref(settings).disableTransitions,
					"icon-on": "i-solar:running-2-line-duotone",
					"icon-off": "i-solar:people-nearby-bold-duotone",
					text: "settings.animations.use-page-specific-transitions.title",
					description: "settings.animations.use-page-specific-transitions.description",
					transition: "all ease-in-out duration-250"
				}, null, 8, ["modelValue", "disabled"]),
				createBaseVNode("div", _hoisted_1, [(openBlock(true), createElementBlock(Fragment, null, renderList(menu.value, (item, index) => {
					return withDirectives((openBlock(), createBlock(unref(icon_item_default), {
						key: item.to,
						initial: {
							opacity: 0,
							y: 10
						},
						enter: {
							opacity: 1,
							y: 0
						},
						duration: 250,
						style: normalizeStyle({ transitionDelay: `${index * 50}ms` }),
						title: item.title,
						description: item.description,
						icon: item.icon,
						to: item.to
					}, null, 8, [
						"style",
						"title",
						"description",
						"icon",
						"to"
					])), [[_directive_motion]]);
				}), 128))]),
				withDirectives((openBlock(), createElementBlock("div", _hoisted_2, [..._cache[7] || (_cache[7] = [createBaseVNode("div", {
					text: "60",
					"i-solar:code-bold-duotone": ""
				}, null, -1)])])), [[_directive_motion]])
			], 64);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/system/developer.vue
if (typeof route_block_default === "function") route_block_default(developer_vue_vue_type_script_setup_true_lang_default);
var developer_default = developer_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { developer_default as default };
