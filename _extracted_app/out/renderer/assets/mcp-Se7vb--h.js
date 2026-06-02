import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { t as useLocalStorageManualReset } from "./use-local-storage-manual-reset-4XWWir7T.js";
//#region ../../packages/stage-ui/src/stores/mcp.ts
var useMcpStore = defineStore("mcp", () => {
	const serverCmd = useLocalStorageManualReset("settings/mcp/server-cmd", "");
	const serverArgs = useLocalStorageManualReset("settings/mcp/server-args", "");
	const connected = useLocalStorageManualReset("mcp/connected", false);
	function resetState() {
		serverCmd.reset();
		serverArgs.reset();
		connected.reset();
	}
	return {
		serverCmd,
		serverArgs,
		connected,
		resetState
	};
});
//#endregion
export { useMcpStore as t };
