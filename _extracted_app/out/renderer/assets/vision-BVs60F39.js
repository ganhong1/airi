import { A as defineComponent, C as createCommentVNode, D as createTextVNode, H as onBeforeUnmount, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, St as ref, Tt as shallowRef, Y as renderList, _t as isRef, b as computed, h as Fragment, jt as unref, ot as watch, p as withModifiers, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { n as errorMessageFrom } from "./error-BHGmAsij.js";
import { D as field_checkbox_default, E as field_combobox_select_default, f as select_tab_default, s as button_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { X as processing_meter_default } from "./components-BbB614h0.js";
import "./composables-Sq_jp5XP.js";
import { i as VISION_WORKLOADS, n as useVisionOrchestratorStore, r as useVisionStore, t as useVisionProcessingStore } from "./vision-B4rpZW5u.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { n as WithScreenCapture_default, r as useElectronScreenCapture, t as createObjectUrlFromBytes } from "./create-object-url-from-bytes-BRqLJmS4.js";
//#region src/renderer/composables/use-vision-screen-capture.ts
/**
* Manages Electron-backed screen-capture sources and the active preview stream for vision workflows.
*
* Use when:
* - A renderer page needs to browse screen/window sources before capturing frames
* - The page should keep a single active `MediaStream` in sync with the selected source
*
* Expects:
* - The Electron screen-capture preload APIs to be available on `window.electron.ipcRenderer`
* - Callers to invoke `cleanup()` when the owning component unmounts
*
* Returns:
* - Reactive source lists, active stream state, and helpers for refetching, starting, stopping, and capturing frames
*/
function useVisionScreenCapture(sourcesOptions) {
	const sources = ref([]);
	const isRefetching = ref(false);
	const hasFetchedOnce = ref(false);
	const activeSourceId = ref("");
	const activeStream = shallowRef(null);
	const activeStreamSourceId = ref("");
	watch(activeSourceId, (nextId) => {
		if (activeStreamSourceId.value && activeStreamSourceId.value !== nextId) clearActiveStream();
	});
	const { getSources, selectWithSource } = useElectronScreenCapture(window.electron.ipcRenderer, sourcesOptions);
	const activeSource = computed(() => sources.value.find((source) => source.id === activeSourceId.value) || null);
	function isActiveStream(stream) {
		if (!stream) return false;
		return stream.getVideoTracks().some((track) => track.readyState === "live");
	}
	function clearActiveStream() {
		const stream = activeStream.value;
		if (!stream) {
			activeStream.value = null;
			activeStreamSourceId.value = "";
			return;
		}
		stream.getTracks().forEach((track) => track.stop());
		activeStream.value = null;
		activeStreamSourceId.value = "";
	}
	function revokeSourceObjectUrls(entries) {
		entries.forEach((source) => {
			if (source.appIconURL) URL.revokeObjectURL(source.appIconURL);
			if (source.thumbnailURL) URL.revokeObjectURL(source.thumbnailURL);
		});
	}
	function attachStreamLifecycle(stream, sourceId) {
		stream.getTracks().forEach((track) => {
			track.addEventListener("ended", () => {
				if (activeStream.value === stream && activeStreamSourceId.value === sourceId) {
					activeStream.value = null;
					activeStreamSourceId.value = "";
				}
			}, { once: true });
		});
	}
	async function refetchSources() {
		try {
			isRefetching.value = true;
			const nextSources = (await getSources()).sort((a, b) => {
				const aIsScreen = a.id.startsWith("screen:");
				if (aIsScreen !== b.id.startsWith("screen:")) return aIsScreen ? -1 : 1;
				return a.name.localeCompare(b.name);
			});
			revokeSourceObjectUrls(sources.value);
			sources.value = nextSources.map((source) => ({
				...source,
				appIconURL: source.appIcon && source.appIcon.length > 0 ? createObjectUrlFromBytes(source.appIcon, "image/png") : void 0,
				thumbnailURL: source.thumbnail && source.thumbnail.length > 0 ? createObjectUrlFromBytes(source.thumbnail, "image/jpeg") : void 0
			}));
			activeSourceId.value = sources.value.some((source) => source.id === activeSourceId.value) ? activeSourceId.value : sources.value[0]?.id || "";
		} finally {
			isRefetching.value = false;
			hasFetchedOnce.value = true;
		}
	}
	async function startStream() {
		const sourceId = activeSourceId.value;
		if (!sourceId) throw new Error("No active source selected");
		if (isActiveStream(activeStream.value) && activeStreamSourceId.value === sourceId) return activeStream.value;
		clearActiveStream();
		const stream = await selectWithSource(() => sourceId, async () => await navigator.mediaDevices.getDisplayMedia({
			video: true,
			audio: false
		}));
		if (!isActiveStream(stream)) {
			stream.getTracks().forEach((track) => track.stop());
			throw new Error("Selected source did not provide a live video track");
		}
		activeStream.value = stream;
		activeStreamSourceId.value = sourceId;
		attachStreamLifecycle(stream, sourceId);
		return stream;
	}
	function stopStream() {
		clearActiveStream();
	}
	function cleanup() {
		stopStream();
		revokeSourceObjectUrls(sources.value);
	}
	function captureFrame(video, quality = .82, maxWidth = 1280, maxHeight = 720) {
		if (!video || video.readyState < 2) return null;
		const canvas = document.createElement("canvas");
		const sourceWidth = video.videoWidth;
		const sourceHeight = video.videoHeight;
		if (sourceWidth <= 0 || sourceHeight <= 0) return null;
		const scale = Math.min(maxWidth / sourceWidth, maxHeight / sourceHeight, 1);
		canvas.width = Math.round(sourceWidth * scale);
		canvas.height = Math.round(sourceHeight * scale);
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("Failed to create canvas context");
		ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
		return canvas.toDataURL("image/jpeg", quality);
	}
	return {
		sources,
		activeSourceId,
		activeSource,
		activeStream,
		isRefetching,
		hasFetchedOnce,
		refetchSources,
		startStream,
		stopStream,
		cleanup,
		captureFrame
	};
}
//#endregion
//#region src/renderer/pages/devtools/vision.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"flex-col",
		"gap-6"
	])
};
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between",
	"rounded-xl",
	"bg-neutral-100",
	"p-4",
	"dark:bg-[rgba(0,0,0,0.3)]"
]) };
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-1"
]) };
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass(["text-lg", "font-semibold"]) };
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "text-neutral-400"]) };
var _hoisted_6 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"w-full",
		"flex-col",
		"gap-2",
		"overflow-hidden",
		"rounded-2xl",
		"p-3",
		"border-2",
		"border-solid",
		"border-primary-400/70",
		"bg-primary-300/10"
	])
};
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between",
	"gap-3"
]) };
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass([
	"text-xs",
	"text-neutral-500",
	"dark:text-neutral-400"
]) };
var _hoisted_9 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"w-full",
	"items-center",
	"gap-3",
	"overflow-x-auto"
]) };
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass([
	"relative",
	"overflow-hidden",
	"rounded-lg"
]) };
var _hoisted_11 = ["srcObject"];
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"gap-4",
	"md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]"
]) };
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var _hoisted_14 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-neutral-100",
	"p-4",
	"dark:bg-[rgba(0,0,0,0.3)]"
]) };
var _hoisted_15 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var _hoisted_16 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"gap-3"
]) };
var _hoisted_17 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"w-full",
		"items-center",
		"justify-center",
		"rounded-xl",
		"border-2",
		"border-dashed",
		"border-neutral-200/70",
		"dark:border-neutral-800/40",
		"px-4",
		"py-10",
		"text-sm",
		"text-neutral-500"
	])
};
var _hoisted_18 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"grid",
		"gap-3",
		"grid-cols-1",
		"md:grid-cols-2",
		"xl:grid-cols-3"
	])
};
var _hoisted_19 = ["onClick"];
var _hoisted_20 = { class: /* @__PURE__ */ normalizeClass([
	"relative",
	"aspect-video",
	"w-full",
	"overflow-hidden",
	"rounded-lg",
	"bg-neutral-200/60",
	"dark:bg-neutral-800"
]) };
var _hoisted_21 = { class: /* @__PURE__ */ normalizeClass([
	"absolute",
	"inset-0",
	"z-10",
	"flex",
	"items-center",
	"justify-center",
	"opacity-0",
	"backdrop-blur-sm",
	"transition-all",
	"duration-200",
	"bg-black/30",
	"group-hover:opacity-100"
]) };
var _hoisted_22 = ["onClick"];
var _hoisted_23 = { class: /* @__PURE__ */ normalizeClass(["text-sm", "font-medium"]) };
var _hoisted_24 = ["src"];
var _hoisted_25 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"absolute",
		"inset-0",
		"flex",
		"items-center",
		"justify-center",
		"text-2xl",
		"text-neutral-400",
		"i-solar:screen-share-line-duotone"
	])
};
var _hoisted_26 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"gap-2"
]) };
var _hoisted_27 = { class: /* @__PURE__ */ normalizeClass(["h-5", "w-5"]) };
var _hoisted_28 = ["src"];
var _hoisted_29 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"i-solar:window-frame-line-duotone",
		"h-full",
		"w-full"
	])
};
var _hoisted_30 = { class: /* @__PURE__ */ normalizeClass([
	"text-sm",
	"text-neutral-700",
	"dark:text-neutral-200",
	"line-clamp-1"
]) };
var _hoisted_31 = { class: /* @__PURE__ */ normalizeClass([
	"text-xs",
	"text-neutral-400",
	"font-mono",
	"line-clamp-1"
]) };
var _hoisted_32 = {
	key: 2,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"flex-col",
		"items-center",
		"justify-center",
		"gap-2",
		"rounded-xl",
		"border-2",
		"border-dashed",
		"border-neutral-200/70",
		"px-4",
		"py-10",
		"text-sm",
		"text-neutral-500",
		"dark:border-neutral-800/40"
	])
};
var _hoisted_33 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-neutral-100",
	"p-4",
	"dark:bg-[rgba(0,0,0,0.3)]"
]) };
var _hoisted_34 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var _hoisted_35 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between"
]) };
var _hoisted_36 = { class: /* @__PURE__ */ normalizeClass(["text-xs", "text-neutral-400"]) };
var _hoisted_37 = { class: /* @__PURE__ */ normalizeClass(["text-xs", "text-neutral-400"]) };
var _hoisted_38 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"gap-3"
]) };
var _hoisted_39 = { class: /* @__PURE__ */ normalizeClass(["text-xs", "text-neutral-400"]) };
var _hoisted_40 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"gap-4",
	"md:grid-cols-2"
]) };
var _hoisted_41 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"flex-col",
	"gap-4"
]) };
var _hoisted_42 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-neutral-100",
	"p-4",
	"dark:bg-[rgba(0,0,0,0.3)]"
]) };
var _hoisted_43 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between",
	"text-xs",
	"uppercase",
	"tracking-wide",
	"text-neutral-400"
]) };
var _hoisted_44 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"mt-3",
		"flex",
		"flex-col",
		"gap-3"
	])
};
var _hoisted_45 = ["src"];
var _hoisted_46 = ["value"];
var _hoisted_47 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"mt-4",
		"text-sm",
		"text-neutral-400"
	])
};
var _hoisted_48 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-neutral-100",
	"p-4",
	"dark:bg-[rgba(0,0,0,0.3)]"
]) };
var _hoisted_49 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"justify-between",
	"text-xs",
	"uppercase",
	"tracking-wide",
	"text-neutral-400"
]) };
var _hoisted_50 = { class: /* @__PURE__ */ normalizeClass([
	"mt-3",
	"text-sm",
	"text-neutral-600",
	"dark:text-neutral-200",
	"whitespace-pre-wrap"
]) };
var _hoisted_51 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"mt-3",
		"text-xs",
		"text-amber-500"
	])
};
var _hoisted_52 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"rounded-lg",
		"bg-amber-100",
		"p-3",
		"text-sm",
		"text-amber-700",
		"dark:bg-amber-900/30",
		"dark:text-amber-300"
	])
};
var _hoisted_53 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"h-full",
		"flex-col",
		"items-center",
		"justify-center",
		"gap-4",
		"p-6"
	])
};
var vision_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "vision",
	setup(__props) {
		const visionStore = useVisionStore();
		const visionProcessingStore = useVisionProcessingStore();
		const visionOrchestratorStore = useVisionOrchestratorStore();
		const { activeModel } = storeToRefs(visionStore);
		const { captureIntervalMs, isRunning, isProcessing, captureCount, contextUpdateCount, lastProcessingDurationMs, captureRatePerMinute, contextUpdateRatePerMinute, processingHistoryMs } = storeToRefs(visionProcessingStore);
		const { lastResultText, lastResultAt, lastError } = storeToRefs(visionOrchestratorStore);
		const sourcesOptions = ref({
			types: ["screen", "window"],
			fetchWindowIcons: true
		});
		const sourceCategory = ref("displays");
		const errorMessage = ref("");
		const screenshotDataUrl = ref("");
		const sendContextUpdates = ref(false);
		const captureDownscalePercent = ref(100);
		const selectedWorkload = ref(VISION_WORKLOADS[0]?.id || "screen:interpret");
		const videoRef = ref(null);
		const { sources, activeSourceId, activeSource, activeStream, isRefetching, hasFetchedOnce, refetchSources, startStream, stopStream, cleanup, captureFrame } = useVisionScreenCapture(sourcesOptions);
		const categoryOptions = [{
			label: "Applications",
			value: "applications",
			icon: "i-solar:window-frame-line-duotone"
		}, {
			label: "Displays",
			value: "displays",
			icon: "i-solar:screencast-2-line-duotone"
		}];
		const workloadOptions = VISION_WORKLOADS.map((workload) => ({
			label: workload.label,
			value: workload.id
		}));
		const isDisplaySource = (source) => source.id.startsWith("screen:");
		const isWindowSource = (source) => source.id.startsWith("window:");
		const filteredSources = computed(() => {
			if (sourceCategory.value === "applications") return sources.value.filter(isWindowSource);
			return sources.value.filter(isDisplaySource);
		});
		const sourceCounts = computed(() => ({
			applications: sources.value.filter(isWindowSource).length,
			displays: sources.value.filter(isDisplaySource).length
		}));
		function getShareLabel(source) {
			if (isDisplaySource(source)) return "Share Screen";
			return "Share Window";
		}
		const statusLabel = computed(() => {
			if (isRunning.value) return isProcessing.value ? "Processing..." : "Streaming";
			return activeStream.value ? "Ready" : "Idle";
		});
		const isInitialLoading = computed(() => !hasFetchedOnce.value && isRefetching.value);
		const refetchLabel = computed(() => isInitialLoading.value ? "Loading..." : isRefetching.value ? "Refetching..." : "Refetch");
		const captureInputBounds = computed(() => {
			const scaleRatio = captureDownscalePercent.value / 100;
			return {
				maxWidth: Math.max(160, Math.round(1280 * scaleRatio)),
				maxHeight: Math.max(90, Math.round(720 * scaleRatio))
			};
		});
		const processingMaxMs = computed(() => {
			if (!processingHistoryMs.value.length) return 500;
			return Math.max(500, ...processingHistoryMs.value);
		});
		const expectedRateMax = computed(() => {
			const interval = Math.max(250, captureIntervalMs.value);
			return Math.max(60, Math.ceil(6e4 / interval));
		});
		function hasLiveVideoStream(stream) {
			if (!stream) return false;
			return stream.getVideoTracks().some((track) => track.readyState === "live");
		}
		async function ensureVideoStream() {
			if (!activeSourceId.value) return;
			const stream = await startStream();
			const video = videoRef.value;
			if (!video) return;
			video.srcObject = stream;
			await video.play();
			await new Promise((resolve) => {
				if (video.readyState >= 2) {
					resolve();
					return;
				}
				const handleLoadedMetadata = () => {
					video.removeEventListener("loadedmetadata", handleLoadedMetadata);
					resolve();
				};
				video.addEventListener("loadedmetadata", handleLoadedMetadata);
			});
		}
		async function handleVisionTick() {
			if (!activeSourceId.value) return;
			try {
				if (!hasLiveVideoStream(activeStream.value)) {
					stopStream();
					await ensureVideoStream();
				}
				const video = videoRef.value;
				if (!video) return;
				const dataUrl = captureFrame(video, .82, captureInputBounds.value.maxWidth, captureInputBounds.value.maxHeight);
				if (!dataUrl) return;
				screenshotDataUrl.value = dataUrl;
				const capturedAt = Date.now();
				return {
					capturedAt,
					contextUpdates: (await visionOrchestratorStore.processCapture({
						imageDataUrl: dataUrl,
						workloadId: selectedWorkload.value,
						sourceId: activeSourceId.value,
						capturedAt,
						publishContext: sendContextUpdates.value
					})).contextUpdates
				};
			} catch (error) {
				visionOrchestratorStore.recordError(error);
				errorMessage.value = `Failed to interpret frame: ${errorMessageFrom(error)}`;
				return {
					capturedAt: Date.now(),
					contextUpdates: 0
				};
			}
		}
		async function startCaptureLoop() {
			errorMessage.value = "";
			if (!activeSourceId.value) {
				errorMessage.value = "Select a source before starting the ticker.";
				return;
			}
			try {
				await ensureVideoStream();
			} catch (error) {
				errorMessage.value = `Failed to start stream: ${errorMessageFrom(error)}`;
				return;
			}
			visionProcessingStore.startTicker(handleVisionTick);
		}
		async function stopCaptureLoop() {
			visionProcessingStore.stopTicker();
			stopStream();
			if (videoRef.value) {
				videoRef.value.pause();
				videoRef.value.srcObject = null;
			}
		}
		function stopActiveCapture() {
			stopCaptureLoop();
		}
		function selectSource(sourceId) {
			activeSourceId.value = sourceId;
			if (isRunning.value) ensureVideoStream().catch((error) => {
				errorMessage.value = `Failed to start stream: ${errorMessageFrom(error)}`;
			});
		}
		async function shareSource(sourceId) {
			errorMessage.value = "";
			activeSourceId.value = sourceId;
			try {
				await ensureVideoStream();
			} catch (error) {
				errorMessage.value = `Failed to start stream: ${errorMessageFrom(error)}`;
			}
		}
		function handlePermissionGranted() {
			refetchSources();
		}
		onBeforeUnmount(() => {
			visionProcessingStore.stopTicker();
			stopStream();
			cleanup();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(WithScreenCapture_default, {
				"sources-options": sourcesOptions.value,
				onPermissionGranted: _cache[8] || (_cache[8] = ($event) => handlePermissionGranted())
			}, {
				default: withCtx(({ hasPermissions, requestPermission }) => [hasPermissions ? (openBlock(), createElementBlock("div", _hoisted_1, [
					createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [_cache[9] || (_cache[9] = createBaseVNode("div", { class: normalizeClass([
						"text-sm",
						"uppercase",
						"tracking-wide",
						"text-neutral-400"
					]) }, " Vision model ", -1)), createBaseVNode("div", _hoisted_4, toDisplayString(unref(activeModel) || "Not configured"), 1)]), createBaseVNode("div", _hoisted_5, toDisplayString(statusLabel.value), 1)]),
					unref(activeStream) ? (openBlock(), createElementBlock("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, [_cache[10] || (_cache[10] = createBaseVNode("div", { class: normalizeClass([
						"flex",
						"items-center",
						"gap-2"
					]) }, [createBaseVNode("div", { class: normalizeClass(["i-solar:videocamera-record-line-duotone"]) }), createBaseVNode("div", null, "Capturing")], -1)), createBaseVNode("div", _hoisted_8, toDisplayString(unref(activeSource) ? unref(activeSource).name : "Active source"), 1)]), createBaseVNode("div", _hoisted_9, [createBaseVNode("div", _hoisted_10, [createBaseVNode("div", {
						class: normalizeClass([
							"absolute",
							"right-0",
							"top-0",
							"z-10",
							"flex",
							"h-full",
							"w-full",
							"cursor-pointer",
							"flex-col",
							"items-center",
							"justify-center",
							"gap-1",
							"rounded-lg",
							"bg-black/30",
							"text-light",
							"opacity-0",
							"backdrop-blur-sm",
							"transition-all",
							"duration-200",
							"hover:opacity-100"
						]),
						onClick: _cache[0] || (_cache[0] = ($event) => stopActiveCapture())
					}, [..._cache[11] || (_cache[11] = [createBaseVNode("div", { class: normalizeClass(["i-solar:stop-line-duotone"]) }, null, -1), createBaseVNode("div", { class: normalizeClass(["text-sm"]) }, " Stop ", -1)])]), createBaseVNode("video", {
						autoplay: "",
						muted: "",
						playsinline: "",
						srcObject: unref(activeStream),
						class: normalizeClass(["h-140px", "w-auto"])
					}, null, 8, _hoisted_11)])])])) : createCommentVNode("", true),
					createBaseVNode("div", _hoisted_12, [createBaseVNode("div", _hoisted_13, [createBaseVNode("div", _hoisted_14, [createBaseVNode("div", _hoisted_15, [
						createBaseVNode("div", _hoisted_16, [createVNode(unref(select_tab_default), {
							modelValue: sourceCategory.value,
							"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => sourceCategory.value = $event),
							size: "sm",
							options: categoryOptions.map((option) => ({
								...option,
								label: `${option.label} (${sourceCounts.value[option.value]})`
							})),
							class: normalizeClass(["flex-1"])
						}, null, 8, ["modelValue", "options"]), createVNode(unref(button_default), {
							label: refetchLabel.value,
							icon: "i-solar:refresh-line-duotone",
							size: "sm",
							disabled: unref(isRefetching),
							onClick: _cache[2] || (_cache[2] = ($event) => unref(refetchSources)())
						}, null, 8, ["label", "disabled"])]),
						isInitialLoading.value ? (openBlock(), createElementBlock("div", _hoisted_17, [..._cache[12] || (_cache[12] = [createBaseVNode("div", { class: normalizeClass([
							"flex",
							"items-center",
							"gap-2"
						]) }, [createBaseVNode("div", { class: normalizeClass(["i-svg-spinners:ring-resize", "text-lg"]) }), createBaseVNode("span", null, "Loading sources...")], -1)])])) : (openBlock(), createElementBlock("div", _hoisted_18, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredSources.value, (source) => {
							return openBlock(), createElementBlock("button", {
								key: source.id,
								type: "button",
								class: normalizeClass([
									"group",
									"flex",
									"w-full",
									"flex-col",
									"gap-2",
									"rounded-xl",
									"p-3",
									"text-left",
									"border",
									"border-transparent",
									"bg-white/60",
									"dark:bg-neutral-900/40",
									"transition",
									"duration-200",
									unref(activeSourceId) === source.id ? "border-primary-400/70 shadow-sm" : "hover:border-neutral-200 dark:hover:border-neutral-700"
								]),
								onClick: ($event) => selectSource(source.id)
							}, [
								createBaseVNode("div", _hoisted_20, [createBaseVNode("div", _hoisted_21, [createBaseVNode("button", {
									type: "button",
									class: normalizeClass([
										"flex",
										"items-center",
										"gap-2",
										"rounded-lg",
										"px-3",
										"py-2",
										"bg-primary-500/80",
										"text-white",
										"shadow-lg",
										"transition-transform",
										"duration-200",
										"hover:scale-105"
									]),
									onClick: withModifiers(($event) => shareSource(source.id), ["stop"])
								}, [_cache[13] || (_cache[13] = createBaseVNode("span", { class: normalizeClass(["i-solar:share-line-duotone"]) }, null, -1)), createBaseVNode("span", _hoisted_23, toDisplayString(getShareLabel(source)), 1)], 8, _hoisted_22)]), source.thumbnailURL ? (openBlock(), createElementBlock("img", {
									key: 0,
									src: source.thumbnailURL,
									alt: "Source preview",
									class: normalizeClass([
										"h-full",
										"w-full",
										"object-contain"
									])
								}, null, 8, _hoisted_24)) : (openBlock(), createElementBlock("div", _hoisted_25))]),
								createBaseVNode("div", _hoisted_26, [createBaseVNode("div", _hoisted_27, [source.appIconURL ? (openBlock(), createElementBlock("img", {
									key: 0,
									src: source.appIconURL,
									alt: "Source icon",
									class: normalizeClass(["h-full", "w-full"])
								}, null, 8, _hoisted_28)) : (openBlock(), createElementBlock("div", _hoisted_29))]), createBaseVNode("div", _hoisted_30, toDisplayString(source.name), 1)]),
								createBaseVNode("div", _hoisted_31, toDisplayString(source.id), 1)
							], 10, _hoisted_19);
						}), 128))])),
						filteredSources.value.length === 0 && !isInitialLoading.value ? (openBlock(), createElementBlock("div", _hoisted_32, [..._cache[14] || (_cache[14] = [
							createBaseVNode("div", { class: normalizeClass(["i-solar:shield-warning-line-duotone", "text-2xl"]) }, null, -1),
							createBaseVNode("div", null, "No sources found for this category.", -1),
							createBaseVNode("div", { class: normalizeClass(["text-xs", "text-neutral-400"]) }, " Try switching tabs or refetching the sources. ", -1)
						])])) : createCommentVNode("", true)
					])]), createBaseVNode("div", _hoisted_33, [createBaseVNode("div", _hoisted_34, [
						createBaseVNode("div", _hoisted_35, [_cache[15] || (_cache[15] = createBaseVNode("div", { class: normalizeClass([
							"text-sm",
							"uppercase",
							"tracking-wide",
							"text-neutral-400"
						]) }, " Ticker controls ", -1)), createBaseVNode("div", _hoisted_36, toDisplayString(statusLabel.value), 1)]),
						createVNode(unref(field_range_default), {
							modelValue: unref(captureIntervalMs),
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(captureIntervalMs) ? captureIntervalMs.value = $event : null),
							label: "Capture interval",
							description: "How frequently the vision loop grabs a frame.",
							min: 500,
							max: 15e3,
							step: 250,
							"format-value": (value) => `${(value / 1e3).toFixed(2)}s`
						}, null, 8, ["modelValue", "format-value"]),
						createVNode(unref(field_range_default), {
							modelValue: captureDownscalePercent.value,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => captureDownscalePercent.value = $event),
							label: "Input downscale",
							description: "Shrink each captured frame before sending it to the vision model. 100% keeps the existing 1280×720 capture cap.",
							min: 25,
							max: 100,
							step: 5,
							"format-value": (value) => `${value}%`
						}, null, 8, ["modelValue", "format-value"]),
						createBaseVNode("div", _hoisted_37, " Vision input max size: " + toDisplayString(captureInputBounds.value.maxWidth) + " × " + toDisplayString(captureInputBounds.value.maxHeight), 1),
						createVNode(unref(field_combobox_select_default), {
							modelValue: selectedWorkload.value,
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => selectedWorkload.value = $event),
							label: "Vision workload",
							description: "Select how the model should interpret the screen.",
							options: unref(workloadOptions)
						}, null, 8, ["modelValue", "options"]),
						createBaseVNode("div", _hoisted_38, [createVNode(unref(button_default), {
							label: unref(isRunning) ? "Stop ticker" : "Start ticker",
							icon: unref(isRunning) ? "i-solar:stop-line-duotone" : "i-solar:play-line-duotone",
							disabled: !unref(activeSourceId),
							onClick: _cache[6] || (_cache[6] = ($event) => unref(isRunning) ? stopCaptureLoop() : startCaptureLoop())
						}, null, 8, [
							"label",
							"icon",
							"disabled"
						]), createBaseVNode("div", _hoisted_39, toDisplayString(unref(activeSource) ? `Source: ${unref(activeSource).name}` : "Pick a source to begin."), 1)]),
						createBaseVNode("div", _hoisted_40, [createVNode(unref(field_checkbox_default), {
							modelValue: sendContextUpdates.value,
							"onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => sendContextUpdates.value = $event),
							label: "Publish to character",
							description: "Send interpreted results as context updates."
						}, null, 8, ["modelValue"])])
					])])]), createBaseVNode("div", _hoisted_41, [
						createVNode(unref(processing_meter_default), {
							title: "Vision telemetry",
							"processing-history": unref(processingHistoryMs),
							"processing-value": unref(lastProcessingDurationMs) ?? 0,
							"processing-label": "Inference latency",
							"processing-unit": "ms",
							"processing-max": processingMaxMs.value,
							"rate-value": unref(contextUpdateRatePerMinute),
							"rate-max": expectedRateMax.value,
							"rate-label": "Context updates",
							"rate-unit": "/min",
							"secondary-rate-value": unref(captureRatePerMinute),
							"secondary-rate-max": expectedRateMax.value,
							"secondary-rate-label": "Capture rate",
							"secondary-rate-unit": "/min"
						}, null, 8, [
							"processing-history",
							"processing-value",
							"processing-max",
							"rate-value",
							"rate-max",
							"secondary-rate-value",
							"secondary-rate-max"
						]),
						createBaseVNode("div", _hoisted_42, [createBaseVNode("div", _hoisted_43, [_cache[16] || (_cache[16] = createBaseVNode("span", null, "Snapshot", -1)), createBaseVNode("span", null, toDisplayString(unref(captureCount)) + " captures, " + toDisplayString(unref(contextUpdateCount)) + " context updates", 1)]), screenshotDataUrl.value ? (openBlock(), createElementBlock("div", _hoisted_44, [createBaseVNode("img", {
							src: screenshotDataUrl.value,
							alt: "Captured screen",
							class: normalizeClass([
								"w-full",
								"rounded-lg",
								"object-contain"
							])
						}, null, 8, _hoisted_45), createBaseVNode("textarea", {
							value: screenshotDataUrl.value,
							readonly: "",
							class: normalizeClass([
								"h-32",
								"w-full",
								"rounded-lg",
								"border",
								"border-neutral-200",
								"bg-white",
								"p-2",
								"text-xs",
								"text-neutral-700",
								"dark:border-neutral-800",
								"dark:bg-neutral-900",
								"dark:text-neutral-200"
							])
						}, null, 8, _hoisted_46)])) : (openBlock(), createElementBlock("div", _hoisted_47, " No frames captured yet. Start the ticker to preview snapshots. "))]),
						createBaseVNode("div", _hoisted_48, [
							createBaseVNode("div", _hoisted_49, [_cache[17] || (_cache[17] = createBaseVNode("span", null, "Last interpretation", -1)), createBaseVNode("span", null, toDisplayString(unref(lastResultAt) ? new Date(unref(lastResultAt)).toLocaleTimeString() : "Idle"), 1)]),
							createBaseVNode("div", _hoisted_50, toDisplayString(unref(lastResultText) || "No vision output yet."), 1),
							unref(lastError) ? (openBlock(), createElementBlock("div", _hoisted_51, toDisplayString(unref(lastError)), 1)) : createCommentVNode("", true)
						]),
						errorMessage.value ? (openBlock(), createElementBlock("div", _hoisted_52, toDisplayString(errorMessage.value), 1)) : createCommentVNode("", true)
					])]),
					createBaseVNode("video", {
						ref_key: "videoRef",
						ref: videoRef,
						class: normalizeClass(["hidden"])
					}, null, 512)
				])) : (openBlock(), createElementBlock("div", _hoisted_53, [_cache[19] || (_cache[19] = createBaseVNode("div", null, " Screen capture permissions are required to use vision capture. ", -1)), createVNode(unref(button_default), { onClick: ($event) => requestPermission() }, {
					default: withCtx(() => [..._cache[18] || (_cache[18] = [createTextVNode(" Open system preferences ", -1)])]),
					_: 1
				}, 8, ["onClick"])]))]),
				_: 1
			}, 8, ["sources-options"]);
		};
	}
});
//#endregion
//#region src/renderer/pages/devtools/vision.vue
if (typeof route_block_default === "function") route_block_default(vision_vue_vue_type_script_setup_true_lang_default);
var vision_default = vision_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { vision_default as default };
