import { A as defineComponent, C as createCommentVNode, D as createTextVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, St as ref, Y as renderList, _t as isRef, b as computed, h as Fragment, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { t as defineInvoke } from "./src-CTs6h4Ci-FQd70Q66.js";
import { d as isStageTamagotchi, g as artistryTestComfyUIConnection } from "./src-BZC-xhvt.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { C as field_input_default, s as button_default } from "./src-B9AWYGn3.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { n as useArtistryStore } from "./artistry-D_ZvS45w.js";
import { t as createContext } from "./renderer-CTtQesM4.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/artistry/comfyui.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "flex flex-col gap-6" };
var _hoisted_2 = { class: "rounded-xl bg-indigo-500/8 p-5 dark:bg-indigo-500/12" };
var _hoisted_3 = { class: "mb-3 flex items-center gap-3" };
var _hoisted_4 = { class: "text-xl text-neutral-800 font-semibold dark:text-neutral-100" };
var _hoisted_5 = { class: "text-sm text-neutral-500 dark:text-neutral-400" };
var _hoisted_6 = { class: "grid grid-cols-1 mt-4 gap-3 sm:grid-cols-3" };
var _hoisted_7 = { class: "rounded-lg bg-white/60 p-3 dark:bg-neutral-800/60" };
var _hoisted_8 = { class: "mb-1 text-xs text-neutral-400 font-medium dark:text-neutral-500" };
var _hoisted_9 = { class: "text-sm text-neutral-700 dark:text-neutral-300" };
var _hoisted_10 = { class: "rounded-lg bg-white/60 p-3 dark:bg-neutral-800/60" };
var _hoisted_11 = { class: "mb-1 text-xs text-neutral-400 font-medium dark:text-neutral-500" };
var _hoisted_12 = { class: "text-sm text-neutral-700 dark:text-neutral-300" };
var _hoisted_13 = { class: "rounded-lg bg-white/60 p-3 dark:bg-neutral-800/60" };
var _hoisted_14 = { class: "mb-1 text-xs text-neutral-400 font-medium dark:text-neutral-500" };
var _hoisted_15 = { class: "text-sm text-neutral-700 dark:text-neutral-300" };
var _hoisted_16 = { class: "flex flex-col gap-4" };
var _hoisted_17 = { class: "text-lg text-neutral-700 font-medium dark:text-neutral-300" };
var _hoisted_18 = { class: "flex items-end gap-3" };
var _hoisted_19 = { class: "flex-1" };
var _hoisted_20 = {
	key: 1,
	class: "flex flex-col gap-2 border-2 border-amber-500/20 rounded-xl bg-amber-500/10 p-4"
};
var _hoisted_21 = { class: "flex items-center gap-2 text-sm text-amber-600 font-bold dark:text-amber-400" };
var _hoisted_22 = { class: "text-xs text-neutral-600 leading-relaxed dark:text-neutral-400" };
var _hoisted_23 = { class: "break-all rounded bg-black/5 p-2 text-[10px] text-neutral-500 font-mono dark:bg-black/20 dark:text-neutral-400" };
var _hoisted_24 = { class: "flex flex-col gap-4" };
var _hoisted_25 = { class: "flex items-center justify-between" };
var _hoisted_26 = { class: "text-lg text-neutral-700 font-medium dark:text-neutral-300" };
var _hoisted_27 = {
	key: 0,
	class: "text-sm text-neutral-400 italic dark:text-neutral-500"
};
var _hoisted_28 = { class: "flex items-center gap-3" };
var _hoisted_29 = ["checked", "onChange"];
var _hoisted_30 = ["onClick"];
var _hoisted_31 = { class: "flex items-center gap-2 text-sm text-neutral-800 font-medium dark:text-neutral-200" };
var _hoisted_32 = {
	key: 0,
	class: "i-solar:alt-arrow-down-linear text-xs opacity-50"
};
var _hoisted_33 = {
	key: 1,
	class: "i-solar:alt-arrow-right-linear text-xs opacity-50"
};
var _hoisted_34 = { class: "text-xs text-neutral-400 dark:text-neutral-500" };
var _hoisted_35 = {
	key: 0,
	class: "mt-2 flex flex-col gap-5 border-t border-neutral-100 pb-2 pl-7 pt-4 dark:border-neutral-800"
};
var _hoisted_36 = { class: "flex flex-col gap-2" };
var _hoisted_37 = { class: "text-[10px] text-neutral-400 font-bold tracking-wider uppercase dark:text-neutral-500" };
var _hoisted_38 = { class: "flex flex-wrap gap-3" };
var _hoisted_39 = { class: "self-start rounded bg-neutral-100 px-1.5 py-0.5 text-[9px] text-neutral-500 font-mono dark:bg-neutral-800 dark:text-neutral-400" };
var _hoisted_40 = { class: "flex flex-wrap gap-1 pl-1" };
var _hoisted_41 = { class: "flex flex-col gap-3 border border-indigo-500/10 rounded-xl bg-neutral-900/5 p-4 dark:bg-indigo-500/5" };
var _hoisted_42 = { class: "flex items-center justify-between" };
var _hoisted_43 = { class: "flex items-center gap-2 text-xs text-indigo-600 font-bold dark:text-indigo-400" };
var _hoisted_44 = { class: "text-[11px] text-neutral-700 leading-relaxed font-mono dark:text-neutral-300" };
var _hoisted_45 = { class: "pl-4" };
var _hoisted_46 = { class: "text-amber-600" };
var _hoisted_47 = { class: "text-emerald-600 dark:text-emerald-400" };
var _hoisted_48 = { class: "text-emerald-600 dark:text-emerald-400" };
var _hoisted_49 = { class: "mt-1 flex items-center gap-2 pb-1 text-[10px] text-neutral-400 italic" };
var _hoisted_50 = {
	key: 1,
	class: "flex flex-col gap-4 border-2 border-indigo-300 rounded-xl border-dashed p-5 dark:border-indigo-700"
};
var _hoisted_51 = { class: "flex flex-col items-center gap-2" };
var _hoisted_52 = { class: "text-sm text-neutral-600 dark:text-neutral-400" };
var _hoisted_53 = {
	key: 0,
	class: "rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500"
};
var _hoisted_54 = {
	key: 1,
	class: "flex flex-col gap-3"
};
var _hoisted_55 = { class: "text-sm text-neutral-600 font-medium dark:text-neutral-400" };
var _hoisted_56 = { class: "max-h-80 flex flex-col gap-2 overflow-y-auto" };
var _hoisted_57 = { class: "mb-1 text-sm text-neutral-700 font-medium dark:text-neutral-300" };
var _hoisted_58 = { class: "ml-1 text-xs text-neutral-400" };
var _hoisted_59 = { class: "flex flex-col gap-1 pl-3" };
var _hoisted_60 = ["checked", "onChange"];
var _hoisted_61 = { class: "text-neutral-600 font-mono dark:text-neutral-400" };
var _hoisted_62 = { class: "truncate text-neutral-400 dark:text-neutral-500" };
var _hoisted_63 = { class: "mt-2 flex items-center justify-between" };
var _hoisted_64 = { class: "text-xs text-neutral-400" };
var comfyui_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "comfyui",
	setup(__props) {
		const artistryStore = useArtistryStore();
		const { t } = useI18n();
		const { comfyuiServerUrl, comfyuiSavedWorkflows, comfyuiActiveWorkflow } = storeToRefs(artistryStore);
		const expandedWorkflow = ref(null);
		function getElectronIpcRenderer() {
			return window.electron?.ipcRenderer;
		}
		const connectionStatus = ref("idle");
		const connectionInfo = ref("");
		const isCorsError = ref(false);
		async function testConnection() {
			connectionStatus.value = "testing";
			connectionInfo.value = "";
			isCorsError.value = false;
			try {
				if (isStageTamagotchi()) {
					const ipcRenderer = getElectronIpcRenderer();
					if (!ipcRenderer) throw new Error("Electron IPC is not available in this renderer context");
					const { context } = createContext(ipcRenderer);
					const result = await defineInvoke(context, artistryTestComfyUIConnection)({ url: comfyuiServerUrl.value });
					if (result.ok) {
						connectionInfo.value = result.info || t("settings.pages.providers.provider.comfyui.settings.connection.connected");
						connectionStatus.value = "connected";
					} else {
						connectionInfo.value = result.info || t("settings.pages.providers.provider.comfyui.settings.connection.failed");
						connectionStatus.value = "failed";
					}
				} else {
					const url = comfyuiServerUrl.value.replace(/\/+$/, "");
					const resp = await fetch(`${url}/system_stats`, { mode: "cors" });
					if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
					const gpus = (await resp.json()).devices?.map((d) => d.name).join(", ") || t("settings.pages.providers.provider.comfyui.settings.connection.unknown_gpu");
					connectionInfo.value = `${t("settings.pages.providers.provider.comfyui.settings.connection.connected")} — ${gpus}`;
					connectionStatus.value = "connected";
				}
			} catch (e) {
				const errorMessage = errorMessageFrom(e) ?? t("settings.pages.providers.provider.comfyui.settings.connection.unknown_error");
				connectionInfo.value = `${t("settings.pages.providers.provider.comfyui.settings.connection.error_prefix")}: ${errorMessage}`;
				connectionStatus.value = "failed";
				if (errorMessage.includes("fetch") || errorMessage.includes("CORS")) isCorsError.value = true;
			}
		}
		const showUploadSection = ref(false);
		const uploadError = ref("");
		const parsedWorkflow = ref(null);
		const pendingWorkflowName = ref("");
		const pendingWorkflowRaw = ref(null);
		const selectedFields = ref({});
		function handleFileUpload(event) {
			uploadError.value = "";
			parsedWorkflow.value = null;
			pendingWorkflowRaw.value = null;
			selectedFields.value = {};
			const file = event.target?.files?.[0];
			if (!file) return;
			const reader = new FileReader();
			reader.onload = (e) => {
				try {
					const json = JSON.parse(e.target?.result);
					pendingWorkflowRaw.value = json;
					pendingWorkflowName.value = file.name.replace(/.json$/, "");
					const nodes = [];
					for (const [nodeId, node] of Object.entries(json)) {
						const title = node._meta?.title || node.class_type || `Node ${nodeId}`;
						const type = node.class_type || "Unknown";
						const inputs = {};
						for (const [key, val] of Object.entries(node.inputs || {})) if (!Array.isArray(val)) inputs[key] = val;
						if (Object.keys(inputs).length > 0) {
							nodes.push({
								id: nodeId,
								title,
								type,
								inputs
							});
							selectedFields.value[title] = /* @__PURE__ */ new Set();
						}
					}
					parsedWorkflow.value = { nodes };
				} catch (err) {
					uploadError.value = `${t("settings.pages.providers.provider.comfyui.settings.upload.invalid_json")}: ${errorMessageFrom(err)}`;
				}
			};
			reader.readAsText(file);
		}
		function toggleField(nodeTitle, fieldName) {
			const set = selectedFields.value[nodeTitle];
			if (!set) return;
			if (set.has(fieldName)) set.delete(fieldName);
			else set.add(fieldName);
		}
		function isFieldSelected(nodeTitle, fieldName) {
			return selectedFields.value[nodeTitle]?.has(fieldName) ?? false;
		}
		const totalExposed = computed(() => {
			let count = 0;
			for (const set of Object.values(selectedFields.value)) count += set.size;
			return count;
		});
		function saveWorkflow() {
			if (!pendingWorkflowRaw.value || !pendingWorkflowName.value.trim()) return;
			const exposedFields = {};
			for (const [title, fields] of Object.entries(selectedFields.value)) {
				const arr = Array.from(fields);
				if (arr.length > 0) exposedFields[title] = arr;
			}
			const id = pendingWorkflowName.value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
			const template = {
				id,
				name: pendingWorkflowName.value.trim(),
				workflow: pendingWorkflowRaw.value,
				exposedFields
			};
			const existing = comfyuiSavedWorkflows.value.findIndex((w) => w.id === id);
			if (existing >= 0) comfyuiSavedWorkflows.value[existing] = template;
			else comfyuiSavedWorkflows.value = [...comfyuiSavedWorkflows.value, template];
			if (!comfyuiActiveWorkflow.value) comfyuiActiveWorkflow.value = id;
			showUploadSection.value = false;
			parsedWorkflow.value = null;
			pendingWorkflowRaw.value = null;
			selectedFields.value = {};
			pendingWorkflowName.value = "";
		}
		function removeWorkflow(id) {
			comfyuiSavedWorkflows.value = comfyuiSavedWorkflows.value.filter((w) => w.id !== id);
			if (comfyuiActiveWorkflow.value === id) comfyuiActiveWorkflow.value = comfyuiSavedWorkflows.value[0]?.id || "";
		}
		function formatValue(val) {
			if (typeof val === "string") return val.length > 40 ? `"${val.slice(0, 37)}..."` : `"${val}"`;
			if (typeof val === "number") return String(val);
			if (typeof val === "boolean") return String(val);
			return JSON.stringify(val);
		}
		function generateExampleJson(wf) {
			const example = { template: wf.id };
			for (const [nodeTitle, fields] of Object.entries(wf.exposedFields)) {
				example[nodeTitle] = {};
				for (const field of fields) {
					const nodeId = Object.keys(wf.workflow).find((id) => (wf.workflow[id]._meta?.title || wf.workflow[id].class_type) === nodeTitle);
					const val = nodeId ? wf.workflow[nodeId].inputs[field] : "...";
					example[nodeTitle][field] = val;
				}
			}
			return JSON.stringify(example, null, 2);
		}
		function copyToClipboard(text) {
			navigator.clipboard.writeText(text);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [_cache[3] || (_cache[3] = createBaseVNode("div", { class: "i-solar:gallery-bold-duotone text-3xl text-indigo-500" }, null, -1)), createBaseVNode("div", null, [createBaseVNode("h2", _hoisted_4, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.heading")), 1), createBaseVNode("p", _hoisted_5, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.description")), 1)])]), createBaseVNode("div", _hoisted_6, [
					createBaseVNode("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.info.what_you_need.label")), 1), createBaseVNode("div", _hoisted_9, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.info.what_you_need.value")), 1)]),
					createBaseVNode("div", _hoisted_10, [createBaseVNode("div", _hoisted_11, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.info.how_to_export.label")), 1), createBaseVNode("div", _hoisted_12, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.info.how_to_export.value")), 1)]),
					createBaseVNode("div", _hoisted_13, [createBaseVNode("div", _hoisted_14, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.info.scope_boundary.label")), 1), createBaseVNode("div", _hoisted_15, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.info.scope_boundary.value")), 1)])
				])]),
				createBaseVNode("div", _hoisted_16, [
					createBaseVNode("h3", _hoisted_17, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.connection.title")), 1),
					createBaseVNode("div", _hoisted_18, [createBaseVNode("div", _hoisted_19, [createVNode(unref(field_input_default), {
						modelValue: unref(comfyuiServerUrl),
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(comfyuiServerUrl) ? comfyuiServerUrl.value = $event : null),
						label: unref(t)("settings.pages.providers.provider.comfyui.settings.connection.server_url.label"),
						description: unref(t)("settings.pages.providers.provider.comfyui.settings.connection.server_url.description"),
						placeholder: unref(t)("settings.pages.providers.provider.comfyui.settings.connection.server_url.placeholder")
					}, null, 8, [
						"modelValue",
						"label",
						"description",
						"placeholder"
					])]), createVNode(unref(button_default), {
						class: "mb-0.5",
						variant: "primary",
						size: "md",
						icon: connectionStatus.value === "testing" ? void 0 : "i-solar:plug-circle-bold-duotone",
						loading: connectionStatus.value === "testing",
						disabled: connectionStatus.value === "testing",
						onClick: testConnection
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(connectionStatus.value === "testing" ? unref(t)("settings.pages.providers.provider.comfyui.settings.connection.testing") : unref(t)("settings.pages.providers.provider.comfyui.settings.connection.test")), 1)]),
						_: 1
					}, 8, [
						"icon",
						"loading",
						"disabled"
					])]),
					connectionInfo.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: normalizeClass(["rounded-lg px-3 py-2 text-sm", {
							"bg-green-500/10 text-green-600 dark:text-green-400": connectionStatus.value === "connected",
							"bg-red-500/10 text-red-600 dark:text-red-400": connectionStatus.value === "failed"
						}])
					}, toDisplayString(connectionInfo.value), 3)) : createCommentVNode("", true),
					isCorsError.value ? (openBlock(), createElementBlock("div", _hoisted_20, [
						createBaseVNode("div", _hoisted_21, [_cache[4] || (_cache[4] = createBaseVNode("div", { "i-solar:shield-warning-bold-duotone": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.cors.title")), 1)]),
						createBaseVNode("p", _hoisted_22, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.cors.description")), 1),
						createBaseVNode("div", _hoisted_23, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.cors.command")), 1)
					])) : createCommentVNode("", true)
				]),
				createBaseVNode("div", _hoisted_24, [
					createBaseVNode("div", _hoisted_25, [createBaseVNode("h3", _hoisted_26, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.workflows.title")), 1), createVNode(unref(button_default), {
						variant: "secondary",
						size: "sm",
						onClick: _cache[1] || (_cache[1] = ($event) => showUploadSection.value = !showUploadSection.value)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(showUploadSection.value ? unref(t)("settings.pages.providers.provider.comfyui.settings.workflows.cancel_upload") : unref(t)("settings.pages.providers.provider.comfyui.settings.workflows.upload")), 1)]),
						_: 1
					})]),
					unref(comfyuiSavedWorkflows).length === 0 && !showUploadSection.value ? (openBlock(), createElementBlock("div", _hoisted_27, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.workflows.empty")), 1)) : createCommentVNode("", true),
					(openBlock(true), createElementBlock(Fragment, null, renderList(unref(comfyuiSavedWorkflows), (wf) => {
						return openBlock(), createElementBlock("div", {
							key: wf.id,
							class: "flex flex-col gap-2 border border-neutral-200 rounded-lg p-3 dark:border-neutral-700"
						}, [createBaseVNode("div", _hoisted_28, [
							createBaseVNode("input", {
								type: "radio",
								checked: unref(comfyuiActiveWorkflow) === wf.id,
								name: "active-workflow",
								class: "accent-indigo-500",
								onChange: ($event) => comfyuiActiveWorkflow.value = wf.id
							}, null, 40, _hoisted_29),
							createBaseVNode("div", {
								class: "flex-1 cursor-pointer",
								onClick: ($event) => expandedWorkflow.value = expandedWorkflow.value === wf.id ? null : wf.id
							}, [createBaseVNode("div", _hoisted_31, [createTextVNode(toDisplayString(wf.name) + " ", 1), expandedWorkflow.value === wf.id ? (openBlock(), createElementBlock("div", _hoisted_32)) : (openBlock(), createElementBlock("div", _hoisted_33))]), createBaseVNode("div", _hoisted_34, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.workflows.summary", {
								nodes: Object.keys(wf.workflow).length,
								fields: Object.values(wf.exposedFields).reduce((n, arr) => n + arr.length, 0)
							})), 1)], 8, _hoisted_30),
							createVNode(unref(button_default), {
								variant: "ghost",
								size: "sm",
								class: "!text-red-400 hover:!text-red-500",
								onClick: ($event) => removeWorkflow(wf.id)
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.workflows.remove")), 1)]),
								_: 1
							}, 8, ["onClick"])
						]), expandedWorkflow.value === wf.id ? (openBlock(), createElementBlock("div", _hoisted_35, [createBaseVNode("div", _hoisted_36, [createBaseVNode("div", _hoisted_37, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.workflows.exposed_parameters")), 1), createBaseVNode("div", _hoisted_38, [(openBlock(true), createElementBlock(Fragment, null, renderList(wf.exposedFields, (fields, nodeTitle) => {
							return openBlock(), createElementBlock("div", {
								key: nodeTitle,
								class: "flex flex-col gap-1.5"
							}, [createBaseVNode("div", _hoisted_39, toDisplayString(nodeTitle), 1), createBaseVNode("div", _hoisted_40, [(openBlock(true), createElementBlock(Fragment, null, renderList(fields, (f) => {
								return openBlock(), createElementBlock("div", {
									key: f,
									class: "group relative flex items-center gap-1.5 text-[10px] text-indigo-600 font-medium dark:text-indigo-400"
								}, [_cache[5] || (_cache[5] = createBaseVNode("div", { class: "size-1 rounded-full bg-indigo-400" }, null, -1)), createTextVNode(" " + toDisplayString(f), 1)]);
							}), 128))])]);
						}), 128))])]), createBaseVNode("div", _hoisted_41, [
							createBaseVNode("div", _hoisted_42, [createBaseVNode("div", _hoisted_43, [_cache[6] || (_cache[6] = createBaseVNode("div", { "i-solar:code-bold-duotone": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.workflows.config_snippet")), 1)]), createVNode(unref(button_default), {
								variant: "secondary",
								size: "sm",
								onClick: ($event) => copyToClipboard(generateExampleJson(wf))
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.workflows.copy_json")), 1)]),
								_: 1
							}, 8, ["onClick"])]),
							createBaseVNode("div", _hoisted_44, [
								_cache[14] || (_cache[14] = createBaseVNode("div", { class: "flex gap-2" }, [createBaseVNode("span", { class: "text-indigo-500 dark:text-indigo-400" }, "{")], -1)),
								createBaseVNode("div", _hoisted_45, [
									_cache[7] || (_cache[7] = createBaseVNode("span", { class: "text-emerald-600 dark:text-emerald-400" }, "\"template\"", -1)),
									_cache[8] || (_cache[8] = createTextVNode(": ", -1)),
									createBaseVNode("span", _hoisted_46, "\"" + toDisplayString(wf.id) + "\"", 1),
									_cache[9] || (_cache[9] = createTextVNode(", ", -1))
								]),
								(openBlock(true), createElementBlock(Fragment, null, renderList(wf.exposedFields, (fields, nodeTitle, index) => {
									return openBlock(), createElementBlock("div", {
										key: nodeTitle,
										class: "pl-4"
									}, [
										createBaseVNode("span", _hoisted_47, "\"" + toDisplayString(nodeTitle) + "\"", 1),
										_cache[12] || (_cache[12] = createTextVNode(": { ", -1)),
										(openBlock(true), createElementBlock(Fragment, null, renderList(fields, (f, fIndex) => {
											return openBlock(), createElementBlock("div", {
												key: f,
												class: "pl-4"
											}, [
												createBaseVNode("span", _hoisted_48, "\"" + toDisplayString(f) + "\"", 1),
												_cache[10] || (_cache[10] = createTextVNode(": ", -1)),
												_cache[11] || (_cache[11] = createBaseVNode("span", { class: "text-blue-500" }, "\"...\"", -1)),
												createTextVNode(toDisplayString(fIndex < fields.length - 1 ? "," : ""), 1)
											]);
										}), 128)),
										_cache[13] || (_cache[13] = createTextVNode(" }", -1)),
										createBaseVNode("span", null, toDisplayString(index < Object.keys(wf.exposedFields).length - 1 ? "," : ""), 1)
									]);
								}), 128)),
								_cache[15] || (_cache[15] = createBaseVNode("div", { class: "flex gap-2" }, [createBaseVNode("span", { class: "text-indigo-500 dark:text-indigo-400" }, "}")], -1))
							]),
							createBaseVNode("div", _hoisted_49, [_cache[16] || (_cache[16] = createBaseVNode("div", { "i-solar:info-circle-linear": "" }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.workflows.paste_hint")), 1)])
						])])) : createCommentVNode("", true)]);
					}), 128)),
					showUploadSection.value ? (openBlock(), createElementBlock("div", _hoisted_50, [
						createBaseVNode("div", _hoisted_51, [
							_cache[17] || (_cache[17] = createBaseVNode("div", { class: "text-3xl text-indigo-400" }, " 📋 ", -1)),
							createBaseVNode("div", _hoisted_52, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.upload.prompt")), 1),
							createBaseVNode("input", {
								type: "file",
								accept: ".json",
								class: "text-sm",
								onChange: handleFileUpload
							}, null, 32)
						]),
						uploadError.value ? (openBlock(), createElementBlock("div", _hoisted_53, toDisplayString(uploadError.value), 1)) : createCommentVNode("", true),
						parsedWorkflow.value ? (openBlock(), createElementBlock("div", _hoisted_54, [
							createVNode(unref(field_input_default), {
								modelValue: pendingWorkflowName.value,
								"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => pendingWorkflowName.value = $event),
								label: unref(t)("settings.pages.providers.provider.comfyui.settings.upload.workflow_name.label"),
								description: unref(t)("settings.pages.providers.provider.comfyui.settings.upload.workflow_name.description"),
								placeholder: unref(t)("settings.pages.providers.provider.comfyui.settings.upload.workflow_name.placeholder")
							}, null, 8, [
								"modelValue",
								"label",
								"description",
								"placeholder"
							]),
							createBaseVNode("div", _hoisted_55, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.upload.select_fields")), 1),
							createBaseVNode("div", _hoisted_56, [(openBlock(true), createElementBlock(Fragment, null, renderList(parsedWorkflow.value.nodes, (node) => {
								return openBlock(), createElementBlock("div", {
									key: node.id,
									class: "border border-neutral-200 rounded-lg p-3 dark:border-neutral-700"
								}, [createBaseVNode("div", _hoisted_57, [createTextVNode(toDisplayString(node.title) + " ", 1), createBaseVNode("span", _hoisted_58, "(" + toDisplayString(node.type) + ")", 1)]), createBaseVNode("div", _hoisted_59, [(openBlock(true), createElementBlock(Fragment, null, renderList(node.inputs, (val, field) => {
									return openBlock(), createElementBlock("label", {
										key: String(field),
										class: "flex cursor-pointer items-center gap-2 rounded px-1 py-0.5 text-xs hover:bg-neutral-50 dark:hover:bg-neutral-800"
									}, [
										createBaseVNode("input", {
											type: "checkbox",
											class: "accent-indigo-500",
											checked: isFieldSelected(node.title, String(field)),
											onChange: ($event) => toggleField(node.title, String(field))
										}, null, 40, _hoisted_60),
										createBaseVNode("span", _hoisted_61, toDisplayString(field), 1),
										createBaseVNode("span", _hoisted_62, "= " + toDisplayString(formatValue(val)), 1)
									]);
								}), 128))])]);
							}), 128))]),
							createBaseVNode("div", _hoisted_63, [createBaseVNode("span", _hoisted_64, toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.upload.fields_exposed", { count: totalExposed.value })), 1), createVNode(unref(button_default), {
								variant: "primary",
								size: "sm",
								disabled: !pendingWorkflowName.value.trim() || totalExposed.value === 0,
								onClick: saveWorkflow
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.providers.provider.comfyui.settings.upload.save")), 1)]),
								_: 1
							}, 8, ["disabled"])])
						])) : createCommentVNode("", true)
					])) : createCommentVNode("", true)
				])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/artistry/comfyui.vue
if (typeof route_block_default === "function") route_block_default(comfyui_vue_vue_type_script_setup_true_lang_default);
var comfyui_default = comfyui_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { comfyui_default as default };
