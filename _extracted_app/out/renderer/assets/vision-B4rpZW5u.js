import { St as ref, b as computed, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs, n as defineStore } from "./pinia-BYJWgWmD.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { n as useModsServerChannelStore, r as ContextUpdateStrategy } from "./dist-Cgx67nNE.js";
import { C as refManualReset } from "./dist-DIYAkTi9.js";
import { A as RemoteAPIError, C as determineStepType, D as stepCountAtLeast, E as shouldStop, L as trampoline, O as DelayedPromise, S as chat, T as resolveStepOptions, V as uniqBy, b as listModels, j as objCamelToSnake, k as JSONParseError, t as useProvidersStore, w as executeTool } from "./providers-rVYc154M.js";
import { a as boolean, c as object, d as union, i as array, n as _enum, o as literal, r as _null, s as number, u as string } from "./schemas-DfwkrYzY.js";
import { t as useLocalStorageManualReset } from "./use-local-storage-manual-reset-4XWWir7T.js";
import { n as nanoid } from "./index.browser-BEBO2Ea3.js";
import { a as validate, n as strictJsonSchema, r as toJsonSchema } from "./index-DoHiaFQM-Cn19NLxY.js";
//#region ../../node_modules/.pnpm/@xsai+shared-stream@0.5.0-beta.2/node_modules/@xsai/shared-stream/dist/index.js
var createControlledStream = () => {
	const controller = { current: void 0 };
	return [new ReadableStream({ start: (currentController) => controller.current = currentController }), controller];
};
var closeControllers = (...controllers) => {
	for (const controller of controllers) controller.current?.close();
};
var errorControllers = (reason, ...controllers) => {
	for (const controller of controllers) controller.current?.error(reason);
};
var defaultIsErrorResponse = (parsed) => parsed != null && typeof parsed === "object" && "error" in parsed;
var parseJsonSSEMessage = (message, options = {}) => {
	const { data } = message;
	if (!data) return;
	if (data === (options.doneMarker ?? "[DONE]")) return;
	let parsed;
	try {
		parsed = (options.parse ?? JSON.parse)(data);
	} catch (cause) {
		throw new JSONParseError(`Failed to parse stream chunk JSON: ${data}`, {
			cause,
			text: data
		});
	}
	if ((options.isErrorResponse ?? defaultIsErrorResponse)(parsed)) throw new RemoteAPIError(`Error from server: ${data}`, { responseBody: data });
	return parsed;
};
var JsonMessageTransformStream = class extends TransformStream {
	constructor(options = {}) {
		super({ transform: (chunk, controller) => {
			try {
				const data = parseJsonSSEMessage(chunk, options);
				if (data != null) controller.enqueue(data);
			} catch (error) {
				controller.error(error);
			}
		} });
	}
};
var ParseError = class extends Error {
	constructor(message, options) {
		super(message), this.name = "ParseError", this.type = options.type, this.field = options.field, this.value = options.value, this.line = options.line;
	}
};
function noop(_arg) {}
function createParser(callbacks) {
	if (typeof callbacks == "function") throw new TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
	const { onEvent = noop, onError = noop, onRetry = noop, onComment } = callbacks;
	let incompleteLine = "", isFirstChunk = true, id, data = "", eventType = "";
	function feed(newChunk) {
		const chunk = isFirstChunk ? newChunk.replace(/^\xEF\xBB\xBF/, "") : newChunk, [complete, incomplete] = splitLines(`${incompleteLine}${chunk}`);
		for (const line of complete) parseLine(line);
		incompleteLine = incomplete, isFirstChunk = false;
	}
	function parseLine(line) {
		if (line === "") {
			dispatchEvent();
			return;
		}
		if (line.startsWith(":")) {
			onComment && onComment(line.slice(line.startsWith(": ") ? 2 : 1));
			return;
		}
		const fieldSeparatorIndex = line.indexOf(":");
		if (fieldSeparatorIndex !== -1) {
			const field = line.slice(0, fieldSeparatorIndex), offset = line[fieldSeparatorIndex + 1] === " " ? 2 : 1;
			processField(field, line.slice(fieldSeparatorIndex + offset), line);
			return;
		}
		processField(line, "", line);
	}
	function processField(field, value, line) {
		switch (field) {
			case "event":
				eventType = value;
				break;
			case "data":
				data = `${data}${value}
`;
				break;
			case "id":
				id = value.includes("\0") ? void 0 : value;
				break;
			case "retry":
				/^\d+$/.test(value) ? onRetry(parseInt(value, 10)) : onError(new ParseError(`Invalid \`retry\` value: "${value}"`, {
					type: "invalid-retry",
					value,
					line
				}));
				break;
			default:
				onError(new ParseError(`Unknown field "${field.length > 20 ? `${field.slice(0, 20)}\u2026` : field}"`, {
					type: "unknown-field",
					field,
					value,
					line
				}));
				break;
		}
	}
	function dispatchEvent() {
		data.length > 0 && onEvent({
			id,
			event: eventType || void 0,
			data: data.endsWith(`
`) ? data.slice(0, -1) : data
		}), id = void 0, data = "", eventType = "";
	}
	function reset(options = {}) {
		incompleteLine && options.consume && parseLine(incompleteLine), isFirstChunk = true, id = void 0, data = "", eventType = "", incompleteLine = "";
	}
	return {
		feed,
		reset
	};
}
function splitLines(chunk) {
	const lines = [];
	let incompleteLine = "", searchIndex = 0;
	for (; searchIndex < chunk.length;) {
		const crIndex = chunk.indexOf("\r", searchIndex), lfIndex = chunk.indexOf(`
`, searchIndex);
		let lineEnd = -1;
		if (crIndex !== -1 && lfIndex !== -1 ? lineEnd = Math.min(crIndex, lfIndex) : crIndex !== -1 ? crIndex === chunk.length - 1 ? lineEnd = -1 : lineEnd = crIndex : lfIndex !== -1 && (lineEnd = lfIndex), lineEnd === -1) {
			incompleteLine = chunk.slice(searchIndex);
			break;
		} else {
			const line = chunk.slice(searchIndex, lineEnd);
			lines.push(line), searchIndex = lineEnd + 1, chunk[searchIndex - 1] === "\r" && chunk[searchIndex] === `
` && searchIndex++;
		}
	}
	return [lines, incompleteLine];
}
var EventSourceParserStream = class extends TransformStream {
	constructor({ onError, onRetry, onComment } = {}) {
		let parser;
		super({
			start(controller) {
				parser = createParser({
					onEvent: (event) => {
						controller.enqueue(event);
					},
					onError(error) {
						onError === "terminate" ? controller.error(error) : typeof onError == "function" && onError(error);
					},
					onRetry,
					onComment
				});
			},
			transform(chunk) {
				parser.feed(chunk);
			}
		});
	}
};
//#endregion
//#region ../../node_modules/.pnpm/@xsai+stream-text@0.5.0-bet_7ebd73337a69a7f1e6ae9b514669f56d/node_modules/@xsai/stream-text/dist/index.js
var streamText = (options) => {
	const steps = [];
	const messages = structuredClone(options.messages);
	const stopWhen = options.stopWhen ?? stepCountAtLeast(1);
	let usage;
	let totalUsage;
	let reasoningField;
	const resultSteps = new DelayedPromise();
	const resultMessages = new DelayedPromise();
	const resultUsage = new DelayedPromise();
	const resultTotalUsage = new DelayedPromise();
	const [eventStream, eventCtrl] = createControlledStream();
	const [textStream, textCtrl] = createControlledStream();
	const [reasoningTextStream, reasoningTextCtrl] = createControlledStream();
	const pushEvent = (stepEvent) => {
		eventCtrl.current?.enqueue(stepEvent);
		options.onEvent?.(stepEvent);
	};
	const pushStep = (step) => {
		steps.push(step);
		options.onStepFinish?.(step);
	};
	const doStream = async () => {
		const stepOptions = await resolveStepOptions({
			messages,
			model: options.model,
			prepareStep: options.prepareStep,
			stepNumber: steps.length,
			steps,
			toolChoice: options.toolChoice
		});
		const { body: stream } = await chat({
			...options,
			maxSteps: void 0,
			messages: stepOptions.messages,
			model: stepOptions.model,
			stopWhen: void 0,
			stream: true,
			streamOptions: options.streamOptions != null ? objCamelToSnake(options.streamOptions) : void 0,
			toolChoice: stepOptions.toolChoice
		});
		const pushUsage = (u) => {
			usage = u;
			totalUsage = totalUsage ? {
				completion_tokens: totalUsage.completion_tokens + u.completion_tokens,
				prompt_tokens: totalUsage.prompt_tokens + u.prompt_tokens,
				total_tokens: totalUsage.total_tokens + u.total_tokens
			} : u;
		};
		let text = "";
		let reasoningText;
		const pushText = (content) => {
			textCtrl.current?.enqueue(content);
			text += content;
		};
		const pushReasoningText = (reasoningContent) => {
			if (reasoningText == null) reasoningText = "";
			reasoningTextCtrl.current?.enqueue(reasoningContent);
			reasoningText += reasoningContent;
		};
		const tool_calls = [];
		const toolCalls = [];
		const toolResults = [];
		let finishReason = "other";
		await stream.pipeThrough(new TextDecoderStream()).pipeThrough(new EventSourceParserStream()).pipeThrough(new JsonMessageTransformStream()).pipeTo(new WritableStream({
			abort: (reason) => {
				errorControllers(reason, eventCtrl, textCtrl, reasoningTextCtrl);
			},
			close: () => {},
			write: (chunk) => {
				if (chunk.usage) pushUsage(chunk.usage);
				if (chunk.choices == null || chunk.choices.length === 0) return;
				const choice = chunk.choices[0];
				if (choice.delta.reasoning != null) {
					if (reasoningField !== "reasoning") reasoningField = "reasoning";
					pushEvent({
						text: choice.delta.reasoning,
						type: "reasoning-delta"
					});
					pushReasoningText(choice.delta.reasoning);
				} else if (choice.delta.reasoning_content != null) {
					if (reasoningField !== "reasoning_content") reasoningField = "reasoning_content";
					pushEvent({
						text: choice.delta.reasoning_content,
						type: "reasoning-delta"
					});
					pushReasoningText(choice.delta.reasoning_content);
				}
				if (choice.finish_reason != null) finishReason = choice.finish_reason;
				if (choice.delta.tool_calls?.length === 0 || choice.delta.tool_calls == null) {
					if (choice.delta.content != null) {
						pushEvent({
							text: choice.delta.content,
							type: "text-delta"
						});
						pushText(choice.delta.content);
					} else if (choice.delta.refusal != null) pushEvent({
						error: choice.delta.refusal,
						type: "error"
					});
					else if (choice.finish_reason != null) pushEvent({
						finishReason: choice.finish_reason,
						type: "finish",
						usage
					});
				} else for (const toolCall of choice.delta.tool_calls) {
					const { index } = toolCall;
					if (!tool_calls.at(index)) {
						tool_calls[index] = {
							...toolCall,
							function: {
								...toolCall.function,
								arguments: toolCall.function.arguments ?? ""
							}
						};
						pushEvent({
							toolCallId: toolCall.id,
							toolName: toolCall.function.name,
							type: "tool-call-streaming-start"
						});
					} else {
						tool_calls[index].function.arguments += toolCall.function.arguments;
						pushEvent({
							argsTextDelta: toolCall.function.arguments,
							toolCallId: toolCall.id,
							toolName: toolCall.function.name ?? tool_calls[index].function.name,
							type: "tool-call-delta"
						});
					}
				}
			}
		}));
		messages.push({
			...reasoningField != null ? { [reasoningField]: reasoningText } : {},
			content: text,
			role: "assistant",
			tool_calls: tool_calls.length > 0 ? tool_calls : void 0
		});
		if (tool_calls.length !== 0) {
			const validToolCalls = tool_calls.filter((tc) => tc != null);
			const results = await Promise.all(validToolCalls.map(async (toolCall) => executeTool({
				abortSignal: options.abortSignal,
				captureToolErrors: options.captureToolErrors,
				messages,
				onToolCallFinish: options.onToolCallFinish,
				onToolCallStart: options.onToolCallStart,
				repairToolCall: options.repairToolCall,
				toolCall,
				tools: options.tools
			})));
			for (const { completionToolCall, completionToolResult, message } of results) {
				toolCalls.push(completionToolCall);
				toolResults.push(completionToolResult);
				messages.push(message);
				pushEvent({
					...completionToolCall,
					type: "tool-call"
				});
				pushEvent({
					...completionToolResult,
					type: completionToolResult.isError ? "tool-error" : "tool-result"
				});
			}
		} else pushEvent({
			finishReason,
			type: "finish",
			usage
		});
		const stopStep = {
			finishReason,
			text,
			toolCalls,
			toolResults,
			usage
		};
		const stop = shouldStop(stopWhen, {
			messages,
			step: stopStep,
			steps: [...steps, stopStep]
		});
		const willContinue = toolCalls.length > 0 && !stop;
		pushStep({
			...stopStep,
			stepType: determineStepType({
				finishReason,
				stepsLength: steps.length,
				toolCallsLength: toolCalls.length,
				willContinue
			})
		});
		if (willContinue) return async () => doStream();
	};
	(async () => {
		let finalError;
		try {
			await trampoline(async () => doStream());
		} catch (err) {
			finalError = err;
		}
		try {
			await options.onFinish?.(steps.at(-1));
		} catch (err) {
			finalError ??= err;
		}
		if (finalError != null) {
			errorControllers(finalError, eventCtrl, textCtrl, reasoningTextCtrl);
			resultSteps.reject(finalError);
			resultMessages.reject(finalError);
			resultUsage.reject(finalError);
			resultTotalUsage.reject(finalError);
			return;
		}
		closeControllers(eventCtrl, textCtrl, reasoningTextCtrl);
		resultSteps.resolve(steps);
		resultMessages.resolve(messages);
		resultUsage.resolve(usage);
		resultTotalUsage.resolve(totalUsage);
	})();
	return {
		fullStream: eventStream,
		messages: resultMessages.promise,
		reasoningTextStream,
		steps: resultSteps.promise,
		textStream,
		totalUsage: resultTotalUsage.promise,
		usage: resultUsage.promise
	};
};
//#endregion
//#region ../../packages/core-agent/dist/index.mjs
function createChatHooks() {
	const onBeforeMessageComposedHooks = [];
	const onAfterMessageComposedHooks = [];
	const onBeforeSendHooks = [];
	const onAfterSendHooks = [];
	const onTokenLiteralHooks = [];
	const onTokenSpecialHooks = [];
	const onStreamEndHooks = [];
	const onAssistantResponseEndHooks = [];
	const onAssistantMessageHooks = [];
	const onChatTurnCompleteHooks = [];
	function onBeforeMessageComposed(cb) {
		onBeforeMessageComposedHooks.push(cb);
		return () => {
			const index = onBeforeMessageComposedHooks.indexOf(cb);
			if (index >= 0) onBeforeMessageComposedHooks.splice(index, 1);
		};
	}
	function onAfterMessageComposed(cb) {
		onAfterMessageComposedHooks.push(cb);
		return () => {
			const index = onAfterMessageComposedHooks.indexOf(cb);
			if (index >= 0) onAfterMessageComposedHooks.splice(index, 1);
		};
	}
	function onBeforeSend(cb) {
		onBeforeSendHooks.push(cb);
		return () => {
			const index = onBeforeSendHooks.indexOf(cb);
			if (index >= 0) onBeforeSendHooks.splice(index, 1);
		};
	}
	function onAfterSend(cb) {
		onAfterSendHooks.push(cb);
		return () => {
			const index = onAfterSendHooks.indexOf(cb);
			if (index >= 0) onAfterSendHooks.splice(index, 1);
		};
	}
	function onTokenLiteral(cb) {
		onTokenLiteralHooks.push(cb);
		return () => {
			const index = onTokenLiteralHooks.indexOf(cb);
			if (index >= 0) onTokenLiteralHooks.splice(index, 1);
		};
	}
	function onTokenSpecial(cb) {
		onTokenSpecialHooks.push(cb);
		return () => {
			const index = onTokenSpecialHooks.indexOf(cb);
			if (index >= 0) onTokenSpecialHooks.splice(index, 1);
		};
	}
	function onStreamEnd(cb) {
		onStreamEndHooks.push(cb);
		return () => {
			const index = onStreamEndHooks.indexOf(cb);
			if (index >= 0) onStreamEndHooks.splice(index, 1);
		};
	}
	function onAssistantResponseEnd(cb) {
		onAssistantResponseEndHooks.push(cb);
		return () => {
			const index = onAssistantResponseEndHooks.indexOf(cb);
			if (index >= 0) onAssistantResponseEndHooks.splice(index, 1);
		};
	}
	function onAssistantMessage(cb) {
		onAssistantMessageHooks.push(cb);
		return () => {
			const index = onAssistantMessageHooks.indexOf(cb);
			if (index >= 0) onAssistantMessageHooks.splice(index, 1);
		};
	}
	function onChatTurnComplete(cb) {
		onChatTurnCompleteHooks.push(cb);
		return () => {
			const index = onChatTurnCompleteHooks.indexOf(cb);
			if (index >= 0) onChatTurnCompleteHooks.splice(index, 1);
		};
	}
	function clearHooks() {
		onBeforeMessageComposedHooks.length = 0;
		onAfterMessageComposedHooks.length = 0;
		onBeforeSendHooks.length = 0;
		onAfterSendHooks.length = 0;
		onTokenLiteralHooks.length = 0;
		onTokenSpecialHooks.length = 0;
		onStreamEndHooks.length = 0;
		onAssistantResponseEndHooks.length = 0;
		onAssistantMessageHooks.length = 0;
		onChatTurnCompleteHooks.length = 0;
	}
	async function emitBeforeMessageComposedHooks(message, context) {
		for (const hook of onBeforeMessageComposedHooks) await hook(message, context);
	}
	async function emitAfterMessageComposedHooks(message, context) {
		for (const hook of onAfterMessageComposedHooks) await hook(message, context);
	}
	async function emitBeforeSendHooks(message, context) {
		for (const hook of onBeforeSendHooks) await hook(message, context);
	}
	async function emitAfterSendHooks(message, context) {
		for (const hook of onAfterSendHooks) await hook(message, context);
	}
	async function emitTokenLiteralHooks(literal, context) {
		for (const hook of onTokenLiteralHooks) await hook(literal, context);
	}
	async function emitTokenSpecialHooks(special, context) {
		for (const hook of onTokenSpecialHooks) await hook(special, context);
	}
	async function emitStreamEndHooks(context) {
		for (const hook of onStreamEndHooks) await hook(context);
	}
	async function emitAssistantResponseEndHooks(message, context) {
		for (const hook of onAssistantResponseEndHooks) await hook(message, context);
	}
	async function emitAssistantMessageHooks(message, messageText, context) {
		for (const hook of onAssistantMessageHooks) await hook(message, messageText, context);
	}
	async function emitChatTurnCompleteHooks(chat, context) {
		for (const hook of onChatTurnCompleteHooks) await hook(chat, context);
	}
	return {
		onBeforeMessageComposed,
		onAfterMessageComposed,
		onBeforeSend,
		onAfterSend,
		onTokenLiteral,
		onTokenSpecial,
		onStreamEnd,
		onAssistantResponseEnd,
		onAssistantMessage,
		onChatTurnComplete,
		emitBeforeMessageComposedHooks,
		emitAfterMessageComposedHooks,
		emitBeforeSendHooks,
		emitAfterSendHooks,
		emitTokenLiteralHooks,
		emitTokenSpecialHooks,
		emitStreamEndHooks,
		emitAssistantResponseEndHooks,
		emitAssistantMessageHooks,
		emitChatTurnCompleteHooks,
		clearHooks
	};
}
/**
* Normalize chat messages so they match the wire format the active provider
* actually accepts, flattening content-part arrays back to plain strings when
* the provider can't deserialize arrays.
*
* Use when:
* - Composing the final message list right before handing it to the OpenAI-
*   compatible chat SDK.
*
* Expects:
* - `role: 'error'` entries (AIRI-internal markers from the chat UI). They are
*   rewritten as user-role narrations so the provider doesn't reject them.
* - `content` may be a string, a content-part array, or undefined.
*
* Returns:
* - A new array of `Message` values; original objects are not mutated.
*
* @param messages - Raw messages from the chat session, may include AIRI's
*   `error` role.
* @param supportsContentArray - When `false`, force-flatten every array
*   content (including text + `image_url` mixes) to a text-only string and
*   drop non-text parts. Drives the runtime auto-degrade for strict providers.
*   Defaults to `true` to preserve vision/multimodal payloads on capable
*   providers.
*/
function sanitizeMessages(messages, supportsContentArray = true) {
	return messages.map((message) => {
		if (message && message.role === "error") return {
			role: "user",
			content: `User encountered error: ${String(message.content ?? "")}`
		};
		if (message && Array.isArray(message.content)) {
			const contentParts = message.content;
			const hasNonTextPart = contentParts.some((part) => part?.type && part.type !== "text");
			if (!supportsContentArray || !hasNonTextPart) return {
				...message,
				content: contentParts.map((part) => part?.text ?? "").join("")
			};
		}
		return message;
	});
}
function modelKey(model, chatProvider) {
	return `${chatProvider.chat(model).baseURL}-${model}`;
}
function streamOptionsToolsCompatibilityOk(model, chatProvider, options) {
	if (options?.supportsTools !== void 0) return options.supportsTools;
	const key = modelKey(model, chatProvider);
	return options?.toolsCompatibility?.get(key) !== false;
}
/**
* Resolve whether the active model+provider currently supports content-part
* arrays. Defaults to `true` so first-time calls keep multimodal payloads;
* flips to `false` once {@link isContentArrayRelatedError} has fired on this
* model key and the caller has cached the degrade in
* {@link StreamOptions.contentArrayCompatibility}.
*/
function streamOptionsContentArrayCompatibilityOk(model, chatProvider, options) {
	if (options?.supportsContentArray !== void 0) return options.supportsContentArray;
	const key = modelKey(model, chatProvider);
	return options?.contentArrayCompatibility?.get(key) !== false;
}
async function resolveTools(options) {
	return (typeof options?.tools === "function" ? await options.tools() : options?.tools) ?? [];
}
function isAbortError(error) {
	return typeof error === "object" && error !== null && error.name === "AbortError";
}
function createCapturedToolErrorResult(toolName, error) {
	return `Tool call error for "${toolName}": ${errorMessageFrom(error) ?? String(error)}`;
}
function withCapturedToolErrors(tools, capturedToolErrorByCallId) {
	return tools.map((tool) => ({
		...tool,
		execute: async (input, executeOptions) => {
			try {
				return await tool.execute(input, executeOptions);
			} catch (error) {
				if (isAbortError(error)) throw error;
				const result = createCapturedToolErrorResult(tool.function.name, error);
				capturedToolErrorByCallId.set(executeOptions.toolCallId, result);
				return result;
			}
		}
	}));
}
function resolveCapturedToolErrorEvent(event, capturedToolErrorByCallId) {
	if (typeof event !== "object" || event === null || event.type !== "tool-result" || typeof event.toolCallId !== "string") return event;
	const toolCallId = event.toolCallId;
	const result = capturedToolErrorByCallId.get(toolCallId);
	if (result == null) return event;
	capturedToolErrorByCallId.delete(toolCallId);
	return {
		...event,
		type: "tool-error",
		isError: true,
		result
	};
}
async function streamFrom({ model, chatProvider, messages, options, builtinToolsResolver }) {
	const chatConfig = chatProvider.chat(model);
	const sanitized = sanitizeMessages(messages, streamOptionsContentArrayCompatibilityOk(model, chatProvider, options));
	const supportedTools = streamOptionsToolsCompatibilityOk(model, chatProvider, options);
	const builtinTools = supportedTools ? await (builtinToolsResolver?.(model, chatProvider) ?? Promise.resolve([])) : [];
	const customTools = supportedTools ? await resolveTools(options) : [];
	const mergedTools = supportedTools ? [...builtinTools, ...customTools] : [];
	const tools = mergedTools.length > 0 ? mergedTools : void 0;
	const capturedToolErrorByCallId = /* @__PURE__ */ new Map();
	const streamTools = options?.captureToolErrors && tools != null ? withCapturedToolErrors(tools, capturedToolErrorByCallId) : tools;
	return new Promise((resolve, reject) => {
		let settled = false;
		const resolveOnce = () => {
			if (settled) return;
			settled = true;
			resolve();
		};
		const rejectOnce = (error) => {
			if (settled) return;
			settled = true;
			reject(error);
		};
		const onEvent = async (event) => {
			try {
				const streamEvent = resolveCapturedToolErrorEvent(event, capturedToolErrorByCallId);
				await options?.onStreamEvent?.(streamEvent);
				if (event && event.type === "finish") {
					const finishReason = event.finishReason;
					if (!(finishReason === "tool_calls" || finishReason === "tool-calls") || !options?.waitForTools) resolveOnce();
				} else if (event && event.type === "error") rejectOnce(event.error ?? /* @__PURE__ */ new Error("Stream error"));
			} catch (error) {
				rejectOnce(error);
			}
		};
		try {
			const streamResult = streamText({
				...chatConfig,
				abortSignal: options?.abortSignal,
				messages: sanitized,
				headers: options?.headers,
				stopWhen: stepCountAtLeast(10),
				tools: streamTools,
				onEvent
			});
			streamResult.steps.then(resolveOnce).catch((error) => {
				rejectOnce(error);
				console.error("Stream steps error:", error);
			});
			streamResult.messages.catch((error) => console.error("Stream messages error:", error));
			streamResult.usage.catch((error) => console.error("Stream usage error:", error));
			streamResult.totalUsage.catch((error) => console.error("Stream totalUsage error:", error));
		} catch (error) {
			rejectOnce(error);
		}
	});
}
var TOOLS_RELATED_ERROR_PATTERNS = [
	/does not support tools/i,
	/no endpoints found that support tool use/i,
	/invalid schema for function/i,
	/invalid.?function.?parameters/i,
	/functions are not supported/i,
	/unrecognized request argument.+tools/i,
	/tool use with function calling is unsupported/i,
	/tool_use_failed/i,
	/does not support function.?calling/i,
	/tools?\s+(is|are)\s+not\s+supported/i
];
function isToolRelatedError(error) {
	const message = String(error);
	return TOOLS_RELATED_ERROR_PATTERNS.some((pattern) => pattern.test(message));
}
var CONTENT_ARRAY_RELATED_ERROR_PATTERNS = [/messages\[\d+\][^"]*invalid type:\s*sequence,\s*expected\s+a\s+string/i, /messages\.\d+\.content[^"]*(?:expected|should be).*string/i];
/**
* Whether the given error indicates the provider rejected content-part arrays
* and the caller should auto-degrade to string-only `content` for this model.
*
* Use when:
* - Catching errors thrown by {@link streamFrom} so the chat store can flip
*   `contentArrayCompatibility` for the failing model key.
*
* Expects:
* - `error` may be an Error instance, a thrown SDK response object, a string,
*   or anything else; we coerce via `String(error)` and pattern-match.
*
* Returns:
* - `true` when the message matches a known "content array unsupported" wire
*   format from an OpenAI-compatible gateway, otherwise `false`.
*/
function isContentArrayRelatedError(error) {
	const message = String(error);
	return CONTENT_ARRAY_RELATED_ERROR_PATTERNS.some((pattern) => pattern.test(message));
}
function extractMessageContent(message) {
	if (typeof message.content === "string") return message.content;
	if (Array.isArray(message.content)) return message.content.map((part) => {
		if (typeof part === "string") return part;
		if (part && typeof part === "object" && "text" in part) return String(part.text ?? "");
		return "";
	}).join("");
	return "";
}
function getMessageFingerprint(message) {
	return [
		message.id ?? "",
		message.role,
		message.createdAt ?? "",
		extractMessageContent(message)
	].join("");
}
function mergeLoadedSessionMessages(storedMessages, currentMessages) {
	if (currentMessages.length === 0) return storedMessages;
	const currentNonSystemMessages = currentMessages.filter((message, index) => index !== 0 || message.role !== "system");
	if (currentNonSystemMessages.length === 0) return storedMessages;
	const seen = new Set(storedMessages.map(getMessageFingerprint));
	const extraMessages = currentNonSystemMessages.filter((message) => {
		const fingerprint = getMessageFingerprint(message);
		if (seen.has(fingerprint)) return false;
		seen.add(fingerprint);
		return true;
	});
	if (extraMessages.length === 0) return storedMessages;
	const systemMessage = storedMessages[0]?.role === "system" ? storedMessages[0] : currentMessages[0]?.role === "system" ? currentMessages[0] : void 0;
	if (storedMessages.length === 0 && systemMessage) return [systemMessage, ...extraMessages];
	return [...storedMessages, ...extraMessages];
}
//#endregion
//#region ../../node_modules/.pnpm/@xsai+tool@0.5.0-beta.2_zod_d467c5c7062cfca1811cef2a6ffe9dc8/node_modules/@xsai/tool/dist/index.js
var rawTool = ({ description, execute, name, parameters, strict }) => ({
	execute,
	function: {
		description,
		name,
		parameters: strict !== false ? strictJsonSchema(parameters) : parameters,
		strict: strict ?? true
	},
	type: "function"
});
var tool = async ({ description, execute, name, parameters, strict }) => {
	const schema = await toJsonSchema(parameters);
	return {
		execute,
		function: {
			description,
			name,
			parameters: strict !== false ? strictJsonSchema(schema) : schema,
			strict: strict ?? true
		},
		type: "function"
	};
};
//#endregion
//#region ../../packages/stage-ui/src/tools/character/orchestrator/spark-command-shared.ts
var JSON_SCHEMA_NULLABLE_SCALAR_TYPES$1 = new Set([
	"string",
	"number",
	"integer",
	"boolean",
	"null"
]);
var sparkCommandIntentSchema = _enum([
	"plan",
	"proposal",
	"action",
	"pause",
	"resume",
	"reroute",
	"context"
]);
var sparkCommandPrioritySchema = _enum([
	"critical",
	"high",
	"normal",
	"low"
]);
var sparkCommandInterruptSchema = union([
	literal("force"),
	literal("soft"),
	literal(false)
]);
var sparkCommandGuidanceOptionSchema$1 = object({
	label: string().describe("Short label for the option."),
	steps: array(string()).min(1).describe("Step-by-step actions the target should follow."),
	rationale: union([string(), _null()]).describe("Why this option makes sense."),
	possibleOutcome: union([array(string()), _null()]).describe("Expected outcomes if this option is followed."),
	risk: union([_enum([
		"high",
		"medium",
		"low",
		"none"
	]), _null()]).describe("Risk level of this option."),
	fallback: union([array(string()), _null()]).describe("Fallback steps if the main plan fails."),
	triggers: union([array(string()), _null()]).describe("Conditions that should trigger this option.")
}).strict();
var sparkCommandPersonaSchema$1 = object({
	traits: string().describe("Trait name to adjust behavior. For example, \"bravery\", \"cautiousness\", \"friendliness\"."),
	strength: _enum([
		"very-high",
		"high",
		"medium",
		"low",
		"very-low"
	])
}).strict();
var sparkNotifyCommandGuidanceSchema$1 = object({
	type: _enum([
		"proposal",
		"instruction",
		"memory-recall"
	]),
	persona: union([array(sparkCommandPersonaSchema$1), _null()]).describe("Personas can be used to adjust the behavior of sub-agents. For example, when using as NPC in games, or player in Minecraft, the persona can help define the character's traits and decision-making style."),
	options: array(sparkCommandGuidanceOptionSchema$1)
}).strict();
object({
	destinations: array(string()).min(1).describe("List of sub-agent IDs to send the command to"),
	interrupt: union([_enum([
		"force",
		"soft",
		"false"
	]), _null()]).describe("Interrupt type: force, soft, or false (no interrupt). A option to control whether this command is urgent enough to preempt ongoing tasks and require immediate attention."),
	priority: union([_enum([
		"critical",
		"high",
		"normal",
		"low"
	]), _null()]).describe("Semantic priority of the command, this affects how sub-agents prioritize it (queues, interruption queues, mq, etc.)."),
	intent: union([_enum([
		"plan",
		"proposal",
		"action",
		"pause",
		"resume",
		"reroute",
		"context"
	]), _null()]).describe("Intent of the command, indicating the nature of the instruction. If you attend to call other tools, use \"plan\" to reply with quick response to corresponding module / sub-agent."),
	ack: string().describe("Acknowledgment content used to be passed to sub-agents upon command receipt."),
	guidance: union([sparkNotifyCommandGuidanceSchema$1, _null()]).describe("Guidance for the sub-agent on how to interpret and execute the command with given context, persona settings, and reasoning.")
}).strict();
var sparkCommandMetadataEntrySchema = object({
	key: string().describe("Metadata key."),
	value: union([
		string(),
		number(),
		boolean(),
		_null()
	]).describe("Metadata value.")
}).strict();
var sparkCommandContextSchema = object({
	lane: union([string(), _null()]).describe("Logical context lane, for example \"game\" or \"memory\"."),
	ideas: union([array(string()), _null()]).describe("Loose ideas to attach to the target context."),
	hints: union([array(string()), _null()]).describe("Hints to attach to the target context."),
	strategy: _enum(ContextUpdateStrategy).describe("How the target should merge this context update."),
	text: string().describe("Primary text of the context update."),
	destinations: union([
		array(string()),
		object({ all: literal(true) }).strict(),
		object({
			include: union([array(string()), _null()]).describe("Included destinations."),
			exclude: union([array(string()), _null()]).describe("Excluded destinations.")
		}).strict()
	]).nullable().describe("Optional routing for the attached context update."),
	metadata: union([array(sparkCommandMetadataEntrySchema), _null()]).describe("JSON-like metadata for the context update, expressed as key-value pairs for schema compatibility.")
}).strict();
var sparkCommandGuidanceSchema = object({
	type: _enum([
		"proposal",
		"instruction",
		"memory-recall"
	]),
	persona: union([array(sparkCommandPersonaSchema$1), _null()]).describe("Persona traits that shape the target behavior."),
	options: array(sparkCommandGuidanceOptionSchema$1).min(1).describe("Concrete execution options for the target.")
}).strict();
var sparkCommandToolSchema = object({
	destinations: array(string()).min(1).describe("One or more target module or agent IDs for this command."),
	interrupt: union([sparkCommandInterruptSchema, _null()]).describe("Whether the command should preempt current work."),
	priority: union([sparkCommandPrioritySchema, _null()]).describe("Priority of the command."),
	intent: union([sparkCommandIntentSchema, _null()]).describe("Intent of the command."),
	ack: union([string(), _null()]).describe("Short acknowledgement or instruction summary for the receiver."),
	parentEventId: union([string(), _null()]).describe("Optional parent event ID when this command is a response to another event."),
	guidance: union([sparkCommandGuidanceSchema, _null()]).describe("Structured guidance for how the target should interpret and execute the command."),
	contexts: union([array(sparkCommandContextSchema), _null()]).describe("Optional context updates to attach to the command.")
}).strict();
function normalizeSparkCommandMetadata(metadata) {
	if (!metadata?.length) return void 0;
	return metadata.reduce((acc, entry) => {
		acc[entry.key] = entry.value;
		return acc;
	}, {});
}
function normalizeSparkCommandPersona(persona) {
	if (!persona?.length) return void 0;
	return persona.reduce((acc, entry) => {
		acc[entry.traits] = entry.strength;
		return acc;
	}, {});
}
function normalizeSparkCommandGuidanceOptions(options) {
	return options.map((option) => ({
		...option,
		rationale: option.rationale ?? void 0,
		possibleOutcome: option.possibleOutcome?.length ? option.possibleOutcome : void 0,
		risk: option.risk ?? void 0,
		fallback: option.fallback?.length ? option.fallback : void 0,
		triggers: option.triggers?.length ? option.triggers : void 0
	}));
}
function normalizeSparkCommandDestinations(destinations) {
	if (destinations == null) return void 0;
	if (Array.isArray(destinations) || "all" in destinations) return destinations;
	const include = destinations.include?.length ? destinations.include : void 0;
	const exclude = destinations.exclude?.length ? destinations.exclude : void 0;
	if (!include && !exclude) return void 0;
	return {
		include,
		exclude
	};
}
function normalizeSparkCommandStringList(value) {
	return value?.length ? value : void 0;
}
function normalizeSparkCommandStringValue(value) {
	return value ?? void 0;
}
function isJsonSchema$1(value) {
	return Boolean(value && !Array.isArray(value) && typeof value === "object");
}
function normalizeNullableAnyOf$1(schema) {
	const next = { ...schema };
	if (next.properties) next.properties = Object.fromEntries(Object.entries(next.properties).map(([key, value]) => {
		if (!isJsonSchema$1(value)) return [key, value];
		return [key, normalizeNullableAnyOf$1(value)];
	}));
	if (Array.isArray(next.items)) next.items = next.items.map((item) => isJsonSchema$1(item) ? normalizeNullableAnyOf$1(item) : item);
	else if (isJsonSchema$1(next.items)) next.items = normalizeNullableAnyOf$1(next.items);
	if (next.anyOf) {
		next.anyOf = next.anyOf.map((value) => isJsonSchema$1(value) ? normalizeNullableAnyOf$1(value) : value);
		const normalizedEntries = next.anyOf.filter(isJsonSchema$1);
		const primitiveTypes = normalizedEntries.map((entry) => entry.type).filter((type) => typeof type === "string");
		const dedupedPrimitiveTypes = [...new Set(primitiveTypes)];
		if (primitiveTypes.length === normalizedEntries.length && dedupedPrimitiveTypes.length > 0 && dedupedPrimitiveTypes.every((type) => type !== void 0 && JSON_SCHEMA_NULLABLE_SCALAR_TYPES$1.has(type))) {
			delete next.anyOf;
			next.type = dedupedPrimitiveTypes;
		}
	}
	if (next.oneOf) next.oneOf = next.oneOf.map((value) => isJsonSchema$1(value) ? normalizeNullableAnyOf$1(value) : value);
	return next;
}
//#endregion
//#region ../../packages/stage-ui/src/tools/character/orchestrator/spark-command.ts
async function createSparkCommandTool(options) {
	return [rawTool({
		name: "builtIn_emitSparkCommand",
		description: "Send a spark:command to one or more frontend-connected modules or sub-agents.",
		parameters: normalizeNullableAnyOf$1(await toJsonSchema(sparkCommandToolSchema)),
		execute: async (rawPayload) => {
			const payload = rawPayload;
			const command = {
				id: nanoid(),
				eventId: nanoid(),
				parentEventId: payload.parentEventId ?? void 0,
				commandId: nanoid(),
				interrupt: payload.interrupt ?? false,
				priority: payload.priority ?? "normal",
				intent: payload.intent ?? "action",
				ack: payload.ack ?? void 0,
				guidance: payload.guidance ? {
					type: payload.guidance.type,
					persona: normalizeSparkCommandPersona(payload.guidance.persona ?? void 0),
					options: normalizeSparkCommandGuidanceOptions(payload.guidance.options)
				} : void 0,
				contexts: payload.contexts?.map((context) => ({
					id: nanoid(),
					contextId: nanoid(),
					lane: normalizeSparkCommandStringValue(context.lane),
					ideas: normalizeSparkCommandStringList(context.ideas),
					hints: normalizeSparkCommandStringList(context.hints),
					strategy: context.strategy,
					text: context.text,
					destinations: normalizeSparkCommandDestinations(context.destinations),
					metadata: normalizeSparkCommandMetadata(context.metadata ?? void 0)
				})),
				destinations: payload.destinations
			};
			options.sendSparkCommand(command);
			return `spark:command sent (${command.commandId}) to ${command.destinations.join(", ")}`;
		}
	})];
}
//#endregion
//#region ../../packages/core-agent/dist/agents/spark-notify/index.mjs
function formatMetadataSource(source) {
	if (!source?.plugin) return void 0;
	const pluginId = source.plugin.id;
	const instanceId = source.id;
	return instanceId ? `${pluginId}:${instanceId}` : pluginId;
}
/**
* Resolves a stable source key for websocket-originated events.
*
* Before:
* - `{ source: "minecraft" }`
* - `{ metadata: { source: { plugin: { id: "p" }, id: "i" } } }`
*
* After:
* - `"minecraft"`
* - `"p:i"`
*/
function getEventSourceKey(event, fallback = "unknown") {
	return formatMetadataSource(event.metadata?.source) ?? event.source ?? fallback;
}
var JSON_SCHEMA_NULLABLE_SCALAR_TYPES = new Set([
	"string",
	"number",
	"integer",
	"boolean",
	"null"
]);
function isJsonSchema(value) {
	return Boolean(value && !Array.isArray(value) && typeof value === "object");
}
/**
* Normalizes nullable scalar unions in generated JSON schema.
*
* Before:
* - `{ anyOf: [{ type: 'string' }, { type: 'null' }] }`
*
* After:
* - `{ type: ['string', 'null'] }`
*/
function normalizeNullableAnyOf(schema) {
	const next = { ...schema };
	if (next.properties) next.properties = Object.fromEntries(Object.entries(next.properties).map(([key, value]) => {
		if (!isJsonSchema(value)) return [key, value];
		return [key, normalizeNullableAnyOf(value)];
	}));
	if (Array.isArray(next.items)) next.items = next.items.map((item) => isJsonSchema(item) ? normalizeNullableAnyOf(item) : item);
	else if (isJsonSchema(next.items)) next.items = normalizeNullableAnyOf(next.items);
	if (next.anyOf) {
		next.anyOf = next.anyOf.map((value) => isJsonSchema(value) ? normalizeNullableAnyOf(value) : value);
		const normalizedEntries = next.anyOf.filter(isJsonSchema);
		const primitiveTypes = normalizedEntries.map((entry) => entry.type).filter((type) => typeof type === "string");
		const dedupedPrimitiveTypes = [...new Set(primitiveTypes)];
		if (primitiveTypes.length === normalizedEntries.length && dedupedPrimitiveTypes.length > 0 && dedupedPrimitiveTypes.every((type) => JSON_SCHEMA_NULLABLE_SCALAR_TYPES.has(String(type)))) {
			delete next.anyOf;
			next.type = dedupedPrimitiveTypes;
		}
	}
	if (next.oneOf) next.oneOf = next.oneOf.map((value) => isJsonSchema(value) ? normalizeNullableAnyOf(value) : value);
	return next;
}
var sparkCommandGuidanceOptionSchema = object({
	label: string().describe("Short label for the option."),
	steps: array(string()).min(1).describe("Step-by-step actions the target should follow."),
	rationale: union([string(), _null()]).describe("Why this option makes sense."),
	possibleOutcome: union([array(string()), _null()]).describe("Expected outcomes if this option is followed."),
	risk: union([_enum([
		"high",
		"medium",
		"low",
		"none"
	]), _null()]).describe("Risk level of this option."),
	fallback: union([array(string()), _null()]).describe("Fallback steps if the main plan fails."),
	triggers: union([array(string()), _null()]).describe("Conditions that should trigger this option.")
}).strict();
var sparkCommandPersonaSchema = object({
	traits: string().describe("Trait name to adjust behavior. For example, \"bravery\", \"cautiousness\", \"friendliness\"."),
	strength: _enum([
		"very-high",
		"high",
		"medium",
		"low",
		"very-low"
	])
}).strict();
var sparkNotifyCommandGuidanceSchema = object({
	type: _enum([
		"proposal",
		"instruction",
		"memory-recall"
	]),
	persona: union([array(sparkCommandPersonaSchema), _null()]).describe("Optional persona controls for the receiver."),
	options: array(sparkCommandGuidanceOptionSchema)
}).strict();
var sparkNotifyCommandSchema = object({ commands: array(object({
	destinations: array(string()).min(1).describe("List of sub-agent IDs to send the command to"),
	interrupt: union([_enum([
		"force",
		"soft",
		"false"
	]), _null()]).describe("Interrupt type: force, soft, or false (no interrupt)."),
	priority: union([_enum([
		"critical",
		"high",
		"normal",
		"low"
	]), _null()]).describe("Semantic priority of the command."),
	intent: union([_enum([
		"plan",
		"proposal",
		"action",
		"pause",
		"resume",
		"reroute",
		"context"
	]), _null()]).describe("Intent of the command."),
	ack: string().describe("Acknowledgment content used to be passed to sub-agents upon command receipt."),
	guidance: union([sparkNotifyCommandGuidanceSchema, _null()]).describe("Guidance for the sub-agent on how to interpret and execute the command.")
}).strict()).describe("List of commands to issue to sub-agents. Empty array can be used for zero commands.") }).strict();
/**
* Normalizes provider-facing notify command payloads into websocket draft commands.
*
* Use when:
* - LLM output has been validated against `sparkNotifyCommandSchema`
* - You need `spark:command`-compatible draft objects
*
* Expects:
* - Input shape from one `commands[]` entry
*
* Returns:
* - Runtime-ready command draft for downstream emitters
*/
function normalizeSparkNotifyCommand(command) {
	return {
		destinations: command.destinations,
		guidance: command.guidance ? {
			type: command.guidance.type,
			persona: command.guidance.persona?.reduce((acc, curr) => {
				acc[curr.traits] = curr.strength;
				return acc;
			}, {}) || void 0,
			options: command.guidance.options.map((option) => ({
				...option,
				rationale: option.rationale ?? void 0,
				possibleOutcome: option.possibleOutcome?.length ? option.possibleOutcome : void 0,
				risk: option.risk ?? void 0,
				fallback: option.fallback?.length ? option.fallback : void 0,
				triggers: option.triggers?.length ? option.triggers : void 0
			}))
		} : void 0,
		contexts: [],
		priority: command.priority || "normal",
		intent: command.intent || "action",
		ack: command.ack || void 0,
		interrupt: command.interrupt === "false" || command.interrupt == null ? false : command.interrupt
	};
}
/**
* Creates built-in tools used by the Spark Notify agent.
*
* Use when:
* - Running the Spark Notify agent on any runtime (web, desktop, eval harness)
* - You need "no response" and "command draft" tool pathways
*
* Expects:
* - Callbacks for command collection and no-response signaling
*
* Returns:
* - Tool array consumable by `@xsai/stream-text`
*/
async function createSparkNotifyTools(options) {
	const allowNoResponse = options.allowNoResponse !== false;
	const allowSparkCommand = options.allowSparkCommand !== false;
	const tools = [];
	const sparkNoResponseTool = rawTool({
		name: "builtIn_sparkNoResponse",
		description: "Indicate that no response or action is needed for the current spark:notify event.",
		parameters: normalizeNullableAnyOf(await toJsonSchema(object({}).strict())),
		execute: async (_rawPayload, context) => {
			options.onTrace?.({
				type: "model-output-tool-call",
				payload: {
					toolName: "builtIn_sparkNoResponse",
					toolCallId: context?.toolCallId
				}
			});
			options.onNoResponse();
			options.onTrace?.({
				type: "tool-execution",
				payload: {
					toolName: "builtIn_sparkNoResponse",
					toolCallId: context?.toolCallId,
					responseMode: "no-response"
				}
			});
			return "AIRI System: Acknowledged, no response or action will be processed.";
		}
	});
	if (allowNoResponse) tools.push(sparkNoResponseTool);
	const sparkCommandTool = rawTool({
		name: "builtIn_sparkCommand",
		description: "Issue a spark:command to sub-agents. You can call this tool multiple times.",
		parameters: normalizeNullableAnyOf(await toJsonSchema(sparkNotifyCommandSchema)),
		execute: async (rawPayload, context) => {
			options.onTrace?.({
				type: "model-output-tool-call",
				payload: {
					toolName: "builtIn_sparkCommand",
					toolCallId: context?.toolCallId,
					rawPayload
				}
			});
			try {
				const validated = await validate(sparkNotifyCommandSchema, rawPayload);
				options.onCommands(validated.commands.map(normalizeSparkNotifyCommand));
				options.onTrace?.({
					type: "tool-execution",
					payload: {
						toolName: "builtIn_sparkCommand",
						toolCallId: context?.toolCallId,
						commandCount: validated.commands.length
					}
				});
			} catch (error) {
				options.onTrace?.({
					type: "tool-execution",
					payload: {
						toolName: "builtIn_sparkCommand",
						toolCallId: context?.toolCallId,
						ok: false,
						error: errorMessageFrom(error)
					}
				});
				return `AIRI System: Error - invalid spark_command parameters: ${errorMessageFrom(error)}`;
			}
			return "AIRI System: Acknowledged, command fired.";
		}
	});
	if (allowSparkCommand) tools.push(sparkCommandTool);
	return { tools };
}
/**
* Serializes one spark-notify payload into the user message content sent to the model.
*
* Use when:
* - A runtime needs the default JSON envelope for spark-notify
* - A host optionally appends one-off serialized context sections for the current run
*
* Expects:
* - `messageOverride` content to already be provider-safe text
*
* Returns:
* - A single provider-ready user message string
*/
function renderSparkNotifyUserMessage(input) {
	if (input.messageOverride?.replaceUserMessage) return input.messageOverride.replaceUserMessage;
	return [JSON.stringify({
		notify: input.event.data,
		source: input.event.source
	}, null, 2), ...input.messageOverride?.appendUserSections ?? []].filter((section) => section.trim().length > 0).join("\n\n");
}
/**
* Builds the instruction block prepended to Spark Notify agent prompts.
*
* Use when:
* - Handling `spark:notify` events
* - Constructing the per-turn system instruction for the notify reaction agent
*
* Expects:
* - `moduleName` resolved from event source metadata
*
* Returns:
* - Multiline instruction text for system prompt composition
*/
function getSparkNotifyHandlingAgentInstruction(moduleName) {
	return [
		"This is AIRI system, the life pod hosting your consciousness. You don't need to respond to me or every spark:notify event directly.",
		`Another module "${moduleName}" triggered spark:notify event for you to checkout.`,
		"You may call the built-in tool \"builtIn_sparkCommand\" to issue spark:command to sub-agents as needed.",
		"For any of the output that is not a tool call, it will be streamed to user's interface and maybe processed with text to speech system ",
		"to be played out loud as your actual reaction to the spark:notify event."
	].join("\n");
}
function resolveSparkNotifyRuntimePolicy(control) {
	if (control?.forceTextResponse && control?.forceSparkCommandResponse) console.warn("[spark:notify] forceTextResponse and forceSparkCommandResponse were both set; preferring forceTextResponse");
	if (control?.forceTextResponse) return {
		allowNoResponse: false,
		allowSparkCommand: false,
		supportsTools: false,
		waitForTools: false,
		ignoreTextOutput: false
	};
	if (control?.forceSparkCommandResponse) return {
		allowNoResponse: false,
		allowSparkCommand: true,
		supportsTools: true,
		waitForTools: true,
		toolChoice: {
			type: "function",
			function: { name: "builtIn_sparkCommand" }
		},
		ignoreTextOutput: true
	};
	if (control?.forceResponse) return {
		allowNoResponse: false,
		allowSparkCommand: true,
		supportsTools: true,
		waitForTools: true,
		ignoreTextOutput: false
	};
	return {
		allowNoResponse: true,
		allowSparkCommand: true,
		supportsTools: true,
		waitForTools: true,
		ignoreTextOutput: false
	};
}
function traceSpark(deps, event) {
	deps.onTrace?.(event);
}
/**
* Creates a platform-agnostic Spark Notify event handler.
*
* Use when:
* - A runtime consumes websocket `spark:notify` events
* - Reactions and command drafts should be generated by an LLM with built-in tools
* - You want identical behavior across stage-ui and offline eval harnesses
*
* Expects:
* - Stream/provider adapters and state accessors passed in `deps`
*
* Returns:
* - `handle(event, control)` function that applies queue/processing policy and returns generated commands
*
* Call stack:
*
* `handle`
*   -> `runNotifyAgent`
*     -> `createSparkNotifyTools`
*       -> `deps.stream`
*         -> `deps.onReactionDelta`/`deps.onReactionEnd`
*/
function setupAgentSparkNotifyHandler(deps) {
	async function runNotifyAgent(event, control) {
		const activeProvider = deps.getActiveProvider();
		const activeModel = deps.getActiveModel();
		if (!activeProvider || !activeModel) {
			console.warn("Spark notify ignored: missing active provider or model");
			return;
		}
		const runtimePolicy = resolveSparkNotifyRuntimePolicy(control);
		const chatProvider = await deps.getProviderInstance(activeProvider);
		const commandDrafts = [];
		let noResponse = false;
		const { tools } = await createSparkNotifyTools({
			onNoResponse: () => {
				noResponse = true;
			},
			onCommands: (commands) => commandDrafts.push(...commands),
			onTrace: deps.onTrace,
			allowNoResponse: runtimePolicy.allowNoResponse,
			allowSparkCommand: runtimePolicy.allowSparkCommand
		});
		const messages = [{
			role: "system",
			content: [
				deps.getSystemPrompt(),
				getSparkNotifyHandlingAgentInstruction(getEventSourceKey(event)),
				...control?.messageOverride?.appendSystemInstructions ?? []
			].filter(Boolean).join("\n\n")
		}, {
			role: "user",
			content: renderSparkNotifyUserMessage({
				event,
				messageOverride: control?.messageOverride
			})
		}];
		traceSpark(deps, {
			type: "messages-rendered",
			payload: {
				eventId: event.data.eventId,
				source: event.source,
				messageCount: messages.length,
				toolCount: tools.length,
				renderedMessages: messages
			}
		});
		traceSpark(deps, {
			type: "tools-prepared",
			payload: {
				eventId: event.data.eventId,
				toolNames: tools.flatMap((tool) => {
					const name = tool.function?.name;
					return name ? [name] : [];
				}),
				toolExposure: tools.flatMap((tool) => {
					const name = tool.function?.name;
					if (!name) return [];
					return [{
						name,
						description: tool.function?.description
					}];
				}),
				allowNoResponse: runtimePolicy.allowNoResponse,
				allowSparkCommand: runtimePolicy.allowSparkCommand,
				supportsTools: runtimePolicy.supportsTools,
				waitForTools: runtimePolicy.waitForTools
			}
		});
		traceSpark(deps, {
			type: "model-input",
			payload: {
				eventId: event.data.eventId,
				model: activeModel,
				provider: activeProvider,
				messages,
				toolChoice: runtimePolicy.toolChoice ?? null,
				supportsTools: runtimePolicy.supportsTools,
				waitForTools: runtimePolicy.waitForTools
			}
		});
		let fullText = "";
		await deps.stream(activeModel, chatProvider, messages, {
			tools,
			supportsTools: runtimePolicy.supportsTools,
			waitForTools: runtimePolicy.waitForTools,
			toolChoice: runtimePolicy.toolChoice,
			onStreamEvent: async (streamEvent) => {
				if (streamEvent.type === "text-delta") {
					if (runtimePolicy.ignoreTextOutput || noResponse) return;
					const nextText = `${fullText}${streamEvent.text}`;
					traceSpark(deps, {
						type: "model-output-text",
						payload: {
							eventId: event.data.id,
							text: streamEvent.text,
							accumulatedText: nextText
						}
					});
					deps.onReactionDelta(event.data.id, streamEvent.text);
					fullText = nextText;
				}
				if (streamEvent.type === "tool-call") traceSpark(deps, {
					type: "model-output-tool-call",
					payload: {
						eventId: event.data.eventId,
						kind: "tool-call",
						...streamEvent
					}
				});
				if (streamEvent.type === "tool-result") traceSpark(deps, {
					type: "tool-execution",
					payload: {
						eventId: event.data.eventId,
						kind: "tool-result",
						...streamEvent
					}
				});
				if (streamEvent.type === "finish") if (noResponse) deps.onReactionEnd(event.data.id, "");
				else deps.onReactionEnd(event.data.id, fullText);
				if (streamEvent.type === "error") {
					deps.onReactionEnd(event.data.id, fullText);
					throw streamEvent.error ?? /* @__PURE__ */ new Error("Spark notify stream error");
				}
			}
		});
		const reaction = fullText.trim();
		traceSpark(deps, {
			type: "result",
			payload: {
				eventId: event.data.eventId,
				reaction,
				commandCount: commandDrafts.length,
				noResponse,
				supportsTools: runtimePolicy.supportsTools,
				commands: commandDrafts,
				normalizedReaction: reaction,
				normalizedCommands: commandDrafts
			}
		});
		return {
			reaction,
			commands: commandDrafts
		};
	}
	async function handle(event, control) {
		if (event.data.urgency !== "immediate" && deps.getPending().length > 0) {
			deps.setPending([...deps.getPending(), event]);
			return;
		}
		if (deps.getProcessing()) {
			deps.setPending([...deps.getPending(), event]);
			return;
		}
		deps.setProcessing(true);
		try {
			const response = await runNotifyAgent(event, control);
			if (!response) return void 0;
			return { commands: (response.commands ?? []).map((command) => ({
				id: nanoid(),
				eventId: nanoid(),
				parentEventId: event.data.id,
				commandId: nanoid(),
				interrupt: (command.interrupt === true ? "force" : command.interrupt) ?? false,
				priority: command.priority ?? "normal",
				intent: command.intent ?? "action",
				ack: command.ack,
				guidance: command.guidance,
				contexts: command.contexts,
				destinations: command.destinations ?? []
			})).filter((command) => command.destinations.length > 0) };
		} finally {
			deps.setProcessing(false);
		}
	}
	return { handle };
}
//#endregion
//#region ../../packages/stage-ui/src/tools/debug.ts
var tools = [tool({
	name: "builtIn_debugRandomNumber",
	description: "Generate a random number between 0 and 1",
	execute: async () => {
		return new Promise((resolve) => {
			setTimeout(() => {
				resolve(Math.random().toString());
			}, 1e3);
		});
	},
	parameters: object({})
})];
var debug = async () => Promise.all(tools);
//#endregion
//#region ../../packages/stage-ui/src/tools/mcp.ts
/**
* Creates MCP proxy tools backed by a runtime-provided transport.
*
* Use when:
* - A runtime wants to register MCP tools into the shared LLM tool store
*
* Expects:
* - The runtime implements the `McpToolRuntime` contract
*
* Returns:
* - xsai tool definition promises for MCP listing and invocation
*/
function createMcpTools(runtime) {
	return [tool({
		name: "builtIn_mcpListTools",
		description: "List all available MCP tools. Call this first to discover tool names before calling builtIn_mcpCallTool.",
		execute: async () => {
			try {
				return await runtime.listTools();
			} catch (error) {
				console.warn("[builtIn_mcpListTools] failed to list tools:", error);
				return "";
			}
		},
		parameters: object({}).strict()
	}), tool({
		name: "builtIn_mcpCallTool",
		description: "Call an MCP tool by name. Use builtIn_mcpListTools first to get available tool names.",
		execute: async ({ name, arguments: argsJson }) => {
			try {
				const args = argsJson ? JSON.parse(argsJson) : {};
				return await runtime.callTool({
					name,
					arguments: args
				});
			} catch (error) {
				return {
					isError: true,
					content: [{
						type: "text",
						text: errorMessageFrom(error) ?? String(error)
					}]
				};
			}
		},
		parameters: object({
			name: string().describe("Tool name in \"<serverName>::<toolName>\" format"),
			arguments: string().describe("JSON object of tool arguments, e.g. {\"query\":\"hello\",\"limit\":10}")
		}).strict()
	})];
}
function createUnavailableMcpToolRuntime() {
	return {
		async listTools() {
			throw new Error("MCP tools are not available in this runtime.");
		},
		async callTool() {
			throw new Error("MCP tools are not available in this runtime.");
		}
	};
}
/**
* Builds the default stage-ui MCP tool set without depending on runtime singletons.
*
* Use when:
* - Shared code needs the MCP tool schema before a concrete runtime registers live implementations
*
* Expects:
* - Runtime-specific callers override these tools through `useLlmToolsStore`
*
* Returns:
* - MCP tool definitions with an unavailable-runtime fallback
*/
async function mcp() {
	return await Promise.all(createMcpTools(createUnavailableMcpToolRuntime()));
}
//#endregion
//#region ../../packages/stage-ui/src/stores/llm-tools.ts
/**
* Stores runtime-registered xsai tools keyed by provider.
*
* Use when:
* - App runtimes need to publish additional LLM tools into shared stage-ui logic
*
* Expects:
* - Provider names are stable identifiers such as `mcp` or `plugin-tools`
*
* Returns:
* - A merged reactive list of all currently registered tools
*/
var useLlmToolsStore = defineStore("llm-tools", () => {
	const toolsByProvider = ref({});
	const providerRegistrationTokens = /* @__PURE__ */ new Map();
	const pendingRegistrations = /* @__PURE__ */ new Map();
	function assignTools(provider, tools) {
		toolsByProvider.value = {
			...toolsByProvider.value,
			[provider]: [...tools]
		};
	}
	function registerTools(provider, tools) {
		const registrationToken = Symbol(provider);
		providerRegistrationTokens.set(provider, registrationToken);
		if (Array.isArray(tools)) {
			pendingRegistrations.delete(provider);
			assignTools(provider, tools);
			return Promise.resolve([...tools]);
		}
		const registration = Promise.resolve(tools).then((resolvedTools) => {
			if (providerRegistrationTokens.get(provider) !== registrationToken) return resolvedTools;
			assignTools(provider, resolvedTools);
			return resolvedTools;
		}).finally(() => {
			if (providerRegistrationTokens.get(provider) === registrationToken) pendingRegistrations.delete(provider);
		});
		pendingRegistrations.set(provider, registration.then(() => void 0, () => void 0));
		return registration;
	}
	function clearTools(provider) {
		providerRegistrationTokens.set(provider, Symbol(provider));
		pendingRegistrations.delete(provider);
		const { [provider]: _removed, ...remaining } = toolsByProvider.value;
		toolsByProvider.value = remaining;
	}
	async function awaitPendingRegistrations() {
		while (pendingRegistrations.size > 0) await Promise.all(pendingRegistrations.values());
	}
	return {
		activeTools: computed(() => Object.values(toolsByProvider.value).flat()),
		awaitPendingRegistrations,
		clearTools,
		registerTools,
		toolsByProvider
	};
});
//#endregion
//#region ../../packages/stage-ui/src/stores/llm.ts
function toolNameFrom(tool) {
	const candidate = tool;
	return candidate.function?.name ?? candidate.name;
}
var useLLM = defineStore("llm", () => {
	const toolsCompatibility = ref(/* @__PURE__ */ new Map());
	const contentArrayCompatibility = ref(/* @__PURE__ */ new Map());
	const modsServerChannelStore = useModsServerChannelStore();
	const llmToolsStore = useLlmToolsStore();
	async function stream(model, chatProvider, messages, options) {
		const key = modelKey(model, chatProvider);
		const sendSparkCommand = (command) => {
			command.destinations = [];
			modsServerChannelStore.send({
				type: "spark:command",
				data: command
			});
		};
		const builtinToolsResolver = async () => {
			await llmToolsStore.awaitPendingRegistrations();
			return uniqBy([
				...await mcp(),
				...await debug(),
				...await createSparkCommandTool({ sendSparkCommand }),
				...await llmToolsStore.activeTools
			].toReversed(), (tool) => toolNameFrom(tool) ?? tool).toReversed();
		};
		const runStream = () => streamFrom({
			model,
			chatProvider,
			messages,
			options: {
				...options,
				toolsCompatibility: toolsCompatibility.value,
				contentArrayCompatibility: contentArrayCompatibility.value
			},
			builtinToolsResolver
		});
		try {
			await runStream();
		} catch (err) {
			if (isToolRelatedError(err)) {
				console.warn(`[llm] Auto-disabling tools for "${key}" due to tool-related error`);
				toolsCompatibility.value.set(key, false);
			}
			if (isContentArrayRelatedError(err) && contentArrayCompatibility.value.get(key) !== false) {
				console.warn(`[llm] Auto-disabling content-part arrays for "${key}" and retrying once`);
				contentArrayCompatibility.value.set(key, false);
				await runStream();
				return;
			}
			throw err;
		}
	}
	async function models(apiUrl, apiKey) {
		if (apiUrl === "") return [];
		try {
			return await listModels({
				baseURL: apiUrl.endsWith("/") ? apiUrl : `${apiUrl}/`,
				apiKey
			});
		} catch (err) {
			if (String(err).includes(`Failed to construct 'URL': Invalid URL`)) return [];
			throw err;
		}
	}
	return {
		models,
		stream
	};
});
//#endregion
//#region ../../packages/stage-ui/src/composables/vision/use-vision-workloads.ts
var VISION_WORKLOADS = [
	{
		id: "screen:interpret",
		label: "Screen interpret",
		description: "Summarize what is on screen and relevant UI state.",
		prompt: [
			"You are an on-device vision assistant.",
			"Interpret the current screen in a concise, structured summary:",
			"- identify the active app or page",
			"- list key UI elements and their states",
			"- call out user intent or next likely action",
			"Keep it factual and short, avoid speculation."
		].join("\n")
	},
	{
		id: "screen:understand",
		label: "Screen understanding",
		description: "Explain screen intent and key tasks.",
		prompt: ["Explain what the screen is for and what the user can do next.", "Focus on primary actions, warnings, and notable state changes."].join("\n")
	},
	{
		id: "screen:ocr",
		label: "OCR focus",
		description: "Extract readable text from the screen.",
		prompt: ["Extract visible text from the screen.", "Return plain text, preserve structure with line breaks when possible."].join("\n")
	},
	{
		id: "screen:ui-automation",
		label: "UI automation",
		description: "Describe actionable UI elements for automation.",
		prompt: ["Identify actionable UI elements (buttons, inputs, menus).", "Return a list of elements with labels and approximate purpose."].join("\n")
	}
];
function getVisionWorkload(id) {
	return VISION_WORKLOADS.find((workload) => workload.id === id) || VISION_WORKLOADS[0];
}
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/vision/store.ts
var useVisionStore = defineStore("vision", () => {
	const providersStore = useProvidersStore();
	const activeProvider = useLocalStorageManualReset("settings/vision/active-provider", "");
	const activeModel = useLocalStorageManualReset("settings/vision/active-model", "");
	const activeCustomModelName = useLocalStorageManualReset("settings/vision/active-custom-model", "");
	const ollamaThinkingEnabled = useLocalStorageManualReset("settings/vision/ollama-thinking-enabled", false);
	const modelSearchQuery = refManualReset("");
	const providerMetadata = computed(() => {
		if (!activeProvider.value) return null;
		return providersStore.providerMetadata[activeProvider.value] ?? null;
	});
	const supportsModelListing = computed(() => {
		return providerMetadata.value?.capabilities.listModels !== void 0;
	});
	const providerModels = computed(() => {
		if (!activeProvider.value) return [];
		return providersStore.getModelsForProvider(activeProvider.value);
	});
	const isLoadingActiveProviderModels = computed(() => {
		if (!activeProvider.value) return false;
		return providersStore.isLoadingModels[activeProvider.value] || false;
	});
	const activeProviderModelError = computed(() => {
		if (!activeProvider.value) return null;
		return providersStore.modelLoadError[activeProvider.value] || null;
	});
	const configured = computed(() => {
		return !!activeProvider.value && !!activeModel.value;
	});
	function resetModelSelection() {
		activeModel.reset();
		activeCustomModelName.reset();
		modelSearchQuery.reset();
	}
	async function loadModelsForProvider(provider) {
		if (provider && providerMetadata.value?.capabilities.listModels !== void 0) await providersStore.fetchModelsForProvider(provider);
	}
	async function getModelsForProvider(provider) {
		if (provider && providerMetadata.value?.capabilities.listModels !== void 0) return providersStore.getModelsForProvider(provider);
		return [];
	}
	function resetState() {
		activeProvider.reset();
		resetModelSelection();
	}
	return {
		activeProvider,
		activeModel,
		customModelName: activeCustomModelName,
		ollamaThinkingEnabled,
		modelSearchQuery,
		supportsModelListing,
		providerModels,
		isLoadingActiveProviderModels,
		activeProviderModelError,
		configured,
		resetModelSelection,
		loadModelsForProvider,
		getModelsForProvider,
		resetState
	};
});
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/vision/orchestrator.ts
function getVisionContextId(payload) {
	return payload.sourceId ? `vision:${payload.workloadId}:${payload.sourceId}` : `vision:${payload.workloadId}`;
}
/**
* Coordinates screen-capture inference and optional context publishing for vision workflows.
*
* Use when:
* - A renderer page captures frames and needs multimodal inference results
* - Successful results may also need to become context updates for downstream modules
*
* Expects:
* - The vision settings store to already contain an active provider and model
*
* Returns:
* - A Pinia store that tracks the latest result, last error, and capture-processing actions
*/
var useVisionOrchestratorStore = defineStore("vision-orchestrator", () => {
	const { activeProvider, activeModel } = storeToRefs(useVisionStore());
	const modsServerChannelStore = useModsServerChannelStore();
	const { runVisionInference, lastText } = useVisionInference();
	const lastResultText = ref("");
	const lastResultAt = ref(null);
	const lastError = ref(null);
	const lastWorkloadId = ref("screen:interpret");
	async function processCapture(payload) {
		if (!activeProvider.value || !activeModel.value) {
			const configurationError = /* @__PURE__ */ new Error("Vision model is not configured");
			recordError(configurationError);
			throw configurationError;
		}
		lastWorkloadId.value = payload.workloadId;
		try {
			const text = await runVisionInference({
				imageDataUrl: payload.imageDataUrl,
				workloadId: payload.workloadId
			});
			lastResultText.value = text;
			lastResultAt.value = Date.now();
			lastError.value = null;
			if (payload.publishContext) {
				const workload = getVisionWorkload(payload.workloadId);
				const content = [{
					type: "text",
					text
				}, {
					type: "image_url",
					image_url: { url: payload.imageDataUrl }
				}];
				modsServerChannelStore.sendContextUpdate({
					strategy: ContextUpdateStrategy.ReplaceSelf,
					contextId: getVisionContextId(payload),
					text,
					content,
					metadata: {
						module: "vision",
						workload: workload.id,
						workloadLabel: workload.label,
						sourceId: payload.sourceId,
						capturedAt: payload.capturedAt,
						provider: activeProvider.value,
						model: activeModel.value
					}
				});
				return {
					contextUpdates: 1,
					text
				};
			}
			return {
				contextUpdates: 0,
				text
			};
		} catch (error) {
			recordError(error);
			throw error;
		}
	}
	function recordError(error) {
		lastError.value = errorMessageFrom(error) ?? "Unknown error";
	}
	return {
		lastText,
		lastResultText,
		lastResultAt,
		lastError,
		lastWorkloadId,
		processCapture,
		recordError
	};
});
//#endregion
//#region ../../packages/stage-ui/src/stores/modules/vision/processing-store.ts
var DEFAULT_CAPTURE_INTERVAL_MS = 3e3;
var HISTORY_MAX_AGE_MS = 300 * 1e3;
var PROCESSING_HISTORY_LIMIT = 240;
function trimHistoryByAge(history, maxAgeMs) {
	const cutoff = Date.now() - maxAgeMs;
	while (history.length > 0 && history[0] < cutoff) history.shift();
}
function countInWindow(history, windowMs) {
	const cutoff = Date.now() - windowMs;
	let count = 0;
	for (let index = history.length - 1; index >= 0; index -= 1) {
		if (history[index] < cutoff) break;
		count += 1;
	}
	return count;
}
var useVisionProcessingStore = defineStore("vision-processing", () => {
	const captureIntervalMs = useLocalStorageManualReset("settings/vision/capture-interval-ms", DEFAULT_CAPTURE_INTERVAL_MS);
	const isRunning = ref(false);
	const isProcessing = ref(false);
	const tickCount = ref(0);
	const skippedTicks = ref(0);
	const captureCount = ref(0);
	const contextUpdateCount = ref(0);
	const lastTickAt = ref(null);
	const lastCaptureAt = ref(null);
	const lastContextUpdateAt = ref(null);
	const lastProcessingDurationMs = ref(null);
	const lastError = ref(null);
	const processingHistoryMs = ref([]);
	const captureHistory = ref([]);
	const contextUpdateHistory = ref([]);
	let intervalHandle = null;
	const tickHandler = ref(null);
	const captureRatePerMinute = computed(() => countInWindow(captureHistory.value, 6e4));
	const contextUpdateRatePerMinute = computed(() => countInWindow(contextUpdateHistory.value, 6e4));
	const averageProcessingMs = computed(() => {
		if (processingHistoryMs.value.length === 0) return 0;
		return processingHistoryMs.value.reduce((sum, value) => sum + value, 0) / processingHistoryMs.value.length;
	});
	function recordProcessingDuration(durationMs) {
		lastProcessingDurationMs.value = durationMs;
		processingHistoryMs.value = [...processingHistoryMs.value, durationMs].slice(-PROCESSING_HISTORY_LIMIT);
	}
	function recordCapture(capturedAt = Date.now()) {
		captureCount.value += 1;
		lastCaptureAt.value = capturedAt;
		captureHistory.value.push(capturedAt);
		trimHistoryByAge(captureHistory.value, HISTORY_MAX_AGE_MS);
	}
	function recordContextUpdates(count = 1, updatedAt = Date.now()) {
		if (count <= 0) return;
		contextUpdateCount.value += count;
		lastContextUpdateAt.value = updatedAt;
		for (let index = 0; index < count; index += 1) contextUpdateHistory.value.push(updatedAt);
		trimHistoryByAge(contextUpdateHistory.value, HISTORY_MAX_AGE_MS);
	}
	async function runTick() {
		if (!tickHandler.value) return;
		if (isProcessing.value) {
			skippedTicks.value += 1;
			return;
		}
		isProcessing.value = true;
		lastTickAt.value = Date.now();
		tickCount.value += 1;
		const start = performance.now();
		try {
			const outcome = await tickHandler.value();
			lastError.value = null;
			if (outcome?.capturedAt) recordCapture(outcome.capturedAt);
			if (outcome?.contextUpdates) recordContextUpdates(outcome.contextUpdates);
		} catch (error) {
			lastError.value = errorMessageFrom(error) || "Unknown error";
		} finally {
			recordProcessingDuration(performance.now() - start);
			isProcessing.value = false;
		}
	}
	function startTicker(handler) {
		tickHandler.value = handler;
		if (isRunning.value) return;
		isRunning.value = true;
		if (intervalHandle) clearInterval(intervalHandle);
		runTick();
		intervalHandle = setInterval(() => {
			runTick();
		}, captureIntervalMs.value);
	}
	function stopTicker() {
		isRunning.value = false;
		if (intervalHandle) clearInterval(intervalHandle);
		intervalHandle = null;
	}
	function resetMetrics() {
		tickCount.value = 0;
		skippedTicks.value = 0;
		captureCount.value = 0;
		contextUpdateCount.value = 0;
		lastTickAt.value = null;
		lastCaptureAt.value = null;
		lastContextUpdateAt.value = null;
		lastProcessingDurationMs.value = null;
		lastError.value = null;
		processingHistoryMs.value = [];
		captureHistory.value = [];
		contextUpdateHistory.value = [];
	}
	function resetState() {
		stopTicker();
		resetMetrics();
		captureIntervalMs.reset();
	}
	watch(captureIntervalMs, (next, previous) => {
		if (!isRunning.value) return;
		if (next === previous) return;
		if (intervalHandle) clearInterval(intervalHandle);
		intervalHandle = setInterval(() => {
			runTick();
		}, next);
	});
	return {
		captureIntervalMs,
		isRunning,
		isProcessing,
		tickCount,
		skippedTicks,
		captureCount,
		contextUpdateCount,
		lastTickAt,
		lastCaptureAt,
		lastContextUpdateAt,
		lastProcessingDurationMs,
		lastError,
		processingHistoryMs,
		captureHistory,
		contextUpdateHistory,
		captureRatePerMinute,
		contextUpdateRatePerMinute,
		averageProcessingMs,
		startTicker,
		stopTicker,
		resetMetrics,
		resetState
	};
});
//#endregion
//#region ../../packages/stage-ui/src/composables/vision/use-vision-inference.ts
var VISION_INFERENCE_TIMEOUT_MS = 6e4;
function parseDataUrl(dataUrl) {
	if (!dataUrl.startsWith("data:")) return {
		mimeType: "image/png",
		base64: dataUrl,
		url: dataUrl
	};
	const [, meta, data] = dataUrl.match(/^data:([^,]+),(.*)$/) || [];
	const mimeType = meta?.split(";")[0] || "image/png";
	const base64 = meta?.includes("base64") ? data : btoa(data);
	return {
		mimeType,
		base64,
		url: `data:${mimeType};base64,${base64}`
	};
}
function useVisionInference() {
	const llmStore = useLLM();
	const providersStore = useProvidersStore();
	const { activeProvider, activeModel, ollamaThinkingEnabled } = storeToRefs(useVisionStore());
	const lastText = ref("");
	async function runVisionInference(input) {
		if (!activeProvider.value || !activeModel.value) throw new Error("Vision provider/model not configured");
		const provider = await providersStore.getProviderInstance(activeProvider.value);
		const workload = getVisionWorkload(input.workloadId);
		const prompt = input.promptOverride ?? workload.prompt;
		const { url } = parseDataUrl(input.imageDataUrl);
		const visionProvider = activeProvider.value === "ollama" ? {
			...provider,
			chat(model) {
				return {
					...provider.chat(model),
					think: ollamaThinkingEnabled.value
				};
			}
		} : provider;
		const messages = [{
			role: "user",
			content: [{
				type: "text",
				text: prompt
			}, {
				type: "image_url",
				image_url: { url }
			}]
		}];
		let buffer = "";
		const abortController = new AbortController();
		const timeoutHandle = setTimeout(() => {
			abortController.abort(/* @__PURE__ */ new Error(`Vision inference timed out after ${VISION_INFERENCE_TIMEOUT_MS}ms`));
		}, VISION_INFERENCE_TIMEOUT_MS);
		try {
			await llmStore.stream(activeModel.value, visionProvider, messages, {
				abortSignal: abortController.signal,
				onStreamEvent: (event) => {
					if (event.type === "text-delta") buffer += event.text;
				}
			});
		} catch (error) {
			if (abortController.signal.aborted) throw abortController.signal.reason instanceof Error ? abortController.signal.reason : /* @__PURE__ */ new Error(`Vision inference timed out after ${VISION_INFERENCE_TIMEOUT_MS}ms`);
			throw error;
		} finally {
			clearTimeout(timeoutHandle);
		}
		lastText.value = buffer.trim();
		return lastText.value;
	}
	return {
		lastText,
		runVisionInference
	};
}
//#endregion
export { useLLM as a, setupAgentSparkNotifyHandler as c, createChatHooks as d, mergeLoadedSessionMessages as f, VISION_WORKLOADS as i, rawTool as l, useVisionOrchestratorStore as n, useLlmToolsStore as o, useVisionStore as r, createMcpTools as s, useVisionProcessingStore as t, tool as u };
