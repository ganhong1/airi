//#region ../../node_modules/.pnpm/es-toolkit@1.43.0/node_modules/es-toolkit/dist/math/clamp.mjs
function clamp(value, bound1, bound2) {
	if (bound2 == null) return Math.min(value, bound1);
	return Math.min(Math.max(value, bound1), bound2);
}
//#endregion
export { clamp as t };
