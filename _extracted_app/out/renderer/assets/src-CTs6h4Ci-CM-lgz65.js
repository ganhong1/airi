import { i as __toESM } from "./chunk-CZjH_9Fs.js";
import { n as require_picomatch, t as customAlphabet } from "./non-secure-DQkRdJI-.js";
//#region ../../node_modules/.pnpm/@moeru+eventa@1.0.0-beta.4__d488ee6167d154d4494e314bba83e81d/node_modules/@moeru/eventa/dist/context-Dht_IZMb.mjs
var import_picomatch = /* @__PURE__ */ __toESM(require_picomatch(), 1);
function nanoid() {
	return customAlphabet("0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", 16)();
}
function defineInboundEventa(id) {
	return {
		...defineEventa(id),
		_flowDirection: "inbound"
	};
}
function defineOutboundEventa(id) {
	return {
		...defineEventa(id),
		_flowDirection: "outbound"
	};
}
function defineEventa(id, options) {
	if (!id) id = nanoid();
	const eventaObj = {
		id: options?.inheritFrom?.id || id,
		type: options?.inheritFrom?.type || "event"
	};
	const metadata = options?.inheritFrom?.metadata || options?.metadata;
	if (metadata) eventaObj.metadata = metadata;
	const invokeMetadata = options?.inheritFrom?.invokeMetadata || options?.invokeMetadata;
	if (invokeMetadata) eventaObj.invokeMetadata = invokeMetadata;
	return eventaObj;
}
function and(...matchExpression) {
	return {
		id: nanoid(),
		type: "matchExpression",
		matcher: (event) => {
			return matchExpression.every((m) => m.matcher ? m.matcher(event) : false);
		}
	};
}
function matchBy(matchExpressionPossibleValues, inverted) {
	const id = nanoid();
	let matcher = () => false;
	if (typeof matchExpressionPossibleValues === "string") matcher = (eventa) => {
		return (0, import_picomatch.default)(matchExpressionPossibleValues)(eventa.id);
	};
	else if (typeof matchExpressionPossibleValues === "object") {
		if ("ids" in matchExpressionPossibleValues) matcher = (event) => {
			if (inverted) return !matchExpressionPossibleValues.ids.includes(event.id);
			return matchExpressionPossibleValues.ids.includes(event.id);
		};
		else if ("eventa" in matchExpressionPossibleValues) matcher = (event) => {
			if (inverted) return !matchExpressionPossibleValues.eventa.some((e) => e.id === event.id);
			return matchExpressionPossibleValues.eventa.some((e) => e.id === event.id);
		};
		else if ("types" in matchExpressionPossibleValues) matcher = (event) => {
			if (typeof event.type === "undefined") return false;
			if (inverted) return !matchExpressionPossibleValues.types.includes(event.type);
			return matchExpressionPossibleValues.types.includes(event.type);
		};
	} else if (matchExpressionPossibleValues instanceof RegExp) matcher = (event) => {
		if (inverted) return !matchExpressionPossibleValues.test(event.id);
		return matchExpressionPossibleValues.test(event.id);
	};
	else if (typeof matchExpressionPossibleValues === "function") matcher = matchExpressionPossibleValues;
	return {
		id,
		type: "matchExpression",
		matcher
	};
}
function createContext(props = {}) {
	const listeners = /* @__PURE__ */ new Map();
	const onceListeners = /* @__PURE__ */ new Map();
	const matchExpressions = /* @__PURE__ */ new Map();
	const matchExpressionListeners = /* @__PURE__ */ new Map();
	const matchExpressionOnceListeners = /* @__PURE__ */ new Map();
	const hooks = props.adapter?.(emit).hooks;
	function emit(event, payload, options) {
		const emittingPayload = {
			...event,
			body: payload
		};
		for (const listener of listeners.get(event.id) || []) {
			listener(emittingPayload, options);
			hooks?.onReceived?.(event.id, emittingPayload);
		}
		for (const onceListener of onceListeners.get(event.id) || []) {
			onceListener(emittingPayload, options);
			hooks?.onReceived?.(event.id, emittingPayload);
			onceListeners.get(event.id)?.delete(onceListener);
		}
		for (const matchExpression of matchExpressions.values()) if (matchExpression.matcher) {
			if (!matchExpression.matcher(emittingPayload)) continue;
			for (const listener of matchExpressionListeners.get(matchExpression.id) || []) {
				listener(emittingPayload, options);
				hooks?.onReceived?.(matchExpression.id, emittingPayload);
			}
			for (const onceListener of matchExpressionOnceListeners.get(matchExpression.id) || []) {
				onceListener(emittingPayload, options);
				hooks?.onReceived?.(matchExpression.id, emittingPayload);
				matchExpressionOnceListeners.get(matchExpression.id)?.delete(onceListener);
			}
		}
		hooks?.onSent(event.id, emittingPayload, options);
	}
	return {
		get listeners() {
			return listeners;
		},
		get onceListeners() {
			return onceListeners;
		},
		emit,
		on(eventOrMatchExpression, handler) {
			if (eventOrMatchExpression.type === "event") {
				const event = eventOrMatchExpression;
				if (!listeners.has(event.id)) listeners.set(event.id, /* @__PURE__ */ new Set());
				listeners.get(event.id)?.add(handler);
				return () => listeners.get(event.id)?.delete(handler);
			}
			if (eventOrMatchExpression.type === "matchExpression") {
				const matchExpression = eventOrMatchExpression;
				if (!matchExpressions.has(matchExpression.id)) matchExpressions.set(matchExpression.id, matchExpression);
				if (!matchExpressionListeners.has(matchExpression.id)) matchExpressionListeners.set(matchExpression.id, /* @__PURE__ */ new Set());
				matchExpressionListeners.get(matchExpression.id)?.add(handler);
				return () => matchExpressionListeners.get(matchExpression.id)?.delete(handler);
			}
			return () => void 0;
		},
		once(eventOrMatchExpression, handler) {
			if (eventOrMatchExpression.type === "event") {
				const event = eventOrMatchExpression;
				if (!onceListeners.has(event.id)) onceListeners.set(event.id, /* @__PURE__ */ new Set());
				onceListeners.get(event.id)?.add(handler);
				return () => onceListeners.get(event.id)?.delete(handler);
			}
			if (eventOrMatchExpression.type === "matchExpression") {
				const matchExpression = eventOrMatchExpression;
				if (!matchExpressions.has(matchExpression.id)) matchExpressions.set(matchExpression.id, matchExpression);
				if (!matchExpressionListeners.has(matchExpression.id)) matchExpressionListeners.set(matchExpression.id, /* @__PURE__ */ new Set());
				matchExpressionOnceListeners.get(matchExpression.id)?.add(handler);
				return () => matchExpressionOnceListeners.get(matchExpression.id)?.delete(handler);
			}
			return () => void 0;
		},
		off(eventOrMatchExpression, handler) {
			switch (eventOrMatchExpression.type) {
				case "event":
					if (handler !== void 0) {
						listeners.get(eventOrMatchExpression.id)?.delete(handler);
						onceListeners.get(eventOrMatchExpression.id)?.delete(handler);
						break;
					}
					listeners.delete(eventOrMatchExpression.id);
					onceListeners.delete(eventOrMatchExpression.id);
					break;
				case "matchExpression":
					if (handler !== void 0) {
						matchExpressionListeners.get(eventOrMatchExpression.id)?.delete(handler);
						matchExpressionOnceListeners.get(eventOrMatchExpression.id)?.delete(handler);
						break;
					}
					matchExpressionListeners.delete(eventOrMatchExpression.id);
					matchExpressionOnceListeners.delete(eventOrMatchExpression.id);
					break;
			}
		}
	};
}
//#endregion
//#region ../../node_modules/.pnpm/@moeru+eventa@1.0.0-beta.4__d488ee6167d154d4494e314bba83e81d/node_modules/@moeru/eventa/dist/src-CTs6h4Ci.mjs
/**
* Read the internal invoke configuration from context extensions, if present.
* This is used by defineInvoke to determine which events should abort inflight invokes.
*/
function getContextExtensionInvokeInternalConfig(ctx) {
	const extensions = ctx.extensions;
	if (!extensions || typeof extensions !== "object") return;
	const internal = extensions.__internal;
	if (!internal || typeof internal !== "object") return;
	const invoke = internal.invoke;
	if (!invoke || typeof invoke !== "object") return;
	return invoke;
}
function defineInvokeEventa(tag, options) {
	if (!tag) tag = nanoid();
	return {
		sendEvent: {
			...defineEventa(`${tag}-send`, {
				metadata: options?.metadata,
				invokeMetadata: options?.invokeMetadata
			}),
			invokeType: 0
		},
		sendEventError: {
			...defineEventa(`${tag}-send-error`, {
				metadata: options?.metadata,
				invokeMetadata: options?.invokeMetadata
			}),
			invokeType: 1
		},
		sendEventStreamEnd: {
			...defineEventa(`${tag}-send-stream-end`, {
				metadata: options?.metadata,
				invokeMetadata: options?.invokeMetadata
			}),
			invokeType: 2
		},
		sendEventAbort: {
			...defineEventa(`${tag}-send-abort`, {
				metadata: options?.metadata,
				invokeMetadata: options?.invokeMetadata
			}),
			invokeType: 3
		},
		receiveEvent: {
			...defineEventa(`${tag}-receive`, {
				metadata: options?.metadata,
				invokeMetadata: options?.invokeMetadata
			}),
			invokeType: 4
		},
		receiveEventError: {
			...defineEventa(`${tag}-receive-error`, {
				metadata: options?.metadata,
				invokeMetadata: options?.invokeMetadata
			}),
			invokeType: 5
		},
		receiveEventStreamEnd: {
			...defineEventa(`${tag}-receive-stream-end`, {
				metadata: options?.metadata,
				invokeMetadata: options?.invokeMetadata
			}),
			invokeType: 6
		}
	};
}
/**
* Checks if a value is an AsyncIterable.
*
* @param value
* @returns True if the value is an AsyncIterable.
*/
function isAsyncIterable(value) {
	return typeof value === "object" && value !== null && Symbol.asyncIterator in value;
}
/**
* Checks if an object is a ReadableStream.
*
* @link https://github.com/cloudflare/workerd/blob/88e8696ce7a5f8969a7e02a2dcfb6504c17c9e8d/src/cloudflare/internal/streaming-forms.ts#L3
* @param obj
* @returns True if the object looks like a ReadableStream.
*/
function isReadableStream(obj) {
	return !!(obj && typeof obj === "object" && "getReader" in obj && typeof obj.getReader === "function");
}
function createAbortError(reason) {
	if (reason instanceof Error && reason.name === "AbortError") return reason;
	if (typeof DOMException !== "undefined") try {
		return new DOMException(reason ? String(reason) : "Aborted", "AbortError");
	} catch {}
	const error = reason instanceof Error ? reason : new Error(reason ? String(reason) : "Aborted");
	error.name = "AbortError";
	return error;
}
function isAbortError(error) {
	return error instanceof Error && error.name === "AbortError";
}
/**
* Create a unary invoke function (client side).
*
* It supports unary or streaming requests, but returns a single response.
* Use `defineStreamInvoke` when you expect a stream of responses.
*
* If you want stream input, set `Req` to `ReadableStream<T>` or `AsyncIterable<T>`
* (or a union type like `T | ReadableStream<T>` for optional streaming).
*
* @example
* ```ts
* // 1) Define eventa once (shared by client/server)
* const events = defineInvokeEventa<{ id: string }, { name: string }>()
*
* // 2) Client: define invoke function
* const invoke = defineInvoke(clientCtx, events)
*
* // 3) Call
* const res = await invoke({ name: 'alice' })
* ```
*
* @example
* ```ts
* // Stream request -> unary response
* const events = defineInvokeEventa<number, ReadableStream<number>>()
*
* defineInvokeHandler(serverCtx, events, async (payload) => {
*   let sum = 0
*   for await (const value of payload) {
*     sum += value
*   }
*
*   return sum
* })
*
* const invoke = defineInvoke(clientCtx, events)
* const input = new ReadableStream<number>({
*   start(controller) {
*     controller.enqueue(1)
*     controller.enqueue(2)
*     controller.close()
*   },
* })
*
* const total = await invoke(input)
* ```
*
* @param ctx Event context on the caller/client side.
* @param event Invoke event definition created by `defineInvokeEventa`.
*/
function defineInvoke(ctx, event) {
	function getContext() {
		if (typeof ctx === "function") return ctx();
		return ctx;
	}
	function createInvokePromise(resolvedCtx, req, options) {
		return new Promise((resolve, reject) => {
			const ctx = resolvedCtx;
			const invokeId = nanoid();
			const invokeReceiveEvent = defineEventa(`${event.receiveEvent.id}-${invokeId}`);
			delete invokeReceiveEvent.metadata;
			const invokeReceiveEventError = defineEventa(`${event.receiveEventError.id}-${invokeId}`);
			delete invokeReceiveEventError.metadata;
			const { signal, ...emitOptions } = options ?? {};
			let finished = false;
			const onAbort = () => {
				ctx.emit(event.sendEventAbort, {
					invokeId,
					content: signal?.reason
				}, emitOptions);
				finishReject(createAbortError(signal?.reason));
			};
			const invokeInternalConfig = getContextExtensionInvokeInternalConfig(ctx);
			const abortOffs = [];
			const onAbortEvent = (payload, eventOptions) => {
				const mappedError = invokeInternalConfig?.mapAbortError?.(payload, eventOptions);
				if (typeof mappedError !== "undefined") {
					finishReject(mappedError);
					return;
				}
				const body = payload?.body;
				finishReject(body && typeof body === "object" && "error" in body ? body.error : typeof body !== "undefined" ? body : payload);
			};
			const cleanup = () => {
				ctx.off(invokeReceiveEvent);
				ctx.off(invokeReceiveEventError);
				for (const off of abortOffs) off();
				if (signal) signal.removeEventListener("abort", onAbort);
			};
			const finishReject = (error) => {
				if (finished) return;
				finished = true;
				reject(error);
				cleanup();
			};
			const finishResolve = (value) => {
				if (finished) return;
				finished = true;
				resolve(value);
				cleanup();
			};
			ctx.on(invokeReceiveEvent, (payload) => {
				if (!payload.body) return;
				if (payload.body.invokeId !== invokeId) return;
				const { content } = payload.body;
				finishResolve(content);
			});
			ctx.on(invokeReceiveEventError, (payload) => {
				if (!payload.body) return;
				if (payload.body.invokeId !== invokeId) return;
				const { error } = payload.body.content;
				finishReject(error);
			});
			if (invokeInternalConfig?.abortOnEvents?.length) for (const eventOrMatch of invokeInternalConfig.abortOnEvents) abortOffs.push(ctx.on(eventOrMatch, onAbortEvent));
			if (signal) {
				if (signal.aborted) {
					onAbort();
					return;
				}
				signal.addEventListener("abort", onAbort, { once: true });
			}
			if (!isReadableStream(req) && !isAsyncIterable(req)) ctx.emit(event.sendEvent, {
				invokeId,
				content: req
			}, emitOptions);
			else {
				const sendChunk = (chunk) => {
					if (finished) return;
					ctx.emit(event.sendEvent, {
						invokeId,
						content: chunk,
						isReqStream: true
					}, emitOptions);
				};
				const sendEnd = () => {
					if (finished) return;
					ctx.emit(event.sendEventStreamEnd, {
						invokeId,
						content: void 0
					}, emitOptions);
				};
				const pump = async () => {
					try {
						for await (const chunk of req) {
							if (signal?.aborted) return;
							sendChunk(chunk);
						}
						sendEnd();
					} catch (error) {
						if (signal?.aborted) return;
						if (isAbortError(error)) {
							ctx.emit(event.sendEventAbort, {
								invokeId,
								content: error
							}, emitOptions);
							return;
						}
						ctx.emit(event.sendEventError, {
							invokeId,
							content: error
						}, emitOptions);
					}
				};
				pump();
			}
		});
	}
	function _invoke(req, options) {
		const resolvedCtx = getContext();
		if (resolvedCtx instanceof Promise) return resolvedCtx.then((ctx) => createInvokePromise(ctx, req, options));
		return createInvokePromise(resolvedCtx, req, options);
	}
	return _invoke;
}
//#endregion
export { defineEventa as a, matchBy as c, createContext as i, nanoid as l, defineInvokeEventa as n, defineInboundEventa as o, and as r, defineOutboundEventa as s, defineInvoke as t };
