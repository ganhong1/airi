import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { _ as useLocalStorage } from "./dist-BtQB_GF6.js";
//#region src/renderer/stores/controls-island.ts
var useControlsIslandStore = defineStore("controls-island", () => {
	const fadeOnHoverEnabled = useLocalStorage("controls-island/fade-on-hover-enabled", false);
	const dontShowItAgainNoticeFadeOnHover = useLocalStorage("preferences/dont-show-it-again/notice/fade-on-hover", false);
	function enableFadeOnHover() {
		fadeOnHoverEnabled.value = true;
	}
	function disableFadeOnHover() {
		fadeOnHoverEnabled.value = false;
	}
	return {
		fadeOnHoverEnabled,
		dontShowItAgainNoticeFadeOnHover,
		enableFadeOnHover,
		disableFadeOnHover
	};
});
//#endregion
export { useControlsIslandStore as t };
