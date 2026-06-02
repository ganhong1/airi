import { A as defineComponent, C as createCommentVNode, D as createTextVNode, Et as toRaw, G as onUnmounted, It as toDisplayString, O as createVNode, S as createBlock, St as ref, W as onMounted, Y as renderList, _t as isRef, b as computed, h as Fragment, jt as unref, ot as watch, q as openBlock, r as TransitionGroup, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { D as field_checkbox_default, f as select_tab_default, s as button_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { M as createTimeline, et as audio_spectrum_visualizer_default } from "./components-BbB614h0.js";
import { n as useSettingsBeatSync } from "./settings-CiQYUc5J.js";
import { n as nanoid } from "./index.browser-BEBO2Ea3.js";
import { a as listenBeatSyncBeatSignal, c as updateBeatSyncParameters, i as getBeatSyncState, o as listenBeatSyncStateChange, r as getBeatSyncInputByteFrequencyData, s as toggleBeatSync, t as DEFAULT_BEAT_SYNC_PARAMETERS } from "./beat-sync-BjtOGgOB.js";
import { t as alert_default } from "./auth-BO4iLant.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/modules/beat-sync.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { flex: "~ col md:row gap-6" };
var _hoisted_2 = {
	bg: "neutral-100 dark:[rgba(0,0,0,0.3)]",
	"rounded-xl": "",
	"p-4": "",
	flex: "~ col gap-4",
	class: "h-fit w-full md:w-[60%]"
};
var _hoisted_3 = { flex: "~ col gap-6" };
var _hoisted_4 = { flex: "~ col gap-4" };
var _hoisted_5 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-500" };
var _hoisted_6 = { text: "neutral-400 dark:neutral-400" };
var _hoisted_7 = {
	"max-w-full": "",
	flex: "~ row gap-4 wrap"
};
var _hoisted_8 = { flex: "~ col gap-4" };
var _hoisted_9 = {
	flex: "~ row",
	"items-center": "",
	"justify-between": ""
};
var _hoisted_10 = { class: "text-lg text-neutral-500 md:text-2xl dark:text-neutral-500" };
var _hoisted_11 = { text: "neutral-400 dark:neutral-400" };
var _hoisted_12 = {
	"max-w-full": "",
	flex: "~ col gap-4"
};
var _hoisted_13 = { class: "text text-neutral-500 md:text-xl dark:text-neutral-500" };
var _hoisted_14 = {
	flex: "~ col gap-6 items-center",
	class: "w-full md:w-[40%]"
};
var _hoisted_15 = {
	class: "mb-4 text-lg text-neutral-500 md:text-2xl dark:text-neutral-400",
	"w-full": ""
};
var _hoisted_16 = { class: "inline-flex items-center gap-4" };
var _hoisted_17 = { class: "max-w-400px w-full flex flex-col gap-3" };
var _hoisted_18 = {
	bg: "neutral/10",
	"h-64px": "",
	"w-full": "",
	"overflow-hidden": "",
	"rounded-2xl": ""
};
var _hoisted_19 = ["data-beat-id"];
var beat_sync_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "beat-sync",
	setup(__props) {
		const state = ref();
		const frequencies = ref([]);
		const totalFreqHistory = ref([]);
		const isUpdatingFrequencies = ref(false);
		const { parameters, spectrumScale } = storeToRefs(useSettingsBeatSync());
		const spectrumScaleOptions = [{
			label: "Linear",
			value: "linear",
			icon: "i-solar:chart-2-bold-duotone"
		}, {
			label: "Logarithm",
			value: "logarithm",
			icon: "i-solar:chart-bold-duotone"
		}];
		const { t } = useI18n();
		const beatsHistory = ref([]);
		watch([state, parameters], ([newState, newParameters]) => {
			if (newState?.isActive) updateBeatSyncParameters(toRaw(newParameters));
		}, {
			deep: true,
			immediate: true
		});
		function normalizeEnergy(energy) {
			const base = 2;
			return ((base ** energy - 1) / (base - 1)) ** .5;
		}
		function onRippleEnter(el, done) {
			const beatId = el.dataset.beatId;
			createTimeline().set(el, {
				opacity: 1,
				scale: 0
			}).add(el, {
				opacity: 0,
				scale: 1,
				duration: 2e3,
				delay: 0,
				ease: "out(5)",
				onComplete: () => {
					if (!beatId) return;
					const idx = beatsHistory.value.findIndex((b) => b.id === beatId);
					if (idx >= 0) beatsHistory.value.splice(idx, 1);
					done();
				}
			});
		}
		function resetDefaultParameters() {
			parameters.value = { ...DEFAULT_BEAT_SYNC_PARAMETERS };
		}
		async function updateFrequencies() {
			frequencies.value = Array.from(await getBeatSyncInputByteFrequencyData());
			totalFreqHistory.value.push(frequencies.value.reduce((a, b) => a + b, 0));
			while (totalFreqHistory.value.length > 50) totalFreqHistory.value.shift();
			if (isUpdatingFrequencies.value) requestAnimationFrame(updateFrequencies);
			else {
				frequencies.value = frequencies.value.map(() => 0);
				totalFreqHistory.value = [];
			}
		}
		const noAudioDetected = computed(() => {
			if (!isUpdatingFrequencies.value) return false;
			if (totalFreqHistory.value.length < 50) return false;
			return totalFreqHistory.value.reduce((a, b) => a + b, 0) === 0;
		});
		watch(state, async (newState) => {
			if (newState?.isActive) {
				if (!isUpdatingFrequencies.value) {
					isUpdatingFrequencies.value = true;
					updateFrequencies();
				}
			} else isUpdatingFrequencies.value = false;
		}, {
			immediate: true,
			deep: true
		});
		onMounted(() => {
			getBeatSyncState().then((initialState) => state.value = initialState);
			const removeHandlerFns = [listenBeatSyncStateChange((newState) => {
				state.value = { ...newState };
			}), listenBeatSyncBeatSignal(({ energy }) => {
				beatsHistory.value.unshift({
					id: nanoid(),
					energy,
					normalizedEnergy: normalizeEnergy(energy)
				});
			})];
			const removeHandlers = () => removeHandlerFns.forEach((fn) => fn());
			onUnmounted(() => removeHandlers());
		});
		onUnmounted(() => {
			isUpdatingFrequencies.value = false;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [
				createBaseVNode("div", _hoisted_4, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_5, toDisplayString(unref(t)("settings.pages.modules.beat_sync.sections.audio_source.title")), 1), createBaseVNode("div", _hoisted_6, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.beat_sync.sections.audio_source.description")), 1)])]), createBaseVNode("div", _hoisted_7, [state.value?.isActive ? (openBlock(), createBlock(unref(button_default), {
					key: 0,
					onClick: _cache[0] || (_cache[0] = ($event) => unref(toggleBeatSync)(false))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.beat_sync.sections.audio_source.actions.stop")), 1)]),
					_: 1
				})) : (openBlock(), createBlock(unref(button_default), {
					key: 1,
					onClick: _cache[1] || (_cache[1] = ($event) => unref(toggleBeatSync)(true))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.modules.beat_sync.sections.audio_source.actions.start_screen_capture")), 1)]),
					_: 1
				}))])]),
				noAudioDetected.value ? (openBlock(), createBlock(unref(alert_default), {
					key: 0,
					type: "warning"
				}, {
					title: withCtx(() => [..._cache[12] || (_cache[12] = [createTextVNode(" No audio detected ", -1)])]),
					content: withCtx(() => [..._cache[13] || (_cache[13] = [createTextVNode(" Please make sure that the correct permissions are granted and the audio source is playing sound. ", -1)])]),
					_: 1
				})) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_8, [createBaseVNode("div", _hoisted_9, [createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_10, toDisplayString(unref(t)("settings.pages.modules.beat_sync.sections.parameters.title")), 1), createBaseVNode("div", _hoisted_11, [createBaseVNode("span", null, toDisplayString(unref(t)("settings.pages.modules.beat_sync.sections.parameters.description")), 1)])]), createBaseVNode("button", {
					title: "Reset settings",
					flex: "",
					"items-center": "",
					"justify-center": "",
					"rounded-full": "",
					"p-2": "",
					transition: "all duration-250 ease-in-out",
					text: "neutral-500 dark:neutral-400",
					bg: "transparent dark:transparent hover:neutral-200 dark:hover:neutral-800 active:neutral-300 dark:active:neutral-700",
					onClick: resetDefaultParameters
				}, [..._cache[14] || (_cache[14] = [createBaseVNode("div", {
					"i-solar:refresh-bold-duotone": "",
					"text-xl": ""
				}, null, -1)])])]), createBaseVNode("div", _hoisted_12, [
					createVNode(unref(field_range_default), {
						modelValue: unref(parameters).sensitivity,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(parameters).sensitivity = $event),
						label: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.sensitivity.label"),
						min: 0,
						max: 1,
						step: .01,
						"format-value": (value) => value.toFixed(1)
					}, null, 8, [
						"modelValue",
						"label",
						"format-value"
					]),
					createVNode(unref(field_range_default), {
						modelValue: unref(parameters).minBeatInterval,
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(parameters).minBeatInterval = $event),
						label: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.min_beat_interval.label"),
						description: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.min_beat_interval.description"),
						min: .05,
						max: 1,
						step: .01,
						"format-value": (value) => `${(60 / value).toFixed(1)} BPM / ${value.toFixed(2)} s`
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"format-value"
					]),
					createBaseVNode("div", null, [createBaseVNode("h3", _hoisted_13, toDisplayString(unref(t)("settings.pages.modules.beat_sync.sections.parameters.advanced_parameters")), 1)]),
					createVNode(unref(field_range_default), {
						modelValue: unref(parameters).lowpassFilterFrequency,
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => unref(parameters).lowpassFilterFrequency = $event),
						label: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.lowpass_filter_frequency.label"),
						description: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.lowpass_filter_frequency.description"),
						min: 20,
						max: 600,
						step: 10,
						"format-value": (value) => `${value.toFixed(0)} Hz`
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"format-value"
					]),
					createVNode(unref(field_range_default), {
						modelValue: unref(parameters).highpassFilterFrequency,
						"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => unref(parameters).highpassFilterFrequency = $event),
						label: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.highpass_filter_frequency.label"),
						description: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.highpass_filter_frequency.description"),
						min: 150,
						max: 2e3,
						step: 10,
						"format-value": (value) => `${value.toFixed(0)} Hz`
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"format-value"
					]),
					createVNode(unref(field_range_default), {
						modelValue: unref(parameters).envelopeFilterFrequency,
						"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => unref(parameters).envelopeFilterFrequency = $event),
						label: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.envelope_filter_frequency.label"),
						description: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.envelope_filter_frequency.description"),
						min: 20,
						max: 200,
						step: 10,
						"format-value": (value) => `${value.toFixed(0)} Hz`
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"format-value"
					]),
					createVNode(unref(field_checkbox_default), {
						modelValue: unref(parameters).warmup,
						"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => unref(parameters).warmup = $event),
						label: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.warmup.label"),
						description: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.warmup.description")
					}, null, 8, [
						"modelValue",
						"label",
						"description"
					]),
					createVNode(unref(field_checkbox_default), {
						modelValue: unref(parameters).adaptiveThreshold,
						"onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => unref(parameters).adaptiveThreshold = $event),
						label: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.adaptive_threshold.label"),
						description: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.adaptive_threshold.description")
					}, null, 8, [
						"modelValue",
						"label",
						"description"
					]),
					createVNode(unref(field_checkbox_default), {
						modelValue: unref(parameters).spectralFlux,
						"onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => unref(parameters).spectralFlux = $event),
						label: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.spectral_flux.label"),
						description: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.spectral_flux.description")
					}, null, 8, [
						"modelValue",
						"label",
						"description"
					]),
					createVNode(unref(field_range_default), {
						modelValue: unref(parameters).bufferDuration,
						"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => unref(parameters).bufferDuration = $event),
						label: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.buffer_duration.label"),
						description: unref(t)("settings.pages.modules.beat_sync.sections.parameters.parameters.buffer_duration.description"),
						min: 2,
						max: 10,
						step: .5,
						"format-value": (value) => `${value.toFixed(1)} s`
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"format-value"
					])
				])])
			])]), createBaseVNode("div", _hoisted_14, [
				createBaseVNode("h2", _hoisted_15, [createBaseVNode("div", _hoisted_16, toDisplayString(unref(t)("settings.pages.modules.beat_sync.sections.beat_visualizer.title")), 1)]),
				createBaseVNode("div", _hoisted_17, [createBaseVNode("div", _hoisted_18, [isUpdatingFrequencies.value ? (openBlock(), createBlock(unref(audio_spectrum_visualizer_default), {
					key: 0,
					frequencies: frequencies.value,
					scale: unref(spectrumScale),
					"h-full": "",
					"w-full": "",
					"gap-0": "",
					"bars-class": "bg-primary-400/50 dark:bg-primary-500/50 rounded-none"
				}, null, 8, ["frequencies", "scale"])) : createCommentVNode("", true)]), createVNode(unref(select_tab_default), {
					modelValue: unref(spectrumScale),
					"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => isRef(spectrumScale) ? spectrumScale.value = $event : null),
					size: "sm",
					options: spectrumScaleOptions
				}, null, 8, ["modelValue"])]),
				createVNode(TransitionGroup, {
					tag: "div",
					bg: "neutral/10",
					relative: "",
					"box-border": "",
					"aspect-square": "",
					"h-full": "",
					"max-h-400px": "",
					"max-w-400px": "",
					"w-full": "",
					"rounded-2xl": "",
					flex: "~ row gap-2 wrap items-center",
					css: false,
					onEnter: onRippleEnter
				}, {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(beatsHistory.value, (beat) => {
						return openBlock(), createElementBlock("div", {
							key: beat.id,
							"data-beat-id": beat.id,
							absolute: "",
							"h-full": "",
							"w-full": "",
							"rounded-full": "",
							bg: "primary/50"
						}, null, 8, _hoisted_19);
					}), 128))]),
					_: 1
				})
			])]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/modules/beat-sync.vue
if (typeof route_block_default === "function") route_block_default(beat_sync_vue_vue_type_script_setup_true_lang_default);
var beat_sync_default = beat_sync_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { beat_sync_default as default };
