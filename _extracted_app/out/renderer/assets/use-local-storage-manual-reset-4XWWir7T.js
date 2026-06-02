import { jt as unref, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { C as refManualReset, h as useLocalStorage } from "./dist-DIYAkTi9.js";
//#region ../../packages/stage-shared/src/composables/use-local-storage-manual-reset/index.ts
function useLocalStorageManualReset(key, initialValue, options) {
	const localStorageState = useLocalStorage(key, unref(initialValue), options);
	const state = refManualReset(localStorageState);
	const { resume, pause } = watch(state, (newValue) => localStorageState.value = newValue, options);
	watch(localStorageState, (newValue) => {
		pause();
		state.value = newValue;
		resume();
	}, options);
	return state;
}
//#endregion
export { useLocalStorageManualReset as t };
