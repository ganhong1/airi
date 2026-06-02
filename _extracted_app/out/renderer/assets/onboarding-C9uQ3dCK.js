import { St as ref, b as computed, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { n as useModsServerChannelStore } from "./dist-Cgx67nNE.js";
import { h as useLocalStorage } from "./dist-DIYAkTi9.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { o as useAuthStore } from "./auth-CumuFchV.js";
import { t as useLocalStorageManualReset } from "./use-local-storage-manual-reset-4XWWir7T.js";
//#region ../../packages/stage-ui/src/stores/configurator.ts
var useConfiguratorByModsChannelServer = defineStore("configurator:adapter:proj-airi:server-sdk", () => {
	const { send } = useModsServerChannelStore();
	function updateFor(moduleName, config) {
		send({
			type: "ui:configure",
			data: {
				moduleName,
				config
			}
		});
	}
	return { updateFor };
});
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/gaming-module-factory.ts
function createGamingModuleStore(moduleName, defaultPort) {
	return defineStore(moduleName, () => {
		const configurator = useConfiguratorByModsChannelServer();
		const enabled = useLocalStorageManualReset(`settings/${moduleName}/enabled`, false);
		const serverAddress = useLocalStorageManualReset(`settings/${moduleName}/server-address`, "");
		const serverPort = useLocalStorageManualReset(`settings/${moduleName}/server-port`, defaultPort);
		const username = useLocalStorageManualReset(`settings/${moduleName}/username`, "");
		function saveSettings() {
			configurator.updateFor(moduleName, {
				enabled: enabled.value,
				serverAddress: serverAddress.value,
				serverPort: serverPort.value,
				username: username.value
			});
		}
		function resetState() {
			enabled.reset();
			serverAddress.reset();
			serverPort.reset();
			username.reset();
			saveSettings();
		}
		return {
			enabled,
			serverAddress,
			serverPort,
			username,
			configured: computed(() => {
				return !!(serverAddress.value.trim() && username.value.trim() && serverPort.value !== null);
			}),
			saveSettings,
			resetState
		};
	});
}
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/gaming-factorio.ts
var useFactorioStore = createGamingModuleStore("factorio", 34197);
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/gaming-minecraft.ts
var RUNTIME_CONTEXT_TICK_MS = 1e3;
var MAX_TRAFFIC_ENTRIES = 50;
var MINECRAFT_SERVICE_NAME = "minecraft-bot";
function getEventSourceLabel(event) {
	return event.metadata?.source?.plugin?.id ?? event.metadata?.source?.id ?? "unknown";
}
function isMinecraftSource(event) {
	const sourcePluginId = event.metadata?.source?.plugin?.id;
	const sourceId = event.metadata?.source?.id;
	return sourcePluginId === MINECRAFT_SERVICE_NAME || sourceId === MINECRAFT_SERVICE_NAME;
}
function summarizeContextUpdate(event) {
	const lane = event.data.lane ?? "general";
	const text = typeof event.data.text === "string" ? event.data.text.trim() : "";
	return `${lane}${text ? `: ${text.slice(0, 120)}` : ""}`;
}
function summarizeSparkCommand(event) {
	const destinations = Array.isArray(event.data.destinations) && event.data.destinations.length > 0 ? event.data.destinations.join(", ") : "broadcast";
	return `${event.data.intent} -> ${destinations}`;
}
function isMinecraftModuleIdentity(value) {
	return value.name === MINECRAFT_SERVICE_NAME || value.identity?.plugin?.id === MINECRAFT_SERVICE_NAME;
}
var useMinecraftStore = defineStore("minecraft", () => {
	const serverChannelStore = useModsServerChannelStore();
	const latestRuntimeContextText = ref("");
	const lastRuntimeContextAt = ref(0);
	const trafficEntries = ref([]);
	const initialized = ref(false);
	const now = ref(Date.now());
	const servicePresent = ref(false);
	const serviceHealthy = ref(false);
	let disposeContextUpdate = null;
	let disposeSparkCommand = null;
	let disposeRegistrySync = null;
	let disposeRegistryHealthy = null;
	let disposeRegistryUnhealthy = null;
	let disposeModuleDeAnnounced = null;
	let runtimeTickTimer = null;
	let trafficSequence = 0;
	const serviceConnected = computed(() => servicePresent.value && serviceHealthy.value);
	const hasObservedRuntime = computed(() => {
		return servicePresent.value || lastRuntimeContextAt.value > 0;
	});
	const runtimeContextAgeMs = computed(() => {
		if (!lastRuntimeContextAt.value) return 0;
		return Math.max(0, now.value - lastRuntimeContextAt.value);
	});
	const configured = computed(() => hasObservedRuntime.value);
	function pushTrafficEntry(entry) {
		trafficSequence += 1;
		trafficEntries.value.push({
			id: String(trafficSequence),
			...entry
		});
		if (trafficEntries.value.length > MAX_TRAFFIC_ENTRIES) trafficEntries.value.splice(0, trafficEntries.value.length - MAX_TRAFFIC_ENTRIES);
	}
	function handleRuntimeContextUpdate(event) {
		if (!isMinecraftSource(event)) return;
		if (event.data.lane === "minecraft:status") return;
		latestRuntimeContextText.value = event.data.text ?? "";
		lastRuntimeContextAt.value = Date.now();
		pushTrafficEntry({
			type: "context:update",
			summary: summarizeContextUpdate(event),
			source: getEventSourceLabel(event),
			receivedAt: Date.now(),
			payload: event.data
		});
	}
	function handleRegistrySync(event) {
		const moduleEntry = event.data.modules.find(isMinecraftModuleIdentity);
		const wasPresent = servicePresent.value;
		servicePresent.value = !!moduleEntry;
		if (!moduleEntry) {
			serviceHealthy.value = false;
			return;
		}
		if (!wasPresent) serviceHealthy.value = true;
	}
	function handleRegistryHealthy(event) {
		if (!isMinecraftModuleIdentity(event.data)) return;
		servicePresent.value = true;
		serviceHealthy.value = true;
	}
	function handleRegistryUnhealthy(event) {
		if (!isMinecraftModuleIdentity(event.data)) return;
		servicePresent.value = true;
		serviceHealthy.value = false;
	}
	function handleModuleDeAnnounced(event) {
		if (!isMinecraftModuleIdentity(event.data)) return;
		servicePresent.value = false;
		serviceHealthy.value = false;
	}
	function handleSparkCommand(event) {
		if (!(Array.isArray(event.data.destinations) ? event.data.destinations : []).includes(MINECRAFT_SERVICE_NAME)) return;
		pushTrafficEntry({
			type: "spark:command",
			summary: summarizeSparkCommand(event),
			source: getEventSourceLabel(event),
			receivedAt: Date.now(),
			payload: event.data
		});
	}
	function initialize() {
		if (initialized.value) return;
		initialized.value = true;
		disposeContextUpdate = serverChannelStore.onContextUpdate(handleRuntimeContextUpdate);
		disposeSparkCommand = serverChannelStore.onEvent("spark:command", handleSparkCommand);
		disposeRegistrySync = serverChannelStore.onEvent("registry:modules:sync", handleRegistrySync);
		disposeRegistryHealthy = serverChannelStore.onEvent("registry:modules:health:healthy", handleRegistryHealthy);
		disposeRegistryUnhealthy = serverChannelStore.onEvent("registry:modules:health:unhealthy", handleRegistryUnhealthy);
		disposeModuleDeAnnounced = serverChannelStore.onEvent("module:de-announced", handleModuleDeAnnounced);
		runtimeTickTimer = setInterval(() => {
			now.value = Date.now();
		}, RUNTIME_CONTEXT_TICK_MS);
	}
	function dispose() {
		disposeContextUpdate?.();
		disposeSparkCommand?.();
		disposeRegistrySync?.();
		disposeRegistryHealthy?.();
		disposeRegistryUnhealthy?.();
		disposeModuleDeAnnounced?.();
		disposeContextUpdate = null;
		disposeSparkCommand = null;
		disposeRegistrySync = null;
		disposeRegistryHealthy = null;
		disposeRegistryUnhealthy = null;
		disposeModuleDeAnnounced = null;
		if (runtimeTickTimer) {
			clearInterval(runtimeTickTimer);
			runtimeTickTimer = null;
		}
		initialized.value = false;
	}
	function clearRuntimeState() {
		latestRuntimeContextText.value = "";
		lastRuntimeContextAt.value = 0;
		servicePresent.value = false;
		serviceHealthy.value = false;
		trafficEntries.value = [];
		trafficSequence = 0;
	}
	function resetState() {
		clearRuntimeState();
	}
	return {
		latestRuntimeContextText,
		lastRuntimeContextAt,
		trafficEntries,
		configured,
		serviceConnected,
		runtimeContextAgeMs,
		initialize,
		dispose,
		resetState,
		_handleRuntimeContextUpdate: handleRuntimeContextUpdate
	};
});
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/discord.ts
var useDiscordStore = defineStore("discord", () => {
	const configurator = useConfiguratorByModsChannelServer();
	const enabled = useLocalStorageManualReset("settings/discord/enabled", false);
	const token = useLocalStorageManualReset("settings/discord/token", "");
	function saveSettings() {
		configurator.updateFor("discord", {
			token: token.value,
			enabled: enabled.value
		});
	}
	const configured = computed(() => {
		return !!token.value.trim();
	});
	function resetState() {
		enabled.reset();
		token.reset();
		saveSettings();
	}
	return {
		enabled,
		token,
		configured,
		saveSettings,
		resetState
	};
});
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/twitter.ts
var useTwitterStore = defineStore("twitter", () => {
	const configurator = useConfiguratorByModsChannelServer();
	const enabled = useLocalStorageManualReset("settings/twitter/enabled", false);
	const apiKey = useLocalStorageManualReset("settings/twitter/api-key", "");
	const apiSecret = useLocalStorageManualReset("settings/twitter/api-secret", "");
	const accessToken = useLocalStorageManualReset("settings/twitter/access-token", "");
	const accessTokenSecret = useLocalStorageManualReset("settings/twitter/access-token-secret", "");
	function saveSettings() {
		configurator.updateFor("twitter", {
			enabled: enabled.value,
			apiKey: apiKey.value,
			apiSecret: apiSecret.value,
			accessToken: accessToken.value,
			accessTokenSecret: accessTokenSecret.value
		});
	}
	const configured = computed(() => {
		return !!(apiKey.value.trim() && apiSecret.value.trim() && accessToken.value.trim() && accessTokenSecret.value.trim());
	});
	function resetState() {
		enabled.reset();
		apiKey.reset();
		apiSecret.reset();
		accessToken.reset();
		accessTokenSecret.reset();
		saveSettings();
	}
	return {
		enabled,
		apiKey,
		apiSecret,
		accessToken,
		accessTokenSecret,
		configured,
		saveSettings,
		resetState
	};
});
//#endregion
//#region ../../packages/stage-ui/src/stores/onboarding.ts
var essentialProviderIds = [
	"openai",
	"azure-openai",
	"anthropic",
	"google-generative-ai",
	"openrouter-ai",
	"ollama",
	"deepseek",
	"openai-compatible",
	"official-provider"
];
var credentialBasedEssentialProviderIds = [
	"openai",
	"azure-openai",
	"anthropic",
	"google-generative-ai",
	"openrouter-ai",
	"deepseek"
];
function hasNonEmptyText(value) {
	return typeof value === "string" && value.trim().length > 0;
}
var useOnboardingStore = defineStore("onboarding", () => {
	const providersStore = useProvidersStore();
	const authStore = useAuthStore();
	const hasCompletedSetup = useLocalStorage("onboarding/completed", false);
	const hasSkippedSetup = useLocalStorage("onboarding/skipped", false);
	const showingSetup = ref(false);
	const hasEssentialProviderConfigured = computed(() => {
		return essentialProviderIds.some((providerId) => providersStore.configuredProviders[providerId]);
	});
	const hasEssentialProviderCredentialConfigured = computed(() => {
		return credentialBasedEssentialProviderIds.some((providerId) => {
			const providerConfig = providersStore.providers[providerId];
			if (!providerConfig) return false;
			return hasNonEmptyText(providerConfig.apiKey);
		});
	});
	const skipOnboardingPath = ["/auth/callback"];
	const needsOnboarding = computed(() => !authStore.isAuthenticated && !authStore.token && !hasSkippedSetup.value && !hasCompletedSetup.value && !skipOnboardingPath.includes(document.location.pathname));
	watch(needsOnboarding, (needSetup) => {
		if (!needSetup) showingSetup.value = false;
	});
	function markSetupCompleted() {
		hasCompletedSetup.value = true;
		hasSkippedSetup.value = false;
		showingSetup.value = false;
	}
	function markSetupSkipped() {
		hasSkippedSetup.value = true;
		showingSetup.value = false;
	}
	function resetSetupState() {
		hasCompletedSetup.value = false;
		hasSkippedSetup.value = false;
		showingSetup.value = false;
	}
	function forceShowSetup() {
		showingSetup.value = true;
	}
	return {
		hasCompletedSetup,
		hasSkippedSetup,
		showingSetup,
		hasEssentialProviderConfigured,
		hasEssentialProviderCredentialConfigured,
		needsOnboarding,
		markSetupCompleted,
		markSetupSkipped,
		resetSetupState,
		forceShowSetup
	};
});
//#endregion
export { useFactorioStore as a, useMinecraftStore as i, useTwitterStore as n, useDiscordStore as r, useOnboardingStore as t };
