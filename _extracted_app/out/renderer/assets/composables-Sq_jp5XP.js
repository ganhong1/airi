import { G as onUnmounted, St as ref, Tt as shallowRef, W as onMounted, b as computed, kt as toValue, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import "./src-BZC-xhvt.js";
import { _ as sleep, t as createQueue } from "./dist-Cgx67nNE.js";
import "./src-B9AWYGn3.js";
import { d as useElementBounding, o as unrefElement, w as toRef } from "./dist-DIYAkTi9.js";
import { a as getKokoroAdapter, c as detectWebGPU, i as getDefaultKokoroModel, l as getCachedWebGPUCapabilities, m as EMOTION_VALUES, o as TIMEOUTS, r as KOKORO_MODELS, t as useProvidersStore } from "./providers-rVYc154M.js";
import { t as clamp } from "./clamp-CG59hNBp.js";
import "./use-analytics-CgPAuwLD.js";
import "./vision-B4rpZW5u.js";
//#region ../../packages/stage-ui/src/composables/canvas-alpha.ts
function isCanvasRegionTransparent({ gl, clientX, clientY, left, top, width, height, radius, threshold }) {
	if (!width || !height) return true;
	if (gl.drawingBufferWidth <= 0 || gl.drawingBufferHeight <= 0) return true;
	const xIn = clientX - left;
	const yIn = clientY - top;
	if (!(xIn >= 0 && yIn >= 0 && xIn < width && yIn < height)) return true;
	const scaleX = gl.drawingBufferWidth / width;
	const scaleY = gl.drawingBufferHeight / height;
	if (!Number.isFinite(scaleX) || !Number.isFinite(scaleY)) return true;
	const centerX = Math.floor(xIn * scaleX);
	const centerY = Math.floor(gl.drawingBufferHeight - 1 - yIn * scaleY);
	const radiusX = Math.ceil(radius * scaleX);
	const radiusY = Math.ceil(radius * scaleY);
	const startX = clamp(centerX - radiusX, 0, gl.drawingBufferWidth - 1);
	const endX = clamp(centerX + radiusX, 0, gl.drawingBufferWidth - 1);
	const startY = clamp(centerY - radiusY, 0, gl.drawingBufferHeight - 1);
	const endY = clamp(centerY + radiusY, 0, gl.drawingBufferHeight - 1);
	const readWidth = endX - startX + 1;
	const readHeight = endY - startY + 1;
	const data = new Uint8Array(readWidth * readHeight * 4);
	try {
		gl.readPixels(startX, startY, readWidth, readHeight, gl.RGBA, gl.UNSIGNED_BYTE, data);
	} catch {
		return true;
	}
	const radiusSq = radius * radius;
	for (let y = 0; y < readHeight; y += 1) {
		const dy = (startY + y - centerY) / scaleY;
		const dySq = dy * dy;
		for (let x = 0; x < readWidth; x += 1) {
			const dx = (startX + x - centerX) / scaleX;
			if (dx * dx + dySq > radiusSq) continue;
			if (data[(y * readWidth + x) * 4 + 3] >= threshold) return false;
		}
	}
	return true;
}
function useCanvasPixelAtPoint(canvas, pointX, pointY) {
	const canvasRef = toRef(canvas);
	const { left, top, width, height } = useElementBounding(canvasRef);
	const xRef = toRef(pointX);
	const yRef = toRef(pointY);
	const inCanvas = computed(() => {
		if (canvasRef.value == null) return false;
		const xIn = xRef.value - left.value;
		const yIn = yRef.value - top.value;
		return xIn >= 0 && yIn >= 0 && xIn < width.value && yIn < height.value;
	});
	return {
		inCanvas,
		pixel: computed(() => {
			const el = unrefElement(canvasRef);
			if (!el || !inCanvas.value) return new Uint8Array([
				0,
				0,
				0,
				0
			]);
			const gl = el.getContext("webgl2") || el.getContext("webgl");
			if (!gl) return new Uint8Array([
				0,
				0,
				0,
				0
			]);
			const xIn = xRef.value - left.value;
			const yIn = yRef.value - top.value;
			const scaleX = gl.drawingBufferWidth / width.value;
			const scaleY = gl.drawingBufferHeight / height.value;
			const pixelX = Math.floor(xIn * scaleX);
			const pixelY = Math.floor(gl.drawingBufferHeight - 1 - yIn * scaleY);
			const data = new Uint8Array(4);
			try {
				gl.readPixels(pixelX, pixelY, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, data);
			} catch {
				return new Uint8Array([
					0,
					0,
					0,
					0
				]);
			}
			return data;
		})
	};
}
function useCanvasPixelIsTransparent(pixel, threshold = 10) {
	return computed(() => pixel.value[3] < threshold);
}
function useCanvasPixelIsTransparentAtPoint(canvas, pointX, pointY, optionsOrThreshold = 10) {
	const options = typeof optionsOrThreshold === "number" ? {
		threshold: optionsOrThreshold,
		regionRadius: 0
	} : optionsOrThreshold;
	const threshold = options?.threshold ?? 10;
	const radius = Math.max(0, options?.regionRadius ?? 0);
	if (radius === 0) {
		const { pixel } = useCanvasPixelAtPoint(canvas, pointX, pointY);
		return useCanvasPixelIsTransparent(pixel, threshold);
	}
	const canvasRef = toRef(canvas);
	const xRef = toRef(pointX);
	const yRef = toRef(pointY);
	const { left, top, width, height } = useElementBounding(canvasRef);
	return computed(() => {
		const el = unrefElement(canvasRef);
		if (!el) return true;
		const gl = el.getContext("webgl2") || el.getContext("webgl");
		if (!gl) return true;
		return isCanvasRegionTransparent({
			gl,
			clientX: xRef.value,
			clientY: yRef.value,
			left: left.value,
			top: top.value,
			width: width.value,
			height: height.value,
			radius,
			threshold
		});
	});
}
//#endregion
//#region ../../packages/stage-ui/src/composables/llm-marker-parser.ts
var TAG_OPEN = "<|";
var TAG_CLOSE = "|>";
var ESCAPED_TAG_OPEN = "<{'|'}";
var ESCAPED_TAG_CLOSE = "{'|'}>";
function createPushStream() {
	let closed = false;
	let controller = null;
	return {
		stream: new ReadableStream({
			start(ctrl) {
				controller = ctrl;
			},
			cancel() {
				closed = true;
			}
		}),
		write(value) {
			if (!controller || closed) return;
			controller.enqueue(value);
		},
		close() {
			if (!controller || closed) return;
			closed = true;
			controller.close();
		},
		error(err) {
			if (!controller || closed) return;
			closed = true;
			controller.error(err);
		}
	};
}
async function readStream(stream, handler) {
	const reader = stream.getReader();
	try {
		while (true) {
			const { value, done } = await reader.read();
			if (done) break;
			await handler(value);
		}
	} finally {
		reader.releaseLock();
	}
}
function createLlmMarkerParser(options) {
	const minLiteralEmitLength = Math.max(1, options?.minLiteralEmitLength ?? 1);
	const tailLength = Math.max(1, 5);
	let buffer = "";
	let inTag = false;
	return {
		async consume(textPart, onLiteral, onSpecial) {
			buffer += textPart;
			buffer = buffer.replaceAll(ESCAPED_TAG_OPEN, TAG_OPEN).replaceAll(ESCAPED_TAG_CLOSE, TAG_CLOSE);
			while (buffer.length > 0) if (!inTag) {
				const openTagIndex = buffer.indexOf(TAG_OPEN);
				if (openTagIndex < 0) {
					if (buffer.length - tailLength >= minLiteralEmitLength) {
						const emit = buffer.slice(0, -tailLength);
						buffer = buffer.slice(-tailLength);
						await onLiteral(emit);
					}
					break;
				}
				if (openTagIndex > 0) {
					const emit = buffer.slice(0, openTagIndex);
					buffer = buffer.slice(openTagIndex);
					await onLiteral(emit);
				}
				inTag = true;
			} else {
				const closeTagIndex = buffer.indexOf(TAG_CLOSE);
				if (closeTagIndex < 0) break;
				const emit = buffer.slice(0, closeTagIndex + 2);
				buffer = buffer.slice(closeTagIndex + 2);
				await onSpecial(emit);
				inTag = false;
			}
		},
		async end(onLiteral) {
			if (!inTag && buffer.length > 0) {
				await onLiteral(buffer);
				buffer = "";
			}
		}
	};
}
function createLlmMarkerStream(input, options) {
	const { stream, write, close, error } = createPushStream();
	const parser = createLlmMarkerParser(options);
	readStream(input, async (chunk) => {
		await parser.consume(chunk, async (literal) => {
			if (!literal) return;
			write({
				type: "literal",
				value: literal
			});
		}, async (special) => {
			write({
				type: "special",
				value: special
			});
		});
	}).then(async () => {
		await parser.end(async (literal) => {
			if (!literal) return;
			write({
				type: "literal",
				value: literal
			});
		});
		close();
	}).catch((err) => {
		error(err);
	});
	return stream;
}
/**
* A streaming parser for LLM responses that contain special markers (e.g., for tool calls).
* This composable is designed to be efficient and robust, using a stream-based parser
* to handle special tags enclosed in `<|...|>`.
*
* @example
* const parser = useLlmmarkerParser({
*   onLiteral: (text) => console.log('Literal:', text),
*   onSpecial: (tagContent) => console.log('Special:', tagContent),
* });
*
* await parser.consume('This is some text <|tool_code|> and some more |> text.');
* await parser.end();
*/
function useLlmmarkerParser(options) {
	let fullText = "";
	const { stream, write, close } = createPushStream();
	const processing = readStream(createLlmMarkerStream(stream, { minLiteralEmitLength: options.minLiteralEmitLength }), async (token) => {
		if (token.type === "literal") await options.onLiteral?.(token.value);
		if (token.type === "special") await options.onSpecial?.(token.value);
	});
	return {
		async consume(textPart) {
			fullText += textPart;
			write(textPart);
		},
		async end() {
			close();
			await processing;
			await options.onEnd?.(fullText);
		}
	};
}
//#endregion
//#region ../../packages/stage-ui/src/composables/queues.ts
function useEmotionsMessageQueue(emotionsQueue) {
	const normalizeEmotionName = (value) => {
		const normalized = value.trim().toLowerCase();
		if (normalized.length > 0) return normalized;
		return null;
	};
	const normalizeIntensity = (value) => {
		if (typeof value !== "number" || Number.isNaN(value)) return 1;
		return Math.min(1, Math.max(0, value));
	};
		function parseActEmotion(content) {
		if (!content || typeof content !== "string") return { ok: false, emotion: null };
		// JSON format: <|ACT:{"emotion":"happy"}|>
		var jsonMatch = /<\|ACT\s*(?::\s*)?(\{[\s\S]*\})\|>/i.exec(content);
		if (jsonMatch) {
			var payloadText = jsonMatch[1];
			try {
				var parsed = JSON.parse(payloadText);
					// Try "emotion" key first (legacy), then first string-valued key
					var emotion = parsed?.emotion;
				if (typeof emotion === "string") {
					var normalized = normalizeEmotionName(emotion);
					if (normalized) return { ok: true, emotion: { name: normalized, intensity: 1 } };
				} else if (emotion && typeof emotion === "object" && !Array.isArray(emotion)) {
					if ("name" in emotion && typeof emotion.name === "string") {
						var normalized2 = normalizeEmotionName(emotion.name);
						if (normalized2) return { ok: true, emotion: { name: normalized2, intensity: normalizeIntensity(emotion.intensity) } };
					}
				} else if (parsed && typeof parsed === "object") {
					// General: first string-valued key
					for (var k in parsed) {
						if (parsed.hasOwnProperty(k) && typeof parsed[k] === "string") {
							var normalized3 = normalizeEmotionName(parsed[k]);
							if (normalized3) return { ok: true, emotion: { name: normalized3, intensity: 1 } };
						}
					}
					// General: first truthy non-emotion key (boolean shortcut: {"qqy":true})
					for (var k2 in parsed) {
						if (parsed.hasOwnProperty(k2) && parsed[k2] && k2 !== "emotion") {
							var normalized4 = normalizeEmotionName(k2);
							if (normalized4) return { ok: true, emotion: { name: normalized4, intensity: 1 } };
						}
					}
				}
			} catch (e) {
				console.warn("[parseActEmotion] JSON parse failed: " + payloadText, e);
			}
		}
		// Bare keyword format: <|ACT:qqy|>
		var bareMatch = /<\|ACT\s*:\s*([^\s|{}]+)\s*\|>/i.exec(content);
		if (bareMatch) {
			var normalized5 = normalizeEmotionName(bareMatch[1]);
			if (normalized5) return { ok: true, emotion: { name: normalized5, intensity: 1 } };
		}
		// Legacy format: <|ACT:"emotion":"happy"|>
		var legacyMatch = /<\|ACT\s*(?::\s*)?\"emotion\"\s*:\s*\"([^\"]+)\"[^|]*\|>/i.exec(content);
		if (legacyMatch) {
			var normalized3 = normalizeEmotionName(legacyMatch[1]);
			if (normalized3) return { ok: true, emotion: { name: normalized3, intensity: 1 } };
		}
		return { ok: false, emotion: null };
	}
	return createQueue({ handlers: [async (ctx) => {
		console.log('[emo-dbg] queue ctx.data:', JSON.stringify(ctx.data));
		const actParsed = parseActEmotion(ctx.data);
		console.log('[emo-dbg] parseAct ok:', JSON.stringify(actParsed.emotion));
			if (actParsed.ok && actParsed.emotion) {
				ctx.emit("emotion", actParsed.emotion);
			emotionsQueue.enqueue(actParsed.emotion);
		}
	}] });
}
function useDelayMessageQueue() {
	function splitDelays(content) {
		if (!/<\|DELAY:\d+\|>/i.test(content)) return {
			ok: false,
			delay: 0
		};
		const delay = /<\|DELAY:(\d+)\|>/i.exec(content)?.[1];
		if (!delay) return {
			ok: false,
			delay: 0
		};
		const delaySeconds = Number.parseFloat(delay);
		if (delaySeconds <= 0 || Number.isNaN(delaySeconds)) return {
			ok: true,
			delay: 0
		};
		return {
			ok: true,
			delay: delaySeconds
		};
	}
	return createQueue({ handlers: [async (ctx) => {
		const { ok, delay } = splitDelays(ctx.data);
		if (ok) {
			ctx.emit("delay", delay);
			await sleep(delay * 1e3);
		}
	}] });
}
//#endregion
//#region ../../packages/stage-ui/src/composables/use-model-preload.ts
/**
* Model preloading composable.
*
* Allows the app to preload inference models during idle time,
* so they're ready before the user first needs them.
* Uses `setTimeout` to defer loading and avoid blocking the main
* thread during app startup.
*
* Cancellation uses an AbortController so the signal can be forwarded
* to adapter methods that accept `options.signal` — a cancelled preload
* aborts any in-flight model load instead of just ignoring the result.
*/
function useModelPreload(options = {}) {
	const { delayMs = 2e3 } = options;
	const preloading = ref(false);
	const preloadedModels = ref([]);
	const failedModels = ref([]);
	let abortController = null;
	let timeoutId;
	/**
	* Schedule models for preloading. Models are loaded sequentially
	* in the given order after an idle delay.
	*/
	function schedulePreload(tasks) {
		if (tasks.length === 0) return;
		if (abortController && !abortController.signal.aborted) abortController.abort(/* @__PURE__ */ new Error("Preload superseded by new schedule"));
		abortController = new AbortController();
		const signal = abortController.signal;
		timeoutId = setTimeout(async () => {
			if (signal.aborted) return;
			preloading.value = true;
			for (const task of tasks) {
				if (signal.aborted) break;
				try {
					console.debug(`[Preload] Loading ${task.modelId}...`);
					await task.loader(signal);
					preloadedModels.value.push(task.modelId);
					console.debug(`[Preload] ${task.modelId} ready`);
				} catch (error) {
					if (error?.name === "AbortError") {
						console.debug(`[Preload] ${task.modelId} aborted`);
						break;
					}
					console.warn(`[Preload] ${task.modelId} failed:`, error);
					failedModels.value.push(task.modelId);
				}
			}
			preloading.value = false;
		}, delayMs);
	}
	function cancelPreload() {
		if (abortController && !abortController.signal.aborted) abortController.abort(/* @__PURE__ */ new Error("Preload cancelled"));
		if (timeoutId !== void 0) {
			clearTimeout(timeoutId);
			timeoutId = void 0;
		}
		preloading.value = false;
	}
	onUnmounted(() => {
		cancelPreload();
	});
	return {
		preloading,
		preloadedModels,
		failedModels,
		schedulePreload,
		cancelPreload
	};
}
//#endregion
//#region ../../packages/stage-ui/src/composables/use-inference-preload.ts
/**
* Inference model preloading composable.
*
* Reads the user's provider configuration and preloads local inference
* models (Kokoro TTS, Whisper ASR) in the background after a delay.
* Only preloads models whose providers are configured and added by the user.
*
* Call `triggerPreload()` once during app initialization (e.g. in App.vue
* onMounted, after stores are initialized).
*/
function useInferencePreload(options = {}) {
	const { delayMs = 3e3 } = options;
	const preload = useModelPreload({ delayMs });
	/**
	* Check provider configuration and schedule preloads for any
	* configured local inference providers.
	*
	* Should be called once after app stores are initialized.
	*/
	async function triggerPreload() {
		await detectWebGPU();
		const providersStore = useProvidersStore();
		const tasks = [];
		if (providersStore.configuredProviders["kokoro-local"]) {
			const config = providersStore.getProviderConfig("kokoro-local");
			const capabilities = getCachedWebGPUCapabilities();
			const hasWebGPU = capabilities?.supported ?? false;
			const fp16Supported = capabilities?.fp16Supported ?? false;
			const modelId = config?.model || getDefaultKokoroModel(hasWebGPU, fp16Supported);
			const modelDef = KOKORO_MODELS.find((m) => m.id === modelId);
			if (modelDef) tasks.push({
				modelId: `kokoro-${modelDef.id}`,
				loader: async (signal) => {
					await (await getKokoroAdapter()).loadModel(modelDef.quantization, modelDef.platform, { signal });
				}
			});
		}
		if (tasks.length > 0) preload.schedulePreload(tasks);
	}
	return {
		...preload,
		triggerPreload
	};
}
//#endregion
//#region ../../packages/stage-ui/src/composables/use-lamp-flicker-animation.ts
var LAMP_FLICKER_DELAY_VAR = "--lamp-flicker-delay";
var LAMP_FLICKER_DURATION_VAR = "--lamp-flicker-duration";
/**
* Drives randomized keyframe timing for `.lamp-flicker-animation` from `@proj-airi/ui/main.css` while `flickerActive` is true.
* Import `@proj-airi/ui/main.css` from the app global stylesheet (e.g. `styles/main.css`). When inactive, delay resets to 0s.
*/
function useLampFlickerAnimation(flickerActive) {
	const flickerDuration = ref("6.4s");
	const flickerDelay = ref("0s");
	function randomizeFlicker(resetPhase = false) {
		flickerDuration.value = `${(5.8 + Math.random() * 1.8).toFixed(2)}s`;
		if (resetPhase) {
			flickerDelay.value = `${(-Math.random() * 5.4).toFixed(2)}s`;
			return;
		}
		flickerDelay.value = "0s";
	}
	function onAnimationIteration() {
		if (toValue(flickerActive)) randomizeFlicker();
	}
	watch(() => toValue(flickerActive), (active) => {
		if (!active) {
			flickerDelay.value = "0s";
			return;
		}
		randomizeFlicker(true);
	}, { immediate: true });
	return {
		flickerStyle: computed(() => {
			if (!toValue(flickerActive)) return;
			return {
				[LAMP_FLICKER_DELAY_VAR]: flickerDelay.value,
				[LAMP_FLICKER_DURATION_VAR]: flickerDuration.value
			};
		}),
		onAnimationIteration
	};
}
//#endregion
//#region ../../packages/stage-ui/src/composables/use-linked-accounts.ts
/**
* Shared state + handlers for the "Connected accounts" section.
* Two consumers (ui-server-auth profile, stage-web settings/account)
* share all the logic but render the section differently, so this stops
* at a composable rather than a shared component.
*/
function useLinkedAccounts(args) {
	const linkedAccounts = shallowRef([]);
	const loading = shallowRef(true);
	/**
	* `true` after the first successful `listAccounts`. Survives transient
	* fetch errors so a momentary 5xx doesn't flip `hasCredentialAccount`
	* to false and mis-route credentialed users into the email-set-password
	* branch. Resets only on sign-out.
	* Source: PR #1753 review (chatgpt-codex-connector P2).
	*/
	const loaded = shallowRef(false);
	const error = shallowRef(null);
	const message = shallowRef(null);
	/** Provider id currently being linked / unlinked. `null` when idle. */
	const inFlight = shallowRef(null);
	const accountsByProvider = computed(() => {
		const map = /* @__PURE__ */ new Map();
		for (const account of linkedAccounts.value) map.set(account.providerId, account);
		return map;
	});
	const hasCredentialAccount = computed(() => accountsByProvider.value.has("credential"));
	const socialLinkedCount = computed(() => linkedAccounts.value.filter((a) => a.providerId !== "credential").length);
	/**
	* Client-side mirror of better-auth's `FAILED_TO_UNLINK_LAST_ACCOUNT`
	* guard so we can surface a user-friendly message before round-tripping.
	*/
	function isLastSignInMethod(providerId) {
		if (providerId === "credential") return socialLinkedCount.value === 0;
		return !hasCredentialAccount.value && socialLinkedCount.value <= 1;
	}
	async function refresh() {
		loading.value = true;
		error.value = null;
		try {
			const { data, error: apiError } = await args.client.listAccounts();
			if (apiError) throw new Error(apiError.message ?? "listAccounts failed");
			linkedAccounts.value = (data ?? []).map((account) => ({
				id: account.id,
				accountId: account.accountId,
				providerId: account.providerId,
				createdAt: account.createdAt instanceof Date ? account.createdAt.toISOString() : account.createdAt,
				scopes: account.scopes ?? []
			}));
			loaded.value = true;
		} catch (err) {
			error.value = args.describeError(err) || args.messages.listFailed;
		} finally {
			loading.value = false;
		}
	}
	async function unlink(providerId, providerName) {
		if (inFlight.value) return;
		if (isLastSignInMethod(providerId)) {
			error.value = args.messages.lastAccount;
			message.value = null;
			return;
		}
		inFlight.value = providerId;
		error.value = null;
		message.value = null;
		try {
			const { error: apiError } = await args.client.unlinkAccount({ providerId });
			if (apiError) throw new Error(apiError.message ?? "unlinkAccount failed");
			message.value = args.messages.unlinked(providerName);
			await refresh();
		} catch (err) {
			error.value = args.describeError(err) || args.messages.unlinkFailed;
		} finally {
			inFlight.value = null;
		}
	}
	async function link(providerId, providerName) {
		if (inFlight.value) return;
		inFlight.value = providerId;
		error.value = null;
		message.value = args.messages.linkStarted(providerName);
		try {
			const callbackURL = args.buildCallbackURL ? args.buildCallbackURL() : window.location.href;
			const { data, error: apiError } = await args.client.linkSocial({
				provider: providerId,
				callbackURL
			});
			if (apiError) throw new Error(apiError.message ?? "linkSocial failed");
			if (data?.url) {
				window.location.assign(data.url);
				return;
			}
			await refresh();
		} catch (err) {
			error.value = args.describeError(err) || args.messages.linkFailed;
			message.value = null;
			inFlight.value = null;
		}
	}
	onMounted(() => {
		if (args.isAuthenticated.value) refresh();
	});
	watch(args.isAuthenticated, (next) => {
		if (next) refresh();
		else {
			linkedAccounts.value = [];
			loaded.value = false;
		}
	});
	return {
		linkedAccounts,
		loading,
		loaded,
		error,
		message,
		inFlight,
		accountsByProvider,
		hasCredentialAccount,
		socialLinkedCount,
		isLastSignInMethod,
		refresh,
		unlink,
		link
	};
}
TIMEOUTS.WHISPER_LOAD;
TIMEOUTS.WHISPER_TRANSCRIBE;
//#endregion
export { useEmotionsMessageQueue as a, useDelayMessageQueue as i, useLampFlickerAnimation as n, useLlmmarkerParser as o, useInferencePreload as r, useCanvasPixelIsTransparentAtPoint as s, useLinkedAccounts as t };
