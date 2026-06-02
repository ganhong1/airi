import { a as createContext$1, c as defineOutboundEventa, i as and, l as matchBy, o as defineEventa, s as defineInboundEventa, u as nanoid } from "./src-CTs6h4Ci-FQd70Q66.js";
//#region ../../node_modules/.pnpm/@moeru+eventa@1.0.0-beta.4__633d89d8f2c00e537b278cf76b94de0b/node_modules/@moeru/eventa/dist/shared-Dl0_bFq0.mjs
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
//#region ../../node_modules/.pnpm/@moeru+eventa@1.0.0-beta.4__633d89d8f2c00e537b278cf76b94de0b/node_modules/@moeru/eventa/dist/adapters/electron/renderer.mjs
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
export { createContext as t };
