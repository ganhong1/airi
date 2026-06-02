import { St as ref, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs, n as defineStore } from "./pinia-BYJWgWmD.js";
import { t as defineInvoke } from "./src-CTs6h4Ci-FQd70Q66.js";
import { m as artistryGenerateHeadless } from "./src-BZC-xhvt.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { c as object, d as union, n as _enum, r as _null, s as number, u as string } from "./schemas-DfwkrYzY.js";
import { i as useConsciousnessStore, t as useAiriCardStore } from "./airi-card-DdZKKh1E.js";
import { n as useArtistryStore, t as resolveArtistryConfigFromStore } from "./artistry-D_ZvS45w.js";
import { l as rawTool, u as tool } from "./vision-B4rpZW5u.js";
import { r as toJsonSchema } from "./index-DoHiaFQM-Cn19NLxY.js";
import { i as useChatContextStore, r as useChatStreamStore, s as useChatSessionStore, t as useChatOrchestratorStore } from "./chat-DhRLZRIi.js";
import { t as createContext } from "./renderer-CTtQesM4.js";
import { t as useBackgroundStore } from "./background-D1k-jTSd.js";
import { $ as widgetsRemove, G as widgetsAdd, K as widgetsClear, Q as widgetsPrepareWindow, Z as widgetsOpenWindow, nt as widgetsUpdate } from "./eventa-BjVtX3qO.js";
import { n as sanitizeExtensionUiDispatchProps } from "./host-5rexnH8P.js";
//#region ../../packages/stage-ui/src/stores/chat/maintenance.ts
var useChatMaintenanceStore = defineStore("chat-maintenance", () => {
	const chatSession = useChatSessionStore();
	const chatStream = useChatStreamStore();
	const chatContext = useChatContextStore();
	const chatOrchestrator = useChatOrchestratorStore();
	function cleanupMessages(sessionId = chatSession.activeSessionId) {
		chatSession.cleanupMessages(sessionId);
		chatContext.resetContexts();
		chatOrchestrator.cancelPendingSends(sessionId);
		chatStream.resetStream();
	}
	return { cleanupMessages };
});
//#endregion
//#region src/renderer/stores/tools/builtin/image-journal.ts
function getArtistryConfig() {
	return resolveArtistryConfigFromStore(useArtistryStore());
}
function createInvokers$1() {
	const { context } = createContext(window.electron.ipcRenderer);
	return {
		generateHeadless: defineInvoke(context, artistryGenerateHeadless),
		addWidget: defineInvoke(context, widgetsAdd)
	};
}
var invokeCache;
function getInvokers() {
	if (!invokeCache) invokeCache = createInvokers$1();
	return invokeCache;
}
var imageJournalParams = {
	type: "object",
	properties: {
		action: {
			type: "string",
			enum: ["create", "apply"],
			description: "Choose \"create\" to generate a new image, or \"apply\" to use an existing one."
		},
		prompt: {
			type: ["string", "null"],
			description: "Description for the image (required for \"create\")."
		},
		title: {
			type: ["string", "null"],
			description: "Label for the entry (optional)."
		},
		query: {
			type: ["string", "null"],
			description: "Search term for existing images (required for \"apply\")."
		},
		mode: {
			type: ["string", "null"],
			enum: [
				"inline",
				"widget",
				"bg",
				"bg_widget",
				null
			],
			description: "Display mode: \"inline\" (in chat), \"widget\" (overlay), \"bg\" (environment), or \"bg_widget\" (both). Defaults to character preference."
		}
	},
	required: [
		"action",
		"prompt",
		"title",
		"query",
		"mode"
	],
	additionalProperties: false
};
async function executeCreateImageJournalEntry(params) {
	if (!params.prompt?.trim()) throw new Error("prompt is required for image_journal.create");
	const backgroundStore = useBackgroundStore();
	const cardStore = useAiriCardStore();
	const activeCard = cardStore.activeCard;
	const globalArtistryConfig = getArtistryConfig();
	const cardArtistry = (activeCard?.extensions?.airi)?.modules?.artistry;
	const artistryConfig = {
		provider: cardArtistry?.provider || globalArtistryConfig.provider,
		model: cardArtistry?.model || globalArtistryConfig.model,
		promptPrefix: cardArtistry?.promptPrefix || globalArtistryConfig.promptPrefix,
		options: cardArtistry?.options || globalArtistryConfig.options,
		globals: globalArtistryConfig.globals
	};
	const title = params.title || `Generation ${(/* @__PURE__ */ new Date()).toLocaleString()}`;
	const spawnMode = cardArtistry?.spawnMode;
	const mode = params.mode || spawnMode || "inline";
	const { addWidget, generateHeadless } = getInvokers();
	try {
		const artistryResult = await generateHeadless({
			prompt: artistryConfig.promptPrefix ? `${artistryConfig.promptPrefix} ${params.prompt}` : params.prompt,
			model: artistryConfig.model,
			provider: artistryConfig.provider,
			options: JSON.parse(JSON.stringify(artistryConfig.options || {})),
			globals: JSON.parse(JSON.stringify(artistryConfig.globals || {}))
		});
		if (artistryResult.error || !artistryResult.base64 && !artistryResult.imageUrl) throw new Error(`Failed to generate image: ${artistryResult.error || "No output received"}`);
		let blob;
		if (artistryResult.base64) blob = await (await fetch(artistryResult.base64)).blob();
		else blob = await (await fetch(artistryResult.imageUrl)).blob();
		const entryId = await backgroundStore.addBackground("journal", blob, title, params.prompt, cardStore.activeCardId);
		if (mode === "bg" || mode === "bg_widget") {
			const cardId = cardStore.activeCardId;
			if (cardId) {
				const card = cardStore.cards.get(cardId);
				if (card) {
					const extension = JSON.parse(JSON.stringify(card.extensions || {}));
					if (!extension.airi) extension.airi = {};
					if (!extension.airi.modules) extension.airi.modules = {};
					extension.airi.modules.activeBackgroundId = entryId;
					cardStore.updateCard(cardId, {
						...card,
						extensions: extension
					});
				}
			}
		}
		if (mode === "widget" || mode === "bg_widget") try {
			await addWidget({
				componentName: "artistry",
				componentProps: {
					status: "done",
					entryId,
					imageUrl: artistryResult.imageUrl || artistryResult.base64,
					prompt: params.prompt,
					title,
					_skipIngestion: true
				},
				size: "m",
				ttlMs: 0
			});
		} catch (e) {
			console.warn("[ImageJournalTool] Failed to spawn Result widget", e);
		}
		return JSON.stringify({
			message: `Image created in ${mode} mode${mode === "bg" || mode === "bg_widget" ? " and set as background" : ""}.`,
			entryId,
			imageUrl: artistryResult.imageUrl || artistryResult.base64,
			title,
			prompt: params.prompt,
			mode
		});
	} catch (e) {
		console.error("[ImageJournalTool] Failed to create entry", e);
		return `Error: ${e instanceof Error ? e.message : String(e)}`;
	}
}
async function executeSetAsBackground(params) {
	if (!params.query?.trim()) return "Error: query is required for image_journal.apply. Provide a title or ID to search for.";
	const backgroundStore = useBackgroundStore();
	const cardStore = useAiriCardStore();
	const cardId = cardStore.activeCardId;
	const query = params.query.toLowerCase().trim();
	const entries = Array.from(backgroundStore.entries.values()).filter((e) => e.characterId === null || e.characterId === cardId);
	let entry = entries.find((e) => e.type === "journal" && (e.id === query || e.id.toLowerCase().includes(query)));
	if (!entry) entry = entries.find((e) => e.type === "journal" && e.title.toLowerCase().includes(query));
	if (!entry) entry = entries.find((e) => e.type !== "journal" && e.title.toLowerCase().includes(query));
	if (entry) try {
		if (cardId) {
			const card = cardStore.cards.get(cardId);
			if (card) {
				const extension = JSON.parse(JSON.stringify(card.extensions || {}));
				if (!extension.airi) extension.airi = {};
				if (!extension.airi.modules) extension.airi.modules = {};
				extension.airi.modules.activeBackgroundId = entry.id;
				cardStore.updateCard(cardId, {
					...card,
					extensions: extension
				});
			}
		}
		return `Background set to "${entry.title}".`;
	} catch (e) {
		return `Error applying "${entry.title}": ${e instanceof Error ? e.message : String(e)}`;
	}
	const available = entries.filter((e) => e.type === "journal").map((e) => e.title).slice(0, 10);
	return `No match for "${params.query}".${available.length > 0 ? ` Try: ${available.join(", ")}` : ""}`;
}
async function executeImageJournalAction(params) {
	if (params.action === "create") return await executeCreateImageJournalEntry(params);
	if (params.action === "apply" || params.action === "set_as_background") return await executeSetAsBackground(params);
	return "No action performed.";
}
var tools$2 = [Promise.resolve(rawTool({
	name: "image_journal",
	description: "Manage AI-generated images. Use \"create\" to generate and display images. An optional \"mode\" (inline, widget, bg, bg_widget) can override the default character routing preference. Use \"apply\" to switch to an existing image from the journal.",
	execute: (params) => executeImageJournalAction(params),
	parameters: imageJournalParams
}))];
var imageJournalTools = async () => Promise.all(tools$2);
//#endregion
//#region src/renderer/stores/tools/builtin/weather-api.ts
var wmoCodeToCondition = {
	0: {
		conditionCode: "clear-day",
		condition: "Clear sky"
	},
	1: {
		conditionCode: "clear-day",
		condition: "Mainly clear"
	},
	2: {
		conditionCode: "partly-cloudy-day",
		condition: "Partly cloudy"
	},
	3: {
		conditionCode: "overcast",
		condition: "Overcast"
	},
	45: {
		conditionCode: "fog",
		condition: "Fog"
	},
	48: {
		conditionCode: "fog",
		condition: "Depositing rime fog"
	},
	51: {
		conditionCode: "drizzle",
		condition: "Light drizzle"
	},
	53: {
		conditionCode: "drizzle",
		condition: "Moderate drizzle"
	},
	55: {
		conditionCode: "drizzle",
		condition: "Dense drizzle"
	},
	56: {
		conditionCode: "sleet",
		condition: "Freezing drizzle"
	},
	57: {
		conditionCode: "sleet",
		condition: "Dense freezing drizzle"
	},
	61: {
		conditionCode: "rain",
		condition: "Slight rain"
	},
	63: {
		conditionCode: "rain",
		condition: "Moderate rain"
	},
	65: {
		conditionCode: "extreme-rain",
		condition: "Heavy rain"
	},
	66: {
		conditionCode: "sleet",
		condition: "Freezing rain"
	},
	67: {
		conditionCode: "sleet",
		condition: "Heavy freezing rain"
	},
	71: {
		conditionCode: "snow",
		condition: "Slight snow"
	},
	73: {
		conditionCode: "snow",
		condition: "Moderate snow"
	},
	75: {
		conditionCode: "extreme-snow",
		condition: "Heavy snow"
	},
	77: {
		conditionCode: "snow",
		condition: "Snow grains"
	},
	80: {
		conditionCode: "rain",
		condition: "Slight rain showers"
	},
	81: {
		conditionCode: "rain",
		condition: "Moderate rain showers"
	},
	82: {
		conditionCode: "extreme-rain",
		condition: "Violent rain showers"
	},
	85: {
		conditionCode: "snow",
		condition: "Slight snow showers"
	},
	86: {
		conditionCode: "extreme-snow",
		condition: "Heavy snow showers"
	},
	95: {
		conditionCode: "thunderstorm",
		condition: "Thunderstorm"
	},
	96: {
		conditionCode: "thunderstorm",
		condition: "Thunderstorm with slight hail"
	},
	99: {
		conditionCode: "thunderstorm",
		condition: "Thunderstorm with heavy hail"
	}
};
function mapWmoCode(code, isNight) {
	const mapped = wmoCodeToCondition[code] ?? {
		conditionCode: "clear-day",
		condition: "Unknown"
	};
	if (isNight) {
		const nightVariants = {
			"clear-day": "clear-night",
			"partly-cloudy-day": "partly-cloudy-night"
		};
		return {
			...mapped,
			conditionCode: nightVariants[mapped.conditionCode] ?? mapped.conditionCode
		};
	}
	return mapped;
}
async function geocodeCity(city) {
	const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
	const res = await fetch(url);
	if (!res.ok) throw new Error(`Geocoding request failed: ${res.status}`);
	const data = await res.json();
	if (!data.results?.length) throw new Error(`City not found: "${city}"`);
	const result = data.results[0];
	return {
		name: result.name,
		latitude: result.latitude,
		longitude: result.longitude,
		country: result.country
	};
}
async function fetchWeather(city) {
	const geo = await geocodeCity(city);
	const params = new URLSearchParams({
		latitude: String(geo.latitude),
		longitude: String(geo.longitude),
		current: "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation,is_day",
		daily: "temperature_2m_max,temperature_2m_min",
		forecast_days: "1"
	});
	const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
	if (!res.ok) throw new Error(`Weather request failed: ${res.status}`);
	const data = await res.json();
	const current = data.current;
	const isNight = current.is_day === 0;
	const { conditionCode, condition } = mapWmoCode(current.weather_code, isNight);
	return {
		city: geo.name,
		country: geo.country,
		temperature: `${Math.round(current.temperature_2m)}°C`,
		condition,
		conditionCode,
		isNight,
		feelsLike: `${Math.round(current.apparent_temperature)}°C`,
		humidity: `${current.relative_humidity_2m}%`,
		wind: `${Math.round(current.wind_speed_10m)} km/h`,
		precipitation: `${current.precipitation} mm`,
		high: data.daily ? `${Math.round(data.daily.temperature_2m_max[0])}°C` : void 0,
		low: data.daily ? `${Math.round(data.daily.temperature_2m_min[0])}°C` : void 0
	};
}
//#endregion
//#region src/shared/utils/electron/windows/window-size.ts
/**
* Normalizes widget window size input before it is applied to an Electron window.
*
* Use when:
* - Widget payloads provide optional window size overrides
* - Main and renderer callers need one shared sanitization path before display clamping
*
* Expects:
* - `width` and `height` are finite positive numbers when present
*
* Returns:
* - A floored size object with invalid constraints removed, or `undefined` when the payload is unusable
*
* Before:
* - `{ width: 620.9, height: 480.2, minWidth: -10, maxHeight: 720.8 }`
* - `{ width: 0, height: 480 }`
*
* After:
* - `{ width: 620, height: 480, maxHeight: 720 }`
* - `undefined`
*/
function normalizeWidgetWindowSize(windowSize) {
	if (!windowSize || typeof windowSize !== "object" || Array.isArray(windowSize)) return void 0;
	const width = Number(windowSize.width);
	const height = Number(windowSize.height);
	if (!Number.isFinite(width) || width <= 0 || !Number.isFinite(height) || height <= 0) return void 0;
	const normalized = {
		width: Math.floor(width),
		height: Math.floor(height)
	};
	for (const key of [
		"minWidth",
		"minHeight",
		"maxWidth",
		"maxHeight"
	]) {
		const value = windowSize[key];
		if (value === void 0) continue;
		const numericValue = Number(value);
		if (Number.isFinite(numericValue) && numericValue > 0) normalized[key] = Math.floor(numericValue);
	}
	return normalized;
}
//#endregion
//#region src/renderer/stores/tools/builtin/widgets.ts
var cachedInvokers;
var JSON_SCHEMA_NULLABLE_SCALAR_TYPES = new Set([
	"string",
	"number",
	"integer",
	"boolean",
	"null"
]);
function createInvokers() {
	const { context } = createContext(window.electron.ipcRenderer);
	return {
		prepareWindow: defineInvoke(context, widgetsPrepareWindow),
		openWindow: defineInvoke(context, widgetsOpenWindow),
		addWidget: defineInvoke(context, widgetsAdd),
		updateWidget: defineInvoke(context, widgetsUpdate),
		removeWidget: defineInvoke(context, widgetsRemove),
		clearWidgets: defineInvoke(context, widgetsClear)
	};
}
function resolveInvokers(override) {
	if (override) return override;
	if (!cachedInvokers) cachedInvokers = createInvokers();
	return cachedInvokers;
}
var widgetWindowSizeParams = object({
	width: number().positive(),
	height: number().positive(),
	minWidth: union([number().positive(), _null()]),
	minHeight: union([number().positive(), _null()]),
	maxWidth: union([number().positive(), _null()]),
	maxHeight: union([number().positive(), _null()])
}).strict();
var widgetParams = object({
	action: _enum([
		"spawn",
		"update",
		"remove",
		"clear",
		"open"
	]).describe("Choose one: spawn, update, remove, clear, open"),
	id: string().describe("Widget id; required for update/remove, optional for spawn/open"),
	componentName: string().describe("Widget component to render, e.g. weather (required for spawn)"),
	componentProps: string().describe("Widget props as JSON string (e.g. {\"city\":\"Tokyo\"})"),
	size: _enum([
		"s",
		"m",
		"l"
	]),
	windowSize: union([widgetWindowSizeParams, _null()]).describe("Optional pixel window size and constraints, e.g. {\"width\":620,\"height\":760,\"minWidth\":480}"),
	ttlSeconds: number().int().nonnegative().describe("Auto-close timer in seconds (spawn only)")
}).strict();
function isJsonSchema(value) {
	return Boolean(value && !Array.isArray(value) && typeof value === "object");
}
function normalizeNullableAnyOf(schema) {
	const next = { ...schema };
	if (next.properties) next.properties = Object.fromEntries(Object.entries(next.properties).map(([key, value]) => {
		if (!isJsonSchema(value)) return [key, value];
		return [key, normalizeNullableAnyOf(value)];
	}));
	if (Array.isArray(next.items)) next.items = next.items.map((item) => isJsonSchema(item) ? normalizeNullableAnyOf(item) : item);
	else if (isJsonSchema(next.items)) next.items = normalizeNullableAnyOf(next.items);
	if (next.anyOf) {
		next.anyOf = next.anyOf.map((value) => isJsonSchema(value) ? normalizeNullableAnyOf(value) : value);
		const normalizedEntries = next.anyOf.filter(isJsonSchema);
		const primitiveTypes = normalizedEntries.map((entry) => entry.type).filter((type) => typeof type === "string");
		const dedupedPrimitiveTypes = [...new Set(primitiveTypes)];
		if (primitiveTypes.length === normalizedEntries.length && dedupedPrimitiveTypes.length > 0 && dedupedPrimitiveTypes.every((type) => type !== void 0 && JSON_SCHEMA_NULLABLE_SCALAR_TYPES.has(type))) {
			for (const entry of normalizedEntries) {
				if (entry.type !== "number" && entry.type !== "integer") continue;
				next.multipleOf ??= entry.multipleOf;
				next.minimum ??= entry.minimum;
				next.maximum ??= entry.maximum;
				next.exclusiveMinimum ??= entry.exclusiveMinimum;
				next.exclusiveMaximum ??= entry.exclusiveMaximum;
			}
			delete next.anyOf;
			next.type = dedupedPrimitiveTypes;
		}
	}
	if (next.oneOf) next.oneOf = next.oneOf.map((value) => isJsonSchema(value) ? normalizeNullableAnyOf(value) : value);
	return next;
}
function normalizeWidgetWindowSizeInput(windowSize) {
	if (!windowSize) return void 0;
	return {
		width: windowSize.width,
		height: windowSize.height,
		...windowSize.minWidth == null ? {} : { minWidth: windowSize.minWidth },
		...windowSize.minHeight == null ? {} : { minHeight: windowSize.minHeight },
		...windowSize.maxWidth == null ? {} : { maxWidth: windowSize.maxWidth },
		...windowSize.maxHeight == null ? {} : { maxHeight: windowSize.maxHeight }
	};
}
function normalizeWidgetToolInput(input) {
	return {
		...input,
		windowSize: normalizeWidgetWindowSizeInput(input.windowSize)
	};
}
function normalizeComponentProps(raw) {
	if (raw === void 0 || raw === null) return {};
	if (typeof raw === "string") {
		const payload = raw.trim();
		if (!payload) return {};
		try {
			const parsed = JSON.parse(payload);
			return typeof parsed === "object" && parsed !== null ? parsed : {};
		} catch (error) {
			throw new Error(`Invalid JSON for componentProps: ${error.message}`);
		}
	}
	if (typeof raw === "object") return raw;
	return {};
}
function resolveWindowSize(componentName, componentProps, windowSize) {
	const explicitWindowSize = normalizeWidgetWindowSize(windowSize);
	if (explicitWindowSize) return explicitWindowSize;
	if (componentName?.trim().toLowerCase() !== "extension-ui") return void 0;
	return normalizeWidgetWindowSize(componentProps.windowSize);
}
function sanitizeComponentPropsForDispatch(componentName, componentProps) {
	if (componentName?.trim().toLowerCase() !== "extension-ui") return componentProps;
	return sanitizeExtensionUiDispatchProps(componentProps);
}
async function executeWidgetAction(input, deps) {
	const invokers = resolveInvokers(deps?.invokers);
	const normalizedId = input.id?.trim() || void 0;
	switch (input.action) {
		case "spawn": {
			if (!input.componentName?.trim()) throw new Error("componentName is required to spawn a widget.");
			const componentProps = normalizeComponentProps(input.componentProps);
			const sanitizedComponentProps = sanitizeComponentPropsForDispatch(input.componentName, componentProps);
			const windowSize = resolveWindowSize(input.componentName, sanitizedComponentProps, input.windowSize);
			const ttlMs = input.ttlSeconds ? Math.floor(input.ttlSeconds * 1e3) : 0;
			const id = await invokers.addWidget({
				id: normalizedId,
				componentName: input.componentName,
				componentProps: sanitizedComponentProps,
				size: input.size ?? "m",
				windowSize,
				ttlMs
			});
			return `Spawned widget${id ? ` (${id})` : ""}.`;
		}
		case "update": {
			if (!normalizedId) throw new Error("id is required to update a widget.");
			const componentProps = normalizeComponentProps(input.componentProps);
			const sanitizedComponentProps = sanitizeComponentPropsForDispatch(input.componentName, componentProps);
			const windowSize = resolveWindowSize(input.componentName, sanitizedComponentProps, input.windowSize);
			await invokers.updateWidget({
				id: normalizedId,
				componentProps: sanitizedComponentProps,
				windowSize
			});
			return `Updated widget (${normalizedId}).`;
		}
		case "remove":
			if (!normalizedId) throw new Error("id is required to remove a widget.");
			await invokers.removeWidget({ id: normalizedId });
			return `Removed widget (${normalizedId}).`;
		case "clear":
			await invokers.clearWidgets();
			return "Cleared all widgets.";
		case "open": {
			const id = await invokers.prepareWindow(normalizedId ? { id: normalizedId } : {});
			await invokers.openWindow(normalizedId ? { id: normalizedId } : {});
			return `Opened widget window${id ? ` (${id})` : ""}.`;
		}
		default: return "No action performed.";
	}
}
var tools$1 = [(async () => rawTool({
	name: "stage_widgets",
	description: "Manage overlay widgets in the Stage desktop app (spawn, update, remove, clear, or open the widgets window).",
	execute: (params) => executeWidgetAction(normalizeWidgetToolInput(params)),
	parameters: normalizeNullableAnyOf(await toJsonSchema(widgetParams))
}))()];
var widgetsTools = async () => Promise.all(tools$1);
//#endregion
//#region src/renderer/stores/tools/builtin/weather.ts
var weatherParams = object({ city: string().describe("City name to get weather for, e.g. \"Tokyo\", \"New York\", \"London\"") });
async function executeGetWeather(input) {
	const weather = await fetchWeather(input.city);
	await executeWidgetAction({
		action: "spawn",
		id: `weather-${weather.city.toLowerCase().replace(/\s+/g, "-")}`,
		componentName: "weather",
		componentProps: weather,
		size: "m",
		ttlSeconds: 60
	});
	return `Weather in ${weather.city}, ${weather.country}: ${weather.temperature}, ${weather.condition}. Feels like ${weather.feelsLike}. Humidity ${weather.humidity}, Wind ${weather.wind}.`;
}
var tools = [tool({
	name: "get_weather",
	description: "Get current weather for a city and display it as an overlay widget. Returns weather summary text.",
	execute: executeGetWeather,
	parameters: weatherParams
})];
var weatherTools = async () => Promise.all(tools);
//#endregion
//#region src/renderer/stores/chat-sync.ts
var CHAT_SYNC_CHANNEL_NAME = "airi:stage-tamagotchi:chat-sync";
var AUTHORITY_HEARTBEAT_INTERVAL_MS = 1e3;
var REQUEST_TIMEOUT_MS = 3e4;
function createRequestId() {
	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
function getRetryText(message) {
	if (!message || message.role !== "user") return null;
	if (typeof message.content === "string") return message.content.trim() || null;
	if (!Array.isArray(message.content)) return null;
	return message.content.reduce((texts, part) => {
		if (part.type !== "text") return texts;
		const value = part.text?.trim();
		if (value) texts.push(value);
		return texts;
	}, []).join("\n\n") || null;
}
function resolveRetrySourceIndex(messages, index) {
	const targetMessage = messages[index];
	if (!targetMessage) return -1;
	if (targetMessage.role === "user") return index;
	if (targetMessage.role === "assistant" || targetMessage.role === "error") {
		for (let cursor = index - 1; cursor >= 0; cursor -= 1) if (messages[cursor]?.role === "user") return cursor;
	}
	return -1;
}
function previewChatSyncPayload(payload) {
	if (!payload || typeof payload !== "object") return payload;
	const record = payload;
	const text = typeof record.text === "string" ? record.text : void 0;
	return {
		...record,
		text: text && text.length > 160 ? `${text.slice(0, 160)}...` : text,
		attachments: Array.isArray(record.attachments) ? `[${record.attachments.length} attachment(s)]` : record.attachments
	};
}
/**
* Logs chat-sync failures at the BroadcastChannel boundary.
*
* Use when:
* - A follower window times out waiting for the authority window
* - The authority window fails while executing a forwarded chat command
*
* Expects:
* - `details` only contains structured-clone-friendly diagnostic metadata
*
* Returns:
* - Writes an error entry to the renderer console for postmortem debugging
*/
function logChatSyncError(message, error, details) {
	console.error(`[chat-sync] ${message}`, {
		...details,
		error,
		errorMessage: errorMessageFrom(error) ?? String(error)
	});
}
var useChatSyncStore = defineStore("stage-tamagotchi:chat-sync", () => {
	const instanceId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
	const mode = ref("inactive");
	const authorityId = ref(null);
	const chatSession = useChatSessionStore();
	const chatStream = useChatStreamStore();
	const chatOrchestrator = useChatOrchestratorStore();
	const { cleanupMessages } = useChatMaintenanceStore();
	const providersStore = useProvidersStore();
	const { activeProvider, activeModel } = storeToRefs(useConsciousnessStore());
	const { activeSessionId, sessionMessages, sessionMetas } = storeToRefs(chatSession);
	const { streamingMessage } = storeToRefs(chatStream);
	const { sending } = storeToRefs(chatOrchestrator);
	const pendingRequests = /* @__PURE__ */ new Map();
	const stopSyncWatchers = [];
	let heartbeatTimer;
	let channel = null;
	function post(message) {
		channel?.postMessage(message);
	}
	function buildSessionSnapshot() {
		return chatSession.getSnapshot();
	}
	function buildStreamSnapshot() {
		return {
			sending: sending.value,
			streamingMessage: JSON.parse(JSON.stringify(streamingMessage.value))
		};
	}
	function broadcastAuthorityAnnouncement() {
		if (mode.value !== "authority") return;
		post({
			type: "authority-announcement",
			authorityId: instanceId,
			sentAt: Date.now()
		});
	}
	function broadcastSessionSnapshot() {
		if (mode.value !== "authority") return;
		post({
			type: "session-snapshot",
			authorityId: instanceId,
			snapshot: buildSessionSnapshot()
		});
	}
	function broadcastStreamSnapshot() {
		if (mode.value !== "authority") return;
		post({
			type: "stream-snapshot",
			authorityId: instanceId,
			snapshot: buildStreamSnapshot()
		});
	}
	function stopWatchers() {
		while (stopSyncWatchers.length > 0) stopSyncWatchers.pop()?.();
	}
	function clearHeartbeat() {
		if (heartbeatTimer) {
			clearInterval(heartbeatTimer);
			heartbeatTimer = void 0;
		}
	}
	function registerAuthorityWatchers() {
		stopSyncWatchers.push(watch([
			activeSessionId,
			sessionMessages,
			sessionMetas
		], () => {
			broadcastSessionSnapshot();
		}, {
			deep: true,
			immediate: true
		}), watch([sending, streamingMessage], () => {
			broadcastStreamSnapshot();
		}, {
			deep: true,
			immediate: true
		}));
		broadcastAuthorityAnnouncement();
		clearHeartbeat();
		heartbeatTimer = setInterval(() => {
			broadcastAuthorityAnnouncement();
		}, AUTHORITY_HEARTBEAT_INTERVAL_MS);
	}
	function applySessionSnapshot(snapshot) {
		const localActiveSessionId = activeSessionId.value;
		const shouldPreserveLocalActiveSession = mode.value === "follower" && !!localActiveSessionId && !!snapshot.sessionMessages[localActiveSessionId];
		chatSession.applyRemoteSnapshot({
			...snapshot,
			activeSessionId: shouldPreserveLocalActiveSession ? localActiveSessionId : snapshot.activeSessionId
		});
	}
	function applyStreamSnapshot(snapshot) {
		chatOrchestrator.sending = snapshot.sending;
		chatStream.streamingMessage = snapshot.streamingMessage;
	}
	function resolveTools(toolset) {
		const toolsetRegistry = {
			widgets: async () => {
				const [w, we] = await Promise.all([widgetsTools(), weatherTools()]);
				return [...w, ...we];
			},
			artistry: async () => {
				const [ai, wi, we] = await Promise.all([
					imageJournalTools(),
					widgetsTools(),
					weatherTools()
				]);
				return [
					...ai,
					...wi,
					...we
				];
			}
		};
		if (toolset && toolsetRegistry[toolset]) return toolsetRegistry[toolset];
	}
	async function executeIngest(payload) {
		const providerId = activeProvider.value;
		const modelId = activeModel.value;
		if (!providerId || !modelId) throw new Error("No active chat provider or model configured");
		const chatProvider = await providersStore.getProviderInstance(providerId);
		if (!chatProvider) throw new Error(`Failed to resolve chat provider "${providerId}"`);
		await chatOrchestrator.ingest(payload.text, {
			model: modelId,
			chatProvider,
			attachments: payload.attachments,
			input: payload.input,
			tools: resolveTools(payload.toolset)
		}, payload.sessionId);
	}
	async function executeRetry(payload) {
		const sessionId = payload.sessionId || chatSession.activeSessionId;
		const currentMessages = chatSession.getSessionMessages(sessionId);
		const sourceIndex = resolveRetrySourceIndex(currentMessages, payload.index);
		if (sourceIndex < 0) throw new Error("Retry target has no retriable source message");
		const text = getRetryText(currentMessages[sourceIndex]);
		if (!text) throw new Error("Retry target has no retriable user message");
		const nextMessages = currentMessages.slice(0, sourceIndex);
		chatSession.setSessionMessages(sessionId, nextMessages);
		await executeIngest({
			text,
			sessionId,
			toolset: "widgets"
		});
	}
	function executeDeleteMessage(payload) {
		const sessionId = payload.sessionId || chatSession.activeSessionId;
		const nextMessages = chatSession.getSessionMessages(sessionId).filter((message, index) => {
			if (payload.messageId) return message.id !== payload.messageId;
			if (payload.index !== void 0) return index !== payload.index;
			return true;
		});
		chatSession.setSessionMessages(sessionId, nextMessages);
	}
	function appendIngestErrorMessage(payload, message) {
		const sessionId = payload.sessionId || chatSession.activeSessionId;
		const nextMessages = [...chatSession.getSessionMessages(sessionId), {
			role: "error",
			content: message
		}];
		chatSession.setSessionMessages(sessionId, nextMessages);
	}
	async function handleCommand(message) {
		if (mode.value !== "authority") return;
		const respond = (ok, error) => {
			post({
				type: "response",
				requestId: message.requestId,
				authorityId: instanceId,
				ok,
				error
			});
		};
		try {
			switch (message.command) {
				case "ingest":
					await executeIngest(message.payload);
					break;
				case "retry":
					await executeRetry(message.payload);
					break;
				case "cleanup":
					cleanupMessages(message.payload.sessionId);
					break;
				case "delete-message":
					executeDeleteMessage(message.payload);
					break;
			}
			respond(true);
		} catch (error) {
			const errorMessage = errorMessageFrom(error) ?? "Unknown chat sync command failure";
			logChatSyncError("command failed", error, {
				mode: mode.value,
				authorityId: authorityId.value,
				requestId: message.requestId,
				senderId: message.senderId,
				command: message.command,
				payload: previewChatSyncPayload(message.payload)
			});
			if (message.command === "ingest") appendIngestErrorMessage(message.payload, errorMessage);
			respond(false, errorMessage);
		}
	}
	function handleResponse(message) {
		const pending = pendingRequests.get(message.requestId);
		if (!pending) return;
		clearTimeout(pending.timeout);
		pendingRequests.delete(message.requestId);
		if (message.ok) {
			pending.resolve();
			return;
		}
		pending.reject(new Error(message.error ?? "Remote chat command failed"));
	}
	function handleMessage(event) {
		const message = event.data;
		if (!message) return;
		switch (message.type) {
			case "authority-announcement":
				authorityId.value = message.authorityId;
				if (mode.value === "follower") post({
					type: "request-snapshot",
					requestId: createRequestId(),
					senderId: instanceId
				});
				return;
			case "request-snapshot":
				if (mode.value === "authority") broadcastSessionSnapshot();
				return;
			case "session-snapshot":
				if (mode.value !== "follower") return;
				authorityId.value = message.authorityId;
				applySessionSnapshot(message.snapshot);
				return;
			case "stream-snapshot":
				if (mode.value !== "follower") return;
				authorityId.value = message.authorityId;
				applyStreamSnapshot(message.snapshot);
				return;
			case "command":
				handleCommand(message);
				return;
			case "response": handleResponse(message);
		}
	}
	function attachChannel() {
		if (channel) return;
		channel = new BroadcastChannel(CHAT_SYNC_CHANNEL_NAME);
		channel.addEventListener("message", handleMessage);
	}
	function detachChannel() {
		if (!channel) return;
		channel.removeEventListener("message", handleMessage);
		channel.close();
		channel = null;
	}
	function resetPendingRequests() {
		for (const pending of pendingRequests.values()) {
			clearTimeout(pending.timeout);
			pending.reject(/* @__PURE__ */ new Error("Chat sync channel disposed"));
		}
		pendingRequests.clear();
	}
	function initialize(nextMode) {
		if (mode.value === nextMode && channel) return;
		dispose();
		attachChannel();
		mode.value = nextMode;
		authorityId.value = nextMode === "authority" ? instanceId : authorityId.value;
		if (nextMode === "authority") {
			registerAuthorityWatchers();
			broadcastSessionSnapshot();
			broadcastStreamSnapshot();
			return;
		}
		post({
			type: "request-snapshot",
			requestId: createRequestId(),
			senderId: instanceId
		});
	}
	function dispatchCommand(message) {
		return new Promise((resolve, reject) => {
			const timeout = setTimeout(() => {
				pendingRequests.delete(message.requestId);
				const error = /* @__PURE__ */ new Error("Timed out waiting for chat authority response");
				logChatSyncError("command timed out waiting for authority response", error, {
					mode: mode.value,
					authorityId: authorityId.value,
					requestId: message.requestId,
					senderId: message.senderId,
					command: message.command,
					payload: previewChatSyncPayload(message.payload)
				});
				reject(error);
			}, REQUEST_TIMEOUT_MS);
			pendingRequests.set(message.requestId, {
				resolve,
				reject,
				timeout
			});
			post(message);
		});
	}
	async function requestIngest(payload) {
		if (mode.value === "authority") {
			await executeIngest(payload);
			return;
		}
		return await dispatchCommand({
			type: "command",
			requestId: createRequestId(),
			senderId: instanceId,
			command: "ingest",
			payload
		});
	}
	async function requestRetry(payload) {
		if (mode.value === "authority") {
			await executeRetry(payload);
			return;
		}
		return await dispatchCommand({
			type: "command",
			requestId: createRequestId(),
			senderId: instanceId,
			command: "retry",
			payload
		});
	}
	async function requestCleanup(sessionId) {
		if (mode.value === "authority") {
			cleanupMessages(sessionId);
			return;
		}
		return await dispatchCommand({
			type: "command",
			requestId: createRequestId(),
			senderId: instanceId,
			command: "cleanup",
			payload: { sessionId }
		});
	}
	async function requestDeleteMessage(payload) {
		if (mode.value === "authority") {
			executeDeleteMessage(payload);
			return;
		}
		return await dispatchCommand({
			type: "command",
			requestId: createRequestId(),
			senderId: instanceId,
			command: "delete-message",
			payload
		});
	}
	function dispose() {
		stopWatchers();
		clearHeartbeat();
		resetPendingRequests();
		detachChannel();
		mode.value = "inactive";
		authorityId.value = null;
	}
	return {
		authorityId,
		mode,
		initialize,
		dispose,
		requestIngest,
		requestRetry,
		requestCleanup,
		requestDeleteMessage
	};
});
//#endregion
export { useChatSyncStore as t };
