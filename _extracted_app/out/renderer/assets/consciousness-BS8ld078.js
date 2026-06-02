import { A as defineComponent, C as createCommentVNode, D as createTextVNode, E as createSlots, It as toDisplayString, O as createVNode, Q as resolveDirective, S as createBlock, Y as renderList, _t as isRef, dt as withDirectives, h as Fragment, jt as unref, ot as watch, p as withModifiers, q as openBlock, u as vModelText, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { t as RouterLink } from "./vue-router-CDAOT5pG.js";
import { B as error_container_default, H as radio_card_simple_default, U as radio_card_many_select_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { i as useConsciousnessStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as useAnalytics } from "./use-analytics-CgPAuwLD.js";
import "./composables-Sq_jp5XP.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/modules/consciousness.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	bg: "neutral-50 dark:[rgba(0,0,0,0.3)]",
	"rounded-xl": "",
	"p-4": "",
	flex: "~ col gap-4"
};
var _hoisted_2 = { flex: "~ col gap-4" };
var _hoisted_3 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-500" };
var _hoisted_4 = { text: "neutral-400 dark:neutral-400" };
var _hoisted_5 = { "max-w-full": "" };
var _hoisted_6 = {
	key: 0,
	flex: "~ row gap-4",
	"min-w-0": "",
	"of-x-auto": "",
	"scroll-smooth": "",
	role: "radiogroup"
};
var _hoisted_7 = ["onClick"];
var _hoisted_8 = { class: "rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-700 font-medium dark:bg-amber-900/30 dark:text-amber-300" };
var _hoisted_9 = { key: 1 };
var _hoisted_10 = { class: "flex flex-col" };
var _hoisted_11 = { class: "font-medium" };
var _hoisted_12 = { class: "text-sm text-neutral-400 dark:text-neutral-500" };
var _hoisted_13 = { key: 0 };
var _hoisted_14 = { flex: "~ col gap-4" };
var _hoisted_15 = { class: "text-lg md:text-2xl" };
var _hoisted_16 = { class: "flex flex-col items-start gap-1 text-neutral-400 md:flex-row md:items-center md:justify-between dark:text-neutral-400" };
var _hoisted_17 = {
	key: 0,
	class: "text-sm text-neutral-400 font-medium dark:text-neutral-400"
};
var _hoisted_18 = {
	key: 0,
	class: "flex items-center justify-center py-4"
};
var _hoisted_19 = { class: "mt-2" };
var _hoisted_20 = { class: "mb-1 block text-sm font-medium" };
var _hoisted_21 = ["placeholder"];
var _hoisted_22 = { key: 1 };
var _hoisted_23 = { flex: "~ col gap-4" };
var _hoisted_24 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-400" };
var _hoisted_25 = { text: "neutral-400 dark:neutral-500" };
var _hoisted_26 = { class: "flex items-center gap-3 border border-primary-200 rounded-lg bg-primary-50 p-4 dark:border-primary-800 dark:bg-primary-900/20" };
var _hoisted_27 = { class: "flex flex-col" };
var _hoisted_28 = { class: "font-medium" };
var _hoisted_29 = { class: "text-sm text-primary-600 dark:text-primary-400" };
var _hoisted_30 = { class: "mt-2" };
var _hoisted_31 = { class: "mb-1 block text-sm font-medium" };
var _hoisted_32 = ["placeholder"];
var _hoisted_33 = {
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
var consciousness_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "consciousness",
	setup(__props) {
		const providersStore = useProvidersStore();
		const consciousnessStore = useConsciousnessStore();
		const { persistedChatProvidersMetadata, configuredProviders } = storeToRefs(providersStore);
		const { activeProvider, activeModel, customModelName, modelSearchQuery, supportsModelListing, providerModels, isLoadingActiveProviderModels, activeProviderModelError } = storeToRefs(consciousnessStore);
		const { t } = useI18n();
		const { trackProviderClick } = useAnalytics();
		watch(activeProvider, async (provider, oldProvider) => {
			if (!provider) return;
			if (oldProvider !== void 0 && oldProvider !== provider) activeModel.value = "";
			await consciousnessStore.loadModelsForProvider(provider);
		}, { immediate: true });
		function updateCustomModelName(value) {
			customModelName.value = value;
		}
		function handleDeleteProvider(providerId) {
			if (activeProvider.value === providerId) {
				activeProvider.value = "";
				activeModel.value = "";
			}
			providersStore.deleteProvider(providerId);
		}
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1, [createBaseVNode("div", null, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_3, toDisplayString(unref(t)("settings.pages.providers.title")), 1), createBaseVNode("div", _hoisted_4, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.description")), 1)])]), createBaseVNode("div", _hoisted_5, [unref(persistedChatProvidersMetadata).length > 0 ? (openBlock(), createElementBlock("fieldset", _hoisted_6, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(persistedChatProvidersMetadata), (metadata) => {
				return openBlock(), createBlock(unref(radio_card_simple_default), {
					id: metadata.id,
					key: metadata.id,
					modelValue: unref(activeProvider),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(activeProvider) ? activeProvider.value = $event : null),
					name: "provider",
					value: metadata.id,
					title: metadata.localizedName || "Unknown",
					description: metadata.localizedDescription,
					onClick: ($event) => unref(trackProviderClick)(metadata.id, "consciousness")
				}, createSlots({ _: 2 }, [!metadata.id.startsWith("official-provider") ? {
					name: "topRight",
					fn: withCtx(() => [createBaseVNode("button", {
						type: "button",
						class: "rounded bg-neutral-100 p-1 text-neutral-600 transition-colors dark:bg-neutral-800/60 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-700/60",
						onClick: withModifiers(($event) => handleDeleteProvider(metadata.id), ["stop", "prevent"])
					}, [..._cache[7] || (_cache[7] = [createBaseVNode("div", {
						"i-solar:trash-bin-trash-bold-duotone": "",
						class: "text-base"
					}, null, -1)])], 8, _hoisted_7)]),
					key: "0"
				} : void 0, unref(configuredProviders)[metadata.id] === false ? {
					name: "bottomRight",
					fn: withCtx(() => [createBaseVNode("div", _hoisted_8, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.health_check_failed")), 1)]),
					key: "1"
				} : void 0]), 1032, [
					"id",
					"modelValue",
					"value",
					"title",
					"description",
					"onClick"
				]);
			}), 128)), createVNode(unref(RouterLink), {
				to: "/settings/providers",
				border: "2px solid",
				class: "border-neutral-100 bg-white dark:border-neutral-900 hover:border-primary-500/30 dark:bg-neutral-900/20 dark:hover:border-primary-400/30",
				flex: "~ col items-center justify-center",
				transition: "all duration-200 ease-in-out",
				relative: "",
				"min-w-50": "",
				"w-fit": "",
				"rounded-xl": "",
				"p-4": ""
			}, {
				default: withCtx(() => [..._cache[8] || (_cache[8] = [createBaseVNode("div", {
					"i-solar:add-circle-line-duotone": "",
					class: "text-2xl text-neutral-500 dark:text-neutral-500"
				}, null, -1), createBaseVNode("div", {
					class: "bg-dotted-neutral-200/80 dark:bg-dotted-neutral-700/50",
					absolute: "",
					"inset-0": "",
					"z--1": "",
					style: {
						"background-size": "10px 10px",
						"mask-image": "linear-gradient(165deg, white 30%, transparent 50%)"
					}
				}, null, -1)])]),
				_: 1
			})])) : (openBlock(), createElementBlock("div", _hoisted_9, [createVNode(unref(RouterLink), {
				class: "flex items-center gap-3 rounded-lg p-4",
				border: "2 dashed neutral-200 dark:neutral-800",
				bg: "neutral-50 dark:neutral-800",
				transition: "colors duration-200 ease-in-out",
				to: "/settings/providers"
			}, {
				default: withCtx(() => [
					_cache[9] || (_cache[9] = createBaseVNode("div", {
						"i-solar:warning-circle-line-duotone": "",
						class: "text-2xl text-amber-500 dark:text-amber-400"
					}, null, -1)),
					createBaseVNode("div", _hoisted_10, [createBaseVNode("span", _hoisted_11, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_providers_configured_title")), 1), createBaseVNode("span", _hoisted_12, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_providers_configured_description")), 1)]),
					_cache[10] || (_cache[10] = createBaseVNode("div", {
						"i-solar:arrow-right-line-duotone": "",
						class: "ml-auto text-xl text-neutral-400 dark:text-neutral-500"
					}, null, -1))
				]),
				_: 1
			})]))])])]), unref(activeProvider) && unref(supportsModelListing) ? (openBlock(), createElementBlock("div", _hoisted_13, [createBaseVNode("div", _hoisted_14, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_15, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.title")), 1), createBaseVNode("div", _hoisted_16, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.subtitle")), 1), unref(activeModel) ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.current_model_label")) + " " + toDisplayString(unref(activeModel)), 1)) : createCommentVNode("", true)])]), unref(isLoadingActiveProviderModels) ? (openBlock(), createElementBlock("div", _hoisted_18, [_cache[11] || (_cache[11] = createBaseVNode("div", { class: "mr-2 animate-spin" }, [createBaseVNode("div", {
				"i-solar:spinner-line-duotone": "",
				"text-xl": ""
			})], -1)), createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.loading")), 1)])) : unref(activeProviderModelError) ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(unref(error_container_default), {
				title: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.error"),
				error: unref(activeProviderModelError)
			}, null, 8, ["title", "error"]), createBaseVNode("div", _hoisted_19, [createBaseVNode("label", _hoisted_20, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_name")), 1), withDirectives(createBaseVNode("input", {
				"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(activeModel) ? activeModel.value = $event : null),
				type: "text",
				class: "w-full border border-neutral-300 rounded bg-white px-3 py-2 dark:border-neutral-700 dark:bg-neutral-900",
				placeholder: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_placeholder")
			}, null, 8, _hoisted_21), [[vModelText, unref(activeModel)]])])], 64)) : unref(providerModels).length === 0 && !unref(isLoadingActiveProviderModels) && !unref(activeProviderModelError) ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [createVNode(unref(alert_default), { type: "warning" }, {
				title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_models")), 1)]),
				content: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_models_description")), 1)]),
				_: 1
			}), createVNode(unref(radio_card_many_select_default), {
				modelValue: unref(activeModel),
				"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(activeModel) ? activeModel.value = $event : null),
				"search-query": unref(modelSearchQuery),
				"onUpdate:searchQuery": _cache[3] || (_cache[3] = ($event) => isRef(modelSearchQuery) ? modelSearchQuery.value = $event : null),
				items: [],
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
				"collapse-button-text": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.collapse"),
				"onUpdate:customValue": updateCustomModelName
			}, null, 8, [
				"modelValue",
				"search-query",
				"search-placeholder",
				"search-no-results-title",
				"search-no-results-description",
				"search-results-text",
				"custom-input-placeholder",
				"expand-button-text",
				"collapse-button-text"
			])], 64)) : unref(providerModels).length > 0 ? (openBlock(), createBlock(unref(radio_card_many_select_default), {
				key: 3,
				modelValue: unref(activeModel),
				"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(activeModel) ? activeModel.value = $event : null),
				"search-query": unref(modelSearchQuery),
				"onUpdate:searchQuery": _cache[5] || (_cache[5] = ($event) => isRef(modelSearchQuery) ? modelSearchQuery.value = $event : null),
				items: unref(providerModels),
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
				"collapse-button-text": unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.collapse"),
				"expanded-class": "mb-12",
				"onUpdate:customValue": updateCustomModelName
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
			])) : createCommentVNode("", true)])])) : unref(activeProvider) && !unref(supportsModelListing) ? (openBlock(), createElementBlock("div", _hoisted_22, [createBaseVNode("div", _hoisted_23, [
				createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_24, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.title")), 1), createBaseVNode("div", _hoisted_25, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.subtitle")), 1)])]),
				createBaseVNode("div", _hoisted_26, [_cache[12] || (_cache[12] = createBaseVNode("div", {
					"i-solar:info-circle-line-duotone": "",
					class: "text-2xl text-primary-500 dark:text-primary-400"
				}, null, -1)), createBaseVNode("div", _hoisted_27, [createBaseVNode("span", _hoisted_28, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.not_supported")), 1), createBaseVNode("span", _hoisted_29, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.not_supported_description")), 1)])]),
				createBaseVNode("div", _hoisted_30, [createBaseVNode("label", _hoisted_31, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_name")), 1), withDirectives(createBaseVNode("input", {
					"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => isRef(activeModel) ? activeModel.value = $event : null),
					type: "text",
					class: "w-full border border-neutral-300 rounded bg-white px-3 py-2 dark:border-neutral-700 dark:bg-neutral-900",
					placeholder: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_placeholder")
				}, null, 8, _hoisted_32), [[vModelText, unref(activeModel)]])])
			])])) : createCommentVNode("", true)]), withDirectives((openBlock(), createElementBlock("div", _hoisted_33, [..._cache[13] || (_cache[13] = [createBaseVNode("div", {
				text: "60",
				"i-solar:ghost-bold-duotone": ""
			}, null, -1)])])), [[_directive_motion]])], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/modules/consciousness.vue
if (typeof route_block_default === "function") route_block_default(consciousness_vue_vue_type_script_setup_true_lang_default);
var consciousness_default = consciousness_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { consciousness_default as default };
