import { n as duckdb_eh_default, t as duckdb_mvp_default } from "./duckdb-mvp-DYFN4wN8.js";
//#region ../../node_modules/.pnpm/@duckdb+duckdb-wasm@1.29.1-dev68.0/node_modules/@duckdb/duckdb-wasm/dist/duckdb-node-eh.worker.cjs?url
var duckdb_node_eh_worker_default = "" + new URL("duckdb-node-eh.worker-JckteRwc.cjs", import.meta.url).href;
//#endregion
//#region ../../node_modules/.pnpm/@duckdb+duckdb-wasm@1.29.1-dev68.0/node_modules/@duckdb/duckdb-wasm/dist/duckdb-node-mvp.worker.cjs?url
var duckdb_node_mvp_worker_default = "" + new URL("duckdb-node-mvp.worker-GMEh9yNX.cjs", import.meta.url).href;
//#endregion
//#region ../../node_modules/.pnpm/@proj-airi+duckdb-wasm@0.5._8417343867000173fa6f1a73b9d3d1f1/node_modules/@proj-airi/duckdb-wasm/dist/bundles/import-url-node.mjs
function transformUrl(url) {
	if (url.startsWith("/@fs/")) return url.replace("/@fs/", "file://");
	return url;
}
async function getImportUrlBundles() {
	return {
		mvp: {
			mainModule: transformUrl(duckdb_mvp_default),
			mainWorker: transformUrl(duckdb_node_mvp_worker_default)
		},
		eh: {
			mainModule: transformUrl(duckdb_eh_default),
			mainWorker: transformUrl(duckdb_node_eh_worker_default)
		}
	};
}
//#endregion
export { getImportUrlBundles };
