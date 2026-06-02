//#region ../../packages/stage-ui/src/components/scenarios/settings/model-settings/runtime.ts
function createEmptyModelSettingsRuntimeSnapshot(overrides = {}) {
	return {
		ownerInstanceId: "",
		renderer: "disabled",
		phase: "pending",
		controlsLocked: false,
		previewAvailable: false,
		canCapturePreview: false,
		updatedAt: 0,
		...overrides
	};
}
function resolveComponentStateToRuntimePhase(componentState, options = {}) {
	if (options.hasModel === false) return "no-model";
	return componentState;
}
//#endregion
//#region src/shared/model-settings-runtime.ts
var modelSettingsRuntimeSnapshotChannelName = "airi-model-settings-runtime-snapshot";
//#endregion
export { createEmptyModelSettingsRuntimeSnapshot as n, resolveComponentStateToRuntimePhase as r, modelSettingsRuntimeSnapshotChannelName as t };
