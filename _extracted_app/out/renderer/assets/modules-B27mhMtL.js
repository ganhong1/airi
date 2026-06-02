import { A as defineComponent, G as onUnmounted, O as createVNode, Q as resolveDirective, St as ref, W as onMounted, b as computed, dt as withDirectives, h as Fragment, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { W as icon_status_item_default, a as factorio_simple_default } from "./components-BbB614h0.js";
import { i as getBeatSyncState, o as listenBeatSyncStateChange } from "./beat-sync-BjtOGgOB.js";
import { i as useConsciousnessStore, n as useSpeechStore } from "./airi-card-DdZKKh1E.js";
import { n as ripple_grid_default, t as useRippleGridState } from "./use-ripple-grid-state-RR6VvTV9.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { n as useArtistryStore } from "./artistry-D_ZvS45w.js";
import { a as useFactorioStore, i as useMinecraftStore, n as useTwitterStore, r as useDiscordStore } from "./onboarding-C9uQ3dCK.js";
import { r as useVisionStore } from "./vision-B4rpZW5u.js";
import { n as useHearingStore } from "./hearing-pzzGRxVu.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-ui/src/composables/use-modules-list.ts
function useModulesList() {
	const { t } = useI18n();
	const consciousnessStore = useConsciousnessStore();
	const speechStore = useSpeechStore();
	const hearingStore = useHearingStore();
	const visionStore = useVisionStore();
	const discordStore = useDiscordStore();
	const twitterStore = useTwitterStore();
	const minecraftStore = useMinecraftStore();
	const factorioStore = useFactorioStore();
	const artistryStore = useArtistryStore();
	const beatSyncState = ref();
	minecraftStore.initialize();
	const modulesList = computed(() => [
		{
			id: "consciousness",
			name: t("settings.pages.modules.consciousness.title"),
			description: t("settings.pages.modules.consciousness.description"),
			icon: "i-solar:ghost-bold-duotone",
			to: "/settings/modules/consciousness",
			configured: consciousnessStore.configured,
			category: "essential"
		},
		{
			id: "speech",
			name: t("settings.pages.modules.speech.title"),
			description: t("settings.pages.modules.speech.description"),
			icon: "i-solar:user-speak-rounded-bold-duotone",
			to: "/settings/modules/speech",
			configured: speechStore.configured,
			category: "essential"
		},
		{
			id: "hearing",
			name: t("settings.pages.modules.hearing.title"),
			description: t("settings.pages.modules.hearing.description"),
			icon: "i-solar:microphone-3-bold-duotone",
			to: "/settings/modules/hearing",
			configured: hearingStore.configured,
			category: "essential"
		},
		{
			id: "vision",
			name: t("settings.pages.modules.vision.title"),
			description: t("settings.pages.modules.vision.description"),
			icon: "i-solar:eye-closed-bold-duotone",
			to: "/settings/modules/vision",
			configured: visionStore.configured,
			category: "essential"
		},
		{
			id: "artistry",
			name: t("settings.pages.modules.artistry.title"),
			description: t("settings.pages.modules.artistry.description"),
			icon: "i-solar:palette-bold-duotone",
			to: "/settings/modules/artistry",
			configured: artistryStore.configured,
			category: "essential"
		},
		{
			id: "memory-short-term",
			name: t("settings.pages.modules.memory-short-term.title"),
			description: t("settings.pages.modules.memory-short-term.description"),
			icon: "i-solar:bookmark-bold-duotone",
			to: "/settings/modules/memory-short-term",
			configured: false,
			category: "essential"
		},
		{
			id: "memory-long-term",
			name: t("settings.pages.modules.memory-long-term.title"),
			description: t("settings.pages.modules.memory-long-term.description"),
			icon: "i-solar:book-bookmark-bold-duotone",
			to: "/settings/modules/memory-long-term",
			configured: false,
			category: "essential"
		},
		{
			id: "messaging-discord",
			name: t("settings.pages.modules.messaging-discord.title"),
			description: t("settings.pages.modules.messaging-discord.description"),
			icon: "i-simple-icons:discord",
			to: "/settings/modules/messaging-discord",
			configured: discordStore.configured,
			category: "messaging"
		},
		{
			id: "x",
			name: t("settings.pages.modules.x.title"),
			description: t("settings.pages.modules.x.description"),
			icon: "i-simple-icons:x",
			to: "/settings/modules/x",
			configured: twitterStore.configured,
			category: "messaging"
		},
		{
			id: "gaming-minecraft",
			name: t("settings.pages.modules.gaming-minecraft.title"),
			description: t("settings.pages.modules.gaming-minecraft.description"),
			iconColor: "i-vscode-icons:file-type-minecraft",
			to: "/settings/modules/gaming-minecraft",
			configured: minecraftStore.configured,
			category: "gaming"
		},
		{
			id: "gaming-factorio",
			name: t("settings.pages.modules.gaming-factorio.title"),
			description: t("settings.pages.modules.gaming-factorio.description"),
			iconImage: factorio_simple_default,
			to: "/settings/modules/gaming-factorio",
			configured: factorioStore.configured,
			category: "gaming"
		},
		{
			id: "mcp-server",
			name: t("settings.pages.modules.mcp-server.title"),
			description: t("settings.pages.modules.mcp-server.description"),
			icon: "i-solar:server-bold-duotone",
			to: "/settings/modules/mcp",
			configured: false,
			category: "essential"
		},
		{
			id: "beat-sync",
			name: t("settings.pages.modules.beat_sync.title"),
			description: t("settings.pages.modules.beat_sync.description"),
			icon: "i-solar:music-notes-bold-duotone",
			to: "/settings/modules/beat-sync",
			configured: beatSyncState.value?.isActive ?? false,
			category: "essential"
		}
	]);
	const categorizedModules = computed(() => {
		return modulesList.value.reduce((categories, module) => {
			const { category } = module;
			if (!categories[category]) categories[category] = [];
			categories[category].push(module);
			return categories;
		}, {});
	});
	const categoryNames = computed(() => ({
		essential: t("settings.pages.modules.categories.essential"),
		messaging: t("settings.pages.modules.categories.messaging"),
		gaming: t("settings.pages.modules.categories.gaming")
	}));
	onMounted(() => {
		getBeatSyncState().then((initialState) => beatSyncState.value = initialState);
		const removeListener = listenBeatSyncStateChange((newState) => beatSyncState.value = { ...newState });
		onUnmounted(() => removeListener());
	});
	return {
		modulesList,
		categorizedModules,
		categoryNames
	};
}
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/modules/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	text: "neutral-200/50 dark:neutral-600/20",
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
		const { modulesList } = useModulesList();
		const { lastClickedIndex, setLastClickedIndex } = useRippleGridState();
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", null, [createVNode(unref(ripple_grid_default), {
				items: unref(modulesList),
				columns: {
					default: 1,
					sm: 2
				},
				"origin-index": unref(lastClickedIndex),
				onItemClick: _cache[0] || (_cache[0] = ({ globalIndex }) => unref(setLastClickedIndex)(globalIndex))
			}, {
				item: withCtx(({ item: module }) => [createVNode(unref(icon_status_item_default), {
					title: module.name,
					description: module.description,
					icon: module.icon,
					"icon-color": module.iconColor,
					"icon-image": module.iconImage,
					to: module.to,
					configured: module.configured
				}, null, 8, [
					"title",
					"description",
					"icon",
					"icon-color",
					"icon-image",
					"to",
					"configured"
				])]),
				_: 1
			}, 8, ["items", "origin-index"])]), withDirectives((openBlock(), createElementBlock("div", _hoisted_1, [..._cache[1] || (_cache[1] = [createBaseVNode("div", {
				text: "60",
				"i-solar:layers-bold-duotone": ""
			}, null, -1)])])), [[_directive_motion]])], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/modules/index.vue
if (typeof route_block_default === "function") route_block_default(index_vue_vue_type_script_setup_true_lang_default);
var modules_default = index_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { modules_default as default };
