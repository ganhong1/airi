const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./effect-Df2gY8Wx-MbOafUz-.js","./preload-helper-CAFPKyFO.js","./sury-BoOvxlMw-F21yvj7b.js","./valibot-_ibN3zSD-Bnv1E8ue.js","./zod-DjyNjMBF-CnELZ7pz.js"])))=>i.map(i=>d[i]);
import { t as __vitePreload } from "./preload-helper-CAFPKyFO.js";
//#region ../../node_modules/.pnpm/xsschema@0.5.0-beta.2_@vali_3ef3a46186c4bd7bef999457e80ed52e/node_modules/xsschema/dist/index-DoHiaFQM.js
var strictJsonSchema = (schema) => ({
	...schema,
	additionalProperties: false,
	properties: schema.properties != null ? Object.fromEntries(Object.entries(schema.properties).map(([k, v]) => [k, v != null && typeof v === "object" && "type" in v && v.type === "object" ? strictJsonSchema(v) : v])) : schema.properties
});
var isStandardJSONSchemaV1 = (schema) => "jsonSchema" in schema["~standard"];
var missingDependenciesUrl = "https://xsai.js.org/docs/packages-top/xsschema#missing-dependencies";
var tryImport = async (result, name) => {
	try {
		return await result;
	} catch {
		throw new Error(`xsschema: Missing dependencies "${name}". see ${missingDependenciesUrl}`);
	}
};
var getToJsonSchemaFn = async (vendor) => {
	switch (vendor) {
		case "arktype": return __vitePreload(async () => {
			const { getToJsonSchemaFn: getToJsonSchemaFn2 } = await import("./arktype-C-GObzDh-Bqm0OPhd.js");
			return { getToJsonSchemaFn: getToJsonSchemaFn2 };
		}, [], import.meta.url).then(async ({ getToJsonSchemaFn: getToJsonSchemaFn2 }) => getToJsonSchemaFn2());
		case "effect": return __vitePreload(async () => {
			const { getToJsonSchemaFn: getToJsonSchemaFn2 } = await import("./effect-Df2gY8Wx-MbOafUz-.js");
			return { getToJsonSchemaFn: getToJsonSchemaFn2 };
		}, __vite__mapDeps([0,1]), import.meta.url).then(async ({ getToJsonSchemaFn: getToJsonSchemaFn2 }) => getToJsonSchemaFn2());
		case "sury": return __vitePreload(async () => {
			const { getToJsonSchemaFn: getToJsonSchemaFn2 } = await import("./sury-BoOvxlMw-F21yvj7b.js");
			return { getToJsonSchemaFn: getToJsonSchemaFn2 };
		}, __vite__mapDeps([2,1]), import.meta.url).then(async ({ getToJsonSchemaFn: getToJsonSchemaFn2 }) => getToJsonSchemaFn2());
		case "valibot": return __vitePreload(async () => {
			const { getToJsonSchemaFn: getToJsonSchemaFn2 } = await import("./valibot-_ibN3zSD-Bnv1E8ue.js");
			return { getToJsonSchemaFn: getToJsonSchemaFn2 };
		}, __vite__mapDeps([3,1]), import.meta.url).then(async ({ getToJsonSchemaFn: getToJsonSchemaFn2 }) => getToJsonSchemaFn2());
		case "zod": return __vitePreload(async () => {
			const { getToJsonSchemaFn: getToJsonSchemaFn2 } = await import("./zod-DjyNjMBF-CnELZ7pz.js");
			return { getToJsonSchemaFn: getToJsonSchemaFn2 };
		}, __vite__mapDeps([4,1]), import.meta.url).then(async ({ getToJsonSchemaFn: getToJsonSchemaFn2 }) => getToJsonSchemaFn2());
		default: throw new Error(`xsschema: Unsupported schema vendor "${vendor}". see https://xsai.js.org/docs/packages-top/xsschema#unsupported-schema-vendor`);
	}
};
var toJsonSchema = async (schema) => isStandardJSONSchemaV1(schema) ? schema["~standard"].jsonSchema.input({ target: "draft-07" }) : getToJsonSchemaFn(schema["~standard"].vendor).then(async (toJsonSchema2) => toJsonSchema2(schema));
var validate = async (schema, input) => {
	let result = schema["~standard"].validate(input);
	if (result instanceof Promise) result = await result;
	if (result.issues) throw new Error(JSON.stringify(result.issues, null, 2));
	return result.value;
};
//#endregion
export { validate as a, tryImport as i, strictJsonSchema as n, toJsonSchema as r, missingDependenciesUrl as t };
