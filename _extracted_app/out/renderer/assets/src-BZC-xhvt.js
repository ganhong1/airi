import { n as defineInvokeEventa } from "./src-CTs6h4Ci-FQd70Q66.js";
//#region ../../packages/stage-shared/src/artistry.ts
var ARTISTRY_SYNC_CONFIG_ADDRESS = "eventa:invoke:electron:artistry:sync-config";
var ARTISTRY_TEST_COMFYUI_CONNECTION_ADDRESS = "eventa:invoke:electron:artistry:test-comfyui-connection";
var artistrySyncConfig = defineInvokeEventa(ARTISTRY_SYNC_CONFIG_ADDRESS);
var artistryTestComfyUIConnection = defineInvokeEventa(ARTISTRY_TEST_COMFYUI_CONNECTION_ADDRESS);
var artistryGenerateHeadless = defineInvokeEventa("eventa:invoke:electron:artistry:generate-headless");
var REPLICATE_IMAGEGEN_PRESETS = [
	{
		id: "prunaai/p-image",
		label: "p-image",
		cost: "$1 / 200 imgs",
		prompt: "A high-quality anime-style illustration with professional shading, vibrant colors, hand-drawn aesthetic, highly detailed,",
		preset: { aspect_ratio: "16:9" }
	},
	{
		id: "prunaai/z-image-turbo",
		label: "z-turbo",
		cost: "$1 / 200 imgs",
		prompt: "A highly detailed anime illustration, crisp lines, vibrant color palette, professional digital art style, nicely shaded,",
		preset: {
			width: 1024,
			height: 768,
			output_format: "jpg",
			guidance_scale: 0,
			output_quality: 80,
			num_inference_steps: 8
		}
	},
	{
		id: "black-forest-labs/flux-schnell",
		label: "flux-schnell",
		cost: "$1 / 333 imgs",
		prompt: "A stunning, high-definition anime scene, professional cel-shading, vibrant atmosphere, hand-drawn quality,",
		preset: {
			go_fast: true,
			num_outputs: 1,
			aspect_ratio: "1:1",
			output_format: "webp",
			output_quality: 80
		}
	},
	{
		id: "prunaai/z-image-turbo-lora:197b2db2015aa366d2bc61a941758adf4c31ac66b18573f5c66dc388ab081ca2",
		label: "z-turbo-lora",
		cost: "$1 / 217 imgs",
		prompt: "A beautifully rendered anime illustration in a classic hand-drawn style, rich textures, vibrant colors, masterpiece quality,",
		preset: {
			width: 1024,
			height: 1024,
			lora_scales: [1],
			lora_weights: ["https://huggingface.co/renderartist/Technically-Color-Z-Image-Turbo/resolve/main/Technically_Color_Z_Image_Turbo_v1_renderartist_2000.safetensors"],
			output_format: "jpg",
			guidance_scale: 0,
			output_quality: 80,
			num_inference_steps: 8
		}
	},
	{
		id: "aisha-ai-official/wai-nsfw-illustrious-v11:c1d5b02687df6081c7953c74bcc527858702e8c153c9382012ccc3906752d3ec",
		label: "wai-ilx",
		cost: "$1 / 151 imgs",
		prompt: "high quality, masterpiece, hirez, absurdres, anime style, highly detailed, vibrant colors, aesthetic,",
		preset: {
			vae: "default",
			seed: -1,
			model: "WAI-NSFW-illustrious-SDXL-v11",
			steps: 30,
			width: 1024,
			height: 1024,
			cfg_scale: 7,
			clip_skip: 2,
			pag_scale: 3,
			scheduler: "Euler a",
			batch_size: 1,
			negative_prompt: "nsfw, naked",
			guidance_rescale: .5,
			prepend_preprompt: true
		}
	},
	{
		id: "aisha-ai-official/anillustrious-v4:80441e2c32a55f2fcf9b77fa0a74c6c86ad7deac51eed722b9faedb253265cb4",
		label: "anillustrious",
		cost: "$1 / 188 imgs",
		prompt: "high quality, masterpiece, hirez, absurdres, anime style, detailed background, atmospheric, beautifully shaded,",
		preset: {
			vae: "default",
			seed: -1,
			model: "Anillustrious-v4",
			steps: 30,
			width: 1024,
			height: 1024,
			refiner: false,
			upscale: "Original",
			cfg_scale: 7,
			clip_skip: 2,
			pag_scale: 0,
			scheduler: "Euler a beta",
			adetailer_face: false,
			adetailer_hand: false,
			refiner_prompt: "",
			negative_prompt: "nsfw, naked",
			adetailer_person: false,
			guidance_rescale: 1,
			refiner_strength: .8,
			prepend_preprompt: true,
			prompt_conjunction: true,
			adetailer_face_prompt: "",
			adetailer_hand_prompt: "",
			adetailer_person_prompt: "",
			negative_prompt_conjunction: false,
			adetailer_face_negative_prompt: "",
			adetailer_hand_negative_prompt: "",
			adetailer_person_negative_prompt: ""
		}
	}
];
//#endregion
//#region ../../packages/stage-shared/src/environment.ts
var StageEnvironment = /* @__PURE__ */ function(StageEnvironment) {
	StageEnvironment["Web"] = "web";
	StageEnvironment["Capacitor"] = "capacitor";
	StageEnvironment["Tamagotchi"] = "tamagotchi";
	return StageEnvironment;
}({});
function isStageWeb() {
	return false;
}
function isStageCapacitor() {
	return false;
}
function isStageTamagotchi() {
	return true;
}
//#endregion
//#region ../../packages/stage-shared/src/export-csv.ts
function quoteField(field) {
	return `"${String(field).replace(/"/g, "\"\"")}"`;
}
function toCsv(rows) {
	return rows.map((row) => row.map(quoteField).join(",")).join("\n");
}
function exportCsv(rows, basename) {
	if (!rows.length) return;
	if (typeof Blob === "undefined" || typeof document === "undefined" || typeof URL === "undefined") {
		console.warn("[CSV] Export is only supported in browser environments");
		return;
	}
	const csv = toCsv(rows);
	const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = `${basename}-${Date.now()}.csv`;
	link.click();
	URL.revokeObjectURL(url);
}
//#endregion
//#region ../../packages/stage-shared/src/perf/io-trace.ts
var IOSubsystems = {
	ASR: "asr",
	LLM: "llm",
	TTS: "tts",
	Playback: "playback"
};
var IOSpanNames = {
	InteractionTurn: "Interaction turn",
	SpeechRecognition: "Speech recognition",
	LLMInference: "LLM inference",
	TTSSynthesis: "TTS synthesis",
	AudioPlayback: "Audio playback"
};
var customPrefix = "ai.moeru.airi.io";
var IOAttributes = {
	GenAIRequestModel: "gen_ai.request.model",
	GenAIProviderName: "gen_ai.provider.name",
	Subsystem: `${customPrefix}.subsystem`,
	LLM_TTFT: `${customPrefix}.llm.time_to_first_token`,
	ASRText: `${customPrefix}.asr.text`,
	ASRAbort: `${customPrefix}.asr.abort`,
	LLMTextLength: `${customPrefix}.llm.text_length`,
	TTSSegmentId: `${customPrefix}.tts.segment_id`,
	TTSText: `${customPrefix}.tts.text`,
	TTSChunkReason: `${customPrefix}.tts.chunk_reason`,
	TTSInterrupted: `${customPrefix}.tts.interrupted`,
	TTSInterruptReason: `${customPrefix}.tts.interrupt_reason`,
	TTSCanceled: `${customPrefix}.tts.canceled`
};
var IOEvents = {
	LLMFirstToken: `${customPrefix}.llm.first_token`,
	ASRSentenceEnd: `${customPrefix}.asr.sentence_end`
};
//#endregion
//#region ../../packages/stage-shared/src/perf/tracer.ts
function createPerfTracer() {
	let enabled = false;
	const leases = /* @__PURE__ */ new Map();
	const subscribers = /* @__PURE__ */ new Set();
	function push(event, force = false) {
		if (!enabled && !force) return;
		for (const subscriber of subscribers) subscriber(event);
	}
	function recomputeEnabled() {
		let total = 0;
		for (const count of leases.values()) total += count;
		enabled = total > 0;
	}
	function acquire(token = "__default__") {
		const next = (leases.get(token) ?? 0) + 1;
		leases.set(token, next);
		recomputeEnabled();
		return () => release(token);
	}
	function release(token = "__default__") {
		const current = leases.get(token) ?? 0;
		if (current <= 1) leases.delete(token);
		else leases.set(token, current - 1);
		recomputeEnabled();
	}
	function forceDisable() {
		leases.clear();
		enabled = false;
	}
	function isEnabled() {
		return enabled;
	}
	function subscribe(subscriber) {
		subscribers.add(subscriber);
		return () => subscribers.delete(subscriber);
	}
	function subscribeSafe(subscriber, options) {
		const wrapped = (event) => {
			try {
				subscriber(event);
			} catch (error) {
				if (options?.onError) options.onError(error, event);
				else console.error(`[PerfTracer] subscriber${options?.label ? ` (${options.label})` : ""} threw`, error, event);
			}
		};
		return subscribe(wrapped);
	}
	function emit(event) {
		push(event, false);
	}
	function mark(tracerId, name, meta) {
		push({
			tracerId,
			name,
			ts: performance.now(),
			meta
		}, false);
	}
	async function withMeasure(tracerId, name, fn, meta) {
		if (!enabled) return fn();
		const start = performance.now();
		try {
			return await fn();
		} finally {
			const disabledAtEnd = !enabled;
			push({
				tracerId,
				name,
				ts: start,
				duration: performance.now() - start,
				meta: disabledAtEnd ? {
					...meta,
					tracerDisabledDuringMeasure: true
				} : meta
			}, true);
		}
	}
	return {
		forceDisable,
		isEnabled,
		acquire,
		release,
		subscribe,
		subscribeSafe,
		emit,
		mark,
		withMeasure
	};
}
var defaultPerfTracer = createPerfTracer();
//#endregion
//#region ../../packages/stage-shared/src/url.ts
function isUrl(url) {
	return URL.canParse(url);
}
//#endregion
//#region ../../packages/stage-shared/src/window.ts
function isElectronWindow(window) {
	return isStageTamagotchi() && typeof window === "object" && window !== null && "electron" in window;
}
//#endregion
export { IOEvents as a, exportCsv as c, isStageTamagotchi as d, isStageWeb as f, artistryTestComfyUIConnection as g, artistrySyncConfig as h, IOAttributes as i, StageEnvironment as l, artistryGenerateHeadless as m, isUrl as n, IOSpanNames as o, REPLICATE_IMAGEGEN_PRESETS as p, defaultPerfTracer as r, IOSubsystems as s, isElectronWindow as t, isStageCapacitor as u };
