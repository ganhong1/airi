import { A as defineComponent, C as createCommentVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, St as ref, W as onMounted, Y as renderList, b as computed, h as Fragment, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { o as section_default } from "./widgets-3W1yaz7i.js";
import { T as input_default, o as callout_default, s as button_default } from "./src-B9AWYGn3.js";
import "./components-BbB614h0.js";
import { t as usePluginHostInspectorStore } from "./plugin-host-debug-BI02U1Sw.js";
import { n as toast } from "./lib-CLzknZsE.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/devtools/plugin-host.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass([
	"h-full",
	"flex",
	"flex-col",
	"gap-4",
	"overflow-y-auto",
	"p-4"
]) };
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"gap-2",
	"sm:grid-cols-2",
	"xl:grid-cols-6"
]) };
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-neutral-100",
	"p-3",
	"dark:bg-neutral-900/70"
]) };
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass(["text-2xl", "font-semibold"]) };
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-neutral-100",
	"p-3",
	"dark:bg-neutral-900/70"
]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass(["text-2xl", "font-semibold"]) };
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-neutral-100",
	"p-3",
	"dark:bg-neutral-900/70"
]) };
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass(["text-2xl", "font-semibold"]) };
var _hoisted_9 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-neutral-100",
	"p-3",
	"dark:bg-neutral-900/70"
]) };
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass(["text-2xl", "font-semibold"]) };
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-neutral-100",
	"p-3",
	"dark:bg-neutral-900/70"
]) };
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass(["text-2xl", "font-semibold"]) };
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"gap-2"
]) };
var _hoisted_14 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"gap-2"
]) };
var _hoisted_15 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"rounded-xl",
		"border",
		"border-dashed",
		"border-neutral-400/50",
		"p-4",
		"text-sm",
		"opacity-70"
	])
};
var _hoisted_16 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["grid", "gap-3"])
};
var _hoisted_17 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"justify-between",
	"gap-2"
]) };
var _hoisted_18 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"gap-2"
]) };
var _hoisted_19 = { class: /* @__PURE__ */ normalizeClass(["font-semibold"]) };
var _hoisted_20 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"gap-2"
]) };
var _hoisted_21 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"text-xs",
	"opacity-70",
	"font-mono",
	"break-all"
]) };
var _hoisted_22 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"text-xs",
	"opacity-70"
]) };
var _hoisted_23 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"mt-2",
		"flex",
		"items-center",
		"gap-2",
		"text-sm"
	])
};
var _hoisted_24 = { class: /* @__PURE__ */ normalizeClass(["opacity-70", "font-mono"]) };
var _hoisted_25 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "opacity-80"]) };
var _hoisted_26 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"gap-2"
]) };
var _hoisted_27 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "opacity-80"]) };
var _hoisted_28 = { class: /* @__PURE__ */ normalizeClass(["grid", "gap-2"]) };
var _hoisted_29 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between",
	"gap-2"
]) };
var _hoisted_30 = { class: /* @__PURE__ */ normalizeClass(["font-semibold"]) };
var _hoisted_31 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm", "opacity-70"])
};
var _hoisted_32 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["grid", "gap-2"])
};
var _hoisted_33 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"justify-between",
	"gap-2"
]) };
var _hoisted_34 = { class: /* @__PURE__ */ normalizeClass([
	"font-mono",
	"text-xs",
	"sm:text-sm"
]) };
var _hoisted_35 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"text-xs",
	"opacity-70"
]) };
var _hoisted_36 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"overflow-auto",
	"rounded-lg",
	"bg-neutral-100",
	"p-2",
	"text-xs",
	"dark:bg-neutral-900/70"
]) };
var _hoisted_37 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm", "opacity-70"])
};
var _hoisted_38 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["grid", "gap-2"])
};
var _hoisted_39 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-wrap",
	"items-center",
	"justify-between",
	"gap-2"
]) };
var _hoisted_40 = { class: /* @__PURE__ */ normalizeClass([
	"font-mono",
	"text-xs",
	"sm:text-sm"
]) };
var _hoisted_41 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"text-xs",
	"opacity-70"
]) };
var _hoisted_42 = { class: /* @__PURE__ */ normalizeClass([
	"mt-2",
	"overflow-auto",
	"rounded-lg",
	"bg-neutral-100",
	"p-2",
	"text-xs",
	"dark:bg-neutral-900/70"
]) };
var plugin_host_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "plugin-host",
	setup(__props) {
		const store = usePluginHostInspectorStore();
		const filter = ref("");
		const selectedPluginName = ref("");
		const discoveredPlugins = computed(() => {
			const query = filter.value.trim().toLowerCase();
			const plugins = store.discoveredPlugins.slice().sort((left, right) => left.name.localeCompare(right.name));
			if (!query) return plugins;
			return plugins.filter((plugin) => plugin.name.toLowerCase().includes(query) || plugin.path.toLowerCase().includes(query));
		});
		const enabledPlugins = computed(() => {
			return discoveredPlugins.value.filter((plugin) => plugin.enabled);
		});
		const loadedPlugins = computed(() => {
			return discoveredPlugins.value.filter((plugin) => plugin.loaded);
		});
		const sessionByPluginName = computed(() => {
			const map = /* @__PURE__ */ new Map();
			for (const session of store.sessions) map.set(session.manifestName, session);
			return map;
		});
		const readyCapabilitiesCount = computed(() => {
			return store.capabilities.filter((capability) => capability.state === "ready").length;
		});
		function chipClasses(theme) {
			if (theme === "emerald") return [
				"bg-emerald-100",
				"text-emerald-700",
				"dark:bg-emerald-900/50",
				"dark:text-emerald-300",
				"border-emerald-300",
				"dark:border-emerald-700"
			];
			if (theme === "amber") return [
				"bg-amber-100",
				"text-amber-700",
				"dark:bg-amber-900/50",
				"dark:text-amber-300",
				"border-amber-300",
				"dark:border-amber-700"
			];
			return [
				"bg-neutral-100",
				"text-neutral-700",
				"dark:bg-neutral-800",
				"dark:text-neutral-300",
				"border-neutral-300",
				"dark:border-neutral-700"
			];
		}
		function phaseChipTheme(phase) {
			if (phase === "ready") return "emerald";
			if (phase === "failed") return "amber";
			if (phase === "loading" || phase === "authenticating" || phase === "preparing") return "amber";
			return "neutral";
		}
		async function refresh() {
			try {
				await store.refreshAll();
			} catch (error) {
				toast.error(error instanceof Error ? error.message : "Failed to refresh plugin host debug state.");
			}
		}
		async function loadEnabled() {
			try {
				await store.loadEnabled();
			} catch (error) {
				toast.error(error instanceof Error ? error.message : "Failed to load enabled plugins.");
			}
		}
		async function setAutoReload(plugin, enabled) {
			try {
				await store.setAutoReload({
					name: plugin.name,
					enabled
				});
			} catch (error) {
				toast.error(error instanceof Error ? error.message : `Failed to update auto-reload state for ${plugin.name}.`);
			}
		}
		async function setEnabled(plugin, enabled) {
			try {
				await store.setEnabled({
					name: plugin.name,
					enabled,
					path: plugin.path
				});
			} catch (error) {
				toast.error(error instanceof Error ? error.message : `Failed to update enabled state for ${plugin.name}.`);
			}
		}
		async function loadPlugin(plugin) {
			try {
				await store.load({ name: plugin.name });
			} catch (error) {
				toast.error(error instanceof Error ? error.message : `Failed to load plugin ${plugin.name}.`);
			}
		}
		async function unloadPlugin(plugin) {
			try {
				await store.unload({ name: plugin.name });
			} catch (error) {
				toast.error(error instanceof Error ? error.message : `Failed to unload plugin ${plugin.name}.`);
			}
		}
		async function loadSelectedPlugin() {
			const name = selectedPluginName.value.trim();
			if (!name) {
				toast.error("Enter a plugin name to load.");
				return;
			}
			try {
				await store.load({ name });
			} catch (error) {
				toast.error(error instanceof Error ? error.message : `Failed to load plugin ${name}.`);
			}
		}
		onMounted(async () => {
			await refresh();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				!unref(store).isAvailable ? (openBlock(), createBlock(unref(callout_default), {
					key: 0,
					theme: "orange",
					label: "Plugin host debug is unavailable in this runtime.",
					description: "Open this page from Stage Tamagotchi renderer to use Electron plugin host controls."
				})) : createCommentVNode("", true),
				unref(store).error ? (openBlock(), createBlock(unref(callout_default), {
					key: 1,
					theme: "orange",
					label: "Last Error",
					description: unref(store).error
				}, null, 8, ["description"])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_2, [
					createBaseVNode("div", _hoisted_3, [_cache[2] || (_cache[2] = createBaseVNode("div", { class: normalizeClass([
						"text-xs",
						"uppercase",
						"opacity-70"
					]) }, " Discovered ", -1)), createBaseVNode("div", _hoisted_4, toDisplayString(unref(store).discoveredPlugins.length), 1)]),
					createBaseVNode("div", _hoisted_5, [_cache[3] || (_cache[3] = createBaseVNode("div", { class: normalizeClass([
						"text-xs",
						"uppercase",
						"opacity-70"
					]) }, " Enabled ", -1)), createBaseVNode("div", _hoisted_6, toDisplayString(unref(store).enabledPlugins.length), 1)]),
					createBaseVNode("div", _hoisted_7, [_cache[4] || (_cache[4] = createBaseVNode("div", { class: normalizeClass([
						"text-xs",
						"uppercase",
						"opacity-70"
					]) }, " Loaded ", -1)), createBaseVNode("div", _hoisted_8, toDisplayString(unref(store).loadedPlugins.length), 1)]),
					createBaseVNode("div", _hoisted_9, [_cache[5] || (_cache[5] = createBaseVNode("div", { class: normalizeClass([
						"text-xs",
						"uppercase",
						"opacity-70"
					]) }, " Capabilities ", -1)), createBaseVNode("div", _hoisted_10, toDisplayString(readyCapabilitiesCount.value) + " / " + toDisplayString(unref(store).capabilities.length), 1)]),
					createBaseVNode("div", _hoisted_11, [_cache[6] || (_cache[6] = createBaseVNode("div", { class: normalizeClass([
						"text-xs",
						"uppercase",
						"opacity-70"
					]) }, " Kits ", -1)), createBaseVNode("div", _hoisted_12, toDisplayString(unref(store).kits.length), 1)])
				]),
				createBaseVNode("div", _hoisted_13, [
					createVNode(unref(input_default), {
						modelValue: filter.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => filter.value = $event),
						placeholder: "Filter discovered plugins...",
						class: "max-w-[440px] min-w-[280px]"
					}, null, 8, ["modelValue"]),
					createVNode(unref(button_default), {
						label: "Refresh",
						icon: "i-solar:refresh-bold-duotone",
						size: "sm",
						loading: unref(store).loading,
						onClick: refresh
					}, null, 8, ["loading"]),
					createVNode(unref(button_default), {
						label: "Load Enabled",
						icon: "i-solar:play-bold-duotone",
						size: "sm",
						loading: unref(store).loading,
						onClick: loadEnabled
					}, null, 8, ["loading"])
				]),
				createBaseVNode("div", _hoisted_14, [createVNode(unref(input_default), {
					modelValue: selectedPluginName.value,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => selectedPluginName.value = $event),
					placeholder: "Load discovered plugin by exact name...",
					class: "max-w-[520px] min-w-[320px]"
				}, null, 8, ["modelValue"]), createVNode(unref(button_default), {
					label: "Load Plugin",
					icon: "i-solar:download-minimalistic-bold-duotone",
					size: "sm",
					disabled: !selectedPluginName.value.trim(),
					loading: unref(store).loading,
					onClick: loadSelectedPlugin
				}, null, 8, ["disabled", "loading"])]),
				createVNode(unref(section_default), {
					title: "Discovered Plugins",
					icon: "i-solar:list-check-bold-duotone",
					"inner-class": "gap-3"
				}, {
					default: withCtx(() => [discoveredPlugins.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_15, " No discovered plugin manifests found. ")) : (openBlock(), createElementBlock("div", _hoisted_16, [(openBlock(true), createElementBlock(Fragment, null, renderList(discoveredPlugins.value, (plugin) => {
						return openBlock(), createElementBlock("div", {
							key: plugin.path,
							class: normalizeClass([
								"rounded-xl",
								"border",
								"border-neutral-300",
								"bg-white/70",
								"p-3",
								"dark:border-neutral-800",
								"dark:bg-neutral-950/60"
							])
						}, [
							createBaseVNode("div", _hoisted_17, [createBaseVNode("div", _hoisted_18, [
								createBaseVNode("div", _hoisted_19, toDisplayString(plugin.name), 1),
								createBaseVNode("span", { class: normalizeClass([
									"rounded-full",
									"border",
									"px-2",
									"py-0.5",
									"text-xs",
									...chipClasses(plugin.enabled ? "emerald" : "neutral")
								]) }, toDisplayString(plugin.enabled ? "enabled" : "disabled"), 3),
								createBaseVNode("span", { class: normalizeClass([
									"rounded-full",
									"border",
									"px-2",
									"py-0.5",
									"text-xs",
									...chipClasses(plugin.autoReload ? "amber" : "neutral")
								]) }, toDisplayString(plugin.autoReload ? "auto reload on" : "auto reload off"), 3),
								createBaseVNode("span", { class: normalizeClass([
									"rounded-full",
									"border",
									"px-2",
									"py-0.5",
									"text-xs",
									...chipClasses(plugin.loaded ? "emerald" : "neutral")
								]) }, toDisplayString(plugin.loaded ? "loaded" : "not loaded"), 3),
								plugin.isNew ? (openBlock(), createElementBlock("span", {
									key: 0,
									class: normalizeClass([
										"rounded-full",
										"border",
										"px-2",
										"py-0.5",
										"text-xs",
										...chipClasses("amber")
									])
								}, " new ", 2)) : createCommentVNode("", true)
							]), createBaseVNode("div", _hoisted_20, [
								createVNode(unref(button_default), {
									size: "sm",
									variant: "secondary",
									label: plugin.autoReload ? "Auto Reload Off" : "Auto Reload On",
									icon: plugin.autoReload ? "i-solar:refresh-circle-bold" : "i-solar:refresh-bold-duotone",
									loading: unref(store).loading,
									onClick: ($event) => setAutoReload(plugin, !plugin.autoReload)
								}, null, 8, [
									"label",
									"icon",
									"loading",
									"onClick"
								]),
								createVNode(unref(button_default), {
									size: "sm",
									variant: "secondary",
									label: plugin.enabled ? "Disable" : "Enable",
									icon: plugin.enabled ? "i-solar:lock-keyhole-minimalistic-unlocked-bold-duotone" : "i-solar:lock-keyhole-bold-duotone",
									loading: unref(store).loading,
									onClick: ($event) => setEnabled(plugin, !plugin.enabled)
								}, null, 8, [
									"label",
									"icon",
									"loading",
									"onClick"
								]),
								createVNode(unref(button_default), {
									size: "sm",
									variant: "secondary",
									label: "Load",
									icon: "i-solar:play-bold-duotone",
									disabled: plugin.loaded,
									loading: unref(store).loading,
									onClick: ($event) => loadPlugin(plugin)
								}, null, 8, [
									"disabled",
									"loading",
									"onClick"
								]),
								createVNode(unref(button_default), {
									size: "sm",
									variant: "ghost",
									label: "Unload",
									icon: "i-solar:stop-bold-duotone",
									disabled: !plugin.loaded,
									loading: unref(store).loading,
									onClick: ($event) => unloadPlugin(plugin)
								}, null, 8, [
									"disabled",
									"loading",
									"onClick"
								])
							])]),
							createBaseVNode("div", _hoisted_21, toDisplayString(plugin.path), 1),
							createBaseVNode("div", _hoisted_22, " entrypoints: " + toDisplayString(JSON.stringify(plugin.entrypoints)), 1),
							sessionByPluginName.value.get(plugin.name) ? (openBlock(), createElementBlock("div", _hoisted_23, [
								_cache[7] || (_cache[7] = createBaseVNode("span", null, "phase:", -1)),
								createBaseVNode("span", { class: normalizeClass([
									"rounded-full",
									"border",
									"px-2",
									"py-0.5",
									"text-xs",
									...chipClasses(phaseChipTheme(sessionByPluginName.value.get(plugin.name).phase))
								]) }, toDisplayString(sessionByPluginName.value.get(plugin.name).phase), 3),
								createBaseVNode("span", _hoisted_24, toDisplayString(sessionByPluginName.value.get(plugin.name).moduleId), 1)
							])) : createCommentVNode("", true)
						]);
					}), 128))]))]),
					_: 1
				}),
				createVNode(unref(section_default), {
					title: "Enabled Plugins",
					icon: "i-solar:check-circle-bold-duotone",
					"inner-class": "gap-2"
				}, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_25, toDisplayString(enabledPlugins.value.length) + " plugin(s) enabled in registry. ", 1), createBaseVNode("div", _hoisted_26, [(openBlock(true), createElementBlock(Fragment, null, renderList(enabledPlugins.value, (plugin) => {
						return openBlock(), createElementBlock("span", {
							key: `enabled-${plugin.path}`,
							class: normalizeClass([
								"rounded-full",
								"border",
								"px-2",
								"py-0.5",
								"text-xs",
								...chipClasses("emerald")
							])
						}, toDisplayString(plugin.name), 3);
					}), 128))])]),
					_: 1
				}),
				createVNode(unref(section_default), {
					title: "Loaded Plugins",
					icon: "i-solar:play-circle-bold-duotone",
					"inner-class": "gap-2"
				}, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_27, toDisplayString(loadedPlugins.value.length) + " plugin(s) currently loaded in host sessions. ", 1), createBaseVNode("div", _hoisted_28, [(openBlock(true), createElementBlock(Fragment, null, renderList(loadedPlugins.value, (plugin) => {
						return openBlock(), createElementBlock("div", {
							key: `loaded-${plugin.path}`,
							class: normalizeClass([
								"rounded-lg",
								"bg-neutral-100",
								"p-2",
								"dark:bg-neutral-900/70"
							])
						}, [createBaseVNode("div", _hoisted_29, [createBaseVNode("span", _hoisted_30, toDisplayString(plugin.name), 1), createBaseVNode("span", { class: normalizeClass([
							"rounded-full",
							"border",
							"px-2",
							"py-0.5",
							"text-xs",
							...chipClasses(phaseChipTheme(sessionByPluginName.value.get(plugin.name)?.phase ?? "unknown"))
						]) }, toDisplayString(sessionByPluginName.value.get(plugin.name)?.phase ?? "unknown"), 3)])]);
					}), 128))])]),
					_: 1
				}),
				createVNode(unref(section_default), {
					title: "Kits",
					icon: "i-solar:box-bold-duotone",
					"inner-class": "gap-2"
				}, {
					default: withCtx(() => [unref(store).kits.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_31, " No kits registered. ")) : (openBlock(), createElementBlock("div", _hoisted_32, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(store).kits, (kit) => {
						return openBlock(), createElementBlock("div", {
							key: kit.kitId,
							class: normalizeClass([
								"rounded-lg",
								"border",
								"border-neutral-300",
								"bg-white/60",
								"p-3",
								"dark:border-neutral-800",
								"dark:bg-neutral-950/60"
							])
						}, [
							createBaseVNode("div", _hoisted_33, [createBaseVNode("span", _hoisted_34, toDisplayString(kit.kitId), 1), createBaseVNode("span", { class: normalizeClass([
								"rounded-full",
								"border",
								"px-2",
								"py-0.5",
								"text-xs",
								...chipClasses("neutral")
							]) }, " v" + toDisplayString(kit.version), 3)]),
							createBaseVNode("div", _hoisted_35, " runtimes: " + toDisplayString(kit.runtimes.join(", ") || "-"), 1),
							createBaseVNode("pre", _hoisted_36, toDisplayString(JSON.stringify(kit.capabilities, null, 2)), 1)
						]);
					}), 128))]))]),
					_: 1
				}),
				createVNode(unref(section_default), {
					title: "Capabilities",
					icon: "i-solar:widget-2-bold-duotone",
					"inner-class": "gap-2"
				}, {
					default: withCtx(() => [unref(store).capabilities.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_37, " No capabilities announced. ")) : (openBlock(), createElementBlock("div", _hoisted_38, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(store).capabilities, (capability) => {
						return openBlock(), createElementBlock("div", {
							key: capability.key,
							class: normalizeClass([
								"rounded-lg",
								"border",
								"border-neutral-300",
								"bg-white/60",
								"p-3",
								"dark:border-neutral-800",
								"dark:bg-neutral-950/60"
							])
						}, [
							createBaseVNode("div", _hoisted_39, [createBaseVNode("span", _hoisted_40, toDisplayString(capability.key), 1), createBaseVNode("span", { class: normalizeClass([
								"rounded-full",
								"border",
								"px-2",
								"py-0.5",
								"text-xs",
								...chipClasses(capability.state === "ready" ? "emerald" : "amber")
							]) }, toDisplayString(capability.state), 3)]),
							createBaseVNode("div", _hoisted_41, " updated: " + toDisplayString(new Date(capability.updatedAt).toLocaleString()), 1),
							createBaseVNode("pre", _hoisted_42, toDisplayString(JSON.stringify(capability.metadata ?? {}, null, 2)), 1)
						]);
					}), 128))]))]),
					_: 1
				})
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/plugin-host.vue
if (typeof route_block_default === "function") route_block_default(plugin_host_vue_vue_type_script_setup_true_lang_default);
var plugin_host_default = plugin_host_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { plugin_host_default as default };
