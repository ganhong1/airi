import { A as defineComponent, C as createCommentVNode, D as createTextVNode, Ft as normalizeStyle, It as toDisplayString, Nt as normalizeClass, O as createVNode, Q as resolveDirective, S as createBlock, St as ref, Y as renderList, b as computed, dt as withDirectives, h as Fragment, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { o as section_default } from "./widgets-3W1yaz7i.js";
import { o as callout_default, s as button_default } from "./src-B9AWYGn3.js";
import "./components-BbB614h0.js";
import "./settings-CiQYUc5J.js";
import "./providers-rVYc154M.js";
import "./stage-model-lhrpAROA.js";
import { t as useAiriCardStore } from "./airi-card-DdZKKh1E.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import "./artistry-D_ZvS45w.js";
import { t as useBackgroundStore } from "./background-D1k-jTSd.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import "./mcp-Se7vb--h.js";
//#region ../../packages/stage-pages/src/pages/settings/scene/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass([
	"flex flex-col gap-6",
	"mx-auto max-w-2xl",
	"p-4 pb-20"
]) };
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-4", "p-4"]) };
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass(["flex gap-2"]) };
var _hoisted_4 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["grid grid-cols-2 sm:grid-cols-3 gap-3"])
};
var _hoisted_5 = ["title"];
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass(["absolute top-2 left-2", "flex flex-col gap-1"]) };
var _hoisted_7 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["bg-primary text-white text-xs px-1.5 py-0.5 rounded-md shadow-sm font-bold"])
};
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass(["absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity", "flex items-center justify-center gap-2"]) };
var _hoisted_9 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["border-2 border-dashed border-neutral-200 dark:border-neutral-800", "p-12 text-center text-neutral-400 rounded-xl"])
};
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass(["text-sm"]) };
var _hoisted_11 = ["innerHTML"];
var _hoisted_12 = {
	class: /* @__PURE__ */ normalizeClass([
		"text-neutral-200/50 dark:text-neutral-600/20",
		"pointer-events-none fixed bottom-0 right--5 z--1",
		"size-60 flex items-center justify-center"
	]),
	style: { top: "calc(100dvh - 15rem)" },
	initial: {
		scale: .9,
		opacity: 0,
		y: 20
	},
	enter: {
		scale: 1,
		opacity: 1,
		y: 0
	},
	duration: 500
};
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const { t } = useI18n();
		const backgroundStore = useBackgroundStore();
		const cardStore = useAiriCardStore();
		const fileInputRef = ref();
		const sceneEntries = computed(() => {
			return backgroundStore.availableBackgrounds.filter((e) => e.type === "scene" || e.type === "builtin");
		});
		const activeBackgroundId = computed({
			get: () => cardStore.activeCard?.extensions?.airi?.modules?.activeBackgroundId || "none",
			set: (val) => {
				if (!cardStore.activeCard) return;
				const extension = JSON.parse(JSON.stringify(cardStore.activeCard.extensions));
				if (!extension.airi.modules) extension.airi.modules = {};
				extension.airi.modules.activeBackgroundId = val;
				cardStore.updateCard(cardStore.activeCardId, {
					...cardStore.activeCard,
					extensions: extension
				});
			}
		});
		function triggerUpload() {
			fileInputRef.value?.click();
		}
		async function handleFileChange(event) {
			const file = event.target.files?.[0];
			if (!file) return;
			await backgroundStore.addBackground("scene", file, file.name);
		}
		function setAsBackground(id) {
			activeBackgroundId.value = id;
		}
		function removeBackground(id) {
			if (confirm(t("settings.pages.scene.gallery.delete_confirm", "Are you sure you want to delete this background?"))) backgroundStore.removeBackground(id);
		}
		function clearDefault() {
			activeBackgroundId.value = "none";
		}
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1, [
				createVNode(unref(callout_default), {
					label: unref(t)("settings.pages.scene.beta_label"),
					theme: "orange",
					icon: "i-solar:star-fall-bold-duotone"
				}, {
					default: withCtx(() => [createBaseVNode("div", null, toDisplayString(unref(t)("settings.pages.scene.beta_description")), 1)]),
					_: 1
				}, 8, ["label"]),
				createVNode(unref(section_default), {
					title: unref(t)("settings.pages.scene.background_image.title"),
					icon: "i-solar:gallery-bold-duotone",
					class: normalizeClass([
						"rounded-2xl",
						"bg-white/80 dark:bg-black/75",
						"backdrop-blur-lg"
					])
				}, {
					default: withCtx(() => [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [
						createBaseVNode("input", {
							ref_key: "fileInputRef",
							ref: fileInputRef,
							type: "file",
							accept: "image/*",
							hidden: "",
							onChange: handleFileChange
						}, null, 544),
						createVNode(unref(button_default), {
							variant: "primary",
							class: "flex-1",
							onClick: triggerUpload
						}, {
							default: withCtx(() => [_cache[0] || (_cache[0] = createBaseVNode("div", { class: normalizeClass(["i-solar:upload-bold-duotone", "mr-2"]) }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.scene.background_image.upload")), 1)]),
							_: 1
						}),
						activeBackgroundId.value !== "none" ? (openBlock(), createBlock(unref(button_default), {
							key: 0,
							variant: "secondary",
							onClick: clearDefault
						}, {
							default: withCtx(() => [_cache[1] || (_cache[1] = createBaseVNode("div", { class: normalizeClass(["i-solar:trash-bin-trash-bold-duotone", "mr-2"]) }, null, -1)), createTextVNode(" " + toDisplayString(unref(t)("settings.pages.scene.background_image.clear")), 1)]),
							_: 1
						})) : createCommentVNode("", true)
					]), sceneEntries.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_4, [(openBlock(true), createElementBlock(Fragment, null, renderList(sceneEntries.value, (bg) => {
						return openBlock(), createElementBlock("div", {
							key: bg.id,
							class: normalizeClass(["relative aspect-square overflow-hidden rounded-xl border-2 group transition-all", bg.id === activeBackgroundId.value ? "border-primary shadow-lg" : "border-transparent bg-neutral-100 dark:bg-neutral-900"])
						}, [
							createBaseVNode("div", {
								class: normalizeClass(["absolute inset-0 z-0"]),
								style: normalizeStyle({
									backgroundImage: `url(${unref(backgroundStore).getBackgroundUrl(bg.id)})`,
									backgroundSize: "cover",
									backgroundPosition: "center"
								})
							}, null, 4),
							createBaseVNode("div", {
								class: normalizeClass([
									"absolute bottom-0 left-0 right-0 z-1",
									"bg-black/60 px-2 py-1.5 text-xs text-white font-medium",
									"truncate"
								]),
								title: bg.title
							}, toDisplayString(bg.title), 9, _hoisted_5),
							createBaseVNode("div", _hoisted_6, [bg.id === activeBackgroundId.value ? (openBlock(), createElementBlock("div", _hoisted_7, toDisplayString(unref(t)("settings.pages.scene.gallery.active_badge")), 1)) : createCommentVNode("", true)]),
							createBaseVNode("div", _hoisted_8, [bg.id !== activeBackgroundId.value ? (openBlock(), createBlock(unref(button_default), {
								key: 0,
								size: "sm",
								variant: "primary",
								onClick: ($event) => setAsBackground(bg.id)
							}, {
								default: withCtx(() => [..._cache[2] || (_cache[2] = [createBaseVNode("div", { class: normalizeClass(["i-solar:check-read-bold-duotone"]) }, null, -1)])]),
								_: 1
							}, 8, ["onClick"])) : createCommentVNode("", true), bg.type !== "builtin" ? (openBlock(), createBlock(unref(button_default), {
								key: 1,
								size: "sm",
								variant: "secondary",
								class: normalizeClass(["!bg-red-500 hover:!bg-red-600 !text-white"]),
								onClick: ($event) => removeBackground(bg.id)
							}, {
								default: withCtx(() => [..._cache[3] || (_cache[3] = [createBaseVNode("div", { class: normalizeClass(["i-solar:trash-bin-trash-bold-duotone"]) }, null, -1)])]),
								_: 1
							}, 8, ["onClick"])) : createCommentVNode("", true)])
						], 2);
					}), 128))])) : (openBlock(), createElementBlock("div", _hoisted_9, [_cache[4] || (_cache[4] = createBaseVNode("div", { class: normalizeClass(["i-solar:gallery-wide-bold-duotone", "mx-auto mb-2 text-4xl opacity-50"]) }, null, -1)), createBaseVNode("p", _hoisted_10, toDisplayString(unref(t)("settings.pages.scene.gallery.empty")), 1)]))])]),
					_: 1
				}, 8, ["title"]),
				createVNode(unref(callout_default), {
					theme: "lime",
					label: unref(t)("settings.pages.scene.tip.label")
				}, {
					default: withCtx(() => [createBaseVNode("div", { innerHTML: unref(t)("settings.pages.scene.tip.description") }, null, 8, _hoisted_11)]),
					_: 1
				}, 8, ["label"])
			]), withDirectives((openBlock(), createElementBlock("div", _hoisted_12, [..._cache[5] || (_cache[5] = [createBaseVNode("div", { class: normalizeClass(["text-6xl", "i-solar:armchair-2-bold-duotone"]) }, null, -1)])])), [[_directive_motion]])], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/scene/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var scene_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { scene_default as default };
