import { A as defineComponent, C as createCommentVNode, D as createTextVNode, G as onUnmounted, It as toDisplayString, Nt as normalizeClass, O as createVNode, Q as resolveDirective, S as createBlock, St as ref, W as onMounted, Y as renderList, _t as isRef, dt as withDirectives, h as Fragment, jt as unref, l as vModelSelect, ot as watch, p as withModifiers, q as openBlock, u as vModelText, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { t as RouterLink } from "./vue-router-CDAOT5pG.js";
import { C as field_input_default, D as field_checkbox_default, h as textarea_default, l as skeleton_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { B as error_container_default, H as radio_card_simple_default, U as radio_card_many_select_default, V as voice_card_many_select_default, Y as test_dummy_marker_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useSpeechStore, r as generateSpeech } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as useAnalytics } from "./use-analytics-CgPAuwLD.js";
import "./composables-Sq_jp5XP.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/modules/speech.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { flex: "~ col md:row gap-6" };
var _hoisted_2 = {
	bg: "neutral-100 dark:[rgba(0,0,0,0.3)]",
	"rounded-xl": "",
	"p-4": "",
	flex: "~ col gap-4",
	class: "h-fit w-full md:w-[40%]"
};
var _hoisted_3 = { flex: "~ col gap-4" };
var _hoisted_4 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-400" };
var _hoisted_5 = { text: "neutral-400 dark:neutral-500" };
var _hoisted_6 = { "max-w-full": "" };
var _hoisted_7 = {
	key: 0,
	flex: "~ row gap-4",
	"min-w-0": "",
	"of-x-auto": "",
	"scroll-smooth": "",
	role: "radiogroup"
};
var _hoisted_8 = ["onClick"];
var _hoisted_9 = { key: 1 };
var _hoisted_10 = { key: 0 };
var _hoisted_11 = { flex: "~ col gap-4" };
var _hoisted_12 = { class: "text-lg md:text-2xl" };
var _hoisted_13 = { class: "flex flex-col items-start gap-1 text-neutral-400 md:flex-row md:items-center md:justify-between dark:text-neutral-400" };
var _hoisted_14 = {
	key: 0,
	class: "text-sm text-neutral-400 font-medium dark:text-neutral-400"
};
var _hoisted_15 = { key: 0 };
var _hoisted_16 = { key: 1 };
var _hoisted_17 = {
	key: 0,
	class: "flex items-center justify-center py-4"
};
var _hoisted_18 = { key: 0 };
var _hoisted_19 = { flex: "~ col gap-4" };
var _hoisted_20 = { key: 0 };
var _hoisted_21 = { class: "flex flex-col gap-4" };
var _hoisted_22 = { flex: "~ row gap-4" };
var _hoisted_23 = {
	key: 1,
	class: "space-y-6"
};
var _hoisted_24 = { flex: "~ col gap-4" };
var _hoisted_25 = {
	key: 4,
	class: "mt-2 space-y-6"
};
var _hoisted_26 = { key: 0 };
var _hoisted_27 = {
	flex: "~ col gap-6",
	class: "w-full md:w-[60%]"
};
var _hoisted_28 = {
	"w-full": "",
	"rounded-xl": ""
};
var _hoisted_29 = {
	class: "mb-4 text-lg text-neutral-500 md:text-2xl dark:text-neutral-400",
	"w-full": ""
};
var _hoisted_30 = { class: "inline-flex items-center gap-4" };
var _hoisted_31 = { flex: "~ col gap-4" };
var _hoisted_32 = {
	flex: "~ row",
	"gap-4": ""
};
var _hoisted_33 = ["disabled"];
var _hoisted_34 = {
	flex: "~ row",
	"items-center": "",
	"gap-2": ""
};
var _hoisted_35 = ["src"];
var _hoisted_36 = {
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
var speech_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "speech",
	setup(__props) {
		const { t } = useI18n();
		const providersStore = useProvidersStore();
		const speechStore = useSpeechStore();
		const { configuredSpeechProvidersMetadata } = storeToRefs(providersStore);
		const { activeSpeechProvider, activeSpeechModel, activeSpeechVoice, activeSpeechVoiceId, pitch, isLoadingSpeechProviderVoices, supportsModelListing, providerModels, isLoadingActiveProviderModels, activeProviderModelError, modelSearchQuery, speechProviderError, ssmlEnabled, availableVoices } = storeToRefs(speechStore);
		const { trackProviderClick } = useAnalytics();
		const voiceSearchQuery = ref("");
		const useSSML = ref(false);
		const testText = ref("Hello, my name is AI Assistant");
		const ssmlText = ref("");
		const isGenerating = ref(false);
		const audioUrl = ref("");
		const audioPlayer = ref(null);
		const errorMessage = ref("");
		function syncOpenAICompatibleSettings() {
			if (activeSpeechProvider.value !== "openai-compatible-audio-speech") return;
			const providerConfig = providersStore.getProviderConfig(activeSpeechProvider.value);
			if (providerConfig?.model) activeSpeechModel.value = providerConfig.model;
			else activeSpeechModel.value = "tts-1";
			if (providerConfig?.voice) {
				activeSpeechVoiceId.value = providerConfig.voice;
				updateCustomVoiceName(providerConfig.voice);
			} else {
				activeSpeechVoiceId.value = "alloy";
				updateCustomVoiceName("alloy");
			}
		}
		onMounted(async () => {
			await providersStore.loadModelsForConfiguredProviders();
			await speechStore.loadVoicesForProvider(activeSpeechProvider.value);
			syncOpenAICompatibleSettings();
		});
		watch(activeSpeechProvider, async (newProvider, oldProvider) => {
			await providersStore.loadModelsForConfiguredProviders();
			await speechStore.loadVoicesForProvider(newProvider);
			if (oldProvider !== void 0 && oldProvider !== newProvider) {
				activeSpeechModel.value = "";
				activeSpeechVoiceId.value = "";
				activeSpeechVoice.value = void 0;
			}
			syncOpenAICompatibleSettings();
		});
		watch(activeSpeechModel, async () => {
			if (activeSpeechProvider.value) await speechStore.loadVoicesForProvider(activeSpeechProvider.value);
		});
		async function generateTestSpeech() {
			if (!testText.value.trim() && !useSSML.value) return;
			if (useSSML.value && !ssmlText.value.trim()) return;
			const provider = await providersStore.getProviderInstance(activeSpeechProvider.value);
			if (!provider) {
				console.error("Failed to initialize speech provider");
				return;
			}
			const providerConfig = providersStore.getProviderConfig(activeSpeechProvider.value);
			let model = activeSpeechModel.value;
			let voice = activeSpeechVoice.value;
			if (activeSpeechProvider.value === "openai-compatible-audio-speech") {
				if (!model && providerConfig?.model) model = providerConfig.model;
				if (!voice && providerConfig?.voice) voice = {
					id: providerConfig.voice,
					name: providerConfig.voice,
					description: providerConfig.voice,
					previewURL: "",
					languages: [{
						code: "en",
						title: "English"
					}],
					provider: activeSpeechProvider.value,
					gender: "neutral"
				};
			}
			if (!model) {
				console.error("No model selected");
				return;
			}
			if (!voice) {
				console.error("No voice selected");
				return;
			}
			isGenerating.value = true;
			errorMessage.value = "";
			try {
				if (audioUrl.value) stopTestAudio();
				const input = useSSML.value ? ssmlText.value : ssmlEnabled.value && speechStore.supportsSSML ? speechStore.generateSSML(testText.value, voice, {
					...providerConfig,
					pitch: pitch.value
				}) : testText.value;
				const response = await generateSpeech({
					...provider.speech(model, providerConfig),
					input,
					voice: voice.id,
					speed: providerConfig.speed,
				});
				audioUrl.value = URL.createObjectURL(new Blob([response]));
				setTimeout(() => {
					if (audioPlayer.value) audioPlayer.value.play();
				}, 100);
			} catch (error) {
				console.error("Error generating speech:", error);
				errorMessage.value = error instanceof Error ? error.message : "An unknown error occurred";
			} finally {
				isGenerating.value = false;
			}
		}
		function stopTestAudio() {
			if (audioPlayer.value) {
				audioPlayer.value.pause();
				audioPlayer.value.currentTime = 0;
			}
			if (audioUrl.value) {
				URL.revokeObjectURL(audioUrl.value);
				audioUrl.value = "";
			}
		}
		onUnmounted(() => {
			if (audioUrl.value) URL.revokeObjectURL(audioUrl.value);
		});
		function updateCustomVoiceName(value) {
			if (!value) {
				activeSpeechVoice.value = void 0;
				return;
			}
			activeSpeechVoice.value = {
				id: value,
				name: value,
				description: value,
				previewURL: value,
				languages: [{
					code: "en",
					title: "English"
				}],
				provider: activeSpeechProvider.value,
				gender: "male"
			};
		}
		function updateCustomModelName(value) {
			activeSpeechModel.value = value || "";
		}
		function handleDeleteProvider(providerId) {
			if (providerId === "speech-noop") return;
			if (activeSpeechProvider.value === providerId) {
				activeSpeechProvider.value = "speech-noop";
				activeSpeechModel.value = "";
				activeSpeechVoiceId.value = "";
				activeSpeechVoice.value = void 0;
			}
			providersStore.deleteProvider(providerId);
		}
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", null, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_4, toDisplayString(unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.title")), 1), createBaseVNode("div", _hoisted_5, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.description")), 1)])]), createBaseVNode("div", _hoisted_6, [unref(configuredSpeechProvidersMetadata).length > 0 ? (openBlock(), createElementBlock("fieldset", _hoisted_7, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(configuredSpeechProvidersMetadata), (metadata) => {
				return openBlock(), createBlock(unref(radio_card_simple_default), {
					id: metadata.id,
					key: metadata.id,
					modelValue: unref(activeSpeechProvider),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(activeSpeechProvider) ? activeSpeechProvider.value = $event : null),
					name: "speech-provider",
					value: metadata.id,
					title: metadata.localizedName || "Unknown",
					description: metadata.localizedDescription,
					onClick: ($event) => unref(trackProviderClick)(metadata.id, "speech")
				}, {
					topRight: withCtx(() => [metadata.id !== "speech-noop" && !metadata.id.startsWith("official-provider") ? (openBlock(), createElementBlock("button", {
						key: 0,
						type: "button",
						class: "rounded bg-neutral-100 p-1 text-neutral-600 transition-colors dark:bg-neutral-800/60 hover:bg-neutral-200 dark:text-neutral-300 dark:hover:bg-neutral-700/60",
						onClick: withModifiers(($event) => handleDeleteProvider(metadata.id), ["stop", "prevent"])
					}, [..._cache[11] || (_cache[11] = [createBaseVNode("div", {
						"i-solar:trash-bin-trash-bold-duotone": "",
						class: "text-base"
					}, null, -1)])], 8, _hoisted_8)) : createCommentVNode("", true)]),
					_: 2
				}, 1032, [
					"id",
					"modelValue",
					"value",
					"title",
					"description",
					"onClick"
				]);
			}), 128)), createVNode(unref(RouterLink), {
				to: "/settings/providers#speech",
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
				default: withCtx(() => [..._cache[12] || (_cache[12] = [createBaseVNode("div", {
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
				default: withCtx(() => [..._cache[13] || (_cache[13] = [
					createBaseVNode("div", {
						"i-solar:warning-circle-line-duotone": "",
						class: "text-2xl text-amber-500 dark:text-amber-400"
					}, null, -1),
					createBaseVNode("div", { class: "flex flex-col" }, [createBaseVNode("span", { class: "font-medium" }, "No Speech Providers Configured"), createBaseVNode("span", { class: "text-sm text-neutral-400 dark:text-neutral-500" }, "Click here to set up your speech providers")], -1),
					createBaseVNode("div", {
						"i-solar:arrow-right-line-duotone": "",
						class: "ml-auto text-xl text-neutral-400 dark:text-neutral-500"
					}, null, -1)
				])]),
				_: 1
			})]))])]), createBaseVNode("div", null, [unref(activeSpeechProvider) && unref(activeSpeechProvider) !== "speech-noop" ? (openBlock(), createElementBlock("div", _hoisted_10, [createBaseVNode("div", _hoisted_11, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_12, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.title")), 1), createBaseVNode("div", _hoisted_13, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.subtitle")), 1), unref(activeSpeechModel) ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.current_model_label")) + " " + toDisplayString(unref(activeSpeechModel)), 1)) : createCommentVNode("", true)])]), unref(activeSpeechProvider) === "openai-compatible-audio-speech" ? (openBlock(), createElementBlock("div", _hoisted_15, [createVNode(unref(field_input_default), {
				"model-value": unref(activeSpeechModel) || "",
				label: "Model",
				description: "Enter the TTS model to use for speech generation",
				placeholder: "tts-1",
				"onUpdate:modelValue": updateCustomModelName
			}, null, 8, ["model-value"])])) : unref(supportsModelListing) ? (openBlock(), createElementBlock("div", _hoisted_16, [unref(isLoadingActiveProviderModels) ? (openBlock(), createElementBlock("div", _hoisted_17, [_cache[14] || (_cache[14] = createBaseVNode("div", { class: "mr-2 animate-spin" }, [createBaseVNode("div", {
				"i-solar:spinner-line-duotone": "",
				"text-xl": ""
			})], -1)), createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.loading")), 1)])) : unref(activeProviderModelError) ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [createVNode(unref(error_container_default), {
				title: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.error"),
				error: unref(activeProviderModelError)
			}, null, 8, ["title", "error"]), createVNode(unref(field_input_default), {
				"model-value": unref(activeSpeechModel) || "",
				label: "Model",
				description: "Enter model name manually if model discovery fails",
				placeholder: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_placeholder"),
				"onUpdate:modelValue": updateCustomModelName
			}, null, 8, ["model-value", "placeholder"])], 64)) : unref(providerModels).length === 0 && !unref(isLoadingActiveProviderModels) ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [createVNode(unref(alert_default), { type: "warning" }, {
				title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_models")), 1)]),
				content: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.no_models_description")), 1)]),
				_: 1
			}), createVNode(unref(field_input_default), {
				"model-value": unref(activeSpeechModel) || "",
				label: "Model",
				description: "Enter model name manually when no models are returned",
				placeholder: unref(t)("settings.pages.modules.consciousness.sections.section.provider-model-selection.manual_model_placeholder"),
				"onUpdate:modelValue": updateCustomModelName
			}, null, 8, ["model-value", "placeholder"])], 64)) : unref(providerModels).length > 0 ? (openBlock(), createBlock(unref(radio_card_many_select_default), {
				key: 3,
				modelValue: unref(activeSpeechModel),
				"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(activeSpeechModel) ? activeSpeechModel.value = $event : null),
				"search-query": unref(modelSearchQuery),
				"onUpdate:searchQuery": _cache[2] || (_cache[2] = ($event) => isRef(modelSearchQuery) ? modelSearchQuery.value = $event : null),
				items: unref(providerModels),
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
			])) : createCommentVNode("", true)])) : createCommentVNode("", true)])])) : createCommentVNode("", true)])]), unref(activeSpeechProvider) && unref(activeSpeechProvider) !== "speech-noop" ? (openBlock(), createElementBlock("div", _hoisted_18, [createBaseVNode("div", _hoisted_19, [
				_cache[22] || (_cache[22] = createBaseVNode("div", null, [createBaseVNode("h2", { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-400" }, " Voice Configuration "), createBaseVNode("div", { text: "neutral-400 dark:neutral-500" }, [createBaseVNode("span", null, "Customize how your AI assistant speaks")])], -1)),
				unref(isLoadingSpeechProviderVoices) ? (openBlock(), createElementBlock("div", _hoisted_20, [createBaseVNode("div", _hoisted_21, [
					createVNode(unref(skeleton_default), { class: "w-full rounded-lg p-2.5 text-sm" }, {
						default: withCtx(() => [..._cache[15] || (_cache[15] = [createBaseVNode("div", { class: "h-1lh" }, null, -1)])]),
						_: 1
					}),
					createBaseVNode("div", _hoisted_22, [
						createVNode(unref(skeleton_default), { class: "w-full rounded-lg p-4 text-sm" }, {
							default: withCtx(() => [..._cache[16] || (_cache[16] = [createBaseVNode("div", { class: "h-1lh" }, null, -1)])]),
							_: 1
						}),
						createVNode(unref(skeleton_default), { class: "w-full rounded-lg p-4 text-sm" }, {
							default: withCtx(() => [..._cache[17] || (_cache[17] = [createBaseVNode("div", { class: "h-1lh" }, null, -1)])]),
							_: 1
						}),
						createVNode(unref(skeleton_default), { class: "w-full rounded-lg p-4 text-sm" }, {
							default: withCtx(() => [..._cache[18] || (_cache[18] = [createBaseVNode("div", { class: "h-1lh" }, null, -1)])]),
							_: 1
						})
					]),
					createVNode(unref(skeleton_default), { class: "w-full rounded-lg p-3 text-sm" }, {
						default: withCtx(() => [..._cache[19] || (_cache[19] = [createBaseVNode("div", { class: "h-1lh" }, null, -1)])]),
						_: 1
					})
				])])) : unref(activeSpeechProvider) !== "openai-compatible-audio-speech" && unref(availableVoices)[unref(activeSpeechProvider)] && unref(availableVoices)[unref(activeSpeechProvider)].length > 0 ? (openBlock(), createElementBlock("div", _hoisted_23, [createVNode(unref(voice_card_many_select_default), {
					"search-query": voiceSearchQuery.value,
					"onUpdate:searchQuery": _cache[3] || (_cache[3] = ($event) => voiceSearchQuery.value = $event),
					"voice-id": unref(activeSpeechVoiceId),
					"onUpdate:voiceId": _cache[4] || (_cache[4] = ($event) => isRef(activeSpeechVoiceId) ? activeSpeechVoiceId.value = $event : null),
					"show-visualizer": false,
					voices: unref(availableVoices)[unref(activeSpeechProvider)]?.filter((voice) => {
						if (!unref(activeSpeechModel)) return true;
						return !voice.compatibleModels || voice.compatibleModels.includes(unref(activeSpeechModel));
					}).map((voice) => ({
						id: voice.id,
						name: voice.name,
						description: voice.description,
						previewURL: voice.previewURL,
						customizable: false
					})),
					searchable: true,
					"search-placeholder": unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.search_voices_placeholder"),
					"search-no-results-title": unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.no_voices"),
					"search-no-results-description": unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.no_voices_description"),
					"search-results-text": unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.search_voices_results", {
						count: "{count}",
						total: "{total}"
					}),
					"unsupported-voice-warning-title": unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.unsupported_voice_warning_title"),
					"unsupported-voice-warning-content": unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.unsupported_voice_warning_content"),
					"custom-input-placeholder": unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.custom_voice_placeholder"),
					"expand-button-text": unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.show_more"),
					"collapse-button-text": unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.show_less"),
					"play-button-text": unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.play_sample"),
					"pause-button-text": unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.pause"),
					"onUpdate:customValue": updateCustomVoiceName
				}, null, 8, [
					"search-query",
					"voice-id",
					"voices",
					"search-placeholder",
					"search-no-results-title",
					"search-no-results-description",
					"search-results-text",
					"unsupported-voice-warning-title",
					"unsupported-voice-warning-content",
					"custom-input-placeholder",
					"expand-button-text",
					"collapse-button-text",
					"play-button-text",
					"pause-button-text"
				])])) : unref(speechProviderError) ? (openBlock(), createBlock(unref(error_container_default), {
					key: 2,
					class: "mb-2",
					title: "Error loading voices",
					error: unref(speechProviderError)
				}, null, 8, ["error"])) : (openBlock(), createBlock(unref(alert_default), {
					key: 3,
					type: "warning",
					icon: "i-solar:info-circle-line-duotone",
					class: "mb-2"
				}, {
					title: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.no_voices")), 1)]),
					content: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.no_voices_description")) + ". " + toDisplayString(unref(t)("settings.pages.modules.speech.sections.section.provider-voice-selection.no_voices_hint")), 1)]),
					_: 1
				})),
				createBaseVNode("div", _hoisted_24, [createVNode(unref(field_range_default), {
					modelValue: unref(pitch),
					"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => isRef(pitch) ? pitch.value = $event : null),
					label: "Pitch",
					description: "Tune the pitch of the voice",
					min: -100,
					max: 100,
					step: 1,
					"format-value": (value) => `${value}%`
				}, null, 8, ["modelValue", "format-value"]), createVNode(unref(field_checkbox_default), {
					modelValue: unref(ssmlEnabled),
					"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => isRef(ssmlEnabled) ? ssmlEnabled.value = $event : null),
					label: "Enable SSML",
					description: "Enable Speech Synthesis Markup Language for more control over speech output"
				}, null, 8, ["modelValue"])]),
				unref(activeSpeechProvider) === "openai-compatible-audio-speech" || !unref(availableVoices)[unref(activeSpeechProvider)] || unref(availableVoices)[unref(activeSpeechProvider)].length === 0 ? (openBlock(), createElementBlock("div", _hoisted_25, [createVNode(unref(field_input_default), {
					type: "text",
					"model-value": unref(activeSpeechVoiceId) || "",
					label: "Voice Name",
					description: "Enter the voice name for your custom voice",
					placeholder: "Enter voice name (e.g., 'alloy', 'echo')",
					"onUpdate:modelValue": updateCustomVoiceName
				}, null, 8, ["model-value"]), unref(activeSpeechProvider) === "elevenlabs" ? (openBlock(), createElementBlock("div", _hoisted_26, [_cache[21] || (_cache[21] = createBaseVNode("label", { class: "mb-1 block text-sm font-medium" }, " Model ", -1)), withDirectives(createBaseVNode("select", {
					"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => isRef(activeSpeechModel) ? activeSpeechModel.value = $event : null),
					class: "w-full border border-neutral-300 rounded bg-white px-3 py-2 dark:border-neutral-700 dark:bg-neutral-900"
				}, [..._cache[20] || (_cache[20] = [
					createBaseVNode("option", { value: "eleven_monolingual_v1" }, " Monolingual v1 ", -1),
					createBaseVNode("option", { value: "eleven_multilingual_v1" }, " Multilingual v1 ", -1),
					createBaseVNode("option", { value: "eleven_multilingual_v2" }, " Multilingual v2 ", -1)
				])], 512), [[vModelSelect, unref(activeSpeechModel)]])])) : createCommentVNode("", true)])) : createCommentVNode("", true)
			])])) : createCommentVNode("", true)]), createBaseVNode("div", _hoisted_27, [createBaseVNode("div", _hoisted_28, [createBaseVNode("h2", _hoisted_29, [createBaseVNode("div", _hoisted_30, [createVNode(unref(test_dummy_marker_default)), createBaseVNode("div", null, toDisplayString(unref(t)("settings.pages.providers.provider.elevenlabs.playground.title")), 1)])]), createBaseVNode("div", _hoisted_31, [
				createVNode(unref(field_checkbox_default), {
					modelValue: useSSML.value,
					"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => useSSML.value = $event),
					label: "Use Custom SSML",
					description: "Enable to input raw SSML instead of plain text"
				}, null, 8, ["modelValue"]),
				!useSSML.value ? (openBlock(), createBlock(unref(textarea_default), {
					key: 0,
					modelValue: testText.value,
					"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => testText.value = $event),
					"h-24": "",
					"w-full": "",
					placeholder: unref(t)("settings.pages.providers.provider.elevenlabs.playground.fields.field.input.placeholder")
				}, null, 8, ["modelValue", "placeholder"])) : withDirectives((openBlock(), createElementBlock("textarea", {
					key: 1,
					"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => ssmlText.value = $event),
					placeholder: "Enter SSML text...",
					border: "neutral-100 dark:neutral-800 solid 2 focus:neutral-200 dark:focus:neutral-700",
					transition: "all duration-250 ease-in-out",
					bg: "neutral-100 dark:neutral-800 focus:neutral-50 dark:focus:neutral-900",
					"h-48": "",
					"w-full": "",
					"rounded-lg": "",
					"px-3": "",
					"py-2": "",
					"text-sm": "",
					"font-mono": "",
					"outline-none": ""
				}, null, 512)), [[vModelText, ssmlText.value]]),
				createBaseVNode("div", _hoisted_32, [createBaseVNode("button", {
					border: "neutral-800 dark:neutral-200 solid 2",
					transition: "border duration-250 ease-in-out",
					"rounded-lg": "",
					"px-4": "",
					text: "neutral-100 dark:neutral-900",
					"py-2": "",
					"text-sm": "",
					disabled: isGenerating.value || !testText.value.trim() && !useSSML.value || useSSML.value && !ssmlText.value.trim() || !unref(activeSpeechVoice),
					class: normalizeClass({ "opacity-50 cursor-not-allowed": isGenerating.value || !testText.value.trim() && !useSSML.value || useSSML.value && !ssmlText.value.trim() || !unref(activeSpeechVoice) }),
					bg: "neutral-700 dark:neutral-300",
					onClick: generateTestSpeech
				}, [createBaseVNode("div", _hoisted_34, [_cache[23] || (_cache[23] = createBaseVNode("div", { "i-solar:play-circle-bold-duotone": "" }, null, -1)), createBaseVNode("span", null, toDisplayString(isGenerating.value ? unref(t)("settings.pages.providers.provider.elevenlabs.playground.buttons.button.test-voice.generating") : unref(t)("settings.pages.providers.provider.elevenlabs.playground.buttons.button.test-voice.label")), 1)])], 10, _hoisted_33), audioUrl.value ? (openBlock(), createElementBlock("button", {
					key: 0,
					border: "primary-300 dark:primary-800 solid 2",
					transition: "border duration-250 ease-in-out",
					"rounded-lg": "",
					"px-4": "",
					"py-2": "",
					"text-sm": "",
					onClick: stopTestAudio
				}, [..._cache[24] || (_cache[24] = [createBaseVNode("div", {
					flex: "~ row",
					"items-center": "",
					"gap-2": ""
				}, [createBaseVNode("div", { "i-solar:stop-circle-bold-duotone": "" }), createBaseVNode("span", null, "Stop")], -1)])])) : createCommentVNode("", true)]),
				audioUrl.value ? (openBlock(), createElementBlock("audio", {
					key: 2,
					ref_key: "audioPlayer",
					ref: audioPlayer,
					src: audioUrl.value,
					controls: "",
					class: "mt-2 w-full"
				}, null, 8, _hoisted_35)) : createCommentVNode("", true)
			])])])]), withDirectives((openBlock(), createElementBlock("div", _hoisted_36, [..._cache[25] || (_cache[25] = [createBaseVNode("div", {
				text: "60",
				"i-solar:user-speak-rounded-bold-duotone": ""
			}, null, -1)])])), [[_directive_motion]])], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/modules/speech.vue
if (typeof route_block_default === "function") route_block_default(speech_vue_vue_type_script_setup_true_lang_default);
var speech_default = speech_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { speech_default as default };
