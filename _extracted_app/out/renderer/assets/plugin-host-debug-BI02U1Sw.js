import { St as ref, b as computed } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
//#region ../../packages/stage-ui/src/stores/devtools/plugin-host-debug.ts
var usePluginHostInspectorStore = defineStore("devtools:plugin-host-debug", () => {
	const bridge = ref();
	const registry = ref();
	const sessions = ref([]);
	const kits = ref([]);
	const capabilities = ref([]);
	const refreshedAt = ref();
	const error = ref();
	const loading = ref(false);
	const discoveredPlugins = computed(() => registry.value?.plugins ?? []);
	const enabledPlugins = computed(() => discoveredPlugins.value.filter((plugin) => plugin.enabled));
	const loadedPlugins = computed(() => discoveredPlugins.value.filter((plugin) => plugin.loaded));
	const isAvailable = computed(() => Boolean(bridge.value));
	function setBridge(nextBridge) {
		bridge.value = nextBridge;
	}
	function clearError() {
		error.value = void 0;
	}
	function assignRegistry(nextRegistry) {
		registry.value = nextRegistry;
	}
	function assignInspection(snapshot) {
		assignRegistry(snapshot.registry);
		sessions.value = snapshot.sessions;
		kits.value = snapshot.kits;
		capabilities.value = snapshot.capabilities;
		refreshedAt.value = snapshot.refreshedAt;
	}
	async function withBridge(run) {
		if (!bridge.value) {
			const message = "Plugin host debug bridge is not available in this runtime.";
			error.value = message;
			throw new Error(message);
		}
		loading.value = true;
		clearError();
		try {
			return await run(bridge.value);
		} catch (cause) {
			error.value = cause instanceof Error ? cause.message : "Plugin host debug request failed.";
			throw cause;
		} finally {
			loading.value = false;
		}
	}
	async function refreshRegistry() {
		const nextRegistry = await withBridge((activeBridge) => activeBridge.list());
		assignRegistry(nextRegistry);
		return nextRegistry;
	}
	async function refreshInspection() {
		const snapshot = await withBridge((activeBridge) => activeBridge.inspect());
		assignInspection(snapshot);
		return snapshot;
	}
	async function refreshAll() {
		return refreshInspection();
	}
	async function setEnabled(payload) {
		const nextRegistry = await withBridge((activeBridge) => activeBridge.setEnabled(payload));
		assignRegistry(nextRegistry);
		await refreshInspection();
		return nextRegistry;
	}
	async function setAutoReload(payload) {
		const nextRegistry = await withBridge((activeBridge) => activeBridge.setAutoReload(payload));
		assignRegistry(nextRegistry);
		await refreshInspection();
		return nextRegistry;
	}
	async function loadEnabled() {
		const nextRegistry = await withBridge((activeBridge) => activeBridge.loadEnabled());
		assignRegistry(nextRegistry);
		await refreshInspection();
		return nextRegistry;
	}
	async function load(payload) {
		const nextRegistry = await withBridge((activeBridge) => activeBridge.load(payload));
		assignRegistry(nextRegistry);
		await refreshInspection();
		return nextRegistry;
	}
	async function unload(payload) {
		const nextRegistry = await withBridge((activeBridge) => activeBridge.unload(payload));
		assignRegistry(nextRegistry);
		await refreshInspection();
		return nextRegistry;
	}
	return {
		registry,
		sessions,
		kits,
		capabilities,
		refreshedAt,
		loading,
		error,
		discoveredPlugins,
		enabledPlugins,
		loadedPlugins,
		isAvailable,
		setBridge,
		clearError,
		refreshRegistry,
		refreshInspection,
		refreshAll,
		setEnabled,
		setAutoReload,
		loadEnabled,
		load,
		unload
	};
});
//#endregion
export { usePluginHostInspectorStore as t };
