const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./core-C_RLFd3G.js","./core-vpIqDMRI.js"])))=>i.map(i=>d[i]);
import { t as __vitePreload } from "./preload-helper-CAFPKyFO.js";
import { t as missingDependenciesUrl } from "./index-DoHiaFQM-Cn19NLxY.js";
//#region ../../node_modules/.pnpm/xsschema@0.5.0-beta.2_@vali_3ef3a46186c4bd7bef999457e80ed52e/node_modules/xsschema/dist/zod-DjyNjMBF.js
var getToJsonSchemaFn = async () => {
	let zodV4toJSONSchema = (_schema) => {
		throw new Error(`xsschema: Missing zod v4 dependencies "zod". see ${missingDependenciesUrl}`);
	};
	let zodV3ToJSONSchema = (_schema) => {
		throw new Error(`xsschema: Missing zod v3 dependencies "zod-to-json-schema". see ${missingDependenciesUrl}`);
	};
	try {
		const { toJSONSchema } = await __vitePreload(async () => {
			const { toJSONSchema } = await import("./core-C_RLFd3G.js");
			return { toJSONSchema };
		}, __vite__mapDeps([0,1]), import.meta.url);
		zodV4toJSONSchema = ((schema) => toJSONSchema(schema, { target: "draft-7" }));
	} catch (err) {
		if (err instanceof Error) console.error(err.message);
	}
	try {
		const { zodToJsonSchema } = await __vitePreload(async () => {
			const { zodToJsonSchema } = await import("./esm-CPv6rRv0.js");
			return { zodToJsonSchema };
		}, [], import.meta.url);
		zodV3ToJSONSchema = zodToJsonSchema;
	} catch (err) {
		if (err instanceof Error) console.error(err.message);
	}
	return async (schema) => {
		if ("_zod" in schema) return zodV4toJSONSchema(schema);
		else return zodV3ToJSONSchema(schema);
	};
};
//#endregion
export { getToJsonSchemaFn };
