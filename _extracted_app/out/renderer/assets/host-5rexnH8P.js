//#region src/renderer/widgets/extension-ui/host.ts
var extensionUiDispatchReservedPropKeys = new Set([
	"modelValue",
	"module",
	"moduleConfig",
	"model-value",
	"module-config"
]);
var extensionUiRenderReservedPropKeys = new Set(["title", ...extensionUiDispatchReservedPropKeys]);
function sanitizeExtensionUiProps(record, reservedKeys) {
	return Object.fromEntries(Object.entries(record).filter(([key]) => !reservedKeys.has(key)));
}
function sanitizeExtensionUiDispatchProps(record) {
	return sanitizeExtensionUiProps(record, extensionUiDispatchReservedPropKeys);
}
function sanitizeExtensionUiRenderProps(record) {
	return sanitizeExtensionUiProps(record, extensionUiRenderReservedPropKeys);
}
function canRenderExtensionUi(options) {
	return Boolean(options.moduleSnapshot && (options.iframeSrc || options.iframeSrcdoc) && !options.loading && !options.error && !options.iframeLoadError && !options.iframeMountError);
}
//#endregion
export { sanitizeExtensionUiDispatchProps as n, sanitizeExtensionUiRenderProps as r, canRenderExtensionUi as t };
