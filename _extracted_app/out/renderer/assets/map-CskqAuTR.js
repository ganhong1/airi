import { A as defineComponent, Ft as normalizeStyle, It as toDisplayString, Nt as normalizeClass, Y as renderList, b as computed, h as Fragment, q as openBlock, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
//#region src/renderer/widgets/map/components/Map.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	key: 0,
	class: /* @__PURE__ */ normalizeClass([
		"flex",
		"h-full",
		"w-full",
		"items-center",
		"justify-center"
	])
};
var _hoisted_2 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"w-[85%]",
	"gap-4"
]) };
var _hoisted_3 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"grid-cols-3",
	"gap-2"
]) };
var _hoisted_4 = {
	key: 1,
	class: /* @__PURE__ */ normalizeClass([
		"relative",
		"grid",
		"h-full",
		"grid-rows-[auto_minmax(0,1fr)_auto]",
		"gap-3",
		"p-4"
	])
};
var _hoisted_5 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-start",
	"justify-between",
	"gap-4"
]) };
var _hoisted_6 = { class: /* @__PURE__ */ normalizeClass([
	"flex",
	"items-center",
	"gap-2",
	"text-lg",
	"font-semibold"
]) };
var _hoisted_7 = { class: /* @__PURE__ */ normalizeClass(["truncate"]) };
var _hoisted_8 = { class: /* @__PURE__ */ normalizeClass([
	"mt-1",
	"flex",
	"items-center",
	"gap-2",
	"text-xs",
	"text-neutral-300/80"
]) };
var _hoisted_9 = { class: /* @__PURE__ */ normalizeClass([
	"inline-flex",
	"items-center",
	"gap-1",
	"rounded-full",
	"bg-white/10",
	"px-2",
	"py-0.5"
]) };
var _hoisted_10 = { class: /* @__PURE__ */ normalizeClass(["truncate"]) };
var _hoisted_11 = { class: /* @__PURE__ */ normalizeClass(["text-right"]) };
var _hoisted_12 = { class: /* @__PURE__ */ normalizeClass([
	"text-3xl",
	"font-semibold",
	"leading-none"
]) };
var _hoisted_13 = { class: /* @__PURE__ */ normalizeClass([
	"relative",
	"overflow-hidden",
	"rounded-2xl",
	"border",
	"border-white/10",
	"bg-neutral-900/60"
]) };
var _hoisted_14 = {
	class: /* @__PURE__ */ normalizeClass([
		"absolute",
		"inset-0",
		"h-full",
		"w-full"
	]),
	viewBox: "0 0 100 100",
	preserveAspectRatio: "none"
};
var _hoisted_15 = ["d"];
var _hoisted_16 = ["d"];
var _hoisted_17 = ["cx", "cy"];
var _hoisted_18 = { class: /* @__PURE__ */ normalizeClass(["absolute", "inset-0"]) };
var _hoisted_19 = { class: /* @__PURE__ */ normalizeClass([
	"grid",
	"grid-cols-3",
	"gap-2",
	"text-xs"
]) };
var _hoisted_20 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-white/8",
	"px-3",
	"py-2",
	"text-neutral-200",
	"shadow-[inset_0_0_0_1px_rgba(148,163,184,0.15)]"
]) };
var _hoisted_21 = { class: /* @__PURE__ */ normalizeClass([
	"mt-1",
	"truncate",
	"font-semibold"
]) };
var _hoisted_22 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-white/8",
	"px-3",
	"py-2",
	"text-neutral-200",
	"shadow-[inset_0_0_0_1px_rgba(148,163,184,0.15)]"
]) };
var _hoisted_23 = { class: /* @__PURE__ */ normalizeClass([
	"mt-1",
	"truncate",
	"font-semibold"
]) };
var _hoisted_24 = { class: /* @__PURE__ */ normalizeClass([
	"rounded-xl",
	"bg-white/8",
	"px-3",
	"py-2",
	"text-neutral-200",
	"shadow-[inset_0_0_0_1px_rgba(148,163,184,0.15)]"
]) };
var _hoisted_25 = { class: /* @__PURE__ */ normalizeClass([
	"mt-1",
	"truncate",
	"font-semibold"
]) };
//#endregion
//#region src/renderer/widgets/map/components/Map.vue
var Map_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "Map",
	props: {
		propsLoading: {
			type: Boolean,
			default: false
		},
		title: { default: void 0 },
		eta: { default: "--" },
		distance: { default: "--" },
		mode: { default: "Transit" },
		status: { default: "Smooth ride" },
		originLabel: { default: "You" },
		destinationLabel: { default: "Airport" },
		origin: {},
		destination: {},
		route: {},
		stops: {},
		accent: { default: "#38bdf8" }
	},
	setup(__props) {
		const props = __props;
		const fallbackOrigin = {
			x: 22,
			y: 72
		};
		const fallbackDestination = {
			x: 78,
			y: 26
		};
		const fallbackRoute = [
			{
				x: 22,
				y: 72
			},
			{
				x: 32,
				y: 64
			},
			{
				x: 44,
				y: 58
			},
			{
				x: 52,
				y: 50
			},
			{
				x: 60,
				y: 42
			},
			{
				x: 70,
				y: 34
			},
			{
				x: 78,
				y: 26
			}
		];
		const fallbackStops = [
			{
				x: 32,
				y: 64,
				label: "Midtown"
			},
			{
				x: 52,
				y: 50,
				label: "Central"
			},
			{
				x: 70,
				y: 34,
				label: "Skyline"
			}
		];
		function clamp(value) {
			return Math.min(100, Math.max(0, value));
		}
		function clampPoint(point) {
			return {
				x: clamp(point.x),
				y: clamp(point.y),
				label: point.label
			};
		}
		const heading = computed(() => props.title ?? `To ${props.destinationLabel ?? "Airport"}`);
		const resolvedOrigin = computed(() => clampPoint(props.origin ?? fallbackOrigin));
		const resolvedDestination = computed(() => clampPoint(props.destination ?? fallbackDestination));
		const routePoints = computed(() => {
			const points = (props.route?.length ? props.route : fallbackRoute).map(clampPoint);
			if (!points.length) return [resolvedOrigin.value, resolvedDestination.value];
			const first = points[0];
			const last = points.at(-1);
			if (first.x !== resolvedOrigin.value.x || first.y !== resolvedOrigin.value.y) points.unshift(resolvedOrigin.value);
			if (last.x !== resolvedDestination.value.x || last.y !== resolvedDestination.value.y) points.push(resolvedDestination.value);
			return points;
		});
		const stopPoints = computed(() => (props.stops?.length ? props.stops : fallbackStops).map(clampPoint));
		const routePath = computed(() => routePoints.value.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`).join(" "));
		const mapStyle = computed(() => ({ "--map-accent": props.accent }));
		function pointStyle(point) {
			return {
				left: `${point.x}%`,
				top: `${point.y}%`
			};
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				class: normalizeClass([
					"font-sans",
					"relative",
					"h-full",
					"w-full",
					"overflow-hidden",
					"rounded-2xl",
					"bg-neutral-950/65",
					"text-neutral-100",
					"shadow-[0_16px_40px_rgba(15,23,42,0.35)]"
				]),
				style: normalizeStyle(mapStyle.value)
			}, [props.propsLoading ? (openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [
				_cache[0] || (_cache[0] = createBaseVNode("div", { class: normalizeClass([
					"h-4",
					"w-40",
					"rounded-full",
					"bg-white/10",
					"animate-pulse"
				]) }, null, -1)),
				_cache[1] || (_cache[1] = createBaseVNode("div", { class: normalizeClass([
					"h-7",
					"w-28",
					"rounded-full",
					"bg-white/10",
					"animate-pulse"
				]) }, null, -1)),
				_cache[2] || (_cache[2] = createBaseVNode("div", { class: normalizeClass([
					"h-52",
					"w-full",
					"rounded-2xl",
					"bg-white/10",
					"animate-pulse"
				]) }, null, -1)),
				createBaseVNode("div", _hoisted_3, [(openBlock(), createElementBlock(Fragment, null, renderList(3, (index) => {
					return createBaseVNode("div", {
						key: index,
						class: normalizeClass([
							"h-10",
							"rounded-xl",
							"bg-white/10",
							"animate-pulse"
						])
					});
				}), 64))])
			])])) : (openBlock(), createElementBlock("div", _hoisted_4, [
				createBaseVNode("div", _hoisted_5, [createBaseVNode("div", null, [createBaseVNode("div", _hoisted_6, [_cache[3] || (_cache[3] = createBaseVNode("span", { class: normalizeClass([
					"i-lucide-plane-landing",
					"text-base",
					"opacity-80"
				]) }, null, -1)), createBaseVNode("span", _hoisted_7, toDisplayString(heading.value), 1)]), createBaseVNode("div", _hoisted_8, [createBaseVNode("span", _hoisted_9, [_cache[4] || (_cache[4] = createBaseVNode("span", { class: normalizeClass(["i-lucide-route", "text-[0.7rem]"]) }, null, -1)), createBaseVNode("span", null, toDisplayString(props.mode), 1)]), createBaseVNode("span", _hoisted_10, toDisplayString(props.status), 1)])]), createBaseVNode("div", _hoisted_11, [_cache[5] || (_cache[5] = createBaseVNode("div", { class: normalizeClass([
					"text-xs",
					"uppercase",
					"tracking-[0.2em]",
					"text-neutral-400"
				]) }, " ETA ", -1)), createBaseVNode("div", _hoisted_12, toDisplayString(props.eta), 1)])]),
				createBaseVNode("div", _hoisted_13, [
					_cache[8] || (_cache[8] = createBaseVNode("div", { class: "map-surface" }, null, -1)),
					_cache[9] || (_cache[9] = createBaseVNode("div", { class: "map-grid" }, null, -1)),
					_cache[10] || (_cache[10] = createBaseVNode("div", { class: "map-glow" }, null, -1)),
					(openBlock(), createElementBlock("svg", _hoisted_14, [
						createBaseVNode("path", {
							class: "map-route map-route-shadow",
							d: routePath.value
						}, null, 8, _hoisted_15),
						createBaseVNode("path", {
							class: "map-route map-route-core",
							d: routePath.value
						}, null, 8, _hoisted_16),
						createBaseVNode("g", null, [(openBlock(true), createElementBlock(Fragment, null, renderList(stopPoints.value, (stop, index) => {
							return openBlock(), createElementBlock("circle", {
								key: index,
								cx: stop.x,
								cy: stop.y,
								r: "1.3",
								class: "map-stop"
							}, null, 8, _hoisted_17);
						}), 128))])
					])),
					createBaseVNode("div", _hoisted_18, [createBaseVNode("div", {
						class: "map-marker map-marker--origin",
						style: normalizeStyle(pointStyle(resolvedOrigin.value))
					}, [..._cache[6] || (_cache[6] = [createBaseVNode("span", { class: normalizeClass(["i-lucide-user", "text-[0.55rem]"]) }, null, -1)])], 4), createBaseVNode("div", {
						class: "map-marker map-marker--destination",
						style: normalizeStyle(pointStyle(resolvedDestination.value))
					}, [..._cache[7] || (_cache[7] = [createBaseVNode("span", { class: normalizeClass(["i-lucide-plane", "text-[0.55rem]"]) }, null, -1)])], 4)])
				]),
				createBaseVNode("div", _hoisted_19, [
					createBaseVNode("div", _hoisted_20, [_cache[11] || (_cache[11] = createBaseVNode("div", { class: normalizeClass([
						"text-[0.65rem]",
						"uppercase",
						"tracking-widest",
						"text-neutral-400"
					]) }, " Origin ", -1)), createBaseVNode("div", _hoisted_21, toDisplayString(props.originLabel), 1)]),
					createBaseVNode("div", _hoisted_22, [_cache[12] || (_cache[12] = createBaseVNode("div", { class: normalizeClass([
						"text-[0.65rem]",
						"uppercase",
						"tracking-widest",
						"text-neutral-400"
					]) }, " Destination ", -1)), createBaseVNode("div", _hoisted_23, toDisplayString(props.destinationLabel), 1)]),
					createBaseVNode("div", _hoisted_24, [_cache[13] || (_cache[13] = createBaseVNode("div", { class: normalizeClass([
						"text-[0.65rem]",
						"uppercase",
						"tracking-widest",
						"text-neutral-400"
					]) }, " Distance ", -1)), createBaseVNode("div", _hoisted_25, toDisplayString(props.distance), 1)])
				])
			]))], 4);
		};
	}
}), [["__scopeId", "data-v-622737ae"]]);
//#endregion
export { Map_default as Map };
