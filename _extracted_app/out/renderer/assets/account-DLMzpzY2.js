import { A as defineComponent, S as createBlock, q as openBlock } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { s as useRouter } from "./vue-router-CDAOT5pG.js";
import { a as useElectronEventaInvoke } from "./dist-INtvO99j.js";
import { a as signOut } from "./auth-CumuFchV.js";
import { c as electronAuthLogout, l as electronAuthStartLogin } from "./eventa-BjVtX3qO.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as account_settings_page_default } from "./account-settings-page-CtRLkFQx.js";
//#region src/renderer/pages/settings/account/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const router = useRouter();
		const startLogin = useElectronEventaInvoke(electronAuthStartLogin);
		const logout = useElectronEventaInvoke(electronAuthLogout);
		async function handleLogin() {
			await startLogin();
		}
		async function handleLogout() {
			await signOut();
			await logout();
			router.push("/settings");
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(account_settings_page_default, {
				onLogin: handleLogin,
				onLogout: handleLogout
			});
		};
	}
});
//#endregion
//#region src/renderer/pages/settings/account/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var account_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { account_default as default };
