import { A as defineComponent, C as createCommentVNode, D as createTextVNode, It as toDisplayString, Nt as normalizeClass, O as createVNode, St as ref, W as onMounted, Y as renderList, a as useCssVars, b as computed, h as Fragment, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { i as storeToRefs } from "./pinia-BYJWgWmD.js";
import { o as useRoute, s as useRouter } from "./vue-router-CDAOT5pG.js";
import { f as select_tab_default, s as button_default } from "./src-B9AWYGn3.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { c as client, o as useAuthStore } from "./auth-CumuFchV.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region ../../packages/stage-pages/src/pages/settings/flux.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	flex: "~ col gap-6",
	"p-4": ""
};
var _hoisted_2 = {
	relative: "",
	"overflow-hidden": "",
	"rounded-2xl": "",
	bg: "neutral-100 dark:neutral-800",
	"p-6": "",
	"sm:p-8": ""
};
var _hoisted_3 = {
	relative: "",
	"z-1": "",
	flex: "~ items-center justify-start sm:col sm:justify-center gap-4 sm:gap-2",
	"text-left": "",
	"sm:text-center": ""
};
var _hoisted_4 = { flex: "~ col gap-1" };
var _hoisted_5 = {
	"text-3xl": "",
	"font-bold": "",
	"tracking-tight": "",
	"sm:text-4xl": ""
};
var _hoisted_6 = { text: "sm neutral-500" };
var _hoisted_7 = { flex: "~ col gap-4" };
var _hoisted_8 = {
	key: 0,
	flex: "~ justify-start sm:justify-end"
};
var _hoisted_9 = { grid: "~ cols-1 sm:cols-3 gap-4" };
var _hoisted_10 = ["disabled", "onClick"];
var _hoisted_11 = {
	key: 0,
	class: "absolute right-0 top-0 flex items-center gap-1 rounded-bl-xl bg-primary-500 px-2.5 py-1 text-[10px] text-white font-bold tracking-wider uppercase shadow-sm"
};
var _hoisted_12 = {
	key: 1,
	class: "absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-sm dark:bg-neutral-900/60"
};
var _hoisted_13 = {
	flex: "~ col sm:items-center gap-1",
	relative: "",
	"z-1": "",
	"w-full": ""
};
var _hoisted_14 = {
	text: "sm neutral-500 dark:neutral-400",
	"font-medium": "",
	"transition-colors": "",
	class: "group-hover:text-primary-600 dark:group-hover:text-primary-400"
};
var _hoisted_15 = { flex: "~ items-baseline justify-start sm:justify-center gap-1" };
var _hoisted_16 = {
	text: "2xl neutral-800 dark:neutral-100",
	"font-bold": ""
};
var _hoisted_17 = {
	flex: "~ items-center gap-1",
	relative: "",
	"z-1": "",
	class: "text-primary-200 transition-colors dark:text-primary-800/60 group-hover:text-primary-300 sm:hidden dark:group-hover:text-primary-700"
};
var _hoisted_18 = { flex: "~ col gap-3" };
var _hoisted_19 = { flex: "~ col sm:flex-row sm:items-baseline gap-1 sm:gap-2" };
var _hoisted_20 = {
	"text-lg": "",
	"font-semibold": ""
};
var _hoisted_21 = { text: "xs neutral-400" };
var _hoisted_22 = {
	key: 0,
	text: "sm neutral-500",
	"py-4": "",
	"text-center": ""
};
var _hoisted_23 = {
	key: 1,
	text: "sm neutral-500",
	"py-4": "",
	"text-center": ""
};
var _hoisted_24 = {
	key: 2,
	border: "1 neutral-200 dark:neutral-800",
	"overflow-x-auto": "",
	"rounded-xl": "",
	hidden: "",
	"sm:block": ""
};
var _hoisted_25 = {
	"w-full": "",
	"text-sm": ""
};
var _hoisted_26 = { border: "b neutral-200 dark:neutral-800" };
var _hoisted_27 = {
	"px-4": "",
	"py-3": "",
	"text-left": "",
	"font-medium": ""
};
var _hoisted_28 = {
	"px-4": "",
	"py-3": "",
	"text-left": "",
	"font-medium": ""
};
var _hoisted_29 = {
	"px-4": "",
	"py-3": "",
	"text-left": "",
	"font-medium": ""
};
var _hoisted_30 = {
	"px-4": "",
	"py-3": "",
	"text-right": "",
	"font-medium": ""
};
var _hoisted_31 = {
	key: 0,
	border: "b neutral-100 dark:neutral-800/50 last:none"
};
var _hoisted_32 = {
	"whitespace-nowrap": "",
	"px-4": "",
	"py-3": "",
	text: "neutral-500"
};
var _hoisted_33 = {
	"px-4": "",
	"py-3": ""
};
var _hoisted_34 = {
	"px-4": "",
	"py-3": ""
};
var _hoisted_35 = {
	key: 0,
	"ml-1": "",
	text: "xs neutral-400"
};
var _hoisted_36 = {
	key: 1,
	"ml-1": "",
	text: "xs neutral-400"
};
var _hoisted_37 = {
	"px-4": "",
	"py-3": "",
	"text-right": "",
	"font-mono": ""
};
var _hoisted_38 = ["onClick"];
var _hoisted_39 = {
	"whitespace-nowrap": "",
	"px-4": "",
	"py-3": "",
	text: "neutral-500"
};
var _hoisted_40 = {
	"px-4": "",
	"py-3": ""
};
var _hoisted_41 = { class: /* @__PURE__ */ normalizeClass([
	"inline-block",
	"rounded-full",
	"px-2",
	"py-0.5",
	"text-xs",
	"font-medium",
	"bg-orange-500/10",
	"text-orange-600",
	"dark:text-orange-400"
]) };
var _hoisted_42 = {
	"px-4": "",
	"py-3": ""
};
var _hoisted_43 = { flex: "~ items-center gap-1" };
var _hoisted_44 = {
	"ml-1": "",
	text: "xs neutral-400"
};
var _hoisted_45 = {
	"px-4": "",
	"py-3": "",
	"text-right": "",
	"font-mono": ""
};
var _hoisted_46 = { text: "orange-600 dark:orange-400" };
var _hoisted_47 = {
	"whitespace-nowrap": "",
	"px-4": "",
	"py-2": "",
	"pl-8": "",
	text: "xs neutral-400"
};
var _hoisted_48 = {
	"px-4": "",
	"py-2": "",
	text: "xs neutral-400"
};
var _hoisted_49 = {
	"px-4": "",
	"py-2": "",
	"text-right": "",
	"font-mono": "",
	text: "xs orange-500 dark:orange-400"
};
var _hoisted_50 = {
	key: 3,
	flex: "~ col gap-2",
	"sm:hidden": ""
};
var _hoisted_51 = {
	key: 0,
	border: "1 neutral-200 dark:neutral-800",
	flex: "~ col gap-1.5",
	"rounded-lg": "",
	"px-3": "",
	"py-2.5": ""
};
var _hoisted_52 = { flex: "~ items-center justify-between" };
var _hoisted_53 = {
	text: "sm neutral-600 dark:neutral-300",
	truncate: ""
};
var _hoisted_54 = {
	key: 0,
	"ml-1": "",
	text: "xs neutral-400"
};
var _hoisted_55 = {
	key: 1,
	"ml-1": "",
	text: "xs neutral-400"
};
var _hoisted_56 = { text: "xs neutral-400" };
var _hoisted_57 = ["onClick"];
var _hoisted_58 = { flex: "~ items-center justify-between" };
var _hoisted_59 = { class: /* @__PURE__ */ normalizeClass([
	"inline-block",
	"rounded-full",
	"px-2",
	"py-0.5",
	"text-xs",
	"font-medium",
	"bg-orange-500/10",
	"text-orange-600",
	"dark:text-orange-400"
]) };
var _hoisted_60 = {
	"text-sm": "",
	"font-semibold": "",
	"font-mono": "",
	text: "orange-600 dark:orange-400"
};
var _hoisted_61 = {
	flex: "~ items-center gap-1",
	text: "sm neutral-600 dark:neutral-300"
};
var _hoisted_62 = { text: "xs neutral-400" };
var _hoisted_63 = { text: "xs neutral-400" };
var _hoisted_64 = {
	key: 0,
	flex: "~ col gap-1",
	"mt-1": "",
	border: "t neutral-200 dark:neutral-700",
	"pt-2": ""
};
var _hoisted_65 = { "font-mono": "" };
var _hoisted_66 = {
	key: 4,
	"text-center": ""
};
var AUDIT_PAGE_SIZE = 20;
var flux_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "flux",
	setup(__props) {
		useCssVars((_ctx) => ({ "v75c76dfc": `${fluxPercentage.value}%` }));
		const { t } = useI18n();
		const route = useRoute();
		const router = useRouter();
		const authStore = useAuthStore();
		const { credits } = storeToRefs(authStore);
		const loadingPriceId = ref(null);
		const message = ref(null);
		const packages = ref([]);
		const selectedCurrency = ref("usd");
		const currencyOptions = computed(() => {
			if (packages.value.length === 0) return [];
			return Object.keys(packages.value[0].currencies).filter((c) => packages.value.every((p) => c in p.currencies)).map((c) => ({
				label: c.toUpperCase(),
				value: c
			}));
		});
		function formatNumber(num) {
			return new Intl.NumberFormat().format(num);
		}
		/** Display amount with sign: debit is negative, credit/initial are positive */
		function displayAmount(record) {
			const signed = record.type === "debit" ? -record.amount : record.amount;
			const formatted = formatNumber(Math.abs(signed));
			return signed >= 0 ? `+${formatted}` : `-${formatted}`;
		}
		function isPositive(record) {
			return record.type !== "debit";
		}
		const auditRecords = ref([]);
		const auditLoading = ref(false);
		const auditHasMore = ref(false);
		const auditOffset = ref(0);
		const capacity = ref(0);
		const fluxPercentage = computed(() => {
			if (capacity.value <= 0) return credits.value > 0 ? 100 : 0;
			return Math.min(100, Math.round(credits.value / capacity.value * 100));
		});
		async function fetchStats() {
			try {
				const res = await client.api.v1.flux.stats.$get();
				if (res.ok) capacity.value = (await res.json()).capacity;
			} catch {}
		}
		async function fetchAuditHistory(loadMore = false) {
			auditLoading.value = true;
			try {
				const offset = loadMore ? auditOffset.value : 0;
				const res = await client.api.v1.flux.history.$get({ query: {
					limit: String(AUDIT_PAGE_SIZE),
					offset: String(offset)
				} });
				if (res.ok) {
					const data = await res.json();
					if (loadMore) auditRecords.value.push(...data.records);
					else auditRecords.value = data.records;
					auditHasMore.value = data.hasMore;
					auditOffset.value = offset + data.records.length;
				}
			} catch {} finally {
				auditLoading.value = false;
			}
		}
		function formatDate(iso) {
			return new Date(iso).toLocaleString();
		}
		const expandedGroups = ref(/* @__PURE__ */ new Set());
		function toggleGroup(key) {
			if (expandedGroups.value.has(key)) expandedGroups.value.delete(key);
			else expandedGroups.value.add(key);
		}
		const groupedRows = computed(() => {
			const rows = [];
			let i = 0;
			const records = auditRecords.value;
			while (i < records.length) {
				const record = records[i];
				if (record.type === "debit" && record.description?.startsWith("tts:")) {
					const group = [record];
					while (i + 1 < records.length && records[i + 1].type === "debit" && records[i + 1].description === record.description) {
						i++;
						group.push(records[i]);
					}
					if (group.length > 1) rows.push({
						type: "group",
						key: `tts-group-${record.id}`,
						description: record.description,
						model: record.metadata?.model || "",
						count: group.length,
						totalAmount: group.reduce((sum, r) => sum + r.amount, 0),
						firstTime: group.at(-1).createdAt,
						lastTime: group[0].createdAt,
						records: group
					});
					else rows.push({
						type: "single",
						record
					});
				} else rows.push({
					type: "single",
					record
				});
				i++;
			}
			return rows;
		});
		async function fetchPackages() {
			try {
				const res = await client.api.v1.stripe.packages.$get();
				if (res.ok) {
					const data = await res.json();
					packages.value = data;
					if (data.length > 0) selectedCurrency.value = data[0].defaultCurrency;
				}
			} catch {
				message.value = {
					type: "error",
					text: t("settings.pages.flux.packagesError")
				};
			}
		}
		onMounted(async () => {
			Promise.allSettled([
				fetchPackages(),
				authStore.updateCredits(),
				fetchStats(),
				fetchAuditHistory()
			]);
			if (route.query.success === "true") {
				message.value = {
					type: "success",
					text: t("settings.pages.flux.checkout.success")
				};
				router.replace({ query: {} });
			} else if (route.query.canceled === "true") {
				message.value = {
					type: "error",
					text: t("settings.pages.flux.checkout.canceled")
				};
				router.replace({ query: {} });
			}
		});
		async function handleBuy(stripePriceId) {
			loadingPriceId.value = stripePriceId;
			message.value = null;
			try {
				const res = await client.api.v1.stripe.checkout.$post({ json: {
					stripePriceId,
					currency: selectedCurrency.value
				} });
				if (!res.ok) {
					message.value = {
						type: "error",
						text: (await res.json()).message || t("settings.pages.flux.checkout.error")
					};
					return;
				}
				const data = await res.json();
				if (data.url) window.location.href = data.url;
			} catch {
				message.value = {
					type: "error",
					text: t("settings.pages.flux.checkout.error")
				};
			} finally {
				loadingPriceId.value = null;
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				message.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					"rounded-lg": "",
					"p-3": "",
					"text-sm": "",
					class: normalizeClass(message.value.type === "success" ? "bg-green-500/10 text-green-600 dark:text-green-400" : "bg-red-500/10 text-red-600 dark:text-red-400")
				}, toDisplayString(message.value.text), 3)) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_2, [_cache[3] || (_cache[3] = createBaseVNode("div", { class: "flux-progress-bar absolute inset-y-0 left-0 bg-primary-500/20 dark:bg-primary-400/20" }, null, -1)), createBaseVNode("div", _hoisted_3, [_cache[2] || (_cache[2] = createBaseVNode("div", {
					"i-solar:battery-charge-bold-duotone": "",
					"size-12": "",
					"shrink-0": "",
					"text-primary-500": "",
					"sm:mx-auto": "",
					"sm:size-14": ""
				}, null, -1)), createBaseVNode("div", _hoisted_4, [createBaseVNode("h2", _hoisted_5, toDisplayString(formatNumber(unref(credits))), 1), createBaseVNode("p", _hoisted_6, toDisplayString(unref(t)("settings.pages.flux.description")), 1)])])]),
				createBaseVNode("div", _hoisted_7, [currencyOptions.value.length > 1 ? (openBlock(), createElementBlock("div", _hoisted_8, [createVNode(unref(select_tab_default), {
					modelValue: selectedCurrency.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => selectedCurrency.value = $event),
					options: currencyOptions.value,
					size: "sm"
				}, null, 8, ["modelValue", "options"])])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_9, [(openBlock(true), createElementBlock(Fragment, null, renderList(packages.value, (pkg, index) => {
					return openBlock(), createElementBlock("button", {
						key: pkg.stripePriceId,
						disabled: loadingPriceId.value !== null,
						class: normalizeClass([
							"group relative flex flex-row sm:flex-col items-center justify-between sm:justify-center overflow-hidden text-left sm:text-center gap-4 sm:gap-2",
							"rounded-2xl border-2 bg-white p-6 transition-all duration-300 ease-out",
							pkg.recommended ? "border-primary-400 dark:border-primary-500 shadow-sm" : "border-neutral-200 dark:border-neutral-800",
							"dark:bg-neutral-900",
							"hover:-translate-y-1 hover:border-primary-400 hover:shadow-md dark:hover:border-primary-500",
							"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
							loadingPriceId.value !== null && loadingPriceId.value !== pkg.stripePriceId ? "opacity-50 grayscale-50 cursor-not-allowed" : "cursor-pointer"
						]),
						onClick: ($event) => handleBuy(pkg.stripePriceId)
					}, [
						pkg.recommended ? (openBlock(), createElementBlock("div", _hoisted_11, [..._cache[4] || (_cache[4] = [createBaseVNode("div", { class: "i-solar:star-fall-bold-duotone size-3" }, null, -1), createTextVNode(" HOT ", -1)])])) : createCommentVNode("", true),
						loadingPriceId.value === pkg.stripePriceId ? (openBlock(), createElementBlock("div", _hoisted_12, [..._cache[5] || (_cache[5] = [createBaseVNode("div", { class: "i-svg-spinners:90-ring-with-bg size-8 text-primary-500" }, null, -1)])])) : createCommentVNode("", true),
						createBaseVNode("div", _hoisted_13, [createBaseVNode("div", _hoisted_14, toDisplayString(pkg.label), 1), createBaseVNode("div", _hoisted_15, [createBaseVNode("span", _hoisted_16, toDisplayString(pkg.currencies[selectedCurrency.value] ?? pkg.currencies[pkg.defaultCurrency]), 1)])]),
						createBaseVNode("div", _hoisted_17, [(openBlock(true), createElementBlock(Fragment, null, renderList(Math.min(index + 1, 3), (i) => {
							return openBlock(), createElementBlock("div", {
								key: i,
								class: "i-solar:battery-charge-bold-duotone size-8 sm:size-10"
							});
						}), 128))])
					], 10, _hoisted_10);
				}), 128))])]),
				createBaseVNode("div", _hoisted_18, [
					createBaseVNode("div", _hoisted_19, [createBaseVNode("h3", _hoisted_20, toDisplayString(unref(t)("settings.pages.flux.audit.title")), 1), createBaseVNode("span", _hoisted_21, toDisplayString(unref(t)("settings.pages.flux.audit.delayHint")), 1)]),
					auditLoading.value && auditRecords.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_22, toDisplayString(unref(t)("settings.pages.flux.audit.loading")), 1)) : auditRecords.value.length === 0 ? (openBlock(), createElementBlock("div", _hoisted_23, toDisplayString(unref(t)("settings.pages.flux.audit.empty")), 1)) : (openBlock(), createElementBlock("div", _hoisted_24, [createBaseVNode("table", _hoisted_25, [createBaseVNode("thead", _hoisted_26, [createBaseVNode("tr", null, [
						createBaseVNode("th", _hoisted_27, toDisplayString(unref(t)("settings.pages.flux.audit.time")), 1),
						createBaseVNode("th", _hoisted_28, toDisplayString(unref(t)("settings.pages.flux.audit.type")), 1),
						createBaseVNode("th", _hoisted_29, toDisplayString(unref(t)("settings.pages.flux.audit.detail")), 1),
						createBaseVNode("th", _hoisted_30, toDisplayString(unref(t)("settings.pages.flux.audit.amount")), 1)
					])]), createBaseVNode("tbody", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(groupedRows.value, (row) => {
						return openBlock(), createElementBlock(Fragment, { key: row.type === "single" ? row.record.id : row.key }, [row.type === "single" ? (openBlock(), createElementBlock("tr", _hoisted_31, [
							createBaseVNode("td", _hoisted_32, toDisplayString(formatDate(row.record.createdAt)), 1),
							createBaseVNode("td", _hoisted_33, [createBaseVNode("span", {
								"inline-block": "",
								"rounded-full": "",
								"px-2": "",
								"py-0.5": "",
								"text-xs": "",
								"font-medium": "",
								class: normalizeClass(row.record.type === "debit" ? "bg-orange-500/10 text-orange-600 dark:text-orange-400" : "bg-green-500/10 text-green-600 dark:text-green-400")
							}, toDisplayString(row.record.type === "debit" ? unref(t)("settings.pages.flux.audit.typeConsumption") : row.record.type === "credit" ? unref(t)("settings.pages.flux.audit.typeAddition") : unref(t)("settings.pages.flux.audit.typeInitial")), 3)]),
							createBaseVNode("td", _hoisted_34, [createBaseVNode("span", null, toDisplayString(row.record.description), 1), row.record.metadata?.promptTokens != null ? (openBlock(), createElementBlock("span", _hoisted_35, " (" + toDisplayString(row.record.metadata.promptTokens) + "+" + toDisplayString(row.record.metadata.completionTokens) + " tokens) ", 1)) : row.record.description?.startsWith("tts:") && row.record.metadata?.model ? (openBlock(), createElementBlock("span", _hoisted_36, " (" + toDisplayString(row.record.metadata.model) + ") ", 1)) : createCommentVNode("", true)]),
							createBaseVNode("td", _hoisted_37, [createBaseVNode("span", { class: normalizeClass(isPositive(row.record) ? "text-green-600 dark:text-green-400" : "text-orange-600 dark:text-orange-400") }, toDisplayString(displayAmount(row.record)), 3)])
						])) : (openBlock(), createElementBlock("tr", {
							key: 1,
							class: normalizeClass([
								"cursor-pointer",
								"hover:bg-neutral-50",
								"dark:hover:bg-neutral-800/30"
							]),
							border: "b neutral-100 dark:neutral-800/50",
							onClick: ($event) => toggleGroup(row.key)
						}, [
							createBaseVNode("td", _hoisted_39, toDisplayString(formatDate(row.lastTime)), 1),
							createBaseVNode("td", _hoisted_40, [createBaseVNode("span", _hoisted_41, toDisplayString(unref(t)("settings.pages.flux.audit.typeConsumption")), 1)]),
							createBaseVNode("td", _hoisted_42, [createBaseVNode("span", _hoisted_43, [
								createBaseVNode("span", {
									class: normalizeClass(expandedGroups.value.has(row.key) ? "i-solar:alt-arrow-down-line-duotone" : "i-solar:alt-arrow-right-line-duotone"),
									"inline-block": "",
									"size-4": "",
									text: "neutral-400"
								}, null, 2),
								createTextVNode(" " + toDisplayString(row.description) + " ", 1),
								createBaseVNode("span", _hoisted_44, " (" + toDisplayString(row.count) + " " + toDisplayString(unref(t)("settings.pages.flux.audit.ttsRequests")) + ") ", 1)
							])]),
							createBaseVNode("td", _hoisted_45, [createBaseVNode("span", _hoisted_46, " -" + toDisplayString(row.totalAmount), 1)])
						], 8, _hoisted_38)), (openBlock(true), createElementBlock(Fragment, null, renderList(row.type === "group" && expandedGroups.value.has(row.key) ? row.records : [], (child) => {
							return openBlock(), createElementBlock("tr", {
								key: child.id,
								border: "b neutral-100 dark:neutral-800/50 last:none",
								bg: "neutral-50/50 dark:neutral-800/20"
							}, [
								createBaseVNode("td", _hoisted_47, toDisplayString(formatDate(child.createdAt)), 1),
								_cache[6] || (_cache[6] = createBaseVNode("td", {
									"px-4": "",
									"py-2": ""
								}, null, -1)),
								createBaseVNode("td", _hoisted_48, toDisplayString(child.description), 1),
								createBaseVNode("td", _hoisted_49, " -" + toDisplayString(child.amount), 1)
							]);
						}), 128))], 64);
					}), 128))])])])),
					auditRecords.value.length > 0 ? (openBlock(), createElementBlock("div", _hoisted_50, [(openBlock(true), createElementBlock(Fragment, null, renderList(groupedRows.value, (row) => {
						return openBlock(), createElementBlock(Fragment, { key: row.type === "single" ? row.record.id : row.key }, [row.type === "single" ? (openBlock(), createElementBlock("div", _hoisted_51, [
							createBaseVNode("div", _hoisted_52, [createBaseVNode("span", {
								"inline-block": "",
								"rounded-full": "",
								"px-2": "",
								"py-0.5": "",
								"text-xs": "",
								"font-medium": "",
								class: normalizeClass(row.record.type === "debit" ? "bg-orange-500/10 text-orange-600 dark:text-orange-400" : "bg-green-500/10 text-green-600 dark:text-green-400")
							}, toDisplayString(row.record.type === "debit" ? unref(t)("settings.pages.flux.audit.typeConsumption") : row.record.type === "credit" ? unref(t)("settings.pages.flux.audit.typeAddition") : unref(t)("settings.pages.flux.audit.typeInitial")), 3), createBaseVNode("span", {
								"text-sm": "",
								"font-semibold": "",
								"font-mono": "",
								class: normalizeClass(isPositive(row.record) ? "text-green-600 dark:text-green-400" : "text-orange-600 dark:text-orange-400")
							}, toDisplayString(displayAmount(row.record)), 3)]),
							createBaseVNode("div", _hoisted_53, [createTextVNode(toDisplayString(row.record.description) + " ", 1), row.record.metadata?.promptTokens != null ? (openBlock(), createElementBlock("span", _hoisted_54, " (" + toDisplayString(row.record.metadata.promptTokens) + "+" + toDisplayString(row.record.metadata.completionTokens) + " tokens) ", 1)) : row.record.description?.startsWith("tts:") && row.record.metadata?.model ? (openBlock(), createElementBlock("span", _hoisted_55, " (" + toDisplayString(row.record.metadata.model) + ") ", 1)) : createCommentVNode("", true)]),
							createBaseVNode("div", _hoisted_56, toDisplayString(formatDate(row.record.createdAt)), 1)
						])) : (openBlock(), createElementBlock("div", {
							key: 1,
							border: "1 neutral-200 dark:neutral-800",
							flex: "~ col gap-1.5",
							"cursor-pointer": "",
							"rounded-lg": "",
							"px-3": "",
							"py-2.5": "",
							onClick: ($event) => toggleGroup(row.key)
						}, [
							createBaseVNode("div", _hoisted_58, [createBaseVNode("span", _hoisted_59, toDisplayString(unref(t)("settings.pages.flux.audit.typeConsumption")), 1), createBaseVNode("span", _hoisted_60, " -" + toDisplayString(row.totalAmount), 1)]),
							createBaseVNode("div", _hoisted_61, [
								createBaseVNode("span", {
									class: normalizeClass(expandedGroups.value.has(row.key) ? "i-solar:alt-arrow-down-line-duotone" : "i-solar:alt-arrow-right-line-duotone"),
									"inline-block": "",
									"size-4": "",
									text: "neutral-400"
								}, null, 2),
								createTextVNode(" " + toDisplayString(row.description) + " ", 1),
								createBaseVNode("span", _hoisted_62, "(" + toDisplayString(row.count) + " " + toDisplayString(unref(t)("settings.pages.flux.audit.ttsRequests")) + ")", 1)
							]),
							createBaseVNode("div", _hoisted_63, toDisplayString(formatDate(row.lastTime)), 1),
							row.type === "group" && expandedGroups.value.has(row.key) ? (openBlock(), createElementBlock("div", _hoisted_64, [(openBlock(true), createElementBlock(Fragment, null, renderList(row.records, (child) => {
								return openBlock(), createElementBlock("div", {
									key: child.id,
									flex: "~ items-center justify-between",
									text: "xs neutral-400"
								}, [createBaseVNode("span", null, toDisplayString(formatDate(child.createdAt)), 1), createBaseVNode("span", _hoisted_65, "-" + toDisplayString(child.amount), 1)]);
							}), 128))])) : createCommentVNode("", true)
						], 8, _hoisted_57))], 64);
					}), 128))])) : createCommentVNode("", true),
					auditHasMore.value ? (openBlock(), createElementBlock("div", _hoisted_66, [createVNode(unref(button_default), {
						label: unref(t)("settings.pages.flux.audit.loadMore"),
						loading: auditLoading.value,
						onClick: _cache[1] || (_cache[1] = ($event) => fetchAuditHistory(true))
					}, null, 8, ["label", "loading"])])) : createCommentVNode("", true)
				])
			]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/settings/flux.vue
if (typeof route_block_default === "function") route_block_default(flux_vue_vue_type_script_setup_true_lang_default);
var flux_default = /* @__PURE__ */ _plugin_vue_export_helper_default(flux_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-5980a982"]]);
//#endregion
export { flux_default as default };
