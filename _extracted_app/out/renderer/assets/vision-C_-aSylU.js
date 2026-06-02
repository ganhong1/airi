import { A as defineComponent, C as createCommentVNode, D as createTextVNode, E as createSlots, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, Y as renderList, _t as isRef, b as computed, dt as withDirectives, h as Fragment, jt as unref, ot as watch, p as withModifiers, q as openBlock, u as vModelText, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { t as RouterLink } from "./vue-router-CDAOT5pG.js";
import { D as field_checkbox_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { B as error_container_default, H as radio_card_simple_default, U as radio_card_many_select_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as useAnalytics } from "./use-analytics-CgPAuwLD.js";
import "./composables-Sq_jp5XP.js";
import { r as useVisionStore, t as useVisionProcessingStore } from "./vision-B4rpZW5u.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/modules/vision.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-6"
]) };
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-neutral-50",
	"p-4",
	"dark:bg-[rgba(0,0,0,0.3)]"
]) };
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass([
	"text-lg",
	"text-neutral-500",
	"md:text-2xl",
	"dark:text-neutral-500"
]) };
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass(["text-neutral-400", "dark:text-neutral-400"]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass(["max-w-full"]) };
var _hoisted_7 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"min-w-0",
		"flex-row",
		"gap-4",
		"of-x-auto",
		"scroll-smooth"
	]),
	role: "radiogroup"
};
var _hoisted_8 = ["onClick"];
var _hoisted_9 = { class: /* @__PURE__ */ normalizeClass([
	"rounded",
	"bg-amber-100",
	"px-2",
	"py-0.5",
	"text-xs",
	"font-medium",
	"text-amber-700",
	"dark:bg-amber-900/30",
	"dark:text-amber-300"
]) };
var _hoisted_10 = { key: 1 };
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass(["flex", "flex-col"]) };
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass(["font-medium"]) };
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"text-neutral-400",
	"dark:text-neutral-500"
]) };
var _hoisted_14 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"rounded-xl",
		"bg-neutral-50",
		"p-4",
		"dark:bg-[rgba(0,0,0,0.3)]"
	])
};
var _hoisted_15 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var _hoisted_16 = { class: /* @__PURE__ */ normalizeClass(["text-lg", "md:text-2xl"]) };
var _hoisted_17 = { class: /* @__PURE__ */ normalizeClass(["text-neutral-400", "dark:text-neutral-400"]) };
var _hoisted_18 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"items-center",
		"justify-center",
		"py-4"
	])
};
var _hoisted_19 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"rounded-xl",
		"bg-neutral-50",
		"p-4",
		"dark:bg-[rgba(0,0,0,0.3)]"
	])
};
var _hoisted_20 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var _hoisted_21 = { class: /* @__PURE__ */ normalizeClass([
	"text-lg",
	"text-neutral-500",
	"md:text-2xl",
	"dark:text-neutral-400"
]) };
var _hoisted_22 = { class: /* @__PURE__ */ normalizeClass(["text-neutral-400", "dark:text-neutral-500"]) };
var _hoisted_23 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"gap-3",
	"rounded-lg",
	"border",
	"border-primary-200",
	"bg-primary-50",
	"p-4",
	"dark:border-primary-800",
	"dark:bg-primary-900/20"
]) };
var _hoisted_24 = { class: /* @__PURE__ */ normalizeClass(["flex", "flex-col"]) };
var _hoisted_25 = { class: /* @__PURE__ */ normalizeClass(["font-medium"]) };
var _hoisted_26 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"text-primary-600",
	"dark:text-primary-400"
]) };
var _hoisted_27 = { class: /* @__PURE__ */ normalizeClass(["mt-2"]) };
var _hoisted_28 = { class: /* @__PURE__ */ normalizeClass([
	"mb-1",
	"block",
	"text-sm",
	"font-medium"
]) };
var _hoisted_29 = ["placeholder"];
var _hoisted_30 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-neutral-50",
	"p-4",
	"dark:bg-[rgba(0,0,0,0.3)]"
]) };
var _hoisted_31 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var _hoisted_32 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"gap-4",
	"md:grid-cols-3"
]) };
var _hoisted_33 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-lg",
	"border",
	"border-neutral-200",
	"bg-white",
	"p-3",
	"dark:border-neutral-800",
	"dark:bg-neutral-900"
]) };
var _hoisted_34 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"font-medium",
	"text-neutral-600",
	"dark:text-neutral-200"
]) };
var _hoisted_35 = { class: /* @__PURE__ */ normalizeClass(["text-xs", "text-neutral-400"]) };
var _hoisted_36 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-lg",
	"border",
	"border-neutral-200",
	"bg-white",
	"p-3",
	"dark:border-neutral-800",
	"dark:bg-neutral-900"
]) };
var _hoisted_37 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"font-medium",
	"text-neutral-600",
	"dark:text-neutral-200"
]) };
var _hoisted_38 = { class: /* @__PURE__ */ normalizeClass(["text-xs", "text-neutral-400"]) };
var _hoisted_39 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-lg",
	"border",
	"border-neutral-200",
	"bg-white",
	"p-3",
	"dark:border-neutral-800",
	"dark:bg-neutral-900"
]) };
var _hoisted_40 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"font-medium",
	"text-neutral-600",
	"dark:text-neutral-200"
]) };
var _hoisted_41 = { class: /* @__PURE__ */ normalizeClass(["text-xs", "text-neutral-400"]) };
var _hoisted_42 = {
	key: 2,
	class: /* @__PURE__ */ normalizeClass([
		"rounded-xl",
		"bg-neutral-50",
		"p-4",
		"dark:bg-[rgba(0,0,0,0.3)]"
	])
};
var _hoisted_43 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var vision_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "vision",
	setup(__props) {
		const providersStore = useProvidersStore();
		const visionStore = useVisionStore();
		const visionProcessingStore = useVisionProcessingStore();
		const { persistedChatProvidersMetadata, configuredProviders } = storeToRefs(providersStore);
		const { activeProvider, activeModel, customModelName, ollamaThinkingEnabled, modelSearchQuery, supportsModelListing, providerModels, isLoadingActiveProviderModels, activeProviderModelError } = storeToRefs(visionStore);
		const { captureIntervalMs, captureCount, contextUpdateCount, lastCaptureAt, lastContextUpdateAt, isRunning } = storeToRefs(visionProcessingStore);
		const { t } = useI18n();
		const { trackProviderClick } = useAnalytics();
		watch(activeProvider, async (provider, oldProvider) => {
			if (!provider) return;
			if (oldProvider !== void 0 && oldProvider !== provider) visionStore.resetModelSelection();
			await visionStore.loadModelsForProvider(provider);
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
		const formattedLastCapture = computed(() => formatRelativeTime(lastCaptureAt.value));
		const formattedLastContextUpdate = computed(() => formatRelativeTime(lastContextUpdateAt.value));
		const isOllamaVisionProvider = computed(() => activeProvider.value === "ollama");
		function formatRelativeTime(timestamp) {
			if (!timestamp) return "Never";
			const diffMs = Date.now() - timestamp;
			const diffSeconds = Math.max(0, Math.floor(diffMs / 1e3));
			if (diffSeconds < 60) return `${diffSeconds}s ago`;
			const diffMinutes = Math.floor(diffSeconds / 60);
			if (diffMinutes < 60) return `${diffMinutes}m ago`;
			return `${Math.floor(diffMinutes / 60)}h ago`;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_4, toDisplayString(unref(t)("settings.pages.providers.title")), 1), createBaseVNode("div", _hoisted_5, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.description")), 1)])]), createBaseVNode("div", _hoisted_6, [unref(persistedChatProvidersMetadata).length > 0 ? (openBlock(), createElementBlock("fieldset", _hoisted_7, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(persistedChatProvidersMetadata), (metadata) => {
					return openBlock(), createBlock(unref(radio_card_simple_default), {
						id: metadata.id,
						key: metadata.id,
						modelValue: unref(activeProvider),
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(activeProvider) ? activeProvider.value = $event : null),
						name: "provider",
						value: metadata.id,
						title: metadata.localizedName || "Unknown",
						description: metadata.localizedDescription,
						onClick: ($event) => unref(trackProviderClick)(metadata.id, "vision")
					}, createSlots({
						topRight: withCtx(() => [createBaseVNode("button", {
							type: "button",
							class: normalizeClass([
								"rounded",
								"bg-neutral-100",
								"p-1",
								"text-neutral-600",
								"transition-colors",
								"hover:bg-neutral-200",
								"dark:bg-neutral-800/60",
								"dark:text-neutral-300",
								"dark:hover:bg-neutral-700/60"
							]),
							onClick: withModifiers(($event) => handleDeleteProvider(metadata.id), ["stop", "prevent"])
						}, [..._cache[6] || (_cache[6] = [createBaseVNode("div", { class: normalizeClass(["text-base", "i-solar:trash-bin-trash-bold-duotone"]) }, null, -1)])], 8, _hoisted_8)]),
						_: 2
					}, [unref(configuredProviders)[metadata.id] === false ? {
						name: "bottomRight",
						fn: withCtx(() => [createBaseVNode("div", _hoisted_9, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.health_check_failed")), 1)]),
						key: "0"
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
					class: normalizeClass([
						"relative",
						"min-w-50",
						"w-fit",
						"rounded-xl",
						"border-2",
						"border-neutral-100",
						"bg-white",
						"p-4",
						"transition",
						"duration-200",
						"ease-in-out",
						"hover:border-primary-500/30",
						"dark:border-neutral-900",
						"dark:bg-neutral-900/20",
						"dark:hover:border-primary-400/30",
						"flex",
						"items-center",
						"justify-center"
					])
				}, {
					default: withCtx(() => [..._cache[7] || (_cache[7] = [createBaseVNode("div", { class: normalizeClass([
						"text-2xl",
						"text-neutral-500",
						"dark:text-neutral-500",
						"i-solar:add-circle-line-duotone"
					]) }, null, -1), createBaseVNode("div", {
						class: normalizeClass([
							"absolute",
							"inset-0",
							"z--1",
							"bg-dotted-neutral-200/80",
							"dark:bg-dotted-neutral-700/50"
						]),
						style: {
							"background-size": "10px 10px",
							"mask-image": "linear-gradient(165deg, white 30%, transparent 50%)"
						}
					}, null, -1)])]),
					_: 1
				})])) : (openBlock(), createElementBlock("div", _hoisted_10, [createVNode(unref(RouterLink), {
					to: "/settings/providers",
					class: normalizeClass([
						"flex",
						"items-center",
						"gap-3",
						"rounded-lg",
						"border-2",
						"border-dashed",
						"border-neutral-200",
						"bg-neutral-50",
						"p-4",
						"transition",
						"duration-200",
						"ease-in-out",
						"dark:border-neutral-800",
						"dark:bg-neutral-800"
					])
				}, {
					default: withCtx(() => [
						_cache[8] || (_cache[8] = createBaseVNode("div", { class: normalizeClass([
							"text-2xl",
							"text-amber-500",
							"dark:text-amber-400",
							"i-solar:warning-circle-line-duotone"
						]) }, null, -1)),
						createBaseVNode("div", _hoisted_11, [createBaseVNode("span", _hoisted_12, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_providers_configured_title")), 1), createBaseVNode("span", _hoisted_13, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_providers_configured_description")), 1)]),
						_cache[9] || (_cache[9] = createBaseVNode("div", { class: normalizeClass([
							"ml-auto",
							"text-xl",
							"text-neutral-400",
							"dark:text-neutral-500",
							"i-solar:arrow-right-line-duotone"
						]) }, null, -1))
					]),
					_: 1
				})]))])])]),
				unref(activeProvider) && unref(supportsModelListing) ? (openBlock(), createElementBlock("div", _hoisted_14, [createBaseVNode("div", _hoisted_15, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_16, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.title")), 1), createBaseVNode("div", _hoisted_17, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.subtitle")), 1)])]), unref(isLoadingActiveProviderModels) ? (openBlock(), createElementBlock("div", _hoisted_18, [_cache[10] || (_cache[10] = createBaseVNode("div", { class: normalizeClass(["mr-2", "animate-spin"]) }, [createBaseVNode("div", { class: normalizeClass(["text-xl", "i-solar:spinner-line-duotone"]) })], -1)), createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.loading")), 1)])) : unref(activeProviderModelError) ? (openBlock(), createBlock(unref(error_container_default), {
					key: 1,
					title: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.error"),
					error: unref(activeProviderModelError)
				}, null, 8, ["title", "error"])) : unref(providerModels).length === 0 && !unref(isLoadingActiveProviderModels) ? (openBlock(), createBlock(unref(alert_default), {
					key: 2,
					type: "warning"
				}, {
					title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_models")), 1)]),
					content: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_models_description")), 1)]),
					_: 1
				})) : unref(providerModels).length > 0 ? (openBlock(), createBlock(unref(radio_card_many_select_default), {
					key: 3,
					modelValue: unref(activeModel),
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(activeModel) ? activeModel.value = $event : null),
					"search-query": unref(modelSearchQuery),
					"onUpdate:searchQuery": _cache[2] || (_cache[2] = ($event) => isRef(modelSearchQuery) ? modelSearchQuery.value = $event : null),
					items: unref(providerModels).sort((a, b) => a.id === unref(activeModel) ? -1 : b.id === unref(activeModel) ? 1 : 0),
					searchable: true,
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
				])) : createCommentVNode("", true)])])) : unref(activeProvider) && !unref(supportsModelListing) ? (openBlock(), createElementBlock("div", _hoisted_19, [createBaseVNode("div", _hoisted_20, [
					createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_21, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.title")), 1), createBaseVNode("div", _hoisted_22, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.subtitle")), 1)])]),
					createBaseVNode("div", _hoisted_23, [_cache[11] || (_cache[11] = createBaseVNode("div", { class: normalizeClass([
						"text-2xl",
						"text-primary-500",
						"dark:text-primary-400",
						"i-solar:info-circle-line-duotone"
					]) }, null, -1)), createBaseVNode("div", _hoisted_24, [createBaseVNode("span", _hoisted_25, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.not_supported")), 1), createBaseVNode("span", _hoisted_26, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.not_supported_description")), 1)])]),
					createBaseVNode("div", _hoisted_27, [createBaseVNode("label", _hoisted_28, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_name")), 1), withDirectives(createBaseVNode("input", {
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(activeModel) ? activeModel.value = $event : null),
						type: "text",
						class: normalizeClass([
							"w-full",
							"rounded",
							"border",
							"border-neutral-300",
							"bg-white",
							"px-3",
							"py-2",
							"dark:border-neutral-700",
							"dark:bg-neutral-900"
						]),
						placeholder: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_placeholder")
					}, null, 8, _hoisted_29), [[vModelText, unref(activeModel)]])])
				])])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_30, [createBaseVNode("div", _hoisted_31, [
					_cache[15] || (_cache[15] = createBaseVNode("div", null, [createBaseVNode("h2", { class: normalizeClass([
						"text-lg",
						"text-neutral-500",
						"md:text-2xl",
						"dark:text-neutral-400"
					]) }, " Vision capture cadence "), createBaseVNode("div", { class: normalizeClass(["text-neutral-400", "dark:text-neutral-400"]) }, " Tune how frequently the vision ticker captures a frame. ")], -1)),
					createVNode(unref(field_range_default), {
						modelValue: unref(captureIntervalMs),
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(captureIntervalMs) ? captureIntervalMs.value = $event : null),
						label: "Capture interval",
						description: "Lower values capture more frequently and may increase resource use.",
						min: 500,
						max: 15e3,
						step: 250,
						"format-value": (value) => `${(value / 1e3).toFixed(2)}s`
					}, null, 8, ["modelValue", "format-value"]),
					createBaseVNode("div", _hoisted_32, [
						createBaseVNode("div", _hoisted_33, [
							_cache[12] || (_cache[12] = createBaseVNode("div", { class: normalizeClass([
								"text-xs",
								"uppercase",
								"tracking-wide",
								"text-neutral-400"
							]) }, " Ticker ", -1)),
							createBaseVNode("div", _hoisted_34, toDisplayString(unref(isRunning) ? "Active" : "Idle"), 1),
							createBaseVNode("div", _hoisted_35, " Last capture " + toDisplayString(formattedLastCapture.value), 1)
						]),
						createBaseVNode("div", _hoisted_36, [
							_cache[13] || (_cache[13] = createBaseVNode("div", { class: normalizeClass([
								"text-xs",
								"uppercase",
								"tracking-wide",
								"text-neutral-400"
							]) }, " Captures ", -1)),
							createBaseVNode("div", _hoisted_37, toDisplayString(unref(captureCount)), 1),
							createBaseVNode("div", _hoisted_38, " Last update " + toDisplayString(formattedLastCapture.value), 1)
						]),
						createBaseVNode("div", _hoisted_39, [
							_cache[14] || (_cache[14] = createBaseVNode("div", { class: normalizeClass([
								"text-xs",
								"uppercase",
								"tracking-wide",
								"text-neutral-400"
							]) }, " Context updates ", -1)),
							createBaseVNode("div", _hoisted_40, toDisplayString(unref(contextUpdateCount)), 1),
							createBaseVNode("div", _hoisted_41, " Last update " + toDisplayString(formattedLastContextUpdate.value), 1)
						])
					])
				])]),
				isOllamaVisionProvider.value ? (openBlock(), createElementBlock("div", _hoisted_42, [createBaseVNode("div", _hoisted_43, [_cache[16] || (_cache[16] = createBaseVNode("div", null, [createBaseVNode("h2", { class: normalizeClass([
					"text-lg",
					"text-neutral-500",
					"md:text-2xl",
					"dark:text-neutral-400"
				]) }, " Provider request toggles "), createBaseVNode("div", { class: normalizeClass(["text-neutral-400", "dark:text-neutral-400"]) }, " Control provider-specific request flags for vision inference. ")], -1)), createVNode(unref(field_checkbox_default), {
					modelValue: unref(ollamaThinkingEnabled),
					"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isRef(ollamaThinkingEnabled) ? ollamaThinkingEnabled.value = $event : null),
					label: "Thinking (Ollama)",
					description: "When enabled, vision requests sent through Ollama include `think: true`. When disabled, they include `think: false`."
				}, null, 8, ["modelValue"])])])) : createCommentVNode("", true)
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/modules/vision.vue
if (typeof route_block_default === "function") route_block_default(vision_vue_vue_type_script_setup_true_lang_default);
var vision_default = vision_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { vision_default as default };
