import { A as defineComponent, Ft as normalizeStyle, It as toDisplayString, Y as renderList, b as computed, h as Fragment, jt as unref, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { E as useWindowSize } from "./dist-BtQB_GF6.js";
import { n as useElectronAllDisplays, o as useElectronMouse } from "./dist-INtvO99j.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
//#region src/renderer/pages/devtools/use-electron-all-displays.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "pointer-events-none absolute left-2.5 top-2.5 text-xs text-neutral-800 font-medium" };
var _hoisted_2 = { class: "pointer-events-none absolute left-2.5 top-7.5 text-[10px] text-neutral-600" };
var _hoisted_3 = { class: "absolute left-3 whitespace-nowrap text-[11px] text-primary-400 font-bold -top-1.25" };
var use_electron_all_displays_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "use-electron-all-displays",
	setup(__props) {
		const allDisplays = useElectronAllDisplays();
		const { x: cursorX, y: cursorY } = useElectronMouse();
		const windowSize = useWindowSize();
		const displayBounds = computed(() => {
			if (!allDisplays.value.length) return {
				minX: 0,
				minY: 0,
				maxX: 0,
				maxY: 0,
				width: 0,
				height: 0
			};
			let minX = Infinity;
			let minY = Infinity;
			let maxX = -Infinity;
			let maxY = -Infinity;
			for (const display of allDisplays.value) {
				minX = Math.min(minX, display.bounds.x);
				minY = Math.min(minY, display.bounds.y);
				maxX = Math.max(maxX, display.bounds.x + display.bounds.width);
				maxY = Math.max(maxY, display.bounds.y + display.bounds.height);
			}
			return {
				minX,
				minY,
				maxX,
				maxY,
				width: maxX - minX,
				height: maxY - minY
			};
		});
		const scale = computed(() => {
			const { width: totalWidth, height: totalHeight } = displayBounds.value;
			if (totalWidth === 0 || totalHeight === 0) return .2;
			const padding = 100;
			const availableWidth = windowSize.width.value - padding;
			const availableHeight = windowSize.height.value - padding;
			const scaleX = availableWidth / totalWidth;
			const scaleY = availableHeight / totalHeight;
			return Math.min(scaleX, scaleY, .3);
		});
		function transformDisplay(display) {
			const { minX, minY } = displayBounds.value;
			return {
				x: (display.bounds.x - minX) * scale.value,
				y: (display.bounds.y - minY) * scale.value,
				width: display.bounds.width * scale.value,
				height: display.bounds.height * scale.value
			};
		}
		const transformedCursor = computed(() => {
			const { minX, minY } = displayBounds.value;
			return {
				x: (cursorX.value - minX) * scale.value,
				y: (cursorY.value - minY) * scale.value
			};
		});
		const containerDimensions = computed(() => {
			const { width, height } = displayBounds.value;
			return {
				width: width * scale.value,
				height: height * scale.value
			};
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", null, [createBaseVNode("div", {
				class: "relative",
				style: normalizeStyle({
					width: `${containerDimensions.value.width}px`,
					height: `${containerDimensions.value.height}px`
				})
			}, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(allDisplays), (display) => {
				return openBlock(), createElementBlock("div", {
					key: display.id,
					class: "absolute box-border border-2 border-neutral-200 bg-neutral-50/50 dark:border-neutral-800 dark:bg-neutral-950/50",
					style: normalizeStyle({
						left: `${transformDisplay(display).x}px`,
						top: `${transformDisplay(display).y}px`,
						width: `${transformDisplay(display).width}px`,
						height: `${transformDisplay(display).height}px`
					})
				}, [
					createBaseVNode("div", {
						class: "absolute bg-neutral-200/50 dark:bg-neutral-800/50",
						style: normalizeStyle({
							left: `${(display.workArea.x - display.bounds.x) * scale.value}px`,
							top: `${(display.workArea.y - display.bounds.y) * scale.value}px`,
							width: `${display.workArea.width * scale.value}px`,
							height: `${display.workArea.height * scale.value}px`
						})
					}, null, 4),
					createBaseVNode("div", _hoisted_1, toDisplayString(display.label), 1),
					createBaseVNode("div", _hoisted_2, toDisplayString(display.bounds.width) + "x" + toDisplayString(display.bounds.height) + " @ " + toDisplayString(display.rotation) + "° ", 1)
				], 4);
			}), 128)), createBaseVNode("div", {
				class: "pointer-events-none absolute h-3 w-3 border-2 border-primary-400 rounded-full bg-primary-400 transition-all duration-150 ease-out -ml-1.5 -mt-1.5",
				style: normalizeStyle({
					left: `${transformedCursor.value.x}px`,
					top: `${transformedCursor.value.y}px`
				})
			}, [createBaseVNode("div", _hoisted_3, toDisplayString(unref(cursorX)) + ", " + toDisplayString(unref(cursorY)), 1)], 4)], 4)]);
		};
	}
});
//#endregion
//#region src/renderer/pages/devtools/use-electron-all-displays.vue
if (typeof route_block_default === "function") route_block_default(use_electron_all_displays_vue_vue_type_script_setup_true_lang_default);
var use_electron_all_displays_default = use_electron_all_displays_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { use_electron_all_displays_default as default };
