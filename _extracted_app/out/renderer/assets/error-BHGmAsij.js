//#region ../../node_modules/.pnpm/@moeru+std@0.1.0-beta.17/node_modules/@moeru/std/dist/error/index.js
var isErrorLike = (err) => {
	if (err == null) return false;
	if (err instanceof Error) return true;
	if (typeof err !== "object") return false;
	return "name" in err && typeof err.name === "string" && "message" in err && typeof err.message === "string";
};
var errorNameFrom = (err) => isErrorLike(err) ? err.name : void 0;
var errorMessageFrom = (err) => isErrorLike(err) ? err.message : void 0;
var errorStackFrom = (err) => isErrorLike(err) ? err.stack ?? new Error(errorMessageFrom(err)).stack : void 0;
var errorCauseFrom = (err) => {
	if (!isErrorLike(err) || err.cause == null) return void 0;
	return err.cause;
};
//#endregion
export { errorStackFrom as i, errorMessageFrom as n, errorNameFrom as r, errorCauseFrom as t };
