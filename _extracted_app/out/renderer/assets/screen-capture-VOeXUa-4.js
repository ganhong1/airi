import { A as defineComponent, C as createCommentVNode, D as createTextVNode, H as onBeforeUnmount, It as toDisplayString, Nt as normalizeClass, O as createVNode, S as createBlock, St as ref, W as onMounted, Y as renderList, b as computed, h as Fragment, jt as unref, p as withModifiers, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { f as select_tab_default, s as button_default } from "./src-B9AWYGn3.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { n as WithScreenCapture_default, r as useElectronScreenCapture, t as createObjectUrlFromBytes } from "./create-object-url-from-bytes-BRqLJmS4.js";
//#region src/renderer/pages/devtools/screen-capture.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"w-full",
		"flex-col",
		"items-start",
		"gap-4",
		"text-neutral-500",
		"dark:text-neutral-400"
	])
};
var _hoisted_2 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"w-full",
		"flex-col",
		"gap-2",
		"overflow-hidden",
		"rounded-2xl",
		"p-3",
		"bg-primary-300/10",
		"border-2",
		"border-solid",
		"border-primary-400/70"
	])
};
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"w-full",
	"items-center",
	"gap-3",
	"overflow-x-auto"
]) };
var _hoisted_4 = ["onClick"];
var _hoisted_5 = ["srcObject"];
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"w-full",
	"flex-col",
	"gap-3",
	"pb-6"
]) };
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"w-full",
	"items-center",
	"gap-3"
]) };
var _hoisted_8 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"w-full",
		"items-center",
		"justify-center",
		"rounded-2xl",
		"border-2",
		"border-dashed",
		"border-neutral-200/70",
		"dark:border-neutral-800/40",
		"px-4",
		"py-12",
		"text-sm",
		"text-neutral-500"
	])
};
var _hoisted_9 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"grid",
		"gap-3",
		"grid-cols-1",
		"md:grid-cols-2",
		"xl:grid-cols-4",
		"3xl:grid-cols-5"
	])
};
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass([
	"relative",
	"aspect-video",
	"w-full",
	"overflow-hidden",
	"rounded-2xl",
	"bg-neutral-100",
	"dark:bg-neutral-800",
	"outline-0",
	"outline-offset-2",
	"group-hover:outline-2",
	"group-hover:outline-neutral-100",
	"dark:group-hover:outline-neutral-800",
	"group-focus-within:outline-2",
	"group-focus-within:outline-neutral-100",
	"dark:group-focus-within:outline-neutral-800"
]) };
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass([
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
var _hoisted_12 = ["onClick"];
var _hoisted_13 = { class: "text-sm font-medium" };
var _hoisted_14 = ["src"];
var _hoisted_15 = {
	key: 1,
	class: "i-solar:forbidden-circle-line-duotone absolute inset-0 m-auto h-10 w-10 bg-light"
};
var _hoisted_16 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"w-full",
	"flex-col",
	"items-start",
	"gap-1",
	"px-3",
	"pb-3"
]) };
var _hoisted_17 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-start",
	"gap-2"
]) };
var _hoisted_18 = { class: /* @__PURE__ */ normalizeClass([
	"h-20px",
	"w-20px",
	"self-start",
	"flex-shrink-0"
]) };
var _hoisted_19 = ["src", "alt"];
var _hoisted_20 = {
	key: 1,
	class: "i-solar:screencast-2-line-duotone h-full w-full"
};
var _hoisted_21 = {
	key: 2,
	class: "i-solar:window-frame-line-duotone h-full w-full"
};
var _hoisted_22 = { class: "text-sm text-neutral-700 leading-snug dark:text-neutral-200" };
var _hoisted_23 = { class: "text-xs text-neutral-400 font-mono dark:text-neutral-600" };
var _hoisted_24 = {
	key: 2,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"w-full",
		"flex-col",
		"items-center",
		"justify-center",
		"gap-2",
		"rounded-2xl",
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
var _hoisted_25 = {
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
var screen_capture_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "screen-capture",
	setup(__props) {
		const sources = ref([]);
		const isRefetching = ref(false);
		const activeStreams = ref([]);
		const sourceCategory = ref("applications");
		const hasFetchedOnce = ref(false);
		const sourcesOptions = ref({
			types: ["screen", "window"],
			fetchWindowIcons: true
		});
		const { t } = useI18n();
		const { getSources, selectWithSource } = useElectronScreenCapture(window.electron.ipcRenderer, sourcesOptions);
		const categoryOptions = [
			{
				label: "Applications",
				value: "applications",
				icon: "i-solar:window-frame-line-duotone"
			},
			{
				label: "Displays",
				value: "displays",
				icon: "i-solar:screencast-2-line-duotone"
			},
			{
				label: "Devices",
				value: "devices",
				icon: "i-solar:smartphone-2-line-duotone"
			}
		];
		const isDisplaySource = (source) => source.id.startsWith("screen:");
		const isWindowSource = (source) => source.id.startsWith("window:");
		const isDeviceSource = (source) => source.id.startsWith("device:");
		const filteredSources = computed(() => {
			if (sourceCategory.value === "applications") return sources.value.filter(isWindowSource);
			if (sourceCategory.value === "displays") return sources.value.filter(isDisplaySource);
			return sources.value.filter(isDeviceSource);
		});
		const sourceCounts = computed(() => ({
			applications: sources.value.filter(isWindowSource).length,
			displays: sources.value.filter(isDisplaySource).length,
			devices: sources.value.filter(isDeviceSource).length
		}));
		const isInitialLoading = computed(() => !hasFetchedOnce.value && isRefetching.value);
		const refetchLabel = computed(() => {
			if (isInitialLoading.value) return "Loading...";
			return isRefetching.value ? "Refetching..." : "Refetch";
		});
		const refetchIcon = computed(() => isInitialLoading.value ? "i-svg-spinners:ring-resize" : "i-solar:refresh-line-duotone");
		function getShareLabel(source) {
			if (isDisplaySource(source)) return "Share Screen";
			if (isDeviceSource(source)) return "Share Device";
			return "Share Window";
		}
		async function startCapture(source) {
			try {
				await selectWithSource(() => source.id, async () => {
					const stream = await navigator.mediaDevices.getDisplayMedia({
						video: true,
						audio: true
					});
					activeStreams.value.push(stream);
				});
			} catch (err) {
				console.error("Error selecting source:", err);
			}
		}
		function stopStream(stream) {
			stream.getTracks().forEach((track) => track.stop());
			const index = activeStreams.value.indexOf(stream);
			if (index !== -1) activeStreams.value.splice(index, 1);
		}
		async function refetchSources() {
			try {
				isRefetching.value = true;
				const nextSources = (await getSources()).sort((a, b) => {
					const aIsScreen = a.id.startsWith("screen:");
					if (aIsScreen !== b.id.startsWith("screen:")) return aIsScreen ? -1 : 1;
					return a.name.localeCompare(b.name);
				});
				sources.value.forEach((oldSource) => {
					if (oldSource.appIconURL) URL.revokeObjectURL(oldSource.appIconURL);
					if (oldSource.thumbnailURL) URL.revokeObjectURL(oldSource.thumbnailURL);
				});
				sources.value = nextSources.map((source) => ({
					...source,
					appIconURL: source.appIcon && source.appIcon.length > 0 ? createObjectUrlFromBytes(source.appIcon, "image/png") : void 0,
					thumbnailURL: source.thumbnail && source.thumbnail.length > 0 ? createObjectUrlFromBytes(source.thumbnail, "image/jpeg") : void 0
				}));
			} catch (err) {
				console.error("Error fetching sources:", err);
			} finally {
				isRefetching.value = false;
				hasFetchedOnce.value = true;
			}
		}
		onMounted(async () => {
			await refetchSources();
		});
		onBeforeUnmount(() => {
			sources.value.forEach((source) => {
				if (source.appIconURL) URL.revokeObjectURL(source.appIconURL);
				if (source.thumbnailURL) URL.revokeObjectURL(source.thumbnailURL);
			});
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(WithScreenCapture_default, { "sources-options": sourcesOptions.value }, {
				default: withCtx(({ hasPermissions, requestPermission }) => [hasPermissions ? (openBlock(), createElementBlock("div", _hoisted_1, [activeStreams.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_2, [_cache[3] || (_cache[3] = createBaseVNode("div", { class: normalizeClass([
					"flex",
					"items-center",
					"gap-2"
				]) }, [createBaseVNode("div", { class: "i-solar:videocamera-record-line-duotone" }), createBaseVNode("div", null, "Capturing")], -1)), createBaseVNode("div", _hoisted_3, [(openBlock(true), createElementBlock(Fragment, null, renderList(activeStreams.value, (stream) => {
					return openBlock(), createElementBlock("div", {
						key: stream.id,
						class: normalizeClass([
							"relative",
							"overflow-hidden",
							"rounded-lg"
						])
					}, [createBaseVNode("div", {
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
						onClick: ($event) => stopStream(stream)
					}, [..._cache[2] || (_cache[2] = [createBaseVNode("div", { class: "i-solar:stop-line-duotone" }, null, -1), createBaseVNode("div", { class: "text-sm" }, " Stop ", -1)])], 8, _hoisted_4), createBaseVNode("video", {
						autoplay: "",
						muted: "",
						playsinline: "",
						srcObject: stream,
						class: "h-140px w-auto"
					}, null, 8, _hoisted_5)]);
				}), 128))])])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_6, [
					createBaseVNode("div", _hoisted_7, [createVNode(unref(select_tab_default), {
						modelValue: sourceCategory.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => sourceCategory.value = $event),
						size: "sm",
						options: categoryOptions.map((option) => ({
							...option,
							label: `${option.label} (${sourceCounts.value[option.value]})`
						})),
						class: normalizeClass(["flex-1"])
					}, null, 8, ["modelValue", "options"]), createVNode(unref(button_default), {
						label: refetchLabel.value,
						icon: refetchIcon.value,
						size: "sm",
						disabled: isRefetching.value,
						class: normalizeClass(["shrink-0"]),
						onClick: _cache[1] || (_cache[1] = ($event) => refetchSources())
					}, null, 8, [
						"label",
						"icon",
						"disabled"
					])]),
					isInitialLoading.value ? (openBlock(), createElementBlock("div", _hoisted_8, [..._cache[4] || (_cache[4] = [createBaseVNode("div", { class: normalizeClass([
						"flex",
						"items-center",
						"gap-2"
					]) }, [createBaseVNode("div", { class: "i-svg-spinners:ring-resize text-lg" }), createBaseVNode("span", null, "Loading sources...")], -1)])])) : (openBlock(), createElementBlock("div", _hoisted_9, [(openBlock(true), createElementBlock(Fragment, null, renderList(filteredSources.value, (source) => {
						return openBlock(), createElementBlock("div", {
							key: source.id,
							class: normalizeClass([
								"group",
								"flex",
								"w-full",
								"flex-col",
								"gap-3",
								"rounded-2xl",
								"bg-white/60",
								"dark:bg-neutral-950/40",
								"transition-all",
								"duration-200"
							])
						}, [createBaseVNode("div", _hoisted_10, [createBaseVNode("div", _hoisted_11, [createBaseVNode("button", {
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
							onClick: withModifiers(($event) => startCapture(source), ["stop"])
						}, [_cache[5] || (_cache[5] = createBaseVNode("span", { class: "i-solar:share-line-duotone" }, null, -1)), createBaseVNode("span", _hoisted_13, toDisplayString(getShareLabel(source)), 1)], 8, _hoisted_12)]), source.thumbnailURL ? (openBlock(), createElementBlock("img", {
							key: 0,
							src: source.thumbnailURL,
							alt: "Thumbnail",
							class: "h-full w-full object-contain"
						}, null, 8, _hoisted_14)) : (openBlock(), createElementBlock("div", _hoisted_15))]), createBaseVNode("div", _hoisted_16, [createBaseVNode("div", _hoisted_17, [createBaseVNode("div", _hoisted_18, [source.appIconURL ? (openBlock(), createElementBlock("img", {
							key: 0,
							src: source.appIconURL,
							alt: source.id.startsWith("screen:") ? "Screen Icon" : "Window Icon",
							class: "h-full w-full shrink-0"
						}, null, 8, _hoisted_19)) : source.id.startsWith("screen:") ? (openBlock(), createElementBlock("div", _hoisted_20)) : (openBlock(), createElementBlock("div", _hoisted_21))]), createBaseVNode("div", _hoisted_22, toDisplayString(source.name), 1)]), createBaseVNode("div", _hoisted_23, toDisplayString(source.id), 1)])]);
					}), 128))])),
					filteredSources.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_24, [..._cache[6] || (_cache[6] = [
						createBaseVNode("div", { class: "i-solar:shield-warning-line-duotone text-2xl" }, null, -1),
						createBaseVNode("div", null, "No sources found for this category.", -1),
						createBaseVNode("div", { class: "text-xs text-neutral-400" }, " Try switching tabs or refetching the sources. ", -1)
					])])) : createCommentVNode("", true)
				])])) : (openBlock(), createElementBlock("div", _hoisted_25, [createBaseVNode("div", null, toDisplayString(unref(t)("tamagotchi.settings.screen-capture.permissions-prompt.description")), 1), createVNode(unref(button_default), { onClick: ($event) => requestPermission() }, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("tamagotchi.settings.screen-capture.permissions-prompt.open-preferences")), 1)]),
					_: 1
				}, 8, ["onClick"])]))]),
				_: 1
			}, 8, ["sources-options"]);
		};
	}
});
//#endregion
//#region src/renderer/pages/devtools/screen-capture.vue
if (typeof route_block_default === "function") route_block_default(screen_capture_vue_vue_type_script_setup_true_lang_default);
var screen_capture_default = screen_capture_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { screen_capture_default as default };
