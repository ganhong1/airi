import { A as defineComponent, D as createTextVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, Q as resolveDirective, St as ref, W as onMounted, Y as renderList, Z as resolveComponent, b as computed, dt as withDirectives, h as Fragment, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { o as useRoute, s as useRouter } from "./vue-router-CDAOT5pG.js";
import { W as icon_status_item_default } from "./components-BbB614h0.js";
import { t as useProvidersStore } from "./providers-rVYc154M.js";
import { n as ripple_grid_default, t as useRippleGridState } from "./use-ripple-grid-state-RR6VvTV9.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { n as useArtistryStore } from "./artistry-D_ZvS45w.js";
import { t as useAnalytics } from "./use-analytics-CgPAuwLD.js";
import "./composables-Sq_jp5XP.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/providers/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass([
	"mb-6",
	"flex",
	"flex-col",
	"gap-5",
	"pb-10"
]) };
var _hoisted_2 = {
	bg: "primary-500/10 dark:primary-800/25",
	"rounded-lg": "",
	"p-4": ""
};
var _hoisted_3 = {
	"mb-2": "",
	"text-xl": "",
	"font-normal": "",
	text: "primary-800 dark:primary-100"
};
var _hoisted_4 = { text: "primary-700 dark:primary-300" };
var _hoisted_5 = { class: "flex flex-row flex-wrap gap-2 pb-2" };
var _hoisted_6 = ["onClick"];
var _hoisted_7 = {
	flex: "~ row items-center gap-4 wrap",
	"pb-2": "",
	"text-xs": ""
};
var _hoisted_8 = { flex: "~ row items-center gap-2" };
var _hoisted_9 = {
	text: "neutral-400 dark:neutral-500",
	"font-medium": ""
};
var _hoisted_10 = {
	flex: "~ row items-center gap-1",
	bg: "neutral-100 dark:neutral-800",
	"rounded-lg": "",
	"p-0.5": ""
};
var _hoisted_11 = ["onClick"];
var _hoisted_12 = { flex: "~ row items-center gap-2" };
var _hoisted_13 = {
	text: "neutral-400 dark:neutral-500",
	"font-medium": ""
};
var _hoisted_14 = {
	flex: "~ row items-center gap-1",
	bg: "neutral-100 dark:neutral-800",
	"rounded-lg": "",
	"p-0.5": ""
};
var _hoisted_15 = ["onClick"];
var _hoisted_16 = { flex: "~ row items-center gap-2" };
var _hoisted_17 = ["id"];
var _hoisted_18 = { text: "neutral-300 dark:neutral-500 sm sm:base" };
var _hoisted_19 = {
	flex: "",
	"text-nowrap": "",
	text: "2xl sm:3xl",
	"font-normal": ""
};
var _hoisted_20 = {
	text: "neutral-500/5 dark:neutral-600/20",
	"pointer-events-none": "",
	fixed: "",
	top: "[calc(100dvh-15rem)]",
	"bottom-0": "",
	"right--5": "",
	"z--1": "",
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
	duration: 500,
	"size-60": "",
	flex: "",
	"items-center": "",
	"justify-center": ""
};
var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	setup(__props) {
		const route = useRoute();
		const router = useRouter();
		const { t } = useI18n();
		const providersStore = useProvidersStore();
		const artistryStore = useArtistryStore();
		const { lastClickedIndex, setLastClickedIndex } = useRippleGridState();
		const { trackProviderClick } = useAnalytics();
		const { allChatProvidersMetadata, allAudioSpeechProvidersMetadata, allAudioTranscriptionProvidersMetadata } = storeToRefs(providersStore);
		const allArtistryProvidersMetadata = computed(() => {
			return [
				{
					id: "comfyui",
					category: "artistry",
					icon: "i-solar:gallery-bold-duotone",
					iconColor: "text-indigo-500",
					name: "ComfyUI",
					localizedName: "ComfyUI",
					description: t("settings.pages.providers.categories.artistry.items.comfyui.description"),
					localizedDescription: t("settings.pages.providers.categories.artistry.items.comfyui.description"),
					configured: !!artistryStore.comfyuiServerUrl,
					to: "/settings/providers/artistry/comfyui",
					pricing: "free",
					deployment: "local",
					beginnerRecommended: true,
					iconImage: void 0
				},
				{
					id: "replicate",
					category: "artistry",
					icon: "i-lobe-icons:replicate",
					iconColor: "i-lobe-icons:replicate-color",
					name: "Replicate",
					localizedName: "Replicate",
					description: t("settings.pages.providers.categories.artistry.items.replicate.description"),
					localizedDescription: t("settings.pages.providers.categories.artistry.items.replicate.description"),
					configured: !!artistryStore.replicateApiKey,
					to: "/settings/providers/artistry/replicate",
					pricing: "paid",
					deployment: "cloud",
					beginnerRecommended: false,
					iconImage: void 0
				},
				{
					id: "nanobanana",
					category: "artistry",
					icon: "i-solar:gallery-round-bold-duotone",
					iconColor: "text-amber-500",
					name: "Nano Banana",
					localizedName: "Nano Banana",
					description: t("settings.pages.providers.categories.artistry.items.nanobanana.description"),
					localizedDescription: t("settings.pages.providers.categories.artistry.items.nanobanana.description"),
					configured: !!artistryStore.nanobananaApiKey,
					to: "/settings/providers/artistry/nanobanana",
					pricing: "free",
					deployment: "cloud",
					beginnerRecommended: false,
					iconImage: void 0
				}
			];
		});
		const providerBlocksConfig = [
			{
				id: "chat",
				icon: "i-solar:chat-square-like-bold-duotone",
				title: t("settings.pages.providers.categories.chat.title"),
				description: t("settings.pages.providers.categories.chat.description"),
				providersRef: allChatProvidersMetadata
			},
			{
				id: "speech",
				icon: "i-solar:user-speak-rounded-bold-duotone",
				title: t("settings.pages.providers.categories.speech.title"),
				description: t("settings.pages.providers.categories.speech.description"),
				providersRef: allAudioSpeechProvidersMetadata
			},
			{
				id: "transcription",
				icon: "i-solar:microphone-3-bold-duotone",
				title: t("settings.pages.providers.categories.transcription.title"),
				description: t("settings.pages.providers.categories.transcription.description"),
				providersRef: allAudioTranscriptionProvidersMetadata
			},
			{
				id: "artistry",
				icon: "i-solar:palette-bold-duotone",
				title: t("settings.pages.providers.categories.artistry.title"),
				description: t("settings.pages.providers.categories.artistry.description"),
				providersRef: allArtistryProvidersMetadata
			}
		];
		const activeTabId = ref(providerBlocksConfig[0].id);
		const filterPricing = ref("all");
		const filterDeployment = ref("all");
		onMounted(() => {
			if (route.hash) {
				const hashId = route.hash.replace("#", "");
				if (providerBlocksConfig.some((b) => b.id === hashId)) activeTabId.value = hashId;
			}
		});
		function setActiveTab(id) {
			activeTabId.value = id;
			filterPricing.value = "all";
			filterDeployment.value = "all";
			router.replace({ hash: `#${id}` }).catch(() => {});
		}
		const providerBlocks = computed(() => {
			let globalIndex = 0;
			return providerBlocksConfig.filter((block) => block.id === activeTabId.value).map((block) => {
				const filteredProviders = block.providersRef.value.filter((p) => {
					if (filterPricing.value !== "all" && p.pricing !== filterPricing.value) return false;
					if (filterDeployment.value !== "all" && p.deployment !== filterDeployment.value) return false;
					return true;
				}).map((provider) => ({
					...provider,
					renderIndex: globalIndex++
				}));
				return {
					id: block.id,
					icon: block.icon,
					title: block.title,
					description: block.description,
					providers: filteredProviders
				};
			});
		});
		return (_ctx, _cache) => {
			const _component_i18n_t = resolveComponent("i18n-t");
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, toDisplayString(_ctx.$t("settings.pages.providers.helpinfo.title")), 1), createBaseVNode("div", _hoisted_4, [createVNode(_component_i18n_t, { keypath: "settings.pages.providers.helpinfo.description" }, {
					chat: withCtx(() => [..._cache[1] || (_cache[1] = [createBaseVNode("div", {
						bg: "primary-500/10 dark:primary-800/25",
						"inline-flex": "",
						"items-center": "",
						"gap-1": "",
						"rounded-lg": "",
						"px-2": "",
						"py-0.5": "",
						"translate-y": "[0.25lh]"
					}, [createBaseVNode("div", { "i-solar:chat-square-like-bold-duotone": "" }), createBaseVNode("strong", { class: "font-normal" }, "Chat")], -1)])]),
					_: 1
				})])]),
				createBaseVNode("div", _hoisted_5, [(openBlock(), createElementBlock(Fragment, null, renderList(providerBlocksConfig, (block) => {
					return createBaseVNode("button", {
						key: block.id,
						class: normalizeClass(["flex items-center gap-2 rounded-xl px-4 py-2 outline-none transition-colors duration-200", activeTabId.value === block.id ? "bg-primary-500/15 text-primary-700 dark:bg-primary-500/20 dark:text-primary-300 font-semibold" : "hover:bg-neutral-200/50 dark:hover:bg-neutral-800 text-neutral-500 dark:text-neutral-400"]),
						onClick: ($event) => setActiveTab(block.id)
					}, [createBaseVNode("div", { class: normalizeClass([block.icon, "text-xl"]) }, null, 2), createTextVNode(" " + toDisplayString(block.title), 1)], 10, _hoisted_6);
				}), 64))]),
				createBaseVNode("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, [createBaseVNode("span", _hoisted_9, toDisplayString(_ctx.$t("settings.pages.providers.filters.pricing")) + ":", 1), createBaseVNode("div", _hoisted_10, [(openBlock(), createElementBlock(Fragment, null, renderList([
					"all",
					"free",
					"paid"
				], (opt) => {
					return createBaseVNode("button", {
						key: opt,
						"rounded-md": "",
						"px-2": "",
						"py-0.5": "",
						"transition-all": "",
						class: normalizeClass(filterPricing.value === opt ? "bg-white dark:bg-neutral-700 shadow-sm text-primary-600 dark:text-primary-400 font-semibold" : "text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"),
						onClick: ($event) => filterPricing.value = opt
					}, toDisplayString(_ctx.$t(`settings.pages.providers.filters.${opt}`)), 11, _hoisted_11);
				}), 64))])]), createBaseVNode("div", _hoisted_12, [createBaseVNode("span", _hoisted_13, toDisplayString(_ctx.$t("settings.pages.providers.filters.deployment")) + ":", 1), createBaseVNode("div", _hoisted_14, [(openBlock(), createElementBlock(Fragment, null, renderList([
					"all",
					"local",
					"cloud"
				], (opt) => {
					return createBaseVNode("button", {
						key: opt,
						"rounded-md": "",
						"px-2": "",
						"py-0.5": "",
						"transition-all": "",
						class: normalizeClass(filterDeployment.value === opt ? "bg-white dark:bg-neutral-700 shadow-sm text-primary-600 dark:text-primary-400 font-semibold" : "text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"),
						onClick: ($event) => filterDeployment.value = opt
					}, toDisplayString(_ctx.$t(`settings.pages.providers.filters.${opt}`)), 11, _hoisted_15);
				}), 64))])])]),
				createVNode(unref(ripple_grid_default), {
					sections: providerBlocks.value,
					"get-items": (block) => block.providers,
					columns: {
						default: 1,
						sm: 2,
						xl: 3
					},
					"origin-index": unref(lastClickedIndex),
					onItemClick: _cache[0] || (_cache[0] = ({ globalIndex }) => unref(setLastClickedIndex)(globalIndex))
				}, {
					header: withCtx(({ section: block }) => [createBaseVNode("div", _hoisted_16, [createBaseVNode("div", {
						id: block.id,
						class: normalizeClass(block.icon),
						text: "neutral-500 dark:neutral-400 4xl"
					}, null, 10, _hoisted_17), createBaseVNode("div", null, [createBaseVNode("div", null, [createBaseVNode("span", _hoisted_18, toDisplayString(block.description), 1)]), createBaseVNode("div", _hoisted_19, [createBaseVNode("div", null, toDisplayString(block.title), 1)])])])]),
					item: withCtx(({ item: provider }) => [createVNode(unref(icon_status_item_default), {
						title: provider.localizedName || "Unknown",
						description: provider.localizedDescription,
						icon: provider.icon,
						"icon-color": provider.iconColor,
						"icon-image": provider.iconImage,
						to: `/settings/providers/${provider.category}/${provider.id}`,
						configured: provider.configured,
						pricing: provider.pricing,
						deployment: provider.deployment,
						"beginner-recommended": provider.beginnerRecommended,
						onClick: ($event) => unref(trackProviderClick)(provider.id, provider.category)
					}, null, 8, [
						"title",
						"description",
						"icon",
						"icon-color",
						"icon-image",
						"to",
						"configured",
						"pricing",
						"deployment",
						"beginner-recommended",
						"onClick"
					])]),
					_: 1
				}, 8, [
					"sections",
					"get-items",
					"origin-index"
				])
			]), withDirectives((openBlock(), createElementBlock("div", _hoisted_20, [..._cache[2] || (_cache[2] = [createBaseVNode("div", {
				text: "60",
				"i-solar:box-minimalistic-bold-duotone": ""
			}, null, -1)])])), [[_directive_motion]])], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/providers/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var providers_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { providers_default as default };
