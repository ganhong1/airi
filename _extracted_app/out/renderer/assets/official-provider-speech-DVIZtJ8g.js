import { A as defineComponent, D as createTextVNode, It as toDisplayString, O as createVNode, S as createBlock, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { s as useRouter } from "./vue-router-CDAOT5pG.js";
import { o as callout_default } from "./src-B9AWYGn3.js";
import { _ as provider_settings_container_default, g as provider_settings_layout_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { o as useAuthStore } from "./auth-CumuFchV.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/official-provider-speech.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	key: 0,
	flex: "",
	"flex-col": "",
	"gap-4": ""
};
var _hoisted_2 = {
	flex: "",
	"flex-col": "",
	"gap-3": ""
};
var _hoisted_3 = {
	key: 1,
	flex: "",
	"flex-col": "",
	"gap-6": ""
};
var _hoisted_4 = { class: "rounded-xl bg-neutral-100/50 p-6 backdrop-blur-sm dark:bg-neutral-800/50" };
var _hoisted_5 = {
	flex: "",
	"items-center": "",
	"justify-between": ""
};
var _hoisted_6 = {
	flex: "",
	"flex-col": "",
	"gap-1": ""
};
var _hoisted_7 = { text: "sm neutral-500 dark:neutral-400 font-medium uppercase tracking-wider" };
var _hoisted_8 = { text: "3xl font-bold text-primary-600 dark:text-primary-400" };
var _hoisted_9 = { class: "border border-neutral-200/50 rounded-xl p-4 dark:border-neutral-700/50" };
var _hoisted_10 = {
	flex: "",
	"items-center": "",
	"gap-3": ""
};
var _hoisted_11 = { text: "sm neutral-600 dark:neutral-300" };
var _hoisted_12 = {
	key: 1,
	class: "p-8 text-center text-neutral-500"
};
var providerId = "official-provider-speech";
var official_provider_speech_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "official-provider-speech",
	setup(__props) {
		const router = useRouter();
		const { t } = useI18n();
		const authStore = useAuthStore();
		const providersStore = useProvidersStore();
		const { isAuthenticated, credits, needsLogin } = storeToRefs(authStore);
		const providerMetadata = providersStore.getProviderMetadata(providerId);
		function handleLogin() {
			needsLogin.value = true;
		}
		return (_ctx, _cache) => {
			return unref(providerMetadata) ? (openBlock(), createBlock(unref(provider_settings_layout_default), {
				key: 0,
				"provider-name": unref(providerMetadata)?.localizedName,
				"provider-icon-color": unref(providerMetadata)?.iconColor,
				"on-back": () => unref(router).back()
			}, {
				default: withCtx(() => [createVNode(unref(provider_settings_container_default), null, {
					default: withCtx(() => [!unref(isAuthenticated) ? (openBlock(), createElementBlock("div", _hoisted_1, [createVNode(unref(callout_default), { theme: "primary" }, {
						label: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.providers.provider.official.speech-title")), 1)]),
						default: withCtx(() => [createBaseVNode("div", _hoisted_2, [createBaseVNode("p", null, toDisplayString(unref(t)("settings.dialogs.onboarding.loginPrompt")), 1), createBaseVNode("button", {
							type: "button",
							class: "w-fit rounded-lg bg-primary-500 px-4 py-2 text-white transition-colors active:scale-95 hover:bg-primary-600",
							onClick: handleLogin
						}, toDisplayString(unref(t)("settings.dialogs.onboarding.loginAction")), 1)])]),
						_: 1
					})])) : (openBlock(), createElementBlock("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [createBaseVNode("div", _hoisted_5, [createBaseVNode("div", _hoisted_6, [createBaseVNode("span", _hoisted_7, toDisplayString(unref(t)("settings.dialogs.onboarding.flux")), 1), createBaseVNode("span", _hoisted_8, toDisplayString(unref(credits)), 1)]), createBaseVNode("button", {
						type: "button",
						class: "rounded-full bg-primary-500/10 px-6 py-2 text-sm text-primary-600 font-semibold transition-all dark:bg-primary-400/10 hover:bg-primary-500 dark:text-primary-400 hover:text-white dark:hover:bg-primary-400 dark:hover:text-neutral-900",
						onClick: _cache[0] || (_cache[0] = ($event) => unref(router).push("/settings/flux"))
					}, toDisplayString(unref(t)("settings.dialogs.onboarding.buyFlux")), 1)])]), createBaseVNode("div", _hoisted_9, [createBaseVNode("div", _hoisted_10, [_cache[1] || (_cache[1] = createBaseVNode("div", { class: "h-2 w-2 animate-pulse rounded-full bg-green-500" }, null, -1)), createBaseVNode("span", _hoisted_11, toDisplayString(unref(t)("settings.pages.providers.provider.common.status.valid")), 1)])])]))]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"provider-name",
				"provider-icon-color",
				"on-back"
			])) : (openBlock(), createElementBlock("div", _hoisted_12, " Provider is not available. "));
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/speech/official-provider-speech.vue
if (typeof route_block_default === "function") route_block_default(official_provider_speech_vue_vue_type_script_setup_true_lang_default);
var official_provider_speech_default = official_provider_speech_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { official_provider_speech_default as default };
