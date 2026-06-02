import { A as defineComponent, C as createCommentVNode, G as onUnmounted, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, St as ref, W as onMounted, Y as renderList, b as computed, h as Fragment, jt as unref, ot as watch, p as withModifiers, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { _ as DropdownMenuTrigger_default, b as DropdownMenuContent_default, v as DropdownMenuPortal_default, x as DropdownMenuRoot_default, y as DropdownMenuItem_default } from "./widgets-3W1yaz7i.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { s as useRouter } from "./vue-router-CDAOT5pG.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { a as container_error_default, d as collapsible_default, g as basic_text_area_default } from "./src-B9AWYGn3.js";
import { _ as useLocalStorage } from "./dist-BtQB_GF6.js";
import { A as createToolResultError, D as JournalPreviewModal_default, K as markdown_renderer_default, O as useJournalPreviewStore, j as normalizeToolResultText, k as history_default } from "./components-BbB614h0.js";
import { t as useAiriCardStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { r as useChatStreamStore, s as useChatSessionStore, t as useChatOrchestratorStore } from "./chat-DhRLZRIi.js";
import { t as useBackgroundStore } from "./background-D1k-jTSd.js";
import { t as TitleBar_default } from "./TitleBar-BpoX10zG.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { t as useChatSyncStore } from "./chat-sync-CzMtNANR.js";
//#region src/renderer/components/chat-tool-renderers/journal-tool-call-block.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = ["onClick"];
var _hoisted_2$1 = {
	key: 0,
	"i-eos-icons:loading": "",
	class: "mr-1 inline-block translate-y-0.5 op-50"
};
var _hoisted_3$1 = {
	key: 1,
	"i-ph:warning-circle-duotone": "",
	class: "mr-1 inline-block translate-y-0.5 text-red-500"
};
var _hoisted_4$1 = {
	key: 2,
	"i-ph:check-circle-duotone": "",
	class: "mr-1 inline-block translate-y-0.5 text-emerald-500"
};
var _hoisted_5$1 = {
	key: 3,
	"i-solar:sledgehammer-bold-duotone": "",
	class: "mr-1 inline-block translate-y-1 op-50"
};
var _hoisted_6$1 = {
	key: 4,
	class: "ml-2 text-xs text-red-500 op-80"
};
var _hoisted_7$1 = { class: /* @__PURE__ */ normalizeClass(["rounded-md p-2 w-full", "bg-neutral-100/80 text-sm text-neutral-800 dark:bg-neutral-900/80 dark:text-neutral-200"]) };
var _hoisted_8$1 = { class: /* @__PURE__ */ normalizeClass(["mt-2 whitespace-pre-wrap break-words font-mono"]) };
var _hoisted_9$1 = { class: "mb-2 flex items-center gap-2" };
var _hoisted_10$1 = {
	key: 0,
	class: "mt-4 overflow-hidden border border-primary-500/20 rounded-xl shadow-lg"
};
var _hoisted_11$1 = ["src"];
var _hoisted_12$1 = {
	key: 3,
	class: "whitespace-pre-wrap break-words font-mono"
};
//#endregion
//#region src/renderer/components/chat-tool-renderers/journal-tool-call-block.vue
var journal_tool_call_block_default = /* @__PURE__ */ defineComponent({
	__name: "journal-tool-call-block",
	props: {
		toolName: {},
		args: {},
		state: {},
		result: {}
	},
	setup(__props) {
		const props = __props;
		const { openImagePreview } = useJournalPreviewStore();
		function parseObject(value) {
			if (typeof value === "string") try {
				return JSON.parse(value);
			} catch {
				return null;
			}
			if (value && typeof value === "object") return value;
			return null;
		}
		const parsedArgs = computed(() => parseObject(props.args));
		const isTextJournalCreate = computed(() => {
			return props.toolName === "text_journal" && parsedArgs.value?.action === "create" && !!parsedArgs.value?.content?.trim();
		});
		const isImageJournalCreate = computed(() => {
			return props.toolName === "image_journal" && parsedArgs.value?.action === "create" && !!parsedArgs.value?.prompt?.trim();
		});
		const textJournalMarkdown = computed(() => {
			if (!isTextJournalCreate.value) return "";
			return `# ${parsedArgs.value?.title?.trim() || "Journal Entry"}\n\n${parsedArgs.value?.content?.trim() || ""}`;
		});
		const imageJournalMarkdown = computed(() => {
			if (!isImageJournalCreate.value) return "";
			const title = parsedArgs.value?.title?.trim() || "Untitled Image";
			const prompt = parsedArgs.value?.prompt?.trim() || "";
			const mode = parsedArgs.value?.mode || "inline";
			let footer = "";
			if (mode === "bg") footer = "\n\n> **Scene Shift**: Setting this as the active background...";
			else if (mode === "widget") footer = "\n\n> **Canvas Created**: Spawning an artistry widget for you...";
			else footer = "\n\n> **Sharing**: Sending a quick sketch to our chat history...";
			return `### ${title}\n\n*${prompt}*${footer}`;
		});
		const imageJournalResult = computed(() => {
			if (props.toolName !== "image_journal" || !props.result) return null;
			return parseObject(props.result);
		});
		const resultText = computed(() => normalizeToolResultText(props.result));
		const resultError = computed(() => props.state === "error" ? createToolResultError(props.result) : void 0);
		const formattedArgs = computed(() => {
			try {
				const parsed = JSON.parse(props.args);
				return JSON.stringify(parsed, null, 2).trim();
			} catch {
				return props.args;
			}
		});
		const imageMode = computed(() => parsedArgs.value?.mode || "inline");
		const imageStatusLabel = computed(() => imageMode.value === "bg" ? "Updating Scene" : "Generating image");
		const imageStatusIconClass = computed(() => imageMode.value === "bg" ? "i-solar:gallery-wide-bold-duotone text-emerald-500" : "i-solar:camera-bold-duotone text-violet-500");
		const imageStatusBadgeClass = computed(() => {
			return imageMode.value === "bg" ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300" : "bg-violet-500/12 text-violet-700 dark:text-violet-300";
		});
		function openGeneratedImagePreview() {
			openImagePreview({
				title: parsedArgs.value?.title || "Generated Image",
				url: imageJournalResult.value?.imageUrl ?? null
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(collapsible_default), { class: normalizeClass(["bg-primary-100/40 dark:bg-primary-900/60 rounded-lg px-2 pb-2 pt-2", "flex flex-col gap-2 items-start"]) }, {
				trigger: withCtx(({ visible, setVisible }) => [createBaseVNode("button", {
					class: normalizeClass(["w-full text-start"]),
					onClick: ($event) => setVisible(!visible)
				}, [
					__props.state === "executing" ? (openBlock(), createElementBlock("div", _hoisted_2$1)) : __props.state === "error" ? (openBlock(), createElementBlock("div", _hoisted_3$1)) : __props.state === "done" ? (openBlock(), createElementBlock("div", _hoisted_4$1)) : (openBlock(), createElementBlock("div", _hoisted_5$1)),
					createBaseVNode("code", null, toDisplayString(__props.toolName), 1),
					__props.state === "error" && resultText.value ? (openBlock(), createElementBlock("span", _hoisted_6$1, " (failed) ")) : createCommentVNode("", true)
				], 8, _hoisted_1$2)]),
				default: withCtx(() => [createBaseVNode("div", _hoisted_7$1, [resultError.value ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createVNode(unref(container_error_default), {
					error: resultError.value,
					"include-stack": false,
					"show-feedback-button": false,
					"height-preset": "auto"
				}, null, 8, ["error"]), createBaseVNode("div", _hoisted_8$1, toDisplayString(formattedArgs.value), 1)], 64)) : isTextJournalCreate.value ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [_cache[0] || (_cache[0] = createBaseVNode("div", { class: "mb-2 flex items-center gap-2" }, [createBaseVNode("div", { class: "i-solar:notebook-bookmark-bold-duotone text-base text-emerald-500" }), createBaseVNode("div", { class: "rounded-full bg-emerald-500/12 px-2.5 py-1 text-xs text-emerald-700 dark:text-emerald-300" }, " Saved to long-term memory ")], -1)), createVNode(unref(markdown_renderer_default), { content: textJournalMarkdown.value }, null, 8, ["content"])], 64)) : isImageJournalCreate.value ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
					createBaseVNode("div", _hoisted_9$1, [createBaseVNode("div", { class: normalizeClass([imageStatusIconClass.value, "text-base"]) }, null, 2), createBaseVNode("div", { class: normalizeClass(["rounded-full px-2.5 py-1 text-xs", imageStatusBadgeClass.value]) }, toDisplayString(imageStatusLabel.value), 3)]),
					createVNode(unref(markdown_renderer_default), { content: imageJournalMarkdown.value }, null, 8, ["content"]),
					imageJournalResult.value?.imageUrl ? (openBlock(), createElementBlock("div", _hoisted_10$1, [createBaseVNode("img", {
						src: imageJournalResult.value.imageUrl,
						class: "w-full cursor-pointer object-contain transition-all active:scale-[0.98] hover:ring-2 hover:ring-primary-500/50",
						onClick: openGeneratedImagePreview
					}, null, 8, _hoisted_11$1)])) : createCommentVNode("", true)
				], 64)) : (openBlock(), createElementBlock("div", _hoisted_12$1, toDisplayString(formattedArgs.value), 1))])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region src/renderer/components/InteractiveArea.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = {
	"h-full": "",
	"w-full": "",
	flex: "~ col gap-1"
};
var _hoisted_2 = {
	"w-full": "",
	"flex-1": "",
	"overflow-hidden": ""
};
var _hoisted_3 = {
	key: 0,
	class: "flex gap-2 overflow-x-auto px-2 py-1 scrollbar-none"
};
var _hoisted_4 = ["onClick"];
var _hoisted_5 = ["src"];
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass(["absolute inset-0 flex items-end p-1", "bg-gradient-to-t from-black/60 to-transparent"]) };
var _hoisted_7 = { class: "truncate text-[8px] text-white font-medium" };
var _hoisted_8 = ["onClick"];
var _hoisted_9 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["flex flex-wrap gap-2 border-t border-primary-100 p-2"])
};
var _hoisted_10 = ["src"];
var _hoisted_11 = ["onClick"];
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass(["flex items-center justify-end gap-2 py-1"]) };
var _hoisted_13 = ["title"];
var _hoisted_14 = { class: "mr-2 h-4 w-4 flex shrink-0 items-center justify-center" };
var _hoisted_15 = {
	key: 0,
	class: "i-ph:check-bold text-base"
};
var DOUBLE_ENTER_INTERVAL_MS = 300;
//#endregion
//#region src/renderer/components/InteractiveArea.vue
var InteractiveArea_default = /* @__PURE__ */ defineComponent({
	__name: "InteractiveArea",
	setup(__props) {
		const router = useRouter();
		const messageInput = ref("");
		const lastEnterTime = ref(0);
		const attachments = ref([]);
		const chatOrchestrator = useChatOrchestratorStore();
		const chatSession = useChatSessionStore();
		const chatStream = useChatStreamStore();
		const chatSyncStore = useChatSyncStore();
		const backgroundStore = useBackgroundStore();
		const journalPreviewStore = useJournalPreviewStore();
		const airiCardStore = useAiriCardStore();
		const { messages } = storeToRefs(chatSession);
		const { streamingMessage } = storeToRefs(chatStream);
		const { sending } = storeToRefs(chatOrchestrator);
		const { activeCardId } = storeToRefs(airiCardStore);
		const { t } = useI18n();
		const { openImagePreview } = journalPreviewStore;
		const isComposing = ref(false);
		const TRAILING_NEWLINES_REGEX = /[\r\n]+$/;
		const SEND_MODES = [
			"enter",
			"ctrl-enter",
			"double-enter"
		];
		const sendMode = useLocalStorage("ui/chat/settings/send-mode", "enter");
		const toolCallRenderers = {
			image_journal: journal_tool_call_block_default,
			text_journal: journal_tool_call_block_default
		};
		const sendModeLabels = computed(() => ({
			"enter": t("stage.send-mode.enter"),
			"ctrl-enter": t("stage.send-mode.ctrl-enter"),
			"double-enter": t("stage.send-mode.double-enter")
		}));
		const latestImageEntries = computed(() => {
			if (!activeCardId.value) return [];
			return backgroundStore.journalEntries.slice(0, 3);
		});
		function navigateToImageJournal() {
			if (!activeCardId.value) return;
			router.push(`/settings/airi-card?cardId=${activeCardId.value}&tab=gallery`);
		}
		async function handleSend() {
			if (isComposing.value) return;
			if (!messageInput.value.trim() && !attachments.value.length) return;
			const textToSend = messageInput.value;
			const attachmentsToSend = attachments.value.map((att) => ({ ...att }));
			messageInput.value = "";
			attachments.value = [];
			try {
				await chatSyncStore.requestIngest({
					text: textToSend,
					attachments: attachmentsToSend,
					toolset: "artistry"
				});
				attachmentsToSend.forEach((att) => URL.revokeObjectURL(att.url));
			} catch (error) {
				messageInput.value = textToSend;
				attachments.value = attachmentsToSend;
				chatSession.setSessionMessages(chatSession.activeSessionId, [...messages.value, {
					role: "error",
					content: errorMessageFrom(error) ?? "Failed to send message"
				}]);
			}
		}
		function sendFromKeyboard() {
			messageInput.value = messageInput.value.replace(TRAILING_NEWLINES_REGEX, "");
			handleSend();
		}
		const fileInput = ref(null);
		function handleManualAttach() {
			fileInput.value?.click();
		}
		function handleFileSelect(event) {
			const target = event.target;
			if (target.files?.length) handleFilePaste(Array.from(target.files));
		}
		function handleMessageInputKeydown(event) {
			if (isComposing.value || event.key !== "Enter") return;
			const hasControl = event.ctrlKey || event.metaKey;
			const hasShift = event.shiftKey;
			switch (sendMode.value) {
				case "enter":
					if (!hasShift && !hasControl) {
						event.preventDefault();
						sendFromKeyboard();
					}
					return;
				case "ctrl-enter":
					if (hasControl) {
						event.preventDefault();
						sendFromKeyboard();
					}
					return;
				case "double-enter": if (!hasShift && !hasControl) {
					const now = Date.now();
					if (now - lastEnterTime.value < DOUBLE_ENTER_INTERVAL_MS) {
						event.preventDefault();
						sendFromKeyboard();
						lastEnterTime.value = 0;
					} else lastEnterTime.value = now;
				}
			}
		}
		async function handleFilePaste(files) {
			for (const file of files) if (file.type.startsWith("image/")) {
				const reader = new FileReader();
				reader.onload = (e) => {
					const base64Data = (e.target?.result)?.split(",")[1];
					if (base64Data) attachments.value.push({
						type: "image",
						data: base64Data,
						mimeType: file.type,
						url: URL.createObjectURL(file)
					});
				};
				reader.readAsDataURL(file);
			}
		}
		function removeAttachment(index) {
			const attachment = attachments.value[index];
			if (attachment) {
				URL.revokeObjectURL(attachment.url);
				attachments.value.splice(index, 1);
			}
		}
		watch(sendMode, () => {
			lastEnterTime.value = 0;
		});
		const historyMessages = computed(() => messages.value);
		async function handleDeleteMessage(index) {
			await chatSyncStore.requestDeleteMessage({ index });
		}
		onMounted(() => {
			backgroundStore.initializeStore();
		});
		async function handleRetryMessage(index) {
			await chatSyncStore.requestRetry({
				sessionId: chatSession.activeSessionId,
				index
			});
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$1, [
				createBaseVNode("div", _hoisted_2, [createVNode(unref(history_default), {
					messages: historyMessages.value,
					sending: unref(sending),
					"streaming-message": unref(streamingMessage),
					"tool-call-renderers": toolCallRenderers,
					onDeleteMessage: _cache[0] || (_cache[0] = ($event) => handleDeleteMessage($event.index)),
					onRetryMessage: _cache[1] || (_cache[1] = ($event) => handleRetryMessage($event.index))
				}, null, 8, [
					"messages",
					"sending",
					"streaming-message"
				])]),
				latestImageEntries.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_3, [(openBlock(true), createElementBlock(Fragment, null, renderList(latestImageEntries.value, (entry) => {
					return openBlock(), createElementBlock("div", {
						key: entry.id,
						class: normalizeClass([
							"group relative h-14 w-14 shrink-0 cursor-pointer of-hidden rounded-lg",
							"border border-primary-200/30 transition-all hover:border-primary-500",
							"dark:border-primary-800/30 dark:hover:border-primary-400"
						]),
						onClick: ($event) => unref(openImagePreview)(entry)
					}, [
						createBaseVNode("img", {
							src: entry.url || "",
							class: "h-full w-full object-cover"
						}, null, 8, _hoisted_5),
						createBaseVNode("div", _hoisted_6, [createBaseVNode("span", _hoisted_7, toDisplayString(entry.title), 1)]),
						createBaseVNode("button", {
							class: normalizeClass(["absolute right-1 top-1 z-10 p-1 rounded-md bg-black/40 text-white backdrop-blur-sm", "opacity-0 transition-opacity group-hover:opacity-100 hover:bg-black/60"]),
							title: "Save to computer",
							onClick: withModifiers(($event) => unref(journalPreviewStore).downloadImage(entry.url || "", entry.title), ["stop"])
						}, [..._cache[6] || (_cache[6] = [createBaseVNode("div", { class: "i-solar:download-minimalistic-bold-duotone text-[10px]" }, null, -1)])], 8, _hoisted_8)
					], 8, _hoisted_4);
				}), 128))])) : createCommentVNode("", true),
				attachments.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_9, [(openBlock(true), createElementBlock(Fragment, null, renderList(attachments.value, (attachment, index) => {
					return openBlock(), createElementBlock("div", {
						key: index,
						class: "relative"
					}, [createBaseVNode("img", {
						src: attachment.url,
						class: normalizeClass(["h-20 w-20 rounded-md object-cover"])
					}, null, 8, _hoisted_10), createBaseVNode("button", {
						class: normalizeClass(["absolute right-1 top-1 h-5 w-5 flex items-center justify-center rounded-full", "bg-red-500 text-xs text-white"]),
						onClick: ($event) => removeAttachment(index)
					}, " × ", 8, _hoisted_11)]);
				}), 128))])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_12, [
					createVNode(unref(DropdownMenuRoot_default), null, {
						default: withCtx(() => [createVNode(unref(DropdownMenuTrigger_default), { "as-child": "" }, {
							default: withCtx(() => [createBaseVNode("button", {
								class: normalizeClass(["max-h-[10lh] min-h-[1lh] flex items-center justify-center rounded-md p-2 outline-none", "transition-colors transition-transform active:scale-95"]),
								bg: "neutral-100 dark:neutral-800",
								text: "lg neutral-500 dark:neutral-400",
								title: unref(t)("stage.send-mode.title")
							}, [..._cache[7] || (_cache[7] = [createBaseVNode("div", { class: "i-solar:keyboard-bold-duotone" }, null, -1)])], 8, _hoisted_13)]),
							_: 1
						}), createVNode(unref(DropdownMenuPortal_default), null, {
							default: withCtx(() => [createVNode(unref(DropdownMenuContent_default), {
								align: "end",
								side: "top",
								"side-offset": 8,
								class: normalizeClass([
									"z-50 min-w-[180px] rounded-xl p-1 shadow",
									"bg-white dark:bg-neutral-800",
									"flex flex-col gap-1",
									"data-[side=top]:animate-slideDownAndFade",
									"data-[side=left]:animate-none",
									"data-[side=bottom]:animate-none",
									"data-[side=right]:animate-none"
								])
							}, {
								default: withCtx(() => [(openBlock(), createElementBlock(Fragment, null, renderList(SEND_MODES, (mode) => {
									return createVNode(unref(DropdownMenuItem_default), {
										key: mode,
										class: normalizeClass([
											"w-full flex cursor-pointer items-center rounded-md px-3 py-2 text-left text-xs outline-none transition-colors",
											"hover:bg-primary-50 dark:hover:bg-primary-900/20",
											unref(sendMode) === mode ? "bg-primary-50 text-primary-600 font-semibold dark:bg-primary-900/20 dark:text-primary-300" : "text-neutral-500"
										]),
										onSelect: ($event) => sendMode.value = mode
									}, {
										default: withCtx(() => [createBaseVNode("div", _hoisted_14, [unref(sendMode) === mode ? (openBlock(), createElementBlock("div", _hoisted_15)) : createCommentVNode("", true)]), createBaseVNode("span", null, toDisplayString(sendModeLabels.value[mode]), 1)]),
										_: 2
									}, 1032, ["class", "onSelect"]);
								}), 64))]),
								_: 1
							})]),
							_: 1
						})]),
						_: 1
					}),
					createBaseVNode("button", {
						class: normalizeClass(["max-h-[10lh] min-h-[1lh]"]),
						bg: "neutral-100 dark:neutral-800",
						text: "lg neutral-500 dark:neutral-400",
						"hover:text": "red-500 dark:red-400",
						flex: "",
						"items-center": "",
						"justify-center": "",
						"rounded-md": "",
						"p-2": "",
						"outline-none": "",
						"transition-colors": "",
						"transition-transform": "",
						"active:scale-95": "",
						onClick: _cache[2] || (_cache[2] = () => unref(chatSyncStore).requestCleanup())
					}, [..._cache[8] || (_cache[8] = [createBaseVNode("div", { class: "i-solar:trash-bin-2-bold-duotone" }, null, -1)])]),
					createBaseVNode("button", {
						class: "max-h-[10lh] min-h-[1lh]",
						bg: "neutral-100 dark:neutral-800",
						text: "lg neutral-500 dark:neutral-400",
						"hover:text": "primary-500 dark:primary-400",
						flex: "",
						"items-center": "",
						"justify-center": "",
						"rounded-md": "",
						"p-2": "",
						"outline-none": "",
						"transition-colors": "",
						"transition-transform": "",
						"active:scale-95": "",
						title: "Image Journal",
						onClick: navigateToImageJournal
					}, [..._cache[9] || (_cache[9] = [createBaseVNode("div", { class: "i-solar:gallery-bold-duotone" }, null, -1)])]),
					createBaseVNode("button", {
						class: "max-h-[10lh] min-h-[1lh]",
						bg: "neutral-100 dark:neutral-800",
						text: "lg neutral-500 dark:neutral-400",
						"hover:text": "primary-500 dark:primary-400",
						flex: "",
						"items-center": "",
						"justify-center": "",
						"rounded-md": "",
						"p-2": "",
						"outline-none": "",
						"transition-colors": "",
						"transition-transform": "",
						"active:scale-95": "",
						title: "Attach Image",
						onClick: handleManualAttach
					}, [..._cache[10] || (_cache[10] = [createBaseVNode("div", { class: "i-solar:camera-add-bold-duotone" }, null, -1)])]),
					createBaseVNode("input", {
						ref_key: "fileInput",
						ref: fileInput,
						type: "file",
						accept: "image/*",
						class: "hidden",
						multiple: "",
						onChange: handleFileSelect
					}, null, 544)
				]),
				createVNode(unref(basic_text_area_default), {
					modelValue: messageInput.value,
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => messageInput.value = $event),
					"submit-on-enter": false,
					placeholder: unref(t)("stage.message"),
					class: "ph-no-capture [scrollbar-gutter:stable]",
					text: "primary-600 dark:primary-100  placeholder:primary-500 dark:placeholder:primary-200",
					border: "solid 2 primary-200/20 dark:primary-400/20",
					bg: "primary-100/50 dark:primary-900/70",
					"max-h": "[10lh]",
					"min-h": "[1lh]",
					"w-full": "",
					"shrink-0": "",
					"resize-none": "",
					"overflow-y-auto": "",
					"rounded-xl": "",
					"p-2": "",
					"font-medium": "",
					"outline-none": "",
					transition: "all duration-250 ease-in-out placeholder:all placeholder:duration-250 placeholder:ease-in-out",
					onCompositionstart: _cache[4] || (_cache[4] = ($event) => isComposing.value = true),
					onCompositionend: _cache[5] || (_cache[5] = ($event) => isComposing.value = false),
					onKeydown: handleMessageInputKeydown,
					onPasteFile: handleFilePaste
				}, null, 8, ["modelValue", "placeholder"]),
				createVNode(unref(JournalPreviewModal_default))
			]);
		};
	}
});
//#endregion
//#region src/renderer/pages/chat.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	"h-full": "",
	"w-full": "",
	pt: "44px",
	"overflow-y-scroll": ""
};
var chat_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "chat",
	setup(__props) {
		const chatSyncStore = useChatSyncStore();
		onMounted(() => {
			chatSyncStore.initialize("follower");
		});
		onUnmounted(() => {
			chatSyncStore.dispose();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(TitleBar_default, {
				title: "Chat",
				icon: "i-solar:chat-line-bold"
			}), createVNode(InteractiveArea_default, {
				class: "interaction-area block",
				"h-full": "",
				"w-full": "",
				"p-4": "",
				transition: "opacity duration-250"
			})]);
		};
	}
});
//#endregion
//#region src/renderer/pages/chat.vue
if (typeof route_block_default === "function") route_block_default(chat_vue_vue_type_script_setup_true_lang_default);
var chat_default = chat_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { chat_default as default };
