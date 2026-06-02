import { A as defineComponent, C as createCommentVNode, D as createTextVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, R as mergeModels, S as createBlock, St as ref, W as onMounted, Y as renderList, b as computed, dt as withDirectives, h as Fragment, jt as unref, q as openBlock, rt as useModel, u as vModelText, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { C as field_input_default, S as field_key_values_default, _ as field_select_default, ht as transition_vertical_default, k as checkbox_default, o as callout_default, s as button_default } from "./src-B9AWYGn3.js";
import { a as useElectronEventaInvoke } from "./dist-INtvO99j.js";
import { a as boolean, c as object, i as array, l as record, u as string } from "./schemas-DfwkrYzY.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { C as electronMcpOpenConfigFile, E as electronMcpWriteConfigText, T as electronMcpTestServer, w as electronMcpReadConfigText, x as electronMcpGetRuntimeStatus, y as electronMcpApplyAndRestart } from "./eventa-BjVtX3qO.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/settings/modules/components/McpConnectionTestPanel.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$3 = { flex: "~ col gap-1" };
var _hoisted_2$3 = { class: "text-sm font-semibold" };
var _hoisted_3$3 = { class: "text-xs text-neutral-500 dark:text-neutral-400" };
var _hoisted_4$3 = { class: "flex flex-wrap items-end gap-2" };
var _hoisted_5$2 = {
	key: 0,
	class: "break-all text-xs"
};
var _hoisted_6$2 = {
	key: 1,
	class: "flex flex-wrap gap-1 text-xs"
};
var PANEL$1 = "flex flex-col gap-3 rounded-xl border-2 border-solid border-neutral-100 bg-white p-4 md:p-5 dark:border-neutral-900 dark:bg-neutral-900/30";
//#endregion
//#region src/renderer/pages/settings/modules/components/McpConnectionTestPanel.vue
var McpConnectionTestPanel_default = /* @__PURE__ */ defineComponent({
	__name: "McpConnectionTestPanel",
	props: /* @__PURE__ */ mergeModels({
		options: {},
		result: {},
		running: { type: Boolean }
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels(["test"], ["update:modelValue"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const selectedRowId = useModel(__props, "modelValue");
		const { t } = useI18n();
		const tn = (key, params) => t(`settings.pages.modules.mcp-server.${key}`, params ?? {});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", { class: normalizeClass(PANEL$1) }, [
				createBaseVNode("div", _hoisted_1$3, [createBaseVNode("h3", _hoisted_2$3, toDisplayString(tn("test.title")), 1), createBaseVNode("p", _hoisted_3$3, toDisplayString(tn("test.description")), 1)]),
				createBaseVNode("div", _hoisted_4$3, [createVNode(unref(field_select_default), {
					modelValue: selectedRowId.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedRowId.value = $event),
					layout: "vertical",
					class: "min-w-60 flex-1",
					label: tn("test.pick-server-label"),
					options: props.options,
					placeholder: tn("test.no-servers"),
					disabled: !props.options.length
				}, null, 8, [
					"modelValue",
					"label",
					"options",
					"placeholder",
					"disabled"
				]), createVNode(unref(button_default), {
					variant: "secondary",
					size: "md",
					loading: props.running,
					disabled: props.running || !props.options.length,
					icon: "i-solar:plug-circle-bold-duotone",
					label: tn("actions.test"),
					onClick: _cache[1] || (_cache[1] = ($event) => emit("test"))
				}, null, 8, [
					"loading",
					"disabled",
					"label"
				])]),
				props.result ? (openBlock(), createBlock(unref(callout_default), {
					key: 0,
					theme: props.result.ok ? "lime" : "orange",
					label: props.result.ok ? tn("test.success", {
						count: props.result.tools?.length ?? 0,
						ms: props.result.durationMs
					}) : tn("test.failure", { ms: props.result.durationMs })
				}, {
					default: withCtx(() => [!props.result.ok && props.result.error ? (openBlock(), createElementBlock("div", _hoisted_5$2, toDisplayString(props.result.error), 1)) : createCommentVNode("", true), props.result.ok && props.result.tools?.length ? (openBlock(), createElementBlock("div", _hoisted_6$2, [(openBlock(true), createElementBlock(Fragment, null, renderList(props.result.tools, (name) => {
						return openBlock(), createElementBlock("span", {
							key: name,
							class: "rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono"
						}, toDisplayString(name), 1);
					}), 128))])) : createCommentVNode("", true)]),
					_: 1
				}, 8, ["theme", "label"])) : createCommentVNode("", true)
			]);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/modules/components/McpJsonEditor.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = { class: "flex flex-col gap-3 border-2 border-primary-200 rounded-xl border-solid bg-primary-50/40 p-4 dark:border-primary-900/60 dark:bg-primary-900/10 md:p-5" };
var _hoisted_2$2 = { class: "flex flex-wrap items-start justify-between gap-2" };
var _hoisted_3$2 = { flex: "~ col gap-1" };
var _hoisted_4$2 = { class: "text-sm font-semibold" };
var _hoisted_5$1 = { class: "text-xs text-neutral-500 dark:text-neutral-400" };
var _hoisted_6$1 = { class: "flex flex-wrap items-center gap-2" };
var _hoisted_7$1 = ["placeholder"];
var _hoisted_8$1 = { class: "flex flex-wrap items-center justify-end gap-2 pt-1" };
var JSON_TEXTAREA = "w-full rounded-lg border-2 border-solid border-primary-100 bg-white px-3 py-2 text-sm font-mono leading-relaxed shadow-sm outline-none transition-all duration-200 ease-in-out focus:border-primary-300 focus:bg-white dark:border-primary-900/60 dark:bg-neutral-950 dark:focus:border-primary-400/50 dark:focus:bg-neutral-900";
//#endregion
//#region src/renderer/pages/settings/modules/components/McpJsonEditor.vue
var McpJsonEditor_default = /* @__PURE__ */ defineComponent({
	__name: "McpJsonEditor",
	props: /* @__PURE__ */ mergeModels({ error: {} }, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels([
		"apply",
		"close",
		"format",
		"openConfig",
		"resetDraft"
	], ["update:modelValue"]),
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const draft = useModel(__props, "modelValue");
		const { t } = useI18n();
		const tn = (key) => t(`settings.pages.modules.mcp-server.${key}`);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1$2, [
				createBaseVNode("div", _hoisted_2$2, [createBaseVNode("div", _hoisted_3$2, [createBaseVNode("h3", _hoisted_4$2, toDisplayString(tn("json.title")), 1), createBaseVNode("p", _hoisted_5$1, toDisplayString(tn("json.description")), 1)]), createBaseVNode("div", _hoisted_6$1, [
					createVNode(unref(button_default), {
						variant: "ghost",
						size: "sm",
						icon: "i-solar:folder-open-bold-duotone",
						label: tn("actions.open-config"),
						onClick: _cache[0] || (_cache[0] = ($event) => emit("openConfig"))
					}, null, 8, ["label"]),
					createVNode(unref(button_default), {
						variant: "ghost",
						size: "sm",
						icon: "i-solar:restart-line-duotone",
						label: tn("actions.reset-draft"),
						onClick: _cache[1] || (_cache[1] = ($event) => emit("resetDraft"))
					}, null, 8, ["label"]),
					createVNode(unref(button_default), {
						variant: "ghost",
						size: "sm",
						icon: "i-solar:magic-stick-3-bold-duotone",
						label: tn("actions.format-json"),
						onClick: _cache[2] || (_cache[2] = ($event) => emit("format"))
					}, null, 8, ["label"])
				])]),
				withDirectives(createBaseVNode("textarea", {
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => draft.value = $event),
					rows: "18",
					spellcheck: "false",
					placeholder: tn("json.placeholder"),
					class: normalizeClass(JSON_TEXTAREA)
				}, null, 8, _hoisted_7$1), [[vModelText, draft.value]]),
				props.error ? (openBlock(), createBlock(unref(callout_default), {
					key: 0,
					theme: "orange",
					label: tn("error-title")
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(props.error), 1)]),
					_: 1
				}, 8, ["label"])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_8$1, [createVNode(unref(button_default), {
					variant: "secondary",
					size: "sm",
					label: tn("actions.cancel"),
					onClick: _cache[4] || (_cache[4] = ($event) => emit("close"))
				}, null, 8, ["label"]), createVNode(unref(button_default), {
					variant: "primary",
					size: "sm",
					icon: "i-solar:check-circle-bold-duotone",
					label: tn("actions.apply-json"),
					onClick: _cache[5] || (_cache[5] = ($event) => emit("apply"))
				}, null, 8, ["label"])])
			]);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/modules/components/McpServerForm.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = { flex: "~ col gap-4" };
var _hoisted_2$1 = { flex: "~ col gap-2" };
var _hoisted_3$1 = { class: "flex justify-end" };
var _hoisted_4$1 = { class: "flex justify-end border-t border-neutral-200/70 pt-2 dark:border-neutral-800" };
//#endregion
//#region src/renderer/pages/settings/modules/components/McpServerForm.vue
var McpServerForm_default = /* @__PURE__ */ defineComponent({
	__name: "McpServerForm",
	props: {
		"modelValue": { required: true },
		"modelModifiers": {}
	},
	emits: /* @__PURE__ */ mergeModels(["remove"], ["update:modelValue"]),
	setup(__props) {
		const model = useModel(__props, "modelValue");
		const { t } = useI18n();
		const tn = (k) => t(`settings.pages.modules.mcp-server.${k}`);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$1, [
				createVNode(unref(field_input_default), {
					modelValue: model.value.identifier,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => model.value.identifier = $event),
					label: tn("fields.identifier.label"),
					description: tn("fields.identifier.description"),
					placeholder: tn("fields.identifier.placeholder"),
					required: ""
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createVNode(unref(field_input_default), {
					modelValue: model.value.command,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => model.value.command = $event),
					label: tn("fields.command.label"),
					description: tn("fields.command.description"),
					placeholder: tn("fields.command.placeholder"),
					required: ""
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createVNode(unref(field_input_default), {
					modelValue: model.value.argsText,
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => model.value.argsText = $event),
					"single-line": false,
					label: tn("fields.args.label"),
					description: tn("fields.args.description"),
					placeholder: tn("fields.args.placeholder"),
					"input-class": "font-mono"
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createVNode(unref(field_input_default), {
					modelValue: model.value.cwd,
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => model.value.cwd = $event),
					label: tn("fields.cwd.label"),
					description: tn("fields.cwd.description"),
					placeholder: tn("fields.cwd.placeholder"),
					"input-class": "font-mono",
					required: false
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"placeholder"
				]),
				createBaseVNode("div", _hoisted_2$1, [createVNode(unref(field_key_values_default), {
					modelValue: model.value.envEntries,
					"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => model.value.envEntries = $event),
					label: tn("fields.env.label"),
					description: tn("fields.env.description"),
					"key-placeholder": tn("fields.env.key-placeholder"),
					"value-placeholder": tn("fields.env.value-placeholder"),
					required: false,
					onRemove: _cache[5] || (_cache[5] = (i) => model.value.envEntries.splice(i, 1))
				}, null, 8, [
					"modelValue",
					"label",
					"description",
					"key-placeholder",
					"value-placeholder"
				]), createBaseVNode("div", _hoisted_3$1, [createVNode(unref(button_default), {
					variant: "ghost",
					size: "sm",
					icon: "i-solar:add-circle-bold-duotone",
					label: tn("actions.add-env"),
					onClick: _cache[6] || (_cache[6] = ($event) => model.value.envEntries.push({
						key: "",
						value: ""
					}))
				}, null, 8, ["label"])])]),
				createBaseVNode("div", _hoisted_4$1, [createVNode(unref(button_default), {
					variant: "danger",
					size: "sm",
					icon: "i-solar:trash-bin-2-bold-duotone",
					label: tn("actions.remove"),
					onClick: _cache[7] || (_cache[7] = ($event) => _ctx.$emit("remove"))
				}, null, 8, ["label"])])
			]);
		};
	}
});
//#endregion
//#region src/shared/mcp-config.ts
function stringifyError(error) {
	if (error instanceof Error) return error.message;
	return String(error);
}
/**
* Shared runtime-safe schema for one MCP stdio server definition.
*
* Use when:
* - Validating `mcp.json` in the main process
* - Validating JSON drafts before the renderer loads them into the form
*
* Expects:
* - `command` is a non-empty string
* - Optional fields must already conform to the persisted wire format
*
* Returns:
* - A strict Zod schema matching the persisted MCP server shape
*/
var electronMcpStdioServerConfigSchema = object({
	command: string().min(1),
	args: array(string()).optional(),
	env: record(string(), string()).optional(),
	cwd: string().optional(),
	enabled: boolean().optional()
}).strict();
/**
* Shared runtime-safe schema for the persisted MCP config file.
*
* Use when:
* - Parsing `mcp.json` from disk
* - Parsing JSON drafts in the settings page
*
* Expects:
* - The root object contains only `mcpServers`
* - Each server entry matches {@link electronMcpStdioServerConfigSchema}
*
* Returns:
* - A strict Zod schema for the full MCP config file
*/
var electronMcpConfigSchema = object({ mcpServers: record(string(), electronMcpStdioServerConfigSchema) }).strict();
/**
* Formats schema validation issues into one user-facing error string.
*
* Before:
* - `[{ path: ['mcpServers', 'fs', 'command'], message: 'Too small...' }]`
*
* After:
* - `"mcpServers.fs.command: Too small..."`
*
* Use when:
* - Returning validation failures to the main process or renderer UI
*
* Expects:
* - Issues come from Zod validation of the MCP config schema
*
* Returns:
* - A semicolon-delimited message preserving issue paths
*/
function formatElectronMcpConfigIssues(issues) {
	return issues.map((issue) => `${issue.path.join(".") || "<root>"}: ${issue.message}`).join("; ");
}
/**
* Parses a plain object into a validated MCP config file.
*
* Use when:
* - JSON text has already been parsed
* - Main and renderer need one shared validation entrypoint
*
* Expects:
* - `value` is the result of `JSON.parse` or another plain object source
*
* Returns:
* - A validated `ElectronMcpStdioConfigFile`
*/
function parseElectronMcpConfig(value) {
	const validated = electronMcpConfigSchema.safeParse(value);
	if (!validated.success) throw new Error(formatElectronMcpConfigIssues(validated.error.issues));
	return validated.data;
}
/**
* Parses JSON text into a validated MCP config file.
*
* Use when:
* - Reading `mcp.json` from disk
* - Applying raw JSON drafts in the renderer
*
* Expects:
* - `text` contains JSON text for an MCP config file
*
* Returns:
* - A validated `ElectronMcpStdioConfigFile`
*/
function parseElectronMcpConfigText(text) {
	let parsed;
	try {
		parsed = JSON.parse(text);
	} catch (error) {
		throw new Error(`invalid JSON: ${stringifyError(error)}`);
	}
	return parseElectronMcpConfig(parsed);
}
//#endregion
//#region src/renderer/pages/settings/modules/mcp-config.ts
function makeRowId() {
	return `mcp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function splitArgsText(argsText) {
	return argsText.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
}
function envToObject(entries) {
	const out = {};
	for (const { key, value } of entries) {
		const normalizedKey = key.trim();
		if (normalizedKey) out[normalizedKey] = value;
	}
	return out;
}
/** Creates a blank MCP server row for new entries. */
function createServerForm() {
	return {
		rowId: makeRowId(),
		identifier: "",
		command: "",
		argsText: "",
		envEntries: [],
		cwd: "",
		enabled: true
	};
}
/** Resolves the persisted server identifier for a selected row. */
function findServerIdentifierByRowId(servers, rowId) {
	return servers.find((server) => server.rowId === rowId)?.identifier.trim() || void 0;
}
/** Converts one editable server row into persisted MCP server config. */
function buildServerConfig(server) {
	const config = { command: server.command.trim() };
	const args = splitArgsText(server.argsText);
	if (args.length) config.args = args;
	const env = envToObject(server.envEntries);
	if (Object.keys(env).length) config.env = env;
	if (server.cwd.trim()) config.cwd = server.cwd.trim();
	if (!server.enabled) config.enabled = false;
	return config;
}
/** Builds the persisted MCP config file from editable rows. */
function buildConfigFile(servers, translateMessage) {
	const config = { mcpServers: {} };
	const seenIdentifiers = /* @__PURE__ */ new Set();
	for (const [index, server] of servers.entries()) {
		const identifier = server.identifier.trim();
		if (!identifier) throw new Error(translateMessage("errors.empty-identifier", { index: index + 1 }));
		if (seenIdentifiers.has(identifier)) throw new Error(translateMessage("errors.duplicate-identifier", { name: identifier }));
		if (!server.command.trim()) throw new Error(translateMessage("errors.empty-command", { name: identifier }));
		seenIdentifiers.add(identifier);
		config.mcpServers[identifier] = buildServerConfig(server);
	}
	return config;
}
/** Builds the JSON editor draft while preserving the current draft when form validation fails. */
function syncJsonDraftFromServers(servers, previousDraft, translateMessage, formatError) {
	try {
		return {
			draft: `${JSON.stringify(buildConfigFile(servers, translateMessage), null, 2)}\n`,
			error: ""
		};
	} catch (error) {
		return {
			draft: previousDraft,
			error: formatError(error)
		};
	}
}
/** Loads editable rows from persisted MCP config. */
function loadServerForms(config, options = {}) {
	const servers = Object.entries(config.mcpServers ?? {}).map(([identifier, server]) => ({
		rowId: makeRowId(),
		identifier,
		command: server.command,
		argsText: (server.args ?? []).join("\n"),
		envEntries: Object.entries(server.env ?? {}).map(([key, value]) => ({
			key,
			value
		})),
		cwd: server.cwd ?? "",
		enabled: server.enabled !== false
	}));
	const selectedRowId = options.selectedIdentifier ? servers.find((server) => server.identifier === options.selectedIdentifier)?.rowId ?? servers[0]?.rowId ?? "" : servers[0]?.rowId ?? "";
	return {
		servers,
		savedIds: new Set(servers.map((server) => server.rowId)),
		selectedRowId
	};
}
/** Previews the command line assembled from one server row. */
function previewServerCommand(server) {
	return [server.command, ...splitArgsText(server.argsText)].join(" ");
}
//#endregion
//#region src/renderer/pages/settings/modules/mcp.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { flex: "~ col gap-4" };
var _hoisted_2 = { class: "text-sm text-neutral-500 dark:text-neutral-400" };
var _hoisted_3 = { class: "break-all text-xs text-neutral-500 dark:text-neutral-400" };
var _hoisted_4 = { class: "font-medium" };
var _hoisted_5 = { class: "flex justify-end" };
var _hoisted_6 = { flex: "~ col gap-1" };
var _hoisted_7 = { class: "flex items-center justify-between gap-2" };
var _hoisted_8 = { class: "text-sm font-semibold" };
var _hoisted_9 = { class: "rounded-full bg-neutral-200/60 px-2 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300" };
var _hoisted_10 = { class: "text-xs text-neutral-500 dark:text-neutral-400" };
var _hoisted_11 = {
	key: 0,
	class: "border-2 border-neutral-200 rounded-lg border-dashed p-6 text-center text-xs text-neutral-500 dark:border-neutral-800"
};
var _hoisted_12 = { class: "flex items-center gap-3" };
var _hoisted_13 = ["aria-label", "onClick"];
var _hoisted_14 = { class: "min-w-0 flex flex-1 flex-col gap-0.5" };
var _hoisted_15 = { class: "flex items-center gap-2" };
var _hoisted_16 = { class: "truncate text-sm font-medium" };
var _hoisted_17 = { class: "truncate text-xs text-neutral-500 font-mono dark:text-neutral-400" };
var _hoisted_18 = { class: "flex shrink-0 cursor-pointer items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300" };
var _hoisted_19 = {
	key: 0,
	class: "border-t border-neutral-200/70 pt-3 dark:border-neutral-800"
};
var _hoisted_20 = { flex: "~ col gap-1" };
var _hoisted_21 = { class: "text-sm font-semibold" };
var _hoisted_22 = { class: "text-xs text-neutral-500 dark:text-neutral-400" };
var _hoisted_23 = { class: "flex items-center justify-between gap-2" };
var _hoisted_24 = { class: "rounded-full bg-primary-500/15 px-2 py-0.5 text-[10px] text-primary-700 font-medium tracking-wide uppercase dark:text-primary-300" };
var _hoisted_25 = { class: "flex shrink-0 cursor-pointer items-center gap-2 text-xs text-neutral-600 dark:text-neutral-300" };
var _hoisted_26 = { class: "text-sm font-semibold" };
var _hoisted_27 = { flex: "~ col gap-2" };
var _hoisted_28 = { class: "flex items-center justify-between gap-2 text-sm font-medium" };
var _hoisted_29 = { class: "text-xs tracking-wide uppercase opacity-80" };
var _hoisted_30 = { class: "break-all text-xs font-mono opacity-80" };
var _hoisted_31 = {
	key: 0,
	class: "break-all text-xs"
};
var PANEL = "flex flex-col gap-3 rounded-xl border-2 border-solid border-neutral-100 bg-white p-4 md:p-5 dark:border-neutral-900 dark:bg-neutral-900/30";
var CARD_PRIMARY = "flex flex-col gap-3 rounded-xl border-2 border-solid border-primary-100 bg-primary-50/50 p-3 transition-all duration-200 ease-in-out hover:border-primary-500/30 md:p-4 dark:border-primary-900/60 dark:bg-primary-900/10 dark:hover:border-primary-400/30";
var CARD_MUTED = "flex flex-col gap-3 rounded-xl border-2 border-solid border-neutral-100 bg-neutral-50/60 p-3 transition-all duration-200 ease-in-out hover:border-primary-500/30 md:p-4 dark:border-neutral-900 dark:bg-neutral-900/30 dark:hover:border-primary-400/30";
var mcp_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "mcp",
	setup(__props) {
		const { t } = useI18n();
		const tn = (key, params) => t(`settings.pages.modules.mcp-server.${key}`, params ?? {});
		const invokeOpenConfigFile = useElectronEventaInvoke(electronMcpOpenConfigFile);
		const invokeApplyAndRestart = useElectronEventaInvoke(electronMcpApplyAndRestart);
		const invokeGetRuntimeStatus = useElectronEventaInvoke(electronMcpGetRuntimeStatus);
		const invokeReadConfigText = useElectronEventaInvoke(electronMcpReadConfigText);
		const invokeWriteConfigText = useElectronEventaInvoke(electronMcpWriteConfigText);
		const invokeTestServer = useElectronEventaInvoke(electronMcpTestServer);
		const servers = ref([]);
		const runtime = ref();
		const infoMessage = ref("");
		const errorMessage = ref("");
		const isBusy = ref(false);
		const jsonOpen = ref(false);
		const jsonDraft = ref("");
		const jsonError = ref("");
		const emptyConfigSignature = JSON.stringify({ mcpServers: {} });
		const savedSig = ref("");
		const savedIds = ref(/* @__PURE__ */ new Set());
		const expandedIds = ref(/* @__PURE__ */ new Set());
		const testRowId = ref("");
		const testRunning = ref(false);
		const testResult = ref();
		function buildConfig() {
			return buildConfigFile(servers.value, tn);
		}
		function applyLoadedConfig(config) {
			const loaded = loadServerForms(config, { selectedIdentifier: findServerIdentifierByRowId(servers.value, testRowId.value) });
			servers.value = loaded.servers;
			savedIds.value = loaded.savedIds;
			expandedIds.value = /* @__PURE__ */ new Set();
			testRowId.value = loaded.selectedRowId;
		}
		const savedServers = computed(() => servers.value.filter((s) => savedIds.value.has(s.rowId)));
		const pendingServers = computed(() => servers.value.filter((s) => !savedIds.value.has(s.rowId)));
		function isExpanded(id) {
			return expandedIds.value.has(id);
		}
		function toggleExpanded(id) {
			if (expandedIds.value.has(id)) expandedIds.value.delete(id);
			else expandedIds.value.add(id);
		}
		const isDirty = computed(() => {
			try {
				return JSON.stringify(buildConfig()) !== savedSig.value;
			} catch {
				return true;
			}
		});
		const restartActionLabel = computed(() => isDirty.value ? tn("actions.apply-and-restart") : tn("actions.restart"));
		const testOptions = computed(() => servers.value.map((s) => {
			const name = s.identifier.trim() || tn("test.untitled");
			return {
				label: s.enabled ? name : `${name} (${tn("test.disabled-suffix")})`,
				value: s.rowId
			};
		}));
		const configPath = computed(() => runtime.value?.path ?? "");
		function runtimeStateOf(name) {
			return runtime.value?.servers.find((s) => s.name === name)?.state;
		}
		const RUNTIME_BADGE = {
			running: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
			error: "bg-red-500/15 text-red-700 dark:text-red-300",
			stopped: "bg-neutral-400/20 text-neutral-600 dark:text-neutral-300"
		};
		function badgeClass(state) {
			return RUNTIME_BADGE[state ?? "stopped"];
		}
		function commandPreview(s) {
			return previewServerCommand(s);
		}
		async function refreshRuntime() {
			runtime.value = await invokeGetRuntimeStatus();
		}
		async function loadFromDisk() {
			const { text } = await invokeReadConfigText();
			try {
				const parsed = parseElectronMcpConfigText(text);
				applyLoadedConfig(parsed);
				savedSig.value = JSON.stringify(parsed);
				jsonOpen.value = false;
				jsonDraft.value = "";
				jsonError.value = "";
			} catch (e) {
				const message = errorMessageFrom(e) ?? "Unknown error";
				errorMessage.value = message;
				jsonDraft.value = text;
				jsonError.value = message;
				jsonOpen.value = true;
				servers.value = [];
				savedIds.value = /* @__PURE__ */ new Set();
				expandedIds.value = /* @__PURE__ */ new Set();
				savedSig.value = emptyConfigSignature;
				testRowId.value = "";
			}
		}
		function syncJsonDraft() {
			const result = syncJsonDraftFromServers(servers.value, jsonDraft.value, tn, (error) => errorMessageFrom(error) ?? "Unknown error");
			jsonDraft.value = result.draft;
			jsonError.value = result.error;
		}
		function toggleJsonPanel() {
			if (jsonOpen.value) {
				jsonOpen.value = false;
				jsonError.value = "";
			} else {
				syncJsonDraft();
				jsonOpen.value = true;
			}
		}
		function applyJsonDraft() {
			try {
				applyLoadedConfig(parseElectronMcpConfigText(jsonDraft.value));
				jsonError.value = "";
				jsonOpen.value = false;
				infoMessage.value = tn("messages.json-applied");
			} catch (e) {
				jsonError.value = errorMessageFrom(e) ?? "Unknown error";
			}
		}
		function formatJsonDraft() {
			try {
				jsonDraft.value = `${JSON.stringify(JSON.parse(jsonDraft.value), null, 2)}\n`;
				jsonError.value = "";
			} catch (e) {
				jsonError.value = errorMessageFrom(e) ?? "Unknown error";
			}
		}
		function addServer() {
			const server = createServerForm();
			servers.value.push(server);
			if (!testRowId.value) testRowId.value = server.rowId;
		}
		function removeServer(rowId) {
			const i = servers.value.findIndex((s) => s.rowId === rowId);
			if (i >= 0) servers.value.splice(i, 1);
			savedIds.value.delete(rowId);
			expandedIds.value.delete(rowId);
			if (testRowId.value === rowId) testRowId.value = servers.value[0]?.rowId ?? "";
		}
		async function saveAndRestart() {
			isBusy.value = true;
			errorMessage.value = "";
			infoMessage.value = "";
			try {
				const parsed = parseElectronMcpConfigText((await invokeWriteConfigText({ text: `${JSON.stringify(buildConfig(), null, 2)}\n` })).text);
				applyLoadedConfig(parsed);
				savedSig.value = JSON.stringify(parsed);
				const result = await invokeApplyAndRestart();
				await refreshRuntime();
				infoMessage.value = tn("messages.restarted", {
					started: result.started.length,
					failed: result.failed.length,
					skipped: result.skipped.length
				});
			} catch (e) {
				errorMessage.value = errorMessageFrom(e) ?? "Unknown error";
			} finally {
				isBusy.value = false;
			}
		}
		async function restartServers() {
			isBusy.value = true;
			errorMessage.value = "";
			infoMessage.value = "";
			try {
				const result = await invokeApplyAndRestart();
				await refreshRuntime();
				infoMessage.value = tn("messages.restarted", {
					started: result.started.length,
					failed: result.failed.length,
					skipped: result.skipped.length
				});
			} catch (e) {
				errorMessage.value = errorMessageFrom(e) ?? "Unknown error";
			} finally {
				isBusy.value = false;
			}
		}
		async function applyRestartAction() {
			if (isDirty.value) {
				await saveAndRestart();
				return;
			}
			await restartServers();
		}
		async function openConfigInSystem() {
			errorMessage.value = "";
			try {
				const { path } = await invokeOpenConfigFile();
				infoMessage.value = tn("messages.opened", { path });
			} catch (e) {
				errorMessage.value = errorMessageFrom(e) ?? "Unknown error";
			}
		}
		async function runConnectionTest() {
			const target = servers.value.find((s) => s.rowId === testRowId.value);
			if (!target) {
				testResult.value = {
					ok: false,
					error: tn("test.no-server-selected"),
					durationMs: 0
				};
				return;
			}
			if (!target.enabled) {
				testResult.value = {
					ok: false,
					error: tn("test.server-disabled", { name: target.identifier || "?" }),
					durationMs: 0
				};
				return;
			}
			if (!target.command.trim()) {
				testResult.value = {
					ok: false,
					error: tn("errors.empty-command", { name: target.identifier || "?" }),
					durationMs: 0
				};
				return;
			}
			testRunning.value = true;
			testResult.value = void 0;
			try {
				testResult.value = await invokeTestServer({
					name: target.identifier.trim() || "untitled",
					config: buildServerConfig(target)
				});
			} catch (e) {
				testResult.value = {
					ok: false,
					error: errorMessageFrom(e) ?? "Unknown error",
					durationMs: 0
				};
			} finally {
				testRunning.value = false;
			}
		}
		onMounted(async () => {
			const reasons = (await Promise.allSettled([refreshRuntime(), loadFromDisk()])).filter((r) => r.status === "rejected").map((r) => errorMessageFrom(r.reason) ?? "Unknown error");
			if (reasons.length) errorMessage.value = reasons.join("; ");
			if (!testRowId.value && servers.value[0]) testRowId.value = servers.value[0].rowId;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				errorMessage.value ? (openBlock(), createBlock(unref(callout_default), {
					key: 0,
					theme: "orange",
					label: tn("error-title")
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(errorMessage.value), 1)]),
					_: 1
				}, 8, ["label"])) : createCommentVNode("", true),
				infoMessage.value ? (openBlock(), createBlock(unref(callout_default), {
					key: 1,
					theme: "lime",
					label: tn("success-title")
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(infoMessage.value), 1)]),
					_: 1
				}, 8, ["label"])) : createCommentVNode("", true),
				createBaseVNode("section", { class: normalizeClass(PANEL) }, [
					createBaseVNode("p", _hoisted_2, toDisplayString(tn("description")), 1),
					createBaseVNode("div", _hoisted_3, [createBaseVNode("span", _hoisted_4, toDisplayString(tn("config-path")) + ":", 1), createTextVNode(" " + toDisplayString(configPath.value || "-"), 1)]),
					createBaseVNode("div", _hoisted_5, [createVNode(unref(button_default), {
						variant: "secondary",
						size: "sm",
						toggled: jsonOpen.value,
						icon: jsonOpen.value ? "i-solar:close-square-bold-duotone" : "i-solar:document-text-bold-duotone",
						label: jsonOpen.value ? tn("actions.close-json") : tn("actions.edit-json"),
						onClick: toggleJsonPanel
					}, null, 8, [
						"toggled",
						"icon",
						"label"
					])])
				]),
				createVNode(unref(transition_vertical_default), null, {
					default: withCtx(() => [jsonOpen.value ? (openBlock(), createBlock(McpJsonEditor_default, {
						key: 0,
						modelValue: jsonDraft.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => jsonDraft.value = $event),
						error: jsonError.value,
						onApply: applyJsonDraft,
						onClose: _cache[1] || (_cache[1] = ($event) => jsonOpen.value = false),
						onFormat: formatJsonDraft,
						onOpenConfig: openConfigInSystem,
						onResetDraft: syncJsonDraft
					}, null, 8, ["modelValue", "error"])) : createCommentVNode("", true)]),
					_: 1
				}),
				createBaseVNode("section", { class: normalizeClass(PANEL) }, [
					createBaseVNode("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, [createBaseVNode("h3", _hoisted_8, toDisplayString(tn("existing.title")), 1), createBaseVNode("span", _hoisted_9, toDisplayString(savedServers.value.length), 1)]), createBaseVNode("p", _hoisted_10, toDisplayString(tn("existing.description")), 1)]),
					!savedServers.value.length ? (openBlock(), createElementBlock("div", _hoisted_11, toDisplayString(tn("existing.empty")), 1)) : createCommentVNode("", true),
					(openBlock(true), createElementBlock(Fragment, null, renderList(savedServers.value, (server) => {
						return openBlock(), createElementBlock("article", {
							key: server.rowId,
							class: normalizeClass(server.enabled ? CARD_PRIMARY : CARD_MUTED)
						}, [createBaseVNode("div", _hoisted_12, [
							createBaseVNode("button", {
								type: "button",
								class: "flex items-center justify-center rounded-md p-1 text-neutral-500 transition-colors hover:bg-neutral-200/60 hover:text-neutral-800 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
								"aria-label": isExpanded(server.rowId) ? tn("actions.collapse") : tn("actions.expand"),
								onClick: ($event) => toggleExpanded(server.rowId)
							}, [createBaseVNode("span", { class: normalizeClass([isExpanded(server.rowId) ? "i-solar:alt-arrow-down-line-duotone" : "i-solar:alt-arrow-right-line-duotone", "block size-4"]) }, null, 2)], 8, _hoisted_13),
							createBaseVNode("div", _hoisted_14, [createBaseVNode("div", _hoisted_15, [createBaseVNode("span", _hoisted_16, toDisplayString(server.identifier || tn("test.untitled")), 1), createBaseVNode("span", { class: normalizeClass(["inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium tracking-wide uppercase", badgeClass(runtimeStateOf(server.identifier))]) }, [_cache[3] || (_cache[3] = createBaseVNode("span", { class: "size-1 rounded-full bg-current opacity-80" }, null, -1)), createTextVNode(" " + toDisplayString(runtimeStateOf(server.identifier) ?? tn("status.unknown")), 1)], 2)]), createBaseVNode("div", _hoisted_17, toDisplayString(commandPreview(server) || "-"), 1)]),
							createBaseVNode("label", _hoisted_18, [createBaseVNode("span", null, toDisplayString(tn("fields.enabled.label")), 1), createVNode(unref(checkbox_default), {
								modelValue: server.enabled,
								"onUpdate:modelValue": ($event) => server.enabled = $event
							}, null, 8, ["modelValue", "onUpdate:modelValue"])])
						]), createVNode(unref(transition_vertical_default), null, {
							default: withCtx(() => [isExpanded(server.rowId) ? (openBlock(), createElementBlock("div", _hoisted_19, [createVNode(McpServerForm_default, {
								"model-value": server,
								onRemove: ($event) => removeServer(server.rowId)
							}, null, 8, ["model-value", "onRemove"])])) : createCommentVNode("", true)]),
							_: 2
						}, 1024)], 2);
					}), 128))
				]),
				createBaseVNode("section", { class: normalizeClass(PANEL) }, [
					createBaseVNode("div", _hoisted_20, [createBaseVNode("h3", _hoisted_21, toDisplayString(tn("add.title")), 1), createBaseVNode("p", _hoisted_22, toDisplayString(tn("add.description")), 1)]),
					(openBlock(true), createElementBlock(Fragment, null, renderList(pendingServers.value, (server) => {
						return openBlock(), createElementBlock("article", {
							key: server.rowId,
							class: normalizeClass(CARD_PRIMARY)
						}, [createBaseVNode("div", _hoisted_23, [createBaseVNode("span", _hoisted_24, toDisplayString(tn("add.pending-badge")), 1), createBaseVNode("label", _hoisted_25, [createBaseVNode("span", null, toDisplayString(tn("fields.enabled.label")), 1), createVNode(unref(checkbox_default), {
							modelValue: server.enabled,
							"onUpdate:modelValue": ($event) => server.enabled = $event
						}, null, 8, ["modelValue", "onUpdate:modelValue"])])]), createVNode(McpServerForm_default, {
							"model-value": server,
							onRemove: ($event) => removeServer(server.rowId)
						}, null, 8, ["model-value", "onRemove"])]);
					}), 128)),
					createVNode(unref(button_default), {
						variant: "secondary-muted",
						size: "md",
						block: "",
						disabled: isBusy.value,
						icon: "i-solar:add-circle-bold-duotone",
						label: tn("actions.add-server"),
						onClick: addServer
					}, null, 8, ["disabled", "label"])
				]),
				createVNode(unref(button_default), {
					variant: "primary",
					size: "md",
					block: "",
					disabled: isBusy.value,
					loading: isBusy.value,
					icon: "i-solar:rocket-2-bold-duotone",
					label: restartActionLabel.value,
					onClick: applyRestartAction
				}, null, 8, [
					"disabled",
					"loading",
					"label"
				]),
				createVNode(McpConnectionTestPanel_default, {
					modelValue: testRowId.value,
					"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => testRowId.value = $event),
					options: testOptions.value,
					result: testResult.value,
					running: testRunning.value,
					onTest: runConnectionTest
				}, null, 8, [
					"modelValue",
					"options",
					"result",
					"running"
				]),
				runtime.value?.servers?.length ? (openBlock(), createElementBlock("section", {
					key: 2,
					class: normalizeClass(PANEL)
				}, [createBaseVNode("div", _hoisted_26, toDisplayString(tn("runtime-title")), 1), createBaseVNode("ul", _hoisted_27, [(openBlock(true), createElementBlock(Fragment, null, renderList(runtime.value.servers, (s) => {
					return openBlock(), createElementBlock("li", {
						key: s.name,
						class: normalizeClass(["flex flex-col gap-1 rounded-md px-3 py-2", badgeClass(s.state)])
					}, [
						createBaseVNode("div", _hoisted_28, [createBaseVNode("span", null, toDisplayString(s.name), 1), createBaseVNode("span", _hoisted_29, toDisplayString(s.state), 1)]),
						createBaseVNode("div", _hoisted_30, toDisplayString(s.command) + " " + toDisplayString(s.args.join(" ")), 1),
						s.lastError ? (openBlock(), createElementBlock("div", _hoisted_31, toDisplayString(s.lastError), 1)) : createCommentVNode("", true)
					], 2);
				}), 128))])])) : createCommentVNode("", true)
			]);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/modules/mcp.vue
if (typeof route_block_default === "function") route_block_default(mcp_vue_vue_type_script_setup_true_lang_default);
var mcp_default = mcp_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { mcp_default as default };
