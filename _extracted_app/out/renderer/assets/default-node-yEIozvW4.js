const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./__vite-browser-external-CB6SNOrv.js","./__vite-browser-external-CyyXBCP1.js","./chunk-CZjH_9Fs.js"])))=>i.map(i=>d[i]);
import { i as __toESM } from "./chunk-CZjH_9Fs.js";
import { t as __vitePreload } from "./preload-helper-CAFPKyFO.js";
//#region ../../node_modules/.pnpm/@proj-airi+duckdb-wasm@0.5._8417343867000173fa6f1a73b9d3d1f1/node_modules/@proj-airi/duckdb-wasm/dist/bundles/default-node.mjs
async function getBundles() {
	const { createRequire } = await __vitePreload(async () => {
		const { createRequire } = await import("./__vite-browser-external-CB6SNOrv.js").then((m) => /* @__PURE__ */ __toESM(m.default, 1));
		return { createRequire };
	}, __vite__mapDeps([0,1,2]), import.meta.url);
	const { dirname, resolve } = await __vitePreload(async () => {
		const { dirname, resolve } = await import("./__vite-browser-external-CB6SNOrv.js").then((m) => /* @__PURE__ */ __toESM(m.default, 1));
		return {
			dirname,
			resolve
		};
	}, __vite__mapDeps([0,1,2]), import.meta.url);
	const DUCKDB_DIST = dirname(createRequire(import.meta.url).resolve("@duckdb/duckdb-wasm"));
	return {
		mvp: {
			mainModule: resolve(DUCKDB_DIST, "./duckdb-mvp.wasm"),
			mainWorker: resolve(DUCKDB_DIST, "./duckdb-node-mvp.worker.cjs")
		},
		eh: {
			mainModule: resolve(DUCKDB_DIST, "./duckdb-eh.wasm"),
			mainWorker: resolve(DUCKDB_DIST, "./duckdb-node-eh.worker.cjs")
		}
	};
}
//#endregion
export { getBundles };
