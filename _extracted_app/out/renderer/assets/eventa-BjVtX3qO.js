import { n as defineInvokeEventa, o as defineEventa } from "./src-CTs6h4Ci-FQd70Q66.js";
import { a as defineEventa$1, n as defineInvokeEventa$1 } from "./src-CTs6h4Ci-CM-lgz65.js";
import "./dist-D_dVQJ30.js";
//#region src/shared/eventa/plugin/assets.ts
var electronPluginGetAssetBaseUrl = defineInvokeEventa("eventa:invoke:electron:plugins:asset-base-url");
//#endregion
//#region src/shared/eventa/plugin/capabilities.ts
var pluginProtocolListProvidersEventName = "proj-airi:plugin-sdk:apis:protocol:resources:providers:list-providers";
var pluginProtocolListProviders = defineInvokeEventa(pluginProtocolListProvidersEventName);
var electronPluginUpdateCapability = defineInvokeEventa("eventa:invoke:electron:plugins:capability:update");
//#endregion
//#region src/shared/eventa/plugin/host.ts
var electronPluginList = defineInvokeEventa("eventa:invoke:electron:plugins:list");
var electronPluginSetEnabled = defineInvokeEventa("eventa:invoke:electron:plugins:set-enabled");
var electronPluginSetAutoReload = defineInvokeEventa("eventa:invoke:electron:plugins:set-auto-reload");
var electronPluginLoadEnabled = defineInvokeEventa("eventa:invoke:electron:plugins:load-enabled");
var electronPluginLoad = defineInvokeEventa("eventa:invoke:electron:plugins:load");
var electronPluginUnload = defineInvokeEventa("eventa:invoke:electron:plugins:unload");
var electronPluginInspect = defineInvokeEventa("eventa:invoke:electron:plugins:inspect");
defineInvokeEventa("eventa:invoke:electron:plugins:tools:list");
var electronPluginListXsaiTools = defineInvokeEventa("eventa:invoke:electron:plugins:tools:list-xsai");
var electronPluginInvokeTool = defineInvokeEventa("eventa:invoke:electron:plugins:tools:invoke");
defineEventa$1("eventa:event:electron:auto-updater:state-changed");
defineInvokeEventa$1("eventa:invoke:electron:auto-updater:get-state"), defineInvokeEventa$1("eventa:invoke:electron:auto-updater:check-for-updates"), defineInvokeEventa$1("eventa:invoke:electron:auto-updater:download-update"), defineInvokeEventa$1("eventa:invoke:electron:auto-updater:quit-and-install");
//#endregion
//#region src/shared/eventa/index.ts
var electronStartTrackMousePosition = defineInvokeEventa("eventa:invoke:electron:start-tracking-mouse-position");
var electronStartDraggingWindow = defineInvokeEventa("eventa:invoke:electron:start-dragging-window");
var electronOpenMainDevtools = defineInvokeEventa("eventa:invoke:electron:windows:main:devtools:open");
var electronOpenSettings = defineInvokeEventa("eventa:invoke:electron:windows:settings:open");
var electronSettingsNavigate = defineEventa("eventa:event:electron:windows:settings:navigate");
var electronOpenChat = defineInvokeEventa("eventa:invoke:electron:windows:chat:open");
defineInvokeEventa("eventa:invoke:electron:windows:settings:devtools:open");
var electronOpenDevtoolsWindow = defineInvokeEventa("eventa:invoke:electron:windows:devtools:open");
var electronGetServerChannelConfig = defineInvokeEventa("eventa:invoke:electron:server-channel:get-config");
var electronApplyServerChannelConfig = defineInvokeEventa("eventa:invoke:electron:server-channel:apply-config");
var electronGetServerChannelQrPayload = defineInvokeEventa("eventa:invoke:electron:server-channel:get-qr-payload");
var electronGetUpdaterPreferences = defineInvokeEventa("eventa:invoke:electron:auto-updater:get-preferences");
var electronSetUpdaterPreferences = defineInvokeEventa("eventa:invoke:electron:auto-updater:set-preferences");
var getDesktopOverlayReadinessContract = defineInvokeEventa("eventa:invoke:electron:windows:desktop-overlay:get-readiness");
var captionIsFollowingWindowChanged = defineEventa("eventa:event:electron:windows:caption-overlay:is-following-window-changed");
var captionGetIsFollowingWindow = defineInvokeEventa("eventa:invoke:electron:windows:caption-overlay:get-is-following-window");
function createRequestWindowEventa(namespace) {
	const prefix = (name) => `eventa:${name}:electron:windows:${namespace}`;
	return {
		openWindow: defineInvokeEventa(prefix("invoke:open")),
		windowAction: defineInvokeEventa(prefix("invoke:action")),
		pageMounted: defineInvokeEventa(prefix("invoke:page-mounted")),
		pageUnmounted: defineInvokeEventa(prefix("invoke:page-unmounted"))
	};
}
var noticeWindowEventa = createRequestWindowEventa("notice");
var electronMcpOpenConfigFile = defineInvokeEventa("eventa:invoke:electron:mcp:open-config-file");
var electronMcpApplyAndRestart = defineInvokeEventa("eventa:invoke:electron:mcp:apply-and-restart");
var electronMcpGetRuntimeStatus = defineInvokeEventa("eventa:invoke:electron:mcp:get-runtime-status");
var electronMcpListTools = defineInvokeEventa("eventa:invoke:electron:mcp:list-tools");
var electronMcpCallTool = defineInvokeEventa("eventa:invoke:electron:mcp:call-tool");
var electronMcpReadConfigText = defineInvokeEventa("eventa:invoke:electron:mcp:read-config-text");
var electronMcpWriteConfigText = defineInvokeEventa("eventa:invoke:electron:mcp:write-config-text");
var electronMcpTestServer = defineInvokeEventa("eventa:invoke:electron:mcp:test-server");
var widgetsOpenWindow = defineInvokeEventa("eventa:invoke:electron:windows:widgets:open");
var widgetsHideWindow = defineInvokeEventa("eventa:invoke:electron:windows:widgets:hide");
var widgetsAdd = defineInvokeEventa("eventa:invoke:electron:windows:widgets:add");
var widgetsRemove = defineInvokeEventa("eventa:invoke:electron:windows:widgets:remove");
var widgetsClear = defineInvokeEventa("eventa:invoke:electron:windows:widgets:clear");
var widgetsUpdate = defineInvokeEventa("eventa:invoke:electron:windows:widgets:update");
var widgetsFetch = defineInvokeEventa("eventa:invoke:electron:windows:widgets:fetch");
var widgetsPrepareWindow = defineInvokeEventa("eventa:invoke:electron:windows:widgets:prepare");
var widgetsIframePublish = defineInvokeEventa("eventa:invoke:electron:windows:widgets:iframe-publish");
defineInvokeEventa("eventa:invoke:electron:window:close");
var electronWindowLifecycleChanged = defineEventa("eventa:event:electron:window:lifecycle-changed");
var electronGetWindowLifecycleState = defineInvokeEventa("eventa:invoke:electron:window:get-lifecycle-state");
var electronWindowSetAlwaysOnTop = defineInvokeEventa("eventa:invoke:electron:window:set-always-on-top");
var electronAppOpenUserDataFolder = defineInvokeEventa("eventa:invoke:electron:app:open-user-data-folder");
var electronAppQuit = defineInvokeEventa("eventa:invoke:electron:app:quit");
var electronGodotStageStart = defineInvokeEventa("eventa:invoke:electron:godot-stage:start");
var electronGodotStageStop = defineInvokeEventa("eventa:invoke:electron:godot-stage:stop");
var electronGodotStageGetStatus = defineInvokeEventa("eventa:invoke:electron:godot-stage:get-status");
var electronGodotStageApplySceneInput = defineInvokeEventa("eventa:invoke:electron:godot-stage:apply-scene-input");
var electronGodotStageStatusChanged = defineEventa("eventa:event:electron:godot-stage:status-changed");
defineInvokeEventa("eventa:invoke:electron:shortcut:register");
defineInvokeEventa("eventa:invoke:electron:shortcut:unregister");
defineInvokeEventa("eventa:invoke:electron:shortcut:unregister-all");
defineInvokeEventa("eventa:invoke:electron:shortcut:list");
defineEventa("eventa:event:electron:shortcut:triggered");
var stageThreeRuntimeTraceForwardedEvent = defineEventa("eventa:event:stage-three-runtime-trace:forwarded");
var stageThreeRuntimeTraceRemoteEnableEvent = defineEventa("eventa:event:stage-three-runtime-trace:remote-enable");
var stageThreeRuntimeTraceRemoteDisableEvent = defineEventa("eventa:event:stage-three-runtime-trace:remote-disable");
var widgetsRenderEvent = defineEventa("eventa:event:electron:windows:widgets:render");
var widgetsRemoveEvent = defineEventa("eventa:event:electron:windows:widgets:remove");
var widgetsClearEvent = defineEventa("eventa:event:electron:windows:widgets:clear");
var widgetsUpdateEvent = defineEventa("eventa:event:electron:windows:widgets:update");
var electronOnboardingClose = defineInvokeEventa("eventa:invoke:electron:windows:onboarding:close");
var electronOpenOnboarding = defineInvokeEventa("eventa:invoke:electron:windows:onboarding:open");
var electronAuthStartLogin = defineInvokeEventa("eventa:invoke:electron:auth:start-login");
var electronAuthCallback = defineEventa("eventa:event:electron:auth:callback");
var electronAuthCallbackError = defineEventa("eventa:event:electron:auth:callback-error");
var electronAuthLogout = defineInvokeEventa("eventa:invoke:electron:auth:logout");
var i18nSetLocale = defineInvokeEventa("eventa:invoke:electron:i18n:set-locale");
defineInvokeEventa("eventa:invoke:electron:i18n:get-locale");
//#endregion
export { widgetsRemove as $, electronOpenMainDevtools as A, i18nSetLocale as B, electronMcpOpenConfigFile as C, electronOnboardingClose as D, electronMcpWriteConfigText as E, electronStartDraggingWindow as F, widgetsAdd as G, stageThreeRuntimeTraceForwardedEvent as H, electronStartTrackMousePosition as I, widgetsFetch as J, widgetsClear as K, electronWindowLifecycleChanged as L, electronOpenSettings as M, electronSetUpdaterPreferences as N, electronOpenChat as O, electronSettingsNavigate as P, widgetsPrepareWindow as Q, electronWindowSetAlwaysOnTop as R, electronMcpListTools as S, electronMcpTestServer as T, stageThreeRuntimeTraceRemoteDisableEvent as U, noticeWindowEventa as V, stageThreeRuntimeTraceRemoteEnableEvent as W, widgetsIframePublish as X, widgetsHideWindow as Y, widgetsOpenWindow as Z, electronGodotStageStatusChanged as _, electronApplyServerChannelConfig as a, electronPluginListXsaiTools as at, electronMcpCallTool as b, electronAuthLogout as c, electronPluginLoad as ct, electronGetServerChannelQrPayload as d, electronPluginSetEnabled as dt, widgetsRemoveEvent as et, electronGetUpdaterPreferences as f, electronPluginUnload as ft, electronGodotStageStart as g, electronPluginGetAssetBaseUrl as gt, electronGodotStageGetStatus as h, pluginProtocolListProvidersEventName as ht, electronAppQuit as i, electronPluginInvokeTool as it, electronOpenOnboarding as j, electronOpenDevtoolsWindow as k, electronAuthStartLogin as l, electronPluginLoadEnabled as lt, electronGodotStageApplySceneInput as m, pluginProtocolListProviders as mt, captionIsFollowingWindowChanged as n, widgetsUpdate as nt, electronAuthCallback as o, electronPluginInspect as ot, electronGetWindowLifecycleState as p, electronPluginUpdateCapability as pt, widgetsClearEvent as q, electronAppOpenUserDataFolder as r, widgetsUpdateEvent as rt, electronAuthCallbackError as s, electronPluginList as st, captionGetIsFollowingWindow as t, widgetsRenderEvent as tt, electronGetServerChannelConfig as u, electronPluginSetAutoReload as ut, electronGodotStageStop as v, electronMcpReadConfigText as w, electronMcpGetRuntimeStatus as x, electronMcpApplyAndRestart as y, getDesktopOverlayReadinessContract as z };
