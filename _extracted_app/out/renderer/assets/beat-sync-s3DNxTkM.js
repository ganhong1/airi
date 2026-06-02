import { r as defineInvokeHandler, t as defineInvoke } from "./src-CTs6h4Ci-FQd70Q66.js";
import { l as StageEnvironment } from "./src-BZC-xhvt.js";
import { d as beatSyncGetStateInvokeEventa, f as beatSyncStateChangedInvokeEventa, h as createContext, l as beatSyncBeatSignaledInvokeEventa, m as beatSyncUpdateParametersInvokeEventa, n as createBeatSyncDetector, p as beatSyncToggleInvokeEventa, u as beatSyncGetInputByteFrequencyDataInvokeEventa } from "./beat-sync-BjtOGgOB.js";
//#region src/renderer/beat-sync.main.ts
var context = createContext();
var changeState = defineInvoke(context, beatSyncStateChangedInvokeEventa);
var signalBeat = defineInvoke(context, beatSyncBeatSignaledInvokeEventa);
var detector = createBeatSyncDetector({ env: StageEnvironment.Tamagotchi });
detector.on("stateChange", (state) => changeState(state));
detector.on("beat", (e) => {
	console.debug("[beat]", e);
	signalBeat(e);
});
defineInvokeHandler(context, beatSyncToggleInvokeEventa, async (enabled) => {
	console.log("[toggle]", enabled);
	if (enabled) detector.startScreenCapture();
	else detector.stop();
});
defineInvokeHandler(context, beatSyncGetStateInvokeEventa, async () => detector.state);
defineInvokeHandler(context, beatSyncUpdateParametersInvokeEventa, async (params) => {
	console.log("[update-params]", params);
	detector.updateParameters(params);
});
defineInvokeHandler(context, beatSyncGetInputByteFrequencyDataInvokeEventa, async () => {
	console.debug("[get-input-byte-frequency-data]");
	return detector.getInputByteFrequencyData();
});
//#endregion
