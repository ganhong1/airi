import { St as ref, W as onMounted, b as computed, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { s as useRouter } from "./vue-router-CDAOT5pG.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { D as useDebounceFn } from "./dist-DIYAkTi9.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
//#region ../../packages/stage-ui/src/composables/use-provider-validation.ts
function useProviderValidation(providerId) {
	const { t } = useI18n();
	const router = useRouter();
	const providersStore = useProvidersStore();
	const { providers } = storeToRefs(providersStore);
	const providerMetadata = computed(() => providersStore.getProviderMetadata(providerId));
	const credentials = computed(() => providers.value[providerId] || {});
	const apiKey = computed({
		get: () => credentials.value.apiKey || "",
		set: (value) => {
			if (!providers.value[providerId]) providers.value[providerId] = {};
			providers.value[providerId].apiKey = value;
		}
	});
	const baseUrl = computed({
		get: () => credentials.value.baseUrl || "",
		set: (value) => {
			if (!providers.value[providerId]) providers.value[providerId] = {};
			providers.value[providerId].baseUrl = value;
		}
	});
	const accountId = computed({
		get: () => credentials.value.accountId || "",
		set: (value) => {
			if (!providers.value[providerId]) providers.value[providerId] = {};
			providers.value[providerId].accountId = value;
		}
	});
	const debounceTime = 500;
	const isValidating = ref(0);
	const isValid = ref(false);
	const validationMessage = ref("");
	const hasManualValidators = computed(() => !!providerMetadata.value?.validators.chatPingCheckAvailable);
	const isManualTesting = ref(false);
	const manualTestPassed = ref(false);
	const manualTestMessage = ref("");
	async function validateConfiguration() {
		if (!providerMetadata.value) return;
		isValidating.value++;
		validationMessage.value = "";
		const startValidationTimestamp = performance.now();
		let finalValidationMessage = "";
		try {
			const config = { ...credentials.value };
			if (config.apiKey) config.apiKey = config.apiKey.trim();
			if (config.baseUrl) config.baseUrl = config.baseUrl.trim();
			const validationResult = await providerMetadata.value.validators.validateProviderConfig(config, { skipChatPingCheck: true });
			isValid.value = validationResult.valid;
			if (!isValid.value) finalValidationMessage = validationResult.reason;
			if (isValid.value) providersStore.markProviderAdded(providerId);
		} catch (error) {
			isValid.value = false;
			finalValidationMessage = t("settings.dialogs.onboarding.validationError", { error: errorMessageFrom(error) ?? "Generic error (993b5ad7)" });
		} finally {
			setTimeout(() => {
				isValidating.value--;
				validationMessage.value = finalValidationMessage;
			}, Math.max(0, debounceTime - (performance.now() - startValidationTimestamp)));
		}
	}
	async function runManualTest() {
		if (!providerMetadata.value) return;
		isManualTesting.value = true;
		manualTestMessage.value = "";
		try {
			const config = { ...credentials.value };
			if (config.apiKey) config.apiKey = config.apiKey.trim();
			if (config.baseUrl) config.baseUrl = config.baseUrl.trim();
			const result = await providerMetadata.value.validators.validateProviderConfig(config, { onlyChatPingCheck: true });
			manualTestPassed.value = result.valid;
			if (!result.valid) manualTestMessage.value = result.reason;
		} catch (error) {
			manualTestPassed.value = false;
			manualTestMessage.value = errorMessageFrom(error) ?? "Generic error (e56ae24f)";
		} finally {
			isManualTesting.value = false;
		}
	}
	const AUTH_FIELDS = [
		"apiKey",
		"baseUrl",
		"accountId",
		"apiToken",
		"accessToken"
	];
	const debouncedValidateConfiguration = useDebounceFn(() => {
		const config = credentials.value;
		if (!AUTH_FIELDS.some((field) => {
			const v = config[field];
			return v !== null && v !== void 0 && String(v).trim() !== "";
		})) {
			isValid.value = false;
			validationMessage.value = "";
			isValidating.value = 0;
			return;
		}
		validateConfiguration();
	}, debounceTime);
	onMounted(() => {
		providersStore.initializeProvider(providerId);
		const config = credentials.value;
		if (AUTH_FIELDS.some((field) => {
			const v = config[field];
			return v !== null && v !== void 0 && String(v).trim() !== "";
		})) validateConfiguration();
	});
	watch(credentials, () => {
		debouncedValidateConfiguration();
		manualTestPassed.value = false;
		manualTestMessage.value = "";
	}, { deep: true });
	function handleResetSettings() {
		const defaultOptions = providerMetadata.value?.defaultOptions ? providerMetadata.value.defaultOptions() : {};
		providers.value[providerId] = { ...defaultOptions };
		isValid.value = false;
		validationMessage.value = "";
		isValidating.value = 0;
		manualTestPassed.value = false;
		manualTestMessage.value = "";
	}
	function forceValid() {
		isValid.value = true;
		validationMessage.value = "";
		manualTestPassed.value = true;
		manualTestMessage.value = "";
		providersStore.forceProviderConfigured(providerId);
	}
	return {
		t,
		router,
		providerMetadata,
		apiKey,
		baseUrl,
		accountId,
		isValidating,
		isValid,
		validationMessage,
		handleResetSettings,
		forceValid,
		hasManualValidators,
		isManualTesting,
		manualTestPassed,
		manualTestMessage,
		runManualTest
	};
}
//#endregion
export { useProviderValidation as t };
