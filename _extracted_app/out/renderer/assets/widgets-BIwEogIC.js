const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./extension-ui-DEd_PpTo.js","./host-5rexnH8P.js","./eventa-BjVtX3qO.js","./src-CTs6h4Ci-FQd70Q66.js","./chunk-CZjH_9Fs.js","./non-secure-DQkRdJI-.js","./src-CTs6h4Ci-CM-lgz65.js","./dist-D_dVQJ30.js","./dist-INtvO99j.js","./vue.runtime.esm-bundler-A_UTEEVw.js","./dist-DIYAkTi9.js","./error-BHGmAsij.js","./dist-BtQB_GF6.js","./map-CskqAuTR.js","./_plugin-vue_export-helper-C1bvVpgr.js","./map-dvJKcSr7.css","./weather-CoAAARqT.js","./route-block-C2yNms2O.js","./weather-BQvs09NZ.css","./artistry-BBezd-M3.js","./airi-card-DdZKKh1E.js","./vue-i18n.runtime-DtFq5F3v.js","./providers-rVYc154M.js","./auth-CumuFchV.js","./defu-B7cNNfTI.js","./pinia-BYJWgWmD.js","./src-BZC-xhvt.js","./stream-transcription-DzJt4g_L.js","./dist-CwQ7UTHe.js","./index.browser-BEBO2Ea3.js","./schemas-DfwkrYzY.js","./core-vpIqDMRI.js","./stage-model-lhrpAROA.js","./preload-helper-CAFPKyFO.js","./use-local-storage-manual-reset-4XWWir7T.js","./artistry-D_ZvS45w.js","./background-D1k-jTSd.js","./artistry-B2C0XYzm.css"])))=>i.map(i=>d[i]);
import { $ as resolveDynamicComponent, A as defineComponent, H as onBeforeUnmount, It as toDisplayString, N as h, Nt as normalizeClass, S as createBlock, St as ref, W as onMounted, b as computed, h as Fragment, jt as unref, k as defineAsyncComponent, ot as watch, q as openBlock, w as createElementBlock, x as createBaseVNode, z as mergeProps } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { o as useRoute } from "./vue-router-CDAOT5pG.js";
import { t as __vitePreload } from "./preload-helper-CAFPKyFO.js";
import { a as useElectronEventaInvoke, i as useElectronEventaContext } from "./dist-INtvO99j.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { $ as widgetsRemove, J as widgetsFetch, et as widgetsRemoveEvent, q as widgetsClearEvent, rt as widgetsUpdateEvent, tt as widgetsRenderEvent } from "./eventa-BjVtX3qO.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/widgets.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: /* @__PURE__ */ normalizeClass(["relative h-full w-full"]) };
var _hoisted_2 = ["title", "aria-label"];
var _hoisted_3 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass(["h-full flex items-center justify-center p-6"])
};
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass([
	"max-w-xs flex flex-col items-center gap-3 text-center",
	"rounded-xl bg-neutral-900/40 px-5 py-4 backdrop-blur",
	"text-neutral-200/80"
]) };
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass(["flex flex-col gap-1"]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass(["text-sm font-medium text-neutral-100"]) };
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass(["m-0 text-xs leading-5"]) };
var _hoisted_8 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass(["relative h-full"])
};
var _hoisted_9 = {
	key: 2,
	class: /* @__PURE__ */ normalizeClass(["h-full flex items-center justify-center"])
};
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass(["rounded-xl bg-neutral-900/40 px-4 py-3 text-sm text-neutral-200/80 backdrop-blur"]) };
var widgets_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "widgets",
	setup(__props) {
		const { t } = useI18n();
		const route = useRoute();
		const widgetId = computed(() => {
			const raw = route.query.id;
			if (typeof raw === "string") return raw;
			if (Array.isArray(raw)) return raw[0];
		});
		const widget = ref(null);
		const loading = ref(false);
		const context = useElectronEventaContext();
		const removeWidgetInvoke = useElectronEventaInvoke(widgetsRemove);
		const fetchWidget = useElectronEventaInvoke(widgetsFetch);
		let ttlTimer;
		function clearTtl() {
			if (ttlTimer) {
				clearTimeout(ttlTimer);
				ttlTimer = void 0;
			}
		}
		async function requestRemoval(id) {
			clearTtl();
			try {
				await removeWidgetInvoke({ id });
			} catch (error) {
				console.warn("Failed to remove widget", error);
			}
		}
		function applySnapshot(snapshot) {
			clearTtl();
			widget.value = {
				id: snapshot.id,
				componentName: snapshot.componentName,
				componentProps: snapshot.componentProps ?? {},
				size: snapshot.size ?? "m",
				windowSize: snapshot.windowSize,
				ttlMs: snapshot.ttlMs ?? 0
			};
			if (snapshot.ttlMs && snapshot.ttlMs > 0) ttlTimer = setTimeout(requestRemoval, snapshot.ttlMs, snapshot.id);
		}
		async function requestSnapshot(id) {
			loading.value = true;
			try {
				const snapshot = await fetchWidget({ id });
				if (widgetId.value !== id) return;
				if (snapshot) applySnapshot(snapshot);
				else widget.value = null;
			} catch (error) {
				console.warn("Failed to fetch widget snapshot", error);
			} finally {
				if (widgetId.value === id) loading.value = false;
			}
		}
		watch(widgetId, (id) => {
			clearTtl();
			widget.value = null;
			loading.value = false;
			if (!id) return;
			requestSnapshot(id);
		}, { immediate: true });
		onMounted(() => {
			try {
				context.value.on(widgetsRenderEvent, (evt) => {
					const body = evt?.body;
					if (!body || body.id !== widgetId.value) return;
					applySnapshot(body);
				});
			} catch {}
			try {
				context.value.on(widgetsUpdateEvent, (evt) => {
					const body = evt?.body;
					if (!body || body.id !== widgetId.value) return;
					if (!widget.value) {
						requestSnapshot(body.id);
						return;
					}
					applySnapshot({
						...widget.value,
						componentProps: body.componentProps ?? widget.value.componentProps,
						size: body.size ?? widget.value.size,
						windowSize: body.windowSize ?? widget.value.windowSize,
						ttlMs: body.ttlMs ?? widget.value.ttlMs
					});
				});
			} catch {}
			try {
				context.value.on(widgetsRemoveEvent, (evt) => {
					const body = evt?.body;
					if (!body || body.id !== widgetId.value) return;
					clearTtl();
					widget.value = null;
					loading.value = false;
				});
			} catch {}
			try {
				context.value.on(widgetsClearEvent, () => {
					clearTtl();
					widget.value = null;
					loading.value = false;
				});
			} catch {}
		});
		onBeforeUnmount(() => {
			clearTtl();
		});
		const Registry = {
			"extension-ui": defineAsyncComponent(async () => (await __vitePreload(async () => {
				const { ExtensionUi } = await import("./extension-ui-DEd_PpTo.js");
				return { ExtensionUi };
			}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]), import.meta.url)).ExtensionUi),
			"map": defineAsyncComponent(async () => (await __vitePreload(async () => {
				const { Map } = await import("./map-CskqAuTR.js");
				return { Map };
			}, __vite__mapDeps([13,14,9,4,15]), import.meta.url)).Map),
			"weather": defineAsyncComponent(async () => (await __vitePreload(async () => {
				const { Weather } = await import("./weather-CoAAARqT.js");
				return { Weather };
			}, __vite__mapDeps([16,14,17,9,4,18]), import.meta.url)).Weather),
			"artistry": defineAsyncComponent(async () => (await __vitePreload(async () => {
				const { Artistry } = await import("./artistry-BBezd-M3.js");
				return { Artistry };
			}, __vite__mapDeps([19,14,2,3,4,5,6,7,8,9,10,20,21,22,23,24,25,26,27,28,29,11,30,31,32,33,34,35,36,37]), import.meta.url)).Artistry)
		};
		const GenericWidget = defineComponent({
			name: "GenericWidget",
			props: {
				title: {
					type: String,
					required: true
				},
				modelValue: {
					type: Object,
					default: () => ({})
				}
			},
			setup(props) {
				return () => h("div", { class: "h-full w-full flex flex-col gap-2 rounded-xl bg-[rgba(28,28,28,0.72)] p-3 text-neutral-100 shadow-[0_8px_20px_rgba(0,0,0,0.35)] backdrop-blur-md" }, [h("div", { class: "flex items-center justify-between" }, [h("div", { class: "text-sm font-medium opacity-90" }, props.title)]), h("div", { class: "pointer-events-auto max-h-full min-h-0 flex-1 overflow-auto rounded-md bg-black/10 p-2 text-[11px]" }, [h("pre", { class: "whitespace-pre-wrap break-words opacity-80" }, JSON.stringify(props.modelValue, null, 2))])]);
			}
		});
		function resolveWidgetComponent(name) {
			const key = name?.trim();
			if (!key) return GenericWidget;
			if (Registry[key]) return Registry[key];
			const normalized = key.toLowerCase();
			if (Registry[normalized]) return Registry[normalized];
			return GenericWidget;
		}
		function handleClose() {
			clearTtl();
			window.close();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", _hoisted_1, [createBaseVNode("button", {
				class: normalizeClass(["absolute right-2 top-2 z-10 size-7 rounded-full text-xs text-white transition", "bg-black/40 hover:bg-black/60"]),
				title: unref(t)("tamagotchi.stage.widgets.close"),
				"aria-label": unref(t)("tamagotchi.stage.widgets.close"),
				onClick: handleClose
			}, " ✕ ", 8, _hoisted_2), !widgetId.value ? (openBlock(), createElementBlock("div", _hoisted_3, [createBaseVNode("div", _hoisted_4, [_cache[0] || (_cache[0] = createBaseVNode("div", { class: normalizeClass(["i-solar:widget-4-line-duotone size-8 text-neutral-300/80"]) }, null, -1)), createBaseVNode("div", _hoisted_5, [createBaseVNode("div", _hoisted_6, toDisplayString(unref(t)("tamagotchi.stage.widgets.empty.title")), 1), createBaseVNode("p", _hoisted_7, toDisplayString(unref(t)("tamagotchi.stage.widgets.empty.description")), 1)])])])) : widget.value ? (openBlock(), createElementBlock("div", _hoisted_8, [(openBlock(), createBlock(resolveDynamicComponent(resolveWidgetComponent(widget.value.componentName)), mergeProps({
				id: widget.value.id,
				key: widget.value.id,
				title: widget.value.componentName,
				"model-value": widget.value.componentProps,
				size: widget.value.size
			}, widget.value.componentProps), null, 16, [
				"id",
				"title",
				"model-value",
				"size"
			]))])) : (openBlock(), createElementBlock("div", _hoisted_9, [createBaseVNode("div", _hoisted_10, toDisplayString(loading.value ? unref(t)("tamagotchi.stage.widgets.loading") : unref(t)("tamagotchi.stage.widgets.waiting", { id: widgetId.value })), 1)]))]), _cache[1] || (_cache[1] = createBaseVNode("div", { class: "[-webkit-app-region:drag] pointer-events-none absolute left-1/2 top-2 h-[14px] w-[36px] rounded-[10px] bg-[rgba(125,125,125,0.28)] backdrop-blur-[6px] -translate-x-1/2" }, [createBaseVNode("div", { class: "absolute left-1/2 top-1/2 h-[3px] w-4 rounded-full bg-[rgba(255,255,255,0.85)] -translate-x-1/2 -translate-y-1/2" })], -1))], 64);
		};
	}
});
//#endregion
//#region src/renderer/pages/widgets.vue
if (typeof route_block_default === "function") route_block_default(widgets_vue_vue_type_script_setup_true_lang_default);
var widgets_default = widgets_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { widgets_default as default };
