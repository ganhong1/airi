import { A as defineComponent, C as createCommentVNode, E as createSlots, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, b as computed, jt as unref, q as openBlock, ut as withCtx, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { S as provider_account_id_input_default, _ as provider_settings_container_default, b as provider_api_key_input_default, g as provider_settings_layout_default, v as provider_basic_settings_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { i as useConsciousnessStore } from "./airi-card-DdZKKh1E.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useProviderValidation } from "./use-provider-validation-D9C7yDy1.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/chat/amazon-bedrock.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "w-full flex items-center justify-between" };
var _hoisted_2 = { class: "whitespace-pre-wrap break-all" };
var _hoisted_3 = { class: "w-full flex items-center justify-between" };
var providerId = "amazon-bedrock";
var amazon_bedrock_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "amazon-bedrock",
	setup(__props) {
		const providersStore = useProvidersStore();
		const consciousnessStore = useConsciousnessStore();
		const { providers } = storeToRefs(providersStore);
		const { activeProvider } = storeToRefs(consciousnessStore);
		const apiKey = computed({
			get: () => providers.value[providerId]?.apiKey || "",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].apiKey = value;
			}
		});
		const region = computed({
			get: () => providers.value[providerId]?.region || "us-east-1",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].region = value;
			}
		});
		const { t, router, providerMetadata, isValidating, isValid, validationMessage, handleResetSettings, forceValid } = useProviderValidation(providerId);
		function goToModelSelection() {
			activeProvider.value = providerId;
			router.push("/settings/modules/consciousness");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(provider_settings_layout_default), {
				"provider-name": unref(providerMetadata)?.localizedName,
				"provider-icon-color": unref(providerMetadata)?.iconColor,
				"on-back": () => unref(router).back()
			}, {
				default: withCtx(() => [createVNode(unref(provider_settings_container_default), null, {
					default: withCtx(() => [
						createVNode(unref(provider_basic_settings_default), {
							title: unref(t)("settings.pages.providers.common.section.basic.title"),
							description: unref(t)("settings.pages.providers.common.section.basic.description"),
							"on-reset": unref(handleResetSettings)
						}, {
							default: withCtx(() => [createVNode(unref(provider_api_key_input_default), {
								modelValue: apiKey.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => apiKey.value = $event),
								label: unref(t)("settings.pages.providers.provider.amazon-bedrock.config.api-key.label"),
								"provider-name": unref(providerMetadata)?.localizedName,
								description: unref(t)("settings.pages.providers.provider.amazon-bedrock.config.api-key.description"),
								placeholder: unref(t)("settings.pages.providers.provider.amazon-bedrock.config.api-key.placeholder"),
								required: ""
							}, null, 8, [
								"modelValue",
								"label",
								"provider-name",
								"description",
								"placeholder"
							]), createVNode(unref(provider_account_id_input_default), {
								modelValue: region.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => region.value = $event),
								label: unref(t)("settings.pages.providers.provider.amazon-bedrock.config.region.label"),
								description: unref(t)("settings.pages.providers.provider.amazon-bedrock.config.region.description"),
								placeholder: "us-east-1"
							}, null, 8, [
								"modelValue",
								"label",
								"description"
							])]),
							_: 1
						}, 8, [
							"title",
							"description",
							"on-reset"
						]),
						!unref(isValid) && unref(isValidating) === 0 && unref(validationMessage) ? (openBlock(), createBlock(unref(alert_default), {
							key: 0,
							type: "error"
						}, createSlots({
							title: withCtx(() => [createBaseVNode("div", _hoisted_1, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.dialogs.onboarding.validationFailed")), 1), createBaseVNode("button", {
								type: "button",
								class: "ml-2 rounded bg-red-100 px-2 py-0.5 text-xs text-red-600 font-medium transition-colors dark:bg-red-800/30 hover:bg-red-200 dark:text-red-300 dark:hover:bg-red-700/40",
								onClick: _cache[2] || (_cache[2] = (...args) => unref(forceValid) && unref(forceValid)(...args))
							}, toDisplayString(unref(t)("settings.pages.providers.common.continueAnyway")), 1)])]),
							_: 2
						}, [unref(validationMessage) ? {
							name: "content",
							fn: withCtx(() => [createBaseVNode("div", _hoisted_2, toDisplayString(unref(validationMessage)), 1)]),
							key: "0"
						} : void 0]), 1024)) : createCommentVNode("", true),
						unref(isValid) && unref(isValidating) === 0 ? (openBlock(), createBlock(unref(alert_default), {
							key: 1,
							type: "success"
						}, {
							title: withCtx(() => [createBaseVNode("div", _hoisted_3, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.dialogs.onboarding.validationSuccess")), 1), createBaseVNode("button", {
								type: "button",
								class: normalizeClass([
									"ml-2 rounded px-2 py-0.5 text-xs font-medium transition-colors",
									"bg-green-100 text-green-600 hover:bg-green-200",
									"dark:bg-green-800/30 dark:text-green-300 dark:hover:bg-green-700/40"
								]),
								onClick: goToModelSelection
							}, toDisplayString(unref(t)("settings.pages.providers.common.goToModelSelection")), 1)])]),
							_: 1
						})) : createCommentVNode("", true)
					]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"provider-name",
				"provider-icon-color",
				"on-back"
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/chat/amazon-bedrock.vue
if (typeof route_block_default === "function") route_block_default(amazon_bedrock_vue_vue_type_script_setup_true_lang_default);
var amazon_bedrock_default = amazon_bedrock_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { amazon_bedrock_default as default };
