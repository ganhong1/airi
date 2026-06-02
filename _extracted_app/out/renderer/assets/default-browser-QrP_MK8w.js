//#region ../../node_modules/.pnpm/@proj-airi+duckdb-wasm@0.5._8417343867000173fa6f1a73b9d3d1f1/node_modules/@proj-airi/duckdb-wasm/dist/bundles/default-browser.mjs
function getBundles() {
	return {
		mvp: {
			mainModule: "./duckdb-mvp.wasm",
			mainWorker: "./duckdb-browser-mvp.worker.js"
		},
		eh: {
			mainModule: "./duckdb-eh.wasm",
			mainWorker: "./duckdb-browser-eh.worker.js"
		},
		coi: {
			mainModule: "./duckdb-coi.wasm",
			mainWorker: "./duckdb-browser-coi.worker.js",
			pthreadWorker: "./duckdb-browser-coi.pthread.worker.js"
		}
	};
}
//#endregion
export { getBundles };
