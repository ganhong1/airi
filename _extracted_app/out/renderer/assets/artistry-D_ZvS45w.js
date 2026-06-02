import { St as ref, _t as isRef, b as computed, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { t as useLocalStorageManualReset } from "./use-local-storage-manual-reset-4XWWir7T.js";
//#region ../../packages/stage-ui/src/stores/modules/artistry.ts
var useArtistryStore = defineStore("artistry", () => {
	const globalProvider = useLocalStorageManualReset("artistry-provider", "comfyui");
	const globalModel = useLocalStorageManualReset("artistry-model", "");
	const globalPromptPrefix = useLocalStorageManualReset("artistry-prompt-prefix", "");
	const globalProviderOptions = useLocalStorageManualReset("artistry-provider-options", void 0);
	const activeProvider = ref(globalProvider.value);
	const activeModel = ref(globalModel.value);
	const defaultPromptPrefix = ref(globalPromptPrefix.value);
	const providerOptions = ref(globalProviderOptions.value);
	const comfyuiServerUrl = useLocalStorageManualReset("artistry-comfyui-server-url", "http://localhost:8188");
	const comfyuiSavedWorkflows = useLocalStorageManualReset("artistry-comfyui-saved-workflows", []);
	const comfyuiActiveWorkflow = useLocalStorageManualReset("artistry-comfyui-active-workflow", "");
	const replicateApiKey = useLocalStorageManualReset("artistry-replicate-api-key", "");
	const replicateDefaultModel = useLocalStorageManualReset("artistry-replicate-default-model", "black-forest-labs/flux-schnell");
	const replicateAspectRatio = useLocalStorageManualReset("artistry-replicate-aspect-ratio", "16:9");
	const replicateInferenceSteps = useLocalStorageManualReset("artistry-replicate-inference-steps", 4);
	const nanobananaApiKey = useLocalStorageManualReset("artistry-nanobanana-api-key", "");
	const nanobananaModel = useLocalStorageManualReset("artistry-nanobanana-model", "gemini-3.1-flash-image-preview");
	const nanobananaResolution = useLocalStorageManualReset("artistry-nanobanana-resolution", "1K");
	/**
	* Resets active settings to match current global user preferences.
	* This is typically called when switching to a card with no overrides.
	*/
	function resetToGlobal() {
		activeProvider.value = globalProvider.value;
		activeModel.value = globalModel.value;
		defaultPromptPrefix.value = globalPromptPrefix.value;
		providerOptions.value = globalProviderOptions.value;
	}
	/**
	* Hard resets both global persistent settings and active transient state.
	*/
	function resetState() {
		globalProvider.reset();
		globalModel.reset();
		globalPromptPrefix.reset();
		globalProviderOptions.reset();
		comfyuiServerUrl.reset();
		comfyuiSavedWorkflows.reset();
		comfyuiActiveWorkflow.reset();
		replicateApiKey.reset();
		replicateDefaultModel.reset();
		replicateAspectRatio.reset();
		replicateInferenceSteps.reset();
		nanobananaApiKey.reset();
		nanobananaModel.reset();
		nanobananaResolution.reset();
		resetToGlobal();
	}
	watch(globalProvider, (val) => activeProvider.value = val);
	watch(globalModel, (val) => activeModel.value = val);
	watch(globalPromptPrefix, (val) => defaultPromptPrefix.value = val);
	watch(globalProviderOptions, (val) => providerOptions.value = val);
	return {
		configured: computed(() => {
			if (!activeProvider.value) return false;
			if (activeProvider.value === "replicate") return !!replicateApiKey.value;
			if (activeProvider.value === "comfyui") return !!comfyuiServerUrl.value;
			if (activeProvider.value === "nanobanana") return !!nanobananaApiKey.value;
			return true;
		}),
		artistryGlobals: computed(() => ({
			comfyuiServerUrl: comfyuiServerUrl.value,
			comfyuiSavedWorkflows: comfyuiSavedWorkflows.value,
			comfyuiActiveWorkflow: comfyuiActiveWorkflow.value,
			replicateApiKey: replicateApiKey.value,
			replicateDefaultModel: replicateDefaultModel.value,
			replicateAspectRatio: replicateAspectRatio.value,
			replicateInferenceSteps: replicateInferenceSteps.value,
			nanobananaApiKey: nanobananaApiKey.value,
			nanobananaModel: nanobananaModel.value,
			nanobananaResolution: nanobananaResolution.value
		})),
		activeProvider,
		activeModel,
		defaultPromptPrefix,
		providerOptions,
		globalProvider,
		globalModel,
		globalPromptPrefix,
		globalProviderOptions,
		comfyuiServerUrl,
		comfyuiSavedWorkflows,
		comfyuiActiveWorkflow,
		replicateApiKey,
		replicateDefaultModel,
		replicateAspectRatio,
		replicateInferenceSteps,
		nanobananaApiKey,
		nanobananaModel,
		nanobananaResolution,
		resetToGlobal,
		resetState
	};
});
/**
* Resolves Artistry configuration from a Pinia store instance.
*
* This utility handles the divergence between Vue components (where Pinia state is auto-unwrapped)
* and headless service/tool contexts (where state properties remain as Refs).
*
* @param store - The artistry store instance (from useArtistryStore())
*/
function resolveArtistryConfigFromStore(store) {
	const unwrap = (val) => {
		if (isRef(val)) return val.value;
		if (val && typeof val === "object" && "value" in val && Object.keys(val).length === 1) return val.value;
		return val;
	};
	return {
		provider: unwrap(store.activeProvider),
		model: unwrap(store.activeModel),
		promptPrefix: unwrap(store.defaultPromptPrefix),
		options: unwrap(store.providerOptions),
		globals: {
			comfyuiServerUrl: unwrap(store.comfyuiServerUrl),
			comfyuiSavedWorkflows: unwrap(store.comfyuiSavedWorkflows),
			comfyuiActiveWorkflow: unwrap(store.comfyuiActiveWorkflow),
			replicateApiKey: unwrap(store.replicateApiKey),
			replicateDefaultModel: unwrap(store.replicateDefaultModel),
			replicateAspectRatio: unwrap(store.replicateAspectRatio),
			replicateInferenceSteps: unwrap(store.replicateInferenceSteps),
			nanobananaApiKey: unwrap(store.nanobananaApiKey),
			nanobananaModel: unwrap(store.nanobananaModel),
			nanobananaResolution: unwrap(store.nanobananaResolution)
		}
	};
}
//#endregion
export { useArtistryStore as n, resolveArtistryConfigFromStore as t };
