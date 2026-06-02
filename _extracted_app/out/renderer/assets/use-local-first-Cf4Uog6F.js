import { St as ref } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { r as getActivePinia } from "./pinia-BYJWgWmD.js";
import { o as useAuthStore } from "./auth-CumuFchV.js";
//#region ../../packages/stage-ui/src/composables/use-local-first.ts
async function canUseRemote(allowRemote) {
	if (allowRemote) return await allowRemote();
	if (!getActivePinia()) return true;
	return useAuthStore().isAuthenticated;
}
function useLocalFirstRequest(options) {
	const { local, remote, allowRemote, lazy = false } = options;
	const state = ref();
	const isLoading = ref(false);
	const error = ref(null);
	const execute = async () => {
		isLoading.value = true;
		error.value = null;
		try {
			state.value = await local();
			if (await canUseRemote(allowRemote)) try {
				state.value = await remote();
			} catch (err) {
				error.value = err;
			}
		} catch (err) {
			error.value = err;
		} finally {
			isLoading.value = false;
		}
	};
	if (!lazy) execute();
	return {
		state,
		isLoading,
		error,
		execute
	};
}
//#endregion
export { useLocalFirstRequest as t };
