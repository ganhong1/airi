import { A as defineComponent, C as createCommentVNode, Dt as toRef, Ft as normalizeStyle, Nt as normalizeClass, Q as resolveDirective, X as renderSlot, Y as renderList, b as computed, dt as withDirectives, h as Fragment, jt as unref, kt as toValue, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
import { a as onBeforeRouteLeave, o as useRoute } from "./vue-router-CDAOT5pG.js";
import { c as useBreakpoints, n as breakpointsTailwind } from "./dist-DIYAkTi9.js";
//#region ../../packages/stage-ui/src/components/layouts/ripple-grid/use-grid-ripple.ts
function useGridRipple(options) {
	const { cols, originIndex, sectionItemCounts, delayPerUnit = 80 } = options;
	const sectionLayout = computed(() => {
		const layout = [];
		let currentLinearIndex = 0;
		let currentRow = 0;
		const numCols = toValue(cols);
		const counts = toValue(sectionItemCounts);
		for (const count of counts) {
			const rows = Math.ceil(count / numCols);
			layout.push({
				startLinearIndex: currentLinearIndex,
				startRow: currentRow,
				itemCount: count
			});
			currentLinearIndex += count;
			currentRow += rows;
		}
		return layout;
	});
	const coordinateMap = computed(() => {
		const map = /* @__PURE__ */ new Map();
		const numCols = toValue(cols);
		for (const meta of sectionLayout.value) for (let i = 0; i < meta.itemCount; i++) {
			const linearIndex = meta.startLinearIndex + i;
			const localRow = Math.floor(i / numCols);
			const col = i % numCols;
			const row = meta.startRow + localRow;
			map.set(linearIndex, {
				row,
				col
			});
		}
		return map;
	});
	function getCoordinates(linearIndex) {
		return coordinateMap.value.get(linearIndex) || {
			row: 0,
			col: 0
		};
	}
	const originCoordinates = computed(() => getCoordinates(toValue(originIndex) || 0));
	function getDelay(index) {
		const target = getCoordinates(index);
		const origin = originCoordinates.value;
		return (Math.abs(target.row - origin.row) + Math.abs(target.col - origin.col)) * delayPerUnit;
	}
	return { getDelay };
}
//#endregion
//#region ../../packages/stage-ui/src/components/layouts/ripple-grid/index.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "flex flex-col gap-5" };
var _hoisted_2 = [
	"initial",
	"enter",
	"onClick"
];
//#endregion
//#region ../../packages/stage-ui/src/components/layouts/ripple-grid/index.vue
var ripple_grid_default = /* @__PURE__ */ defineComponent({
	__name: "index",
	props: {
		items: {},
		sections: {},
		getItems: {
			type: Function,
			default: (section) => section.items || []
		},
		getKey: {
			type: Function,
			default: (item) => item.id ?? item.key
		},
		columns: { default: () => ({
			default: 1,
			sm: 2,
			xl: 3
		}) },
		originIndex: { default: 0 },
		animationInitial: { default: () => ({
			opacity: 0,
			y: 10
		}) },
		animationEnter: { default: () => ({
			opacity: 1,
			y: 0
		}) },
		animationDuration: { default: 250 },
		delayPerUnit: { default: 80 }
	},
	emits: ["itemClick"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const breakpoints = useBreakpoints(breakpointsTailwind);
		const COLUMN_ORDER = [
			"2xl",
			"xl",
			"lg",
			"md",
			"sm"
		];
		const isFlat = computed(() => !!props.items && !props.sections);
		const normalizedSections = computed(() => {
			if (isFlat.value && props.items) return [{
				_isVirtual: true,
				items: props.items
			}];
			return props.sections || [];
		});
		const currentCols = computed(() => {
			if (typeof props.columns === "number") return props.columns;
			for (const key of COLUMN_ORDER) if (props.columns[key] && breakpoints.greaterOrEqual(key).value) return props.columns[key];
			return props.columns.default || 1;
		});
		const sectionMeta = computed(() => {
			let globalCounter = 0;
			return normalizedSections.value.map((section) => {
				const items = isFlat.value ? section.items : props.getItems(section);
				const startIndex = globalCounter;
				globalCounter += items.length;
				return {
					items,
					startIndex,
					count: items.length
				};
			});
		});
		const sectionItemCounts = computed(() => sectionMeta.value.map((m) => m.count));
		const { getDelay } = useGridRipple({
			cols: currentCols,
			originIndex: toRef(props, "originIndex"),
			sectionItemCounts,
			delayPerUnit: props.delayPerUnit
		});
		function handleItemClick(item, globalIndex) {
			emit("itemClick", {
				item,
				globalIndex
			});
		}
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return openBlock(), createElementBlock("div", _hoisted_1, [(openBlock(true), createElementBlock(Fragment, null, renderList(normalizedSections.value, (section, sIndex) => {
				return openBlock(), createElementBlock(Fragment, { key: sIndex }, [_ctx.$slots.header && !isFlat.value ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass({ "my-5": sIndex > 0 })
				}, [renderSlot(_ctx.$slots, "header", {
					section,
					index: sIndex
				})], 2)) : createCommentVNode("", true), createBaseVNode("div", {
					class: "grid gap-4 pb-4",
					style: normalizeStyle({ gridTemplateColumns: `repeat(${currentCols.value}, minmax(0, 1fr))` })
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(sectionMeta.value[sIndex].items, (item, iIndex) => {
					return withDirectives((openBlock(), createElementBlock("div", {
						key: props.getKey(item),
						initial: __props.animationInitial,
						enter: {
							...__props.animationEnter,
							transition: {
								duration: __props.animationDuration,
								delay: unref(getDelay)(sectionMeta.value[sIndex].startIndex + iIndex)
							}
						},
						onClick: ($event) => handleItemClick(item, sectionMeta.value[sIndex].startIndex + iIndex)
					}, [renderSlot(_ctx.$slots, "item", {
						item,
						index: sectionMeta.value[sIndex].startIndex + iIndex,
						active: __props.originIndex === sectionMeta.value[sIndex].startIndex + iIndex
					})], 8, _hoisted_2)), [[_directive_motion]]);
				}), 128))], 4)], 64);
			}), 128))]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/composables/use-ripple-grid-state.ts
var useRippleGridStore = defineStore("rippleGrid", {
	state: () => ({ clickedIndices: /* @__PURE__ */ new Map() }),
	actions: {
		setClickedIndex(key, index) {
			this.clickedIndices.set(key, index);
		},
		getClickedIndex(key) {
			return this.clickedIndices.get(key) ?? 0;
		},
		resetClickedIndex(key) {
			this.clickedIndices.delete(key);
		}
	}
});
function useRippleGridState(key) {
	const route = useRoute();
	const store = useRippleGridStore();
	const stateKey = key || route.fullPath;
	const lastClickedIndex = computed(() => store.getClickedIndex(stateKey));
	function setLastClickedIndex(index) {
		store.setClickedIndex(stateKey, index);
	}
	onBeforeRouteLeave((to) => {
		if (!to.path.startsWith(stateKey)) store.resetClickedIndex(stateKey);
	});
	return {
		lastClickedIndex,
		setLastClickedIndex
	};
}
//#endregion
export { ripple_grid_default as n, useRippleGridState as t };
