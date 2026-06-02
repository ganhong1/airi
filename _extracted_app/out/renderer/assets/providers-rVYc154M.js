import { St as ref, b as computed, bt as reactive, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { d as isStageTamagotchi, n as isUrl, r as defaultPerfTracer } from "./src-BZC-xhvt.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { s as merge$2, t as createAliyunNLSProvider } from "./stream-transcription-DzJt4g_L.js";
import { O as useIntervalFn, h as useLocalStorage, r as computedAsync } from "./dist-DIYAkTi9.js";
import { c as object, l as record, n as _enum, u as string } from "./schemas-DfwkrYzY.js";
import { l as SERVER_URL, o as useAuthStore, r as getAuthToken } from "./auth-CumuFchV.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
//#region ../../node_modules/.pnpm/@xsai-ext+providers@0.5.0-beta.2/node_modules/@xsai-ext/providers/dist/utils/index.js
var createChatProvider = (options) => ({ chat: (model) => Object.assign(options, { model }) });
var createEmbedProvider = (options) => ({ embed: (model) => Object.assign(options, { model }) });
var createImageProvider = (options) => ({ image: (model) => Object.assign(options, { model }) });
var createModelProvider = (options) => ({ model: () => options });
var createSpeechProvider$1 = (options) => ({ speech: (model) => Object.assign(options, { model }) });
var createTranscriptionProvider = (options) => ({ transcription: (model) => Object.assign(options, { model }) });
var merge$1 = (...arr) => Object.assign(arr[0], ...arr.slice(1));
//#endregion
//#region ../../node_modules/.pnpm/es-toolkit@1.43.0/node_modules/es-toolkit/dist/promise/semaphore.mjs
var Semaphore$1 = class {
	capacity;
	available;
	deferredTasks = [];
	constructor(capacity) {
		this.capacity = capacity;
		this.available = capacity;
	}
	async acquire() {
		if (this.available > 0) {
			this.available--;
			return;
		}
		return new Promise((resolve) => {
			this.deferredTasks.push(resolve);
		});
	}
	release() {
		const deferredTask = this.deferredTasks.shift();
		if (deferredTask != null) {
			deferredTask();
			return;
		}
		if (this.available < this.capacity) this.available++;
	}
};
//#endregion
//#region ../../node_modules/.pnpm/es-toolkit@1.43.0/node_modules/es-toolkit/dist/_internal/compareValues.mjs
function compareValues(a, b, order) {
	if (a < b) return order === "asc" ? -1 : 1;
	if (a > b) return order === "asc" ? 1 : -1;
	return 0;
}
//#endregion
//#region ../../node_modules/.pnpm/es-toolkit@1.43.0/node_modules/es-toolkit/dist/array/orderBy.mjs
function orderBy(arr, criteria, orders) {
	return arr.slice().sort((a, b) => {
		const ordersLength = orders.length;
		for (let i = 0; i < criteria.length; i++) {
			const order = ordersLength > i ? orders[i] : orders[ordersLength - 1];
			const criterion = criteria[i];
			const criterionIsFunction = typeof criterion === "function";
			const result = compareValues(criterionIsFunction ? criterion(a) : a[criterion], criterionIsFunction ? criterion(b) : b[criterion], order);
			if (result !== 0) return result;
		}
		return 0;
	});
}
//#endregion
//#region ../../node_modules/.pnpm/es-toolkit@1.43.0/node_modules/es-toolkit/dist/array/uniqBy.mjs
function uniqBy(arr, mapper) {
	const map = /* @__PURE__ */ new Map();
	for (let i = 0; i < arr.length; i++) {
		const item = arr[i];
		const key = mapper(item);
		if (!map.has(key)) map.set(key, item);
	}
	return Array.from(map.values());
}
//#endregion
//#region ../../node_modules/.pnpm/es-toolkit@1.43.0/node_modules/es-toolkit/dist/promise/mutex.mjs
var Mutex$1 = class {
	semaphore = new Semaphore$1(1);
	get isLocked() {
		return this.semaphore.available === 0;
	}
	async acquire() {
		return this.semaphore.acquire();
	}
	release() {
		this.semaphore.release();
	}
};
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/registry.ts
var providerRegistry = /* @__PURE__ */ new Map();
function listProviders() {
	return orderBy(Array.from(providerRegistry.values()).map((def) => ({
		order: 99999,
		...def
	})), [(p) => p.order, "name"], ["asc", "asc"]);
}
function getDefinedProvider(id) {
	return providerRegistry.get(id);
}
function defineProvider(definition) {
	const provider = { ...definition };
	providerRegistry.set(definition.id, definition);
	return provider;
}
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/amazon-bedrock/index.ts
var amazonBedrockConfigSchema = object({
	apiKey: string("Amazon Bedrock API Key").min(1),
	region: string("AWS Region").regex(/^[a-z]{2,3}-[a-z]+-\d+$/, "Must be a valid AWS region (e.g. us-east-1, ap-southeast-1)").optional().default("us-east-1")
});
function mergeConsecutiveRoles(messages) {
	const merged = [];
	for (const msg of messages) {
		const last = merged.at(-1);
		if (last && last.role === msg.role) last.content.push(...msg.content);
		else merged.push({
			role: msg.role,
			content: [...msg.content]
		});
	}
	return merged;
}
function toConverseContent(content) {
	if (typeof content === "string") return [{ text: content }];
	if (Array.isArray(content)) return content.filter((c) => c.type === "text" && c.text).map((c) => ({ text: c.text }));
	return [{ text: String(content) }];
}
function fallbackModels() {
	return [
		{
			id: "us.amazon.nova-pro-v1:0",
			name: "Amazon Nova Pro",
			provider: "amazon-bedrock",
			description: "Amazon Nova highly capable multimodal model"
		},
		{
			id: "us.amazon.nova-lite-v1:0",
			name: "Amazon Nova Lite",
			provider: "amazon-bedrock",
			description: "Amazon Nova very low cost multimodal model"
		},
		{
			id: "us.amazon.nova-micro-v1:0",
			name: "Amazon Nova Micro",
			provider: "amazon-bedrock",
			description: "Amazon Nova text only model, lowest cost"
		},
		{
			id: "us.anthropic.claude-3-5-sonnet-20241022-v2:0",
			name: "Claude Sonnet 3.5 v2",
			provider: "amazon-bedrock",
			description: "Intelligent, fast Claude 3.5 model on Amazon Bedrock"
		},
		{
			id: "us.anthropic.claude-3-7-sonnet-20250219-v1:0",
			name: "Claude Sonnet 3.7",
			provider: "amazon-bedrock",
			description: "Hybrid reasoning model on Amazon Bedrock"
		}
	];
}
function createBedrockConverseProvider(config) {
	const { apiKey, region } = config;
	const baseURL = `https://bedrock-runtime.${region}.amazonaws.com/v1/`;
	const bedrockHeaders = () => ({
		"authorization": `Bearer ${apiKey}`,
		"content-type": "application/json"
	});
	return { chat: (model) => ({
		apiKey,
		baseURL,
		model,
		fetch: async (_input, init) => {
			const body = JSON.parse(init?.body || "{}");
			const messages = body.messages || [];
			const modelId = body.model || model;
			const systemMessages = messages.filter((m) => m.role === "system");
			const converseMessages = mergeConsecutiveRoles(messages.filter((m) => m.role !== "system").map((m) => ({
				role: m.role,
				content: toConverseContent(m.content)
			})));
			const system = systemMessages.length > 0 ? systemMessages.map((m) => ({ text: typeof m.content === "string" ? m.content : Array.isArray(m.content) ? m.content.map((c) => c.text || "").join("") : String(m.content) })) : void 0;
			const converseBody = {
				messages: converseMessages,
				inferenceConfig: {
					maxTokens: body.max_tokens || 4096,
					...body.temperature !== void 0 && { temperature: body.temperature }
				}
			};
			if (system) converseBody.system = system;
			const converseUrl = `https://bedrock-runtime.${region}.amazonaws.com/model/${encodeURIComponent(modelId)}/converse`;
			const response = await fetch(converseUrl, {
				method: "POST",
				headers: bedrockHeaders(),
				body: JSON.stringify(converseBody)
			});
			if (!response.ok) return response;
			const data = await response.json();
			const fullText = (data.output?.message?.content ?? []).filter((c) => c.text).map((c) => c.text).join("");
			const stopReason = data.stopReason === "end_turn" ? "stop" : data.stopReason ?? "stop";
			const id = `chatcmpl-bedrock-${Date.now()}`;
			const encoder = new TextEncoder();
			const stream = new ReadableStream({ start(controller) {
				const enqueue = (chunk) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`));
				enqueue({
					id,
					object: "chat.completion.chunk",
					choices: [{
						delta: { role: "assistant" },
						index: 0,
						finish_reason: null
					}]
				});
				enqueue({
					id,
					object: "chat.completion.chunk",
					choices: [{
						delta: { content: fullText },
						index: 0,
						finish_reason: null
					}]
				});
				enqueue({
					id,
					object: "chat.completion.chunk",
					choices: [{
						delta: {},
						index: 0,
						finish_reason: stopReason
					}]
				});
				controller.enqueue(encoder.encode("data: [DONE]\n\n"));
				controller.close();
			} });
			return new Response(stream, { headers: {
				"content-type": "text/event-stream",
				"cache-control": "no-cache"
			} });
		}
	}) };
}
defineProvider({
	id: "amazon-bedrock",
	order: 18,
	name: "Amazon Bedrock",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.amazon-bedrock.title"),
	description: "aws.amazon.com/bedrock",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.amazon-bedrock.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:aws",
	iconColor: "i-lobe-icons:aws-color",
	createProviderConfig: ({ t }) => amazonBedrockConfigSchema.extend({
		apiKey: amazonBedrockConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.provider.amazon-bedrock.config.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.provider.amazon-bedrock.config.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.provider.amazon-bedrock.config.api-key.placeholder"),
			type: "password"
		}),
		region: amazonBedrockConfigSchema.shape.region.meta({
			labelLocalized: t("settings.pages.providers.provider.amazon-bedrock.config.region.label"),
			descriptionLocalized: t("settings.pages.providers.provider.amazon-bedrock.config.region.description"),
			placeholderLocalized: "us-east-1"
		})
	}),
	onboardingFields: ({ t }) => [{
		key: "apiKey",
		type: "password",
		label: t("settings.pages.providers.provider.amazon-bedrock.config.api-key.label"),
		description: t("settings.pages.providers.provider.amazon-bedrock.config.api-key.description"),
		placeholder: t("settings.pages.providers.provider.amazon-bedrock.config.api-key.placeholder"),
		required: true
	}, {
		key: "region",
		type: "text",
		label: t("settings.pages.providers.provider.amazon-bedrock.config.region.label"),
		description: t("settings.pages.providers.provider.amazon-bedrock.config.region.description"),
		placeholder: "us-east-1",
		defaultValue: "us-east-1"
	}],
	createProvider(config) {
		const region = config.region;
		const baseURL = `https://bedrock-runtime.${region}.amazonaws.com/v1/`;
		return merge$1(createBedrockConverseProvider({
			apiKey: config.apiKey,
			region
		}), createModelProvider({
			apiKey: config.apiKey,
			baseURL
		}));
	},
	extraMethods: { listModels: async (config, _provider) => {
		const { apiKey, region } = config;
		const base = `https://bedrock.${region}.amazonaws.com`;
		const headers = { authorization: `Bearer ${apiKey}` };
		try {
			const allFoundationModels = (await Promise.all([
				"Amazon",
				"Anthropic",
				"Moonshot",
				"Minimax",
				"DeepSeek"
			].map(async (provider) => {
				const url = `${base}/foundation-models?byInferenceType=ON_DEMAND&byOutputModality=TEXT&byProvider=${encodeURIComponent(provider)}`;
				const res = await fetch(url, {
					method: "GET",
					headers
				});
				if (!res.ok) return { modelSummaries: [] };
				return res.json();
			}))).flatMap((r) => r.modelSummaries || []);
			const profilesRes = await fetch(`${base}/inference-profiles?type=SYSTEM_DEFINED&maxResults=1000`, {
				method: "GET",
				headers
			});
			const profilesData = profilesRes.ok ? await profilesRes.json() : { inferenceProfileSummaries: [] };
			const profileMap = /* @__PURE__ */ new Map();
			for (const p of profilesData.inferenceProfileSummaries || []) {
				const id = p.inferenceProfileId;
				if (!id) continue;
				const dotIdx = id.indexOf(".");
				if (dotIdx === -1) continue;
				const prefix = id.slice(0, dotIdx);
				const baseId = id.slice(dotIdx + 1);
				if (!profileMap.has(baseId)) profileMap.set(baseId, {});
				const entry = profileMap.get(baseId);
				if (prefix === "global") entry.global = id;
				else if (prefix === "us") entry.us = id;
			}
			const foundationModelIds = new Set(allFoundationModels.map((m) => m.modelId));
			const results = allFoundationModels.map((m) => {
				const entry = profileMap.get(m.modelId);
				return {
					id: entry?.global ?? entry?.us ?? m.modelId,
					name: m.modelName,
					provider: "amazon-bedrock",
					description: `${m.providerName} · ${m.modelName}`
				};
			});
			const targetPrefixes = [
				"amazon.",
				"anthropic.",
				"moonshot.",
				"minimax.",
				"deepseek."
			];
			const seenBaseIds = new Set(foundationModelIds);
			for (const p of profilesData.inferenceProfileSummaries || []) {
				const id = p.inferenceProfileId;
				if (!id) continue;
				const dotIdx = id.indexOf(".");
				if (dotIdx === -1) continue;
				const prefix = id.slice(0, dotIdx);
				const baseId = id.slice(dotIdx + 1);
				if (prefix !== "global" && prefix !== "us") continue;
				if (seenBaseIds.has(baseId)) continue;
				if (!targetPrefixes.some((pfx) => baseId.startsWith(pfx))) continue;
				const existing = profileMap.get(baseId);
				if (prefix === "us" && existing?.global) continue;
				seenBaseIds.add(baseId);
				const name = p.inferenceProfileName || baseId;
				const providerName = baseId.split(".")[0];
				results.push({
					id,
					name,
					provider: "amazon-bedrock",
					description: `${providerName.charAt(0).toUpperCase() + providerName.slice(1)} · ${name}`
				});
			}
			return results.length > 0 ? results : fallbackModels();
		} catch {
			return fallbackModels();
		}
	} },
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: {
		validateConfig: [],
		validateProvider: [() => ({
			id: "amazon-bedrock:check-credentials",
			name: "Verify Amazon Bedrock API key",
			validator: async (config) => {
				const region = config.region || "us-east-1";
				const apiKey = config.apiKey;
				const errors = [];
				try {
					const res = await fetch(`https://bedrock.${region}.amazonaws.com/foundation-models?byInferenceType=ON_DEMAND&byOutputModality=TEXT&byProvider=Amazon&maxResults=1`, {
						method: "GET",
						headers: { authorization: `Bearer ${apiKey}` }
					});
					if (res.status === 403 || res.status === 401) errors.push({ error: /* @__PURE__ */ new Error("Invalid Amazon Bedrock API key or insufficient permissions.") });
				} catch {
					errors.push({ error: /* @__PURE__ */ new Error("Failed to connect to Amazon Bedrock. Check your region and network.") });
				}
				return {
					errors,
					reason: errors.length > 0 ? errors[0].error.message : "",
					reasonKey: "",
					valid: errors.length === 0
				};
			}
		})]
	}
});
//#endregion
//#region ../../node_modules/.pnpm/@xsai+shared@0.5.0-beta.2/node_modules/@xsai/shared/dist/index.js
var XSAIError$1 = class extends Error {
	code;
	constructor(message, code, options = {}) {
		super(message, { cause: options.cause });
		this.code = code;
		this.name = new.target.name;
	}
	static isInstance(error) {
		return error instanceof this;
	}
};
var APICallError = class extends XSAIError$1 {
	requestBody;
	response;
	responseBody;
	responseHeaders;
	statusCode;
	statusText;
	url;
	constructor(message, options) {
		super(message, "api_call_error", options);
		this.requestBody = options.requestBody;
		this.response = options.response;
		this.responseBody = options.responseBody;
		this.responseHeaders = Object.fromEntries(options.response.headers.entries());
		this.statusCode = options.response.status;
		this.statusText = options.response.statusText;
		this.url = options.response.url;
	}
};
var InvalidResponseError = class extends XSAIError$1 {
	body;
	contentType;
	response;
	responseBody;
	constructor(message, options) {
		super(message, "invalid_response", options);
		Object.assign(this, options);
	}
};
var InvalidToolCallError = class extends XSAIError$1 {
	availableTools;
	toolCall;
	toolName;
	constructor(message, options) {
		super(message, "invalid_tool_call", options);
		Object.assign(this, options);
	}
};
var InvalidToolInputError = class extends XSAIError$1 {
	toolInput;
	constructor(message, options) {
		super(message, "invalid_tool_input", options);
		Object.assign(this, options);
	}
};
var JSONParseError = class extends XSAIError$1 {
	text;
	constructor(message, options) {
		super(message, "json_parse_error", options);
		this.text = options.text;
	}
};
var RemoteAPIError = class extends XSAIError$1 {
	response;
	constructor(message, options) {
		super(message, "remote_api_error", options);
		Object.assign(this, options);
	}
};
var ToolExecutionError = class extends XSAIError$1 {
	toolCallId;
	toolInput;
	constructor(message, options) {
		super(message, "tool_execution_error", options);
		Object.assign(this, options);
	}
};
var strCamelToSnake$1 = (str) => str.replace(/[A-Z]/g, (s) => `_${s.toLowerCase()}`);
var objCamelToSnake$1 = (obj) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [strCamelToSnake$1(k), v]));
var clean$1 = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== void 0));
var DelayedPromise = class {
	get promise() {
		if (this._promise == null) this._promise = new Promise((resolve, reject) => {
			if (this.status.type === "resolved") resolve(this.status.value);
			else if (this.status.type === "rejected") reject(this.status.error);
			this._resolve = resolve;
			this._reject = reject;
		});
		return this._promise;
	}
	_promise;
	_reject;
	_resolve;
	status = { type: "pending" };
	reject(error) {
		this.status = {
			error,
			type: "rejected"
		};
		if (this._promise) this._reject?.(error);
	}
	resolve(value) {
		this.status = {
			type: "resolved",
			value
		};
		if (this._promise) this._resolve?.(value);
	}
};
var requestBody = (body) => JSON.stringify(objCamelToSnake$1(clean$1({
	...body,
	abortSignal: void 0,
	apiKey: void 0,
	baseURL: void 0,
	fetch: void 0,
	headers: void 0
})));
var requestHeaders$1 = (headers, apiKey) => clean$1({
	Authorization: apiKey !== void 0 ? `Bearer ${apiKey}` : void 0,
	...headers
});
var requestURL$1 = (path, baseURL) => {
	const base = baseURL.toString();
	return new URL(path, base.endsWith("/") ? base : `${base}/`);
};
var responseCatch = async (res) => {
	if (!res.ok) {
		const responseBody = await res.text();
		throw new APICallError(`Remote sent ${res.status} response: ${responseBody}`, {
			response: res,
			responseBody
		});
	}
	if (!res.body) throw new InvalidResponseError("Response body is empty from remote server", {
		reason: "empty_body",
		response: res
	});
	if (!(res.body instanceof ReadableStream)) {
		const contentType = res.headers.get("Content-Type");
		throw new InvalidResponseError(`Expected Response body to be a ReadableStream, but got ${String(res.body)}; Content Type is ${contentType}`, {
			body: res.body,
			contentType,
			reason: "invalid_body",
			response: res
		});
	}
	return res;
};
var responseJSON$1 = async (res) => {
	const text = await res.text();
	try {
		return JSON.parse(text);
	} catch (cause) {
		throw new JSONParseError(`Failed to parse response, response body: ${text}`, {
			cause,
			text
		});
	}
};
var trampoline = async (fn) => {
	let result = await fn();
	while (result instanceof Function) result = await result();
	return result;
};
//#endregion
//#region ../../node_modules/.pnpm/@xsai-ext+providers@0.5.0-beta.2/node_modules/@xsai-ext/providers/dist/together-ai-DV9eE4QK.js
var createCerebras = (apiKey, baseURL = "https://api.cerebras.ai/v1/") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}), createEmbedProvider({
	apiKey,
	baseURL
}));
var createDeepSeek = (apiKey, baseURL = "https://api.deepseek.com") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}));
var createFireworks = (apiKey, baseURL = "https://api.fireworks.ai/inference/v1/") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}));
var createGoogleGenerativeAI = (apiKey, baseURL = "https://generativelanguage.googleapis.com/v1beta/openai/") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}), createEmbedProvider({
	apiKey,
	baseURL
}));
var createMinimax = (apiKey, baseURL = "https://api.minimax.io/v1/") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}));
var createMinimaxCn = (apiKey, baseURL = "https://api.minimaxi.com/v1/") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}));
var createMistral = (apiKey, baseURL = "https://api.mistral.ai/v1/") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}), createEmbedProvider({
	apiKey,
	baseURL
}));
var createMoonshotai = (apiKey, baseURL = "https://api.moonshot.ai/v1") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}));
var createNovitaAi = (apiKey, baseURL = "https://api.novita.ai/openai") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}));
var createOpenAI = (apiKey, baseURL = "https://api.openai.com/v1/") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}), createEmbedProvider({
	apiKey,
	baseURL
}), createImageProvider({
	apiKey,
	baseURL
}), createSpeechProvider$1({
	apiKey,
	baseURL
}), createTranscriptionProvider({
	apiKey,
	baseURL
}));
var createPerplexity = (apiKey, baseURL = "https://api.perplexity.ai/") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}));
var createXai = (apiKey, baseURL = "https://api.x.ai/v1/") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}));
var createXiaomi = (apiKey, baseURL = "https://api.xiaomimimo.com/v1") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}));
var createZai = (apiKey, baseURL = "https://api.z.ai/api/paas/v4") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}));
var createOllama = (apiKey, baseURL = "http://localhost:11434/v1/") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL
}), createEmbedProvider({
	apiKey,
	baseURL
}));
var createOpenRouter = (apiKey, baseURL = "https://openrouter.ai/api/v1/") => merge$1({ chat: (model, openRouterOptions) => {
	const requestOptions = {
		apiKey,
		baseURL,
		model
	};
	const toOpenRouterOptions = ({ extraHeaders, models, provider }) => {
		if (extraHeaders != null) {
			requestOptions.headers ??= {};
			Object.assign(requestOptions.headers, extraHeaders);
		}
		let transformedProvider;
		if (provider != null) transformedProvider = objCamelToSnake$1(provider);
		return objCamelToSnake$1({
			models,
			provider: transformedProvider
		});
	};
	return {
		...openRouterOptions ? toOpenRouterOptions(openRouterOptions) : {},
		...requestOptions
	};
} }, createModelProvider({
	apiKey,
	baseURL
}));
var createTogetherAI = (apiKey, baseURL = "https://api.together.xyz/v1/") => merge$1(createChatProvider({
	apiKey,
	baseURL
}), createEmbedProvider({
	apiKey,
	baseURL
}), createModelProvider({
	apiKey,
	baseURL,
	fetch: async (...args) => globalThis.fetch(...args).then(async (res) => res.json()).then((data) => Response.json({
		data,
		object: "list"
	}))
}));
//#endregion
//#region ../../node_modules/.pnpm/@xsai-ext+providers@0.5.0-beta.2/node_modules/@xsai-ext/providers/dist/create.js
var createNovita = createNovitaAi;
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/types.ts
function isModelProvider(providerInstance) {
	if ("model" in providerInstance && typeof providerInstance.model === "function") return true;
	return false;
}
/**
* Validator ID fragment for the chat completions probe.
* Matched via `.includes()` against validator instance ids
* (e.g. `openai-compatible:check-chat-completions`).
*/
var CHAT_COMPLETIONS_VALIDATOR_ID = "check-chat-completions";
var ProviderValidationCheck = /* @__PURE__ */ function(ProviderValidationCheck) {
	/** Lightweight GET to /models endpoint to check reachability (definition system) */
	ProviderValidationCheck["Connectivity"] = "connectivity";
	/** Fetch model list and verify non-empty */
	ProviderValidationCheck["ModelList"] = "model_list";
	/** Send generateText ping with fine-grained error handling and caching (definition system) */
	ProviderValidationCheck["ChatCompletions"] = "chat_completions";
	/**
	* @deprecated
	* Being used in builder system (a deprecated provider creation protocol),
	* currently used by only OpenAI TTS && OpenAI Transcription.
	* Send generateText ping with simple pass/fail, fallback to 'test' model (builder system)
	*/
	ProviderValidationCheck["Health"] = "health";
	return ProviderValidationCheck;
}({});
//#endregion
//#region ../../node_modules/.pnpm/is-network-error@1.3.1/node_modules/is-network-error/index.js
var objectToString = Object.prototype.toString;
var isError = (value) => objectToString.call(value) === "[object Error]";
var errorMessages = new Set([
	"network error",
	"NetworkError when attempting to fetch resource.",
	"The Internet connection appears to be offline.",
	"Network request failed",
	"fetch failed",
	"terminated",
	" A network error occurred.",
	"Network connection lost"
]);
function isNetworkError(error) {
	if (!(error && isError(error) && error.name === "TypeError" && typeof error.message === "string")) return false;
	const { message, stack } = error;
	if (message === "Load failed") return stack === void 0 || "__sentry_captured__" in error;
	if (message.startsWith("error sending request for url")) return true;
	if (message === "Failed to fetch" || message.startsWith("Failed to fetch (") && message.endsWith(")")) return true;
	return errorMessages.has(message);
}
//#endregion
//#region ../../node_modules/.pnpm/@xsai+shared-chat@0.5.0-bet_6f1232d5b066b57506ec2b557f7f8ada/node_modules/@xsai/shared-chat/dist/index.js
var chat = async (options) => (options.fetch ?? globalThis.fetch)(requestURL$1("chat/completions", options.baseURL), {
	body: requestBody({
		...options,
		tools: options.tools?.map(({ execute: _execute, ...tool }) => tool)
	}),
	headers: requestHeaders$1({
		"Content-Type": "application/json",
		...options.headers
	}, options.apiKey),
	method: "POST",
	signal: options.abortSignal
}).then(responseCatch);
var determineStepType = ({ finishReason, stepsLength, toolCallsLength, willContinue }) => {
	if (stepsLength === 0) return "initial";
	else if (willContinue) {
		if (toolCallsLength > 0 && ["tool-calls", "tool_calls"].includes(finishReason)) return "tool-result";
		else if (!["error", "length"].includes(finishReason)) return "continue";
	}
	return "done";
};
var wrapToolResult = (result) => {
	if (typeof result === "string") return result;
	if (Array.isArray(result)) {
		if (result.every((item) => !!(typeof item === "object" && "type" in item && [
			"file",
			"image_url",
			"input_audio",
			"text"
		].includes(item.type)))) return result;
	}
	return JSON.stringify(result);
};
var isAbortError = (error, abortSignal) => abortSignal?.aborted === true && error === abortSignal.reason || error instanceof Error && error.name === "AbortError";
var parseToolInput = (toolName, input) => {
	try {
		return JSON.parse(input.trim() || "{}");
	} catch (cause) {
		throw new InvalidToolInputError(`Failed to parse tool input for "${toolName}".`, {
			cause,
			toolInput: input,
			toolName
		});
	}
};
var runTool = async (tool, options) => {
	try {
		return wrapToolResult(await tool.execute(options.parsedArgs, {
			abortSignal: options.abortSignal,
			messages: options.messages,
			toolCallId: options.toolCall.id
		}));
	} catch (cause) {
		if (isAbortError(cause, options.abortSignal)) throw cause;
		throw new ToolExecutionError(`Tool "${tool.function.name}" execution failed.`, {
			cause,
			toolCallId: options.toolCall.id,
			toolInput: options.parsedArgs,
			toolName: tool.function.name
		});
	}
};
var buildErrorReturn = (toolCall, toolName, toolCallId, error) => {
	const errorContent = `Tool call error for "${toolName}": ${error instanceof Error ? error.message : String(error)}`;
	return {
		completionToolCall: {
			args: toolCall.function?.arguments ?? "{}",
			toolCallId,
			toolCallType: toolCall.type ?? "function",
			toolName
		},
		completionToolResult: {
			args: {},
			error,
			isError: true,
			result: errorContent,
			toolCallId,
			toolName
		},
		message: {
			content: errorContent,
			role: "tool",
			tool_call_id: toolCallId
		}
	};
};
var executeTool = async ({ abortSignal, captureToolErrors, messages, onToolCallFinish, onToolCallStart, repairToolCall, toolCall, tools }) => {
	const resolvedToolName = toolCall.function?.name ?? "unknown";
	const toolCallId = toolCall.id;
	const startTime = Date.now();
	try {
		const toolName = toolCall.function.name;
		const toolArguments = toolCall.function.arguments;
		if (toolName == null) throw new InvalidToolCallError(`Missing toolCall.function.name: ${JSON.stringify(toolCall)}`, {
			reason: "missing_name",
			toolCall
		});
		if (toolArguments == null) throw new InvalidToolCallError(`Missing toolCall.function.arguments: ${JSON.stringify(toolCall)}`, {
			reason: "missing_arguments",
			toolCall
		});
		const tool = tools?.find((tool2) => tool2.function.name === toolName);
		if (!tool) {
			const availableTools = tools?.map((tool2) => tool2.function.name);
			throw new InvalidToolCallError(`Model tried to call unavailable tool "${toolName}", ${availableTools == null || availableTools.length === 0 ? "No tools are available" : `Available tools: ${availableTools.join(", ")}`}.`, {
				availableTools,
				reason: "unknown_tool",
				toolCall,
				toolName
			});
		}
		const parsedArgs = parseToolInput(toolName, toolArguments);
		if (onToolCallStart) try {
			await onToolCallStart({
				input: parsedArgs,
				toolCallId,
				toolName
			});
		} catch {}
		const result = await runTool(tool, {
			abortSignal,
			messages,
			parsedArgs,
			toolCall
		});
		if (onToolCallFinish) try {
			await onToolCallFinish({
				durationMs: Date.now() - startTime,
				error: void 0,
				output: result,
				toolCallId,
				toolName
			});
		} catch {}
		return {
			completionToolCall: {
				args: toolArguments,
				toolCallId: toolCall.id,
				toolCallType: toolCall.type,
				toolName
			},
			completionToolResult: {
				args: parsedArgs,
				result,
				toolCallId: toolCall.id,
				toolName
			},
			message: {
				content: result,
				role: "tool",
				tool_call_id: toolCall.id
			}
		};
	} catch (error) {
		if (isAbortError(error, abortSignal)) throw error;
		if (repairToolCall && (InvalidToolCallError.isInstance(error) || InvalidToolInputError.isInstance(error))) try {
			const repaired = await repairToolCall({
				error,
				messages,
				toolCall,
				tools
			});
			if (repaired != null) return executeTool({
				abortSignal,
				captureToolErrors,
				messages,
				onToolCallFinish,
				onToolCallStart,
				repairToolCall: void 0,
				toolCall: repaired,
				tools
			});
		} catch {}
		if (onToolCallFinish) try {
			await onToolCallFinish({
				durationMs: Date.now() - startTime,
				error,
				output: void 0,
				toolCallId,
				toolName: resolvedToolName
			});
		} catch {}
		if (!captureToolErrors) throw error;
		return buildErrorReturn(toolCall, resolvedToolName, toolCallId, error);
	}
};
var resolveStepOptions = async ({ messages, model, prepareStep, stepNumber, steps, toolChoice }) => {
	const prepared = prepareStep == null ? void 0 : await prepareStep({
		messages: structuredClone(messages),
		model,
		stepNumber,
		steps: structuredClone(steps)
	});
	return {
		messages: prepared?.messages != null ? structuredClone(prepared.messages) : messages,
		model: prepared?.model ?? model,
		toolChoice: prepared?.toolChoice ?? toolChoice
	};
};
var stepCountAtLeast = (count) => ({ steps }) => steps.length >= count;
var shouldStop = (stopWhen, context) => stopWhen(context);
//#endregion
//#region ../../node_modules/.pnpm/@xsai+generate-text@0.5.0-b_5b4de5ccd7fdb6a593584bc3483b69ce/node_modules/@xsai/generate-text/dist/index.js
var rawGenerateText = async (options) => {
	const messages = options.steps == null ? structuredClone(options.messages) : options.messages;
	const steps = options.steps ?? [];
	const stepOptions = await resolveStepOptions({
		messages,
		model: options.model,
		prepareStep: options.prepareStep,
		stepNumber: steps.length,
		steps,
		toolChoice: options.toolChoice
	});
	return chat({
		...options,
		maxSteps: void 0,
		messages: stepOptions.messages,
		model: stepOptions.model,
		steps: void 0,
		stopWhen: void 0,
		stream: false,
		toolChoice: stepOptions.toolChoice
	}).then(responseJSON$1).then(async (res) => {
		const { choices, usage } = res;
		if (!choices?.length) {
			const responseBody = JSON.stringify(res);
			throw new InvalidResponseError(`No choices returned, response body: ${responseBody}`, {
				reason: "no_choices",
				responseBody
			});
		}
		const toolCalls = [];
		const toolResults = [];
		const { finish_reason: finishReason, message } = choices[0];
		const msgToolCalls = message?.tool_calls ?? [];
		const stopWhen = options.stopWhen ?? stepCountAtLeast(1);
		messages.push(message);
		if (msgToolCalls.length > 0) {
			const results = await Promise.all(msgToolCalls.map(async (toolCall) => executeTool({
				abortSignal: options.abortSignal,
				captureToolErrors: options.captureToolErrors,
				messages,
				onToolCallFinish: options.onToolCallFinish,
				onToolCallStart: options.onToolCallStart,
				repairToolCall: options.repairToolCall,
				toolCall,
				tools: options.tools
			})));
			for (const { completionToolCall, completionToolResult, message: message2 } of results) {
				toolCalls.push(completionToolCall);
				toolResults.push(completionToolResult);
				messages.push(message2);
			}
		}
		const stopStep = {
			finishReason,
			text: Array.isArray(message.content) ? message.content.filter((m) => m.type === "text").map((m) => m.text).join("\n") : message.content,
			toolCalls,
			toolResults,
			usage
		};
		const stop = shouldStop(stopWhen, {
			messages,
			step: stopStep,
			steps: [...steps, stopStep]
		});
		const willContinue = toolCalls.length > 0 && !stop;
		const step = {
			...stopStep,
			stepType: determineStepType({
				finishReason,
				stepsLength: steps.length,
				toolCallsLength: toolCalls.length,
				willContinue
			})
		};
		steps.push(step);
		if (options.onStepFinish) await options.onStepFinish(step);
		if (!willContinue) return {
			finishReason: step.finishReason,
			messages,
			reasoningText: message.reasoning ?? message.reasoning_content,
			steps,
			text: step.text,
			toolCalls: step.toolCalls,
			toolResults: step.toolResults,
			usage: step.usage
		};
		else return async () => rawGenerateText({
			...options,
			messages,
			steps
		});
	});
};
var generateText = async (options) => trampoline(async () => rawGenerateText(options));
//#endregion
//#region ../../node_modules/.pnpm/@xsai+model@0.5.0-beta.2/node_modules/@xsai/model/dist/index.js
var listModels$1 = async (options) => (options.fetch ?? globalThis.fetch)(requestURL$1("models", options.baseURL), {
	headers: requestHeaders$1(options.headers, options.apiKey),
	signal: options.abortSignal
}).then(responseCatch).then(responseJSON$1).then(({ data }) => data);
//#endregion
//#region ../../node_modules/.pnpm/@xsai+utils-chat@0.5.0-beta.2/node_modules/@xsai/utils-chat/dist/index.js
var messages = (...messages2) => messages2;
var system = (content) => ({
	content,
	role: "system"
});
var user = (content) => ({
	content,
	role: "user"
});
var textPart = (text) => ({
	text,
	type: "text"
});
var imagePart = (url) => ({
	image_url: { url },
	type: "image_url"
});
var isToolCall = (content) => {
	const isElementToolCallLike = (c) => typeof c === "object" && "type" in c && c.type === "function" && "id" in c && "function" in c && typeof c.function === "object";
	return isElementToolCallLike(content) || Array.isArray(content) && content.every((part) => isElementToolCallLike(part));
};
var assistant = (content) => {
	if (isToolCall(content)) return Array.isArray(content) ? {
		role: "assistant",
		tool_calls: content
	} : {
		role: "assistant",
		tool_calls: [content]
	};
	return {
		content,
		role: "assistant"
	};
};
var tool = (content, toolCall) => ({
	content,
	role: "tool",
	tool_call_id: toolCall.id
});
var message = /* @__PURE__ */ Object.freeze({
	__proto__: null,
	assistant,
	imagePart,
	isToolCall,
	messages,
	system,
	textPart,
	tool,
	user
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/validators/openai-compatible.ts
function extractStatusCode(error) {
	if (!error) return null;
	const anyError = error;
	const candidates = [
		anyError.cause?.status,
		anyError.cause?.statusCode,
		anyError.cause?.response?.status
	];
	for (const candidate of candidates) if (typeof candidate === "number") return candidate;
	return null;
}
function extractModelId(model) {
	if (!model) return "";
	if (typeof model === "string") return model;
	if (typeof model.id === "string") return model.id;
	return "";
}
function shouldSkipModelId(modelId) {
	return [
		"embed",
		"tts",
		"models/gemini-2.5-pro"
	].some((fragment) => modelId.includes(fragment));
}
async function resolveModels(config, provider, providerExtra) {
	if (providerExtra?.listModels) return providerExtra.listModels(config, provider);
	if (!isModelProvider(provider)) return listModels$1({
		baseURL: config.baseUrl,
		apiKey: config.apiKey
	});
	return listModels$1(provider.model());
}
async function pickValidationModel(config, provider, providerExtra) {
	try {
		return extractModelId((await resolveModels(config, provider, providerExtra)).find((model) => !shouldSkipModelId(extractModelId(model)))) || null;
	} catch {
		return null;
	}
}
function createOpenAICompatibleValidators(options) {
	const checks = options?.checks ?? [ProviderValidationCheck.Connectivity, ProviderValidationCheck.ModelList];
	const additionalHeaders = options?.additionalHeaders;
	const missingValidationModelReason = "No model available for validation. Configure a model manually and try again.";
	async function runChatCheck(config, provider, providerExtra) {
		const model = await pickValidationModel(config, provider, providerExtra);
		const normalizedModel = model ? options?.normalizeModelId?.(model) ?? model : model;
		if (!normalizedModel) {
			if (options?.allowValidationWithoutModel) return {
				connectivityOk: true,
				chatOk: true
			};
			return {
				connectivityOk: false,
				chatOk: false,
				errorMessage: missingValidationModelReason
			};
		}
		try {
			await generateText({
				apiKey: config.apiKey,
				baseURL: config.baseUrl,
				headers: additionalHeaders,
				model: normalizedModel,
				messages: message.messages(message.user("ping")),
				max_tokens: 1
			});
			return {
				connectivityOk: true,
				chatOk: true
			};
		} catch (e) {
			if (isNetworkError(e)) return {
				connectivityOk: false,
				chatOk: false,
				error: e,
				errorMessage: errorMessageFrom(e)
			};
			const status = extractStatusCode(e);
			return {
				connectivityOk: true,
				chatOk: status === 400 || Boolean(status && status >= 200 && status < 300),
				errorMessage: errorMessageFrom(e)
			};
		}
	}
	const chatCheckCacheKey = "openai-compatible:chat-check";
	const chatCheckMutexKey = "openai-compatible:chat-check:mutex";
	const getChatCheckResult = async (config, provider, providerExtra, contextOptions) => {
		const cache = contextOptions?.validationCache;
		const existing = cache?.get(chatCheckCacheKey);
		if (existing) return existing;
		if (!cache) return runChatCheck(config, provider, providerExtra);
		let mutex = cache.get(chatCheckMutexKey);
		if (!mutex) {
			mutex = new Mutex$1();
			cache.set(chatCheckMutexKey, mutex);
		}
		await mutex.acquire();
		try {
			const cached = cache.get(chatCheckCacheKey);
			if (cached) return cached;
			const sharedCheck = runChatCheck(config, provider, providerExtra);
			cache.set(chatCheckCacheKey, sharedCheck);
			return sharedCheck;
		} finally {
			mutex.release();
		}
	};
	const validatorConfig = {
		validateConfig: [],
		validateProvider: []
	};
	validatorConfig.validateConfig?.push(({ t }) => ({
		id: "openai-compatible:check-config",
		name: t("settings.pages.providers.catalog.edit.validators.openai-compatible.check-config.title"),
		validator: async (config) => {
			const errors = [];
			const apiKey = typeof config.apiKey === "string" ? config.apiKey.trim() : "";
			const baseUrl = config.baseUrl instanceof URL ? config.baseUrl?.toString() : typeof config.baseUrl === "string" ? config.baseUrl.trim() : "";
			if (!options?.skipApiKeyCheck && !apiKey) errors.push({ error: /* @__PURE__ */ new Error("API key is required.") });
			if (!baseUrl) errors.push({ error: /* @__PURE__ */ new Error("Base URL is required.") });
			if (baseUrl) try {
				if (!new URL(baseUrl).host) errors.push({ error: /* @__PURE__ */ new Error("Base URL is not absolute. Check your input.") });
			} catch {
				errors.push({ error: /* @__PURE__ */ new Error("Base URL is invalid. It must be an absolute URL.") });
			}
			return {
				errors,
				reason: errors.length > 0 ? errors.map((item) => item.error.message).join(", ") : "",
				reasonKey: "",
				valid: errors.length === 0
			};
		}
	}));
	if (checks.includes(ProviderValidationCheck.Connectivity)) validatorConfig.validateProvider?.push(({ t }) => ({
		id: "openai-compatible:check-connectivity",
		name: t("settings.pages.providers.catalog.edit.validators.openai-compatible.check-connectivity.title"),
		schedule: options?.schedule,
		validator: async (config) => {
			const errors = [];
			const baseUrl = String(config.baseUrl ?? "");
			const modelsUrl = baseUrl.endsWith("/") ? `${baseUrl}models` : `${baseUrl}/models`;
			const controller = new AbortController();
			const timeout = setTimeout(() => controller.abort(), 1e4);
			try {
				const response = await fetch(modelsUrl, {
					method: "GET",
					headers: {
						...config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {},
						...additionalHeaders
					},
					signal: controller.signal
				});
				if (response.status >= 500) {
					const errorMessage = `Server error: HTTP ${response.status}`;
					const reason = options?.connectivityFailureReason ? options.connectivityFailureReason({
						config,
						error: new Error(errorMessage),
						errorMessage
					}) : `Connectivity check failed: ${errorMessage}`;
					errors.push({ error: new Error(reason) });
				}
			} catch (e) {
				const errorMessage = errorMessageFrom(e) || "Unknown error.";
				const reason = options?.connectivityFailureReason ? options.connectivityFailureReason({
					config,
					error: e,
					errorMessage
				}) : `Connectivity check failed: ${errorMessage}`;
				errors.push({ error: new Error(reason) });
			} finally {
				clearTimeout(timeout);
			}
			return {
				errors,
				reason: errors.length > 0 ? errors.map((item) => item.error.message).join(", ") : "",
				reasonKey: "",
				valid: errors.length === 0
			};
		}
	}));
	if (checks.includes(ProviderValidationCheck.ChatCompletions)) validatorConfig.validateProvider?.push(({ t }) => ({
		id: "openai-compatible:check-chat-completions",
		name: t("settings.pages.providers.catalog.edit.validators.openai-compatible.check-supports-chat-completion.title"),
		schedule: options?.schedule,
		validator: async (config, provider, providerExtra, contextOptions) => {
			const errors = [];
			const result = await getChatCheckResult(config, provider, providerExtra, contextOptions);
			if (!result.chatOk) errors.push({ error: /* @__PURE__ */ new Error(`Chat completions check failed: ${result.errorMessage || "Unknown error."}`) });
			return {
				errors,
				reason: errors.length > 0 ? errors.map((item) => item.error.message).join(", ") : "",
				reasonKey: "",
				valid: errors.length === 0
			};
		}
	}));
	if (checks.includes(ProviderValidationCheck.ModelList)) validatorConfig.validateProvider?.push(({ t }) => ({
		id: "openai-compatible:check-model-list",
		name: t("settings.pages.providers.catalog.edit.validators.openai-compatible.check-supports-model-listing.title"),
		schedule: options?.schedule,
		validator: async (config, provider, providerExtra) => {
			const errors = [];
			try {
				const models = await resolveModels(config, provider, providerExtra);
				if (!models || models.length === 0) errors.push({ error: /* @__PURE__ */ new Error("Model list check failed: no models found") });
			} catch (e) {
				const errorMessage = errorMessageFrom(e) || "Unknown error.";
				const reason = options?.modelListFailureReason ? options.modelListFailureReason({
					config,
					error: e,
					errorMessage
				}) : `Model list check failed: ${errorMessage}`;
				errors.push({ error: new Error(reason) });
			}
			return {
				errors,
				reason: errors.length > 0 ? errors.map((item) => item.error.message).join(", ") : "",
				reasonKey: "",
				valid: errors.length === 0
			};
		}
	}));
	return validatorConfig;
}
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/validators/run.ts
function createConfigValidationSteps(configValidators) {
	return configValidators.map((validator) => ({
		id: validator.id,
		label: validator.name,
		status: "idle",
		reason: "",
		kind: "config"
	}));
}
function createProviderValidationSteps(providerValidators) {
	return providerValidators.map((validator) => ({
		id: validator.id,
		label: validator.name,
		status: "idle",
		reason: "",
		kind: "provider"
	}));
}
function getProviderValidationIntervalMs(options) {
	const validators = (options.definition.validators?.validateProvider || []).map((creator) => creator(options.contextOptions));
	const defaultIntervalMs = options.defaultIntervalMs ?? 15e3;
	const intervals = validators.filter((validator) => validator.schedule?.mode === "interval").map((validator) => validator.schedule?.intervalMs || defaultIntervalMs);
	if (intervals.length === 0) return;
	return Math.min(...intervals);
}
function getValidatorsOfProvider(options) {
	const { definition } = options;
	const configValidators = (definition.validators?.validateConfig || []).map((creator) => creator(options.contextOptions));
	const providerValidators = (definition.validators?.validateProvider || []).map((creator) => creator(options.contextOptions));
	const steps = [...createConfigValidationSteps(configValidators), ...createProviderValidationSteps(providerValidators)];
	const normalizedConfig = merge$2(options.schemaDefaults, options.config);
	const shouldValidate = (definition.validationRequiredWhen || ((_) => false))(normalizedConfig);
	return {
		steps,
		config: normalizedConfig,
		definition,
		configValidators,
		providerValidators,
		providerExtra: definition.extraMethods,
		shouldValidate
	};
}
async function validateProvider(plan, contextOptions, callbacks = {}) {
	const { configValidators, providerValidators, steps, config, definition, providerExtra } = plan;
	const runContext = {
		...contextOptions,
		validationCache: /* @__PURE__ */ new Map()
	};
	const { onValidatorError, onValidatorStart, onValidatorSuccess } = callbacks;
	const configIsValid = (await Promise.all(configValidators.map(async (validatorDefinition, index) => {
		const step = steps[index];
		step.status = "validating";
		step.reason = "";
		onValidatorStart?.({
			kind: "config",
			index,
			step
		});
		try {
			const result = await validatorDefinition.validator(config, runContext);
			step.status = result.valid ? "valid" : "invalid";
			step.reason = result.valid ? "" : result.reason;
			onValidatorSuccess?.({
				kind: "config",
				index,
				step,
				result
			});
			return result;
		} catch (error) {
			step.status = "invalid";
			step.reason = errorMessageFrom(error) ?? "Unknown error";
			onValidatorError?.({
				kind: "config",
				index,
				step,
				error
			});
			return {
				valid: false,
				reason: step.reason
			};
		}
	}))).every((result) => result.valid);
	const providerStepOffset = configValidators.length;
	if (!configIsValid) {
		for (let i = 0; i < providerValidators.length; i++) {
			const step = steps[providerStepOffset + i];
			step.status = "invalid";
			step.reason = "Fix configuration checks first.";
		}
		return steps;
	}
	let providerInstance;
	try {
		providerInstance = await definition.createProvider(config);
	} catch (error) {
		for (let i = 0; i < providerValidators.length; i++) {
			const step = steps[providerStepOffset + i];
			step.status = "invalid";
			step.reason = errorMessageFrom(error) ?? "Unknown error";
		}
		return steps;
	}
	await Promise.all(providerValidators.map(async (validatorDefinition, index) => {
		const step = steps[providerStepOffset + index];
		step.status = "validating";
		step.reason = "";
		onValidatorStart?.({
			kind: "provider",
			index,
			step
		});
		try {
			const result = await validatorDefinition.validator(config, providerInstance, providerExtra, runContext);
			step.status = result.valid ? "valid" : "invalid";
			step.reason = result.valid ? "" : result.reason;
			onValidatorSuccess?.({
				kind: "provider",
				index,
				step,
				result
			});
		} catch (error) {
			step.status = "invalid";
			step.reason = errorMessageFrom(error) ?? "Unknown error";
			onValidatorError?.({
				kind: "provider",
				index,
				step,
				error
			});
		}
	}));
	return steps;
}
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/openai/index.ts
var openAICompatibleConfigSchema$1 = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.openai.com/v1")
});
defineProvider({
	id: "openai",
	order: 5,
	name: "OpenAI",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.openai.title"),
	description: "OpenAI",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.openai.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:openai",
	createProviderConfig: ({ t }) => openAICompatibleConfigSchema$1.extend({
		apiKey: openAICompatibleConfigSchema$1.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: openAICompatibleConfigSchema$1.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createOpenAI(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/aihubmix/index.ts
var aihubmixConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://aihubmix.com/v1/")
});
defineProvider({
	id: "aihubmix",
	order: 1,
	name: "AIHubMix",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.aihubmix.title"),
	description: "AIHubMix",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.aihubmix.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:aihubmix",
	iconColor: "i-lobe-icons:aihubmix-color",
	createProviderConfig: ({ t }) => aihubmixConfigSchema.extend({
		apiKey: aihubmixConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: aihubmixConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return merge$1(createChatProvider({
			apiKey: config.apiKey,
			baseURL: config.baseUrl
		}), createEmbedProvider({
			apiKey: config.apiKey,
			baseURL: config.baseUrl
		}), createModelProvider({
			apiKey: config.apiKey,
			baseURL: config.baseUrl
		}));
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [ProviderValidationCheck.ModelList, ProviderValidationCheck.ChatCompletions] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/lm-studio/index.ts
var lmStudioConfigSchema = object({
	apiKey: string("API Key").optional(),
	baseUrl: string("Base URL").optional().default("http://localhost:1234/v1/")
});
defineProvider({
	id: "lm-studio",
	order: 3,
	name: "LM Studio",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.lm-studio.title"),
	description: "LM Studio",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.lm-studio.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:lmstudio",
	iconColor: "i-lobe-icons:lmstudio",
	createProviderConfig: ({ t }) => lmStudioConfigSchema.extend({
		apiKey: lmStudioConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: lmStudioConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return merge$1(createChatProvider({
			apiKey: config.apiKey,
			baseURL: config.baseUrl
		}), createEmbedProvider({
			apiKey: config.apiKey,
			baseURL: config.baseUrl
		}), createModelProvider({
			apiKey: config.apiKey,
			baseURL: config.baseUrl
		}));
	},
	validationRequiredWhen(config) {
		return !!config.baseUrl?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({
		checks: [
			ProviderValidationCheck.Connectivity,
			ProviderValidationCheck.ModelList,
			ProviderValidationCheck.ChatCompletions
		],
		skipApiKeyCheck: true,
		schedule: {
			mode: "interval",
			intervalMs: 15e3
		},
		connectivityFailureReason: ({ errorMessage }) => `Failed to reach LM Studio server, error: ${errorMessage} occurred.\n\nMake sure LM Studio is running and the local server is started. You can start the local server in LM Studio by going to the 'Local Server' tab and clicking 'Start Server'.\n\nIf the LM Studio instance is already running, this is likely a CORS (Cross-Origin Resource Sharing) issue. You need to enable CORS in LM Studio: go to 'Local Server' tab and check 'Enable CORS' option in the Server Settings.`,
		modelListFailureReason: ({ errorMessage }) => `Failed to reach LM Studio server, error: ${errorMessage} occurred.\n\nMake sure LM Studio is running and the local server is started. You can start the local server in LM Studio by going to the 'Local Server' tab and clicking 'Start Server'.`
	}) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/azure-openai/index.ts
var AZURE_OPENAI_PROVIDER_ID = "azure-openai";
var DEFAULT_COMPLETIONS_API_VERSION = "2024-04-01-preview";
var DEFAULT_AZURE_BASE_URL = "https://YOUR_RESOURCE_NAME.cognitiveservices.azure.com/openai/";
var FALLBACK_AZURE_ORIGIN = "https://YOUR_RESOURCE_NAME.cognitiveservices.azure.com";
var DEFAULT_AZURE_OPENAI_COMPATIBLE_BASE_URL = `${FALLBACK_AZURE_ORIGIN}/openai/v1`;
var DEPLOYMENT_CHAT_COMPLETIONS_PATH_REGEX = /\/openai\/deployments\/[^/]+\/chat\/completions\/?$/i;
var OPENAI_PATH_REGEX = /^\/openai\/?$/i;
var DEPLOYMENT_MATCH_REGEX = /\/openai\/deployments\/([^/]+)\/chat\/completions\/?$/i;
var CHAT_COMPLETIONS_PATH_REGEX = /\/chat\/completions\/?$/i;
var TRAILING_SLASH_REGEX = /\/$/;
var azureOpenAIConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default(DEFAULT_AZURE_BASE_URL),
	completionsApiVersion: string("Completions API Version").optional().default(DEFAULT_COMPLETIONS_API_VERSION)
});
function resolveProviderBaseUrl(input) {
	const trimmed = input.trim();
	if (!trimmed) return DEFAULT_AZURE_OPENAI_COMPATIBLE_BASE_URL;
	try {
		const parsed = new URL(trimmed);
		if (DEPLOYMENT_CHAT_COMPLETIONS_PATH_REGEX.test(parsed.pathname) || OPENAI_PATH_REGEX.test(parsed.pathname)) return `${parsed.origin}/openai/v1`;
	} catch {}
	return trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed;
}
function parseAzureEndpointHints(baseUrl) {
	const raw = (baseUrl || "").trim();
	if (!raw) return { origin: FALLBACK_AZURE_ORIGIN };
	try {
		const parsed = new URL(raw);
		const apiVersionFromUrl = parsed.searchParams.get("api-version")?.trim();
		const deploymentMatch = parsed.pathname.match(DEPLOYMENT_MATCH_REGEX);
		if (deploymentMatch?.[1]) return {
			origin: parsed.origin,
			completionsUrl: `${parsed.origin}${parsed.pathname}${parsed.search}`,
			completionsDeployment: decodeURIComponent(deploymentMatch[1]),
			apiVersionFromUrl
		};
		return {
			origin: parsed.origin,
			apiVersionFromUrl
		};
	} catch {
		return { origin: FALLBACK_AZURE_ORIGIN };
	}
}
function resolveCompletionsApiVersion(config, hints) {
	return (hints.apiVersionFromUrl || config.completionsApiVersion || DEFAULT_COMPLETIONS_API_VERSION).trim();
}
function resolveConfiguredDeployments(config) {
	const endpointHints = parseAzureEndpointHints(config.baseUrl);
	return endpointHints.completionsDeployment ? [endpointHints.completionsDeployment] : [];
}
function mapChatBodyToCompletions(body) {
	const mappedBody = {
		...body,
		messages: body?.messages,
		max_completion_tokens: body?.max_completion_tokens ?? body?.max_output_tokens ?? body?.max_tokens
	};
	delete mappedBody.input;
	delete mappedBody.max_output_tokens;
	return mappedBody;
}
function createAzureOpenAIFetch(config) {
	const endpointHints = parseAzureEndpointHints(config.baseUrl);
	const completionsApiVersion = resolveCompletionsApiVersion(config, endpointHints);
	const apiKey = (config.apiKey || "").trim();
	return async (input, init) => {
		const request = new Request(input, init);
		const url = new URL(request.url);
		if (!(request.method.toUpperCase() === "POST" && CHAT_COMPLETIONS_PATH_REGEX.test(url.pathname))) return fetch(request);
		const requestBody = await request.clone().json().catch(() => null);
		if (!requestBody) return fetch(request);
		const deployment = endpointHints.completionsDeployment || (typeof requestBody?.model === "string" ? requestBody.model.trim() : "");
		if (!deployment) return fetch(request);
		const completionsUrl = endpointHints.completionsUrl ? new URL(endpointHints.completionsUrl) : new URL(`${endpointHints.origin}/openai/deployments/${encodeURIComponent(deployment)}/chat/completions`);
		if (!completionsUrl.searchParams.get("api-version")) completionsUrl.searchParams.set("api-version", completionsApiVersion);
		const headers = new Headers(request.headers);
		headers.set("api-key", apiKey);
		headers.set("content-type", "application/json");
		const mappedBody = mapChatBodyToCompletions(requestBody);
		return fetch(completionsUrl.toString(), {
			method: "POST",
			headers,
			body: JSON.stringify(mappedBody),
			signal: request.signal
		});
	};
}
defineProvider({
	id: "azure-openai",
	order: 2,
	name: "Azure OpenAI",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.azure-openai.title"),
	description: "Azure OpenAI API",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.azure-openai.description"),
	tasks: ["chat"],
	icon: "i-simple-icons:microsoftazure",
	extraMethods: { listModels: async (config, _provider) => {
		return resolveConfiguredDeployments(config).map((model) => ({
			id: model,
			name: model,
			provider: AZURE_OPENAI_PROVIDER_ID,
			description: "Azure deployment"
		}));
	} },
	createProviderConfig: ({ t }) => azureOpenAIConfigSchema.extend({
		apiKey: azureOpenAIConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: azureOpenAIConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: "Azure endpoint or full Chat Completions URL. Full URL is recommended.",
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		}),
		completionsApiVersion: azureOpenAIConfigSchema.shape.completionsApiVersion.meta({
			labelLocalized: "Completions API Version",
			descriptionLocalized: "Used for Azure Chat Completions API requests.",
			placeholderLocalized: "2024-04-01-preview",
			section: "advanced"
		})
	}),
	createProvider(config) {
		const normalizedBaseUrl = resolveProviderBaseUrl(config.baseUrl || DEFAULT_AZURE_BASE_URL);
		const provider = createOpenAI(config.apiKey || "", normalizedBaseUrl);
		const fetch = createAzureOpenAIFetch(config);
		return {
			...provider,
			model: (...args) => ({
				...provider.model(...args),
				fetch
			}),
			chat: (...args) => ({
				...provider.chat(...args),
				fetch
			}),
			embed: (...args) => ({
				...provider.embed(...args),
				fetch
			}),
			image: (...args) => ({
				...provider.image(...args),
				fetch
			}),
			speech: (...args) => ({
				...provider.speech(...args),
				fetch
			}),
			transcription: (...args) => ({
				...provider.transcription(...args),
				fetch
			})
		};
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: {
		validateConfig: [({ t }) => ({
			id: "azure-openai:check-config",
			name: t("settings.pages.providers.catalog.edit.validators.openai-compatible.check-config.title"),
			validator: async (config) => {
				const errors = [];
				const apiKey = typeof config.apiKey === "string" ? config.apiKey.trim() : "";
				const baseUrl = typeof config.baseUrl === "string" ? config.baseUrl.trim() : "";
				if (!apiKey) errors.push({ error: /* @__PURE__ */ new Error("API key is required.") });
				if (!baseUrl) errors.push({ error: /* @__PURE__ */ new Error("Base URL is required.") });
				else try {
					if (!new URL(baseUrl).host) errors.push({ error: /* @__PURE__ */ new Error("Base URL is not absolute. Check your input.") });
				} catch {
					errors.push({ error: /* @__PURE__ */ new Error("Base URL is invalid. It must be an absolute URL.") });
				}
				return {
					errors,
					reason: errors.length > 0 ? errors.map((item) => item.error.message).join(", ") : "",
					reasonKey: "",
					valid: errors.length === 0
				};
			}
		})],
		validateProvider: [({ t }) => ({
			id: "azure-openai:check-completions-connectivity",
			name: t("settings.pages.providers.catalog.edit.validators.openai-compatible.check-connectivity.title"),
			validator: async (config) => {
				const errors = [];
				const apiKey = typeof config.apiKey === "string" ? config.apiKey.trim() : "";
				const baseUrlRaw = typeof config.baseUrl === "string" ? config.baseUrl.trim() : "";
				const endpointHints = parseAzureEndpointHints(baseUrlRaw);
				const completionsApiVersion = resolveCompletionsApiVersion(config, endpointHints);
				const deployment = endpointHints.completionsDeployment || "";
				if (!apiKey || !baseUrlRaw) return {
					errors: [{ error: /* @__PURE__ */ new Error("API key and Base URL are required.") }],
					reason: "API key and Base URL are required.",
					reasonKey: "",
					valid: false
				};
				try {
					if (!deployment) {
						const normalizedBaseUrl = resolveProviderBaseUrl(baseUrlRaw);
						const modelsUrl = new URL(`${normalizedBaseUrl.replace(TRAILING_SLASH_REGEX, "")}/models`);
						const response = await fetch(modelsUrl.toString(), {
							method: "GET",
							headers: { "api-key": apiKey }
						});
						if (response.status === 401 || response.status === 403) {
							const responseText = await response.text();
							errors.push({ error: /* @__PURE__ */ new Error(`Authentication failed (${response.status}). Check API key / endpoint. Response: ${responseText || "empty"}`) });
						} else if (response.status >= 500) {
							const responseText = await response.text();
							errors.push({ error: /* @__PURE__ */ new Error(`Server error (${response.status}). Response: ${responseText || "empty"}`) });
						}
					} else {
						const completionsUrl = endpointHints.completionsUrl ? new URL(endpointHints.completionsUrl) : new URL(`${endpointHints.origin}/openai/deployments/${encodeURIComponent(deployment)}/chat/completions`);
						if (!completionsUrl.searchParams.get("api-version")) completionsUrl.searchParams.set("api-version", completionsApiVersion);
						const response = await fetch(completionsUrl.toString(), {
							method: "POST",
							headers: {
								"api-key": apiKey,
								"content-type": "application/json"
							},
							body: JSON.stringify({
								model: deployment,
								messages: [{
									role: "user",
									content: "ping"
								}],
								max_tokens: 1
							})
						});
						if (response.status >= 400) {
							const responseText = await response.text();
							if (response.status === 400) return {
								errors,
								reason: "",
								reasonKey: "",
								valid: true
							};
							if (response.status === 401 || response.status === 403) errors.push({ error: /* @__PURE__ */ new Error(`Authentication failed (${response.status}). Check API key / endpoint. Response: ${responseText || "empty"}`) });
							else if (response.status === 404) errors.push({ error: /* @__PURE__ */ new Error(`Deployment or endpoint not found (${response.status}). Check Base URL and API version. Response: ${responseText || "empty"}`) });
							else if (response.status >= 500) errors.push({ error: /* @__PURE__ */ new Error(`Server error (${response.status}). Response: ${responseText || "empty"}`) });
							else errors.push({ error: /* @__PURE__ */ new Error(`Completions connectivity check returned ${response.status}. Response: ${responseText || "empty"}`) });
						}
					}
				} catch (error) {
					errors.push({ error: /* @__PURE__ */ new Error(`Connectivity check failed: ${errorMessageFrom(error) || "Unknown error."}`) });
				}
				return {
					errors,
					reason: errors.length > 0 ? errors.map((item) => item.error.message).join(", ") : "",
					reasonKey: "",
					valid: errors.length === 0
				};
			}
		})]
	}
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/openai-compatible/index.ts
var openAICompatibleConfigSchema = object({
	apiKey: string("API Key").optional(),
	baseUrl: string("Base URL").optional().default("https://api.openai.com/v1")
});
defineProvider({
	id: "openai-compatible",
	order: 4,
	name: "OpenAI Compatible",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.openai-compatible.title"),
	description: "OpenAI-compatible chat APIs with API key authentication.",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.openai-compatible.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:openai",
	createProviderConfig: ({ t }) => openAICompatibleConfigSchema.extend({
		apiKey: openAICompatibleConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: openAICompatibleConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createOpenAI(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/ark-shared.ts
var arkProviderConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL")
});
function stripModelPrefix(modelId, modelPrefix) {
	return modelId.startsWith(modelPrefix) ? modelId.slice(modelPrefix.length) : modelId;
}
function createArkChatProviderDefinition(options) {
	const { id, order, name, nameKey, description, descriptionKey, modelPrefix, defaultBaseUrl, icon, iconColor, models } = options;
	return defineProvider({
		id,
		order,
		name,
		nameLocalize: ({ t }) => t(nameKey),
		description,
		descriptionLocalize: ({ t }) => t(descriptionKey),
		tasks: ["chat"],
		icon,
		iconColor,
		createProviderConfig: ({ t }) => arkProviderConfigSchema.extend({
			apiKey: arkProviderConfigSchema.shape.apiKey.meta({
				labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
				descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
				placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
				type: "password"
			}),
			baseUrl: arkProviderConfigSchema.shape.baseUrl.default(defaultBaseUrl).meta({
				labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
				descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
				placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
			})
		}),
		createProvider(config) {
			const provider = createOpenAI(config.apiKey ?? "", config.baseUrl ?? defaultBaseUrl);
			const originalChat = provider.chat.bind(provider);
			return {
				...provider,
				chat(model) {
					return originalChat(stripModelPrefix(model, modelPrefix));
				}
			};
		},
		extraMethods: { listModels: async () => models.map((model) => {
			const modelInfo = {
				id: `${modelPrefix}${model.id}`,
				name: model.id,
				provider: id
			};
			if (model.contextLength !== void 0) modelInfo.contextLength = model.contextLength;
			return modelInfo;
		}) },
		validationRequiredWhen(config) {
			return !!config.apiKey?.trim();
		},
		validators: { ...createOpenAICompatibleValidators({
			checks: [
				ProviderValidationCheck.Connectivity,
				ProviderValidationCheck.ModelList,
				ProviderValidationCheck.ChatCompletions
			],
			normalizeModelId: (modelId) => stripModelPrefix(modelId, modelPrefix)
		}) }
	});
}
createArkChatProviderDefinition({
	id: "volcengine-coding-plan",
	order: 7,
	name: "Volcengine Coding Plan",
	nameKey: "settings.pages.providers.provider.volcengine-coding-plan.title",
	description: "Volcengine Coding Plan",
	descriptionKey: "settings.pages.providers.provider.volcengine-coding-plan.description",
	modelPrefix: "volcengine-coding-plan/",
	defaultBaseUrl: "https://ark.cn-beijing.volces.com/api/coding/v3",
	icon: "i-lobe-icons:volcengine",
	iconColor: "i-lobe-icons:volcengine",
	models: [
		{
			id: "doubao-seed-2.0-code",
			contextLength: 256e3
		},
		{
			id: "doubao-seed-2.0-pro",
			contextLength: 256e3
		},
		{
			id: "doubao-seed-2.0-lite",
			contextLength: 256e3
		},
		{
			id: "doubao-seed-code",
			contextLength: 256e3
		},
		{
			id: "minimax-m2.5",
			contextLength: 2e5
		},
		{
			id: "glm-4.7",
			contextLength: 2e5
		},
		{
			id: "deepseek-v3.2",
			contextLength: 128e3
		},
		{
			id: "kimi-k2.5",
			contextLength: 256e3
		}
	]
});
createArkChatProviderDefinition({
	id: "byteplus",
	order: 8,
	name: "BytePlus",
	nameKey: "settings.pages.providers.provider.byteplus.title",
	description: "BytePlus",
	descriptionKey: "settings.pages.providers.provider.byteplus.description",
	modelPrefix: "byteplus/",
	defaultBaseUrl: "https://ark.ap-southeast.bytepluses.com/api/v3",
	icon: "i-lobe-icons:bytedance",
	iconColor: "i-lobe-icons:bytedance-color",
	models: [
		{
			id: "seed-2-0-pro-260328",
			contextLength: 256e3
		},
		{
			id: "seed-2-0-lite-260228",
			contextLength: 256e3
		},
		{
			id: "seed-2-0-mini-260215",
			contextLength: 256e3
		},
		{
			id: "kimi-k2-5-260127",
			contextLength: 256e3
		},
		{
			id: "glm-4-7-251222",
			contextLength: 2e5
		}
	]
});
createArkChatProviderDefinition({
	id: "byteplus-coding-plan",
	order: 9,
	name: "BytePlus Coding Plan",
	nameKey: "settings.pages.providers.provider.byteplus-coding-plan.title",
	description: "BytePlus Coding Plan",
	descriptionKey: "settings.pages.providers.provider.byteplus-coding-plan.description",
	modelPrefix: "byteplus-coding-plan/",
	defaultBaseUrl: "https://ark.ap-southeast.bytepluses.com/api/coding/v3",
	icon: "i-lobe-icons:bytedance",
	iconColor: "i-lobe-icons:bytedance-color",
	models: [
		{ id: "dola-seed-2.0-pro" },
		{ id: "dola-seed-2.0-lite" },
		{ id: "bytedance-seed-code" },
		{ id: "glm-4.7" },
		{ id: "kimi-k2.5" },
		{ id: "gpt-oss-120b" }
	]
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/n1n/index.ts
var n1nConfigSchema = object({
	apiKey: string("API Key").optional(),
	baseUrl: string("Base URL").optional().default("https://api.n1n.ai/v1")
});
defineProvider({
	id: "n1n",
	order: 9,
	name: "n1n",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.n1n.title"),
	description: "n1n.ai - High-performance AI API provider.",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.n1n.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:openai",
	createProviderConfig: ({ t }) => n1nConfigSchema.extend({
		apiKey: n1nConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: n1nConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createOpenAI(config.apiKey || "", config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/openrouter-ai/index.ts
var OPENROUTER_ATTRIBUTION_HEADERS = {
	"HTTP-Referer": "https://airi.moeru.ai/",
	"X-OpenRouter-Title": "Project AIRI"
};
var openRouterConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://openrouter.ai/api/v1/")
});
defineProvider({
	id: "openrouter-ai",
	order: 0,
	name: "OpenRouter",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.openrouter.title"),
	description: "openrouter.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.openrouter.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:openrouter",
	createProviderConfig: ({ t }) => openRouterConfigSchema.extend({
		apiKey: openRouterConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: openRouterConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		const base = createOpenRouter(config.apiKey, config.baseUrl);
		return {
			...base,
			chat: (model) => ({
				...base.chat(model),
				fetch: (input, init) => {
					const headers = new Headers(init?.headers);
					for (const [k, v] of Object.entries(OPENROUTER_ATTRIBUTION_HEADERS)) headers.set(k, v);
					return globalThis.fetch(input, {
						...init,
						headers
					});
				}
			})
		};
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({
		checks: [
			ProviderValidationCheck.Connectivity,
			ProviderValidationCheck.ModelList,
			ProviderValidationCheck.ChatCompletions
		],
		additionalHeaders: OPENROUTER_ATTRIBUTION_HEADERS
	}) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/nvidia/index.ts
var nvidiaConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://integrate.api.nvidia.com/v1/")
});
defineProvider({
	id: "nvidia",
	name: "NVIDIA NIM",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.nvidia.title"),
	description: "build.nvidia.com",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.nvidia.description"),
	tasks: ["chat"],
	icon: "i-simple-icons:nvidia",
	isAvailableBy: isStageTamagotchi,
	createProviderConfig: ({ t }) => nvidiaConfigSchema.extend({
		apiKey: nvidiaConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: nvidiaConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createOpenAI(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/groq/index.ts
var groqConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.groq.com/openai/v1/")
});
defineProvider({
	id: "groq",
	name: "Groq",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.groq.title"),
	description: "groq.com",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.groq.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:groq",
	createProviderConfig: ({ t }) => groqConfigSchema.extend({
		apiKey: groqConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: groqConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createOpenAI(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [ProviderValidationCheck.ModelList, ProviderValidationCheck.ChatCompletions] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/anthropic/index.ts
var anthropicConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.anthropic.com/v1/")
});
function createAnthropic(apiKey, baseURL = "https://api.anthropic.com/v1/") {
	const anthropicFetch = async (input, init) => {
		init.headers ??= {};
		if (Array.isArray(init.headers)) init.headers.push(["anthropic-dangerous-direct-browser-access", "true"]);
		else if (init.headers instanceof Headers) init.headers.append("anthropic-dangerous-direct-browser-access", "true");
		else init.headers["anthropic-dangerous-direct-browser-access"] = "true";
		return fetch(input, init);
	};
	return merge$1(createChatProvider({
		apiKey,
		fetch: anthropicFetch,
		baseURL
	}), createModelProvider({
		apiKey,
		fetch: anthropicFetch,
		baseURL
	}));
}
defineProvider({
	id: "anthropic",
	order: 6,
	name: "Anthropic",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.anthropic.title"),
	description: "anthropic.com",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.anthropic.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:claude",
	iconColor: "i-lobe-icons:claude-color",
	createProviderConfig: ({ t }) => anthropicConfigSchema.extend({
		apiKey: anthropicConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: anthropicConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createAnthropic(config.apiKey, config.baseUrl);
	},
	extraMethods: { listModels: async () => [
		{
			id: "claude-haiku-4-5-20251001",
			name: "Claude Haiku 4.5",
			provider: "anthropic",
			description: "Anthropic fastest model with near-frontier intelligence"
		},
		{
			id: "claude-sonnet-4-5-20250929",
			name: "Claude Sonnet 4.5",
			provider: "anthropic",
			description: "Anthropic smartest model for complex agents and coding"
		},
		{
			id: "claude-opus-4-1-20250805",
			name: "Claude Opus 4.1",
			provider: "anthropic",
			description: "Exceptional model for specialized reasoning tasks"
		}
	] },
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({
		checks: [ProviderValidationCheck.Connectivity, ProviderValidationCheck.ChatCompletions],
		additionalHeaders: { "anthropic-dangerous-direct-browser-access": "true" }
	}) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/google-generative-ai/index.ts
var googleGenerativeConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://generativelanguage.googleapis.com/v1beta/openai/")
});
defineProvider({
	id: "google-generative-ai",
	order: 8,
	name: "Google Gemini",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.google-generative-ai.title"),
	description: "ai.google.dev",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.google-generative-ai.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:gemini",
	iconColor: "i-lobe-icons:gemini-color",
	createProviderConfig: ({ t }) => googleGenerativeConfigSchema.extend({
		apiKey: googleGenerativeConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: googleGenerativeConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createGoogleGenerativeAI(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/deepseek/index.ts
var deepSeekConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.deepseek.com/")
});
defineProvider({
	id: "deepseek",
	order: 4,
	name: "DeepSeek",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.deepseek.title"),
	description: "deepseek.com",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.deepseek.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:deepseek",
	iconColor: "i-lobe-icons:deepseek-color",
	createProviderConfig: ({ t }) => deepSeekConfigSchema.extend({
		apiKey: deepSeekConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: deepSeekConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createDeepSeek(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/302-ai/index.ts
var ai302ConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.302.ai/v1/")
});
defineProvider({
	id: "302-ai",
	order: 7,
	name: "302.AI",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.302-ai.title"),
	description: "302.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.302-ai.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:ai302",
	iconColor: "i-lobe-icons:ai302-color",
	createProviderConfig: ({ t }) => ai302ConfigSchema.extend({
		apiKey: ai302ConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: ai302ConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return merge$1(createChatProvider({
			apiKey: config.apiKey,
			baseURL: config.baseUrl
		}), createEmbedProvider({
			apiKey: config.apiKey,
			baseURL: config.baseUrl
		}), createModelProvider({
			apiKey: config.apiKey,
			baseURL: config.baseUrl
		}));
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [ProviderValidationCheck.ModelList, ProviderValidationCheck.ChatCompletions] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/cerebras-ai/index.ts
var cerebrasConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.cerebras.ai/v1/")
});
defineProvider({
	id: "cerebras-ai",
	name: "Cerebras",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.cerebras.title"),
	description: "cerebras.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.cerebras.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:cerebras",
	iconColor: "i-lobe-icons:cerebras-color",
	createProviderConfig: ({ t }) => cerebrasConfigSchema.extend({
		apiKey: cerebrasConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: cerebrasConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createCerebras(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/together-ai/index.ts
var togetherConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.together.xyz/v1/")
});
defineProvider({
	id: "together-ai",
	name: "Together.ai",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.together.title"),
	description: "together.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.together.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:together",
	iconColor: "i-lobe-icons:together-color",
	createProviderConfig: ({ t }) => togetherConfigSchema.extend({
		apiKey: togetherConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: togetherConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createTogetherAI(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/xai/index.ts
var xaiConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.x.ai/v1/")
});
defineProvider({
	id: "xai",
	name: "xAI",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.xai.title"),
	description: "x.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.xai.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:xai",
	createProviderConfig: ({ t }) => xaiConfigSchema.extend({
		apiKey: xaiConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: xaiConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createXai(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/zai/index.ts
var zaiConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.z.ai/api/paas/v4")
});
defineProvider({
	id: "zai",
	name: "Z.ai",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.zai.title"),
	description: "z.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.zai.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:zai",
	createProviderConfig: ({ t }) => zaiConfigSchema.extend({
		apiKey: zaiConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: zaiConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createZai(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/novita-ai/index.ts
var novitaConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.novita.ai/openai/")
});
defineProvider({
	id: "novita-ai",
	name: "Novita",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.novita.title"),
	description: "novita.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.novita.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:novita",
	iconColor: "i-lobe-icons:novita-color",
	createProviderConfig: ({ t }) => novitaConfigSchema.extend({
		apiKey: novitaConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: novitaConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createNovita(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/fireworks-ai/index.ts
var fireworksConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.fireworks.ai/inference/v1/")
});
defineProvider({
	id: "fireworks-ai",
	name: "Fireworks.ai",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.fireworks.title"),
	description: "fireworks.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.fireworks.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:fireworks",
	iconColor: "i-lobe-icons:fireworks-color",
	createProviderConfig: ({ t }) => fireworksConfigSchema.extend({
		apiKey: fireworksConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: fireworksConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createFireworks(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/featherless-ai/index.ts
var featherlessConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.featherless.ai/v1/")
});
defineProvider({
	id: "featherless-ai",
	name: "Featherless.ai",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.featherless.title"),
	description: "featherless.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.featherless.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:featherless-color",
	createProviderConfig: ({ t }) => featherlessConfigSchema.extend({
		apiKey: featherlessConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: featherlessConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createOpenAI(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/comet-api/index.ts
var cometApiConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.cometapi.com/v1/")
});
defineProvider({
	id: "comet-api",
	name: "CometAPI",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.comet-api.title"),
	description: "cometapi.com",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.comet-api.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:cometapi",
	iconColor: "i-lobe-icons:cometapi-color",
	createProviderConfig: ({ t }) => cometApiConfigSchema.extend({
		apiKey: cometApiConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: cometApiConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return merge$1(createChatProvider({
			apiKey: config.apiKey,
			baseURL: config.baseUrl
		}), createModelProvider({
			apiKey: config.apiKey,
			baseURL: config.baseUrl
		}));
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [ProviderValidationCheck.ModelList, ProviderValidationCheck.ChatCompletions] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/perplexity-ai/index.ts
var perplexityConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.perplexity.ai/")
});
defineProvider({
	id: "perplexity-ai",
	name: "Perplexity",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.perplexity.title"),
	description: "perplexity.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.perplexity.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:perplexity",
	iconColor: "i-lobe-icons:perplexity-color",
	createProviderConfig: ({ t }) => perplexityConfigSchema.extend({
		apiKey: perplexityConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: perplexityConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createPerplexity(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	extraMethods: { async listModels() {
		return [
			{
				id: "sonar",
				name: "Sonar",
				provider: "perplexity-ai",
				description: "Lightweight, cost-effective search model with grounding.",
				contextLength: 127072
			},
			{
				id: "sonar-pro",
				name: "Sonar Pro",
				provider: "perplexity-ai",
				description: "Advanced search offering with grounding, supporting complex queries and follow-ups.",
				contextLength: 2e5
			},
			{
				id: "sonar-reasoning-pro",
				name: "Sonar Reasoning Pro",
				provider: "perplexity-ai",
				description: "Precise reasoning offering with Chain of Thought (CoT).",
				contextLength: 127072
			},
			{
				id: "sonar-deep-research",
				name: "Sonar Deep Research",
				provider: "perplexity-ai",
				description: "Expert-level research model conducting exhaustive searches and generating comprehensive reports.",
				contextLength: 2e5
			}
		];
	} },
	validators: { ...createOpenAICompatibleValidators({ checks: [ProviderValidationCheck.Connectivity, ProviderValidationCheck.ChatCompletions] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/minimax/index.ts
var minimaxCnConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.minimaxi.com/v1/")
});
var minimaxGlobalConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.minimax.io/v1/")
});
var minimaxModels = [
	{
		id: "MiniMax-M2.7",
		name: "MiniMax M2.7",
		provider: "minimax",
		description: "Latest flagship model with enhanced reasoning and coding"
	},
	{
		id: "MiniMax-M2.7-highspeed",
		name: "MiniMax M2.7 Highspeed",
		provider: "minimax",
		description: "High-speed version of M2.7 for low-latency scenarios"
	},
	{
		id: "MiniMax-M2.5",
		name: "MiniMax M2.5",
		provider: "minimax",
		description: "Top performance and cost-effectiveness for complex tasks"
	},
	{
		id: "MiniMax-M2.5-highspeed",
		name: "MiniMax M2.5 Highspeed",
		provider: "minimax",
		description: "M2.5 high-speed version with same quality"
	},
	{
		id: "MiniMax-M2.1",
		name: "MiniMax M2.1",
		provider: "minimax",
		description: "Strong multilingual programming capabilities"
	},
	{
		id: "MiniMax-M2.1-highspeed",
		name: "MiniMax M2.1 Highspeed",
		provider: "minimax",
		description: "M2.1 high-speed version with same quality"
	},
	{
		id: "M2-her",
		name: "MiniMax M2-her",
		provider: "minimax",
		description: "Specialized for roleplay and multi-turn dialogue"
	},
	{
		id: "MiniMax-M2",
		name: "MiniMax M2",
		provider: "minimax",
		description: "Designed for efficient coding and agent workflows"
	}
];
defineProvider({
	id: "minimax",
	name: "MiniMax",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.minimax.title"),
	description: "minimaxi.com",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.minimax.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:minimax",
	iconColor: "i-lobe-icons:minimax-color",
	createProviderConfig: ({ t }) => minimaxCnConfigSchema.extend({
		apiKey: minimaxCnConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: minimaxCnConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createMinimaxCn(config.apiKey, config.baseUrl);
	},
	extraMethods: { listModels: async () => minimaxModels },
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [ProviderValidationCheck.Connectivity, ProviderValidationCheck.ChatCompletions] }) }
});
defineProvider({
	id: "minimax-global",
	name: "MiniMax Global",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.minimax-global.title"),
	description: "minimax.io",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.minimax-global.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:minimax",
	iconColor: "i-lobe-icons:minimax-color",
	createProviderConfig: ({ t }) => minimaxGlobalConfigSchema.extend({
		apiKey: minimaxGlobalConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: minimaxGlobalConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createMinimax(config.apiKey, config.baseUrl);
	},
	extraMethods: { listModels: async () => minimaxModels.map((m) => ({
		...m,
		provider: "minimax-global"
	})) },
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [ProviderValidationCheck.Connectivity, ProviderValidationCheck.ChatCompletions] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/mistral-ai/index.ts
var mistralConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.mistral.ai/v1/")
});
defineProvider({
	id: "mistral-ai",
	name: "Mistral",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.mistral.title"),
	description: "mistral.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.mistral.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:mistral",
	iconColor: "i-lobe-icons:mistral-color",
	createProviderConfig: ({ t }) => mistralConfigSchema.extend({
		apiKey: mistralConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: mistralConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createMistral(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/moonshot-ai/index.ts
var moonshotConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.moonshot.ai/v1/")
});
defineProvider({
	id: "moonshot-ai",
	name: "Moonshot AI",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.moonshot.title"),
	description: "moonshot.ai",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.moonshot.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:moonshot",
	createProviderConfig: ({ t }) => moonshotConfigSchema.extend({
		apiKey: moonshotConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: moonshotConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createMoonshotai(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/modelscope/index.ts
var modelscopeConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api-inference.modelscope.cn/v1/")
});
defineProvider({
	id: "modelscope",
	name: "ModelScope",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.modelscope.title"),
	description: "modelscope",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.modelscope.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:modelscope",
	iconColor: "i-lobe-icons:modelscope-color",
	createProviderConfig: ({ t }) => modelscopeConfigSchema.extend({
		apiKey: modelscopeConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: modelscopeConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createOpenAI(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/ollama/index.ts
var ollamaConfigSchema = object({
	baseUrl: string().default("http://localhost:11434/v1/"),
	thinkingMode: _enum([
		"auto",
		"disable",
		"enable",
		"low",
		"medium",
		"high"
	]).default("auto"),
	headers: record(string(), string()).optional()
});
function isGptOssModel(model) {
	return model.toLowerCase().includes("gpt-oss");
}
function normalizeOllamaThinkingMode(value) {
	switch (value) {
		case "auto":
		case "disable":
		case "enable":
		case "high":
		case "low":
		case "medium": return value;
		default: return "auto";
	}
}
function resolveOllamaThink(model, modeRaw) {
	const mode = normalizeOllamaThinkingMode(modeRaw);
	const isGptOss = isGptOssModel(model);
	switch (mode) {
		case "auto": return;
		case "disable": return isGptOss ? "low" : false;
		case "enable": return isGptOss ? "medium" : true;
		case "low":
		case "medium":
		case "high": return mode;
		default: return;
	}
}
defineProvider({
	id: "ollama",
	order: 2,
	name: "Ollama",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.ollama.title"),
	description: "Local Ollama server for fast model iteration.",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.ollama.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:ollama",
	createProviderConfig: ({ t }) => ollamaConfigSchema.extend({
		baseUrl: ollamaConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		}),
		thinkingMode: ollamaConfigSchema.shape.thinkingMode.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.description"),
			section: "advanced",
			type: "select",
			options: [
				{
					label: t("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.auto"),
					value: "auto"
				},
				{
					label: t("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.disable"),
					value: "disable"
				},
				{
					label: t("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.enable"),
					value: "enable"
				},
				{
					label: t("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.low"),
					value: "low"
				},
				{
					label: t("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.medium"),
					value: "medium"
				},
				{
					label: t("settings.pages.providers.catalog.edit.config.common.fields.field.thinking-mode.options.high"),
					value: "high"
				}
			]
		}),
		headers: ollamaConfigSchema.shape.headers.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.headers.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.headers.description"),
			section: "advanced",
			type: "key-values"
		})
	}),
	createProvider(config) {
		const baseProvider = createOllama("", config.baseUrl);
		return {
			...baseProvider,
			chat(model) {
				const chatOptions = baseProvider.chat(model);
				const think = resolveOllamaThink(model, config.thinkingMode);
				if (think === void 0) return chatOptions;
				return {
					...chatOptions,
					think
				};
			}
		};
	},
	validationRequiredWhen: () => true,
	validators: {
		validateConfig: [({ t }) => ({
			id: "ollama:check-config",
			name: t("settings.pages.providers.catalog.edit.validators.openai-compatible.check-config.title"),
			validator: async (config) => {
				const errors = [];
				const baseUrl = typeof config.baseUrl === "string" ? config.baseUrl.trim() : "";
				if (!baseUrl) errors.push({ error: /* @__PURE__ */ new Error("Base URL is required.") });
				if (baseUrl) try {
					if (!new URL(baseUrl).host) errors.push({ error: /* @__PURE__ */ new Error("Base URL is not absolute. Check your input.") });
				} catch {
					errors.push({ error: /* @__PURE__ */ new Error("Base URL is invalid. It must be an absolute URL.") });
				}
				return {
					errors,
					reason: errors.length > 0 ? errors.map((item) => item.error.message).join(", ") : "",
					reasonKey: "",
					valid: errors.length === 0
				};
			}
		})],
		validateProvider: createOpenAICompatibleValidators({
			checks: [
				ProviderValidationCheck.Connectivity,
				ProviderValidationCheck.ModelList,
				ProviderValidationCheck.ChatCompletions
			],
			schedule: {
				mode: "interval",
				intervalMs: 15e3
			},
			connectivityFailureReason: ({ errorMessage }) => `Failed to reach Ollama server, error: ${errorMessage} occurred.\n\nIf you are using Ollama locally, this is likely the CORS (Cross-Origin Resource Sharing) security issue, where you will need to set OLLAMA_ORIGINS=* or OLLAMA_ORIGINS=https://airi.moeru.ai,http://localhost environment variable before launching Ollama server to make this work.`
		}).validateProvider
	},
	business: ({ t }) => ({ troubleshooting: { validators: { openaiCompatibleCheckConnectivity: {
		label: t("settings.pages.providers.catalog.edit.providers.provider.ollama.troubleshooting.validators.openai-compatible-check-connectivity.label"),
		content: t("settings.pages.providers.catalog.edit.providers.provider.ollama.troubleshooting.validators.openai-compatible-check-connectivity.content")
	} } } })
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/mimo/index.ts
var mimoConfigSchema = object({
	apiKey: string("API Key"),
	baseUrl: string("Base URL").optional().default("https://api.xiaomimimo.com/v1/")
});
defineProvider({
	id: "mimo",
	order: 4,
	name: "Xiaomi MiMo",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.mimo.title"),
	description: "api.xiaomimimo.com",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.mimo.description"),
	tasks: ["chat"],
	icon: "i-simple-icons:xiaomi",
	createProviderConfig: ({ t }) => mimoConfigSchema.extend({
		apiKey: mimoConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		baseUrl: mimoConfigSchema.shape.baseUrl.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.base-url.placeholder")
		})
	}),
	createProvider(config) {
		return createXiaomi(config.apiKey, config.baseUrl);
	},
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim();
	},
	validators: { ...createOpenAICompatibleValidators({ checks: [
		ProviderValidationCheck.Connectivity,
		ProviderValidationCheck.ModelList,
		ProviderValidationCheck.ChatCompletions
	] }) }
});
//#endregion
//#region ../../node_modules/.pnpm/@xsai-ext+providers@0.5.0-beta.2/node_modules/@xsai-ext/providers/dist/player2-D788vRq_.js
var createPlayer2 = (baseURL = "http://localhost:4315/v1/", gameKey = "xsai") => merge$1(createChatProvider({
	baseURL,
	headers: { "player2-game-key": gameKey }
}), createSpeechProvider$1({
	baseURL,
	fetch: async (input, reqInit) => {
		const newUrl = `${input.toString().slice(0, -12)}tts/speak`;
		try {
			const { input: input2, response_format, speed, voice, ...rest } = JSON.parse(reqInit?.body);
			const modified = {
				audio_format: response_format,
				play_in_app: false,
				speed: speed ?? 1,
				text: input2,
				voice_ids: voice != null ? [voice] : [],
				...rest
			};
			if (reqInit) reqInit.body = JSON.stringify(modified);
		} catch (err) {
			console.warn("Could not parse body as JSON:", err);
		}
		return globalThis.fetch(newUrl, reqInit).then(async (res) => res.json()).then((json) => {
			const base64 = json.data ?? "";
			const bytes = Uint8Array.fromBase64(base64);
			const body = new ReadableStream({ start: (controller) => {
				controller.enqueue(bytes);
				controller.close();
			} });
			return new Response(body, {
				headers: { "Content-Type": "audio/mpeg" },
				status: 200
			});
		});
	},
	headers: { "player2-game-key": gameKey }
}));
//#endregion
//#region ../../node_modules/.pnpm/@xsai-ext+providers@0.5.0-beta.2/node_modules/@xsai-ext/providers/dist/special/create.js
var createAzure = async (options) => {
	const headers = typeof options.apiKey === "string" ? { "api-key": options.apiKey } : void 0;
	const baseURL = `https://${options.resourceName}.services.ai.azure.com/models/`;
	const fetch = async (input, init) => {
		if (options.apiVersion != null) input.searchParams.set("api-version", options.apiVersion);
		const token = `Bearer ${typeof options.apiKey === "function" ? await options.apiKey() : options.apiKey}`;
		init.headers ??= {};
		if (Array.isArray(init.headers)) init.headers.push(["Authorization", token]);
		else if (init.headers instanceof Headers) init.headers.append("Authorization", token);
		else init.headers.Authorization = token;
		return globalThis.fetch(input, init);
	};
	return merge$1(createChatProvider({
		baseURL,
		fetch,
		headers
	}), createEmbedProvider({
		baseURL,
		fetch,
		headers
	}), createSpeechProvider$1({
		baseURL,
		fetch,
		headers
	}), createTranscriptionProvider({
		baseURL,
		fetch,
		headers
	}), createModelProvider({
		baseURL,
		fetch,
		headers
	}));
};
var createWorkersAI = (apiKey, accountId) => {
	const baseURL = `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/v1/`;
	return merge$1(createChatProvider({
		apiKey,
		baseURL
	}), createEmbedProvider({
		apiKey,
		baseURL
	}));
};
defineProvider({
	id: "cloudflare-workers-ai",
	name: "Cloudflare Workers AI",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.cloudflare-workers-ai.title"),
	description: "Cloudflare Workers AI with account-scoped credentials.",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.cloudflare-workers-ai.description"),
	tasks: ["chat"],
	icon: "i-simple-icons:cloudflare",
	iconColor: "i-lobe-icons:cloudflare-color",
	createProviderConfig: ({ t }) => object({
		apiKey: string().meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.provider.cloudflare-workers-ai.fields.field.api-key.placeholder"),
			type: "password"
		}),
		accountId: string().meta({
			labelLocalized: t("settings.pages.providers.provider.cloudflare-workers-ai.fields.field.account-id.label"),
			descriptionLocalized: t("settings.pages.providers.provider.cloudflare-workers-ai.fields.field.account-id.description"),
			placeholderLocalized: t("settings.pages.providers.provider.cloudflare-workers-ai.fields.field.account-id.placeholder")
		})
	}),
	createProvider(config) {
		return createWorkersAI(config.apiKey, config.accountId);
	},
	validationRequiredWhen: (config) => {
		return !!config.apiKey && !!config.accountId;
	},
	validators: { validateConfig: [({ t }) => ({
		id: "cloudflare-workers-ai:check-config",
		name: t("settings.pages.providers.catalog.edit.validators.openai-compatible.check-config.title"),
		validator: async (config) => {
			const errors = [];
			const apiKey = typeof config.apiKey === "string" ? config.apiKey.trim() : "";
			const accountId = typeof config.accountId === "string" ? config.accountId.trim() : "";
			if (!apiKey) errors.push({ error: /* @__PURE__ */ new Error("API token is required.") });
			if (!accountId) errors.push({ error: /* @__PURE__ */ new Error("Account ID is required.") });
			return {
				errors,
				reason: errors.length > 0 ? errors.map((item) => item.error.message).join(", ") : "",
				reasonKey: "",
				valid: errors.length === 0
			};
		}
	})] }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/azure-ai-foundry/index.ts
var azureAIFoundryConfigSchema = object({
	apiKey: string("API Key"),
	resourceName: string("Resource Name"),
	modelId: string("Model ID"),
	apiVersion: string("API Version").optional()
});
defineProvider({
	id: "azure-ai-foundry",
	order: 17,
	name: "Azure AI Foundry",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.azure-ai-foundry.title"),
	description: "azure.com",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.azure-ai-foundry.description"),
	tasks: ["chat"],
	icon: "i-lobe-icons:microsoft",
	createProviderConfig: ({ t }) => azureAIFoundryConfigSchema.extend({
		apiKey: azureAIFoundryConfigSchema.shape.apiKey.meta({
			labelLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.label"),
			descriptionLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.description"),
			placeholderLocalized: t("settings.pages.providers.catalog.edit.config.common.fields.field.api-key.placeholder"),
			type: "password"
		}),
		resourceName: azureAIFoundryConfigSchema.shape.resourceName.meta({
			labelLocalized: "Resource Name",
			descriptionLocalized: "Prefix used in https://<prefix>.services.ai.azure.com",
			placeholderLocalized: "my-resource"
		}),
		modelId: azureAIFoundryConfigSchema.shape.modelId.meta({
			labelLocalized: "Model ID",
			descriptionLocalized: "Model ID on Azure AI Foundry",
			placeholderLocalized: "gpt-4o"
		}),
		apiVersion: azureAIFoundryConfigSchema.shape.apiVersion.meta({
			labelLocalized: "API Version",
			descriptionLocalized: "API version for snapshot of the models",
			placeholderLocalized: "2025-04-01-preview",
			section: "advanced"
		})
	}),
	createProvider(config) {
		return createAzure({
			apiKey: async () => config.apiKey.trim(),
			resourceName: config.resourceName.trim(),
			apiVersion: config.apiVersion?.trim()
		});
	},
	extraMethods: { listModels: async (config) => [{
		id: config.modelId,
		name: config.modelId,
		provider: "azure-ai-foundry",
		description: "",
		contextLength: 0,
		deprecated: false
	}] },
	validationRequiredWhen(config) {
		return !!config.apiKey?.trim() || !!config.resourceName?.trim() || !!config.modelId?.trim();
	},
	validators: { validateConfig: [({ t }) => ({
		id: "azure-ai-foundry:check-config",
		name: t("settings.pages.providers.catalog.edit.validators.openai-compatible.check-config.title"),
		validator: async (config) => {
			const errors = [];
			const apiKey = typeof config.apiKey === "string" ? config.apiKey.trim() : "";
			const resourceName = typeof config.resourceName === "string" ? config.resourceName.trim() : "";
			const modelId = typeof config.modelId === "string" ? config.modelId.trim() : "";
			if (!apiKey) errors.push({ error: /* @__PURE__ */ new Error("API key is required.") });
			if (!resourceName) errors.push({ error: /* @__PURE__ */ new Error("Resource name is required.") });
			if (!modelId) errors.push({ error: /* @__PURE__ */ new Error("Model ID is required.") });
			return {
				errors,
				reason: errors.length > 0 ? errors.map((item) => item.error.message).join(", ") : "",
				reasonKey: "",
				valid: errors.length === 0
			};
		}
	})] }
});
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/official/shared.ts
var OFFICIAL_ICON = "i-solar:star-bold-duotone";
function withCredentials() {
	return (input, init) => {
		const headers = new Headers(init?.headers);
		const token = getAuthToken();
		if (token) headers.set("Authorization", `Bearer ${token}`);
		return globalThis.fetch(input, {
			...init,
			headers,
			credentials: "omit"
		});
	};
}
function createOfficialOpenAIProvider() {
	return createOpenAI("", `${SERVER_URL}/api/v1/openai/`);
}
//#endregion
//#region ../../packages/stage-ui/src/libs/providers/providers/official/index.ts
var OFFICIAL_SPEECH_PROVIDER_ID = "official-provider-speech";
var recommendedVoicesByLocale = {};
var officialConfigSchema = object({});
function authHeaders() {
	const headers = { Accept: "application/json" };
	const token = getAuthToken();
	if (token) headers.Authorization = `Bearer ${token}`;
	return headers;
}
defineProvider({
	id: "official-provider",
	order: -1,
	name: "Official Provider",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.official.title"),
	description: "Official AI provider by AIRI.",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.official.description"),
	tasks: ["text-generation"],
	icon: OFFICIAL_ICON,
	requiresCredentials: false,
	createProviderConfig: () => officialConfigSchema,
	createProvider(_config) {
		const provider = createOfficialOpenAIProvider();
		const originalChat = provider.chat.bind(provider);
		provider.chat = (model) => {
			const result = originalChat(model);
			result.fetch = withCredentials();
			return result;
		};
		return provider;
	},
	validationRequiredWhen: () => false,
	extraMethods: { listModels: async () => [{
		id: "auto",
		name: "Auto",
		provider: "official-provider",
		description: "Automatically routed by AI Gateway"
	}] }
});
defineProvider({
	id: OFFICIAL_SPEECH_PROVIDER_ID,
	order: -1,
	name: "Official Speech Provider",
	nameLocalize: ({ t }) => t("settings.pages.providers.provider.official.speech-title"),
	description: "Official text-to-speech provider by AIRI.",
	descriptionLocalize: ({ t }) => t("settings.pages.providers.provider.official.speech-description"),
	tasks: ["text-to-speech"],
	icon: OFFICIAL_ICON,
	requiresCredentials: false,
	createProviderConfig: () => officialConfigSchema,
	createProvider(_config) {
		const provider = createOfficialOpenAIProvider();
		const originalSpeech = provider.speech.bind(provider);
		provider.speech = (model) => {
			const result = originalSpeech(model);
			result.fetch = withCredentials();
			return result;
		};
		return provider;
	},
	validationRequiredWhen: () => false,
	extraMethods: {
		listModels: async () => {
			const res = await globalThis.fetch(`${SERVER_URL}/api/v1/openai/audio/models`, { headers: authHeaders() });
			if (!res.ok) return [];
			const data = await res.json();
			if (!Array.isArray(data.models)) return [];
			return data.models.map((m) => ({
				id: m.id,
				name: m.name,
				provider: OFFICIAL_SPEECH_PROVIDER_ID
			}));
		},
		listVoices: async () => {
			const res = await globalThis.fetch(`${SERVER_URL}/api/v1/openai/audio/voices`, { headers: authHeaders() });
			if (!res.ok) return [];
			const data = await res.json();
			recommendedVoicesByLocale = data.recommended && typeof data.recommended === "object" ? data.recommended : {};
			if (!Array.isArray(data.voices)) return [];
			return data.voices.map((v) => {
				const rawGender = typeof v.labels?.gender === "string" ? v.labels.gender : void 0;
				return {
					id: v.id,
					name: v.name,
					provider: OFFICIAL_SPEECH_PROVIDER_ID,
					description: v.description || void 0,
					gender: rawGender?.toLowerCase() || void 0,
					previewURL: v.preview_audio_url || void 0,
					languages: Array.isArray(v.languages) ? v.languages : []
				};
			});
		}
	}
});
var LOCALE_SEPARATOR_RE = /[-_]/;
function languagePrefix(locale) {
	return locale.split(LOCALE_SEPARATOR_RE)[0].toLowerCase();
}
function pickLocaleForUi(uiLocale, available) {
	if (!available.length) return "";
	if (available.includes(uiLocale)) return uiLocale;
	const uiPrefix = languagePrefix(uiLocale);
	const prefixMatch = available.find((c) => languagePrefix(c) === uiPrefix);
	if (prefixMatch) return prefixMatch;
	return available.find((c) => c === "en-US") || available.find((c) => c.toLowerCase().startsWith("en")) || available[0];
}
function lookupRecommendedVoiceId(locale, map) {
	if (map[locale]) return map[locale];
	const prefix = languagePrefix(locale);
	for (const [code, voiceId] of Object.entries(map)) if (languagePrefix(code) === prefix) return voiceId;
}
function setupOfficialSpeechAutoPick(ctx) {
	watch([ctx.availableVoices, ctx.activeSpeechProvider], ([voices, provider]) => {
		if (provider !== "official-provider-speech") return;
		if (ctx.activeSpeechVoiceId.value) return;
		const providerVoices = voices[OFFICIAL_SPEECH_PROVIDER_ID];
		if (!providerVoices?.length) return;
		const localeCodes = Array.from(new Set(providerVoices.flatMap((v) => (v.languages || []).map((l) => l.code).filter(Boolean)))).sort();
		const targetLocale = pickLocaleForUi(typeof ctx.uiLocale === "function" ? ctx.uiLocale() : ctx.uiLocale.value, localeCodes);
		const recommendedId = lookupRecommendedVoiceId(targetLocale, recommendedVoicesByLocale);
		const speaksLocale = (v, code) => (v.languages || []).some((l) => l.code === code);
		const match = recommendedId && providerVoices.find((v) => v.id === recommendedId) || providerVoices.find((v) => speaksLocale(v, targetLocale)) || providerVoices.find((v) => speaksLocale(v, "en-US")) || providerVoices.find((v) => (v.languages || []).some((l) => l.code.toLowerCase().startsWith("en"))) || providerVoices[0];
		if (match) ctx.activeSpeechVoiceId.value = match.id;
	}, {
		deep: true,
		immediate: true
	});
}
//#endregion
//#region ../../packages/stage-ui/src/constants/emotions.ts
var Emotion = /* @__PURE__ */ function(Emotion) {
	Emotion["Happy"] = "happy";
	Emotion["Sad"] = "sad";
	Emotion["Angry"] = "angry";
	Emotion["Think"] = "think";
	Emotion["Surprise"] = "surprised";
	Emotion["Awkward"] = "awkward";
	Emotion["Question"] = "question";
	Emotion["Curious"] = "curious";
	Emotion["Neutral"] = "neutral";
	return Emotion;
}({});
var EMOTION_VALUES = Object.values(Emotion);
var EmotionHappyMotionName = "Happy";
var EmotionAngryMotionName = "Angry";
var EmotionAwkwardMotionName = "Awkward";
var EmotionThinkMotionName = "Think";
var EmotionSurpriseMotionName = "Surprise";
var EmotionQuestionMotionName = "Question";
var EmotionNeutralMotionName = "Idle";
var EmotionCuriousMotionName = "Curious";
var EMOTION_EmotionMotionName_value = {
	[Emotion.Happy]: EmotionHappyMotionName,
	[Emotion.Sad]: "Sad",
	[Emotion.Angry]: EmotionAngryMotionName,
	[Emotion.Think]: EmotionThinkMotionName,
	[Emotion.Surprise]: EmotionSurpriseMotionName,
	[Emotion.Awkward]: EmotionAwkwardMotionName,
	[Emotion.Question]: EmotionQuestionMotionName,
	[Emotion.Neutral]: EmotionNeutralMotionName,
	[Emotion.Curious]: EmotionCuriousMotionName
};
var EMOTION_VRMExpressionName_value = {
	[Emotion.Happy]: "happy",
	[Emotion.Sad]: "sad",
	[Emotion.Angry]: "angry",
	[Emotion.Think]: "think",
	[Emotion.Surprise]: "surprised",
	[Emotion.Awkward]: "neutral",
	[Emotion.Question]: "think",
	[Emotion.Neutral]: "neutral",
	[Emotion.Curious]: "think"
};
//#endregion
//#region ../../node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/core.js
/**
* @typedef CoreOptions
* @property {ReadonlyArray<string>} [subset=[]]
*   Whether to only escape the given subset of characters.
* @property {boolean} [escapeOnly=false]
*   Whether to only escape possibly dangerous characters.
*   Those characters are `"`, `&`, `'`, `<`, `>`, and `` ` ``.
*
* @typedef FormatOptions
* @property {(code: number, next: number, options: CoreWithFormatOptions) => string} format
*   Format strategy.
*
* @typedef {CoreOptions & FormatOptions & import('./util/format-smart.js').FormatSmartOptions} CoreWithFormatOptions
*/
var defaultSubsetRegex = /["&'<>`]/g;
var surrogatePairsRegex = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
var controlCharactersRegex = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g;
var regexEscapeRegex = /[|\\{}()[\]^$+*?.]/g;
/** @type {WeakMap<ReadonlyArray<string>, RegExp>} */
var subsetToRegexCache = /* @__PURE__ */ new WeakMap();
/**
* Encode certain characters in `value`.
*
* @param {string} value
* @param {CoreWithFormatOptions} options
* @returns {string}
*/
function core(value, options) {
	value = value.replace(options.subset ? charactersToExpressionCached(options.subset) : defaultSubsetRegex, basic);
	if (options.subset || options.escapeOnly) return value;
	return value.replace(surrogatePairsRegex, surrogate).replace(controlCharactersRegex, basic);
	/**
	* @param {string} pair
	* @param {number} index
	* @param {string} all
	*/
	function surrogate(pair, index, all) {
		return options.format((pair.charCodeAt(0) - 55296) * 1024 + pair.charCodeAt(1) - 56320 + 65536, all.charCodeAt(index + 2), options);
	}
	/**
	* @param {string} character
	* @param {number} index
	* @param {string} all
	*/
	function basic(character, index, all) {
		return options.format(character.charCodeAt(0), all.charCodeAt(index + 1), options);
	}
}
/**
* A wrapper function that caches the result of `charactersToExpression` with a WeakMap.
* This can improve performance when tooling calls `charactersToExpression` repeatedly
* with the same subset.
*
* @param {ReadonlyArray<string>} subset
* @returns {RegExp}
*/
function charactersToExpressionCached(subset) {
	let cached = subsetToRegexCache.get(subset);
	if (!cached) {
		cached = charactersToExpression(subset);
		subsetToRegexCache.set(subset, cached);
	}
	return cached;
}
/**
* @param {ReadonlyArray<string>} subset
* @returns {RegExp}
*/
function charactersToExpression(subset) {
	/** @type {Array<string>} */
	const groups = [];
	let index = -1;
	while (++index < subset.length) groups.push(subset[index].replace(regexEscapeRegex, "\\$&"));
	return new RegExp("(?:" + groups.join("|") + ")", "g");
}
//#endregion
//#region ../../node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/util/to-hexadecimal.js
var hexadecimalRegex = /[\dA-Fa-f]/;
/**
* Configurable ways to encode characters as hexadecimal references.
*
* @param {number} code
* @param {number} next
* @param {boolean|undefined} omit
* @returns {string}
*/
function toHexadecimal(code, next, omit) {
	const value = "&#x" + code.toString(16).toUpperCase();
	return omit && next && !hexadecimalRegex.test(String.fromCharCode(next)) ? value : value + ";";
}
//#endregion
//#region ../../node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/util/to-decimal.js
var decimalRegex = /\d/;
/**
* Configurable ways to encode characters as decimal references.
*
* @param {number} code
* @param {number} next
* @param {boolean|undefined} omit
* @returns {string}
*/
function toDecimal(code, next, omit) {
	const value = "&#" + String(code);
	return omit && next && !decimalRegex.test(String.fromCharCode(next)) ? value : value + ";";
}
//#endregion
//#region ../../node_modules/.pnpm/character-entities-legacy@3.0.0/node_modules/character-entities-legacy/index.js
/**
* List of legacy HTML named character references that don’t need a trailing semicolon.
*
* @type {Array<string>}
*/
var characterEntitiesLegacy = [
	"AElig",
	"AMP",
	"Aacute",
	"Acirc",
	"Agrave",
	"Aring",
	"Atilde",
	"Auml",
	"COPY",
	"Ccedil",
	"ETH",
	"Eacute",
	"Ecirc",
	"Egrave",
	"Euml",
	"GT",
	"Iacute",
	"Icirc",
	"Igrave",
	"Iuml",
	"LT",
	"Ntilde",
	"Oacute",
	"Ocirc",
	"Ograve",
	"Oslash",
	"Otilde",
	"Ouml",
	"QUOT",
	"REG",
	"THORN",
	"Uacute",
	"Ucirc",
	"Ugrave",
	"Uuml",
	"Yacute",
	"aacute",
	"acirc",
	"acute",
	"aelig",
	"agrave",
	"amp",
	"aring",
	"atilde",
	"auml",
	"brvbar",
	"ccedil",
	"cedil",
	"cent",
	"copy",
	"curren",
	"deg",
	"divide",
	"eacute",
	"ecirc",
	"egrave",
	"eth",
	"euml",
	"frac12",
	"frac14",
	"frac34",
	"gt",
	"iacute",
	"icirc",
	"iexcl",
	"igrave",
	"iquest",
	"iuml",
	"laquo",
	"lt",
	"macr",
	"micro",
	"middot",
	"nbsp",
	"not",
	"ntilde",
	"oacute",
	"ocirc",
	"ograve",
	"ordf",
	"ordm",
	"oslash",
	"otilde",
	"ouml",
	"para",
	"plusmn",
	"pound",
	"quot",
	"raquo",
	"reg",
	"sect",
	"shy",
	"sup1",
	"sup2",
	"sup3",
	"szlig",
	"thorn",
	"times",
	"uacute",
	"ucirc",
	"ugrave",
	"uml",
	"uuml",
	"yacute",
	"yen",
	"yuml"
];
//#endregion
//#region ../../node_modules/.pnpm/character-entities-html4@2.1.0/node_modules/character-entities-html4/index.js
/**
* Map of named character references from HTML 4.
*
* @type {Record<string, string>}
*/
var characterEntitiesHtml4 = {
	nbsp: "\xA0",
	iexcl: "¡",
	cent: "¢",
	pound: "£",
	curren: "¤",
	yen: "¥",
	brvbar: "¦",
	sect: "§",
	uml: "¨",
	copy: "©",
	ordf: "ª",
	laquo: "«",
	not: "¬",
	shy: "­",
	reg: "®",
	macr: "¯",
	deg: "°",
	plusmn: "±",
	sup2: "²",
	sup3: "³",
	acute: "´",
	micro: "µ",
	para: "¶",
	middot: "·",
	cedil: "¸",
	sup1: "¹",
	ordm: "º",
	raquo: "»",
	frac14: "¼",
	frac12: "½",
	frac34: "¾",
	iquest: "¿",
	Agrave: "À",
	Aacute: "Á",
	Acirc: "Â",
	Atilde: "Ã",
	Auml: "Ä",
	Aring: "Å",
	AElig: "Æ",
	Ccedil: "Ç",
	Egrave: "È",
	Eacute: "É",
	Ecirc: "Ê",
	Euml: "Ë",
	Igrave: "Ì",
	Iacute: "Í",
	Icirc: "Î",
	Iuml: "Ï",
	ETH: "Ð",
	Ntilde: "Ñ",
	Ograve: "Ò",
	Oacute: "Ó",
	Ocirc: "Ô",
	Otilde: "Õ",
	Ouml: "Ö",
	times: "×",
	Oslash: "Ø",
	Ugrave: "Ù",
	Uacute: "Ú",
	Ucirc: "Û",
	Uuml: "Ü",
	Yacute: "Ý",
	THORN: "Þ",
	szlig: "ß",
	agrave: "à",
	aacute: "á",
	acirc: "â",
	atilde: "ã",
	auml: "ä",
	aring: "å",
	aelig: "æ",
	ccedil: "ç",
	egrave: "è",
	eacute: "é",
	ecirc: "ê",
	euml: "ë",
	igrave: "ì",
	iacute: "í",
	icirc: "î",
	iuml: "ï",
	eth: "ð",
	ntilde: "ñ",
	ograve: "ò",
	oacute: "ó",
	ocirc: "ô",
	otilde: "õ",
	ouml: "ö",
	divide: "÷",
	oslash: "ø",
	ugrave: "ù",
	uacute: "ú",
	ucirc: "û",
	uuml: "ü",
	yacute: "ý",
	thorn: "þ",
	yuml: "ÿ",
	fnof: "ƒ",
	Alpha: "Α",
	Beta: "Β",
	Gamma: "Γ",
	Delta: "Δ",
	Epsilon: "Ε",
	Zeta: "Ζ",
	Eta: "Η",
	Theta: "Θ",
	Iota: "Ι",
	Kappa: "Κ",
	Lambda: "Λ",
	Mu: "Μ",
	Nu: "Ν",
	Xi: "Ξ",
	Omicron: "Ο",
	Pi: "Π",
	Rho: "Ρ",
	Sigma: "Σ",
	Tau: "Τ",
	Upsilon: "Υ",
	Phi: "Φ",
	Chi: "Χ",
	Psi: "Ψ",
	Omega: "Ω",
	alpha: "α",
	beta: "β",
	gamma: "γ",
	delta: "δ",
	epsilon: "ε",
	zeta: "ζ",
	eta: "η",
	theta: "θ",
	iota: "ι",
	kappa: "κ",
	lambda: "λ",
	mu: "μ",
	nu: "ν",
	xi: "ξ",
	omicron: "ο",
	pi: "π",
	rho: "ρ",
	sigmaf: "ς",
	sigma: "σ",
	tau: "τ",
	upsilon: "υ",
	phi: "φ",
	chi: "χ",
	psi: "ψ",
	omega: "ω",
	thetasym: "ϑ",
	upsih: "ϒ",
	piv: "ϖ",
	bull: "•",
	hellip: "…",
	prime: "′",
	Prime: "″",
	oline: "‾",
	frasl: "⁄",
	weierp: "℘",
	image: "ℑ",
	real: "ℜ",
	trade: "™",
	alefsym: "ℵ",
	larr: "←",
	uarr: "↑",
	rarr: "→",
	darr: "↓",
	harr: "↔",
	crarr: "↵",
	lArr: "⇐",
	uArr: "⇑",
	rArr: "⇒",
	dArr: "⇓",
	hArr: "⇔",
	forall: "∀",
	part: "∂",
	exist: "∃",
	empty: "∅",
	nabla: "∇",
	isin: "∈",
	notin: "∉",
	ni: "∋",
	prod: "∏",
	sum: "∑",
	minus: "−",
	lowast: "∗",
	radic: "√",
	prop: "∝",
	infin: "∞",
	ang: "∠",
	and: "∧",
	or: "∨",
	cap: "∩",
	cup: "∪",
	int: "∫",
	there4: "∴",
	sim: "∼",
	cong: "≅",
	asymp: "≈",
	ne: "≠",
	equiv: "≡",
	le: "≤",
	ge: "≥",
	sub: "⊂",
	sup: "⊃",
	nsub: "⊄",
	sube: "⊆",
	supe: "⊇",
	oplus: "⊕",
	otimes: "⊗",
	perp: "⊥",
	sdot: "⋅",
	lceil: "⌈",
	rceil: "⌉",
	lfloor: "⌊",
	rfloor: "⌋",
	lang: "〈",
	rang: "〉",
	loz: "◊",
	spades: "♠",
	clubs: "♣",
	hearts: "♥",
	diams: "♦",
	quot: "\"",
	amp: "&",
	lt: "<",
	gt: ">",
	OElig: "Œ",
	oelig: "œ",
	Scaron: "Š",
	scaron: "š",
	Yuml: "Ÿ",
	circ: "ˆ",
	tilde: "˜",
	ensp: " ",
	emsp: " ",
	thinsp: " ",
	zwnj: "‌",
	zwj: "‍",
	lrm: "‎",
	rlm: "‏",
	ndash: "–",
	mdash: "—",
	lsquo: "‘",
	rsquo: "’",
	sbquo: "‚",
	ldquo: "“",
	rdquo: "”",
	bdquo: "„",
	dagger: "†",
	Dagger: "‡",
	permil: "‰",
	lsaquo: "‹",
	rsaquo: "›",
	euro: "€"
};
//#endregion
//#region ../../node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/constant/dangerous.js
/**
* List of legacy (that don’t need a trailing `;`) named references which could,
* depending on what follows them, turn into a different meaning
*
* @type {Array<string>}
*/
var dangerous = [
	"cent",
	"copy",
	"divide",
	"gt",
	"lt",
	"not",
	"para",
	"times"
];
//#endregion
//#region ../../node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/util/to-named.js
var own = {}.hasOwnProperty;
/**
* `characterEntitiesHtml4` but inverted.
*
* @type {Record<string, string>}
*/
var characters = {};
/** @type {string} */
var key;
for (key in characterEntitiesHtml4) if (own.call(characterEntitiesHtml4, key)) characters[characterEntitiesHtml4[key]] = key;
var notAlphanumericRegex = /[^\dA-Za-z]/;
/**
* Configurable ways to encode characters as named references.
*
* @param {number} code
* @param {number} next
* @param {boolean|undefined} omit
* @param {boolean|undefined} attribute
* @returns {string}
*/
function toNamed(code, next, omit, attribute) {
	const character = String.fromCharCode(code);
	if (own.call(characters, character)) {
		const name = characters[character];
		const value = "&" + name;
		if (omit && characterEntitiesLegacy.includes(name) && !dangerous.includes(name) && (!attribute || next && next !== 61 && notAlphanumericRegex.test(String.fromCharCode(next)))) return value;
		return value + ";";
	}
	return "";
}
//#endregion
//#region ../../node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/util/format-smart.js
/**
* @typedef FormatSmartOptions
* @property {boolean} [useNamedReferences=false]
*   Prefer named character references (`&amp;`) where possible.
* @property {boolean} [useShortestReferences=false]
*   Prefer the shortest possible reference, if that results in less bytes.
*   **Note**: `useNamedReferences` can be omitted when using `useShortestReferences`.
* @property {boolean} [omitOptionalSemicolons=false]
*   Whether to omit semicolons when possible.
*   **Note**: This creates what HTML calls “parse errors” but is otherwise still valid HTML — don’t use this except when building a minifier.
*   Omitting semicolons is possible for certain named and numeric references in some cases.
* @property {boolean} [attribute=false]
*   Create character references which don’t fail in attributes.
*   **Note**: `attribute` only applies when operating dangerously with
*   `omitOptionalSemicolons: true`.
*/
/**
* Configurable ways to encode a character yielding pretty or small results.
*
* @param {number} code
* @param {number} next
* @param {FormatSmartOptions} options
* @returns {string}
*/
function formatSmart(code, next, options) {
	let numeric = toHexadecimal(code, next, options.omitOptionalSemicolons);
	/** @type {string|undefined} */
	let named;
	if (options.useNamedReferences || options.useShortestReferences) named = toNamed(code, next, options.omitOptionalSemicolons, options.attribute);
	if ((options.useShortestReferences || !named) && options.useShortestReferences) {
		const decimal = toDecimal(code, next, options.omitOptionalSemicolons);
		if (decimal.length < numeric.length) numeric = decimal;
	}
	return named && (!options.useShortestReferences || named.length < numeric.length) ? named : numeric;
}
//#endregion
//#region ../../node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/util/format-basic.js
/**
* The smallest way to encode a character.
*
* @param {number} code
* @returns {string}
*/
function formatBasic(code) {
	return "&#x" + code.toString(16).toUpperCase() + ";";
}
//#endregion
//#region ../../node_modules/.pnpm/stringify-entities@4.0.4/node_modules/stringify-entities/lib/index.js
/**
* @typedef {import('./core.js').CoreOptions & import('./util/format-smart.js').FormatSmartOptions} Options
* @typedef {import('./core.js').CoreOptions} LightOptions
*/
/**
* Encode special characters in `value`.
*
* @param {string} value
*   Value to encode.
* @param {Options} [options]
*   Configuration.
* @returns {string}
*   Encoded value.
*/
function stringifyEntities(value, options) {
	return core(value, Object.assign({ format: formatSmart }, options));
}
/**
* Encode special characters in `value` as hexadecimals.
*
* @param {string} value
*   Value to encode.
* @param {LightOptions} [options]
*   Configuration.
* @returns {string}
*   Encoded value.
*/
function stringifyEntitiesLight(value, options) {
	return core(value, Object.assign({ format: formatBasic }, options));
}
//#endregion
//#region ../../node_modules/.pnpm/ccount@2.0.1/node_modules/ccount/index.js
/**
* Count how often a character (or substring) is used in a string.
*
* @param {string} value
*   Value to search in.
* @param {string} character
*   Character (or substring) to look for.
* @return {number}
*   Number of times `character` occurred in `value`.
*/
function ccount(value, character) {
	const source = String(value);
	if (typeof character !== "string") throw new TypeError("Expected character");
	let count = 0;
	let index = source.indexOf(character);
	while (index !== -1) {
		count++;
		index = source.indexOf(character, index + character.length);
	}
	return count;
}
//#endregion
//#region ../../node_modules/.pnpm/gpuu@1.0.7/node_modules/gpuu/dist/webgpu/index.mjs
async function check() {
	try {
		if (isInNodejsRuntime()) return {
			supported: false,
			isNode: true,
			reason: "",
			fp16Supported: false
		};
		if (typeof navigator === "undefined" || !navigator.gpu) return {
			supported: false,
			isNode: false,
			reason: "WebGPU is not available (navigator.gpu is undefined)",
			fp16Supported: false
		};
		const adapter = await navigator.gpu.requestAdapter();
		if (!adapter) return {
			supported: false,
			isNode: false,
			reason: "WebGPU is not supported (no adapter found)",
			fp16Supported: false
		};
		return {
			supported: true,
			isNode: false,
			reason: "",
			adapter,
			fp16Supported: adapter.features.has("shader-f16")
		};
	} catch (error) {
		return {
			supported: false,
			isNode: false,
			reason: error instanceof Error ? error.toString() : String(error),
			fp16Supported: false
		};
	}
}
function isInNodejsRuntime() {
	return typeof process !== "undefined" && "versions" in process && process.versions != null && typeof process.versions === "object" && "node" in process.versions && process.versions.node != null;
}
async function isWebGPUSupported$1() {
	return check().then((result) => result.supported);
}
//#endregion
//#region ../../packages/stage-shared/src/webgpu/detect.ts
/**
* Centralized WebGPU capability detection.
*
* Wraps `gpuu/webgpu` and caches the result so every consumer
* gets the same answer without redundant adapter requests.
*
* ## VRAM estimation
*
* The web platform does not expose GPU memory usage or total VRAM.
* We approximate via three ordered sources:
*
*   1. User override (`setEstimatedVRAMOverride(bytes)`)
*   2. `adapter.limits.maxBufferSize * 4` heuristic (fallback)
*   3. Zero (unavailable)
*
* The provenance is reported via `WebGPUCapabilities.estimatedVRAMSource`
* so consumers can surface it for diagnostics.
*/
var cachedResult = null;
var pendingDetection = null;
var vramOverride = null;
/**
* Best-effort extraction of `GPUAdapterInfo` from a `GPUAdapter`. Tries
* the modern synchronous `adapter.info` first, then falls back to the
* legacy `requestAdapterInfo()` promise API. Returns null if neither works.
*
* References:
*   - https://www.w3.org/TR/webgpu/#gpu-adapterinfo
*/
async function extractAdapterInfo(adapter) {
	try {
		const info = adapter.info;
		if (info) return {
			vendor: info.vendor ?? "",
			architecture: info.architecture ?? "",
			device: info.device ?? "",
			description: info.description ?? ""
		};
		const legacy = adapter.requestAdapterInfo;
		if (typeof legacy === "function") {
			const legacyInfo = await legacy.call(adapter);
			return {
				vendor: legacyInfo.vendor ?? "",
				architecture: legacyInfo.architecture ?? "",
				device: legacyInfo.device ?? "",
				description: legacyInfo.description ?? ""
			};
		}
	} catch {}
	return null;
}
/** Compute the heuristic VRAM estimate from `maxBufferSize`. */
function computeHeuristicVRAM(adapter) {
	const maxBuffer = adapter.limits?.maxBufferSize ?? 0;
	return maxBuffer > 0 ? maxBuffer * 4 : 0;
}
/** Decide the VRAM estimate based on override > heuristic > none. */
function resolveVRAM(heuristic) {
	if (vramOverride !== null && vramOverride > 0) return {
		bytes: vramOverride,
		source: "override"
	};
	if (heuristic > 0) return {
		bytes: heuristic,
		source: "max-buffer-heuristic"
	};
	return {
		bytes: 0,
		source: "none"
	};
}
/**
* Detect WebGPU capabilities. The result is cached as a singleton
* after the first successful call -- safe to call repeatedly.
*/
async function detectWebGPU() {
	if (cachedResult) return cachedResult;
	if (pendingDetection) return pendingDetection;
	pendingDetection = (async () => {
		try {
			const result = await check();
			let adapterInfo = null;
			let heuristic = 0;
			if (result.supported && result.adapter) {
				heuristic = computeHeuristicVRAM(result.adapter);
				adapterInfo = await extractAdapterInfo(result.adapter);
			}
			const vram = resolveVRAM(heuristic);
			cachedResult = {
				supported: result.supported,
				fp16Supported: result.fp16Supported ?? false,
				estimatedVRAM: vram.bytes,
				estimatedVRAMSource: vram.source,
				adapterInfo,
				reason: result.reason ?? ""
			};
		} catch {
			cachedResult = {
				supported: false,
				fp16Supported: false,
				estimatedVRAM: 0,
				estimatedVRAMSource: "none",
				adapterInfo: null,
				reason: "Detection threw an exception"
			};
		}
		pendingDetection = null;
		return cachedResult;
	})();
	return pendingDetection;
}
/**
* Synchronous check -- returns the cached result or `null` if
* `detectWebGPU()` has not been awaited yet.
*/
function getCachedWebGPUCapabilities() {
	return cachedResult;
}
/**
* Simple boolean helper that matches the old `isWebGPUSupported()` API.
* Prefer `detectWebGPU()` when you need more detail.
*/
async function isWebGPUSupported() {
	return isWebGPUSupported$1();
}
//#endregion
//#region ../../node_modules/.pnpm/@xsai-ext+providers@0.4.4/node_modules/@xsai-ext/providers/dist/utils/index.js
var merge = (...arr) => Object.assign(arr[0], ...arr.slice(1));
//#endregion
//#region ../../node_modules/.pnpm/@xsai+shared@0.4.4/node_modules/@xsai/shared/dist/index.js
var XSAIError = class extends Error {
	response;
	constructor(message, response, cause) {
		super(message, { cause });
		this.name = "XSAIError";
		this.response = response;
	}
};
var strCamelToSnake = (str) => str.replace(/[A-Z]/g, (s) => `_${s.toLowerCase()}`);
var objCamelToSnake = (obj) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [strCamelToSnake(k), v]));
var clean = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== void 0));
var requestHeaders = (headers, apiKey) => clean({
	Authorization: apiKey !== void 0 ? `Bearer ${apiKey}` : void 0,
	...headers
});
var requestURL = (path, baseURL) => {
	const base = baseURL.toString();
	return new URL(path, base.endsWith("/") ? base : `${base}/`);
};
var responseJSON = async (res) => {
	const text = await res.text();
	try {
		return JSON.parse(text);
	} catch (cause) {
		throw new XSAIError(`Failed to parse response, response body: ${text}`, res, cause);
	}
};
//#endregion
//#region ../../node_modules/.pnpm/unspeech@0.1.13/node_modules/unspeech/dist/index.mjs
/**
* [Alibaba Cloud / 阿里云 通义听悟](https://tingwu.aliyun.com/) provider for [UnSpeech](https://github.com/moeru-ai/unspeech)
* only.
*
* [UnSpeech](https://github.com/moeru-ai/unspeech) is a open-source project that provides a
* OpenAI-compatible audio & speech related API that can be used with various providers such
* as ElevenLabs, Azure TTS, Google TTS, etc.
*
* @param apiKey - Alibaba Cloud AccessKey Token (see https://help.aliyun.com/document_detail/72153.html)
* @param baseURL - UnSpeech Instance URL
* @returns SpeechProviderWithExtraOptions & VoiceProviderWithExtraOptions
*/
function createUnAlibabaCloud(apiKey, baseURL = "http://localhost:5933/v1/") {
	const toUnSpeechOptions = (options) => {
		const { pitch, rate, sampleRate, volume } = options;
		const extraBody = {
			pitch,
			rate,
			sampleRate,
			volume
		};
		Object.keys(extraBody).forEach((key) => extraBody[key] === void 0 && delete extraBody[key]);
		return { extraBody: objCamelToSnake(extraBody) };
	};
	return merge({ speech: (model, options) => ({
		...options ? toUnSpeechOptions(options) : {},
		apiKey,
		baseURL,
		model: `alibaba/${model}`
	}) }, { voice: (options) => {
		let adjustedBaseURL = baseURL;
		if (adjustedBaseURL.endsWith("v1/")) adjustedBaseURL = adjustedBaseURL.slice(0, -3);
		else if (adjustedBaseURL.endsWith("v1")) adjustedBaseURL = adjustedBaseURL.slice(0, -2);
		return {
			query: "provider=alibaba",
			...options ? toUnSpeechOptions(options) : {},
			apiKey,
			baseURL: adjustedBaseURL
		};
	} });
}
/**
* [Deepgram](https://deepgram.com/) provider for [UnSpeech](https://github.com/moeru-ai/unspeech)
* only.
*
* [UnSpeech](https://github.com/moeru-ai/unspeech) is a open-source project that provides a
* OpenAI-compatible audio & speech related API that can be used with various providers such
* as ElevenLabs, Azure TTS, Google TTS, etc.
*
* @param apiKey - Deepgram API Key
* @param baseURL - UnSpeech Instance URL
* @returns SpeechProviderWithExtraOptions
*/
function createUnDeepgram(apiKey, baseURL = "http://localhost:5933/v1/") {
	return merge({ speech: (model, _options) => ({
		apiKey,
		baseURL,
		model: model.startsWith("deepgram/") ? model : `deepgram/${model}`
	}) }, { voice: (_options) => {
		if (baseURL.endsWith("v1/")) baseURL = baseURL.slice(0, -3);
		else if (baseURL.endsWith("v1")) baseURL = baseURL.slice(0, -2);
		return {
			query: "provider=deepgram",
			apiKey,
			baseURL
		};
	} });
}
/**
* [ElevenLabs](https://elevenlabs.io/) provider for [UnSpeech](https://github.com/moeru-ai/unspeech)
* only.
*
* [UnSpeech](https://github.com/moeru-ai/unspeech) is a open-source project that provides a
* OpenAI-compatible audio & speech related API that can be used with various providers such
* as ElevenLabs, Azure TTS, Google TTS, etc.
*
* @param apiKey - ElevenLabs API Key
* @param baseURL - UnSpeech Instance URL
* @returns SpeechProviderWithExtraOptions
*/
function createUnElevenLabs(apiKey, baseURL = "http://localhost:5933/v1/") {
	const toUnSpeechOptions = ({ applyTextNormalization, languageCode, nextRequestIds, nextText, previousRequestIds, previousText, pronunciationDictionaryLocators, seed, voiceSettings }) => ({ extraBody: objCamelToSnake({
		applyTextNormalization,
		languageCode,
		nextRequestIds,
		nextText,
		previousRequestIds,
		previousText,
		pronunciationDictionaryLocators: pronunciationDictionaryLocators ? pronunciationDictionaryLocators.map((pdl) => objCamelToSnake(pdl)) : void 0,
		seed,
		voiceSettings: objCamelToSnake(voiceSettings != null ? voiceSettings : {
			similarityBoost: .75,
			stability: .5
		})
	}) });
	return merge({ speech: (model, options) => ({
		...options ? toUnSpeechOptions(options) : {},
		apiKey,
		baseURL,
		model: `elevenlabs/${model}`
	}) }, { voice: (options) => {
		if (baseURL.endsWith("v1/")) baseURL = baseURL.slice(0, -3);
		else if (baseURL.endsWith("v1")) baseURL = baseURL.slice(0, -2);
		return {
			query: "provider=elevenlabs",
			...options ? toUnSpeechOptions(options) : {},
			apiKey,
			baseURL
		};
	} });
}
/**
* [Microsoft / Azure AI](https://speech.microsoft.com/portal) provider for [UnSpeech](https://github.com/moeru-ai/unspeech)
* only.
*
* [UnSpeech](https://github.com/moeru-ai/unspeech) is a open-source project that provides a
* OpenAI-compatible audio & speech related API that can be used with various providers such
* as ElevenLabs, Azure TTS, Google TTS, etc.
*
* @param apiKey - Microsoft / Azure AI subscription key
* @param baseURL - UnSpeech Instance URL
* @returns SpeechProviderWithExtraOptions
*/
function createUnMicrosoft(apiKey, baseURL = "http://localhost:5933/v1/") {
	const toUnSpeechOptions = (options) => {
		const { deploymentId, region, sampleRate } = options;
		const extraBody = {
			deploymentId,
			region,
			sampleRate
		};
		if ("disableSsml" in options) extraBody.disableSsml = options.disableSsml;
		else if ("lang" in options) {
			extraBody.lang = options.lang;
			extraBody.gender = options.gender;
			extraBody.voice = options.voice;
		}
		return { extraBody: objCamelToSnake(extraBody) };
	};
	return merge({ speech: (model, options) => ({
		...options ? toUnSpeechOptions(options) : {},
		apiKey,
		baseURL,
		model: `microsoft/${model}`
	}) }, { voice: (options) => {
		if (baseURL.endsWith("v1/")) baseURL = baseURL.slice(0, -3);
		else if (baseURL.endsWith("v1")) baseURL = baseURL.slice(0, -2);
		return {
			query: `region=${options?.region}&provider=microsoft`,
			...options ? toUnSpeechOptions(options) : {},
			apiKey,
			baseURL
		};
	} });
}
/**
* [Volcengine / 火山引擎](https://www.volcengine.com/docs/6561/162929) provider for [UnSpeech](https://github.com/moeru-ai/unspeech)
* only.
*
* [UnSpeech](https://github.com/moeru-ai/unspeech) is a open-source project that provides a
* OpenAI-compatible audio & speech related API that can be used with various providers such
* as ElevenLabs, Azure TTS, Google TTS, etc.
*
* @param apiKey - Volcano Engine Speech Service Token
* @param baseURL - UnSpeech Instance URL
* @returns SpeechProviderWithExtraOptions
*/
function createUnVolcengine(apiKey, baseURL = "http://localhost:5933/v1/") {
	const toUnSpeechOptions = (options) => {
		const extraBody = { app: {
			appid: options.app?.appId,
			token: apiKey
		} };
		if (typeof options.app !== "undefined") extraBody.app = {
			...options.app,
			appid: options.app?.appId,
			token: apiKey
		};
		if (typeof options.user !== "undefined") extraBody.user = options.user;
		if (typeof options.audio !== "undefined") extraBody.audio = options.audio;
		return { extraBody: objCamelToSnake(extraBody) };
	};
	return merge({ speech: (model, options) => ({
		...options ? toUnSpeechOptions(options) : {},
		apiKey,
		baseURL,
		model: `volcengine/${model}`
	}) }, { voice: (options) => {
		if (baseURL.endsWith("v1/")) baseURL = baseURL.slice(0, -3);
		else if (baseURL.endsWith("v1")) baseURL = baseURL.slice(0, -2);
		return {
			query: "provider=volcengine",
			...options ? toUnSpeechOptions(options) : {},
			apiKey,
			baseURL
		};
	} });
}
async function listVoices$1(options) {
	return (options.fetch ?? globalThis.fetch)(requestURL(options.query ? `api/voices?${options.query}` : "api/voices", options.baseURL), {
		headers: requestHeaders({ ...options.headers }, options.apiKey),
		method: "GET",
		signal: options.abortSignal
	}).then(responseJSON).then(({ voices }) => voices);
}
//#endregion
//#region ../../node_modules/.pnpm/async-mutex@0.5.0/node_modules/async-mutex/index.mjs
var E_CANCELED = /* @__PURE__ */ new Error("request for lock canceled");
var __awaiter$2 = function(thisArg, _arguments, P, generator) {
	function adopt(value) {
		return value instanceof P ? value : new P(function(resolve) {
			resolve(value);
		});
	}
	return new (P || (P = Promise))(function(resolve, reject) {
		function fulfilled(value) {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		}
		function rejected(value) {
			try {
				step(generator["throw"](value));
			} catch (e) {
				reject(e);
			}
		}
		function step(result) {
			result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
		}
		step((generator = generator.apply(thisArg, _arguments || [])).next());
	});
};
var Semaphore = class {
	constructor(_value, _cancelError = E_CANCELED) {
		this._value = _value;
		this._cancelError = _cancelError;
		this._queue = [];
		this._weightedWaiters = [];
	}
	acquire(weight = 1, priority = 0) {
		if (weight <= 0) throw new Error(`invalid weight ${weight}: must be positive`);
		return new Promise((resolve, reject) => {
			const task = {
				resolve,
				reject,
				weight,
				priority
			};
			const i = findIndexFromEnd(this._queue, (other) => priority <= other.priority);
			if (i === -1 && weight <= this._value) this._dispatchItem(task);
			else this._queue.splice(i + 1, 0, task);
		});
	}
	runExclusive(callback_1) {
		return __awaiter$2(this, arguments, void 0, function* (callback, weight = 1, priority = 0) {
			const [value, release] = yield this.acquire(weight, priority);
			try {
				return yield callback(value);
			} finally {
				release();
			}
		});
	}
	waitForUnlock(weight = 1, priority = 0) {
		if (weight <= 0) throw new Error(`invalid weight ${weight}: must be positive`);
		if (this._couldLockImmediately(weight, priority)) return Promise.resolve();
		else return new Promise((resolve) => {
			if (!this._weightedWaiters[weight - 1]) this._weightedWaiters[weight - 1] = [];
			insertSorted(this._weightedWaiters[weight - 1], {
				resolve,
				priority
			});
		});
	}
	isLocked() {
		return this._value <= 0;
	}
	getValue() {
		return this._value;
	}
	setValue(value) {
		this._value = value;
		this._dispatchQueue();
	}
	release(weight = 1) {
		if (weight <= 0) throw new Error(`invalid weight ${weight}: must be positive`);
		this._value += weight;
		this._dispatchQueue();
	}
	cancel() {
		this._queue.forEach((entry) => entry.reject(this._cancelError));
		this._queue = [];
	}
	_dispatchQueue() {
		this._drainUnlockWaiters();
		while (this._queue.length > 0 && this._queue[0].weight <= this._value) {
			this._dispatchItem(this._queue.shift());
			this._drainUnlockWaiters();
		}
	}
	_dispatchItem(item) {
		const previousValue = this._value;
		this._value -= item.weight;
		item.resolve([previousValue, this._newReleaser(item.weight)]);
	}
	_newReleaser(weight) {
		let called = false;
		return () => {
			if (called) return;
			called = true;
			this.release(weight);
		};
	}
	_drainUnlockWaiters() {
		if (this._queue.length === 0) for (let weight = this._value; weight > 0; weight--) {
			const waiters = this._weightedWaiters[weight - 1];
			if (!waiters) continue;
			waiters.forEach((waiter) => waiter.resolve());
			this._weightedWaiters[weight - 1] = [];
		}
		else {
			const queuedPriority = this._queue[0].priority;
			for (let weight = this._value; weight > 0; weight--) {
				const waiters = this._weightedWaiters[weight - 1];
				if (!waiters) continue;
				const i = waiters.findIndex((waiter) => waiter.priority <= queuedPriority);
				(i === -1 ? waiters : waiters.splice(0, i)).forEach(((waiter) => waiter.resolve()));
			}
		}
	}
	_couldLockImmediately(weight, priority) {
		return (this._queue.length === 0 || this._queue[0].priority < priority) && weight <= this._value;
	}
};
function insertSorted(a, v) {
	const i = findIndexFromEnd(a, (other) => v.priority <= other.priority);
	a.splice(i + 1, 0, v);
}
function findIndexFromEnd(a, predicate) {
	for (let i = a.length - 1; i >= 0; i--) if (predicate(a[i])) return i;
	return -1;
}
var __awaiter$1 = function(thisArg, _arguments, P, generator) {
	function adopt(value) {
		return value instanceof P ? value : new P(function(resolve) {
			resolve(value);
		});
	}
	return new (P || (P = Promise))(function(resolve, reject) {
		function fulfilled(value) {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		}
		function rejected(value) {
			try {
				step(generator["throw"](value));
			} catch (e) {
				reject(e);
			}
		}
		function step(result) {
			result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
		}
		step((generator = generator.apply(thisArg, _arguments || [])).next());
	});
};
var Mutex = class {
	constructor(cancelError) {
		this._semaphore = new Semaphore(1, cancelError);
	}
	acquire() {
		return __awaiter$1(this, arguments, void 0, function* (priority = 0) {
			const [, releaser] = yield this._semaphore.acquire(1, priority);
			return releaser;
		});
	}
	runExclusive(callback, priority = 0) {
		return this._semaphore.runExclusive(() => callback(), 1, priority);
	}
	isLocked() {
		return this._semaphore.isLocked();
	}
	waitForUnlock(priority = 0) {
		return this._semaphore.waitForUnlock(1, priority);
	}
	release() {
		if (this._semaphore.isLocked()) this._semaphore.release();
	}
	cancel() {
		return this._semaphore.cancel();
	}
};
//#endregion
//#region ../../packages/stage-ui/src/composables/use-inference-status.ts
var statusMap = reactive(/* @__PURE__ */ new Map());
/**
* Update the status of an inference model.
* Called by adapters to push state changes into the shared status map.
*/
function updateInferenceStatus(modelId, update) {
	const existing = statusMap.get(modelId);
	if (existing) Object.assign(existing, update);
	else statusMap.set(modelId, {
		modelId,
		state: "idle",
		device: "unknown",
		...update
	});
}
/**
* Remove a model from the status map (e.g. when unloaded).
*/
function removeInferenceStatus(modelId) {
	statusMap.delete(modelId);
}
//#endregion
//#region ../../packages/stage-ui/src/libs/inference/constants.ts
/** Short model identifiers used in adapter state tracking and logging */
var MODEL_NAMES = {
	KOKORO: "kokoro-82m",
	WHISPER: "whisper-large-v3-turbo",
	BG_REMOVAL: "modnet"
};
var TIMEOUTS = {
	KOKORO_LOAD: 12e4,
	KOKORO_GENERATE: 12e4,
	WHISPER_LOAD: 18e4,
	WHISPER_TRANSCRIBE: 12e4,
	BG_REMOVAL_LOAD: 12e4,
	BG_REMOVAL_PROCESS: 6e4
};
/** Base delay in ms between restart attempts (multiplied by attempt number) */
var RESTART_DELAY_MS = 1e3;
//#endregion
//#region ../../packages/stage-ui/src/libs/inference/gpu-resource-coordinator.ts
var WARNING_THRESHOLD = .8;
var CRITICAL_THRESHOLD = .95;
var BUDGET_SAFETY_FACTOR = .7;
function createGPUResourceCoordinator(estimatedVRAM) {
	const budget = estimatedVRAM > 0 ? estimatedVRAM * BUDGET_SAFETY_FACTOR : Number.POSITIVE_INFINITY;
	const allocations = /* @__PURE__ */ new Map();
	const pressureHandlers = /* @__PURE__ */ new Set();
	const deviceLossHandlers = /* @__PURE__ */ new Set();
	const deviceLossByModel = /* @__PURE__ */ new Map();
	let deviceLossTotal = 0;
	let lastDeviceLossEvent = null;
	function getAllocated() {
		let total = 0;
		for (const token of allocations.values()) total += token.bytes;
		return total;
	}
	function checkPressure() {
		if (budget === Number.POSITIVE_INFINITY) return;
		const ratio = getAllocated() / budget;
		if (ratio >= CRITICAL_THRESHOLD) for (const handler of pressureHandlers) handler("critical");
		else if (ratio >= WARNING_THRESHOLD) for (const handler of pressureHandlers) handler("warning");
	}
	function requestAllocation(modelId, estimatedBytes) {
		const existing = allocations.get(modelId);
		if (existing) {
			existing.bytes = estimatedBytes;
			existing.lastUsedAt = Date.now();
			checkPressure();
			return existing;
		}
		const token = {
			modelId,
			bytes: estimatedBytes,
			allocatedAt: Date.now(),
			lastUsedAt: Date.now()
		};
		allocations.set(modelId, token);
		checkPressure();
		return token;
	}
	function release(token) {
		allocations.delete(token.modelId);
	}
	function touch(modelId) {
		const token = allocations.get(modelId);
		if (token) token.lastUsedAt = Date.now();
	}
	function getUsage() {
		return {
			allocated: getAllocated(),
			budget: budget === Number.POSITIVE_INFINITY ? 0 : budget,
			models: Array.from(allocations.keys())
		};
	}
	function getLRUModel() {
		let oldest = null;
		for (const token of allocations.values()) if (!oldest || token.lastUsedAt < oldest.lastUsedAt) oldest = token;
		return oldest?.modelId ?? null;
	}
	function onMemoryPressure(handler) {
		pressureHandlers.add(handler);
		return () => pressureHandlers.delete(handler);
	}
	function recordDeviceLoss(event) {
		deviceLossTotal++;
		deviceLossByModel.set(event.modelId, (deviceLossByModel.get(event.modelId) ?? 0) + 1);
		lastDeviceLossEvent = event;
		for (const handler of deviceLossHandlers) handler(event);
	}
	function getDeviceLossMetrics() {
		return {
			totalCount: deviceLossTotal,
			byModel: Object.fromEntries(deviceLossByModel),
			lastEvent: lastDeviceLossEvent
		};
	}
	function onDeviceLoss(handler) {
		deviceLossHandlers.add(handler);
		return () => deviceLossHandlers.delete(handler);
	}
	return {
		requestAllocation,
		release,
		touch,
		getUsage,
		getLRUModel,
		onMemoryPressure,
		recordDeviceLoss,
		getDeviceLossMetrics,
		onDeviceLoss
	};
}
//#endregion
//#region ../../packages/stage-ui/src/libs/inference/protocol.ts
var counter = 0;
/** Generate a lightweight unique request ID */
function createRequestId() {
	return `req_${Date.now().toString(36)}_${(counter++).toString(36)}`;
}
var DEVICE_LOSS_PATTERNS = [
	"device was lost",
	"device lost",
	"gpu device lost",
	"gpudevice was invalidated",
	"gpudevice is invalid",
	"device destroyed",
	"gpu process crashed",
	"gpu process lost",
	"webgpu device is invalid"
];
/**
* Classify an unknown error into an `InferenceErrorCode`.
* Used by worker adapters to normalise caught exceptions.
*
* Specific error patterns (OOM, DEVICE_LOST, TIMEOUT) take priority
* over the `phase` hint. When no specific pattern matches, `phase`
* determines whether the code is `LOAD_FAILED` or `INFERENCE_FAILED`.
*/
function classifyError(error, phase) {
	const lower = (error instanceof Error ? error.message : String(error)).toLowerCase();
	if (lower.includes("out of memory") || lower.includes("allocation failed")) return "OOM";
	if (DEVICE_LOSS_PATTERNS.some((p) => lower.includes(p))) return "DEVICE_LOST";
	if (lower.includes("timeout")) return "TIMEOUT";
	if (phase === "load") return "LOAD_FAILED";
	if (phase === "inference") return "INFERENCE_FAILED";
	return "UNKNOWN";
}
/**
* Best-effort classification of a device-loss reason from an error message
* or a `GPUDeviceLostInfo`-shaped object. 'destroyed' implies intentional
* termination (no recovery); 'unknown' implies a transient event that may
* be recoverable via adapter restart or WASM fallback.
*/
function classifyDeviceLossReason(error) {
	if (error && typeof error === "object" && "reason" in error) {
		if (error.reason === "destroyed") return "destroyed";
		return "unknown";
	}
	if ((error instanceof Error ? error.message : String(error)).toLowerCase().includes("destroyed")) return "destroyed";
	return "unknown";
}
/**
* Canonical error thrown by inference adapters when an operation is
* cancelled via AbortSignal. Matches the DOM convention of `name === 'AbortError'`
* so existing `if (err.name === 'AbortError')` checks work unchanged.
*/
var InferenceAbortError = class extends Error {
	name = "AbortError";
	code = "CANCELLED";
	constructor(message = "The operation was aborted") {
		super(message);
	}
};
/** Throw `InferenceAbortError` if the signal is already aborted. */
function throwIfAborted(signal) {
	if (signal?.aborted) {
		const reason = signal.reason;
		if (reason instanceof Error) throw reason;
		throw new InferenceAbortError(typeof reason === "string" ? reason : void 0);
	}
}
//#endregion
//#region ../../packages/stage-ui/src/libs/inference/load-queue.ts
/**
* Model loading queue.
*
* Ensures only one model loads at a time to prevent bandwidth
* competition and GPU memory spikes. Higher priority loads
* are dequeued first.
*
* Default priorities: TTS = 10, ASR = 5, BackgroundRemoval = 1.
*
* Cancellation: pass an `AbortSignal` in `enqueueOptions` to `enqueue()`.
* When aborted, the entry is removed from the pending queue (if not yet
* active) and its promise is rejected with `InferenceAbortError`. If the
* entry is already running, the loader itself is responsible for honoring
* the same signal and rejecting accordingly — the queue cannot interrupt
* an in-flight async loader.
*/
function createLoadQueue() {
	const queue = [];
	let active = null;
	let running = false;
	function detachAbortHandler(entry) {
		if (entry.signal && entry.abortHandler) {
			entry.signal.removeEventListener("abort", entry.abortHandler);
			entry.abortHandler = void 0;
		}
	}
	async function processQueue() {
		if (running) return;
		running = true;
		while (queue.length > 0) {
			queue.sort((a, b) => b.priority - a.priority);
			const entry = queue.shift();
			if (entry.signal?.aborted) {
				detachAbortHandler(entry);
				const reason = entry.signal.reason;
				entry.reject(reason instanceof Error ? reason : new InferenceAbortError());
				continue;
			}
			active = entry.modelId;
			try {
				const result = await entry.loader();
				detachAbortHandler(entry);
				entry.resolve(result);
			} catch (error) {
				detachAbortHandler(entry);
				entry.reject(error);
			}
		}
		active = null;
		running = false;
	}
	function enqueue(modelId, priority, loader, options) {
		return new Promise((resolve, reject) => {
			const entry = {
				modelId,
				priority,
				loader,
				resolve,
				reject,
				signal: options?.signal
			};
			if (options?.signal) {
				if (options.signal.aborted) {
					const reason = options.signal.reason;
					reject(reason instanceof Error ? reason : new InferenceAbortError());
					return;
				}
				entry.abortHandler = () => {
					const idx = queue.indexOf(entry);
					if (idx >= 0) {
						queue.splice(idx, 1);
						const reason = options.signal.reason;
						reject(reason instanceof Error ? reason : new InferenceAbortError());
					}
				};
				options.signal.addEventListener("abort", entry.abortHandler);
			}
			queue.push(entry);
			processQueue();
		});
	}
	return {
		enqueue,
		get pending() {
			return queue.map((e) => e.modelId);
		},
		get active() {
			return active;
		}
	};
}
var LOAD_PRIORITY = {
	TTS: 10,
	ASR: 5,
	BACKGROUND_REMOVAL: 1
};
//#endregion
//#region ../../packages/stage-ui/src/libs/inference/coordinator.ts
var coordinator = null;
var loadQueue = null;
/**
* Get the global GPU resource coordinator.
* Initializes lazily from cached WebGPU capabilities.
*/
function getGPUCoordinator() {
	if (!coordinator) {
		coordinator = createGPUResourceCoordinator(getCachedWebGPUCapabilities()?.estimatedVRAM ?? 0);
		coordinator.onMemoryPressure((level) => {
			const usage = coordinator.getUsage();
			console.warn(`[GPU] Memory pressure: ${level} — ${Math.round(usage.allocated / 1024 / 1024)}MB / ${Math.round(usage.budget / 1024 / 1024)}MB (models: ${usage.models.join(", ")})`);
		});
	}
	return coordinator;
}
/**
* Get the global model load queue.
* Ensures only one model loads at a time to prevent
* bandwidth competition and GPU memory spikes.
*/
function getLoadQueue() {
	if (!loadQueue) loadQueue = createLoadQueue();
	return loadQueue;
}
var MODEL_VRAM_ESTIMATES = {
	"kokoro-fp32-webgpu": 330 * 1024 * 1024,
	"kokoro-fp16-webgpu": 165 * 1024 * 1024,
	"kokoro-fp32": 330 * 1024 * 1024,
	"kokoro-fp16": 165 * 1024 * 1024,
	"kokoro-q8": 82 * 1024 * 1024,
	"kokoro-q4": 41 * 1024 * 1024,
	"kokoro-q4f16": 41 * 1024 * 1024,
	[MODEL_NAMES.WHISPER]: 800 * 1024 * 1024,
	[MODEL_NAMES.BG_REMOVAL]: 25 * 1024 * 1024
};
//#endregion
//#region ../../packages/stage-ui/src/libs/inference/adapters/kokoro.ts
var LOAD_MODEL_TIMEOUT = TIMEOUTS.KOKORO_LOAD;
var GENERATE_TIMEOUT = TIMEOUTS.KOKORO_GENERATE;
/**
* Encode raw PCM Float32Array samples into a WAV ArrayBuffer.
* This runs on the main thread — intentionally lightweight (just header + int16 conversion).
*/
function encodeWav(samples, sampleRate, numChannels = 1) {
	const bitsPerSample = 16;
	const bytesPerSample = bitsPerSample / 8;
	const dataLength = samples.length * bytesPerSample;
	const headerLength = 44;
	const buffer = new ArrayBuffer(headerLength + dataLength);
	const view = new DataView(buffer);
	writeString(view, 0, "RIFF");
	view.setUint32(4, 36 + dataLength, true);
	writeString(view, 8, "WAVE");
	writeString(view, 12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, numChannels, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, sampleRate * numChannels * bytesPerSample, true);
	view.setUint16(32, numChannels * bytesPerSample, true);
	view.setUint16(34, bitsPerSample, true);
	writeString(view, 36, "data");
	view.setUint32(40, dataLength, true);
	const output = new Int16Array(buffer, headerLength);
	for (let i = 0; i < samples.length; i++) {
		const s = Math.max(-1, Math.min(1, samples[i]));
		output[i] = s < 0 ? s * 32768 : s * 32767;
	}
	return buffer;
}
function writeString(view, offset, str) {
	for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
}
/**
* Wait for a specific message type from the worker, filtered by requestId.
* Calls `callback` for interleaved messages (e.g. progress).
*
* If `signal` is provided and aborts, the returned Promise rejects with
* `InferenceAbortError` and a `cancel` message is sent to the worker so
* it can discard the result when it eventually arrives.
*/
function waitForWorkerMessage(worker, requestId, targetType, timeout, callback, signal) {
	return new Promise((resolve, reject) => {
		let timeoutId;
		let abortListener = null;
		const cleanup = () => {
			if (timeoutId !== void 0) clearTimeout(timeoutId);
			worker.removeEventListener("message", handler);
			if (abortListener && signal) signal.removeEventListener("abort", abortListener);
		};
		const handler = (event) => {
			if (event.data.requestId !== requestId) return;
			if (event.data.type === targetType) {
				cleanup();
				resolve(event.data);
			} else if (event.data.type === "error") {
				cleanup();
				if (event.data.payload?.code === "CANCELLED") reject(new InferenceAbortError(event.data.payload?.message));
				else reject(new Error(event.data.payload?.message ?? "Worker error"));
			} else callback?.(event.data);
		};
		worker.addEventListener("message", handler);
		timeoutId = setTimeout(() => {
			cleanup();
			reject(/* @__PURE__ */ new Error(`Kokoro: timeout after ${timeout}ms waiting for '${targetType}'`));
		}, timeout);
		if (signal) {
			if (signal.aborted) {
				cleanup();
				worker.postMessage({
					type: "cancel",
					requestId: createRequestId(),
					targetRequestId: requestId
				});
				reject(new InferenceAbortError(typeof signal.reason === "string" ? signal.reason : void 0));
				return;
			}
			abortListener = () => {
				cleanup();
				worker.postMessage({
					type: "cancel",
					requestId: createRequestId(),
					targetRequestId: requestId
				});
				const reason = signal.reason;
				reject(reason instanceof Error ? reason : new InferenceAbortError(typeof reason === "string" ? reason : void 0));
			};
			signal.addEventListener("abort", abortListener);
		}
	});
}
function createKokoroAdapter() {
	let worker = null;
	let state = "idle";
	let voices = null;
	let restartAttempts = 0;
	let allocationToken = null;
	let currentModelStatusId = null;
	let errorListener = null;
	let lastManifest = null;
	let deviceLossCount = 0;
	const operationMutex = new Mutex();
	const lifecycleMutex = new Mutex();
	function initializeWorker() {
		worker = new Worker(new URL(
			/* @vite-ignore */
			"" + new URL("worker-B8_JIvqd.js", import.meta.url).href,
			"" + import.meta.url
		), { type: "module" });
		errorListener = (event) => handleWorkerError(event);
		worker.addEventListener("error", errorListener);
	}
	function handleWorkerError(event) {
		state = "error";
		operationMutex.cancel();
		if (classifyError(event instanceof Error ? event : event.error ?? event) === "DEVICE_LOST") {
			deviceLossCount++;
			getGPUCoordinator().recordDeviceLoss({
				modelId: currentModelStatusId ?? MODEL_NAMES.KOKORO,
				reason: classifyDeviceLossReason(event instanceof Error ? event : event.error ?? event),
				occurredAt: Date.now()
			});
		}
		destroyWorker();
		scheduleRestart();
	}
	function destroyWorker() {
		if (worker) {
			if (errorListener) worker.removeEventListener("error", errorListener);
			errorListener = null;
			worker.terminate();
			worker = null;
		}
	}
	function scheduleRestart() {
		if (restartAttempts >= 3) {
			console.error(`[KokoroAdapter] Max restart attempts (3) reached.`);
			state = "terminated";
			return;
		}
		restartAttempts++;
		const delay = RESTART_DELAY_MS * restartAttempts;
		console.warn(`[KokoroAdapter] Restarting in ${delay}ms (attempt ${restartAttempts}/3)`);
		setTimeout(() => {
			ensureStarted().catch((err) => {
				console.error("[KokoroAdapter] Restart failed:", err);
			});
		}, delay);
	}
	function onSuccess() {
		restartAttempts = 0;
	}
	async function ensureStarted() {
		await lifecycleMutex.runExclusive(async () => {
			if (!worker) {
				initializeWorker();
				state = "idle";
			}
		});
	}
	async function loadModel(quantization, device, options) {
		let effectiveDevice = device;
		if (device === "webgpu" && deviceLossCount >= 2) {
			console.warn(`[KokoroAdapter] ${deviceLossCount} device-loss events recorded, promoting load from webgpu to wasm.`);
			effectiveDevice = "wasm";
		}
		throwIfAborted(options?.signal);
		await ensureStarted();
		return defaultPerfTracer.withMeasure("inference", "kokoro-load-model", () => operationMutex.runExclusive(async () => {
			throwIfAborted(options?.signal);
			state = "loading";
			const modelStatusId = `kokoro-${quantization}`;
			if (currentModelStatusId && currentModelStatusId !== modelStatusId) removeInferenceStatus(currentModelStatusId);
			currentModelStatusId = modelStatusId;
			updateInferenceStatus(modelStatusId, {
				state: "downloading",
				device: effectiveDevice
			});
			return getLoadQueue().enqueue(modelStatusId, LOAD_PRIORITY.TTS, async () => {
				throwIfAborted(options?.signal);
				const requestId = createRequestId();
				const readyPromise = waitForWorkerMessage(worker, requestId, "model-ready", LOAD_MODEL_TIMEOUT, (data) => {
					if (data.type === "progress") {
						const payload = data.payload;
						const progress = {
							phase: payload.phase ?? "download",
							percent: payload.percent ?? -1,
							message: payload.message,
							file: payload.file,
							loaded: payload.loaded,
							total: payload.total
						};
						updateInferenceStatus(modelStatusId, { progress });
						options?.onProgress?.(progress);
					}
				}, options?.signal);
				worker.postMessage({
					type: "load-model",
					requestId,
					modelId: MODEL_NAMES.KOKORO,
					device: effectiveDevice,
					dtype: quantization
				});
				const response = await readyPromise;
				voices = response.metadata?.voices ?? null;
				const coordinator = getGPUCoordinator();
				if (allocationToken) coordinator.release(allocationToken);
				const estimated = MODEL_VRAM_ESTIMATES[`kokoro-${quantization}`] ?? 165 * 1024 * 1024;
				allocationToken = coordinator.requestAllocation(`kokoro-${quantization}`, estimated);
				lastManifest = {
					quantization,
					device: response.device ?? effectiveDevice
				};
				state = "ready";
				updateInferenceStatus(modelStatusId, {
					state: "ready",
					device: response.device ?? effectiveDevice
				});
				onSuccess();
				if (!voices) throw new Error("Kokoro worker did not return voice metadata");
				return voices;
			}, { signal: options?.signal });
		}), {
			quantization,
			device: effectiveDevice
		}).catch((error) => {
			if (error?.name === "AbortError") throw error;
			handleWorkerError(error instanceof Error ? error : new Error(String(error)));
			throw error;
		});
	}
	async function generate(text, voice, options) {
		throwIfAborted(options?.signal);
		const notReadyError = /* @__PURE__ */ new Error("Model not loaded. Call loadModel() first.");
		return defaultPerfTracer.withMeasure("inference", "kokoro-generate", () => operationMutex.runExclusive(async () => {
			throwIfAborted(options?.signal);
			if (!worker || state !== "ready") throw notReadyError;
			if (allocationToken) getGPUCoordinator().touch(allocationToken.modelId);
			state = "running";
			const requestId = createRequestId();
			const resultPromise = waitForWorkerMessage(worker, requestId, "inference-result", GENERATE_TIMEOUT, void 0, options?.signal);
			worker.postMessage({
				type: "run-inference",
				requestId,
				input: {
					action: "generate",
					text,
					voice
				}
			});
			const output = (await resultPromise).output;
			if (output.action === "generate") {
				state = "ready";
				onSuccess();
				return encodeWav(output.samples, output.samplingRate);
			}
			const errorCode = classifyError(/* @__PURE__ */ new Error("Unexpected output action"));
			throw new Error(`[${errorCode}] Unexpected output action: ${output.action}`);
		}), {
			text: text.slice(0, 50),
			voice
		}).catch((error) => {
			if (error === notReadyError) throw error;
			handleWorkerError(error instanceof Error ? error : new Error(String(error)));
			throw error;
		});
	}
	function getVoices() {
		if (!voices) throw new Error("Model not loaded. Call loadModel() first.");
		return voices;
	}
	function terminateAdapter() {
		operationMutex.cancel();
		destroyWorker();
		if (allocationToken) {
			removeInferenceStatus(allocationToken.modelId);
			getGPUCoordinator().release(allocationToken);
			allocationToken = null;
		}
		voices = null;
		state = "terminated";
	}
	return {
		loadModel,
		generate,
		getVoices,
		terminate: terminateAdapter,
		get state() {
			return state;
		},
		get manifest() {
			return lastManifest;
		},
		get deviceLossCount() {
			return deviceLossCount;
		}
	};
}
var globalAdapter = null;
var singletonMutex = new Mutex();
/**
* Get the global Kokoro adapter instance.
* Creates and starts the worker on first call.
* Automatically re-creates the adapter if it has entered a terminal state
* ('terminated' or 'error' after max restarts exhausted).
*/
async function getKokoroAdapter() {
	return singletonMutex.runExclusive(async () => {
		if (!globalAdapter || globalAdapter.state === "terminated" || globalAdapter.state === "error") globalAdapter = createKokoroAdapter();
		return globalAdapter;
	});
}
//#endregion
//#region ../../packages/stage-ui/src/workers/kokoro/constants.ts
/**
* Available Kokoro models with their platform requirements
*/
var KOKORO_MODELS = [
	{
		id: "fp16-webgpu",
		name: "FP16 (WebGPU)",
		platform: "webgpu",
		quantization: "fp16",
		descriptionKey: "settings.pages.providers.provider.kokoro-local.models.fp16-webgpu.description"
	},
	{
		id: "fp32-webgpu",
		name: "FP32 (WebGPU)",
		platform: "webgpu",
		quantization: "fp32",
		descriptionKey: "settings.pages.providers.provider.kokoro-local.models.fp32-webgpu.description"
	},
	{
		id: "fp32",
		name: "FP32 (WASM)",
		platform: "wasm",
		quantization: "fp32",
		descriptionKey: "settings.pages.providers.provider.kokoro-local.models.fp32.description"
	},
	{
		id: "fp16",
		name: "FP16 (WASM)",
		platform: "wasm",
		quantization: "fp16",
		descriptionKey: "settings.pages.providers.provider.kokoro-local.models.fp16.description"
	},
	{
		id: "q8",
		name: "Q8 (WASM)",
		platform: "wasm",
		quantization: "q8",
		descriptionKey: "settings.pages.providers.provider.kokoro-local.models.q8.description"
	},
	{
		id: "q4",
		name: "Q4 (WASM)",
		platform: "wasm",
		quantization: "q4",
		descriptionKey: "settings.pages.providers.provider.kokoro-local.models.q4.description"
	},
	{
		id: "q4f16",
		name: "Q4F16 (WASM)",
		platform: "wasm",
		quantization: "q4f16",
		descriptionKey: "settings.pages.providers.provider.kokoro-local.models.q4f16.description"
	}
];
/**
* Convert Kokoro models to ModelInfo array
* @param hasWebGPU - Whether WebGPU is available (filters out WebGPU models if false)
* @param t - Optional translation function for i18n support
* @param fp16Supported - Whether fp16 shader operations are supported (filters out fp16-webgpu if false)
* @returns Array of ModelInfo objects
*/
function kokoroModelsToModelInfo(hasWebGPU, t, fp16Supported) {
	return KOKORO_MODELS.filter((model) => {
		if (model.platform === "webgpu" && !hasWebGPU) return false;
		if (model.id === "fp16-webgpu" && !fp16Supported) return false;
		return true;
	}).map((model) => ({
		id: model.id,
		name: model.name,
		provider: "kokoro-local",
		description: t ? t(model.descriptionKey) : model.descriptionKey
	}));
}
/**
* Get the default model based on WebGPU availability
* @param hasWebGPU - Whether WebGPU is available
* @returns The default model to use
*/
function getDefaultKokoroModel(hasWebGPU, fp16Supported) {
	if (hasWebGPU) return fp16Supported ? "fp16-webgpu" : "fp32-webgpu";
	return "q4f16";
}
//#endregion
//#region ../../packages/stage-ui/src/stores/providers/converters.ts
function getCategoryFromTasks(tasks) {
	if (tasks.some((task) => [
		"speech-to-text",
		"automatic-speech-recognition",
		"asr",
		"stt"
	].includes(task.toLowerCase()))) return "transcription";
	if (tasks.some((task) => [
		"text-to-speech",
		"speech",
		"tts"
	].includes(task.toLowerCase()))) return "speech";
	if (tasks.some((task) => ["embed", "embedding"].includes(task.toLowerCase()))) return "embed";
	return "chat";
}
function extractSchemaDefaults(definition, t) {
	const defaults = {};
	try {
		const schema = definition.createProviderConfig({ t });
		const shape = schema?.shape;
		if (shape && typeof shape === "object") for (const [key, fieldSchema] of Object.entries(shape)) {
			const parsedField = fieldSchema?.safeParse?.(void 0);
			if (parsedField?.success) defaults[key] = parsedField.data;
		}
		const parsed = schema?.safeParse?.({});
		if (parsed?.success && typeof parsed.data === "object" && parsed.data !== null) Object.assign(defaults, parsed.data);
	} catch {}
	return defaults;
}
function buildConfigValidationResult(plan) {
	const invalidSteps = plan.steps.filter((step) => step.kind === "config" && step.status === "invalid");
	if (invalidSteps.length === 0) return {
		errors: [],
		reason: "",
		valid: true
	};
	const reasons = invalidSteps.map((step) => step.reason).filter(Boolean);
	return {
		errors: invalidSteps.map((step) => new Error(step.reason || `${step.id} is invalid`)),
		reason: reasons.join("; "),
		valid: false
	};
}
function mapModelsToMetadataModels(providerId, models) {
	return models.map((model) => {
		return {
			id: model.id,
			name: model.name || model.display_name || model.id,
			provider: providerId,
			description: model.description || "",
			contextLength: model.context_length || 0,
			deprecated: false
		};
	});
}
function appendUniqueReason(reasons, next) {
	if (!next) return;
	if (!reasons.includes(next)) reasons.push(next);
}
function convertProviderDefinitionToMetadata(definition, t, options = {}) {
	const keyExtractor = (input) => input;
	const category = getCategoryFromTasks(definition.tasks);
	const schemaDefaults = extractSchemaDefaults(definition, t);
	return {
		id: definition.id,
		order: definition.order,
		category,
		tasks: definition.tasks,
		nameKey: definition.nameLocalize({ t: keyExtractor }),
		name: definition.name,
		descriptionKey: definition.descriptionLocalize({ t: keyExtractor }),
		description: definition.description,
		icon: definition.icon,
		iconColor: definition.iconColor,
		iconImage: definition.iconImage,
		isAvailableBy: definition.isAvailableBy,
		requiresCredentials: definition.requiresCredentials,
		onboardingFields: definition.onboardingFields?.({ t }),
		defaultOptions: () => {
			if (Object.keys(schemaDefaults).length > 0) return { ...schemaDefaults };
			return options.fallbackDefaultOptions?.() || {};
		},
		createProvider: async (config) => await definition.createProvider(config),
		capabilities: {
			listModels: definition.extraMethods?.listModels ? async (config) => {
				const provider = await definition.createProvider(config);
				try {
					const models = await definition.extraMethods.listModels(config, provider);
					return mapModelsToMetadataModels(definition.id, models);
				} finally {
					await provider.dispose?.();
				}
			} : async (config) => {
				const provider = await definition.createProvider(config);
				try {
					if (isModelProvider(provider)) {
						const models = await listModels$1(provider.model());
						return mapModelsToMetadataModels(definition.id, models);
					}
					const baseUrl = typeof config.baseUrl === "string" ? config.baseUrl.trim() : "";
					const apiKey = typeof config.apiKey === "string" ? config.apiKey.trim() : "";
					if (!baseUrl) return [];
					const models = await listModels$1({
						baseURL: baseUrl,
						...apiKey ? { apiKey } : {}
					});
					return mapModelsToMetadataModels(definition.id, models);
				} catch {
					return [];
				} finally {
					await provider.dispose?.();
				}
			},
			listVoices: definition.extraMethods?.listVoices ? async (config) => {
				const provider = await definition.createProvider(config);
				try {
					return await definition.extraMethods.listVoices(config, provider);
				} finally {
					await provider.dispose?.();
				}
			} : void 0,
			loadModel: definition.extraMethods?.loadModel ? async (config, hooks) => {
				const provider = await definition.createProvider(config);
				try {
					await definition.extraMethods.loadModel(config, provider, hooks);
				} finally {
					await provider.dispose?.();
				}
			} : void 0
		},
		validators: {
			chatPingCheckAvailable: !definition.disableChatPingCheckUI && (definition.validators?.validateProvider || []).some((creator) => creator({ t }).id.includes("check-chat-completions")),
			validateProviderConfig: async (config, options) => {
				if (options?.onlyChatPingCheck) {
					const plan = getValidatorsOfProvider({
						definition,
						config,
						schemaDefaults,
						contextOptions: { t }
					});
					plan.configValidators = [];
					plan.providerValidators = plan.providerValidators.filter((v) => v.id.includes(CHAT_COMPLETIONS_VALIDATOR_ID));
					plan.steps = plan.steps.filter((s) => s.id.includes(CHAT_COMPLETIONS_VALIDATOR_ID));
					if (plan.providerValidators.length === 0) return {
						errors: [],
						reason: "",
						valid: true
					};
					await validateProvider(plan, { t });
					const invalidSteps = plan.steps.filter((step) => step.status === "invalid");
					return {
						errors: invalidSteps.map((step) => new Error(step.reason || `${step.id} is invalid`)),
						reason: invalidSteps.map((step) => step.reason).filter(Boolean).join("; "),
						valid: invalidSteps.length === 0
					};
				}
				const plan = getValidatorsOfProvider({
					definition,
					config,
					schemaDefaults,
					contextOptions: { t }
				});
				if (options?.skipChatPingCheck) {
					plan.providerValidators = plan.providerValidators.filter((v) => !v.id.includes(CHAT_COMPLETIONS_VALIDATOR_ID));
					plan.steps = plan.steps.filter((s) => !s.id.includes(CHAT_COMPLETIONS_VALIDATOR_ID));
				}
				if (plan.shouldValidate) {
					await validateProvider(plan, { t });
					const invalidSteps = plan.steps.filter((step) => step.status === "invalid");
					if (invalidSteps.length === 0) return {
						errors: [],
						reason: "",
						valid: true
					};
					const reasons = invalidSteps.map((step) => step.reason).filter(Boolean);
					const hasMissingBaseUrlError = reasons.some((reason) => reason.includes("Base URL is required"));
					const defaultBaseUrl = typeof schemaDefaults.baseUrl === "string" ? schemaDefaults.baseUrl.trim() : "";
					if (hasMissingBaseUrlError && defaultBaseUrl) appendUniqueReason(reasons, `Default to ${defaultBaseUrl}.`);
					if (invalidSteps.some((step) => step.id === "openai-compatible:check-connectivity")) {
						const troubleshooting = definition.business?.({ t })?.troubleshooting?.validators?.openaiCompatibleCheckConnectivity?.content || "";
						if (troubleshooting) appendUniqueReason(reasons, troubleshooting);
					}
					return {
						errors: invalidSteps.map((step) => new Error(step.reason || `${step.id} is invalid`)),
						reason: reasons.join("; "),
						valid: false
					};
				}
				await validateProvider(plan, { t });
				return buildConfigValidationResult(plan);
			}
		},
		transcriptionFeatures: definition.capabilities?.transcription ? {
			supportsGenerate: definition.capabilities.transcription.generateOutput,
			supportsStreamOutput: definition.capabilities.transcription.streamOutput,
			supportsStreamInput: definition.capabilities.transcription.streamInput
		} : void 0
	};
}
function convertProviderDefinitionsToMetadata(definitions, t, currentMetadata) {
	const translated = {};
	for (const definition of definitions) translated[definition.id] = convertProviderDefinitionToMetadata(definition, t, { fallbackDefaultOptions: currentMetadata[definition.id]?.defaultOptions });
	return translated;
}
//#endregion
//#region ../../packages/stage-ui/src/stores/providers/elevenlabs/list-models.ts
var models = [
	{
		model_id: "eleven_multilingual_v2",
		name: "Eleven Multilingual v2",
		can_be_finetuned: true,
		can_do_text_to_speech: true,
		can_do_voice_conversion: false,
		can_use_style: true,
		can_use_speaker_boost: true,
		serves_pro_voices: false,
		token_cost_factor: 1,
		description: "Our most life-like, emotionally rich mode in 29 languages. Best for voice overs, audiobooks, post-production, or any other content creation needs.",
		requires_alpha_access: false,
		max_characters_request_free_user: 1e4,
		max_characters_request_subscribed_user: 1e4,
		maximum_text_length_per_request: 1e4,
		languages: [
			{
				language_id: "en",
				name: "English"
			},
			{
				language_id: "ja",
				name: "Japanese"
			},
			{
				language_id: "zh",
				name: "Chinese"
			},
			{
				language_id: "de",
				name: "German"
			},
			{
				language_id: "hi",
				name: "Hindi"
			},
			{
				language_id: "fr",
				name: "French"
			},
			{
				language_id: "ko",
				name: "Korean"
			},
			{
				language_id: "pt",
				name: "Portuguese"
			},
			{
				language_id: "it",
				name: "Italian"
			},
			{
				language_id: "es",
				name: "Spanish"
			},
			{
				language_id: "id",
				name: "Indonesian"
			},
			{
				language_id: "nl",
				name: "Dutch"
			},
			{
				language_id: "tr",
				name: "Turkish"
			},
			{
				language_id: "fil",
				name: "Filipino"
			},
			{
				language_id: "pl",
				name: "Polish"
			},
			{
				language_id: "sv",
				name: "Swedish"
			},
			{
				language_id: "bg",
				name: "Bulgarian"
			},
			{
				language_id: "ro",
				name: "Romanian"
			},
			{
				language_id: "ar",
				name: "Arabic"
			},
			{
				language_id: "cs",
				name: "Czech"
			},
			{
				language_id: "el",
				name: "Greek"
			},
			{
				language_id: "fi",
				name: "Finnish"
			},
			{
				language_id: "hr",
				name: "Croatian"
			},
			{
				language_id: "ms",
				name: "Malay"
			},
			{
				language_id: "sk",
				name: "Slovak"
			},
			{
				language_id: "da",
				name: "Danish"
			},
			{
				language_id: "ta",
				name: "Tamil"
			},
			{
				language_id: "uk",
				name: "Ukrainian"
			},
			{
				language_id: "ru",
				name: "Russian"
			}
		],
		model_rates: { character_cost_multiplier: 1 },
		concurrency_group: "standard"
	},
	{
		model_id: "eleven_flash_v2_5",
		name: "Eleven Flash v2.5",
		can_be_finetuned: true,
		can_do_text_to_speech: true,
		can_do_voice_conversion: false,
		can_use_style: false,
		can_use_speaker_boost: false,
		serves_pro_voices: false,
		token_cost_factor: 1,
		description: "Our ultra low latency model in 32 languages. Ideal for conversational use cases.",
		requires_alpha_access: false,
		max_characters_request_free_user: 4e4,
		max_characters_request_subscribed_user: 4e4,
		maximum_text_length_per_request: 4e4,
		languages: [
			{
				language_id: "en",
				name: "English"
			},
			{
				language_id: "ja",
				name: "Japanese"
			},
			{
				language_id: "zh",
				name: "Chinese"
			},
			{
				language_id: "de",
				name: "German"
			},
			{
				language_id: "hi",
				name: "Hindi"
			},
			{
				language_id: "fr",
				name: "French"
			},
			{
				language_id: "ko",
				name: "Korean"
			},
			{
				language_id: "pt",
				name: "Portuguese"
			},
			{
				language_id: "it",
				name: "Italian"
			},
			{
				language_id: "es",
				name: "Spanish"
			},
			{
				language_id: "ru",
				name: "Russian"
			},
			{
				language_id: "id",
				name: "Indonesian"
			},
			{
				language_id: "nl",
				name: "Dutch"
			},
			{
				language_id: "tr",
				name: "Turkish"
			},
			{
				language_id: "fil",
				name: "Filipino"
			},
			{
				language_id: "pl",
				name: "Polish"
			},
			{
				language_id: "sv",
				name: "Swedish"
			},
			{
				language_id: "bg",
				name: "Bulgarian"
			},
			{
				language_id: "ro",
				name: "Romanian"
			},
			{
				language_id: "ar",
				name: "Arabic"
			},
			{
				language_id: "cs",
				name: "Czech"
			},
			{
				language_id: "el",
				name: "Greek"
			},
			{
				language_id: "fi",
				name: "Finnish"
			},
			{
				language_id: "hr",
				name: "Croatian"
			},
			{
				language_id: "ms",
				name: "Malay"
			},
			{
				language_id: "sk",
				name: "Slovak"
			},
			{
				language_id: "da",
				name: "Danish"
			},
			{
				language_id: "ta",
				name: "Tamil"
			},
			{
				language_id: "uk",
				name: "Ukrainian"
			},
			{
				language_id: "hu",
				name: "Hungarian"
			},
			{
				language_id: "no",
				name: "Norwegian"
			},
			{
				language_id: "vi",
				name: "Vietnamese"
			}
		],
		model_rates: { character_cost_multiplier: .5 },
		concurrency_group: "turbo"
	},
	{
		model_id: "eleven_turbo_v2_5",
		name: "Eleven Turbo v2.5",
		can_be_finetuned: true,
		can_do_text_to_speech: true,
		can_do_voice_conversion: false,
		can_use_style: false,
		can_use_speaker_boost: false,
		serves_pro_voices: false,
		token_cost_factor: 1,
		description: "Our high quality, low latency model in 32 languages. Best for developer use cases where speed matters and you need non-English languages.",
		requires_alpha_access: false,
		max_characters_request_free_user: 4e4,
		max_characters_request_subscribed_user: 4e4,
		maximum_text_length_per_request: 4e4,
		languages: [
			{
				language_id: "en",
				name: "English"
			},
			{
				language_id: "ja",
				name: "Japanese"
			},
			{
				language_id: "zh",
				name: "Chinese"
			},
			{
				language_id: "de",
				name: "German"
			},
			{
				language_id: "hi",
				name: "Hindi"
			},
			{
				language_id: "fr",
				name: "French"
			},
			{
				language_id: "ko",
				name: "Korean"
			},
			{
				language_id: "pt",
				name: "Portuguese"
			},
			{
				language_id: "it",
				name: "Italian"
			},
			{
				language_id: "es",
				name: "Spanish"
			},
			{
				language_id: "ru",
				name: "Russian"
			},
			{
				language_id: "id",
				name: "Indonesian"
			},
			{
				language_id: "nl",
				name: "Dutch"
			},
			{
				language_id: "tr",
				name: "Turkish"
			},
			{
				language_id: "fil",
				name: "Filipino"
			},
			{
				language_id: "pl",
				name: "Polish"
			},
			{
				language_id: "sv",
				name: "Swedish"
			},
			{
				language_id: "bg",
				name: "Bulgarian"
			},
			{
				language_id: "ro",
				name: "Romanian"
			},
			{
				language_id: "ar",
				name: "Arabic"
			},
			{
				language_id: "cs",
				name: "Czech"
			},
			{
				language_id: "el",
				name: "Greek"
			},
			{
				language_id: "fi",
				name: "Finnish"
			},
			{
				language_id: "hr",
				name: "Croatian"
			},
			{
				language_id: "ms",
				name: "Malay"
			},
			{
				language_id: "sk",
				name: "Slovak"
			},
			{
				language_id: "da",
				name: "Danish"
			},
			{
				language_id: "ta",
				name: "Tamil"
			},
			{
				language_id: "uk",
				name: "Ukrainian"
			},
			{
				language_id: "vi",
				name: "Vietnamese"
			},
			{
				language_id: "no",
				name: "Norwegian"
			},
			{
				language_id: "hu",
				name: "Hungarian"
			}
		],
		model_rates: { character_cost_multiplier: .5 },
		concurrency_group: "turbo"
	},
	{
		model_id: "eleven_turbo_v2",
		name: "Eleven Turbo v2",
		can_be_finetuned: true,
		can_do_text_to_speech: true,
		can_do_voice_conversion: false,
		can_use_style: false,
		can_use_speaker_boost: false,
		serves_pro_voices: false,
		token_cost_factor: 1,
		description: "Our English-only, low latency model. Best for developer use cases where speed matters and you only need English. Performance is on par with Turbo v2.5.",
		requires_alpha_access: false,
		max_characters_request_free_user: 3e4,
		max_characters_request_subscribed_user: 3e4,
		maximum_text_length_per_request: 3e4,
		languages: [{
			language_id: "en",
			name: "English"
		}],
		model_rates: { character_cost_multiplier: .5 },
		concurrency_group: "turbo"
	},
	{
		model_id: "eleven_flash_v2",
		name: "Eleven Flash v2",
		can_be_finetuned: true,
		can_do_text_to_speech: true,
		can_do_voice_conversion: false,
		can_use_style: false,
		can_use_speaker_boost: false,
		serves_pro_voices: false,
		token_cost_factor: 1,
		description: "Our ultra low latency model in english. Ideal for conversational use cases.",
		requires_alpha_access: false,
		max_characters_request_free_user: 3e4,
		max_characters_request_subscribed_user: 3e4,
		maximum_text_length_per_request: 3e4,
		languages: [{
			language_id: "en",
			name: "English"
		}],
		model_rates: { character_cost_multiplier: .5 },
		concurrency_group: "turbo"
	},
	{
		model_id: "eleven_english_sts_v2",
		name: "Eleven English v2",
		can_be_finetuned: false,
		can_do_text_to_speech: false,
		can_do_voice_conversion: true,
		can_use_style: true,
		can_use_speaker_boost: true,
		serves_pro_voices: false,
		token_cost_factor: 1,
		description: "Our state-of-the-art speech to speech model suitable for scenarios where you need maximum control over the content and prosody of your generations.",
		requires_alpha_access: false,
		max_characters_request_free_user: 5e3,
		max_characters_request_subscribed_user: 5e3,
		maximum_text_length_per_request: 5e3,
		languages: [{
			language_id: "en",
			name: "English"
		}],
		model_rates: { character_cost_multiplier: 1 },
		concurrency_group: "standard"
	},
	{
		model_id: "eleven_multilingual_v1",
		name: "Eleven Multilingual v1",
		can_be_finetuned: false,
		can_do_text_to_speech: true,
		can_do_voice_conversion: false,
		can_use_style: false,
		can_use_speaker_boost: false,
		serves_pro_voices: false,
		token_cost_factor: 1,
		description: "Our first Multilingual model, capability of generating speech in 10 languages. Now outclassed by Multilingual v2 (for content creation) and Turbo v2.5 (for low latency use cases).",
		requires_alpha_access: false,
		max_characters_request_free_user: 1e4,
		max_characters_request_subscribed_user: 1e4,
		maximum_text_length_per_request: 1e4,
		languages: [
			{
				language_id: "en",
				name: "English"
			},
			{
				language_id: "de",
				name: "German"
			},
			{
				language_id: "pl",
				name: "Polish"
			},
			{
				language_id: "es",
				name: "Spanish"
			},
			{
				language_id: "it",
				name: "Italian"
			},
			{
				language_id: "fr",
				name: "French"
			},
			{
				language_id: "pt",
				name: "Portuguese"
			},
			{
				language_id: "hi",
				name: "Hindi"
			},
			{
				language_id: "ar",
				name: "Arabic"
			}
		],
		model_rates: { character_cost_multiplier: 1 },
		concurrency_group: "standard"
	},
	{
		model_id: "eleven_multilingual_sts_v2",
		name: "Eleven Multilingual v2",
		can_be_finetuned: true,
		can_do_text_to_speech: false,
		can_do_voice_conversion: true,
		can_use_style: true,
		can_use_speaker_boost: true,
		serves_pro_voices: false,
		token_cost_factor: 1,
		description: "Our cutting-edge, multilingual speech-to-speech model is designed for situations that demand unparalleled control over both the content and the prosody of the generated speech across various languages.",
		requires_alpha_access: false,
		max_characters_request_free_user: 1e4,
		max_characters_request_subscribed_user: 1e4,
		maximum_text_length_per_request: 1e4,
		languages: [
			{
				language_id: "en",
				name: "English"
			},
			{
				language_id: "ja",
				name: "Japanese"
			},
			{
				language_id: "zh",
				name: "Chinese"
			},
			{
				language_id: "de",
				name: "German"
			},
			{
				language_id: "hi",
				name: "Hindi"
			},
			{
				language_id: "fr",
				name: "French"
			},
			{
				language_id: "ko",
				name: "Korean"
			},
			{
				language_id: "pt",
				name: "Portuguese"
			},
			{
				language_id: "it",
				name: "Italian"
			},
			{
				language_id: "es",
				name: "Spanish"
			},
			{
				language_id: "ru",
				name: "Russian"
			},
			{
				language_id: "id",
				name: "Indonesian"
			},
			{
				language_id: "nl",
				name: "Dutch"
			},
			{
				language_id: "tr",
				name: "Turkish"
			},
			{
				language_id: "fil",
				name: "Filipino"
			},
			{
				language_id: "pl",
				name: "Polish"
			},
			{
				language_id: "sv",
				name: "Swedish"
			},
			{
				language_id: "bg",
				name: "Bulgarian"
			},
			{
				language_id: "ro",
				name: "Romanian"
			},
			{
				language_id: "ar",
				name: "Arabic"
			},
			{
				language_id: "cs",
				name: "Czech"
			},
			{
				language_id: "el",
				name: "Greek"
			},
			{
				language_id: "fi",
				name: "Finnish"
			},
			{
				language_id: "hr",
				name: "Croatian"
			},
			{
				language_id: "ms",
				name: "Malay"
			},
			{
				language_id: "sk",
				name: "Slovak"
			},
			{
				language_id: "da",
				name: "Danish"
			},
			{
				language_id: "ta",
				name: "Tamil"
			},
			{
				language_id: "uk",
				name: "Ukrainian"
			}
		],
		model_rates: { character_cost_multiplier: 1 },
		concurrency_group: "standard"
	},
	{
		model_id: "eleven_monolingual_v1",
		name: "Eleven English v1",
		can_be_finetuned: false,
		can_do_text_to_speech: true,
		can_do_voice_conversion: false,
		can_use_style: false,
		can_use_speaker_boost: false,
		serves_pro_voices: false,
		token_cost_factor: 1,
		description: "Our first ever text to speech model. Now outclassed by Multilingual v2 (for content creation) and Turbo v2.5 (for low latency use cases).",
		requires_alpha_access: false,
		max_characters_request_free_user: 1e4,
		max_characters_request_subscribed_user: 1e4,
		maximum_text_length_per_request: 1e4,
		languages: [{
			language_id: "en",
			name: "English"
		}],
		model_rates: { character_cost_multiplier: 1 },
		concurrency_group: "standard"
	}
];
//#endregion
//#region ../../packages/stage-ui/src/stores/providers/openai-compatible-builder.ts
function normalizeString(value) {
	return typeof value === "string" ? value.trim() : "";
}
function normalizeBaseUrl$1(value) {
	let base = normalizeString(value);
	if (base && !base.endsWith("/")) base += "/";
	return base;
}
function shouldLog() {
	try {
		return typeof localStorage !== "undefined" && localStorage.getItem("airi:debug") === "1";
	} catch {
		return false;
	}
}
function logWarn(...args) {
	if (shouldLog()) console.warn(...args);
}
function buildOpenAICompatibleProvider(options) {
	const { id, name, icon, description, nameKey, descriptionKey, category, tasks, defaultBaseUrl, creator, capabilities, validators, validation, additionalHeaders, transcriptionFeatures, ...rest } = options;
	const finalCapabilities = {
		listModels: async (config) => {
			const apiKey = normalizeString(config.apiKey);
			const baseUrl = normalizeBaseUrl$1(config.baseUrl);
			if (!apiKey || !baseUrl) return [];
			const provider = await creator(apiKey, baseUrl);
			if (!provider || typeof provider.model !== "function") return [];
			return (await listModels$1({
				apiKey,
				baseURL: baseUrl,
				headers: additionalHeaders
			})).map((model) => {
				return {
					id: model.id,
					name: model.name || model.display_name || model.id,
					provider: id,
					description: model.description || "",
					contextLength: model.context_length || 0,
					deprecated: false
				};
			});
		},
		...capabilities
	};
	const finalValidators = validators || {
		chatPingCheckAvailable: false,
		validateProviderConfig: async (config) => {
			const errors = [];
			let baseUrl = normalizeString(config.baseUrl);
			const apiKey = normalizeString(config.apiKey);
			if (!apiKey) errors.push(/* @__PURE__ */ new Error("API Key is required"));
			if (!baseUrl) errors.push(/* @__PURE__ */ new Error("Base URL is required"));
			try {
				if (new URL(baseUrl).host.length === 0) errors.push(/* @__PURE__ */ new Error("Base URL is not absolute. Check your input."));
			} catch {
				errors.push(/* @__PURE__ */ new Error("Base URL is invalid. It must be an absolute URL."));
			}
			baseUrl = normalizeBaseUrl$1(baseUrl);
			if (errors.length > 0) return {
				errors,
				reason: errors.map((e) => e.message).join(", "),
				valid: false
			};
			const validationChecks = validation || [];
			const hasApiKey = Boolean(apiKey);
			const modelPromise = (async () => {
				let detected = "test";
				if (!hasApiKey) return detected;
				try {
					const models = await listModels$1({
						apiKey,
						baseURL: baseUrl,
						headers: additionalHeaders
					}).then((models) => models.filter((model) => [
						"embed",
						"tts",
						"models/gemini-2.5-pro"
					].every((str) => !model.id.includes(str))));
					if (models.length > 0) detected = models[0].id;
				} catch (e) {
					logWarn(`Model auto-detection failed: ${e.message}`);
					logWarn("Falling back to default test model for validation checks.");
					try {
						if (capabilities?.listModels) {
							const models = await capabilities.listModels(config);
							if (models.length <= 0) throw new Error("No models returned from capabilities.listModels");
							return models[0].id;
						}
					} catch (e) {
						logWarn(`Model auto-detection via capabilities.listModels also failed: ${e.message}`);
					}
				}
				return detected;
			})();
			const asyncChecks = [];
			if (validationChecks.includes(ProviderValidationCheck.Health) && hasApiKey) asyncChecks.push((async () => {
				try {
					const model = await modelPromise;
					await generateText({
						apiKey,
						baseURL: baseUrl,
						headers: additionalHeaders,
						model,
						messages: message.messages(message.user("ping")),
						max_tokens: 1
					});
					return null;
				} catch (e) {
					return /* @__PURE__ */ new Error(`Health check failed: ${e.message}`);
				}
			})());
			if (validationChecks.includes(ProviderValidationCheck.ModelList) && hasApiKey) asyncChecks.push((async () => {
				try {
					const models = await listModels$1({
						apiKey,
						baseURL: baseUrl,
						headers: additionalHeaders
					});
					if (!models || models.length === 0) return /* @__PURE__ */ new Error("Model list check failed: no models found");
					return null;
				} catch (e) {
					return /* @__PURE__ */ new Error(`Model list check failed: ${e.message}`);
				}
			})());
			if (asyncChecks.length > 0) {
				const results = await Promise.allSettled(asyncChecks);
				for (const r of results) if (r.status === "fulfilled" && r.value) errors.push(r.value);
				else if (r.status === "rejected") errors.push(new Error(String(r.reason)));
			}
			return {
				errors,
				reason: errors.length > 0 ? errors.map((e) => e.message).join(", ") : "",
				valid: errors.length === 0
			};
		}
	};
	const resolvedCategory = category ?? "chat";
	return {
		id,
		category: resolvedCategory,
		tasks: tasks || ["text-generation"],
		nameKey,
		name,
		descriptionKey,
		description,
		icon,
		defaultOptions: () => ({ baseUrl: defaultBaseUrl || "" }),
		createProvider: async (config) => {
			return creator(normalizeString(config.apiKey), normalizeBaseUrl$1(config.baseUrl));
		},
		capabilities: finalCapabilities,
		validators: finalValidators,
		...resolvedCategory === "transcription" ? { transcriptionFeatures: transcriptionFeatures ?? {
			supportsGenerate: true,
			supportsStreamOutput: false,
			supportsStreamInput: false
		} } : {},
		...rest
	};
}
//#endregion
//#region ../../packages/stage-ui/src/stores/providers/openrouter/audio-speech.ts
var DEFAULT_BASE_URL = "https://openrouter.ai/api/v1/";
var DEFAULT_MODEL = "openai/gpt-audio-mini";
var PROVIDER_ID = "openrouter-audio-speech";
function TTS_PROMPT_TEMPLATE(input) {
	return `Read this text aloud exactly as written, without any commentary or extra words:\n\n${input}`;
}
var OPENAI_VOICES = [
	"alloy",
	"ash",
	"ballad",
	"coral",
	"echo",
	"fable",
	"onyx",
	"nova",
	"sage",
	"shimmer",
	"verse",
	"marin",
	"cedar"
];
function normalizeBaseUrl(value) {
	let base = typeof value === "string" ? value.trim() : "";
	if (!base) base = DEFAULT_BASE_URL;
	if (!base.endsWith("/")) base += "/";
	return base;
}
function normalizeApiKey(value) {
	return typeof value === "string" ? value.trim() : "";
}
/**
* Collects base64-encoded audio chunks from an SSE stream where each
* `data:` line is a chat-completion delta containing `delta.audio.data`.
*/
async function collectAudioChunksFromSSE(body) {
	const reader = body.getReader();
	const decoder = new TextDecoder();
	const audioDataChunks = [];
	let buffer = "";
	let done = false;
	while (!done) {
		const result = await reader.read();
		if (result.done) break;
		buffer += decoder.decode(result.value, { stream: true });
		const lines = buffer.split("\n");
		buffer = lines.pop();
		for (const line of lines) {
			if (!line.startsWith("data: ")) continue;
			const data = line.slice(6).trim();
			if (data === "[DONE]") {
				done = true;
				break;
			}
			try {
				const audio = JSON.parse(data).choices?.[0]?.delta?.audio;
				if (audio?.data) audioDataChunks.push(audio.data);
			} catch (e) {
				console.warn("Skipping malformed SSE chunk from OpenRouter audio stream:", data, e);
			}
		}
	}
	return audioDataChunks;
}
/** Decodes concatenated base64 strings into a raw PCM byte array. */
function decodeBase64PCM(chunks) {
	const binaryString = atob(chunks.join(""));
	const bytes = new Uint8Array(binaryString.length);
	for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
	return bytes;
}
/** Wraps raw PCM16 mono data in a minimal WAV container. */
function wrapPCM16InWAV(pcmBytes, sampleRate = 24e3) {
	const numChannels = 1;
	const bitsPerSample = 16;
	const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
	const blockAlign = numChannels * (bitsPerSample / 8);
	const header = /* @__PURE__ */ new ArrayBuffer(44);
	const view = new DataView(header);
	const writeStr = (offset, str) => {
		for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
	};
	writeStr(0, "RIFF");
	view.setUint32(4, 36 + pcmBytes.length, true);
	writeStr(8, "WAVE");
	writeStr(12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, numChannels, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, byteRate, true);
	view.setUint16(32, blockAlign, true);
	view.setUint16(34, bitsPerSample, true);
	writeStr(36, "data");
	view.setUint32(40, pcmBytes.length, true);
	const wav = new Uint8Array(44 + pcmBytes.length);
	wav.set(new Uint8Array(header), 0);
	wav.set(pcmBytes, 44);
	return wav;
}
/**
* Custom fetch adapter that translates an OpenAI-compatible TTS request
* into an OpenRouter streaming chat-completion with audio modality,
* then returns the assembled WAV as a standard Response.
*/
function createAudioFetch(apiKey, baseUrl, model) {
	return async (_input, init) => {
		if (!init?.body || typeof init.body !== "string") throw new Error("Invalid request body");
		const body = JSON.parse(init.body);
		const sseResponse = await globalThis.fetch(new URL("chat/completions", baseUrl), {
			method: "POST",
			headers: {
				"Authorization": `Bearer ${apiKey}`,
				"Content-Type": "application/json",
				...OPENROUTER_ATTRIBUTION_HEADERS
			},
			body: JSON.stringify({
				model,
				messages: [{
					role: "user",
					content: TTS_PROMPT_TEMPLATE(body.input)
				}],
				modalities: ["text", "audio"],
				audio: {
					voice: body.voice,
					format: "pcm16"
				},
				stream: true
			})
		});
		if (!sseResponse.ok) {
			const errorText = await sseResponse.text();
			throw new Error(`OpenRouter audio request failed: ${sseResponse.status} ${errorText}`);
		}
		const wavBytes = wrapPCM16InWAV(decodeBase64PCM(await collectAudioChunksFromSSE(sseResponse.body)));
		return new Response(new Blob([wavBytes.buffer], { type: "audio/wav" }), {
			status: 200,
			headers: { "Content-Type": "audio/wav" }
		});
	};
}
function createSpeechProvider(apiKey, baseUrl) {
	return { speech: (model) => {
		const resolvedModel = model || DEFAULT_MODEL;
		return {
			baseURL: baseUrl,
			model: resolvedModel,
			fetch: createAudioFetch(apiKey, baseUrl, resolvedModel)
		};
	} };
}
async function listModels(baseUrl) {
	const res = await fetch(`${baseUrl}models?output_modality=audio`, { headers: OPENROUTER_ATTRIBUTION_HEADERS });
	if (!res.ok) return [];
	return ((await res.json()).data || []).map((m) => ({
		id: m.id,
		name: m.name || m.id,
		provider: PROVIDER_ID,
		description: m.description || "",
		contextLength: m.context_length || 0,
		deprecated: false
	}));
}
function listVoices() {
	return OPENAI_VOICES.map((id) => ({
		id,
		name: id.charAt(0).toUpperCase() + id.slice(1),
		provider: PROVIDER_ID,
		languages: []
	}));
}
function buildOpenRouterAudioSpeechProvider(baseUrlValidator) {
	return {
		id: PROVIDER_ID,
		category: "speech",
		tasks: ["text-to-speech"],
		nameKey: "settings.pages.providers.provider.openrouter-audio-speech.title",
		name: "OpenRouter",
		descriptionKey: "settings.pages.providers.provider.openrouter-audio-speech.description",
		description: "openrouter.ai",
		icon: "i-lobe-icons:openrouter",
		defaultOptions: () => ({ baseUrl: DEFAULT_BASE_URL }),
		createProvider: async (config) => {
			return createSpeechProvider(normalizeApiKey(config.apiKey), normalizeBaseUrl(config.baseUrl));
		},
		capabilities: {
			listModels: async (config) => {
				try {
					return await listModels(normalizeBaseUrl(config.baseUrl));
				} catch (error) {
					console.error("Failed to fetch OpenRouter audio models:", error);
					return [];
				}
			},
			listVoices: async () => listVoices()
		},
		validators: {
			chatPingCheckAvailable: false,
			validateProviderConfig: (config) => {
				const errors = [];
				if (!config.apiKey) errors.push(/* @__PURE__ */ new Error("API Key is required."));
				if (config.baseUrl) {
					const res = baseUrlValidator(config.baseUrl);
					if (res) return res;
				}
				return {
					errors,
					reason: errors.map((e) => e.message).join(", "),
					valid: errors.length === 0
				};
			}
		}
	};
}
//#endregion
//#region ../../packages/stage-ui/src/stores/providers/web-speech-api/index.ts
function createDeferred() {
	let resolve;
	let reject;
	let _isResolved = false;
	let _isRejected = false;
	return {
		promise: new Promise((res, rej) => {
			resolve = (value) => {
				_isResolved = true;
				res(value);
			};
			reject = (reason) => {
				_isRejected = true;
				rej(reason);
			};
		}),
		resolve,
		reject,
		get isResolved() {
			return _isResolved;
		},
		get isRejected() {
			return _isRejected;
		},
		set isResolved(value) {
			_isResolved = value;
		},
		set isRejected(value) {
			_isRejected = value;
		}
	};
}
/**
* Web Speech API Speech Recognition provider
*
* This is a free, browser-native STT solution that requires no API keys.
* Available in Chrome, Edge, Safari, and other Chromium-based browsers.
*
* Limitations:
* - Only works in browser contexts (Electron renderer, web browsers)
* - Requires user permission for microphone access
* - Language support depends on browser implementation
* - Not available in Node.js or Tauri main process
*/
function createWebSpeechAPIProvider() {
	if (!(typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window))) throw new Error("Web Speech API is not available in this environment. It requires a browser context with SpeechRecognition support (Chrome, Edge, Safari).");
	const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
	return { transcription: (model, extraOptions) => {
		return {
			baseURL: "about:blank",
			model: model || "web-speech-api",
			fetch: async (_request, _init) => {
				if (_init?.body) {
					const body = _init.body;
					if (body instanceof FormData || body instanceof Blob || body instanceof File) throw /* @__PURE__ */ new Error("Web Speech API does not support file-based transcription. It only supports live streaming from a MediaStream. Please use the streaming transcription API or select a different provider that supports file-based transcription.");
				}
				const deferredText = createDeferred();
				let fullText = "";
				let textStreamCtrl;
				const textStream = new ReadableStream({ start(controller) {
					textStreamCtrl = controller;
				} });
				const recognition = new SpeechRecognition();
				recognition.lang = extraOptions?.language || "en-US";
				recognition.continuous = extraOptions?.continuous ?? true;
				recognition.interimResults = extraOptions?.interimResults ?? true;
				recognition.maxAlternatives = extraOptions?.maxAlternatives ?? 1;
				recognition.onresult = (event) => {
					let finalTranscript = "";
					for (let i = event.resultIndex; i < event.results.length; i++) {
						const transcript = event.results[i][0].transcript;
						if (event.results[i].isFinal) finalTranscript += transcript;
					}
					if (finalTranscript) {
						fullText += finalTranscript;
						textStreamCtrl?.enqueue(finalTranscript);
					}
				};
				recognition.onerror = (event) => {
					const error = /* @__PURE__ */ new Error(`Speech recognition error: ${event.error}`);
					textStreamCtrl?.error(error);
					deferredText.reject(error);
					deferredText.isRejected = true;
				};
				recognition.onend = () => {
					textStreamCtrl?.close();
					if (!deferredText.isResolved && !deferredText.isRejected) {
						deferredText.resolve(fullText);
						deferredText.isResolved = true;
					}
				};
				if (extraOptions?.abortSignal) extraOptions.abortSignal.addEventListener("abort", () => {
					recognition.stop();
					const error = new DOMException("Aborted", "AbortError");
					textStreamCtrl?.error(error);
					deferredText.reject(error);
					deferredText.isRejected = true;
				});
				recognition.start();
				return textStream;
			}
		};
	} };
}
/**
* Stream transcription using Web Speech API with MediaStream
* This is designed to work with the existing hearing pipeline
*/
function streamWebSpeechAPITranscription(_mediaStream, options) {
	const deferredText = createDeferred();
	let fullText = "";
	let textStreamCtrl;
	let fullStreamCtrl;
	let recognitionInstance = null;
	const fullStream = new ReadableStream({ start(controller) {
		fullStreamCtrl = controller;
	} });
	const textStream = new ReadableStream({
		start(controller) {
			textStreamCtrl = controller;
		},
		cancel: () => {
			if (recognitionInstance) try {
				recognitionInstance.stop();
			} catch {}
		}
	});
	if (!(typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window))) {
		const error = /* @__PURE__ */ new Error("Web Speech API is not available in this environment.");
		deferredText.reject(error);
		deferredText.isRejected = true;
		textStreamCtrl?.error(error);
		fullStreamCtrl?.error(error);
		return {
			fullStream,
			text: deferredText.promise,
			textStream
		};
	}
	const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
	const recognition = new SpeechRecognition();
	recognitionInstance = recognition;
	recognition.lang = options?.language || "en-US";
	recognition.continuous = options?.continuous ?? true;
	recognition.interimResults = options?.interimResults ?? true;
	recognition.maxAlternatives = options?.maxAlternatives ?? 1;
	console.info("Web Speech API configured:", {
		lang: recognition.lang,
		continuous: recognition.continuous,
		interimResults: recognition.interimResults
	});
	recognition.onresult = (event) => {
		let finalTranscript = "";
		let interimTranscript = "";
		for (let i = event.resultIndex; i < event.results.length; i++) {
			const result = event.results[i];
			const transcript = result[0]?.transcript || "";
			if (result.isFinal) finalTranscript = `${finalTranscript}${transcript} `;
			else if (recognition.interimResults) interimTranscript += transcript;
		}
		if (finalTranscript.trim()) {
			const trimmedTranscript = finalTranscript.trim();
			fullText = `${fullText}${trimmedTranscript} `;
			const delta = {
				type: "transcript.text.delta",
				delta: trimmedTranscript
			};
			fullStreamCtrl?.enqueue(delta);
			textStreamCtrl?.enqueue(trimmedTranscript);
			options?.onSentenceEnd?.(trimmedTranscript);
			console.info("Web Speech API transcribed (final):", trimmedTranscript);
		}
		if (interimTranscript && recognition.interimResults) console.info("Web Speech API transcribed (interim):", interimTranscript);
	};
	recognition.onerror = (event) => {
		const errorType = event.error || "unknown";
		console.warn("Web Speech API error:", errorType);
		if (errorType === "no-speech") return;
		if (errorType === "audio-capture") {
			console.warn("Web Speech API: Microphone access issue. Please check microphone permissions.");
			return;
		}
		if (errorType === "network" || errorType === "aborted") return;
		const error = /* @__PURE__ */ new Error(`Speech recognition error: ${errorType}`);
		fullStreamCtrl?.error(error);
		textStreamCtrl?.error(error);
		deferredText.reject(error);
		deferredText.isRejected = true;
		options?.onSpeechEnd?.(fullText);
	};
	recognition.onend = () => {
		console.info("Web Speech API recognition ended. Continuous mode:", options?.continuous !== false, "Aborted:", options?.abortSignal?.aborted);
		if (options?.continuous !== false && !options?.abortSignal?.aborted) {
			const currentRecognition = recognitionInstance || recognition;
			setTimeout(() => {
				try {
					currentRecognition.start();
					console.info("Web Speech API recognition restarted (continuous mode)");
				} catch (err) {
					console.warn("Web Speech API failed to restart, creating new instance:", err);
					try {
						createAndStartNewRecognitionInstance(recognition);
						console.info("Web Speech API created new instance and started");
					} catch (newErr) {
						console.error("Web Speech API failed to create new instance:", newErr);
						const error = /* @__PURE__ */ new Error(`Failed to restart recognition: ${newErr instanceof Error ? newErr.message : String(newErr)}`);
						fullStreamCtrl?.error(error);
						textStreamCtrl?.error(error);
						deferredText.reject(error);
						deferredText.isRejected = true;
					}
				}
			}, 100);
		} else {
			if (options?.abortSignal?.aborted || deferredText.isRejected) return;
			fullStreamCtrl?.enqueue({
				type: "transcript.text.done",
				delta: ""
			});
			fullStreamCtrl?.close();
			textStreamCtrl?.close();
			if (!deferredText.isResolved && !deferredText.isRejected) {
				deferredText.resolve(fullText);
				deferredText.isResolved = true;
			}
			options?.onSpeechEnd?.(fullText);
		}
	};
	if (options?.abortSignal) options.abortSignal.addEventListener("abort", () => {
		try {
			recognition.stop();
		} catch {}
		const error = new DOMException("Aborted", "AbortError");
		fullStreamCtrl?.error(error);
		textStreamCtrl?.error(error);
		deferredText.reject(error);
		deferredText.isRejected = true;
	});
	function createAndStartNewRecognitionInstance(sourceRecognition) {
		const newRecognition = new SpeechRecognition();
		newRecognition.lang = sourceRecognition.lang;
		newRecognition.continuous = sourceRecognition.continuous;
		newRecognition.interimResults = sourceRecognition.interimResults;
		newRecognition.maxAlternatives = sourceRecognition.maxAlternatives;
		newRecognition.onresult = sourceRecognition.onresult;
		newRecognition.onerror = sourceRecognition.onerror;
		newRecognition.onend = sourceRecognition.onend;
		recognitionInstance = newRecognition;
		newRecognition.start();
		return newRecognition;
	}
	function startRecognition() {
		try {
			recognition.start();
			console.info("Web Speech API recognition started successfully");
			return true;
		} catch (error) {
			const errorMessage = error?.message || String(error);
			console.warn("Web Speech API recognition start failed:", errorMessage, error);
			if (errorMessage.includes("already") || errorMessage.includes("started")) {
				console.info("Web Speech API recognition already running");
				return true;
			}
			if (errorMessage.includes("not-allowed") || errorMessage.includes("permission")) {
				const err = /* @__PURE__ */ new Error("Microphone permission denied. Please grant microphone access and try again.");
				console.error("Web Speech API: Microphone permission denied");
				fullStreamCtrl?.error(err);
				textStreamCtrl?.error(err);
				deferredText.reject(err);
				deferredText.isRejected = true;
				return false;
			}
			console.warn("Creating new recognition instance due to error");
			try {
				createAndStartNewRecognitionInstance(recognition);
				console.info("Web Speech API recognition restarted successfully with new instance");
				return true;
			} catch (restartError) {
				const err = /* @__PURE__ */ new Error(`Failed to start Web Speech API recognition: ${restartError?.message || String(restartError)}`);
				fullStreamCtrl?.error(err);
				textStreamCtrl?.error(err);
				deferredText.reject(err);
				deferredText.isRejected = true;
				console.error("Web Speech API recognition failed to start after retry:", restartError);
				return false;
			}
		}
	}
	recognition.onstart = () => {
		console.info("Web Speech API recognition started (onstart event)");
	};
	recognition.onaudiostart = () => {
		console.info("Web Speech API audio capture started");
	};
	recognition.onsoundstart = () => {
		console.info("Web Speech API sound detected");
	};
	recognition.onspeechstart = () => {
		console.info("Web Speech API speech detected");
	};
	recognition.onspeechend = () => {
		console.info("Web Speech API speech ended");
	};
	recognition.onsoundend = () => {
		console.info("Web Speech API sound ended");
	};
	recognition.onaudioend = () => {
		console.info("Web Speech API audio capture ended");
	};
	recognition.onnomatch = () => {
		console.info("Web Speech API: No speech match");
	};
	if (!startRecognition()) {
		console.warn("Web Speech API recognition did not start immediately. This might be due to:");
		console.warn("1. Microphone permission not granted - browser should prompt automatically");
		console.warn("2. Recognition already running - this is normal if called multiple times");
		console.warn("3. Browser requires user gesture - ensure microphone was enabled by user action");
	}
	return {
		fullStream,
		text: deferredText.promise,
		textStream,
		recognition: recognitionInstance
	};
}
//#endregion
//#region ../../packages/stage-ui/src/stores/providers.ts
var ALIYUN_NLS_REGIONS = [
	"cn-shanghai",
	"cn-shanghai-internal",
	"cn-beijing",
	"cn-beijing-internal",
	"cn-shenzhen",
	"cn-shenzhen-internal"
];
var useProvidersStore = defineStore("providers", () => {
	const providerCredentials = useLocalStorage("settings/credentials/providers", {});
	const addedProviders = useLocalStorage("settings/providers/added", {});
	const providerInstanceCache = ref({});
	const { t } = useI18n();
	const baseUrlValidator = computed(() => (baseUrl) => {
		let msg = "";
		if (!baseUrl) msg = "Base URL is required.";
		else if (typeof baseUrl !== "string") msg = "Base URL must be a string.";
		else if (!isUrl(baseUrl) || new URL(baseUrl).host.length === 0) msg = "Base URL is not absolute. Try to include a scheme (http:// or https://).";
		else if (!baseUrl.endsWith("/")) msg = "Base URL must end with a trailing slash (/).";
		if (msg) return {
			errors: [new Error(msg)],
			reason: msg,
			valid: false
		};
		return null;
	});
	async function isBrowserAndMemoryEnough() {
		if (isStageTamagotchi()) return false;
		if (await isWebGPUSupported()) return true;
		if ("navigator" in globalThis && globalThis.navigator != null && "deviceMemory" in globalThis.navigator && typeof globalThis.navigator.deviceMemory === "number") {
			if (globalThis.navigator.deviceMemory >= 8) return true;
		}
		return false;
	}
	const authState = useAuthStore();
	const providerMetadata = {
		"speech-noop": {
			id: "speech-noop",
			category: "speech",
			tasks: ["text-to-speech", "tts"],
			nameKey: "settings.pages.providers.provider.speech-noop.title",
			name: "None",
			descriptionKey: "settings.pages.providers.provider.speech-noop.description",
			description: "No speech output.",
			icon: "i-solar:volume-cross-bold-duotone",
			defaultOptions: () => ({}),
			createProvider: async () => ({ speech: () => ({
				baseURL: "http://speech-noop.invalid/v1/",
				model: "noop"
			}) }),
			capabilities: {
				listModels: async () => [],
				listVoices: async () => []
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: () => ({
					errors: [],
					reason: "",
					valid: true
				})
			}
		},
		"app-local-audio-speech": buildOpenAICompatibleProvider({
			id: "app-local-audio-speech",
			name: "App (Local)",
			nameKey: "settings.pages.providers.provider.app-local-audio-speech.title",
			descriptionKey: "settings.pages.providers.provider.app-local-audio-speech.description",
			icon: "i-lobe-icons:huggingface",
			description: "https://github.com/huggingface/candle",
			category: "speech",
			tasks: ["text-to-speech", "tts"],
			isAvailableBy: isStageTamagotchi,
			creator: createOpenAI,
			validation: [],
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					if (!config.baseUrl) return {
						errors: [/* @__PURE__ */ new Error("Base URL is required.")],
						reason: "Base URL is required. This is likely a bug, report to developers on https://github.com/moeru-ai/airi/issues.",
						valid: false
					};
					return {
						errors: [],
						reason: "",
						valid: true
					};
				}
			}
		}),
		"app-local-audio-transcription": buildOpenAICompatibleProvider({
			id: "app-local-audio-transcription",
			name: "App (Local)",
			nameKey: "settings.pages.providers.provider.app-local-audio-transcription.title",
			descriptionKey: "settings.pages.providers.provider.app-local-audio-transcription.description",
			icon: "i-lobe-icons:huggingface",
			description: "https://github.com/huggingface/candle",
			category: "transcription",
			tasks: [
				"speech-to-text",
				"automatic-speech-recognition",
				"asr",
				"stt"
			],
			isAvailableBy: isStageTamagotchi,
			creator: createOpenAI,
			validation: [],
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					if (!config.baseUrl) return {
						errors: [/* @__PURE__ */ new Error("Base URL is required.")],
						reason: "Base URL is required. This is likely a bug, report to developers on https://github.com/moeru-ai/airi/issues.",
						valid: false
					};
					return {
						errors: [],
						reason: "",
						valid: true
					};
				}
			}
		}),
		"browser-local-audio-speech": buildOpenAICompatibleProvider({
			id: "browser-local-audio-speech",
			name: "Browser (Local)",
			nameKey: "settings.pages.providers.provider.browser-local-audio-speech.title",
			descriptionKey: "settings.pages.providers.provider.browser-local-audio-speech.description",
			icon: "i-lobe-icons:huggingface",
			description: "https://github.com/moeru-ai/xsai-transformers",
			category: "speech",
			tasks: ["text-to-speech", "tts"],
			isAvailableBy: isBrowserAndMemoryEnough,
			creator: createOpenAI,
			validation: [],
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					if (!config.baseUrl) return {
						errors: [/* @__PURE__ */ new Error("Base URL is required.")],
						reason: "Base URL is required. This is likely a bug, report to developers on https://github.com/moeru-ai/airi/issues.",
						valid: false
					};
					return {
						errors: [],
						reason: "",
						valid: true
					};
				}
			}
		}),
		"browser-local-audio-transcription": buildOpenAICompatibleProvider({
			id: "browser-local-audio-transcription",
			name: "Browser (Local)",
			nameKey: "settings.pages.providers.provider.browser-local-audio-transcription.title",
			descriptionKey: "settings.pages.providers.provider.browser-local-audio-transcription.description",
			icon: "i-lobe-icons:huggingface",
			description: "https://github.com/moeru-ai/xsai-transformers",
			category: "transcription",
			tasks: [
				"speech-to-text",
				"automatic-speech-recognition",
				"asr",
				"stt"
			],
			isAvailableBy: isBrowserAndMemoryEnough,
			creator: createOpenAI,
			validation: [],
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					if (!config.baseUrl) return {
						errors: [/* @__PURE__ */ new Error("Base URL is required.")],
						reason: "Base URL is required. This is likely a bug, report to developers on https://github.com/moeru-ai/airi/issues.",
						valid: false
					};
					return {
						errors: [],
						reason: "",
						valid: true
					};
				}
			}
		}),
		"openai-audio-speech": buildOpenAICompatibleProvider({
			id: "openai-audio-speech",
			name: "OpenAI",
			nameKey: "settings.pages.providers.provider.openai.title",
			descriptionKey: "settings.pages.providers.provider.openai.description",
			icon: "i-lobe-icons:openai",
			description: "openai.com",
			category: "speech",
			tasks: ["text-to-speech"],
			defaultBaseUrl: "https://api.openai.com/v1/",
			creator: createOpenAI,
			validation: [ProviderValidationCheck.Health],
			capabilities: {
				listVoices: async (_config) => {
					return [
						{
							id: "alloy",
							name: "Alloy",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: [
								"tts-1",
								"tts-1-hd",
								"gpt-4o-mini-tts",
								"gpt-4o-mini-tts-2025-12-15"
							]
						},
						{
							id: "ash",
							name: "Ash",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: [
								"tts-1",
								"tts-1-hd",
								"gpt-4o-mini-tts",
								"gpt-4o-mini-tts-2025-12-15"
							]
						},
						{
							id: "ballad",
							name: "Ballad",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: ["gpt-4o-mini-tts", "gpt-4o-mini-tts-2025-12-15"]
						},
						{
							id: "coral",
							name: "Coral",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: [
								"tts-1",
								"tts-1-hd",
								"gpt-4o-mini-tts",
								"gpt-4o-mini-tts-2025-12-15"
							]
						},
						{
							id: "echo",
							name: "Echo",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: [
								"tts-1",
								"tts-1-hd",
								"gpt-4o-mini-tts",
								"gpt-4o-mini-tts-2025-12-15"
							]
						},
						{
							id: "fable",
							name: "Fable",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: [
								"tts-1",
								"tts-1-hd",
								"gpt-4o-mini-tts",
								"gpt-4o-mini-tts-2025-12-15"
							]
						},
						{
							id: "onyx",
							name: "Onyx",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: [
								"tts-1",
								"tts-1-hd",
								"gpt-4o-mini-tts",
								"gpt-4o-mini-tts-2025-12-15"
							]
						},
						{
							id: "nova",
							name: "Nova",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: [
								"tts-1",
								"tts-1-hd",
								"gpt-4o-mini-tts",
								"gpt-4o-mini-tts-2025-12-15"
							]
						},
						{
							id: "sage",
							name: "Sage",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: [
								"tts-1",
								"tts-1-hd",
								"gpt-4o-mini-tts",
								"gpt-4o-mini-tts-2025-12-15"
							]
						},
						{
							id: "shimmer",
							name: "Shimmer",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: [
								"tts-1",
								"tts-1-hd",
								"gpt-4o-mini-tts",
								"gpt-4o-mini-tts-2025-12-15"
							]
						},
						{
							id: "verse",
							name: "Verse",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: ["gpt-4o-mini-tts", "gpt-4o-mini-tts-2025-12-15"]
						},
						{
							id: "marin",
							name: "Marin",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: ["gpt-4o-mini-tts", "gpt-4o-mini-tts-2025-12-15"]
						},
						{
							id: "cedar",
							name: "Cedar",
							provider: "openai-audio-speech",
							languages: [],
							compatibleModels: ["gpt-4o-mini-tts", "gpt-4o-mini-tts-2025-12-15"]
						}
					];
				},
				listModels: async () => {
					return [
						{
							id: "tts-1",
							name: "TTS-1",
							provider: "openai-audio-speech",
							description: "Optimized for real-time text-to-speech tasks",
							contextLength: 0,
							deprecated: false
						},
						{
							id: "tts-1-hd",
							name: "TTS-1-HD",
							provider: "openai-audio-speech",
							description: "Higher fidelity audio output",
							contextLength: 0,
							deprecated: false
						},
						{
							id: "gpt-4o-mini-tts",
							name: "GPT-4o Mini TTS",
							provider: "openai-audio-speech",
							description: "GPT-4o Mini optimized for text-to-speech",
							contextLength: 0,
							deprecated: false
						},
						{
							id: "gpt-4o-mini-tts-2025-12-15",
							name: "GPT-4o Mini TTS (2025-12-15)",
							provider: "openai-audio-speech",
							description: "GPT-4o Mini TTS snapshot from 2025-12-15",
							contextLength: 0,
							deprecated: false
						}
					];
				}
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					const errors = [!config.apiKey && /* @__PURE__ */ new Error("API Key is required"), !config.baseUrl && /* @__PURE__ */ new Error("Base URL is required. Default to https://api.openai.com/v1/ for official OpenAI API.")].filter(Boolean);
					const res = baseUrlValidator.value(config.baseUrl);
					if (res) return res;
					return {
						errors,
						reason: errors.filter((e) => e).map((e) => String(e)).join(", ") || "",
						valid: !!config.apiKey && !!config.baseUrl
					};
				}
			}
		}),
		"openai-compatible-audio-speech": buildOpenAICompatibleProvider({
			id: "openai-compatible-audio-speech",
			name: "OpenAI Compatible",
			nameKey: "settings.pages.providers.provider.openai-compatible.title",
			descriptionKey: "settings.pages.providers.provider.openai-compatible.description",
			icon: "i-lobe-icons:openai",
			description: "Connect to any API that follows the OpenAI specification.",
			category: "speech",
			tasks: ["text-to-speech"],
			capabilities: {
				listVoices: async () => {
					return [];
				},
				listModels: async (config) => {
					const apiKey = typeof config.apiKey === "string" ? config.apiKey.trim() : "";
					let baseUrl = typeof config.baseUrl === "string" ? config.baseUrl.trim() : "";
					if (!baseUrl.endsWith("/")) baseUrl += "/";
					if (!apiKey || !baseUrl) return [];
					const provider = await createOpenAI(apiKey, baseUrl);
					if (!provider || typeof provider.model !== "function") return [];
					return (await listModels$1({
						apiKey,
						baseURL: baseUrl
					})).filter((model) => {
						return model.id.toLowerCase().includes("tts");
					}).map((model) => {
						return {
							id: model.id,
							name: model.name || model.display_name || model.id,
							provider: "openai-compatible-audio-speech",
							description: model.description || "",
							contextLength: model.context_length || 0,
							deprecated: false
						};
					});
				}
			},
			creator: createOpenAI
		}),
		"openai-audio-transcription": buildOpenAICompatibleProvider({
			id: "openai-audio-transcription",
			name: "OpenAI",
			nameKey: "settings.pages.providers.provider.openai.title",
			descriptionKey: "settings.pages.providers.provider.openai.description",
			icon: "i-lobe-icons:openai",
			description: "openai.com",
			category: "transcription",
			tasks: [
				"speech-to-text",
				"automatic-speech-recognition",
				"asr",
				"stt"
			],
			defaultBaseUrl: "https://api.openai.com/v1/",
			creator: createOpenAI,
			validation: [ProviderValidationCheck.Health],
			capabilities: { listModels: async () => {
				return [
					{
						id: "gpt-4o-transcribe",
						name: "GPT-4o Transcribe",
						provider: "openai-audio-transcription",
						description: "High-quality transcription model",
						contextLength: 0,
						deprecated: false
					},
					{
						id: "gpt-4o-mini-transcribe",
						name: "GPT-4o Mini Transcribe",
						provider: "openai-audio-transcription",
						description: "Faster, cost-effective transcription model",
						contextLength: 0,
						deprecated: false
					},
					{
						id: "gpt-4o-mini-transcribe-2025-12-15",
						name: "GPT-4o Mini Transcribe (2025-12-15)",
						provider: "openai-audio-transcription",
						description: "GPT-4o Mini Transcribe snapshot from 2025-12-15",
						contextLength: 0,
						deprecated: false
					},
					{
						id: "whisper-1",
						name: "Whisper-1",
						provider: "openai-audio-transcription",
						description: "Powered by our open source Whisper V2 model",
						contextLength: 0,
						deprecated: false
					},
					{
						id: "gpt-4o-transcribe-diarize",
						name: "GPT-4o Transcribe Diarize",
						provider: "openai-audio-transcription",
						description: "Transcription with speaker diarization",
						contextLength: 0,
						deprecated: false
					}
				];
			} },
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					const errors = [!config.apiKey && /* @__PURE__ */ new Error("API Key is required"), !config.baseUrl && /* @__PURE__ */ new Error("Base URL is required. Default to https://api.openai.com/v1/ for official OpenAI API.")].filter(Boolean);
					const res = baseUrlValidator.value(config.baseUrl);
					if (res) return res;
					return {
						errors,
						reason: errors.filter((e) => e).map((e) => String(e)).join(", ") || "",
						valid: !!config.apiKey && !!config.baseUrl
					};
				}
			}
		}),
		"openai-compatible-audio-transcription": buildOpenAICompatibleProvider({
			id: "openai-compatible-audio-transcription",
			name: "OpenAI Compatible",
			nameKey: "settings.pages.providers.provider.openai-compatible.title",
			descriptionKey: "settings.pages.providers.provider.openai-compatible.description",
			icon: "i-lobe-icons:openai",
			description: "Connect to any API that follows the OpenAI specification.",
			category: "transcription",
			tasks: [
				"speech-to-text",
				"automatic-speech-recognition",
				"asr",
				"stt"
			],
			creator: createOpenAI,
			capabilities: { listModels: async () => {
				return [];
			} }
		}),
		"aliyun-nls-transcription": {
			id: "aliyun-nls-transcription",
			category: "transcription",
			tasks: [
				"speech-to-text",
				"automatic-speech-recognition",
				"asr",
				"stt",
				"streaming-transcription"
			],
			nameKey: "settings.pages.providers.provider.aliyun-nls.title",
			name: "Aliyun NLS",
			descriptionKey: "settings.pages.providers.provider.aliyun-nls.description",
			description: "nls-console.aliyun.com",
			icon: "i-lobe-icons:alibabacloud",
			defaultOptions: () => ({
				accessKeyId: "",
				accessKeySecret: "",
				appKey: "",
				region: "cn-shanghai"
			}),
			transcriptionFeatures: {
				supportsGenerate: false,
				supportsStreamOutput: true,
				supportsStreamInput: true
			},
			createProvider: async (config) => {
				const toString = (value) => typeof value === "string" ? value.trim() : "";
				const accessKeyId = toString(config.accessKeyId);
				const accessKeySecret = toString(config.accessKeySecret);
				const appKey = toString(config.appKey);
				const region = toString(config.region);
				const resolvedRegion = ALIYUN_NLS_REGIONS.includes(region) ? region : "cn-shanghai";
				if (!accessKeyId || !accessKeySecret || !appKey) throw new Error("Aliyun NLS credentials are incomplete.");
				const provider = createAliyunNLSProvider(accessKeyId, accessKeySecret, appKey, { region: resolvedRegion });
				return { transcription: (model, extraOptions) => provider.speech(model, {
					...extraOptions,
					sessionOptions: {
						format: "pcm",
						sample_rate: 16e3,
						enable_punctuation_prediction: true,
						enable_intermediate_result: true,
						enable_words: true,
						...extraOptions?.sessionOptions
					}
				}) };
			},
			capabilities: { listModels: async () => {
				return [{
					id: "aliyun-nls-v1",
					name: "Aliyun NLS Realtime",
					provider: "aliyun-nls-transcription",
					description: "Realtime streaming transcription using Aliyun NLS.",
					contextLength: 0,
					deprecated: false
				}];
			} },
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					const errors = [];
					const toString = (value) => typeof value === "string" ? value.trim() : "";
					const accessKeyId = toString(config.accessKeyId);
					const accessKeySecret = toString(config.accessKeySecret);
					const appKey = toString(config.appKey);
					const region = toString(config.region);
					if (!accessKeyId) errors.push(/* @__PURE__ */ new Error("Access Key ID is required."));
					if (!accessKeySecret) errors.push(/* @__PURE__ */ new Error("Access Key Secret is required."));
					if (!appKey) errors.push(/* @__PURE__ */ new Error("App Key is required."));
					if (region && !ALIYUN_NLS_REGIONS.includes(region)) errors.push(/* @__PURE__ */ new Error("Region is invalid."));
					return {
						errors,
						reason: errors.length > 0 ? errors.map((error) => error.message).join(", ") : "",
						valid: errors.length === 0
					};
				}
			}
		},
		"browser-web-speech-api": {
			id: "browser-web-speech-api",
			category: "transcription",
			tasks: [
				"speech-to-text",
				"automatic-speech-recognition",
				"asr",
				"stt",
				"streaming-transcription"
			],
			nameKey: "settings.pages.providers.provider.browser-web-speech-api.title",
			name: "Web Speech API (Browser)",
			descriptionKey: "settings.pages.providers.provider.browser-web-speech-api.description",
			description: "Browser-native speech recognition. No API keys.",
			icon: "i-solar:microphone-bold-duotone",
			defaultOptions: () => ({
				language: "en-US",
				continuous: true,
				interimResults: true,
				maxAlternatives: 1
			}),
			transcriptionFeatures: {
				supportsGenerate: false,
				supportsStreamOutput: true,
				supportsStreamInput: true
			},
			isAvailableBy: async () => {
				if (typeof window === "undefined") return false;
				if (isStageTamagotchi()) return false;
				return "webkitSpeechRecognition" in window || "SpeechRecognition" in window;
			},
			createProvider: async (_config) => {
				return createWebSpeechAPIProvider();
			},
			capabilities: { listModels: async () => {
				return [{
					id: "web-speech-api",
					name: "Web Speech API",
					provider: "browser-web-speech-api",
					description: "Browser-native speech recognition (no API keys required)",
					contextLength: 0,
					deprecated: false
				}];
			} },
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: () => {
					if (!(typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window))) return {
						errors: [/* @__PURE__ */ new Error("Web Speech API is not available. It requires a browser context with SpeechRecognition support (Chrome, Edge, Safari).")],
						reason: "Web Speech API is not available in this environment.",
						valid: false
					};
					return {
						errors: [],
						reason: "",
						valid: true
					};
				}
			}
		},
		"elevenlabs": {
			id: "elevenlabs",
			category: "speech",
			tasks: ["text-to-speech"],
			nameKey: "settings.pages.providers.provider.elevenlabs.title",
			name: "ElevenLabs",
			descriptionKey: "settings.pages.providers.provider.elevenlabs.description",
			description: "elevenlabs.io",
			icon: "i-simple-icons:elevenlabs",
			defaultOptions: () => ({
				baseUrl: "https://unspeech.hyp3r.link/v1/",
				voiceSettings: {
					similarityBoost: .75,
					stability: .5
				}
			}),
			createProvider: async (config) => createUnElevenLabs(config.apiKey.trim(), config.baseUrl.trim()),
			capabilities: {
				listModels: async () => {
					return models.map((model) => {
						return {
							id: model.model_id,
							name: model.name,
							provider: "elevenlabs",
							description: model.description,
							contextLength: 0,
							deprecated: false
						};
					});
				},
				listVoices: async (config) => {
					const voices = await listVoices$1({ ...createUnElevenLabs(config.apiKey.trim(), config.baseUrl.trim()).voice() });
					if (!voices || !Array.isArray(voices)) return [];
					const ariaIndex = voices.findIndex((voice) => voice.name.includes("Aria"));
					const billIndex = voices.findIndex((voice) => voice.name.includes("Bill"));
					const startIndex = ariaIndex !== -1 ? ariaIndex : 0;
					const endIndex = billIndex !== -1 ? billIndex : voices.length - 1;
					const lowerIndex = Math.min(startIndex, endIndex);
					const higherIndex = Math.max(startIndex, endIndex);
					return [
						...voices.slice(0, lowerIndex),
						...voices.slice(higherIndex + 1),
						...voices.slice(lowerIndex, higherIndex + 1)
					].map((voice) => {
						return {
							id: voice.id,
							name: voice.name,
							provider: "elevenlabs",
							previewURL: voice.preview_audio_url,
							languages: voice.languages
						};
					});
				}
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					const errors = [!config.apiKey && /* @__PURE__ */ new Error("API key is required."), !config.baseUrl && /* @__PURE__ */ new Error("Base URL is required.")].filter(Boolean);
					const res = baseUrlValidator.value(config.baseUrl);
					if (res) return res;
					return {
						errors,
						reason: errors.filter((e) => e).map((e) => String(e)).join(", ") || "",
						valid: !!config.apiKey && !!config.baseUrl
					};
				}
			}
		},
		"deepgram-tts": {
			id: "deepgram-tts",
			category: "speech",
			tasks: ["text-to-speech"],
			nameKey: "settings.pages.providers.provider.deepgram-tts.title",
			name: "Deepgram",
			descriptionKey: "settings.pages.providers.provider.deepgram-tts.description",
			description: "deepgram.com",
			icon: "i-simple-icons:deepgram",
			defaultOptions: () => ({ baseUrl: "https://unspeech.hyp3r.link/v1/" }),
			createProvider: async (config) => {
				return createUnDeepgram(config.apiKey.trim(), config.baseUrl.trim());
			},
			capabilities: {
				listModels: async () => {
					return [
						{
							id: "aura-2",
							name: "Aura 2",
							provider: "deepgram-tts",
							description: "Latest generation Aura model",
							contextLength: 0,
							deprecated: false
						},
						{
							id: "aura-1",
							name: "Aura 1",
							provider: "deepgram-tts",
							description: "First generation Aura model",
							contextLength: 0,
							deprecated: false
						},
						{
							id: "aura",
							name: "Aura (Legacy)",
							provider: "deepgram-tts",
							description: "Original Aura model",
							contextLength: 0,
							deprecated: true
						}
					];
				},
				listVoices: async (config) => {
					return (await listVoices$1({ ...createUnDeepgram(config.apiKey.trim(), config.baseUrl.trim()).voice() })).map((voice) => {
						return {
							id: voice.id,
							name: voice.name,
							provider: "deepgram-tts",
							description: voice.description,
							languages: voice.languages,
							gender: voice.labels?.gender
						};
					});
				}
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					const errors = [];
					if (!config.apiKey) errors.push(/* @__PURE__ */ new Error("API key is required."));
					const baseUrlValidationResult = baseUrlValidator.value(config.baseUrl);
					if (baseUrlValidationResult) errors.push(...baseUrlValidationResult.errors);
					return {
						errors,
						reason: errors.map((e) => e.message).join(", "),
						valid: errors.length === 0
					};
				}
			}
		},
		"microsoft-speech": {
			id: "microsoft-speech",
			category: "speech",
			tasks: ["text-to-speech"],
			nameKey: "settings.pages.providers.provider.microsoft-speech.title",
			name: "Microsoft / Azure Speech",
			descriptionKey: "settings.pages.providers.provider.microsoft-speech.description",
			description: "speech.microsoft.com",
			iconColor: "i-lobe-icons:microsoft",
			defaultOptions: () => ({ baseUrl: "https://unspeech.hyp3r.link/v1/" }),
			createProvider: async (config) => createUnMicrosoft(config.apiKey.trim(), config.baseUrl.trim()),
			capabilities: {
				listModels: async () => {
					return [{
						id: "v1",
						name: "v1",
						provider: "microsoft-speech",
						description: "",
						contextLength: 0,
						deprecated: false
					}];
				},
				listVoices: async (config) => {
					return (await listVoices$1({ ...createUnMicrosoft(config.apiKey.trim(), config.baseUrl.trim()).voice({ region: config.region }) })).map((voice) => {
						return {
							id: voice.id,
							name: voice.name,
							provider: "microsoft-speech",
							previewURL: voice.preview_audio_url,
							languages: voice.languages,
							gender: voice.labels?.gender
						};
					});
				}
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					const errors = [!config.apiKey && /* @__PURE__ */ new Error("API key is required."), !config.baseUrl && /* @__PURE__ */ new Error("Base URL is required.")].filter(Boolean);
					const res = baseUrlValidator.value(config.baseUrl);
					if (res) return res;
					return {
						errors,
						reason: errors.filter((e) => e).map((e) => String(e)).join(", ") || "",
						valid: !!config.apiKey && !!config.baseUrl
					};
				}
			}
		},
		"index-tts-vllm": {
			id: "index-tts-vllm",
			category: "speech",
			tasks: ["text-to-speech"],
			nameKey: "settings.pages.providers.provider.index-tts-vllm.title",
			name: "Index-TTS by Bilibili",
			descriptionKey: "settings.pages.providers.provider.index-tts-vllm.description",
			description: "index-tts.github.io",
			iconColor: "i-lobe-icons:bilibiliindex",
			defaultOptions: () => ({
				baseUrl: "http://localhost:11996/tts/",
				model: "IndexTTS-1.5"
			}),
			createProvider: async (config) => {
				return { speech: () => {
					return {
						baseURL: config.baseUrl,
						model: config.model || "IndexTTS-1.5"
					};
				} };
			},
			capabilities: {
				listModels: async () => {
					return [{
						id: "IndexTTS-1.5",
						name: "IndexTTS-1.5",
						provider: "index-tts-vllm",
						description: "Default model for Index-TTS vLLM deployment",
						contextLength: 0,
						deprecated: false
					}];
				},
				listVoices: async (config) => {
					const voicesUrl = config.baseUrl;
					const response = await fetch(`${voicesUrl}audio/voices`);
					if (!response.ok) throw new Error(`Failed to fetch voices: ${response.statusText}`);
					const voices = await response.json();
					return Object.keys(voices).map((voice) => {
						return {
							id: voice,
							name: voice,
							provider: "index-tts-vllm",
							languages: [{
								code: "cn",
								title: "Chinese"
							}, {
								code: "en",
								title: "English"
							}]
						};
					});
				}
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: async (config) => {
					const errors = [!config.baseUrl && /* @__PURE__ */ new Error("Base URL is required. Default to http://localhost:11996/tts/ for Index-TTS.")].filter(Boolean);
					const res = baseUrlValidator.value(config.baseUrl);
					if (res) return res;
					try {
						const controller = new AbortController();
						const timeout = setTimeout(() => controller.abort(), 5e3);
						const response = await fetch(`${config.baseUrl}audio/voices`, { signal: controller.signal });
						clearTimeout(timeout);
						if (!response.ok) {
							const reason = `IndexTTS unreachable: HTTP ${response.status} ${response.statusText}`;
							return {
								errors: [new Error(reason)],
								reason,
								valid: false
							};
						}
					} catch (err) {
						const reason = `IndexTTS connection failed: ${String(err)}`;
						return {
							errors: [err],
							reason,
							valid: false
						};
					}
					return {
						errors,
						reason: errors.filter((e) => e).map((e) => String(e)).join(", ") || "",
						valid: errors.length === 0
					};
				}
			}
		},
		"alibaba-cloud-model-studio": {
			id: "alibaba-cloud-model-studio",
			category: "speech",
			tasks: ["text-to-speech"],
			nameKey: "settings.pages.providers.provider.alibaba-cloud-model-studio.title",
			name: "Alibaba Cloud Model Studio",
			descriptionKey: "settings.pages.providers.provider.alibaba-cloud-model-studio.description",
			description: "bailian.console.aliyun.com",
			iconColor: "i-lobe-icons:alibabacloud",
			defaultOptions: () => ({ baseUrl: "https://unspeech.hyp3r.link/v1/" }),
			createProvider: async (config) => createUnAlibabaCloud(config.apiKey.trim(), config.baseUrl.trim()),
			capabilities: {
				listVoices: async (config) => {
					return (await listVoices$1({ ...createUnAlibabaCloud(config.apiKey.trim(), config.baseUrl.trim()).voice() })).map((voice) => {
						return {
							id: voice.id,
							name: voice.name,
							provider: "alibaba-cloud-model-studio",
							compatibleModels: voice.compatible_models,
							previewURL: voice.preview_audio_url,
							languages: voice.languages,
							gender: voice.labels?.gender
						};
					});
				},
				listModels: async () => {
					return [{
						id: "cosyvoice-v1",
						name: "CosyVoice",
						provider: "alibaba-cloud-model-studio",
						description: "",
						contextLength: 0,
						deprecated: false
					}, {
						id: "cosyvoice-v2",
						name: "CosyVoice (New)",
						provider: "alibaba-cloud-model-studio",
						description: "",
						contextLength: 0,
						deprecated: false
					}];
				}
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					const errors = [!config.apiKey && /* @__PURE__ */ new Error("API key is required."), !config.baseUrl && /* @__PURE__ */ new Error("Base URL is required.")].filter(Boolean);
					const res = baseUrlValidator.value(config.baseUrl);
					if (res) return res;
					return {
						errors,
						reason: errors.filter((e) => e).map((e) => String(e)).join(", ") || "",
						valid: !!config.apiKey && !!config.baseUrl
					};
				}
			}
		},
		"volcengine": {
			id: "volcengine",
			category: "speech",
			tasks: ["text-to-speech"],
			nameKey: "settings.pages.providers.provider.volcengine.title",
			name: "settings.pages.providers.provider.volcengine.title",
			descriptionKey: "settings.pages.providers.provider.volcengine.description",
			description: "volcengine.com",
			iconColor: "i-lobe-icons:volcengine",
			defaultOptions: () => ({ baseUrl: "https://unspeech.hyp3r.link/v1/" }),
			createProvider: async (config) => createUnVolcengine(config.apiKey.trim(), config.baseUrl.trim()),
			capabilities: {
				listVoices: async (config) => {
					return (await listVoices$1({ ...createUnVolcengine(config.apiKey.trim(), config.baseUrl.trim()).voice() })).map((voice) => {
						return {
							id: voice.id,
							name: voice.name,
							provider: "volcano-engine",
							previewURL: voice.preview_audio_url,
							languages: voice.languages,
							gender: voice.labels?.gender
						};
					});
				},
				listModels: async () => {
					return [{
						id: "v1",
						name: "v1",
						provider: "volcano-engine",
						description: "",
						contextLength: 0,
						deprecated: false
					}];
				}
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					const errors = [
						!config.apiKey && /* @__PURE__ */ new Error("API key is required."),
						!config.baseUrl && /* @__PURE__ */ new Error("Base URL is required."),
						!config.app?.appId && /* @__PURE__ */ new Error("App ID is required.")
					].filter(Boolean);
					const res = baseUrlValidator.value(config.baseUrl);
					if (res) return res;
					return {
						errors,
						reason: errors.filter((e) => e).map((e) => String(e)).join(", ") || "",
						valid: !!config.apiKey && !!config.baseUrl && !!config.app && !!config.app.appId
					};
				}
			}
		},
		"minimax-speech": {
			id: "minimax-speech",
			category: "speech",
			tasks: ["text-to-speech"],
			nameKey: "settings.pages.providers.provider.minimax-speech.title",
			name: "MiniMax Speech",
			descriptionKey: "settings.pages.providers.provider.minimax-speech.description",
			description: "minimax.io",
			icon: "i-lobe-icons:minimax",
			iconColor: "i-lobe-icons:minimax-color",
			defaultOptions: () => ({
				apiKey: "",
				baseUrl: "https://api.minimax.io"
			}),
			createProvider: async (config) => {
				const apiKey = config.apiKey.trim();
				const baseUrl = (config.baseUrl || "https://api.minimax.io").replace(/\/$/, "");
				return { speech: () => ({
					baseURL: `${baseUrl}/v1/`,
					model: "speech-2.8-hd",
					fetch: async (_input, init) => {
						if (!init?.body || typeof init.body !== "string") throw new Error("Invalid request body");
						const body = JSON.parse(init.body);
						const text = body.input;
						const voiceId = body.voice || "English_Graceful_Lady";
						const model = body.model || "speech-2.8-hd";
						const response = await fetch(`${baseUrl}/v1/t2a_v2`, {
							method: "POST",
							headers: {
								"Content-Type": "application/json",
								"Authorization": `Bearer ${apiKey}`
							},
							body: JSON.stringify({
								model,
								text,
								stream: true,
								voice_setting: {
									voice_id: voiceId,
									speed: 1,
									vol: 1,
									pitch: 0
								},
								audio_setting: {
									sample_rate: 32e3,
									bitrate: 128e3,
									format: "mp3",
									channel: 1
								}
							})
						});
						if (!response.ok || !response.body) throw new Error(`MiniMax TTS request failed: ${response.status} ${response.statusText}`);
						const reader = response.body.getReader();
						const decoder = new TextDecoder();
						const audioChunks = [];
						let buffer = "";
						while (true) {
							const { done, value } = await reader.read();
							if (done) break;
							buffer += decoder.decode(value, { stream: true });
							const lines = buffer.split("\n");
							buffer = lines.pop() || "";
							for (const line of lines) {
								if (!line.startsWith("data:")) continue;
								const jsonStr = line.slice(5).trim();
								if (!jsonStr || jsonStr === "[DONE]") continue;
								try {
									const eventData = JSON.parse(jsonStr);
									const audio = eventData?.data?.audio;
									if (audio && eventData?.data?.status !== 2) {
										const hexStr = audio;
										const bytes = new Uint8Array(hexStr.length / 2);
										for (let i = 0; i < hexStr.length; i += 2) bytes[i / 2] = Number.parseInt(hexStr.slice(i, i + 2), 16);
										audioChunks.push(bytes);
									}
								} catch {}
							}
						}
						const totalLength = audioChunks.reduce((sum, chunk) => sum + chunk.length, 0);
						const combined = new Uint8Array(totalLength);
						let offset = 0;
						for (const chunk of audioChunks) {
							combined.set(chunk, offset);
							offset += chunk.length;
						}
						return new Response(combined.buffer, {
							status: 200,
							headers: { "Content-Type": "audio/mpeg" }
						});
					}
				}) };
			},
			capabilities: {
				listModels: async () => [{
					id: "speech-2.8-hd",
					name: "Speech 2.8 HD",
					provider: "minimax-speech",
					description: "High-definition TTS model with natural prosody",
					contextLength: 0,
					deprecated: false
				}, {
					id: "speech-2.8-turbo",
					name: "Speech 2.8 Turbo",
					provider: "minimax-speech",
					description: "Fast TTS model for low-latency scenarios",
					contextLength: 0,
					deprecated: false
				}],
				listVoices: async () => [
					{
						id: "English_Graceful_Lady",
						name: "Graceful Lady",
						provider: "minimax-speech",
						gender: "female",
						languages: [{
							code: "en",
							title: "English"
						}]
					},
					{
						id: "English_Insightful_Speaker",
						name: "Insightful Speaker",
						provider: "minimax-speech",
						gender: "male",
						languages: [{
							code: "en",
							title: "English"
						}]
					},
					{
						id: "English_radiant_girl",
						name: "Radiant Girl",
						provider: "minimax-speech",
						gender: "female",
						languages: [{
							code: "en",
							title: "English"
						}]
					},
					{
						id: "English_Persuasive_Man",
						name: "Persuasive Man",
						provider: "minimax-speech",
						gender: "male",
						languages: [{
							code: "en",
							title: "English"
						}]
					},
					{
						id: "English_Lucky_Robot",
						name: "Lucky Robot",
						provider: "minimax-speech",
						gender: "neutral",
						languages: [{
							code: "en",
							title: "English"
						}]
					},
					{
						id: "English_expressive_narrator",
						name: "Expressive Narrator",
						provider: "minimax-speech",
						gender: "neutral",
						languages: [{
							code: "en",
							title: "English"
						}]
					},
					{
						id: "Mandarin_Gentle_Woman",
						name: "Gentle Woman",
						provider: "minimax-speech",
						gender: "female",
						languages: [{
							code: "zh",
							title: "Chinese"
						}]
					},
					{
						id: "Mandarin_Steadfast_Man",
						name: "Steadfast Man",
						provider: "minimax-speech",
						gender: "male",
						languages: [{
							code: "zh",
							title: "Chinese"
						}]
					},
					{
						id: "Mandarin_Sweet_Girl",
						name: "Sweet Girl",
						provider: "minimax-speech",
						gender: "female",
						languages: [{
							code: "zh",
							title: "Chinese"
						}]
					},
					{
						id: "Mandarin_Magnetic_Gentleman",
						name: "Magnetic Gentleman",
						provider: "minimax-speech",
						gender: "male",
						languages: [{
							code: "zh",
							title: "Chinese"
						}]
					}
				]
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					const errors = [!config.apiKey && /* @__PURE__ */ new Error("API key is required.")].filter(Boolean);
					return {
						errors,
						reason: errors.filter((e) => e).map((e) => String(e)).join(", ") || "",
						valid: !!config.apiKey
					};
				}
			}
		},
		"openrouter-audio-speech": buildOpenRouterAudioSpeechProvider((v) => baseUrlValidator.value(v)),
		"mimo-audio-speech": {
			id: "mimo-audio-speech",
			category: "speech",
			tasks: ["text-to-speech"],
			nameKey: "settings.pages.providers.provider.mimo.title",
			name: "Xiaomi MiMo",
			descriptionKey: "settings.pages.providers.provider.mimo.description",
			description: "api.xiaomimimo.com",
			icon: "i-simple-icons:xiaomi",
			defaultOptions: () => ({
				baseUrl: "https://api.xiaomimimo.com/v1/",
				model: "mimo-v2.5-tts",
				voice: "mimo_default",
				format: "wav"
			}),
			createProvider: async (config) => {
				const apiKey = config.apiKey?.trim() ?? "";
				const baseUrl = (config.baseUrl || "https://api.xiaomimimo.com/v1/").replace(/\/+$/, "");
				const defaultModel = config.model || "mimo-v2.5-tts";
				const defaultVoice = config.voice || "mimo_default";
				const defaultFormat = config.format || "wav";
				return { speech: () => ({
					baseURL: `${baseUrl}/`,
					model: defaultModel,
					fetch: async (_input, init) => {
						if (!init?.body || typeof init.body !== "string") throw new Error("Invalid request body");
						const body = JSON.parse(init.body);
						const text = body.input;
						const modelId = body.model || defaultModel;
						const format = body.response_format || defaultFormat;
						const stylePrompt = typeof body.style_prompt === "string" ? body.style_prompt.trim() : typeof config.stylePrompt === "string" ? config.stylePrompt.trim() : "";
						const voiceSample = typeof body.voice_sample === "string" ? body.voice_sample.trim() : typeof config.voiceSample === "string" ? config.voiceSample.trim() : "";
						const userPrompt = modelId === "mimo-v2.5-tts-voiceclone" ? stylePrompt : stylePrompt || "Use a natural, clear speaking style.";
						const audio = { format };
						if (modelId === "mimo-v2.5-tts-voiceclone") {
							if (!voiceSample) throw new Error("MiMo voice clone requires a base64 audio sample in data URI format.");
							audio.voice = voiceSample;
						} else if (modelId === "mimo-v2.5-tts") audio.voice = body.voice || defaultVoice;
						if (modelId === "mimo-v2.5-tts-voicedesign" && !stylePrompt) throw new Error("MiMo voice design requires a style prompt in the user message.");
						const response = await fetch(`${baseUrl}/chat/completions`, {
							method: "POST",
							headers: {
								"Content-Type": "application/json",
								"api-key": apiKey
							},
							body: JSON.stringify({
								model: modelId,
								messages: [{
									role: "user",
									content: userPrompt
								}, {
									role: "assistant",
									content: text
								}],
								audio
							})
						});
						if (!response.ok || !response.body) throw new Error(`MiMo TTS request failed: ${response.status} ${response.statusText}`);
						const audioBase64 = (await response.json())?.choices?.[0]?.message?.audio?.data;
						if (!audioBase64) throw new Error("MiMo TTS response missing audio data");
						const binaryString = atob(audioBase64);
						const bytes = new Uint8Array(binaryString.length);
						for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
						const contentType = format === "wav" ? "audio/wav" : format === "mp3" ? "audio/mpeg" : `audio/${format}`;
						return new Response(bytes.buffer, {
							status: 200,
							headers: { "Content-Type": contentType }
						});
					}
				}) };
			},
			capabilities: {
				listModels: async () => [
					{
						id: "mimo-v2.5-tts",
						name: "MiMo v2.5 TTS",
						provider: "mimo-audio-speech",
						description: "Preset voice synthesis with the built-in MiMo voice list",
						contextLength: 0,
						deprecated: false
					},
					{
						id: "mimo-v2.5-tts-voicedesign",
						name: "MiMo v2.5 TTS Voice Design",
						provider: "mimo-audio-speech",
						description: "Design a new voice from a natural language description",
						contextLength: 0,
						deprecated: false
					},
					{
						id: "mimo-v2.5-tts-voiceclone",
						name: "MiMo v2.5 TTS Voice Clone",
						provider: "mimo-audio-speech",
						description: "Clone a voice from a base64-encoded audio sample",
						contextLength: 0,
						deprecated: false
					}
				],
				listVoices: async () => [
					{
						id: "mimo_default",
						name: "MiMo-默认",
						provider: "mimo-audio-speech",
						gender: "female",
						languages: [{
							code: "en",
							title: "English"
						}, {
							code: "zh",
							title: "Chinese"
						}]
					},
					{
						id: "冰糖",
						name: "冰糖",
						provider: "mimo-audio-speech",
						gender: "female",
						languages: [{
							code: "zh",
							title: "Chinese"
						}]
					},
					{
						id: "茉莉",
						name: "茉莉",
						provider: "mimo-audio-speech",
						gender: "female",
						languages: [{
							code: "zh",
							title: "Chinese"
						}]
					},
					{
						id: "苏打",
						name: "苏打",
						provider: "mimo-audio-speech",
						gender: "male",
						languages: [{
							code: "zh",
							title: "Chinese"
						}]
					},
					{
						id: "白桦",
						name: "白桦",
						provider: "mimo-audio-speech",
						gender: "male",
						languages: [{
							code: "zh",
							title: "Chinese"
						}]
					},
					{
						id: "Mia",
						name: "Mia",
						provider: "mimo-audio-speech",
						gender: "female",
						languages: [{
							code: "en",
							title: "English"
						}]
					},
					{
						id: "Chloe",
						name: "Chloe",
						provider: "mimo-audio-speech",
						gender: "female",
						languages: [{
							code: "en",
							title: "English"
						}]
					},
					{
						id: "Milo",
						name: "Milo",
						provider: "mimo-audio-speech",
						gender: "male",
						languages: [{
							code: "en",
							title: "English"
						}]
					},
					{
						id: "Dean",
						name: "Dean",
						provider: "mimo-audio-speech",
						gender: "male",
						languages: [{
							code: "en",
							title: "English"
						}]
					}
				]
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					const errors = [!config.apiKey && /* @__PURE__ */ new Error("API key is required."), !config.baseUrl && /* @__PURE__ */ new Error("Base URL is required.")].filter(Boolean);
					const res = baseUrlValidator.value(config.baseUrl);
					if (res) return res;
					return {
						errors,
						reason: errors.map((e) => e.message).join(", ") || "",
						valid: !!config.apiKey && !!config.baseUrl
					};
				}
			}
		},
		"comet-api-speech": buildOpenAICompatibleProvider({
			id: "comet-api-speech",
			name: "CometAPI Speech",
			nameKey: "settings.pages.providers.provider.comet-api.title",
			descriptionKey: "settings.pages.providers.provider.comet-api.description",
			icon: "i-lobe-icons:cometapi",
			description: "cometapi.com",
			category: "speech",
			tasks: ["text-to-speech"],
			defaultBaseUrl: "https://api.cometapi.com/v1/",
			creator: (apiKey, baseURL = "https://api.cometapi.com/v1/") => merge$1(createModelProvider({
				apiKey,
				baseURL
			}), createSpeechProvider$1({
				apiKey,
				baseURL
			})),
			validation: [ProviderValidationCheck.ModelList]
		}),
		"comet-api-transcription": buildOpenAICompatibleProvider({
			id: "comet-api-transcription",
			name: "CometAPI Transcription",
			nameKey: "settings.pages.providers.provider.comet-api.title",
			descriptionKey: "settings.pages.providers.provider.comet-api.description",
			icon: "i-lobe-icons:cometapi",
			description: "cometapi.com",
			category: "transcription",
			tasks: [
				"speech-to-text",
				"automatic-speech-recognition",
				"asr",
				"stt"
			],
			defaultBaseUrl: "https://api.cometapi.com/v1/",
			creator: (apiKey, baseURL = "https://api.cometapi.com/v1/") => merge$1(createModelProvider({
				apiKey,
				baseURL
			}), createTranscriptionProvider({
				apiKey,
				baseURL
			})),
			validation: [ProviderValidationCheck.ModelList]
		}),
		"mimo-audio-transcription": {
			id: "mimo-audio-transcription",
			category: "transcription",
			tasks: [
				"speech-to-text",
				"automatic-speech-recognition",
				"asr",
				"stt"
			],
			nameKey: "settings.pages.providers.provider.mimo.title",
			name: "Xiaomi MiMo",
			descriptionKey: "settings.pages.providers.provider.mimo.description",
			description: "api.xiaomimimo.com",
			icon: "i-simple-icons:xiaomi",
			defaultOptions: () => ({
				baseUrl: "https://api.xiaomimimo.com/v1/",
				model: "mimo-v2-omni"
			}),
			createProvider: async (config) => {
				const apiKey = config.apiKey?.trim() ?? "";
				const rawBaseUrl = `${(config.baseUrl || "https://api.xiaomimimo.com/v1/").replace(/\/+$/, "")}/`;
				const defaultModel = config.model || "mimo-v2-omni";
				return { transcription: (model) => ({
					baseURL: rawBaseUrl,
					model: model || defaultModel,
					headers: {},
					fetch: async (_input, init) => {
						const formData = init?.body;
						const file = formData?.get("file");
						const modelName = formData?.get("model") || defaultModel;
						if (!file) throw new Error("No audio file provided for transcription.");
						const base64DataUri = await new Promise((resolve, reject) => {
							const reader = new FileReader();
							reader.onload = () => resolve(reader.result);
							reader.onerror = () => reject(/* @__PURE__ */ new Error("Failed to read audio file"));
							reader.readAsDataURL(file);
						});
						const formatFromMime = (base64DataUri.split(";")[0]?.split(":")[1] || "audio/wav").split("/")[1] || "wav";
						const base64Data = base64DataUri.split(",")[1];
						const audioFormat = formatFromMime === "webm" ? "webm" : formatFromMime === "mp4" ? "mp4" : formatFromMime === "mpeg" || formatFromMime === "mp3" ? "mp3" : "wav";
						const response = await fetch(`${rawBaseUrl}chat/completions`, {
							method: "POST",
							headers: {
								"Content-Type": "application/json",
								"api-key": apiKey
							},
							body: JSON.stringify({
								model: modelName,
								messages: [{
									role: "user",
									content: [{
										type: "text",
										text: "Transcribe the audio content."
									}, {
										type: "input_audio",
										input_audio: {
											data: base64Data,
											format: audioFormat
										}
									}]
								}]
							})
						});
						if (!response.ok) {
							const errorBody = await response.text().catch(() => "");
							throw new Error(`MiMo transcription failed: ${response.status} ${response.statusText}${errorBody ? ` — ${errorBody}` : ""}`);
						}
						const text = (await response.json())?.choices?.[0]?.message?.content || "";
						return new Response(JSON.stringify({ text }), {
							status: 200,
							headers: { "Content-Type": "application/json" }
						});
					}
				}) };
			},
			capabilities: { listModels: async () => [{
				id: "mimo-v2-omni",
				name: "MiMo V2 Omni",
				provider: "mimo-audio-transcription",
				description: "Omni-modal model with native audio understanding and speech-to-text",
				contextLength: 256e3,
				deprecated: false
			}, {
				id: "mimo-v2.5",
				name: "MiMo V2.5",
				provider: "mimo-audio-transcription",
				description: "Latest omni-modal model with audio understanding, 1M context",
				contextLength: 1e6,
				deprecated: false
			}] },
			transcriptionFeatures: {
				supportsGenerate: true,
				supportsStreamOutput: false,
				supportsStreamInput: false
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: (config) => {
					const errors = [!config.apiKey && /* @__PURE__ */ new Error("API key is required."), !config.baseUrl && /* @__PURE__ */ new Error("Base URL is required.")].filter(Boolean);
					const res = baseUrlValidator.value(config.baseUrl);
					if (res) return res;
					return {
						errors,
						reason: errors.map((e) => e.message).join(", ") || "",
						valid: !!config.apiKey && !!config.baseUrl
					};
				}
			}
		},
		"player2-speech": {
			id: "player2-speech",
			category: "speech",
			tasks: ["text-to-speech"],
			nameKey: "settings.pages.providers.provider.player2.title",
			name: "Player2 Speech",
			descriptionKey: "settings.pages.providers.provider.player2.description",
			description: "player2.game",
			icon: "i-lobe-icons:player2",
			defaultOptions: () => ({ baseUrl: "http://localhost:4315/v1/" }),
			createProvider: async (config) => createPlayer2(config.baseUrl.trim(), "airi"),
			capabilities: {
				listModels: async () => {
					return [{
						id: "player2-tts",
						name: "Player2 Speech",
						provider: "player2-speech",
						description: "Default model for Player2 speech endpoint",
						contextLength: 0,
						deprecated: false
					}];
				},
				listVoices: async (config) => {
					const baseUrl = config.baseUrl.endsWith("/") ? config.baseUrl.slice(0, -1) : config.baseUrl;
					return await fetch(`${baseUrl}/tts/voices`).then((res) => res.json()).then(({ voices }) => voices.map(({ id, language, name, gender }) => ({
						id,
						name,
						provider: "player2-speech",
						gender,
						languages: [{
							american_english: {
								code: "en",
								title: "English"
							},
							british_english: {
								code: "en",
								title: "English"
							},
							japanese: {
								code: "ja",
								title: "Japanese"
							},
							mandarin_chinese: {
								code: "zh",
								title: "Chinese"
							},
							spanish: {
								code: "es",
								title: "Spanish"
							},
							french: {
								code: "fr",
								title: "French"
							},
							hindi: {
								code: "hi",
								title: "Hindi"
							},
							italian: {
								code: "it",
								title: "Italian"
							},
							brazilian_portuguese: {
								code: "pt",
								title: "Portuguese"
							}
						}[language]]
					})));
				}
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: async (config) => {
					const errors = [!config.baseUrl && /* @__PURE__ */ new Error("Base URL is required. Default to http://localhost:4315/v1/")].filter(Boolean);
					const res = baseUrlValidator.value(config.baseUrl);
					if (res) return res;
					try {
						const controller = new AbortController();
						const timeout = setTimeout(() => controller.abort(), 5e3);
						const response = await fetch(`${config.baseUrl}health`, {
							method: "GET",
							headers: { "player2-game-key": "airi" },
							signal: controller.signal
						});
						clearTimeout(timeout);
						if (!response.ok) {
							const reason = `Player2 speech unreachable: HTTP ${response.status} ${response.statusText}`;
							return {
								errors: [new Error(reason)],
								reason,
								valid: false
							};
						}
					} catch (err) {
						const reason = `Player2 speech connection failed: ${String(err)}`;
						return {
							errors: [err],
							reason,
							valid: false
						};
					}
					return {
						errors,
						reason: errors.filter((e) => e).map((e) => String(e)).join(", ") || "",
						valid: errors.length === 0
					};
				}
			}
		},
		"kokoro-local": {
			id: "kokoro-local",
			category: "speech",
			tasks: ["text-to-speech"],
			nameKey: "settings.pages.providers.provider.kokoro-local.title",
			name: "Kokoro TTS",
			descriptionKey: "settings.pages.providers.provider.kokoro-local.description",
			description: "Local text-to-speech using Kokoro-82M.",
			icon: "i-lobe-icons:speaker",
			defaultOptions: () => {
				const capabilities = getCachedWebGPUCapabilities();
				return {
					model: getDefaultKokoroModel(capabilities?.supported ?? (typeof navigator !== "undefined" && !!navigator.gpu), capabilities?.fp16Supported ?? false),
					voiceId: ""
				};
			},
			createProvider: async (_config) => {
				const workerManagerPromise = getKokoroAdapter();
				return { speech: () => {
					return {
						baseURL: "http://kokoro-local/v1/",
						model: "kokoro-82m",
						fetch: async (_input, init) => {
							try {
								if (!init?.body || typeof init.body !== "string") throw new Error("Invalid request body");
								const body = JSON.parse(init.body);
								const text = body.input;
								const voice = body.voice;
								if (!voice) throw new Error("Voice parameter is required");
								const buffer = await (await workerManagerPromise).generate(text, voice);
								return new Response(buffer, {
									status: 200,
									headers: { "Content-Type": "audio/wav" }
								});
							} catch (error) {
								console.error("Kokoro TTS generation failed:", error);
								throw error;
							}
						}
					};
				} };
			},
			capabilities: {
				listModels: async (_config) => {
					const caps = getCachedWebGPUCapabilities();
					return kokoroModelsToModelInfo(caps?.supported ?? (typeof navigator !== "undefined" && !!navigator.gpu), t, caps?.fp16Supported ?? false);
				},
				loadModel: async (config, _hooks) => {
					const modelId = config.model;
					if (!modelId) throw new Error("No model specified");
					const modelDef = KOKORO_MODELS.find((m) => m.id === modelId);
					if (!modelDef) throw new Error(`Invalid model: ${modelId}. Must be one of: ${KOKORO_MODELS.map((m) => m.id).join(", ")}`);
					if (modelDef.platform === "webgpu") {
						if (!(getCachedWebGPUCapabilities()?.supported ?? (typeof navigator !== "undefined" && !!navigator.gpu))) throw new Error("WebGPU is required for this model but is not available in your browser");
					}
					try {
						await (await getKokoroAdapter()).loadModel(modelDef.quantization, modelDef.platform, { onProgress: _hooks?.onProgress ? (p) => {
							_hooks.onProgress({
								name: p.file ?? "",
								file: p.file ?? "",
								progress: p.percent >= 0 ? p.percent : 0,
								status: "progress",
								loaded: p.loaded ?? 0,
								total: p.total ?? 0
							});
						} : void 0 });
					} catch (error) {
						console.error("Failed to load Kokoro model:", error);
						throw error;
					}
				},
				listVoices: (() => {
					let lastLoadedModelId = null;
					return async (config) => {
						try {
							const workerManager = await getKokoroAdapter();
							const modelId = config.model;
							if (workerManager.state !== "ready" || modelId && modelId !== lastLoadedModelId) {
								if (modelId) {
									const modelDef = KOKORO_MODELS.find((m) => m.id === modelId);
									if (modelDef) {
										if (modelDef.platform === "webgpu") {
											if (!(getCachedWebGPUCapabilities()?.supported ?? (typeof navigator !== "undefined" && !!navigator.gpu))) throw new Error("WebGPU is required for this model but is not available in your browser");
										}
										await workerManager.loadModel(modelDef.quantization, modelDef.platform);
										lastLoadedModelId = modelId;
									}
								}
							}
							const modelVoices = workerManager.getVoices();
							const languageMap = {
								"en-us": {
									code: "en-US",
									title: "English (US)"
								},
								"en-gb": {
									code: "en-GB",
									title: "English (UK)"
								},
								"ja": {
									code: "ja",
									title: "Japanese"
								},
								"zh-cn": {
									code: "zh-CN",
									title: "Chinese (Mandarin)"
								},
								"es": {
									code: "es",
									title: "Spanish"
								},
								"fr": {
									code: "fr",
									title: "French"
								},
								"hi": {
									code: "hi",
									title: "Hindi"
								},
								"it": {
									code: "it",
									title: "Italian"
								},
								"pt-br": {
									code: "pt-BR",
									title: "Portuguese (Brazil)"
								}
							};
							return Object.entries(modelVoices).map(([id, voice]) => {
								const languageCode = voice.language.toLowerCase();
								const languageInfo = languageMap[languageCode] || {
									code: languageCode,
									title: voice.language
								};
								return {
									id,
									name: `${voice.name} (${voice.gender}, ${languageInfo.title.split("(")[0].trim()})`,
									provider: "kokoro-local",
									languages: [languageInfo],
									gender: voice.gender.toLowerCase()
								};
							});
						} catch (error) {
							console.error("Failed to fetch Kokoro voices:", error);
							return [];
						}
					};
				})()
			},
			validators: {
				chatPingCheckAvailable: false,
				validateProviderConfig: async (config) => {
					const model = config.model;
					if (!model) return {
						errors: [/* @__PURE__ */ new Error("No model selected")],
						reason: "Please select a model from the dropdown menu",
						valid: false
					};
					if (!KOKORO_MODELS.some((m) => m.id === model)) return {
						errors: [/* @__PURE__ */ new Error(`Invalid model: ${model}`)],
						reason: `Invalid model. Must be one of: ${KOKORO_MODELS.map((m) => m.id).join(", ")}`,
						valid: false
					};
					return {
						errors: [],
						reason: "",
						valid: true
					};
				}
			}
		}
	};
	const definedProviders = listProviders();
	const translatedProviderMetadata = convertProviderDefinitionsToMetadata(definedProviders, t, providerMetadata);
	const providerValidationIntervalMsById = /* @__PURE__ */ new Map();
	for (const definition of definedProviders) {
		const intervalMs = getProviderValidationIntervalMs({
			definition,
			contextOptions: { t }
		});
		if (intervalMs && intervalMs > 0) providerValidationIntervalMsById.set(definition.id, intervalMs);
	}
	for (const [providerId, translated] of Object.entries(translatedProviderMetadata)) providerMetadata[providerId] = translated;
	const providerRuntimeState = ref({});
	const providerValidationInFlight = /* @__PURE__ */ new Map();
	const providerRevalidationLoops = /* @__PURE__ */ new Map();
	const configuredProviders = computed(() => {
		const result = {};
		for (const [key, state] of Object.entries(providerRuntimeState.value)) result[key] = state.isConfigured;
		return result;
	});
	function markProviderAdded(providerId) {
		addedProviders.value[providerId] = true;
	}
	function unmarkProviderAdded(providerId) {
		delete addedProviders.value[providerId];
	}
	async function validateProvider(providerId, options = {}) {
		const metadata = providerMetadata[providerId];
		if (!metadata) return false;
		if (providerId === "browser-web-speech-api") {
			if (!providerCredentials.value[providerId]) providerCredentials.value[providerId] = getDefaultProviderConfig(providerId);
		}
		const config = providerCredentials.value[providerId];
		if (!config && providerId !== "browser-web-speech-api") return false;
		const configString = JSON.stringify(config || {});
		const runtimeState = providerRuntimeState.value[providerId];
		const cacheKey = `${providerId}:${configString}`;
		const forceValidation = options.force === true;
		if (!forceValidation && runtimeState?.validatedCredentialHash === configString && typeof runtimeState.isConfigured === "boolean") return runtimeState.isConfigured;
		if (!forceValidation) {
			const pending = providerValidationInFlight.get(cacheKey);
			if (pending) return pending;
		}
		const runValidation = async () => {
			const validationResult = await metadata.validators.validateProviderConfig(config || {}, { skipChatPingCheck: true });
			if (providerRuntimeState.value[providerId]) {
				providerRuntimeState.value[providerId].isConfigured = validationResult.valid;
				providerRuntimeState.value[providerId].validatedCredentialHash = configString;
				if (validationResult.valid && ["browser-web-speech-api", "player2"].includes(providerId)) markProviderAdded(providerId);
			}
			return validationResult.valid;
		};
		if (forceValidation) return runValidation();
		const task = runValidation();
		providerValidationInFlight.set(cacheKey, task);
		return task.finally(() => {
			providerValidationInFlight.delete(cacheKey);
		});
	}
	function getDefaultProviderConfig(providerId) {
		const defaultOptions = providerMetadata[providerId]?.defaultOptions?.() || {};
		return {
			...defaultOptions,
			...Object.hasOwn(defaultOptions, "baseUrl") ? {} : { baseUrl: "" }
		};
	}
	function initializeProvider(providerId) {
		if (!providerCredentials.value[providerId]) providerCredentials.value[providerId] = getDefaultProviderConfig(providerId);
		if (!providerRuntimeState.value[providerId]) providerRuntimeState.value[providerId] = {
			isConfigured: false,
			models: [],
			isLoadingModels: false,
			modelLoadError: null
		};
	}
	Object.keys(providerMetadata).forEach(initializeProvider);
	function startPeriodicRuntimeValidation() {
		for (const [providerId, intervalMs] of providerValidationIntervalMsById.entries()) {
			if (!providerMetadata[providerId] || intervalMs <= 0) continue;
			if (providerRevalidationLoops.has(providerId)) continue;
			const loop = useIntervalFn(() => {
				validateProvider(providerId, { force: true });
			}, intervalMs, {
				immediate: false,
				immediateCallback: false
			});
			loop.resume();
			providerRevalidationLoops.set(providerId, loop);
		}
	}
	async function updateConfigurationStatus() {
		await Promise.all(Object.entries(providerMetadata).map(async ([providerId]) => {
			try {
				if (providerRuntimeState.value[providerId]) {
					const isValid = await validateProvider(providerId);
					providerRuntimeState.value[providerId].isConfigured = isValid;
				}
			} catch {
				if (providerRuntimeState.value[providerId]) providerRuntimeState.value[providerId].isConfigured = false;
			}
		}));
	}
	watch(providerCredentials, updateConfigurationStatus, {
		deep: true,
		immediate: true
	});
	startPeriodicRuntimeValidation();
	watch(() => authState.isAuthenticated, updateConfigurationStatus);
	const availableProviders = computed(() => Object.keys(providerMetadata).filter((providerId) => providerRuntimeState.value[providerId]?.isConfigured));
	const availableModels = computed(() => {
		const result = {};
		for (const [key, state] of Object.entries(providerRuntimeState.value)) result[key] = state.models;
		return result;
	});
	const isLoadingModels = computed(() => {
		const result = {};
		for (const [key, state] of Object.entries(providerRuntimeState.value)) result[key] = state.isLoadingModels;
		return result;
	});
	const modelLoadError = computed(() => {
		const result = {};
		for (const [key, state] of Object.entries(providerRuntimeState.value)) result[key] = state.modelLoadError;
		return result;
	});
	function deleteProvider(providerId) {
		delete providerCredentials.value[providerId];
		delete providerRuntimeState.value[providerId];
		unmarkProviderAdded(providerId);
	}
	function forceProviderConfigured(providerId) {
		if (providerRuntimeState.value[providerId]) {
			providerRuntimeState.value[providerId].isConfigured = true;
			const config = providerCredentials.value[providerId];
			if (config) providerRuntimeState.value[providerId].validatedCredentialHash = JSON.stringify(config);
		}
		markProviderAdded(providerId);
	}
	function setProviderUnconfigured(providerId) {
		if (providerRuntimeState.value[providerId]) {
			providerRuntimeState.value[providerId].isConfigured = false;
			providerRuntimeState.value[providerId].validatedCredentialHash = void 0;
		}
		unmarkProviderAdded(providerId);
	}
	async function resetProviderSettings() {
		providerCredentials.value = {};
		addedProviders.value = {};
		providerRuntimeState.value = {};
		Object.keys(providerMetadata).forEach(initializeProvider);
		await updateConfigurationStatus();
	}
	async function fetchModelsForProvider(providerId) {
		const metadata = providerMetadata[providerId];
		if (!metadata) return [];
		const config = providerCredentials.value[providerId];
		if (!config && metadata.requiresCredentials !== false) return [];
		const runtimeState = providerRuntimeState.value[providerId];
		if (runtimeState) {
			runtimeState.isLoadingModels = true;
			runtimeState.modelLoadError = null;
		}
		try {
			const models = metadata.capabilities.listModels ? await metadata.capabilities.listModels(config || {}) : [];
			if (runtimeState) {
				runtimeState.models = uniqBy(models.filter((model) => !!model.id), (m) => m.id).map((model) => ({
					id: model.id,
					name: model.name,
					description: model.description,
					contextLength: model.contextLength,
					deprecated: model.deprecated,
					provider: providerId
				}));
				return runtimeState.models;
			}
			return [];
		} catch (error) {
			console.error(`Error fetching models for ${providerId}:`, error);
			if (runtimeState) runtimeState.modelLoadError = error instanceof Error ? error.message : "Unknown error";
			return [];
		} finally {
			if (runtimeState) runtimeState.isLoadingModels = false;
		}
	}
	function getModelsForProvider(providerId) {
		return providerRuntimeState.value[providerId]?.models || [];
	}
	const allAvailableModels = computed(() => {
		const models = [];
		for (const providerId of availableProviders.value) models.push(...providerRuntimeState.value[providerId]?.models || []);
		return models;
	});
	async function loadModelsForConfiguredProviders() {
		for (const providerId of availableProviders.value) if (providerMetadata[providerId].capabilities.listModels) await fetchModelsForProvider(providerId);
	}
	const previousCredentialHashes = ref({});
	watch(providerCredentials, (newCreds) => {
		const changedProviders = [];
		for (const providerId in newCreds) {
			const currentConfig = newCreds[providerId];
			const currentHash = JSON.stringify(currentConfig);
			if (currentHash !== previousCredentialHashes.value[providerId]) {
				changedProviders.push(providerId);
				previousCredentialHashes.value[providerId] = currentHash;
			}
		}
		for (const providerId of changedProviders) {
			disposeProviderInstance(providerId);
			if (providerRuntimeState.value[providerId]?.isConfigured && providerMetadata[providerId]?.capabilities.listModels) fetchModelsForProvider(providerId);
		}
	}, {
		deep: true,
		immediate: true
	});
	function getProviderMetadata(providerId) {
		const metadata = providerMetadata[providerId];
		if (!metadata) throw new Error(`Provider metadata for ${providerId} not found`);
		return {
			...metadata,
			localizedName: t(metadata.nameKey, metadata.name),
			localizedDescription: t(metadata.descriptionKey, metadata.description)
		};
	}
	const definedProviderIds = new Set(definedProviders.map((d) => d.id));
	const allProvidersMetadata = computed(() => {
		const localize = (metadata) => ({
			...metadata,
			localizedName: t(metadata.nameKey, metadata.name),
			localizedDescription: t(metadata.descriptionKey, metadata.description),
			configured: providerRuntimeState.value[metadata.id]?.isConfigured || false
		});
		const ordered = definedProviders.filter((d) => providerMetadata[d.id]).map((d) => localize(providerMetadata[d.id]));
		const legacy = Object.values(providerMetadata).filter((m) => !definedProviderIds.has(m.id)).map(localize);
		return [...ordered, ...legacy];
	});
	function getTranscriptionFeatures(providerId) {
		const features = providerMetadata[providerId]?.transcriptionFeatures;
		return {
			supportsGenerate: features?.supportsGenerate ?? true,
			supportsStreamOutput: features?.supportsStreamOutput ?? false,
			supportsStreamInput: features?.supportsStreamInput ?? false
		};
	}
	async function getProviderInstance(providerId) {
		const cached = providerInstanceCache.value[providerId];
		if (cached) return cached;
		const metadata = providerMetadata[providerId];
		if (!metadata) throw new Error(`Provider metadata for ${providerId} not found`);
		let config = providerCredentials.value[providerId];
		const noCredentials = metadata.requiresCredentials === false || providerId === "browser-web-speech-api";
		if (!config && noCredentials) {
			config = getDefaultProviderConfig(providerId) || {};
			providerCredentials.value[providerId] = config;
		}
		if (!config && !noCredentials) throw new Error(`Provider credentials for ${providerId} not found`);
		try {
			const instance = await metadata.createProvider(config || {});
			providerInstanceCache.value[providerId] = instance;
			return instance;
		} catch (error) {
			console.error(`Error creating provider instance for ${providerId}:`, error);
			throw error;
		}
	}
	async function disposeProviderInstance(providerId) {
		const instance = providerInstanceCache.value[providerId];
		if (instance?.dispose) await instance.dispose();
		delete providerInstanceCache.value[providerId];
	}
	const availableProvidersMetadata = computedAsync(async () => {
		const providers = [];
		for (const provider of allProvidersMetadata.value) if (await (getProviderMetadata(provider.id).isAvailableBy || (() => true))()) providers.push(provider);
		return providers;
	}, []);
	const allChatProvidersMetadata = computed(() => {
		return availableProvidersMetadata.value.filter((metadata) => metadata.category === "chat");
	});
	const allAudioSpeechProvidersMetadata = computed(() => {
		return availableProvidersMetadata.value.filter((metadata) => metadata.category === "speech");
	});
	const allAudioTranscriptionProvidersMetadata = computed(() => {
		return availableProvidersMetadata.value.filter((metadata) => metadata.category === "transcription");
	});
	const configuredChatProvidersMetadata = computed(() => {
		return allChatProvidersMetadata.value.filter((metadata) => configuredProviders.value[metadata.id]);
	});
	const configuredSpeechProvidersMetadata = computed(() => {
		return allAudioSpeechProvidersMetadata.value.filter((metadata) => configuredProviders.value[metadata.id]);
	});
	const configuredTranscriptionProvidersMetadata = computed(() => {
		return allAudioTranscriptionProvidersMetadata.value.filter((metadata) => configuredProviders.value[metadata.id]);
	});
	function isProviderConfigDirty(providerId) {
		const config = providerCredentials.value[providerId];
		if (!config) return false;
		const defaultOptions = getDefaultProviderConfig(providerId);
		return JSON.stringify(config) !== JSON.stringify(defaultOptions);
	}
	function shouldListProvider(providerId) {
		return !!addedProviders.value[providerId] || isProviderConfigDirty(providerId);
	}
	const persistedProvidersMetadata = computed(() => {
		return availableProvidersMetadata.value.filter((metadata) => shouldListProvider(metadata.id));
	});
	const persistedChatProvidersMetadata = computed(() => {
		return persistedProvidersMetadata.value.filter((metadata) => metadata.category === "chat");
	});
	const persistedSpeechProvidersMetadata = computed(() => {
		return persistedProvidersMetadata.value.filter((metadata) => metadata.category === "speech");
	});
	const persistedTranscriptionProvidersMetadata = computed(() => {
		return persistedProvidersMetadata.value.filter((metadata) => metadata.category === "transcription");
	});
	function getProviderConfig(providerId) {
		return providerCredentials.value[providerId];
	}
	return {
		providers: providerCredentials,
		getProviderConfig,
		addedProviders,
		markProviderAdded,
		unmarkProviderAdded,
		deleteProvider,
		availableProviders,
		configuredProviders,
		providerRuntimeState,
		providerMetadata,
		getProviderMetadata,
		getTranscriptionFeatures,
		allProvidersMetadata,
		initializeProvider,
		validateProvider,
		availableModels,
		isLoadingModels,
		modelLoadError,
		fetchModelsForProvider,
		getModelsForProvider,
		allAvailableModels,
		loadModelsForConfiguredProviders,
		getProviderInstance,
		disposeProviderInstance,
		resetProviderSettings,
		forceProviderConfigured,
		setProviderUnconfigured,
		availableProvidersMetadata,
		allChatProvidersMetadata,
		allAudioSpeechProvidersMetadata,
		allAudioTranscriptionProvidersMetadata,
		configuredChatProvidersMetadata,
		configuredSpeechProvidersMetadata,
		configuredTranscriptionProvidersMetadata,
		persistedProvidersMetadata,
		persistedChatProvidersMetadata,
		persistedSpeechProvidersMetadata,
		persistedTranscriptionProvidersMetadata
	};
});
//#endregion
export { RemoteAPIError as A, Mutex$1 as B, determineStepType as C, stepCountAtLeast as D, shouldStop as E, responseCatch as F, responseJSON$1 as I, trampoline as L, requestBody as M, requestHeaders$1 as N, DelayedPromise as O, requestURL$1 as P, getDefinedProvider as R, chat as S, resolveStepOptions as T, uniqBy as V, setupOfficialSpeechAutoPick as _, getKokoroAdapter as a, listModels$1 as b, detectWebGPU as c, stringifyEntities as d, stringifyEntitiesLight as f, EmotionThinkMotionName as g, EMOTION_VRMExpressionName_value as h, getDefaultKokoroModel as i, objCamelToSnake$1 as j, JSONParseError as k, getCachedWebGPUCapabilities as l, EMOTION_VALUES as m, streamWebSpeechAPITranscription as n, TIMEOUTS as o, EMOTION_EmotionMotionName_value as p, KOKORO_MODELS as r, Mutex as s, useProvidersStore as t, ccount as u, getValidatorsOfProvider as v, executeTool as w, generateText as x, validateProvider as y, listProviders as z };
