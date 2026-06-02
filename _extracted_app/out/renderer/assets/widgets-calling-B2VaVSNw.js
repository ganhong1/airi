import { A as defineComponent, C as createCommentVNode, D as createTextVNode, It as toDisplayString, O as createVNode, St as ref, b as computed, bt as reactive, jt as unref, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { C as field_input_default, E as field_combobox_select_default, m as field_text_area_default, s as button_default } from "./src-B9AWYGn3.js";
import { a as useElectronEventaInvoke } from "./dist-INtvO99j.js";
import { $ as widgetsRemove, G as widgetsAdd, K as widgetsClear, Q as widgetsPrepareWindow, Z as widgetsOpenWindow, nt as widgetsUpdate } from "./eventa-BjVtX3qO.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/devtools/widgets-calling.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "space-y-6" };
var _hoisted_2 = { class: "flex flex-col gap-3 md:flex-row md:items-center md:justify-between" };
var _hoisted_3 = { class: "flex flex-wrap gap-2" };
var _hoisted_4 = { class: "flex flex-wrap gap-3" };
var _hoisted_5 = { class: "grid gap-4 md:grid-cols-2" };
var _hoisted_6 = { class: "grid gap-4 md:grid-cols-3" };
var _hoisted_7 = { class: "text-sm space-y-1" };
var _hoisted_8 = {
	key: 0,
	class: "text-primary-200/90"
};
var _hoisted_9 = {
	key: 1,
	class: "text-danger-200/90"
};
var widgets_calling_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "widgets-calling",
	setup(__props) {
		const openWidgets = useElectronEventaInvoke(widgetsOpenWindow);
		const prepareWindow = useElectronEventaInvoke(widgetsPrepareWindow);
		const addWidget = useElectronEventaInvoke(widgetsAdd);
		const updateWidget = useElectronEventaInvoke(widgetsUpdate);
		const removeWidget = useElectronEventaInvoke(widgetsRemove);
		const clearWidgets = useElectronEventaInvoke(widgetsClear);
		const defaultWeatherProps = {
			city: "Tokyo",
			temperature: "15°C",
			condition: "Light rain",
			high: "18°C",
			low: "12°C",
			humidity: "72%",
			wind: "3 m/s",
			precipitation: "40%"
		};
		const defaultMapProps = {
			title: "To Haneda Airport",
			eta: "38 min",
			distance: "27 km",
			mode: "Transit",
			status: "Light traffic",
			originLabel: "You",
			destinationLabel: "HND",
			accent: "#22c55e",
			origin: {
				x: 18,
				y: 70
			},
			destination: {
				x: 82,
				y: 26
			},
			route: [
				{
					x: 18,
					y: 70
				},
				{
					x: 28,
					y: 62
				},
				{
					x: 42,
					y: 58
				},
				{
					x: 54,
					y: 50
				},
				{
					x: 64,
					y: 42
				},
				{
					x: 74,
					y: 34
				},
				{
					x: 82,
					y: 26
				}
			],
			stops: [
				{
					x: 28,
					y: 62,
					label: "Mita"
				},
				{
					x: 54,
					y: 50,
					label: "Shinagawa"
				},
				{
					x: 74,
					y: 34,
					label: "Tenkubashi"
				}
			]
		};
		const form = reactive({
			id: "",
			componentName: "weather",
			sizePreset: "m",
			customCols: "2",
			customRows: "1",
			ttlSeconds: "",
			componentProps: JSON.stringify(defaultWeatherProps, null, 2)
		});
		const busy = ref(false);
		const lastAction = ref("");
		const lastError = ref("");
		const sizePresetOptions = [
			{
				label: "Small (s)",
				value: "s"
			},
			{
				label: "Medium (m)",
				value: "m"
			},
			{
				label: "Large (l)",
				value: "l"
			},
			{
				label: "Custom grid",
				value: "custom"
			}
		];
		const resolvedSize = computed(() => {
			if (form.sizePreset !== "custom") return form.sizePreset;
			const parsedCols = Number.parseInt(form.customCols, 10);
			const parsedRows = Number.parseInt(form.customRows, 10);
			return {
				cols: Number.isFinite(parsedCols) && parsedCols > 0 ? parsedCols : 1,
				rows: Number.isFinite(parsedRows) && parsedRows > 0 ? parsedRows : 1
			};
		});
		function resetFeedback() {
			lastAction.value = "";
			lastError.value = "";
		}
		function parseProps() {
			try {
				return JSON.parse(form.componentProps || "{}");
			} catch (error) {
				throw new Error(`Invalid JSON in component props: ${error.message}`);
			}
		}
		function parseTtl() {
			if (!form.ttlSeconds) return 0;
			const ttl = Number(form.ttlSeconds);
			if (Number.isNaN(ttl) || ttl < 0) throw new Error("TTL must be a positive number of seconds.");
			return Math.floor(ttl * 1e3);
		}
		async function prepareAndOpenWindow(targetId) {
			try {
				const id = await prepareWindow(targetId ? { id: targetId } : {});
				await openWidgets({ id });
				return id;
			} catch (error) {
				console.warn("Failed to prepare widget window", error);
				throw error;
			}
		}
		async function handleAdd() {
			if (!form.componentName.trim()) {
				lastError.value = "Component name is required.";
				return;
			}
			resetFeedback();
			busy.value = true;
			try {
				const componentProps = parseProps();
				const ttlMs = parseTtl();
				const preparedId = await prepareAndOpenWindow(form.id || void 0);
				const resolvedId = await addWidget({
					id: preparedId,
					componentName: form.componentName.trim(),
					componentProps,
					size: resolvedSize.value,
					ttlMs
				}) || preparedId;
				if (!form.id && resolvedId) form.id = resolvedId;
				lastAction.value = `Spawned widget${resolvedId ? ` (${resolvedId})` : ""}.`;
			} catch (error) {
				lastError.value = error.message || "Failed to spawn widget.";
			} finally {
				busy.value = false;
			}
		}
		async function handleUpdate() {
			if (!form.id) {
				lastError.value = "Widget id is required to update.";
				return;
			}
			resetFeedback();
			busy.value = true;
			try {
				const componentProps = parseProps();
				await updateWidget({
					id: form.id,
					componentProps
				});
				lastAction.value = `Updated widget (${form.id}).`;
			} catch (error) {
				lastError.value = error.message || "Failed to update widget.";
			} finally {
				busy.value = false;
			}
		}
		async function handleRemove() {
			if (!form.id) {
				lastError.value = "Widget id is required to remove.";
				return;
			}
			resetFeedback();
			busy.value = true;
			try {
				await removeWidget({ id: form.id });
				lastAction.value = `Removed widget (${form.id}).`;
			} catch (error) {
				lastError.value = error.message || "Failed to remove widget.";
			} finally {
				busy.value = false;
			}
		}
		async function handleClear() {
			resetFeedback();
			busy.value = true;
			try {
				await clearWidgets();
				lastAction.value = "Cleared all widgets.";
			} catch (error) {
				lastError.value = error.message || "Failed to clear widgets.";
			} finally {
				busy.value = false;
			}
		}
		function applyWeatherPreset() {
			form.componentName = "weather";
			form.sizePreset = "m";
			form.customCols = "2";
			form.customRows = "1";
			form.componentProps = JSON.stringify(defaultWeatherProps, null, 2);
			form.ttlSeconds = "";
			resetFeedback();
		}
		function applyMapPreset() {
			form.componentName = "map";
			form.sizePreset = "custom";
			form.customCols = "3";
			form.customRows = "2";
			form.componentProps = JSON.stringify(defaultMapProps, null, 2);
			form.ttlSeconds = "";
			resetFeedback();
		}
		function applyExtensionUiPreset() {
			form.componentName = "extension-ui";
			form.sizePreset = "custom";
			form.customCols = "4";
			form.customRows = "3";
			form.componentProps = JSON.stringify({}, null, 2);
			form.ttlSeconds = "";
			resetFeedback();
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [
				createBaseVNode("div", _hoisted_2, [_cache[10] || (_cache[10] = createBaseVNode("div", null, [createBaseVNode("p", { class: "text-sm text-neutral-500 dark:text-neutral-300" }, " Spawn widgets in the overlay window to validate component-calling integrations. "), createBaseVNode("p", { class: "text-xs text-neutral-400 dark:text-neutral-500" }, " Provide an existing id to mutate a widget or leave blank to spawn a new one. ")], -1)), createBaseVNode("div", _hoisted_3, [
					createVNode(unref(button_default), {
						variant: "secondary",
						disabled: busy.value,
						onClick: applyWeatherPreset
					}, {
						default: withCtx(() => [..._cache[7] || (_cache[7] = [createTextVNode(" Weather Preset ", -1)])]),
						_: 1
					}, 8, ["disabled"]),
					createVNode(unref(button_default), {
						variant: "secondary",
						disabled: busy.value,
						onClick: applyMapPreset
					}, {
						default: withCtx(() => [..._cache[8] || (_cache[8] = [createTextVNode(" Map Preset ", -1)])]),
						_: 1
					}, 8, ["disabled"]),
					createVNode(unref(button_default), {
						variant: "secondary",
						disabled: busy.value,
						onClick: applyExtensionUiPreset
					}, {
						default: withCtx(() => [..._cache[9] || (_cache[9] = [createTextVNode(" Extension UI Preset ", -1)])]),
						_: 1
					}, 8, ["disabled"])
				])]),
				createBaseVNode("div", _hoisted_4, [
					createVNode(unref(button_default), {
						variant: "primary",
						disabled: busy.value,
						onClick: handleAdd
					}, {
						default: withCtx(() => [..._cache[11] || (_cache[11] = [createTextVNode(" Spawn / Replace ", -1)])]),
						_: 1
					}, 8, ["disabled"]),
					createVNode(unref(button_default), {
						variant: "secondary",
						disabled: busy.value,
						onClick: handleUpdate
					}, {
						default: withCtx(() => [..._cache[12] || (_cache[12] = [createTextVNode(" Update Props ", -1)])]),
						_: 1
					}, 8, ["disabled"]),
					createVNode(unref(button_default), {
						variant: "secondary",
						disabled: busy.value,
						onClick: handleRemove
					}, {
						default: withCtx(() => [..._cache[13] || (_cache[13] = [createTextVNode(" Remove Widget ", -1)])]),
						_: 1
					}, 8, ["disabled"]),
					createVNode(unref(button_default), {
						class: "ml-auto",
						variant: "danger",
						disabled: busy.value,
						onClick: handleClear
					}, {
						default: withCtx(() => [..._cache[14] || (_cache[14] = [createTextVNode(" Clear All ", -1)])]),
						_: 1
					}, 8, ["disabled"])
				]),
				createBaseVNode("div", _hoisted_5, [createVNode(unref(field_input_default), {
					modelValue: form.id,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => form.id = $event),
					label: "Widget Id",
					description: "Optional. Fills automatically after spawning.",
					placeholder: "Auto-generated if empty",
					required: false
				}, null, 8, ["modelValue"]), createVNode(unref(field_input_default), {
					modelValue: form.componentName,
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => form.componentName = $event),
					label: "Component Name",
					description: "Matches a component registered in the widgets overlay.",
					placeholder: "e.g. weather"
				}, null, 8, ["modelValue"])]),
				createBaseVNode("div", _hoisted_6, [
					createVNode(unref(field_combobox_select_default), {
						modelValue: form.sizePreset,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => form.sizePreset = $event),
						label: "Size Preset",
						description: "Choose a preset or opt into custom spans.",
						options: sizePresetOptions,
						placeholder: "Select size"
					}, null, 8, ["modelValue"]),
					createVNode(unref(field_input_default), {
						modelValue: form.customCols,
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => form.customCols = $event),
						label: "Custom Columns",
						description: "Used when preset is Custom.",
						type: "number",
						min: "1",
						disabled: form.sizePreset !== "custom"
					}, null, 8, ["modelValue", "disabled"]),
					createVNode(unref(field_input_default), {
						modelValue: form.customRows,
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => form.customRows = $event),
						label: "Custom Rows",
						description: "Used when preset is Custom.",
						type: "number",
						min: "1",
						disabled: form.sizePreset !== "custom"
					}, null, 8, ["modelValue", "disabled"])
				]),
				createVNode(unref(field_input_default), {
					modelValue: form.ttlSeconds,
					"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => form.ttlSeconds = $event),
					label: "TTL (seconds)",
					description: "0 keeps the widget alive until closed manually.",
					type: "number",
					min: "0",
					placeholder: "0",
					required: false
				}, null, 8, ["modelValue"]),
				createVNode(unref(field_text_area_default), {
					modelValue: form.componentProps,
					"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => form.componentProps = $event),
					label: "Component Props (JSON)",
					description: "Provide valid JSON for the widget props.",
					rows: 8
				}, null, 8, ["modelValue"]),
				createBaseVNode("div", _hoisted_7, [lastAction.value ? (openBlock(), createElementBlock("p", _hoisted_8, toDisplayString(lastAction.value), 1)) : createCommentVNode("", true), lastError.value ? (openBlock(), createElementBlock("p", _hoisted_9, toDisplayString(lastError.value), 1)) : createCommentVNode("", true)])
			]);
		};
	}
});
//#endregion
//#region src/renderer/pages/devtools/widgets-calling.vue
if (typeof route_block_default === "function") route_block_default(widgets_calling_vue_vue_type_script_setup_true_lang_default);
var widgets_calling_default = widgets_calling_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { widgets_calling_default as default };
