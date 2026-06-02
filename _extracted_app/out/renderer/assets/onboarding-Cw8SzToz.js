import { A as defineComponent, Nt as normalizeClass, O as createVNode, b as computed, jt as unref, ot as watch, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { n as useTheme } from "./src-B9AWYGn3.js";
import { c as onboarding_default$1, s as step_analytics_notice_default } from "./components-BbB614h0.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { a as useElectronEventaInvoke } from "./dist-INtvO99j.js";
import { o as useAuthStore } from "./auth-CumuFchV.js";
import { t as useOnboardingStore } from "./onboarding-C9uQ3dCK.js";
import { r as isPosthogAvailableInBuild } from "./use-analytics-CgPAuwLD.js";
import { D as electronOnboardingClose, l as electronAuthStartLogin } from "./eventa-BjVtX3qO.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/onboarding.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "onboarding-scroll min-h-0 w-full flex flex-1 flex-col overflow-hidden px-10" };
var _hoisted_2 = { class: "onboarding-content min-h-0 flex flex-1 flex-col overflow-hidden" };
var onboarding_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "onboarding",
	setup(__props) {
		const { needsLogin, isAuthenticated } = storeToRefs(useAuthStore());
		const onboardingStore = useOnboardingStore();
		const { isDark } = useTheme();
		const startLogin = useElectronEventaInvoke(electronAuthStartLogin);
		const closeWindow = useElectronEventaInvoke(electronOnboardingClose);
		watch(needsLogin, async (val) => {
			if (val && !isAuthenticated.value) {
				await startLogin();
				needsLogin.value = false;
				await closeWindow();
			}
		});
		const bgClass = computed(() => isDark.value ? "bg-[#0f0f0f]" : "bg-white");
		const extraSteps = computed(() => {
			return isPosthogAvailableInBuild() ? [{
				id: "analytics-notice",
				component: step_analytics_notice_default
			}] : [];
		});
		async function handleSkipped() {
			onboardingStore.markSetupSkipped();
			await closeWindow();
		}
		async function handleConfigured() {
			onboardingStore.markSetupCompleted();
			await closeWindow();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(["onboarding-root h-full min-h-0 w-full flex flex-col overflow-hidden overscroll-none", bgClass.value]) }, [createBaseVNode("div", { class: normalizeClass(["min-h-8 w-full flex-shrink-0 select-none drag-region", bgClass.value]) }, null, 2), createBaseVNode("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [createVNode(unref(onboarding_default$1), {
				"extra-steps": extraSteps.value,
				onSkipped: handleSkipped,
				onConfigured: handleConfigured
			}, null, 8, ["extra-steps"])])])], 2);
		};
	}
});
//#endregion
//#region src/renderer/pages/onboarding.vue
if (typeof route_block_default === "function") route_block_default(onboarding_vue_vue_type_script_setup_true_lang_default);
var onboarding_default = /* @__PURE__ */ _plugin_vue_export_helper_default(onboarding_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-778ff825"]]);
//#endregion
export { onboarding_default as default };
