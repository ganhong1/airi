import { B as nextTick, F as inject, G as onUnmounted, J as provide, P as hasInjectionContext, St as ref, Tt as shallowRef, W as onMounted, _t as isRef, b as computed, ht as getCurrentScope, j as getCurrentInstance, jt as unref, kt as toValue, ot as watch, st as watchEffect, wt as shallowReadonly, xt as readonly, yt as onScopeDispose } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
//#region ../../node_modules/.pnpm/@vueuse+shared@13.9.0_vue@3.5.32_typescript@5.9.3_/node_modules/@vueuse/shared/index.mjs
function tryOnScopeDispose(fn) {
	if (getCurrentScope()) {
		onScopeDispose(fn);
		return true;
	}
	return false;
}
/* @__NO_SIDE_EFFECTS__ */
function createEventHook() {
	const fns = /* @__PURE__ */ new Set();
	const off = (fn) => {
		fns.delete(fn);
	};
	const clear = () => {
		fns.clear();
	};
	const on = (fn) => {
		fns.add(fn);
		const offFn = () => off(fn);
		tryOnScopeDispose(offFn);
		return { off: offFn };
	};
	const trigger = (...args) => {
		return Promise.all(Array.from(fns).map((fn) => fn(...args)));
	};
	return {
		on,
		off,
		trigger,
		clear
	};
}
var localProvidedStateMap = /* @__PURE__ */ new WeakMap();
var injectLocal = /* @__NO_SIDE_EFFECTS__ */ (...args) => {
	var _a;
	const key = args[0];
	const instance = (_a = getCurrentInstance()) == null ? void 0 : _a.proxy;
	if (instance == null && !hasInjectionContext()) throw new Error("injectLocal must be called in setup");
	if (instance && localProvidedStateMap.has(instance) && key in localProvidedStateMap.get(instance)) return localProvidedStateMap.get(instance)[key];
	return inject(...args);
};
function provideLocal(key, value) {
	var _a;
	const instance = (_a = getCurrentInstance()) == null ? void 0 : _a.proxy;
	if (instance == null) throw new Error("provideLocal must be called in setup");
	if (!localProvidedStateMap.has(instance)) localProvidedStateMap.set(instance, /* @__PURE__ */ Object.create(null));
	const localProvidedState = localProvidedStateMap.get(instance);
	localProvidedState[key] = value;
	return provide(key, value);
}
/* @__NO_SIDE_EFFECTS__ */
function createInjectionState(composable, options) {
	const key = (options == null ? void 0 : options.injectionKey) || Symbol(composable.name || "InjectionState");
	const defaultValue = options == null ? void 0 : options.defaultValue;
	const useProvidingState = (...args) => {
		const state = composable(...args);
		provideLocal(key, state);
		return state;
	};
	const useInjectedState = () => /* @__PURE__ */ injectLocal(key, defaultValue);
	return [useProvidingState, useInjectedState];
}
var isClient = typeof window !== "undefined" && typeof document !== "undefined";
typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;
var notNullish = (val) => val != null;
var toString = Object.prototype.toString;
var isObject = (val) => toString.call(val) === "[object Object]";
var noop$1 = () => {};
function createFilterWrapper(filter, fn) {
	function wrapper(...args) {
		return new Promise((resolve, reject) => {
			Promise.resolve(filter(() => fn.apply(this, args), {
				fn,
				thisArg: this,
				args
			})).then(resolve).catch(reject);
		});
	}
	return wrapper;
}
function debounceFilter(ms, options = {}) {
	let timer;
	let maxTimer;
	let lastRejector = noop$1;
	const _clearTimeout = (timer2) => {
		clearTimeout(timer2);
		lastRejector();
		lastRejector = noop$1;
	};
	let lastInvoker;
	const filter = (invoke) => {
		const duration = toValue(ms);
		const maxDuration = toValue(options.maxWait);
		if (timer) _clearTimeout(timer);
		if (duration <= 0 || maxDuration !== void 0 && maxDuration <= 0) {
			if (maxTimer) {
				_clearTimeout(maxTimer);
				maxTimer = void 0;
			}
			return Promise.resolve(invoke());
		}
		return new Promise((resolve, reject) => {
			lastRejector = options.rejectOnCancel ? reject : resolve;
			lastInvoker = invoke;
			if (maxDuration && !maxTimer) maxTimer = setTimeout(() => {
				if (timer) _clearTimeout(timer);
				maxTimer = void 0;
				resolve(lastInvoker());
			}, maxDuration);
			timer = setTimeout(() => {
				if (maxTimer) _clearTimeout(maxTimer);
				maxTimer = void 0;
				resolve(invoke());
			}, duration);
		});
	};
	return filter;
}
function promiseTimeout(ms, throwOnTimeout = false, reason = "Timeout") {
	return new Promise((resolve, reject) => {
		if (throwOnTimeout) setTimeout(() => reject(reason), ms);
		else setTimeout(resolve, ms);
	});
}
function pxValue(px) {
	return px.endsWith("rem") ? Number.parseFloat(px) * 16 : Number.parseFloat(px);
}
function toArray(value) {
	return Array.isArray(value) ? value : [value];
}
function cacheStringFunction(fn) {
	const cache = /* @__PURE__ */ Object.create(null);
	return (str) => {
		return cache[str] || (cache[str] = fn(str));
	};
}
var hyphenateRE = /\B([A-Z])/g;
cacheStringFunction((str) => str.replace(hyphenateRE, "-$1").toLowerCase());
var camelizeRE = /-(\w)/g;
cacheStringFunction((str) => {
	return str.replace(camelizeRE, (_, c) => c ? c.toUpperCase() : "");
});
function getLifeCycleTarget(target) {
	return target || getCurrentInstance();
}
/* @__NO_SIDE_EFFECTS__ */
function useDebounceFn(fn, ms = 200, options = {}) {
	return createFilterWrapper(debounceFilter(ms, options), fn);
}
function refDebounced(value, ms = 200, options = {}) {
	const debounced = ref(toValue(value));
	const updater = /* @__PURE__ */ useDebounceFn(() => {
		debounced.value = value.value;
	}, ms, options);
	watch(value, () => updater());
	return shallowReadonly(debounced);
}
function tryOnMounted(fn, sync = true, target) {
	if (getLifeCycleTarget(target)) onMounted(fn, target);
	else if (sync) fn();
	else nextTick(fn);
}
function tryOnUnmounted(fn, target) {
	if (getLifeCycleTarget(target)) onUnmounted(fn, target);
}
function useIntervalFn(cb, interval = 1e3, options = {}) {
	const { immediate = true, immediateCallback = false } = options;
	let timer = null;
	const isActive = shallowRef(false);
	function clean() {
		if (timer) {
			clearInterval(timer);
			timer = null;
		}
	}
	function pause() {
		isActive.value = false;
		clean();
	}
	function resume() {
		const intervalValue = toValue(interval);
		if (intervalValue <= 0) return;
		isActive.value = true;
		if (immediateCallback) cb();
		clean();
		if (isActive.value) timer = setInterval(cb, intervalValue);
	}
	if (immediate && isClient) resume();
	if (isRef(interval) || typeof interval === "function") tryOnScopeDispose(watch(interval, () => {
		if (isActive.value && isClient) resume();
	}));
	tryOnScopeDispose(pause);
	return {
		isActive: shallowReadonly(isActive),
		pause,
		resume
	};
}
function useTimeoutFn(cb, interval, options = {}) {
	const { immediate = true, immediateCallback = false } = options;
	const isPending = shallowRef(false);
	let timer;
	function clear() {
		if (timer) {
			clearTimeout(timer);
			timer = void 0;
		}
	}
	function stop() {
		isPending.value = false;
		clear();
	}
	function start(...args) {
		if (immediateCallback) cb();
		clear();
		isPending.value = true;
		timer = setTimeout(() => {
			isPending.value = false;
			timer = void 0;
			cb(...args);
		}, toValue(interval));
	}
	if (immediate) {
		isPending.value = true;
		if (isClient) start();
	}
	tryOnScopeDispose(stop);
	return {
		isPending: shallowReadonly(isPending),
		start,
		stop
	};
}
function useTimeout(interval = 1e3, options = {}) {
	const { controls: exposeControls = false, callback } = options;
	const controls = useTimeoutFn(callback != null ? callback : noop$1, interval, options);
	const ready = computed(() => !controls.isPending.value);
	if (exposeControls) return {
		ready,
		...controls
	};
	else return ready;
}
function watchImmediate(source, cb, options) {
	return watch(source, cb, {
		...options,
		immediate: true
	});
}
//#endregion
//#region ../../node_modules/.pnpm/@vueuse+core@13.9.0_vue@3.5.32_typescript@5.9.3_/node_modules/@vueuse/core/index.mjs
var defaultWindow = isClient ? window : void 0;
isClient && window.document;
isClient && window.navigator;
isClient && window.location;
function unrefElement(elRef) {
	var _a;
	const plain = toValue(elRef);
	return (_a = plain == null ? void 0 : plain.$el) != null ? _a : plain;
}
function useEventListener(...args) {
	const cleanups = [];
	const cleanup = () => {
		cleanups.forEach((fn) => fn());
		cleanups.length = 0;
	};
	const register = (el, event, listener, options) => {
		el.addEventListener(event, listener, options);
		return () => el.removeEventListener(event, listener, options);
	};
	const firstParamTargets = computed(() => {
		const test = toArray(toValue(args[0])).filter((e) => e != null);
		return test.every((e) => typeof e !== "string") ? test : void 0;
	});
	const stopWatch = watchImmediate(() => {
		var _a, _b;
		return [
			(_b = (_a = firstParamTargets.value) == null ? void 0 : _a.map((e) => unrefElement(e))) != null ? _b : [defaultWindow].filter((e) => e != null),
			toArray(toValue(firstParamTargets.value ? args[1] : args[0])),
			toArray(unref(firstParamTargets.value ? args[2] : args[1])),
			toValue(firstParamTargets.value ? args[3] : args[2])
		];
	}, ([raw_targets, raw_events, raw_listeners, raw_options]) => {
		cleanup();
		if (!(raw_targets == null ? void 0 : raw_targets.length) || !(raw_events == null ? void 0 : raw_events.length) || !(raw_listeners == null ? void 0 : raw_listeners.length)) return;
		const optionsClone = isObject(raw_options) ? { ...raw_options } : raw_options;
		cleanups.push(...raw_targets.flatMap((el) => raw_events.flatMap((event) => raw_listeners.map((listener) => register(el, event, listener, optionsClone)))));
	}, { flush: "post" });
	const stop = () => {
		stopWatch();
		cleanup();
	};
	tryOnScopeDispose(cleanup);
	return stop;
}
/* @__NO_SIDE_EFFECTS__ */
function useMounted() {
	const isMounted = shallowRef(false);
	const instance = getCurrentInstance();
	if (instance) onMounted(() => {
		isMounted.value = true;
	}, instance);
	return isMounted;
}
/* @__NO_SIDE_EFFECTS__ */
function useSupported(callback) {
	const isMounted = /* @__PURE__ */ useMounted();
	return computed(() => {
		isMounted.value;
		return Boolean(callback());
	});
}
function useRafFn(fn, options = {}) {
	const { immediate = true, fpsLimit = void 0, window = defaultWindow, once = false } = options;
	const isActive = shallowRef(false);
	const intervalLimit = computed(() => {
		return fpsLimit ? 1e3 / toValue(fpsLimit) : null;
	});
	let previousFrameTimestamp = 0;
	let rafId = null;
	function loop(timestamp) {
		if (!isActive.value || !window) return;
		if (!previousFrameTimestamp) previousFrameTimestamp = timestamp;
		const delta = timestamp - previousFrameTimestamp;
		if (intervalLimit.value && delta < intervalLimit.value) {
			rafId = window.requestAnimationFrame(loop);
			return;
		}
		previousFrameTimestamp = timestamp;
		fn({
			delta,
			timestamp
		});
		if (once) {
			isActive.value = false;
			rafId = null;
			return;
		}
		rafId = window.requestAnimationFrame(loop);
	}
	function resume() {
		if (!isActive.value && window) {
			isActive.value = true;
			previousFrameTimestamp = 0;
			rafId = window.requestAnimationFrame(loop);
		}
	}
	function pause() {
		isActive.value = false;
		if (rafId != null && window) {
			window.cancelAnimationFrame(rafId);
			rafId = null;
		}
	}
	if (immediate) resume();
	tryOnScopeDispose(pause);
	return {
		isActive: readonly(isActive),
		pause,
		resume
	};
}
var ssrWidthSymbol = Symbol("vueuse-ssr-width");
/* @__NO_SIDE_EFFECTS__ */
function useSSRWidth() {
	const ssrWidth = hasInjectionContext() ? /* @__PURE__ */ injectLocal(ssrWidthSymbol, null) : null;
	return typeof ssrWidth === "number" ? ssrWidth : void 0;
}
function useMediaQuery(query, options = {}) {
	const { window = defaultWindow, ssrWidth = /* @__PURE__ */ useSSRWidth() } = options;
	const isSupported = /* @__PURE__ */ useSupported(() => window && "matchMedia" in window && typeof window.matchMedia === "function");
	const ssrSupport = shallowRef(typeof ssrWidth === "number");
	const mediaQuery = shallowRef();
	const matches = shallowRef(false);
	const handler = (event) => {
		matches.value = event.matches;
	};
	watchEffect(() => {
		if (ssrSupport.value) {
			ssrSupport.value = !isSupported.value;
			matches.value = toValue(query).split(",").some((queryString) => {
				const not = queryString.includes("not all");
				const minWidth = queryString.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
				const maxWidth = queryString.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
				let res = Boolean(minWidth || maxWidth);
				if (minWidth && res) res = ssrWidth >= pxValue(minWidth[1]);
				if (maxWidth && res) res = ssrWidth <= pxValue(maxWidth[1]);
				return not ? !res : res;
			});
			return;
		}
		if (!isSupported.value) return;
		mediaQuery.value = window.matchMedia(toValue(query));
		matches.value = mediaQuery.value.matches;
	});
	useEventListener(mediaQuery, "change", handler, { passive: true });
	return computed(() => matches.value);
}
/* @__NO_SIDE_EFFECTS__ */
function useDevicePixelRatio(options = {}) {
	const { window = defaultWindow } = options;
	const pixelRatio = shallowRef(1);
	const query = useMediaQuery(() => `(resolution: ${pixelRatio.value}dppx)`, options);
	let stop = noop$1;
	if (window) stop = watchImmediate(query, () => pixelRatio.value = window.devicePixelRatio);
	return {
		pixelRatio: readonly(pixelRatio),
		stop
	};
}
function useResizeObserver(target, callback, options = {}) {
	const { window = defaultWindow, ...observerOptions } = options;
	let observer;
	const isSupported = /* @__PURE__ */ useSupported(() => window && "ResizeObserver" in window);
	const cleanup = () => {
		if (observer) {
			observer.disconnect();
			observer = void 0;
		}
	};
	const stopWatch = watch(computed(() => {
		const _targets = toValue(target);
		return Array.isArray(_targets) ? _targets.map((el) => unrefElement(el)) : [unrefElement(_targets)];
	}), (els) => {
		cleanup();
		if (isSupported.value && window) {
			observer = new ResizeObserver(callback);
			for (const _el of els) if (_el) observer.observe(_el, observerOptions);
		}
	}, {
		immediate: true,
		flush: "post"
	});
	const stop = () => {
		cleanup();
		stopWatch();
	};
	tryOnScopeDispose(stop);
	return {
		isSupported,
		stop
	};
}
function useElementSize(target, initialSize = {
	width: 0,
	height: 0
}, options = {}) {
	const { window = defaultWindow, box = "content-box" } = options;
	const isSVG = computed(() => {
		var _a, _b;
		return (_b = (_a = unrefElement(target)) == null ? void 0 : _a.namespaceURI) == null ? void 0 : _b.includes("svg");
	});
	const width = shallowRef(initialSize.width);
	const height = shallowRef(initialSize.height);
	const { stop: stop1 } = useResizeObserver(target, ([entry]) => {
		const boxSize = box === "border-box" ? entry.borderBoxSize : box === "content-box" ? entry.contentBoxSize : entry.devicePixelContentBoxSize;
		if (window && isSVG.value) {
			const $elem = unrefElement(target);
			if ($elem) {
				const rect = $elem.getBoundingClientRect();
				width.value = rect.width;
				height.value = rect.height;
			}
		} else if (boxSize) {
			const formatBoxSize = toArray(boxSize);
			width.value = formatBoxSize.reduce((acc, { inlineSize }) => acc + inlineSize, 0);
			height.value = formatBoxSize.reduce((acc, { blockSize }) => acc + blockSize, 0);
		} else {
			width.value = entry.contentRect.width;
			height.value = entry.contentRect.height;
		}
	}, options);
	tryOnMounted(() => {
		const ele = unrefElement(target);
		if (ele) {
			width.value = "offsetWidth" in ele ? ele.offsetWidth : initialSize.width;
			height.value = "offsetHeight" in ele ? ele.offsetHeight : initialSize.height;
		}
	});
	const stop2 = watch(() => unrefElement(target), (ele) => {
		width.value = ele ? initialSize.width : 0;
		height.value = ele ? initialSize.height : 0;
	});
	function stop() {
		stop1();
		stop2();
	}
	return {
		width,
		height,
		stop
	};
}
function useIntersectionObserver(target, callback, options = {}) {
	const { root, rootMargin = "0px", threshold = 0, window = defaultWindow, immediate = true } = options;
	const isSupported = /* @__PURE__ */ useSupported(() => window && "IntersectionObserver" in window);
	const targets = computed(() => {
		return toArray(toValue(target)).map(unrefElement).filter(notNullish);
	});
	let cleanup = noop$1;
	const isActive = shallowRef(immediate);
	const stopWatch = isSupported.value ? watch(() => [
		targets.value,
		unrefElement(root),
		isActive.value
	], ([targets2, root2]) => {
		cleanup();
		if (!isActive.value) return;
		if (!targets2.length) return;
		const observer = new IntersectionObserver(callback, {
			root: unrefElement(root2),
			rootMargin,
			threshold
		});
		targets2.forEach((el) => el && observer.observe(el));
		cleanup = () => {
			observer.disconnect();
			cleanup = noop$1;
		};
	}, {
		immediate,
		flush: "post"
	}) : noop$1;
	const stop = () => {
		cleanup();
		stopWatch();
		isActive.value = false;
	};
	tryOnScopeDispose(stop);
	return {
		isSupported,
		isActive,
		pause() {
			cleanup();
			isActive.value = false;
		},
		resume() {
			isActive.value = true;
		},
		stop
	};
}
/* @__NO_SIDE_EFFECTS__ */
function useFps(options) {
	var _a;
	const fps = shallowRef(0);
	if (typeof performance === "undefined") return fps;
	const every = (_a = options == null ? void 0 : options.every) != null ? _a : 10;
	let last = performance.now();
	let ticks = 0;
	useRafFn(() => {
		ticks += 1;
		if (ticks >= every) {
			const now = performance.now();
			const diff = now - last;
			fps.value = Math.round(1e3 / (diff / ticks));
			last = now;
			ticks = 0;
		}
	});
	return fps;
}
/* @__NO_SIDE_EFFECTS__ */
function useMemory(options = {}) {
	const memory = ref();
	const isSupported = /* @__PURE__ */ useSupported(() => typeof performance !== "undefined" && "memory" in performance);
	if (isSupported.value) {
		const { interval = 1e3 } = options;
		useIntervalFn(() => {
			memory.value = performance.memory;
		}, interval, {
			immediate: options.immediate,
			immediateCallback: options.immediateCallback
		});
	}
	return {
		isSupported,
		memory
	};
}
Number.POSITIVE_INFINITY;
/* @__NO_SIDE_EFFECTS__ */
function useWindowSize(options = {}) {
	const { window = defaultWindow, initialWidth = Number.POSITIVE_INFINITY, initialHeight = Number.POSITIVE_INFINITY, listenOrientation = true, includeScrollbar = true, type = "inner" } = options;
	const width = shallowRef(initialWidth);
	const height = shallowRef(initialHeight);
	const update = () => {
		if (window) if (type === "outer") {
			width.value = window.outerWidth;
			height.value = window.outerHeight;
		} else if (type === "visual" && window.visualViewport) {
			const { width: visualViewportWidth, height: visualViewportHeight, scale } = window.visualViewport;
			width.value = Math.round(visualViewportWidth * scale);
			height.value = Math.round(visualViewportHeight * scale);
		} else if (includeScrollbar) {
			width.value = window.innerWidth;
			height.value = window.innerHeight;
		} else {
			width.value = window.document.documentElement.clientWidth;
			height.value = window.document.documentElement.clientHeight;
		}
	};
	update();
	tryOnMounted(update);
	const listenerOptions = { passive: true };
	useEventListener("resize", update, listenerOptions);
	if (window && type === "visual" && window.visualViewport) useEventListener(window.visualViewport, "resize", update, listenerOptions);
	if (listenOrientation) watch(useMediaQuery("(orientation: portrait)"), () => update());
	return {
		width,
		height
	};
}
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/core/consts.js
/**
* Anime.js - core - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
var isBrowser = typeof window !== "undefined";
/** @typedef {Window & {AnimeJS: Array} & {AnimeJSDevTools: any}|null} AnimeJSWindow

/** @type {AnimeJSWindow} */
var win = isBrowser ? window : null;
/** @type {Document|null} */
var doc = isBrowser ? document : null;
/** @enum {Number} */
var tweenTypes = {
	OBJECT: 0,
	ATTRIBUTE: 1,
	CSS: 2,
	TRANSFORM: 3,
	CSS_VAR: 4
};
/** @enum {Number} */
var valueTypes = {
	NUMBER: 0,
	UNIT: 1,
	COLOR: 2,
	COMPLEX: 3
};
/** @enum {Number} */
var tickModes = {
	NONE: 0,
	AUTO: 1,
	FORCE: 2
};
/** @enum {Number} */
var compositionTypes = {
	replace: 0,
	none: 1,
	blend: 2
};
var isRegisteredTargetSymbol = Symbol();
var isDomSymbol = Symbol();
var isSvgSymbol = Symbol();
var transformsSymbol = Symbol();
var proxyTargetSymbol = Symbol();
var minValue = 1e-11;
var maxValue = 0xe8d4a51000;
var K = 1e3;
var shortTransforms = /* @__PURE__ */ (() => {
	const map = /* @__PURE__ */ new Map();
	map.set("x", "translateX");
	map.set("y", "translateY");
	map.set("z", "translateZ");
	return map;
})();
var validTransforms = [
	"translateX",
	"translateY",
	"translateZ",
	"rotate",
	"rotateX",
	"rotateY",
	"rotateZ",
	"scale",
	"scaleX",
	"scaleY",
	"scaleZ",
	"skew",
	"skewX",
	"skewY",
	"matrix",
	"matrix3d",
	"perspective"
];
var transformsFragmentStrings = /* @__PURE__ */ validTransforms.reduce((a, v) => ({
	...a,
	[v]: v + "("
}), {});
/** @return {void} */
var noop = () => {};
var validRgbHslRgx = /\)\s*[-.\d]/;
var hexTestRgx = /(^#([\da-f]{3}){1,2}$)|(^#([\da-f]{4}){1,2}$)/i;
var rgbExecRgx = /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i;
var rgbaExecRgx = /rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i;
var hslExecRgx = /hsl\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*\)/i;
var hslaExecRgx = /hsla\(\s*(-?\d+|-?\d*.\d+)\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)%\s*,\s*(-?\d+|-?\d*.\d+)\s*\)/i;
var digitWithExponentRgx = /[-+]?\d*\.?\d+(?:e[-+]?\d)?/gi;
var unitsExecRgx = /^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)([a-z]+|%)$/i;
var lowerCaseRgx = /([a-z])([A-Z])/g;
var transformsExecRgx = /(\w+)(\([^)]+\)+)/g;
var relativeValuesExecRgx = /(\*=|\+=|-=)/;
var cssVariableMatchRgx = /var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)/;
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/core/globals.js
/**
* Anime.js - core - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   DefaultsParams,
*   DOMTarget,
* } from '../types/index.js'
*
* @import {
*   Scope,
* } from '../scope/index.js'
*/
/** @type {DefaultsParams} */
var defaults = {
	id: null,
	keyframes: null,
	playbackEase: null,
	playbackRate: 1,
	frameRate: 240,
	loop: 0,
	reversed: false,
	alternate: false,
	autoplay: true,
	persist: false,
	duration: K,
	delay: 0,
	loopDelay: 0,
	ease: "out(2)",
	composition: compositionTypes.replace,
	modifier: (v) => v,
	onBegin: noop,
	onBeforeUpdate: noop,
	onUpdate: noop,
	onLoop: noop,
	onPause: noop,
	onComplete: noop,
	onRender: noop
};
var scope = {
	current: null,
	root: doc
};
var globals = {
	defaults,
	precision: 4,
	timeScale: 1,
	tickThreshold: 200
};
var devTools = isBrowser && win.AnimeJSDevTools;
var globalVersions = {
	version: "4.3.6",
	engine: null
};
if (isBrowser) {
	if (!win.AnimeJS) win.AnimeJS = [];
	win.AnimeJS.push(globalVersions);
}
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/core/helpers.js
/**
* Anime.js - core - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   Target,
*   DOMTarget,
* } from '../types/index.js'
*/
/**
* @param  {String} str
* @return {String}
*/
var toLowerCase = (str) => str.replace(lowerCaseRgx, "$1-$2").toLowerCase();
/**
* Prioritize this method instead of regex when possible
* @param  {String} str
* @param  {String} sub
* @return {Boolean}
*/
var stringStartsWith = (str, sub) => str.indexOf(sub) === 0;
var now = Date.now;
var isArr = Array.isArray;
/**@param {any} a @return {a is Record<String, any>} */
var isObj = (a) => a && a.constructor === Object;
/**@param {any} a @return {a is Number} */
var isNum = (a) => typeof a === "number" && !isNaN(a);
/**@param {any} a @return {a is String} */
var isStr = (a) => typeof a === "string";
/**@param {any} a @return {a is Function} */
var isFnc = (a) => typeof a === "function";
/**@param {any} a @return {a is undefined} */
var isUnd = (a) => typeof a === "undefined";
/**@param {any} a @return {a is null | undefined} */
var isNil = (a) => isUnd(a) || a === null;
/**@param {any} a @return {a is SVGElement} */
var isSvg = (a) => isBrowser && a instanceof SVGElement;
/**@param {any} a @return {Boolean} */
var isHex = (a) => hexTestRgx.test(a);
/**@param {any} a @return {Boolean} */
var isRgb = (a) => stringStartsWith(a, "rgb");
/**@param {any} a @return {Boolean} */
var isHsl = (a) => stringStartsWith(a, "hsl");
/**@param {any} a @return {Boolean} */ var isCol = (a) => isHex(a) || (isRgb(a) || isHsl(a)) && (a[a.length - 1] === ")" || !validRgbHslRgx.test(a));
/**@param {any} a @return {Boolean} */
var isKey = (a) => !globals.defaults.hasOwnProperty(a);
var svgCssReservedProperties = [
	"opacity",
	"rotate",
	"overflow",
	"color"
];
/**
* @param  {Target} el
* @param  {String} propertyName
* @return {Boolean}
*/
var isValidSVGAttribute = (el, propertyName) => {
	if (svgCssReservedProperties.includes(propertyName)) return false;
	if (el.getAttribute(propertyName) || propertyName in el) {
		if (propertyName === "scale") {
			const elParentNode = el.parentNode;
			return elParentNode && elParentNode.tagName === "filter";
		}
		return true;
	}
};
var pow = Math.pow;
var sqrt = Math.sqrt;
var sin = Math.sin;
var cos = Math.cos;
var floor = Math.floor;
var asin = Math.asin;
var PI = Math.PI;
var _round = Math.round;
/**
* Clamps a value between min and max bounds
*
* @param  {Number} v - Value to clamp
* @param  {Number} min - Minimum boundary
* @param  {Number} max - Maximum boundary
* @return {Number}
*/
var clamp = (v, min, max) => v < min ? min : v > max ? max : v;
var powCache = {};
/**
* Rounds a number to specified decimal places
*
* @param  {Number} v - Value to round
* @param  {Number} decimalLength - Number of decimal places
* @return {Number}
*/
var round = (v, decimalLength) => {
	if (decimalLength < 0) return v;
	if (!decimalLength) return _round(v);
	let p = powCache[decimalLength];
	if (!p) p = powCache[decimalLength] = 10 ** decimalLength;
	return _round(v * p) / p;
};
/**
* Linear interpolation between two values
*
* @param  {Number} start - Starting value
* @param  {Number} end - Ending value
* @param  {Number} factor - Interpolation factor in the range [0, 1]
* @return {Number} The interpolated value
*/
var lerp = (start, end, factor) => start + (end - start) * factor;
/**
* Replaces infinity with maximum safe value
*
* @param  {Number} v - Value to check
* @return {Number}
*/
var clampInfinity = (v) => v === Infinity ? maxValue : v === -Infinity ? -maxValue : v;
/**
* Normalizes time value with minimum threshold
*
* @param  {Number} v - Time value to normalize
* @return {Number}
*/
var normalizeTime = (v) => v <= 1e-11 ? minValue : clampInfinity(round(v, 11));
/**
* @template T
* @param    {T[]} a
* @return   {T[]}
*/
var cloneArray = (a) => isArr(a) ? [...a] : a;
/**
* @template T
* @template U
* @param    {T} o1
* @param    {U} o2
* @return   {T & U}
*/
var mergeObjects = (o1, o2) => {
	const merged = { ...o1 };
	for (let p in o2) {
		const o1p = o1[p];
		merged[p] = isUnd(o1p) ? o2[p] : o1p;
	}
	return merged;
};
/**
* @param  {Object} parent
* @param  {Function} callback
* @param  {Boolean} [reverse]
* @param  {String} [prevProp]
* @param  {String} [nextProp]
* @return {void}
*/
var forEachChildren = (parent, callback, reverse, prevProp = "_prev", nextProp = "_next") => {
	let next = parent._head;
	let adjustedNextProp = nextProp;
	if (reverse) {
		next = parent._tail;
		adjustedNextProp = prevProp;
	}
	while (next) {
		const currentNext = next[adjustedNextProp];
		callback(next);
		next = currentNext;
	}
};
/**
* @param  {Object} parent
* @param  {Object} child
* @param  {String} [prevProp]
* @param  {String} [nextProp]
* @return {void}
*/
var removeChild = (parent, child, prevProp = "_prev", nextProp = "_next") => {
	const prev = child[prevProp];
	const next = child[nextProp];
	prev ? prev[nextProp] = next : parent._head = next;
	next ? next[prevProp] = prev : parent._tail = prev;
	child[prevProp] = null;
	child[nextProp] = null;
};
/**
* @param  {Object} parent
* @param  {Object} child
* @param  {Function} [sortMethod]
* @param  {String} prevProp
* @param  {String} nextProp
* @return {void}
*/
var addChild = (parent, child, sortMethod, prevProp = "_prev", nextProp = "_next") => {
	let prev = parent._tail;
	while (prev && sortMethod && sortMethod(prev, child)) prev = prev[prevProp];
	const next = prev ? prev[nextProp] : parent._head;
	prev ? prev[nextProp] = child : parent._head = child;
	next ? next[prevProp] = child : parent._tail = child;
	child[prevProp] = prev;
	child[nextProp] = next;
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/core/transforms.js
/**
* Anime.js - core - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   DOMTarget,
* } from '../types/index.js'
*/
/**
* @param  {DOMTarget} target
* @param  {String} propName
* @param  {Object} animationInlineStyles
* @return {String}
*/
var parseInlineTransforms = (target, propName, animationInlineStyles) => {
	const inlineTransforms = target.style.transform;
	let inlinedStylesPropertyValue;
	if (inlineTransforms) {
		const cachedTransforms = target[transformsSymbol];
		let t;
		while (t = transformsExecRgx.exec(inlineTransforms)) {
			const inlinePropertyName = t[1];
			const inlinePropertyValue = t[2].slice(1, -1);
			cachedTransforms[inlinePropertyName] = inlinePropertyValue;
			if (inlinePropertyName === propName) {
				inlinedStylesPropertyValue = inlinePropertyValue;
				if (animationInlineStyles) animationInlineStyles[propName] = inlinePropertyValue;
			}
		}
	}
	return inlineTransforms && !isUnd(inlinedStylesPropertyValue) ? inlinedStylesPropertyValue : stringStartsWith(propName, "scale") ? "1" : stringStartsWith(propName, "rotate") || stringStartsWith(propName, "skew") ? "0deg" : "0px";
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/core/colors.js
/**
* Anime.js - core - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   ColorArray,
* } from '../types/index.js'
*/
/**
* RGB / RGBA Color value string -> RGBA values array
* @param  {String} rgbValue
* @return {ColorArray}
*/
var rgbToRgba = (rgbValue) => {
	const rgba = rgbExecRgx.exec(rgbValue) || rgbaExecRgx.exec(rgbValue);
	const a = !isUnd(rgba[4]) ? +rgba[4] : 1;
	return [
		+rgba[1],
		+rgba[2],
		+rgba[3],
		a
	];
};
/**
* HEX3 / HEX3A / HEX6 / HEX6A Color value string -> RGBA values array
* @param  {String} hexValue
* @return {ColorArray}
*/
var hexToRgba = (hexValue) => {
	const hexLength = hexValue.length;
	const isShort = hexLength === 4 || hexLength === 5;
	return [
		+("0x" + hexValue[1] + hexValue[isShort ? 1 : 2]),
		+("0x" + hexValue[isShort ? 2 : 3] + hexValue[isShort ? 2 : 4]),
		+("0x" + hexValue[isShort ? 3 : 5] + hexValue[isShort ? 3 : 6]),
		hexLength === 5 || hexLength === 9 ? +(+("0x" + hexValue[isShort ? 4 : 7] + hexValue[isShort ? 4 : 8]) / 255).toFixed(3) : 1
	];
};
/**
* @param  {Number} p
* @param  {Number} q
* @param  {Number} t
* @return {Number}
*/
var hue2rgb = (p, q, t) => {
	if (t < 0) t += 1;
	if (t > 1) t -= 1;
	return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
};
/**
* HSL / HSLA Color value string -> RGBA values array
* @param  {String} hslValue
* @return {ColorArray}
*/
var hslToRgba = (hslValue) => {
	const hsla = hslExecRgx.exec(hslValue) || hslaExecRgx.exec(hslValue);
	const h = +hsla[1] / 360;
	const s = +hsla[2] / 100;
	const l = +hsla[3] / 100;
	const a = !isUnd(hsla[4]) ? +hsla[4] : 1;
	let r, g, b;
	if (s === 0) r = g = b = l;
	else {
		const q = l < .5 ? l * (1 + s) : l + s - l * s;
		const p = 2 * l - q;
		r = round(hue2rgb(p, q, h + 1 / 3) * 255, 0);
		g = round(hue2rgb(p, q, h) * 255, 0);
		b = round(hue2rgb(p, q, h - 1 / 3) * 255, 0);
	}
	return [
		r,
		g,
		b,
		a
	];
};
/**
* All in one color converter that converts a color string value into an array of RGBA values
* @param  {String} colorString
* @return {ColorArray}
*/
var convertColorStringValuesToRgbaArray = (colorString) => {
	return isRgb(colorString) ? rgbToRgba(colorString) : isHex(colorString) ? hexToRgba(colorString) : isHsl(colorString) ? hslToRgba(colorString) : [
		0,
		0,
		0,
		1
	];
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/core/values.js
/**
* Anime.js - core - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   Target,
*   DOMTarget,
*   Tween,
*   TweenPropValue,
*   TweenDecomposedValue,
* } from '../types/index.js'
*/
/**
* @template T, D
* @param {T|undefined} targetValue
* @param {D} defaultValue
* @return {T|D}
*/
var setValue = (targetValue, defaultValue) => {
	return isUnd(targetValue) ? defaultValue : targetValue;
};
/**
* @param  {TweenPropValue} value
* @param  {Target} target
* @param  {Number} index
* @param  {Number} total
* @param  {Object} [store]
* @return {any}
*/
var getFunctionValue = (value, target, index, total, store) => {
	let func;
	if (isFnc(value)) func = () => {
		const computed = value(target, index, total);
		return !isNaN(+computed) ? +computed : computed || 0;
	};
	else if (isStr(value) && stringStartsWith(value, "var(")) func = () => {
		const match = value.match(cssVariableMatchRgx);
		const cssVarName = match[1];
		const fallbackValue = match[2];
		let computed = getComputedStyle(target)?.getPropertyValue(cssVarName);
		if ((!computed || computed.trim() === "") && fallbackValue) computed = fallbackValue.trim();
		return computed || 0;
	};
	else return value;
	if (store) store.func = func;
	return func();
};
/**
* @param  {Target} target
* @param  {String} prop
* @return {tweenTypes}
*/
var getTweenType = (target, prop) => {
	return !target[isDomSymbol] ? tweenTypes.OBJECT : target[isSvgSymbol] && isValidSVGAttribute(target, prop) ? tweenTypes.ATTRIBUTE : validTransforms.includes(prop) || shortTransforms.get(prop) ? tweenTypes.TRANSFORM : stringStartsWith(prop, "--") ? tweenTypes.CSS_VAR : prop in target.style ? tweenTypes.CSS : prop in target ? tweenTypes.OBJECT : tweenTypes.ATTRIBUTE;
};
/**
* @param  {DOMTarget} target
* @param  {String} propName
* @param  {Object} animationInlineStyles
* @return {String}
*/
var getCSSValue = (target, propName, animationInlineStyles) => {
	const inlineStyles = target.style[propName];
	if (inlineStyles && animationInlineStyles) animationInlineStyles[propName] = inlineStyles;
	const value = inlineStyles || getComputedStyle(target[proxyTargetSymbol] || target).getPropertyValue(propName);
	return value === "auto" ? "0" : value;
};
/**
* @param {Target} target
* @param {String} propName
* @param {tweenTypes} [tweenType]
* @param {Object|void} [animationInlineStyles]
* @return {String|Number}
*/
var getOriginalAnimatableValue = (target, propName, tweenType, animationInlineStyles) => {
	const type = !isUnd(tweenType) ? tweenType : getTweenType(target, propName);
	return type === tweenTypes.OBJECT ? target[propName] || 0 : type === tweenTypes.ATTRIBUTE ? target.getAttribute(propName) : type === tweenTypes.TRANSFORM ? parseInlineTransforms(target, propName, animationInlineStyles) : type === tweenTypes.CSS_VAR ? getCSSValue(target, propName, animationInlineStyles).trimStart() : getCSSValue(target, propName, animationInlineStyles);
};
/**
* @param  {Number} x
* @param  {Number} y
* @param  {String} operator
* @return {Number}
*/
var getRelativeValue = (x, y, operator) => {
	return operator === "-" ? x - y : operator === "+" ? x + y : x * y;
};
/** @return {TweenDecomposedValue} */
var createDecomposedValueTargetObject = () => {
	return {
		t: valueTypes.NUMBER,
		n: 0,
		u: null,
		o: null,
		d: null,
		s: null
	};
};
/**
* @param  {String|Number} rawValue
* @param  {TweenDecomposedValue} targetObject
* @return {TweenDecomposedValue}
*/
var decomposeRawValue = (rawValue, targetObject) => {
	/** @type {valueTypes} */
	targetObject.t = valueTypes.NUMBER;
	targetObject.n = 0;
	targetObject.u = null;
	targetObject.o = null;
	targetObject.d = null;
	targetObject.s = null;
	if (!rawValue) return targetObject;
	const num = +rawValue;
	if (!isNaN(num)) {
		targetObject.n = num;
		return targetObject;
	} else {
		let str = rawValue;
		if (str[1] === "=") {
			targetObject.o = str[0];
			str = str.slice(2);
		}
		const unitMatch = str.includes(" ") ? false : unitsExecRgx.exec(str);
		if (unitMatch) {
			targetObject.t = valueTypes.UNIT;
			targetObject.n = +unitMatch[1];
			targetObject.u = unitMatch[2];
			return targetObject;
		} else if (targetObject.o) {
			targetObject.n = +str;
			return targetObject;
		} else if (isCol(str)) {
			targetObject.t = valueTypes.COLOR;
			targetObject.d = convertColorStringValuesToRgbaArray(str);
			return targetObject;
		} else {
			const matchedNumbers = str.match(digitWithExponentRgx);
			targetObject.t = valueTypes.COMPLEX;
			targetObject.d = matchedNumbers ? matchedNumbers.map(Number) : [];
			targetObject.s = str.split(digitWithExponentRgx) || [];
			return targetObject;
		}
	}
};
/**
* @param  {Tween} tween
* @param  {TweenDecomposedValue} targetObject
* @return {TweenDecomposedValue}
*/
var decomposeTweenValue = (tween, targetObject) => {
	targetObject.t = tween._valueType;
	targetObject.n = tween._toNumber;
	targetObject.u = tween._unit;
	targetObject.o = null;
	targetObject.d = cloneArray(tween._toNumbers);
	targetObject.s = cloneArray(tween._strings);
	return targetObject;
};
var decomposedOriginalValue = createDecomposedValueTargetObject();
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/core/render.js
/**
* Anime.js - core - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
*   @import {
*   Tickable,
*   Renderable,
*   CallbackArgument,
*   Tween,
*   DOMTarget,
* } from '../types/index.js'
*/
/**
* @import {
*   JSAnimation,
* } from '../animation/animation.js'
*/
/**
* @import {
*   Timeline,
* } from '../timeline/timeline.js'
*/
/**
* @param  {Tickable} tickable
* @param  {Number} time
* @param  {Number} muteCallbacks
* @param  {Number} internalRender
* @param  {tickModes} tickMode
* @return {Number}
*/
var render = (tickable, time, muteCallbacks, internalRender, tickMode) => {
	const parent = tickable.parent;
	const duration = tickable.duration;
	const completed = tickable.completed;
	const iterationDuration = tickable.iterationDuration;
	const iterationCount = tickable.iterationCount;
	const _currentIteration = tickable._currentIteration;
	const _loopDelay = tickable._loopDelay;
	const _reversed = tickable._reversed;
	const _alternate = tickable._alternate;
	const _hasChildren = tickable._hasChildren;
	const tickableDelay = tickable._delay;
	const tickablePrevAbsoluteTime = tickable._currentTime;
	const tickableEndTime = tickableDelay + iterationDuration;
	const tickableAbsoluteTime = time - tickableDelay;
	const tickablePrevTime = clamp(tickablePrevAbsoluteTime, -tickableDelay, duration);
	const tickableCurrentTime = clamp(tickableAbsoluteTime, -tickableDelay, duration);
	const deltaTime = tickableAbsoluteTime - tickablePrevAbsoluteTime;
	const isCurrentTimeAboveZero = tickableCurrentTime > 0;
	const isCurrentTimeEqualOrAboveDuration = tickableCurrentTime >= duration;
	const isSetter = duration <= minValue;
	const forcedTick = tickMode === tickModes.FORCE;
	let isOdd = 0;
	let iterationElapsedTime = tickableAbsoluteTime;
	let hasRendered = 0;
	if (iterationCount > 1) {
		tickable._currentIteration = clamp(~~(tickableCurrentTime / (iterationDuration + (isCurrentTimeEqualOrAboveDuration ? 0 : _loopDelay))), 0, iterationCount);
		if (isCurrentTimeEqualOrAboveDuration) tickable._currentIteration--;
		isOdd = tickable._currentIteration % 2;
		iterationElapsedTime = tickableCurrentTime % (iterationDuration + _loopDelay) || 0;
	}
	const isReversed = _reversed ^ (_alternate && isOdd);
	const _ease = tickable._ease;
	let iterationTime = isCurrentTimeEqualOrAboveDuration ? isReversed ? 0 : duration : isReversed ? iterationDuration - iterationElapsedTime : iterationElapsedTime;
	if (_ease) iterationTime = iterationDuration * _ease(iterationTime / iterationDuration) || 0;
	const isRunningBackwards = (parent ? parent.backwards : tickableAbsoluteTime < tickablePrevAbsoluteTime) ? !isReversed : !!isReversed;
	tickable._currentTime = tickableAbsoluteTime;
	tickable._iterationTime = iterationTime;
	tickable.backwards = isRunningBackwards;
	if (isCurrentTimeAboveZero && !tickable.began) {
		tickable.began = true;
		if (!muteCallbacks && !(parent && (isRunningBackwards || !parent.began))) tickable.onBegin(tickable);
	} else if (tickableAbsoluteTime <= 0) tickable.began = false;
	if (!muteCallbacks && !_hasChildren && isCurrentTimeAboveZero && tickable._currentIteration !== _currentIteration) tickable.onLoop(tickable);
	if (forcedTick || tickMode === tickModes.AUTO && (time >= tickableDelay && time <= tickableEndTime || time <= tickableDelay && tickablePrevTime > tickableDelay || time >= tickableEndTime && tickablePrevTime !== duration) || iterationTime >= tickableEndTime && tickablePrevTime !== duration || iterationTime <= tickableDelay && tickablePrevTime > 0 || time <= tickablePrevTime && tickablePrevTime === duration && completed || isCurrentTimeEqualOrAboveDuration && !completed && isSetter) {
		if (isCurrentTimeAboveZero) {
			tickable.computeDeltaTime(tickablePrevTime);
			if (!muteCallbacks) tickable.onBeforeUpdate(tickable);
		}
		if (!_hasChildren) {
			const forcedRender = forcedTick || (isRunningBackwards ? deltaTime * -1 : deltaTime) >= globals.tickThreshold;
			const absoluteTime = tickable._offset + (parent ? parent._offset : 0) + tickableDelay + iterationTime;
			let tween = tickable._head;
			let tweenTarget;
			let tweenStyle;
			let tweenTargetTransforms;
			let tweenTargetTransformsProperties;
			let tweenTransformsNeedUpdate = 0;
			while (tween) {
				const tweenComposition = tween._composition;
				const tweenCurrentTime = tween._currentTime;
				const tweenChangeDuration = tween._changeDuration;
				const tweenAbsEndTime = tween._absoluteStartTime + tween._changeDuration;
				const tweenNextRep = tween._nextRep;
				const tweenPrevRep = tween._prevRep;
				const tweenHasComposition = tweenComposition !== compositionTypes.none;
				if ((forcedRender || (tweenCurrentTime !== tweenChangeDuration || absoluteTime <= tweenAbsEndTime + (tweenNextRep ? tweenNextRep._delay : 0)) && (tweenCurrentTime !== 0 || absoluteTime >= tween._absoluteStartTime)) && (!tweenHasComposition || !tween._isOverridden && (!tween._isOverlapped || absoluteTime <= tweenAbsEndTime) && (!tweenNextRep || tweenNextRep._isOverridden || absoluteTime <= tweenNextRep._absoluteStartTime) && (!tweenPrevRep || tweenPrevRep._isOverridden || absoluteTime >= tweenPrevRep._absoluteStartTime + tweenPrevRep._changeDuration + tween._delay))) {
					const tweenNewTime = tween._currentTime = clamp(iterationTime - tween._startTime, 0, tweenChangeDuration);
					const tweenProgress = tween._ease(tweenNewTime / tween._updateDuration);
					const tweenModifier = tween._modifier;
					const tweenValueType = tween._valueType;
					const tweenType = tween._tweenType;
					const tweenIsObject = tweenType === tweenTypes.OBJECT;
					const tweenIsNumber = tweenValueType === valueTypes.NUMBER;
					const tweenPrecision = tweenIsNumber && tweenIsObject || tweenProgress === 0 || tweenProgress === 1 ? -1 : globals.precision;
					/** @type {String|Number} */
					let value;
					/** @type {Number} */
					let number;
					if (tweenIsNumber) value = number = tweenModifier(round(lerp(tween._fromNumber, tween._toNumber, tweenProgress), tweenPrecision));
					else if (tweenValueType === valueTypes.UNIT) {
						number = tweenModifier(round(lerp(tween._fromNumber, tween._toNumber, tweenProgress), tweenPrecision));
						value = `${number}${tween._unit}`;
					} else if (tweenValueType === valueTypes.COLOR) {
						const fn = tween._fromNumbers;
						const tn = tween._toNumbers;
						const r = round(clamp(tweenModifier(lerp(fn[0], tn[0], tweenProgress)), 0, 255), 0);
						const g = round(clamp(tweenModifier(lerp(fn[1], tn[1], tweenProgress)), 0, 255), 0);
						const b = round(clamp(tweenModifier(lerp(fn[2], tn[2], tweenProgress)), 0, 255), 0);
						const a = clamp(tweenModifier(round(lerp(fn[3], tn[3], tweenProgress), tweenPrecision)), 0, 1);
						value = `rgba(${r},${g},${b},${a})`;
						if (tweenHasComposition) {
							const ns = tween._numbers;
							ns[0] = r;
							ns[1] = g;
							ns[2] = b;
							ns[3] = a;
						}
					} else if (tweenValueType === valueTypes.COMPLEX) {
						value = tween._strings[0];
						for (let j = 0, l = tween._toNumbers.length; j < l; j++) {
							const n = tweenModifier(round(lerp(tween._fromNumbers[j], tween._toNumbers[j], tweenProgress), tweenPrecision));
							const s = tween._strings[j + 1];
							value += `${s ? n + s : n}`;
							if (tweenHasComposition) tween._numbers[j] = n;
						}
					}
					if (tweenHasComposition) tween._number = number;
					if (!internalRender && tweenComposition !== compositionTypes.blend) {
						const tweenProperty = tween.property;
						tweenTarget = tween.target;
						if (tweenIsObject) tweenTarget[tweenProperty] = value;
						else if (tweenType === tweenTypes.ATTRIBUTE)
 /** @type {DOMTarget} */ tweenTarget.setAttribute(tweenProperty, value);
						else {
							tweenStyle = tweenTarget.style;
							if (tweenType === tweenTypes.TRANSFORM) {
								if (tweenTarget !== tweenTargetTransforms) {
									tweenTargetTransforms = tweenTarget;
									tweenTargetTransformsProperties = tweenTarget[transformsSymbol];
								}
								tweenTargetTransformsProperties[tweenProperty] = value;
								tweenTransformsNeedUpdate = 1;
							} else if (tweenType === tweenTypes.CSS) tweenStyle[tweenProperty] = value;
							else if (tweenType === tweenTypes.CSS_VAR) tweenStyle.setProperty(tweenProperty, value);
						}
						if (isCurrentTimeAboveZero) hasRendered = 1;
					} else tween._value = value;
				}
				if (tweenTransformsNeedUpdate && tween._renderTransforms) {
					let str = "";
					for (let key in tweenTargetTransformsProperties) str += `${transformsFragmentStrings[key]}${tweenTargetTransformsProperties[key]}) `;
					tweenStyle.transform = str;
					tweenTransformsNeedUpdate = 0;
				}
				tween = tween._next;
			}
			if (!muteCallbacks && hasRendered)
 /** @type {JSAnimation} */ tickable.onRender(tickable);
		}
		if (!muteCallbacks && isCurrentTimeAboveZero) tickable.onUpdate(tickable);
	}
	if (parent && isSetter) {
		if (!muteCallbacks && (parent.began && !isRunningBackwards && tickableAbsoluteTime > 0 && !completed || isRunningBackwards && tickableAbsoluteTime <= 1e-11 && completed)) {
			tickable.onComplete(tickable);
			tickable.completed = !isRunningBackwards;
		}
	} else if (isCurrentTimeAboveZero && isCurrentTimeEqualOrAboveDuration) {
		if (iterationCount === Infinity) tickable._startTime += tickable.duration;
		else if (tickable._currentIteration >= iterationCount - 1) {
			tickable.paused = true;
			if (!completed && !_hasChildren) {
				tickable.completed = true;
				if (!muteCallbacks && !(parent && (isRunningBackwards || !parent.began))) {
					tickable.onComplete(tickable);
					tickable._resolve(tickable);
				}
			}
		}
	} else tickable.completed = false;
	return hasRendered;
};
/**
* @param  {Tickable} tickable
* @param  {Number} time
* @param  {Number} muteCallbacks
* @param  {Number} internalRender
* @param  {Number} tickMode
* @return {void}
*/
var tick = (tickable, time, muteCallbacks, internalRender, tickMode) => {
	const _currentIteration = tickable._currentIteration;
	render(tickable, time, muteCallbacks, internalRender, tickMode);
	if (tickable._hasChildren) {
		const tl = tickable;
		const tlIsRunningBackwards = tl.backwards;
		const tlChildrenTime = internalRender ? time : tl._iterationTime;
		const tlCildrenTickTime = now();
		let tlChildrenHasRendered = 0;
		let tlChildrenHaveCompleted = true;
		if (!internalRender && tl._currentIteration !== _currentIteration) {
			const tlIterationDuration = tl.iterationDuration;
			forEachChildren(tl, (child) => {
				if (!tlIsRunningBackwards) {
					if (!child.completed && !child.backwards && child._currentTime < child.iterationDuration) render(child, tlIterationDuration, muteCallbacks, 1, tickModes.FORCE);
					child.began = false;
					child.completed = false;
				} else {
					const childDuration = child.duration;
					const childStartTime = child._offset + child._delay;
					const childEndTime = childStartTime + childDuration;
					if (!muteCallbacks && childDuration <= 1e-11 && (!childStartTime || childEndTime === tlIterationDuration)) child.onComplete(child);
				}
			});
			if (!muteCallbacks) tl.onLoop(tl);
		}
		forEachChildren(tl, (child) => {
			const childTime = round((tlChildrenTime - child._offset) * child._speed, 12);
			const childTickMode = child._fps < tl._fps ? child.requestTick(tlCildrenTickTime) : tickMode;
			tlChildrenHasRendered += render(child, childTime, muteCallbacks, internalRender, childTickMode);
			if (!child.completed && tlChildrenHaveCompleted) tlChildrenHaveCompleted = false;
		}, tlIsRunningBackwards);
		if (!muteCallbacks && tlChildrenHasRendered) tl.onRender(tl);
		if ((tlChildrenHaveCompleted || tlIsRunningBackwards) && tl._currentTime >= tl.duration) {
			tl.paused = true;
			if (!tl.completed) {
				tl.completed = true;
				if (!muteCallbacks) {
					tl.onComplete(tl);
					tl._resolve(tl);
				}
			}
		}
	}
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/core/styles.js
/**
* Anime.js - core - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   JSAnimation,
* } from '../animation/animation.js'
*/
/**
* @import {
*   Target,
*   DOMTarget,
*   Renderable,
*   Tween,
* } from '../types/index.js'
*/
var propertyNamesCache = {};
/**
* @param  {String} propertyName
* @param  {Target} target
* @param  {tweenTypes} tweenType
* @return {String}
*/
var sanitizePropertyName = (propertyName, target, tweenType) => {
	if (tweenType === tweenTypes.TRANSFORM) {
		const t = shortTransforms.get(propertyName);
		return t ? t : propertyName;
	} else if (tweenType === tweenTypes.CSS || tweenType === tweenTypes.ATTRIBUTE && isSvg(target) && propertyName in target.style) {
		const cachedPropertyName = propertyNamesCache[propertyName];
		if (cachedPropertyName) return cachedPropertyName;
		else {
			const lowerCaseName = propertyName ? toLowerCase(propertyName) : propertyName;
			propertyNamesCache[propertyName] = lowerCaseName;
			return lowerCaseName;
		}
	} else return propertyName;
};
/**
* @template {Renderable} T
* @param {T} renderable
* @return {T}
*/
var cleanInlineStyles = (renderable) => {
	if (renderable._hasChildren) forEachChildren(renderable, cleanInlineStyles, true);
	else {
		const animation = renderable;
		animation.pause();
		forEachChildren(animation, (tween) => {
			const tweenProperty = tween.property;
			const tweenTarget = tween.target;
			if (tweenTarget[isDomSymbol]) {
				const targetStyle = tweenTarget.style;
				const originalInlinedValue = tween._inlineValue;
				const tweenHadNoInlineValue = isNil(originalInlinedValue) || originalInlinedValue === "";
				if (tween._tweenType === tweenTypes.TRANSFORM) {
					const cachedTransforms = tweenTarget[transformsSymbol];
					if (tweenHadNoInlineValue) delete cachedTransforms[tweenProperty];
					else cachedTransforms[tweenProperty] = originalInlinedValue;
					if (tween._renderTransforms) if (!Object.keys(cachedTransforms).length) targetStyle.removeProperty("transform");
					else {
						let str = "";
						for (let key in cachedTransforms) str += transformsFragmentStrings[key] + cachedTransforms[key] + ") ";
						targetStyle.transform = str;
					}
				} else if (tweenHadNoInlineValue) targetStyle.removeProperty(toLowerCase(tweenProperty));
				else targetStyle[tweenProperty] = originalInlinedValue;
				if (animation._tail === tween) animation.targets.forEach((t) => {
					if (t.getAttribute && t.getAttribute("style") === "") t.removeAttribute("style");
				});
			}
		});
	}
	return renderable;
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/core/clock.js
/**
* Anime.js - core - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   Tickable,
*   Tween,
* } from '../types/index.js'
*/
var Clock = class {
	/** @param {Number} [initTime] */
	constructor(initTime = 0) {
		/** @type {Number} */
		this.deltaTime = 0;
		/** @type {Number} */
		this._currentTime = initTime;
		/** @type {Number} */
		this._lastTickTime = initTime;
		/** @type {Number} */
		this._startTime = initTime;
		/** @type {Number} */
		this._lastTime = initTime;
		/** @type {Number} */
		this._scheduledTime = 0;
		/** @type {Number} */
		this._frameDuration = K / 240;
		/** @type {Number} */
		this._fps = 240;
		/** @type {Number} */
		this._speed = 1;
		/** @type {Boolean} */
		this._hasChildren = false;
		/** @type {Tickable|Tween} */
		this._head = null;
		/** @type {Tickable|Tween} */
		this._tail = null;
	}
	get fps() {
		return this._fps;
	}
	set fps(frameRate) {
		const previousFrameDuration = this._frameDuration;
		const fr = +frameRate;
		const fps = fr < 1e-11 ? minValue : fr;
		const frameDuration = K / fps;
		if (fps > defaults.frameRate) defaults.frameRate = fps;
		this._fps = fps;
		this._frameDuration = frameDuration;
		this._scheduledTime += frameDuration - previousFrameDuration;
	}
	get speed() {
		return this._speed;
	}
	set speed(playbackRate) {
		const pbr = +playbackRate;
		this._speed = pbr < 1e-11 ? minValue : pbr;
	}
	/**
	* @param  {Number} time
	* @return {tickModes}
	*/
	requestTick(time) {
		const scheduledTime = this._scheduledTime;
		this._lastTickTime = time;
		if (time < scheduledTime) return tickModes.NONE;
		const frameDuration = this._frameDuration;
		const frameDelta = time - scheduledTime;
		this._scheduledTime += frameDelta < frameDuration ? frameDuration : frameDelta;
		return tickModes.AUTO;
	}
	/**
	* @param  {Number} time
	* @return {Number}
	*/
	computeDeltaTime(time) {
		const delta = time - this._lastTime;
		this.deltaTime = delta;
		this._lastTime = time;
		return delta;
	}
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/animation/additive.js
/**
* Anime.js - animation - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
var additive = {
	animation: null,
	update: noop
};
/**
* @import {
*   Tween,
*   TweenAdditiveLookups,
* } from '../types/index.js'
*/
/**
* @typedef AdditiveAnimation
* @property {Number} duration
* @property {Number} _offset
* @property {Number} _delay
* @property {Tween} _head
* @property {Tween} _tail
*/
/**
* @param  {TweenAdditiveLookups} lookups
* @return {AdditiveAnimation}
*/
var addAdditiveAnimation = (lookups) => {
	let animation = additive.animation;
	if (!animation) {
		animation = {
			duration: minValue,
			computeDeltaTime: noop,
			_offset: 0,
			_delay: 0,
			_head: null,
			_tail: null
		};
		additive.animation = animation;
		additive.update = () => {
			lookups.forEach((propertyAnimation) => {
				for (let propertyName in propertyAnimation) {
					const tweens = propertyAnimation[propertyName];
					const lookupTween = tweens._head;
					if (lookupTween) {
						const valueType = lookupTween._valueType;
						const additiveValues = valueType === valueTypes.COMPLEX || valueType === valueTypes.COLOR ? cloneArray(lookupTween._fromNumbers) : null;
						let additiveValue = lookupTween._fromNumber;
						let tween = tweens._tail;
						while (tween && tween !== lookupTween) {
							if (additiveValues) for (let i = 0, l = tween._numbers.length; i < l; i++) additiveValues[i] += tween._numbers[i];
							else additiveValue += tween._number;
							tween = tween._prevAdd;
						}
						lookupTween._toNumber = additiveValue;
						lookupTween._toNumbers = additiveValues;
					}
				}
			});
			render(animation, 1, 1, 0, tickModes.FORCE);
		};
	}
	return animation;
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/engine/engine.js
/**
* Anime.js - engine - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   DefaultsParams,
* } from '../types/index.js'
*/
/**
* @import {
*   Tickable,
* } from '../types/index.js'
*/
var engineTickMethod = isBrowser ? requestAnimationFrame : setImmediate;
var engineCancelMethod = isBrowser ? cancelAnimationFrame : clearImmediate;
var Engine = class extends Clock {
	/** @param {Number} [initTime] */
	constructor(initTime) {
		super(initTime);
		this.useDefaultMainLoop = true;
		this.pauseOnDocumentHidden = true;
		/** @type {DefaultsParams} */
		this.defaults = defaults;
		this.paused = true;
		/** @type {Number|NodeJS.Immediate} */
		this.reqId = 0;
	}
	update() {
		const time = this._currentTime = now();
		if (this.requestTick(time)) {
			this.computeDeltaTime(time);
			const engineSpeed = this._speed;
			const engineFps = this._fps;
			let activeTickable = this._head;
			while (activeTickable) {
				const nextTickable = activeTickable._next;
				if (!activeTickable.paused) tick(activeTickable, (time - activeTickable._startTime) * activeTickable._speed * engineSpeed, 0, 0, activeTickable._fps < engineFps ? activeTickable.requestTick(time) : tickModes.AUTO);
				else {
					removeChild(this, activeTickable);
					this._hasChildren = !!this._tail;
					activeTickable._running = false;
					if (activeTickable.completed && !activeTickable._cancelled) activeTickable.cancel();
				}
				activeTickable = nextTickable;
			}
			additive.update();
		}
	}
	wake() {
		if (this.useDefaultMainLoop && !this.reqId) {
			this.requestTick(now());
			this.reqId = engineTickMethod(tickEngine);
		}
		return this;
	}
	pause() {
		if (!this.reqId) return;
		this.paused = true;
		return killEngine();
	}
	resume() {
		if (!this.paused) return;
		this.paused = false;
		forEachChildren(this, (child) => child.resetTime());
		return this.wake();
	}
	get speed() {
		return this._speed * (globals.timeScale === 1 ? 1 : K);
	}
	set speed(playbackRate) {
		this._speed = playbackRate * globals.timeScale;
		forEachChildren(this, (child) => child.speed = child._speed);
	}
	get timeUnit() {
		return globals.timeScale === 1 ? "ms" : "s";
	}
	set timeUnit(unit) {
		const secondsScale = .001;
		const isSecond = unit === "s";
		const newScale = isSecond ? secondsScale : 1;
		if (globals.timeScale !== newScale) {
			globals.timeScale = newScale;
			globals.tickThreshold = 200 * newScale;
			const scaleFactor = isSecond ? secondsScale : K;
			/** @type {Number} */
			this.defaults.duration *= scaleFactor;
			this._speed *= scaleFactor;
		}
	}
	get precision() {
		return globals.precision;
	}
	set precision(precision) {
		globals.precision = precision;
	}
};
var engine = /* @__PURE__ */ (() => {
	const engine = new Engine(now());
	if (isBrowser) {
		globalVersions.engine = engine;
		doc.addEventListener("visibilitychange", () => {
			if (!engine.pauseOnDocumentHidden) return;
			doc.hidden ? engine.pause() : engine.resume();
		});
	}
	return engine;
})();
var tickEngine = () => {
	if (engine._head) {
		engine.reqId = engineTickMethod(tickEngine);
		engine.update();
	} else engine.reqId = 0;
};
var killEngine = () => {
	engineCancelMethod(engine.reqId);
	engine.reqId = 0;
	return engine;
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/animation/composition.js
/**
* Anime.js - animation - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   TweenReplaceLookups,
*   TweenAdditiveLookups,
*   TweenPropertySiblings,
*   Tween,
*   Target,
*   TargetsArray,
*   Renderable,
* } from '../types/index.js'
*
* @import {
*   JSAnimation,
* } from '../animation/animation.js'
*/
var lookups = {
	_rep: /* @__PURE__ */ new WeakMap(),
	_add: /* @__PURE__ */ new Map()
};
/**
* @param  {Target} target
* @param  {String} property
* @param  {String} lookup
* @return {TweenPropertySiblings}
*/
var getTweenSiblings = (target, property, lookup = "_rep") => {
	const lookupMap = lookups[lookup];
	let targetLookup = lookupMap.get(target);
	if (!targetLookup) {
		targetLookup = {};
		lookupMap.set(target, targetLookup);
	}
	return targetLookup[property] ? targetLookup[property] : targetLookup[property] = {
		_head: null,
		_tail: null
	};
};
/**
* @param  {Tween} p
* @param  {Tween} c
* @return {Number|Boolean}
*/
var addTweenSortMethod = (p, c) => {
	return p._isOverridden || p._absoluteStartTime > c._absoluteStartTime;
};
/**
* @param {Tween} tween
*/
var overrideTween = (tween) => {
	tween._isOverlapped = 1;
	tween._isOverridden = 1;
	tween._changeDuration = minValue;
	tween._currentTime = minValue;
};
/**
* @param  {Tween} tween
* @param  {TweenPropertySiblings} siblings
* @return {Tween}
*/
var composeTween = (tween, siblings) => {
	const tweenCompositionType = tween._composition;
	if (tweenCompositionType === compositionTypes.replace) {
		const tweenAbsStartTime = tween._absoluteStartTime;
		addChild(siblings, tween, addTweenSortMethod, "_prevRep", "_nextRep");
		const prevSibling = tween._prevRep;
		if (prevSibling) {
			const prevParent = prevSibling.parent;
			const prevAbsEndTime = prevSibling._absoluteStartTime + prevSibling._changeDuration;
			if (tween.parent.id !== prevParent.id && prevParent.iterationCount > 1 && prevAbsEndTime + (prevParent.duration - prevParent.iterationDuration) > tweenAbsStartTime) {
				overrideTween(prevSibling);
				let prevPrevSibling = prevSibling._prevRep;
				while (prevPrevSibling && prevPrevSibling.parent.id === prevParent.id) {
					overrideTween(prevPrevSibling);
					prevPrevSibling = prevPrevSibling._prevRep;
				}
			}
			const absoluteUpdateStartTime = tweenAbsStartTime - tween._delay;
			if (prevAbsEndTime > absoluteUpdateStartTime) {
				const prevChangeStartTime = prevSibling._startTime;
				const updatedPrevChangeDuration = round(absoluteUpdateStartTime - (prevAbsEndTime - (prevChangeStartTime + prevSibling._updateDuration)) - prevChangeStartTime, 12);
				prevSibling._changeDuration = updatedPrevChangeDuration;
				prevSibling._currentTime = updatedPrevChangeDuration;
				prevSibling._isOverlapped = 1;
				if (updatedPrevChangeDuration < 1e-11) overrideTween(prevSibling);
			}
			let pausePrevParentAnimation = true;
			forEachChildren(prevParent, (t) => {
				if (!t._isOverlapped) pausePrevParentAnimation = false;
			});
			if (pausePrevParentAnimation) {
				const prevParentTL = prevParent.parent;
				if (prevParentTL) {
					let pausePrevParentTL = true;
					forEachChildren(prevParentTL, (a) => {
						if (a !== prevParent) forEachChildren(a, (t) => {
							if (!t._isOverlapped) pausePrevParentTL = false;
						});
					});
					if (pausePrevParentTL) prevParentTL.cancel();
				} else prevParent.cancel();
			}
		}
	} else if (tweenCompositionType === compositionTypes.blend) {
		const additiveTweenSiblings = getTweenSiblings(tween.target, tween.property, "_add");
		const additiveAnimation = addAdditiveAnimation(lookups._add);
		let lookupTween = additiveTweenSiblings._head;
		if (!lookupTween) {
			lookupTween = { ...tween };
			lookupTween._composition = compositionTypes.replace;
			lookupTween._updateDuration = minValue;
			lookupTween._startTime = 0;
			lookupTween._numbers = cloneArray(tween._fromNumbers);
			lookupTween._number = 0;
			lookupTween._next = null;
			lookupTween._prev = null;
			addChild(additiveTweenSiblings, lookupTween);
			addChild(additiveAnimation, lookupTween);
		}
		const toNumber = tween._toNumber;
		tween._fromNumber = lookupTween._fromNumber - toNumber;
		tween._toNumber = 0;
		tween._numbers = cloneArray(tween._fromNumbers);
		tween._number = 0;
		lookupTween._fromNumber = toNumber;
		if (tween._toNumbers) {
			const toNumbers = cloneArray(tween._toNumbers);
			if (toNumbers) toNumbers.forEach((value, i) => {
				tween._fromNumbers[i] = lookupTween._fromNumbers[i] - value;
				tween._toNumbers[i] = 0;
			});
			lookupTween._fromNumbers = toNumbers;
		}
		addChild(additiveTweenSiblings, tween, null, "_prevAdd", "_nextAdd");
	}
	return tween;
};
/**
* @param  {Tween} tween
* @return {Tween}
*/
var removeTweenSliblings = (tween) => {
	const tweenComposition = tween._composition;
	if (tweenComposition !== compositionTypes.none) {
		const tweenTarget = tween.target;
		const tweenProperty = tween.property;
		const tweenReplaceSiblings = lookups._rep.get(tweenTarget)[tweenProperty];
		removeChild(tweenReplaceSiblings, tween, "_prevRep", "_nextRep");
		if (tweenComposition === compositionTypes.blend) {
			const addTweensLookup = lookups._add;
			const addTargetProps = addTweensLookup.get(tweenTarget);
			if (!addTargetProps) return;
			const additiveTweenSiblings = addTargetProps[tweenProperty];
			const additiveAnimation = additive.animation;
			removeChild(additiveTweenSiblings, tween, "_prevAdd", "_nextAdd");
			const lookupTween = additiveTweenSiblings._head;
			if (lookupTween && lookupTween === additiveTweenSiblings._tail) {
				removeChild(additiveTweenSiblings, lookupTween, "_prevAdd", "_nextAdd");
				removeChild(additiveAnimation, lookupTween);
				let shouldClean = true;
				for (let prop in addTargetProps) if (addTargetProps[prop]._head) {
					shouldClean = false;
					break;
				}
				if (shouldClean) addTweensLookup.delete(tweenTarget);
			}
		}
	}
	return tween;
};
/**
* @param  {TargetsArray} targetsArray
* @param  {JSAnimation} animation
* @param  {String} [propertyName]
* @return {Boolean}
*/
var removeTargetsFromJSAnimation = (targetsArray, animation, propertyName) => {
	let tweensMatchesTargets = false;
	forEachChildren(animation, (tween) => {
		const tweenTarget = tween.target;
		if (targetsArray.includes(tweenTarget)) {
			const tweenName = tween.property;
			const tweenType = tween._tweenType;
			const normalizePropName = sanitizePropertyName(propertyName, tweenTarget, tweenType);
			if (!normalizePropName || normalizePropName && normalizePropName === tweenName) {
				if (tween.parent._tail === tween && tween._tweenType === tweenTypes.TRANSFORM && tween._prev && tween._prev._tweenType === tweenTypes.TRANSFORM) tween._prev._renderTransforms = 1;
				removeChild(animation, tween);
				removeTweenSliblings(tween);
				tweensMatchesTargets = true;
			}
		}
	}, true);
	return tweensMatchesTargets;
};
/**
* @param  {TargetsArray} targetsArray
* @param  {Renderable} [renderable]
* @param  {String} [propertyName]
*/
var removeTargetsFromRenderable = (targetsArray, renderable, propertyName) => {
	const parent = renderable ? renderable : engine;
	let removeMatches;
	if (parent._hasChildren) {
		let iterationDuration = 0;
		forEachChildren(parent, (child) => {
			if (!child._hasChildren) {
				removeMatches = removeTargetsFromJSAnimation(targetsArray, child, propertyName);
				if (removeMatches && !child._head) {
					child.cancel();
					removeChild(parent, child);
				} else {
					const childDur = child._offset + child._delay + child.duration;
					if (childDur > iterationDuration) iterationDuration = childDur;
				}
			}
			if (child._head) removeTargetsFromRenderable(targetsArray, child, propertyName);
			else child._hasChildren = false;
		}, true);
		if (!isUnd(
			/** @type {Renderable} */
			parent.iterationDuration
		))
 /** @type {Renderable} */ parent.iterationDuration = iterationDuration;
	} else removeMatches = removeTargetsFromJSAnimation(targetsArray, parent, propertyName);
	if (removeMatches && !parent._head) {
		parent._hasChildren = false;
		if (parent.cancel) /** @type {Renderable} */ parent.cancel();
	}
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/timer/timer.js
/**
* Anime.js - timer - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   Callback,
*   TimerParams,
*   Renderable,
*   Tween,
* } from '../types/index.js'
*/
/**
* @import {
*   ScrollObserver,
* } from '../events/scroll.js'
*/
/**
* @import {
*   Timeline,
* } from '../timeline/timeline.js'
*/
/**
* @param  {Timer} timer
* @return {Timer}
*/
var resetTimerProperties = (timer) => {
	timer.paused = true;
	timer.began = false;
	timer.completed = false;
	return timer;
};
/**
* @param  {Timer} timer
* @return {Timer}
*/
var reviveTimer = (timer) => {
	if (!timer._cancelled) return timer;
	if (timer._hasChildren) forEachChildren(timer, reviveTimer);
	else forEachChildren(timer, (tween) => {
		if (tween._composition !== compositionTypes.none) composeTween(tween, getTweenSiblings(tween.target, tween.property));
	});
	timer._cancelled = 0;
	return timer;
};
var timerId = 0;
/**
* Base class used to create Timers, Animations and Timelines
*/
var Timer = class extends Clock {
	/**
	* @param {TimerParams} [parameters]
	* @param {Timeline} [parent]
	* @param {Number} [parentPosition]
	*/
	constructor(parameters = {}, parent = null, parentPosition = 0) {
		super(0);
		++timerId;
		const { id, delay, duration, reversed, alternate, loop, loopDelay, autoplay, frameRate, playbackRate, onComplete, onLoop, onPause, onBegin, onBeforeUpdate, onUpdate } = parameters;
		if (scope.current) scope.current.register(this);
		const timerInitTime = parent ? 0 : engine._lastTickTime;
		const timerDefaults = parent ? parent.defaults : globals.defaults;
		const timerDelay = isFnc(delay) || isUnd(delay) ? timerDefaults.delay : +delay;
		const timerDuration = isFnc(duration) || isUnd(duration) ? Infinity : +duration;
		const timerLoop = setValue(loop, timerDefaults.loop);
		const timerLoopDelay = setValue(loopDelay, timerDefaults.loopDelay);
		let timerIterationCount = timerLoop === true || timerLoop === Infinity || timerLoop < 0 ? Infinity : 
		/** @type {Number} */ timerLoop + 1;
		if (devTools) {
			const isInfinite = timerIterationCount === Infinity;
			if (devTools.register(this, parameters, isInfinite) && isInfinite) {
				const minIterations = alternate ? 2 : 1;
				const iterations = parent ? devTools.maxNestedInfiniteLoops : devTools.maxInfiniteLoops;
				timerIterationCount = Math.max(iterations, minIterations);
			}
		}
		let offsetPosition = 0;
		if (parent) offsetPosition = parentPosition;
		else {
			if (!engine.reqId) engine.requestTick(now());
			offsetPosition = (engine._lastTickTime - engine._startTime) * globals.timeScale;
		}
		/** @type {String|Number} */
		this.id = !isUnd(id) ? id : timerId;
		/** @type {Timeline} */
		this.parent = parent;
		this.duration = clampInfinity((timerDuration + timerLoopDelay) * timerIterationCount - timerLoopDelay) || 1e-11;
		/** @type {Boolean} */
		this.backwards = false;
		/** @type {Boolean} */
		this.paused = true;
		/** @type {Boolean} */
		this.began = false;
		/** @type {Boolean} */
		this.completed = false;
		/** @type {Callback<this>} */
		this.onBegin = onBegin || timerDefaults.onBegin;
		/** @type {Callback<this>} */
		this.onBeforeUpdate = onBeforeUpdate || timerDefaults.onBeforeUpdate;
		/** @type {Callback<this>} */
		this.onUpdate = onUpdate || timerDefaults.onUpdate;
		/** @type {Callback<this>} */
		this.onLoop = onLoop || timerDefaults.onLoop;
		/** @type {Callback<this>} */
		this.onPause = onPause || timerDefaults.onPause;
		/** @type {Callback<this>} */
		this.onComplete = onComplete || timerDefaults.onComplete;
		/** @type {Number} */
		this.iterationDuration = timerDuration;
		/** @type {Number} */
		this.iterationCount = timerIterationCount;
		/** @type {Boolean|ScrollObserver} */
		this._autoplay = parent ? false : setValue(autoplay, timerDefaults.autoplay);
		/** @type {Number} */
		this._offset = offsetPosition;
		/** @type {Number} */
		this._delay = timerDelay;
		/** @type {Number} */
		this._loopDelay = timerLoopDelay;
		/** @type {Number} */
		this._iterationTime = 0;
		/** @type {Number} */
		this._currentIteration = 0;
		/** @type {Function} */
		this._resolve = noop;
		/** @type {Boolean} */
		this._running = false;
		/** @type {Number} */
		this._reversed = +setValue(reversed, timerDefaults.reversed);
		/** @type {Number} */
		this._reverse = this._reversed;
		/** @type {Number} */
		this._cancelled = 0;
		/** @type {Boolean} */
		this._alternate = setValue(alternate, timerDefaults.alternate);
		/** @type {Renderable} */
		this._prev = null;
		/** @type {Renderable} */
		this._next = null;
		/** @type {Number} */
		this._lastTickTime = timerInitTime;
		/** @type {Number} */
		this._startTime = timerInitTime;
		/** @type {Number} */
		this._lastTime = timerInitTime;
		/** @type {Number} */
		this._fps = setValue(frameRate, timerDefaults.frameRate);
		/** @type {Number} */
		this._speed = setValue(playbackRate, timerDefaults.playbackRate);
	}
	get cancelled() {
		return !!this._cancelled;
	}
	set cancelled(cancelled) {
		cancelled ? this.cancel() : this.reset(true).play();
	}
	get currentTime() {
		return clamp(round(this._currentTime, globals.precision), -this._delay, this.duration);
	}
	set currentTime(time) {
		const paused = this.paused;
		this.pause().seek(+time);
		if (!paused) this.resume();
	}
	get iterationCurrentTime() {
		return clamp(round(this._iterationTime, globals.precision), 0, this.iterationDuration);
	}
	set iterationCurrentTime(time) {
		this.currentTime = this.iterationDuration * this._currentIteration + time;
	}
	get progress() {
		return clamp(round(this._currentTime / this.duration, 10), 0, 1);
	}
	set progress(progress) {
		this.currentTime = this.duration * progress;
	}
	get iterationProgress() {
		return clamp(round(this._iterationTime / this.iterationDuration, 10), 0, 1);
	}
	set iterationProgress(progress) {
		const iterationDuration = this.iterationDuration;
		this.currentTime = iterationDuration * this._currentIteration + iterationDuration * progress;
	}
	get currentIteration() {
		return this._currentIteration;
	}
	set currentIteration(iterationCount) {
		this.currentTime = this.iterationDuration * clamp(+iterationCount, 0, this.iterationCount - 1);
	}
	get reversed() {
		return !!this._reversed;
	}
	set reversed(reverse) {
		reverse ? this.reverse() : this.play();
	}
	get speed() {
		return super.speed;
	}
	set speed(playbackRate) {
		super.speed = playbackRate;
		this.resetTime();
	}
	/**
	* @param  {Boolean} [softReset]
	* @return {this}
	*/
	reset(softReset = false) {
		reviveTimer(this);
		if (this._reversed && !this._reverse) this.reversed = false;
		this._iterationTime = this.iterationDuration;
		tick(this, 0, 1, ~~softReset, tickModes.FORCE);
		resetTimerProperties(this);
		if (this._hasChildren) forEachChildren(this, resetTimerProperties);
		return this;
	}
	/**
	* @param  {Boolean} internalRender
	* @return {this}
	*/
	init(internalRender = false) {
		this.fps = this._fps;
		this.speed = this._speed;
		if (!internalRender && this._hasChildren) tick(this, this.duration, 1, ~~internalRender, tickModes.FORCE);
		this.reset(internalRender);
		const autoplay = this._autoplay;
		if (autoplay === true) this.resume();
		else if (autoplay && !isUnd(
			/** @type {ScrollObserver} */
			autoplay.linked
		))
 /** @type {ScrollObserver} */ autoplay.link(this);
		return this;
	}
	/** @return {this} */
	resetTime() {
		const timeScale = 1 / (this._speed * engine._speed);
		this._startTime = now() - (this._currentTime + this._delay) * timeScale;
		return this;
	}
	/** @return {this} */
	pause() {
		if (this.paused) return this;
		this.paused = true;
		this.onPause(this);
		return this;
	}
	/** @return {this} */
	resume() {
		if (!this.paused) return this;
		this.paused = false;
		if (this.duration <= 1e-11 && !this._hasChildren) tick(this, minValue, 0, 0, tickModes.FORCE);
		else {
			if (!this._running) {
				addChild(engine, this);
				engine._hasChildren = true;
				this._running = true;
			}
			this.resetTime();
			this._startTime -= 12;
			engine.wake();
		}
		return this;
	}
	/** @return {this} */
	restart() {
		return this.reset().resume();
	}
	/**
	* @param  {Number} time
	* @param  {Boolean|Number} [muteCallbacks]
	* @param  {Boolean|Number} [internalRender]
	* @return {this}
	*/
	seek(time, muteCallbacks = 0, internalRender = 0) {
		reviveTimer(this);
		this.completed = false;
		const isPaused = this.paused;
		this.paused = true;
		tick(this, time + this._delay, ~~muteCallbacks, ~~internalRender, tickModes.AUTO);
		return isPaused ? this : this.resume();
	}
	/** @return {this} */
	alternate() {
		const reversed = this._reversed;
		const count = this.iterationCount;
		const duration = this.iterationDuration;
		const iterations = count === Infinity ? floor(maxValue / duration) : count;
		this._reversed = +(this._alternate && !(iterations % 2) ? reversed : !reversed);
		if (count === Infinity) this.iterationProgress = this._reversed ? 1 - this.iterationProgress : this.iterationProgress;
		else this.seek(duration * iterations - this._currentTime);
		this.resetTime();
		return this;
	}
	/** @return {this} */
	play() {
		if (this._reversed) this.alternate();
		return this.resume();
	}
	/** @return {this} */
	reverse() {
		if (!this._reversed) this.alternate();
		return this.resume();
	}
	/** @return {this} */
	cancel() {
		if (this._hasChildren) forEachChildren(this, (child) => child.cancel(), true);
		else forEachChildren(this, removeTweenSliblings);
		this._cancelled = 1;
		return this.pause();
	}
	/**
	* @param  {Number} newDuration
	* @return {this}
	*/
	stretch(newDuration) {
		const currentDuration = this.duration;
		const normlizedDuration = normalizeTime(newDuration);
		if (currentDuration === normlizedDuration) return this;
		const timeScale = newDuration / currentDuration;
		const isSetter = newDuration <= minValue;
		this.duration = isSetter ? minValue : normlizedDuration;
		this.iterationDuration = isSetter ? minValue : normalizeTime(this.iterationDuration * timeScale);
		this._offset *= timeScale;
		this._delay *= timeScale;
		this._loopDelay *= timeScale;
		return this;
	}
	/**
	* Cancels the timer by seeking it back to 0 and reverting the attached scroller if necessary
	* @return {this}
	*/
	revert() {
		tick(this, 0, 1, 0, tickModes.AUTO);
		const ap = this._autoplay;
		if (ap && ap.linked && ap.linked === this) ap.revert();
		return this.cancel();
	}
	/**
	* Imediatly completes the timer, cancels it and triggers the onComplete callback
	* @param  {Boolean|Number} [muteCallbacks]
	* @return {this}
	*/
	complete(muteCallbacks = 0) {
		return this.seek(this.duration, muteCallbacks).cancel();
	}
	/**
	* @typedef {this & {then: null}} ResolvedTimer
	*/
	/**
	* @param  {Callback<ResolvedTimer>} [callback]
	* @return Promise<this>
	*/
	then(callback = noop) {
		const then = this.then;
		const onResolve = () => {
			this.then = null;
			callback(this);
			this.then = then;
			this._resolve = noop;
		};
		return new Promise((r) => {
			this._resolve = () => r(onResolve());
			if (this.completed) this._resolve();
			return this;
		});
	}
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/core/targets.js
/**
* Anime.js - core - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   DOMTarget,
*   DOMTargetsParam,
*   JSTargetsArray,
*   TargetsParam,
*   JSTargetsParam,
*   TargetsArray,
*   DOMTargetsArray,
* } from '../types/index.js'
*/
/**
* @param  {DOMTargetsParam|TargetsParam} v
* @return {NodeList|HTMLCollection}
*/
function getNodeList(v) {
	const n = isStr(v) ? scope.root.querySelectorAll(v) : v;
	if (n instanceof NodeList || n instanceof HTMLCollection) return n;
}
/**
* @overload
* @param  {DOMTargetsParam} targets
* @return {DOMTargetsArray}
*
* @overload
* @param  {JSTargetsParam} targets
* @return {JSTargetsArray}
*
* @overload
* @param  {TargetsParam} targets
* @return {TargetsArray}
*
* @param  {DOMTargetsParam|JSTargetsParam|TargetsParam} targets
*/
function parseTargets(targets) {
	if (isNil(targets)) return [];
	if (!isBrowser) return isArr(targets) && targets.flat(Infinity) || [targets];
	if (isArr(targets)) {
		const flattened = targets.flat(Infinity);
		/** @type {TargetsArray} */
		const parsed = [];
		for (let i = 0, l = flattened.length; i < l; i++) {
			const item = flattened[i];
			if (!isNil(item)) {
				const nodeList = getNodeList(item);
				if (nodeList) for (let j = 0, jl = nodeList.length; j < jl; j++) {
					const subItem = nodeList[j];
					if (!isNil(subItem)) {
						let isDuplicate = false;
						for (let k = 0, kl = parsed.length; k < kl; k++) if (parsed[k] === subItem) {
							isDuplicate = true;
							break;
						}
						if (!isDuplicate) parsed.push(subItem);
					}
				}
				else {
					let isDuplicate = false;
					for (let j = 0, jl = parsed.length; j < jl; j++) if (parsed[j] === item) {
						isDuplicate = true;
						break;
					}
					if (!isDuplicate) parsed.push(item);
				}
			}
		}
		return parsed;
	}
	const nodeList = getNodeList(targets);
	if (nodeList) return Array.from(nodeList);
	return [targets];
}
/**
* @overload
* @param  {DOMTargetsParam} targets
* @return {DOMTargetsArray}
*
* @overload
* @param  {JSTargetsParam} targets
* @return {JSTargetsArray}
*
* @overload
* @param  {TargetsParam} targets
* @return {TargetsArray}
*
* @param  {DOMTargetsParam|JSTargetsParam|TargetsParam} targets
*/
function registerTargets(targets) {
	const parsedTargetsArray = parseTargets(targets);
	const parsedTargetsLength = parsedTargetsArray.length;
	if (parsedTargetsLength) for (let i = 0; i < parsedTargetsLength; i++) {
		const target = parsedTargetsArray[i];
		if (!target[isRegisteredTargetSymbol]) {
			target[isRegisteredTargetSymbol] = true;
			const isSvgType = isSvg(target);
			if (target.nodeType || isSvgType) {
				target[isDomSymbol] = true;
				target[isSvgSymbol] = isSvgType;
				target[transformsSymbol] = {};
			}
		}
	}
	return parsedTargetsArray;
}
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/core/units.js
/**
* Anime.js - core - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
var angleUnitsMap = {
	"deg": 1,
	"rad": 180 / PI,
	"turn": 360
};
var convertedValuesCache = {};
/**
* @import {
*   DOMTarget,
*   TweenDecomposedValue,
* } from '../types/index.js'
*/
/**
* @param  {DOMTarget} el
* @param  {TweenDecomposedValue} decomposedValue
* @param  {String} unit
* @param  {Boolean} [force]
* @return {TweenDecomposedValue}
*/
var convertValueUnit = (el, decomposedValue, unit, force = false) => {
	const currentUnit = decomposedValue.u;
	const currentNumber = decomposedValue.n;
	if (decomposedValue.t === valueTypes.UNIT && currentUnit === unit) return decomposedValue;
	const cachedKey = currentNumber + currentUnit + unit;
	const cached = convertedValuesCache[cachedKey];
	if (!isUnd(cached) && !force) decomposedValue.n = cached;
	else {
		let convertedValue;
		if (currentUnit in angleUnitsMap) convertedValue = currentNumber * angleUnitsMap[currentUnit] / angleUnitsMap[unit];
		else {
			const baseline = 100;
			const tempEl = el.cloneNode();
			const parentNode = el.parentNode;
			const parentEl = parentNode && parentNode !== doc ? parentNode : doc.body;
			parentEl.appendChild(tempEl);
			const elStyle = tempEl.style;
			elStyle.width = baseline + currentUnit;
			const currentUnitWidth = tempEl.offsetWidth || baseline;
			elStyle.width = baseline + unit;
			const factor = currentUnitWidth / (tempEl.offsetWidth || baseline);
			parentEl.removeChild(tempEl);
			convertedValue = factor * currentNumber;
		}
		decomposedValue.n = convertedValue;
		convertedValuesCache[cachedKey] = convertedValue;
	}
	decomposedValue.t, valueTypes.UNIT;
	decomposedValue.u = unit;
	return decomposedValue;
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/easings/none.js
/**
* Anime.js - easings - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   EasingFunction,
* } from '../types/index.js'
*/
/** @type {EasingFunction} */
var none = (t) => t;
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/easings/eases/parser.js
/**
* Anime.js - easings - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   EasingFunction,
*   EasingFunctionWithParams,
*   EasingParam,
*   BackEasing,
*   ElasticEasing,
*   PowerEasing,
* } from '../../types/index.js'
*/
/** @type {PowerEasing} */
var easeInPower = (p = 1.68) => (t) => pow(t, +p);
/**
* @callback EaseType
* @param {EasingFunction} Ease
* @return {EasingFunction}
*/
/** @type {Record<String, EaseType>} */
var easeTypes = {
	in: (easeIn) => (t) => easeIn(t),
	out: (easeIn) => (t) => 1 - easeIn(1 - t),
	inOut: (easeIn) => (t) => t < .5 ? easeIn(t * 2) / 2 : 1 - easeIn(t * -2 + 2) / 2,
	outIn: (easeIn) => (t) => t < .5 ? (1 - easeIn(1 - t * 2)) / 2 : (easeIn(t * 2 - 1) + 1) / 2
};
/**
* Easing functions adapted and simplified from https://robertpenner.com/easing/
* (c) 2001 Robert Penner
*/
var halfPI = PI / 2;
var doublePI = PI * 2;
/** @type {Record<String, EasingFunctionWithParams|EasingFunction>} */
var easeInFunctions = {
	[""]: easeInPower,
	Quad: easeInPower(2),
	Cubic: easeInPower(3),
	Quart: easeInPower(4),
	Quint: easeInPower(5),
	Sine: (t) => 1 - cos(t * halfPI),
	Circ: (t) => 1 - sqrt(1 - t * t),
	Expo: (t) => t ? pow(2, 10 * t - 10) : 0,
	Bounce: (t) => {
		let pow2, b = 4;
		while (t < ((pow2 = pow(2, --b)) - 1) / 11);
		return 1 / pow(4, 3 - b) - 7.5625 * pow((pow2 * 3 - 2) / 22 - t, 2);
	},
	Back: (overshoot = 1.7) => (t) => (+overshoot + 1) * t * t * t - +overshoot * t * t,
	Elastic: (amplitude = 1, period = .3) => {
		const a = clamp(+amplitude, 1, 10);
		const p = clamp(+period, minValue, 2);
		const s = p / doublePI * asin(1 / a);
		const e = doublePI / p;
		return (t) => t === 0 || t === 1 ? t : -a * pow(2, -10 * (1 - t)) * sin((1 - t - s) * e);
	}
};
/**
* @typedef  {Object} EasesFunctions
* @property {typeof none} linear
* @property {typeof none} none
* @property {PowerEasing} in
* @property {PowerEasing} out
* @property {PowerEasing} inOut
* @property {PowerEasing} outIn
* @property {EasingFunction} inQuad
* @property {EasingFunction} outQuad
* @property {EasingFunction} inOutQuad
* @property {EasingFunction} outInQuad
* @property {EasingFunction} inCubic
* @property {EasingFunction} outCubic
* @property {EasingFunction} inOutCubic
* @property {EasingFunction} outInCubic
* @property {EasingFunction} inQuart
* @property {EasingFunction} outQuart
* @property {EasingFunction} inOutQuart
* @property {EasingFunction} outInQuart
* @property {EasingFunction} inQuint
* @property {EasingFunction} outQuint
* @property {EasingFunction} inOutQuint
* @property {EasingFunction} outInQuint
* @property {EasingFunction} inSine
* @property {EasingFunction} outSine
* @property {EasingFunction} inOutSine
* @property {EasingFunction} outInSine
* @property {EasingFunction} inCirc
* @property {EasingFunction} outCirc
* @property {EasingFunction} inOutCirc
* @property {EasingFunction} outInCirc
* @property {EasingFunction} inExpo
* @property {EasingFunction} outExpo
* @property {EasingFunction} inOutExpo
* @property {EasingFunction} outInExpo
* @property {EasingFunction} inBounce
* @property {EasingFunction} outBounce
* @property {EasingFunction} inOutBounce
* @property {EasingFunction} outInBounce
* @property {BackEasing} inBack
* @property {BackEasing} outBack
* @property {BackEasing} inOutBack
* @property {BackEasing} outInBack
* @property {ElasticEasing} inElastic
* @property {ElasticEasing} outElastic
* @property {ElasticEasing} inOutElastic
* @property {ElasticEasing} outInElastic
*/
var eases = /* @__PURE__ */ (() => {
	const list = {
		linear: none,
		none
	};
	for (let type in easeTypes) for (let name in easeInFunctions) {
		const easeIn = easeInFunctions[name];
		const easeType = easeTypes[type];
		list[type + name] = name === "" || name === "Back" || name === "Elastic" ? (a, b) => easeType(
			/** @type {EasingFunctionWithParams} */
			easeIn(a, b)
		) : easeType(easeIn);
	}
	return list;
})();
/** @type {Record<String, EasingFunction>} */
var easesLookups = {
	linear: none,
	none
};
/**
* @param  {String} string
* @return {EasingFunction}
*/
var parseEaseString = (string) => {
	if (easesLookups[string]) return easesLookups[string];
	if (string.indexOf("(") <= -1) {
		const parsedFn = easeTypes[string] || string.includes("Back") || string.includes("Elastic") ? eases[string]() : eases[string];
		return parsedFn ? easesLookups[string] = parsedFn : none;
	} else {
		const split = string.slice(0, -1).split("(");
		const parsedFn = eases[split[0]];
		return parsedFn ? easesLookups[string] = parsedFn(...split[1].split(",")) : none;
	}
};
var deprecated = [
	"steps(",
	"irregular(",
	"linear(",
	"cubicBezier("
];
/**
* @param  {EasingParam} ease
* @return {EasingFunction}
*/
var parseEase = (ease) => {
	if (isStr(ease)) {
		for (let i = 0, l = deprecated.length; i < l; i++) if (stringStartsWith(ease, deprecated[i])) {
			console.warn(`String syntax for \`ease: "${ease}"\` has been removed from the core and replaced by importing and passing the easing function directly: \`ease: ${ease}\``);
			return none;
		}
	}
	return isFnc(ease) ? ease : isStr(ease) ? parseEaseString(ease) : none;
};
//#endregion
//#region ../../node_modules/.pnpm/animejs@4.3.6/node_modules/animejs/dist/modules/animation/animation.js
/**
* Anime.js - animation - ESM
* @version v4.3.6
* @license MIT
* @copyright 2026 - Julian Garnier
*/
/**
* @import {
*   Tween,
*   TweenKeyValue,
*   TweenParamsOptions,
*   TweenValues,
*   DurationKeyframes,
*   PercentageKeyframes,
*   AnimationParams,
*   TweenPropValue,
*   ArraySyntaxValue,
*   TargetsParam,
*   TimerParams,
*   TweenParamValue,
*   DOMTarget,
*   TargetsArray,
*   Callback,
*   EasingFunction,
* } from '../types/index.js'
*
* @import {
*   Timeline,
* } from '../timeline/timeline.js'
*
* @import {
*   Spring,
* } from '../easings/spring/index.js'
*/
var fromTargetObject = createDecomposedValueTargetObject();
var toTargetObject = createDecomposedValueTargetObject();
var inlineStylesStore = {};
var toFunctionStore = { func: null };
var fromFunctionStore = { func: null };
var keyframesTargetArray = [null];
var fastSetValuesArray = [null, null];
/** @type {TweenKeyValue} */
var keyObjectTarget = { to: null };
var tweenId = 0;
var JSAnimationId = 0;
var keyframes;
/** @type {TweenParamsOptions & TweenValues} */
var key;
/**
* @param {DurationKeyframes | PercentageKeyframes} keyframes
* @param {AnimationParams} parameters
* @return {AnimationParams}
*/
var generateKeyframes = (keyframes, parameters) => {
	/** @type {AnimationParams} */
	const properties = {};
	if (isArr(keyframes)) {
		const propertyNames = [].concat(...keyframes.map((key) => Object.keys(key))).filter(isKey);
		for (let i = 0, l = propertyNames.length; i < l; i++) {
			const propName = propertyNames[i];
			properties[propName] = keyframes.map((key) => {
				/** @type {TweenKeyValue} */
				const newKey = {};
				for (let p in key) {
					const keyValue = key[p];
					if (isKey(p)) {
						if (p === propName) newKey.to = keyValue;
					} else newKey[p] = keyValue;
				}
				return newKey;
			});
		}
	} else {
		const totalDuration = setValue(parameters.duration, globals.defaults.duration);
		Object.keys(keyframes).map((key) => {
			return {
				o: parseFloat(key) / 100,
				p: keyframes[key]
			};
		}).sort((a, b) => a.o - b.o).forEach((key) => {
			const offset = key.o;
			const prop = key.p;
			for (let name in prop) if (isKey(name)) {
				let propArray = properties[name];
				if (!propArray) propArray = properties[name] = [];
				const duration = offset * totalDuration;
				let length = propArray.length;
				let prevKey = propArray[length - 1];
				const keyObj = { to: prop[name] };
				let durProgress = 0;
				for (let i = 0; i < length; i++) durProgress += propArray[i].duration;
				if (length === 1) keyObj.from = prevKey.to;
				if (prop.ease) keyObj.ease = prop.ease;
				keyObj.duration = duration - (length ? durProgress : 0);
				propArray.push(keyObj);
			}
			return key;
		});
		for (let name in properties) {
			const propArray = properties[name];
			let prevEase;
			for (let i = 0, l = propArray.length; i < l; i++) {
				const prop = propArray[i];
				const currentEase = prop.ease;
				prop.ease = prevEase ? prevEase : void 0;
				prevEase = currentEase;
			}
			if (!propArray[0].duration) propArray.shift();
		}
	}
	return properties;
};
var JSAnimation = class extends Timer {
	/**
	* @param {TargetsParam} targets
	* @param {AnimationParams} parameters
	* @param {Timeline} [parent]
	* @param {Number} [parentPosition]
	* @param {Boolean} [fastSet=false]
	* @param {Number} [index=0]
	* @param {Number} [length=0]
	*/
	constructor(targets, parameters, parent, parentPosition, fastSet = false, index = 0, length = 0) {
		super(parameters, parent, parentPosition);
		++JSAnimationId;
		const parsedTargets = registerTargets(targets);
		const targetsLength = parsedTargets.length;
		const kfParams = parameters.keyframes;
		const params = kfParams ? mergeObjects(generateKeyframes(kfParams, parameters), parameters) : parameters;
		const { id, delay, duration, ease, playbackEase, modifier, composition, onRender } = params;
		const animDefaults = parent ? parent.defaults : globals.defaults;
		const animEase = setValue(ease, animDefaults.ease);
		const animPlaybackEase = setValue(playbackEase, animDefaults.playbackEase);
		const parsedAnimPlaybackEase = animPlaybackEase ? parseEase(animPlaybackEase) : null;
		const hasSpring = !isUnd(
			/** @type {Spring} */
			animEase.ease
		);
		const tEasing = hasSpring ? animEase.ease : setValue(ease, parsedAnimPlaybackEase ? "linear" : animDefaults.ease);
		const tDuration = hasSpring ? animEase.settlingDuration : setValue(duration, animDefaults.duration);
		const tDelay = setValue(delay, animDefaults.delay);
		const tModifier = modifier || animDefaults.modifier;
		const tComposition = isUnd(composition) && targetsLength >= 1e3 ? compositionTypes.none : !isUnd(composition) ? composition : animDefaults.composition;
		const absoluteOffsetTime = this._offset + (parent ? parent._offset : 0);
		if (hasSpring) /** @type {Spring} */ animEase.parent = this;
		let iterationDuration = NaN;
		let iterationDelay = NaN;
		let animationAnimationLength = 0;
		let shouldTriggerRender = 0;
		for (let targetIndex = 0; targetIndex < targetsLength; targetIndex++) {
			const target = parsedTargets[targetIndex];
			const ti = index || targetIndex;
			const tl = length || targetsLength;
			let lastTransformGroupIndex = NaN;
			let lastTransformGroupLength = NaN;
			for (let p in params) if (isKey(p)) {
				const tweenType = getTweenType(target, p);
				const propName = sanitizePropertyName(p, target, tweenType);
				let propValue = params[p];
				const isPropValueArray = isArr(propValue);
				if (fastSet && !isPropValueArray) {
					fastSetValuesArray[0] = propValue;
					fastSetValuesArray[1] = propValue;
					propValue = fastSetValuesArray;
				}
				if (isPropValueArray) {
					const arrayLength = propValue.length;
					const isNotObjectValue = !isObj(propValue[0]);
					if (arrayLength === 2 && isNotObjectValue) {
						keyObjectTarget.to = propValue;
						keyframesTargetArray[0] = keyObjectTarget;
						keyframes = keyframesTargetArray;
					} else if (arrayLength > 2 && isNotObjectValue) {
						keyframes = [];
						/** @type {Array.<Number>} */ propValue.forEach((v, i) => {
							if (!i) fastSetValuesArray[0] = v;
							else if (i === 1) {
								fastSetValuesArray[1] = v;
								keyframes.push(fastSetValuesArray);
							} else keyframes.push(v);
						});
					} else keyframes = propValue;
				} else {
					keyframesTargetArray[0] = propValue;
					keyframes = keyframesTargetArray;
				}
				let siblings = null;
				let prevTween = null;
				let firstTweenChangeStartTime = NaN;
				let lastTweenChangeEndTime = 0;
				let tweenIndex = 0;
				for (let l = keyframes.length; tweenIndex < l; tweenIndex++) {
					const keyframe = keyframes[tweenIndex];
					if (isObj(keyframe)) key = keyframe;
					else {
						keyObjectTarget.to = keyframe;
						key = keyObjectTarget;
					}
					toFunctionStore.func = null;
					fromFunctionStore.func = null;
					const computedToValue = getFunctionValue(key.to, target, ti, tl, toFunctionStore);
					let tweenToValue;
					if (isObj(computedToValue) && !isUnd(computedToValue.to)) {
						key = computedToValue;
						tweenToValue = computedToValue.to;
					} else tweenToValue = computedToValue;
					const tweenFromValue = getFunctionValue(key.from, target, ti, tl);
					const easeToParse = key.ease || tEasing;
					const easeFunctionResult = getFunctionValue(easeToParse, target, ti, tl);
					const keyEasing = isFnc(easeFunctionResult) || isStr(easeFunctionResult) ? easeFunctionResult : easeToParse;
					const hasSpring = !isUnd(keyEasing) && !isUnd(
						/** @type {Spring} */
						keyEasing.ease
					);
					const tweenEasing = hasSpring ? keyEasing.ease : keyEasing;
					const tweenDuration = hasSpring ? keyEasing.settlingDuration : getFunctionValue(setValue(key.duration, l > 1 ? getFunctionValue(tDuration, target, ti, tl) / l : tDuration), target, ti, tl);
					const tweenDelay = getFunctionValue(setValue(key.delay, !tweenIndex ? tDelay : 0), target, ti, tl);
					const computedComposition = getFunctionValue(setValue(key.composition, tComposition), target, ti, tl);
					const tweenComposition = isNum(computedComposition) ? computedComposition : compositionTypes[computedComposition];
					const tweenModifier = key.modifier || tModifier;
					const hasFromvalue = !isUnd(tweenFromValue);
					const hasToValue = !isUnd(tweenToValue);
					const isFromToArray = isArr(tweenToValue);
					const isFromToValue = isFromToArray || hasFromvalue && hasToValue;
					const tweenStartTime = prevTween ? lastTweenChangeEndTime + tweenDelay : tweenDelay;
					const absoluteStartTime = round(absoluteOffsetTime + tweenStartTime, 12);
					if (!shouldTriggerRender && (hasFromvalue || isFromToArray)) shouldTriggerRender = 1;
					let prevSibling = prevTween;
					if (tweenComposition !== compositionTypes.none) {
						if (!siblings) siblings = getTweenSiblings(target, propName);
						let nextSibling = siblings._head;
						while (nextSibling && !nextSibling._isOverridden && nextSibling._absoluteStartTime <= absoluteStartTime) {
							prevSibling = nextSibling;
							nextSibling = nextSibling._nextRep;
							if (nextSibling && nextSibling._absoluteStartTime >= absoluteStartTime) while (nextSibling) {
								overrideTween(nextSibling);
								nextSibling = nextSibling._nextRep;
							}
						}
					}
					if (isFromToValue) {
						decomposeRawValue(isFromToArray ? getFunctionValue(tweenToValue[0], target, ti, tl, fromFunctionStore) : tweenFromValue, fromTargetObject);
						decomposeRawValue(isFromToArray ? getFunctionValue(tweenToValue[1], target, ti, tl, toFunctionStore) : tweenToValue, toTargetObject);
						const originalValue = getOriginalAnimatableValue(target, propName, tweenType, inlineStylesStore);
						if (fromTargetObject.t === valueTypes.NUMBER) if (prevSibling) {
							if (prevSibling._valueType === valueTypes.UNIT) {
								fromTargetObject.t = valueTypes.UNIT;
								fromTargetObject.u = prevSibling._unit;
							}
						} else {
							decomposeRawValue(originalValue, decomposedOriginalValue);
							if (decomposedOriginalValue.t === valueTypes.UNIT) {
								fromTargetObject.t = valueTypes.UNIT;
								fromTargetObject.u = decomposedOriginalValue.u;
							}
						}
					} else {
						if (hasToValue) decomposeRawValue(tweenToValue, toTargetObject);
						else if (prevTween) decomposeTweenValue(prevTween, toTargetObject);
						else decomposeRawValue(parent && prevSibling && prevSibling.parent.parent === parent ? prevSibling._value : getOriginalAnimatableValue(target, propName, tweenType, inlineStylesStore), toTargetObject);
						if (hasFromvalue) decomposeRawValue(tweenFromValue, fromTargetObject);
						else if (prevTween) decomposeTweenValue(prevTween, fromTargetObject);
						else decomposeRawValue(parent && prevSibling && prevSibling.parent.parent === parent ? prevSibling._value : getOriginalAnimatableValue(target, propName, tweenType, inlineStylesStore), fromTargetObject);
					}
					if (fromTargetObject.o) fromTargetObject.n = getRelativeValue(!prevSibling ? decomposeRawValue(getOriginalAnimatableValue(target, propName, tweenType, inlineStylesStore), decomposedOriginalValue).n : prevSibling._toNumber, fromTargetObject.n, fromTargetObject.o);
					if (toTargetObject.o) toTargetObject.n = getRelativeValue(fromTargetObject.n, toTargetObject.n, toTargetObject.o);
					if (fromTargetObject.t !== toTargetObject.t) {
						if (fromTargetObject.t === valueTypes.COMPLEX || toTargetObject.t === valueTypes.COMPLEX) {
							const complexValue = fromTargetObject.t === valueTypes.COMPLEX ? fromTargetObject : toTargetObject;
							const notComplexValue = fromTargetObject.t === valueTypes.COMPLEX ? toTargetObject : fromTargetObject;
							notComplexValue.t = valueTypes.COMPLEX;
							notComplexValue.s = cloneArray(complexValue.s);
							notComplexValue.d = complexValue.d.map(() => notComplexValue.n);
						} else if (fromTargetObject.t === valueTypes.UNIT || toTargetObject.t === valueTypes.UNIT) {
							const unitValue = fromTargetObject.t === valueTypes.UNIT ? fromTargetObject : toTargetObject;
							const notUnitValue = fromTargetObject.t === valueTypes.UNIT ? toTargetObject : fromTargetObject;
							notUnitValue.t = valueTypes.UNIT;
							notUnitValue.u = unitValue.u;
						} else if (fromTargetObject.t === valueTypes.COLOR || toTargetObject.t === valueTypes.COLOR) {
							const colorValue = fromTargetObject.t === valueTypes.COLOR ? fromTargetObject : toTargetObject;
							const notColorValue = fromTargetObject.t === valueTypes.COLOR ? toTargetObject : fromTargetObject;
							notColorValue.t = valueTypes.COLOR;
							notColorValue.s = colorValue.s;
							notColorValue.d = [
								0,
								0,
								0,
								1
							];
						}
					}
					if (fromTargetObject.u !== toTargetObject.u) {
						let valueToConvert = toTargetObject.u ? fromTargetObject : toTargetObject;
						valueToConvert = convertValueUnit(target, valueToConvert, toTargetObject.u ? toTargetObject.u : fromTargetObject.u, false);
					}
					if (toTargetObject.d && fromTargetObject.d && toTargetObject.d.length !== fromTargetObject.d.length) {
						const longestValue = fromTargetObject.d.length > toTargetObject.d.length ? fromTargetObject : toTargetObject;
						const shortestValue = longestValue === fromTargetObject ? toTargetObject : fromTargetObject;
						shortestValue.d = longestValue.d.map((_, i) => isUnd(shortestValue.d[i]) ? 0 : shortestValue.d[i]);
						shortestValue.s = cloneArray(longestValue.s);
					}
					const tweenUpdateDuration = round(+tweenDuration || 1e-11, 12);
					let inlineValue = inlineStylesStore[propName];
					if (!isNil(inlineValue)) inlineStylesStore[propName] = null;
					/** @type {Tween} */
					const tween = {
						parent: this,
						id: tweenId++,
						property: propName,
						target,
						_value: null,
						_toFunc: toFunctionStore.func,
						_fromFunc: fromFunctionStore.func,
						_ease: parseEase(tweenEasing),
						_fromNumbers: cloneArray(fromTargetObject.d),
						_toNumbers: cloneArray(toTargetObject.d),
						_strings: cloneArray(toTargetObject.s),
						_fromNumber: fromTargetObject.n,
						_toNumber: toTargetObject.n,
						_numbers: cloneArray(fromTargetObject.d),
						_number: fromTargetObject.n,
						_unit: toTargetObject.u,
						_modifier: tweenModifier,
						_currentTime: 0,
						_startTime: tweenStartTime,
						_delay: +tweenDelay,
						_updateDuration: tweenUpdateDuration,
						_changeDuration: tweenUpdateDuration,
						_absoluteStartTime: absoluteStartTime,
						_tweenType: tweenType,
						_valueType: toTargetObject.t,
						_composition: tweenComposition,
						_isOverlapped: 0,
						_isOverridden: 0,
						_renderTransforms: 0,
						_inlineValue: inlineValue,
						_prevRep: null,
						_nextRep: null,
						_prevAdd: null,
						_nextAdd: null,
						_prev: null,
						_next: null
					};
					if (tweenComposition !== compositionTypes.none) composeTween(tween, siblings);
					if (isNaN(firstTweenChangeStartTime)) firstTweenChangeStartTime = tween._startTime;
					lastTweenChangeEndTime = round(tweenStartTime + tweenUpdateDuration, 12);
					prevTween = tween;
					animationAnimationLength++;
					addChild(this, tween);
				}
				if (isNaN(iterationDelay) || firstTweenChangeStartTime < iterationDelay) iterationDelay = firstTweenChangeStartTime;
				if (isNaN(iterationDuration) || lastTweenChangeEndTime > iterationDuration) iterationDuration = lastTweenChangeEndTime;
				if (tweenType === tweenTypes.TRANSFORM) {
					lastTransformGroupIndex = animationAnimationLength - tweenIndex;
					lastTransformGroupLength = animationAnimationLength;
				}
			}
			if (!isNaN(lastTransformGroupIndex)) {
				let i = 0;
				forEachChildren(this, (tween) => {
					if (i >= lastTransformGroupIndex && i < lastTransformGroupLength) {
						tween._renderTransforms = 1;
						if (tween._composition === compositionTypes.blend) forEachChildren(additive.animation, (additiveTween) => {
							if (additiveTween.id === tween.id) additiveTween._renderTransforms = 1;
						});
					}
					i++;
				});
			}
		}
		if (!targetsLength) console.warn(`No target found. Make sure the element you're trying to animate is accessible before creating your animation.`);
		if (iterationDelay) {
			forEachChildren(this, (tween) => {
				if (!(tween._startTime - tween._delay)) tween._delay -= iterationDelay;
				tween._startTime -= iterationDelay;
			});
			iterationDuration -= iterationDelay;
		} else iterationDelay = 0;
		if (!iterationDuration) {
			iterationDuration = minValue;
			this.iterationCount = 0;
		}
		/** @type {TargetsArray} */
		this.targets = parsedTargets;
		/** @type {String|Number} */
		this.id = !isUnd(id) ? id : JSAnimationId;
		/** @type {Number} */
		this.duration = iterationDuration === 1e-11 ? minValue : clampInfinity((iterationDuration + this._loopDelay) * this.iterationCount - this._loopDelay) || 1e-11;
		/** @type {Callback<this>} */
		this.onRender = onRender || animDefaults.onRender;
		/** @type {EasingFunction} */
		this._ease = parsedAnimPlaybackEase;
		/** @type {Number} */
		this._delay = iterationDelay;
		/** @type {Number} */
		this.iterationDuration = iterationDuration;
		if (!this._autoplay && shouldTriggerRender) this.onRender(this);
	}
	/**
	* @param  {Number} newDuration
	* @return {this}
	*/
	stretch(newDuration) {
		const currentDuration = this.duration;
		if (currentDuration === normalizeTime(newDuration)) return this;
		const timeScale = newDuration / currentDuration;
		forEachChildren(this, (tween) => {
			tween._updateDuration = normalizeTime(tween._updateDuration * timeScale);
			tween._changeDuration = normalizeTime(tween._changeDuration * timeScale);
			tween._currentTime *= timeScale;
			tween._startTime *= timeScale;
			tween._absoluteStartTime *= timeScale;
		});
		return super.stretch(newDuration);
	}
	/**
	* @return {this}
	*/
	refresh() {
		forEachChildren(this, (tween) => {
			const toFunc = tween._toFunc;
			const fromFunc = tween._fromFunc;
			if (toFunc || fromFunc) {
				if (fromFunc) {
					decomposeRawValue(fromFunc(), fromTargetObject);
					if (fromTargetObject.u !== tween._unit && tween.target[isDomSymbol]) convertValueUnit(tween.target, fromTargetObject, tween._unit, true);
					tween._fromNumbers = cloneArray(fromTargetObject.d);
					tween._fromNumber = fromTargetObject.n;
				} else if (toFunc) {
					decomposeRawValue(getOriginalAnimatableValue(tween.target, tween.property, tween._tweenType), decomposedOriginalValue);
					tween._fromNumbers = cloneArray(decomposedOriginalValue.d);
					tween._fromNumber = decomposedOriginalValue.n;
				}
				if (toFunc) {
					decomposeRawValue(toFunc(), toTargetObject);
					tween._toNumbers = cloneArray(toTargetObject.d);
					tween._strings = cloneArray(toTargetObject.s);
					tween._toNumber = toTargetObject.o ? getRelativeValue(tween._fromNumber, toTargetObject.n, toTargetObject.o) : toTargetObject.n;
				}
			}
		});
		if (this.duration === 1e-11) this.restart();
		return this;
	}
	/**
	* Cancel the animation and revert all the values affected by this animation to their original state
	* @return {this}
	*/
	revert() {
		super.revert();
		return cleanInlineStyles(this);
	}
	/**
	* @typedef {this & {then: null}} ResolvedJSAnimation
	*/
	/**
	* @param  {Callback<ResolvedJSAnimation>} [callback]
	* @return Promise<this>
	*/
	then(callback) {
		return super.then(callback);
	}
};
/**
* @param {TargetsParam} targets
* @param {AnimationParams} parameters
* @return {JSAnimation}
*/
var animate = (targets, parameters) => new JSAnimation(targets, parameters, null, 0, false).init();
//#endregion
export { useElementSize as A, promiseTimeout as B, globals as C, tickModes as D, relativeValuesExecRgx as E, useRafFn as F, tryOnScopeDispose as H, useWindowSize as I, createEventHook as L, useFps as M, useIntersectionObserver as N, unrefElement as O, useMemory as P, createInjectionState as R, stringStartsWith as S, minValue as T, tryOnUnmounted as U, refDebounced as V, useTimeout as W, isObj as _, Timer as a, mergeObjects as b, tick as c, addChild as d, clampInfinity as f, isNum as g, isNil as h, parseTargets as i, useEventListener as j, useDevicePixelRatio as k, getRelativeValue as l, isFnc as m, animate as n, removeTargetsFromRenderable as o, forEachChildren as p, parseEase as r, cleanInlineStyles as s, JSAnimation as t, setValue as u, isStr as v, compositionTypes as w, normalizeTime as x, isUnd as y, isObject as z };
