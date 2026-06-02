import { St as ref, b as computed } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { R as getDefinedProvider, z as listProviders } from "./providers-rVYc154M.js";
import { c as client } from "./auth-CumuFchV.js";
import { n as nanoid } from "./index.browser-BEBO2Ea3.js";
import { t as storage } from "./storage-wD2flqhU.js";
import { t as useLocalFirstRequest } from "./use-local-first-Cf4Uog6F.js";
//#region ../../packages/stage-ui/src/database/repos/providers.repo.ts
var providersRepo = {
	async getAll() {
		return await storage.getItemRaw("local:providers") || {};
	},
	async saveAll(providers) {
		await storage.setItemRaw("local:providers", providers);
	},
	async upsert(provider) {
		const all = await this.getAll();
		all[provider.id] = provider;
		await this.saveAll(all);
	},
	async remove(id) {
		const all = await this.getAll();
		delete all[id];
		await this.saveAll(all);
	}
};
//#endregion
//#region ../../packages/stage-ui/src/stores/provider-catalog.ts
var useProviderCatalogStore = defineStore("provider-catalog", () => {
	const defs = computed(() => listProviders());
	const configs = ref({});
	async function fetchList() {
		return useLocalFirstRequest({
			local: async () => {
				const cached = await providersRepo.getAll();
				if (Object.keys(cached).length > 0) configs.value = cached;
			},
			remote: async () => {
				const res = await client.api.v1.providers.$get();
				if (!res.ok) throw new Error("Failed to fetch providers");
				const data = await res.json();
				const newConfigs = {};
				for (const item of data) newConfigs[item.id] = {
					id: item.id,
					definitionId: item.definitionId,
					name: item.name,
					config: item.config,
					validated: item.validated,
					validationBypassed: item.validationBypassed
				};
				configs.value = newConfigs;
				await providersRepo.saveAll(newConfigs);
			}
		});
	}
	async function addProvider(definitionId, initialConfig = {}) {
		const definition = getDefinedProvider(definitionId);
		if (!definition) throw new Error(`Provider definition with id "${definitionId}" not found.`);
		const id = nanoid();
		const provider = {
			id,
			definitionId,
			name: definition.name,
			config: initialConfig,
			validated: false,
			validationBypassed: false
		};
		return useLocalFirstRequest({
			local: async () => {
				configs.value[id] = provider;
				await providersRepo.upsert(provider);
				return provider;
			},
			remote: async () => {
				const res = await client.api.v1.providers.$post({ json: {
					id,
					definitionId,
					name: provider.name,
					config: provider.config,
					validated: provider.validated,
					validationBypassed: provider.validationBypassed
				} });
				if (!res.ok) throw new Error("Failed to add provider");
				const item = await res.json();
				const finalProvider = {
					id: item.id,
					definitionId: item.definitionId,
					name: item.name,
					config: item.config,
					validated: item.validated,
					validationBypassed: item.validationBypassed
				};
				configs.value[item.id] = finalProvider;
				await providersRepo.upsert(finalProvider);
				return item;
			}
		});
	}
	async function removeProvider(providerId) {
		if (!configs.value[providerId]) return;
		return useLocalFirstRequest({
			local: async () => {
				delete configs.value[providerId];
				await providersRepo.remove(providerId);
			},
			remote: async () => {
				if (!(await client.api.v1.providers[":id"].$delete({ param: { id: providerId } })).ok) throw new Error("Failed to remove provider");
			}
		});
	}
	async function commitProviderConfig(providerId, newConfig, options) {
		const provider = configs.value[providerId];
		if (!provider) return;
		return useLocalFirstRequest({
			local: async () => {
				provider.config = { ...newConfig };
				provider.validated = options.validated;
				provider.validationBypassed = options.validationBypassed;
				await providersRepo.upsert(provider);
				return provider;
			},
			remote: async () => {
				const res = await client.api.v1.providers[":id"].$patch({
					param: { id: providerId },
					json: {
						config: newConfig,
						validated: options.validated,
						validationBypassed: options.validationBypassed
					}
				});
				if (!res.ok) throw new Error("Failed to update provider config");
				const item = await res.json();
				provider.config = { ...item.config };
				provider.validated = item.validated;
				provider.validationBypassed = item.validationBypassed;
				await providersRepo.upsert(provider);
				return provider;
			}
		});
	}
	return {
		configs,
		defs,
		getDefinedProvider,
		fetchList,
		addProvider,
		removeProvider,
		commitProviderConfig
	};
});
//#endregion
export { useProviderCatalogStore as t };
