import { A as defineComponent, It as toDisplayString, Nt as normalizeClass, O as createVNode, St as ref, W as onMounted, Y as renderList, b as computed, h as Fragment, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { s as button_default } from "./src-B9AWYGn3.js";
import { c as client, o as useAuthStore } from "./auth-CumuFchV.js";
import { n as nanoid } from "./index.browser-BEBO2Ea3.js";
import { t as storage } from "./storage-wD2flqhU.js";
import { t as useLocalFirstRequest } from "./use-local-first-Cf4Uog6F.js";
//#region ../../node_modules/.pnpm/valibot@1.2.0_typescript@5.9.3/node_modules/valibot/dist/index.mjs
var store$4;
/**
* Returns the global configuration.
*
* @param config The config to merge.
*
* @returns The configuration.
*/
/* @__NO_SIDE_EFFECTS__ */
function getGlobalConfig(config$1) {
	return {
		lang: config$1?.lang ?? store$4?.lang,
		message: config$1?.message,
		abortEarly: config$1?.abortEarly ?? store$4?.abortEarly,
		abortPipeEarly: config$1?.abortPipeEarly ?? store$4?.abortPipeEarly
	};
}
var store$3;
/**
* Returns a global error message.
*
* @param lang The language of the message.
*
* @returns The error message.
*/
/* @__NO_SIDE_EFFECTS__ */
function getGlobalMessage(lang) {
	return store$3?.get(lang);
}
var store$2;
/**
* Returns a schema error message.
*
* @param lang The language of the message.
*
* @returns The error message.
*/
/* @__NO_SIDE_EFFECTS__ */
function getSchemaMessage(lang) {
	return store$2?.get(lang);
}
var store$1;
/**
* Returns a specific error message.
*
* @param reference The identifier reference.
* @param lang The language of the message.
*
* @returns The error message.
*/
/* @__NO_SIDE_EFFECTS__ */
function getSpecificMessage(reference, lang) {
	return store$1?.get(reference)?.get(lang);
}
/**
* Stringifies an unknown input to a literal or type string.
*
* @param input The unknown input.
*
* @returns A literal or type string.
*
* @internal
*/
/* @__NO_SIDE_EFFECTS__ */
function _stringify(input) {
	const type = typeof input;
	if (type === "string") return `"${input}"`;
	if (type === "number" || type === "bigint" || type === "boolean") return `${input}`;
	if (type === "object" || type === "function") return (input && Object.getPrototypeOf(input)?.constructor?.name) ?? "null";
	return type;
}
/**
* Adds an issue to the dataset.
*
* @param context The issue context.
* @param label The issue label.
* @param dataset The input dataset.
* @param config The configuration.
* @param other The optional props.
*
* @internal
*/
function _addIssue(context, label, dataset, config$1, other) {
	const input = other && "input" in other ? other.input : dataset.value;
	const expected = other?.expected ?? context.expects ?? null;
	const received = other?.received ?? /* @__PURE__ */ _stringify(input);
	const issue = {
		kind: context.kind,
		type: context.type,
		input,
		expected,
		received,
		message: `Invalid ${label}: ${expected ? `Expected ${expected} but r` : "R"}eceived ${received}`,
		requirement: context.requirement,
		path: other?.path,
		issues: other?.issues,
		lang: config$1.lang,
		abortEarly: config$1.abortEarly,
		abortPipeEarly: config$1.abortPipeEarly
	};
	const isSchema = context.kind === "schema";
	const message$1 = other?.message ?? context.message ?? /* @__PURE__ */ getSpecificMessage(context.reference, issue.lang) ?? (isSchema ? /* @__PURE__ */ getSchemaMessage(issue.lang) : null) ?? config$1.message ?? /* @__PURE__ */ getGlobalMessage(issue.lang);
	if (message$1 !== void 0) issue.message = typeof message$1 === "function" ? message$1(issue) : message$1;
	if (isSchema) dataset.typed = false;
	if (dataset.issues) dataset.issues.push(issue);
	else dataset.issues = [issue];
}
/**
* Returns the Standard Schema properties.
*
* @param context The schema context.
*
* @returns The Standard Schema properties.
*/
/* @__NO_SIDE_EFFECTS__ */
function _getStandardProps(context) {
	return {
		version: 1,
		vendor: "valibot",
		validate(value$1) {
			return context["~run"]({ value: value$1 }, /* @__PURE__ */ getGlobalConfig());
		}
	};
}
/**
* Joins multiple `expects` values with the given separator.
*
* @param values The `expects` values.
* @param separator The separator.
*
* @returns The joined `expects` property.
*
* @internal
*/
/* @__NO_SIDE_EFFECTS__ */
function _joinExpects(values$1, separator) {
	const list = [...new Set(values$1)];
	if (list.length > 1) return `(${list.join(` ${separator} `)})`;
	return list[0] ?? "never";
}
/**
* A Valibot error with useful information.
*/
var ValiError = class extends Error {
	/**
	* Creates a Valibot error with useful information.
	*
	* @param issues The error issues.
	*/
	constructor(issues) {
		super(issues[0].message);
		this.name = "ValiError";
		this.issues = issues;
	}
};
/**
* Creates a custom transformation action.
*
* @param operation The transformation operation.
*
* @returns A transform action.
*/
/* @__NO_SIDE_EFFECTS__ */
function transform(operation) {
	return {
		kind: "transformation",
		type: "transform",
		reference: transform,
		async: false,
		operation,
		"~run"(dataset) {
			dataset.value = this.operation(dataset.value);
			return dataset;
		}
	};
}
/**
* Returns the fallback value of the schema.
*
* @param schema The schema to get it from.
* @param dataset The output dataset if available.
* @param config The config if available.
*
* @returns The fallback value.
*/
/* @__NO_SIDE_EFFECTS__ */
function getFallback(schema, dataset, config$1) {
	return typeof schema.fallback === "function" ? schema.fallback(dataset, config$1) : schema.fallback;
}
/**
* Returns the default value of the schema.
*
* @param schema The schema to get it from.
* @param dataset The input dataset if available.
* @param config The config if available.
*
* @returns The default value.
*/
/* @__NO_SIDE_EFFECTS__ */
function getDefault(schema, dataset, config$1) {
	return typeof schema.default === "function" ? schema.default(dataset, config$1) : schema.default;
}
/* @__NO_SIDE_EFFECTS__ */
function array(item, message$1) {
	return {
		kind: "schema",
		type: "array",
		reference: array,
		expects: "Array",
		async: false,
		item,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (Array.isArray(input)) {
				dataset.typed = true;
				dataset.value = [];
				for (let key = 0; key < input.length; key++) {
					const value$1 = input[key];
					const itemDataset = this.item["~run"]({ value: value$1 }, config$1);
					if (itemDataset.issues) {
						const pathItem = {
							type: "array",
							origin: "value",
							input,
							key,
							value: value$1
						};
						for (const issue of itemDataset.issues) {
							if (issue.path) issue.path.unshift(pathItem);
							else issue.path = [pathItem];
							dataset.issues?.push(issue);
						}
						if (!dataset.issues) dataset.issues = itemDataset.issues;
						if (config$1.abortEarly) {
							dataset.typed = false;
							break;
						}
					}
					if (!itemDataset.typed) dataset.typed = false;
					dataset.value.push(itemDataset.value);
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function date(message$1) {
	return {
		kind: "schema",
		type: "date",
		reference: date,
		expects: "Date",
		async: false,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (dataset.value instanceof Date) if (!isNaN(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1, { received: "\"Invalid Date\"" });
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function literal(literal_, message$1) {
	return {
		kind: "schema",
		type: "literal",
		reference: literal,
		expects: /* @__PURE__ */ _stringify(literal_),
		async: false,
		literal: literal_,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (dataset.value === this.literal) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function number(message$1) {
	return {
		kind: "schema",
		type: "number",
		reference: number,
		expects: "number",
		async: false,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "number" && !isNaN(dataset.value)) dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function object(entries$1, message$1) {
	return {
		kind: "schema",
		type: "object",
		reference: object,
		expects: "Object",
		async: false,
		entries: entries$1,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			const input = dataset.value;
			if (input && typeof input === "object") {
				dataset.typed = true;
				dataset.value = {};
				for (const key in this.entries) {
					const valueSchema = this.entries[key];
					if (key in input || (valueSchema.type === "exact_optional" || valueSchema.type === "optional" || valueSchema.type === "nullish") && valueSchema.default !== void 0) {
						const value$1 = key in input ? input[key] : /* @__PURE__ */ getDefault(valueSchema);
						const valueDataset = valueSchema["~run"]({ value: value$1 }, config$1);
						if (valueDataset.issues) {
							const pathItem = {
								type: "object",
								origin: "value",
								input,
								key,
								value: value$1
							};
							for (const issue of valueDataset.issues) {
								if (issue.path) issue.path.unshift(pathItem);
								else issue.path = [pathItem];
								dataset.issues?.push(issue);
							}
							if (!dataset.issues) dataset.issues = valueDataset.issues;
							if (config$1.abortEarly) {
								dataset.typed = false;
								break;
							}
						}
						if (!valueDataset.typed) dataset.typed = false;
						dataset.value[key] = valueDataset.value;
					} else if (valueSchema.fallback !== void 0) dataset.value[key] = /* @__PURE__ */ getFallback(valueSchema);
					else if (valueSchema.type !== "exact_optional" && valueSchema.type !== "optional" && valueSchema.type !== "nullish") {
						_addIssue(this, "key", dataset, config$1, {
							input: void 0,
							expected: `"${key}"`,
							path: [{
								type: "object",
								origin: "key",
								input,
								key,
								value: input[key]
							}]
						});
						if (config$1.abortEarly) break;
					}
				}
			} else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function optional(wrapped, default_) {
	return {
		kind: "schema",
		type: "optional",
		reference: optional,
		expects: `(${wrapped.expects} | undefined)`,
		async: false,
		wrapped,
		default: default_,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (dataset.value === void 0) {
				if (this.default !== void 0) dataset.value = /* @__PURE__ */ getDefault(this, dataset, config$1);
				if (dataset.value === void 0) {
					dataset.typed = true;
					return dataset;
				}
			}
			return this.wrapped["~run"](dataset, config$1);
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function string(message$1) {
	return {
		kind: "schema",
		type: "string",
		reference: string,
		expects: "string",
		async: false,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			if (typeof dataset.value === "string") dataset.typed = true;
			else _addIssue(this, "type", dataset, config$1);
			return dataset;
		}
	};
}
/**
* Returns the sub issues of the provided datasets for the union issue.
*
* @param datasets The datasets.
*
* @returns The sub issues.
*
* @internal
*/
/* @__NO_SIDE_EFFECTS__ */
function _subIssues(datasets) {
	let issues;
	if (datasets) for (const dataset of datasets) if (issues) issues.push(...dataset.issues);
	else issues = dataset.issues;
	return issues;
}
/* @__NO_SIDE_EFFECTS__ */
function union(options, message$1) {
	return {
		kind: "schema",
		type: "union",
		reference: union,
		expects: /* @__PURE__ */ _joinExpects(options.map((option) => option.expects), "|"),
		async: false,
		options,
		message: message$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			let validDataset;
			let typedDatasets;
			let untypedDatasets;
			for (const schema of this.options) {
				const optionDataset = schema["~run"]({ value: dataset.value }, config$1);
				if (optionDataset.typed) if (optionDataset.issues) if (typedDatasets) typedDatasets.push(optionDataset);
				else typedDatasets = [optionDataset];
				else {
					validDataset = optionDataset;
					break;
				}
				else if (untypedDatasets) untypedDatasets.push(optionDataset);
				else untypedDatasets = [optionDataset];
			}
			if (validDataset) return validDataset;
			if (typedDatasets) {
				if (typedDatasets.length === 1) return typedDatasets[0];
				_addIssue(this, "type", dataset, config$1, { issues: /* @__PURE__ */ _subIssues(typedDatasets) });
				dataset.typed = true;
			} else if (untypedDatasets?.length === 1) return untypedDatasets[0];
			else _addIssue(this, "type", dataset, config$1, { issues: /* @__PURE__ */ _subIssues(untypedDatasets) });
			return dataset;
		}
	};
}
/**
* Parses an unknown input based on a schema.
*
* @param schema The schema to be used.
* @param input The input to be parsed.
* @param config The parse configuration.
*
* @returns The parsed input.
*/
function parse(schema, input, config$1) {
	const dataset = schema["~run"]({ value: input }, /* @__PURE__ */ getGlobalConfig(config$1));
	if (dataset.issues) throw new ValiError(dataset.issues);
	return dataset.value;
}
/* @__NO_SIDE_EFFECTS__ */
function pipe(...pipe$1) {
	return {
		...pipe$1[0],
		pipe: pipe$1,
		get "~standard"() {
			return /* @__PURE__ */ _getStandardProps(this);
		},
		"~run"(dataset, config$1) {
			for (const item of pipe$1) if (item.kind !== "metadata") {
				if (dataset.issues && (item.kind === "schema" || item.kind === "transformation")) {
					dataset.typed = false;
					break;
				}
				if (!dataset.issues || !config$1.abortEarly && !config$1.abortPipeEarly) dataset = item["~run"](dataset, config$1);
			}
			return dataset;
		}
	};
}
//#endregion
//#region ../../packages/stage-ui/src/database/repos/characters.repo.ts
var charactersRepo = {
	async getAll() {
		return await storage.getItemRaw("local:characters") || [];
	},
	async saveAll(characters) {
		await storage.setItemRaw("local:characters", characters);
	},
	async upsert(character) {
		const all = await this.getAll();
		const index = all.findIndex((c) => c.id === character.id);
		if (index > -1) all[index] = character;
		else all.push(character);
		await this.saveAll(all);
	},
	async remove(id) {
		const all = await this.getAll();
		await this.saveAll(all.filter((c) => c.id !== id));
	}
};
//#endregion
//#region ../../packages/stage-ui/src/types/character.ts
var AvatarModelConfigSchema = /* @__PURE__ */ object({
	vrm: /* @__PURE__ */ optional(/* @__PURE__ */ object({ urls: /* @__PURE__ */ array(/* @__PURE__ */ string()) })),
	live2d: /* @__PURE__ */ optional(/* @__PURE__ */ object({ urls: /* @__PURE__ */ array(/* @__PURE__ */ string()) }))
});
var CharacterCapabilityConfigSchema = /* @__PURE__ */ object({
	apiKey: /* @__PURE__ */ string(),
	apiBaseUrl: /* @__PURE__ */ string(),
	llm: /* @__PURE__ */ optional(/* @__PURE__ */ object({
		temperature: /* @__PURE__ */ number(),
		model: /* @__PURE__ */ string()
	})),
	tts: /* @__PURE__ */ optional(/* @__PURE__ */ object({
		ssml: /* @__PURE__ */ string(),
		voiceId: /* @__PURE__ */ string(),
		speed: /* @__PURE__ */ number(),
		pitch: /* @__PURE__ */ number()
	})),
	vlm: /* @__PURE__ */ optional(/* @__PURE__ */ object({ image: /* @__PURE__ */ string() })),
	asr: /* @__PURE__ */ optional(/* @__PURE__ */ object({ audio: /* @__PURE__ */ string() }))
});
var CharacterCapabilityTypeSchema = /* @__PURE__ */ union([
	/* @__PURE__ */ literal("llm"),
	/* @__PURE__ */ literal("tts"),
	/* @__PURE__ */ literal("vlm"),
	/* @__PURE__ */ literal("asr")
]);
var AvatarModelTypeSchema = /* @__PURE__ */ union([/* @__PURE__ */ literal("vrm"), /* @__PURE__ */ literal("live2d")]);
var PromptTypeSchema = /* @__PURE__ */ union([
	/* @__PURE__ */ literal("system"),
	/* @__PURE__ */ literal("personality"),
	/* @__PURE__ */ literal("greetings")
]);
var DateSchema = /* @__PURE__ */ pipe(/* @__PURE__ */ union([/* @__PURE__ */ string(), /* @__PURE__ */ date()]), /* @__PURE__ */ transform((v) => new Date(v)));
var CharacterBaseSchema = /* @__PURE__ */ object({
	id: /* @__PURE__ */ string(),
	version: /* @__PURE__ */ string(),
	coverUrl: /* @__PURE__ */ string(),
	avatarUrl: /* @__PURE__ */ optional(/* @__PURE__ */ string()),
	characterAvatarUrl: /* @__PURE__ */ optional(/* @__PURE__ */ string()),
	coverBackgroundUrl: /* @__PURE__ */ optional(/* @__PURE__ */ string()),
	creatorRole: /* @__PURE__ */ optional(/* @__PURE__ */ string()),
	priceCredit: /* @__PURE__ */ string(),
	likesCount: /* @__PURE__ */ number(),
	bookmarksCount: /* @__PURE__ */ number(),
	interactionsCount: /* @__PURE__ */ number(),
	forksCount: /* @__PURE__ */ number(),
	creatorId: /* @__PURE__ */ string(),
	ownerId: /* @__PURE__ */ string(),
	characterId: /* @__PURE__ */ string(),
	createdAt: DateSchema,
	updatedAt: DateSchema,
	deletedAt: /* @__PURE__ */ optional(DateSchema)
});
var CharacterCapabilitySchema = /* @__PURE__ */ object({
	id: /* @__PURE__ */ string(),
	characterId: /* @__PURE__ */ string(),
	type: CharacterCapabilityTypeSchema,
	config: CharacterCapabilityConfigSchema
});
var AvatarModelSchema = /* @__PURE__ */ object({
	id: /* @__PURE__ */ string(),
	characterId: /* @__PURE__ */ string(),
	name: /* @__PURE__ */ string(),
	type: AvatarModelTypeSchema,
	description: /* @__PURE__ */ string(),
	config: AvatarModelConfigSchema,
	createdAt: DateSchema,
	updatedAt: DateSchema
});
var CharacterI18nSchema = /* @__PURE__ */ object({
	id: /* @__PURE__ */ string(),
	characterId: /* @__PURE__ */ string(),
	language: /* @__PURE__ */ string(),
	name: /* @__PURE__ */ string(),
	tagline: /* @__PURE__ */ optional(/* @__PURE__ */ string()),
	description: /* @__PURE__ */ string(),
	tags: /* @__PURE__ */ array(/* @__PURE__ */ string()),
	createdAt: DateSchema,
	updatedAt: DateSchema
});
var CharacterPromptSchema = /* @__PURE__ */ object({
	id: /* @__PURE__ */ string(),
	characterId: /* @__PURE__ */ string(),
	language: /* @__PURE__ */ string(),
	type: PromptTypeSchema,
	content: /* @__PURE__ */ string()
});
var CharacterWithRelationsSchema = /* @__PURE__ */ object({
	...CharacterBaseSchema.entries,
	capabilities: /* @__PURE__ */ optional(/* @__PURE__ */ array(CharacterCapabilitySchema)),
	avatarModels: /* @__PURE__ */ optional(/* @__PURE__ */ array(AvatarModelSchema)),
	i18n: /* @__PURE__ */ optional(/* @__PURE__ */ array(CharacterI18nSchema)),
	prompts: /* @__PURE__ */ optional(/* @__PURE__ */ array(CharacterPromptSchema)),
	likes: /* @__PURE__ */ optional(/* @__PURE__ */ array(/* @__PURE__ */ object({
		userId: /* @__PURE__ */ string(),
		characterId: /* @__PURE__ */ string()
	}))),
	bookmarks: /* @__PURE__ */ optional(/* @__PURE__ */ array(/* @__PURE__ */ object({
		userId: /* @__PURE__ */ string(),
		characterId: /* @__PURE__ */ string()
	})))
});
//#endregion
//#region ../../packages/stage-ui/src/stores/characters.ts
function buildLocalCharacter(userId, payload) {
	const id = payload.character.id ?? nanoid();
	const now = /* @__PURE__ */ new Date();
	return parse(CharacterWithRelationsSchema, {
		id,
		version: payload.character.version,
		coverUrl: payload.character.coverUrl,
		avatarUrl: void 0,
		characterAvatarUrl: void 0,
		coverBackgroundUrl: void 0,
		creatorRole: void 0,
		priceCredit: "0",
		likesCount: 0,
		bookmarksCount: 0,
		interactionsCount: 0,
		forksCount: 0,
		creatorId: userId,
		ownerId: userId,
		characterId: payload.character.characterId,
		createdAt: now,
		updatedAt: now,
		deletedAt: void 0,
		capabilities: payload.capabilities?.map((capability) => ({
			id: nanoid(),
			characterId: id,
			type: capability.type,
			config: capability.config
		})),
		avatarModels: payload.avatarModels?.map((model) => ({
			id: nanoid(),
			characterId: id,
			name: model.name,
			type: model.type,
			description: model.description,
			config: model.config,
			createdAt: now,
			updatedAt: now
		})),
		i18n: payload.i18n?.map((item) => ({
			id: nanoid(),
			characterId: id,
			language: item.language,
			name: item.name,
			description: item.description,
			tags: item.tags,
			createdAt: now,
			updatedAt: now
		})),
		prompts: payload.prompts?.map((prompt) => ({
			id: nanoid(),
			characterId: id,
			language: prompt.language,
			type: prompt.type,
			content: prompt.content
		})),
		likes: [],
		bookmarks: []
	});
}
var useCharacterStore = defineStore("characters", () => {
	const characters = ref(/* @__PURE__ */ new Map());
	const auth = useAuthStore();
	async function fetchList(all = false) {
		return useLocalFirstRequest({
			local: async () => {
				const cached = await charactersRepo.getAll();
				if (cached.length > 0) {
					characters.value.clear();
					for (const char of cached) characters.value.set(char.id, char);
				}
			},
			remote: async () => {
				const res = await client.api.v1.characters.$get({ query: { all: String(all) } });
				if (!res.ok) throw new Error("Failed to fetch characters");
				const data = await res.json();
				characters.value.clear();
				const parsedData = [];
				for (const char of data) {
					const parsed = parse(CharacterWithRelationsSchema, char);
					characters.value.set(char.id, parsed);
					parsedData.push(parsed);
				}
				await charactersRepo.saveAll(parsedData);
			}
		});
	}
	async function fetchById(id) {
		return useLocalFirstRequest({
			local: async () => {
				const cached = characters.value.get(id) ?? (await charactersRepo.getAll()).find((char) => char.id === id);
				if (cached) characters.value.set(cached.id, cached);
				return cached;
			},
			remote: async () => {
				const res = await client.api.v1.characters[":id"].$get({ param: { id } });
				if (!res.ok) throw new Error("Failed to fetch character");
				const character = parse(CharacterWithRelationsSchema, await res.json());
				characters.value.set(character.id, character);
				await charactersRepo.upsert(character);
				return character;
			}
		});
	}
	async function create(payload) {
		let localCharacter;
		return useLocalFirstRequest({
			local: async () => {
				localCharacter = buildLocalCharacter(auth.userId, payload);
				characters.value.set(localCharacter.id, localCharacter);
				await charactersRepo.upsert(localCharacter);
				return localCharacter;
			},
			remote: async () => {
				const res = await client.api.v1.characters.$post({ json: payload });
				if (!res.ok) throw new Error("Failed to create character");
				const character = parse(CharacterWithRelationsSchema, await res.json());
				characters.value.delete(localCharacter.id);
				characters.value.set(character.id, character);
				await charactersRepo.remove(localCharacter.id);
				await charactersRepo.upsert(character);
				return character;
			}
		});
	}
	async function update(id, payload) {
		return useLocalFirstRequest({
			local: async () => {
				const character = characters.value.get(id);
				if (!character) return;
				if (payload.version !== void 0) character.version = payload.version;
				if (payload.coverUrl !== void 0) character.coverUrl = payload.coverUrl;
				if (payload.characterId !== void 0) character.characterId = payload.characterId;
				character.updatedAt = /* @__PURE__ */ new Date();
				characters.value.set(character.id, character);
				await charactersRepo.upsert(character);
				return character;
			},
			remote: async () => {
				const res = await client.api.v1.characters[":id"].$patch({
					param: { id },
					json: payload
				});
				if (!res.ok) throw new Error("Failed to update character");
				const character = parse(CharacterWithRelationsSchema, await res.json());
				characters.value.set(character.id, character);
				await charactersRepo.upsert(character);
				return character;
			}
		});
	}
	async function remove(id) {
		return useLocalFirstRequest({
			local: async () => {
				characters.value.delete(id);
				await charactersRepo.remove(id);
			},
			remote: async () => {
				if (!(await client.api.v1.characters[":id"].$delete({ param: { id } })).ok) throw new Error("Failed to remove character");
			}
		});
	}
	async function like(id) {
		return useLocalFirstRequest({
			local: async () => {
				const character = characters.value.get(id);
				if (!character) return;
				const likes = character.likes ?? [];
				if (!likes.some((item) => item.userId === auth.userId)) {
					likes.push({
						userId: auth.userId,
						characterId: id
					});
					character.likes = likes;
					character.likesCount += 1;
					character.updatedAt = /* @__PURE__ */ new Date();
					characters.value.set(character.id, character);
					await charactersRepo.upsert(character);
				}
			},
			remote: async () => {
				const res = await client.api.v1.characters[":id"].like.$post({ param: { id } });
				if (!res.ok) throw new Error("Failed to like character");
				const character = parse(CharacterWithRelationsSchema, await res.json());
				characters.value.set(character.id, character);
				await charactersRepo.upsert(character);
			}
		});
	}
	async function bookmark(id) {
		return useLocalFirstRequest({
			local: async () => {
				const character = characters.value.get(id);
				if (!character) return;
				const bookmarks = character.bookmarks ?? [];
				if (!bookmarks.some((item) => item.userId === auth.userId)) {
					bookmarks.push({
						userId: auth.userId,
						characterId: id
					});
					character.bookmarks = bookmarks;
					character.bookmarksCount += 1;
					character.updatedAt = /* @__PURE__ */ new Date();
					characters.value.set(character.id, character);
					await charactersRepo.upsert(character);
				}
			},
			remote: async () => {
				const res = await client.api.v1.characters[":id"].bookmark.$post({ param: { id } });
				if (!res.ok) throw new Error("Failed to bookmark character");
				const character = parse(CharacterWithRelationsSchema, await res.json());
				characters.value.set(character.id, character);
				await charactersRepo.upsert(character);
			}
		});
	}
	function getCharacter(id) {
		return characters.value.get(id);
	}
	return {
		characters,
		fetchList,
		fetchById,
		create,
		update,
		remove,
		like,
		bookmark,
		getCharacter
	};
});
//#endregion
//#region ../../packages/stage-pages/src/pages/v2/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass(["min-h-screen w-full"]) };
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass(["mt-10 grid gap-6", "sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"]) };
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass(["relative overflow-hidden w-full h-70% rounded-2xl"]) };
var _hoisted_4 = ["src", "alt"];
var _hoisted_5 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"absolute inset-0 z-5",
		"w-full h-full",
		"bg-white"
	])
};
var _hoisted_6 = ["src", "alt"];
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass(["relative z-7 overflow-hidden h-30%"]) };
var _hoisted_8 = { class: "relative z-1 h-full" };
var _hoisted_9 = { class: "relative h-full flex flex-col justify-between gap-2 px-3 pb-3 pt-2" };
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass(["flex items-center justify-between gap-3"]) };
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass(["flex items-center gap-2"]) };
var _hoisted_12 = ["src", "alt"];
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass(["text-lg font-semibold line-clamp-1"]) };
var _hoisted_14 = {
	"aria-label": "Connect",
	class: /* @__PURE__ */ normalizeClass(["px-2 py-1 flex flex-row items-center gap-1"])
};
var _hoisted_15 = { class: "flex flex items-center gap-1" };
var _hoisted_16 = { class: /* @__PURE__ */ normalizeClass(["text-xs"]) };
var _hoisted_17 = { class: /* @__PURE__ */ normalizeClass(["flex-1 text-xs text-ellipsis text-neutral-500 line-clamp-3 max-h-[3rem] overflow-hidden"]) };
var _hoisted_18 = { class: /* @__PURE__ */ normalizeClass(["grid grid-cols-3 items-center"]) };
var _hoisted_19 = { class: /* @__PURE__ */ normalizeClass(["flex items-center justify-start"]) };
var _hoisted_20 = { class: /* @__PURE__ */ normalizeClass(["flex items-center justify-center"]) };
var _hoisted_21 = { class: /* @__PURE__ */ normalizeClass(["absolute left-0 top-0 z-0 w-full h-full"]) };
var _hoisted_22 = ["src", "alt"];
//#endregion
//#region ../../packages/stage-pages/src/pages/v2/index.vue
var v2_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const characterStore = useCharacterStore();
		const authStore = useAuthStore();
		const coverImage = new URL("" + new URL("relu-DA_NG9YQ.avif", import.meta.url).href, "" + import.meta.url).href;
		const characterAvatarImage = new URL("" + new URL("preview-BifEn9T1.png", import.meta.url).href, "" + import.meta.url).href;
		function formatCount(value) {
			const num = typeof value === "string" ? Number.parseInt(value) : value;
			if (Number.isNaN(num)) return "0";
			for (const unit of [
				{
					suffix: "Q",
					value: 0x38d7ea4c68000
				},
				{
					suffix: "T",
					value: 0xe8d4a51000
				},
				{
					suffix: "B",
					value: 1e9
				},
				{
					suffix: "M",
					value: 1e6
				},
				{
					suffix: "K",
					value: 1e3
				}
			]) if (num >= unit.value) {
				const scaled = num / unit.value;
				const digits = scaled >= 10 ? 0 : 1;
				return `${scaled.toFixed(digits)}${unit.suffix}`;
			}
			return num.toString();
		}
		onMounted(() => {
			characterStore.fetchList(true);
		});
		const characters = computed(() => Array.from(characterStore.characters.values()).map((char) => {
			const i18n = char.i18n?.[0] || {
				name: "Unknown",
				tagline: "",
				description: ""
			};
			return {
				id: char.id,
				name: i18n.name,
				tagline: i18n.tagline || i18n.description,
				avatarUrl: char.avatarUrl || "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=200&q=80",
				characterAvatarUrl: char.characterAvatarUrl || characterAvatarImage,
				coverUrl: char.coverUrl || coverImage,
				coverBackgroundUrl: char.coverBackgroundUrl,
				usedBy: char.interactionsCount,
				interactions: char.interactionsCount,
				likes: char.likesCount,
				bookmarks: char.bookmarksCount,
				forks: char.forksCount,
				liked: char.likes?.some((l) => l.userId === authStore.user?.id),
				bookmarked: char.bookmarks?.some((b) => b.userId === authStore.user?.id),
				priceCredit: char.priceCredit
			};
		}));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", null, [createBaseVNode("div", _hoisted_2, [(openBlock(true), createElementBlock(Fragment, null, renderList(characters.value, (character) => {
				return openBlock(), createElementBlock("article", {
					key: character.id,
					class: normalizeClass([
						"group relative rounded-3xl overflow-hidden",
						"shadow-sm",
						"[&_.character-card-buttons-more]:opacity-0 [&_.character-card-buttons-more]:hover:opacity-100",
						"aspect-[12/19]"
					])
				}, [
					createBaseVNode("div", _hoisted_3, [
						character.coverBackgroundUrl ? (openBlock(), createElementBlock("img", {
							key: 0,
							src: character.coverBackgroundUrl,
							alt: character.name,
							class: normalizeClass([
								"absolute inset-0 z-5",
								"w-full h-full",
								"object-cover"
							])
						}, null, 8, _hoisted_4)) : (openBlock(), createElementBlock("div", _hoisted_5)),
						createBaseVNode("img", {
							src: character.coverUrl,
							alt: character.name,
							class: normalizeClass([
								"absolute left-0 top-0 z-5",
								"h-full w-full",
								"object-cover",
								"transition duration-300 ease-in-out"
							])
						}, null, 8, _hoisted_6),
						_cache[0] || (_cache[0] = createBaseVNode("button", {
							type: "button",
							class: normalizeClass([
								"character-card-buttons-more",
								"absolute right-3 top-3 z-6",
								"h-7 w-7",
								"flex items-center justify-center",
								"rounded-lg backdrop-blur-sm",
								"text-white",
								"bg-neutral-900/30 hover:bg-neutral-900/45 active:bg-neutral-900/60",
								"dark:bg-neutral-950/50 hover:dark:bg-neutral-900/65 active:dark:bg-neutral-900/90",
								"transition duration-200 ease-in-out"
							]),
							"aria-label": "Options for character"
						}, [createBaseVNode("div", { class: normalizeClass(["i-solar-menu-dots-bold inline-block"]) })], -1))
					]),
					createBaseVNode("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, [createBaseVNode("div", _hoisted_9, [
						createBaseVNode("div", _hoisted_10, [createBaseVNode("div", _hoisted_11, [createBaseVNode("img", {
							src: character.characterAvatarUrl,
							alt: character.name,
							class: normalizeClass(["h-7 w-7 rounded-full object-cover"])
						}, null, 8, _hoisted_12), createBaseVNode("div", _hoisted_13, toDisplayString(character.name), 1)]), createBaseVNode("button", _hoisted_14, [createBaseVNode("div", _hoisted_15, [_cache[1] || (_cache[1] = createBaseVNode("div", { "i-tabler:coins": "" }, null, -1)), createBaseVNode("div", _hoisted_16, toDisplayString(formatCount(character.priceCredit)), 1)])])]),
						createBaseVNode("div", _hoisted_17, toDisplayString(character.tagline), 1),
						createBaseVNode("div", _hoisted_18, [
							createBaseVNode("div", _hoisted_19, [createVNode(unref(button_default), {
								variant: "ghost",
								size: "sm",
								"aria-label": "Bookmark",
								onClick: ($event) => unref(characterStore).bookmark(character.id)
							}, {
								default: withCtx(() => [createBaseVNode("div", { class: normalizeClass([
									character.bookmarked ? "i-solar-star-bold" : "i-solar-star-linear",
									"text-base inline-block",
									character.bookmarked ? "text-amber-300 dark:text-amber-500" : "text-neutral-400"
								]) }, null, 2), createBaseVNode("span", { class: normalizeClass(["text-xs", character.bookmarked ? "text-amber-500 dark:text-amber-300" : "text-neutral-500"]) }, toDisplayString(formatCount(character.bookmarks)), 3)]),
								_: 2
							}, 1032, ["onClick"])]),
							createBaseVNode("div", _hoisted_20, [createVNode(unref(button_default), {
								variant: "ghost",
								size: "sm",
								"aria-label": "Like",
								onClick: ($event) => unref(characterStore).like(character.id)
							}, {
								default: withCtx(() => [createBaseVNode("div", { class: normalizeClass([
									character.liked ? "i-solar-heart-bold" : "i-solar-heart-outline",
									"text-base inline-block",
									character.liked ? "text-rose-500 dark:text-rose-400" : "text-neutral-400"
								]) }, null, 2), createBaseVNode("span", { class: normalizeClass(["text-xs", character.liked ? "text-rose-500 dark:text-rose-400" : "text-neutral-500"]) }, toDisplayString(formatCount(character.likes)), 3)]),
								_: 2
							}, 1032, ["onClick"])]),
							_cache[2] || (_cache[2] = createBaseVNode("div", { class: normalizeClass(["flex items-center justify-end"]) }, [createBaseVNode("div", { class: normalizeClass([
								"flex flex-row items-center gap-1",
								"pl-1.5 pr-2 py-1 rounded-full",
								"bg-neutral-900/50"
							]) }, [createBaseVNode("div", { class: normalizeClass([
								"i-ph:plus-bold",
								"text-xs inline-block",
								"text-neutral-100 dark:text-neutral-900"
							]) }), createBaseVNode("span", { class: normalizeClass(["text-xs", "text-neutral-100 dark:text-neutral-900"]) }, " Chat ")])], -1))
						])
					])])]),
					createBaseVNode("div", _hoisted_21, [_cache[3] || (_cache[3] = createBaseVNode("div", { class: normalizeClass(["absolute inset-0 z-2 bg-white/70 backdrop-blur-lg w-full h-full"]) }, null, -1)), createBaseVNode("img", {
						src: character.coverUrl,
						alt: character.name,
						class: normalizeClass([
							"relative z-1",
							"h-full w-full",
							"object-contain",
							"transition duration-300 ease-in-out",
							"scale-300 group-hover:scale-350"
						])
					}, null, 8, _hoisted_22)])
				]);
			}), 128))])])]);
		};
	}
});
//#endregion
export { v2_default as default };
