import { A as defineComponent, C as createCommentVNode, Et as toRaw, H as onBeforeUnmount, It as toDisplayString, Nt as normalizeClass, Tt as shallowRef, b as computed, jt as unref, ot as watch, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { a as createContext$1, c as defineOutboundEventa, i as and, l as matchBy, o as defineEventa, s as defineInboundEventa, u as nanoid } from "./src-CTs6h4Ci-FQd70Q66.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { a as unrefElement } from "./dist-BtQB_GF6.js";
import { a as useElectronEventaInvoke } from "./dist-INtvO99j.js";
import { X as widgetsIframePublish, gt as electronPluginGetAssetBaseUrl, ot as electronPluginInspect } from "./eventa-BjVtX3qO.js";
import { r as sanitizeExtensionUiRenderProps, t as canRenderExtensionUi } from "./host-5rexnH8P.js";
//#region ../../node_modules/.pnpm/es-toolkit@1.45.1/node_modules/es-toolkit/dist/predicate/isPlainObject.mjs
function isPlainObject(value) {
	if (!value || typeof value !== "object") return false;
	const proto = Object.getPrototypeOf(value);
	if (!(proto === null || proto === Object.prototype || Object.getPrototypeOf(proto) === null)) return false;
	return Object.prototype.toString.call(value) === "[object Object]";
}
//#endregion
//#region src/renderer/widgets/extension-ui/composables/use-extension-ui-for-module.ts
function firstString(...values) {
	for (const value of values) {
		if (typeof value !== "string") continue;
		const normalized = value.trim();
		if (normalized) return normalized;
	}
}
var trailingSlashesPattern = /\/+$/;
var mountedPluginAssetPathPrefix = "/_airi/extensions/";
/**
* Resolves the inspected extension UI module snapshot and derives iframe-facing config for the host.
*
* Use when:
* - A widget host needs to inspect one plugin module by id before mounting its iframe
* - Host code needs normalized `src` / `srcdoc` values and loopback asset URL resolution
*
* Expects:
* - `moduleId` is the current extension module identifier when one is selected
* - `inspectPluginHost` returns the latest module snapshot list from the Electron bridge
* - `getPluginAssetBaseUrl` returns the loopback asset base URL when the asset server is available
*
* Returns:
* - Reactive loading and error state for module inspection
* - The resolved module snapshot and normalized iframe configuration values
*/
function useExtensionUIForModule(options) {
	const loading = shallowRef(false);
	const error = shallowRef();
	const moduleSnapshot = shallowRef();
	const pluginAssetBaseUrl = shallowRef();
	let requestVersion = 0;
	async function refreshPluginAssetBaseUrl() {
		try {
			pluginAssetBaseUrl.value = await options.getPluginAssetBaseUrl();
		} catch {
			pluginAssetBaseUrl.value = void 0;
		}
	}
	watch(options.moduleId, async (nextModuleId) => {
		const currentRequestVersion = ++requestVersion;
		loading.value = true;
		error.value = void 0;
		moduleSnapshot.value = void 0;
		await refreshPluginAssetBaseUrl();
		if (!nextModuleId) {
			if (currentRequestVersion === requestVersion) {
				loading.value = false;
				error.value = "Missing extension UI module id.";
			}
			return;
		}
		try {
			const snapshot = await options.inspectPluginHost();
			if (currentRequestVersion !== requestVersion) return;
			moduleSnapshot.value = snapshot.modules.find((module) => module.moduleId === nextModuleId);
			if (!moduleSnapshot.value) error.value = `Extension UI module "${nextModuleId}" is not registered.`;
		} catch (cause) {
			if (currentRequestVersion !== requestVersion) return;
			error.value = errorMessageFrom(cause) || "Failed to inspect extension UI modules.";
		} finally {
			if (currentRequestVersion === requestVersion) loading.value = false;
		}
	}, { immediate: true });
	const moduleConfig = computed(() => isPlainObject(moduleSnapshot.value?.config) ? moduleSnapshot.value.config : {});
	const widgetConfig = computed(() => isPlainObject(moduleConfig.value.widget) ? moduleConfig.value.widget : {});
	const iframeConfig = computed(() => isPlainObject(widgetConfig.value.iframe) ? widgetConfig.value.iframe : {});
	const iframeSrc = computed(() => firstString(iframeConfig.value.src, widgetConfig.value.iframeSrc, moduleConfig.value.iframeSrc));
	const iframeSrcdoc = computed(() => firstString(iframeConfig.value.srcdoc, widgetConfig.value.iframeSrcdoc, moduleConfig.value.iframeSrcdoc));
	const resolvedIframeSrc = computed(() => {
		const src = iframeSrc.value;
		if (!src) return;
		if (src.startsWith(mountedPluginAssetPathPrefix)) {
			const baseUrl = pluginAssetBaseUrl.value;
			if (!baseUrl) return;
			return new URL(src, `${baseUrl.replace(trailingSlashesPattern, "")}/`).toString();
		}
		return src;
	});
	return {
		loading,
		error,
		moduleSnapshot,
		moduleConfig,
		widgetConfig,
		iframeConfig,
		iframeSrc,
		iframeSrcdoc,
		resolvedIframeSrc,
		iframeMountError: computed(() => {
			if (!iframeSrc.value?.startsWith(mountedPluginAssetPathPrefix)) return;
			if (resolvedIframeSrc.value) return;
			return "Plugin asset loopback server is unavailable.";
		}),
		pluginAssetBaseUrl,
		refreshPluginAssetBaseUrl
	};
}
//#endregion
//#region ../../node_modules/.pnpm/@moeru+eventa@1.0.0-beta.4__633d89d8f2c00e537b278cf76b94de0b/node_modules/@moeru/eventa/dist/adapters/window-message/index.mjs
function generatePayload(type, payload) {
	return {
		id: nanoid(),
		type,
		payload
	};
}
function parsePayload(data) {
	return data;
}
var errorEvent = { ...defineEventa() };
function withRemoval(currentWindow, type, listener) {
	currentWindow.addEventListener(type, listener);
	return { remove: () => {
		currentWindow.removeEventListener(type, listener);
	} };
}
function isEnvelope(value, channel) {
	return typeof value === "object" && value !== null && "__eventa" in value && value.__eventa === true && "channel" in value && value.channel === channel && "sourceId" in value && typeof value.sourceId === "string" && "payload" in value && typeof value.payload === "object" && value.payload !== null;
}
function matchOrigin(expectedOrigin, origin) {
	if (typeof expectedOrigin === "function") return expectedOrigin(origin);
	return expectedOrigin === origin;
}
function createContext(options) {
	const ctx = createContext$1();
	const sourceId = crypto.randomUUID();
	const { messageEvents: message = true, messageErrorEvents: messageError = true } = options;
	const cleanupRemoval = [];
	ctx.on(and(matchBy((e) => e._flowDirection === "outbound" || !e._flowDirection), matchBy("*")), (event) => {
		const targetWindow = options.targetWindow();
		if (!targetWindow) return;
		const payload = generatePayload(event.id, {
			...defineOutboundEventa(event.type),
			...event
		});
		targetWindow.postMessage({
			__eventa: true,
			channel: options.channel,
			sourceId,
			payload
		}, options.targetOrigin ?? "*");
	});
	if (message) cleanupRemoval.push(withRemoval(options.currentWindow, "message", (event) => {
		if (!isEnvelope(event.data, options.channel)) return;
		const expectedSource = options.expectedSource?.();
		if (expectedSource && event.source !== expectedSource) return;
		if (options.expectedOrigin && !matchOrigin(options.expectedOrigin, event.origin)) return;
		if (event.data.sourceId === sourceId) return;
		if (options.acceptMessage && !options.acceptMessage(event)) return;
		try {
			const { type, payload } = parsePayload(event.data.payload);
			ctx.emit(defineInboundEventa(type), payload.body, { raw: { message: event } });
		} catch (error) {
			console.error("Failed to parse window message:", error);
			ctx.emit(errorEvent, { error }, { raw: { error } });
		}
	}));
	if (messageError) cleanupRemoval.push(withRemoval(options.currentWindow, "messageerror", (event) => {
		ctx.emit(errorEvent, { error: event }, { raw: { messageError: event } });
	}));
	return {
		context: ctx,
		dispose: () => {
			cleanupRemoval.forEach((removal) => removal.remove());
		}
	};
}
//#endregion
//#region ../../packages/plugin-sdk-tamagotchi/dist/widgets/index.mjs
/**
* Channel name shared by tamagotchi hosts and plugin iframes for extension UI Eventa traffic.
*/
var widgetsIframeChannel = "airi:widgets:ui-iframe:channel";
var widgetsIframeInitEvent = defineEventa("eventa:event:widgets:ui-iframe:init");
var widgetsIframeReadyEvent = defineEventa("eventa:event:widgets:ui-iframe:ready");
var widgetsIframePublishEvent = defineEventa("eventa:event:widgets:ui-iframe:publish");
defineEventa("eventa:event:widgets:ui-iframe:broadcast");
//#endregion
//#region src/renderer/widgets/extension-ui/composables/use-iframe-message-port.ts
function toWidgetsIframePostMessageValue(value, seen = /* @__PURE__ */ new WeakSet()) {
	if (value == null || typeof value === "string" || typeof value === "number" || typeof value === "boolean") return value;
	if (typeof value === "bigint") return value;
	if (typeof value === "function" || typeof value === "symbol") return;
	const raw = toRaw(value);
	if (!raw || typeof raw !== "object") return raw;
	if (seen.has(raw)) return;
	seen.add(raw);
	if (Array.isArray(raw)) {
		const arrayValue = raw.map((item) => toWidgetsIframePostMessageValue(item, seen));
		seen.delete(raw);
		return arrayValue;
	}
	if (raw instanceof Date) {
		seen.delete(raw);
		return raw.toISOString();
	}
	const recordValue = Object.fromEntries(Object.entries(raw).map(([key, entry]) => [key, toWidgetsIframePostMessageValue(entry, seen)]).filter(([, entry]) => entry !== void 0));
	seen.delete(raw);
	return recordValue;
}
/**
* Normalizes extension iframe payload records into structured-clone-safe data.
*
* Before:
* - Vue reactive proxy records containing nested proxies or callback fields
*
* After:
* - Plain records that can be passed to `window.postMessage`
*/
function toWidgetsIframePostMessageRecord(value) {
	const normalized = toWidgetsIframePostMessageValue(value);
	return normalized && typeof normalized === "object" && !Array.isArray(normalized) ? normalized : {};
}
/**
* Manages typed parent-to-iframe messaging for one extension UI iframe.
*
* Use when:
* - A renderer widget mounts an extension iframe and needs to keep it synchronized with host state
* - A module iframe needs a typed postMessage transport for init and ready handshakes
*
* Expects:
* - `target` resolves to the mounted iframe element when available
* - `moduleId` changes when the mounted extension module changes
* - `moduleSnapshot`, `moduleConfig`, and `propsPayload` stay structured-clone-safe for postMessage transport
*
* Returns:
* - Eventa iframe context for optional host-side message handling
* - Reactive iframe load error state
* - iframe load/error handlers for the host component template
*/
function useIframeMessagePort(target, options) {
	const iframeLoadError = shallowRef();
	const iframeRuntime = createContext({
		channel: widgetsIframeChannel,
		currentWindow: window,
		expectedSource: () => {
			const iframeElement = unrefElement(target);
			return iframeElement instanceof HTMLIFrameElement ? iframeElement.contentWindow : null;
		},
		targetWindow: () => {
			const iframeElement = unrefElement(target);
			return iframeElement instanceof HTMLIFrameElement ? iframeElement.contentWindow : null;
		}
	});
	function createInitPayload() {
		const module = options.moduleSnapshot.value;
		return {
			moduleId: module?.moduleId,
			module: module ? toWidgetsIframePostMessageRecord(module) : void 0,
			config: toWidgetsIframePostMessageRecord(options.moduleConfig.value),
			props: toWidgetsIframePostMessageRecord(options.propsPayload.value)
		};
	}
	function emitInitPayload() {
		try {
			iframeRuntime.context.emit(widgetsIframeInitEvent, createInitPayload());
		} catch (error) {
			const message = errorMessageFrom(error) ?? "Failed to send extension UI iframe init payload.";
			iframeLoadError.value = message;
			console.error("[extension-ui] Failed to emit iframe init payload", {
				error,
				errorMessage: message,
				moduleId: options.moduleId.value
			});
		}
	}
	function onIframeLoad() {
		iframeLoadError.value = void 0;
		emitInitPayload();
	}
	function onIframeError() {
		iframeLoadError.value = "Failed to load extension UI iframe source.";
	}
	iframeRuntime.context.on(widgetsIframeReadyEvent, () => {
		emitInitPayload();
	});
	iframeRuntime.context.on(widgetsIframePublishEvent, (event) => {
		if (!event.body || typeof event.body !== "object" || Array.isArray(event.body)) return;
		options.onPublish?.(event.body);
	});
	watch(options.moduleId, () => {
		emitInitPayload();
	}, { immediate: true });
	watch(options.propsPayload, () => {
		emitInitPayload();
	});
	watch(options.moduleConfig, () => {
		emitInitPayload();
	});
	onBeforeUnmount(() => {
		iframeRuntime.dispose();
	});
	return {
		context: iframeRuntime.context,
		iframeLoadError,
		onIframeLoad,
		onIframeError
	};
}
//#endregion
//#region src/renderer/widgets/extension-ui/components/extension-ui-host.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass(["h-full", "w-full"]) };
var _hoisted_2 = [
	"src",
	"srcdoc",
	"sandbox"
];
var _hoisted_3 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"h-full",
		"w-full",
		"flex",
		"flex-col",
		"gap-3",
		"rounded-xl",
		"bg-[rgba(28,28,28,0.72)]",
		"p-4",
		"text-neutral-100",
		"shadow-[0_8px_20px_rgba(0,0,0,0.35)]",
		"backdrop-blur-md"
	])
};
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between",
	"gap-3"
]) };
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "font-semibold"]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass(["text-xs", "opacity-70"]) };
var _hoisted_7 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"rounded-full",
		"bg-white/10",
		"px-2",
		"py-1",
		"text-[11px]",
		"uppercase",
		"tracking-[0.08em]"
	])
};
var _hoisted_8 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["text-sm", "opacity-80"])
};
var _hoisted_9 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"rounded-lg",
		"bg-amber-500/12",
		"p-3",
		"text-sm",
		"text-amber-100"
	])
};
var _hoisted_10 = {
	key: 2,
	class: /* @__PURE__ */ normalizeClass([
		"rounded-lg",
		"bg-amber-500/12",
		"p-3",
		"text-sm",
		"text-amber-100"
	])
};
var _hoisted_11 = {
	key: 3,
	class: /* @__PURE__ */ normalizeClass([
		"rounded-lg",
		"bg-amber-500/12",
		"p-3",
		"text-sm",
		"text-amber-100"
	])
};
var _hoisted_12 = {
	key: 4,
	class: /* @__PURE__ */ normalizeClass(["text-sm", "opacity-80"])
};
var _hoisted_13 = {
	key: 5,
	class: /* @__PURE__ */ normalizeClass([
		"grid",
		"grid-cols-[auto_1fr]",
		"gap-x-3",
		"gap-y-2",
		"text-xs",
		"opacity-80"
	])
};
var _hoisted_14 = { class: /* @__PURE__ */ normalizeClass([
	"min-h-0",
	"flex-1",
	"overflow-auto",
	"rounded-lg",
	"bg-black/15",
	"p-3"
]) };
var _hoisted_15 = { class: /* @__PURE__ */ normalizeClass([
	"whitespace-pre-wrap",
	"break-words",
	"text-[11px]",
	"opacity-80"
]) };
//#endregion
//#region src/renderer/widgets/extension-ui/components/extension-ui-host.vue
var extension_ui_host_default = /* @__PURE__ */ defineComponent({
	__name: "extension-ui-host",
	props: {
		title: { default: "Extension UI" },
		modelValue: { default: () => ({}) },
		moduleId: { default: void 0 },
		componentProps: { default: void 0 },
		payload: { default: void 0 }
	},
	setup(__props) {
		const props = __props;
		function firstString(...values) {
			for (const value of values) {
				if (typeof value !== "string") continue;
				const normalized = value.trim();
				if (normalized) return normalized;
			}
		}
		function omitControlFields(record) {
			const { componentProps: _componentProps, moduleId: _moduleId, payload: _payload, title: _title, windowSize: _windowSize, ...rest } = record;
			return rest;
		}
		const inspectPluginHost = useElectronEventaInvoke(electronPluginInspect);
		const getPluginAssetBaseUrl = useElectronEventaInvoke(electronPluginGetAssetBaseUrl);
		const publishWidgetIframeEvent = useElectronEventaInvoke(widgetsIframePublish);
		const model = computed(() => isPlainObject(props.modelValue) ? props.modelValue : {});
		const moduleId = computed(() => firstString(props.moduleId, model.value.moduleId));
		const resolvedTitle = computed(() => firstString(props.title, model.value.title, moduleId.value) ?? "Extension UI");
		const resolvedWidgetProps = computed(() => sanitizeExtensionUiRenderProps({
			...omitControlFields(model.value),
			...isPlainObject(model.value.componentProps) ? model.value.componentProps : {},
			...isPlainObject(props.componentProps) ? props.componentProps : {},
			...isPlainObject(props.payload) ? props.payload : {},
			...isPlainObject(model.value.payload) ? model.value.payload : {}
		}));
		const { loading, error, moduleSnapshot, moduleConfig, iframeConfig, iframeSrc, iframeSrcdoc, resolvedIframeSrc, iframeMountError } = useExtensionUIForModule({
			moduleId,
			inspectPluginHost: () => inspectPluginHost(),
			getPluginAssetBaseUrl: () => getPluginAssetBaseUrl()
		});
		const iframeSandbox = computed(() => firstString(iframeConfig.value.sandbox, model.value.iframeSandbox, "allow-scripts allow-same-origin allow-forms allow-popups"));
		const iframeElement = shallowRef(null);
		const { iframeLoadError, onIframeError, onIframeLoad } = useIframeMessagePort(iframeElement, {
			moduleId,
			moduleSnapshot: computed(() => moduleSnapshot.value),
			moduleConfig,
			propsPayload: resolvedWidgetProps,
			onPublish: async (event) => {
				if (!moduleId.value) return;
				await publishWidgetIframeEvent({
					id: moduleId.value,
					event
				});
			}
		});
		function setIframeElement(element) {
			iframeElement.value = element instanceof HTMLIFrameElement ? element : null;
		}
		const canRenderIframe = computed(() => canRenderExtensionUi({
			loading: loading.value,
			error: error.value,
			iframeLoadError: iframeLoadError.value,
			iframeMountError: iframeMountError.value,
			moduleSnapshot: moduleSnapshot.value,
			iframeSrc: resolvedIframeSrc.value,
			iframeSrcdoc: iframeSrcdoc.value
		}));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [canRenderIframe.value ? (openBlock(), createElementBlock("iframe", {
				key: 0,
				ref: setIframeElement,
				src: unref(resolvedIframeSrc),
				srcdoc: unref(iframeSrcdoc),
				sandbox: iframeSandbox.value,
				class: normalizeClass([
					"h-full",
					"w-full",
					"rounded-xl",
					"bg-transparent"
				]),
				allowtransparency: "true",
				style: { colorScheme: "auto" },
				onLoad: _cache[0] || (_cache[0] = (...args) => unref(onIframeLoad) && unref(onIframeLoad)(...args)),
				onError: _cache[1] || (_cache[1] = (...args) => unref(onIframeError) && unref(onIframeError)(...args))
			}, null, 40, _hoisted_2)) : (openBlock(), createElementBlock("div", _hoisted_3, [
				createBaseVNode("div", _hoisted_4, [createBaseVNode("div", null, [createBaseVNode("div", _hoisted_5, toDisplayString(resolvedTitle.value), 1), createBaseVNode("div", _hoisted_6, toDisplayString(moduleId.value ?? "No module id provided"), 1)]), unref(moduleSnapshot) ? (openBlock(), createElementBlock("div", _hoisted_7, toDisplayString(unref(moduleSnapshot).state), 1)) : createCommentVNode("", true)]),
				unref(loading) ? (openBlock(), createElementBlock("div", _hoisted_8, " Loading extension UI... ")) : unref(error) ? (openBlock(), createElementBlock("div", _hoisted_9, toDisplayString(unref(error)), 1)) : unref(iframeLoadError) ? (openBlock(), createElementBlock("div", _hoisted_10, toDisplayString(unref(iframeLoadError)), 1)) : unref(iframeMountError) ? (openBlock(), createElementBlock("div", _hoisted_11, toDisplayString(unref(iframeMountError)), 1)) : !unref(iframeSrc) && !unref(iframeSrcdoc) ? (openBlock(), createElementBlock("div", _hoisted_12, " This module is registered, but it did not declare an iframe source to mount yet. ")) : createCommentVNode("", true),
				unref(moduleSnapshot) ? (openBlock(), createElementBlock("dl", _hoisted_13, [
					_cache[2] || (_cache[2] = createBaseVNode("dt", null, "Kit", -1)),
					createBaseVNode("dd", null, toDisplayString(unref(moduleSnapshot).kitId), 1),
					_cache[3] || (_cache[3] = createBaseVNode("dt", null, "Type", -1)),
					createBaseVNode("dd", null, toDisplayString(unref(moduleSnapshot).kitModuleType), 1),
					_cache[4] || (_cache[4] = createBaseVNode("dt", null, "Runtime", -1)),
					createBaseVNode("dd", null, toDisplayString(unref(moduleSnapshot).runtime), 1),
					_cache[5] || (_cache[5] = createBaseVNode("dt", null, "Revision", -1)),
					createBaseVNode("dd", null, toDisplayString(unref(moduleSnapshot).revision), 1),
					_cache[6] || (_cache[6] = createBaseVNode("dt", null, "Iframe", -1)),
					createBaseVNode("dd", null, toDisplayString(unref(iframeSrc) ? "src configured" : unref(iframeSrcdoc) ? "srcdoc configured" : "unresolved"), 1)
				])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_14, [createBaseVNode("pre", _hoisted_15, toDisplayString(JSON.stringify({
					config: unref(moduleConfig),
					props: resolvedWidgetProps.value
				}, null, 2)), 1)])
			]))]);
		};
	}
});
//#endregion
export { extension_ui_host_default as ExtensionUi };
