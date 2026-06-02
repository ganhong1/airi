import { A as defineComponent, C as createCommentVNode, D as createTextVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, St as ref, W as onMounted, Y as renderList, b as computed, h as Fragment, jt as unref, ot as watch, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { _ as DropdownMenuTrigger_default, b as DropdownMenuContent_default, v as DropdownMenuPortal_default, x as DropdownMenuRoot_default, y as DropdownMenuItem_default } from "./widgets-3W1yaz7i.js";
import { o as useRoute, s as useRouter } from "./vue-router-CDAOT5pG.js";
import { s as merge } from "./stream-transcription-DzJt4g_L.js";
import { C as field_input_default, E as field_combobox_select_default, S as field_key_values_default, o as callout_default, s as button_default } from "./src-B9AWYGn3.js";
import { V as useDebounceFn, u as useCloned } from "./dist-BtQB_GF6.js";
import { S as provider_account_id_input_default, _ as provider_settings_container_default, b as provider_api_key_input_default, g as provider_settings_layout_default, o as provider_validation_details_dialog_default, q as purify, rt as getSchemaDefault, v as provider_basic_settings_default, x as provider_advanced_settings_default, y as provider_base_url_input_default } from "./components-BbB614h0.js";
import { R as getDefinedProvider, v as getValidatorsOfProvider, y as validateProvider } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as useProviderCatalogStore } from "./provider-catalog-AMSSyUat.js";
//#region ../../packages/stage-pages/src/pages/v2/settings/providers/edit/[providerId]/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	key: 0,
	class: "h-full w-full"
};
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"items-center",
	"gap-2",
	"py-10",
	"text-neutral-500",
	"h-full",
	"w-full"
]) };
var _hoisted_3 = {
	key: 1,
	class: "h-full w-full"
};
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"items-center",
	"gap-2",
	"py-10",
	"text-neutral-500",
	"h-full",
	"w-full"
]) };
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"justify-between",
	"gap-3"
]) };
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-1"
]) };
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"gap-2"
]) };
var _hoisted_9 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"relative",
		"h-8",
		"w-8"
	])
};
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass([
	"text-lg",
	"text-neutral-900",
	"font-semibold",
	"dark:text-neutral-100"
]) };
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"gap-2"
]) };
var _hoisted_13 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"flex-col",
		"items-center",
		"gap-2",
		"py-10",
		"text-neutral-500"
	])
};
var _hoisted_14 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var _hoisted_15 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var _hoisted_16 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-3"
]) };
var _hoisted_17 = ["innerHTML"];
var _hoisted_18 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between"
]) };
var _hoisted_19 = { class: /* @__PURE__ */ normalizeClass(["text-xs", "text-neutral-400"]) };
var _hoisted_20 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"grid",
		"gap-3",
		"grid-cols-1",
		"sm:grid-cols-2",
		"xl:grid-cols-3"
	])
};
var _hoisted_21 = { class: /* @__PURE__ */ normalizeClass([
	"p-3",
	"h-full",
	"flex",
	"flex-col",
	"gap-2",
	"bg-white",
	"dark:bg-neutral-900",
	"rounded-lg"
]) };
var _hoisted_22 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-start",
	"justify-between",
	"gap-2"
]) };
var _hoisted_23 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"text-neutral-700",
	"dark:text-neutral-200"
]) };
var _hoisted_24 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"items-end",
	"gap-2"
]) };
var _hoisted_25 = {
	key: 2,
	class: /* @__PURE__ */ normalizeClass(["text-sm", "text-neutral-500"])
};
var _hoisted_26 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-3"
]) };
var _hoisted_27 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-2",
	"sm:flex-row",
	"sm:items-center",
	"sm:justify-between"
]) };
var _hoisted_28 = { class: /* @__PURE__ */ normalizeClass([
	"text-xs",
	"text-neutral-600",
	"dark:text-neutral-300"
]) };
//#endregion
//#region ../../packages/stage-pages/src/pages/v2/settings/providers/edit/[providerId]/index.vue
var _providerId__default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const { t } = useI18n();
		const router = useRouter();
		const route = useRoute("v2/settings/providers/edit/[providerId]");
		const providerCatalogStore = useProviderCatalogStore();
		const providerId = computed(() => route.params.providerId);
		const providerConfig = computed(() => providerCatalogStore.configs[providerId.value] || {});
		const providerDefinition = computed(() => getDefinedProvider(providerConfig.value.definitionId));
		const providerSchema = computed(() => providerDefinition.value?.createProviderConfig({ t }));
		const providerSchemaDefault = computed(() => getSchemaDefault(providerSchema.value));
		const { cloned: providerConfigEdit, sync: syncProviderConfigEdit } = useCloned(providerConfig, { manual: true });
		watch(providerConfig, (newVal, oldVal) => {
			if (newVal && Object.keys(newVal).length > 0) {
				if (JSON.stringify(newVal) !== JSON.stringify(oldVal)) syncProviderConfigEdit();
			}
		}, { immediate: true });
		const isEdited = computed(() => {
			const currentConfig = providerConfigEdit.value?.config || {};
			const savedConfig = providerConfig.value?.config || {};
			return JSON.stringify(currentConfig) !== JSON.stringify(savedConfig);
		});
		const canSkipValidation = computed(() => {
			return !isEdited.value && (providerConfig.value?.validated || providerConfig.value?.validationBypassed);
		});
		const isValidating = ref(false);
		const showValidationDetails = ref(false);
		const activeValidationStepId = ref(void 0);
		const validationSteps = ref([]);
		const hasValidationFailures = computed(() => validationSteps.value.some((step) => step.status === "invalid"));
		const isOllamaProvider = computed(() => providerDefinition.value?.id === "ollama");
		const shouldShowTroubleshootingOllamaConnectivity = computed(() => {
			return isOllamaProvider.value && validationSteps.value.some((step) => step.id === "openai-compatible:check-connectivity" && step.status === "invalid");
		});
		const safeOllamaConnectivityTroubleshootingHtml = computed(() => {
			const content = providerDefinition.value?.business?.({ t }).troubleshooting?.validators?.openaiCompatibleCheckConnectivity?.content;
			return purify.sanitize(content || "");
		});
		function getSchemaShape(schema) {
			const anySchema = schema;
			if (anySchema.shape) return typeof anySchema.shape === "function" ? anySchema.shape() : anySchema.shape;
			if (anySchema._def?.shape) return typeof anySchema._def.shape === "function" ? anySchema._def.shape() : anySchema._def.shape;
			return {};
		}
		function getSchemaMeta(schema) {
			return schema.meta() || {};
		}
		function isOptionalSchema(schema) {
			return schema.safeParse(void 0).success;
		}
		const validatorEventStates = ref({});
		const schemaFields = computed(() => {
			if (!providerSchema.value) return [];
			const shape = getSchemaShape(providerSchema.value);
			return Object.entries(shape).map(([key, schema]) => {
				const meta = getSchemaMeta(schema);
				const section = meta.section === "advanced" ? "advanced" : "basic";
				const type = typeof meta.type === "string" ? meta.type : void 0;
				const label = typeof meta.labelLocalized === "string" ? meta.labelLocalized : "";
				const description = typeof meta.descriptionLocalized === "string" ? meta.descriptionLocalized : schema.description;
				const placeholder = typeof meta.placeholderLocalized === "string" ? meta.placeholderLocalized : "";
				return {
					key,
					schema,
					section,
					type,
					options: Array.isArray(meta.options) ? meta.options.map((item) => {
						if (!item || typeof item !== "object") return null;
						const option = item;
						if (typeof option.label !== "string") return null;
						if (typeof option.value !== "string" && typeof option.value !== "number") return null;
						return {
							label: option.label,
							value: option.value
						};
					}).filter((item) => item !== null) : void 0,
					label,
					description,
					placeholder,
					required: !isOptionalSchema(schema)
				};
			});
		});
		const basicFields = computed(() => schemaFields.value.filter((field) => field.section === "basic"));
		const advancedFields = computed(() => schemaFields.value.filter((field) => field.section === "advanced"));
		function setFieldValue(key, value) {
			if (!providerConfigEdit.value) return;
			providerConfigEdit.value.config[key] = value;
		}
		const headerRows = ref([{
			key: "",
			value: ""
		}]);
		const isSyncingHeaders = ref(false);
		function normalizeHeaderRows(headers) {
			const rows = Object.entries(headers || {}).map(([key, value]) => ({
				key,
				value
			}));
			if (rows.length === 0) rows.push({
				key: "",
				value: ""
			});
			else if (rows.at(-1).key !== "" || rows.at(-1).value !== "") rows.push({
				key: "",
				value: ""
			});
			return rows;
		}
		watch(providerConfigEdit, (config) => {
			if (!("headers" in config)) return;
			isSyncingHeaders.value = true;
			headerRows.value = normalizeHeaderRows(config.headers || {});
			isSyncingHeaders.value = false;
		}, {
			deep: true,
			immediate: true
		});
		watch(headerRows, (rows) => {
			if (isSyncingHeaders.value) return;
			const lastRow = rows.at(-1);
			if (!lastRow || lastRow.key.trim().length > 0 || lastRow.value.trim().length > 0) {
				headerRows.value = [...rows, {
					key: "",
					value: ""
				}];
				return;
			}
			setFieldValue("headers", rows.filter((entry) => entry.key.trim().length > 0).reduce((acc, entry) => {
				acc[entry.key] = entry.value;
				return acc;
			}, {}));
		}, { deep: true });
		function removeHeaderRow(index) {
			const rows = [...headerRows.value];
			if (rows.length === 1) {
				headerRows.value = [{
					key: "",
					value: ""
				}];
				return;
			}
			rows.splice(index, 1);
			headerRows.value = rows.length > 0 ? rows : [{
				key: "",
				value: ""
			}];
		}
		async function runValidation() {
			if (!providerDefinition.value) return;
			const validationPlan = getValidationPlan();
			if (!validationPlan) return;
			if (canSkipValidation.value) return;
			if (!validationPlan.shouldValidate) return;
			isValidating.value = true;
			validatorEventStates.value = {};
			const results = await validateProvider(validationPlan, { t }, {
				onValidatorStart: ({ step }) => {
					validatorEventStates.value = {
						...validatorEventStates.value,
						[step.id]: "running"
					};
					syncValidationSteps();
				},
				onValidatorSuccess: ({ step }) => {
					validatorEventStates.value = {
						...validatorEventStates.value,
						[step.id]: "success"
					};
					syncValidationSteps();
				},
				onValidatorError: ({ step }) => {
					validatorEventStates.value = {
						...validatorEventStates.value,
						[step.id]: "error"
					};
					syncValidationSteps();
				}
			});
			if (isEdited.value && results.every((step) => step.status !== "invalid")) commitEditedConfig({
				validated: true,
				validationBypassed: false
			});
			isValidating.value = false;
		}
		const debouncedValidation = useDebounceFn(runValidation, 1500);
		let didInitValidation = false;
		watch([providerConfigEdit, providerDefinition], () => {
			if (!providerConfig.value || !providerConfigEdit.value) return;
			getValidationPlan();
			if (canSkipValidation.value) return;
			if (!didInitValidation) {
				didInitValidation = true;
				return;
			}
			debouncedValidation();
		}, {
			deep: true,
			immediate: true
		});
		onMounted(() => {
			if (!providerConfig.value.validated) providerConfigEdit.value.config = merge(providerSchemaDefault.value, providerConfigEdit.value?.config || {});
		});
		function getValidationPlan() {
			if (!providerDefinition.value) return void 0;
			const validationPlan = getValidatorsOfProvider({
				definition: providerDefinition.value,
				config: providerConfigEdit.value?.config || {},
				schemaDefaults: providerSchemaDefault.value,
				contextOptions: { t }
			});
			if (!validationPlan) return void 0;
			validationSteps.value = validationPlan.steps;
			return validationPlan;
		}
		function syncValidationSteps() {
			validationSteps.value = [...validationSteps.value];
		}
		function commitEditedConfig(options) {
			if (!providerConfigEdit.value) return;
			providerCatalogStore.commitProviderConfig(providerId.value, { ...providerConfigEdit.value.config }, options);
		}
		function handleSaveAnyway() {
			if (!isEdited.value) return;
			commitEditedConfig({
				validated: false,
				validationBypassed: true
			});
		}
		function handleDeleteProvider() {
			const id = providerId.value;
			router.push("/v2/settings/providers");
			setTimeout(() => providerCatalogStore.removeProvider(id), 100);
		}
		return (_ctx, _cache) => {
			return !unref(providerConfigEdit) ? (openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [_cache[2] || (_cache[2] = createBaseVNode("div", { class: normalizeClass(["i-ph:warning-circle-light", "text-3xl"]) }, null, -1)), createBaseVNode("div", null, toDisplayString(unref(t)("settings.pages.providers.catalog.edit.config-id-not-found")), 1)])])) : !providerDefinition.value ? (openBlock(), createElementBlock("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [_cache[3] || (_cache[3] = createBaseVNode("div", { class: normalizeClass(["i-ph:warning-circle-light", "text-3xl"]) }, null, -1)), createBaseVNode("div", null, toDisplayString(unref(t)("settings.pages.providers.catalog.edit.definition-id-not-found")), 1)])])) : (openBlock(), createBlock(unref(provider_settings_layout_default), {
				key: 2,
				"provider-name": providerDefinition.value?.nameLocalize({ t: unref(t) }) || providerDefinition.value?.name || "",
				"provider-icon": providerDefinition.value?.icon,
				"provider-icon-color": providerDefinition.value?.iconColor,
				"on-back": () => unref(router).back()
			}, {
				default: withCtx(() => [createBaseVNode("div", _hoisted_5, [createBaseVNode("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, [providerDefinition.value?.icon || providerDefinition.value?.iconColor ? (openBlock(), createElementBlock("div", _hoisted_9, [createBaseVNode("div", { class: normalizeClass([
					providerDefinition.value?.iconColor || providerDefinition.value?.icon,
					"absolute",
					"left-50%",
					"top-50%",
					"-translate-x-1/2",
					"-translate-y-1/2",
					"text-2xl"
				]) }, null, 2)])) : createCommentVNode("", true), createBaseVNode("h2", _hoisted_10, toDisplayString(providerDefinition.value?.nameLocalize({ t: unref(t) }) || providerDefinition.value?.name || providerId.value), 1)]), createBaseVNode("div", _hoisted_11, toDisplayString(providerDefinition.value?.descriptionLocalize({ t: unref(t) }) || providerDefinition.value?.description), 1)]), createBaseVNode("div", _hoisted_12, [createVNode(unref(DropdownMenuRoot_default), null, {
					default: withCtx(() => [createVNode(unref(DropdownMenuTrigger_default), {
						"as-child": "",
						"aria-label": unref(t)("settings.pages.providers.catalog.edit.actions.more-options")
					}, {
						default: withCtx(() => [createVNode(unref(button_default), {
							size: "sm",
							variant: "secondary"
						}, {
							default: withCtx(() => [..._cache[4] || (_cache[4] = [createBaseVNode("div", { class: normalizeClass(["i-solar:menu-dots-bold"]) }, null, -1)])]),
							_: 1
						})]),
						_: 1
					}, 8, ["aria-label"]), createVNode(unref(DropdownMenuPortal_default), null, {
						default: withCtx(() => [createVNode(unref(DropdownMenuContent_default), {
							class: normalizeClass([
								"bg-white",
								"dark:bg-neutral-800/90",
								"shadow-md",
								"dark:shadow-lg",
								"will-change-[opacity,transform] min-w-40 rounded-xl p-1 outline-none",
								"data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade data-[side=right]:animate-slideLeftAndFade data-[side=top]:animate-slideDownAndFade"
							]),
							"side-offset": 8,
							align: "end"
						}, {
							default: withCtx(() => [createVNode(unref(DropdownMenuItem_default), {
								class: normalizeClass([
									"relative",
									"flex",
									"cursor-pointer",
									"select-none",
									"items-center",
									"rounded-lg",
									"px-3",
									"py-2",
									"text-sm",
									"leading-none",
									"outline-none",
									"data-[disabled]:pointer-events-none",
									"data-[highlighted]:bg-red-100/30",
									"data-[highlighted]:text-red-700",
									"dark:data-[highlighted]:bg-red-500/20",
									"dark:data-[highlighted]:text-red-200",
									"transition-colors",
									"duration-250",
									"ease-in-out"
								]),
								onClick: handleDeleteProvider
							}, {
								default: withCtx(() => [_cache[5] || (_cache[5] = createBaseVNode("div", { class: normalizeClass(["i-solar:trash-bin-minimalistic-bold-duotone"]) }, null, -1)), createBaseVNode("div", null, toDisplayString(unref(t)("settings.pages.providers.catalog.edit.actions.delete")), 1)]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					})]),
					_: 1
				})])]), createVNode(unref(provider_settings_container_default), null, {
					default: withCtx(() => [!providerDefinition.value ? (openBlock(), createElementBlock("div", _hoisted_13, [_cache[6] || (_cache[6] = createBaseVNode("div", { class: normalizeClass(["i-ph:warning-circle-light", "text-3xl"]) }, null, -1)), createBaseVNode("div", null, toDisplayString(unref(t)("settings.pages.providers.catalog.edit.definition-id-not-found")), 1)])) : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
						createVNode(unref(provider_basic_settings_default), {
							title: unref(t)("settings.pages.providers.common.section.basic.title"),
							description: unref(t)("settings.pages.providers.common.section.basic.description")
						}, {
							default: withCtx(() => [createBaseVNode("div", _hoisted_14, [(openBlock(true), createElementBlock(Fragment, null, renderList(basicFields.value, (field) => {
								return openBlock(), createElementBlock("div", { key: field.key }, [field.key === "apiKey" ? (openBlock(), createBlock(unref(provider_api_key_input_default), {
									key: 0,
									modelValue: unref(providerConfigEdit).config[field.key],
									"onUpdate:modelValue": ($event) => unref(providerConfigEdit).config[field.key] = $event,
									"provider-name": providerDefinition.value?.nameLocalize({ t: unref(t) }) || providerDefinition.value?.name || "",
									label: field.label,
									description: field.description,
									placeholder: field.placeholder,
									required: field.required
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"provider-name",
									"label",
									"description",
									"placeholder",
									"required"
								])) : field.key === "baseUrl" ? (openBlock(), createBlock(unref(provider_base_url_input_default), {
									key: 1,
									modelValue: unref(providerConfigEdit).config[field.key],
									"onUpdate:modelValue": ($event) => unref(providerConfigEdit).config[field.key] = $event,
									label: field.label,
									description: field.description,
									placeholder: field.placeholder,
									required: field.required
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label",
									"description",
									"placeholder",
									"required"
								])) : field.key === "accountId" ? (openBlock(), createBlock(unref(provider_account_id_input_default), {
									key: 2,
									modelValue: unref(providerConfigEdit).config[field.key],
									"onUpdate:modelValue": ($event) => unref(providerConfigEdit).config[field.key] = $event,
									label: field.label,
									description: field.description,
									placeholder: field.placeholder,
									required: field.required
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label",
									"description",
									"placeholder",
									"required"
								])) : (openBlock(), createBlock(unref(field_input_default), {
									key: 3,
									modelValue: unref(providerConfigEdit).config[field.key],
									"onUpdate:modelValue": ($event) => unref(providerConfigEdit).config[field.key] = $event,
									label: field.label,
									description: field.description,
									placeholder: field.placeholder,
									required: field.required,
									type: field.type || "text"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label",
									"description",
									"placeholder",
									"required",
									"type"
								]))]);
							}), 128))])]),
							_: 1
						}, 8, ["title", "description"]),
						advancedFields.value.length > 0 ? (openBlock(), createBlock(unref(provider_advanced_settings_default), {
							key: 0,
							title: unref(t)("settings.pages.providers.common.section.advanced.title")
						}, {
							default: withCtx(() => [createBaseVNode("div", _hoisted_15, [(openBlock(true), createElementBlock(Fragment, null, renderList(advancedFields.value, (field) => {
								return openBlock(), createElementBlock("div", { key: field.key }, [field.type === "key-values" ? (openBlock(), createBlock(unref(field_key_values_default), {
									key: 0,
									modelValue: headerRows.value,
									"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => headerRows.value = $event),
									label: field.label,
									description: field.description,
									placeholder: field.placeholder,
									required: field.required,
									"key-placeholder": unref(t)("settings.pages.providers.catalog.edit.config.common.fields.field.headers.key.placeholder"),
									"value-placeholder": unref(t)("settings.pages.providers.catalog.edit.config.common.fields.field.headers.value.placeholder"),
									onRemove: removeHeaderRow
								}, null, 8, [
									"modelValue",
									"label",
									"description",
									"placeholder",
									"required",
									"key-placeholder",
									"value-placeholder"
								])) : field.key === "baseUrl" ? (openBlock(), createBlock(unref(provider_base_url_input_default), {
									key: 1,
									modelValue: unref(providerConfigEdit).config[field.key],
									"onUpdate:modelValue": ($event) => unref(providerConfigEdit).config[field.key] = $event,
									label: field.label,
									description: field.description,
									placeholder: field.placeholder,
									required: field.required
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label",
									"description",
									"placeholder",
									"required"
								])) : field.type === "select" ? (openBlock(), createBlock(unref(field_combobox_select_default), {
									key: 2,
									modelValue: unref(providerConfigEdit).config[field.key],
									"onUpdate:modelValue": ($event) => unref(providerConfigEdit).config[field.key] = $event,
									label: field.label,
									description: field.description,
									placeholder: field.placeholder,
									options: field.options
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label",
									"description",
									"placeholder",
									"options"
								])) : (openBlock(), createBlock(unref(field_input_default), {
									key: 3,
									modelValue: unref(providerConfigEdit).config[field.key],
									"onUpdate:modelValue": ($event) => unref(providerConfigEdit).config[field.key] = $event,
									label: field.label,
									description: field.description,
									placeholder: field.placeholder,
									required: field.required,
									type: field.type || "text"
								}, null, 8, [
									"modelValue",
									"onUpdate:modelValue",
									"label",
									"description",
									"placeholder",
									"required",
									"type"
								]))]);
							}), 128))])]),
							_: 1
						}, 8, ["title"])) : createCommentVNode("", true),
						createBaseVNode("div", _hoisted_16, [
							shouldShowTroubleshootingOllamaConnectivity.value && providerDefinition.value.business?.({ t: unref(t) }).troubleshooting?.validators?.openaiCompatibleCheckConnectivity ? (openBlock(), createBlock(unref(callout_default), {
								key: 0,
								label: providerDefinition.value.business?.({ t: unref(t) }).troubleshooting?.validators?.openaiCompatibleCheckConnectivity?.label
							}, {
								default: withCtx(() => [createBaseVNode("div", { innerHTML: safeOllamaConnectivityTroubleshootingHtml.value }, null, 8, _hoisted_17)]),
								_: 1
							}, 8, ["label"])) : createCommentVNode("", true),
							createBaseVNode("div", _hoisted_18, [createBaseVNode("div", _hoisted_19, toDisplayString(unref(t)("settings.pages.providers.catalog.edit.validators.title")), 1), createVNode(unref(button_default), {
								size: "sm",
								variant: "secondary",
								loading: isValidating.value,
								disabled: isValidating.value,
								onClick: runValidation
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.providers.catalog.edit.validators.actions.validate")), 1)]),
								_: 1
							}, 8, ["loading", "disabled"])]),
							createVNode(unref(provider_validation_details_dialog_default), {
								modelValue: showValidationDetails.value,
								"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => showValidationDetails.value = $event),
								steps: validationSteps.value,
								"step-id": activeValidationStepId.value
							}, null, 8, [
								"modelValue",
								"steps",
								"step-id"
							]),
							validationSteps.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_20, [(openBlock(true), createElementBlock(Fragment, null, renderList(validationSteps.value, (step) => {
								return openBlock(), createElementBlock("div", {
									key: step.id,
									class: "h-full"
								}, [createBaseVNode("div", _hoisted_21, [createBaseVNode("div", _hoisted_22, [createBaseVNode("div", _hoisted_23, toDisplayString(step.label), 1), createBaseVNode("div", _hoisted_24, [createVNode(unref(button_default), {
									size: "sm",
									variant: "ghost",
									title: step.status === "valid" ? unref(t)("settings.pages.providers.catalog.edit.validators.status.valid") : step.status === "invalid" ? unref(t)("settings.pages.providers.catalog.edit.validators.status.invalid") : step.status === "validating" ? unref(t)("settings.pages.providers.catalog.edit.validators.status.validating") : "",
									onClick: () => {
										activeValidationStepId.value = step.id;
										showValidationDetails.value = true;
									}
								}, {
									default: withCtx(() => [createBaseVNode("div", { class: normalizeClass([
										"text-lg",
										"min-w-8",
										step.status === "valid" ? "i-solar:check-circle-line-duotone text-emerald-600 dark:text-emerald-500" : "",
										step.status === "invalid" ? "i-solar:close-circle-line-duotone text-red-600 dark:text-red-500" : "",
										step.status === "validating" ? "i-solar:clock-circle-line-duotone text-amber-600 dark:text-amber-400" : "",
										step.status === "idle" ? "i-solar:minus-circle-line-duotone text-neutral-300 dark:text-neutral-600" : ""
									]) }, null, 2)]),
									_: 2
								}, 1032, ["title", "onClick"])])])])]);
							}), 128))])) : (openBlock(), createElementBlock("div", _hoisted_25, toDisplayString(unref(t)("settings.pages.providers.catalog.edit.validators.empty")), 1)),
							createBaseVNode("div", _hoisted_26, [hasValidationFailures.value ? (openBlock(), createBlock(unref(alert_default), {
								key: 0,
								type: "warning"
							}, {
								title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.providers.catalog.edit.validation.failed.title")), 1)]),
								content: withCtx(() => [createBaseVNode("div", _hoisted_27, [createBaseVNode("span", _hoisted_28, toDisplayString(unref(t)("settings.pages.providers.catalog.edit.validation.failed.description")), 1), createVNode(unref(button_default), {
									size: "sm",
									variant: "caution",
									onClick: handleSaveAnyway
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.providers.catalog.edit.validation.failed.action")), 1)]),
									_: 1
								})])]),
								_: 1
							})) : createCommentVNode("", true)])
						])
					], 64))]),
					_: 1
				})])]),
				_: 1
			}, 8, [
				"provider-name",
				"provider-icon",
				"provider-icon-color",
				"on-back"
			]));
		};
	}
});
//#endregion
export { _providerId__default as default };
