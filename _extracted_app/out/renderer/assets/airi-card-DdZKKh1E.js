import { W as onMounted, b as computed, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs, n as defineStore } from "./pinia-BYJWgWmD.js";
import { C as refManualReset, j as watchDebounced } from "./dist-DIYAkTi9.js";
import { F as responseCatch, M as requestBody, N as requestHeaders, P as requestURL, _ as setupOfficialSpeechAutoPick, f as stringifyEntitiesLight, m as EMOTION_VALUES, p as EMOTION_EmotionMotionName_value, t as useProvidersStore, u as ccount } from "./providers-rVYc154M.js";
import { t as useLocalStorageManualReset } from "./use-local-storage-manual-reset-4XWWir7T.js";
import { t as useSettingsStageModel } from "./stage-model-lhrpAROA.js";
import { n as nanoid } from "./index.browser-BEBO2Ea3.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { n as useArtistryStore } from "./artistry-D_ZvS45w.js";
//#region ../../packages/stage-ui/src/constants/prompts/system-v2.ts
function message(prefix, suffix) {
	return {
		role: "system",
		content: [
			prefix,
			(function(){try{var reg=JSON.parse(localStorage.getItem("settings/live2d/emotion-map-registry")||"{}");var all=[];var seen={};for(var mid in reg){if(reg.hasOwnProperty(mid)&&reg[mid].routes){var ks=Object.keys(reg[mid].routes);for(var i=0;i<ks.length;i++){if(!seen[ks[i]]){seen[ks[i]]=1;all.push(ks[i]);}}}}if(all.length>0)return all.map(function(k){return "- "+k;}).join("\n");}catch(e){}return EMOTION_VALUES.map(function(emotion){return "- "+emotion+" (Emotion for feeling "+EMOTION_EmotionMotionName_value[emotion]+")";}).join("\n");})(),
			suffix
		].join("\n\n")
	};
}
//#endregion
//#region ../../packages/stage-ui/src/constants/prompts/character-defaults.ts
var DEFAULT_ARTISTRY_WIDGET_SPAWNING_PROMPT = `## Instruction: Widget Spawning (Legacy/Manual)
You have the ability to spawn visual widgets on screen using the **artistry** system. 

### How to Use
**Step 1: Spawn a canvas**
- Component name: \`artistry\`
- Size: \`m\` (or \`l\`)
- ID: \`my-art-01\`

**Step 2: Generate**
Update the widget with \`status: "generating"\` and a \`prompt\`.

> [!TIP]
> For simple sketches or scene changes, prefer the **image_journal** tool which is more automated.
`;
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/consciousness.ts
var useConsciousnessStore = defineStore("consciousness", () => {
	const providersStore = useProvidersStore();
	const activeProvider = useLocalStorageManualReset("settings/consciousness/active-provider", "");
	const activeModel = useLocalStorageManualReset("settings/consciousness/active-model", "");
	const activeCustomModelName = useLocalStorageManualReset("settings/consciousness/active-custom-model", "");
	const expandedDescriptions = refManualReset(() => ({}));
	const modelSearchQuery = refManualReset("");
	const supportsModelListing = computed(() => {
		return providersStore.getProviderMetadata(activeProvider.value)?.capabilities.listModels !== void 0;
	});
	const providerModels = computed(() => {
		return providersStore.getModelsForProvider(activeProvider.value);
	});
	const isLoadingActiveProviderModels = computed(() => {
		return providersStore.isLoadingModels[activeProvider.value] || false;
	});
	const activeProviderModelError = computed(() => {
		return providersStore.modelLoadError[activeProvider.value] || null;
	});
	const filteredModels = computed(() => {
		if (!modelSearchQuery.value.trim()) return providerModels.value;
		const query = modelSearchQuery.value.toLowerCase().trim();
		return providerModels.value.filter((model) => model.name.toLowerCase().includes(query) || model.id.toLowerCase().includes(query) || model.description && model.description.toLowerCase().includes(query));
	});
	function resetModelSelection() {
		activeModel.reset();
		activeCustomModelName.reset();
		expandedDescriptions.reset();
		modelSearchQuery.reset();
	}
	async function loadModelsForProvider(provider) {
		if (provider && providersStore.getProviderMetadata(provider)?.capabilities.listModels !== void 0) await providersStore.fetchModelsForProvider(provider);
	}
	async function getModelsForProvider(provider) {
		if (provider && providersStore.getProviderMetadata(provider)?.capabilities.listModels !== void 0) return providersStore.getModelsForProvider(provider);
		return [];
	}
	const configured = computed(() => {
		return !!activeProvider.value && !!activeModel.value;
	});
	function resetState() {
		activeProvider.reset();
		resetModelSelection();
	}
	return {
		configured,
		activeProvider,
		activeModel,
		customModelName: activeCustomModelName,
		expandedDescriptions,
		modelSearchQuery,
		supportsModelListing,
		providerModels,
		isLoadingActiveProviderModels,
		activeProviderModelError,
		filteredModels,
		resetModelSelection,
		loadModelsForProvider,
		getModelsForProvider,
		resetState
	};
});
//#endregion
//#region ../../node_modules/.pnpm/@xsai+generate-speech@0.5.0-beta.2/node_modules/@xsai/generate-speech/dist/index.js
var generateSpeech = async (options) => (options.fetch ?? globalThis.fetch)(requestURL("audio/speech", options.baseURL), {
	body: requestBody(options),
	headers: requestHeaders({
		"Content-Type": "application/json",
		...options.headers
	}, options.apiKey),
	method: "POST",
	signal: options.abortSignal
}).then(responseCatch).then(async (res) => res.arrayBuffer());
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/util-escape.js
var noncharacter = /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g;
/**
* Escape a string.
*
* @param {string} value
*   Raw string.
* @param {Array<string>} subset
*   Characters to escape.
* @param {RegExp | null | undefined} [unsafe]
*   Regex to scope `subset` to (optional).
* @returns {string}
*   Escaped string.
*/
function escape(value, subset, unsafe) {
	const result = clean(value);
	return unsafe ? result.replace(unsafe, encode) : encode(result);
	/**
	* Actually escape characters.
	*
	* @param {string} value
	*   Raw value.
	* @returns {string}
	*   Copy of `value`, escaped.
	*/
	function encode(value) {
		return stringifyEntitiesLight(value, { subset });
	}
}
/**
* Remove non-characters.
*
* @param {string} value
*   Raw value.
* @returns {string}
*   Copy of `value` with non-characters removed.
*/
function clean(value) {
	return String(value || "").replace(noncharacter, "");
}
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/cdata.js
/**
* @typedef {import('xast').Cdata} Cdata
*/
var unsafe$1 = /]]>/g;
var subset$3 = [">"];
/**
* Serialize a CDATA section.
*
* @param {Cdata} node
*   xast cdata node.
* @returns {string}
*   Serialized XML.
*/
function cdata(node) {
	return "<![CDATA[" + escape(node.value, subset$3, unsafe$1) + "]]>";
}
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/comment.js
/**
* @typedef {import('xast').Comment} Comment
*/
/**
* Serialize a comment.
*
* @param {Comment} node
*   xast comment node.
* @returns {string}
*   Serialized XML.
*/
function comment(node) {
	return "<!--" + escape(node.value, ["-"]) + "-->";
}
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/name.js
var subset$2 = [
	"	",
	"\n",
	" ",
	"\"",
	"&",
	"'",
	"/",
	"<",
	"=",
	">"
];
/**
* Encode a node name.
*
* @param {string} value
*   Raw name.
* @returns {string}
*   Escaped name.
*/
function name(value) {
	return escape(value, subset$2);
}
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/value.js
/**
* @typedef {import('./index.js').State} State
*/
/**
* Serialize an attribute value.
*
* @param {string} value
*   Raw attribute value.
* @param {State} state
*   Info passed around about the current state.
* @returns {string}
*   Serialized attribute value.
*/
function value(value, state) {
	const result = String(value);
	let quote = state.options.quote || "\"";
	if (state.options.quoteSmart) {
		const other = quote === "\"" ? "'" : "\"";
		if (ccount(result, quote) > ccount(result, other)) quote = other;
	}
	return quote + escape(result, [
		"<",
		"&",
		quote
	]) + quote;
}
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/doctype.js
/**
* @typedef {import('xast').Doctype} Doctype
* @typedef {import('./index.js').State} State
*/
/**
* Serialize a doctype.
*
* @param {Doctype} node
*   xast doctype node.
* @param {State} state
*   Info passed around about the current state.
* @returns {string}
*   Serialized XML.
*/
function doctype(node, state) {
	const nodeName = name(node.name);
	const pub = node.public;
	const sys = node.system;
	let result = "<!DOCTYPE";
	if (nodeName !== "") result += " " + nodeName;
	if (pub) result += " PUBLIC " + value(pub, state);
	else if (sys) result += " SYSTEM";
	if (sys) result += " " + value(sys, state);
	return result + ">";
}
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/element.js
/**
* @typedef {import('xast').Element} Element
* @typedef {import('./index.js').State} State
*/
var own$1 = {}.hasOwnProperty;
/**
* Serialize an element.
*
* @param {Element} node
*   xast element node.
* @param {State} state
*   Info passed around about the current state.
* @returns {string}
*   Serialized XML.
*/
function element(node, state) {
	const nodeName = name(node.name);
	const content = all(node, state);
	const attributes = node.attributes || {};
	const close = content ? false : state.options.closeEmptyElements;
	/** @type {Array<string>} */
	const attrs = [];
	/** @type {string} */
	let key;
	for (key in attributes) if (own$1.call(attributes, key)) {
		const result = attributes[key];
		if (result !== null && result !== void 0) attrs.push(name(key) + "=" + value(result, state));
	}
	return "<" + nodeName + (attrs.length === 0 ? "" : " " + attrs.join(" ")) + (close ? (state.options.tightClose ? "" : " ") + "/" : "") + ">" + content + (close ? "" : "</" + nodeName + ">");
}
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/instruction.js
/**
* @typedef {import('xast').Instruction} Instruction
*/
var unsafe = /\?>/g;
var subset$1 = [">"];
/**
* Serialize an instruction.
*
* @param {Instruction} node
*   xast instruction node.
* @returns {string}
*   Serialized XML.
*/
function instruction(node) {
	const nodeName = name(node.name) || "x";
	const result = escape(node.value, subset$1, unsafe);
	return "<?" + nodeName + (result ? " " + result : "") + "?>";
}
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/text.js
/**
* @typedef {import('xast').Text} Text
* @typedef {import('../index.js').Raw} Raw
*/
var subset = ["&", "<"];
/**
* Serialize a text.
*
* @param {Raw | Text} node
*   xast text node (or raw).
* @returns {string}
*   Serialized XML.
*/
function text(node) {
	return escape(node.value, subset);
}
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/raw.js
/**
* @typedef {import('../index.js').Raw} Raw
* @typedef {import('./index.js').State} State
*/
/**
* Serialize a (non-standard) raw.
*
* @param {Raw} node
*   xast raw node.
* @param {State} state
*   Info passed around about the current state.
* @returns {string}
*   Serialized XML.
*/
function raw(node, state) {
	return state.options.allowDangerousXml ? node.value : text(node);
}
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/one.js
/**
* @typedef {import('xast').Nodes} Nodes
* @typedef {import('xast').Parents} Parents
* @typedef {import('xast').RootContent} RootContent
* @typedef {import('./index.js').State} State
*/
var own = {}.hasOwnProperty;
var handlers = {
	cdata,
	comment,
	doctype,
	element,
	instruction,
	raw,
	root: all,
	text
};
/**
* Serialize a node.
*
* @param {Nodes} node
*   xast node.
* @param {State} state
*   Info passed around about the current state.
* @returns {string}
*   Serialized XML.
*/
function one(node, state) {
	const type = node && node.type;
	if (!type) throw new Error("Expected node, not `" + node + "`");
	if (!own.call(handlers, type)) throw new Error("Cannot compile unknown node `" + type + "`");
	const handle = handlers[type];
	return handle(node, state);
}
/**
* Serialize all children of `parent`.
*
* @param {Parents} parent
*   xast parent node.
* @param {State} state
*   Info passed around about the current state.
* @returns {string}
*   Serialized XML.
*/
function all(parent, state) {
	/** @type {Array<RootContent>} */
	const children = parent && parent.children || [];
	let index = -1;
	/** @type {Array<string>} */
	const results = [];
	while (++index < children.length) results[index] = one(children[index], state);
	return results.join("");
}
//#endregion
//#region ../../node_modules/.pnpm/xast-util-to-xml@4.0.0/node_modules/xast-util-to-xml/lib/index.js
/**
* @typedef {import('xast').Literal} Literal
* @typedef {import('xast').Nodes} Nodes
*/
/**
* @typedef Options
*   Configuration.
* @property {boolean | null | undefined} [allowDangerousXml=false]
*   Allow `raw` nodes and insert them as raw XML (default: `false`).
*
*   When `false`, `Raw` nodes are encoded.
*
*   > ⚠️ **Danger**: only set this if you completely trust the content.
* @property {boolean | null | undefined} [closeEmptyElements=false]
*   Close elements without any content with slash (`/`) on the opening tag
*   instead of an end tag: `<circle />` instead of `<circle></circle>`
*   (default: `false`).
*
*   See `tightClose` to control whether a space is used before the slash.
* @property {Quote | null | undefined} [quote='"']
*   Preferred quote to use (default: `'"'`).
* @property {boolean | null | undefined} [quoteSmart=false]
*   Use the other quote if that results in less bytes (default: `false`).
* @property {boolean | null | undefined} [tightClose=false]
*   Do not use an extra space when closing self-closing elements: `<circle/>`
*   instead of `<circle />` (default: `false`).
*
*   > 👉 **Note**: only used if `closeEmptyElements: true`.
*
* @typedef {'"' | "'"} Quote
*   XML quotes for attribute values.
*
* @typedef State
*   Info passed around about the current state.
* @property {Options} options
*   Configuration.
*/
/**
* Serialize a xast tree to XML.
*
* @param {Array<Nodes> | Nodes} tree
*   xast node(s) to serialize.
* @param {Options | null | undefined} [options]
*   Configuration (optional).
* @returns {string}
*   Serialized XML.
*/
function toXml(tree, options) {
	/** @type {State} */
	const state = { options: options || {} };
	if (typeof state.options.quote === "string" && state.options.quote !== "\"" && state.options.quote !== "'") throw new Error("Invalid quote `" + state.options.quote + "`, expected `'` or `\"`");
	return one(Array.isArray(tree) ? {
		type: "root",
		children: tree
	} : tree, state);
}
//#endregion
//#region ../../node_modules/.pnpm/xastscript@4.0.0/node_modules/xastscript/lib/index.js
/**
* @typedef {import('xast').Element} Element
* @typedef {import('xast').Nodes} Nodes
* @typedef {import('xast').Root} Root
*/
/**
* @typedef {Element | Root} Result
*   Result from a `x` call.
*
* @typedef {boolean | number | string | null | undefined} Value
*   Attribute value
*
* @typedef {{[attribute: string]: Value}} Attributes
*   Acceptable value for element properties.
*
* @typedef {boolean | number | string | null | undefined} PrimitiveChild
*   Primitive children, either ignored (nullish), or turned into text nodes.
* @typedef {Array<Nodes | PrimitiveChild>} ArrayChild
*   List of children.
* @typedef {Nodes | PrimitiveChild | ArrayChild} Child
*   Acceptable child value.
*/
/**
* @typedef {import('./jsx-classic.js').Element} x.JSX.Element
* @typedef {import('./jsx-classic.js').IntrinsicAttributes} x.JSX.IntrinsicAttributes
* @typedef {import('./jsx-classic.js').IntrinsicElements} x.JSX.IntrinsicElements
* @typedef {import('./jsx-classic.js').ElementChildrenAttribute} x.JSX.ElementChildrenAttribute
*/
/**
* Create XML trees in xast.
*
* @param name
*   Qualified name.
*
*   Case sensitive and can contain a namespace prefix (such as `rdf:RDF`).
*   When string, an `Element` is built.
*   When nullish, a `Root` is built instead.
* @param attributes
*   Attributes of the element or first child.
* @param children
*   Children of the node.
* @returns
*   `Element` or `Root`.
*/
var x = (function(name, attributes, ...children) {
	let index = -1;
	/** @type {Result} */
	let node;
	if (name === void 0 || name === null) {
		node = {
			type: "root",
			children: []
		};
		children.unshift(attributes);
	} else if (typeof name === "string") {
		node = {
			type: "element",
			name,
			attributes: {},
			children: []
		};
		if (isAttributes(attributes)) {
			/** @type {string} */
			let key;
			for (key in attributes) if (attributes[key] !== void 0 && attributes[key] !== null && (typeof attributes[key] !== "number" || !Number.isNaN(attributes[key]))) node.attributes[key] = String(attributes[key]);
		} else children.unshift(attributes);
	} else throw new TypeError("Expected element name, got `" + name + "`");
	while (++index < children.length) addChild(node.children, children[index]);
	return node;
});
/**
* Add children.
*
* @param {Array<Child>} nodes
*   List of nodes.
* @param {Child} value
*   Child.
* @returns {undefined}
*   Nothing.
*/
function addChild(nodes, value) {
	let index = -1;
	if (value === void 0 || value === null) {} else if (typeof value === "string" || typeof value === "number") nodes.push({
		type: "text",
		value: String(value)
	});
	else if (Array.isArray(value)) while (++index < value.length) addChild(nodes, value[index]);
	else if (typeof value === "object" && "type" in value) if (value.type === "root") addChild(nodes, value.children);
	else nodes.push(value);
	else throw new TypeError("Expected node, nodes, string, got `" + value + "`");
}
/**
* Check if `value` is `Attributes`.
*
* @param {Attributes | Child} value
*   Value.
* @returns {value is Attributes}
*   Whether `value` is `Attributes`.
*/
function isAttributes(value) {
	if (value === null || value === void 0 || typeof value !== "object" || Array.isArray(value)) return false;
	return true;
}
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/speech.ts
function toSignedPercent(value) {
	if (value > 0) return `+${value}%`;
	if (value < 0) return `-${Math.abs(value)}%`;
	return "0%";
}
var useSpeechStore = defineStore("speech", () => {
	const providersStore = useProvidersStore();
	const { allAudioSpeechProvidersMetadata } = storeToRefs(providersStore);
	const { locale } = useI18n();
	const activeSpeechProvider = useLocalStorageManualReset("settings/speech/active-provider", "speech-noop");
	const activeSpeechModel = useLocalStorageManualReset("settings/speech/active-model", "");
	const activeSpeechVoiceId = useLocalStorageManualReset("settings/speech/voice", "");
	const activeSpeechVoice = refManualReset(void 0);
	const pitch = useLocalStorageManualReset("settings/speech/pitch", 0);
	const rate = useLocalStorageManualReset("settings/speech/rate", 1);
	const ssmlEnabled = useLocalStorageManualReset("settings/speech/ssml-enabled", false);
	const isLoadingSpeechProviderVoices = refManualReset(false);
	const speechProviderError = refManualReset(null);
	const availableVoices = refManualReset(() => ({}));
	const modelSearchQuery = refManualReset("");
	const availableSpeechProvidersMetadata = computed(() => allAudioSpeechProvidersMetadata.value);
	const supportsModelListing = computed(() => {
		return providersStore.getProviderMetadata(activeSpeechProvider.value)?.capabilities.listModels !== void 0;
	});
	const providerModels = computed(() => {
		return providersStore.getModelsForProvider(activeSpeechProvider.value);
	});
	const isLoadingActiveProviderModels = computed(() => {
		return providersStore.isLoadingModels[activeSpeechProvider.value] || false;
	});
	const activeProviderModelError = computed(() => {
		return providersStore.modelLoadError[activeSpeechProvider.value] || null;
	});
	const filteredModels = computed(() => {
		if (!modelSearchQuery.value.trim()) return providerModels.value;
		const query = modelSearchQuery.value.toLowerCase().trim();
		return providerModels.value.filter((model) => model.name.toLowerCase().includes(query) || model.id.toLowerCase().includes(query) || model.description && model.description.toLowerCase().includes(query));
	});
	const supportsSSML = computed(() => {
		if (activeSpeechProvider.value === "alibaba-cloud-model-studio" && activeSpeechModel.value === "cosyvoice-v2") return true;
		return [
			"elevenlabs",
			"microsoft-speech",
			"azure-speech"
		].includes(activeSpeechProvider.value);
	});
	async function loadVoicesForProvider(provider) {
		if (!provider) return [];
		isLoadingSpeechProviderVoices.value = true;
		speechProviderError.value = null;
		try {
			const voices = await providersStore.getProviderMetadata(provider).capabilities.listVoices?.(providersStore.getProviderConfig(provider)) || [];
			availableVoices.value = {
				...availableVoices.value,
				[provider]: voices
			};
			return voices;
		} catch (error) {
			console.error(`Error fetching voices for ${provider}:`, error);
			speechProviderError.value = error instanceof Error ? error.message : "Unknown error";
			return [];
		} finally {
			isLoadingSpeechProviderVoices.value = false;
		}
	}
	function getVoicesForProvider(provider) {
		return availableVoices.value[provider] || [];
	}
	watch(activeSpeechProvider, async (newProvider) => {
		if (newProvider) await loadVoicesForProvider(newProvider);
	}, { immediate: true });
	if (!activeSpeechProvider.value) activeSpeechProvider.value = "speech-noop";
	watch(() => providersStore.configuredSpeechProvidersMetadata.map((provider) => provider.id), (configuredProviderIds) => {
		if (!activeSpeechProvider.value || activeSpeechProvider.value === "speech-noop") return;
		const runtimeState = providersStore.providerRuntimeState[activeSpeechProvider.value];
		if (runtimeState && runtimeState.validatedCredentialHash === void 0) return;
		if (!configuredProviderIds.includes(activeSpeechProvider.value)) {
			activeSpeechProvider.value = "speech-noop";
			activeSpeechModel.value = "";
			activeSpeechVoiceId.value = "";
			activeSpeechVoice.value = void 0;
		}
	});
	onMounted(() => {
		loadVoicesForProvider(activeSpeechProvider.value).then(() => {
			if (activeSpeechVoiceId.value) activeSpeechVoice.value = availableVoices.value[activeSpeechProvider.value]?.find((voice) => voice.id === activeSpeechVoiceId.value);
		});
	});
	setupOfficialSpeechAutoPick({
		activeSpeechProvider,
		activeSpeechVoiceId,
		availableVoices,
		uiLocale: locale
	});
	watch([activeSpeechVoiceId, availableVoices], ([voiceId, voices]) => {
		if (voiceId) if (activeSpeechProvider.value === "openai-compatible-audio-speech") activeSpeechVoice.value = {
			id: voiceId,
			name: voiceId,
			description: voiceId,
			previewURL: "",
			languages: [{
				code: "en",
				title: "English"
			}],
			provider: activeSpeechProvider.value,
			gender: "neutral"
		};
		else {
			const foundVoice = voices[activeSpeechProvider.value]?.find((voice) => voice.id === voiceId);
			if (foundVoice || !activeSpeechVoice.value) activeSpeechVoice.value = foundVoice;
		}
	}, {
		immediate: true,
		deep: true
	});
	/**
	* Generate speech using the specified provider and settings
	*
	* @param provider The speech provider instance
	* @param model The model to use
	* @param input The text input to convert to speech
	* @param voice The voice ID to use
	* @param providerConfig Additional provider configuration
	* @returns ArrayBuffer containing the audio data
	*/
	async function speech(provider, model, input, voice, providerConfig = {}) {
		return await generateSpeech({
			...provider.speech(model, { ...providerConfig }),
			input,
			voice
		});
	}
	function generateSSML(text, voice, providerConfig) {
		const pitch = providerConfig?.pitch;
		const speed = providerConfig?.speed;
		const volume = providerConfig?.volume;
		const prosody = {
			pitch: pitch != null ? toSignedPercent(pitch) : void 0,
			rate: speed != null ? speed !== 1 ? `${speed}` : "1" : void 0,
			volume: volume != null ? toSignedPercent(volume) : void 0
		};
		const hasProsody = Object.values(prosody).some((value) => value != null);
		return toXml(x("speak", {
			"version": "1.0",
			"xmlns": "http://www.w3.org/2001/10/synthesis",
			"xml:lang": voice.languages[0]?.code || "en-US"
		}, [x("voice", {
			name: voice.id,
			gender: voice.gender || "neutral"
		}, [hasProsody ? x("prosody", {
			pitch: prosody.pitch,
			rate: prosody.rate,
			volume: prosody.volume
		}, [text]) : text])]));
	}
	const configured = computed(() => {
		if (activeSpeechProvider.value === "speech-noop") return false;
		if (!activeSpeechProvider.value) return false;
		let hasModel = !!activeSpeechModel.value;
		let hasVoice = !!activeSpeechVoiceId.value;
		if (activeSpeechProvider.value === "openai-compatible-audio-speech") {
			const providerConfig = providersStore.getProviderConfig(activeSpeechProvider.value);
			hasModel ||= !!providerConfig?.model;
			hasVoice ||= !!providerConfig?.voice;
		}
		return hasModel && hasVoice;
	});
	function resetState() {
		activeSpeechProvider.reset();
		activeSpeechModel.reset();
		activeSpeechVoiceId.reset();
		activeSpeechVoice.reset();
		pitch.reset();
		rate.reset();
		ssmlEnabled.reset();
		modelSearchQuery.reset();
		availableVoices.reset();
		speechProviderError.reset();
		isLoadingSpeechProviderVoices.reset();
	}
	return {
		configured,
		activeSpeechProvider,
		activeSpeechModel,
		activeSpeechVoice,
		activeSpeechVoiceId,
		pitch,
		rate,
		ssmlEnabled,
		isLoadingSpeechProviderVoices,
		speechProviderError,
		availableVoices,
		modelSearchQuery,
		availableSpeechProvidersMetadata,
		supportsSSML,
		supportsModelListing,
		providerModels,
		isLoadingActiveProviderModels,
		activeProviderModelError,
		filteredModels,
		speech,
		loadVoicesForProvider,
		getVoicesForProvider,
		generateSSML,
		resetState
	};
});
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/airi-card.ts
var useAiriCardStore = defineStore("airi-card", () => {
	const { t } = useI18n();
	const cards = useLocalStorageManualReset("airi-cards", /* @__PURE__ */ new Map());
	const activeCardId = useLocalStorageManualReset("airi-card-active-id", "default");
	const activeCard = computed(() => cards.value.get(activeCardId.value));
	const consciousnessStore = useConsciousnessStore();
	const speechStore = useSpeechStore();
	const artistryStore = useArtistryStore();
	const stageModelStore = useSettingsStageModel();
	const { activeProvider: activeConsciousnessProvider, activeModel: activeConsciousnessModel } = storeToRefs(consciousnessStore);
	const { activeSpeechProvider, activeSpeechVoiceId, activeSpeechModel } = storeToRefs(speechStore);
	const addCard = (card) => {
		const newCardId = nanoid();
		cards.value.set(newCardId, newAiriCard(card));
		return newCardId;
	};
	const removeCard = (id) => {
		cards.value.delete(id);
	};
	const updateCard = (id, updates) => {
		const existingCard = cards.value.get(id);
		if (!existingCard) return false;
		const updatedCard = {
			...existingCard,
			...updates
		};
		cards.value.set(id, newAiriCard(updatedCard));
		return true;
	};
	const getCard = (id) => {
		return cards.value.get(id);
	};
	function updateActiveCardDisplayModel(displayModelId) {
		const cardId = activeCardId.value;
		const card = cards.value.get(cardId);
		if (!card) return false;
		const extension = resolveAiriExtension(card);
		const modules = {
			...extension.modules,
			displayModelId
		};
		cards.value.set(cardId, {
			...card,
			extensions: {
				...card.extensions,
				airi: {
					...extension,
					modules
				}
			}
		});
		return true;
	}
	function resolveAiriExtension(card) {
		const existingExtension = "data" in card ? card.data?.extensions?.airi : card.extensions?.airi;
		const defaultModules = {
			consciousness: {
				provider: activeConsciousnessProvider.value,
				model: activeConsciousnessModel.value
			},
			speech: {
				provider: activeSpeechProvider.value,
				model: activeSpeechModel.value,
				voice_id: activeSpeechVoiceId.value
			},
			displayModelId: stageModelStore.stageModelSelected,
			artistry: {
				enabled: false,
				provider: artistryStore.globalProvider,
				model: artistryStore.globalModel,
				promptPrefix: artistryStore.globalPromptPrefix,
				widgetInstruction: DEFAULT_ARTISTRY_WIDGET_SPAWNING_PROMPT,
				spawnMode: "bg_widget",
				options: artistryStore.globalProviderOptions,
				autonomousEnabled: false,
				autonomousThreshold: 70,
				autonomousTarget: "assistant"
			}
		};
		if (!existingExtension) return {
			modules: defaultModules,
			agents: {}
		};
		return {
			modules: {
				consciousness: {
					provider: existingExtension.modules?.consciousness?.provider ?? defaultModules.consciousness.provider,
					model: existingExtension.modules?.consciousness?.model ?? defaultModules.consciousness.model
				},
				speech: {
					provider: existingExtension.modules?.speech?.provider ?? defaultModules.speech.provider,
					model: existingExtension.modules?.speech?.model ?? defaultModules.speech.model,
					voice_id: existingExtension.modules?.speech?.voice_id ?? defaultModules.speech.voice_id,
					pitch: existingExtension.modules?.speech?.pitch,
					rate: existingExtension.modules?.speech?.rate,
					ssml: existingExtension.modules?.speech?.ssml,
					language: existingExtension.modules?.speech?.language
				},
				vrm: existingExtension.modules?.vrm,
				live2d: existingExtension.modules?.live2d,
				displayModelId: existingExtension.modules?.displayModelId ?? defaultModules.displayModelId,
				activeBackgroundId: existingExtension.modules?.activeBackgroundId,
				artistry: {
					enabled: existingExtension.modules?.artistry?.enabled ?? existingExtension.artistry?.enabled ?? defaultModules.artistry.enabled,
					provider: existingExtension.modules?.artistry?.provider ?? existingExtension.artistry?.provider ?? defaultModules.artistry.provider,
					model: existingExtension.modules?.artistry?.model ?? existingExtension.artistry?.model ?? defaultModules.artistry.model,
					promptPrefix: existingExtension.modules?.artistry?.promptPrefix ?? existingExtension.artistry?.promptPrefix ?? existingExtension.artistry?.prompt_prefix ?? defaultModules.artistry.promptPrefix,
					workflowId: existingExtension.modules?.artistry?.workflowId ?? existingExtension.artistry?.workflowId ?? existingExtension.artistry?.remixId,
					widgetInstruction: existingExtension.modules?.artistry?.widgetInstruction ?? existingExtension.artistry?.widgetInstruction ?? defaultModules.artistry.widgetInstruction,
					spawnMode: existingExtension.modules?.artistry?.spawnMode ?? existingExtension.artistry?.spawnMode ?? defaultModules.artistry.spawnMode,
					options: existingExtension.modules?.artistry?.options ?? existingExtension.artistry?.options ?? defaultModules.artistry.options,
					autonomousEnabled: existingExtension.modules?.artistry?.autonomousEnabled ?? existingExtension.artistry?.autonomousEnabled ?? defaultModules.artistry.autonomousEnabled,
					autonomousThreshold: existingExtension.modules?.artistry?.autonomousThreshold ?? existingExtension.artistry?.autonomousThreshold ?? defaultModules.artistry.autonomousThreshold,
					autonomousTarget: existingExtension.modules?.artistry?.autonomousTarget ?? existingExtension.artistry?.autonomousTarget ?? defaultModules.artistry.autonomousTarget
				}
			},
			agents: existingExtension.agents ?? {}
		};
	}
	function newAiriCard(card) {
		if ("data" in card) {
			const ccv3Card = card;
			return {
				name: ccv3Card.data.name,
				version: ccv3Card.data.character_version ?? "1.0.0",
				description: ccv3Card.data.description ?? "",
				creator: ccv3Card.data.creator ?? "",
				notes: ccv3Card.data.creator_notes ?? "",
				notesMultilingual: ccv3Card.data.creator_notes_multilingual,
				personality: ccv3Card.data.personality ?? "",
				scenario: ccv3Card.data.scenario ?? "",
				greetings: [ccv3Card.data.first_mes, ...ccv3Card.data.alternate_greetings ?? []],
				greetingsGroupOnly: ccv3Card.data.group_only_greetings ?? [],
				systemPrompt: ccv3Card.data.system_prompt ?? "",
				postHistoryInstructions: ccv3Card.data.post_history_instructions ?? "",
				messageExample: ccv3Card.data.mes_example ? ccv3Card.data.mes_example.split("<START>\n").filter(Boolean).map((example) => example.split("\n").map((line) => {
					if (line.startsWith("{{char}}:") || line.startsWith("{{user}}:")) return line;
					throw new Error(`Invalid message example format: ${line}`);
				})) : [],
				tags: ccv3Card.data.tags ?? [],
				extensions: {
					airi: resolveAiriExtension(ccv3Card),
					...ccv3Card.data.extensions
				}
			};
		}
		return {
			...card,
			extensions: {
				airi: resolveAiriExtension(card),
				...card.extensions
			}
		};
	}
	function initialize() {
		if (cards.value.has("default")) return;
		cards.value.set("default", newAiriCard({
			name: "ReLU",
			version: "1.0.0",
			description: message(t("base.prompt.prefix"), t("base.prompt.suffix")).content
		}));
		if (!activeCardId.value) activeCardId.value = "default";
	}
	watchDebounced(activeCard, (newCard) => {
		artistryStore.resetToGlobal();
		if (!newCard) return;
		const extension = resolveAiriExtension(newCard);
		if (!extension) return;
		activeConsciousnessProvider.value = extension?.modules?.consciousness?.provider;
		activeConsciousnessModel.value = extension?.modules?.consciousness?.model;
		activeSpeechProvider.value = extension?.modules?.speech?.provider;
		activeSpeechModel.value = extension?.modules?.speech?.model;
		activeSpeechVoiceId.value = extension?.modules?.speech?.voice_id;
		if (extension.modules?.displayModelId) stageModelStore.stageModelSelected = extension.modules.displayModelId;
		if (extension.modules?.artistry) {
			if (extension.modules.artistry.provider) artistryStore.activeProvider = extension.modules.artistry.provider;
			if (extension.modules.artistry.model) artistryStore.activeModel = extension.modules.artistry.model;
			if (extension.modules.artistry.promptPrefix) artistryStore.defaultPromptPrefix = extension.modules.artistry.promptPrefix;
			if (extension.modules.artistry.options) artistryStore.providerOptions = extension.modules.artistry.options;
		}
	}, {
		debounce: 300,
		maxWait: 1e3
	});
	function resetState() {
		activeCardId.reset();
		cards.reset();
	}
	return {
		cards,
		activeCard,
		activeCardId,
		addCard,
		removeCard,
		updateCard,
		updateActiveCardDisplayModel,
		getCard,
		resetState,
		initialize,
		currentModels: computed(() => {
			return {
				consciousness: {
					provider: activeConsciousnessProvider.value,
					model: activeConsciousnessModel.value
				},
				speech: {
					provider: activeSpeechProvider.value,
					model: activeSpeechModel.value,
					voice_id: activeSpeechVoiceId.value
				},
				displayModelId: stageModelStore.stageModelSelected,
				activeBackgroundId: activeCard.value?.extensions?.airi?.modules?.activeBackgroundId
			};
		}),
		systemPrompt: computed(() => {
			const card = activeCard.value;
			if (!card) return "";
			return [
				card.systemPrompt,
				card.description,
				card.personality,
				card.extensions?.airi?.modules?.artistry?.widgetInstruction
			].filter(Boolean).join("\n\n");
		})
	};
});
//#endregion
export { useConsciousnessStore as i, useSpeechStore as n, generateSpeech as r, useAiriCardStore as t };
