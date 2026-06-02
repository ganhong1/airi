import { t as __vitePreload } from "./preload-helper-CAFPKyFO.js";
import { i as tryImport } from "./index-DoHiaFQM-Cn19NLxY.js";
//#region ../../node_modules/.pnpm/xsschema@0.5.0-beta.2_@vali_3ef3a46186c4bd7bef999457e80ed52e/node_modules/xsschema/dist/valibot-_ibN3zSD.js
var getToJsonSchemaFn = async () => {
	const { toJsonSchema } = await tryImport(__vitePreload(() => import("./dist-DG4yXmXr.js"), [], import.meta.url), "@valibot/to-json-schema");
	return (schema) => toJsonSchema(schema);
};
//#endregion
export { getToJsonSchemaFn };
