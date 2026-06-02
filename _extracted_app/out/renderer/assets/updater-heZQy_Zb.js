import { A as defineComponent, C as createCommentVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, Y as renderList, b as computed, h as Fragment, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { r as progress_default, s as button_default } from "./src-B9AWYGn3.js";
import { r as useElectronAutoUpdater } from "./dist-INtvO99j.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/devtools/updater.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-4", "pb-8"]) };
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass(["flex flex-wrap gap-2"]) };
var _hoisted_3 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-2"])
};
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass(["flex items-center justify-between text-sm text-neutral-600 dark:text-neutral-300"]) };
var _hoisted_5 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"rounded-2xl border-2 p-4 text-sm whitespace-pre-wrap",
		"border-red-300/60 bg-red-50 text-red-700",
		"dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-100"
	])
};
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass(["rounded-2xl border-2 p-4", "border-neutral-200 bg-white/70 dark:border-neutral-700/60 dark:bg-neutral-950/40"]) };
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass(["grid gap-2 text-sm text-neutral-800 dark:text-neutral-100"]) };
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass(["text-neutral-500 dark:text-neutral-400"]) };
var _hoisted_9 = { class: /* @__PURE__ */ normalizeClass(["font-mono break-words"]) };
var updater_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "updater",
	setup(__props) {
		const { state: updateState, isBusy, checkForUpdates, downloadUpdate, quitAndInstall } = useElectronAutoUpdater();
		const diagnosticsEntries = computed(() => {
			const diagnostics = updateState.value.diagnostics;
			if (!diagnostics) return [];
			return [
				["status", updateState.value.status],
				["currentVersion", updateState.value.info?.version ?? "n/a"],
				["platform", diagnostics.platform],
				["arch", diagnostics.arch],
				["channel", diagnostics.channel],
				["feedUrl", diagnostics.feedUrl ?? "n/a"],
				["logFilePath", diagnostics.logFilePath],
				["executablePath", diagnostics.executablePath],
				["overrideActive", String(diagnostics.isOverrideActive)]
			];
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [
					createVNode(unref(button_default), {
						variant: "secondary",
						loading: unref(isBusy),
						icon: "i-solar:refresh-outline",
						label: "Check for updates",
						onClick: _cache[0] || (_cache[0] = ($event) => unref(checkForUpdates)())
					}, null, 8, ["loading"]),
					createVNode(unref(button_default), {
						variant: "secondary",
						disabled: unref(updateState).status !== "available",
						icon: "i-solar:download-minimalistic-outline",
						label: "Download update",
						onClick: _cache[1] || (_cache[1] = ($event) => unref(downloadUpdate)())
					}, null, 8, ["disabled"]),
					createVNode(unref(button_default), {
						variant: "secondary",
						disabled: unref(updateState).status !== "downloaded",
						icon: "i-solar:restart-bold-duotone",
						label: "Restart to install",
						onClick: _cache[2] || (_cache[2] = ($event) => unref(quitAndInstall)())
					}, null, 8, ["disabled"])
				]),
				unref(updateState).status === "downloading" ? (openBlock(), createElementBlock("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [_cache[3] || (_cache[3] = createBaseVNode("span", null, "Downloading update", -1)), createBaseVNode("span", null, toDisplayString(unref(updateState).progress?.percent.toFixed(1)) + "%", 1)]), createVNode(unref(progress_default), { progress: unref(updateState).progress?.percent ?? 0 }, null, 8, ["progress"])])) : createCommentVNode("", true),
				unref(updateState).status === "error" ? (openBlock(), createElementBlock("div", _hoisted_5, toDisplayString(unref(updateState).error?.message), 1)) : createCommentVNode("", true),
				createBaseVNode("section", _hoisted_6, [_cache[4] || (_cache[4] = createBaseVNode("div", { class: normalizeClass(["mb-3 text-sm text-neutral-600 dark:text-neutral-400"]) }, " Updater diagnostics ", -1)), createBaseVNode("div", _hoisted_7, [(openBlock(true), createElementBlock(Fragment, null, renderList(diagnosticsEntries.value, ([label, value]) => {
					return openBlock(), createElementBlock("div", {
						key: label,
						class: normalizeClass(["grid gap-1 md:grid-cols-[180px_minmax(0,1fr)]"])
					}, [createBaseVNode("div", _hoisted_8, toDisplayString(label), 1), createBaseVNode("div", _hoisted_9, toDisplayString(value), 1)]);
				}), 128))])])
			]);
		};
	}
});
//#endregion
//#region src/renderer/pages/devtools/updater.vue
if (typeof route_block_default === "function") route_block_default(updater_vue_vue_type_script_setup_true_lang_default);
var updater_default = updater_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { updater_default as default };
