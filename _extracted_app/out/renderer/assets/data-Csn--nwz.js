import { A as defineComponent, C as createCommentVNode, D as createTextVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, Tt as shallowRef, at as useTemplateRef, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { t as defineInvoke } from "./src-CTs6h4Ci-FQd70Q66.js";
import { d as isStageTamagotchi, t as isElectronWindow } from "./src-BZC-xhvt.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { i as double_check_button_default, s as button_default } from "./src-B9AWYGn3.js";
import { r as useSettingsAudioDevice, t as useSettings } from "./settings-CiQYUc5J.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { r as useDisplayModelsStore } from "./stage-model-lhrpAROA.js";
import { i as useConsciousnessStore, n as useSpeechStore, t as useAiriCardStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { a as useFactorioStore, i as useMinecraftStore, n as useTwitterStore, r as useDiscordStore, t as useOnboardingStore } from "./onboarding-C9uQ3dCK.js";
import { n as useHearingStore } from "./hearing-pzzGRxVu.js";
import { s as useChatSessionStore, t as useChatOrchestratorStore } from "./chat-DhRLZRIi.js";
import { t as createContext } from "./renderer-CTtQesM4.js";
import { r as electronAppOpenUserDataFolder } from "./eventa-BjVtX3qO.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { r as useModelStore } from "./src-DqY8Uw6a.js";
import { r as useLive2d } from "./src-mEK1UAhH.js";
import { t as useMcpStore } from "./mcp-Se7vb--h.js";
//#region ../../packages/stage-ui/src/composables/use-data-maintenance.ts
function useDataMaintenance() {
	const chatStore = useChatSessionStore();
	const chatOrchestrator = useChatOrchestratorStore();
	const displayModelsStore = useDisplayModelsStore();
	const providersStore = useProvidersStore();
	const settingsStore = useSettings();
	const audioSettingsStore = useSettingsAudioDevice();
	const live2dStore = useLive2d();
	const threeStore = useModelStore();
	const hearingStore = useHearingStore();
	const speechStore = useSpeechStore();
	const consciousnessStore = useConsciousnessStore();
	const twitterStore = useTwitterStore();
	const discordStore = useDiscordStore();
	const factorioStore = useFactorioStore();
	const minecraftStore = useMinecraftStore();
	const mcpStore = useMcpStore();
	const onboardingStore = useOnboardingStore();
	const airiCardStore = useAiriCardStore();
	async function deleteAllModels() {
		await displayModelsStore.resetDisplayModels();
		settingsStore.stageModelSelected = "preset-live2d-1";
		await settingsStore.updateStageModel();
	}
	async function resetProvidersSettings() {
		await providersStore.resetProviderSettings();
	}
	function resetModulesSettings() {
		hearingStore.resetState();
		speechStore.resetState();
		consciousnessStore.resetState();
		twitterStore.resetState();
		discordStore.resetState();
		factorioStore.resetState();
		minecraftStore.resetState();
	}
	function deleteAllChatSessions() {
		chatOrchestrator.cancelPendingSends();
		chatStore.resetAllSessions();
	}
	async function exportChatSessions() {
		const data = await chatStore.exportSessions();
		return new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
	}
	function isChatSessionsPayload(payload) {
		if (!payload || typeof payload !== "object") return false;
		return payload.format === "chat-sessions-index:v1";
	}
	async function importChatSessions(payload) {
		if (!isChatSessionsPayload(payload)) throw new Error("Invalid chat session export format");
		await chatStore.importSessions(payload);
	}
	async function resetSettingsState() {
		await settingsStore.resetState();
		audioSettingsStore.resetState();
		live2dStore.resetState();
		threeStore.resetModelStore();
		mcpStore.resetState();
		onboardingStore.resetSetupState();
		airiCardStore.resetState();
	}
	async function deleteAllData() {
		await deleteAllModels();
		await resetProvidersSettings();
		resetModulesSettings();
		deleteAllChatSessions();
		await resetSettingsState();
	}
	async function resetDesktopApplicationState() {
		if (!isStageTamagotchi()) return;
		await resetSettingsState();
		resetModulesSettings();
	}
	return {
		deleteAllModels,
		resetProvidersSettings,
		resetModulesSettings,
		deleteAllChatSessions,
		exportChatSessions,
		importChatSessions,
		deleteAllData,
		resetDesktopApplicationState
	};
}
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/data/status.ts
function createDataSettingsStatusHelpers(emit) {
	function emitStatus(message, tone = "success") {
		emit("status", {
			message,
			tone
		});
	}
	function handleActionError(error) {
		console.error(error);
		emitStatus(errorMessageFrom(error) ?? "Unknown error", "error");
	}
	return {
		emitStatus,
		handleActionError
	};
}
function createDataSettingsStatusState() {
	const statusMessage = shallowRef("");
	const statusTone = shallowRef("neutral");
	function handleStatus(payload) {
		statusMessage.value = payload.message;
		statusTone.value = payload.tone;
	}
	return {
		statusMessage,
		statusTone,
		handleStatus
	};
}
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/data/components/chats-section.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$5 = { class: /* @__PURE__ */ normalizeClass(["border-2 border-neutral-200/50 rounded-xl bg-white/70 p-4 shadow-sm", "dark:border-neutral-800/60 dark:bg-neutral-900/60"]) };
var _hoisted_2$4 = { class: /* @__PURE__ */ normalizeClass(["grid grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1fr)_auto]"]) };
var _hoisted_3$4 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1 md:max-w-[560px]"]) };
var _hoisted_4$4 = { class: /* @__PURE__ */ normalizeClass(["text-lg font-medium"]) };
var _hoisted_5$4 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-600 dark:text-neutral-400"]) };
var _hoisted_6$4 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col items-start gap-2 sm:items-end"]) };
var _hoisted_7$2 = { class: /* @__PURE__ */ normalizeClass(["flex flex-wrap gap-2"]) };
var _hoisted_8$2 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm text-red-500"])
};
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/data/components/chats-section.vue
var chats_section_default = /* @__PURE__ */ defineComponent({
	__name: "chats-section",
	emits: ["status"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { t } = useI18n();
		const importFileInput = useTemplateRef("importFileInput");
		const importError = shallowRef("");
		const { deleteAllChatSessions, exportChatSessions, importChatSessions } = useDataMaintenance();
		const { emitStatus, handleActionError } = createDataSettingsStatusHelpers(emit);
		function triggerImportPicker() {
			importFileInput.value?.click();
		}
		async function triggerExport() {
			try {
				const blob = await exportChatSessions();
				const url = URL.createObjectURL(blob);
				const anchor = document.createElement("a");
				anchor.href = url;
				anchor.download = `airi-chat-sessions-${(/* @__PURE__ */ new Date()).toISOString()}.json`;
				anchor.click();
				URL.revokeObjectURL(url);
				emitStatus(t("settings.pages.data.status.exported"));
			} catch (error) {
				handleActionError(error);
			}
		}
		function deleteChats() {
			try {
				deleteAllChatSessions();
				emitStatus(t("settings.pages.data.status.chats_deleted"));
			} catch (error) {
				handleActionError(error);
			}
		}
		async function handleImport(event) {
			const target = event.target;
			const file = target.files?.[0];
			if (!file) return;
			try {
				const raw = await file.text();
				await importChatSessions(JSON.parse(raw));
				importError.value = "";
				emitStatus(t("settings.pages.data.status.imported"));
			} catch (error) {
				importError.value = t("settings.pages.data.status.import_error");
				handleActionError(error);
			} finally {
				target.value = "";
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$5, [
				createBaseVNode("div", _hoisted_2$4, [createBaseVNode("div", _hoisted_3$4, [createBaseVNode("div", _hoisted_4$4, toDisplayString(unref(t)("settings.pages.data.sections.chats.title")), 1), createBaseVNode("p", _hoisted_5$4, toDisplayString(unref(t)("settings.pages.data.sections.chats.description")), 1)]), createBaseVNode("div", _hoisted_6$4, [createBaseVNode("div", _hoisted_7$2, [createVNode(unref(button_default), {
					variant: "secondary",
					onClick: triggerExport
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.sections.chats.export")), 1)]),
					_: 1
				}), createVNode(unref(button_default), {
					variant: "primary",
					onClick: triggerImportPicker
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.sections.chats.import")), 1)]),
					_: 1
				})]), createVNode(unref(double_check_button_default), {
					variant: "danger",
					onConfirm: deleteChats
				}, {
					confirm: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.confirmations.yes")), 1)]),
					cancel: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.card.cancel")), 1)]),
					default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.sections.chats.delete")) + " ", 1)]),
					_: 1
				})])]),
				createBaseVNode("input", {
					ref_key: "importFileInput",
					ref: importFileInput,
					type: "file",
					accept: "application/json",
					class: normalizeClass(["hidden"]),
					onChange: handleImport
				}, null, 544),
				importError.value ? (openBlock(), createElementBlock("p", _hoisted_8$2, toDisplayString(importError.value), 1)) : createCommentVNode("", true)
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/data/components/danger-section.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$4 = { class: /* @__PURE__ */ normalizeClass(["border-2 border-red-300/10 rounded-xl bg-red-50/80 p-4 shadow-sm", "dark:border-red-500/10 dark:bg-red-500/10"]) };
var _hoisted_2$3 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-3"]) };
var _hoisted_3$3 = { class: /* @__PURE__ */ normalizeClass(["text-lg text-red-600 font-semibold dark:text-red-300"]) };
var _hoisted_4$3 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-red-600/80 dark:text-red-200/80"]) };
var _hoisted_5$3 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-5"]) };
var _hoisted_6$3 = { class: /* @__PURE__ */ normalizeClass(["grid gap-5"]) };
var _hoisted_7$1 = { class: /* @__PURE__ */ normalizeClass(["grid grid-cols-1 items-start gap-2 md:grid-cols-[minmax(0,1fr)_auto]"]) };
var _hoisted_8$1 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1 md:max-w-[560px]"]) };
var _hoisted_9$1 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-red-700 font-medium dark:text-red-200"]) };
var _hoisted_10$1 = { class: /* @__PURE__ */ normalizeClass(["text-xs text-red-700/80 dark:text-red-200/80"]) };
var _hoisted_11$1 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col items-start gap-2"]) };
var _hoisted_12$1 = { class: /* @__PURE__ */ normalizeClass(["grid grid-cols-1 items-start gap-2 md:grid-cols-[minmax(0,1fr)_auto]"]) };
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1 md:max-w-[560px]"]) };
var _hoisted_14 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-red-700 font-medium dark:text-red-200"]) };
var _hoisted_15 = { class: /* @__PURE__ */ normalizeClass(["text-xs text-red-700/80 dark:text-red-200/80"]) };
var _hoisted_16 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col items-start gap-2"]) };
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/data/components/danger-section.vue
var danger_section_default = /* @__PURE__ */ defineComponent({
	__name: "danger-section",
	emits: ["status"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { t } = useI18n();
		const { deleteAllData, resetProvidersSettings } = useDataMaintenance();
		const { emitStatus, handleActionError } = createDataSettingsStatusHelpers(emit);
		async function resetProviders() {
			try {
				await resetProvidersSettings();
				emitStatus(t("settings.pages.data.status.providers_reset"));
			} catch (error) {
				handleActionError(error);
			}
		}
		async function deleteAll() {
			try {
				await deleteAllData();
				emitStatus(t("settings.pages.data.status.all_deleted"));
			} catch (error) {
				handleActionError(error);
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$4, [createBaseVNode("div", _hoisted_2$3, [createBaseVNode("div", null, [createBaseVNode("div", _hoisted_3$3, toDisplayString(unref(t)("settings.pages.data.sections.danger.title")), 1), createBaseVNode("p", _hoisted_4$3, toDisplayString(unref(t)("settings.pages.data.sections.danger.description")), 1)]), createBaseVNode("div", _hoisted_5$3, [createBaseVNode("div", _hoisted_6$3, [createBaseVNode("div", _hoisted_7$1, [createBaseVNode("div", _hoisted_8$1, [createBaseVNode("div", _hoisted_9$1, toDisplayString(unref(t)("settings.pages.data.sections.providers.title")), 1), createBaseVNode("p", _hoisted_10$1, toDisplayString(unref(t)("settings.pages.data.sections.providers.description")), 1)]), createBaseVNode("div", _hoisted_11$1, [createVNode(unref(double_check_button_default), {
				variant: "danger",
				onConfirm: resetProviders
			}, {
				confirm: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.confirmations.yes")), 1)]),
				cancel: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.card.cancel")), 1)]),
				default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.sections.providers.reset")) + " ", 1)]),
				_: 1
			})])]), createBaseVNode("div", _hoisted_12$1, [createBaseVNode("div", _hoisted_13, [createBaseVNode("div", _hoisted_14, toDisplayString(unref(t)("settings.pages.data.sections.all.title")), 1), createBaseVNode("p", _hoisted_15, toDisplayString(unref(t)("settings.pages.data.sections.all.description")), 1)]), createBaseVNode("div", _hoisted_16, [createVNode(unref(double_check_button_default), {
				variant: "danger",
				onConfirm: deleteAll
			}, {
				confirm: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.confirmations.yes")), 1)]),
				cancel: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.card.cancel")), 1)]),
				default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.sections.all.delete")) + " ", 1)]),
				_: 1
			})])])])])])]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/data/components/models-modules-section.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$3 = { class: /* @__PURE__ */ normalizeClass(["border-2 border-neutral-200/50 rounded-xl bg-white/70 p-4 shadow-sm", "dark:border-neutral-800/60 dark:bg-neutral-900/60"]) };
var _hoisted_2$2 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-3"]) };
var _hoisted_3$2 = { class: /* @__PURE__ */ normalizeClass(["grid grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1fr)_auto]"]) };
var _hoisted_4$2 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1 md:max-w-[560px]"]) };
var _hoisted_5$2 = { class: /* @__PURE__ */ normalizeClass(["text-lg font-medium"]) };
var _hoisted_6$2 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-600 dark:text-neutral-400"]) };
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col items-start gap-2"]) };
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass(["grid grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1fr)_auto]"]) };
var _hoisted_9 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1 md:max-w-[560px]"]) };
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass(["text-lg font-medium"]) };
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-600 dark:text-neutral-400"]) };
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col items-start gap-2"]) };
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/data/components/models-modules-section.vue
var models_modules_section_default = /* @__PURE__ */ defineComponent({
	__name: "models-modules-section",
	emits: ["status"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { t } = useI18n();
		const { deleteAllModels, resetModulesSettings } = useDataMaintenance();
		const { emitStatus, handleActionError } = createDataSettingsStatusHelpers(emit);
		async function deleteModels() {
			try {
				await deleteAllModels();
				emitStatus(t("settings.pages.data.status.models_deleted"));
			} catch (error) {
				handleActionError(error);
			}
		}
		function resetModules() {
			try {
				resetModulesSettings();
				emitStatus(t("settings.pages.data.status.modules_reset"));
			} catch (error) {
				handleActionError(error);
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$3, [createBaseVNode("div", _hoisted_2$2, [createBaseVNode("div", _hoisted_3$2, [createBaseVNode("div", _hoisted_4$2, [createBaseVNode("div", _hoisted_5$2, toDisplayString(unref(t)("settings.pages.data.sections.models.title")), 1), createBaseVNode("p", _hoisted_6$2, toDisplayString(unref(t)("settings.pages.data.sections.models.description")), 1)]), createBaseVNode("div", _hoisted_7, [createVNode(unref(double_check_button_default), {
				variant: "danger",
				onConfirm: deleteModels
			}, {
				confirm: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.confirmations.yes")), 1)]),
				cancel: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.card.cancel")), 1)]),
				default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.sections.models.delete")) + " ", 1)]),
				_: 1
			})])]), createBaseVNode("div", _hoisted_8, [createBaseVNode("div", _hoisted_9, [createBaseVNode("div", _hoisted_10, toDisplayString(unref(t)("settings.pages.data.sections.modules.title")), 1), createBaseVNode("p", _hoisted_11, toDisplayString(unref(t)("settings.pages.data.sections.modules.description")), 1)]), createBaseVNode("div", _hoisted_12, [createVNode(unref(double_check_button_default), {
				variant: "caution",
				onConfirm: resetModules
			}, {
				confirm: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.confirmations.yes")), 1)]),
				cancel: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.card.cancel")), 1)]),
				default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.sections.modules.reset")) + " ", 1)]),
				_: 1
			})])])])]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/data/components/status-banner.vue
var status_banner_default = /* @__PURE__ */ defineComponent({
	__name: "status-banner",
	props: {
		message: {},
		tone: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass([
				"rounded-xl border-2 px-4 py-3 text-sm shadow-sm",
				__props.tone === "success" && "border-emerald-300/80 bg-emerald-50/80 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-200",
				__props.tone === "error" && "border-red-300/80 bg-red-50/80 text-red-700 dark:border-red-500/50 dark:bg-red-500/10 dark:text-red-200",
				__props.tone === "neutral" && "border-neutral-200/70 bg-white/70 text-neutral-700 dark:border-neutral-700/70 dark:bg-neutral-900/60 dark:text-neutral-200"
			]) }, toDisplayString(__props.message), 3);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/data/components/desktop-folder-section.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = { class: /* @__PURE__ */ normalizeClass(["border-2 border-neutral-200/50 rounded-xl bg-white/70 p-4 shadow-sm", "dark:border-neutral-800/60 dark:bg-neutral-900/60"]) };
var _hoisted_2$1 = { class: /* @__PURE__ */ normalizeClass(["grid grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1fr)_auto]"]) };
var _hoisted_3$1 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1 md:max-w-[560px]"]) };
var _hoisted_4$1 = { class: /* @__PURE__ */ normalizeClass(["text-lg font-medium"]) };
var _hoisted_5$1 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-neutral-600 dark:text-neutral-400"]) };
var _hoisted_6$1 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col items-start gap-2"]) };
//#endregion
//#region src/renderer/pages/settings/data/components/desktop-folder-section.vue
var desktop_folder_section_default = /* @__PURE__ */ defineComponent({
	__name: "desktop-folder-section",
	emits: ["status"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { t } = useI18n();
		const { handleActionError } = createDataSettingsStatusHelpers(emit);
		async function triggerOpenDesktopUserDataFolder() {
			if (typeof window === "undefined" || !isElectronWindow(window)) return;
			try {
				const { context } = createContext(window.electron.ipcRenderer);
				await defineInvoke(context, electronAppOpenUserDataFolder)();
			} catch (error) {
				handleActionError(error);
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$2, [createBaseVNode("div", _hoisted_2$1, [createBaseVNode("div", _hoisted_3$1, [createBaseVNode("div", _hoisted_4$1, toDisplayString(unref(t)("settings.pages.data.sections.desktop-folder.title")), 1), createBaseVNode("p", _hoisted_5$1, toDisplayString(unref(t)("settings.pages.data.sections.desktop-folder.description")), 1)]), createBaseVNode("div", _hoisted_6$1, [createVNode(unref(button_default), {
				variant: "secondary",
				onClick: triggerOpenDesktopUserDataFolder
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.sections.desktop-folder.open")), 1)]),
				_: 1
			})])])]);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/data/components/desktop-reset-section.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = { class: /* @__PURE__ */ normalizeClass(["border-2 border-amber-300/10 rounded-xl bg-amber-50/80 p-4 shadow-sm", "dark:border-amber-500/10 dark:bg-amber-500/10"]) };
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass(["grid grid-cols-1 items-start gap-3 md:grid-cols-[minmax(0,1fr)_auto]"]) };
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1 md:max-w-[560px]"]) };
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass(["text-lg text-amber-700 font-medium dark:text-amber-200"]) };
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass(["text-sm text-amber-700/80 dark:text-amber-200/80"]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col items-start gap-2"]) };
//#endregion
//#region src/renderer/pages/settings/data/components/desktop-reset-section.vue
var desktop_reset_section_default = /* @__PURE__ */ defineComponent({
	__name: "desktop-reset-section",
	emits: ["status"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { t } = useI18n();
		const { resetDesktopApplicationState } = useDataMaintenance();
		const { emitStatus, handleActionError } = createDataSettingsStatusHelpers(emit);
		async function resetDesktopState() {
			try {
				await resetDesktopApplicationState();
				emitStatus(t("settings.pages.data.status.desktop_reset"));
			} catch (error) {
				handleActionError(error);
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$1, [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, toDisplayString(unref(t)("settings.pages.data.sections.desktop.title")), 1), createBaseVNode("p", _hoisted_5, toDisplayString(unref(t)("settings.pages.data.sections.desktop.description")), 1)]), createBaseVNode("div", _hoisted_6, [createVNode(unref(double_check_button_default), {
				variant: "caution",
				onConfirm: resetDesktopState
			}, {
				confirm: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.confirmations.yes")), 1)]),
				cancel: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.card.cancel")), 1)]),
				default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("settings.pages.data.sections.desktop.reset")) + " ", 1)]),
				_: 1
			})])])]);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/data/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-4 pb-4"]) };
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const { statusMessage, statusTone, handleStatus } = createDataSettingsStatusState();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				unref(statusMessage) ? (openBlock(), createBlock(status_banner_default, {
					key: 0,
					message: unref(statusMessage),
					tone: unref(statusTone)
				}, null, 8, ["message", "tone"])) : createCommentVNode("", true),
				createVNode(desktop_folder_section_default, { onStatus: unref(handleStatus) }, null, 8, ["onStatus"]),
				createVNode(chats_section_default, { onStatus: unref(handleStatus) }, null, 8, ["onStatus"]),
				createVNode(models_modules_section_default, { onStatus: unref(handleStatus) }, null, 8, ["onStatus"]),
				createVNode(desktop_reset_section_default, { onStatus: unref(handleStatus) }, null, 8, ["onStatus"]),
				createVNode(danger_section_default, { onStatus: unref(handleStatus) }, null, 8, ["onStatus"])
			]);
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/data/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var data_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { data_default as default };
