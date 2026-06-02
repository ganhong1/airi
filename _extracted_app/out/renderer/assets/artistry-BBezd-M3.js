import { A as defineComponent, C as createCommentVNode, D as createTextVNode, Ft as normalizeStyle, It as toDisplayString, Nt as normalizeClass, St as ref, b as computed, h as Fragment, ot as watch, p as withModifiers, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { a as useElectronEventaInvoke } from "./dist-INtvO99j.js";
import { t as useAiriCardStore } from "./airi-card-DdZKKh1E.js";
import { t as useBackgroundStore } from "./background-D1k-jTSd.js";
import { $ as widgetsRemove, Y as widgetsHideWindow } from "./eventa-BjVtX3qO.js";
//#region src/renderer/widgets/artistry/components/Comfy.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "comfy-widget relative h-full w-full perspective-1000 select-none font-sans" };
var _hoisted_2 = { class: "backface-hidden absolute inset-0 overflow-hidden border border-white/10 rounded-2xl from-neutral-900 via-neutral-900 to-neutral-800 bg-gradient-to-br shadow-2xl" };
var _hoisted_3 = {
	key: 0,
	class: "pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center transition-all duration-500"
};
var _hoisted_4 = { class: "relative mb-6" };
var _hoisted_5 = { class: "absolute inset-0 flex items-center justify-center text-xl text-white font-bold drop-shadow-md" };
var _hoisted_6 = { class: "max-w-xs w-full px-6 space-y-2" };
var _hoisted_7 = { class: "truncate text-center text-sm text-white/90 font-medium tracking-widest uppercase" };
var _hoisted_8 = { class: "h-1.5 w-full overflow-hidden rounded-full bg-white/10" };
var _hoisted_9 = {
	key: 1,
	class: "absolute inset-x-0 bottom-0 z-40 h-10 flex flex-col justify-end from-black/80 to-transparent bg-gradient-to-t px-4 pb-1"
};
var _hoisted_10 = { class: "mb-1 flex items-center justify-between px-1" };
var _hoisted_11 = { class: "flex items-center gap-1.5 text-[9px] text-white/50 font-mono" };
var _hoisted_12 = { class: "tracking-widest uppercase opacity-80" };
var _hoisted_13 = { class: "text-[9px] text-yellow-400/80 font-bold font-mono" };
var _hoisted_14 = { class: "h-1 w-full overflow-hidden rounded-full bg-white/10" };
var _hoisted_15 = { class: "relative h-full w-full flex items-center justify-center bg-black" };
var _hoisted_16 = ["src"];
var _hoisted_17 = {
	key: 1,
	class: "h-full w-full"
};
var _hoisted_18 = {
	key: 2,
	class: "p-8 text-center text-white/20"
};
var _hoisted_19 = {
	key: 1,
	class: "pointer-events-none absolute inset-x-0 top-1/2 z-30 flex justify-between px-3 -translate-y-1/2"
};
var _hoisted_20 = { class: "absolute inset-x-0 bottom-2 z-10 flex items-center justify-between px-3" };
var _hoisted_21 = {
	key: 0,
	class: "rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-white/70 font-mono backdrop-blur-sm"
};
var _hoisted_22 = { key: 1 };
var _hoisted_23 = { class: "backface-hidden absolute inset-0 flex flex-col rotate-y-180 gap-3 overflow-hidden border border-white/20 rounded-2xl bg-[#0a0a0c] p-4 font-mono shadow-2xl" };
var _hoisted_24 = { class: "custom-scrollbar flex-1 overflow-y-auto pr-1 text-[11px] space-y-4" };
var _hoisted_25 = { class: "space-y-1" };
var _hoisted_26 = { class: "border border-white/5 rounded bg-white/5 p-2 text-white/80 leading-relaxed italic" };
var _hoisted_27 = { class: "grid grid-cols-2 gap-2" };
var _hoisted_28 = { class: "border border-white/5 rounded bg-white/5 p-2" };
var _hoisted_29 = { class: "text-white/90" };
var _hoisted_30 = { class: "border border-white/5 rounded bg-white/5 p-2" };
var _hoisted_31 = { class: "text-white/90" };
var _hoisted_32 = { class: "mt-auto pt-2 space-y-2" };
var _hoisted_33 = ["disabled"];
var _hoisted_34 = {
	key: 0,
	class: "i-iconify-line-md:loading-twotone-loop text-base"
};
var _hoisted_35 = {
	key: 1,
	class: "i-iconify-material-symbols:wallpaper text-base"
};
//#endregion
//#region src/renderer/widgets/artistry/components/Comfy.vue
var Comfy_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "Comfy",
	props: {
		id: {},
		status: { default: "idle" },
		entryId: {},
		imageUrl: {},
		prompt: {},
		progress: { default: 0 },
		actionLabel: {},
		remixId: {},
		renderTime: {},
		engineStats: {}
	},
	setup(__props) {
		const props = __props;
		const cardStore = useAiriCardStore();
		const backgroundStore = useBackgroundStore();
		const history = computed(() => backgroundStore.getCharacterJournalEntries(cardStore.activeCardId));
		const currentIndex = ref(0);
		watch([() => props.entryId, history], ([newId, newHistory]) => {
			if (newId) {
				const index = newHistory.findIndex((e) => e.id === newId);
				if (index >= 0) currentIndex.value = index;
			}
		}, { immediate: true });
		const isFlipped = ref(false);
		const errorOccurred = ref(false);
		const isSettingBackground = ref(false);
		const isBrowsingGallery = ref(false);
		watch(() => props.status, (newStatus) => {
			if (newStatus === "generating") isBrowsingGallery.value = false;
		});
		const hideWindow = useElectronEventaInvoke(widgetsHideWindow);
		const removeWidget = useElectronEventaInvoke(widgetsRemove);
		const currentImage = computed(() => {
			if (!isBrowsingGallery.value && !props.entryId && props.imageUrl) return;
			return history.value[currentIndex.value];
		});
		const resolvedImageUrl = computed(() => {
			if (currentImage.value) return backgroundStore.getBackgroundUrl(currentImage.value.id);
			if (props.entryId) return backgroundStore.getBackgroundUrl(props.entryId);
			return props.imageUrl;
		});
		function handleImageError() {
			errorOccurred.value = true;
		}
		function nextImage() {
			if (history.value.length === 0) return;
			errorOccurred.value = false;
			currentIndex.value = (currentIndex.value + 1) % history.value.length;
		}
		function prevImage() {
			if (history.value.length === 0) return;
			errorOccurred.value = false;
			currentIndex.value = (currentIndex.value - 1 + history.value.length) % history.value.length;
		}
		function toggleFlip() {
			isFlipped.value = !isFlipped.value;
		}
		async function handleSetAsBackground() {
			if (!currentImage.value || !cardStore.activeCardId) return;
			isSettingBackground.value = true;
			try {
				const entry = currentImage.value;
				const cardId = cardStore.activeCardId;
				const card = cardStore.activeCard;
				if (card) {
					const extension = JSON.parse(JSON.stringify(card.extensions || {}));
					if (!extension.airi) extension.airi = {};
					if (!extension.airi.modules) extension.airi.modules = {};
					extension.airi.modules.activeBackgroundId = entry.id;
					await cardStore.updateCard(cardId, {
						...card,
						extensions: extension
					});
					console.log(`[ComfyWidget] Set activeBackgroundId to ${entry.id} for ${cardId}`);
				}
			} catch (e) {
				console.error("[ComfyWidget] Failed to set background", e);
			} finally {
				isSettingBackground.value = false;
			}
		}
		async function handleClose() {
			if (props.id) {
				await hideWindow({ id: props.id });
				await removeWidget({ id: props.id });
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", { class: normalizeClass(["relative h-full w-full preserve-3d transition-transform duration-700", { "rotate-y-180": isFlipped.value }]) }, [createBaseVNode("div", _hoisted_2, [
				__props.status === "generating" ? (openBlock(), createElementBlock("div", _hoisted_3, [history.value.length === 0 ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
					_cache[1] || (_cache[1] = createBaseVNode("div", { class: "z-minus-1 absolute inset-0 bg-black/60" }, null, -1)),
					createBaseVNode("div", _hoisted_4, [_cache[0] || (_cache[0] = createBaseVNode("div", { class: "animate-spin-slow i-iconify-meteocons:clear-day-fill text-[5rem] text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" }, null, -1)), createBaseVNode("div", _hoisted_5, toDisplayString(Math.round(__props.progress)) + "% ", 1)]),
					createBaseVNode("div", _hoisted_6, [createBaseVNode("div", _hoisted_7, toDisplayString(__props.actionLabel || "Thinking..."), 1), createBaseVNode("div", _hoisted_8, [createBaseVNode("div", {
						class: "h-full from-yellow-400 to-orange-500 bg-gradient-to-r transition-all duration-300 ease-out",
						style: normalizeStyle({ width: `${__props.progress}%` })
					}, null, 4)])])
				], 64)) : (openBlock(), createElementBlock("div", _hoisted_9, [createBaseVNode("div", _hoisted_10, [createBaseVNode("div", _hoisted_11, [_cache[2] || (_cache[2] = createBaseVNode("span", { class: "size-1.5 animate-pulse rounded-full bg-yellow-400" }, null, -1)), createBaseVNode("span", _hoisted_12, toDisplayString(__props.actionLabel || "Manifesting..."), 1)]), createBaseVNode("div", _hoisted_13, toDisplayString(Math.round(__props.progress)) + "% ", 1)]), createBaseVNode("div", _hoisted_14, [createBaseVNode("div", {
					class: "h-full from-yellow-400 to-orange-500 bg-gradient-to-r shadow-[0_0_10px_rgba(250,204,21,0.4)] transition-all duration-300 ease-out",
					style: normalizeStyle({ width: `${__props.progress}%` })
				}, null, 4)])]))])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_15, [resolvedImageUrl.value && !errorOccurred.value ? (openBlock(), createElementBlock("img", {
					key: resolvedImageUrl.value,
					src: resolvedImageUrl.value,
					class: "h-full w-full object-cover transition-all duration-500",
					onError: handleImageError
				}, null, 40, _hoisted_16)) : errorOccurred.value ? (openBlock(), createElementBlock("div", _hoisted_17, [..._cache[3] || (_cache[3] = [createBaseVNode("img", {
					src: "https://placehold.co/600x400/991b1b/white?text=Error+Loading+Image&font=roboto",
					class: "h-full w-full object-cover"
				}, null, -1)])])) : __props.status !== "generating" ? (openBlock(), createElementBlock("div", _hoisted_18, [..._cache[4] || (_cache[4] = [createBaseVNode("div", { class: "i-iconify-material-symbols:image-not-supported-outline mb-2 text-4xl" }, null, -1), createBaseVNode("div", { class: "text-sm" }, " Awaiting first generation... ", -1)])])) : createCommentVNode("", true)]),
				history.value.length > 1 ? (openBlock(), createElementBlock("div", _hoisted_19, [createBaseVNode("button", {
					class: "pointer-events-auto size-14 flex items-center justify-center border border-white/20 rounded-full bg-black/50 text-white shadow-2xl backdrop-blur-md transition-all active:scale-95 hover:scale-110 hover:bg-black/80",
					onClick: withModifiers(prevImage, ["stop"])
				}, [..._cache[5] || (_cache[5] = [createBaseVNode("span", { class: "flex items-center justify-center pb-1 text-2xl leading-none font-mono" }, "<", -1)])]), createBaseVNode("button", {
					class: "pointer-events-auto size-14 flex items-center justify-center border border-white/20 rounded-full bg-black/50 text-white shadow-2xl backdrop-blur-md transition-all active:scale-95 hover:scale-110 hover:bg-black/80",
					onClick: withModifiers(nextImage, ["stop"])
				}, [..._cache[6] || (_cache[6] = [createBaseVNode("span", { class: "flex items-center justify-center pb-1 text-2xl leading-none font-mono" }, ">", -1)])])])) : createCommentVNode("", true),
				createBaseVNode("button", {
					class: "absolute right-3 top-3 z-30 size-8 flex items-center justify-center border border-white/20 rounded-full bg-black/40 text-white/70 backdrop-blur-md transition-all active:scale-95 hover:bg-black/70 hover:text-white",
					onClick: withModifiers(handleClose, ["stop"])
				}, [..._cache[7] || (_cache[7] = [createBaseVNode("div", { class: "i-iconify-material-symbols:close text-lg" }, null, -1)])]),
				createBaseVNode("div", _hoisted_20, [history.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_21, toDisplayString(currentIndex.value + 1) + " / " + toDisplayString(history.value.length), 1)) : (openBlock(), createElementBlock("div", _hoisted_22)), createBaseVNode("button", {
					class: "rounded-lg bg-white/10 p-1.5 text-white/80 backdrop-blur-sm transition-all active:scale-95 hover:scale-110 hover:bg-white/20",
					onClick: toggleFlip
				}, [..._cache[8] || (_cache[8] = [createBaseVNode("div", { class: "i-iconify-material-symbols:info-outline text-lg" }, null, -1)])])])
			]), createBaseVNode("div", _hoisted_23, [
				createBaseVNode("div", { class: "flex items-center justify-between border-b border-white/10 pb-2" }, [_cache[10] || (_cache[10] = createBaseVNode("div", { class: "text-xs text-yellow-500 font-bold tracking-tighter uppercase" }, " Engine.Cortex_V1 ", -1)), createBaseVNode("button", {
					class: "text-white/40 transition-colors hover:text-white",
					onClick: toggleFlip
				}, [..._cache[9] || (_cache[9] = [createBaseVNode("div", { class: "i-iconify-material-symbols:close text-lg" }, null, -1)])])]),
				createBaseVNode("div", _hoisted_24, [createBaseVNode("div", _hoisted_25, [_cache[11] || (_cache[11] = createBaseVNode("div", { class: "text-[9px] text-white/30 font-bold uppercase" }, " Generated Prompt ", -1)), createBaseVNode("div", _hoisted_26, toDisplayString(currentImage.value?.prompt || __props.prompt || "No prompt available for this frame."), 1)]), createBaseVNode("div", _hoisted_27, [createBaseVNode("div", _hoisted_28, [_cache[12] || (_cache[12] = createBaseVNode("div", { class: "mb-1 text-[8px] text-white/30 font-bold uppercase" }, " Remix ID ", -1)), createBaseVNode("div", _hoisted_29, " #" + toDisplayString(currentImage.value?.remixId || __props.remixId || "000000"), 1)]), createBaseVNode("div", _hoisted_30, [_cache[13] || (_cache[13] = createBaseVNode("div", { class: "mb-1 text-[8px] text-white/30 font-bold uppercase" }, " Time ", -1)), createBaseVNode("div", _hoisted_31, toDisplayString(__props.renderTime || "--.--s"), 1)])])]),
				createBaseVNode("div", _hoisted_32, [createBaseVNode("button", {
					class: "w-full flex items-center justify-center gap-2 border border-yellow-500/30 rounded-lg bg-yellow-500/10 py-2.5 text-xs text-yellow-500 font-bold transition-all active:scale-95 hover:bg-yellow-500/20 disabled:opacity-50",
					disabled: !currentImage.value || isSettingBackground.value,
					onClick: handleSetAsBackground
				}, [isSettingBackground.value ? (openBlock(), createElementBlock("div", _hoisted_34)) : (openBlock(), createElementBlock("div", _hoisted_35)), createTextVNode(" " + toDisplayString(isSettingBackground.value ? "SETTING..." : "SET AS BACKGROUND"), 1)], 8, _hoisted_33), _cache[14] || (_cache[14] = createBaseVNode("div", { class: "pointer-events-none flex select-none items-center gap-2 text-[9px] text-white opacity-30" }, [createBaseVNode("div", { class: "size-1.5 animate-pulse rounded-full bg-green-500" }), createBaseVNode("span", null, "CUIPP BACKEND LINKED")], -1))])
			])], 2)]);
		};
	}
}), [["__scopeId", "data-v-8844e4f8"]]);
//#endregion
export { Comfy_default as Artistry };
