import { i as __toESM } from "./chunk-CZjH_9Fs.js";
import { St as ref, b as computed, bt as reactive, ot as watch, yt as onScopeDispose } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { l as useBroadcastChannel } from "./dist-DIYAkTi9.js";
import { i as require_localforage } from "./stage-model-lhrpAROA.js";
import { n as nanoid } from "./index.browser-BEBO2Ea3.js";
import { t as useAiriCardStore } from "./airi-card-DdZKKh1E.js";
//#region ../../packages/stage-ui/src/assets/backgrounds/cozy-tea-corner-in-pastel-hues.avif
var import_localforage = /* @__PURE__ */ __toESM(require_localforage(), 1);
var cozy_tea_corner_in_pastel_hues_default = "" + new URL("cozy-tea-corner-in-pastel-hues-Dj7AXgjz.avif", import.meta.url).href;
//#endregion
//#region ../../packages/stage-ui/src/assets/backgrounds/cute-streaming-room-with-pastel-decor.avif
var cute_streaming_room_with_pastel_decor_default = "" + new URL("cute-streaming-room-with-pastel-decor-CcSMxsGp.avif", import.meta.url).href;
//#endregion
//#region ../../packages/stage-ui/src/stores/background.ts
var BUILTIN_BACKGROUNDS = [{
	id: "builtin:cozy-tea-corner",
	url: cozy_tea_corner_in_pastel_hues_default,
	title: "Cozy tea corner in pastel hues"
}, {
	id: "builtin:cute-streaming-room",
	url: cute_streaming_room_with_pastel_decor_default,
	title: "Cute streaming room with pastel decor"
}];
var useBackgroundStore = defineStore("background-entries", () => {
	const STORAGE_PREFIX = "bg-";
	const entries = ref(/* @__PURE__ */ new Map());
	const loading = ref(true);
	const blobRefs = /* @__PURE__ */ new Map();
	const backgroundUrls = reactive({});
	function ensureObjectUrl(id, blob) {
		if (backgroundUrls[id]) return backgroundUrls[id];
		try {
			const url = URL.createObjectURL(blob);
			backgroundUrls[id] = url;
			return url;
		} catch (e) {
			console.error(`[BackgroundStore] Failed to create ObjectURL for ${id}`, e);
			return null;
		}
	}
	onScopeDispose(() => {
		Object.values(backgroundUrls).forEach((url) => {
			if (url) URL.revokeObjectURL(url);
		});
		for (const key in backgroundUrls) delete backgroundUrls[key];
	});
	async function fetchAssetAsBlob(url) {
		return await (await fetch(url)).blob();
	}
	async function initializeStore() {
		if (loading.value && entries.value.size > 0) return;
		loading.value = true;
		try {
			const loadedEntries = /* @__PURE__ */ new Map();
			await import_localforage.default.iterate((val, key) => {
				if (key.startsWith(STORAGE_PREFIX) || key.startsWith("builtin:")) {
					const entry = {
						...val,
						id: key
					};
					if (entry.blob instanceof Blob) ensureObjectUrl(key, entry.blob);
					loadedEntries.set(key, entry);
				}
			});
			const legacyPrefix = "image-journal-";
			const legacyEntriesToMigrate = [];
			const legacyKeysToDelete = [];
			await import_localforage.default.iterate((val, key) => {
				if (key.startsWith(legacyPrefix)) {
					legacyKeysToDelete.push(key);
					const newId = key.replace(legacyPrefix, STORAGE_PREFIX);
					if (!loadedEntries.has(newId)) {
						const migrated = {
							id: newId,
							type: "journal",
							characterId: val.characterId,
							title: val.title || "Migrated Journal Image",
							blob: val.blob,
							prompt: val.prompt,
							createdAt: val.createdAt || Date.now()
						};
						if (migrated.blob instanceof Blob) ensureObjectUrl(newId, migrated.blob);
						legacyEntriesToMigrate.push(migrated);
						loadedEntries.set(newId, migrated);
					}
				}
			});
			for (const entry of legacyEntriesToMigrate) await import_localforage.default.setItem(entry.id, entry);
			for (const key of legacyKeysToDelete) await import_localforage.default.removeItem(key);
			if (!Array.from(loadedEntries.values()).some((e) => {
				return e.type === "scene" || e.type === "builtin";
			})) for (const builtin of BUILTIN_BACKGROUNDS) try {
				const blob = await fetchAssetAsBlob(builtin.url);
				const entry = {
					id: builtin.id,
					type: "builtin",
					characterId: null,
					title: builtin.title,
					blob,
					createdAt: Date.now()
				};
				ensureObjectUrl(entry.id, blob);
				await import_localforage.default.setItem(entry.id, entry);
				loadedEntries.set(entry.id, entry);
			} catch (e) {
				console.error("[BackgroundStore] Failed to seed builtin:", builtin.id, e);
			}
			entries.value = loadedEntries;
			Object.keys(backgroundUrls).forEach((id) => {
				if (!loadedEntries.has(id)) {
					const url = backgroundUrls[id];
					if (url) URL.revokeObjectURL(url);
					delete backgroundUrls[id];
				}
			});
		} catch (error) {
			console.error("[BackgroundStore] Initialization failed:", error);
		} finally {
			loading.value = false;
		}
	}
	const { data: syncSignal, post: broadcastSync } = useBroadcastChannel({ name: "airi:background-sync" });
	watch(syncSignal, () => {
		initializeStore();
	});
	async function sync() {
		broadcastSync(Date.now());
	}
	initializeStore();
	const activeBackgroundUrl = computed(() => {
		const airiCardStore = useAiriCardStore();
		if (!airiCardStore.activeCard) return null;
		const bgId = airiCardStore.activeCard.extensions?.airi?.modules?.activeBackgroundId;
		if (!bgId || bgId === "none") return null;
		let lookupId = bgId;
		if (bgId.startsWith("image-journal-")) lookupId = bgId.replace("image-journal-", STORAGE_PREFIX);
		const entryExists = entries.value.has(lookupId);
		const url = backgroundUrls[lookupId] ?? null;
		if (url && entryExists) return url;
		if (!entries.value.get(lookupId)) {
			console.warn(`[BackgroundStore] activeBackgroundUrl: No entry or URL found for ID "${lookupId}"`);
			return null;
		}
		return null;
	});
	const getCharacterBackgrounds = computed(() => (characterId) => {
		return Array.from(entries.value.values()).filter((e) => {
			return e.type === "scene" || e.type === "builtin" || (e.type === "journal" || e.type === "selfie") && characterId && e.characterId === characterId;
		}).map((e) => ({
			...e,
			url: backgroundUrls[e.id] ?? null
		})).sort((a, b) => b.createdAt - a.createdAt);
	});
	const availableBackgrounds = computed(() => {
		const airiCardStore = useAiriCardStore();
		return getCharacterBackgrounds.value(airiCardStore.activeCardId);
	});
	const getCharacterJournalEntries = computed(() => (characterId) => {
		return Array.from(entries.value.values()).filter((e) => {
			return (e.type === "journal" || e.type === "selfie") && characterId && e.characterId === characterId;
		}).map((e) => ({
			...e,
			url: backgroundUrls[e.id] ?? null
		})).sort((a, b) => b.createdAt - a.createdAt);
	});
	const journalEntries = computed(() => {
		const airiCardStore = useAiriCardStore();
		return getCharacterJournalEntries.value(airiCardStore.activeCardId);
	});
	async function addBackground(type, blob, title, prompt, characterId, remixId) {
		const airiCardStore = useAiriCardStore();
		const id = `${STORAGE_PREFIX}${nanoid()}`;
		const entry = {
			id,
			type,
			characterId: characterId !== void 0 ? characterId : type === "journal" || type === "selfie" ? airiCardStore.activeCardId : null,
			title: title.trim() || "Untitled Background",
			blob,
			prompt,
			remixId,
			createdAt: Date.now()
		};
		try {
			await import_localforage.default.setItem(id, entry);
			ensureObjectUrl(id, blob);
			const nextEntries = new Map(entries.value);
			nextEntries.set(id, entry);
			entries.value = nextEntries;
			initializeStore();
			await sync();
			return id;
		} catch (error) {
			console.error("[BackgroundStore] Failed to save entry:", error);
			throw error;
		}
	}
	async function removeBackground(id) {
		try {
			await import_localforage.default.removeItem(id);
			const nextEntries = new Map(entries.value);
			nextEntries.delete(id);
			entries.value = nextEntries;
			const blobRef = blobRefs.get(id);
			if (blobRef) blobRef.value = void 0;
			blobRefs.delete(id);
			const url = backgroundUrls[id];
			if (url) URL.revokeObjectURL(url);
			delete backgroundUrls[id];
			broadcastSync(Date.now());
		} catch (error) {
			console.error("[BackgroundStore] Failed to remove entry:", error);
			throw error;
		}
	}
	return {
		entries,
		loading,
		availableBackgrounds,
		getCharacterBackgrounds,
		journalEntries,
		getCharacterJournalEntries,
		activeBackgroundUrl,
		journalRecentEntries: computed(() => {
			return journalEntries.value.slice(0, 5);
		}),
		addBackground,
		removeBackground,
		getBackgroundUrl: (id) => backgroundUrls[id] ?? null,
		initializeStore
	};
});
//#endregion
export { useBackgroundStore as t };
