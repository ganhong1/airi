import { St as ref } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { n as nanoid } from "./index.browser-BEBO2Ea3.js";
//#region ../../packages/stage-ui/src/stores/devtools/websocket-inspector.ts
var useWebSocketInspectorStore = defineStore("devtools:websocket-inspector", () => {
	const history = ref([]);
	const isEnabled = ref(true);
	const maxHistory = ref(1e3);
	function add(direction, event) {
		if (!isEnabled.value) return;
		history.value.unshift({
			id: nanoid(),
			timestamp: Date.now(),
			direction,
			event
		});
		if (history.value.length > maxHistory.value) history.value.pop();
	}
	function clear() {
		history.value = [];
	}
	return {
		history,
		isEnabled,
		maxHistory,
		add,
		clear
	};
});
//#endregion
export { useWebSocketInspectorStore as t };
