import { A as defineComponent, C as createCommentVNode, D as createTextVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, _t as isRef, b as computed, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { d as isStageTamagotchi } from "./src-BZC-xhvt.js";
import { C as field_input_default, D as field_checkbox_default, f as select_tab_default, o as callout_default } from "./src-B9AWYGn3.js";
import { E as settings_default } from "./components-BbB614h0.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as useServerChannelSettingsStore } from "./server-channel-OmvmccWZ.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as server_channel_qr_card_default } from "./server-channel-qr-card-ChLkFSji.js";
//#region src/renderer/stores/settings/server-channel-options.ts
var LOOPBACK_HOSTNAMES = new Set([
	"",
	"127.0.0.1",
	"localhost",
	"::1"
]);
var ALL_INTERFACE_HOSTNAMES = new Set(["0.0.0.0", "::"]);
function serverChannelExposureModeFromHostname(hostname) {
	const normalizedHostname = hostname?.trim() ?? "";
	if (LOOPBACK_HOSTNAMES.has(normalizedHostname)) return "this-device";
	if (ALL_INTERFACE_HOSTNAMES.has(normalizedHostname)) return "all";
	return "advanced";
}
function hostnameFromExposureMode(mode, manualHostname) {
	if (mode === "all") return "0.0.0.0";
	if (mode === "advanced") return (manualHostname?.trim() ?? "") || "127.0.0.1";
	return "127.0.0.1";
}
//#endregion
//#region src/renderer/pages/settings/connection/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"flex-col",
		"gap-2"
	])
};
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"font-medium",
	"text-neutral-900",
	"dark:text-neutral-100"
]) };
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass([
	"text-xs",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const serverChannelSettingsStore = useServerChannelSettingsStore();
		const { authToken, hostname, lastApplyError, tlsConfig } = storeToRefs(serverChannelSettingsStore);
		const { t } = useI18n();
		const websocketTlsEnabled = computed({
			get: () => tlsConfig.value != null,
			set: (value) => {
				serverChannelSettingsStore.tlsConfig = value ? {} : null;
			}
		});
		const exposureMode = computed({
			get: () => serverChannelExposureModeFromHostname(hostname.value),
			set: (mode) => {
				hostname.value = hostnameFromExposureMode(mode, hostname.value);
			}
		});
		const showAdvancedHostname = computed(() => exposureMode.value === "advanced");
		const showDesktopServerControls = computed(() => isStageTamagotchi());
		const exposureModeOptions = computed(() => [
			{
				label: t("settings.pages.connection.server-hostname.options.this-device"),
				value: "this-device"
			},
			{
				label: t("settings.pages.connection.server-hostname.options.all"),
				value: "all"
			},
			{
				label: t("settings.pages.connection.server-hostname.options.advanced"),
				value: "advanced"
			}
		]);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [unref(lastApplyError) ? (openBlock(), createBlock(unref(callout_default), {
				key: 0,
				theme: "orange",
				label: unref(t)("settings.websocket-secure-enabled.title")
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(lastApplyError)), 1)]),
				_: 1
			}, 8, ["label"])) : createCommentVNode("", true), createVNode(unref(settings_default), null, {
				"platform-specific": withCtx(() => [
					createVNode(unref(field_checkbox_default), {
						modelValue: websocketTlsEnabled.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => websocketTlsEnabled.value = $event),
						label: unref(t)("settings.websocket-secure-enabled.title"),
						description: unref(t)("settings.websocket-secure-enabled.description")
					}, null, 8, [
						"modelValue",
						"label",
						"description"
					]),
					showDesktopServerControls.value ? (openBlock(), createElementBlock("div", _hoisted_1, [
						createBaseVNode("div", _hoisted_2, toDisplayString(unref(t)("settings.pages.connection.server-hostname.label")), 1),
						createBaseVNode("div", _hoisted_3, toDisplayString(unref(t)("settings.pages.connection.server-hostname.description")), 1),
						createVNode(unref(select_tab_default), {
							modelValue: exposureMode.value,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => exposureMode.value = $event),
							size: "sm",
							options: exposureModeOptions.value
						}, null, 8, ["modelValue", "options"])
					])) : createCommentVNode("", true),
					showDesktopServerControls.value && showAdvancedHostname.value ? (openBlock(), createBlock(unref(field_input_default), {
						key: 1,
						modelValue: unref(hostname),
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(hostname) ? hostname.value = $event : null),
						label: unref(t)("settings.pages.connection.server-hostname.advanced-label"),
						description: unref(t)("settings.pages.connection.server-hostname.advanced-description"),
						placeholder: "192.168.1.25"
					}, null, 8, [
						"modelValue",
						"label",
						"description"
					])) : createCommentVNode("", true),
					showDesktopServerControls.value ? (openBlock(), createBlock(unref(field_input_default), {
						key: 2,
						modelValue: unref(authToken),
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(authToken) ? authToken.value = $event : null),
						type: "password",
						label: unref(t)("settings.pages.connection.server-auth-token.label"),
						description: unref(t)("settings.pages.connection.server-auth-token.description"),
						placeholder: unref(t)("settings.pages.connection.server-auth-token.placeholder")
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"placeholder"
					])) : createCommentVNode("", true),
					createVNode(server_channel_qr_card_default)
				]),
				_: 1
			})]);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/connection/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var connection_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { connection_default as default };
