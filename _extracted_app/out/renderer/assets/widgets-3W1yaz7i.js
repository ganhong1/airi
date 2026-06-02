import { $ as resolveDynamicComponent, A as defineComponent, B as nextTick, C as createCommentVNode, D as createTextVNode, Et as toRaw, F as inject, Ft as normalizeStyle, G as onUnmounted, H as onBeforeUnmount, It as toDisplayString, L as mergeDefaults, M as guardReactiveProps, N as h, Nt as normalizeClass, O as createVNode, Ot as toRefs, Pt as normalizeProps, R as mergeModels, S as createBlock, St as ref, W as onMounted, X as renderSlot, Y as renderList, _t as isRef, b as computed, bt as reactive, dt as withDirectives, et as toHandlers, f as withKeys, h as Fragment, it as useSlots, j as getCurrentInstance, jt as unref, l as vModelSelect, ot as watch, p as withModifiers, q as openBlock, rt as useModel, st as watchEffect, ut as withCtx, w as createElementBlock, x as createBaseVNode, z as mergeProps } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { N as useIntersectionObserver, O as unrefElement, U as tryOnUnmounted, j as useEventListener, z as isObject$1 } from "./animation-tyD7eYjS.js";
import { t as defu } from "./defu-B7cNNfTI.js";
import { o as useRoute, s as useRouter } from "./vue-router-CDAOT5pG.js";
import { $ as Primitive, A as RovingFocusGroup_default, B as FIRST_LAST_KEYS, F as PopperRoot_default, G as getOpenState, H as LAST_KEYS, J as FocusScope_default, K as isMouseEvent, L as VisuallyHidden_default, M as PopperContentPropsDefaultValue, N as PopperContent_default, P as PopperAnchor_default, R as useCollection, U as SELECTION_KEYS, V as ITEM_SELECT, W as focusFirst, Y as DismissableLayer_default, at as useForwardPropsEmits, d as collapsible_default, dt as useDirection, et as Presence_default, ft as useBodyScrollLock, it as useHideOthers, j as PopperArrow_default, lt as useFocusGuards, mt as createContext, ot as useForwardProps, pt as getActiveElement, q as isPointerInGraceArea, rt as useId, st as useForwardExpose, tt as useTypeahead, ut as useEmitAsProps, z as Teleport_default } from "./src-B9AWYGn3.js";
import { A as createSharedComposable, N as reactiveOmit, O as createEventHook, P as refAutoReset, R as tryOnScopeDispose, U as useTimeoutFn, h as useEventListener$1, w as useVModel } from "./dist-BtQB_GF6.js";
import { a as DialogRoot_default, i as DialogContent_default, o as injectDialogRootContext, r as DialogOverlay_default } from "./DialogTitle-wcu4825U.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { p as useEventListener$2 } from "./dist-DIYAkTi9.js";
import { a as DEFAULT_THEME_COLORS_HUE, d as convertHsvToRgb, l as formatHex8, t as useSettings, u as convertRgbToHsv } from "./settings-CiQYUc5J.js";
//#region ../../node_modules/.pnpm/framesync@6.1.2/node_modules/framesync/dist/es/on-next-frame.mjs
var defaultTimestep = 1 / 60 * 1e3;
var getCurrentTime = typeof performance !== "undefined" ? () => performance.now() : () => Date.now();
var onNextFrame = typeof window !== "undefined" ? (callback) => window.requestAnimationFrame(callback) : (callback) => setTimeout(() => callback(getCurrentTime()), defaultTimestep);
//#endregion
//#region ../../node_modules/.pnpm/framesync@6.1.2/node_modules/framesync/dist/es/create-render-step.mjs
function createRenderStep(runNextFrame) {
	let toRun = [];
	let toRunNextFrame = [];
	let numToRun = 0;
	let isProcessing = false;
	let flushNextFrame = false;
	const toKeepAlive = /* @__PURE__ */ new WeakSet();
	const step = {
		schedule: (callback, keepAlive = false, immediate = false) => {
			const addToCurrentFrame = immediate && isProcessing;
			const buffer = addToCurrentFrame ? toRun : toRunNextFrame;
			if (keepAlive) toKeepAlive.add(callback);
			if (buffer.indexOf(callback) === -1) {
				buffer.push(callback);
				if (addToCurrentFrame && isProcessing) numToRun = toRun.length;
			}
			return callback;
		},
		cancel: (callback) => {
			const index = toRunNextFrame.indexOf(callback);
			if (index !== -1) toRunNextFrame.splice(index, 1);
			toKeepAlive.delete(callback);
		},
		process: (frameData) => {
			if (isProcessing) {
				flushNextFrame = true;
				return;
			}
			isProcessing = true;
			[toRun, toRunNextFrame] = [toRunNextFrame, toRun];
			toRunNextFrame.length = 0;
			numToRun = toRun.length;
			if (numToRun) for (let i = 0; i < numToRun; i++) {
				const callback = toRun[i];
				callback(frameData);
				if (toKeepAlive.has(callback)) {
					step.schedule(callback);
					runNextFrame();
				}
			}
			isProcessing = false;
			if (flushNextFrame) {
				flushNextFrame = false;
				step.process(frameData);
			}
		}
	};
	return step;
}
//#endregion
//#region ../../node_modules/.pnpm/framesync@6.1.2/node_modules/framesync/dist/es/index.mjs
var maxElapsed = 40;
var useDefaultElapsed = true;
var runNextFrame = false;
var isProcessing = false;
var frame = {
	delta: 0,
	timestamp: 0
};
var stepsOrder = [
	"read",
	"update",
	"preRender",
	"render",
	"postRender"
];
var steps = stepsOrder.reduce((acc, key) => {
	acc[key] = createRenderStep(() => runNextFrame = true);
	return acc;
}, {});
var sync = stepsOrder.reduce((acc, key) => {
	const step = steps[key];
	acc[key] = (process, keepAlive = false, immediate = false) => {
		if (!runNextFrame) startLoop();
		return step.schedule(process, keepAlive, immediate);
	};
	return acc;
}, {});
var cancelSync = stepsOrder.reduce((acc, key) => {
	acc[key] = steps[key].cancel;
	return acc;
}, {});
stepsOrder.reduce((acc, key) => {
	acc[key] = () => steps[key].process(frame);
	return acc;
}, {});
var processStep = (stepId) => steps[stepId].process(frame);
var processFrame = (timestamp) => {
	runNextFrame = false;
	frame.delta = useDefaultElapsed ? defaultTimestep : Math.max(Math.min(timestamp - frame.timestamp, maxElapsed), 1);
	frame.timestamp = timestamp;
	isProcessing = true;
	stepsOrder.forEach(processStep);
	isProcessing = false;
	if (runNextFrame) {
		useDefaultElapsed = false;
		onNextFrame(processFrame);
	}
};
var startLoop = () => {
	runNextFrame = true;
	useDefaultElapsed = true;
	if (!isProcessing) onNextFrame(processFrame);
};
var getFrameData = () => frame;
//#endregion
//#region ../../node_modules/.pnpm/tslib@2.4.0/node_modules/tslib/tslib.es6.js
function __rest(s, e) {
	var t = {};
	for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
	if (s != null && typeof Object.getOwnPropertySymbols === "function") {
		for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
	}
	return t;
}
//#endregion
//#region ../../node_modules/.pnpm/hey-listen@1.0.8/node_modules/hey-listen/dist/hey-listen.es.js
var warning = function() {};
var invariant = function() {};
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/utils/clamp.mjs
var clamp$1 = (min, max, v) => Math.min(Math.max(v, min), max);
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/animations/utils/find-spring.mjs
var safeMin = .001;
var minDuration = .01;
var minDamping = .05;
function findSpring({ duration = 800, bounce = .25, velocity = 0, mass = 1 }) {
	let envelope;
	let derivative;
	warning(duration <= 10 * 1e3, "Spring duration must be 10 seconds or less");
	let dampingRatio = 1 - bounce;
	dampingRatio = clamp$1(minDamping, 1, dampingRatio);
	duration = clamp$1(minDuration, 10, duration / 1e3);
	if (dampingRatio < 1) {
		envelope = (undampedFreq) => {
			const exponentialDecay = undampedFreq * dampingRatio;
			const delta = exponentialDecay * duration;
			const a = exponentialDecay - velocity;
			const b = calcAngularFreq(undampedFreq, dampingRatio);
			const c = Math.exp(-delta);
			return safeMin - a / b * c;
		};
		derivative = (undampedFreq) => {
			const delta = undampedFreq * dampingRatio * duration;
			const d = delta * velocity + velocity;
			const e = Math.pow(dampingRatio, 2) * Math.pow(undampedFreq, 2) * duration;
			const f = Math.exp(-delta);
			const g = calcAngularFreq(Math.pow(undampedFreq, 2), dampingRatio);
			return (-envelope(undampedFreq) + safeMin > 0 ? -1 : 1) * ((d - e) * f) / g;
		};
	} else {
		envelope = (undampedFreq) => {
			const a = Math.exp(-undampedFreq * duration);
			const b = (undampedFreq - velocity) * duration + 1;
			return -safeMin + a * b;
		};
		derivative = (undampedFreq) => {
			return Math.exp(-undampedFreq * duration) * ((velocity - undampedFreq) * (duration * duration));
		};
	}
	const initialGuess = 5 / duration;
	const undampedFreq = approximateRoot(envelope, derivative, initialGuess);
	duration = duration * 1e3;
	if (isNaN(undampedFreq)) return {
		stiffness: 100,
		damping: 10,
		duration
	};
	else {
		const stiffness = Math.pow(undampedFreq, 2) * mass;
		return {
			stiffness,
			damping: dampingRatio * 2 * Math.sqrt(mass * stiffness),
			duration
		};
	}
}
var rootIterations = 12;
function approximateRoot(envelope, derivative, initialGuess) {
	let result = initialGuess;
	for (let i = 1; i < rootIterations; i++) result = result - envelope(result) / derivative(result);
	return result;
}
function calcAngularFreq(undampedFreq, dampingRatio) {
	return undampedFreq * Math.sqrt(1 - dampingRatio * dampingRatio);
}
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/animations/generators/spring.mjs
var durationKeys = ["duration", "bounce"];
var physicsKeys = [
	"stiffness",
	"damping",
	"mass"
];
function isSpringType(options, keys) {
	return keys.some((key) => options[key] !== void 0);
}
function getSpringOptions(options) {
	let springOptions = Object.assign({
		velocity: 0,
		stiffness: 100,
		damping: 10,
		mass: 1,
		isResolvedFromDuration: false
	}, options);
	if (!isSpringType(options, physicsKeys) && isSpringType(options, durationKeys)) {
		const derived = findSpring(options);
		springOptions = Object.assign(Object.assign(Object.assign({}, springOptions), derived), {
			velocity: 0,
			mass: 1
		});
		springOptions.isResolvedFromDuration = true;
	}
	return springOptions;
}
function spring(_a) {
	var { from = 0, to = 1, restSpeed = 2, restDelta } = _a, options = __rest(_a, [
		"from",
		"to",
		"restSpeed",
		"restDelta"
	]);
	const state = {
		done: false,
		value: from
	};
	let { stiffness, damping, mass, velocity, duration, isResolvedFromDuration } = getSpringOptions(options);
	let resolveSpring = zero;
	let resolveVelocity = zero;
	function createSpring() {
		const initialVelocity = velocity ? -(velocity / 1e3) : 0;
		const initialDelta = to - from;
		const dampingRatio = damping / (2 * Math.sqrt(stiffness * mass));
		const undampedAngularFreq = Math.sqrt(stiffness / mass) / 1e3;
		if (restDelta === void 0) restDelta = Math.min(Math.abs(to - from) / 100, .4);
		if (dampingRatio < 1) {
			const angularFreq = calcAngularFreq(undampedAngularFreq, dampingRatio);
			resolveSpring = (t) => {
				const envelope = Math.exp(-dampingRatio * undampedAngularFreq * t);
				return to - envelope * ((initialVelocity + dampingRatio * undampedAngularFreq * initialDelta) / angularFreq * Math.sin(angularFreq * t) + initialDelta * Math.cos(angularFreq * t));
			};
			resolveVelocity = (t) => {
				const envelope = Math.exp(-dampingRatio * undampedAngularFreq * t);
				return dampingRatio * undampedAngularFreq * envelope * (Math.sin(angularFreq * t) * (initialVelocity + dampingRatio * undampedAngularFreq * initialDelta) / angularFreq + initialDelta * Math.cos(angularFreq * t)) - envelope * (Math.cos(angularFreq * t) * (initialVelocity + dampingRatio * undampedAngularFreq * initialDelta) - angularFreq * initialDelta * Math.sin(angularFreq * t));
			};
		} else if (dampingRatio === 1) resolveSpring = (t) => to - Math.exp(-undampedAngularFreq * t) * (initialDelta + (initialVelocity + undampedAngularFreq * initialDelta) * t);
		else {
			const dampedAngularFreq = undampedAngularFreq * Math.sqrt(dampingRatio * dampingRatio - 1);
			resolveSpring = (t) => {
				const envelope = Math.exp(-dampingRatio * undampedAngularFreq * t);
				const freqForT = Math.min(dampedAngularFreq * t, 300);
				return to - envelope * ((initialVelocity + dampingRatio * undampedAngularFreq * initialDelta) * Math.sinh(freqForT) + dampedAngularFreq * initialDelta * Math.cosh(freqForT)) / dampedAngularFreq;
			};
		}
	}
	createSpring();
	return {
		next: (t) => {
			const current = resolveSpring(t);
			if (!isResolvedFromDuration) {
				const currentVelocity = resolveVelocity(t) * 1e3;
				const isBelowVelocityThreshold = Math.abs(currentVelocity) <= restSpeed;
				const isBelowDisplacementThreshold = Math.abs(to - current) <= restDelta;
				state.done = isBelowVelocityThreshold && isBelowDisplacementThreshold;
			} else state.done = t >= duration;
			state.value = state.done ? to : current;
			return state;
		},
		flipTarget: () => {
			velocity = -velocity;
			[from, to] = [to, from];
			createSpring();
		}
	};
}
spring.needsInterpolation = (a, b) => typeof a === "string" || typeof b === "string";
var zero = (_t) => 0;
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/utils/progress.mjs
var progress = (from, to, value) => {
	const toFromDifference = to - from;
	return toFromDifference === 0 ? 1 : (value - from) / toFromDifference;
};
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/utils/mix.mjs
var mix = (from, to, progress) => -progress * from + progress * to + from;
//#endregion
//#region ../../node_modules/.pnpm/style-value-types@5.1.2/node_modules/style-value-types/dist/es/utils.mjs
var clamp = (min, max) => (v) => Math.max(Math.min(v, max), min);
var sanitize = (v) => v % 1 ? Number(v.toFixed(5)) : v;
var floatRegex = /(-)?([\d]*\.?[\d])+/g;
var colorRegex = /(#[0-9a-f]{6}|#[0-9a-f]{3}|#(?:[0-9a-f]{2}){2,4}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))/gi;
var singleColorRegex = /^(#[0-9a-f]{3}|#(?:[0-9a-f]{2}){2,4}|(rgb|hsl)a?\((-?[\d\.]+%?[,\s]+){2}(-?[\d\.]+%?)\s*[\,\/]?\s*[\d\.]*%?\))$/i;
function isString(v) {
	return typeof v === "string";
}
//#endregion
//#region ../../node_modules/.pnpm/style-value-types@5.1.2/node_modules/style-value-types/dist/es/numbers/index.mjs
var number = {
	test: (v) => typeof v === "number",
	parse: parseFloat,
	transform: (v) => v
};
var alpha = Object.assign(Object.assign({}, number), { transform: clamp(0, 1) });
var scale = Object.assign(Object.assign({}, number), { default: 1 });
//#endregion
//#region ../../node_modules/.pnpm/style-value-types@5.1.2/node_modules/style-value-types/dist/es/numbers/units.mjs
var createUnitType = (unit) => ({
	test: (v) => isString(v) && v.endsWith(unit) && v.split(" ").length === 1,
	parse: parseFloat,
	transform: (v) => `${v}${unit}`
});
var degrees = createUnitType("deg");
var percent = createUnitType("%");
var px = createUnitType("px");
createUnitType("vh");
createUnitType("vw");
var progressPercentage = Object.assign(Object.assign({}, percent), {
	parse: (v) => percent.parse(v) / 100,
	transform: (v) => percent.transform(v * 100)
});
//#endregion
//#region ../../node_modules/.pnpm/style-value-types@5.1.2/node_modules/style-value-types/dist/es/color/utils.mjs
var isColorString = (type, testProp) => (v) => {
	return Boolean(isString(v) && singleColorRegex.test(v) && v.startsWith(type) || testProp && Object.prototype.hasOwnProperty.call(v, testProp));
};
var splitColor = (aName, bName, cName) => (v) => {
	if (!isString(v)) return v;
	const [a, b, c, alpha] = v.match(floatRegex);
	return {
		[aName]: parseFloat(a),
		[bName]: parseFloat(b),
		[cName]: parseFloat(c),
		alpha: alpha !== void 0 ? parseFloat(alpha) : 1
	};
};
//#endregion
//#region ../../node_modules/.pnpm/style-value-types@5.1.2/node_modules/style-value-types/dist/es/color/hsla.mjs
var hsla = {
	test: isColorString("hsl", "hue"),
	parse: splitColor("hue", "saturation", "lightness"),
	transform: ({ hue, saturation, lightness, alpha: alpha$1 = 1 }) => {
		return "hsla(" + Math.round(hue) + ", " + percent.transform(sanitize(saturation)) + ", " + percent.transform(sanitize(lightness)) + ", " + sanitize(alpha.transform(alpha$1)) + ")";
	}
};
//#endregion
//#region ../../node_modules/.pnpm/style-value-types@5.1.2/node_modules/style-value-types/dist/es/color/rgba.mjs
var clampRgbUnit = clamp(0, 255);
var rgbUnit = Object.assign(Object.assign({}, number), { transform: (v) => Math.round(clampRgbUnit(v)) });
var rgba = {
	test: isColorString("rgb", "red"),
	parse: splitColor("red", "green", "blue"),
	transform: ({ red, green, blue, alpha: alpha$1 = 1 }) => "rgba(" + rgbUnit.transform(red) + ", " + rgbUnit.transform(green) + ", " + rgbUnit.transform(blue) + ", " + sanitize(alpha.transform(alpha$1)) + ")"
};
//#endregion
//#region ../../node_modules/.pnpm/style-value-types@5.1.2/node_modules/style-value-types/dist/es/color/hex.mjs
function parseHex(v) {
	let r = "";
	let g = "";
	let b = "";
	let a = "";
	if (v.length > 5) {
		r = v.substr(1, 2);
		g = v.substr(3, 2);
		b = v.substr(5, 2);
		a = v.substr(7, 2);
	} else {
		r = v.substr(1, 1);
		g = v.substr(2, 1);
		b = v.substr(3, 1);
		a = v.substr(4, 1);
		r += r;
		g += g;
		b += b;
		a += a;
	}
	return {
		red: parseInt(r, 16),
		green: parseInt(g, 16),
		blue: parseInt(b, 16),
		alpha: a ? parseInt(a, 16) / 255 : 1
	};
}
var hex = {
	test: isColorString("#"),
	parse: parseHex,
	transform: rgba.transform
};
//#endregion
//#region ../../node_modules/.pnpm/style-value-types@5.1.2/node_modules/style-value-types/dist/es/color/index.mjs
var color = {
	test: (v) => rgba.test(v) || hex.test(v) || hsla.test(v),
	parse: (v) => {
		if (rgba.test(v)) return rgba.parse(v);
		else if (hsla.test(v)) return hsla.parse(v);
		else return hex.parse(v);
	},
	transform: (v) => {
		return isString(v) ? v : v.hasOwnProperty("red") ? rgba.transform(v) : hsla.transform(v);
	}
};
//#endregion
//#region ../../node_modules/.pnpm/style-value-types@5.1.2/node_modules/style-value-types/dist/es/complex/index.mjs
var colorToken = "${c}";
var numberToken = "${n}";
function test(v) {
	var _a, _b, _c, _d;
	return isNaN(v) && isString(v) && ((_b = (_a = v.match(floatRegex)) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0) + ((_d = (_c = v.match(colorRegex)) === null || _c === void 0 ? void 0 : _c.length) !== null && _d !== void 0 ? _d : 0) > 0;
}
function analyse$1(v) {
	if (typeof v === "number") v = `${v}`;
	const values = [];
	let numColors = 0;
	const colors = v.match(colorRegex);
	if (colors) {
		numColors = colors.length;
		v = v.replace(colorRegex, colorToken);
		values.push(...colors.map(color.parse));
	}
	const numbers = v.match(floatRegex);
	if (numbers) {
		v = v.replace(floatRegex, numberToken);
		values.push(...numbers.map(number.parse));
	}
	return {
		values,
		numColors,
		tokenised: v
	};
}
function parse(v) {
	return analyse$1(v).values;
}
function createTransformer(v) {
	const { values, numColors, tokenised } = analyse$1(v);
	const numValues = values.length;
	return (v) => {
		let output = tokenised;
		for (let i = 0; i < numValues; i++) output = output.replace(i < numColors ? colorToken : numberToken, i < numColors ? color.transform(v[i]) : sanitize(v[i]));
		return output;
	};
}
var convertNumbersToZero = (v) => typeof v === "number" ? 0 : v;
function getAnimatableNone$1(v) {
	const parsed = parse(v);
	return createTransformer(v)(parsed.map(convertNumbersToZero));
}
var complex = {
	test,
	parse,
	createTransformer,
	getAnimatableNone: getAnimatableNone$1
};
//#endregion
//#region ../../node_modules/.pnpm/style-value-types@5.1.2/node_modules/style-value-types/dist/es/complex/filter.mjs
var maxDefaults = new Set([
	"brightness",
	"contrast",
	"saturate",
	"opacity"
]);
function applyDefaultFilter(v) {
	let [name, value] = v.slice(0, -1).split("(");
	if (name === "drop-shadow") return v;
	const [number] = value.match(floatRegex) || [];
	if (!number) return v;
	const unit = value.replace(number, "");
	let defaultValue = maxDefaults.has(name) ? 1 : 0;
	if (number !== value) defaultValue *= 100;
	return name + "(" + defaultValue + unit + ")";
}
var functionRegex = /([a-z-]*)\(.*?\)/g;
var filter = Object.assign(Object.assign({}, complex), { getAnimatableNone: (v) => {
	const functions = v.match(functionRegex);
	return functions ? functions.map(applyDefaultFilter).join(" ") : v;
} });
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/utils/hsla-to-rgba.mjs
function hueToRgb(p, q, t) {
	if (t < 0) t += 1;
	if (t > 1) t -= 1;
	if (t < 1 / 6) return p + (q - p) * 6 * t;
	if (t < 1 / 2) return q;
	if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
	return p;
}
function hslaToRgba({ hue, saturation, lightness, alpha }) {
	hue /= 360;
	saturation /= 100;
	lightness /= 100;
	let red = 0;
	let green = 0;
	let blue = 0;
	if (!saturation) red = green = blue = lightness;
	else {
		const q = lightness < .5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
		const p = 2 * lightness - q;
		red = hueToRgb(p, q, hue + 1 / 3);
		green = hueToRgb(p, q, hue);
		blue = hueToRgb(p, q, hue - 1 / 3);
	}
	return {
		red: Math.round(red * 255),
		green: Math.round(green * 255),
		blue: Math.round(blue * 255),
		alpha
	};
}
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/utils/mix-color.mjs
var mixLinearColor = (from, to, v) => {
	const fromExpo = from * from;
	const toExpo = to * to;
	return Math.sqrt(Math.max(0, v * (toExpo - fromExpo) + fromExpo));
};
var colorTypes = [
	hex,
	rgba,
	hsla
];
var getColorType = (v) => colorTypes.find((type) => type.test(v));
var notAnimatable = (color) => `'${color}' is not an animatable color. Use the equivalent color code instead.`;
var mixColor = (from, to) => {
	let fromColorType = getColorType(from);
	let toColorType = getColorType(to);
	invariant(!!fromColorType, notAnimatable(from));
	invariant(!!toColorType, notAnimatable(to));
	let fromColor = fromColorType.parse(from);
	let toColor = toColorType.parse(to);
	if (fromColorType === hsla) {
		fromColor = hslaToRgba(fromColor);
		fromColorType = rgba;
	}
	if (toColorType === hsla) {
		toColor = hslaToRgba(toColor);
		toColorType = rgba;
	}
	const blended = Object.assign({}, fromColor);
	return (v) => {
		for (const key in blended) if (key !== "alpha") blended[key] = mixLinearColor(fromColor[key], toColor[key], v);
		blended.alpha = mix(fromColor.alpha, toColor.alpha, v);
		return fromColorType.transform(blended);
	};
};
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/utils/inc.mjs
var isNum = (v) => typeof v === "number";
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/utils/pipe.mjs
var combineFunctions = (a, b) => (v) => b(a(v));
var pipe = (...transformers) => transformers.reduce(combineFunctions);
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/utils/mix-complex.mjs
function getMixer(origin, target) {
	if (isNum(origin)) return (v) => mix(origin, target, v);
	else if (color.test(origin)) return mixColor(origin, target);
	else return mixComplex(origin, target);
}
var mixArray = (from, to) => {
	const output = [...from];
	const numValues = output.length;
	const blendValue = from.map((fromThis, i) => getMixer(fromThis, to[i]));
	return (v) => {
		for (let i = 0; i < numValues; i++) output[i] = blendValue[i](v);
		return output;
	};
};
var mixObject = (origin, target) => {
	const output = Object.assign(Object.assign({}, origin), target);
	const blendValue = {};
	for (const key in output) if (origin[key] !== void 0 && target[key] !== void 0) blendValue[key] = getMixer(origin[key], target[key]);
	return (v) => {
		for (const key in blendValue) output[key] = blendValue[key](v);
		return output;
	};
};
function analyse(value) {
	const parsed = complex.parse(value);
	const numValues = parsed.length;
	let numNumbers = 0;
	let numRGB = 0;
	let numHSL = 0;
	for (let i = 0; i < numValues; i++) if (numNumbers || typeof parsed[i] === "number") numNumbers++;
	else if (parsed[i].hue !== void 0) numHSL++;
	else numRGB++;
	return {
		parsed,
		numNumbers,
		numRGB,
		numHSL
	};
}
var mixComplex = (origin, target) => {
	const template = complex.createTransformer(target);
	const originStats = analyse(origin);
	const targetStats = analyse(target);
	if (originStats.numHSL === targetStats.numHSL && originStats.numRGB === targetStats.numRGB && originStats.numNumbers >= targetStats.numNumbers) return pipe(mixArray(originStats.parsed, targetStats.parsed), template);
	else {
		warning(true, `Complex values '${origin}' and '${target}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`);
		return (p) => `${p > 0 ? target : origin}`;
	}
};
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/utils/interpolate.mjs
var mixNumber = (from, to) => (p) => mix(from, to, p);
function detectMixerFactory(v) {
	if (typeof v === "number") return mixNumber;
	else if (typeof v === "string") if (color.test(v)) return mixColor;
	else return mixComplex;
	else if (Array.isArray(v)) return mixArray;
	else if (typeof v === "object") return mixObject;
}
function createMixers(output, ease, customMixer) {
	const mixers = [];
	const mixerFactory = customMixer || detectMixerFactory(output[0]);
	const numMixers = output.length - 1;
	for (let i = 0; i < numMixers; i++) {
		let mixer = mixerFactory(output[i], output[i + 1]);
		if (ease) mixer = pipe(Array.isArray(ease) ? ease[i] : ease, mixer);
		mixers.push(mixer);
	}
	return mixers;
}
function fastInterpolate([from, to], [mixer]) {
	return (v) => mixer(progress(from, to, v));
}
function slowInterpolate(input, mixers) {
	const inputLength = input.length;
	const lastInputIndex = inputLength - 1;
	return (v) => {
		let mixerIndex = 0;
		let foundMixerIndex = false;
		if (v <= input[0]) foundMixerIndex = true;
		else if (v >= input[lastInputIndex]) {
			mixerIndex = lastInputIndex - 1;
			foundMixerIndex = true;
		}
		if (!foundMixerIndex) {
			let i = 1;
			for (; i < inputLength; i++) if (input[i] > v || i === lastInputIndex) break;
			mixerIndex = i - 1;
		}
		const progressInRange = progress(input[mixerIndex], input[mixerIndex + 1], v);
		return mixers[mixerIndex](progressInRange);
	};
}
function interpolate(input, output, { clamp: isClamp = true, ease, mixer } = {}) {
	const inputLength = input.length;
	invariant(inputLength === output.length, "Both input and output ranges must be the same length");
	invariant(!ease || !Array.isArray(ease) || ease.length === inputLength - 1, "Array of easing functions must be of length `input.length - 1`, as it applies to the transitions **between** the defined values.");
	if (input[0] > input[inputLength - 1]) {
		input = [].concat(input);
		output = [].concat(output);
		input.reverse();
		output.reverse();
	}
	const mixers = createMixers(output, ease, mixer);
	const interpolator = inputLength === 2 ? fastInterpolate(input, mixers) : slowInterpolate(input, mixers);
	return isClamp ? (v) => interpolator(clamp$1(input[0], input[inputLength - 1], v)) : interpolator;
}
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/easing/utils.mjs
var reverseEasing = (easing) => (p) => 1 - easing(1 - p);
var mirrorEasing = (easing) => (p) => p <= .5 ? easing(2 * p) / 2 : (2 - easing(2 * (1 - p))) / 2;
var createExpoIn = (power) => (p) => Math.pow(p, power);
var createBackIn = (power) => (p) => p * p * ((power + 1) * p - power);
var createAnticipate = (power) => {
	const backEasing = createBackIn(power);
	return (p) => (p *= 2) < 1 ? .5 * backEasing(p) : .5 * (2 - Math.pow(2, -10 * (p - 1)));
};
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/easing/index.mjs
var DEFAULT_OVERSHOOT_STRENGTH = 1.525;
var BOUNCE_FIRST_THRESHOLD = 4 / 11;
var BOUNCE_SECOND_THRESHOLD = 8 / 11;
var BOUNCE_THIRD_THRESHOLD = 9 / 10;
var linear = (p) => p;
var easeIn = createExpoIn(2);
var easeOut = reverseEasing(easeIn);
var easeInOut = mirrorEasing(easeIn);
var circIn = (p) => 1 - Math.sin(Math.acos(p));
var circOut = reverseEasing(circIn);
var circInOut = mirrorEasing(circOut);
var backIn = createBackIn(DEFAULT_OVERSHOOT_STRENGTH);
var backOut = reverseEasing(backIn);
var backInOut = mirrorEasing(backIn);
var anticipate = createAnticipate(DEFAULT_OVERSHOOT_STRENGTH);
var ca = 4356 / 361;
var cb = 35442 / 1805;
var cc = 16061 / 1805;
var bounceOut = (p) => {
	if (p === 1 || p === 0) return p;
	const p2 = p * p;
	return p < BOUNCE_FIRST_THRESHOLD ? 7.5625 * p2 : p < BOUNCE_SECOND_THRESHOLD ? 9.075 * p2 - 9.9 * p + 3.4 : p < BOUNCE_THIRD_THRESHOLD ? ca * p2 - cb * p + cc : 10.8 * p * p - 20.52 * p + 10.72;
};
var bounceIn = reverseEasing(bounceOut);
var bounceInOut = (p) => p < .5 ? .5 * (1 - bounceOut(1 - p * 2)) : .5 * bounceOut(p * 2 - 1) + .5;
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/animations/generators/keyframes.mjs
function defaultEasing(values, easing) {
	return values.map(() => easing || easeInOut).splice(0, values.length - 1);
}
function defaultOffset(values) {
	const numValues = values.length;
	return values.map((_value, i) => i !== 0 ? i / (numValues - 1) : 0);
}
function convertOffsetToTimes(offset, duration) {
	return offset.map((o) => o * duration);
}
function keyframes$1({ from = 0, to = 1, ease, offset, duration = 300 }) {
	const state = {
		done: false,
		value: from
	};
	const values = Array.isArray(to) ? to : [from, to];
	const times = convertOffsetToTimes(offset && offset.length === values.length ? offset : defaultOffset(values), duration);
	function createInterpolator() {
		return interpolate(times, values, { ease: Array.isArray(ease) ? ease : defaultEasing(values, ease) });
	}
	let interpolator = createInterpolator();
	return {
		next: (t) => {
			state.value = interpolator(t);
			state.done = t >= duration;
			return state;
		},
		flipTarget: () => {
			values.reverse();
			interpolator = createInterpolator();
		}
	};
}
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/animations/generators/decay.mjs
function decay({ velocity = 0, from = 0, power = .8, timeConstant = 350, restDelta = .5, modifyTarget }) {
	const state = {
		done: false,
		value: from
	};
	let amplitude = power * velocity;
	const ideal = from + amplitude;
	const target = modifyTarget === void 0 ? ideal : modifyTarget(ideal);
	if (target !== ideal) amplitude = target - from;
	return {
		next: (t) => {
			const delta = -amplitude * Math.exp(-t / timeConstant);
			state.done = !(delta > restDelta || delta < -restDelta);
			state.value = state.done ? target : target + delta;
			return state;
		},
		flipTarget: () => {}
	};
}
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/animations/utils/detect-animation-from-options.mjs
var types = {
	keyframes: keyframes$1,
	spring,
	decay
};
function detectAnimationFromOptions(config) {
	if (Array.isArray(config.to)) return keyframes$1;
	else if (types[config.type]) return types[config.type];
	const keys = new Set(Object.keys(config));
	if (keys.has("ease") || keys.has("duration") && !keys.has("dampingRatio")) return keyframes$1;
	else if (keys.has("dampingRatio") || keys.has("stiffness") || keys.has("mass") || keys.has("damping") || keys.has("restSpeed") || keys.has("restDelta")) return spring;
	return keyframes$1;
}
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/animations/utils/elapsed.mjs
function loopElapsed(elapsed, duration, delay = 0) {
	return elapsed - duration - delay;
}
function reverseElapsed(elapsed, duration, delay = 0, isForwardPlayback = true) {
	return isForwardPlayback ? loopElapsed(duration + -elapsed, duration, delay) : duration - (elapsed - duration) + delay;
}
function hasRepeatDelayElapsed(elapsed, duration, delay, isForwardPlayback) {
	return isForwardPlayback ? elapsed >= duration + delay : elapsed <= -delay;
}
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/animations/index.mjs
var framesync = (update) => {
	const passTimestamp = ({ delta }) => update(delta);
	return {
		start: () => sync.update(passTimestamp, true),
		stop: () => cancelSync.update(passTimestamp)
	};
};
function animate(_a) {
	var _b, _c;
	var { from, autoplay = true, driver = framesync, elapsed = 0, repeat: repeatMax = 0, repeatType = "loop", repeatDelay = 0, onPlay, onStop, onComplete, onRepeat, onUpdate } = _a, options = __rest(_a, [
		"from",
		"autoplay",
		"driver",
		"elapsed",
		"repeat",
		"repeatType",
		"repeatDelay",
		"onPlay",
		"onStop",
		"onComplete",
		"onRepeat",
		"onUpdate"
	]);
	let { to } = options;
	let driverControls;
	let repeatCount = 0;
	let computedDuration = options.duration;
	let latest;
	let isComplete = false;
	let isForwardPlayback = true;
	let interpolateFromNumber;
	const animator = detectAnimationFromOptions(options);
	if ((_c = (_b = animator).needsInterpolation) === null || _c === void 0 ? void 0 : _c.call(_b, from, to)) {
		interpolateFromNumber = interpolate([0, 100], [from, to], { clamp: false });
		from = 0;
		to = 100;
	}
	const animation = animator(Object.assign(Object.assign({}, options), {
		from,
		to
	}));
	function repeat() {
		repeatCount++;
		if (repeatType === "reverse") {
			isForwardPlayback = repeatCount % 2 === 0;
			elapsed = reverseElapsed(elapsed, computedDuration, repeatDelay, isForwardPlayback);
		} else {
			elapsed = loopElapsed(elapsed, computedDuration, repeatDelay);
			if (repeatType === "mirror") animation.flipTarget();
		}
		isComplete = false;
		onRepeat && onRepeat();
	}
	function complete() {
		driverControls.stop();
		onComplete && onComplete();
	}
	function update(delta) {
		if (!isForwardPlayback) delta = -delta;
		elapsed += delta;
		if (!isComplete) {
			const state = animation.next(Math.max(0, elapsed));
			latest = state.value;
			if (interpolateFromNumber) latest = interpolateFromNumber(latest);
			isComplete = isForwardPlayback ? state.done : elapsed <= 0;
		}
		onUpdate === null || onUpdate === void 0 || onUpdate(latest);
		if (isComplete) {
			if (repeatCount === 0) computedDuration !== null && computedDuration !== void 0 || (computedDuration = elapsed);
			if (repeatCount < repeatMax) hasRepeatDelayElapsed(elapsed, computedDuration, repeatDelay, isForwardPlayback) && repeat();
			else complete();
		}
	}
	function play() {
		onPlay === null || onPlay === void 0 || onPlay();
		driverControls = driver(update);
		driverControls.start();
	}
	autoplay && play();
	return { stop: () => {
		onStop === null || onStop === void 0 || onStop();
		driverControls.stop();
	} };
}
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/utils/velocity-per-second.mjs
function velocityPerSecond(velocity, frameDuration) {
	return frameDuration ? velocity * (1e3 / frameDuration) : 0;
}
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/animations/inertia.mjs
function inertia({ from = 0, velocity = 0, min, max, power = .8, timeConstant = 750, bounceStiffness = 500, bounceDamping = 10, restDelta = 1, modifyTarget, driver, onUpdate, onComplete, onStop }) {
	let currentAnimation;
	function isOutOfBounds(v) {
		return min !== void 0 && v < min || max !== void 0 && v > max;
	}
	function boundaryNearest(v) {
		if (min === void 0) return max;
		if (max === void 0) return min;
		return Math.abs(min - v) < Math.abs(max - v) ? min : max;
	}
	function startAnimation(options) {
		currentAnimation === null || currentAnimation === void 0 || currentAnimation.stop();
		currentAnimation = animate(Object.assign(Object.assign({}, options), {
			driver,
			onUpdate: (v) => {
				var _a;
				onUpdate === null || onUpdate === void 0 || onUpdate(v);
				(_a = options.onUpdate) === null || _a === void 0 || _a.call(options, v);
			},
			onComplete,
			onStop
		}));
	}
	function startSpring(options) {
		startAnimation(Object.assign({
			type: "spring",
			stiffness: bounceStiffness,
			damping: bounceDamping,
			restDelta
		}, options));
	}
	if (isOutOfBounds(from)) startSpring({
		from,
		velocity,
		to: boundaryNearest(from)
	});
	else {
		let target = power * velocity + from;
		if (typeof modifyTarget !== "undefined") target = modifyTarget(target);
		const boundary = boundaryNearest(target);
		const heading = boundary === min ? -1 : 1;
		let prev;
		let current;
		const checkBoundary = (v) => {
			prev = current;
			current = v;
			velocity = velocityPerSecond(v - prev, getFrameData().delta);
			if (heading === 1 && v > boundary || heading === -1 && v < boundary) startSpring({
				from: v,
				to: boundary,
				velocity
			});
		};
		startAnimation({
			type: "decay",
			from,
			velocity,
			timeConstant,
			power,
			restDelta,
			modifyTarget,
			onUpdate: isOutOfBounds(target) ? checkBoundary : void 0
		});
	}
	return { stop: () => currentAnimation === null || currentAnimation === void 0 ? void 0 : currentAnimation.stop() };
}
//#endregion
//#region ../../node_modules/.pnpm/popmotion@11.0.5/node_modules/popmotion/dist/es/easing/cubic-bezier.mjs
var a = (a1, a2) => 1 - 3 * a2 + 3 * a1;
var b = (a1, a2) => 3 * a2 - 6 * a1;
var c = (a1) => 3 * a1;
var calcBezier = (t, a1, a2) => ((a(a1, a2) * t + b(a1, a2)) * t + c(a1)) * t;
var getSlope = (t, a1, a2) => 3 * a(a1, a2) * t * t + 2 * b(a1, a2) * t + c(a1);
var subdivisionPrecision = 1e-7;
var subdivisionMaxIterations = 10;
function binarySubdivide(aX, aA, aB, mX1, mX2) {
	let currentX;
	let currentT;
	let i = 0;
	do {
		currentT = aA + (aB - aA) / 2;
		currentX = calcBezier(currentT, mX1, mX2) - aX;
		if (currentX > 0) aB = currentT;
		else aA = currentT;
	} while (Math.abs(currentX) > subdivisionPrecision && ++i < subdivisionMaxIterations);
	return currentT;
}
var newtonIterations = 8;
var newtonMinSlope = .001;
function newtonRaphsonIterate(aX, aGuessT, mX1, mX2) {
	for (let i = 0; i < newtonIterations; ++i) {
		const currentSlope = getSlope(aGuessT, mX1, mX2);
		if (currentSlope === 0) return aGuessT;
		const currentX = calcBezier(aGuessT, mX1, mX2) - aX;
		aGuessT -= currentX / currentSlope;
	}
	return aGuessT;
}
var kSplineTableSize = 11;
var kSampleStepSize = 1 / (kSplineTableSize - 1);
function cubicBezier(mX1, mY1, mX2, mY2) {
	if (mX1 === mY1 && mX2 === mY2) return linear;
	const sampleValues = new Float32Array(kSplineTableSize);
	for (let i = 0; i < kSplineTableSize; ++i) sampleValues[i] = calcBezier(i * kSampleStepSize, mX1, mX2);
	function getTForX(aX) {
		let intervalStart = 0;
		let currentSample = 1;
		const lastSample = kSplineTableSize - 1;
		for (; currentSample !== lastSample && sampleValues[currentSample] <= aX; ++currentSample) intervalStart += kSampleStepSize;
		--currentSample;
		const dist = (aX - sampleValues[currentSample]) / (sampleValues[currentSample + 1] - sampleValues[currentSample]);
		const guessForT = intervalStart + dist * kSampleStepSize;
		const initialSlope = getSlope(guessForT, mX1, mX2);
		if (initialSlope >= newtonMinSlope) return newtonRaphsonIterate(aX, guessForT, mX1, mX2);
		else if (initialSlope === 0) return guessForT;
		else return binarySubdivide(aX, intervalStart, intervalStart + kSampleStepSize, mX1, mX2);
	}
	return (t) => t === 0 || t === 1 ? t : calcBezier(getTForX(t), mY1, mY2);
}
//#endregion
//#region ../../node_modules/.pnpm/@vueuse+motion@3.0.3_magica_2f2373e12a2f20fd08f55d809db08e55/node_modules/@vueuse/motion/dist/index.mjs
var motionState = {};
var SubscriptionManager = class {
	subscriptions = /* @__PURE__ */ new Set();
	add(handler) {
		this.subscriptions.add(handler);
		return () => this.subscriptions.delete(handler);
	}
	notify(a, b, c) {
		if (!this.subscriptions.size) return;
		for (const handler of this.subscriptions) handler(a, b, c);
	}
	clear() {
		this.subscriptions.clear();
	}
};
function isFloat(value) {
	return !Number.isNaN(Number.parseFloat(value));
}
var MotionValue = class {
	/**
	* The current state of the `MotionValue`.
	*/
	current;
	/**
	* The previous state of the `MotionValue`.
	*/
	prev;
	/**
	* Duration, in milliseconds, since last updating frame.
	*/
	timeDelta = 0;
	/**
	* Timestamp of the last time this `MotionValue` was updated.
	*/
	lastUpdated = 0;
	/**
	* Functions to notify when the `MotionValue` updates.
	*/
	updateSubscribers = new SubscriptionManager();
	/**
	* A reference to the currently-controlling Popmotion animation
	*/
	stopAnimation;
	/**
	* Tracks whether this value can output a velocity.
	*/
	canTrackVelocity = false;
	/**
	* init - The initiating value
	* config - Optional configuration options
	*/
	constructor(init) {
		this.prev = this.current = init;
		this.canTrackVelocity = isFloat(this.current);
	}
	/**
	* Adds a function that will be notified when the `MotionValue` is updated.
	*
	* It returns a function that, when called, will cancel the subscription.
	*/
	onChange(subscription) {
		return this.updateSubscribers.add(subscription);
	}
	clearListeners() {
		this.updateSubscribers.clear();
	}
	/**
	* Sets the state of the `MotionValue`.
	*
	* @param v
	* @param render
	*/
	set(v) {
		this.updateAndNotify(v);
	}
	/**
	* Update and notify `MotionValue` subscribers.
	*
	* @param v
	* @param render
	*/
	updateAndNotify = (v) => {
		this.prev = this.current;
		this.current = v;
		const { delta, timestamp } = getFrameData();
		if (this.lastUpdated !== timestamp) {
			this.timeDelta = delta;
			this.lastUpdated = timestamp;
		}
		sync.postRender(this.scheduleVelocityCheck);
		this.updateSubscribers.notify(this.current);
	};
	/**
	* Returns the latest state of `MotionValue`
	*
	* @returns - The latest state of `MotionValue`
	*/
	get() {
		return this.current;
	}
	/**
	* Get previous value.
	*
	* @returns - The previous latest state of `MotionValue`
	*/
	getPrevious() {
		return this.prev;
	}
	/**
	* Returns the latest velocity of `MotionValue`
	*
	* @returns - The latest velocity of `MotionValue`. Returns `0` if the state is non-numerical.
	*/
	getVelocity() {
		return this.canTrackVelocity ? velocityPerSecond(Number.parseFloat(this.current) - Number.parseFloat(this.prev), this.timeDelta) : 0;
	}
	/**
	* Schedule a velocity check for the next frame.
	*/
	scheduleVelocityCheck = () => sync.postRender(this.velocityCheck);
	/**
	* Updates `prev` with `current` if the value hasn't been updated this frame.
	* This ensures velocity calculations return `0`.
	*/
	velocityCheck = ({ timestamp }) => {
		if (!this.canTrackVelocity) this.canTrackVelocity = isFloat(this.current);
		if (timestamp !== this.lastUpdated) this.prev = this.current;
	};
	/**
	* Registers a new animation to control this `MotionValue`. Only one
	* animation can drive a `MotionValue` at one time.
	*/
	start(animation) {
		this.stop();
		return new Promise((resolve) => {
			const { stop } = animation(resolve);
			this.stopAnimation = stop;
		}).then(() => this.clearAnimation());
	}
	/**
	* Stop the currently active animation.
	*/
	stop() {
		if (this.stopAnimation) this.stopAnimation();
		this.clearAnimation();
	}
	/**
	* Returns `true` if this value is currently animating.
	*/
	isAnimating() {
		return !!this.stopAnimation;
	}
	/**
	* Clear the current animation reference.
	*/
	clearAnimation() {
		this.stopAnimation = null;
	}
	/**
	* Destroy and clean up subscribers to this `MotionValue`.
	*/
	destroy() {
		this.updateSubscribers.clear();
		this.stop();
	}
};
function getMotionValue(init) {
	return new MotionValue(init);
}
var { isArray } = Array;
function useMotionValues() {
	const motionValues = ref({});
	const stop = (keys) => {
		const destroyKey = (key) => {
			if (!motionValues.value[key]) return;
			motionValues.value[key].stop();
			motionValues.value[key].destroy();
			delete motionValues.value[key];
		};
		if (keys) if (isArray(keys)) keys.forEach(destroyKey);
		else destroyKey(keys);
		else Object.keys(motionValues.value).forEach(destroyKey);
	};
	const get = (key, from, target) => {
		if (motionValues.value[key]) return motionValues.value[key];
		const motionValue = getMotionValue(from);
		motionValue.onChange((v) => target[key] = v);
		motionValues.value[key] = motionValue;
		return motionValue;
	};
	tryOnUnmounted(stop);
	return {
		motionValues,
		get,
		stop
	};
}
function isKeyframesTarget(v) {
	return Array.isArray(v);
}
function underDampedSpring() {
	return {
		type: "spring",
		stiffness: 500,
		damping: 25,
		restDelta: .5,
		restSpeed: 10
	};
}
function criticallyDampedSpring(to) {
	return {
		type: "spring",
		stiffness: 550,
		damping: to === 0 ? 2 * Math.sqrt(550) : 30,
		restDelta: .01,
		restSpeed: 10
	};
}
function overDampedSpring(to) {
	return {
		type: "spring",
		stiffness: 550,
		damping: to === 0 ? 100 : 30,
		restDelta: .01,
		restSpeed: 10
	};
}
function linearTween() {
	return {
		type: "keyframes",
		ease: "linear",
		duration: 300
	};
}
function keyframes(values) {
	return {
		type: "keyframes",
		duration: 800,
		values
	};
}
var defaultTransitions = {
	default: overDampedSpring,
	x: underDampedSpring,
	y: underDampedSpring,
	z: underDampedSpring,
	rotate: underDampedSpring,
	rotateX: underDampedSpring,
	rotateY: underDampedSpring,
	rotateZ: underDampedSpring,
	scaleX: criticallyDampedSpring,
	scaleY: criticallyDampedSpring,
	scale: criticallyDampedSpring,
	backgroundColor: linearTween,
	color: linearTween,
	opacity: linearTween
};
function getDefaultTransition(valueKey, to) {
	let transitionFactory;
	if (isKeyframesTarget(to)) transitionFactory = keyframes;
	else transitionFactory = defaultTransitions[valueKey] || defaultTransitions.default;
	return {
		to,
		...transitionFactory(to)
	};
}
var int = {
	...number,
	transform: Math.round
};
var valueTypes = {
	color,
	backgroundColor: color,
	outlineColor: color,
	fill: color,
	stroke: color,
	borderColor: color,
	borderTopColor: color,
	borderRightColor: color,
	borderBottomColor: color,
	borderLeftColor: color,
	borderWidth: px,
	borderTopWidth: px,
	borderRightWidth: px,
	borderBottomWidth: px,
	borderLeftWidth: px,
	borderRadius: px,
	radius: px,
	borderTopLeftRadius: px,
	borderTopRightRadius: px,
	borderBottomRightRadius: px,
	borderBottomLeftRadius: px,
	width: px,
	maxWidth: px,
	height: px,
	maxHeight: px,
	size: px,
	top: px,
	right: px,
	bottom: px,
	left: px,
	padding: px,
	paddingTop: px,
	paddingRight: px,
	paddingBottom: px,
	paddingLeft: px,
	margin: px,
	marginTop: px,
	marginRight: px,
	marginBottom: px,
	marginLeft: px,
	rotate: degrees,
	rotateX: degrees,
	rotateY: degrees,
	rotateZ: degrees,
	scale,
	scaleX: scale,
	scaleY: scale,
	scaleZ: scale,
	skew: degrees,
	skewX: degrees,
	skewY: degrees,
	distance: px,
	translateX: px,
	translateY: px,
	translateZ: px,
	x: px,
	y: px,
	z: px,
	perspective: px,
	transformPerspective: px,
	opacity: alpha,
	originX: progressPercentage,
	originY: progressPercentage,
	originZ: px,
	zIndex: int,
	filter,
	WebkitFilter: filter,
	fillOpacity: alpha,
	strokeOpacity: alpha,
	numOctaves: int
};
var getValueType = (key) => valueTypes[key];
function getValueAsType(value, type) {
	return type && typeof value === "number" && type.transform ? type.transform(value) : value;
}
function getAnimatableNone(key, value) {
	let defaultValueType = getValueType(key);
	if (defaultValueType !== filter) defaultValueType = complex;
	return defaultValueType.getAnimatableNone ? defaultValueType.getAnimatableNone(value) : void 0;
}
var easingLookup = {
	linear,
	easeIn,
	easeInOut,
	easeOut,
	circIn,
	circInOut,
	circOut,
	backIn,
	backInOut,
	backOut,
	anticipate,
	bounceIn,
	bounceInOut,
	bounceOut
};
function easingDefinitionToFunction(definition) {
	if (Array.isArray(definition)) {
		const [x1, y1, x2, y2] = definition;
		return cubicBezier(x1, y1, x2, y2);
	} else if (typeof definition === "string") return easingLookup[definition];
	return definition;
}
function isEasingArray(ease) {
	return Array.isArray(ease) && typeof ease[0] !== "number";
}
function isAnimatable(key, value) {
	if (key === "zIndex") return false;
	if (typeof value === "number" || Array.isArray(value)) return true;
	if (typeof value === "string" && complex.test(value) && !value.startsWith("url(")) return true;
	return false;
}
function hydrateKeyframes(options) {
	if (Array.isArray(options.to) && options.to[0] === null) {
		options.to = [...options.to];
		options.to[0] = options.from;
	}
	return options;
}
function convertTransitionToAnimationOptions({ ease, times, delay, ...transition }) {
	const options = { ...transition };
	if (times) options.offset = times;
	if (ease) options.ease = isEasingArray(ease) ? ease.map(easingDefinitionToFunction) : easingDefinitionToFunction(ease);
	if (delay) options.elapsed = -delay;
	return options;
}
function getPopmotionAnimationOptions(transition, options, key) {
	if (Array.isArray(options.to)) {
		if (!transition.duration) transition.duration = 800;
	}
	hydrateKeyframes(options);
	if (!isTransitionDefined(transition)) transition = {
		...transition,
		...getDefaultTransition(key, options.to)
	};
	return {
		...options,
		...convertTransitionToAnimationOptions(transition)
	};
}
function isTransitionDefined({ delay, repeat, repeatType, repeatDelay, from, ...transition }) {
	return !!Object.keys(transition).length;
}
function getValueTransition(transition, key) {
	return transition[key] || transition.default || transition;
}
function getAnimation(key, value, target, transition, onComplete) {
	const valueTransition = getValueTransition(transition, key);
	let origin = valueTransition.from === null || valueTransition.from === void 0 ? value.get() : valueTransition.from;
	const isTargetAnimatable = isAnimatable(key, target);
	if (origin === "none" && isTargetAnimatable && typeof target === "string") origin = getAnimatableNone(key, target);
	const isOriginAnimatable = isAnimatable(key, origin);
	function start(complete) {
		const options = {
			from: origin,
			to: target,
			velocity: transition.velocity ? transition.velocity : value.getVelocity(),
			onUpdate: (v) => value.set(v)
		};
		return valueTransition.type === "inertia" || valueTransition.type === "decay" ? inertia({
			...options,
			...valueTransition
		}) : animate({
			...getPopmotionAnimationOptions(valueTransition, options, key),
			onUpdate: (v) => {
				options.onUpdate(v);
				if (valueTransition.onUpdate) valueTransition.onUpdate(v);
			},
			onComplete: () => {
				if (onComplete) onComplete();
				if (complete) complete();
			}
		});
	}
	function set(complete) {
		value.set(target);
		if (onComplete) onComplete();
		if (complete) complete();
		return { stop: () => {} };
	}
	return !isOriginAnimatable || !isTargetAnimatable || valueTransition.type === false ? set : start;
}
function useMotionTransitions() {
	const { motionValues, stop, get } = useMotionValues();
	const push = (key, value, target, transition = {}, onComplete) => {
		const from = target[key];
		const motionValue = get(key, from, target);
		if (transition && transition.immediate) {
			motionValue.set(value);
			return;
		}
		const animation = getAnimation(key, motionValue, value, transition, onComplete);
		motionValue.start(animation);
	};
	return {
		motionValues,
		stop,
		push
	};
}
function useMotionControls(motionProperties, variants = {}, { motionValues, push, stop } = useMotionTransitions()) {
	const _variants = unref(variants);
	const isAnimating = ref(false);
	watch(motionValues, (newVal) => {
		isAnimating.value = Object.values(newVal).filter((value) => value.isAnimating()).length > 0;
	}, {
		immediate: true,
		deep: true
	});
	const getVariantFromKey = (variant) => {
		if (!_variants || !_variants[variant]) throw new Error(`The variant ${variant} does not exist.`);
		return _variants[variant];
	};
	const apply = (variant) => {
		if (typeof variant === "string") variant = getVariantFromKey(variant);
		const animations = Object.entries(variant).map(([key, value]) => {
			if (key === "transition") return void 0;
			return new Promise((resolve) => push(key, value, motionProperties, variant.transition || getDefaultTransition(key, variant[key]), resolve));
		}).filter(Boolean);
		async function waitForComplete() {
			await Promise.all(animations);
			variant.transition?.onComplete?.();
		}
		return Promise.all([waitForComplete()]);
	};
	const set = (variant) => {
		const variantData = isObject$1(variant) ? variant : getVariantFromKey(variant);
		Object.entries(variantData).forEach(([key, value]) => {
			if (key === "transition") return;
			push(key, value, motionProperties, { immediate: true });
		});
	};
	const leave = async (done) => {
		let leaveVariant;
		if (_variants) {
			if (_variants.leave) leaveVariant = _variants.leave;
			if (!_variants.leave && _variants.initial) leaveVariant = _variants.initial;
		}
		if (!leaveVariant) {
			done();
			return;
		}
		await apply(leaveVariant);
		done();
	};
	return {
		isAnimating,
		apply,
		set,
		leave,
		stop
	};
}
var isBrowser = typeof window !== "undefined";
var supportsPointerEvents = () => isBrowser && (window.onpointerdown === null || void 0);
var supportsTouchEvents = () => isBrowser && (window.ontouchstart === null || void 0);
var supportsMouseEvents = () => isBrowser && (window.onmousedown === null || void 0);
function registerEventListeners({ target, state, variants, apply }) {
	const _variants = unref(variants);
	const hovered = ref(false);
	const tapped = ref(false);
	const focused = ref(false);
	const mutableKeys = computed(() => {
		let result = [...Object.keys(state.value || {})];
		if (!_variants) return result;
		if (_variants.hovered) result = [...result, ...Object.keys(_variants.hovered)];
		if (_variants.tapped) result = [...result, ...Object.keys(_variants.tapped)];
		if (_variants.focused) result = [...result, ...Object.keys(_variants.focused)];
		return result;
	});
	const computedProperties = computed(() => {
		const result = {};
		Object.assign(result, state.value);
		if (hovered.value && _variants.hovered) Object.assign(result, _variants.hovered);
		if (tapped.value && _variants.tapped) Object.assign(result, _variants.tapped);
		if (focused.value && _variants.focused) Object.assign(result, _variants.focused);
		for (const key in result) if (!mutableKeys.value.includes(key)) delete result[key];
		return result;
	});
	if (_variants.hovered) {
		useEventListener(target, "mouseenter", () => hovered.value = true);
		useEventListener(target, "mouseleave", () => {
			hovered.value = false;
			tapped.value = false;
		});
	}
	if (_variants.tapped) {
		if (supportsMouseEvents()) {
			useEventListener(target, "mousedown", () => tapped.value = true);
			useEventListener(target, "mouseup", () => tapped.value = false);
		}
		if (supportsPointerEvents()) {
			useEventListener(target, "pointerdown", () => tapped.value = true);
			useEventListener(target, "pointerup", () => tapped.value = false);
		}
		if (supportsTouchEvents()) {
			useEventListener(target, "touchstart", () => tapped.value = true);
			useEventListener(target, "touchend", () => tapped.value = false);
		}
	}
	if (_variants.focused) {
		useEventListener(target, "focus", () => focused.value = true);
		useEventListener(target, "blur", () => focused.value = false);
	}
	watch([
		hovered,
		tapped,
		focused
	], () => {
		apply(computedProperties.value);
	});
}
function registerLifeCycleHooks({ set, target, variants, variant }) {
	const _variants = unref(variants);
	watch(() => target, () => {
		if (!_variants) return;
		if (_variants.initial) {
			set("initial");
			variant.value = "initial";
		}
		if (_variants.enter) variant.value = "enter";
	}, {
		immediate: true,
		flush: "pre"
	});
}
function registerVariantsSync({ state, apply }) {
	watch(state, (newVal) => {
		if (newVal) apply(newVal);
	}, { immediate: true });
}
function registerVisibilityHooks({ target, variants, variant }) {
	const _variants = unref(variants);
	if (_variants && (_variants.visible || _variants.visibleOnce)) useIntersectionObserver(target, ([{ isIntersecting }]) => {
		if (_variants.visible) if (isIntersecting) variant.value = "visible";
		else variant.value = "initial";
		else if (_variants.visibleOnce) {
			if (isIntersecting && variant.value !== "visibleOnce") variant.value = "visibleOnce";
			else if (!variant.value) variant.value = "initial";
		}
	});
}
function useMotionFeatures(instance, options = {
	syncVariants: true,
	lifeCycleHooks: true,
	visibilityHooks: true,
	eventListeners: true
}) {
	if (options.lifeCycleHooks) registerLifeCycleHooks(instance);
	if (options.syncVariants) registerVariantsSync(instance);
	if (options.visibilityHooks) registerVisibilityHooks(instance);
	if (options.eventListeners) registerEventListeners(instance);
}
function reactiveStyle(props = {}) {
	const state = reactive({ ...props });
	const style = ref({});
	watch(state, () => {
		const result = {};
		for (const [key, value] of Object.entries(state)) result[key] = getValueAsType(value, getValueType(key));
		style.value = result;
	}, {
		immediate: true,
		deep: true
	});
	return {
		state,
		style
	};
}
function usePermissiveTarget(target, onTarget) {
	watch(() => unrefElement(target), (el) => {
		if (!el) return;
		onTarget(el);
	}, { immediate: true });
}
var translateAlias = {
	x: "translateX",
	y: "translateY",
	z: "translateZ"
};
function reactiveTransform(props = {}, enableHardwareAcceleration = true) {
	const state = reactive({ ...props });
	const transform = ref("");
	watch(state, (newVal) => {
		let result = "";
		let hasHardwareAcceleration = false;
		if (enableHardwareAcceleration && (newVal.x || newVal.y || newVal.z)) {
			const str = [
				newVal.x || 0,
				newVal.y || 0,
				newVal.z || 0
			].map((val) => getValueAsType(val, px)).join(",");
			result += `translate3d(${str}) `;
			hasHardwareAcceleration = true;
		}
		for (const [key, value] of Object.entries(newVal)) {
			if (enableHardwareAcceleration && (key === "x" || key === "y" || key === "z")) continue;
			const valueAsType = getValueAsType(value, getValueType(key));
			result += `${translateAlias[key] || key}(${valueAsType}) `;
		}
		if (enableHardwareAcceleration && !hasHardwareAcceleration) result += "translateZ(0px) ";
		transform.value = result.trim();
	}, {
		immediate: true,
		deep: true
	});
	return {
		state,
		transform
	};
}
var transformAxes = [
	"",
	"X",
	"Y",
	"Z"
];
var order = [
	"perspective",
	"translate",
	"scale",
	"rotate",
	"skew"
];
var transformProps = [
	"transformPerspective",
	"x",
	"y",
	"z"
];
order.forEach((operationKey) => {
	transformAxes.forEach((axesKey) => {
		const key = operationKey + axesKey;
		transformProps.push(key);
	});
});
var transformPropSet = new Set(transformProps);
function isTransformProp(key) {
	return transformPropSet.has(key);
}
var transformOriginProps = /* @__PURE__ */ new Set([
	"originX",
	"originY",
	"originZ"
]);
function isTransformOriginProp(key) {
	return transformOriginProps.has(key);
}
function splitValues(variant) {
	const transform = {};
	const style = {};
	Object.entries(variant).forEach(([key, value]) => {
		if (isTransformProp(key) || isTransformOriginProp(key)) transform[key] = value;
		else style[key] = value;
	});
	return {
		transform,
		style
	};
}
function variantToStyle(variant) {
	const { transform: _transform, style: _style } = splitValues(variant);
	const { transform } = reactiveTransform(_transform);
	const { style } = reactiveStyle(_style);
	if (transform.value) style.value.transform = transform.value;
	return style.value;
}
function useElementStyle(target, onInit) {
	let _cache;
	let _target;
	const { state, style } = reactiveStyle();
	usePermissiveTarget(target, (el) => {
		_target = el;
		for (const key of Object.keys(valueTypes)) {
			if (el.style[key] === null || el.style[key] === "" || isTransformProp(key) || isTransformOriginProp(key)) continue;
			state[key] = el.style[key];
		}
		if (_cache) Object.entries(_cache).forEach(([key, value]) => el.style[key] = value);
		if (onInit) onInit(state);
	});
	watch(style, (newVal) => {
		if (!_target) {
			_cache = newVal;
			return;
		}
		for (const key in newVal) _target.style[key] = newVal[key];
	}, { immediate: true });
	return { style: state };
}
function parseTransform(transform) {
	const transforms = transform.trim().split(/\) |\)/);
	if (transforms.length === 1) return {};
	const parseValues = (value) => {
		if (value.endsWith("px") || value.endsWith("deg")) return Number.parseFloat(value);
		if (Number.isNaN(Number(value))) return Number(value);
		return value;
	};
	return transforms.reduce((acc, transform2) => {
		if (!transform2) return acc;
		const [name, transformValue] = transform2.split("(");
		const values = transformValue.split(",").map((val) => {
			return parseValues(val.endsWith(")") ? val.replace(")", "") : val.trim());
		});
		const value = values.length === 1 ? values[0] : values;
		return {
			...acc,
			[name]: value
		};
	}, {});
}
function stateFromTransform(state, transform) {
	Object.entries(parseTransform(transform)).forEach(([key, value]) => {
		const axes = [
			"x",
			"y",
			"z"
		];
		if (key === "translate3d") {
			if (value === 0) {
				axes.forEach((axis) => state[axis] = 0);
				return;
			}
			value.forEach((axisValue, index) => state[axes[index]] = axisValue);
			return;
		}
		value = Number.parseFloat(`${value}`);
		if (key === "translateX") {
			state.x = value;
			return;
		}
		if (key === "translateY") {
			state.y = value;
			return;
		}
		if (key === "translateZ") {
			state.z = value;
			return;
		}
		state[key] = value;
	});
}
function useElementTransform(target, onInit) {
	let _cache;
	let _target;
	const { state, transform } = reactiveTransform();
	usePermissiveTarget(target, (el) => {
		_target = el;
		if (el.style.transform) stateFromTransform(state, el.style.transform);
		if (_cache) el.style.transform = _cache;
		if (onInit) onInit(state);
	});
	watch(transform, (newValue) => {
		if (!_target) {
			_cache = newValue;
			return;
		}
		_target.style.transform = newValue;
	}, { immediate: true });
	return { transform: state };
}
function objectEntries(obj) {
	return Object.entries(obj);
}
function useMotionProperties(target, defaultValues) {
	const motionProperties = reactive({});
	const apply = (values) => Object.entries(values).forEach(([key, value]) => motionProperties[key] = value);
	const { style } = useElementStyle(target, apply);
	const { transform } = useElementTransform(target, apply);
	watch(motionProperties, (newVal) => {
		objectEntries(newVal).forEach(([key, value]) => {
			const target2 = isTransformProp(key) ? transform : style;
			if (target2[key] && target2[key] === value) return;
			target2[key] = value;
		});
	}, {
		immediate: true,
		deep: true
	});
	usePermissiveTarget(target, () => defaultValues && apply(defaultValues));
	return {
		motionProperties,
		style,
		transform
	};
}
function useMotionVariants(variants = {}) {
	const _variants = unref(variants);
	const variant = ref();
	return {
		state: computed(() => {
			if (!variant.value) return;
			return _variants[variant.value];
		}),
		variant
	};
}
function useMotion(target, variants = {}, options) {
	const { motionProperties } = useMotionProperties(target);
	const { variant, state } = useMotionVariants(variants);
	const instance = {
		target,
		variant,
		variants,
		state,
		motionProperties,
		...useMotionControls(motionProperties, variants)
	};
	useMotionFeatures(instance, options);
	return instance;
}
var transitionKeys = ["delay", "duration"];
var directivePropsKeys = [
	"initial",
	"enter",
	"leave",
	"visible",
	"visible-once",
	"visibleOnce",
	"hovered",
	"tapped",
	"focused",
	...transitionKeys
];
function isTransitionKey(val) {
	return transitionKeys.includes(val);
}
function resolveVariants(node, variantsRef) {
	const target = node.props ? node.props : node.data && node.data.attrs ? node.data.attrs : {};
	if (target) {
		if (target.variants && isObject$1(target.variants)) variantsRef.value = {
			...variantsRef.value,
			...target.variants
		};
		for (let key of directivePropsKeys) {
			if (!target || !target[key]) continue;
			if (isTransitionKey(key) && typeof target[key] === "number") {
				for (const variantKey of [
					"enter",
					"visible",
					"visibleOnce"
				]) {
					const variantConfig = variantsRef.value[variantKey];
					if (variantConfig == null) continue;
					variantConfig.transition ??= {};
					variantConfig.transition[key] = target[key];
				}
				continue;
			}
			if (isObject$1(target[key])) {
				const prop = target[key];
				if (key === "visible-once") key = "visibleOnce";
				variantsRef.value[key] = prop;
			}
		}
	}
}
function directive(variants, isPreset = false) {
	const register = (el, binding, node) => {
		const key = binding.value && typeof binding.value === "string" ? binding.value : node.key;
		if (key && motionState[key]) motionState[key].stop();
		const variantsRef = ref(isPreset ? structuredClone(toRaw(variants) || {}) : variants || {});
		if (typeof binding.value === "object") variantsRef.value = binding.value;
		resolveVariants(node, variantsRef);
		const motionInstance = useMotion(el, variantsRef, {
			eventListeners: true,
			lifeCycleHooks: true,
			syncVariants: true,
			visibilityHooks: false
		});
		el.motionInstance = motionInstance;
		if (key) motionState[key] = motionInstance;
	};
	const mounted = (el, _binding, _node) => {
		el.motionInstance && registerVisibilityHooks(el.motionInstance);
	};
	return {
		created: register,
		mounted,
		getSSRProps(binding, node) {
			let { initial: bindingInitial } = binding.value || node && node?.props || {};
			bindingInitial = unref(bindingInitial);
			const initial = defu({}, variants?.initial || {}, bindingInitial || {});
			if (!initial || Object.keys(initial).length === 0) return;
			return { style: variantToStyle(initial) };
		}
	};
}
var presets = {
	__proto__: null,
	fade: {
		initial: { opacity: 0 },
		enter: { opacity: 1 }
	},
	fadeVisible: {
		initial: { opacity: 0 },
		visible: { opacity: 1 }
	},
	fadeVisibleOnce: {
		initial: { opacity: 0 },
		visibleOnce: { opacity: 1 }
	},
	pop: {
		initial: {
			scale: 0,
			opacity: 0
		},
		enter: {
			scale: 1,
			opacity: 1
		}
	},
	popVisible: {
		initial: {
			scale: 0,
			opacity: 0
		},
		visible: {
			scale: 1,
			opacity: 1
		}
	},
	popVisibleOnce: {
		initial: {
			scale: 0,
			opacity: 0
		},
		visibleOnce: {
			scale: 1,
			opacity: 1
		}
	},
	rollBottom: {
		initial: {
			y: 100,
			rotate: 90,
			opacity: 0
		},
		enter: {
			y: 0,
			rotate: 0,
			opacity: 1
		}
	},
	rollLeft: {
		initial: {
			x: -100,
			rotate: 90,
			opacity: 0
		},
		enter: {
			x: 0,
			rotate: 0,
			opacity: 1
		}
	},
	rollRight: {
		initial: {
			x: 100,
			rotate: -90,
			opacity: 0
		},
		enter: {
			x: 0,
			rotate: 0,
			opacity: 1
		}
	},
	rollTop: {
		initial: {
			y: -100,
			rotate: -90,
			opacity: 0
		},
		enter: {
			y: 0,
			rotate: 0,
			opacity: 1
		}
	},
	rollVisibleBottom: {
		initial: {
			y: 100,
			rotate: 90,
			opacity: 0
		},
		visible: {
			y: 0,
			rotate: 0,
			opacity: 1
		}
	},
	rollVisibleLeft: {
		initial: {
			x: -100,
			rotate: 90,
			opacity: 0
		},
		visible: {
			x: 0,
			rotate: 0,
			opacity: 1
		}
	},
	rollVisibleOnceBottom: {
		initial: {
			y: 100,
			rotate: 90,
			opacity: 0
		},
		visibleOnce: {
			y: 0,
			rotate: 0,
			opacity: 1
		}
	},
	rollVisibleOnceLeft: {
		initial: {
			x: -100,
			rotate: 90,
			opacity: 0
		},
		visibleOnce: {
			x: 0,
			rotate: 0,
			opacity: 1
		}
	},
	rollVisibleOnceRight: {
		initial: {
			x: 100,
			rotate: -90,
			opacity: 0
		},
		visibleOnce: {
			x: 0,
			rotate: 0,
			opacity: 1
		}
	},
	rollVisibleOnceTop: {
		initial: {
			y: -100,
			rotate: -90,
			opacity: 0
		},
		visibleOnce: {
			y: 0,
			rotate: 0,
			opacity: 1
		}
	},
	rollVisibleRight: {
		initial: {
			x: 100,
			rotate: -90,
			opacity: 0
		},
		visible: {
			x: 0,
			rotate: 0,
			opacity: 1
		}
	},
	rollVisibleTop: {
		initial: {
			y: -100,
			rotate: -90,
			opacity: 0
		},
		visible: {
			y: 0,
			rotate: 0,
			opacity: 1
		}
	},
	slideBottom: {
		initial: {
			y: 100,
			opacity: 0
		},
		enter: {
			y: 0,
			opacity: 1
		}
	},
	slideLeft: {
		initial: {
			x: -100,
			opacity: 0
		},
		enter: {
			x: 0,
			opacity: 1
		}
	},
	slideRight: {
		initial: {
			x: 100,
			opacity: 0
		},
		enter: {
			x: 0,
			opacity: 1
		}
	},
	slideTop: {
		initial: {
			y: -100,
			opacity: 0
		},
		enter: {
			y: 0,
			opacity: 1
		}
	},
	slideVisibleBottom: {
		initial: {
			y: 100,
			opacity: 0
		},
		visible: {
			y: 0,
			opacity: 1
		}
	},
	slideVisibleLeft: {
		initial: {
			x: -100,
			opacity: 0
		},
		visible: {
			x: 0,
			opacity: 1
		}
	},
	slideVisibleOnceBottom: {
		initial: {
			y: 100,
			opacity: 0
		},
		visibleOnce: {
			y: 0,
			opacity: 1
		}
	},
	slideVisibleOnceLeft: {
		initial: {
			x: -100,
			opacity: 0
		},
		visibleOnce: {
			x: 0,
			opacity: 1
		}
	},
	slideVisibleOnceRight: {
		initial: {
			x: 100,
			opacity: 0
		},
		visibleOnce: {
			x: 0,
			opacity: 1
		}
	},
	slideVisibleOnceTop: {
		initial: {
			y: -100,
			opacity: 0
		},
		visibleOnce: {
			y: 0,
			opacity: 1
		}
	},
	slideVisibleRight: {
		initial: {
			x: 100,
			opacity: 0
		},
		visible: {
			x: 0,
			opacity: 1
		}
	},
	slideVisibleTop: {
		initial: {
			y: -100,
			opacity: 0
		},
		visible: {
			y: 0,
			opacity: 1
		}
	}
};
function slugify(str) {
	const a = "àáâäæãåāăąçćčđďèéêëēėęěğǵḧîïíīįìłḿñńǹňôöòóœøōõőṕŕřßśšşșťțûüùúūǘůűųẃẍÿýžźż·/_,:;";
	const b = "aaaaaaaaaacccddeeeeeeeegghiiiiiilmnnnnoooooooooprrsssssttuuuuuuuuuwxyyzzz------";
	const p = new RegExp(a.split("").join("|"), "g");
	return str.toString().replace(/[A-Z]/g, (s) => `-${s}`).toLowerCase().replace(/\s+/g, "-").replace(p, (c) => b.charAt(a.indexOf(c))).replace(/&/g, "-and-").replace(/[^\w\-]+/g, "").replace(/-{2,}/g, "-").replace(/^-+/, "").replace(/-+$/, "");
}
var CUSTOM_PRESETS = Symbol("");
var MotionComponentProps = {
	preset: {
		type: String,
		required: false
	},
	instance: {
		type: Object,
		required: false
	},
	variants: {
		type: Object,
		required: false
	},
	initial: {
		type: Object,
		required: false
	},
	enter: {
		type: Object,
		required: false
	},
	leave: {
		type: Object,
		required: false
	},
	visible: {
		type: Object,
		required: false
	},
	visibleOnce: {
		type: Object,
		required: false
	},
	hovered: {
		type: Object,
		required: false
	},
	tapped: {
		type: Object,
		required: false
	},
	focused: {
		type: Object,
		required: false
	},
	delay: {
		type: [Number, String],
		required: false
	},
	duration: {
		type: [Number, String],
		required: false
	}
};
function isObject(val) {
	return Object.prototype.toString.call(val) === "[object Object]";
}
function clone(v) {
	if (Array.isArray(v)) return v.map(clone);
	if (isObject(v)) {
		const res = {};
		for (const key in v) res[key] = clone(v[key]);
		return res;
	}
	return v;
}
function setupMotionComponent(props) {
	const instances = reactive({});
	const customPresets = inject(CUSTOM_PRESETS, {});
	const preset = computed(() => {
		if (props.preset == null) return {};
		if (customPresets != null && props.preset in customPresets) return structuredClone(toRaw(customPresets)[props.preset]);
		if (props.preset in presets) return structuredClone(presets[props.preset]);
		return {};
	});
	const propsConfig = computed(() => ({
		initial: props.initial,
		enter: props.enter,
		leave: props.leave,
		visible: props.visible,
		visibleOnce: props.visibleOnce,
		hovered: props.hovered,
		tapped: props.tapped,
		focused: props.focused
	}));
	function applyTransitionHelpers(config, values) {
		for (const transitionKey of ["delay", "duration"]) {
			if (values[transitionKey] == null) continue;
			const transitionValueParsed = Number.parseInt(values[transitionKey]);
			for (const variantKey of [
				"enter",
				"visible",
				"visibleOnce"
			]) {
				const variantConfig = config[variantKey];
				if (variantConfig == null) continue;
				variantConfig.transition ??= {};
				variantConfig.transition[transitionKey] = transitionValueParsed;
			}
		}
		return config;
	}
	const motionConfig = computed(() => {
		return applyTransitionHelpers({ ...defu({}, propsConfig.value, preset.value, props.variants || {}) }, props);
	});
	function setNodeInstance(node, index, style) {
		node.props ??= {};
		node.props.style ??= {};
		node.props.style = {
			...node.props.style,
			...style
		};
		const elementMotionConfig = applyTransitionHelpers(clone(motionConfig.value), node.props);
		node.props.onVnodeMounted = ({ el }) => {
			instances[index] = useMotion(el, elementMotionConfig);
		};
		node.props.onVnodeUpdated = ({ el }) => {
			const styles = variantToStyle(instances[index].state);
			for (const [key, val] of Object.entries(styles)) el.style[key] = val;
		};
		return node;
	}
	return {
		motionConfig,
		setNodeInstance
	};
}
var MotionComponent = defineComponent({
	name: "Motion",
	props: {
		...MotionComponentProps,
		is: {
			type: [String, Object],
			default: "div"
		}
	},
	setup(props) {
		const slots = useSlots();
		const { motionConfig, setNodeInstance } = setupMotionComponent(props);
		return () => {
			const style = variantToStyle(motionConfig.value.initial || {});
			const node = h(props.is, void 0, slots);
			setNodeInstance(node, 0, style);
			return node;
		};
	}
});
var MotionGroupComponent = defineComponent({
	name: "MotionGroup",
	props: {
		...MotionComponentProps,
		is: {
			type: [String, Object],
			required: false
		}
	},
	setup(props) {
		const slots = useSlots();
		const { motionConfig, setNodeInstance } = setupMotionComponent(props);
		return () => {
			const style = variantToStyle(motionConfig.value.initial || {});
			const nodes = slots.default?.() || [];
			for (let i = 0; i < nodes.length; i++) {
				const n = nodes[i];
				if (n.type === Fragment && Array.isArray(n.children)) n.children.forEach(function setChildInstance(child, index) {
					if (child == null) return;
					if (Array.isArray(child)) {
						setChildInstance(child, index);
						return;
					}
					if (typeof child === "object") setNodeInstance(child, index, style);
				});
				else setNodeInstance(n, i, style);
			}
			if (props.is) return h(props.is, void 0, nodes);
			return nodes;
		};
	}
});
var MotionPlugin = { install(app, options) {
	app.directive("motion", directive());
	if (!options || options && !options.excludePresets) for (const key in presets) {
		const preset = presets[key];
		app.directive(`motion-${slugify(key)}`, directive(preset, true));
	}
	if (options && options.directives) for (const key in options.directives) {
		const variants = options.directives[key];
		if (!variants.initial && false);
		app.directive(`motion-${key}`, directive(variants, true));
	}
	app.provide(CUSTOM_PRESETS, options?.directives);
	app.component("Motion", MotionComponent);
	app.component("MotionGroup", MotionGroupComponent);
} };
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/shared/useArrowNavigation.js
var ignoredElement = ["INPUT", "TEXTAREA"];
/**
* Allow arrow navigation for every html element with data-reka-collection-item tag
*
* @param e               Keyboard event
* @param currentElement  Event initiator element or any element that wants to handle the navigation
* @param parentElement   Parent element where contains all the collection items, this will collect every item to be used when nav
* @param options         further options
* @returns               the navigated html element or null if none
*/
function useArrowNavigation(e, currentElement, parentElement, options = {}) {
	if (!currentElement || options.enableIgnoredElement && ignoredElement.includes(currentElement.nodeName)) return null;
	const { arrowKeyOptions = "both", attributeName = "[data-reka-collection-item]", itemsArray = [], loop = true, dir = "ltr", preventScroll = true, focus = false } = options;
	const [right, left, up, down, home, end] = [
		e.key === "ArrowRight",
		e.key === "ArrowLeft",
		e.key === "ArrowUp",
		e.key === "ArrowDown",
		e.key === "Home",
		e.key === "End"
	];
	const goingVertical = up || down;
	const goingHorizontal = right || left;
	if (!home && !end && (!goingVertical && !goingHorizontal || arrowKeyOptions === "vertical" && goingHorizontal || arrowKeyOptions === "horizontal" && goingVertical)) return null;
	const allCollectionItems = parentElement ? Array.from(parentElement.querySelectorAll(attributeName)) : itemsArray;
	if (!allCollectionItems.length) return null;
	if (preventScroll) e.preventDefault();
	let item = null;
	if (goingHorizontal || goingVertical) item = findNextFocusableElement(allCollectionItems, currentElement, {
		goForward: goingVertical ? down : dir === "ltr" ? right : left,
		loop
	});
	else if (home) item = allCollectionItems.at(0) || null;
	else if (end) item = allCollectionItems.at(-1) || null;
	if (focus) item?.focus();
	return item;
}
/**
* Recursive function to find the next focusable element to avoid disabled elements
*
* @param elements Elements to navigate
* @param currentElement Current active element
* @param options
* @returns next focusable element
*/
function findNextFocusableElement(elements, currentElement, options, iterations = !elements.includes(currentElement) ? elements.length + 1 : elements.length) {
	if (--iterations === 0) return null;
	const index = elements.indexOf(currentElement);
	let newIndex;
	if (index === -1) newIndex = options.goForward ? 0 : elements.length - 1;
	else newIndex = options.goForward ? index + 1 : index - 1;
	if (!options.loop && (newIndex < 0 || newIndex >= elements.length)) return null;
	const candidate = elements[(newIndex + elements.length) % elements.length];
	if (!candidate) return null;
	if (candidate.hasAttribute("disabled") && candidate.getAttribute("disabled") !== "false") return findNextFocusableElement(elements, candidate, options, iterations);
	return candidate;
}
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/shared/useGraceArea.js
function useGraceArea(triggerElement, containerElement) {
	const isPointerInTransit = refAutoReset(false, 300);
	tryOnScopeDispose(() => {
		isPointerInTransit.value = false;
	});
	const pointerGraceArea = ref(null);
	const pointerExit = createEventHook();
	function handleRemoveGraceArea() {
		pointerGraceArea.value = null;
		isPointerInTransit.value = false;
	}
	function handleCreateGraceArea(event, hoverTarget) {
		if (!hoverTarget) return;
		const currentTarget = event.currentTarget;
		const exitPoint = {
			x: event.clientX,
			y: event.clientY
		};
		const paddedExitPoints = getPaddedExitPoints(exitPoint, getExitSideFromRect(exitPoint, currentTarget.getBoundingClientRect()), 1);
		const hoverTargetPoints = getPointsFromRect(hoverTarget.getBoundingClientRect());
		pointerGraceArea.value = getHull([...paddedExitPoints, ...hoverTargetPoints]);
		isPointerInTransit.value = true;
	}
	watchEffect((cleanupFn) => {
		if (triggerElement.value && containerElement.value) {
			const handleTriggerLeave = (event) => handleCreateGraceArea(event, containerElement.value);
			const handleContentLeave = (event) => handleCreateGraceArea(event, triggerElement.value);
			triggerElement.value.addEventListener("pointerleave", handleTriggerLeave);
			containerElement.value.addEventListener("pointerleave", handleContentLeave);
			cleanupFn(() => {
				triggerElement.value?.removeEventListener("pointerleave", handleTriggerLeave);
				containerElement.value?.removeEventListener("pointerleave", handleContentLeave);
			});
		}
	});
	watchEffect((cleanupFn) => {
		if (pointerGraceArea.value) {
			const handleTrackPointerGrace = (event) => {
				if (!pointerGraceArea.value || !(event.target instanceof Element)) return;
				const target = event.target;
				const pointerPosition = {
					x: event.clientX,
					y: event.clientY
				};
				const hasEnteredTarget = triggerElement.value?.contains(target) || containerElement.value?.contains(target);
				const isPointerOutsideGraceArea = !isPointInPolygon(pointerPosition, pointerGraceArea.value);
				const isAnotherGraceAreaTrigger = !!target.closest("[data-grace-area-trigger]");
				if (hasEnteredTarget) handleRemoveGraceArea();
				else if (isPointerOutsideGraceArea || isAnotherGraceAreaTrigger) {
					handleRemoveGraceArea();
					pointerExit.trigger();
				}
			};
			triggerElement.value?.ownerDocument.addEventListener("pointermove", handleTrackPointerGrace);
			cleanupFn(() => triggerElement.value?.ownerDocument.removeEventListener("pointermove", handleTrackPointerGrace));
		}
	});
	return {
		isPointerInTransit,
		onPointerExit: pointerExit.on
	};
}
function getExitSideFromRect(point, rect) {
	const top = Math.abs(rect.top - point.y);
	const bottom = Math.abs(rect.bottom - point.y);
	const right = Math.abs(rect.right - point.x);
	const left = Math.abs(rect.left - point.x);
	switch (Math.min(top, bottom, right, left)) {
		case left: return "left";
		case right: return "right";
		case top: return "top";
		case bottom: return "bottom";
		default: throw new Error("unreachable");
	}
}
function getPaddedExitPoints(exitPoint, exitSide, padding = 5) {
	const paddedExitPoints = [];
	switch (exitSide) {
		case "top":
			paddedExitPoints.push({
				x: exitPoint.x - padding,
				y: exitPoint.y + padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y + padding
			});
			break;
		case "bottom":
			paddedExitPoints.push({
				x: exitPoint.x - padding,
				y: exitPoint.y - padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y - padding
			});
			break;
		case "left":
			paddedExitPoints.push({
				x: exitPoint.x + padding,
				y: exitPoint.y - padding
			}, {
				x: exitPoint.x + padding,
				y: exitPoint.y + padding
			});
			break;
		case "right":
			paddedExitPoints.push({
				x: exitPoint.x - padding,
				y: exitPoint.y - padding
			}, {
				x: exitPoint.x - padding,
				y: exitPoint.y + padding
			});
			break;
	}
	return paddedExitPoints;
}
function getPointsFromRect(rect) {
	const { top, right, bottom, left } = rect;
	return [
		{
			x: left,
			y: top
		},
		{
			x: right,
			y: top
		},
		{
			x: right,
			y: bottom
		},
		{
			x: left,
			y: bottom
		}
	];
}
function isPointInPolygon(point, polygon) {
	const { x, y } = point;
	let inside = false;
	for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
		const xi = polygon[i].x;
		const yi = polygon[i].y;
		const xj = polygon[j].x;
		const yj = polygon[j].y;
		if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
	}
	return inside;
}
function getHull(points) {
	const newPoints = points.slice();
	newPoints.sort((a, b) => {
		if (a.x < b.x) return -1;
		else if (a.x > b.x) return 1;
		else if (a.y < b.y) return -1;
		else if (a.y > b.y) return 1;
		else return 0;
	});
	return getHullPresorted(newPoints);
}
function getHullPresorted(points) {
	if (points.length <= 1) return points.slice();
	const upperHull = [];
	for (let i = 0; i < points.length; i++) {
		const p = points[i];
		while (upperHull.length >= 2) {
			const q = upperHull.at(-1);
			const r = upperHull[upperHull.length - 2];
			if ((q.x - r.x) * (p.y - r.y) >= (q.y - r.y) * (p.x - r.x)) upperHull.pop();
			else break;
		}
		upperHull.push(p);
	}
	upperHull.pop();
	const lowerHull = [];
	for (let i = points.length - 1; i >= 0; i--) {
		const p = points[i];
		while (lowerHull.length >= 2) {
			const q = lowerHull.at(-1);
			const r = lowerHull[lowerHull.length - 2];
			if ((q.x - r.x) * (p.y - r.y) >= (q.y - r.y) * (p.x - r.x)) lowerHull.pop();
			else break;
		}
		lowerHull.push(p);
	}
	lowerHull.pop();
	if (upperHull.length === 1 && lowerHull.length === 1 && upperHull[0].x === lowerHull[0].x && upperHull[0].y === lowerHull[0].y) return upperHull;
	else return upperHull.concat(lowerHull);
}
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Dialog/DialogTrigger.js
var DialogTrigger_default = /* @__PURE__ */ defineComponent({
	__name: "DialogTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "button"
		}
	},
	setup(__props) {
		const props = __props;
		const rootContext = injectDialogRootContext();
		const { forwardRef, currentElement } = useForwardExpose();
		rootContext.contentId ||= useId(void 0, "reka-dialog-content");
		onMounted(() => {
			rootContext.triggerElement.value = currentElement.value;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Primitive), mergeProps(props, {
				ref: unref(forwardRef),
				type: _ctx.as === "button" ? "button" : void 0,
				"aria-haspopup": "dialog",
				"aria-expanded": unref(rootContext).open.value || false,
				"aria-controls": unref(rootContext).open.value ? unref(rootContext).contentId : void 0,
				"data-state": unref(rootContext).open.value ? "open" : "closed",
				onClick: unref(rootContext).onOpenToggle
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, [
				"type",
				"aria-expanded",
				"aria-controls",
				"data-state",
				"onClick"
			]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Menu/MenuAnchor.js
var MenuAnchor_default = /* @__PURE__ */ defineComponent({
	__name: "MenuAnchor",
	props: {
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(PopperAnchor_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/shared/useIsUsingKeyboard.js
function useIsUsingKeyboardImpl() {
	const isUsingKeyboard = ref(false);
	onMounted(() => {
		useEventListener$1("keydown", () => {
			isUsingKeyboard.value = true;
		}, {
			capture: true,
			passive: true
		});
		useEventListener$1(["pointerdown", "pointermove"], () => {
			isUsingKeyboard.value = false;
		}, {
			capture: true,
			passive: true
		});
	});
	return isUsingKeyboard;
}
var useIsUsingKeyboard = createSharedComposable(useIsUsingKeyboardImpl);
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Menu/MenuRoot.js
var [injectMenuContext, provideMenuContext] = /* @__PURE__ */ createContext(["MenuRoot", "MenuSub"], "MenuContext");
var [injectMenuRootContext, provideMenuRootContext] = /* @__PURE__ */ createContext("MenuRoot");
var MenuRoot_default = /* @__PURE__ */ defineComponent({
	__name: "MenuRoot",
	props: {
		open: {
			type: Boolean,
			required: false,
			default: false
		},
		dir: {
			type: String,
			required: false
		},
		modal: {
			type: Boolean,
			required: false,
			default: true
		}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const { modal, dir: propDir } = toRefs(props);
		const dir = useDirection(propDir);
		const open = useVModel(props, "open", emits);
		const content = ref();
		const isUsingKeyboardRef = useIsUsingKeyboard();
		provideMenuContext({
			open,
			onOpenChange: (value) => {
				open.value = value;
			},
			content,
			onContentChange: (element) => {
				content.value = element;
			}
		});
		provideMenuRootContext({
			onClose: () => {
				open.value = false;
			},
			isUsingKeyboardRef,
			dir,
			modal
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(PopperRoot_default), null, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			});
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Menu/MenuContentImpl.js
var [injectMenuContentContext, provideMenuContentContext] = /* @__PURE__ */ createContext("MenuContent");
var MenuContentImpl_default = /* @__PURE__ */ defineComponent({
	__name: "MenuContentImpl",
	props: /* @__PURE__ */ mergeDefaults({
		loop: {
			type: Boolean,
			required: false
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: false
		},
		disableOutsideScroll: {
			type: Boolean,
			required: false
		},
		trapFocus: {
			type: Boolean,
			required: false
		},
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		sideFlip: {
			type: Boolean,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		alignFlip: {
			type: Boolean,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		hideShiftedArrow: {
			type: Boolean,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: false
		},
		prioritizePosition: {
			type: Boolean,
			required: false
		},
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		}
	}, { ...PopperContentPropsDefaultValue }),
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus",
		"dismiss"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const menuContext = injectMenuContext();
		const rootContext = injectMenuRootContext();
		const { trapFocus, disableOutsidePointerEvents, loop } = toRefs(props);
		useFocusGuards();
		useBodyScrollLock(disableOutsidePointerEvents.value);
		const searchRef = ref("");
		const timerRef = ref(0);
		const pointerGraceTimerRef = ref(0);
		const pointerGraceIntentRef = ref(null);
		const pointerDirRef = ref("right");
		const lastPointerXRef = ref(0);
		const currentItemId = ref(null);
		const rovingFocusGroupRef = ref();
		const { forwardRef, currentElement: contentElement } = useForwardExpose();
		const { handleTypeaheadSearch } = useTypeahead();
		const highlightedElement = ref();
		function onKeydownNavigation(event) {
			const el = useArrowNavigation(event, highlightedElement.value || getActiveElement(), contentElement.value, {
				loop: loop.value,
				arrowKeyOptions: "vertical",
				dir: rootContext?.dir.value,
				focus: false,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			if (el) {
				highlightedElement.value = el;
				el.scrollIntoView({ block: "nearest" });
			}
		}
		function onKeydownEnter() {
			if (highlightedElement.value) highlightedElement.value.click();
		}
		const filterElement = ref();
		const activeSubmenuContext = ref();
		watch(highlightedElement, (el) => {
			if (activeSubmenuContext.value && (el === void 0 || el !== activeSubmenuContext.value.trigger.value)) {
				activeSubmenuContext.value.onOpenChange(false);
				activeSubmenuContext.value = void 0;
			}
		});
		watch(contentElement, (el) => {
			menuContext.onContentChange(el);
		});
		onUnmounted(() => {
			window.clearTimeout(timerRef.value);
		});
		function isPointerMovingToSubmenu(event) {
			return pointerDirRef.value === pointerGraceIntentRef.value?.side && isPointerInGraceArea(event, pointerGraceIntentRef.value?.area);
		}
		async function handleMountAutoFocus(event) {
			emits("openAutoFocus", event);
			if (event.defaultPrevented) return;
			event.preventDefault();
			contentElement.value?.focus({ preventScroll: true });
		}
		function handleKeyDown(event) {
			if (event.defaultPrevented) return;
			const target = event.target;
			const isKeyDownInside = target.closest("[data-reka-menu-content]") === event.currentTarget;
			const isKeyDownInTextField = ["input", "textarea"].includes(target.tagName.toLowerCase());
			const isModifierKey = event.ctrlKey || event.altKey || event.metaKey;
			const isCharacterKey = event.key.length === 1;
			const el = useArrowNavigation(event, getActiveElement(), contentElement.value, {
				loop: loop.value,
				arrowKeyOptions: "vertical",
				dir: rootContext?.dir.value,
				focus: true,
				attributeName: "[data-reka-collection-item]:not([data-disabled])"
			});
			if (el) return el?.focus();
			if (event.code === "Space") return;
			const collectionItems = rovingFocusGroupRef.value?.getItems() ?? [];
			if (isKeyDownInside) {
				if (event.key === "Tab") event.preventDefault();
				if (!isModifierKey && isCharacterKey && !isKeyDownInTextField) handleTypeaheadSearch(event.key, collectionItems);
			}
			if (event.target !== contentElement.value) return;
			if (!FIRST_LAST_KEYS.includes(event.key)) return;
			event.preventDefault();
			const candidateNodes = [...collectionItems.map((item) => item.ref)];
			if (LAST_KEYS.includes(event.key)) candidateNodes.reverse();
			focusFirst(candidateNodes);
		}
		function handleBlur(event) {
			if (!event?.currentTarget?.contains?.(event.target)) {
				window.clearTimeout(timerRef.value);
				searchRef.value = "";
			}
		}
		function handlePointerMove(event) {
			if (!isMouseEvent(event)) return;
			const target = event.target;
			const pointerXHasChanged = lastPointerXRef.value !== event.clientX;
			if ((event?.currentTarget)?.contains(target) && pointerXHasChanged) {
				pointerDirRef.value = event.clientX > lastPointerXRef.value ? "right" : "left";
				lastPointerXRef.value = event.clientX;
			}
		}
		function handlePointerEnter(event) {
			if (!isMouseEvent(event)) return;
			if (filterElement.value) filterElement.value.focus();
		}
		provideMenuContentContext({
			onItemEnter: (event) => {
				if (isPointerMovingToSubmenu(event)) return true;
				else return false;
			},
			onItemLeave: (event) => {
				if (isPointerMovingToSubmenu(event)) return;
				if (!["INPUT", "TEXTAREA"].includes(getActiveElement()?.tagName || "")) contentElement.value?.focus();
				currentItemId.value = null;
			},
			onTriggerLeave: (event) => {
				if (isPointerMovingToSubmenu(event)) return true;
				else return false;
			},
			searchRef,
			highlightedElement,
			onKeydownNavigation,
			onKeydownEnter,
			filterElement,
			onFilterElementChange: (el) => {
				filterElement.value = el;
			},
			activeSubmenuContext,
			pointerGraceTimerRef,
			onPointerGraceIntentChange: (intent) => {
				pointerGraceIntentRef.value = intent;
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(FocusScope_default), {
				"as-child": "",
				trapped: unref(trapFocus),
				onMountAutoFocus: handleMountAutoFocus,
				onUnmountAutoFocus: _cache[7] || (_cache[7] = ($event) => emits("closeAutoFocus", $event))
			}, {
				default: withCtx(() => [createVNode(unref(DismissableLayer_default), {
					"as-child": "",
					"disable-outside-pointer-events": unref(disableOutsidePointerEvents),
					onEscapeKeyDown: _cache[2] || (_cache[2] = ($event) => emits("escapeKeyDown", $event)),
					onPointerDownOutside: _cache[3] || (_cache[3] = ($event) => emits("pointerDownOutside", $event)),
					onFocusOutside: _cache[4] || (_cache[4] = ($event) => emits("focusOutside", $event)),
					onInteractOutside: _cache[5] || (_cache[5] = ($event) => emits("interactOutside", $event)),
					onDismiss: _cache[6] || (_cache[6] = ($event) => emits("dismiss"))
				}, {
					default: withCtx(() => [createVNode(unref(RovingFocusGroup_default), {
						ref_key: "rovingFocusGroupRef",
						ref: rovingFocusGroupRef,
						"current-tab-stop-id": currentItemId.value,
						"onUpdate:currentTabStopId": _cache[0] || (_cache[0] = ($event) => currentItemId.value = $event),
						"as-child": "",
						orientation: "vertical",
						dir: unref(rootContext).dir.value,
						loop: unref(loop),
						onEntryFocus: _cache[1] || (_cache[1] = (event) => {
							emits("entryFocus", event);
							if (!unref(rootContext).isUsingKeyboardRef.value) event.preventDefault();
						})
					}, {
						default: withCtx(() => [createVNode(unref(PopperContent_default), {
							ref: unref(forwardRef),
							role: "menu",
							as: _ctx.as,
							"as-child": _ctx.asChild,
							"aria-orientation": "vertical",
							"data-reka-menu-content": "",
							"data-state": unref(getOpenState)(unref(menuContext).open.value),
							dir: unref(rootContext).dir.value,
							side: _ctx.side,
							"side-offset": _ctx.sideOffset,
							align: _ctx.align,
							"align-offset": _ctx.alignOffset,
							"avoid-collisions": _ctx.avoidCollisions,
							"collision-boundary": _ctx.collisionBoundary,
							"collision-padding": _ctx.collisionPadding,
							"arrow-padding": _ctx.arrowPadding,
							"prioritize-position": _ctx.prioritizePosition,
							"position-strategy": _ctx.positionStrategy,
							"update-position-strategy": _ctx.updatePositionStrategy,
							sticky: _ctx.sticky,
							"hide-when-detached": _ctx.hideWhenDetached,
							reference: _ctx.reference,
							onKeydown: handleKeyDown,
							onBlur: handleBlur,
							onPointermove: handlePointerMove,
							onPointerenter: handlePointerEnter
						}, {
							default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
							_: 3
						}, 8, [
							"as",
							"as-child",
							"data-state",
							"dir",
							"side",
							"side-offset",
							"align",
							"align-offset",
							"avoid-collisions",
							"collision-boundary",
							"collision-padding",
							"arrow-padding",
							"prioritize-position",
							"position-strategy",
							"update-position-strategy",
							"sticky",
							"hide-when-detached",
							"reference"
						])]),
						_: 3
					}, 8, [
						"current-tab-stop-id",
						"dir",
						"loop"
					])]),
					_: 3
				}, 8, ["disable-outside-pointer-events"])]),
				_: 3
			}, 8, ["trapped"]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Menu/MenuItemImpl.js
var MenuItemImpl_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "MenuItemImpl",
	props: {
		disabled: {
			type: Boolean,
			required: false
		},
		textValue: {
			type: String,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		}
	},
	setup(__props) {
		const props = __props;
		const contentContext = injectMenuContentContext();
		const { forwardRef, currentElement } = useForwardExpose();
		const { CollectionItem } = useCollection();
		const isFocused = ref(false);
		const isHighlighted = computed(() => isFocused.value || contentContext.highlightedElement.value === currentElement.value);
		async function handlePointerMove(event) {
			if (event.defaultPrevented || !isMouseEvent(event)) return;
			if (props.disabled) contentContext.onItemLeave(event);
			else if (!contentContext.onItemEnter(event)) {
				const item = event.currentTarget;
				contentContext.highlightedElement.value = item;
				if (!["INPUT", "TEXTAREA"].includes(getActiveElement()?.tagName || "")) item.focus({ preventScroll: true });
			}
		}
		async function handlePointerLeave(event) {
			await nextTick();
			if (event.defaultPrevented) return;
			if (!isMouseEvent(event)) return;
			contentContext.onItemLeave(event);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(CollectionItem), { value: { textValue: _ctx.textValue } }, {
				default: withCtx(() => [createVNode(unref(Primitive), mergeProps({
					ref: unref(forwardRef),
					role: "menuitem",
					tabindex: "-1"
				}, _ctx.$attrs, {
					as: _ctx.as,
					"as-child": _ctx.asChild,
					"aria-disabled": _ctx.disabled || void 0,
					"data-disabled": _ctx.disabled ? "" : void 0,
					"data-highlighted": isHighlighted.value ? "" : void 0,
					onPointermove: handlePointerMove,
					onPointerleave: handlePointerLeave,
					onFocus: _cache[0] || (_cache[0] = async (event) => {
						await nextTick();
						if (event.defaultPrevented || _ctx.disabled) return;
						isFocused.value = true;
						unref(contentContext).highlightedElement.value = event.currentTarget;
					}),
					onBlur: _cache[1] || (_cache[1] = async (event) => {
						await nextTick();
						if (event.defaultPrevented) return;
						isFocused.value = false;
					})
				}), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 16, [
					"as",
					"as-child",
					"aria-disabled",
					"data-disabled",
					"data-highlighted"
				])]),
				_: 3
			}, 8, ["value"]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Menu/MenuItem.js
var MenuItem_default = /* @__PURE__ */ defineComponent({
	__name: "MenuItem",
	props: {
		disabled: {
			type: Boolean,
			required: false
		},
		textValue: {
			type: String,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const { forwardRef, currentElement } = useForwardExpose();
		const rootContext = injectMenuRootContext();
		const contentContext = injectMenuContentContext();
		const isPointerDownRef = ref(false);
		async function handleSelect() {
			const menuItem = currentElement.value;
			if (!props.disabled && menuItem) {
				const itemSelectEvent = new CustomEvent(ITEM_SELECT, {
					bubbles: true,
					cancelable: true
				});
				emits("select", itemSelectEvent);
				await nextTick();
				if (itemSelectEvent.defaultPrevented) isPointerDownRef.value = false;
				else rootContext.onClose();
			}
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(MenuItemImpl_default, mergeProps(props, {
				ref: unref(forwardRef),
				onClick: handleSelect,
				onPointerdown: _cache[0] || (_cache[0] = () => {
					isPointerDownRef.value = true;
				}),
				onPointerup: _cache[1] || (_cache[1] = async (event) => {
					await nextTick();
					if (event.defaultPrevented) return;
					if (!isPointerDownRef.value) event.currentTarget?.click();
				}),
				onKeydown: _cache[2] || (_cache[2] = async (event) => {
					const isTypingAhead = unref(contentContext).searchRef.value !== "";
					if (_ctx.disabled || isTypingAhead && event.key === " ") return;
					if (unref(SELECTION_KEYS).includes(event.key)) {
						event.currentTarget?.click();
						/**
						* We prevent default browser behaviour for selection keys as they should trigger
						* a selection only:
						* - prevents space from scrolling the page.
						* - if keydown causes focus to move, prevents keydown from firing on the new target.
						*/
						event.preventDefault();
					}
				})
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Menu/MenuRootContentModal.js
var MenuRootContentModal_default = /* @__PURE__ */ defineComponent({
	__name: "MenuRootContentModal",
	props: {
		loop: {
			type: Boolean,
			required: false
		},
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		sideFlip: {
			type: Boolean,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		alignFlip: {
			type: Boolean,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		hideShiftedArrow: {
			type: Boolean,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: false
		},
		prioritizePosition: {
			type: Boolean,
			required: false
		},
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const forwarded = useForwardPropsEmits(props, emits);
		const menuContext = injectMenuContext();
		const { forwardRef, currentElement } = useForwardExpose();
		useHideOthers(currentElement);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(MenuContentImpl_default, mergeProps(unref(forwarded), {
				ref: unref(forwardRef),
				"trap-focus": unref(menuContext).open.value,
				"disable-outside-pointer-events": unref(menuContext).open.value,
				"disable-outside-scroll": true,
				onDismiss: _cache[0] || (_cache[0] = ($event) => unref(menuContext).onOpenChange(false)),
				onFocusOutside: _cache[1] || (_cache[1] = withModifiers(($event) => emits("focusOutside", $event), ["prevent"]))
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, ["trap-focus", "disable-outside-pointer-events"]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Menu/MenuRootContentNonModal.js
var MenuRootContentNonModal_default = /* @__PURE__ */ defineComponent({
	__name: "MenuRootContentNonModal",
	props: {
		loop: {
			type: Boolean,
			required: false
		},
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		sideFlip: {
			type: Boolean,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		alignFlip: {
			type: Boolean,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		hideShiftedArrow: {
			type: Boolean,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: false
		},
		prioritizePosition: {
			type: Boolean,
			required: false
		},
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const forwarded = useForwardPropsEmits(__props, __emit);
		const menuContext = injectMenuContext();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(MenuContentImpl_default, mergeProps(unref(forwarded), {
				"trap-focus": false,
				"disable-outside-pointer-events": false,
				"disable-outside-scroll": false,
				onDismiss: _cache[0] || (_cache[0] = ($event) => unref(menuContext).onOpenChange(false))
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Menu/MenuContent.js
var MenuContent_default = /* @__PURE__ */ defineComponent({
	__name: "MenuContent",
	props: {
		forceMount: {
			type: Boolean,
			required: false
		},
		loop: {
			type: Boolean,
			required: false
		},
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		sideFlip: {
			type: Boolean,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		alignFlip: {
			type: Boolean,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		hideShiftedArrow: {
			type: Boolean,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: false
		},
		prioritizePosition: {
			type: Boolean,
			required: false
		},
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"entryFocus",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const forwarded = useForwardPropsEmits(__props, __emit);
		const menuContext = injectMenuContext();
		const rootContext = injectMenuRootContext();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Presence_default), { present: _ctx.forceMount || unref(menuContext).open.value }, {
				default: withCtx(() => [unref(rootContext).modal.value ? (openBlock(), createBlock(MenuRootContentModal_default, normalizeProps(mergeProps({ key: 0 }, {
					..._ctx.$attrs,
					...unref(forwarded)
				})), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 16)) : (openBlock(), createBlock(MenuRootContentNonModal_default, normalizeProps(mergeProps({ key: 1 }, {
					..._ctx.$attrs,
					...unref(forwarded)
				})), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 16))]),
				_: 3
			}, 8, ["present"]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Menu/MenuPortal.js
var MenuPortal_default = /* @__PURE__ */ defineComponent({
	__name: "MenuPortal",
	props: {
		to: {
			type: null,
			required: false
		},
		disabled: {
			type: Boolean,
			required: false
		},
		defer: {
			type: Boolean,
			required: false
		},
		forceMount: {
			type: Boolean,
			required: false
		}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Teleport_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Popover/PopoverRoot.js
var [injectPopoverRootContext, providePopoverRootContext] = /* @__PURE__ */ createContext("PopoverRoot");
var PopoverRoot_default = /* @__PURE__ */ defineComponent({
	__name: "PopoverRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: false,
			default: false
		},
		open: {
			type: Boolean,
			required: false,
			default: void 0
		},
		modal: {
			type: Boolean,
			required: false,
			default: false
		}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { modal } = toRefs(props);
		const open = useVModel(props, "open", emit, {
			defaultValue: props.defaultOpen,
			passive: props.open === void 0
		});
		providePopoverRootContext({
			contentId: "",
			triggerId: "",
			modal,
			open,
			onOpenChange: (value) => {
				open.value = value;
			},
			onOpenToggle: () => {
				open.value = !open.value;
			},
			triggerElement: ref(),
			hasCustomAnchor: ref(false)
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(PopperRoot_default), null, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", {
					open: unref(open),
					close: () => open.value = false
				})]),
				_: 3
			});
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Popover/PopoverContentImpl.js
var PopoverContentImpl_default = /* @__PURE__ */ defineComponent({
	__name: "PopoverContentImpl",
	props: {
		trapFocus: {
			type: Boolean,
			required: false
		},
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		sideFlip: {
			type: Boolean,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		alignFlip: {
			type: Boolean,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		hideShiftedArrow: {
			type: Boolean,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: false
		},
		prioritizePosition: {
			type: Boolean,
			required: false
		},
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: false
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const forwarded = useForwardProps(reactiveOmit(props, "trapFocus", "disableOutsidePointerEvents"));
		const { forwardRef } = useForwardExpose();
		const rootContext = injectPopoverRootContext();
		useFocusGuards();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(FocusScope_default), {
				"as-child": "",
				loop: "",
				trapped: _ctx.trapFocus,
				onMountAutoFocus: _cache[5] || (_cache[5] = ($event) => emits("openAutoFocus", $event)),
				onUnmountAutoFocus: _cache[6] || (_cache[6] = ($event) => emits("closeAutoFocus", $event))
			}, {
				default: withCtx(() => [createVNode(unref(DismissableLayer_default), {
					"as-child": "",
					"disable-outside-pointer-events": _ctx.disableOutsidePointerEvents,
					onPointerDownOutside: _cache[0] || (_cache[0] = ($event) => emits("pointerDownOutside", $event)),
					onInteractOutside: _cache[1] || (_cache[1] = ($event) => emits("interactOutside", $event)),
					onEscapeKeyDown: _cache[2] || (_cache[2] = ($event) => emits("escapeKeyDown", $event)),
					onFocusOutside: _cache[3] || (_cache[3] = ($event) => emits("focusOutside", $event)),
					onDismiss: _cache[4] || (_cache[4] = ($event) => unref(rootContext).onOpenChange(false))
				}, {
					default: withCtx(() => [createVNode(unref(PopperContent_default), mergeProps(unref(forwarded), {
						id: unref(rootContext).contentId,
						ref: unref(forwardRef),
						"data-state": unref(rootContext).open.value ? "open" : "closed",
						"aria-labelledby": unref(rootContext).triggerId,
						style: {
							"--reka-popover-content-transform-origin": "var(--reka-popper-transform-origin)",
							"--reka-popover-content-available-width": "var(--reka-popper-available-width)",
							"--reka-popover-content-available-height": "var(--reka-popper-available-height)",
							"--reka-popover-trigger-width": "var(--reka-popper-anchor-width)",
							"--reka-popover-trigger-height": "var(--reka-popper-anchor-height)"
						},
						role: "dialog"
					}), {
						default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
						_: 3
					}, 16, [
						"id",
						"data-state",
						"aria-labelledby"
					])]),
					_: 3
				}, 8, ["disable-outside-pointer-events"])]),
				_: 3
			}, 8, ["trapped"]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Popover/PopoverContentModal.js
var PopoverContentModal_default = /* @__PURE__ */ defineComponent({
	__name: "PopoverContentModal",
	props: {
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		sideFlip: {
			type: Boolean,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		alignFlip: {
			type: Boolean,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		hideShiftedArrow: {
			type: Boolean,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: false
		},
		prioritizePosition: {
			type: Boolean,
			required: false
		},
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: false
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const rootContext = injectPopoverRootContext();
		const isRightClickOutsideRef = ref(false);
		useBodyScrollLock(true);
		const forwarded = useForwardPropsEmits(props, emits);
		const { forwardRef, currentElement } = useForwardExpose();
		useHideOthers(currentElement);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(PopoverContentImpl_default, mergeProps(unref(forwarded), {
				ref: unref(forwardRef),
				"trap-focus": unref(rootContext).open.value,
				"disable-outside-pointer-events": "",
				onCloseAutoFocus: _cache[0] || (_cache[0] = withModifiers((event) => {
					emits("closeAutoFocus", event);
					if (!isRightClickOutsideRef.value) unref(rootContext).triggerElement.value?.focus();
				}, ["prevent"])),
				onPointerDownOutside: _cache[1] || (_cache[1] = (event) => {
					emits("pointerDownOutside", event);
					const originalEvent = event.detail.originalEvent;
					const ctrlLeftClick = originalEvent.button === 0 && originalEvent.ctrlKey === true;
					isRightClickOutsideRef.value = originalEvent.button === 2 || ctrlLeftClick;
				}),
				onFocusOutside: _cache[2] || (_cache[2] = withModifiers(() => {}, ["prevent"]))
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, ["trap-focus"]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Popover/PopoverContentNonModal.js
var PopoverContentNonModal_default = /* @__PURE__ */ defineComponent({
	__name: "PopoverContentNonModal",
	props: {
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		sideFlip: {
			type: Boolean,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		alignFlip: {
			type: Boolean,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		hideShiftedArrow: {
			type: Boolean,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: false
		},
		prioritizePosition: {
			type: Boolean,
			required: false
		},
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: false
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const rootContext = injectPopoverRootContext();
		const hasInteractedOutsideRef = ref(false);
		const hasPointerDownOutsideRef = ref(false);
		const forwarded = useForwardPropsEmits(props, emits);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(PopoverContentImpl_default, mergeProps(unref(forwarded), {
				"trap-focus": false,
				"disable-outside-pointer-events": false,
				onCloseAutoFocus: _cache[0] || (_cache[0] = (event) => {
					emits("closeAutoFocus", event);
					if (!event.defaultPrevented) {
						if (!hasInteractedOutsideRef.value) unref(rootContext).triggerElement.value?.focus();
						event.preventDefault();
					}
					hasInteractedOutsideRef.value = false;
					hasPointerDownOutsideRef.value = false;
				}),
				onInteractOutside: _cache[1] || (_cache[1] = async (event) => {
					emits("interactOutside", event);
					if (!event.defaultPrevented) {
						hasInteractedOutsideRef.value = true;
						if (event.detail.originalEvent.type === "pointerdown") hasPointerDownOutsideRef.value = true;
					}
					const target = event.target;
					if (unref(rootContext).triggerElement.value?.contains(target)) event.preventDefault();
					if (event.detail.originalEvent.type === "focusin" && hasPointerDownOutsideRef.value) event.preventDefault();
				})
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Popover/PopoverContent.js
var PopoverContent_default = /* @__PURE__ */ defineComponent({
	__name: "PopoverContent",
	props: {
		forceMount: {
			type: Boolean,
			required: false
		},
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		sideFlip: {
			type: Boolean,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		alignFlip: {
			type: Boolean,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		hideShiftedArrow: {
			type: Boolean,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: false
		},
		prioritizePosition: {
			type: Boolean,
			required: false
		},
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: false
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const rootContext = injectPopoverRootContext();
		const forwarded = useForwardPropsEmits(props, emits);
		const { forwardRef } = useForwardExpose();
		rootContext.contentId ||= useId(void 0, "reka-popover-content");
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Presence_default), { present: _ctx.forceMount || unref(rootContext).open.value }, {
				default: withCtx(() => [unref(rootContext).modal.value ? (openBlock(), createBlock(PopoverContentModal_default, mergeProps({ key: 0 }, unref(forwarded), { ref: unref(forwardRef) }), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 16)) : (openBlock(), createBlock(PopoverContentNonModal_default, mergeProps({ key: 1 }, unref(forwarded), { ref: unref(forwardRef) }), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 16))]),
				_: 3
			}, 8, ["present"]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Popover/PopoverPortal.js
var PopoverPortal_default = /* @__PURE__ */ defineComponent({
	__name: "PopoverPortal",
	props: {
		to: {
			type: null,
			required: false
		},
		disabled: {
			type: Boolean,
			required: false
		},
		defer: {
			type: Boolean,
			required: false
		},
		forceMount: {
			type: Boolean,
			required: false
		}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Teleport_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Popover/PopoverTrigger.js
var PopoverTrigger_default = /* @__PURE__ */ defineComponent({
	__name: "PopoverTrigger",
	props: {
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "button"
		}
	},
	setup(__props) {
		const props = __props;
		const rootContext = injectPopoverRootContext();
		const { forwardRef, currentElement: triggerElement } = useForwardExpose();
		rootContext.triggerId ||= useId(void 0, "reka-popover-trigger");
		onMounted(() => {
			rootContext.triggerElement.value = triggerElement.value;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(resolveDynamicComponent(unref(rootContext).hasCustomAnchor.value ? unref(Primitive) : unref(PopperAnchor_default)), { "as-child": "" }, {
				default: withCtx(() => [createVNode(unref(Primitive), {
					id: unref(rootContext).triggerId,
					ref: unref(forwardRef),
					type: _ctx.as === "button" ? "button" : void 0,
					"aria-haspopup": "dialog",
					"aria-expanded": unref(rootContext).open.value,
					"aria-controls": unref(rootContext).contentId,
					"data-state": unref(rootContext).open.value ? "open" : "closed",
					as: _ctx.as,
					"as-child": props.asChild,
					onClick: unref(rootContext).onOpenToggle
				}, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 8, [
					"id",
					"type",
					"aria-expanded",
					"aria-controls",
					"data-state",
					"as",
					"as-child",
					"onClick"
				])]),
				_: 3
			});
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/DropdownMenu/DropdownMenuRoot.js
var [injectDropdownMenuRootContext, provideDropdownMenuRootContext] = /* @__PURE__ */ createContext("DropdownMenuRoot");
var DropdownMenuRoot_default = /* @__PURE__ */ defineComponent({
	__name: "DropdownMenuRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: false
		},
		open: {
			type: Boolean,
			required: false,
			default: void 0
		},
		dir: {
			type: String,
			required: false
		},
		modal: {
			type: Boolean,
			required: false,
			default: true
		}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		useForwardExpose();
		const open = useVModel(props, "open", emit, {
			defaultValue: props.defaultOpen,
			passive: props.open === void 0
		});
		const triggerElement = ref();
		const { modal, dir: propDir } = toRefs(props);
		const dir = useDirection(propDir);
		provideDropdownMenuRootContext({
			open,
			onOpenChange: (value) => {
				open.value = value;
			},
			onOpenToggle: () => {
				open.value = !open.value;
			},
			triggerId: "",
			triggerElement,
			contentId: "",
			modal,
			dir
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(MenuRoot_default), {
				open: unref(open),
				"onUpdate:open": _cache[0] || (_cache[0] = ($event) => isRef(open) ? open.value = $event : null),
				dir: unref(dir),
				modal: unref(modal)
			}, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", { open: unref(open) })]),
				_: 3
			}, 8, [
				"open",
				"dir",
				"modal"
			]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/DropdownMenu/DropdownMenuContent.js
var DropdownMenuContent_default = /* @__PURE__ */ defineComponent({
	__name: "DropdownMenuContent",
	props: {
		forceMount: {
			type: Boolean,
			required: false
		},
		loop: {
			type: Boolean,
			required: false
		},
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		sideFlip: {
			type: Boolean,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		alignFlip: {
			type: Boolean,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		hideShiftedArrow: {
			type: Boolean,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		},
		disableUpdateOnLayoutShift: {
			type: Boolean,
			required: false
		},
		prioritizePosition: {
			type: Boolean,
			required: false
		},
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const forwarded = useForwardPropsEmits(__props, __emit);
		useForwardExpose();
		const rootContext = injectDropdownMenuRootContext();
		const hasInteractedOutsideRef = ref(false);
		function handleCloseAutoFocus(event) {
			if (event.defaultPrevented) return;
			if (!hasInteractedOutsideRef.value) setTimeout(() => {
				rootContext.triggerElement.value?.focus();
			}, 0);
			hasInteractedOutsideRef.value = false;
			event.preventDefault();
		}
		rootContext.contentId ||= useId(void 0, "reka-dropdown-menu-content");
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(MenuContent_default), mergeProps(unref(forwarded), {
				id: unref(rootContext).contentId,
				"aria-labelledby": unref(rootContext)?.triggerId,
				style: {
					"--reka-dropdown-menu-content-transform-origin": "var(--reka-popper-transform-origin)",
					"--reka-dropdown-menu-content-available-width": "var(--reka-popper-available-width)",
					"--reka-dropdown-menu-content-available-height": "var(--reka-popper-available-height)",
					"--reka-dropdown-menu-trigger-width": "var(--reka-popper-anchor-width)",
					"--reka-dropdown-menu-trigger-height": "var(--reka-popper-anchor-height)"
				},
				onCloseAutoFocus: handleCloseAutoFocus,
				onInteractOutside: _cache[0] || (_cache[0] = (event) => {
					if (event.defaultPrevented) return;
					const originalEvent = event.detail.originalEvent;
					const ctrlLeftClick = originalEvent.button === 0 && originalEvent.ctrlKey === true;
					const isRightClick = originalEvent.button === 2 || ctrlLeftClick;
					if (!unref(rootContext).modal.value || isRightClick) hasInteractedOutsideRef.value = true;
					if (unref(rootContext).triggerElement.value?.contains(event.target)) event.preventDefault();
				})
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, ["id", "aria-labelledby"]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/DropdownMenu/DropdownMenuItem.js
var DropdownMenuItem_default = /* @__PURE__ */ defineComponent({
	__name: "DropdownMenuItem",
	props: {
		disabled: {
			type: Boolean,
			required: false
		},
		textValue: {
			type: String,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		}
	},
	emits: ["select"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emitsAsProps = useEmitAsProps(__emit);
		useForwardExpose();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(MenuItem_default), normalizeProps(guardReactiveProps({
				...props,
				...unref(emitsAsProps)
			})), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/DropdownMenu/DropdownMenuPortal.js
var DropdownMenuPortal_default = /* @__PURE__ */ defineComponent({
	__name: "DropdownMenuPortal",
	props: {
		to: {
			type: null,
			required: false
		},
		disabled: {
			type: Boolean,
			required: false
		},
		defer: {
			type: Boolean,
			required: false
		},
		forceMount: {
			type: Boolean,
			required: false
		}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(MenuPortal_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/DropdownMenu/DropdownMenuTrigger.js
var DropdownMenuTrigger_default = /* @__PURE__ */ defineComponent({
	__name: "DropdownMenuTrigger",
	props: {
		disabled: {
			type: Boolean,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "button"
		}
	},
	setup(__props) {
		const props = __props;
		const rootContext = injectDropdownMenuRootContext();
		const { forwardRef, currentElement: triggerElement } = useForwardExpose();
		onMounted(() => {
			rootContext.triggerElement = triggerElement;
		});
		rootContext.triggerId ||= useId(void 0, "reka-dropdown-menu-trigger");
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(MenuAnchor_default), { "as-child": "" }, {
				default: withCtx(() => [createVNode(unref(Primitive), {
					id: unref(rootContext).triggerId,
					ref: unref(forwardRef),
					type: _ctx.as === "button" ? "button" : void 0,
					"as-child": props.asChild,
					as: _ctx.as,
					"aria-haspopup": "menu",
					"aria-expanded": unref(rootContext).open.value,
					"aria-controls": unref(rootContext).open.value ? unref(rootContext).contentId : void 0,
					"data-disabled": _ctx.disabled ? "" : void 0,
					disabled: _ctx.disabled,
					"data-state": unref(rootContext).open.value ? "open" : "closed",
					onClick: _cache[0] || (_cache[0] = async (event) => {
						if (!_ctx.disabled && event.button === 0 && event.ctrlKey === false) {
							unref(rootContext)?.onOpenToggle();
							await nextTick();
							if (unref(rootContext).open.value) event.preventDefault();
						}
					}),
					onKeydown: _cache[1] || (_cache[1] = withKeys((event) => {
						if (_ctx.disabled) return;
						if (["Enter", " "].includes(event.key)) unref(rootContext).onOpenToggle();
						if (event.key === "ArrowDown") unref(rootContext).onOpenChange(true);
						if ([
							"Enter",
							" ",
							"ArrowDown"
						].includes(event.key)) event.preventDefault();
					}, [
						"enter",
						"space",
						"arrow-down"
					]))
				}, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 8, [
					"id",
					"type",
					"as-child",
					"as",
					"aria-expanded",
					"aria-controls",
					"data-disabled",
					"disabled",
					"data-state"
				])]),
				_: 3
			});
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Tooltip/TooltipArrow.js
var TooltipArrow_default = /* @__PURE__ */ defineComponent({
	__name: "TooltipArrow",
	props: {
		width: {
			type: Number,
			required: false,
			default: 10
		},
		height: {
			type: Number,
			required: false,
			default: 5
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "svg"
		}
	},
	setup(__props) {
		const props = __props;
		useForwardExpose();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(PopperArrow_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Tooltip/TooltipProvider.js
var [injectTooltipProviderContext, provideTooltipProviderContext] = /* @__PURE__ */ createContext("TooltipProvider");
var TooltipProvider_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "TooltipProvider",
	props: {
		delayDuration: {
			type: Number,
			required: false,
			default: 700
		},
		skipDelayDuration: {
			type: Number,
			required: false,
			default: 300
		},
		disableHoverableContent: {
			type: Boolean,
			required: false,
			default: false
		},
		disableClosingTrigger: {
			type: Boolean,
			required: false
		},
		disabled: {
			type: Boolean,
			required: false
		},
		ignoreNonKeyboardFocus: {
			type: Boolean,
			required: false,
			default: false
		},
		content: {
			type: Object,
			required: false
		}
	},
	setup(__props) {
		const { delayDuration, skipDelayDuration, disableHoverableContent, disableClosingTrigger, ignoreNonKeyboardFocus, disabled, content } = toRefs(__props);
		useForwardExpose();
		const isOpenDelayed = ref(true);
		const isPointerInTransitRef = ref(false);
		const { start: startTimer, stop: clearTimer } = useTimeoutFn(() => {
			isOpenDelayed.value = true;
		}, skipDelayDuration, { immediate: false });
		provideTooltipProviderContext({
			isOpenDelayed,
			delayDuration,
			onOpen() {
				clearTimer();
				isOpenDelayed.value = false;
			},
			onClose() {
				startTimer();
			},
			isPointerInTransitRef,
			disableHoverableContent,
			disableClosingTrigger,
			disabled,
			ignoreNonKeyboardFocus,
			content
		});
		return (_ctx, _cache) => {
			return renderSlot(_ctx.$slots, "default");
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Tooltip/utils.js
var TOOLTIP_OPEN = "tooltip.open";
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Tooltip/TooltipRoot.js
var [injectTooltipRootContext, provideTooltipRootContext] = /* @__PURE__ */ createContext("TooltipRoot");
var TooltipRoot_default = /* @__PURE__ */ defineComponent({
	__name: "TooltipRoot",
	props: {
		defaultOpen: {
			type: Boolean,
			required: false,
			default: false
		},
		open: {
			type: Boolean,
			required: false,
			default: void 0
		},
		delayDuration: {
			type: Number,
			required: false,
			default: void 0
		},
		disableHoverableContent: {
			type: Boolean,
			required: false,
			default: void 0
		},
		disableClosingTrigger: {
			type: Boolean,
			required: false,
			default: void 0
		},
		disabled: {
			type: Boolean,
			required: false,
			default: void 0
		},
		ignoreNonKeyboardFocus: {
			type: Boolean,
			required: false,
			default: void 0
		}
	},
	emits: ["update:open"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		useForwardExpose();
		const providerContext = injectTooltipProviderContext();
		const disableHoverableContent = computed(() => props.disableHoverableContent ?? providerContext.disableHoverableContent.value);
		const disableClosingTrigger = computed(() => props.disableClosingTrigger ?? providerContext.disableClosingTrigger.value);
		const disableTooltip = computed(() => props.disabled ?? providerContext.disabled.value);
		const delayDuration = computed(() => props.delayDuration ?? providerContext.delayDuration.value);
		const ignoreNonKeyboardFocus = computed(() => props.ignoreNonKeyboardFocus ?? providerContext.ignoreNonKeyboardFocus.value);
		const open = useVModel(props, "open", emit, {
			defaultValue: props.defaultOpen,
			passive: props.open === void 0
		});
		watch(open, (isOpen) => {
			if (!providerContext.onClose) return;
			if (isOpen) {
				providerContext.onOpen();
				document.dispatchEvent(new CustomEvent(TOOLTIP_OPEN));
			} else providerContext.onClose();
		});
		const wasOpenDelayedRef = ref(false);
		const trigger = ref();
		const stateAttribute = computed(() => {
			if (!open.value) return "closed";
			return wasOpenDelayedRef.value ? "delayed-open" : "instant-open";
		});
		const { start: startTimer, stop: clearTimer } = useTimeoutFn(() => {
			wasOpenDelayedRef.value = true;
			open.value = true;
		}, delayDuration, { immediate: false });
		function handleOpen() {
			clearTimer();
			wasOpenDelayedRef.value = false;
			open.value = true;
		}
		function handleClose() {
			clearTimer();
			open.value = false;
		}
		function handleDelayedOpen() {
			startTimer();
		}
		provideTooltipRootContext({
			contentId: "",
			open,
			stateAttribute,
			trigger,
			onTriggerChange(el) {
				trigger.value = el;
			},
			onTriggerEnter() {
				if (providerContext.isOpenDelayed.value) handleDelayedOpen();
				else handleOpen();
			},
			onTriggerLeave() {
				if (disableHoverableContent.value) handleClose();
				else clearTimer();
			},
			onOpen: handleOpen,
			onClose: handleClose,
			disableHoverableContent,
			disableClosingTrigger,
			disabled: disableTooltip,
			ignoreNonKeyboardFocus
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(PopperRoot_default), null, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", { open: unref(open) })]),
				_: 3
			});
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Tooltip/TooltipContentImpl.js
var TooltipContentImpl_default = /* @__PURE__ */ defineComponent({
	__name: "TooltipContentImpl",
	props: {
		ariaLabel: {
			type: String,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false,
			default: void 0
		},
		as: {
			type: null,
			required: false
		},
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false,
			default: void 0
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false,
			default: void 0
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		}
	},
	emits: ["escapeKeyDown", "pointerDownOutside"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const rootContext = injectTooltipRootContext();
		const providerContext = injectTooltipProviderContext();
		const { forwardRef, currentElement } = useForwardExpose();
		const ariaLabel = computed(() => props.ariaLabel || currentElement.value?.textContent);
		const popperContentProps = computed(() => {
			const { ariaLabel: _, ...restProps } = props;
			return defu(restProps, providerContext.content.value ?? {}, {
				side: "top",
				sideOffset: 0,
				align: "center",
				avoidCollisions: true,
				collisionBoundary: [],
				collisionPadding: 0,
				arrowPadding: 0,
				sticky: "partial",
				hideWhenDetached: false
			});
		});
		onMounted(() => {
			useEventListener$1(window, "scroll", (event) => {
				if (event.target?.contains(rootContext.trigger.value)) rootContext.onClose();
			}, { capture: true });
			useEventListener$1(window, TOOLTIP_OPEN, rootContext.onClose);
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DismissableLayer_default), {
				"as-child": "",
				"disable-outside-pointer-events": false,
				onEscapeKeyDown: _cache[0] || (_cache[0] = ($event) => emits("escapeKeyDown", $event)),
				onPointerDownOutside: _cache[1] || (_cache[1] = (event) => {
					if (unref(rootContext).disableClosingTrigger.value && unref(rootContext).trigger.value?.contains(event.target)) event.preventDefault();
					emits("pointerDownOutside", event);
				}),
				onFocusOutside: _cache[2] || (_cache[2] = withModifiers(() => {}, ["prevent"])),
				onDismiss: _cache[3] || (_cache[3] = ($event) => unref(rootContext).onClose())
			}, {
				default: withCtx(() => [createVNode(unref(PopperContent_default), mergeProps({
					ref: unref(forwardRef),
					"data-state": unref(rootContext).stateAttribute.value
				}, {
					..._ctx.$attrs,
					...popperContentProps.value
				}, { style: {
					"--reka-tooltip-content-transform-origin": "var(--reka-popper-transform-origin)",
					"--reka-tooltip-content-available-width": "var(--reka-popper-available-width)",
					"--reka-tooltip-content-available-height": "var(--reka-popper-available-height)",
					"--reka-tooltip-trigger-width": "var(--reka-popper-anchor-width)",
					"--reka-tooltip-trigger-height": "var(--reka-popper-anchor-height)"
				} }), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default"), createVNode(unref(VisuallyHidden_default), {
						id: unref(rootContext).contentId,
						role: "tooltip"
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(ariaLabel.value), 1)]),
						_: 1
					}, 8, ["id"])]),
					_: 3
				}, 16, ["data-state"])]),
				_: 3
			});
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Tooltip/TooltipContentHoverable.js
var TooltipContentHoverable_default = /* @__PURE__ */ defineComponent({
	__name: "TooltipContentHoverable",
	props: {
		ariaLabel: {
			type: String,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		},
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		}
	},
	setup(__props) {
		const forwardedProps = useForwardProps(__props);
		const { forwardRef, currentElement } = useForwardExpose();
		const { trigger, onClose } = injectTooltipRootContext();
		const providerContext = injectTooltipProviderContext();
		const { isPointerInTransit, onPointerExit } = useGraceArea(trigger, currentElement);
		providerContext.isPointerInTransitRef = isPointerInTransit;
		onPointerExit(() => {
			onClose();
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(TooltipContentImpl_default, mergeProps({ ref: unref(forwardRef) }, unref(forwardedProps)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Tooltip/TooltipContent.js
var TooltipContent_default = /* @__PURE__ */ defineComponent({
	__name: "TooltipContent",
	props: {
		forceMount: {
			type: Boolean,
			required: false
		},
		ariaLabel: {
			type: String,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false
		},
		side: {
			type: null,
			required: false
		},
		sideOffset: {
			type: Number,
			required: false
		},
		align: {
			type: null,
			required: false
		},
		alignOffset: {
			type: Number,
			required: false
		},
		avoidCollisions: {
			type: Boolean,
			required: false
		},
		collisionBoundary: {
			type: null,
			required: false
		},
		collisionPadding: {
			type: [Number, Object],
			required: false
		},
		arrowPadding: {
			type: Number,
			required: false
		},
		sticky: {
			type: String,
			required: false
		},
		hideWhenDetached: {
			type: Boolean,
			required: false
		},
		positionStrategy: {
			type: String,
			required: false
		},
		updatePositionStrategy: {
			type: String,
			required: false
		}
	},
	emits: ["escapeKeyDown", "pointerDownOutside"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const rootContext = injectTooltipRootContext();
		const forwarded = useForwardPropsEmits(props, emits);
		const { forwardRef } = useForwardExpose();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Presence_default), { present: _ctx.forceMount || unref(rootContext).open.value }, {
				default: withCtx(() => [(openBlock(), createBlock(resolveDynamicComponent(unref(rootContext).disableHoverableContent.value ? TooltipContentImpl_default : TooltipContentHoverable_default), mergeProps({ ref: unref(forwardRef) }, unref(forwarded)), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 16))]),
				_: 3
			}, 8, ["present"]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Tooltip/TooltipPortal.js
var TooltipPortal_default = /* @__PURE__ */ defineComponent({
	__name: "TooltipPortal",
	props: {
		to: {
			type: null,
			required: false
		},
		disabled: {
			type: Boolean,
			required: false
		},
		defer: {
			type: Boolean,
			required: false
		},
		forceMount: {
			type: Boolean,
			required: false
		}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Teleport_default), normalizeProps(guardReactiveProps(props)), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/reka-ui@2.9.6_vue@3.5.32_typescript@5.9.3_/node_modules/reka-ui/dist/Tooltip/TooltipTrigger.js
var TooltipTrigger_default = /* @__PURE__ */ defineComponent({
	__name: "TooltipTrigger",
	props: {
		reference: {
			type: null,
			required: false
		},
		asChild: {
			type: Boolean,
			required: false
		},
		as: {
			type: null,
			required: false,
			default: "button"
		}
	},
	setup(__props) {
		const props = __props;
		const rootContext = injectTooltipRootContext();
		const providerContext = injectTooltipProviderContext();
		rootContext.contentId ||= useId(void 0, "reka-tooltip-content");
		const { forwardRef, currentElement: triggerElement } = useForwardExpose();
		const isPointerDown = ref(false);
		const hasPointerMoveOpened = ref(false);
		const tooltipListeners = computed(() => {
			if (rootContext.disabled.value) return {};
			return {
				click: handleClick,
				focus: handleFocus,
				pointermove: handlePointerMove,
				pointerleave: handlePointerLeave,
				pointerdown: handlePointerDown,
				blur: handleBlur
			};
		});
		onMounted(() => {
			rootContext.onTriggerChange(triggerElement.value);
		});
		function handlePointerUp() {
			setTimeout(() => {
				isPointerDown.value = false;
			}, 1);
		}
		function handlePointerDown() {
			if (rootContext.open && !rootContext.disableClosingTrigger.value) rootContext.onClose();
			isPointerDown.value = true;
			document.addEventListener("pointerup", handlePointerUp, { once: true });
		}
		function handlePointerMove(event) {
			if (event.pointerType === "touch") return;
			if (!hasPointerMoveOpened.value && !providerContext.isPointerInTransitRef.value) {
				rootContext.onTriggerEnter();
				hasPointerMoveOpened.value = true;
			}
		}
		function handlePointerLeave() {
			rootContext.onTriggerLeave();
			hasPointerMoveOpened.value = false;
		}
		function handleFocus(event) {
			if (isPointerDown.value) return;
			if (rootContext.ignoreNonKeyboardFocus.value && !event.target.matches?.(":focus-visible")) return;
			rootContext.onOpen();
		}
		function handleBlur() {
			rootContext.onClose();
		}
		function handleClick() {
			if (!rootContext.disableClosingTrigger.value) rootContext.onClose();
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(PopperAnchor_default), {
				"as-child": "",
				reference: _ctx.reference
			}, {
				default: withCtx(() => [createVNode(unref(Primitive), mergeProps({
					ref: unref(forwardRef),
					"aria-describedby": unref(rootContext).open.value ? unref(rootContext).contentId : void 0,
					"data-state": unref(rootContext).stateAttribute.value,
					as: _ctx.as,
					"as-child": props.asChild,
					"data-grace-area-trigger": ""
				}, toHandlers(tooltipListeners.value)), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 16, [
					"aria-describedby",
					"data-state",
					"as",
					"as-child"
				])]),
				_: 3
			}, 8, ["reference"]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/data-pane/container.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$7 = ["onClick"];
var _hoisted_2$4 = {
	flex: "",
	"items-center": "",
	"gap-1.5": "",
	text: "xs 2xl:sm"
};
//#endregion
//#region ../../packages/stage-ui/src/components/data-pane/container.vue
var container_default = /* @__PURE__ */ defineComponent({
	__name: "container",
	props: {
		title: {},
		icon: {},
		innerClass: {},
		expand: {
			type: Boolean,
			default: true
		}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(collapsible_default), { default: __props.expand }, {
				trigger: withCtx((slotProps) => [createBaseVNode("button", {
					class: "w-full flex items-center justify-between rounded-lg px-2 py-1 outline-none transition-all duration-250 ease-in-out",
					text: "neutral-600 dark:neutral-400 sm sm:base",
					bg: "neutral-100 dark:neutral-800",
					hover: "bg-neutral-200 dark:bg-neutral-700",
					onClick: ($event) => slotProps.setVisible(!slotProps.visible)
				}, [renderSlot(_ctx.$slots, "title", {}, () => [createBaseVNode("div", _hoisted_2$4, [__props.icon ? (openBlock(), createElementBlock("div", {
					key: 0,
					class: normalizeClass(__props.icon),
					"size-4": ""
				}, null, 2)) : createCommentVNode("", true), createTextVNode(" " + toDisplayString(__props.title), 1)])]), createBaseVNode("div", {
					"i-solar:alt-arrow-down-linear": "",
					transition: "transform duration-250",
					class: normalizeClass({ "rotate-180": slotProps.visible })
				}, null, 2)], 8, _hoisted_1$7)]),
				default: withCtx(() => [createBaseVNode("div", {
					gap: "1",
					grid: "",
					"items-center": "",
					"p-1": "",
					class: normalizeClass(__props.innerClass)
				}, [renderSlot(_ctx.$slots, "default")], 2)]),
				_: 3
			}, 8, ["default"]);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/data-pane/color-picker.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$6 = {
	"grid-col-span-1": "",
	"font-mono": "",
	text: "[10px] right"
};
var _hoisted_2$3 = {
	class: "z-20 mt-2 space-y-2",
	bg: "white/90 dark:neutral-900/90",
	"rounded-xl": "",
	"p-1": ""
};
var _hoisted_3$3 = { class: "relative h-48 w-full select-none overflow-hidden rounded-lg" };
var _hoisted_4$3 = { class: "relative h-6 w-full select-none overflow-hidden rounded-lg" };
var _hoisted_5$2 = {
	key: 0,
	class: "relative h-6 w-full select-none overflow-hidden rounded-lg"
};
var _hoisted_6$2 = { class: "flex justify-center gap-2" };
var _hoisted_7$1 = { class: "flex gap-2" };
var _hoisted_8 = {
	key: 0,
	class: "flex gap-2"
};
var _hoisted_9 = ["value"];
var _hoisted_10 = ["value"];
var _hoisted_11 = ["value"];
var _hoisted_12 = ["value"];
var _hoisted_13 = ["value"];
var _hoisted_14 = ["value"];
var _hoisted_15 = ["value"];
var _hoisted_16 = ["value"];
var _hoisted_17 = ["value"];
var _hoisted_18 = ["value"];
//#endregion
//#region ../../packages/stage-ui/src/components/data-pane/color-picker.vue
var color_picker_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "color-picker",
	props: /* @__PURE__ */ mergeModels({
		alpha: {
			type: Boolean,
			default: true
		},
		disabled: {
			type: Boolean,
			default: false
		}
	}, {
		"modelValue": {
			required: false,
			default: "#000000"
		},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const props = __props;
		const modelValue = useModel(__props, "modelValue");
		const colorMapRef = ref();
		const hueSliderRef = ref();
		const alphaSliderRef = ref();
		const popoverRef = ref();
		const isOpen = ref(false);
		const isDragging = ref(false);
		const dragType = ref(null);
		const colorSpace = ref("hex");
		const hue = ref(0);
		const saturation = ref(100);
		const value = ref(50);
		const alphaValue = ref(1);
		function hexToRgb(hex) {
			const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
			return result ? {
				r: Number.parseInt(result[1], 16) / 255,
				g: Number.parseInt(result[2], 16) / 255,
				b: Number.parseInt(result[3], 16) / 255
			} : null;
		}
		function parseColor(color) {
			if (!color) return {
				h: 0,
				s: 0,
				v: 0,
				a: 1
			};
			const temp = document.createElement("div");
			temp.style.color = color;
			document.body.appendChild(temp);
			const computed = getComputedStyle(temp).color;
			document.body.removeChild(temp);
			const rgbMatch = computed.match(/rgba?\(([^)]+)\)/);
			if (rgbMatch) {
				const values = rgbMatch[1].split(",").map((v) => Number.parseFloat(v.trim()));
				const hsv = convertRgbToHsv({
					r: values[0] / 255,
					g: values[1] / 255,
					b: values[2] / 255
				});
				return {
					h: hsv.h || 0,
					s: (hsv.s || 0) * 100,
					v: (hsv.v || 0) * 100,
					a: values[3] !== void 0 ? values[3] : 1
				};
			}
			const rgb = hexToRgb(color);
			if (rgb) {
				const hsv = convertRgbToHsv(rgb);
				return {
					h: hsv.h || 0,
					s: (hsv.s || 0) * 100,
					v: (hsv.v || 0) * 100,
					a: 1
				};
			}
			return {
				h: 0,
				s: 0,
				v: 0,
				a: 1
			};
		}
		const currentColorHsv = computed(() => ({
			h: hue.value,
			s: saturation.value / 100,
			v: value.value / 100
		}));
		const currentColorRgb = computed(() => {
			const rgb = convertHsvToRgb(currentColorHsv.value);
			return {
				r: Math.round(rgb.r * 255),
				g: Math.round(rgb.g * 255),
				b: Math.round(rgb.b * 255)
			};
		});
		const currentColorHex = computed(() => {
			const { r, g, b } = currentColorRgb.value;
			return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
		});
		const pickerPosition = computed(() => ({
			left: `${saturation.value / 100 * 100}%`,
			top: `${100 - value.value / 100 * 100}%`
		}));
		const huePosition = computed(() => ({ left: `${hue.value / 360 * 100}%` }));
		const alphaPosition = computed(() => ({ left: `${alphaValue.value * 100}%` }));
		const colorMapBackground = computed(() => ({ background: `linear-gradient(to right, white, hsl(${hue.value}, 100%, 50%))` }));
		const alphaSliderBackground = computed(() => {
			const { r, g, b } = currentColorRgb.value;
			return { background: `linear-gradient(to right, transparent, rgb(${r}, ${g}, ${b}))` };
		});
		function updateColorFromMap(x, y) {
			if (!colorMapRef.value) return;
			const rect = colorMapRef.value.getBoundingClientRect();
			const newSaturation = Math.max(0, Math.min(100, x / rect.width * 100));
			const newValue = Math.max(0, Math.min(100, (rect.height - y) / rect.height * 100));
			saturation.value = newSaturation;
			value.value = newValue;
		}
		function updateHue(x) {
			if (!hueSliderRef.value) return;
			const rect = hueSliderRef.value.getBoundingClientRect();
			hue.value = Math.max(0, Math.min(360, x / rect.width * 360));
		}
		function updateAlpha(x) {
			if (!alphaSliderRef.value) return;
			const rect = alphaSliderRef.value.getBoundingClientRect();
			alphaValue.value = Math.max(0, Math.min(1, x / rect.width));
		}
		function handleColorMapStart(event) {
			if (props.disabled) return;
			isDragging.value = true;
			dragType.value = "map";
			const clientX = "touches" in event ? event.touches[0].clientX : event.clientX;
			const clientY = "touches" in event ? event.touches[0].clientY : event.clientY;
			const rect = colorMapRef.value.getBoundingClientRect();
			updateColorFromMap(clientX - rect.left, clientY - rect.top);
			event.preventDefault();
		}
		function handleHueStart(event) {
			if (props.disabled) return;
			isDragging.value = true;
			dragType.value = "hue";
			updateHue(("touches" in event ? event.touches[0].clientX : event.clientX) - hueSliderRef.value.getBoundingClientRect().left);
			event.preventDefault();
		}
		function handleAlphaStart(event) {
			if (props.disabled) return;
			isDragging.value = true;
			dragType.value = "alpha";
			updateAlpha(("touches" in event ? event.touches[0].clientX : event.clientX) - alphaSliderRef.value.getBoundingClientRect().left);
			event.preventDefault();
		}
		function handleGlobalMove(event) {
			if (!isDragging.value) return;
			event.preventDefault();
			const clientX = "touches" in event ? event.touches[0].clientX : event.clientX;
			const clientY = "touches" in event ? event.touches[0].clientY : event.clientY;
			switch (dragType.value) {
				case "map": {
					const rect = colorMapRef.value.getBoundingClientRect();
					updateColorFromMap(clientX - rect.left, clientY - rect.top);
					break;
				}
				case "hue":
					updateHue(clientX - hueSliderRef.value.getBoundingClientRect().left);
					break;
				case "alpha":
					updateAlpha(clientX - alphaSliderRef.value.getBoundingClientRect().left);
					break;
			}
		}
		function handleGlobalEnd() {
			if (isDragging.value) {
				isDragging.value = false;
				dragType.value = null;
				document.body.style.cursor = "";
			}
		}
		watch(modelValue, (newValue) => {
			if (newValue && !isDragging.value) {
				const parsed = parseColor(newValue);
				hue.value = parsed.h;
				saturation.value = parsed.s;
				value.value = parsed.v;
				alphaValue.value = parsed.a;
			}
		}, { immediate: true });
		watch(isDragging, (dragging) => {
			if (dragging) document.body.style.cursor = "none";
			else document.body.style.cursor = "";
		});
		onMounted(() => {
			useEventListener$2("mousemove", handleGlobalMove, { passive: false });
			useEventListener$2("mouseup", handleGlobalEnd);
			useEventListener$2("touchmove", handleGlobalMove, { passive: false });
			useEventListener$2("touchend", handleGlobalEnd);
			useEventListener$2("click", (event) => {
				if (isOpen.value && popoverRef.value && !popoverRef.value.contains(event.target)) isOpen.value = false;
			});
		});
		function handleHexInput(hex) {
			const parsed = parseColor(hex);
			hue.value = parsed.h;
			saturation.value = parsed.s;
			value.value = parsed.v;
			alphaValue.value = parsed.a;
			modelValue.value = hex;
		}
		function handleRgbInput(channel, val) {
			const rgb = { ...currentColorRgb.value };
			rgb[channel] = Math.max(0, Math.min(255, val));
			const hsv = convertRgbToHsv({
				r: rgb.r / 255,
				g: rgb.g / 255,
				b: rgb.b / 255
			});
			hue.value = hsv.h || 0;
			saturation.value = (hsv.s || 0) * 100;
			value.value = (hsv.v || 0) * 100;
		}
		function handleHsvInput(channel, val) {
			switch (channel) {
				case "h":
					hue.value = Math.max(0, Math.min(360, val));
					break;
				case "s":
					saturation.value = Math.max(0, Math.min(100, val));
					break;
				case "v":
					value.value = Math.max(0, Math.min(100, val));
					break;
			}
		}
		function handleAlphaInput(val) {
			alphaValue.value = Math.max(0, Math.min(1, val / 100));
		}
		watch([
			hue,
			saturation,
			value,
			alphaValue
		], () => {
			modelValue.value = formatHex8(convertHsvToRgb({
				h: hue.value,
				s: saturation.value / 100,
				v: value.value / 100,
				alpha: alphaValue.value
			}));
		}, { immediate: true });
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(PopoverRoot_default), null, {
				default: withCtx(() => [createVNode(unref(PopoverTrigger_default), { class: "grid grid-col-span-3 grid-cols-3 h-fit items-center" }, {
					default: withCtx(() => [createBaseVNode("div", {
						style: normalizeStyle({ backgroundColor: modelValue.value }),
						"grid-col-span-2": "",
						"min-h-5": "",
						"rounded-md": ""
					}, null, 4), createBaseVNode("div", _hoisted_1$6, toDisplayString(modelValue.value), 1)]),
					_: 1
				}), createVNode(unref(PopoverPortal_default), null, {
					default: withCtx(() => [createVNode(unref(PopoverContent_default), {
						align: "start",
						class: "relative z-20"
					}, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_2$3, [
							createBaseVNode("div", _hoisted_3$3, [createBaseVNode("div", {
								ref_key: "colorMapRef",
								ref: colorMapRef,
								class: "relative h-full w-full cursor-crosshair",
								style: normalizeStyle([colorMapBackground.value, { cursor: isDragging.value && dragType.value === "map" ? "none" : "crosshair" }]),
								onMousedown: handleColorMapStart,
								onTouchstart: handleColorMapStart
							}, [_cache[11] || (_cache[11] = createBaseVNode("div", {
								class: "absolute inset-0",
								style: { "background": "linear-gradient(to bottom, transparent, black)" }
							}, null, -1)), createBaseVNode("div", {
								class: "pointer-events-none absolute h-4 w-4 border-2 border-white rounded-full shadow-lg transition-transform",
								style: normalizeStyle([pickerPosition.value, {
									transform: `translate(-50%, -50%) ${isDragging.value && dragType.value === "map" ? "scale(1.2)" : "scale(1)"}`,
									backgroundColor: modelValue.value
								}])
							}, null, 4)], 36)]),
							createBaseVNode("div", _hoisted_4$3, [createBaseVNode("div", {
								ref_key: "hueSliderRef",
								ref: hueSliderRef,
								class: "hue-slider h-full w-full cursor-pointer",
								style: normalizeStyle([{ "background": "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)" }, { cursor: isDragging.value && dragType.value === "hue" ? "none" : "pointer" }]),
								onMousedown: handleHueStart,
								onTouchstart: handleHueStart
							}, [createBaseVNode("div", {
								class: "pointer-events-none absolute top-0 h-14 w-1 cursor-pointer cursor-col-resize appearance-none bg-white shadow-lg transition-colors,transform,width,height duration-200 hover:h-13 hover:w-2 hover:bg-neutral-800",
								style: normalizeStyle([huePosition.value, { transform: `translateX(-50%) ${isDragging.value && dragType.value === "hue" ? "scaleY(1.2)" : "scaleY(1)"}` }])
							}, null, 4)], 36)]),
							__props.alpha ? (openBlock(), createElementBlock("div", _hoisted_5$2, [_cache[12] || (_cache[12] = createBaseVNode("div", {
								class: "alpha-slider absolute inset-0 opacity-50",
								style: {
									"background-image": "linear-gradient(45deg, #ccc 25%, transparent 25%),\r\n                  linear-gradient(-45deg, #ccc 25%, transparent 25%),\r\n                  linear-gradient(45deg, transparent 75%, #ccc 75%),\r\n                  linear-gradient(-45deg, transparent 75%, #ccc 75%)",
									"background-size": "8px 8px",
									"background-position": "0 0, 0 4px, 4px -4px, -4px 0px"
								}
							}, null, -1)), createBaseVNode("div", {
								ref_key: "alphaSliderRef",
								ref: alphaSliderRef,
								class: "relative h-full w-full cursor-pointer",
								style: normalizeStyle([alphaSliderBackground.value, { cursor: isDragging.value && dragType.value === "alpha" ? "none" : "pointer" }]),
								onMousedown: handleAlphaStart,
								onTouchstart: handleAlphaStart
							}, [createBaseVNode("div", {
								class: "pointer-events-none absolute top-0 h-14 w-1 cursor-pointer cursor-col-resize appearance-none bg-white shadow-lg transition-colors,transform,width,height duration-200 hover:h-13 hover:w-2 hover:bg-neutral-800",
								style: normalizeStyle([alphaPosition.value, { transform: `translateX(-50%) ${isDragging.value && dragType.value === "alpha" ? "scaleY(1.2)" : "scaleY(1)"}` }])
							}, null, 4)], 36)])) : createCommentVNode("", true),
							createBaseVNode("div", _hoisted_6$2, [createBaseVNode("div", _hoisted_7$1, [withDirectives(createBaseVNode("select", {
								"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => colorSpace.value = $event),
								class: "flex-shrink-0 border rounded-lg px-2 py-1 text-sm"
							}, [..._cache[13] || (_cache[13] = [
								createBaseVNode("option", { value: "hex" }, " HEX ", -1),
								createBaseVNode("option", { value: "rgb" }, " RGB ", -1),
								createBaseVNode("option", { value: "hsv" }, " HSV ", -1)
							])], 512), [[vModelSelect, colorSpace.value]])]), colorSpace.value === "hex" ? (openBlock(), createElementBlock("div", _hoisted_8, [createBaseVNode("input", {
								value: currentColorHex.value,
								class: "flex-1 border rounded-lg px-2 py-1 text-sm font-mono",
								placeholder: "#000000",
								onInput: _cache[1] || (_cache[1] = ($event) => handleHexInput(($event?.target).value))
							}, null, 40, _hoisted_9), __props.alpha ? (openBlock(), createElementBlock("input", {
								key: 0,
								type: "number",
								value: Math.round(alphaValue.value * 100),
								min: "0",
								max: "100",
								class: "w-16 border border-neutral-200 rounded-lg px-2 py-1 text-sm dark:border-neutral-700",
								placeholder: "A%",
								onInput: _cache[2] || (_cache[2] = ($event) => handleAlphaInput(Number(($event?.target).value)))
							}, null, 40, _hoisted_10)) : createCommentVNode("", true)])) : colorSpace.value === "rgb" ? (openBlock(), createElementBlock("div", {
								key: 1,
								class: normalizeClass(["grid gap-2", __props.alpha ? "grid-cols-4" : "grid-cols-3"])
							}, [
								createBaseVNode("input", {
									type: "number",
									value: currentColorRgb.value.r,
									min: "0",
									max: "255",
									class: "border border-neutral-200 rounded-lg px-2 py-1 text-sm dark:border-neutral-700",
									placeholder: "R",
									onInput: _cache[3] || (_cache[3] = ($event) => handleRgbInput("r", Number(($event?.target).value)))
								}, null, 40, _hoisted_11),
								createBaseVNode("input", {
									type: "number",
									value: currentColorRgb.value.g,
									min: "0",
									max: "255",
									class: "border border-neutral-200 rounded-lg px-2 py-1 text-sm dark:border-neutral-700",
									placeholder: "G",
									onInput: _cache[4] || (_cache[4] = ($event) => handleRgbInput("g", Number(($event?.target).value)))
								}, null, 40, _hoisted_12),
								createBaseVNode("input", {
									type: "number",
									value: currentColorRgb.value.b,
									min: "0",
									max: "255",
									class: "border border-neutral-200 rounded-lg px-2 py-1 text-sm dark:border-neutral-700",
									placeholder: "B",
									onInput: _cache[5] || (_cache[5] = ($event) => handleRgbInput("b", Number(($event?.target).value)))
								}, null, 40, _hoisted_13),
								__props.alpha ? (openBlock(), createElementBlock("input", {
									key: 0,
									type: "number",
									value: Math.round(alphaValue.value * 100),
									min: "0",
									max: "100",
									class: "border border-neutral-200 rounded-lg px-2 py-1 text-sm dark:border-neutral-700",
									placeholder: "A%",
									onInput: _cache[6] || (_cache[6] = ($event) => handleAlphaInput(Number(($event?.target).value)))
								}, null, 40, _hoisted_14)) : createCommentVNode("", true)
							], 2)) : colorSpace.value === "hsv" ? (openBlock(), createElementBlock("div", {
								key: 2,
								class: normalizeClass(["grid gap-2", __props.alpha ? "grid-cols-4" : "grid-cols-3"])
							}, [
								createBaseVNode("input", {
									type: "number",
									value: Math.round(hue.value),
									min: "0",
									max: "360",
									class: "border border-neutral-200 rounded-lg px-2 py-1 text-sm dark:border-neutral-700",
									placeholder: "H°",
									onInput: _cache[7] || (_cache[7] = ($event) => handleHsvInput("h", Number(($event?.target).value)))
								}, null, 40, _hoisted_15),
								createBaseVNode("input", {
									type: "number",
									value: Math.round(saturation.value),
									min: "0",
									max: "100",
									class: "border border-neutral-200 rounded-lg px-2 py-1 text-sm dark:border-neutral-700",
									placeholder: "S%",
									onInput: _cache[8] || (_cache[8] = ($event) => handleHsvInput("s", Number(($event?.target).value)))
								}, null, 40, _hoisted_16),
								createBaseVNode("input", {
									type: "number",
									value: Math.round(value.value),
									min: "0",
									max: "100",
									class: "border border-neutral-200 rounded-lg px-2 py-1 text-sm dark:border-neutral-700",
									placeholder: "V%",
									onInput: _cache[9] || (_cache[9] = ($event) => handleHsvInput("v", Number(($event?.target).value)))
								}, null, 40, _hoisted_17),
								__props.alpha ? (openBlock(), createElementBlock("input", {
									key: 0,
									type: "number",
									value: Math.round(alphaValue.value * 100),
									min: "0",
									max: "100",
									class: "border border-neutral-200 rounded-lg px-2 py-1 text-sm dark:border-neutral-700",
									placeholder: "A%",
									onInput: _cache[10] || (_cache[10] = ($event) => handleAlphaInput(Number(($event?.target).value)))
								}, null, 40, _hoisted_18)) : createCommentVNode("", true)
							], 2)) : createCommentVNode("", true)])
						])]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-9f187ebb"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/data-pane/property-color.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$5 = {
	"text-nowrap": "",
	"text-xs": ""
};
//#endregion
//#region ../../packages/stage-ui/src/components/data-pane/property-color.vue
var property_color_default = /* @__PURE__ */ defineComponent({
	__name: "property-color",
	props: /* @__PURE__ */ mergeModels({
		label: { default: "Color Picker" },
		disabled: {
			type: Boolean,
			default: false
		}
	}, {
		"modelValue": { required: false },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const props = __props;
		const modelValue = useModel(__props, "modelValue");
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [
				createBaseVNode("div", null, [renderSlot(_ctx.$slots, "label", {}, () => [createBaseVNode("span", _hoisted_1$5, toDisplayString(props.label), 1)])]),
				_cache[1] || (_cache[1] = createBaseVNode("div", null, null, -1)),
				createVNode(color_picker_default, {
					modelValue: modelValue.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
					disabled: props.disabled
				}, null, 8, ["modelValue", "disabled"])
			], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/data-pane/property-number.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$4 = {
	"text-nowrap": "",
	"text-xs": ""
};
var _hoisted_2$2 = {
	h: "5",
	"grid-col-span-2": "",
	"w-full": ""
};
var _hoisted_3$2 = [
	"value",
	"min",
	"max",
	"step",
	"disabled"
];
var _hoisted_4$2 = {
	bg: "neutral-100 dark:neutral-900",
	"h-fit": "",
	"min-w-12": "",
	"inline-flex": "",
	"items-center": "",
	"rounded-md": "",
	px: "1.5",
	py: "0.5"
};
var _hoisted_5$1 = {
	"h-fit": "",
	"w-full": "",
	"inline-flex": "",
	"items-center": "",
	"gap-2": "",
	"text-xs": ""
};
var _hoisted_6$1 = [
	"value",
	"min",
	"max",
	"step",
	"disabled"
];
//#endregion
//#region ../../packages/stage-ui/src/components/data-pane/property-number.vue
var property_number_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "property-number",
	props: /* @__PURE__ */ mergeModels({
		label: { default: "Range" },
		config: {}
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const props = __props;
		const modelValue = useModel(__props, "modelValue");
		const isDragging = ref(false);
		const dragStartX = ref(0);
		const dragStartValue = ref(0);
		const sliderRef = ref();
		function postProcessValue(val, config) {
			if (config?.formatValue) return config.formatValue(val);
			if (config?.precision !== void 0) return val.toFixed(config.precision);
			return val.toString();
		}
		const normalizedValue = ref(postProcessValue(modelValue.value, props.config));
		watch(modelValue, () => {
			normalizedValue.value = postProcessValue(modelValue.value, props.config);
			updateSliderProgress();
		}, { immediate: true });
		function updateSliderProgress() {
			if (!sliderRef.value) return;
			const min = props.config?.min ?? 0;
			const max = props.config?.max ?? 100;
			const value = modelValue.value;
			sliderRef.value.style.setProperty("--value", value.toString());
			sliderRef.value.style.setProperty("--min", min.toString());
			sliderRef.value.style.setProperty("--max", max.toString());
		}
		onMounted(() => {
			updateSliderProgress();
		});
		function handleSliderChange(event) {
			const input = event.target;
			const value = Number.parseFloat(input.value);
			if (!Number.isNaN(value)) updateValue(value);
		}
		function handleInputChange(event) {
			const input = event.target;
			const value = Number.parseFloat(input.value);
			if (Number.isNaN(value)) return;
			updateValue(value);
		}
		function updateValue(value) {
			const config = props.config;
			const min = config?.min ?? 0;
			const max = config?.max ?? 100;
			value = Math.max(min, Math.min(max, value));
			modelValue.value = value;
			normalizedValue.value = postProcessValue(value, config);
		}
		function startDrag(event) {
			if (props.config?.disabled) return;
			event.preventDefault();
			isDragging.value = true;
			dragStartX.value = event.clientX;
			dragStartValue.value = modelValue.value;
			document.addEventListener("mousemove", onDrag);
			document.addEventListener("mouseup", stopDrag);
			document.body.style.cursor = "ew-resize";
		}
		function onDrag(event) {
			if (!isDragging.value) return;
			const deltaX = event.clientX - dragStartX.value;
			const sensitivity = props.config?.step || .01;
			updateValue(dragStartValue.value + deltaX * sensitivity);
		}
		function stopDrag() {
			isDragging.value = false;
			document.removeEventListener("mousemove", onDrag);
			document.removeEventListener("mouseup", stopDrag);
			document.body.style.cursor = "";
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [
				createBaseVNode("div", null, [renderSlot(_ctx.$slots, "label", {}, () => [createBaseVNode("span", _hoisted_1$4, toDisplayString(props.label), 1)], true)]),
				_cache[0] || (_cache[0] = createBaseVNode("div", null, null, -1)),
				createBaseVNode("div", _hoisted_2$2, [createBaseVNode("input", {
					ref_key: "sliderRef",
					ref: sliderRef,
					value: modelValue.value,
					type: "range",
					min: props.config?.min ?? 0,
					max: props.config?.max ?? 100,
					step: props.config?.step ?? 1,
					disabled: props.config?.disabled,
					class: "range-slider",
					"h-full": "",
					"w-full": "",
					"appearance-none": "",
					"bg-transparent": "",
					"outline-none": "",
					onInput: handleSliderChange
				}, null, 40, _hoisted_3$2)]),
				createBaseVNode("label", _hoisted_4$2, [createBaseVNode("span", _hoisted_5$1, [createBaseVNode("span", {
					"cursor-col-resize": "",
					"select-none": "",
					class: normalizeClass({ "text-blue-500": isDragging.value }),
					onMousedown: startDrag
				}, "|", 34), createBaseVNode("input", {
					value: normalizedValue.value,
					type: "number",
					min: props.config?.min,
					max: props.config?.max,
					step: props.config?.step || 1e-4,
					disabled: props.config?.disabled,
					"max-w-4lh": "",
					"w-full": "",
					"flex-1": "",
					"appearance-none": "",
					"bg-transparent": "",
					"text-right": "",
					"font-mono": "",
					"outline-none": "",
					transition: "all duration-200 ease-in-out",
					class: "[&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none",
					onChange: handleInputChange
				}, null, 40, _hoisted_6$1)])])
			], 64);
		};
	}
}), [["__scopeId", "data-v-cb5d63b4"]]);
//#endregion
//#region ../../packages/stage-ui/src/components/data-pane/property-point.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$3 = {
	"text-nowrap": "",
	"text-xs": ""
};
var _hoisted_2$1 = {
	"h-fit": "",
	"inline-flex": "",
	"items-center": "",
	text: "[12px]",
	"gap-1": ""
};
var _hoisted_3$1 = [
	"value",
	"disabled",
	"min",
	"max"
];
var _hoisted_4$1 = {
	"h-fit": "",
	"inline-flex": "",
	"items-center": "",
	text: "[12px]",
	"gap-1": ""
};
var _hoisted_5 = [
	"value",
	"disabled",
	"min",
	"max"
];
var _hoisted_6 = {
	"h-fit": "",
	"inline-flex": "",
	"items-center": "",
	text: "[12px]",
	"gap-1": ""
};
var _hoisted_7 = [
	"value",
	"disabled",
	"min",
	"max"
];
//#endregion
//#region ../../packages/stage-ui/src/components/data-pane/property-point.vue
var property_point_default = /* @__PURE__ */ defineComponent({
	__name: "property-point",
	props: /* @__PURE__ */ mergeModels({
		label: {},
		disabled: { type: Boolean },
		xConfig: {},
		yConfig: {},
		zConfig: {}
	}, {
		"x": {
			required: false,
			default: 0
		},
		"xModifiers": {},
		"y": {
			required: false,
			default: 0
		},
		"yModifiers": {},
		"z": {
			required: false,
			default: 0
		},
		"zModifiers": {}
	}),
	emits: [
		"update:x",
		"update:y",
		"update:z"
	],
	setup(__props) {
		const props = __props;
		const x = useModel(__props, "x");
		const y = useModel(__props, "y");
		const z = useModel(__props, "z");
		const isDragging = ref();
		const dragStartX = ref(0);
		const dragStartValue = ref(0);
		function postProcessValue(val, config) {
			if (config?.formatValue) return config.formatValue(val);
			if (config?.precision) return val.toFixed(config.precision);
			return val.toString();
		}
		const xNormalized = ref(postProcessValue(x.value, props.xConfig));
		const yNormalized = ref(postProcessValue(y.value, props.yConfig));
		const zNormalized = ref(postProcessValue(z.value, props.zConfig));
		watch(x, () => xNormalized.value = postProcessValue(x.value, props.xConfig));
		watch(y, () => yNormalized.value = postProcessValue(y.value, props.yConfig));
		watch(z, () => zNormalized.value = postProcessValue(z.value, props.zConfig));
		function handleChange(axis, event) {
			if (props.disabled) return;
			const input = event.target;
			const value = Number.parseFloat(input.value);
			if (Number.isNaN(value)) return;
			updateValue(axis, value);
		}
		function updateValue(axis, value) {
			const config = axis === "x" ? props.xConfig : axis === "y" ? props.yConfig : props.zConfig;
			if (config?.min !== void 0) value = Math.max(config.min, value);
			if (config?.max !== void 0) value = Math.min(config.max, value);
			switch (axis) {
				case "x":
					x.value = value;
					xNormalized.value = postProcessValue(value, props.xConfig) || String(value);
					break;
				case "y":
					y.value = value;
					yNormalized.value = postProcessValue(value, props.yConfig) || String(value);
					break;
				case "z":
					z.value = value;
					zNormalized.value = postProcessValue(value, props.zConfig) || String(value);
					break;
			}
		}
		function startDrag(axis, event) {
			if (props.disabled) return;
			event.preventDefault();
			isDragging.value = axis;
			dragStartX.value = event.clientX;
			dragStartValue.value = axis === "x" ? x.value : axis === "y" ? y.value : z.value;
			document.addEventListener("mousemove", onDrag);
			document.addEventListener("mouseup", stopDrag);
		}
		function onDrag(event) {
			if (!isDragging.value) return;
			const deltaX = event.clientX - dragStartX.value;
			const sensitivity = (isDragging.value === "x" ? props.xConfig : isDragging.value === "y" ? props.yConfig : props.zConfig)?.step || .01;
			const newValue = dragStartValue.value + deltaX * sensitivity;
			updateValue(isDragging.value, newValue);
		}
		function stopDrag() {
			isDragging.value = void 0;
			document.removeEventListener("mousemove", onDrag);
			document.removeEventListener("mouseup", stopDrag);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [
				createBaseVNode("div", null, [renderSlot(_ctx.$slots, "label", {}, () => [createBaseVNode("span", _hoisted_1$3, toDisplayString(props.label || "Point"), 1)])]),
				_cache[6] || (_cache[6] = createBaseVNode("div", null, null, -1)),
				createBaseVNode("label", {
					"h-fit": "",
					"w-full": "",
					"inline-flex": "",
					"items-center": "",
					"rounded-md": "",
					px: "1.5",
					py: "0.5",
					class: normalizeClass([isDragging.value === "x" ? "bg-red-100/50 dark:bg-red-900/50" : "bg-neutral-100 dark:bg-neutral-900", props.disabled ? "opacity-60" : ""]),
					transition: "colors duration-200 ease-in-out"
				}, [createBaseVNode("span", _hoisted_2$1, [createBaseVNode("span", {
					"cursor-col-resize": "",
					"select-none": "",
					"text-red-500": "",
					onMousedown: _cache[0] || (_cache[0] = (e) => startDrag("x", e))
				}, "|", 32), createBaseVNode("input", {
					value: xNormalized.value,
					type: "number",
					disabled: props.disabled,
					min: props.xConfig?.min,
					max: props.xConfig?.max,
					step: 1e-4,
					"max-w-4lh": "",
					"w-full": "",
					"appearance-none": "",
					"bg-transparent": "",
					"text-right": "",
					"font-mono": "",
					"outline-none": "",
					class: "[&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none",
					onChange: _cache[1] || (_cache[1] = (e) => handleChange("x", e))
				}, null, 40, _hoisted_3$1)])], 2),
				createBaseVNode("label", {
					"h-fit": "",
					"inline-flex": "",
					"items-center": "",
					"rounded-md": "",
					px: "1.5",
					py: "0.5",
					class: normalizeClass([isDragging.value === "y" ? "bg-blue-100/50 dark:bg-blue-900/50" : "bg-neutral-100 dark:bg-neutral-900", props.disabled ? "opacity-60" : ""]),
					transition: "colors duration-200 ease-in-out"
				}, [createBaseVNode("span", _hoisted_4$1, [createBaseVNode("span", {
					"cursor-col-resize": "",
					"select-none": "",
					"text-blue-500": "",
					onMousedown: _cache[2] || (_cache[2] = (e) => startDrag("y", e))
				}, "|", 32), createBaseVNode("input", {
					value: yNormalized.value,
					type: "number",
					disabled: props.disabled,
					min: props.yConfig?.min,
					max: props.yConfig?.max,
					step: 1e-4,
					"max-w-4lh": "",
					"w-full": "",
					"appearance-none": "",
					"bg-transparent": "",
					"text-right": "",
					"font-mono": "",
					"outline-none": "",
					class: "[&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none",
					onChange: _cache[3] || (_cache[3] = (e) => handleChange("y", e))
				}, null, 40, _hoisted_5)])], 2),
				createBaseVNode("label", {
					"h-fit": "",
					"inline-flex": "",
					"items-center": "",
					"rounded-md": "",
					px: "1.5",
					py: "0.5",
					class: normalizeClass([isDragging.value === "z" ? "bg-green-100/50 dark:bg-green-900/50" : "bg-neutral-100 dark:bg-neutral-900", props.disabled ? "opacity-60" : ""]),
					transition: "colors duration-200 ease-in-out"
				}, [createBaseVNode("span", _hoisted_6, [createBaseVNode("span", {
					"cursor-col-resize": "",
					"select-none": "",
					"text-green-500": "",
					onMousedown: _cache[4] || (_cache[4] = (e) => startDrag("z", e))
				}, "|", 32), createBaseVNode("input", {
					value: zNormalized.value,
					type: "number",
					disabled: props.disabled,
					min: props.zConfig?.min,
					max: props.zConfig?.max,
					step: 1e-4,
					"max-w-4lh": "",
					"w-full": "",
					"appearance-none": "",
					"bg-transparent": "",
					"text-right": "",
					"font-mono": "",
					"outline-none": "",
					class: "[&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none",
					onChange: _cache[5] || (_cache[5] = (e) => handleChange("z", e))
				}, null, 40, _hoisted_7)])], 2)
			], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/layouts/page-header.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = { relative: "" };
var _hoisted_2 = {
	key: 0,
	absolute: "",
	"left-0": "",
	"top-0": "",
	"translate-y": "[-80%]"
};
var _hoisted_3 = {
	text: "neutral-300 dark:neutral-500",
	"text-nowrap": ""
};
var _hoisted_4 = {
	"text-nowrap": "",
	"text-3xl": "",
	"font-normal": ""
};
//#endregion
//#region ../../packages/stage-ui/src/components/layouts/page-header.vue
var page_header_default = /* @__PURE__ */ defineComponent({
	__name: "page-header",
	props: {
		title: {},
		subtitle: {},
		showBackButton: {
			type: Boolean,
			default: true
		},
		disableBackButton: {
			type: Boolean,
			default: false
		},
		fallbackRoute: { default: "/settings" }
	},
	setup(__props) {
		const props = __props;
		const router = useRouter();
		const route = useRoute();
		const pageHeaderRef = ref();
		const title = ref(props.title);
		const subtitle = ref(props.subtitle);
		const finalizedDisableBackButton = ref(props.disableBackButton);
		const { apply } = useMotion(pageHeaderRef, {
			initial: {
				opacity: 0,
				x: 10,
				transition: { duration: 50 }
			},
			enter: {
				opacity: 1,
				x: 0,
				transition: { duration: 250 }
			},
			leave: {
				opacity: 0,
				x: -5,
				transition: { duration: 25 }
			}
		});
		function handleBack() {
			if (typeof window !== "undefined" && window.history.length > 1) router.back();
			else router.push(props.fallbackRoute);
		}
		onMounted(async () => {
			await apply("initial");
			await apply("enter");
		});
		onUnmounted(async () => {
			await apply("leave");
			finalizedDisableBackButton.value = true;
		});
		watch([
			() => props.title,
			() => props.subtitle,
			route
		], async () => {
			await apply("leave");
			await nextTick();
			finalizedDisableBackButton.value = props.disableBackButton;
			title.value = props.title;
			subtitle.value = props.subtitle;
			await nextTick();
			await apply("initial");
			await apply("enter");
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "pageHeaderRef",
				ref: pageHeaderRef,
				style: {
					top: "env(safe-area-inset-top, 0px)",
					right: "env(safe-area-inset-right, 0px)",
					left: "env(safe-area-inset-left, 0px)"
				},
				sticky: "",
				"inset-x-0": "",
				"top-0": "",
				"z-99": "",
				"w-full": "",
				"pb-6": "",
				"pt-10": "",
				flex: "~ row items-center gap-2",
				bg: "$bg-color"
			}, [createBaseVNode("button", { onClick: handleBack }, [!finalizedDisableBackButton.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				"i-solar:alt-arrow-left-line-duotone": "",
				"text-2xl": "",
				class: normalizeClass({ "pointer-events-none op-0": !__props.showBackButton })
			}, null, 2)) : createCommentVNode("", true)]), createBaseVNode("h1", _hoisted_1$2, [subtitle.value ? (openBlock(), createElementBlock("div", _hoisted_2, [createBaseVNode("span", _hoisted_3, toDisplayString(subtitle.value), 1)])) : createCommentVNode("", true), createBaseVNode("div", _hoisted_4, toDisplayString(title.value), 1)])], 512);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/layouts/section.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = ["onClick"];
//#endregion
//#region ../../packages/stage-ui/src/components/layouts/section.vue
var section_default = /* @__PURE__ */ defineComponent({
	__name: "section",
	props: {
		title: {},
		icon: {},
		innerClass: {},
		expand: {
			type: Boolean,
			default: true
		},
		size: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(collapsible_default), { default: __props.expand }, {
				trigger: withCtx((slotProps) => [createBaseVNode("button", {
					class: "w-full flex items-center justify-between rounded-lg px-3 py-2 outline-none transition-all duration-250 ease-in-out sm:px-4 sm:py-3",
					text: "neutral-600 dark:neutral-400 sm sm:base",
					bg: "neutral-100 dark:neutral-800",
					hover: "bg-neutral-200 dark:bg-neutral-700",
					onClick: ($event) => slotProps.setVisible(!slotProps.visible)
				}, [createBaseVNode("div", {
					flex: "",
					"items-center": "",
					"gap-1.5": "",
					class: normalizeClass([__props.size === "sm" ? "text-xs 2xl:text-sm" : ""])
				}, [createBaseVNode("div", { class: normalizeClass([__props.icon, __props.size === "sm" ? "size-4" : "size-6"]) }, null, 2), createTextVNode(" " + toDisplayString(__props.title), 1)], 2), createBaseVNode("div", {
					"i-solar:alt-arrow-down-linear": "",
					transition: "transform duration-250",
					class: normalizeClass({ "rotate-180": slotProps.visible })
				}, null, 2)], 8, _hoisted_1$1)]),
				default: withCtx(() => [createBaseVNode("div", {
					grid: "",
					"gap-2": "",
					class: normalizeClass([__props.innerClass, __props.size === "sm" ? "p-2" : "p-4"])
				}, [renderSlot(_ctx.$slots, "default")], 2)]),
				_: 3
			}, 8, ["default"]);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/vaul-vue@0.4.1_reka-ui@2.9._2c3e17cb2c96b59f49df4c0b55900c8c/node_modules/vaul-vue/dist/index.js
(function() {
	"use strict";
	var t;
	try {
		if (typeof document < "u") {
			var a = document.createElement("style");
			a.nonce = (t = document.head.querySelector("meta[property=csp-nonce]")) == null ? void 0 : t.content, a.appendChild(document.createTextNode("[data-vaul-drawer]{touch-action:none;will-change:transform;transition:transform .5s cubic-bezier(.32,.72,0,1);animation-duration:.5s;animation-timing-function:cubic-bezier(.32,.72,0,1)}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=open]{animation-name:slideFromBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=bottom][data-state=closed]{animation-name:slideToBottom}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=open]{animation-name:slideFromTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=top][data-state=closed]{animation-name:slideToTop}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=open]{animation-name:slideFromLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=left][data-state=closed]{animation-name:slideToLeft}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=open]{animation-name:slideFromRight}[data-vaul-drawer][data-vaul-snap-points=false][data-vaul-drawer-direction=right][data-state=closed]{animation-name:slideToRight}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--initial-transform, 100%),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=top]{transform:translate3d(0,calc(var(--initial-transform, 100%) * -1),0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=left]{transform:translate3d(calc(var(--initial-transform, 100%) * -1),0,0)}[data-vaul-drawer][data-vaul-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--initial-transform, 100%),0,0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=top],[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=bottom]{transform:translate3d(0,var(--snap-point-height, 0),0)}[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=left],[data-vaul-drawer][data-vaul-delayed-snap-points=true][data-vaul-drawer-direction=right]{transform:translate3d(var(--snap-point-height, 0),0,0)}[data-vaul-overlay][data-vaul-snap-points=false]{animation-duration:.5s;animation-timing-function:cubic-bezier(.32,.72,0,1)}[data-vaul-overlay][data-vaul-snap-points=false][data-state=open]{animation-name:fadeIn}[data-vaul-overlay][data-state=closed]{animation-name:fadeOut}[data-vaul-animate=false]{animation:none!important}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:0;transition:opacity .5s cubic-bezier(.32,.72,0,1)}[data-vaul-overlay][data-vaul-snap-points=true]{opacity:1}[data-vaul-drawer]:not([data-vaul-custom-container=true]):after{content:\"\";position:absolute;background:inherit;background-color:inherit}[data-vaul-drawer][data-vaul-drawer-direction=top]:after{top:initial;bottom:100%;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=bottom]:after{top:100%;bottom:initial;left:0;right:0;height:200%}[data-vaul-drawer][data-vaul-drawer-direction=left]:after{left:initial;right:100%;top:0;bottom:0;width:200%}[data-vaul-drawer][data-vaul-drawer-direction=right]:after{left:100%;right:initial;top:0;bottom:0;width:200%}[data-vaul-overlay][data-vaul-snap-points=true]:not([data-vaul-snap-points-overlay=true]):not([data-state=closed]){opacity:0}[data-vaul-overlay][data-vaul-snap-points-overlay=true]{opacity:1}[data-vaul-handle]{display:block;position:relative;opacity:.7;background:#e2e2e4;margin-left:auto;margin-right:auto;height:5px;width:32px;border-radius:1rem;touch-action:pan-y}[data-vaul-handle]:hover,[data-vaul-handle]:active{opacity:1}[data-vaul-handle-hitarea]{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:max(100%,2.75rem);height:max(100%,2.75rem);touch-action:inherit}@media (hover: hover) and (pointer: fine){[data-vaul-drawer]{-webkit-user-select:none;user-select:none}}@media (pointer: fine){[data-vaul-handle-hitarea]:{width:100%;height:100%}}@keyframes fadeIn{0%{opacity:0}to{opacity:1}}@keyframes fadeOut{to{opacity:0}}@keyframes slideFromBottom{0%{transform:translate3d(0,var(--initial-transform, 100%),0)}to{transform:translateZ(0)}}@keyframes slideToBottom{to{transform:translate3d(0,var(--initial-transform, 100%),0)}}@keyframes slideFromTop{0%{transform:translate3d(0,calc(var(--initial-transform, 100%) * -1),0)}to{transform:translateZ(0)}}@keyframes slideToTop{to{transform:translate3d(0,calc(var(--initial-transform, 100%) * -1),0)}}@keyframes slideFromLeft{0%{transform:translate3d(calc(var(--initial-transform, 100%) * -1),0,0)}to{transform:translateZ(0)}}@keyframes slideToLeft{to{transform:translate3d(calc(var(--initial-transform, 100%) * -1),0,0)}}@keyframes slideFromRight{0%{transform:translate3d(var(--initial-transform, 100%),0,0)}to{transform:translateZ(0)}}@keyframes slideToRight{to{transform:translate3d(var(--initial-transform, 100%),0,0)}}")), document.head.appendChild(a);
		}
	} catch (r) {
		console.error("vite-plugin-css-injected-by-js", r);
	}
})();
var rt = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var ut = (e) => typeof e < "u";
function st(e) {
	return JSON.parse(JSON.stringify(e));
}
function $e(e, n, s, i = {}) {
	var t, w, d;
	const { clone: v = !1, passive: D = !1, eventName: $, deep: T = !1, defaultValue: r, shouldEmit: l } = i, h = getCurrentInstance(), m = s || (h == null ? void 0 : h.emit) || ((t = h == null ? void 0 : h.$emit) == null ? void 0 : t.bind(h)) || ((d = (w = h == null ? void 0 : h.proxy) == null ? void 0 : w.$emit) == null ? void 0 : d.bind(h == null ? void 0 : h.proxy));
	let u = $;
	n || (n = "modelValue"), u = u || `update:${n.toString()}`;
	const L = (a) => v ? typeof v == "function" ? v(a) : st(a) : a, H = () => ut(e[n]) ? L(e[n]) : r, p = (a) => {
		l ? l(a) && m(u, a) : m(u, a);
	};
	if (D) {
		const c = ref(H());
		let f = !1;
		return watch(() => e[n], (y) => {
			f || (f = !0, c.value = L(y), nextTick(() => f = !1));
		}), watch(c, (y) => {
			!f && (y !== e[n] || T) && p(y);
		}, { deep: T }), c;
	} else return computed({
		get() {
			return H();
		},
		set(a) {
			p(a);
		}
	});
}
var [ee, ct] = createContext("DrawerRoot"), Ee = /* @__PURE__ */ new WeakMap();
function C(e, n, s = !1) {
	if (!e || !(e instanceof HTMLElement) || !n) return;
	const i = {};
	Object.entries(n).forEach(([t, w]) => {
		if (t.startsWith("--")) {
			e.style.setProperty(t, w);
			return;
		}
		i[t] = e.style[t], e.style[t] = w;
	}), !s && Ee.set(e, i);
}
function dt(e, n) {
	if (!e || !(e instanceof HTMLElement)) return;
	const s = Ee.get(e);
	s && Object.entries(s).forEach(([i, t]) => {
		e.style[i] = t;
	});
}
function ie(e, n) {
	const s = window.getComputedStyle(e), i = s.transform || s.webkitTransform || s.mozTransform;
	let t = i.match(/^matrix3d\((.+)\)$/);
	return t ? Number.parseFloat(t[1].split(", ")[_(n) ? 13 : 12]) : (t = i.match(/^matrix\((.+)\)$/), t ? Number.parseFloat(t[1].split(", ")[_(n) ? 5 : 4]) : null);
}
function vt(e) {
	return 8 * (Math.log(e + 1) - 2);
}
function _(e) {
	switch (e) {
		case "top":
		case "bottom": return !0;
		case "left":
		case "right": return !1;
		default: return e;
	}
}
function de(e, n) {
	if (!e) return () => {};
	const s = e.style.cssText;
	return Object.assign(e.style, n), () => {
		e.style.cssText = s;
	};
}
function ft(...e) {
	return (...n) => {
		for (const s of e) typeof s == "function" && s(...n);
	};
}
var O = {
	DURATION: .5,
	EASE: [
		.32,
		.72,
		0,
		1
	]
}, _e = .4, pt = .25, gt = 100, Be = 8, re = 16, Ce = 26, Oe = "vaul-dragging";
function mt({ activeSnapPoint: e, snapPoints: n, drawerRef: s, overlayRef: i, fadeFromIndex: t, onSnapPointChange: w, direction: d }) {
	const v = ref(typeof window < "u" ? {
		innerWidth: window.innerWidth,
		innerHeight: window.innerHeight
	} : void 0);
	function D() {
		v.value = {
			innerWidth: window.innerWidth,
			innerHeight: window.innerHeight
		};
	}
	onMounted(() => {
		typeof window < "u" && window.addEventListener("resize", D);
	}), onBeforeUnmount(() => {
		typeof window < "u" && window.removeEventListener("resize", D);
	});
	const $ = computed(() => (n.value && e.value === n.value[n.value.length - 1]) ?? null), T = computed(() => n.value && n.value.length > 0 && ((t == null ? void 0 : t.value) || (t == null ? void 0 : t.value) === 0) && !Number.isNaN(t == null ? void 0 : t.value) && n.value[(t == null ? void 0 : t.value) ?? -1] === e.value || !n.value), r = computed(() => {
		var p;
		return ((p = n.value) == null ? void 0 : p.findIndex((a) => a === e.value)) ?? null;
	}), l = computed(() => {
		var p;
		return ((p = n.value) == null ? void 0 : p.map((a) => {
			const c = typeof a == "string";
			let f = 0;
			if (c && (f = Number.parseInt(a, 10)), _(d.value)) {
				const P = c ? f : v.value ? a * v.value.innerHeight : 0;
				return v.value ? d.value === "bottom" ? v.value.innerHeight - P : -v.value.innerHeight + P : P;
			}
			const y = c ? f : v.value ? a * v.value.innerWidth : 0;
			return v.value ? d.value === "right" ? v.value.innerWidth - y : -v.value.innerWidth + y : y;
		})) ?? [];
	}), h = computed(() => {
		var p;
		return r.value !== null ? (p = l.value) == null ? void 0 : p[r.value] : null;
	}), m = (p) => {
		var c, f, y, P;
		const a = ((c = l.value) == null ? void 0 : c.findIndex((x) => x === p)) ?? null;
		nextTick(() => {
			var x;
			w(a, l.value), C((x = s.value) == null ? void 0 : x.$el, {
				transition: `transform ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
				transform: _(d.value) ? `translate3d(0, ${p}px, 0)` : `translate3d(${p}px, 0, 0)`
			});
		}), l.value && a !== l.value.length - 1 && a !== (t == null ? void 0 : t.value) ? C((f = i.value) == null ? void 0 : f.$el, {
			transition: `opacity ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
			opacity: "0"
		}) : C((y = i.value) == null ? void 0 : y.$el, {
			transition: `opacity ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
			opacity: "1"
		}), e.value = a !== null ? ((P = n.value) == null ? void 0 : P[a]) ?? null : null;
	};
	watch([
		e,
		l,
		n
	], () => {
		var p;
		if (e.value) {
			const a = ((p = n.value) == null ? void 0 : p.findIndex((c) => c === e.value)) ?? -1;
			l.value && a !== -1 && typeof l.value[a] == "number" && m(l.value[a]);
		}
	}, { immediate: !0 });
	function u({ draggedDistance: p, closeDrawer: a, velocity: c, dismissible: f }) {
		var j, G, z;
		if (t.value === void 0) return;
		const y = d.value === "bottom" || d.value === "right" ? (h.value ?? 0) - p : (h.value ?? 0) + p, P = r.value === t.value - 1, x = r.value === 0, W = p > 0;
		if (P && C((j = i.value) == null ? void 0 : j.$el, { transition: `opacity ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})` }), c > 2 && !W) {
			f ? a() : m(l.value[0]);
			return;
		}
		if (c > 2 && W && l && n.value) {
			m(l.value[n.value.length - 1]);
			return;
		}
		const te = (G = l.value) == null ? void 0 : G.reduce((M, g) => typeof M != "number" || typeof g != "number" ? M : Math.abs(g - y) < Math.abs(M - y) ? g : M), V = _(d.value) ? window.innerHeight : window.innerWidth;
		if (c > _e && Math.abs(p) < V * .4) {
			const M = W ? 1 : -1;
			if (M > 0 && $) {
				m(l.value[(((z = n.value) == null ? void 0 : z.length) ?? 0) - 1]);
				return;
			}
			if (x && M < 0 && f && a(), r.value === null) return;
			m(l.value[r.value + M]);
			return;
		}
		m(te);
	}
	function L({ draggedDistance: p }) {
		var c;
		if (h.value === null) return;
		const a = d.value === "bottom" || d.value === "right" ? h.value - p : h.value + p;
		(d.value === "bottom" || d.value === "right") && a < l.value[l.value.length - 1] || (d.value === "top" || d.value === "left") && a > l.value[l.value.length - 1] || C((c = s.value) == null ? void 0 : c.$el, { transform: _(d.value) ? `translate3d(0, ${a}px, 0)` : `translate3d(${a}px, 0, 0)` });
	}
	function H(p, a) {
		if (!n.value || typeof r.value != "number" || !l.value || t.value === void 0) return null;
		const c = r.value === t.value - 1;
		if (r.value >= t.value && a) return 0;
		if (c && !a) return 1;
		if (!T.value && !c) return null;
		const y = c ? r.value + 1 : r.value - 1, P = c ? l.value[y] - l.value[y - 1] : l.value[y + 1] - l.value[y], x = p / Math.abs(P);
		return c ? 1 - x : x;
	}
	return {
		isLastSnapPoint: $,
		shouldFade: T,
		getPercentageDragged: H,
		activeSnapPointIndex: r,
		onRelease: u,
		onDrag: L,
		snapPointsOffset: l
	};
}
function Te() {
	return /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
}
var Q = null;
function wt(e) {
	const { isOpen: n, modal: s, nested: i, hasBeenOpened: t, preventScrollRestoration: w, noBodyStyles: d } = e, v = ref(typeof window < "u" ? window.location.href : ""), D = ref(0);
	function $() {
		if (Te() && Q === null && n.value && !d.value) {
			Q = {
				position: document.body.style.position,
				top: document.body.style.top,
				left: document.body.style.left,
				height: document.body.style.height
			};
			const { scrollX: r, innerHeight: l } = window;
			document.body.style.setProperty("position", "fixed", "important"), Object.assign(document.body.style, {
				top: `${-D.value}px`,
				left: `${-r}px`,
				right: "0px",
				height: "auto"
			}), setTimeout(() => {
				requestAnimationFrame(() => {
					const h = l - window.innerHeight;
					h && D.value >= l && (document.body.style.top = `-${D.value + h}px`);
				});
			}, 300);
		}
	}
	function T() {
		if (Te() && Q !== null && !d.value) {
			const r = -Number.parseInt(document.body.style.top, 10), l = -Number.parseInt(document.body.style.left, 10);
			Object.assign(document.body.style, Q), window.requestAnimationFrame(() => {
				if (w.value && v.value !== window.location.href) {
					v.value = window.location.href;
					return;
				}
				window.scrollTo(l, r);
			}), Q = null;
		}
	}
	return onMounted(() => {
		function r() {
			D.value = window.scrollY;
		}
		r(), window.addEventListener("scroll", r), onUnmounted(() => {
			window.removeEventListener("scroll", r);
		});
	}), watch([
		n,
		t,
		v
	], () => {
		i.value || !t.value || (n.value ? (window.matchMedia("(display-mode: standalone)").matches || $(), s.value || setTimeout(() => {
			T();
		}, 500)) : T());
	}), { restorePositionSetting: T };
}
function ht(e, n) {
	return e && e.value ? e : n;
}
function yt(e) {
	const { emitDrag: n, emitRelease: s, emitClose: i, emitOpenChange: t, open: w, dismissible: d, nested: v, modal: D, shouldScaleBackground: $, setBackgroundColorOnScale: T, scrollLockTimeout: r, closeThreshold: l, activeSnapPoint: h, fadeFromIndex: m, direction: u, noBodyStyles: L, handleOnly: H, preventScrollRestoration: p } = e, a = ref(w.value ?? !1), c = ref(!1), f = ref(!1), y = ref(!1), P = ref(null), x = ref(null), W = ref(null), te = ref(null), V = ref(null), j = ref(!1), G = ref(null), z = ref(0), M = ref(!1);
	ref(0);
	const g = ref(null);
	ref(0);
	const pe = computed(() => {
		var o;
		return ((o = g.value) == null ? void 0 : o.$el.getBoundingClientRect().height) || 0;
	}), U = ht(e.snapPoints, ref(void 0)), Ne = computed(() => {
		var o;
		return U && (((o = U.value) == null ? void 0 : o.length) ?? 0) > 0;
	}), Ae = ref(null), { activeSnapPointIndex: ge, onRelease: xe, snapPointsOffset: He, onDrag: Ue, shouldFade: me, getPercentageDragged: Le } = mt({
		snapPoints: U,
		activeSnapPoint: h,
		drawerRef: g,
		fadeFromIndex: m,
		overlayRef: P,
		onSnapPointChange: Me,
		direction: u
	});
	function Me(o, R) {
		U.value && o === R.length - 1 && (x.value = /* @__PURE__ */ new Date());
	}
	wt({
		isOpen: a,
		modal: D,
		nested: v,
		hasBeenOpened: c,
		noBodyStyles: L,
		preventScrollRestoration: p
	});
	function ne() {
		return (window.innerWidth - Ce) / window.innerWidth;
	}
	function we(o, R) {
		var k;
		if (!o) return !1;
		let b = o;
		const B = (k = window.getSelection()) == null ? void 0 : k.toString(), E = g.value ? ie(g.value.$el, u.value) : null, A = /* @__PURE__ */ new Date();
		if (b.hasAttribute("data-vaul-no-drag") || b.closest("[data-vaul-no-drag]")) return !1;
		if (u.value === "right" || u.value === "left") return !0;
		if (x.value && A.getTime() - x.value.getTime() < 500) return !1;
		if (E !== null && (u.value === "bottom" ? E > 0 : E < 0)) return !0;
		if (B && B.length > 0) return !1;
		if (V.value && A.getTime() - V.value.getTime() < r.value && E === 0 || R) return V.value = A, !1;
		for (; b;) {
			if (b.scrollHeight > b.clientHeight) {
				if (b.scrollTop !== 0) return V.value = /* @__PURE__ */ new Date(), !1;
				if (b.getAttribute("role") === "dialog") return !0;
			}
			b = b.parentNode;
		}
		return !0;
	}
	function ke(o) {
		!d.value && !U.value || g.value && !g.value.$el.contains(o.target) || (f.value = !0, W.value = /* @__PURE__ */ new Date(), o.target.setPointerCapture(o.pointerId), z.value = _(u.value) ? o.clientY : o.clientX);
	}
	function Ie(o) {
		var R, b, B, E, A, k;
		if (g.value && f.value) {
			const X = u.value === "bottom" || u.value === "right" ? 1 : -1, ae = (z.value - (_(u.value) ? o.clientY : o.clientX)) * X, le = ae > 0, ye = U.value && !d.value && !le;
			if (ye && ge.value === 0) return;
			const ce = Math.abs(ae), Se = document.querySelector("[data-vaul-drawer-wrapper]") || document.querySelector("[vaul-drawer-wrapper]");
			let q = ce / pe.value;
			const De = Le(ce, le);
			if (De !== null && (q = De), ye && q >= 1 || !j.value && !we(o.target, le)) return;
			if ((R = g == null ? void 0 : g.value) == null || R.$el.classList.add(Oe), j.value = !0, C((b = g.value) == null ? void 0 : b.$el, { transition: "none" }), C((B = P.value) == null ? void 0 : B.$el, { transition: "none" }), U.value && Ue({ draggedDistance: ae }), le && !U.value) {
				const Y = vt(ae), oe = Math.min(Y * -1, 0) * X;
				C((E = g.value) == null ? void 0 : E.$el, { transform: _(u.value) ? `translate3d(0, ${oe}px, 0)` : `translate3d(${oe}px, 0, 0)` });
				return;
			}
			const qe = 1 - q;
			if ((me.value || m.value && ge.value === m.value - 1) && (n(q), C((A = P.value) == null ? void 0 : A.$el, {
				opacity: `${qe}`,
				transition: "none"
			}, !0)), Se && P.value && $.value) {
				const Y = Math.min(ne() + q * (1 - ne()), 1), oe = 8 - q * 8, be = Math.max(0, 14 - q * 14);
				C(Se, {
					borderRadius: `${oe}px`,
					transform: _(u.value) ? `scale(${Y}) translate3d(0, ${be}px, 0)` : `scale(${Y}) translate3d(${be}px, 0, 0)`,
					transition: "none"
				}, !0);
			}
			if (!U.value) {
				const Y = ce * X;
				C((k = g.value) == null ? void 0 : k.$el, { transform: _(u.value) ? `translate3d(0, ${Y}px, 0)` : `translate3d(${Y}px, 0, 0)` });
			}
		}
	}
	function he() {
		var b;
		if (!g.value) return;
		const o = document.querySelector("[data-vaul-drawer-wrapper]") || document.querySelector("[vaul-drawer-wrapper]"), R = ie(g.value.$el, u.value);
		C(g.value.$el, {
			transform: "translate3d(0, 0, 0)",
			transition: `transform ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`
		}), C((b = P.value) == null ? void 0 : b.$el, {
			transition: `opacity ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
			opacity: "1"
		}), $.value && R && R > 0 && a.value && C(o, {
			borderRadius: `${Be}px`,
			overflow: "hidden",
			..._(u.value) ? {
				transform: `scale(${ne()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)`,
				transformOrigin: "top"
			} : {
				transform: `scale(${ne()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)`,
				transformOrigin: "left"
			},
			transitionProperty: "transform, border-radius",
			transitionDuration: `${O.DURATION}s`,
			transitionTimingFunction: `cubic-bezier(${O.EASE.join(",")})`
		}, !0);
	}
	function K(o) {
		g.value && (i(), o || (a.value = !1), window.setTimeout(() => {
			U.value && (h.value = U.value[0]);
		}, O.DURATION * 1e3));
	}
	watchEffect(() => {
		if (!a.value && $.value && rt) {
			const o = setTimeout(() => {
				dt(document.body);
			}, 200);
			return () => clearTimeout(o);
		}
	}), watch(w, () => {
		a.value = w.value, w.value || K();
	});
	function We(o) {
		if (!f.value || !g.value) return;
		g.value.$el.classList.remove(Oe), j.value = !1, f.value = !1, te.value = /* @__PURE__ */ new Date();
		const R = ie(g.value.$el, u.value);
		if (!we(o.target, !1) || !R || Number.isNaN(R) || W.value === null) return;
		const b = te.value.getTime() - W.value.getTime(), B = z.value - (_(u.value) ? o.clientY : o.clientX), E = Math.abs(B) / b;
		if (E > .05 && (y.value = !0, window.setTimeout(() => {
			y.value = !1;
		}, 200)), U.value) {
			xe({
				draggedDistance: B * (u.value === "bottom" || u.value === "right" ? 1 : -1),
				closeDrawer: K,
				velocity: E,
				dismissible: d.value
			}), s(!0);
			return;
		}
		if (u.value === "bottom" || u.value === "right" ? B > 0 : B < 0) {
			he(), s(!0);
			return;
		}
		if (E > _e) {
			K(), s(!1);
			return;
		}
		if (R >= Math.min(g.value.$el.getBoundingClientRect().height ?? 0, window.innerHeight) * l.value) {
			K(), s(!1);
			return;
		}
		s(!0), he();
	}
	watch(a, (o) => {
		o && (x.value = /* @__PURE__ */ new Date()), t(o);
	}, { immediate: !0 });
	function Ve(o) {
		var B, E;
		const R = o ? (window.innerWidth - re) / window.innerWidth : 1, b = o ? -16 : 0;
		G.value && window.clearTimeout(G.value), C((B = g.value) == null ? void 0 : B.$el, {
			transition: `transform ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
			transform: `scale(${R}) translate3d(0, ${b}px, 0)`
		}), !o && (E = g.value) != null && E.$el && (G.value = window.setTimeout(() => {
			var k, X;
			const A = ie((k = g.value) == null ? void 0 : k.$el, u.value);
			C((X = g.value) == null ? void 0 : X.$el, {
				transition: "none",
				transform: _(u.value) ? `translate3d(0, ${A}px, 0)` : `translate3d(${A}px, 0, 0)`
			});
		}, 500));
	}
	function je(o) {
		var A;
		if (o < 0) return;
		const R = _(u.value) ? window.innerHeight : window.innerWidth, b = (R - re) / R, B = b + o * (1 - b), E = -16 + o * re;
		C((A = g.value) == null ? void 0 : A.$el, {
			transform: _(u.value) ? `scale(${B}) translate3d(0, ${E}px, 0)` : `scale(${B}) translate3d(${E}px, 0, 0)`,
			transition: "none"
		});
	}
	function ze(o) {
		var E;
		const R = _(u.value) ? window.innerHeight : window.innerWidth, b = o ? (R - re) / R : 1, B = o ? -16 : 0;
		o && C((E = g.value) == null ? void 0 : E.$el, {
			transition: `transform ${O.DURATION}s cubic-bezier(${O.EASE.join(",")})`,
			transform: _(u.value) ? `scale(${b}) translate3d(0, ${B}px, 0)` : `scale(${b}) translate3d(${B}px, 0, 0)`
		});
	}
	return {
		open: w,
		isOpen: a,
		modal: D,
		keyboardIsOpen: M,
		hasBeenOpened: c,
		drawerRef: g,
		drawerHeightRef: pe,
		overlayRef: P,
		handleRef: Ae,
		isDragging: f,
		dragStartTime: W,
		isAllowedToDrag: j,
		snapPoints: U,
		activeSnapPoint: h,
		hasSnapPoints: Ne,
		pointerStart: z,
		dismissible: d,
		snapPointsOffset: He,
		direction: u,
		shouldFade: me,
		fadeFromIndex: m,
		shouldScaleBackground: $,
		setBackgroundColorOnScale: T,
		onPress: ke,
		onDrag: Ie,
		onRelease: We,
		closeDrawer: K,
		onNestedDrag: je,
		onNestedRelease: ze,
		onNestedOpenChange: Ve,
		emitClose: i,
		emitDrag: n,
		emitRelease: s,
		emitOpenChange: t,
		nested: v,
		handleOnly: H,
		noBodyStyles: L
	};
}
var St = /* @__PURE__ */ defineComponent({
	__name: "DrawerRoot",
	props: {
		activeSnapPoint: { default: void 0 },
		closeThreshold: { default: pt },
		shouldScaleBackground: {
			type: Boolean,
			default: void 0
		},
		setBackgroundColorOnScale: {
			type: Boolean,
			default: !0
		},
		scrollLockTimeout: { default: gt },
		fixed: {
			type: Boolean,
			default: void 0
		},
		dismissible: {
			type: Boolean,
			default: !0
		},
		modal: {
			type: Boolean,
			default: !0
		},
		open: {
			type: Boolean,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			default: void 0
		},
		nested: {
			type: Boolean,
			default: !1
		},
		direction: { default: "bottom" },
		noBodyStyles: { type: Boolean },
		handleOnly: {
			type: Boolean,
			default: !1
		},
		preventScrollRestoration: { type: Boolean },
		snapPoints: { default: void 0 },
		fadeFromIndex: { default: void 0 }
	},
	emits: [
		"drag",
		"release",
		"close",
		"update:open",
		"update:activeSnapPoint",
		"animationEnd"
	],
	setup(e, { expose: n, emit: s }) {
		const i = e, t = s;
		useSlots();
		const w = computed(() => i.fadeFromIndex ?? (i.snapPoints && i.snapPoints.length - 1)), d = $e(i, "open", t, {
			defaultValue: i.defaultOpen,
			passive: i.open === void 0
		}), v = $e(i, "activeSnapPoint", t, { passive: i.activeSnapPoint === void 0 }), D = {
			emitDrag: (m) => t("drag", m),
			emitRelease: (m) => t("release", m),
			emitClose: () => t("close"),
			emitOpenChange: (m) => {
				t("update:open", m), setTimeout(() => {
					t("animationEnd", m);
				}, O.DURATION * 1e3);
			}
		}, { closeDrawer: $, hasBeenOpened: T, modal: r, isOpen: l } = ct(yt({
			...D,
			...toRefs(i),
			activeSnapPoint: v,
			fadeFromIndex: w,
			open: d
		}));
		function h(m) {
			if (d.value !== void 0) {
				D.emitOpenChange(m);
				return;
			}
			l.value = m, m ? T.value = !0 : $();
		}
		return n({ open: l }), (m, u) => (openBlock(), createBlock(unref(DialogRoot_default), {
			open: unref(l),
			modal: unref(r),
			"onUpdate:open": h
		}, {
			default: withCtx(() => [renderSlot(m.$slots, "default", { open: unref(l) })]),
			_: 3
		}, 8, ["open", "modal"]));
	}
}), Bt = /* @__PURE__ */ defineComponent({
	__name: "DrawerOverlay",
	setup(e) {
		const { overlayRef: n, hasSnapPoints: s, isOpen: i, shouldFade: t } = ee();
		return (w, d) => (openBlock(), createBlock(unref(DialogOverlay_default), {
			ref_key: "overlayRef",
			ref: n,
			"data-vaul-overlay": "",
			"data-vaul-snap-points": unref(i) && unref(s) ? "true" : "false",
			"data-vaul-snap-points-overlay": unref(i) && unref(t) ? "true" : "false"
		}, null, 8, ["data-vaul-snap-points", "data-vaul-snap-points-overlay"]));
	}
}), Dt = () => () => {};
function bt() {
	const { direction: e, isOpen: n, shouldScaleBackground: s, setBackgroundColorOnScale: i, noBodyStyles: t } = ee(), w = ref(null), d = ref(document.body.style.backgroundColor);
	function v() {
		return (window.innerWidth - Ce) / window.innerWidth;
	}
	watchEffect((D) => {
		if (n.value && s.value) {
			w.value && clearTimeout(w.value);
			const $ = document.querySelector("[data-vaul-drawer-wrapper]") || document.querySelector("[vaul-drawer-wrapper]");
			if (!$) return;
			ft(i.value && !t.value ? de(document.body, { background: "black" }) : Dt, de($, {
				transformOrigin: _(e.value) ? "top" : "left",
				transitionProperty: "transform, border-radius",
				transitionDuration: `${O.DURATION}s`,
				transitionTimingFunction: `cubic-bezier(${O.EASE.join(",")})`
			}));
			const T = de($, {
				borderRadius: `${Be}px`,
				overflow: "hidden",
				..._(e.value) ? { transform: `scale(${v()}) translate3d(0, calc(env(safe-area-inset-top) + 14px), 0)` } : { transform: `scale(${v()}) translate3d(calc(env(safe-area-inset-top) + 14px), 0, 0)` }
			});
			D(() => {
				T(), w.value = window.setTimeout(() => {
					d.value ? document.body.style.background = d.value : document.body.style.removeProperty("background");
				}, O.DURATION * 1e3);
			});
		}
	}, { flush: "pre" });
}
var Ct = /* @__PURE__ */ defineComponent({
	__name: "DrawerContent",
	setup(e) {
		const { open: n, isOpen: s, snapPointsOffset: i, hasSnapPoints: t, drawerRef: w, onPress: d, onDrag: v, onRelease: D, modal: $, emitOpenChange: T, dismissible: r, keyboardIsOpen: l, closeDrawer: h, direction: m, handleOnly: u } = ee();
		bt();
		const L = ref(!1), H = computed(() => i.value && i.value.length > 0 ? `${i.value[0]}px` : "0");
		function p(f) {
			if (!$.value || f.defaultPrevented) {
				f.preventDefault();
				return;
			}
			l.value && (l.value = !1), r.value ? T(!1) : f.preventDefault();
		}
		function a(f) {
			u.value || d(f);
		}
		function c(f) {
			u.value || v(f);
		}
		return watchEffect(() => {
			t.value && window.requestAnimationFrame(() => {
				L.value = !0;
			});
		}), (f, y) => (openBlock(), createBlock(unref(DialogContent_default), {
			ref_key: "drawerRef",
			ref: w,
			"data-vaul-drawer": "",
			"data-vaul-drawer-direction": unref(m),
			"data-vaul-delayed-snap-points": L.value ? "true" : "false",
			"data-vaul-snap-points": unref(s) && unref(t) ? "true" : "false",
			style: normalizeStyle({ "--snap-point-height": H.value }),
			onPointerdown: a,
			onPointermove: c,
			onPointerup: unref(D),
			onPointerDownOutside: p,
			onOpenAutoFocus: y[0] || (y[0] = withModifiers(() => {}, ["prevent"])),
			onEscapeKeyDown: y[1] || (y[1] = (P) => {
				unref(r) || P.preventDefault();
			})
		}, {
			default: withCtx(() => [renderSlot(f.$slots, "default")]),
			_: 3
		}, 8, [
			"data-vaul-drawer-direction",
			"data-vaul-delayed-snap-points",
			"data-vaul-snap-points",
			"style",
			"onPointerup"
		]));
	}
}), $t = ["data-vaul-drawer-visible"], Ot = {
	"data-vaul-handle-hitarea": "",
	"aria-hidden": "true"
}, Tt = 250, Pt = 120, Nt = /* @__PURE__ */ defineComponent({
	__name: "DrawerHandle",
	props: { preventCycle: {
		type: Boolean,
		default: !1
	} },
	setup(e) {
		const n = e, { onPress: s, onDrag: i, handleRef: t, handleOnly: w, isOpen: d, snapPoints: v, activeSnapPoint: D, isDragging: $, dismissible: T, closeDrawer: r } = ee(), l = ref(null), h = ref(!1);
		function m() {
			if (h.value) {
				H();
				return;
			}
			window.setTimeout(() => {
				u();
			}, Pt);
		}
		function u() {
			if ($.value || n.preventCycle || h.value) {
				H();
				return;
			}
			if (H(), !v.value || v.value.length === 0) {
				T.value || r();
				return;
			}
			const c = D.value === v.value[v.value.length - 1];
			if (c && T.value) {
				r();
				return;
			}
			const f = v.value.findIndex((P) => P === D.value);
			if (f === -1) return;
			const y = c ? 0 : f + 1;
			D.value = v.value[y];
		}
		function L() {
			l.value = window.setTimeout(() => {
				h.value = !0;
			}, Tt);
		}
		function H() {
			l.value && window.clearTimeout(l.value), h.value = !1;
		}
		function p(c) {
			w.value && s(c), L();
		}
		function a(c) {
			w.value && i(c);
		}
		return (c, f) => (openBlock(), createElementBlock("div", {
			ref_key: "handleRef",
			ref: t,
			"data-vaul-drawer-visible": unref(d) ? "true" : "false",
			"data-vaul-handle": "",
			"aria-hidden": "true",
			onClick: m,
			onPointercancel: H,
			onPointerdown: p,
			onPointermove: a
		}, [createBaseVNode("span", Ot, [renderSlot(c.$slots, "default")])], 40, $t));
	}
});
//#endregion
//#region ../../packages/stage-ui/src/components/widgets/ColorPalette.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	key: 0,
	flex: "",
	"gap-2": ""
};
//#endregion
//#region ../../packages/stage-ui/src/components/widgets/ColorPalette.vue
var ColorPalette_default = /* @__PURE__ */ defineComponent({
	__name: "ColorPalette",
	props: { colors: {} },
	setup(__props) {
		const settings = useSettings();
		return (_ctx, _cache) => {
			return __props.colors.length ? (openBlock(), createElementBlock("div", _hoisted_1, [(openBlock(true), createElementBlock(Fragment, null, renderList(__props.colors, ({ hex, name }) => {
				return openBlock(), createBlock(unref(TooltipProvider_default), { key: hex || "default" }, {
					default: withCtx(() => [createVNode(unref(TooltipRoot_default), null, {
						default: withCtx(() => [createVNode(unref(TooltipTrigger_default), {
							transition: "all ease-in-out duration-250",
							"size-8": "",
							"cursor-pointer": "",
							"rounded-full": "",
							"bg-primary-500": "",
							style: normalizeStyle(hex ? { background: hex } : { "--chromatic-hue": unref(DEFAULT_THEME_COLORS_HUE) }),
							class: normalizeClass(unref(settings).isColorSelectedForPrimary(hex) ? "scale-120 md:scale-150 mx-1" : "hover:scale-110"),
							onClick: ($event) => unref(settings).applyPrimaryColorFrom(hex)
						}, null, 8, [
							"style",
							"class",
							"onClick"
						]), createVNode(unref(TooltipPortal_default), null, {
							default: withCtx(() => [createVNode(unref(TooltipContent_default), {
								bg: "white dark:neutral-800",
								"rounded-lg": "",
								"px-3": "",
								"py-1.5": "",
								"text-sm": "",
								"shadow-md": ""
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(name) + " ", 1), createVNode(unref(TooltipArrow_default), {
									"fill-white": "",
									"dark:fill-neutral-800": ""
								})]),
								_: 2
							}, 1024)]),
							_: 2
						}, 1024)]),
						_: 2
					}, 1024)]),
					_: 2
				}, 1024);
			}), 128))])) : createCommentVNode("", true);
		};
	}
});
//#endregion
export { MenuContent_default as C, DialogTrigger_default as D, MenuAnchor_default as E, MotionPlugin as O, MenuPortal_default as S, MenuRoot_default as T, DropdownMenuTrigger_default as _, St as a, DropdownMenuContent_default as b, property_point_default as c, container_default as d, TooltipTrigger_default as f, TooltipProvider_default as g, TooltipRoot_default as h, Nt as i, property_number_default as l, TooltipContent_default as m, Bt as n, section_default as o, TooltipPortal_default as p, Ct as r, page_header_default as s, ColorPalette_default as t, property_color_default as u, DropdownMenuPortal_default as v, MenuItem_default as w, DropdownMenuRoot_default as x, DropdownMenuItem_default as y };
