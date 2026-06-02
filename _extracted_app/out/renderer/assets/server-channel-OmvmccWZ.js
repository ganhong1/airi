import { St as ref, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { _ as useLocalStorage } from "./dist-BtQB_GF6.js";
import { a as useElectronEventaInvoke } from "./dist-INtvO99j.js";
import { n as toast } from "./lib-CLzknZsE.js";
import { a as electronApplyServerChannelConfig, u as electronGetServerChannelConfig } from "./eventa-BjVtX3qO.js";
//#region src/renderer/stores/settings/server-channel.ts
var useServerChannelSettingsStore = defineStore("tamagotchi-server-channel-settings", () => {
	const tlsConfig = useLocalStorage("settings/server-channel/websocket-tls-config", null);
	const hostname = useLocalStorage("settings/server-channel/hostname", "127.0.0.1");
	const authToken = useLocalStorage("settings/server-channel/auth-token", "");
	const lastApplyError = ref(null);
	const syncingWithServer = ref(false);
	const getServerChannelConfig = useElectronEventaInvoke(electronGetServerChannelConfig);
	const applyServerChannelConfig = useElectronEventaInvoke(electronApplyServerChannelConfig);
	function syncConfigFromServer(config) {
		syncingWithServer.value = true;
		tlsConfig.value = config.tlsConfig ?? null;
		if (config.hostname !== void 0) hostname.value = config.hostname;
		if (config.authToken !== void 0) authToken.value = config.authToken;
		syncingWithServer.value = false;
	}
	async function refreshServerChannelConfig() {
		const config = await getServerChannelConfig();
		syncConfigFromServer(config);
		return config;
	}
	watch([
		tlsConfig,
		hostname,
		authToken
	], async ([newTls, newHost, newAuth], [oldTls, oldHost, oldAuth]) => {
		if (syncingWithServer.value || JSON.stringify(newTls) === JSON.stringify(oldTls) && newHost === oldHost && newAuth === oldAuth) return;
		lastApplyError.value = null;
		try {
			syncConfigFromServer(await applyServerChannelConfig({
				tlsConfig: newTls ? {} : null,
				hostname: newHost,
				authToken: newAuth
			}));
		} catch (error) {
			const message = errorMessageFrom(error) ?? "Failed to apply WebSocket security setting";
			lastApplyError.value = message;
			syncingWithServer.value = true;
			tlsConfig.value = oldTls;
			hostname.value = oldHost;
			authToken.value = oldAuth;
			syncingWithServer.value = false;
			toast.error(message);
		}
	});
	refreshServerChannelConfig();
	return {
		lastApplyError,
		refreshServerChannelConfig,
		tlsConfig,
		hostname,
		authToken
	};
});
//#endregion
export { useServerChannelSettingsStore as t };
