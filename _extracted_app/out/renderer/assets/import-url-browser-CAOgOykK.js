import { n as duckdb_eh_default, t as duckdb_mvp_default } from "./duckdb-mvp-DYFN4wN8.js";
//#region ../../node_modules/.pnpm/@duckdb+duckdb-wasm@1.29.1-dev68.0/node_modules/@duckdb/duckdb-wasm/dist/duckdb-browser-eh.worker.js?url
var duckdb_browser_eh_worker_default = "" + new URL("duckdb-browser-eh.worker-B2xnDV1H.js", import.meta.url).href;
//#endregion
//#region ../../node_modules/.pnpm/@duckdb+duckdb-wasm@1.29.1-dev68.0/node_modules/@duckdb/duckdb-wasm/dist/duckdb-browser-mvp.worker.js?url
var duckdb_browser_mvp_worker_default = "" + new URL("duckdb-browser-mvp.worker-DCs3_EjR.js", import.meta.url).href;
//#endregion
//#region ../../node_modules/.pnpm/@duckdb+duckdb-wasm@1.29.1-dev68.0/node_modules/@duckdb/duckdb-wasm/dist/duckdb-coi.wasm?url
var duckdb_coi_default = "" + new URL("duckdb-coi-CSr8FQO4.wasm", import.meta.url).href;
//#endregion
//#region ../../node_modules/.pnpm/@duckdb+duckdb-wasm@1.29.1-dev68.0/node_modules/@duckdb/duckdb-wasm/dist/duckdb-browser-coi.worker.js?url
var duckdb_browser_coi_worker_default = "" + new URL("duckdb-browser-coi.worker-Ji2I_m5s.js", import.meta.url).href;
//#endregion
//#region ../../node_modules/.pnpm/@duckdb+duckdb-wasm@1.29.1-dev68.0/node_modules/@duckdb/duckdb-wasm/dist/duckdb-browser-coi.pthread.worker.js?url
var duckdb_browser_coi_pthread_worker_default = "" + new URL("duckdb-browser-coi.pthread.worker-WD1J30pV.js", import.meta.url).href;
//#endregion
//#region ../../node_modules/.pnpm/@proj-airi+duckdb-wasm@0.5._8417343867000173fa6f1a73b9d3d1f1/node_modules/@proj-airi/duckdb-wasm/dist/bundles/import-url-browser.mjs
function getImportUrlBundles() {
	return {
		mvp: {
			mainModule: duckdb_mvp_default,
			mainWorker: duckdb_browser_mvp_worker_default
		},
		eh: {
			mainModule: duckdb_eh_default,
			mainWorker: duckdb_browser_eh_worker_default
		},
		coi: {
			mainModule: duckdb_coi_default,
			mainWorker: duckdb_browser_coi_worker_default,
			pthreadWorker: duckdb_browser_coi_pthread_worker_default
		}
	};
}
//#endregion
export { getImportUrlBundles as t };
