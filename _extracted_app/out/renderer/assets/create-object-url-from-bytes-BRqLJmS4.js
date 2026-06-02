import { A as defineComponent, D as createTextVNode, Dt as toRef, Et as toRaw, It as toDisplayString, M as guardReactiveProps, O as createVNode, Pt as normalizeProps, St as ref, W as onMounted, X as renderSlot, h as Fragment, jt as unref, kt as toValue, ot as watch, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { s as button_default } from "./src-B9AWYGn3.js";
import { T as useWindowFocus } from "./dist-BtQB_GF6.js";
import { a as DialogRoot_default, i as DialogContent_default, n as DialogPortal_default, r as DialogOverlay_default, t as DialogTitle_default } from "./DialogTitle-wcu4825U.js";
import { t as DialogDescription_default } from "./DialogDescription-hBD0wbdz.js";
import { c as and, d as defineInboundEventa, f as defineOutboundEventa, l as createContext$1, m as nanoid, p as matchBy, s as defineInvoke, t as screenCapture, u as defineEventa } from "./dist-CNcbNd5u.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
//#region ../../packages/electron-screen-capture/dist/node_modules/.pnpm/@moeru_eventa@1.0.0-beta.4__633d89d8f2c00e537b278cf76b94de0b/node_modules/@moeru/eventa/dist/shared-Dl0_bFq0.js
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
//#endregion
//#region ../../packages/electron-screen-capture/dist/node_modules/.pnpm/@moeru_eventa@1.0.0-beta.4__633d89d8f2c00e537b278cf76b94de0b/node_modules/@moeru/eventa/dist/adapters/electron/renderer.js
function createContext(ipcRenderer, options) {
	const ctx = createContext$1();
	const { messageEventName = "eventa-message", errorEventName = "eventa-error", extraListeners = {} } = options || {};
	const cleanupRemoval = [];
	ctx.on(and(matchBy((e) => e._flowDirection === "outbound" || !e._flowDirection), matchBy("*")), (event) => {
		const eventBody = generatePayload(event.id, {
			...defineOutboundEventa(event.type),
			...event
		});
		if (messageEventName !== false) try {
			ipcRenderer.send(messageEventName, eventBody);
		} catch (error) {
			if (!(error instanceof Error) || error?.message !== "Object has been destroyed") throw error;
		}
	});
	if (messageEventName) ipcRenderer.on(messageEventName, (ipcRendererEvent, event) => {
		try {
			const { type, payload } = parsePayload(event);
			ctx.emit(defineInboundEventa(type), payload.body, { raw: {
				ipcRendererEvent,
				event
			} });
		} catch (error) {
			console.error("Failed to parse IpcRenderer message:", error);
			ctx.emit(errorEvent, { error }, { raw: {
				ipcRendererEvent,
				event
			} });
		}
	});
	if (errorEventName) ipcRenderer.on(errorEventName, (ipcRendererEvent, error) => {
		ctx.emit(errorEvent, { error }, { raw: {
			ipcRendererEvent,
			event: error
		} });
	});
	for (const [eventName, listener] of Object.entries(extraListeners)) ipcRenderer.on(eventName, listener);
	return {
		context: ctx,
		dispose: () => {
			cleanupRemoval.forEach((removal) => removal.remove());
		}
	};
}
//#endregion
//#region ../../packages/electron-screen-capture/dist/vue/use-electron-screen-capture.js
function useElectronScreenCapture(ipcRenderer, sourcesOptions) {
	const context = createContext(ipcRenderer).context;
	const invokeGetSources = defineInvoke(context, screenCapture.getSources);
	const setSource = defineInvoke(context, screenCapture.setSource);
	const resetSource = defineInvoke(context, screenCapture.resetSource);
	const checkMacOSPermission = defineInvoke(context, screenCapture.checkMacOSPermission);
	const requestMacOSPermission = defineInvoke(context, screenCapture.requestMacOSPermission);
	async function getSources() {
		return invokeGetSources(toRaw(toValue(sourcesOptions)));
	}
	async function selectWithSource(selectFn, useFn, request) {
		const sourceId = selectFn(await getSources());
		let handle;
		try {
			handle = await setSource({
				options: toRaw(toValue(sourcesOptions)),
				sourceId,
				timeout: request?.timeout
			});
			return await useFn();
		} finally {
			if (handle) await resetSource(handle);
		}
	}
	return {
		getSources,
		setSource,
		resetSource,
		selectWithSource,
		checkMacOSPermission,
		requestMacOSPermission
	};
}
//#endregion
//#region src/renderer/components/WithScreenCapture.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	"mt-4": "",
	"list-decimal": "",
	"pl-5": "",
	"text-sm": ""
};
var _hoisted_2 = { "mb-1": "" };
var _hoisted_3 = { class: "text-neutral-500" };
var _hoisted_4 = {
	flex: "~ row gap-2 mt-4 justify-end",
	"w-full": ""
};
//#endregion
//#region src/renderer/components/WithScreenCapture.vue
var WithScreenCapture_default = /* @__PURE__ */ defineComponent({
	__name: "WithScreenCapture",
	props: { sourcesOptions: {} },
	emits: ["permissionGranted"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const sourcesOptions = toRef(props, "sourcesOptions");
		const hasPermissions = ref(false);
		const showDialog = ref(false);
		const { t } = useI18n();
		const { getSources, setSource, resetSource, selectWithSource, checkMacOSPermission, requestMacOSPermission } = useElectronScreenCapture(window.electron.ipcRenderer, sourcesOptions);
		const focused = useWindowFocus();
		async function checkPermissions() {
			if (window.platform === "darwin") hasPermissions.value = await checkMacOSPermission() === "granted";
			else hasPermissions.value = true;
			if (!hasPermissions.value) showDialog.value = true;
		}
		async function requestPermission() {
			if (window.platform === "darwin") await requestMacOSPermission();
		}
		onMounted(async () => {
			await checkPermissions();
		});
		watch(focused, async (isFocused) => {
			if (isFocused) await checkPermissions();
		});
		watch(hasPermissions, (nextHasPermissions, previousHasPermissions) => {
			if (nextHasPermissions && !previousHasPermissions) emit("permissionGranted");
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [renderSlot(_ctx.$slots, "default", normalizeProps(guardReactiveProps({
				getSources: unref(getSources),
				setSource: unref(setSource),
				resetSource: unref(resetSource),
				selectWithSource: unref(selectWithSource),
				hasPermissions: hasPermissions.value,
				checkPermissions,
				requestPermission
			}))), createVNode(unref(DialogRoot_default), { open: showDialog.value }, {
				default: withCtx(() => [createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(DialogOverlay_default), { class: "fixed inset-0 z-9999 bg-black/50 backdrop-blur-sm data-[state=closed]:animate-fadeOut data-[state=open]:animate-fadeIn" }), createVNode(unref(DialogContent_default), {
						flex: "~ col items-start gap-4",
						class: "fixed left-1/2 top-1/2 z-9999 max-h-full max-w-2xl w-[92dvw] transform overflow-y-scroll rounded-2xl bg-white p-6 shadow-xl outline-none backdrop-blur-md scrollbar-none -translate-x-1/2 -translate-y-1/2 data-[state=closed]:animate-contentHide data-[state=open]:animate-contentShow dark:bg-neutral-900"
					}, {
						default: withCtx(() => [
							createVNode(unref(DialogTitle_default), { class: "m-0 text-lg font-semibold" }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("tamagotchi.settings.screen-capture.permissions-prompt.title")), 1)]),
								_: 1
							}),
							createVNode(unref(DialogDescription_default), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("tamagotchi.settings.screen-capture.permissions-prompt.description")) + " ", 1), createBaseVNode("ol", _hoisted_1, [createBaseVNode("li", _hoisted_2, toDisplayString(unref(t)("tamagotchi.settings.screen-capture.permissions-prompt.instructions.step-1")), 1), createBaseVNode("li", null, [
									createTextVNode(toDisplayString(unref(t)("tamagotchi.settings.screen-capture.permissions-prompt.instructions.step-2")) + " ", 1),
									_cache[2] || (_cache[2] = createBaseVNode("br", null, null, -1)),
									createBaseVNode("span", _hoisted_3, toDisplayString(unref(t)("tamagotchi.settings.screen-capture.permissions-prompt.instructions.step-2-note")), 1)
								])])]),
								_: 1
							}),
							createBaseVNode("div", _hoisted_4, [createVNode(unref(button_default), {
								variant: "secondary",
								onClick: _cache[0] || (_cache[0] = ($event) => showDialog.value = false)
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("tamagotchi.settings.screen-capture.permissions-prompt.dismiss")), 1)]),
								_: 1
							}), createVNode(unref(button_default), { onClick: _cache[1] || (_cache[1] = ($event) => unref(requestMacOSPermission)()) }, {
								default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("tamagotchi.settings.screen-capture.permissions-prompt.open-preferences")), 1)]),
								_: 1
							})])
						]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"])], 64);
		};
	}
});
//#endregion
//#region src/renderer/utils/create-object-url-from-bytes.ts
/**
* Creates a blob URL from a byte view without leaking unrelated backing-buffer bytes.
*
* Use when:
* - Electron screen-capture APIs return `Uint8Array` thumbnails or app icons
* - The byte view may point at a sliced `ArrayBuffer` or `SharedArrayBuffer`
*
* Expects:
* - `bytes` to contain only the payload that should be exposed through the blob URL
*
* Returns:
* - A `blob:` URL that the caller must revoke when it is no longer needed
*/
function createObjectUrlFromBytes(bytes, mime) {
	const ownedBytes = Uint8Array.from(bytes);
	return URL.createObjectURL(new Blob([ownedBytes], { type: mime }));
}
//#endregion
export { WithScreenCapture_default as n, useElectronScreenCapture as r, createObjectUrlFromBytes as t };
