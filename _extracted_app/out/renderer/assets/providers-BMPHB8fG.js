import { $ as resolveDynamicComponent, A as defineComponent, B as nextTick, C as createCommentVNode, F as inject, Ft as normalizeStyle, H as onBeforeUnmount, It as toDisplayString, J as provide, N as h, Nt as normalizeClass, O as createVNode, Q as resolveDirective, S as createBlock, St as ref, W as onMounted, X as renderSlot, Y as renderList, b as computed, dt as withDirectives, h as Fragment, it as useSlots, j as getCurrentInstance, jt as unref, ot as watch, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { _ as DropdownMenuTrigger_default, b as DropdownMenuContent_default, v as DropdownMenuPortal_default, x as DropdownMenuRoot_default } from "./widgets-3W1yaz7i.js";
import { n as RouterView, s as useRouter } from "./vue-router-CDAOT5pG.js";
import { T as input_default, s as button_default } from "./src-B9AWYGn3.js";
import { F as refDebounced, s as useBreakpoints, t as breakpointsTailwind } from "./dist-BtQB_GF6.js";
import "./components-BbB614h0.js";
import { z as listProviders } from "./providers-rVYc154M.js";
import { n as useI18n } from "./vue-i18n.runtime-DtFq5F3v.js";
import { t as useProviderCatalogStore } from "./provider-catalog-AMSSyUat.js";
//#region ../../packages/stage-ui/src/components/layouts/splitpanes/pane-area.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = ["enter"];
//#endregion
//#region ../../packages/stage-ui/src/components/layouts/splitpanes/pane-area.vue
var pane_area_default = /* @__PURE__ */ defineComponent({
	__name: "pane-area",
	props: { enterDelay: {} },
	setup(__props) {
		return (_ctx, _cache) => {
			const _directive_motion = resolveDirective("motion");
			return withDirectives((openBlock(), createElementBlock("div", {
				initial: {
					opacity: 0,
					y: 16
				},
				enter: {
					opacity: 1,
					y: 0,
					transition: { delay: __props.enterDelay }
				},
				class: normalizeClass(["h-full w-full of-auto rounded-2xl px-3 py-3 backdrop-blur-lg", "transition-all duration-300 ease-in-out"])
			}, [renderSlot(_ctx.$slots, "default")], 8, _hoisted_1$1)), [[_directive_motion]]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/splitpanes@4.0.4_vue@3.5.32_typescript@5.9.3_/node_modules/splitpanes/dist/splitpanes.es.js
var Pe = {
	__name: "splitpanes",
	props: {
		horizontal: {
			type: Boolean,
			default: !1
		},
		pushOtherPanes: {
			type: Boolean,
			default: !0
		},
		maximizePanes: {
			type: Boolean,
			default: !0
		},
		rtl: {
			type: Boolean,
			default: !1
		},
		firstSplitter: {
			type: Boolean,
			default: !1
		}
	},
	emits: [
		"ready",
		"resize",
		"resized",
		"pane-click",
		"pane-maximize",
		"pane-add",
		"pane-remove",
		"splitter-click",
		"splitter-dblclick"
	],
	setup(D, { emit: h$1 }) {
		const y = h$1, u = D, E = useSlots(), l = ref([]), M = computed(() => l.value.reduce((e, n) => (e[~~n.id] = n) && e, {})), m = computed(() => l.value.length), x = ref(null), S = ref(!1), c = ref({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), f = ref({
			splitter: null,
			timeoutId: null
		}), _ = computed(() => ({
			[`splitpanes splitpanes--${u.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": c.value.dragging
		})), R = () => {
			document.addEventListener("mousemove", r, { passive: !1 }), document.addEventListener("mouseup", P), "ontouchstart" in window && (document.addEventListener("touchmove", r, { passive: !1 }), document.addEventListener("touchend", P));
		}, O = () => {
			document.removeEventListener("mousemove", r, { passive: !1 }), document.removeEventListener("mouseup", P), "ontouchstart" in window && (document.removeEventListener("touchmove", r, { passive: !1 }), document.removeEventListener("touchend", P));
		}, b = (e, n) => {
			const t = e.target.closest(".splitpanes__splitter");
			if (t) {
				const { left: i, top: a } = t.getBoundingClientRect(), { clientX: s, clientY: o } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
				c.value.cursorOffset = u.horizontal ? o - a : s - i;
			}
			R(), c.value.mouseDown = !0, c.value.activeSplitter = n;
		}, r = (e) => {
			c.value.mouseDown && (e.preventDefault(), c.value.dragging = !0, requestAnimationFrame(() => {
				K(I(e)), d("resize", { event: e }, !0);
			}));
		}, P = (e) => {
			c.value.dragging && (window.getSelection().removeAllRanges(), d("resized", { event: e }, !0)), c.value.mouseDown = !1, c.value.activeSplitter = null, setTimeout(() => {
				c.value.dragging = !1, O();
			}, 100);
		}, A = (e, n) => {
			"ontouchstart" in window && (e.preventDefault(), f.value.splitter === n ? (clearTimeout(f.value.timeoutId), f.value.timeoutId = null, U(e, n), f.value.splitter = null) : (f.value.splitter = n, f.value.timeoutId = setTimeout(() => f.value.splitter = null, 500))), c.value.dragging || d("splitter-click", {
				event: e,
				index: n
			}, !0);
		}, U = (e, n) => {
			if (d("splitter-dblclick", {
				event: e,
				index: n
			}, !0), u.maximizePanes) {
				let t = 0;
				l.value = l.value.map((i, a) => (i.size = a === n ? i.max : i.min, a !== n && (t += i.min), i)), l.value[n].size -= t, d("pane-maximize", {
					event: e,
					index: n,
					pane: l.value[n]
				}), d("resized", {
					event: e,
					index: n
				}, !0);
			}
		}, W = (e, n) => {
			d("pane-click", {
				event: e,
				index: M.value[n].index,
				pane: M.value[n]
			});
		}, I = (e) => {
			const n = x.value.getBoundingClientRect(), { clientX: t, clientY: i } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: t - (u.horizontal ? 0 : c.value.cursorOffset) - n.left,
				y: i - (u.horizontal ? c.value.cursorOffset : 0) - n.top
			};
		}, J = (e) => {
			e = e[u.horizontal ? "y" : "x"];
			const n = x.value[u.horizontal ? "clientHeight" : "clientWidth"];
			return u.rtl && !u.horizontal && (e = n - e), e * 100 / n;
		}, K = (e) => {
			const n = c.value.activeSplitter;
			let t = {
				prevPanesSize: $(n),
				nextPanesSize: N(n),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			};
			const i = 0 + (u.pushOtherPanes ? 0 : t.prevPanesSize), a = 100 - (u.pushOtherPanes ? 0 : t.nextPanesSize), s = Math.max(Math.min(J(e), a), i);
			let o = [n, n + 1], v = l.value[o[0]] || null, p = l.value[o[1]] || null;
			const H = v.max < 100 && s >= v.max + t.prevPanesSize, ue = p.max < 100 && s <= 100 - (p.max + N(n + 1));
			if (H || ue) {
				H ? (v.size = v.max, p.size = Math.max(100 - v.max - t.prevPanesSize - t.nextPanesSize, 0)) : (v.size = Math.max(100 - p.max - t.prevPanesSize - N(n + 1), 0), p.size = p.max);
				return;
			}
			if (u.pushOtherPanes) {
				const j = Q(t, s);
				if (!j) return;
				({sums: t, panesToResize: o} = j), v = l.value[o[0]] || null, p = l.value[o[1]] || null;
			}
			v !== null && (v.size = Math.min(Math.max(s - t.prevPanesSize - t.prevReachedMinPanes, v.min), v.max)), p !== null && (p.size = Math.min(Math.max(100 - s - t.nextPanesSize - t.nextReachedMinPanes, p.min), p.max));
		}, Q = (e, n) => {
			const t = c.value.activeSplitter, i = [t, t + 1];
			return n < e.prevPanesSize + l.value[i[0]].min && (i[0] = V(t).index, e.prevReachedMinPanes = 0, i[0] < t && l.value.forEach((a, s) => {
				s > i[0] && s <= t && (a.size = a.min, e.prevReachedMinPanes += a.min);
			}), e.prevPanesSize = $(i[0]), i[0] === void 0) ? (e.prevReachedMinPanes = 0, l.value[0].size = l.value[0].min, l.value.forEach((a, s) => {
				s > 0 && s <= t && (a.size = a.min, e.prevReachedMinPanes += a.min);
			}), l.value[i[1]].size = 100 - e.prevReachedMinPanes - l.value[0].min - e.prevPanesSize - e.nextPanesSize, null) : n > 100 - e.nextPanesSize - l.value[i[1]].min && (i[1] = Z(t).index, e.nextReachedMinPanes = 0, i[1] > t + 1 && l.value.forEach((a, s) => {
				s > t && s < i[1] && (a.size = a.min, e.nextReachedMinPanes += a.min);
			}), e.nextPanesSize = N(i[1] - 1), i[1] === void 0) ? (e.nextReachedMinPanes = 0, l.value.forEach((a, s) => {
				s < m.value - 1 && s >= t + 1 && (a.size = a.min, e.nextReachedMinPanes += a.min);
			}), l.value[i[0]].size = 100 - e.prevPanesSize - N(i[0] - 1), null) : {
				sums: e,
				panesToResize: i
			};
		}, $ = (e) => l.value.reduce((n, t, i) => n + (i < e ? t.size : 0), 0), N = (e) => l.value.reduce((n, t, i) => n + (i > e + 1 ? t.size : 0), 0), V = (e) => [...l.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, Z = (e) => l.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, ee = () => {
			var n;
			const e = Array.from(((n = x.value) == null ? void 0 : n.children) || []);
			for (const t of e) {
				const i = t.classList.contains("splitpanes__pane"), a = t.classList.contains("splitpanes__splitter");
				!i && !a && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, F = (e, n, t = !1) => {
			const i = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), t || (a.onmousedown = (s) => b(s, i), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (s) => b(s, i)), a.onclick = (s) => A(s, i + 1)), a.ondblclick = (s) => U(s, i + 1), n.parentNode.insertBefore(a, n);
		}, ne = (e) => {
			e.onmousedown = void 0, e.onclick = void 0, e.ondblclick = void 0, e.remove();
		}, C = () => {
			var t;
			const e = Array.from(((t = x.value) == null ? void 0 : t.children) || []);
			for (const i of e) i.className.includes("splitpanes__splitter") && ne(i);
			let n = 0;
			for (const i of e) i.className.includes("splitpanes__pane") && (!n && u.firstSplitter ? F(n, i, !0) : n && F(n, i), n++);
		}, ie = ({ uid: e, ...n }) => {
			const t = M.value[e];
			for (const [i, a] of Object.entries(n)) t[i] = a;
		}, te = (e) => {
			var t;
			let n = -1;
			Array.from(((t = x.value) == null ? void 0 : t.children) || []).some((i) => (i.className.includes("splitpanes__pane") && n++, i.isSameNode(e.el))), l.value.splice(n, 0, {
				...e,
				index: n
			}), l.value.forEach((i, a) => i.index = a), S.value && nextTick(() => {
				C(), L({ addedPane: l.value[n] }), d("pane-add", { pane: l.value[n] });
			});
		}, ae = (e) => {
			const n = l.value.findIndex((i) => i.id === e);
			l.value[n].el = null;
			const t = l.value.splice(n, 1)[0];
			l.value.forEach((i, a) => i.index = a), nextTick(() => {
				C(), d("pane-remove", { pane: t }), L({ removedPane: { ...t } });
			});
		}, L = (e = {}) => {
			!e.addedPane && !e.removedPane ? le() : l.value.some((n) => n.givenSize !== null || n.min || n.max < 100) ? oe(e) : se(), S.value && d("resized");
		}, se = () => {
			const e = 100 / m.value;
			let n = 0;
			const t = [], i = [];
			for (const a of l.value) a.size = Math.max(Math.min(e, a.max), a.min), n -= a.size, a.size >= a.max && t.push(a.id), a.size <= a.min && i.push(a.id);
			n > .1 && q(n, t, i);
		}, le = () => {
			let e = 100;
			const n = [], t = [];
			let i = 0;
			for (const s of l.value) e -= s.size, s.givenSize !== null && i++, s.size >= s.max && n.push(s.id), s.size <= s.min && t.push(s.id);
			let a = 100;
			if (e > .1) {
				for (const s of l.value) s.givenSize === null && (s.size = Math.max(Math.min(e / (m.value - i), s.max), s.min)), a -= s.size;
				a > .1 && q(a, n, t);
			}
		}, oe = ({ addedPane: e, removedPane: n } = {}) => {
			let t = 100 / m.value, i = 0;
			const a = [], s = [];
			((e == null ? void 0 : e.givenSize) ?? null) !== null && (t = (100 - e.givenSize) / (m.value - 1));
			for (const o of l.value) i -= o.size, o.size >= o.max && a.push(o.id), o.size <= o.min && s.push(o.id);
			if (!(Math.abs(i) < .1)) {
				for (const o of l.value) (e == null ? void 0 : e.givenSize) !== null && (e == null ? void 0 : e.id) === o.id || (o.size = Math.max(Math.min(t, o.max), o.min)), i -= o.size, o.size >= o.max && a.push(o.id), o.size <= o.min && s.push(o.id);
				i > .1 && q(i, a, s);
			}
		}, q = (e, n, t) => {
			let i;
			e > 0 ? i = e / (m.value - n.length) : i = e / (m.value - t.length), l.value.forEach((a, s) => {
				if (e > 0 && !n.includes(a.id)) {
					const o = Math.max(Math.min(a.size + i, a.max), a.min), v = o - a.size;
					e -= v, a.size = o;
				} else if (!t.includes(a.id)) {
					const o = Math.max(Math.min(a.size + i, a.max), a.min), v = o - a.size;
					e -= v, a.size = o;
				}
			}), Math.abs(e) > .1 && nextTick(() => {
				S.value && console.warn("Splitpanes: Could not resize panes correctly due to their constraints.");
			});
		}, d = (e, n = void 0, t = !1) => {
			const i = (n == null ? void 0 : n.index) ?? c.value.activeSplitter ?? null;
			y(e, {
				...n,
				...i !== null && { index: i },
				...t && i !== null && {
					prevPane: l.value[i - (u.firstSplitter ? 1 : 0)],
					nextPane: l.value[i + (u.firstSplitter ? 0 : 1)]
				},
				panes: l.value.map((a) => ({
					min: a.min,
					max: a.max,
					size: a.size
				}))
			});
		};
		watch(() => u.firstSplitter, () => C()), onMounted(() => {
			ee(), C(), L(), d("ready"), S.value = !0;
		}), onBeforeUnmount(() => S.value = !1);
		const re = () => {
			var e;
			return h("div", {
				ref: x,
				class: _.value
			}, (e = E.default) == null ? void 0 : e.call(E));
		};
		return provide("panes", l), provide("indexedPanes", M), provide("horizontal", computed(() => u.horizontal)), provide("requestUpdate", ie), provide("onPaneAdd", te), provide("onPaneRemove", ae), provide("onPaneClick", W), (e, n) => (openBlock(), createBlock(resolveDynamicComponent(re)));
	}
}, ge = {
	__name: "pane",
	props: {
		size: { type: [Number, String] },
		minSize: {
			type: [Number, String],
			default: 0
		},
		maxSize: {
			type: [Number, String],
			default: 100
		}
	},
	setup(D) {
		var b;
		const h = D, y = inject("requestUpdate"), u = inject("onPaneAdd"), E = inject("horizontal"), l = inject("onPaneRemove"), M = inject("onPaneClick"), m = (b = getCurrentInstance()) == null ? void 0 : b.uid, x = inject("indexedPanes"), S = computed(() => x.value[m]), c = ref(null), f = computed(() => {
			const r = isNaN(h.size) || h.size === void 0 ? 0 : parseFloat(h.size);
			return Math.max(Math.min(r, R.value), _.value);
		}), _ = computed(() => {
			const r = parseFloat(h.minSize);
			return isNaN(r) ? 0 : r;
		}), R = computed(() => {
			const r = parseFloat(h.maxSize);
			return isNaN(r) ? 100 : r;
		}), O = computed(() => {
			var r;
			return `${E.value ? "height" : "width"}: ${(r = S.value) == null ? void 0 : r.size}%`;
		});
		return watch(() => f.value, (r) => y({
			uid: m,
			size: r
		})), watch(() => _.value, (r) => y({
			uid: m,
			min: r
		})), watch(() => R.value, (r) => y({
			uid: m,
			max: r
		})), onMounted(() => {
			u({
				id: m,
				el: c.value,
				min: _.value,
				max: R.value,
				givenSize: h.size === void 0 ? null : f.value,
				size: f.value
			});
		}), onBeforeUnmount(() => l(m)), (r, P) => (openBlock(), createElementBlock("div", {
			ref_key: "paneEl",
			ref: c,
			class: "splitpanes__pane",
			onClick: P[0] || (P[0] = (A) => unref(M)(A, r._.uid)),
			style: normalizeStyle(O.value)
		}, [renderSlot(r.$slots, "default")], 4));
	}
};
//#endregion
//#region ../../packages/stage-pages/src/pages/v2/settings/providers.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	"h-full": "",
	"w-full": "",
	flex: "",
	"flex-col": "",
	"gap-2": ""
};
var _hoisted_2 = {
	relative: "",
	"h-full": "",
	"w-full": "",
	flex: "",
	"flex-col": "",
	"gap-2": ""
};
var _hoisted_3 = {
	relative: "",
	flex: "",
	"flex-1": "",
	"flex-col": "",
	"gap-2": ""
};
var _hoisted_4 = { class: /* @__PURE__ */ normalizeClass(["flex flex-row items-center gap-2"]) };
var _hoisted_5 = { class: "max-h-50dvh flex flex-col gap-1 overflow-y-auto" };
var _hoisted_6 = ["onClick"];
var _hoisted_7 = {
	bg: "hover:neutral-200/80 dark:hover:neutral-700/80",
	transition: "all duration-100 ease-out",
	flex: "",
	"cursor-pointer": "",
	"select-none": "",
	"items-center": "",
	"gap-2": "",
	"rounded-md": "",
	"px-2": "",
	"py-1": "",
	"text-sm": ""
};
var _hoisted_8 = { class: "relative w-4" };
var _hoisted_9 = {
	key: 0,
	class: "text-neutral-500 <lg:px-4",
	flex: "",
	"flex-1": "",
	"flex-col": "",
	"items-center": "",
	"justify-center": "",
	"gap-2": ""
};
var _hoisted_10 = {
	gap: "0.5",
	"h-fit": "",
	"max-h": "[calc(100dvh-12.5rem)]",
	flex: "",
	"flex-col": "",
	"overflow-y-scroll": ""
};
var _hoisted_11 = ["onClick"];
var _hoisted_12 = {
	bg: "hover:neutral-200/80 dark:hover:neutral-700/80",
	transition: "all duration-100 ease-out",
	flex: "",
	"cursor-pointer": "",
	"select-none": "",
	"items-center": "",
	"gap-2": "",
	"rounded-md": "",
	"px-2": "",
	"py-1": "",
	"text-sm": ""
};
var _hoisted_13 = { class: "relative w-4" };
//#endregion
//#region ../../packages/stage-pages/src/pages/v2/settings/providers.vue
var providers_default = /* @__PURE__ */ defineComponent({
	__name: "providers",
	setup(__props) {
		const { t } = useI18n();
		const router = useRouter();
		const providerCatalogStore = useProviderCatalogStore();
		onMounted(() => {
			providerCatalogStore.fetchList();
		});
		const availableProviderSearchQuery = ref("");
		const availableProviderSearchQueryDebounced = refDebounced(availableProviderSearchQuery, 250);
		const availableProviders = computed(() => {
			return listProviders().map((provider) => ({
				...provider,
				nameLocalized: provider.nameLocalize({ t })
			}));
		});
		const availableProvidersFiltered = computed(() => {
			if (!availableProviderSearchQueryDebounced.value) return availableProviders.value;
			return availableProviders.value.filter((provider) => provider.name.toLowerCase().includes(availableProviderSearchQueryDebounced.value.toLowerCase()));
		});
		const isSmallerThan2XL = useBreakpoints(breakpointsTailwind).smaller("2xl");
		const paneDatasourceListSize = computed(() => isSmallerThan2XL.value ? 30 : 20);
		const paneDatasourceEditSize = computed(() => isSmallerThan2XL.value ? 80 : 70);
		function handleAdd(providerId) {
			providerCatalogStore.addProvider(providerId);
		}
		function handleClick(providerId) {
			router.push(`/v2/settings/providers/edit/${providerId}`);
		}
		return (_ctx, _cache) => {
			const _directive_auto_animate = resolveDirective("auto-animate");
			return openBlock(), createElementBlock("div", _hoisted_1, [_cache[3] || (_cache[3] = createBaseVNode("h2", {
				text: "neutral-900 dark:neutral-100",
				"mb-1": "",
				flex: "",
				"justify-between": ""
			}, " Provider Catalog ", -1)), createVNode(unref(Pe), { class: "flex gap-0.8 bg-transparent" }, {
				default: withCtx(() => [createVNode(unref(ge), {
					"min-size": 10,
					size: paneDatasourceListSize.value
				}, {
					default: withCtx(() => [createVNode(unref(pane_area_default), { class: normalizeClass(["flex flex-col gap-2", "bg-neutral-50/90 dark:bg-neutral-900/90"]) }, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_2, [createBaseVNode("div", _hoisted_3, [
							createBaseVNode("div", _hoisted_4, [createVNode(unref(input_default), {
								placeholder: "Search configured...",
								variant: "primary-dimmed"
							}), createVNode(unref(DropdownMenuRoot_default), null, {
								default: withCtx(() => [createVNode(unref(DropdownMenuTrigger_default), {
									"as-child": "",
									"aria-label": "Customize options"
								}, {
									default: withCtx(() => [createVNode(unref(button_default), { size: "sm" }, {
										default: withCtx(() => [..._cache[1] || (_cache[1] = [createBaseVNode("div", { "i-ph:plus-light": "" }, null, -1)])]),
										_: 1
									})]),
									_: 1
								}), createVNode(unref(DropdownMenuPortal_default), null, {
									default: withCtx(() => [createVNode(unref(DropdownMenuContent_default), {
										class: normalizeClass([
											"bg-white",
											"dark:bg-neutral-800/90",
											"shadow-md",
											"dark:shadow-lg",
											"backdrop-blur-md",
											"will-change-[opacity,transform] min-w-[300px] rounded-xl p-2 outline-none",
											"data-[side=bottom]:animate-slideUpAndFade data-[side=left]:animate-slideRightAndFade data-[side=right]:animate-slideLeftAndFade data-[side=top]:animate-slideDownAndFade"
										]),
										"side-offset": 8,
										align: "start"
									}, {
										default: withCtx(() => [createVNode(unref(input_default), {
											modelValue: availableProviderSearchQuery.value,
											"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => availableProviderSearchQuery.value = $event),
											placeholder: "Search supported providers...",
											class: "mb-2",
											variant: "primary-dimmed"
										}, null, 8, ["modelValue"]), createBaseVNode("div", _hoisted_5, [(openBlock(true), createElementBlock(Fragment, null, renderList(availableProvidersFiltered.value, (provider) => {
											return openBlock(), createElementBlock("div", {
												key: provider.id,
												onClick: () => handleAdd(provider.id)
											}, [createBaseVNode("div", _hoisted_7, [createBaseVNode("div", _hoisted_8, [createBaseVNode("div", { class: normalizeClass([provider.iconColor || provider.icon, "absolute left-50% top-50% -translate-x-1/2 -translate-y-1/2"]) }, null, 2)]), createBaseVNode("div", null, toDisplayString(provider?.nameLocalized || provider.name), 1)])], 8, _hoisted_6);
										}), 128))])]),
										_: 1
									})]),
									_: 1
								})]),
								_: 1
							})]),
							Object.keys(unref(providerCatalogStore).configs).length === 0 ? (openBlock(), createElementBlock("div", _hoisted_9, [..._cache[2] || (_cache[2] = [createBaseVNode("div", {
								"i-ph:rectangle-dashed-light": "",
								"text-4xl": ""
							}, null, -1), createBaseVNode("div", {
								flex: "",
								"items-center": "",
								"justify-center": "",
								"gap-2": ""
							}, [createBaseVNode("span", null, "No providers")], -1)])])) : createCommentVNode("", true),
							withDirectives((openBlock(), createElementBlock("div", _hoisted_10, [(openBlock(true), createElementBlock(Fragment, null, renderList(Object.entries(unref(providerCatalogStore).configs), (providerEntry, index) => {
								return openBlock(), createElementBlock("div", {
									key: index,
									onClick: () => handleClick(providerEntry[0])
								}, [createBaseVNode("div", _hoisted_12, [createBaseVNode("div", _hoisted_13, [createBaseVNode("div", { class: normalizeClass([unref(providerCatalogStore).getDefinedProvider(providerEntry[1].definitionId)?.iconColor || unref(providerCatalogStore).getDefinedProvider(providerEntry[1].definitionId)?.icon, "absolute left-50% top-50% -translate-x-1/2 -translate-y-1/2"]) }, null, 2)]), createBaseVNode("div", null, toDisplayString(providerEntry[1].name), 1)])], 8, _hoisted_11);
							}), 128))])), [[_directive_auto_animate]])
						])])]),
						_: 1
					})]),
					_: 1
				}, 8, ["size"]), createVNode(unref(ge), {
					"min-size": 20,
					size: paneDatasourceEditSize.value
				}, {
					default: withCtx(() => [createVNode(unref(pane_area_default), {
						flex: "",
						"flex-col": "",
						"gap-2": ""
					}, {
						default: withCtx(() => [createVNode(unref(RouterView))]),
						_: 1
					})]),
					_: 1
				}, 8, ["size"])]),
				_: 1
			})]);
		};
	}
});
//#endregion
export { providers_default as default };
