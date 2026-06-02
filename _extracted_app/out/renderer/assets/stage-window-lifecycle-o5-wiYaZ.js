import { St as ref, b as computed } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { t as defineInvoke } from "./src-CTs6h4Ci-FQd70Q66.js";
import { t as getElectronEventaContext } from "./dist-INtvO99j.js";
import { L as electronWindowLifecycleChanged, p as electronGetWindowLifecycleState } from "./eventa-BjVtX3qO.js";
//#region src/renderer/stores/stage-window-lifecycle.ts
function createDefaultWindowLifecycleState() {
	return {
		focused: true,
		minimized: false,
		reason: "initial",
		updatedAt: 0,
		visible: true
	};
}
function shouldPauseStageFromLifecycle(state) {
	return state.minimized;
}
var useStageWindowLifecycleStore = defineStore("stageWindowLifecycle", () => {
	const windowLifecycle = ref(createDefaultWindowLifecycleState());
	const stagePaused = computed(() => shouldPauseStageFromLifecycle(windowLifecycle.value));
	let initialized = false;
	function updateWindowLifecycle(state) {
		windowLifecycle.value = { ...state };
	}
	async function initializeWindowLifecycleBridge() {
		if (initialized) return;
		initialized = true;
		const context = getElectronEventaContext();
		context.on(electronWindowLifecycleChanged, (event) => {
			if (!event?.body) return;
			updateWindowLifecycle(event.body);
		});
		try {
			updateWindowLifecycle(await defineInvoke(context, electronGetWindowLifecycleState)());
		} catch (error) {
			console.warn("[StageWindowLifecycle] Failed to fetch initial window lifecycle state.", error);
		}
	}
	return {
		initializeWindowLifecycleBridge,
		stagePaused,
		updateWindowLifecycle,
		windowLifecycle
	};
});
//#endregion
export { useStageWindowLifecycleStore as t };
