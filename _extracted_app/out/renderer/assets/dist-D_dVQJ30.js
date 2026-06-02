import { a as defineEventa, n as defineInvokeEventa } from "./src-CTs6h4Ci-CM-lgz65.js";
//#region ../../packages/electron-eventa/dist/electron-BgIZ3vUy.mjs
var app = {
	isMacOS: defineInvokeEventa("eventa:invoke:electron:app:is-macos"),
	isWindows: defineInvokeEventa("eventa:invoke:electron:app:is-windows"),
	isLinux: defineInvokeEventa("eventa:invoke:electron:app:is-linux"),
	quit: defineInvokeEventa("eventa:invoke:electron:app:quit")
};
defineEventa("eventa:event:electron:app:suspended");
defineEventa("eventa:event:electron:app:resumed");
defineEventa("eventa:event:electron:app:lock-screen"), defineEventa("eventa:event:electron:app:unlock-screen");
defineEventa("eventa:event:electron:screen:cursor-screen-point");
defineInvokeEventa("eventa:event:electron:screen:start-loop-get-cursor-screen-point");
var screen = {
	getAllDisplays: defineInvokeEventa("eventa:invoke:electron:screen:get-all-displays"),
	getPrimaryDisplay: defineInvokeEventa("eventa:invoke:electron:screen:get-primary-display"),
	getCursorScreenPoint: defineInvokeEventa("eventa:invoke:electron:screen:get-cursor-screen-point"),
	dipToScreenPoint: defineInvokeEventa("eventa:invoke:electron:screen:dip-to-screen-point"),
	dipToScreenRect: defineInvokeEventa("eventa:invoke:electron:screen:dip-to-screen-rect"),
	screenToDipPoint: defineInvokeEventa("eventa:invoke:electron:screen:screen-to-dip-point"),
	screenToDipRect: defineInvokeEventa("eventa:invoke:electron:screen:screen-to-dip-rect")
};
var systemPreferences = {
	getMediaAccessStatus: defineInvokeEventa("eventa:invoke:electron:system-preferences:get-media-access-status"),
	askForMediaAccess: defineInvokeEventa("eventa:invoke:electron:system-preferences:ask-for-media-access")
};
defineEventa("eventa:event:electron:window:bounds");
defineInvokeEventa("eventa:event:electron:window:start-loop-get-bounds");
var electron = {
	screen,
	window: {
		getBounds: defineInvokeEventa("eventa:invoke:electron:window:get-bounds"),
		setBounds: defineInvokeEventa("eventa:invoke:electron:window:set-bounds"),
		setIgnoreMouseEvents: defineInvokeEventa("eventa:invoke:electron:window:set-ignore-mouse-events"),
		setVibrancy: defineInvokeEventa("eventa:invoke:electron:window:set-vibrancy"),
		setBackgroundMaterial: defineInvokeEventa("eventa:invoke:electron:window:set-background-material"),
		resize: defineInvokeEventa("eventa:invoke:electron:window:resize"),
		close: defineInvokeEventa("eventa:invoke:electron:window:close")
	},
	systemPreferences,
	app
};
//#endregion
export { electron as t };
