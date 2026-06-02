import { A as defineComponent, O as createVNode, S as createBlock, St as ref, W as onMounted, b as computed, jt as unref, ot as watch, q as openBlock, ut as withCtx } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { E as field_combobox_select_default, S as field_key_values_default } from "./src-B9AWYGn3.js";
import { _ as provider_settings_container_default, g as provider_settings_layout_default, h as provider_validation_alerts_default, v as provider_basic_settings_default, x as provider_advanced_settings_default, y as provider_base_url_input_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useProviderValidation } from "./use-provider-validation-D9C7yDy1.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/chat/ollama.vue?vue&type=script&setup=true&lang.ts
var providerId = "ollama";
var ollama_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "ollama",
	setup(__props) {
		const providersStore = useProvidersStore();
		const { providers } = storeToRefs(providersStore);
		const baseUrl = computed({
			get: () => providers.value[providerId]?.baseUrl || "http://localhost:11434/v1/",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].baseUrl = value;
			}
		});
		const { t, router, providerMetadata, isValidating, isValid, validationMessage, handleResetSettings, forceValid, hasManualValidators, isManualTesting, manualTestPassed, manualTestMessage, runManualTest } = useProviderValidation(providerId);
		const headers = ref(Object.entries(providers.value[providerId]?.headers || {}).map(([key, value]) => ({
			key,
			value
		})) || [{
			key: "",
			value: ""
		}]);
		const thinkingMode = computed({
			get: () => providers.value[providerId]?.thinkingMode || "auto",
			set: (value) => {
				if (!providers.value[providerId]) providers.value[providerId] = {};
				providers.value[providerId].thinkingMode = value;
			}
		});
		function addKeyValue(headers, key, value) {
			if (!headers) return;
			headers.push({
				key,
				value
			});
		}
		function removeKeyValue(index, headers) {
			if (!headers) return;
			if (headers.length === 1) {
				headers[0].key = "";
				headers[0].value = "";
			} else headers.splice(index, 1);
		}
		watch(headers, (headers) => {
			if (headers.length > 0 && (headers.at(-1).key !== "" || headers.at(-1).value !== "")) headers.push({
				key: "",
				value: ""
			});
			if (!providers.value[providerId]) return;
			providers.value[providerId].headers = headers.filter((header) => header.key !== "").reduce((acc, header) => {
				acc[header.key] = header.value;
				return acc;
			}, {});
		}, {
			deep: true,
			immediate: true
		});
		async function refetch() {
			try {
				const validationResult = await providerMetadata.value.validators.validateProviderConfig({
					baseUrl: baseUrl.value,
					thinkingMode: thinkingMode.value,
					headers: headers.value.filter((header) => header.key !== "").reduce((acc, header) => {
						acc[header.key] = header.value;
						return acc;
					}, {})
				});
				if (!validationResult.valid) validationMessage.value = t("settings.dialogs.onboarding.validationError", { error: validationResult.reason });
			} catch (error) {
				validationMessage.value = t("settings.dialogs.onboarding.validationError", { error: error instanceof Error ? error.message : String(error) });
			}
		}
		watch([
			baseUrl,
			thinkingMode,
			headers
		], refetch, {
			immediate: true,
			deep: true
		});
		onMounted(() => {
			providersStore.initializeProvider(providerId);
			baseUrl.value = providers.value[providerId]?.baseUrl || providerMetadata.value?.defaultOptions?.().baseUrl || "";
			if (!providers.value[providerId]?.headers) providers.value[providerId].headers = {};
			if (headers.value.length === 0) headers.value = [{
				key: "",
				value: ""
			}];
			if (!providers.value[providerId].thinkingMode) providers.value[providerId].thinkingMode = "auto";
		});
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
							default: withCtx(() => [createVNode(unref(provider_base_url_input_default), {
								modelValue: baseUrl.value,
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => baseUrl.value = $event),
								placeholder: "http://localhost:11434/v1/"
							}, null, 8, ["modelValue"])]),
							_: 1
						}, 8, [
							"title",
							"description",
							"on-reset"
						]),
						createVNode(unref(provider_advanced_settings_default), { title: unref(t)("settings.pages.providers.common.section.advanced.title") }, {
							default: withCtx(() => [createVNode(unref(field_combobox_select_default), {
								modelValue: thinkingMode.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => thinkingMode.value = $event),
								label: unref(t)("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.label"),
								description: unref(t)("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.description"),
								options: [
									{
										label: unref(t)("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.auto"),
										value: "auto"
									},
									{
										label: unref(t)("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.disable"),
										value: "disable"
									},
									{
										label: unref(t)("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.enable"),
										value: "enable"
									},
									{
										label: unref(t)("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.low"),
										value: "low"
									},
									{
										label: unref(t)("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.medium"),
										value: "medium"
									},
									{
										label: unref(t)("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.high"),
										value: "high"
									}
								]
							}, null, 8, [
								"modelValue",
								"label",
								"description",
								"options"
							]), createVNode(unref(field_key_values_default), {
								modelValue: headers.value,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => headers.value = $event),
								label: unref(t)("settings.pages.providers.common.section.advanced.fields.field.headers.label"),
								description: unref(t)("settings.pages.providers.common.section.advanced.fields.field.headers.description"),
								"key-placeholder": unref(t)("settings.pages.providers.common.section.advanced.fields.field.headers.key.placeholder"),
								"value-placeholder": unref(t)("settings.pages.providers.common.section.advanced.fields.field.headers.value.placeholder"),
								onAdd: _cache[3] || (_cache[3] = (key, value) => addKeyValue(headers.value, key, value)),
								onRemove: _cache[4] || (_cache[4] = (index) => removeKeyValue(index, headers.value))
							}, null, 8, [
								"modelValue",
								"label",
								"description",
								"key-placeholder",
								"value-placeholder"
							])]),
							_: 1
						}, 8, ["title"]),
						createVNode(unref(provider_validation_alerts_default), {
							"is-valid": unref(isValid),
							"is-validating": unref(isValidating),
							"validation-message": unref(validationMessage),
							"has-manual-validators": unref(hasManualValidators),
							"is-manual-testing": unref(isManualTesting),
							"manual-test-passed": unref(manualTestPassed),
							"manual-test-message": unref(manualTestMessage),
							"on-run-test": unref(runManualTest),
							"on-force-valid": unref(forceValid),
							"on-go-to-model-selection": () => unref(router).push("/settings/modules/consciousness")
						}, null, 8, [
							"is-valid",
							"is-validating",
							"validation-message",
							"has-manual-validators",
							"is-manual-testing",
							"manual-test-passed",
							"manual-test-message",
							"on-run-test",
							"on-force-valid",
							"on-go-to-model-selection"
						])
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
//#region ../../packages/stage-pages/src/pages/settings/providers/chat/ollama.vue
if (typeof route_block_default === "function") route_block_default(ollama_vue_vue_type_script_setup_true_lang_default);
var ollama_default = ollama_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { ollama_default as default };
