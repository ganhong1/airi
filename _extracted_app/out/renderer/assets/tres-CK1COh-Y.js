import { A as defineComponent, B as nextTick, C as createCommentVNode, Ft as normalizeStyle, G as onUnmounted, J as provide, N as h, Nt as normalizeClass, S as createBlock, St as ref, T as createRenderer, Tt as shallowRef, W as onMounted, X as renderSlot, _t as isRef$1, b as computed, h as Fragment, it as useSlots, j as getCurrentInstance, jt as unref, kt as toValue, ot as watch, q as openBlock, st as watchEffect, ut as withCtx, w as createElementBlock, xt as readonly, z as mergeProps } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { Dt as Ray, Ft as Sphere, It as SphereGeometry, K as Line3, Ot as Raycaster, Tt as Quaternion, U as Layers, Ut as Timer, Wt as Triangle, Xt as Vector3, Yt as Vector2, _ as Color, _t as Object3D, a as three_module_exports, bt as Plane, ct as MeshBasicMaterial, g as Clock, i as WebGLRenderer, it as MathUtils, jt as Scene, ot as Matrix4, p as BufferAttribute, rt as Material, st as Mesh, yt as PerspectiveCamera } from "./three.module-DRKmVe_e.js";
import { A as useElementSize, B as promiseTimeout, F as useRafFn, H as tryOnScopeDispose, I as useWindowSize, L as createEventHook, M as useFps, O as unrefElement, P as useMemory, R as createInjectionState, V as refDebounced, W as useTimeout, k as useDevicePixelRatio } from "./animation-tyD7eYjS.js";
globalThis.AggregateError;
function camel(str) {
	var _a;
	const parts = ((_a = str == null ? void 0 : str.replace(/([A-Z])+/g, capitalize)) == null ? void 0 : _a.split(/(?=[A-Z])|[\.\-\s_]/).map((x) => x.toLowerCase())) ?? [];
	if (parts.length === 0) return "";
	if (parts.length === 1) return parts[0];
	return parts.reduce((acc, part) => {
		return `${acc}${part.charAt(0).toUpperCase()}${part.slice(1)}`;
	});
}
function capitalize(str) {
	if (!str || str.length === 0) return "";
	const lower = str.toLowerCase();
	return lower.substring(0, 1).toUpperCase() + lower.substring(1, lower.length);
}
Array.isArray;
function isEqual(x, y) {
	if (Object.is(x, y)) return true;
	if (x instanceof Date && y instanceof Date) return x.getTime() === y.getTime();
	if (x instanceof RegExp && y instanceof RegExp) return x.toString() === y.toString();
	if (typeof x !== "object" || x === null || typeof y !== "object" || y === null) return false;
	const keysX = Reflect.ownKeys(x);
	const keysY = Reflect.ownKeys(y);
	if (keysX.length !== keysY.length) return false;
	for (let i = 0; i < keysX.length; i++) {
		if (!Reflect.has(y, keysX[i])) return false;
		if (!isEqual(x[keysX[i]], y[keysX[i]])) return false;
	}
	return true;
}
function isFunction(value) {
	return typeof value === "function";
}
Number.isInteger;
function isNumber$1(value) {
	return typeof value === "number" && !Number.isNaN(value);
}
function isObject(value) {
	return isTagged(value, "[object Object]");
}
function isString$1(value) {
	return typeof value === "string";
}
function isTagged(value, tag) {
	return Object.prototype.toString.call(value) === tag;
}
function isUndefined$1(value) {
	return typeof value === "undefined";
}
//#endregion
//#region ../../node_modules/.pnpm/@pmndrs+pointer-events@6.6.28_three@0.184.0/node_modules/@pmndrs/pointer-events/dist/html-event.js
var HtmlEvent = class {
	nativeEvent;
	NONE = 0;
	CAPTURING_PHASE = 1;
	AT_TARGET = 2;
	BUBBLING_PHASE = 3;
	relatedTarget = null;
	get altKey() {
		return this.getFromNative("altKey", false);
	}
	get button() {
		return this.getFromNative("button", 0);
	}
	get buttons() {
		return this.getFromNative("buttons", 0);
	}
	get clientX() {
		return this.getFromNative("clientX", 0);
	}
	get clientY() {
		return this.getFromNative("clientY", 0);
	}
	get ctrlKey() {
		return this.getFromNative("ctrlKey", false);
	}
	get layerX() {
		return this.getFromNative("layerX", 0);
	}
	get layerY() {
		return this.getFromNative("layerY", 0);
	}
	get metaKey() {
		return this.getFromNative("metaKey", false);
	}
	get movementX() {
		return this.getFromNative("movementX", 0);
	}
	get movementY() {
		return this.getFromNative("movementY", 0);
	}
	get offsetX() {
		return this.getFromNative("offsetX", 0);
	}
	get offsetY() {
		return this.getFromNative("offsetY", 0);
	}
	get pageX() {
		return this.getFromNative("pageX", 0);
	}
	get pageY() {
		return this.getFromNative("pageY", 0);
	}
	get screenX() {
		return this.getFromNative("screenX", 0);
	}
	get screenY() {
		return this.getFromNative("screenY", 0);
	}
	get shiftKey() {
		return this.getFromNative("shiftKey", false);
	}
	get x() {
		return this.getFromNative("x", 0);
	}
	get y() {
		return this.getFromNative("y", 0);
	}
	get detail() {
		return this.getFromNative("detail", 0);
	}
	get view() {
		return this.getFromNative("view", null);
	}
	get which() {
		return this.getFromNative("which", 0);
	}
	get cancelBubble() {
		return this.getFromNative("cancelBubble", false);
	}
	get composed() {
		return this.getFromNative("composed", false);
	}
	get eventPhase() {
		return this.getFromNative("eventPhase", 0);
	}
	get isTrusted() {
		return this.getFromNative("isTrusted", false);
	}
	get returnValue() {
		return this.getFromNative("returnValue", false);
	}
	get timeStamp() {
		return this.getFromNative("timeStamp", 0);
	}
	get cancelable() {
		return this.getFromNative("cancelable", false);
	}
	get defaultPrevented() {
		return this.getFromNative("defaultPrevented", false);
	}
	constructor(nativeEvent) {
		this.nativeEvent = nativeEvent;
	}
	getFromNative(key, defaultValue) {
		if (key in this.nativeEvent) return this.nativeEvent[key];
		return defaultValue;
	}
};
//#endregion
//#region ../../node_modules/.pnpm/@pmndrs+pointer-events@6.6.28_three@0.184.0/node_modules/@pmndrs/pointer-events/dist/event.js
var helperVector = new Vector3();
var PointerEvent = class PointerEvent extends HtmlEvent {
	type;
	bubbles;
	internalPointer;
	intersection;
	camera;
	currentObject;
	object;
	propagationState;
	get pointerId() {
		return this.internalPointer.id;
	}
	get pointerType() {
		return this.internalPointer.type;
	}
	get pointerState() {
		return this.internalPointer.state;
	}
	get distance() {
		return this.intersection.distance;
	}
	get distanceToRay() {
		return this.intersection.distanceToRay;
	}
	get point() {
		return this.intersection.point;
	}
	get index() {
		return this.intersection.index;
	}
	get face() {
		return this.intersection.face;
	}
	get faceIndex() {
		return this.intersection.faceIndex;
	}
	get uv() {
		return this.intersection.uv;
	}
	get uv1() {
		return this.intersection.uv1;
	}
	get normal() {
		return this.intersection.normal;
	}
	get instanceId() {
		return this.intersection.instanceId;
	}
	get pointOnLine() {
		return this.intersection.pointOnLine;
	}
	get batchId() {
		return this.intersection.batchId;
	}
	get pointerPosition() {
		return this.intersection.pointerPosition;
	}
	get pointerQuaternion() {
		return this.intersection.pointerQuaternion;
	}
	get pointOnFace() {
		return this.intersection.pointOnFace;
	}
	get localPoint() {
		return this.intersection.localPoint;
	}
	get details() {
		return this.intersection.details;
	}
	/** same as object */
	get target() {
		return this.object;
	}
	/** same as currentObject */
	get currentTarget() {
		return this.currentObject;
	}
	/** same as currentObject */
	get eventObject() {
		return this.currentObject;
	}
	/** same as object */
	get srcElement() {
		return this.currentObject;
	}
	_pointer;
	get pointer() {
		if (this._pointer == null) {
			helperVector.copy(this.intersection.point).project(this.camera);
			this._pointer = new Vector2(helperVector.x, helperVector.y);
		}
		return this._pointer;
	}
	_ray;
	get ray() {
		if (this._ray != null) return this._ray;
		switch (this.intersection.details.type) {
			case "screen-ray":
			case "ray":
			case "sphere": return this._ray = new Ray(this.intersection.pointerPosition, new Vector3(0, 0, -1).applyQuaternion(this.intersection.pointerQuaternion));
			case "lines": return this._ray = new Ray(this.intersection.details.line.start, this.intersection.details.line.end.clone().sub(this.intersection.details.line.start).normalize());
		}
	}
	_intersections = [];
	get intersections() {
		if (this._intersections == null) this._intersections = [{
			...this.intersection,
			eventObject: this.currentObject
		}];
		return this._intersections;
	}
	_unprojectedPoint;
	get unprojectedPoint() {
		if (this._unprojectedPoint == null) {
			const p = this.pointer;
			this._unprojectedPoint = new Vector3(p.x, p.y, 0).unproject(this.camera);
		}
		return this._unprojectedPoint;
	}
	get stopped() {
		return this.propagationState.stoppedImmediate || this.propagationState.stopped;
	}
	get stoppedImmediate() {
		return this.propagationState.stoppedImmediate;
	}
	get delta() {
		throw new Error(`not supported`);
	}
	constructor(type, bubbles, nativeEvent, internalPointer, intersection, camera, currentObject = intersection.object, object = currentObject, propagationState = {
		stopped: !bubbles,
		stoppedImmediate: false
	}) {
		super(nativeEvent);
		this.type = type;
		this.bubbles = bubbles;
		this.internalPointer = internalPointer;
		this.intersection = intersection;
		this.camera = camera;
		this.currentObject = currentObject;
		this.object = object;
		this.propagationState = propagationState;
	}
	stopPropagation() {
		this.propagationState.stopped = true;
	}
	stopImmediatePropagation() {
		this.propagationState.stoppedImmediate = true;
	}
	/**
	* for internal use
	*/
	retarget(currentObject) {
		return new PointerEvent(this.type, this.bubbles, this.nativeEvent, this.internalPointer, this.intersection, this.camera, currentObject, this.target, this.propagationState);
	}
};
var WheelEvent = class WheelEvent extends PointerEvent {
	get deltaX() {
		return this.nativeEvent.deltaX;
	}
	get deltaY() {
		return this.nativeEvent.deltaY;
	}
	get deltaZ() {
		return this.nativeEvent.deltaZ;
	}
	constructor(nativeEvent, pointer, intersection, camera, currentObject, object) {
		super("wheel", true, nativeEvent, pointer, intersection, camera, currentObject, object);
	}
	/**
	* for internal use
	*/
	retarget(currentObject) {
		return new WheelEvent(this.nativeEvent, this.internalPointer, this.intersection, this.camera, currentObject, this.target);
	}
};
function emitPointerEvent(event) {
	emitPointerEventRec(event, event.currentObject);
}
function emitPointerEventRec(baseEvent, currentObject) {
	if (currentObject == null) return;
	const listeners = getObjectListeners(currentObject, baseEvent.type);
	if (listeners != null && listeners.length > 0) {
		const event = baseEvent.retarget(currentObject);
		const length = listeners.length;
		for (let i = 0; i < length && !event.stoppedImmediate; i++) listeners[i](event);
	}
	if (baseEvent.stopped) return;
	emitPointerEventRec(baseEvent, currentObject.parent);
}
var r3fEventToHandlerMap = {
	click: "onClick",
	contextmenu: "onContextMenu",
	dblclick: "onDoubleClick",
	pointercancel: "onPointerCancel",
	pointerdown: "onPointerDown",
	pointerenter: "onPointerEnter",
	pointerleave: "onPointerLeave",
	pointermove: "onPointerMove",
	pointerout: "onPointerOut",
	pointerover: "onPointerOver",
	pointerup: "onPointerUp",
	wheel: "onWheel"
};
var listenerNames = Object.keys(r3fEventToHandlerMap);
function getObjectListeners(object, forEvent) {
	if (object._listeners != null && forEvent in object._listeners) return object._listeners[forEvent];
	let handler;
	if (object.isVoidObject && forEvent === "click" && object.parent?.__r3f != null) handler = object.parent.__r3f.root.getState().onPointerMissed;
	if (object.__r3f != null) handler = object.__r3f.handlers[r3fEventToHandlerMap[forEvent]];
	if (handler == null) return;
	return [handler];
}
//#endregion
//#region ../../node_modules/.pnpm/@pmndrs+pointer-events@6.6.28_three@0.184.0/node_modules/@pmndrs/pointer-events/dist/intersections/intersector.js
var VoidObjectGeometry = new SphereGeometry(1e10);
var sceneVoidObjectMap = /* @__PURE__ */ new Map();
function getVoidObject(scene) {
	let entry = sceneVoidObjectMap.get(scene);
	if (entry == null) {
		entry = new Mesh(VoidObjectGeometry);
		entry.isVoidObject = true;
		entry.parent = scene;
		entry.pointerEventsOrder = -Infinity;
		sceneVoidObjectMap.set(scene, entry);
	}
	return entry;
}
//#endregion
//#region ../../node_modules/.pnpm/@pmndrs+pointer-events@6.6.28_three@0.184.0/node_modules/@pmndrs/pointer-events/dist/intersections/utils.js
function computeIntersectionWorldPlane(target, intersection, objectMatrixWorld) {
	const normal = intersection.normal ?? intersection.face?.normal;
	if (normal == null) return false;
	target.setFromNormalAndCoplanarPoint(normal, intersection.localPoint);
	target.applyMatrix4(objectMatrixWorld);
	return true;
}
function isPointerEventsAllowed(hasListener, pointerEvents, pointerEventsType) {
	if (pointerEvents === "none") return false;
	if (pointerEvents === "listener" && !hasListener) return false;
	if (pointerEventsType === "all") return true;
	if (typeof pointerEventsType === "function") return ({ id, type, state }) => pointerEventsType(id, type, state);
	let value;
	let invert;
	if ("deny" in pointerEventsType) {
		invert = true;
		value = pointerEventsType.deny;
	} else {
		invert = false;
		value = pointerEventsType.allow;
	}
	if (Array.isArray(value)) return (pointer) => invertIf(value.includes(pointer.type), invert);
	return (pointer) => invertIf(value === pointer.type, invert);
}
function invertIf(toInvert, ifIsTrue) {
	return ifIsTrue ? !toInvert : toInvert;
}
function intersectPointerEventTargets(type, object, pointers, parentHasListener = false, parentPointerEvents, parentPointerEventsType, parentPointerEventsOrder) {
	const hasListener = parentHasListener || hasObjectListeners(type, object);
	const pointerEvents = object.pointerEvents ?? parentPointerEvents;
	const pointerEventsOrDefault = pointerEvents ?? object.defaultPointerEvents ?? "listener";
	const pointerEventsType = object.pointerEventsType ?? parentPointerEventsType ?? "all";
	const pointerEventsOrder = object.pointerEventsOrder ?? parentPointerEventsOrder ?? 0;
	const isAllowed = isPointerEventsAllowed(hasListener, pointerEventsOrDefault, pointerEventsType);
	const length = pointers.length;
	if (length === 1) {
		if (isAllowed === true || typeof isAllowed === "function" && isAllowed(pointers[0])) filterAndInteresct(pointers[0], object, pointerEventsOrDefault, pointerEventsType, pointerEventsOrder);
	} else if (isAllowed === true) for (let i = 0; i < length; i++) filterAndInteresct(pointers[i], object, pointerEventsOrDefault, pointerEventsType, pointerEventsOrder);
	else if (typeof isAllowed === "function") for (let i = 0; i < length; i++) {
		const pointer = pointers[i];
		if (!isAllowed(pointer)) continue;
		filterAndInteresct(pointer, object, pointerEventsOrDefault, pointerEventsType, pointerEventsOrder);
	}
	if (object.children.length === 0 || object.intersectChildren === false) return;
	const descendants = object.interactableDescendants ?? object.children;
	const descendantsLength = descendants.length;
	for (let i = 0; i < descendantsLength; i++) intersectPointerEventTargets(type, descendants[i], pointers, hasListener, pointerEvents, pointerEventsType, pointerEventsOrder);
}
function hasObjectListeners(type, object) {
	if (object.ancestorsHaveListeners) return true;
	if (type === "pointer" && object.ancestorsHavePointerListeners) return true;
	if (type === "wheel" && object.ancestorsHaveWheelListeners) return true;
	if (object.__r3f != null && object.__r3f?.eventCount > 0) {
		if (type === "wheel" && object.__r3f["handlers"]["onWheel"] != null) return true;
		if (type === "pointer" && Object.keys(object.__r3f["handlers"]).some((key) => key != "onWheel")) return true;
	}
	if (object._listeners == null) return false;
	if (type === "wheel") {
		const wheelListeners = object._listeners.wheel;
		return wheelListeners != null && wheelListeners.length > 0;
	}
	const entries = Object.entries(object._listeners);
	const length = entries.length;
	for (let i = 0; i < length; i++) {
		const entry = entries[i];
		if (entry[0] === "wheel") continue;
		if (!listenerNames.includes(entry[0])) continue;
		if (entry[1] != null && entry[1].length > 0) return true;
	}
	return false;
}
function filterAndInteresct({ intersector, options }, object, pointerEvents, pointerEventsType, pointerEventsOrder) {
	if (options.filter?.(object, pointerEvents, pointerEventsType, pointerEventsOrder) === false) return;
	intersector.executeIntersection(object, pointerEventsOrder);
}
/**
* @returns undefined if `i1` is the dominant intersection
* @param i2DistanceOffset modifies i2 and adds the i2DistanceOffset to the current distance
*/
function getDominantIntersectionIndex(intersections, pointerEventsOrders, { customSort: compare = defaultSort } = {}, filter) {
	let intersection = void 0;
	let pointerEventsOrder = void 0;
	let index = void 0;
	const length = intersections.length;
	for (let i = 0; i < length; i++) {
		const newIntersection = intersections[i];
		if (filter?.(newIntersection) === false) continue;
		const newPointerEventsOrder = pointerEventsOrders?.[i];
		if (intersection == null || compare(newIntersection, newPointerEventsOrder, intersection, pointerEventsOrder) < 0) {
			index = i;
			intersection = newIntersection;
			pointerEventsOrder = newPointerEventsOrder;
		}
	}
	return index;
}
/**
* @returns a negative number if i1 should be sorted before i2
*/
function defaultSort(i1, pointerEventsOrder1 = 0, i2, pointerEventsOrder2 = 0) {
	if (pointerEventsOrder1 != pointerEventsOrder2) return pointerEventsOrder2 - pointerEventsOrder1;
	return i1.distance - i2.distance;
}
var VoidObjectDistance = 1e7;
function voidObjectIntersectionFromRay(scene, ray, getDetails, pointerPosition, pointerQuaternion, addToDistance = 0) {
	const point = ray.direction.clone().multiplyScalar(VoidObjectDistance);
	const distanceOnRay = VoidObjectDistance;
	return {
		distance: distanceOnRay + addToDistance,
		object: getVoidObject(scene),
		point,
		normal: ray.origin.clone().sub(point).normalize(),
		details: getDetails(point, distanceOnRay),
		pointerPosition,
		pointerQuaternion,
		pointOnFace: point,
		localPoint: point
	};
}
function pushTimes(target, value, times) {
	while (times > 0) {
		target.push(value);
		--times;
	}
}
//#endregion
//#region ../../node_modules/.pnpm/@pmndrs+pointer-events@6.6.28_three@0.184.0/node_modules/@pmndrs/pointer-events/dist/pointer.js
var buttonsDownTimeKey = Symbol("buttonsDownTime");
var buttonsClickTimeKey = Symbol("buttonsClickTime");
globalThis.pointerEventspointerMap ??= /* @__PURE__ */ new Map();
Object3D.prototype.setPointerCapture = function(pointerId) {
	getPointerById(pointerId)?.setCapture(this);
};
Object3D.prototype.releasePointerCapture = function(pointerId) {
	const pointer = getPointerById(pointerId);
	if (pointer == null || !pointer.hasCaptured(this)) return;
	pointer.setCapture(void 0);
};
Object3D.prototype.hasPointerCapture = function(pointerId) {
	return getPointerById(pointerId)?.hasCaptured(this) ?? false;
};
function getPointerById(pointerId) {
	return globalThis.pointerEventspointerMap?.get(pointerId);
}
var Pointer = class {
	id;
	type;
	state;
	intersector;
	getCamera;
	onMoveCommited;
	parentSetPointerCapture;
	parentReleasePointerCapture;
	options;
	prevIntersection;
	intersection;
	prevEnabled = true;
	enabled = true;
	wheelIntersection;
	/**
	* ordered leaf -> root (bottom -> top)
	*/
	pointerEntered = [];
	pointerEnteredHelper = [];
	pointerCapture;
	buttonsDownTime = /* @__PURE__ */ new Map();
	buttonsDown = /* @__PURE__ */ new Set();
	wasMoved = false;
	onFirstMove = [];
	constructor(id, type, state, intersector, getCamera, onMoveCommited, parentSetPointerCapture, parentReleasePointerCapture, options = {}) {
		this.id = id;
		this.type = type;
		this.state = state;
		this.intersector = intersector;
		this.getCamera = getCamera;
		this.onMoveCommited = onMoveCommited;
		this.parentSetPointerCapture = parentSetPointerCapture;
		this.parentReleasePointerCapture = parentReleasePointerCapture;
		this.options = options;
		globalThis.pointerEventspointerMap?.set(id, this);
	}
	getPointerCapture() {
		return this.pointerCapture;
	}
	hasCaptured(object) {
		return this.pointerCapture?.object === object;
	}
	setCapture(object) {
		if (this.pointerCapture?.object === object) return;
		if (this.pointerCapture != null) {
			this.parentReleasePointerCapture?.();
			this.pointerCapture = void 0;
		}
		if (object != null && this.intersection != null) {
			this.pointerCapture = {
				object,
				intersection: this.intersection
			};
			this.parentSetPointerCapture?.();
		}
	}
	getButtonsDown() {
		return this.buttonsDown;
	}
	/**
	* @returns undefined if no intersection was executed yet
	*/
	getIntersection() {
		return this.intersection;
	}
	getEnabled() {
		return this.enabled;
	}
	setEnabled(enabled, nativeEvent, commit = true) {
		if (this.enabled === enabled) return;
		if (!enabled && this.pointerCapture != null) {
			this.parentReleasePointerCapture?.();
			this.pointerCapture = void 0;
		}
		this.enabled = enabled;
		if (commit) this.commit(nativeEvent, false);
	}
	computeIntersection(type, scene, nativeEvent) {
		if (this.pointerCapture != null) return this.intersector.intersectPointerCapture(this.pointerCapture, nativeEvent);
		this.intersector.startIntersection(nativeEvent);
		intersectPointerEventTargets(type, scene, [this]);
		return this.intersector.finalizeIntersection(scene);
	}
	setIntersection(intersection) {
		this.intersection = intersection;
	}
	commit(nativeEvent, emitMove) {
		const camera = this.getCamera();
		const prevIntersection = this.prevEnabled ? this.prevIntersection : void 0;
		const intersection = this.enabled ? this.intersection : void 0;
		if (prevIntersection != null && prevIntersection.object != intersection?.object) emitPointerEvent(new PointerEvent("pointerout", true, nativeEvent, this, prevIntersection, camera));
		const pointerLeft = this.pointerEntered;
		this.pointerEntered = [];
		this.pointerEnteredHelper.length = 0;
		computeEnterLeave(intersection?.object, this.pointerEntered, pointerLeft, this.pointerEnteredHelper);
		const length = pointerLeft.length;
		for (let i = 0; i < length; i++) {
			const object = pointerLeft[i];
			emitPointerEvent(new PointerEvent("pointerleave", false, nativeEvent, this, prevIntersection, camera, object));
		}
		if (intersection != null && prevIntersection?.object != intersection.object) emitPointerEvent(new PointerEvent("pointerover", true, nativeEvent, this, intersection, camera));
		for (let i = this.pointerEnteredHelper.length - 1; i >= 0; i--) {
			const object = this.pointerEnteredHelper[i];
			emitPointerEvent(new PointerEvent("pointerenter", false, nativeEvent, this, intersection, camera, object));
		}
		if (emitMove && intersection != null) emitPointerEvent(new PointerEvent("pointermove", true, nativeEvent, this, intersection, camera));
		this.prevIntersection = this.intersection;
		this.prevEnabled = this.enabled;
		if (!this.wasMoved && this.intersector.isReady()) {
			this.wasMoved = true;
			const length = this.onFirstMove.length;
			for (let i = 0; i < length; i++) this.onFirstMove[i](camera);
			this.onFirstMove.length = 0;
		}
		this.onMoveCommited?.(this);
	}
	/**
	* computes and commits a move
	*/
	move(scene, nativeEvent) {
		this.intersection = this.computeIntersection("pointer", scene, nativeEvent);
		this.commit(nativeEvent, true);
	}
	/**
	* emits a move without (re-)computing the intersection
	* just emitting a move event to the current intersection
	*/
	emitMove(nativeEvent) {
		if (this.intersection == null) return;
		emitPointerEvent(new PointerEvent("pointermove", true, nativeEvent, this, this.intersection, this.getCamera()));
	}
	down(nativeEvent) {
		this.buttonsDown.add(nativeEvent.button);
		if (!this.enabled) return;
		if (!this.wasMoved) {
			this.onFirstMove.push(this.down.bind(this, nativeEvent));
			return;
		}
		if (this.intersection == null) return;
		emitPointerEvent(new PointerEvent("pointerdown", true, nativeEvent, this, this.intersection, this.getCamera()));
		const { object } = this.intersection;
		object[buttonsDownTimeKey] ??= /* @__PURE__ */ new Map();
		object[buttonsDownTimeKey].set(nativeEvent.button, nativeEvent.timeStamp);
		this.buttonsDownTime.set(nativeEvent.button, nativeEvent.timeStamp);
	}
	up(nativeEvent) {
		this.buttonsDown.delete(nativeEvent.button);
		if (!this.enabled) return;
		if (!this.wasMoved) {
			this.onFirstMove.push(this.up.bind(this, nativeEvent));
			return;
		}
		if (this.intersection == null) return;
		const { clickThesholdMs, contextMenuButton = 2, dblClickThresholdMs = 500, clickThresholdMs = clickThesholdMs ?? 300 } = this.options;
		this.pointerCapture = void 0;
		const isClicked = getIsClicked(this.buttonsDownTime, this.intersection.object[buttonsDownTimeKey], nativeEvent.button, nativeEvent.timeStamp, clickThresholdMs);
		const camera = this.getCamera();
		if (isClicked && nativeEvent.button === contextMenuButton) emitPointerEvent(new PointerEvent("contextmenu", true, nativeEvent, this, this.intersection, camera));
		emitPointerEvent(new PointerEvent("pointerup", true, nativeEvent, this, this.intersection, camera));
		if (!isClicked || nativeEvent.button === contextMenuButton) return;
		emitPointerEvent(new PointerEvent("click", true, nativeEvent, this, this.intersection, camera));
		const { object } = this.intersection;
		const buttonsClickTime = object[buttonsClickTimeKey] ??= /* @__PURE__ */ new Map();
		const buttonClickTime = buttonsClickTime.get(nativeEvent.button);
		if (buttonClickTime == null || nativeEvent.timeStamp - buttonClickTime > dblClickThresholdMs) {
			buttonsClickTime.set(nativeEvent.button, nativeEvent.timeStamp);
			return;
		}
		emitPointerEvent(new PointerEvent("dblclick", true, nativeEvent, this, this.intersection, camera));
		buttonsClickTime.delete(nativeEvent.button);
	}
	cancel(nativeEvent) {
		if (!this.enabled) return;
		if (!this.wasMoved) {
			this.onFirstMove.push(this.cancel.bind(this, nativeEvent));
			return;
		}
		if (this.intersection == null) return;
		emitPointerEvent(new PointerEvent("pointercancel", true, nativeEvent, this, this.intersection, this.getCamera()));
	}
	wheel(scene, nativeEvent, useMoveIntersection = false) {
		if (!this.enabled) return;
		if (!this.wasMoved && useMoveIntersection) {
			this.onFirstMove.push(this.wheel.bind(this, scene, nativeEvent, useMoveIntersection));
			return;
		}
		if (!useMoveIntersection) this.wheelIntersection = this.computeIntersection("wheel", scene, nativeEvent);
		const intersection = useMoveIntersection ? this.intersection : this.wheelIntersection;
		if (intersection == null) return;
		emitPointerEvent(new WheelEvent(nativeEvent, this, intersection, this.getCamera()));
	}
	emitWheel(nativeEvent, useMoveIntersection = false) {
		if (!this.enabled) return;
		if (!this.wasMoved && useMoveIntersection) {
			this.onFirstMove.push(this.emitWheel.bind(this, nativeEvent, useMoveIntersection));
			return;
		}
		const intersection = useMoveIntersection ? this.intersection : this.wheelIntersection;
		if (intersection == null) return;
		emitPointerEvent(new WheelEvent(nativeEvent, this, intersection, this.getCamera()));
	}
	exit(nativeEvent) {
		if (this.wasMoved) {
			if (this.pointerCapture != null) {
				this.parentReleasePointerCapture?.();
				this.pointerCapture = void 0;
			}
			this.intersection = void 0;
			this.commit(nativeEvent, false);
		}
		this.onFirstMove.length = 0;
		this.wasMoved = false;
	}
};
/**
* @returns an array that contains the object and all its ancestors ordered leaf -> root (bottom -> top)
*/
function computeEnterLeave(currentObject, targetAllAncestors, targeDiffRemovedAncestors, targetDiffAddedAncestors) {
	if (currentObject == null) return;
	const index = targeDiffRemovedAncestors.indexOf(currentObject);
	if (index != -1) targeDiffRemovedAncestors.splice(index, 1);
	else targetDiffAddedAncestors.push(currentObject);
	targetAllAncestors.push(currentObject);
	computeEnterLeave(currentObject.parent, targetAllAncestors, targeDiffRemovedAncestors, targetDiffAddedAncestors);
}
function getIsClicked(pointerButtonsPressTime, objectButtonsDownTime, button, buttonUpTime, clickThresholdMs) {
	if (objectButtonsDownTime == null) return false;
	const objectButtonPressTime = objectButtonsDownTime.get(button);
	if (objectButtonPressTime == null) return false;
	if (buttonUpTime - objectButtonPressTime > clickThresholdMs) return false;
	if (objectButtonPressTime != pointerButtonsPressTime.get(button)) return false;
	return true;
}
//#endregion
//#region ../../node_modules/.pnpm/@pmndrs+pointer-events@6.6.28_three@0.184.0/node_modules/@pmndrs/pointer-events/dist/utils.js
var triangleHelper1 = new Triangle();
var triangleHelper2 = new Triangle();
var aVec2Helper = new Vector2();
var bVec2Helper = new Vector2();
var cVec2Helper = new Vector2();
var pointHelper = new Vector3();
var inverseMatrix = new Matrix4();
var localPointHelper = new Vector3();
/**
* @requires that `mesh.updateWorldMatrix(true, false)` was executed beforehand
*/
function getClosestUV(target, point, mesh) {
	localPointHelper.copy(point).applyMatrix4(inverseMatrix.copy(mesh.matrixWorld).invert());
	const uv = mesh.geometry.attributes.uv;
	if (uv == null || !(uv instanceof BufferAttribute)) return false;
	let clostestDistance;
	loopThroughTriangles(mesh, (i1, i2, i3) => {
		mesh.getVertexPosition(i1, triangleHelper1.a);
		mesh.getVertexPosition(i2, triangleHelper1.b);
		mesh.getVertexPosition(i3, triangleHelper1.c);
		const distance = triangleHelper1.closestPointToPoint(localPointHelper, pointHelper).distanceTo(localPointHelper);
		if (clostestDistance != null && distance >= clostestDistance) return;
		clostestDistance = distance;
		triangleHelper2.copy(triangleHelper1);
		aVec2Helper.fromBufferAttribute(uv, i1);
		bVec2Helper.fromBufferAttribute(uv, i2);
		cVec2Helper.fromBufferAttribute(uv, i3);
	});
	if (clostestDistance == null) return false;
	triangleHelper2.closestPointToPoint(localPointHelper, pointHelper);
	triangleHelper2.getInterpolation(pointHelper, aVec2Helper, bVec2Helper, cVec2Helper, target);
	return true;
}
function loopThroughTriangles(mesh, fn) {
	const drawRange = mesh.geometry.drawRange;
	if (mesh.geometry.index != null) {
		const index = mesh.geometry.index;
		const start = Math.max(0, drawRange.start);
		const end = Math.min(index.count, drawRange.start + drawRange.count);
		for (let i = start; i < end; i += 3) fn(index.getX(i), index.getX(i + 1), index.getX(i + 2));
		return;
	}
	const position = mesh.geometry.attributes.position;
	if (position == null) return;
	const start = Math.max(0, drawRange.start);
	const end = Math.min(position.count, drawRange.start + drawRange.count);
	for (let i = start; i < end; i += 3) fn(i, i + 1, i + 2);
}
new Matrix4();
new Line3();
new Vector3();
new Plane();
new Ray();
new Vector2();
new Vector3(0, 0, 0), new Vector3(0, 0, 1);
//#endregion
//#region ../../node_modules/.pnpm/@pmndrs+pointer-events@6.6.28_three@0.184.0/node_modules/@pmndrs/pointer-events/dist/intersections/ray.js
var invertedMatrixHelper$1 = new Matrix4();
var scaleHelper$1 = new Vector3();
new Vector3(0, 0, -1);
new Plane();
var point2Helper$1 = new Vector2();
var directionHelper = new Vector3();
var ScreenRayIntersector = class {
	prepareTransformation;
	options;
	raycaster = new Raycaster();
	cameraQuaternion = new Quaternion();
	fromPosition = new Vector3();
	fromQuaternion = new Quaternion();
	coords = new Vector2();
	viewPlane = new Plane();
	intersects = [];
	pointerEventsOrders = [];
	constructor(prepareTransformation, options) {
		this.prepareTransformation = prepareTransformation;
		this.options = options;
	}
	isReady() {
		return true;
	}
	intersectPointerCapture({ intersection, object }, nativeEvent) {
		const details = intersection.details;
		if (details.type != "screen-ray") throw new Error(`unable to process a pointer capture of type "${intersection.details.type}" with a camera ray intersector`);
		if (!this.startIntersection(nativeEvent)) return intersection;
		this.viewPlane.constant -= details.distanceViewPlane;
		const point = this.raycaster.ray.intersectPlane(this.viewPlane, new Vector3());
		if (point == null) return intersection;
		intersection.object.updateWorldMatrix(true, false);
		computeIntersectionWorldPlane(this.viewPlane, intersection, intersection.object.matrixWorld);
		let uv = intersection.uv;
		if (intersection.object instanceof Mesh && getClosestUV(point2Helper$1, point, intersection.object)) uv = point2Helper$1.clone();
		return {
			...intersection,
			details: {
				...details,
				direction: this.raycaster.ray.direction.clone(),
				screenPoint: this.coords.clone()
			},
			uv,
			object,
			point,
			pointOnFace: point,
			pointerPosition: this.raycaster.ray.origin.clone(),
			pointerQuaternion: this.cameraQuaternion.clone()
		};
	}
	startIntersection(nativeEvent) {
		const from = this.prepareTransformation(nativeEvent, this.coords);
		if (from == null) return false;
		from.updateWorldMatrix(true, false);
		from.matrixWorld.decompose(this.fromPosition, this.fromQuaternion, scaleHelper$1);
		this.raycaster.setFromCamera(this.coords, from);
		this.viewPlane.setFromNormalAndCoplanarPoint(from.getWorldDirection(directionHelper), this.raycaster.ray.origin);
		return true;
	}
	executeIntersection(object, objectPointerEventsOrder) {
		const start = this.intersects.length;
		object.raycast(this.raycaster, this.intersects);
		pushTimes(this.pointerEventsOrders, objectPointerEventsOrder, this.intersects.length - start);
	}
	finalizeIntersection(scene) {
		const pointerPosition = this.fromPosition.clone();
		const pointerQuaternion = this.cameraQuaternion.clone();
		const pointerDirection = this.raycaster.ray.direction.clone();
		const index = getDominantIntersectionIndex(this.intersects, this.pointerEventsOrders, this.options);
		const intersection = index == null ? void 0 : this.intersects[index];
		this.intersects.length = 0;
		this.pointerEventsOrders.length = 0;
		if (intersection == null) return voidObjectIntersectionFromRay(scene, this.raycaster.ray, (_point, distance) => ({
			type: "screen-ray",
			distanceViewPlane: distance,
			screenPoint: this.coords.clone(),
			direction: pointerDirection
		}), pointerPosition, pointerQuaternion);
		intersection.object.updateWorldMatrix(true, false);
		invertedMatrixHelper$1.copy(intersection.object.matrixWorld).invert();
		return Object.assign(intersection, {
			details: {
				type: "screen-ray",
				distanceViewPlane: this.viewPlane.distanceToPoint(intersection.point),
				screenPoint: this.coords.clone(),
				direction: pointerDirection
			},
			pointOnFace: intersection.point,
			pointerPosition,
			pointerQuaternion,
			localPoint: intersection.point.clone().applyMatrix4(invertedMatrixHelper$1)
		});
	}
};
new Vector3();
new Vector2();
new Matrix4();
new Vector3();
new Quaternion();
new Plane();
new Sphere();
new Vector3();
new Vector3();
new Vector3();
new Vector3(1e-4, 1e-4, 1e-4);
new Matrix4();
//#endregion
//#region ../../node_modules/.pnpm/@pmndrs+pointer-events@6.6.28_three@0.184.0/node_modules/@pmndrs/pointer-events/dist/pointer/index.js
var pointerIdCounter = 23412;
function generateUniquePointerId() {
	return pointerIdCounter++;
}
//#endregion
//#region ../../node_modules/.pnpm/@pmndrs+pointer-events@6.6.28_three@0.184.0/node_modules/@pmndrs/pointer-events/dist/forward.js
function htmlEventToCoords(element, e, target) {
	if (!(e instanceof globalThis.MouseEvent)) return target.set(0, 0);
	const { width, height, top, left } = element.getBoundingClientRect();
	const x = e.clientX - left;
	const y = e.clientY - top;
	return target.set(x / width * 2 - 1, -(y / height) * 2 + 1);
}
/**
* sets the `pointerTypePrefix` to `"screen-"`. Therefore, a event with pointerType `touch` is forwarded to the scene as `"screen-touch"`
*/
function forwardHtmlEvents(fromElement, getCamera, scene, options) {
	return forwardEvents(fromElement, typeof getCamera === "function" ? getCamera : () => getCamera, scene, htmlEventToCoords.bind(null, fromElement), fromElement.setPointerCapture.bind(fromElement), (pointerId) => {
		if (fromElement.hasPointerCapture(pointerId)) fromElement.releasePointerCapture(pointerId);
	}, {
		pointerTypePrefix: "screen-",
		...options
	});
}
/**
* @returns cleanup function
*/
function forwardEvents(from, getCamera, scene, toCoords, setPointerCapture, releasePointerCapture, options = {}) {
	const forwardPointerCapture = options?.forwardPointerCapture ?? true;
	const pointerMap = /* @__PURE__ */ new Map();
	const pointerTypePrefix = options.pointerTypePrefix ?? "forward-";
	const getInnerPointer = (event, eventType) => {
		let innerPointer = pointerMap.get(event.pointerId);
		if (innerPointer != null) return innerPointer;
		innerPointer = new Pointer(generateUniquePointerId(), `${pointerTypePrefix}${event.pointerType}`, event.pointerState, new ScreenRayIntersector((nativeEvent, coords) => {
			toCoords(nativeEvent, coords);
			return getCamera();
		}, options), getCamera, void 0, forwardPointerCapture ? setPointerCapture.bind(null, event.pointerId) : void 0, forwardPointerCapture ? releasePointerCapture.bind(null, event.pointerId) : void 0, options);
		if (eventType != "move" && eventType != "wheel") {
			innerPointer.setIntersection(innerPointer.computeIntersection("pointer", scene, event));
			innerPointer.commit(event, false);
		}
		pointerMap.set(event.pointerId, innerPointer);
		return innerPointer;
	};
	const latestWheelEventMap = /* @__PURE__ */ new Map();
	const latestMoveEventMap = /* @__PURE__ */ new Map();
	const movedPointerList = [];
	const eventList = [];
	const emitEvent = (type, event, pointer) => {
		switch (type) {
			case "move":
				pointer.move(scene, event);
				return;
			case "wheel":
				pointer.wheel(scene, event);
				return;
			case "cancel":
				pointer.cancel(event);
				return;
			case "down":
				if (!hasButton(event)) return;
				pointer.down(event);
				return;
			case "up":
				if (!hasButton(event)) return;
				pointer.up(event);
				return;
			case "exit":
				latestMoveEventMap.delete(pointer);
				latestWheelEventMap.delete(pointer);
				pointer.exit(event);
				return;
		}
	};
	const onEvent = (type, event) => {
		const pointer = getInnerPointer(event, type);
		if (type === "move") latestMoveEventMap.set(pointer, event);
		if (type === "wheel") latestWheelEventMap.set(pointer, event);
		if (options.batchEvents ?? true) eventList.push({
			type,
			event
		});
		else emitEvent(type, event, pointer);
	};
	const pointerMoveListener = onEvent.bind(null, "move");
	const pointerCancelListener = onEvent.bind(null, "cancel");
	const pointerDownListener = onEvent.bind(null, "down");
	const pointerUpListener = onEvent.bind(null, "up");
	const wheelListener = onEvent.bind(null, "wheel");
	const pointerLeaveListener = onEvent.bind(null, "exit");
	from.addEventListener("pointermove", pointerMoveListener);
	from.addEventListener("pointercancel", pointerCancelListener);
	from.addEventListener("pointerdown", pointerDownListener);
	from.addEventListener("pointerup", pointerUpListener);
	from.addEventListener("wheel", wheelListener);
	from.addEventListener("pointerleave", pointerLeaveListener);
	return {
		destroy() {
			from.removeEventListener("pointermove", pointerMoveListener);
			from.removeEventListener("pointercancel", pointerCancelListener);
			from.removeEventListener("pointerdown", pointerDownListener);
			from.removeEventListener("pointerup", pointerUpListener);
			from.removeEventListener("wheel", wheelListener);
			from.removeEventListener("pointerleave", pointerLeaveListener);
			latestMoveEventMap.clear();
			latestWheelEventMap.clear();
		},
		update() {
			const length = eventList.length;
			for (let i = 0; i < length; i++) {
				const { type, event } = eventList[i];
				const pointer = getInnerPointer(event, type);
				if (type === "move") {
					movedPointerList.push(pointer);
					if (latestMoveEventMap.get(pointer) != event) {
						pointer.emitMove(event);
						continue;
					}
				}
				if (type === "wheel" && latestWheelEventMap.get(pointer) != event) {
					pointer.emitWheel(event);
					continue;
				}
				emitEvent(type, event, pointer);
			}
			eventList.length = 0;
			if (options.intersectEveryFrame ?? false) for (const [pointer, event] of latestMoveEventMap.entries()) {
				if (movedPointerList.includes(pointer)) continue;
				pointer.move(scene, event);
			}
			movedPointerList.length = 0;
		}
	};
}
function hasButton(val) {
	return val.button != null;
}
//#endregion
//#region ../../node_modules/.pnpm/@vue+devtools-shared@7.7.9/node_modules/@vue/devtools-shared/dist/index.js
var __create$1 = Object.create;
var __defProp$1 = Object.defineProperty;
var __getOwnPropDesc$1 = Object.getOwnPropertyDescriptor;
var __getOwnPropNames$1 = Object.getOwnPropertyNames;
var __getProtoOf$1 = Object.getPrototypeOf;
var __hasOwnProp$1 = Object.prototype.hasOwnProperty;
var __esm$1 = (fn, res) => function __init() {
	return fn && (res = (0, fn[__getOwnPropNames$1(fn)[0]])(fn = 0)), res;
};
var __commonJS$1 = (cb, mod) => function __require() {
	return mod || (0, cb[__getOwnPropNames$1(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps$1 = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames$1(from)) if (!__hasOwnProp$1.call(to, key) && key !== except) __defProp$1(to, key, {
			get: () => from[key],
			enumerable: !(desc = __getOwnPropDesc$1(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __toESM$1 = (mod, isNodeMode, target2) => (target2 = mod != null ? __create$1(__getProtoOf$1(mod)) : {}, __copyProps$1(isNodeMode || !mod || !mod.__esModule ? __defProp$1(target2, "default", {
	value: mod,
	enumerable: true
}) : target2, mod));
var init_esm_shims$1 = __esm$1({ "../../node_modules/.pnpm/tsup@8.4.0_@microsoft+api-extractor@7.51.1_@types+node@22.13.14__jiti@2.4.2_postcss@8.5_96eb05a9d65343021e53791dd83f3773/node_modules/tsup/assets/esm_shims.js"() {
	"use strict";
} });
var require_rfdc = __commonJS$1({ "../../node_modules/.pnpm/rfdc@1.4.1/node_modules/rfdc/index.js"(exports, module) {
	"use strict";
	init_esm_shims$1();
	module.exports = rfdc2;
	function copyBuffer(cur) {
		if (cur instanceof Buffer) return Buffer.from(cur);
		return new cur.constructor(cur.buffer.slice(), cur.byteOffset, cur.length);
	}
	function rfdc2(opts) {
		opts = opts || {};
		if (opts.circles) return rfdcCircles(opts);
		const constructorHandlers = /* @__PURE__ */ new Map();
		constructorHandlers.set(Date, (o) => new Date(o));
		constructorHandlers.set(Map, (o, fn) => new Map(cloneArray(Array.from(o), fn)));
		constructorHandlers.set(Set, (o, fn) => new Set(cloneArray(Array.from(o), fn)));
		if (opts.constructorHandlers) for (const handler2 of opts.constructorHandlers) constructorHandlers.set(handler2[0], handler2[1]);
		let handler = null;
		return opts.proto ? cloneProto : clone;
		function cloneArray(a, fn) {
			const keys = Object.keys(a);
			const a2 = new Array(keys.length);
			for (let i = 0; i < keys.length; i++) {
				const k = keys[i];
				const cur = a[k];
				if (typeof cur !== "object" || cur === null) a2[k] = cur;
				else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) a2[k] = handler(cur, fn);
				else if (ArrayBuffer.isView(cur)) a2[k] = copyBuffer(cur);
				else a2[k] = fn(cur);
			}
			return a2;
		}
		function clone(o) {
			if (typeof o !== "object" || o === null) return o;
			if (Array.isArray(o)) return cloneArray(o, clone);
			if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) return handler(o, clone);
			const o2 = {};
			for (const k in o) {
				if (Object.hasOwnProperty.call(o, k) === false) continue;
				const cur = o[k];
				if (typeof cur !== "object" || cur === null) o2[k] = cur;
				else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) o2[k] = handler(cur, clone);
				else if (ArrayBuffer.isView(cur)) o2[k] = copyBuffer(cur);
				else o2[k] = clone(cur);
			}
			return o2;
		}
		function cloneProto(o) {
			if (typeof o !== "object" || o === null) return o;
			if (Array.isArray(o)) return cloneArray(o, cloneProto);
			if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) return handler(o, cloneProto);
			const o2 = {};
			for (const k in o) {
				const cur = o[k];
				if (typeof cur !== "object" || cur === null) o2[k] = cur;
				else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) o2[k] = handler(cur, cloneProto);
				else if (ArrayBuffer.isView(cur)) o2[k] = copyBuffer(cur);
				else o2[k] = cloneProto(cur);
			}
			return o2;
		}
	}
	function rfdcCircles(opts) {
		const refs = [];
		const refsNew = [];
		const constructorHandlers = /* @__PURE__ */ new Map();
		constructorHandlers.set(Date, (o) => new Date(o));
		constructorHandlers.set(Map, (o, fn) => new Map(cloneArray(Array.from(o), fn)));
		constructorHandlers.set(Set, (o, fn) => new Set(cloneArray(Array.from(o), fn)));
		if (opts.constructorHandlers) for (const handler2 of opts.constructorHandlers) constructorHandlers.set(handler2[0], handler2[1]);
		let handler = null;
		return opts.proto ? cloneProto : clone;
		function cloneArray(a, fn) {
			const keys = Object.keys(a);
			const a2 = new Array(keys.length);
			for (let i = 0; i < keys.length; i++) {
				const k = keys[i];
				const cur = a[k];
				if (typeof cur !== "object" || cur === null) a2[k] = cur;
				else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) a2[k] = handler(cur, fn);
				else if (ArrayBuffer.isView(cur)) a2[k] = copyBuffer(cur);
				else {
					const index = refs.indexOf(cur);
					if (index !== -1) a2[k] = refsNew[index];
					else a2[k] = fn(cur);
				}
			}
			return a2;
		}
		function clone(o) {
			if (typeof o !== "object" || o === null) return o;
			if (Array.isArray(o)) return cloneArray(o, clone);
			if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) return handler(o, clone);
			const o2 = {};
			refs.push(o);
			refsNew.push(o2);
			for (const k in o) {
				if (Object.hasOwnProperty.call(o, k) === false) continue;
				const cur = o[k];
				if (typeof cur !== "object" || cur === null) o2[k] = cur;
				else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) o2[k] = handler(cur, clone);
				else if (ArrayBuffer.isView(cur)) o2[k] = copyBuffer(cur);
				else {
					const i = refs.indexOf(cur);
					if (i !== -1) o2[k] = refsNew[i];
					else o2[k] = clone(cur);
				}
			}
			refs.pop();
			refsNew.pop();
			return o2;
		}
		function cloneProto(o) {
			if (typeof o !== "object" || o === null) return o;
			if (Array.isArray(o)) return cloneArray(o, cloneProto);
			if (o.constructor !== Object && (handler = constructorHandlers.get(o.constructor))) return handler(o, cloneProto);
			const o2 = {};
			refs.push(o);
			refsNew.push(o2);
			for (const k in o) {
				const cur = o[k];
				if (typeof cur !== "object" || cur === null) o2[k] = cur;
				else if (cur.constructor !== Object && (handler = constructorHandlers.get(cur.constructor))) o2[k] = handler(cur, cloneProto);
				else if (ArrayBuffer.isView(cur)) o2[k] = copyBuffer(cur);
				else {
					const i = refs.indexOf(cur);
					if (i !== -1) o2[k] = refsNew[i];
					else o2[k] = cloneProto(cur);
				}
			}
			refs.pop();
			refsNew.pop();
			return o2;
		}
	}
} });
init_esm_shims$1();
init_esm_shims$1();
init_esm_shims$1();
var isBrowser = typeof navigator !== "undefined";
var target = typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : typeof global !== "undefined" ? global : {};
typeof target.chrome !== "undefined" && target.chrome.devtools;
isBrowser && (target.self, target.top);
var _a$1;
typeof navigator !== "undefined" && ((_a$1 = navigator.userAgent) == null || _a$1.toLowerCase().includes("electron"));
typeof window !== "undefined" && window.__NUXT__;
init_esm_shims$1();
var import_rfdc = __toESM$1(require_rfdc(), 1);
var classifyRE = /(?:^|[-_/])(\w)/g;
function toUpper(_, c) {
	return c ? c.toUpperCase() : "";
}
function classify(str) {
	return str && `${str}`.replace(classifyRE, toUpper);
}
function basename(filename, ext) {
	let normalizedFilename = filename.replace(/^[a-z]:/i, "").replace(/\\/g, "/");
	if (normalizedFilename.endsWith(`index${ext}`)) normalizedFilename = normalizedFilename.replace(`/index${ext}`, ext);
	const lastSlashIndex = normalizedFilename.lastIndexOf("/");
	const baseNameWithExt = normalizedFilename.substring(lastSlashIndex + 1);
	if (ext) {
		const extIndex = baseNameWithExt.lastIndexOf(ext);
		return baseNameWithExt.substring(0, extIndex);
	}
	return "";
}
var deepClone = (0, import_rfdc.default)({ circles: true });
//#endregion
//#region ../../node_modules/.pnpm/perfect-debounce@1.0.0/node_modules/perfect-debounce/dist/index.mjs
var DEBOUNCE_DEFAULTS = { trailing: true };
function debounce(fn, wait = 25, options = {}) {
	options = {
		...DEBOUNCE_DEFAULTS,
		...options
	};
	if (!Number.isFinite(wait)) throw new TypeError("Expected `wait` to be a finite number");
	let leadingValue;
	let timeout;
	let resolveList = [];
	let currentPromise;
	let trailingArgs;
	const applyFn = (_this, args) => {
		currentPromise = _applyPromised(fn, _this, args);
		currentPromise.finally(() => {
			currentPromise = null;
			if (options.trailing && trailingArgs && !timeout) {
				const promise = applyFn(_this, trailingArgs);
				trailingArgs = null;
				return promise;
			}
		});
		return currentPromise;
	};
	return function(...args) {
		if (currentPromise) {
			if (options.trailing) trailingArgs = args;
			return currentPromise;
		}
		return new Promise((resolve) => {
			const shouldCallNow = !timeout && options.leading;
			clearTimeout(timeout);
			timeout = setTimeout(() => {
				timeout = null;
				const promise = options.leading ? leadingValue : applyFn(this, args);
				for (const _resolve of resolveList) _resolve(promise);
				resolveList = [];
			}, wait);
			if (shouldCallNow) {
				leadingValue = applyFn(this, args);
				resolve(leadingValue);
			} else resolveList.push(resolve);
		});
	};
}
async function _applyPromised(fn, _this, args) {
	return await fn.apply(_this, args);
}
//#endregion
//#region ../../node_modules/.pnpm/hookable@5.5.3/node_modules/hookable/dist/index.mjs
function flatHooks(configHooks, hooks = {}, parentName) {
	for (const key in configHooks) {
		const subHook = configHooks[key];
		const name = parentName ? `${parentName}:${key}` : key;
		if (typeof subHook === "object" && subHook !== null) flatHooks(subHook, hooks, name);
		else if (typeof subHook === "function") hooks[name] = subHook;
	}
	return hooks;
}
var defaultTask = { run: (function_) => function_() };
var _createTask = () => defaultTask;
var createTask = typeof console.createTask !== "undefined" ? console.createTask : _createTask;
function serialTaskCaller(hooks, args) {
	const task = createTask(args.shift());
	return hooks.reduce((promise, hookFunction) => promise.then(() => task.run(() => hookFunction(...args))), Promise.resolve());
}
function parallelTaskCaller(hooks, args) {
	const task = createTask(args.shift());
	return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
}
function callEachWith(callbacks, arg0) {
	for (const callback of [...callbacks]) callback(arg0);
}
var Hookable = class {
	constructor() {
		this._hooks = {};
		this._before = void 0;
		this._after = void 0;
		this._deprecatedMessages = void 0;
		this._deprecatedHooks = {};
		this.hook = this.hook.bind(this);
		this.callHook = this.callHook.bind(this);
		this.callHookWith = this.callHookWith.bind(this);
	}
	hook(name, function_, options = {}) {
		if (!name || typeof function_ !== "function") return () => {};
		const originalName = name;
		let dep;
		while (this._deprecatedHooks[name]) {
			dep = this._deprecatedHooks[name];
			name = dep.to;
		}
		if (dep && !options.allowDeprecated) {
			let message = dep.message;
			if (!message) message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
			if (!this._deprecatedMessages) this._deprecatedMessages = /* @__PURE__ */ new Set();
			if (!this._deprecatedMessages.has(message)) {
				console.warn(message);
				this._deprecatedMessages.add(message);
			}
		}
		if (!function_.name) try {
			Object.defineProperty(function_, "name", {
				get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
				configurable: true
			});
		} catch {}
		this._hooks[name] = this._hooks[name] || [];
		this._hooks[name].push(function_);
		return () => {
			if (function_) {
				this.removeHook(name, function_);
				function_ = void 0;
			}
		};
	}
	hookOnce(name, function_) {
		let _unreg;
		let _function = (...arguments_) => {
			if (typeof _unreg === "function") _unreg();
			_unreg = void 0;
			_function = void 0;
			return function_(...arguments_);
		};
		_unreg = this.hook(name, _function);
		return _unreg;
	}
	removeHook(name, function_) {
		if (this._hooks[name]) {
			const index = this._hooks[name].indexOf(function_);
			if (index !== -1) this._hooks[name].splice(index, 1);
			if (this._hooks[name].length === 0) delete this._hooks[name];
		}
	}
	deprecateHook(name, deprecated) {
		this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
		const _hooks = this._hooks[name] || [];
		delete this._hooks[name];
		for (const hook of _hooks) this.hook(name, hook);
	}
	deprecateHooks(deprecatedHooks) {
		Object.assign(this._deprecatedHooks, deprecatedHooks);
		for (const name in deprecatedHooks) this.deprecateHook(name, deprecatedHooks[name]);
	}
	addHooks(configHooks) {
		const hooks = flatHooks(configHooks);
		const removeFns = Object.keys(hooks).map((key) => this.hook(key, hooks[key]));
		return () => {
			for (const unreg of removeFns.splice(0, removeFns.length)) unreg();
		};
	}
	removeHooks(configHooks) {
		const hooks = flatHooks(configHooks);
		for (const key in hooks) this.removeHook(key, hooks[key]);
	}
	removeAllHooks() {
		for (const key in this._hooks) delete this._hooks[key];
	}
	callHook(name, ...arguments_) {
		arguments_.unshift(name);
		return this.callHookWith(serialTaskCaller, name, ...arguments_);
	}
	callHookParallel(name, ...arguments_) {
		arguments_.unshift(name);
		return this.callHookWith(parallelTaskCaller, name, ...arguments_);
	}
	callHookWith(caller, name, ...arguments_) {
		const event = this._before || this._after ? {
			name,
			args: arguments_,
			context: {}
		} : void 0;
		if (this._before) callEachWith(this._before, event);
		const result = caller(name in this._hooks ? [...this._hooks[name]] : [], arguments_);
		if (result instanceof Promise) return result.finally(() => {
			if (this._after && event) callEachWith(this._after, event);
		});
		if (this._after && event) callEachWith(this._after, event);
		return result;
	}
	beforeEach(function_) {
		this._before = this._before || [];
		this._before.push(function_);
		return () => {
			if (this._before !== void 0) {
				const index = this._before.indexOf(function_);
				if (index !== -1) this._before.splice(index, 1);
			}
		};
	}
	afterEach(function_) {
		this._after = this._after || [];
		this._after.push(function_);
		return () => {
			if (this._after !== void 0) {
				const index = this._after.indexOf(function_);
				if (index !== -1) this._after.splice(index, 1);
			}
		};
	}
};
function createHooks() {
	return new Hookable();
}
//#endregion
//#region ../../node_modules/.pnpm/@vue+devtools-kit@7.7.9/node_modules/@vue/devtools-kit/dist/index.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
	return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
	return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: () => from[key],
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __toESM = (mod, isNodeMode, target22) => (target22 = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target22, "default", {
	value: mod,
	enumerable: true
}) : target22, mod));
var init_esm_shims = __esm({ "../../node_modules/.pnpm/tsup@8.4.0_@microsoft+api-extractor@7.51.1_@types+node@22.13.14__jiti@2.4.2_postcss@8.5_96eb05a9d65343021e53791dd83f3773/node_modules/tsup/assets/esm_shims.js"() {
	"use strict";
} });
var require_speakingurl = __commonJS({ "../../node_modules/.pnpm/speakingurl@14.0.1/node_modules/speakingurl/lib/speakingurl.js"(exports, module) {
	"use strict";
	init_esm_shims();
	(function(root) {
		"use strict";
		var charMap = {
			"À": "A",
			"Á": "A",
			"Â": "A",
			"Ã": "A",
			"Ä": "Ae",
			"Å": "A",
			"Æ": "AE",
			"Ç": "C",
			"È": "E",
			"É": "E",
			"Ê": "E",
			"Ë": "E",
			"Ì": "I",
			"Í": "I",
			"Î": "I",
			"Ï": "I",
			"Ð": "D",
			"Ñ": "N",
			"Ò": "O",
			"Ó": "O",
			"Ô": "O",
			"Õ": "O",
			"Ö": "Oe",
			"Ő": "O",
			"Ø": "O",
			"Ù": "U",
			"Ú": "U",
			"Û": "U",
			"Ü": "Ue",
			"Ű": "U",
			"Ý": "Y",
			"Þ": "TH",
			"ß": "ss",
			"à": "a",
			"á": "a",
			"â": "a",
			"ã": "a",
			"ä": "ae",
			"å": "a",
			"æ": "ae",
			"ç": "c",
			"è": "e",
			"é": "e",
			"ê": "e",
			"ë": "e",
			"ì": "i",
			"í": "i",
			"î": "i",
			"ï": "i",
			"ð": "d",
			"ñ": "n",
			"ò": "o",
			"ó": "o",
			"ô": "o",
			"õ": "o",
			"ö": "oe",
			"ő": "o",
			"ø": "o",
			"ù": "u",
			"ú": "u",
			"û": "u",
			"ü": "ue",
			"ű": "u",
			"ý": "y",
			"þ": "th",
			"ÿ": "y",
			"ẞ": "SS",
			"ا": "a",
			"أ": "a",
			"إ": "i",
			"آ": "aa",
			"ؤ": "u",
			"ئ": "e",
			"ء": "a",
			"ب": "b",
			"ت": "t",
			"ث": "th",
			"ج": "j",
			"ح": "h",
			"خ": "kh",
			"د": "d",
			"ذ": "th",
			"ر": "r",
			"ز": "z",
			"س": "s",
			"ش": "sh",
			"ص": "s",
			"ض": "dh",
			"ط": "t",
			"ظ": "z",
			"ع": "a",
			"غ": "gh",
			"ف": "f",
			"ق": "q",
			"ك": "k",
			"ل": "l",
			"م": "m",
			"ن": "n",
			"ه": "h",
			"و": "w",
			"ي": "y",
			"ى": "a",
			"ة": "h",
			"ﻻ": "la",
			"ﻷ": "laa",
			"ﻹ": "lai",
			"ﻵ": "laa",
			"گ": "g",
			"چ": "ch",
			"پ": "p",
			"ژ": "zh",
			"ک": "k",
			"ی": "y",
			"َ": "a",
			"ً": "an",
			"ِ": "e",
			"ٍ": "en",
			"ُ": "u",
			"ٌ": "on",
			"ْ": "",
			"٠": "0",
			"١": "1",
			"٢": "2",
			"٣": "3",
			"٤": "4",
			"٥": "5",
			"٦": "6",
			"٧": "7",
			"٨": "8",
			"٩": "9",
			"۰": "0",
			"۱": "1",
			"۲": "2",
			"۳": "3",
			"۴": "4",
			"۵": "5",
			"۶": "6",
			"۷": "7",
			"۸": "8",
			"۹": "9",
			"က": "k",
			"ခ": "kh",
			"ဂ": "g",
			"ဃ": "ga",
			"င": "ng",
			"စ": "s",
			"ဆ": "sa",
			"ဇ": "z",
			"စျ": "za",
			"ည": "ny",
			"ဋ": "t",
			"ဌ": "ta",
			"ဍ": "d",
			"ဎ": "da",
			"ဏ": "na",
			"တ": "t",
			"ထ": "ta",
			"ဒ": "d",
			"ဓ": "da",
			"န": "n",
			"ပ": "p",
			"ဖ": "pa",
			"ဗ": "b",
			"ဘ": "ba",
			"မ": "m",
			"ယ": "y",
			"ရ": "ya",
			"လ": "l",
			"ဝ": "w",
			"သ": "th",
			"ဟ": "h",
			"ဠ": "la",
			"အ": "a",
			"ြ": "y",
			"ျ": "ya",
			"ွ": "w",
			"ြွ": "yw",
			"ျွ": "ywa",
			"ှ": "h",
			"ဧ": "e",
			"၏": "-e",
			"ဣ": "i",
			"ဤ": "-i",
			"ဉ": "u",
			"ဦ": "-u",
			"ဩ": "aw",
			"သြော": "aw",
			"ဪ": "aw",
			"၀": "0",
			"၁": "1",
			"၂": "2",
			"၃": "3",
			"၄": "4",
			"၅": "5",
			"၆": "6",
			"၇": "7",
			"၈": "8",
			"၉": "9",
			"္": "",
			"့": "",
			"း": "",
			"č": "c",
			"ď": "d",
			"ě": "e",
			"ň": "n",
			"ř": "r",
			"š": "s",
			"ť": "t",
			"ů": "u",
			"ž": "z",
			"Č": "C",
			"Ď": "D",
			"Ě": "E",
			"Ň": "N",
			"Ř": "R",
			"Š": "S",
			"Ť": "T",
			"Ů": "U",
			"Ž": "Z",
			"ހ": "h",
			"ށ": "sh",
			"ނ": "n",
			"ރ": "r",
			"ބ": "b",
			"ޅ": "lh",
			"ކ": "k",
			"އ": "a",
			"ވ": "v",
			"މ": "m",
			"ފ": "f",
			"ދ": "dh",
			"ތ": "th",
			"ލ": "l",
			"ގ": "g",
			"ޏ": "gn",
			"ސ": "s",
			"ޑ": "d",
			"ޒ": "z",
			"ޓ": "t",
			"ޔ": "y",
			"ޕ": "p",
			"ޖ": "j",
			"ޗ": "ch",
			"ޘ": "tt",
			"ޙ": "hh",
			"ޚ": "kh",
			"ޛ": "th",
			"ޜ": "z",
			"ޝ": "sh",
			"ޞ": "s",
			"ޟ": "d",
			"ޠ": "t",
			"ޡ": "z",
			"ޢ": "a",
			"ޣ": "gh",
			"ޤ": "q",
			"ޥ": "w",
			"ަ": "a",
			"ާ": "aa",
			"ި": "i",
			"ީ": "ee",
			"ު": "u",
			"ޫ": "oo",
			"ެ": "e",
			"ޭ": "ey",
			"ޮ": "o",
			"ޯ": "oa",
			"ް": "",
			"ა": "a",
			"ბ": "b",
			"გ": "g",
			"დ": "d",
			"ე": "e",
			"ვ": "v",
			"ზ": "z",
			"თ": "t",
			"ი": "i",
			"კ": "k",
			"ლ": "l",
			"მ": "m",
			"ნ": "n",
			"ო": "o",
			"პ": "p",
			"ჟ": "zh",
			"რ": "r",
			"ს": "s",
			"ტ": "t",
			"უ": "u",
			"ფ": "p",
			"ქ": "k",
			"ღ": "gh",
			"ყ": "q",
			"შ": "sh",
			"ჩ": "ch",
			"ც": "ts",
			"ძ": "dz",
			"წ": "ts",
			"ჭ": "ch",
			"ხ": "kh",
			"ჯ": "j",
			"ჰ": "h",
			"α": "a",
			"β": "v",
			"γ": "g",
			"δ": "d",
			"ε": "e",
			"ζ": "z",
			"η": "i",
			"θ": "th",
			"ι": "i",
			"κ": "k",
			"λ": "l",
			"μ": "m",
			"ν": "n",
			"ξ": "ks",
			"ο": "o",
			"π": "p",
			"ρ": "r",
			"σ": "s",
			"τ": "t",
			"υ": "y",
			"φ": "f",
			"χ": "x",
			"ψ": "ps",
			"ω": "o",
			"ά": "a",
			"έ": "e",
			"ί": "i",
			"ό": "o",
			"ύ": "y",
			"ή": "i",
			"ώ": "o",
			"ς": "s",
			"ϊ": "i",
			"ΰ": "y",
			"ϋ": "y",
			"ΐ": "i",
			"Α": "A",
			"Β": "B",
			"Γ": "G",
			"Δ": "D",
			"Ε": "E",
			"Ζ": "Z",
			"Η": "I",
			"Θ": "TH",
			"Ι": "I",
			"Κ": "K",
			"Λ": "L",
			"Μ": "M",
			"Ν": "N",
			"Ξ": "KS",
			"Ο": "O",
			"Π": "P",
			"Ρ": "R",
			"Σ": "S",
			"Τ": "T",
			"Υ": "Y",
			"Φ": "F",
			"Χ": "X",
			"Ψ": "PS",
			"Ω": "O",
			"Ά": "A",
			"Έ": "E",
			"Ί": "I",
			"Ό": "O",
			"Ύ": "Y",
			"Ή": "I",
			"Ώ": "O",
			"Ϊ": "I",
			"Ϋ": "Y",
			"ā": "a",
			"ē": "e",
			"ģ": "g",
			"ī": "i",
			"ķ": "k",
			"ļ": "l",
			"ņ": "n",
			"ū": "u",
			"Ā": "A",
			"Ē": "E",
			"Ģ": "G",
			"Ī": "I",
			"Ķ": "k",
			"Ļ": "L",
			"Ņ": "N",
			"Ū": "U",
			"Ќ": "Kj",
			"ќ": "kj",
			"Љ": "Lj",
			"љ": "lj",
			"Њ": "Nj",
			"њ": "nj",
			"Тс": "Ts",
			"тс": "ts",
			"ą": "a",
			"ć": "c",
			"ę": "e",
			"ł": "l",
			"ń": "n",
			"ś": "s",
			"ź": "z",
			"ż": "z",
			"Ą": "A",
			"Ć": "C",
			"Ę": "E",
			"Ł": "L",
			"Ń": "N",
			"Ś": "S",
			"Ź": "Z",
			"Ż": "Z",
			"Є": "Ye",
			"І": "I",
			"Ї": "Yi",
			"Ґ": "G",
			"є": "ye",
			"і": "i",
			"ї": "yi",
			"ґ": "g",
			"ă": "a",
			"Ă": "A",
			"ș": "s",
			"Ș": "S",
			"ț": "t",
			"Ț": "T",
			"ţ": "t",
			"Ţ": "T",
			"а": "a",
			"б": "b",
			"в": "v",
			"г": "g",
			"д": "d",
			"е": "e",
			"ё": "yo",
			"ж": "zh",
			"з": "z",
			"и": "i",
			"й": "i",
			"к": "k",
			"л": "l",
			"м": "m",
			"н": "n",
			"о": "o",
			"п": "p",
			"р": "r",
			"с": "s",
			"т": "t",
			"у": "u",
			"ф": "f",
			"х": "kh",
			"ц": "c",
			"ч": "ch",
			"ш": "sh",
			"щ": "sh",
			"ъ": "",
			"ы": "y",
			"ь": "",
			"э": "e",
			"ю": "yu",
			"я": "ya",
			"А": "A",
			"Б": "B",
			"В": "V",
			"Г": "G",
			"Д": "D",
			"Е": "E",
			"Ё": "Yo",
			"Ж": "Zh",
			"З": "Z",
			"И": "I",
			"Й": "I",
			"К": "K",
			"Л": "L",
			"М": "M",
			"Н": "N",
			"О": "O",
			"П": "P",
			"Р": "R",
			"С": "S",
			"Т": "T",
			"У": "U",
			"Ф": "F",
			"Х": "Kh",
			"Ц": "C",
			"Ч": "Ch",
			"Ш": "Sh",
			"Щ": "Sh",
			"Ъ": "",
			"Ы": "Y",
			"Ь": "",
			"Э": "E",
			"Ю": "Yu",
			"Я": "Ya",
			"ђ": "dj",
			"ј": "j",
			"ћ": "c",
			"џ": "dz",
			"Ђ": "Dj",
			"Ј": "j",
			"Ћ": "C",
			"Џ": "Dz",
			"ľ": "l",
			"ĺ": "l",
			"ŕ": "r",
			"Ľ": "L",
			"Ĺ": "L",
			"Ŕ": "R",
			"ş": "s",
			"Ş": "S",
			"ı": "i",
			"İ": "I",
			"ğ": "g",
			"Ğ": "G",
			"ả": "a",
			"Ả": "A",
			"ẳ": "a",
			"Ẳ": "A",
			"ẩ": "a",
			"Ẩ": "A",
			"đ": "d",
			"Đ": "D",
			"ẹ": "e",
			"Ẹ": "E",
			"ẽ": "e",
			"Ẽ": "E",
			"ẻ": "e",
			"Ẻ": "E",
			"ế": "e",
			"Ế": "E",
			"ề": "e",
			"Ề": "E",
			"ệ": "e",
			"Ệ": "E",
			"ễ": "e",
			"Ễ": "E",
			"ể": "e",
			"Ể": "E",
			"ỏ": "o",
			"ọ": "o",
			"Ọ": "o",
			"ố": "o",
			"Ố": "O",
			"ồ": "o",
			"Ồ": "O",
			"ổ": "o",
			"Ổ": "O",
			"ộ": "o",
			"Ộ": "O",
			"ỗ": "o",
			"Ỗ": "O",
			"ơ": "o",
			"Ơ": "O",
			"ớ": "o",
			"Ớ": "O",
			"ờ": "o",
			"Ờ": "O",
			"ợ": "o",
			"Ợ": "O",
			"ỡ": "o",
			"Ỡ": "O",
			"Ở": "o",
			"ở": "o",
			"ị": "i",
			"Ị": "I",
			"ĩ": "i",
			"Ĩ": "I",
			"ỉ": "i",
			"Ỉ": "i",
			"ủ": "u",
			"Ủ": "U",
			"ụ": "u",
			"Ụ": "U",
			"ũ": "u",
			"Ũ": "U",
			"ư": "u",
			"Ư": "U",
			"ứ": "u",
			"Ứ": "U",
			"ừ": "u",
			"Ừ": "U",
			"ự": "u",
			"Ự": "U",
			"ữ": "u",
			"Ữ": "U",
			"ử": "u",
			"Ử": "ư",
			"ỷ": "y",
			"Ỷ": "y",
			"ỳ": "y",
			"Ỳ": "Y",
			"ỵ": "y",
			"Ỵ": "Y",
			"ỹ": "y",
			"Ỹ": "Y",
			"ạ": "a",
			"Ạ": "A",
			"ấ": "a",
			"Ấ": "A",
			"ầ": "a",
			"Ầ": "A",
			"ậ": "a",
			"Ậ": "A",
			"ẫ": "a",
			"Ẫ": "A",
			"ắ": "a",
			"Ắ": "A",
			"ằ": "a",
			"Ằ": "A",
			"ặ": "a",
			"Ặ": "A",
			"ẵ": "a",
			"Ẵ": "A",
			"⓪": "0",
			"①": "1",
			"②": "2",
			"③": "3",
			"④": "4",
			"⑤": "5",
			"⑥": "6",
			"⑦": "7",
			"⑧": "8",
			"⑨": "9",
			"⑩": "10",
			"⑪": "11",
			"⑫": "12",
			"⑬": "13",
			"⑭": "14",
			"⑮": "15",
			"⑯": "16",
			"⑰": "17",
			"⑱": "18",
			"⑲": "18",
			"⑳": "18",
			"⓵": "1",
			"⓶": "2",
			"⓷": "3",
			"⓸": "4",
			"⓹": "5",
			"⓺": "6",
			"⓻": "7",
			"⓼": "8",
			"⓽": "9",
			"⓾": "10",
			"⓿": "0",
			"⓫": "11",
			"⓬": "12",
			"⓭": "13",
			"⓮": "14",
			"⓯": "15",
			"⓰": "16",
			"⓱": "17",
			"⓲": "18",
			"⓳": "19",
			"⓴": "20",
			"Ⓐ": "A",
			"Ⓑ": "B",
			"Ⓒ": "C",
			"Ⓓ": "D",
			"Ⓔ": "E",
			"Ⓕ": "F",
			"Ⓖ": "G",
			"Ⓗ": "H",
			"Ⓘ": "I",
			"Ⓙ": "J",
			"Ⓚ": "K",
			"Ⓛ": "L",
			"Ⓜ": "M",
			"Ⓝ": "N",
			"Ⓞ": "O",
			"Ⓟ": "P",
			"Ⓠ": "Q",
			"Ⓡ": "R",
			"Ⓢ": "S",
			"Ⓣ": "T",
			"Ⓤ": "U",
			"Ⓥ": "V",
			"Ⓦ": "W",
			"Ⓧ": "X",
			"Ⓨ": "Y",
			"Ⓩ": "Z",
			"ⓐ": "a",
			"ⓑ": "b",
			"ⓒ": "c",
			"ⓓ": "d",
			"ⓔ": "e",
			"ⓕ": "f",
			"ⓖ": "g",
			"ⓗ": "h",
			"ⓘ": "i",
			"ⓙ": "j",
			"ⓚ": "k",
			"ⓛ": "l",
			"ⓜ": "m",
			"ⓝ": "n",
			"ⓞ": "o",
			"ⓟ": "p",
			"ⓠ": "q",
			"ⓡ": "r",
			"ⓢ": "s",
			"ⓣ": "t",
			"ⓤ": "u",
			"ⓦ": "v",
			"ⓥ": "w",
			"ⓧ": "x",
			"ⓨ": "y",
			"ⓩ": "z",
			"“": "\"",
			"”": "\"",
			"‘": "'",
			"’": "'",
			"∂": "d",
			"ƒ": "f",
			"™": "(TM)",
			"©": "(C)",
			"œ": "oe",
			"Œ": "OE",
			"®": "(R)",
			"†": "+",
			"℠": "(SM)",
			"…": "...",
			"˚": "o",
			"º": "o",
			"ª": "a",
			"•": "*",
			"၊": ",",
			"။": ".",
			"$": "USD",
			"€": "EUR",
			"₢": "BRN",
			"₣": "FRF",
			"£": "GBP",
			"₤": "ITL",
			"₦": "NGN",
			"₧": "ESP",
			"₩": "KRW",
			"₪": "ILS",
			"₫": "VND",
			"₭": "LAK",
			"₮": "MNT",
			"₯": "GRD",
			"₱": "ARS",
			"₲": "PYG",
			"₳": "ARA",
			"₴": "UAH",
			"₵": "GHS",
			"¢": "cent",
			"¥": "CNY",
			"元": "CNY",
			"円": "YEN",
			"﷼": "IRR",
			"₠": "EWE",
			"฿": "THB",
			"₨": "INR",
			"₹": "INR",
			"₰": "PF",
			"₺": "TRY",
			"؋": "AFN",
			"₼": "AZN",
			"лв": "BGN",
			"៛": "KHR",
			"₡": "CRC",
			"₸": "KZT",
			"ден": "MKD",
			"zł": "PLN",
			"₽": "RUB",
			"₾": "GEL"
		};
		var lookAheadCharArray = ["်", "ް"];
		var diatricMap = {
			"ာ": "a",
			"ါ": "a",
			"ေ": "e",
			"ဲ": "e",
			"ိ": "i",
			"ီ": "i",
			"ို": "o",
			"ု": "u",
			"ူ": "u",
			"ေါင်": "aung",
			"ော": "aw",
			"ော်": "aw",
			"ေါ": "aw",
			"ေါ်": "aw",
			"်": "်",
			"က်": "et",
			"ိုက်": "aik",
			"ောက်": "auk",
			"င်": "in",
			"ိုင်": "aing",
			"ောင်": "aung",
			"စ်": "it",
			"ည်": "i",
			"တ်": "at",
			"ိတ်": "eik",
			"ုတ်": "ok",
			"ွတ်": "ut",
			"ေတ်": "it",
			"ဒ်": "d",
			"ိုဒ်": "ok",
			"ုဒ်": "ait",
			"န်": "an",
			"ာန်": "an",
			"ိန်": "ein",
			"ုန်": "on",
			"ွန်": "un",
			"ပ်": "at",
			"ိပ်": "eik",
			"ုပ်": "ok",
			"ွပ်": "ut",
			"န်ုပ်": "nub",
			"မ်": "an",
			"ိမ်": "ein",
			"ုမ်": "on",
			"ွမ်": "un",
			"ယ်": "e",
			"ိုလ်": "ol",
			"ဉ်": "in",
			"ံ": "an",
			"ိံ": "ein",
			"ုံ": "on",
			"ައް": "ah",
			"ަށް": "ah"
		};
		var langCharMap = {
			"en": {},
			"az": {
				"ç": "c",
				"ə": "e",
				"ğ": "g",
				"ı": "i",
				"ö": "o",
				"ş": "s",
				"ü": "u",
				"Ç": "C",
				"Ə": "E",
				"Ğ": "G",
				"İ": "I",
				"Ö": "O",
				"Ş": "S",
				"Ü": "U"
			},
			"cs": {
				"č": "c",
				"ď": "d",
				"ě": "e",
				"ň": "n",
				"ř": "r",
				"š": "s",
				"ť": "t",
				"ů": "u",
				"ž": "z",
				"Č": "C",
				"Ď": "D",
				"Ě": "E",
				"Ň": "N",
				"Ř": "R",
				"Š": "S",
				"Ť": "T",
				"Ů": "U",
				"Ž": "Z"
			},
			"fi": {
				"ä": "a",
				"Ä": "A",
				"ö": "o",
				"Ö": "O"
			},
			"hu": {
				"ä": "a",
				"Ä": "A",
				"ö": "o",
				"Ö": "O",
				"ü": "u",
				"Ü": "U",
				"ű": "u",
				"Ű": "U"
			},
			"lt": {
				"ą": "a",
				"č": "c",
				"ę": "e",
				"ė": "e",
				"į": "i",
				"š": "s",
				"ų": "u",
				"ū": "u",
				"ž": "z",
				"Ą": "A",
				"Č": "C",
				"Ę": "E",
				"Ė": "E",
				"Į": "I",
				"Š": "S",
				"Ų": "U",
				"Ū": "U"
			},
			"lv": {
				"ā": "a",
				"č": "c",
				"ē": "e",
				"ģ": "g",
				"ī": "i",
				"ķ": "k",
				"ļ": "l",
				"ņ": "n",
				"š": "s",
				"ū": "u",
				"ž": "z",
				"Ā": "A",
				"Č": "C",
				"Ē": "E",
				"Ģ": "G",
				"Ī": "i",
				"Ķ": "k",
				"Ļ": "L",
				"Ņ": "N",
				"Š": "S",
				"Ū": "u",
				"Ž": "Z"
			},
			"pl": {
				"ą": "a",
				"ć": "c",
				"ę": "e",
				"ł": "l",
				"ń": "n",
				"ó": "o",
				"ś": "s",
				"ź": "z",
				"ż": "z",
				"Ą": "A",
				"Ć": "C",
				"Ę": "e",
				"Ł": "L",
				"Ń": "N",
				"Ó": "O",
				"Ś": "S",
				"Ź": "Z",
				"Ż": "Z"
			},
			"sv": {
				"ä": "a",
				"Ä": "A",
				"ö": "o",
				"Ö": "O"
			},
			"sk": {
				"ä": "a",
				"Ä": "A"
			},
			"sr": {
				"љ": "lj",
				"њ": "nj",
				"Љ": "Lj",
				"Њ": "Nj",
				"đ": "dj",
				"Đ": "Dj"
			},
			"tr": {
				"Ü": "U",
				"Ö": "O",
				"ü": "u",
				"ö": "o"
			}
		};
		var symbolMap = {
			"ar": {
				"∆": "delta",
				"∞": "la-nihaya",
				"♥": "hob",
				"&": "wa",
				"|": "aw",
				"<": "aqal-men",
				">": "akbar-men",
				"∑": "majmou",
				"¤": "omla"
			},
			"az": {},
			"ca": {
				"∆": "delta",
				"∞": "infinit",
				"♥": "amor",
				"&": "i",
				"|": "o",
				"<": "menys que",
				">": "mes que",
				"∑": "suma dels",
				"¤": "moneda"
			},
			"cs": {
				"∆": "delta",
				"∞": "nekonecno",
				"♥": "laska",
				"&": "a",
				"|": "nebo",
				"<": "mensi nez",
				">": "vetsi nez",
				"∑": "soucet",
				"¤": "mena"
			},
			"de": {
				"∆": "delta",
				"∞": "unendlich",
				"♥": "Liebe",
				"&": "und",
				"|": "oder",
				"<": "kleiner als",
				">": "groesser als",
				"∑": "Summe von",
				"¤": "Waehrung"
			},
			"dv": {
				"∆": "delta",
				"∞": "kolunulaa",
				"♥": "loabi",
				"&": "aai",
				"|": "noonee",
				"<": "ah vure kuda",
				">": "ah vure bodu",
				"∑": "jumula",
				"¤": "faisaa"
			},
			"en": {
				"∆": "delta",
				"∞": "infinity",
				"♥": "love",
				"&": "and",
				"|": "or",
				"<": "less than",
				">": "greater than",
				"∑": "sum",
				"¤": "currency"
			},
			"es": {
				"∆": "delta",
				"∞": "infinito",
				"♥": "amor",
				"&": "y",
				"|": "u",
				"<": "menos que",
				">": "mas que",
				"∑": "suma de los",
				"¤": "moneda"
			},
			"fa": {
				"∆": "delta",
				"∞": "bi-nahayat",
				"♥": "eshgh",
				"&": "va",
				"|": "ya",
				"<": "kamtar-az",
				">": "bishtar-az",
				"∑": "majmooe",
				"¤": "vahed"
			},
			"fi": {
				"∆": "delta",
				"∞": "aarettomyys",
				"♥": "rakkaus",
				"&": "ja",
				"|": "tai",
				"<": "pienempi kuin",
				">": "suurempi kuin",
				"∑": "summa",
				"¤": "valuutta"
			},
			"fr": {
				"∆": "delta",
				"∞": "infiniment",
				"♥": "Amour",
				"&": "et",
				"|": "ou",
				"<": "moins que",
				">": "superieure a",
				"∑": "somme des",
				"¤": "monnaie"
			},
			"ge": {
				"∆": "delta",
				"∞": "usasruloba",
				"♥": "siqvaruli",
				"&": "da",
				"|": "an",
				"<": "naklebi",
				">": "meti",
				"∑": "jami",
				"¤": "valuta"
			},
			"gr": {},
			"hu": {
				"∆": "delta",
				"∞": "vegtelen",
				"♥": "szerelem",
				"&": "es",
				"|": "vagy",
				"<": "kisebb mint",
				">": "nagyobb mint",
				"∑": "szumma",
				"¤": "penznem"
			},
			"it": {
				"∆": "delta",
				"∞": "infinito",
				"♥": "amore",
				"&": "e",
				"|": "o",
				"<": "minore di",
				">": "maggiore di",
				"∑": "somma",
				"¤": "moneta"
			},
			"lt": {
				"∆": "delta",
				"∞": "begalybe",
				"♥": "meile",
				"&": "ir",
				"|": "ar",
				"<": "maziau nei",
				">": "daugiau nei",
				"∑": "suma",
				"¤": "valiuta"
			},
			"lv": {
				"∆": "delta",
				"∞": "bezgaliba",
				"♥": "milestiba",
				"&": "un",
				"|": "vai",
				"<": "mazak neka",
				">": "lielaks neka",
				"∑": "summa",
				"¤": "valuta"
			},
			"my": {
				"∆": "kwahkhyaet",
				"∞": "asaonasme",
				"♥": "akhyait",
				"&": "nhin",
				"|": "tho",
				"<": "ngethaw",
				">": "kyithaw",
				"∑": "paungld",
				"¤": "ngwekye"
			},
			"mk": {},
			"nl": {
				"∆": "delta",
				"∞": "oneindig",
				"♥": "liefde",
				"&": "en",
				"|": "of",
				"<": "kleiner dan",
				">": "groter dan",
				"∑": "som",
				"¤": "valuta"
			},
			"pl": {
				"∆": "delta",
				"∞": "nieskonczonosc",
				"♥": "milosc",
				"&": "i",
				"|": "lub",
				"<": "mniejsze niz",
				">": "wieksze niz",
				"∑": "suma",
				"¤": "waluta"
			},
			"pt": {
				"∆": "delta",
				"∞": "infinito",
				"♥": "amor",
				"&": "e",
				"|": "ou",
				"<": "menor que",
				">": "maior que",
				"∑": "soma",
				"¤": "moeda"
			},
			"ro": {
				"∆": "delta",
				"∞": "infinit",
				"♥": "dragoste",
				"&": "si",
				"|": "sau",
				"<": "mai mic ca",
				">": "mai mare ca",
				"∑": "suma",
				"¤": "valuta"
			},
			"ru": {
				"∆": "delta",
				"∞": "beskonechno",
				"♥": "lubov",
				"&": "i",
				"|": "ili",
				"<": "menshe",
				">": "bolshe",
				"∑": "summa",
				"¤": "valjuta"
			},
			"sk": {
				"∆": "delta",
				"∞": "nekonecno",
				"♥": "laska",
				"&": "a",
				"|": "alebo",
				"<": "menej ako",
				">": "viac ako",
				"∑": "sucet",
				"¤": "mena"
			},
			"sr": {},
			"tr": {
				"∆": "delta",
				"∞": "sonsuzluk",
				"♥": "ask",
				"&": "ve",
				"|": "veya",
				"<": "kucuktur",
				">": "buyuktur",
				"∑": "toplam",
				"¤": "para birimi"
			},
			"uk": {
				"∆": "delta",
				"∞": "bezkinechnist",
				"♥": "lubov",
				"&": "i",
				"|": "abo",
				"<": "menshe",
				">": "bilshe",
				"∑": "suma",
				"¤": "valjuta"
			},
			"vn": {
				"∆": "delta",
				"∞": "vo cuc",
				"♥": "yeu",
				"&": "va",
				"|": "hoac",
				"<": "nho hon",
				">": "lon hon",
				"∑": "tong",
				"¤": "tien te"
			}
		};
		var uricChars = [
			";",
			"?",
			":",
			"@",
			"&",
			"=",
			"+",
			"$",
			",",
			"/"
		].join("");
		var uricNoSlashChars = [
			";",
			"?",
			":",
			"@",
			"&",
			"=",
			"+",
			"$",
			","
		].join("");
		var markChars = [
			".",
			"!",
			"~",
			"*",
			"'",
			"(",
			")"
		].join("");
		var getSlug = function getSlug2(input, opts) {
			var separator = "-";
			var result = "";
			var diatricString = "";
			var convertSymbols = true;
			var customReplacements = {};
			var maintainCase;
			var titleCase;
			var truncate;
			var uricFlag;
			var uricNoSlashFlag;
			var markFlag;
			var symbol;
			var langChar;
			var lucky;
			var i;
			var ch;
			var l;
			var lastCharWasSymbol;
			var lastCharWasDiatric;
			var allowedChars = "";
			if (typeof input !== "string") return "";
			if (typeof opts === "string") separator = opts;
			symbol = symbolMap.en;
			langChar = langCharMap.en;
			if (typeof opts === "object") {
				maintainCase = opts.maintainCase || false;
				customReplacements = opts.custom && typeof opts.custom === "object" ? opts.custom : customReplacements;
				truncate = +opts.truncate > 1 && opts.truncate || false;
				uricFlag = opts.uric || false;
				uricNoSlashFlag = opts.uricNoSlash || false;
				markFlag = opts.mark || false;
				convertSymbols = opts.symbols === false || opts.lang === false ? false : true;
				separator = opts.separator || separator;
				if (uricFlag) allowedChars += uricChars;
				if (uricNoSlashFlag) allowedChars += uricNoSlashChars;
				if (markFlag) allowedChars += markChars;
				symbol = opts.lang && symbolMap[opts.lang] && convertSymbols ? symbolMap[opts.lang] : convertSymbols ? symbolMap.en : {};
				langChar = opts.lang && langCharMap[opts.lang] ? langCharMap[opts.lang] : opts.lang === false || opts.lang === true ? {} : langCharMap.en;
				if (opts.titleCase && typeof opts.titleCase.length === "number" && Array.prototype.toString.call(opts.titleCase)) {
					opts.titleCase.forEach(function(v) {
						customReplacements[v + ""] = v + "";
					});
					titleCase = true;
				} else titleCase = !!opts.titleCase;
				if (opts.custom && typeof opts.custom.length === "number" && Array.prototype.toString.call(opts.custom)) opts.custom.forEach(function(v) {
					customReplacements[v + ""] = v + "";
				});
				Object.keys(customReplacements).forEach(function(v) {
					var r;
					if (v.length > 1) r = new RegExp("\\b" + escapeChars(v) + "\\b", "gi");
					else r = new RegExp(escapeChars(v), "gi");
					input = input.replace(r, customReplacements[v]);
				});
				for (ch in customReplacements) allowedChars += ch;
			}
			allowedChars += separator;
			allowedChars = escapeChars(allowedChars);
			input = input.replace(/(^\s+|\s+$)/g, "");
			lastCharWasSymbol = false;
			lastCharWasDiatric = false;
			for (i = 0, l = input.length; i < l; i++) {
				ch = input[i];
				if (isReplacedCustomChar(ch, customReplacements)) lastCharWasSymbol = false;
				else if (langChar[ch]) {
					ch = lastCharWasSymbol && langChar[ch].match(/[A-Za-z0-9]/) ? " " + langChar[ch] : langChar[ch];
					lastCharWasSymbol = false;
				} else if (ch in charMap) {
					if (i + 1 < l && lookAheadCharArray.indexOf(input[i + 1]) >= 0) {
						diatricString += ch;
						ch = "";
					} else if (lastCharWasDiatric === true) {
						ch = diatricMap[diatricString] + charMap[ch];
						diatricString = "";
					} else ch = lastCharWasSymbol && charMap[ch].match(/[A-Za-z0-9]/) ? " " + charMap[ch] : charMap[ch];
					lastCharWasSymbol = false;
					lastCharWasDiatric = false;
				} else if (ch in diatricMap) {
					diatricString += ch;
					ch = "";
					if (i === l - 1) ch = diatricMap[diatricString];
					lastCharWasDiatric = true;
				} else if (symbol[ch] && !(uricFlag && uricChars.indexOf(ch) !== -1) && !(uricNoSlashFlag && uricNoSlashChars.indexOf(ch) !== -1)) {
					ch = lastCharWasSymbol || result.substr(-1).match(/[A-Za-z0-9]/) ? separator + symbol[ch] : symbol[ch];
					ch += input[i + 1] !== void 0 && input[i + 1].match(/[A-Za-z0-9]/) ? separator : "";
					lastCharWasSymbol = true;
				} else {
					if (lastCharWasDiatric === true) {
						ch = diatricMap[diatricString] + ch;
						diatricString = "";
						lastCharWasDiatric = false;
					} else if (lastCharWasSymbol && (/[A-Za-z0-9]/.test(ch) || result.substr(-1).match(/A-Za-z0-9]/))) ch = " " + ch;
					lastCharWasSymbol = false;
				}
				result += ch.replace(new RegExp("[^\\w\\s" + allowedChars + "_-]", "g"), separator);
			}
			if (titleCase) result = result.replace(/(\w)(\S*)/g, function(_, i2, r) {
				var j = i2.toUpperCase() + (r !== null ? r : "");
				return Object.keys(customReplacements).indexOf(j.toLowerCase()) < 0 ? j : j.toLowerCase();
			});
			result = result.replace(/\s+/g, separator).replace(new RegExp("\\" + separator + "+", "g"), separator).replace(new RegExp("(^\\" + separator + "+|\\" + separator + "+$)", "g"), "");
			if (truncate && result.length > truncate) {
				lucky = result.charAt(truncate) === separator;
				result = result.slice(0, truncate);
				if (!lucky) result = result.slice(0, result.lastIndexOf(separator));
			}
			if (!maintainCase && !titleCase) result = result.toLowerCase();
			return result;
		};
		var createSlug = function createSlug2(opts) {
			return function getSlugWithConfig(input) {
				return getSlug(input, opts);
			};
		};
		var escapeChars = function escapeChars2(input) {
			return input.replace(/[-\\^$*+?.()|[\]{}\/]/g, "\\$&");
		};
		var isReplacedCustomChar = function(ch, customReplacements) {
			for (var c in customReplacements) if (customReplacements[c] === ch) return true;
		};
		if (typeof module !== "undefined" && module.exports) {
			module.exports = getSlug;
			module.exports.createSlug = createSlug;
		} else if (typeof define !== "undefined" && define.amd) define([], function() {
			return getSlug;
		});
		else try {
			if (root.getSlug || root.createSlug) throw "speakingurl: globals exists /(getSlug|createSlug)/";
			else {
				root.getSlug = getSlug;
				root.createSlug = createSlug;
			}
		} catch (e) {}
	})(exports);
} });
var require_speakingurl2 = __commonJS({ "../../node_modules/.pnpm/speakingurl@14.0.1/node_modules/speakingurl/index.js"(exports, module) {
	"use strict";
	init_esm_shims();
	module.exports = require_speakingurl();
} });
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
function getComponentTypeName(options) {
	var _a25;
	const name = options.name || options._componentTag || options.__VUE_DEVTOOLS_COMPONENT_GUSSED_NAME__ || options.__name;
	if (name === "index" && ((_a25 = options.__file) == null ? void 0 : _a25.endsWith("index.vue"))) return "";
	return name;
}
function getComponentFileName(options) {
	const file = options.__file;
	if (file) return classify(basename(file, ".vue"));
}
function saveComponentGussedName(instance, name) {
	instance.type.__VUE_DEVTOOLS_COMPONENT_GUSSED_NAME__ = name;
	return name;
}
function getAppRecord(instance) {
	if (instance.__VUE_DEVTOOLS_NEXT_APP_RECORD__) return instance.__VUE_DEVTOOLS_NEXT_APP_RECORD__;
	else if (instance.root) return instance.appContext.app.__VUE_DEVTOOLS_NEXT_APP_RECORD__;
}
function isFragment(instance) {
	var _a25, _b25;
	const subTreeType = (_a25 = instance.subTree) == null ? void 0 : _a25.type;
	const appRecord = getAppRecord(instance);
	if (appRecord) return ((_b25 = appRecord == null ? void 0 : appRecord.types) == null ? void 0 : _b25.Fragment) === subTreeType;
	return false;
}
function getInstanceName(instance) {
	var _a25, _b25, _c;
	const name = getComponentTypeName((instance == null ? void 0 : instance.type) || {});
	if (name) return name;
	if ((instance == null ? void 0 : instance.root) === instance) return "Root";
	for (const key in (_b25 = (_a25 = instance.parent) == null ? void 0 : _a25.type) == null ? void 0 : _b25.components) if (instance.parent.type.components[key] === (instance == null ? void 0 : instance.type)) return saveComponentGussedName(instance, key);
	for (const key in (_c = instance.appContext) == null ? void 0 : _c.components) if (instance.appContext.components[key] === (instance == null ? void 0 : instance.type)) return saveComponentGussedName(instance, key);
	const fileName = getComponentFileName((instance == null ? void 0 : instance.type) || {});
	if (fileName) return fileName;
	return "Anonymous Component";
}
function getUniqueComponentId(instance) {
	var _a25, _b25, _c;
	return `${(_c = (_b25 = (_a25 = instance == null ? void 0 : instance.appContext) == null ? void 0 : _a25.app) == null ? void 0 : _b25.__VUE_DEVTOOLS_NEXT_APP_RECORD_ID__) != null ? _c : 0}:${instance === (instance == null ? void 0 : instance.root) ? "root" : instance.uid}`;
}
function getComponentInstance(appRecord, instanceId) {
	instanceId = instanceId || `${appRecord.id}:root`;
	return appRecord.instanceMap.get(instanceId) || appRecord.instanceMap.get(":root");
}
function createRect() {
	const rect = {
		top: 0,
		bottom: 0,
		left: 0,
		right: 0,
		get width() {
			return rect.right - rect.left;
		},
		get height() {
			return rect.bottom - rect.top;
		}
	};
	return rect;
}
var range;
function getTextRect(node) {
	if (!range) range = document.createRange();
	range.selectNode(node);
	return range.getBoundingClientRect();
}
function getFragmentRect(vnode) {
	const rect = createRect();
	if (!vnode.children) return rect;
	for (let i = 0, l = vnode.children.length; i < l; i++) {
		const childVnode = vnode.children[i];
		let childRect;
		if (childVnode.component) childRect = getComponentBoundingRect(childVnode.component);
		else if (childVnode.el) {
			const el = childVnode.el;
			if (el.nodeType === 1 || el.getBoundingClientRect) childRect = el.getBoundingClientRect();
			else if (el.nodeType === 3 && el.data.trim()) childRect = getTextRect(el);
		}
		if (childRect) mergeRects(rect, childRect);
	}
	return rect;
}
function mergeRects(a, b) {
	if (!a.top || b.top < a.top) a.top = b.top;
	if (!a.bottom || b.bottom > a.bottom) a.bottom = b.bottom;
	if (!a.left || b.left < a.left) a.left = b.left;
	if (!a.right || b.right > a.right) a.right = b.right;
	return a;
}
var DEFAULT_RECT = {
	top: 0,
	left: 0,
	right: 0,
	bottom: 0,
	width: 0,
	height: 0
};
function getComponentBoundingRect(instance) {
	const el = instance.subTree.el;
	if (typeof window === "undefined") return DEFAULT_RECT;
	if (isFragment(instance)) return getFragmentRect(instance.subTree);
	else if ((el == null ? void 0 : el.nodeType) === 1) return el == null ? void 0 : el.getBoundingClientRect();
	else if (instance.subTree.component) return getComponentBoundingRect(instance.subTree.component);
	else return DEFAULT_RECT;
}
init_esm_shims();
function getRootElementsFromComponentInstance(instance) {
	if (isFragment(instance)) return getFragmentRootElements(instance.subTree);
	if (!instance.subTree) return [];
	return [instance.subTree.el];
}
function getFragmentRootElements(vnode) {
	if (!vnode.children) return [];
	const list = [];
	vnode.children.forEach((childVnode) => {
		if (childVnode.component) list.push(...getRootElementsFromComponentInstance(childVnode.component));
		else if (childVnode == null ? void 0 : childVnode.el) list.push(childVnode.el);
	});
	return list;
}
var CONTAINER_ELEMENT_ID = "__vue-devtools-component-inspector__";
var CARD_ELEMENT_ID = "__vue-devtools-component-inspector__card__";
var COMPONENT_NAME_ELEMENT_ID = "__vue-devtools-component-inspector__name__";
var INDICATOR_ELEMENT_ID = "__vue-devtools-component-inspector__indicator__";
var containerStyles = {
	display: "block",
	zIndex: 2147483640,
	position: "fixed",
	backgroundColor: "#42b88325",
	border: "1px solid #42b88350",
	borderRadius: "5px",
	transition: "all 0.1s ease-in",
	pointerEvents: "none"
};
var cardStyles = {
	fontFamily: "Arial, Helvetica, sans-serif",
	padding: "5px 8px",
	borderRadius: "4px",
	textAlign: "left",
	position: "absolute",
	left: 0,
	color: "#e9e9e9",
	fontSize: "14px",
	fontWeight: 600,
	lineHeight: "24px",
	backgroundColor: "#42b883",
	boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)"
};
var indicatorStyles = {
	display: "inline-block",
	fontWeight: 400,
	fontStyle: "normal",
	fontSize: "12px",
	opacity: .7
};
function getContainerElement() {
	return document.getElementById(CONTAINER_ELEMENT_ID);
}
function getCardElement() {
	return document.getElementById(CARD_ELEMENT_ID);
}
function getIndicatorElement() {
	return document.getElementById(INDICATOR_ELEMENT_ID);
}
function getNameElement() {
	return document.getElementById(COMPONENT_NAME_ELEMENT_ID);
}
function getStyles(bounds) {
	return {
		left: `${Math.round(bounds.left * 100) / 100}px`,
		top: `${Math.round(bounds.top * 100) / 100}px`,
		width: `${Math.round(bounds.width * 100) / 100}px`,
		height: `${Math.round(bounds.height * 100) / 100}px`
	};
}
function create(options) {
	var _a25;
	const containerEl = document.createElement("div");
	containerEl.id = (_a25 = options.elementId) != null ? _a25 : CONTAINER_ELEMENT_ID;
	Object.assign(containerEl.style, {
		...containerStyles,
		...getStyles(options.bounds),
		...options.style
	});
	const cardEl = document.createElement("span");
	cardEl.id = CARD_ELEMENT_ID;
	Object.assign(cardEl.style, {
		...cardStyles,
		top: options.bounds.top < 35 ? 0 : "-35px"
	});
	const nameEl = document.createElement("span");
	nameEl.id = COMPONENT_NAME_ELEMENT_ID;
	nameEl.innerHTML = `&lt;${options.name}&gt;&nbsp;&nbsp;`;
	const indicatorEl = document.createElement("i");
	indicatorEl.id = INDICATOR_ELEMENT_ID;
	indicatorEl.innerHTML = `${Math.round(options.bounds.width * 100) / 100} x ${Math.round(options.bounds.height * 100) / 100}`;
	Object.assign(indicatorEl.style, indicatorStyles);
	cardEl.appendChild(nameEl);
	cardEl.appendChild(indicatorEl);
	containerEl.appendChild(cardEl);
	document.body.appendChild(containerEl);
	return containerEl;
}
function update(options) {
	const containerEl = getContainerElement();
	const cardEl = getCardElement();
	const nameEl = getNameElement();
	const indicatorEl = getIndicatorElement();
	if (containerEl) {
		Object.assign(containerEl.style, {
			...containerStyles,
			...getStyles(options.bounds)
		});
		Object.assign(cardEl.style, { top: options.bounds.top < 35 ? 0 : "-35px" });
		nameEl.innerHTML = `&lt;${options.name}&gt;&nbsp;&nbsp;`;
		indicatorEl.innerHTML = `${Math.round(options.bounds.width * 100) / 100} x ${Math.round(options.bounds.height * 100) / 100}`;
	}
}
function highlight(instance) {
	const bounds = getComponentBoundingRect(instance);
	if (!bounds.width && !bounds.height) return;
	const name = getInstanceName(instance);
	getContainerElement() ? update({
		bounds,
		name
	}) : create({
		bounds,
		name
	});
}
function unhighlight() {
	const el = getContainerElement();
	if (el) el.style.display = "none";
}
var inspectInstance = null;
function inspectFn(e) {
	const target22 = e.target;
	if (target22) {
		const instance = target22.__vueParentComponent;
		if (instance) {
			inspectInstance = instance;
			if (instance.vnode.el) {
				const bounds = getComponentBoundingRect(instance);
				const name = getInstanceName(instance);
				getContainerElement() ? update({
					bounds,
					name
				}) : create({
					bounds,
					name
				});
			}
		}
	}
}
function selectComponentFn(e, cb) {
	e.preventDefault();
	e.stopPropagation();
	if (inspectInstance) cb(getUniqueComponentId(inspectInstance));
}
var inspectComponentHighLighterSelectFn = null;
function cancelInspectComponentHighLighter() {
	unhighlight();
	window.removeEventListener("mouseover", inspectFn);
	window.removeEventListener("click", inspectComponentHighLighterSelectFn, true);
	inspectComponentHighLighterSelectFn = null;
}
function inspectComponentHighLighter() {
	window.addEventListener("mouseover", inspectFn);
	return new Promise((resolve) => {
		function onSelect(e) {
			e.preventDefault();
			e.stopPropagation();
			selectComponentFn(e, (id) => {
				window.removeEventListener("click", onSelect, true);
				inspectComponentHighLighterSelectFn = null;
				window.removeEventListener("mouseover", inspectFn);
				const el = getContainerElement();
				if (el) el.style.display = "none";
				resolve(JSON.stringify({ id }));
			});
		}
		inspectComponentHighLighterSelectFn = onSelect;
		window.addEventListener("click", onSelect, true);
	});
}
function scrollToComponent(options) {
	const instance = getComponentInstance(activeAppRecord.value, options.id);
	if (instance) {
		const [el] = getRootElementsFromComponentInstance(instance);
		if (typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: "smooth" });
		else {
			const bounds = getComponentBoundingRect(instance);
			const scrollTarget = document.createElement("div");
			const styles = {
				...getStyles(bounds),
				position: "absolute"
			};
			Object.assign(scrollTarget.style, styles);
			document.body.appendChild(scrollTarget);
			scrollTarget.scrollIntoView({ behavior: "smooth" });
			setTimeout(() => {
				document.body.removeChild(scrollTarget);
			}, 2e3);
		}
		setTimeout(() => {
			const bounds = getComponentBoundingRect(instance);
			if (bounds.width || bounds.height) {
				const name = getInstanceName(instance);
				const el2 = getContainerElement();
				el2 ? update({
					...options,
					name,
					bounds
				}) : create({
					...options,
					name,
					bounds
				});
				setTimeout(() => {
					if (el2) el2.style.display = "none";
				}, 1500);
			}
		}, 1200);
	}
}
init_esm_shims();
var _a;
(_a = target).__VUE_DEVTOOLS_COMPONENT_INSPECTOR_ENABLED__ ?? (_a.__VUE_DEVTOOLS_COMPONENT_INSPECTOR_ENABLED__ = true);
function waitForInspectorInit(cb) {
	let total = 0;
	const timer = setInterval(() => {
		if (target.__VUE_INSPECTOR__) {
			clearInterval(timer);
			total += 30;
			cb();
		}
		if (total >= 5e3) clearInterval(timer);
	}, 30);
}
function setupInspector() {
	const inspector = target.__VUE_INSPECTOR__;
	const _openInEditor = inspector.openInEditor;
	inspector.openInEditor = async (...params) => {
		inspector.disable();
		_openInEditor(...params);
	};
}
function getComponentInspector() {
	return new Promise((resolve) => {
		function setup() {
			setupInspector();
			resolve(target.__VUE_INSPECTOR__);
		}
		if (!target.__VUE_INSPECTOR__) waitForInspectorInit(() => {
			setup();
		});
		else setup();
	});
}
init_esm_shims();
init_esm_shims();
function isReadonly(value) {
	return !!(value && value["__v_isReadonly"]);
}
function isReactive(value) {
	if (isReadonly(value)) return isReactive(value["__v_raw"]);
	return !!(value && value["__v_isReactive"]);
}
function isRef(r) {
	return !!(r && r.__v_isRef === true);
}
function toRaw(observed) {
	const raw = observed && observed["__v_raw"];
	return raw ? toRaw(raw) : observed;
}
var StateEditor = class {
	constructor() {
		this.refEditor = new RefStateEditor();
	}
	set(object, path, value, cb) {
		const sections = Array.isArray(path) ? path : path.split(".");
		while (sections.length > 1) {
			const section = sections.shift();
			if (object instanceof Map) object = object.get(section);
			else if (object instanceof Set) object = Array.from(object.values())[section];
			else object = object[section];
			if (this.refEditor.isRef(object)) object = this.refEditor.get(object);
		}
		const field = sections[0];
		const item = this.refEditor.get(object)[field];
		if (cb) cb(object, field, value);
		else if (this.refEditor.isRef(item)) this.refEditor.set(item, value);
		else object[field] = value;
	}
	get(object, path) {
		const sections = Array.isArray(path) ? path : path.split(".");
		for (let i = 0; i < sections.length; i++) {
			if (object instanceof Map) object = object.get(sections[i]);
			else object = object[sections[i]];
			if (this.refEditor.isRef(object)) object = this.refEditor.get(object);
			if (!object) return void 0;
		}
		return object;
	}
	has(object, path, parent = false) {
		if (typeof object === "undefined") return false;
		const sections = Array.isArray(path) ? path.slice() : path.split(".");
		const size = !parent ? 1 : 2;
		while (object && sections.length > size) {
			const section = sections.shift();
			object = object[section];
			if (this.refEditor.isRef(object)) object = this.refEditor.get(object);
		}
		return object != null && Object.prototype.hasOwnProperty.call(object, sections[0]);
	}
	createDefaultSetCallback(state) {
		return (object, field, value) => {
			if (state.remove || state.newKey) if (Array.isArray(object)) object.splice(field, 1);
			else if (toRaw(object) instanceof Map) object.delete(field);
			else if (toRaw(object) instanceof Set) object.delete(Array.from(object.values())[field]);
			else Reflect.deleteProperty(object, field);
			if (!state.remove) {
				const target22 = object[state.newKey || field];
				if (this.refEditor.isRef(target22)) this.refEditor.set(target22, value);
				else if (toRaw(object) instanceof Map) object.set(state.newKey || field, value);
				else if (toRaw(object) instanceof Set) object.add(value);
				else object[state.newKey || field] = value;
			}
		};
	}
};
var RefStateEditor = class {
	set(ref, value) {
		if (isRef(ref)) ref.value = value;
		else {
			if (ref instanceof Set && Array.isArray(value)) {
				ref.clear();
				value.forEach((v) => ref.add(v));
				return;
			}
			const currentKeys = Object.keys(value);
			if (ref instanceof Map) {
				const previousKeysSet2 = new Set(ref.keys());
				currentKeys.forEach((key) => {
					ref.set(key, Reflect.get(value, key));
					previousKeysSet2.delete(key);
				});
				previousKeysSet2.forEach((key) => ref.delete(key));
				return;
			}
			const previousKeysSet = new Set(Object.keys(ref));
			currentKeys.forEach((key) => {
				Reflect.set(ref, key, Reflect.get(value, key));
				previousKeysSet.delete(key);
			});
			previousKeysSet.forEach((key) => Reflect.deleteProperty(ref, key));
		}
	}
	get(ref) {
		return isRef(ref) ? ref.value : ref;
	}
	isRef(ref) {
		return isRef(ref) || isReactive(ref);
	}
};
new StateEditor();
init_esm_shims();
init_esm_shims();
init_esm_shims();
var TIMELINE_LAYERS_STATE_STORAGE_ID = "__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS_STATE__";
function getTimelineLayersStateFromStorage() {
	if (typeof window === "undefined" || !isBrowser || typeof localStorage === "undefined" || localStorage === null) return {
		recordingState: false,
		mouseEventEnabled: false,
		keyboardEventEnabled: false,
		componentEventEnabled: false,
		performanceEventEnabled: false,
		selected: ""
	};
	const state = typeof localStorage.getItem !== "undefined" ? localStorage.getItem(TIMELINE_LAYERS_STATE_STORAGE_ID) : null;
	return state ? JSON.parse(state) : {
		recordingState: false,
		mouseEventEnabled: false,
		keyboardEventEnabled: false,
		componentEventEnabled: false,
		performanceEventEnabled: false,
		selected: ""
	};
}
init_esm_shims();
init_esm_shims();
init_esm_shims();
var _a2;
(_a2 = target).__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS ?? (_a2.__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS = []);
var devtoolsTimelineLayers = new Proxy(target.__VUE_DEVTOOLS_KIT_TIMELINE_LAYERS, { get(target22, prop, receiver) {
	return Reflect.get(target22, prop, receiver);
} });
function addTimelineLayer(options, descriptor) {
	devtoolsState.timelineLayersState[descriptor.id] = false;
	devtoolsTimelineLayers.push({
		...options,
		descriptorId: descriptor.id,
		appRecord: getAppRecord(descriptor.app)
	});
}
var _a3;
(_a3 = target).__VUE_DEVTOOLS_KIT_INSPECTOR__ ?? (_a3.__VUE_DEVTOOLS_KIT_INSPECTOR__ = []);
var devtoolsInspector = new Proxy(target.__VUE_DEVTOOLS_KIT_INSPECTOR__, { get(target22, prop, receiver) {
	return Reflect.get(target22, prop, receiver);
} });
var callInspectorUpdatedHook = debounce(() => {
	devtoolsContext.hooks.callHook("sendInspectorToClient", getActiveInspectors());
});
function addInspector(inspector, descriptor) {
	var _a25, _b25;
	devtoolsInspector.push({
		options: inspector,
		descriptor,
		treeFilterPlaceholder: (_a25 = inspector.treeFilterPlaceholder) != null ? _a25 : "Search tree...",
		stateFilterPlaceholder: (_b25 = inspector.stateFilterPlaceholder) != null ? _b25 : "Search state...",
		treeFilter: "",
		selectedNodeId: "",
		appRecord: getAppRecord(descriptor.app)
	});
	callInspectorUpdatedHook();
}
function getActiveInspectors() {
	return devtoolsInspector.filter((inspector) => inspector.descriptor.app === activeAppRecord.value.app).filter((inspector) => inspector.descriptor.id !== "components").map((inspector) => {
		var _a25;
		const descriptor = inspector.descriptor;
		const options = inspector.options;
		return {
			id: options.id,
			label: options.label,
			logo: descriptor.logo,
			icon: `custom-ic-baseline-${(_a25 = options == null ? void 0 : options.icon) == null ? void 0 : _a25.replace(/_/g, "-")}`,
			packageName: descriptor.packageName,
			homepage: descriptor.homepage,
			pluginId: descriptor.id
		};
	});
}
function getInspector(id, app) {
	return devtoolsInspector.find((inspector) => inspector.options.id === id && (app ? inspector.descriptor.app === app : true));
}
function createDevToolsCtxHooks() {
	const hooks2 = createHooks();
	hooks2.hook("addInspector", ({ inspector, plugin }) => {
		addInspector(inspector, plugin.descriptor);
	});
	const debounceSendInspectorTree = debounce(async ({ inspectorId, plugin }) => {
		var _a25;
		if (!inspectorId || !((_a25 = plugin == null ? void 0 : plugin.descriptor) == null ? void 0 : _a25.app) || devtoolsState.highPerfModeEnabled) return;
		const inspector = getInspector(inspectorId, plugin.descriptor.app);
		const _payload = {
			app: plugin.descriptor.app,
			inspectorId,
			filter: (inspector == null ? void 0 : inspector.treeFilter) || "",
			rootNodes: []
		};
		await new Promise((resolve) => {
			hooks2.callHookWith(async (callbacks) => {
				await Promise.all(callbacks.map((cb) => cb(_payload)));
				resolve();
			}, "getInspectorTree");
		});
		hooks2.callHookWith(async (callbacks) => {
			await Promise.all(callbacks.map((cb) => cb({
				inspectorId,
				rootNodes: _payload.rootNodes
			})));
		}, "sendInspectorTreeToClient");
	}, 120);
	hooks2.hook("sendInspectorTree", debounceSendInspectorTree);
	const debounceSendInspectorState = debounce(async ({ inspectorId, plugin }) => {
		var _a25;
		if (!inspectorId || !((_a25 = plugin == null ? void 0 : plugin.descriptor) == null ? void 0 : _a25.app) || devtoolsState.highPerfModeEnabled) return;
		const inspector = getInspector(inspectorId, plugin.descriptor.app);
		const _payload = {
			app: plugin.descriptor.app,
			inspectorId,
			nodeId: (inspector == null ? void 0 : inspector.selectedNodeId) || "",
			state: null
		};
		const ctx = { currentTab: `custom-inspector:${inspectorId}` };
		if (_payload.nodeId) await new Promise((resolve) => {
			hooks2.callHookWith(async (callbacks) => {
				await Promise.all(callbacks.map((cb) => cb(_payload, ctx)));
				resolve();
			}, "getInspectorState");
		});
		hooks2.callHookWith(async (callbacks) => {
			await Promise.all(callbacks.map((cb) => cb({
				inspectorId,
				nodeId: _payload.nodeId,
				state: _payload.state
			})));
		}, "sendInspectorStateToClient");
	}, 120);
	hooks2.hook("sendInspectorState", debounceSendInspectorState);
	hooks2.hook("customInspectorSelectNode", ({ inspectorId, nodeId, plugin }) => {
		const inspector = getInspector(inspectorId, plugin.descriptor.app);
		if (!inspector) return;
		inspector.selectedNodeId = nodeId;
	});
	hooks2.hook("timelineLayerAdded", ({ options, plugin }) => {
		addTimelineLayer(options, plugin.descriptor);
	});
	hooks2.hook("timelineEventAdded", ({ options, plugin }) => {
		var _a25;
		if (devtoolsState.highPerfModeEnabled || !((_a25 = devtoolsState.timelineLayersState) == null ? void 0 : _a25[plugin.descriptor.id]) && ![
			"performance",
			"component-event",
			"keyboard",
			"mouse"
		].includes(options.layerId)) return;
		hooks2.callHookWith(async (callbacks) => {
			await Promise.all(callbacks.map((cb) => cb(options)));
		}, "sendTimelineEventToClient");
	});
	hooks2.hook("getComponentInstances", async ({ app }) => {
		const appRecord = app.__VUE_DEVTOOLS_NEXT_APP_RECORD__;
		if (!appRecord) return null;
		const appId = appRecord.id.toString();
		return [...appRecord.instanceMap].filter(([key]) => key.split(":")[0] === appId).map(([, instance]) => instance);
	});
	hooks2.hook("getComponentBounds", async ({ instance }) => {
		return getComponentBoundingRect(instance);
	});
	hooks2.hook("getComponentName", ({ instance }) => {
		return getInstanceName(instance);
	});
	hooks2.hook("componentHighlight", ({ uid }) => {
		const instance = activeAppRecord.value.instanceMap.get(uid);
		if (instance) highlight(instance);
	});
	hooks2.hook("componentUnhighlight", () => {
		unhighlight();
	});
	return hooks2;
}
var _a4;
(_a4 = target).__VUE_DEVTOOLS_KIT_APP_RECORDS__ ?? (_a4.__VUE_DEVTOOLS_KIT_APP_RECORDS__ = []);
var _a5;
(_a5 = target).__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__ ?? (_a5.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__ = {});
var _a6;
(_a6 = target).__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__ ?? (_a6.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__ = "");
var _a7;
(_a7 = target).__VUE_DEVTOOLS_KIT_CUSTOM_TABS__ ?? (_a7.__VUE_DEVTOOLS_KIT_CUSTOM_TABS__ = []);
var _a8;
(_a8 = target).__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__ ?? (_a8.__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__ = []);
var STATE_KEY = "__VUE_DEVTOOLS_KIT_GLOBAL_STATE__";
function initStateFactory() {
	return {
		connected: false,
		clientConnected: false,
		vitePluginDetected: true,
		appRecords: [],
		activeAppRecordId: "",
		tabs: [],
		commands: [],
		highPerfModeEnabled: true,
		devtoolsClientDetected: {},
		perfUniqueGroupId: 0,
		timelineLayersState: getTimelineLayersStateFromStorage()
	};
}
var _a9;
(_a9 = target)[STATE_KEY] ?? (_a9[STATE_KEY] = initStateFactory());
var callStateUpdatedHook = debounce((state) => {
	devtoolsContext.hooks.callHook("devtoolsStateUpdated", { state });
});
debounce((state, oldState) => {
	devtoolsContext.hooks.callHook("devtoolsConnectedUpdated", {
		state,
		oldState
	});
});
var devtoolsAppRecords = new Proxy(target.__VUE_DEVTOOLS_KIT_APP_RECORDS__, { get(_target, prop, receiver) {
	if (prop === "value") return target.__VUE_DEVTOOLS_KIT_APP_RECORDS__;
	return target.__VUE_DEVTOOLS_KIT_APP_RECORDS__[prop];
} });
var activeAppRecord = new Proxy(target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__, { get(_target, prop, receiver) {
	if (prop === "value") return target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__;
	else if (prop === "id") return target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__;
	return target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__[prop];
} });
function updateAllStates() {
	callStateUpdatedHook({
		...target[STATE_KEY],
		appRecords: devtoolsAppRecords.value,
		activeAppRecordId: activeAppRecord.id,
		tabs: target.__VUE_DEVTOOLS_KIT_CUSTOM_TABS__,
		commands: target.__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__
	});
}
function setActiveAppRecord(app) {
	target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD__ = app;
	updateAllStates();
}
function setActiveAppRecordId(id) {
	target.__VUE_DEVTOOLS_KIT_ACTIVE_APP_RECORD_ID__ = id;
	updateAllStates();
}
var devtoolsState = new Proxy(target[STATE_KEY], {
	get(target22, property) {
		if (property === "appRecords") return devtoolsAppRecords;
		else if (property === "activeAppRecordId") return activeAppRecord.id;
		else if (property === "tabs") return target.__VUE_DEVTOOLS_KIT_CUSTOM_TABS__;
		else if (property === "commands") return target.__VUE_DEVTOOLS_KIT_CUSTOM_COMMANDS__;
		return target[STATE_KEY][property];
	},
	deleteProperty(target22, property) {
		delete target22[property];
		return true;
	},
	set(target22, property, value) {
		({ ...target[STATE_KEY] });
		target22[property] = value;
		target[STATE_KEY][property] = value;
		return true;
	}
});
function openInEditor(options = {}) {
	var _a25, _b25, _c;
	const { file, host, baseUrl = window.location.origin, line = 0, column = 0 } = options;
	if (file) {
		if (host === "chrome-extension") {
			const fileName = file.replace(/\\/g, "\\\\");
			const _baseUrl = (_b25 = (_a25 = window.VUE_DEVTOOLS_CONFIG) == null ? void 0 : _a25.openInEditorHost) != null ? _b25 : "/";
			fetch(`${_baseUrl}__open-in-editor?file=${encodeURI(file)}`).then((response) => {
				if (!response.ok) {
					const msg = `Opening component ${fileName} failed`;
					console.log(`%c${msg}`, "color:red");
				}
			});
		} else if (devtoolsState.vitePluginDetected) {
			const _baseUrl = (_c = target.__VUE_DEVTOOLS_OPEN_IN_EDITOR_BASE_URL__) != null ? _c : baseUrl;
			target.__VUE_INSPECTOR__.openInEditor(_baseUrl, file, line, column);
		}
	}
}
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
var _a10;
(_a10 = target).__VUE_DEVTOOLS_KIT_PLUGIN_BUFFER__ ?? (_a10.__VUE_DEVTOOLS_KIT_PLUGIN_BUFFER__ = []);
var devtoolsPluginBuffer = new Proxy(target.__VUE_DEVTOOLS_KIT_PLUGIN_BUFFER__, { get(target22, prop, receiver) {
	return Reflect.get(target22, prop, receiver);
} });
function _getSettings(settings) {
	const _settings = {};
	Object.keys(settings).forEach((key) => {
		_settings[key] = settings[key].defaultValue;
	});
	return _settings;
}
function getPluginLocalKey(pluginId) {
	return `__VUE_DEVTOOLS_NEXT_PLUGIN_SETTINGS__${pluginId}__`;
}
function getPluginSettingsOptions(pluginId) {
	var _a25, _b25, _c;
	const item = (_b25 = (_a25 = devtoolsPluginBuffer.find((item2) => {
		var _a26;
		return item2[0].id === pluginId && !!((_a26 = item2[0]) == null ? void 0 : _a26.settings);
	})) == null ? void 0 : _a25[0]) != null ? _b25 : null;
	return (_c = item == null ? void 0 : item.settings) != null ? _c : null;
}
function getPluginSettings(pluginId, fallbackValue) {
	var _a25, _b25, _c;
	const localKey = getPluginLocalKey(pluginId);
	if (localKey) {
		const localSettings = localStorage.getItem(localKey);
		if (localSettings) return JSON.parse(localSettings);
	}
	if (pluginId) {
		const item = (_b25 = (_a25 = devtoolsPluginBuffer.find((item2) => item2[0].id === pluginId)) == null ? void 0 : _a25[0]) != null ? _b25 : null;
		return _getSettings((_c = item == null ? void 0 : item.settings) != null ? _c : {});
	}
	return _getSettings(fallbackValue);
}
function initPluginSettings(pluginId, settings) {
	const localKey = getPluginLocalKey(pluginId);
	if (!localStorage.getItem(localKey)) localStorage.setItem(localKey, JSON.stringify(_getSettings(settings)));
}
function setPluginSettings(pluginId, key, value) {
	const localKey = getPluginLocalKey(pluginId);
	const localSettings = localStorage.getItem(localKey);
	const parsedLocalSettings = JSON.parse(localSettings || "{}");
	const updated = {
		...parsedLocalSettings,
		[key]: value
	};
	localStorage.setItem(localKey, JSON.stringify(updated));
	devtoolsContext.hooks.callHookWith((callbacks) => {
		callbacks.forEach((cb) => cb({
			pluginId,
			key,
			oldValue: parsedLocalSettings[key],
			newValue: value,
			settings: updated
		}));
	}, "setPluginSettings");
}
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
var _a11, _b11;
var devtoolsHooks = (_b11 = (_a11 = target).__VUE_DEVTOOLS_HOOK) != null ? _b11 : _a11.__VUE_DEVTOOLS_HOOK = createHooks();
var hook = {
	on: {
		vueAppInit(fn) {
			devtoolsHooks.hook("app:init", fn);
		},
		vueAppUnmount(fn) {
			devtoolsHooks.hook("app:unmount", fn);
		},
		vueAppConnected(fn) {
			devtoolsHooks.hook("app:connected", fn);
		},
		componentAdded(fn) {
			return devtoolsHooks.hook("component:added", fn);
		},
		componentEmit(fn) {
			return devtoolsHooks.hook("component:emit", fn);
		},
		componentUpdated(fn) {
			return devtoolsHooks.hook("component:updated", fn);
		},
		componentRemoved(fn) {
			return devtoolsHooks.hook("component:removed", fn);
		},
		setupDevtoolsPlugin(fn) {
			devtoolsHooks.hook("devtools-plugin:setup", fn);
		},
		perfStart(fn) {
			return devtoolsHooks.hook("perf:start", fn);
		},
		perfEnd(fn) {
			return devtoolsHooks.hook("perf:end", fn);
		}
	},
	setupDevToolsPlugin(pluginDescriptor, setupFn) {
		return devtoolsHooks.callHook("devtools-plugin:setup", pluginDescriptor, setupFn);
	}
};
var DevToolsV6PluginAPI = class {
	constructor({ plugin, ctx }) {
		this.hooks = ctx.hooks;
		this.plugin = plugin;
	}
	get on() {
		return {
			visitComponentTree: (handler) => {
				this.hooks.hook("visitComponentTree", handler);
			},
			inspectComponent: (handler) => {
				this.hooks.hook("inspectComponent", handler);
			},
			editComponentState: (handler) => {
				this.hooks.hook("editComponentState", handler);
			},
			getInspectorTree: (handler) => {
				this.hooks.hook("getInspectorTree", handler);
			},
			getInspectorState: (handler) => {
				this.hooks.hook("getInspectorState", handler);
			},
			editInspectorState: (handler) => {
				this.hooks.hook("editInspectorState", handler);
			},
			inspectTimelineEvent: (handler) => {
				this.hooks.hook("inspectTimelineEvent", handler);
			},
			timelineCleared: (handler) => {
				this.hooks.hook("timelineCleared", handler);
			},
			setPluginSettings: (handler) => {
				this.hooks.hook("setPluginSettings", handler);
			}
		};
	}
	notifyComponentUpdate(instance) {
		var _a25;
		if (devtoolsState.highPerfModeEnabled) return;
		const inspector = getActiveInspectors().find((i) => i.packageName === this.plugin.descriptor.packageName);
		if (inspector == null ? void 0 : inspector.id) {
			if (instance) {
				const args = [
					instance.appContext.app,
					instance.uid,
					(_a25 = instance.parent) == null ? void 0 : _a25.uid,
					instance
				];
				devtoolsHooks.callHook("component:updated", ...args);
			} else devtoolsHooks.callHook("component:updated");
			this.hooks.callHook("sendInspectorState", {
				inspectorId: inspector.id,
				plugin: this.plugin
			});
		}
	}
	addInspector(options) {
		this.hooks.callHook("addInspector", {
			inspector: options,
			plugin: this.plugin
		});
		if (this.plugin.descriptor.settings) initPluginSettings(options.id, this.plugin.descriptor.settings);
	}
	sendInspectorTree(inspectorId) {
		if (devtoolsState.highPerfModeEnabled) return;
		this.hooks.callHook("sendInspectorTree", {
			inspectorId,
			plugin: this.plugin
		});
	}
	sendInspectorState(inspectorId) {
		if (devtoolsState.highPerfModeEnabled) return;
		this.hooks.callHook("sendInspectorState", {
			inspectorId,
			plugin: this.plugin
		});
	}
	selectInspectorNode(inspectorId, nodeId) {
		this.hooks.callHook("customInspectorSelectNode", {
			inspectorId,
			nodeId,
			plugin: this.plugin
		});
	}
	visitComponentTree(payload) {
		return this.hooks.callHook("visitComponentTree", payload);
	}
	now() {
		if (devtoolsState.highPerfModeEnabled) return 0;
		return Date.now();
	}
	addTimelineLayer(options) {
		this.hooks.callHook("timelineLayerAdded", {
			options,
			plugin: this.plugin
		});
	}
	addTimelineEvent(options) {
		if (devtoolsState.highPerfModeEnabled) return;
		this.hooks.callHook("timelineEventAdded", {
			options,
			plugin: this.plugin
		});
	}
	getSettings(pluginId) {
		return getPluginSettings(pluginId != null ? pluginId : this.plugin.descriptor.id, this.plugin.descriptor.settings);
	}
	getComponentInstances(app) {
		return this.hooks.callHook("getComponentInstances", { app });
	}
	getComponentBounds(instance) {
		return this.hooks.callHook("getComponentBounds", { instance });
	}
	getComponentName(instance) {
		return this.hooks.callHook("getComponentName", { instance });
	}
	highlightElement(instance) {
		const uid = instance.__VUE_DEVTOOLS_NEXT_UID__;
		return this.hooks.callHook("componentHighlight", { uid });
	}
	unhighlightElement() {
		return this.hooks.callHook("componentUnhighlight");
	}
};
var DevToolsPluginAPI = DevToolsV6PluginAPI;
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
var UNDEFINED = "__vue_devtool_undefined__";
var INFINITY = "__vue_devtool_infinity__";
var NEGATIVE_INFINITY = "__vue_devtool_negative_infinity__";
var NAN = "__vue_devtool_nan__";
init_esm_shims();
init_esm_shims();
Object.entries({
	[UNDEFINED]: "undefined",
	[NAN]: "NaN",
	[INFINITY]: "Infinity",
	[NEGATIVE_INFINITY]: "-Infinity"
}).reduce((acc, [key, value]) => {
	acc[value] = key;
	return acc;
}, {});
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
var _a12;
(_a12 = target).__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__ ?? (_a12.__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__ = /* @__PURE__ */ new Set());
function setupDevToolsPlugin(pluginDescriptor, setupFn) {
	return hook.setupDevToolsPlugin(pluginDescriptor, setupFn);
}
function callDevToolsPluginSetupFn(plugin, app) {
	const [pluginDescriptor, setupFn] = plugin;
	if (pluginDescriptor.app !== app) return;
	const api = new DevToolsPluginAPI({
		plugin: {
			setupFn,
			descriptor: pluginDescriptor
		},
		ctx: devtoolsContext
	});
	if (pluginDescriptor.packageName === "vuex") api.on.editInspectorState((payload) => {
		api.sendInspectorState(payload.inspectorId);
	});
	setupFn(api);
}
function registerDevToolsPlugin(app, options) {
	if (target.__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__.has(app)) return;
	if (devtoolsState.highPerfModeEnabled && !(options == null ? void 0 : options.inspectingComponent)) return;
	target.__VUE_DEVTOOLS_KIT__REGISTERED_PLUGIN_APPS__.add(app);
	devtoolsPluginBuffer.forEach((plugin) => {
		callDevToolsPluginSetupFn(plugin, app);
	});
}
init_esm_shims();
init_esm_shims();
var ROUTER_KEY = "__VUE_DEVTOOLS_ROUTER__";
var ROUTER_INFO_KEY = "__VUE_DEVTOOLS_ROUTER_INFO__", _a13;
(_a13 = target)["__VUE_DEVTOOLS_ROUTER_INFO__"] ?? (_a13["__VUE_DEVTOOLS_ROUTER_INFO__"] = {
	currentRoute: null,
	routes: []
});
var _a14;
(_a14 = target)["__VUE_DEVTOOLS_ROUTER__"] ?? (_a14["__VUE_DEVTOOLS_ROUTER__"] = {});
new Proxy(target[ROUTER_INFO_KEY], { get(target22, property) {
	return target[ROUTER_INFO_KEY][property];
} });
new Proxy(target[ROUTER_KEY], { get(target22, property) {
	if (property === "value") return target[ROUTER_KEY];
} });
function getRoutes(router) {
	const routesMap = /* @__PURE__ */ new Map();
	return ((router == null ? void 0 : router.getRoutes()) || []).filter((i) => !routesMap.has(i.path) && routesMap.set(i.path, 1));
}
function filterRoutes(routes) {
	return routes.map((item) => {
		let { path, name, children, meta } = item;
		if (children == null ? void 0 : children.length) children = filterRoutes(children);
		return {
			path,
			name,
			children,
			meta
		};
	});
}
function filterCurrentRoute(route) {
	if (route) {
		const { fullPath, hash, href, path, name, matched, params, query } = route;
		return {
			fullPath,
			hash,
			href,
			path,
			name,
			params,
			query,
			matched: filterRoutes(matched)
		};
	}
	return route;
}
function normalizeRouterInfo(appRecord, activeAppRecord2) {
	function init() {
		var _a25;
		const router = (_a25 = appRecord.app) == null ? void 0 : _a25.config.globalProperties.$router;
		const currentRoute = filterCurrentRoute(router == null ? void 0 : router.currentRoute.value);
		const routes = filterRoutes(getRoutes(router));
		const c = console.warn;
		console.warn = () => {};
		target[ROUTER_INFO_KEY] = {
			currentRoute: currentRoute ? deepClone(currentRoute) : {},
			routes: deepClone(routes)
		};
		target[ROUTER_KEY] = router;
		console.warn = c;
	}
	init();
	hook.on.componentUpdated(debounce(() => {
		var _a25;
		if (((_a25 = activeAppRecord2.value) == null ? void 0 : _a25.app) !== appRecord.app) return;
		init();
		if (devtoolsState.highPerfModeEnabled) return;
		devtoolsContext.hooks.callHook("routerInfoUpdated", { state: target[ROUTER_INFO_KEY] });
	}, 200));
}
function createDevToolsApi(hooks2) {
	return {
		async getInspectorTree(payload) {
			const _payload = {
				...payload,
				app: activeAppRecord.value.app,
				rootNodes: []
			};
			await new Promise((resolve) => {
				hooks2.callHookWith(async (callbacks) => {
					await Promise.all(callbacks.map((cb) => cb(_payload)));
					resolve();
				}, "getInspectorTree");
			});
			return _payload.rootNodes;
		},
		async getInspectorState(payload) {
			const _payload = {
				...payload,
				app: activeAppRecord.value.app,
				state: null
			};
			const ctx = { currentTab: `custom-inspector:${payload.inspectorId}` };
			await new Promise((resolve) => {
				hooks2.callHookWith(async (callbacks) => {
					await Promise.all(callbacks.map((cb) => cb(_payload, ctx)));
					resolve();
				}, "getInspectorState");
			});
			return _payload.state;
		},
		editInspectorState(payload) {
			const stateEditor2 = new StateEditor();
			const _payload = {
				...payload,
				app: activeAppRecord.value.app,
				set: (obj, path = payload.path, value = payload.state.value, cb) => {
					stateEditor2.set(obj, path, value, cb || stateEditor2.createDefaultSetCallback(payload.state));
				}
			};
			hooks2.callHookWith((callbacks) => {
				callbacks.forEach((cb) => cb(_payload));
			}, "editInspectorState");
		},
		sendInspectorState(inspectorId) {
			const inspector = getInspector(inspectorId);
			hooks2.callHook("sendInspectorState", {
				inspectorId,
				plugin: {
					descriptor: inspector.descriptor,
					setupFn: () => ({})
				}
			});
		},
		inspectComponentInspector() {
			return inspectComponentHighLighter();
		},
		cancelInspectComponentInspector() {
			return cancelInspectComponentHighLighter();
		},
		getComponentRenderCode(id) {
			const instance = getComponentInstance(activeAppRecord.value, id);
			if (instance) return !(typeof (instance == null ? void 0 : instance.type) === "function") ? instance.render.toString() : instance.type.toString();
		},
		scrollToComponent(id) {
			return scrollToComponent({ id });
		},
		openInEditor,
		getVueInspector: getComponentInspector,
		toggleApp(id, options) {
			const appRecord = devtoolsAppRecords.value.find((record) => record.id === id);
			if (appRecord) {
				setActiveAppRecordId(id);
				setActiveAppRecord(appRecord);
				normalizeRouterInfo(appRecord, activeAppRecord);
				callInspectorUpdatedHook();
				registerDevToolsPlugin(appRecord.app, options);
			}
		},
		inspectDOM(instanceId) {
			const instance = getComponentInstance(activeAppRecord.value, instanceId);
			if (instance) {
				const [el] = getRootElementsFromComponentInstance(instance);
				if (el) target.__VUE_DEVTOOLS_INSPECT_DOM_TARGET__ = el;
			}
		},
		updatePluginSettings(pluginId, key, value) {
			setPluginSettings(pluginId, key, value);
		},
		getPluginSettings(pluginId) {
			return {
				options: getPluginSettingsOptions(pluginId),
				values: getPluginSettings(pluginId)
			};
		}
	};
}
init_esm_shims();
var _a15;
(_a15 = target).__VUE_DEVTOOLS_ENV__ ?? (_a15.__VUE_DEVTOOLS_ENV__ = { vitePluginDetected: false });
var hooks = createDevToolsCtxHooks(), _a16;
(_a16 = target).__VUE_DEVTOOLS_KIT_CONTEXT__ ?? (_a16.__VUE_DEVTOOLS_KIT_CONTEXT__ = {
	hooks,
	get state() {
		return {
			...devtoolsState,
			activeAppRecordId: activeAppRecord.id,
			activeAppRecord: activeAppRecord.value,
			appRecords: devtoolsAppRecords.value
		};
	},
	api: createDevToolsApi(hooks)
});
var devtoolsContext = target.__VUE_DEVTOOLS_KIT_CONTEXT__;
init_esm_shims();
__toESM(require_speakingurl2(), 1);
var _a17;
(_a17 = target).__VUE_DEVTOOLS_NEXT_APP_RECORD_INFO__ != null || (_a17.__VUE_DEVTOOLS_NEXT_APP_RECORD_INFO__ = {
	id: 0,
	appIds: /* @__PURE__ */ new Set()
});
init_esm_shims();
init_esm_shims();
function toggleHighPerfMode(state) {
	devtoolsState.highPerfModeEnabled = state != null ? state : !devtoolsState.highPerfModeEnabled;
	if (!state && activeAppRecord.value) registerDevToolsPlugin(activeAppRecord.value.app);
}
init_esm_shims();
init_esm_shims();
init_esm_shims();
function updateDevToolsClientDetected(params) {
	devtoolsState.devtoolsClientDetected = {
		...devtoolsState.devtoolsClientDetected,
		...params
	};
	toggleHighPerfMode(!Object.values(devtoolsState.devtoolsClientDetected).some(Boolean));
}
var _a18;
(_a18 = target).__VUE_DEVTOOLS_UPDATE_CLIENT_DETECTED__ ?? (_a18.__VUE_DEVTOOLS_UPDATE_CLIENT_DETECTED__ = updateDevToolsClientDetected);
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
var DoubleIndexedKV = class {
	constructor() {
		this.keyToValue = /* @__PURE__ */ new Map();
		this.valueToKey = /* @__PURE__ */ new Map();
	}
	set(key, value) {
		this.keyToValue.set(key, value);
		this.valueToKey.set(value, key);
	}
	getByKey(key) {
		return this.keyToValue.get(key);
	}
	getByValue(value) {
		return this.valueToKey.get(value);
	}
	clear() {
		this.keyToValue.clear();
		this.valueToKey.clear();
	}
};
var Registry = class {
	constructor(generateIdentifier) {
		this.generateIdentifier = generateIdentifier;
		this.kv = new DoubleIndexedKV();
	}
	register(value, identifier) {
		if (this.kv.getByValue(value)) return;
		if (!identifier) identifier = this.generateIdentifier(value);
		this.kv.set(identifier, value);
	}
	clear() {
		this.kv.clear();
	}
	getIdentifier(value) {
		return this.kv.getByValue(value);
	}
	getValue(identifier) {
		return this.kv.getByKey(identifier);
	}
};
var ClassRegistry = class extends Registry {
	constructor() {
		super((c) => c.name);
		this.classToAllowedProps = /* @__PURE__ */ new Map();
	}
	register(value, options) {
		if (typeof options === "object") {
			if (options.allowProps) this.classToAllowedProps.set(value, options.allowProps);
			super.register(value, options.identifier);
		} else super.register(value, options);
	}
	getAllowedProps(value) {
		return this.classToAllowedProps.get(value);
	}
};
init_esm_shims();
init_esm_shims();
function valuesOfObj(record) {
	if ("values" in Object) return Object.values(record);
	const values = [];
	for (const key in record) if (record.hasOwnProperty(key)) values.push(record[key]);
	return values;
}
function find(record, predicate) {
	const values = valuesOfObj(record);
	if ("find" in values) return values.find(predicate);
	const valuesNotNever = values;
	for (let i = 0; i < valuesNotNever.length; i++) {
		const value = valuesNotNever[i];
		if (predicate(value)) return value;
	}
}
function forEach(record, run) {
	Object.entries(record).forEach(([key, value]) => run(value, key));
}
function includes(arr, value) {
	return arr.indexOf(value) !== -1;
}
function findArr(record, predicate) {
	for (let i = 0; i < record.length; i++) {
		const value = record[i];
		if (predicate(value)) return value;
	}
}
var CustomTransformerRegistry = class {
	constructor() {
		this.transfomers = {};
	}
	register(transformer) {
		this.transfomers[transformer.name] = transformer;
	}
	findApplicable(v) {
		return find(this.transfomers, (transformer) => transformer.isApplicable(v));
	}
	findByName(name) {
		return this.transfomers[name];
	}
};
init_esm_shims();
init_esm_shims();
var getType = (payload) => Object.prototype.toString.call(payload).slice(8, -1);
var isUndefined = (payload) => typeof payload === "undefined";
var isNull = (payload) => payload === null;
var isPlainObject2 = (payload) => {
	if (typeof payload !== "object" || payload === null) return false;
	if (payload === Object.prototype) return false;
	if (Object.getPrototypeOf(payload) === null) return true;
	return Object.getPrototypeOf(payload) === Object.prototype;
};
var isEmptyObject = (payload) => isPlainObject2(payload) && Object.keys(payload).length === 0;
var isArray = (payload) => Array.isArray(payload);
var isString = (payload) => typeof payload === "string";
var isNumber = (payload) => typeof payload === "number" && !isNaN(payload);
var isBoolean = (payload) => typeof payload === "boolean";
var isRegExp = (payload) => payload instanceof RegExp;
var isMap = (payload) => payload instanceof Map;
var isSet = (payload) => payload instanceof Set;
var isSymbol = (payload) => getType(payload) === "Symbol";
var isDate = (payload) => payload instanceof Date && !isNaN(payload.valueOf());
var isError = (payload) => payload instanceof Error;
var isNaNValue = (payload) => typeof payload === "number" && isNaN(payload);
var isPrimitive2 = (payload) => isBoolean(payload) || isNull(payload) || isUndefined(payload) || isNumber(payload) || isString(payload) || isSymbol(payload);
var isBigint = (payload) => typeof payload === "bigint";
var isInfinite = (payload) => payload === Infinity || payload === -Infinity;
var isTypedArray = (payload) => ArrayBuffer.isView(payload) && !(payload instanceof DataView);
var isURL = (payload) => payload instanceof URL;
init_esm_shims();
var escapeKey = (key) => key.replace(/\./g, "\\.");
var stringifyPath = (path) => path.map(String).map(escapeKey).join(".");
var parsePath = (string) => {
	const result = [];
	let segment = "";
	for (let i = 0; i < string.length; i++) {
		let char = string.charAt(i);
		if (char === "\\" && string.charAt(i + 1) === ".") {
			segment += ".";
			i++;
			continue;
		}
		if (char === ".") {
			result.push(segment);
			segment = "";
			continue;
		}
		segment += char;
	}
	const lastSegment = segment;
	result.push(lastSegment);
	return result;
};
init_esm_shims();
function simpleTransformation(isApplicable, annotation, transform, untransform) {
	return {
		isApplicable,
		annotation,
		transform,
		untransform
	};
}
var simpleRules = [
	simpleTransformation(isUndefined, "undefined", () => null, () => void 0),
	simpleTransformation(isBigint, "bigint", (v) => v.toString(), (v) => {
		if (typeof BigInt !== "undefined") return BigInt(v);
		console.error("Please add a BigInt polyfill.");
		return v;
	}),
	simpleTransformation(isDate, "Date", (v) => v.toISOString(), (v) => new Date(v)),
	simpleTransformation(isError, "Error", (v, superJson) => {
		const baseError = {
			name: v.name,
			message: v.message
		};
		superJson.allowedErrorProps.forEach((prop) => {
			baseError[prop] = v[prop];
		});
		return baseError;
	}, (v, superJson) => {
		const e = new Error(v.message);
		e.name = v.name;
		e.stack = v.stack;
		superJson.allowedErrorProps.forEach((prop) => {
			e[prop] = v[prop];
		});
		return e;
	}),
	simpleTransformation(isRegExp, "regexp", (v) => "" + v, (regex) => {
		const body = regex.slice(1, regex.lastIndexOf("/"));
		const flags = regex.slice(regex.lastIndexOf("/") + 1);
		return new RegExp(body, flags);
	}),
	simpleTransformation(isSet, "set", (v) => [...v.values()], (v) => new Set(v)),
	simpleTransformation(isMap, "map", (v) => [...v.entries()], (v) => new Map(v)),
	simpleTransformation((v) => isNaNValue(v) || isInfinite(v), "number", (v) => {
		if (isNaNValue(v)) return "NaN";
		if (v > 0) return "Infinity";
		else return "-Infinity";
	}, Number),
	simpleTransformation((v) => v === 0 && 1 / v === -Infinity, "number", () => {
		return "-0";
	}, Number),
	simpleTransformation(isURL, "URL", (v) => v.toString(), (v) => new URL(v))
];
function compositeTransformation(isApplicable, annotation, transform, untransform) {
	return {
		isApplicable,
		annotation,
		transform,
		untransform
	};
}
var symbolRule = compositeTransformation((s, superJson) => {
	if (isSymbol(s)) return !!superJson.symbolRegistry.getIdentifier(s);
	return false;
}, (s, superJson) => {
	return ["symbol", superJson.symbolRegistry.getIdentifier(s)];
}, (v) => v.description, (_, a, superJson) => {
	const value = superJson.symbolRegistry.getValue(a[1]);
	if (!value) throw new Error("Trying to deserialize unknown symbol");
	return value;
});
var constructorToName = [
	Int8Array,
	Uint8Array,
	Int16Array,
	Uint16Array,
	Int32Array,
	Uint32Array,
	Float32Array,
	Float64Array,
	Uint8ClampedArray
].reduce((obj, ctor) => {
	obj[ctor.name] = ctor;
	return obj;
}, {});
var typedArrayRule = compositeTransformation(isTypedArray, (v) => ["typed-array", v.constructor.name], (v) => [...v], (v, a) => {
	const ctor = constructorToName[a[1]];
	if (!ctor) throw new Error("Trying to deserialize unknown typed array");
	return new ctor(v);
});
function isInstanceOfRegisteredClass(potentialClass, superJson) {
	if (potentialClass == null ? void 0 : potentialClass.constructor) return !!superJson.classRegistry.getIdentifier(potentialClass.constructor);
	return false;
}
var classRule = compositeTransformation(isInstanceOfRegisteredClass, (clazz, superJson) => {
	return ["class", superJson.classRegistry.getIdentifier(clazz.constructor)];
}, (clazz, superJson) => {
	const allowedProps = superJson.classRegistry.getAllowedProps(clazz.constructor);
	if (!allowedProps) return { ...clazz };
	const result = {};
	allowedProps.forEach((prop) => {
		result[prop] = clazz[prop];
	});
	return result;
}, (v, a, superJson) => {
	const clazz = superJson.classRegistry.getValue(a[1]);
	if (!clazz) throw new Error(`Trying to deserialize unknown class '${a[1]}' - check https://github.com/blitz-js/superjson/issues/116#issuecomment-773996564`);
	return Object.assign(Object.create(clazz.prototype), v);
});
var customRule = compositeTransformation((value, superJson) => {
	return !!superJson.customTransformerRegistry.findApplicable(value);
}, (value, superJson) => {
	return ["custom", superJson.customTransformerRegistry.findApplicable(value).name];
}, (value, superJson) => {
	return superJson.customTransformerRegistry.findApplicable(value).serialize(value);
}, (v, a, superJson) => {
	const transformer = superJson.customTransformerRegistry.findByName(a[1]);
	if (!transformer) throw new Error("Trying to deserialize unknown custom value");
	return transformer.deserialize(v);
});
var compositeRules = [
	classRule,
	symbolRule,
	customRule,
	typedArrayRule
];
var transformValue = (value, superJson) => {
	const applicableCompositeRule = findArr(compositeRules, (rule) => rule.isApplicable(value, superJson));
	if (applicableCompositeRule) return {
		value: applicableCompositeRule.transform(value, superJson),
		type: applicableCompositeRule.annotation(value, superJson)
	};
	const applicableSimpleRule = findArr(simpleRules, (rule) => rule.isApplicable(value, superJson));
	if (applicableSimpleRule) return {
		value: applicableSimpleRule.transform(value, superJson),
		type: applicableSimpleRule.annotation
	};
};
var simpleRulesByAnnotation = {};
simpleRules.forEach((rule) => {
	simpleRulesByAnnotation[rule.annotation] = rule;
});
var untransformValue = (json, type, superJson) => {
	if (isArray(type)) switch (type[0]) {
		case "symbol": return symbolRule.untransform(json, type, superJson);
		case "class": return classRule.untransform(json, type, superJson);
		case "custom": return customRule.untransform(json, type, superJson);
		case "typed-array": return typedArrayRule.untransform(json, type, superJson);
		default: throw new Error("Unknown transformation: " + type);
	}
	else {
		const transformation = simpleRulesByAnnotation[type];
		if (!transformation) throw new Error("Unknown transformation: " + type);
		return transformation.untransform(json, superJson);
	}
};
init_esm_shims();
var getNthKey = (value, n) => {
	if (n > value.size) throw new Error("index out of bounds");
	const keys = value.keys();
	while (n > 0) {
		keys.next();
		n--;
	}
	return keys.next().value;
};
function validatePath(path) {
	if (includes(path, "__proto__")) throw new Error("__proto__ is not allowed as a property");
	if (includes(path, "prototype")) throw new Error("prototype is not allowed as a property");
	if (includes(path, "constructor")) throw new Error("constructor is not allowed as a property");
}
var getDeep = (object, path) => {
	validatePath(path);
	for (let i = 0; i < path.length; i++) {
		const key = path[i];
		if (isSet(object)) object = getNthKey(object, +key);
		else if (isMap(object)) {
			const row = +key;
			const type = +path[++i] === 0 ? "key" : "value";
			const keyOfRow = getNthKey(object, row);
			switch (type) {
				case "key":
					object = keyOfRow;
					break;
				case "value":
					object = object.get(keyOfRow);
					break;
			}
		} else object = object[key];
	}
	return object;
};
var setDeep = (object, path, mapper) => {
	validatePath(path);
	if (path.length === 0) return mapper(object);
	let parent = object;
	for (let i = 0; i < path.length - 1; i++) {
		const key = path[i];
		if (isArray(parent)) {
			const index = +key;
			parent = parent[index];
		} else if (isPlainObject2(parent)) parent = parent[key];
		else if (isSet(parent)) {
			const row = +key;
			parent = getNthKey(parent, row);
		} else if (isMap(parent)) {
			if (i === path.length - 2) break;
			const row = +key;
			const type = +path[++i] === 0 ? "key" : "value";
			const keyOfRow = getNthKey(parent, row);
			switch (type) {
				case "key":
					parent = keyOfRow;
					break;
				case "value":
					parent = parent.get(keyOfRow);
					break;
			}
		}
	}
	const lastKey = path[path.length - 1];
	if (isArray(parent)) parent[+lastKey] = mapper(parent[+lastKey]);
	else if (isPlainObject2(parent)) parent[lastKey] = mapper(parent[lastKey]);
	if (isSet(parent)) {
		const oldValue = getNthKey(parent, +lastKey);
		const newValue = mapper(oldValue);
		if (oldValue !== newValue) {
			parent.delete(oldValue);
			parent.add(newValue);
		}
	}
	if (isMap(parent)) {
		const row = +path[path.length - 2];
		const keyToRow = getNthKey(parent, row);
		switch (+lastKey === 0 ? "key" : "value") {
			case "key": {
				const newKey = mapper(keyToRow);
				parent.set(newKey, parent.get(keyToRow));
				if (newKey !== keyToRow) parent.delete(keyToRow);
				break;
			}
			case "value":
				parent.set(keyToRow, mapper(parent.get(keyToRow)));
				break;
		}
	}
	return object;
};
function traverse(tree, walker2, origin = []) {
	if (!tree) return;
	if (!isArray(tree)) {
		forEach(tree, (subtree, key) => traverse(subtree, walker2, [...origin, ...parsePath(key)]));
		return;
	}
	const [nodeValue, children] = tree;
	if (children) forEach(children, (child, key) => {
		traverse(child, walker2, [...origin, ...parsePath(key)]);
	});
	walker2(nodeValue, origin);
}
function applyValueAnnotations(plain, annotations, superJson) {
	traverse(annotations, (type, path) => {
		plain = setDeep(plain, path, (v) => untransformValue(v, type, superJson));
	});
	return plain;
}
function applyReferentialEqualityAnnotations(plain, annotations) {
	function apply(identicalPaths, path) {
		const object = getDeep(plain, parsePath(path));
		identicalPaths.map(parsePath).forEach((identicalObjectPath) => {
			plain = setDeep(plain, identicalObjectPath, () => object);
		});
	}
	if (isArray(annotations)) {
		const [root, other] = annotations;
		root.forEach((identicalPath) => {
			plain = setDeep(plain, parsePath(identicalPath), () => plain);
		});
		if (other) forEach(other, apply);
	} else forEach(annotations, apply);
	return plain;
}
var isDeep = (object, superJson) => isPlainObject2(object) || isArray(object) || isMap(object) || isSet(object) || isInstanceOfRegisteredClass(object, superJson);
function addIdentity(object, path, identities) {
	const existingSet = identities.get(object);
	if (existingSet) existingSet.push(path);
	else identities.set(object, [path]);
}
function generateReferentialEqualityAnnotations(identitites, dedupe) {
	const result = {};
	let rootEqualityPaths = void 0;
	identitites.forEach((paths) => {
		if (paths.length <= 1) return;
		if (!dedupe) paths = paths.map((path) => path.map(String)).sort((a, b) => a.length - b.length);
		const [representativePath, ...identicalPaths] = paths;
		if (representativePath.length === 0) rootEqualityPaths = identicalPaths.map(stringifyPath);
		else result[stringifyPath(representativePath)] = identicalPaths.map(stringifyPath);
	});
	if (rootEqualityPaths) if (isEmptyObject(result)) return [rootEqualityPaths];
	else return [rootEqualityPaths, result];
	else return isEmptyObject(result) ? void 0 : result;
}
var walker = (object, identities, superJson, dedupe, path = [], objectsInThisPath = [], seenObjects = /* @__PURE__ */ new Map()) => {
	var _a25;
	const primitive = isPrimitive2(object);
	if (!primitive) {
		addIdentity(object, path, identities);
		const seen = seenObjects.get(object);
		if (seen) return dedupe ? { transformedValue: null } : seen;
	}
	if (!isDeep(object, superJson)) {
		const transformed2 = transformValue(object, superJson);
		const result2 = transformed2 ? {
			transformedValue: transformed2.value,
			annotations: [transformed2.type]
		} : { transformedValue: object };
		if (!primitive) seenObjects.set(object, result2);
		return result2;
	}
	if (includes(objectsInThisPath, object)) return { transformedValue: null };
	const transformationResult = transformValue(object, superJson);
	const transformed = (_a25 = transformationResult == null ? void 0 : transformationResult.value) != null ? _a25 : object;
	const transformedValue = isArray(transformed) ? [] : {};
	const innerAnnotations = {};
	forEach(transformed, (value, index) => {
		if (index === "__proto__" || index === "constructor" || index === "prototype") throw new Error(`Detected property ${index}. This is a prototype pollution risk, please remove it from your object.`);
		const recursiveResult = walker(value, identities, superJson, dedupe, [...path, index], [...objectsInThisPath, object], seenObjects);
		transformedValue[index] = recursiveResult.transformedValue;
		if (isArray(recursiveResult.annotations)) innerAnnotations[index] = recursiveResult.annotations;
		else if (isPlainObject2(recursiveResult.annotations)) forEach(recursiveResult.annotations, (tree, key) => {
			innerAnnotations[escapeKey(index) + "." + key] = tree;
		});
	});
	const result = isEmptyObject(innerAnnotations) ? {
		transformedValue,
		annotations: !!transformationResult ? [transformationResult.type] : void 0
	} : {
		transformedValue,
		annotations: !!transformationResult ? [transformationResult.type, innerAnnotations] : innerAnnotations
	};
	if (!primitive) seenObjects.set(object, result);
	return result;
};
init_esm_shims();
init_esm_shims();
function getType2(payload) {
	return Object.prototype.toString.call(payload).slice(8, -1);
}
function isArray2(payload) {
	return getType2(payload) === "Array";
}
function isPlainObject3(payload) {
	if (getType2(payload) !== "Object") return false;
	const prototype = Object.getPrototypeOf(payload);
	return !!prototype && prototype.constructor === Object && prototype === Object.prototype;
}
function isNull2(payload) {
	return getType2(payload) === "Null";
}
function isOneOf(a, b, c, d, e) {
	return (value) => a(value) || b(value) || !!c && c(value) || !!d && d(value) || !!e && e(value);
}
function isUndefined2(payload) {
	return getType2(payload) === "Undefined";
}
isOneOf(isNull2, isUndefined2);
function assignProp(carry, key, newVal, originalObject, includeNonenumerable) {
	const propType = {}.propertyIsEnumerable.call(originalObject, key) ? "enumerable" : "nonenumerable";
	if (propType === "enumerable") carry[key] = newVal;
	if (includeNonenumerable && propType === "nonenumerable") Object.defineProperty(carry, key, {
		value: newVal,
		enumerable: false,
		writable: true,
		configurable: true
	});
}
function copy(target22, options = {}) {
	if (isArray2(target22)) return target22.map((item) => copy(item, options));
	if (!isPlainObject3(target22)) return target22;
	const props = Object.getOwnPropertyNames(target22);
	const symbols = Object.getOwnPropertySymbols(target22);
	return [...props, ...symbols].reduce((carry, key) => {
		if (isArray2(options.props) && !options.props.includes(key)) return carry;
		const val = target22[key];
		assignProp(carry, key, copy(val, options), target22, options.nonenumerable);
		return carry;
	}, {});
}
var SuperJSON = class {
	/**
	* @param dedupeReferentialEqualities  If true, SuperJSON will make sure only one instance of referentially equal objects are serialized and the rest are replaced with `null`.
	*/
	constructor({ dedupe = false } = {}) {
		this.classRegistry = new ClassRegistry();
		this.symbolRegistry = new Registry((s) => {
			var _a25;
			return (_a25 = s.description) != null ? _a25 : "";
		});
		this.customTransformerRegistry = new CustomTransformerRegistry();
		this.allowedErrorProps = [];
		this.dedupe = dedupe;
	}
	serialize(object) {
		const identities = /* @__PURE__ */ new Map();
		const output = walker(object, identities, this, this.dedupe);
		const res = { json: output.transformedValue };
		if (output.annotations) res.meta = {
			...res.meta,
			values: output.annotations
		};
		const equalityAnnotations = generateReferentialEqualityAnnotations(identities, this.dedupe);
		if (equalityAnnotations) res.meta = {
			...res.meta,
			referentialEqualities: equalityAnnotations
		};
		return res;
	}
	deserialize(payload) {
		const { json, meta } = payload;
		let result = copy(json);
		if (meta == null ? void 0 : meta.values) result = applyValueAnnotations(result, meta.values, this);
		if (meta == null ? void 0 : meta.referentialEqualities) result = applyReferentialEqualityAnnotations(result, meta.referentialEqualities);
		return result;
	}
	stringify(object) {
		return JSON.stringify(this.serialize(object));
	}
	parse(string) {
		return this.deserialize(JSON.parse(string));
	}
	registerClass(v, options) {
		this.classRegistry.register(v, options);
	}
	registerSymbol(v, identifier) {
		this.symbolRegistry.register(v, identifier);
	}
	registerCustom(transformer, name) {
		this.customTransformerRegistry.register({
			name,
			...transformer
		});
	}
	allowErrorProps(...props) {
		this.allowedErrorProps.push(...props);
	}
};
SuperJSON.defaultInstance = new SuperJSON();
SuperJSON.serialize = SuperJSON.defaultInstance.serialize.bind(SuperJSON.defaultInstance);
SuperJSON.deserialize = SuperJSON.defaultInstance.deserialize.bind(SuperJSON.defaultInstance);
SuperJSON.stringify = SuperJSON.defaultInstance.stringify.bind(SuperJSON.defaultInstance);
SuperJSON.parse = SuperJSON.defaultInstance.parse.bind(SuperJSON.defaultInstance);
SuperJSON.registerClass = SuperJSON.defaultInstance.registerClass.bind(SuperJSON.defaultInstance);
SuperJSON.registerSymbol = SuperJSON.defaultInstance.registerSymbol.bind(SuperJSON.defaultInstance);
SuperJSON.registerCustom = SuperJSON.defaultInstance.registerCustom.bind(SuperJSON.defaultInstance);
SuperJSON.allowErrorProps = SuperJSON.defaultInstance.allowErrorProps.bind(SuperJSON.defaultInstance);
SuperJSON.serialize;
SuperJSON.deserialize;
SuperJSON.stringify;
SuperJSON.parse;
SuperJSON.registerClass;
SuperJSON.registerCustom;
SuperJSON.registerSymbol;
SuperJSON.allowErrorProps;
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
var _a19;
(_a19 = target).__VUE_DEVTOOLS_KIT_MESSAGE_CHANNELS__ ?? (_a19.__VUE_DEVTOOLS_KIT_MESSAGE_CHANNELS__ = []);
var _a20;
(_a20 = target).__VUE_DEVTOOLS_KIT_RPC_CLIENT__ ?? (_a20.__VUE_DEVTOOLS_KIT_RPC_CLIENT__ = null);
var _a21;
(_a21 = target).__VUE_DEVTOOLS_KIT_RPC_SERVER__ ?? (_a21.__VUE_DEVTOOLS_KIT_RPC_SERVER__ = null);
var _a22;
(_a22 = target).__VUE_DEVTOOLS_KIT_VITE_RPC_CLIENT__ ?? (_a22.__VUE_DEVTOOLS_KIT_VITE_RPC_CLIENT__ = null);
var _a23;
(_a23 = target).__VUE_DEVTOOLS_KIT_VITE_RPC_SERVER__ ?? (_a23.__VUE_DEVTOOLS_KIT_VITE_RPC_SERVER__ = null);
var _a24;
(_a24 = target).__VUE_DEVTOOLS_KIT_BROADCAST_RPC_SERVER__ ?? (_a24.__VUE_DEVTOOLS_KIT_BROADCAST_RPC_SERVER__ = null);
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
init_esm_shims();
//#endregion
//#region ../../node_modules/.pnpm/@tresjs+core@5.8.0_@types+t_d8d870e449867e5fa64d07e2a35887d5/node_modules/@tresjs/core/dist/tres.js
/**
* name: @tresjs/core
* version: v5.8.0
* (c) 2026
* description: Declarative ThreeJS using Vue Components
* author: Alvaro Saburido <hola@alvarosaburido.dev> (https://github.com/alvarosabu/)
*/
var version = "5.8.0";
/**
* Make a map and return a function for checking if a key
* is in that map.
* IMPORTANT: all calls of this function must be prefixed with
* \/\*#\_\_PURE\_\_\*\/
* So that rollup can tree-shake them if necessary.
*/
/*! #__NO_SIDE_EFFECTS__ */
function makeMap(str) {
	const map = Object.create(null);
	for (const key of str.split(",")) map[key] = 1;
	return (val) => val in map;
}
var isHTMLTag = /* @__PURE__ */ makeMap("html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot");
var createTypeGuard = (property) => (value) => isObject(value) && property in value && !!value[property];
/**
* Type guard to check if a value is a Three.js Object3D
* @param value - The value to check
* @returns True if the value is a Three.js Object3D instance, false otherwise
* @example
* ```ts
* const value = new THREE.Object3D()
* if (isObject3D(value)) {
*   // TypeScript knows value is Object3D here
*   value.position // OK
*   value.rotation // OK
*   value.scale // OK
* }
* ```
*/
var isObject3D = createTypeGuard("isObject3D");
/**
* Type guard to check if a value is a Three.js Mesh
* @param value - The value to check
* @returns True if the value is a Three.js Mesh instance, false otherwise
* @example
* ```ts
* const value = new THREE.Mesh()
* if (isMesh(value)) {
*   // TypeScript knows value is Mesh here
*   value.geometry // OK
*/
var isMesh = createTypeGuard("isMesh");
/**
* Type guard to check if a value is a Three.js Camera
* @param value - The value to check
* @returns True if the value is a Three.js Camera instance, false otherwise
* @example
* ```ts
* const value = new THREE.PerspectiveCamera()
* if (isCamera(value)) {
*   // TypeScript knows value is Camera here
*   value.fov // OK
*   value.near // OK
*   value.far // OK
* }
* ```
*/
var isCamera = createTypeGuard("isCamera");
/**
* Type guard to check if a value is a Three.js OrthographicCamera
* @param value - The value to check
* @returns True if the value is a Three.js OrthographicCamera instance, false otherwise
*/
var isOrthographicCamera = createTypeGuard("isOrthographicCamera");
/**
* Type guard to check if a value is a Three.js PerspectiveCamera
* @param value - The value to check
* @returns True if the value is a Three.js PerspectiveCamera instance, false otherwise
*/
var isPerspectiveCamera = createTypeGuard("isPerspectiveCamera");
/**
* Type guard to check if a value is a Three.js Color
* @param value - The value to check
* @returns True if the value is a Three.js Color instance, false otherwise
*/
var isColor = createTypeGuard("isColor");
/**
* Type guard to check if a value is a Three.js ColorRepresentation
* @param value - The value to check
* @returns True if the value is a Three.js ColorRepresentation instance, false otherwise
*/
var isColorRepresentation = (value) => isString$1(value) || isNumber$1(value) || isColor(value);
/**
* Type guard to check if a value is a Three.js Layers
* @param value - The value to check
* @returns True if the value is a Three.js Layers instance, false otherwise
*/
var isLayers = (value) => value instanceof Layers;
/**
* Type guard to check if a value is a Three.js BufferGeometry
* @param value - The value to check
* @returns True if the value is a Three.js BufferGeometry instance, false otherwise
* @example
* ```ts
* const value = new THREE.BufferGeometry()
* if (isBufferGeometry(value)) {
*   // TypeScript knows value is BufferGeometry here
*   value.attributes // OK
*   value.index // OK
*   value.computeVertexNormals() // OK
* }
* ```
*/
var isBufferGeometry = createTypeGuard("isBufferGeometry");
/**
* Type guard to check if a value is a Three.js Material
* @param value - The value to check
* @returns True if the value is a Three.js Material instance, false otherwise
* @example
* ```ts
* const value = new THREE.MeshStandardMaterial()
* if (isMaterial(value)) {
*   // TypeScript knows value is Material here
*   value.color // OK
*   value.metalness // OK
*   value.roughness // OK
* }
* ```
*/
var isMaterial = createTypeGuard("isMaterial");
/**
* Type guard to check if a value is a Three.js Light
* @param value - The value to check
* @returns True if the value is a Three.js Light instance, false otherwise
* @example
* ```ts
* const value = new THREE.DirectionalLight()
* if (isLight(value)) {
*   // TypeScript knows value is Light here
*   value.intensity // OK
*   value.color // OK
*   value.position // OK
* }
* ```
*/
var isLight = createTypeGuard("isLight");
/**
* Type guard to check if a value is a Three.js Fog
* @param value - The value to check
* @returns True if the value is a Three.js Fog instance, false otherwise
* @example
* ```ts
* const value = new THREE.Fog(0x000000, 1, 1000)
* if (isFog(value)) {
*   // TypeScript knows value is Fog here
*   value.color // OK
*   value.near // OK
*   value.far // OK
* }
* ```
*/
var isFog = createTypeGuard("isFog");
/**
* Type guard to check if a value is a Three.js Scene
* @param value - The value to check
* @returns True if the value is a Three.js Scene instance, false otherwise
* @example
* ```ts
* const value = new THREE.Scene()
* if (isScene(value)) {
*   // TypeScript knows value is Scene here
*   value.children // OK
*   value.add(new THREE.Object3D()) // OK
*   value.remove(new THREE.Object3D()) // OK
* }
* ```
*/
var isScene = createTypeGuard("isScene");
createTypeGuard("isGroup");
var isVectorLike = (value) => value !== null && typeof value === "object" && "set" in value && typeof value.set === "function";
var isCopyable = (value) => isVectorLike(value) && "copy" in value && typeof value.copy === "function";
var isClassInstance = (object) => !!object?.constructor;
/**
* Type guard to check if a value is a TresCamera
* @param value - The value to check
* @returns True if the value is a TresCamera instance, false otherwise
*/
var isTresCamera = (value) => isCamera(value) || isOrthographicCamera(value) || isPerspectiveCamera(value);
/**
* Type guard to check if a value is a TresObject
* @param value - The value to check
* @returns True if the value is a TresObject (Object3D | BufferGeometry | Material | Fog), false otherwise
* @example
* ```ts
* const value = new THREE.Mesh()
* if (isTresObject(value)) {
*   // TypeScript knows value is TresObject here
*   // You can use common properties and methods shared by all TresObjects
* }
* ```
* @remarks
* TresObject is a union type that represents the core Three.js objects that can be used in TresJS.
* This includes Object3D, BufferGeometry, Material, and Fog instances.
*/
var isTresObject = (value) => isObject3D(value) || isBufferGeometry(value) || isMaterial(value) || isFog(value);
/**
* Type guard to check if a value is a TresPrimitive
* @param value - The value to check
* @returns True if the value is a TresPrimitive instance, false otherwise
* @example
* ```ts
* const value = { isPrimitive: true }
* if (isTresPrimitive(value)) {
*   // TypeScript knows value is TresPrimitive here
*   // You can use properties and methods specific to TresPrimitives
* }
* ```
* @remarks
* TresPrimitive is a special type in TresJS that represents primitive objects
* that can be used directly in the scene without needing to be wrapped in a Three.js object.
*/
var isTresPrimitive = createTypeGuard("isPrimitive");
/**
* Type guard to check if a value is a TresInstance (has __tres property)
* @param value - The value to check
* @returns True if the value is a TresInstance (has __tres property), false otherwise
* @example
* ```ts
* const value = new THREE.Mesh()
* if (isTresInstance(value)) {
*   // TypeScript knows value is TresInstance here
*   // You can safely access value.__tres
* }
* ```
*/
var isTresInstance = (value) => isTresObject(value) && "__tres" in value;
/**
* Like Array.filter, but modifies the array in place.
* @param array - Array to modify
* @param callbackFn - A function called for each element of the array. It should return a truthy value to keep the element in the array.
*/
var filterInPlace = (array, callbackFn) => {
	let i = 0;
	for (let ii = 0; ii < array.length; ii++) if (callbackFn(array[ii], ii)) {
		array[i] = array[ii];
		i++;
	}
	array.length = i;
	return array;
};
/**
* Logger utility for TresJS
* @module logger
*/
function resolveRuntimeMode() {
	try {
		return "production";
	} catch {}
	return typeof process !== "undefined" && "production" ? "production" : "production";
}
resolveRuntimeMode();
var logPrefix = "[TresJS ▲ ■ ●] ";
/**
* Logs an error message with the TresJS prefix
* @param args - Arguments to log
*/
function logError(...args) {
	if (typeof args[0] === "string") args[0] = logPrefix + args[0];
	else args.unshift(logPrefix);
	console.error(...args);
}
/**
* Logs a warning message with the TresJS prefix
* @param args - Arguments to log
*/
function logWarning(...args) {
	if (typeof args[0] === "string") args[0] = logPrefix + args[0];
	else args.unshift(logPrefix);
	console.warn(...args);
}
function disposeMaterial(material) {
	const hasMap = (material$1) => "map" in material$1 && !!material$1.map;
	if (hasMap(material)) material.map.dispose();
	material.dispose();
}
function disposeObject3D(object) {
	if (object.parent) object.removeFromParent?.();
	delete object.__tres;
	[...object.children].forEach((child) => disposeObject3D(child));
	if (object instanceof Scene) {} else {
		const mesh = object;
		if (object) object.dispose?.();
		if (mesh.geometry) mesh.geometry.dispose();
		if (Array.isArray(mesh.material)) mesh.material.forEach((material) => disposeMaterial(material));
		else if (mesh.material) disposeMaterial(mesh.material);
	}
}
function resolve(obj, key) {
	let target = obj;
	if (key.includes("-")) {
		const entries = key.split("-");
		let currKey = entries.shift();
		while (target && entries.length) if (!(currKey in target)) currKey = joinAsCamelCase(currKey, entries.shift());
		else {
			target = target[currKey];
			currKey = entries.shift();
		}
		return {
			target,
			key: joinAsCamelCase(currKey, ...entries)
		};
	} else return {
		target,
		key
	};
}
function joinAsCamelCase(...strings) {
	return strings.map((s, i) => i === 0 ? s : s.charAt(0).toUpperCase() + s.slice(1)).join("");
}
function attach(parent, child, type) {
	const INDEX_REGEX = /-\d+$/;
	if (isString$1(type)) {
		if (INDEX_REGEX.test(type)) {
			const { target: target$1, key: key$1 } = resolve(parent, type.replace(INDEX_REGEX, ""));
			if (!Array.isArray(target$1[key$1])) {
				const previousAttach = target$1[key$1];
				const augmentedArray = [];
				augmentedArray.__tresDetach = () => {
					if (augmentedArray.every((v) => isUndefined$1(v))) target$1[key$1] = previousAttach;
				};
				target$1[key$1] = augmentedArray;
			}
		}
		const { target, key } = resolve(parent, type);
		child.__tres.previousAttach = target[key];
		target[key] = unboxTresPrimitive(child);
	} else child.__tres.previousAttach = type(parent, child);
}
function detach(parent, child, type) {
	if (isString$1(type)) {
		const { target, key } = resolve(parent, type);
		const previous = child.__tres.previousAttach;
		if (previous === void 0) delete target[key];
		else target[key] = previous;
		if ("__tresDetach" in target) target.__tresDetach();
	} else child.__tres?.previousAttach?.(parent, child);
	delete child.__tres?.previousAttach;
}
function prepareTresInstance(obj, state, context) {
	const instance = obj;
	instance.__tres = {
		type: "unknown",
		root: context,
		memoizedProps: {},
		objects: [],
		parent: null,
		previousAttach: null,
		...state
	};
	if (!instance.__tres.attach) {
		if (isMaterial(instance)) instance.__tres.attach = "material";
		else if (isBufferGeometry(instance)) instance.__tres.attach = "geometry";
		else if (isFog(instance)) instance.__tres.attach = "fog";
	}
	return instance;
}
function invalidateInstance(instance) {
	const ctx = instance?.__tres?.root;
	if (!ctx?.renderer) return;
	if (ctx.renderer.canBeInvalidated.value) ctx.renderer.invalidate();
}
function setPrimitiveObject(newObject, primitive, setTarget, nodeOpsFns, context) {
	const objectsToAttach = [...primitive.__tres.objects];
	const oldObject = unboxTresPrimitive(primitive);
	newObject = unboxTresPrimitive(newObject);
	if (oldObject === newObject) return true;
	const newInstance = prepareTresInstance(newObject, primitive.__tres ?? {}, context);
	const parent = primitive.parent ?? primitive.__tres.parent ?? null;
	const propsToPatch = { ...primitive.__tres.memoizedProps };
	delete propsToPatch.object;
	for (const obj of objectsToAttach) {
		doRemoveDetach(obj, context);
		doRemoveDeregister(obj, context);
	}
	oldObject.__tres.objects = [];
	nodeOpsFns.remove(primitive);
	for (const [key, value] of Object.entries(propsToPatch)) nodeOpsFns.patchProp(newInstance, key, newInstance[key], value);
	setTarget(newObject);
	nodeOpsFns.insert(primitive, parent);
	for (const obj of objectsToAttach) nodeOpsFns.insert(obj, primitive);
	return true;
}
function unboxTresPrimitive(maybePrimitive) {
	if (isTresPrimitive(maybePrimitive)) {
		const primitive = maybePrimitive;
		primitive.object.__tres = primitive.__tres;
		return primitive.object;
	} else return maybePrimitive;
}
function doRemoveDetach(node, context) {
	const parent = node.__tres?.parent || context.scene.value;
	if (node.__tres) node.__tres.parent = null;
	if (parent && parent.__tres && "objects" in parent.__tres) filterInPlace(parent.__tres.objects, (obj) => obj !== node);
	if (node.__tres?.attach) detach(parent, node, node.__tres.attach);
	else {
		node.parent?.remove?.(unboxTresPrimitive(node));
		node.parent = null;
	}
}
function doRemoveDeregister(node, context) {
	node.traverse?.((child) => {
		if (isTresCamera(child)) context.camera.deregisterCamera(child);
	});
	if (isTresCamera(node)) context.camera.deregisterCamera(node);
	invalidateInstance(node);
}
/**
* Composable for managing cameras in a Three.js scene
* @param params - The parameters for the composable
* @param params.sizes - The sizes object containing window dimensions
* @returns The camera management functions and state
*/
var useCameraManager = ({ sizes }) => {
	const cameras = ref([]);
	const activeCamera = computed(() => cameras.value[0]);
	/**
	* Set the active camera
	* @param cameraOrUuid - The camera or its UUID to set as active
	*/
	const setActiveCamera = (cameraOrUuid) => {
		const camera = isCamera(cameraOrUuid) ? cameraOrUuid : cameras.value.find((camera$1) => camera$1.uuid === cameraOrUuid);
		if (!camera) return;
		cameras.value = [camera, ...cameras.value.filter(({ uuid }) => uuid !== camera.uuid)];
	};
	/**
	* Register a camera
	* @param camera - The camera to register
	* @param active - Whether to set the camera as active
	*/
	const registerCamera = (camera, active = false) => {
		if (cameras.value.some(({ uuid }) => uuid === camera.uuid)) return;
		cameras.value.push(camera);
		if (active) setActiveCamera(camera.uuid);
	};
	/**
	* Deregister a camera
	* @param camera - The camera to deregister
	*/
	const deregisterCamera = (camera) => {
		cameras.value = cameras.value.filter(({ uuid }) => uuid !== camera.uuid);
	};
	/**
	* Update camera aspect ratios when the window size changes
	*/
	watchEffect(() => {
		if (sizes.aspectRatio.value) cameras.value.forEach((camera) => {
			if (isPerspectiveCamera(camera)) {
				camera.aspect = sizes.aspectRatio.value;
				camera.updateProjectionMatrix();
			}
		});
	});
	return {
		activeCamera,
		cameras,
		registerCamera,
		deregisterCamera,
		setActiveCamera
	};
};
function createPriorityEventHook() {
	const eventToPriority = /* @__PURE__ */ new Map();
	const ascending = /* @__PURE__ */ new Set();
	let ADD_COUNT = 0;
	let dirty = false;
	const sort = () => {
		const sorted = Array.from(eventToPriority.entries()).sort((a, b) => {
			const priorityDiff = a[1].priority - b[1].priority;
			return priorityDiff === 0 ? a[1].addI - b[1].addI : priorityDiff;
		});
		ascending.clear();
		sorted.forEach((entry) => ascending.add(entry[0]));
	};
	const off = (fn) => {
		eventToPriority.delete(fn);
		ascending.delete(fn);
	};
	const on = (fn, priority = 0) => {
		eventToPriority.set(fn, {
			priority,
			addI: ADD_COUNT++
		});
		const offFn = () => off(fn);
		tryOnScopeDispose(offFn);
		dirty = true;
		return { off: offFn };
	};
	const trigger = (...args) => {
		if (dirty) {
			sort();
			dirty = false;
		}
		return Promise.all(Array.from(ascending).map((fn) => fn(...args)));
	};
	const dispose = () => {
		eventToPriority.clear();
		ascending.clear();
	};
	return {
		on,
		off,
		trigger,
		dispose,
		get count() {
			return eventToPriority.size;
		}
	};
}
var catalogue = ref({});
var extend = (objects) => Object.assign(catalogue.value, objects);
var setPixelRatio = (renderer, systemDpr, userDpr) => {
	if (!isFunction(renderer.setPixelRatio)) return;
	let newDpr = 0;
	if (userDpr && Array.isArray(userDpr) && userDpr.length >= 2) {
		const [min, max] = userDpr;
		newDpr = MathUtils.clamp(systemDpr, min, max);
	} else if (isNumber$1(userDpr)) newDpr = userDpr;
	else newDpr = systemDpr;
	if (newDpr !== renderer.getPixelRatio?.()) renderer.setPixelRatio(newDpr);
};
var revision = Number.parseInt("184".replace("dev", ""));
/**
* Minimum Three.js revision that ships the `Timer` class.
*/
var TIMER_MIN_REVISION = 179;
/**
* Creates a unified timer abstraction that uses `Timer` on Three.js r179+
* and falls back to `Clock` on older versions.
*
* - On r179+: uses `Timer` with its Page Visibility API support (`connect`/`disconnect`).
* - On older versions: uses `Clock` with `start`/`stop`.
*
*/
function createTimer() {
	if (revision >= TIMER_MIN_REVISION) {
		const timer = new Timer();
		return {
			getDelta: () => timer.getDelta(),
			getElapsed: () => timer.getElapsed(),
			update: () => timer.update(),
			start: () => {
				if (typeof document !== "undefined") timer.connect(document);
			},
			stop: () => timer.disconnect()
		};
	} else {
		const clock = new Clock();
		return {
			getDelta: () => clock.getDelta(),
			getElapsed: () => clock.elapsedTime,
			update: () => {},
			start: () => clock.start(),
			stop: () => clock.stop()
		};
	}
}
/**
* @param cycleFn the function that is called before the after event hook is triggered and after the before event hook is triggered.
*/
var useCreateRafLoop = (cycleFn, { fpsLimit } = {}) => {
	const timer = createTimer();
	const eventHooks = {
		before: createEventHook(),
		after: createEventHook()
	};
	const { pause, resume, isActive } = useRafFn(() => {
		timer.update();
		const context = {
			delta: timer.getDelta(),
			elapsed: timer.getElapsed()
		};
		eventHooks.before.trigger(context);
		cycleFn();
		eventHooks.after.trigger(context);
	}, {
		immediate: false,
		fpsLimit
	});
	const start = () => {
		timer.start();
		resume();
	};
	const stop = () => {
		timer.stop();
		pause();
	};
	return {
		start,
		stop,
		isActive,
		onBeforeLoop: eventHooks.before.on,
		onLoop: eventHooks.after.on
	};
};
var TresRendererError = class extends Error {
	name = "TresRendererError";
	constructor(message, code, options) {
		super(message, options);
		this.code = code;
	}
};
function useRendererManager({ scene, canvas, options, fpsLimit, contextParts: { sizes, camera } }) {
	const getRenderer = () => {
		if (isFunction(options.renderer)) return options.renderer({
			sizes,
			scene,
			camera,
			canvas
		});
		return new WebGLRenderer({
			...options,
			canvas: unrefElement(canvas)
		});
	};
	const renderer = getRenderer();
	const frames = ref(toValue(options.renderMode) === "manual" ? 0 : 1);
	const maxFrames = 60;
	const canBeInvalidated = computed(() => toValue(options.renderMode) === "on-demand" && frames.value === 0);
	const forceMaterialUpdate = () => scene.value.traverse((child) => {
		if (child instanceof Mesh && child.material instanceof Material) child.material.needsUpdate = true;
	});
	/**
	* Invalidates the current frame when in on-demand render mode.
	*/
	const invalidate = (amountOfFramesToInvalidate = 1) => {
		if (!canBeInvalidated.value) return;
		frames.value = Math.min(maxFrames, frames.value + amountOfFramesToInvalidate);
	};
	/**
	* Advances one frame when in manual render mode.
	*/
	const advance = () => {
		if (toValue(options.renderMode) !== "manual") throw new Error("advance can only be called in manual render mode.");
		frames.value = 1;
	};
	const invalidateOnDemand = () => {
		if (toValue(options.renderMode) === "on-demand") invalidate();
	};
	const isModeAlways = computed(() => toValue(options.renderMode) === "always");
	const isRenderer = (value) => isObject(value) && "isRenderer" in value && Boolean(value.isRenderer);
	const readyEventHook = createEventHook();
	const errorEventHook = createEventHook();
	let hasTriggeredReady = false;
	const isInitialized = ref(false);
	const error = ref(null);
	const initializeRenderer = async () => {
		try {
			if (isRenderer(renderer)) await renderer.init();
			isInitialized.value = true;
		} catch (e) {
			const rendererError = new TresRendererError(e instanceof Error ? e.message : "Unknown error", "INITIALIZATION_FAILED", { cause: e instanceof Error ? e : void 0 });
			error.value = rendererError;
			console.error(`[TresJS] Renderer initialization failed. This may occur if:
  - WebGPU is not supported by your browser
  - GPU is not available or lacks required features
  - GPU drivers are outdated
Error details: ${rendererError.message}`, rendererError);
			errorEventHook.trigger(rendererError);
		}
	};
	const renderEventHook = createEventHook();
	const notifyFrameRendered = () => {
		frames.value = isModeAlways.value ? 1 : Math.max(0, frames.value - 1);
		renderEventHook.trigger(renderer);
	};
	let renderFunction = (_notifyFrameRendered) => {
		if (camera.activeCamera.value) {
			renderer.render(scene.value, camera.activeCamera.value);
			_notifyFrameRendered();
		}
	};
	const replaceRenderFunction = (fn) => {
		renderFunction = fn;
	};
	const loop = useCreateRafLoop(() => {
		if (frames.value) renderFunction(notifyFrameRendered);
	}, { fpsLimit });
	readyEventHook.on(() => {
		if (isInitialized.value) loop.start();
	});
	watch([
		sizes.width,
		sizes.height,
		isInitialized
	], () => {
		if (!isInitialized.value) return;
		renderer.setSize(sizes.width.value, sizes.height.value);
		if (!hasTriggeredReady && renderer.domElement.width && renderer.domElement.height) {
			hasTriggeredReady = true;
			nextTick(() => {
				readyEventHook.trigger(renderer);
			});
		}
		invalidateOnDemand();
	}, { immediate: true });
	watchEffect(() => {
		if (!isInitialized.value) return;
		setPixelRatio(renderer, sizes.pixelRatio.value, toValue(options.dpr));
	});
	initializeRenderer();
	if (toValue(options.renderMode) === "on-demand") invalidate();
	if (toValue(options.renderMode) === "manual") useTimeout(100, { callback: advance });
	const clearColorAndAlpha = computed(() => {
		const clearColor = toValue(options.clearColor);
		const clearAlpha = toValue(options.clearAlpha);
		const isClearColorWithAlpha = typeof clearColor === "string" && clearColor.length === 9 && clearColor.startsWith("#");
		if (isClearColorWithAlpha && clearAlpha !== void 0) logWarning(`clearColor with alpha (e.g. ${clearColor}) and clearAlpha cannot both be set, using clearColor as source of truth`);
		if (isClearColorWithAlpha) return {
			alpha: Number.parseInt(clearColor.slice(7, 9), 16) / 255,
			color: clearColor.slice(0, 7)
		};
		return {
			alpha: clearAlpha,
			color: clearColor
		};
	});
	watchEffect(() => {
		if (!isInitialized.value) return;
		const value = clearColorAndAlpha.value;
		if (value.color === void 0 || value.alpha === void 0) return;
		renderer.setClearColor(value.color, value.alpha);
	});
	watchEffect(() => {
		if (!isInitialized.value) return;
		const value = options.toneMapping;
		if (value) renderer.toneMapping = value;
	});
	watchEffect(() => {
		if (!isInitialized.value) return;
		const value = options.toneMappingExposure;
		if (value) renderer.toneMappingExposure = value;
	});
	watchEffect(() => {
		if (!isInitialized.value) return;
		const value = options.outputColorSpace;
		if (value) renderer.outputColorSpace = value;
	});
	watchEffect(() => {
		if (!isInitialized.value) return;
		const value = options.shadows;
		if (value === void 0) return;
		renderer.shadowMap.enabled = value;
		forceMaterialUpdate();
	});
	watchEffect(() => {
		if (!isInitialized.value) return;
		const value = options.shadowMapType;
		if (value === void 0) return;
		renderer.shadowMap.type = value;
		forceMaterialUpdate();
	});
	onUnmounted(() => {
		renderer.dispose();
		if ("forceContextLoss" in renderer) renderer.forceContextLoss();
	});
	return {
		loop,
		instance: renderer,
		advance,
		onReady: readyEventHook.on,
		onRender: renderEventHook.on,
		onError: errorEventHook.on,
		invalidate,
		canBeInvalidated,
		mode: toValue(options.renderMode),
		replaceRenderFunction,
		isInitialized,
		error
	};
}
function useSizes(windowSize, canvas, debounceMs = 10) {
	const { pixelRatio } = useDevicePixelRatio();
	const reactiveSize = toValue(windowSize) ? useWindowSize() : useElementSize(computed(() => toValue(canvas).parentElement));
	const debouncedReactiveWidth = readonly(refDebounced(reactiveSize.width, debounceMs));
	const debouncedReactiveHeight = readonly(refDebounced(reactiveSize.height, debounceMs));
	return {
		width: debouncedReactiveWidth,
		height: debouncedReactiveHeight,
		pixelRatio,
		aspectRatio: computed(() => debouncedReactiveWidth.value / debouncedReactiveHeight.value)
	};
}
function useEventManager({ canvas, contextParts: { scene, camera, renderer } }) {
	const { update, destroy } = forwardHtmlEvents(toValue(canvas), () => toValue(camera.activeCamera), scene.value);
	const { off } = renderer.loop.onLoop(update);
	onUnmounted(destroy);
	onUnmounted(off);
	const voidObject = getVoidObject(scene.value);
	const pointerMissedEventHook = createEventHook();
	voidObject.addEventListener("click", pointerMissedEventHook.trigger);
	return { onPointerMissed: pointerMissedEventHook.on };
}
var INJECTION_KEY = "useTres";
var [useTresContextProvider, _useTresContext] = createInjectionState(({ scene, canvas, fpsLimit, windowSize, rendererOptions }) => {
	const localScene = shallowRef(scene);
	const sizes = useSizes(windowSize, canvas);
	const camera = useCameraManager({ sizes });
	const renderer = useRendererManager({
		scene: localScene,
		canvas,
		options: rendererOptions,
		fpsLimit,
		contextParts: {
			sizes,
			camera
		}
	});
	const events = useEventManager({
		canvas,
		contextParts: {
			scene: localScene,
			camera,
			renderer
		}
	});
	const ctx = {
		sizes,
		scene: localScene,
		camera,
		renderer,
		controls: ref(null),
		extend,
		events
	};
	ctx.scene.value.__tres = {
		root: ctx,
		objects: [],
		isUnmounting: false
	};
	return ctx;
}, { injectionKey: "useTres" });
var useTresContext = () => {
	const ctx = _useTresContext();
	if (!ctx) throw new Error("useTresContext must be used together with useTresContextProvider.\n You probably tried to use it above or on the same level as a TresCanvas component.\n It should be used in child components of a TresCanvas instance.");
	return ctx;
};
function useTres() {
	const { scene, renderer, camera, sizes, controls, extend: extend$1, events } = useTresContext();
	return {
		scene,
		renderer: renderer.instance,
		camera: camera.activeCamera,
		sizes,
		controls,
		extend: extend$1,
		events,
		invalidate: renderer.invalidate,
		advance: renderer.advance
	};
}
/**
* Composable that provides control over the render loop and animation lifecycle.
*/
var useLoop = () => {
	const tresContext = useTres();
	const { renderer: rendererManager } = useTresContext();
	const eventHookBeforeRender = createPriorityEventHook();
	const eventHookAfterRender = createPriorityEventHook();
	rendererManager.loop.onBeforeLoop((loopContext) => {
		eventHookBeforeRender.trigger({
			...tresContext,
			...loopContext
		});
	});
	rendererManager.loop.onLoop((loopContext) => {
		eventHookAfterRender.trigger({
			...tresContext,
			...loopContext
		});
	});
	const render = rendererManager.replaceRenderFunction;
	return {
		stop: rendererManager.loop.stop,
		start: rendererManager.loop.start,
		isActive: rendererManager.loop.isActive,
		onBeforeRender: eventHookBeforeRender.on,
		onRender: eventHookAfterRender.on,
		render
	};
};
function createRetargetingProxy(target, getters = {}, setters = {}) {
	let _target = target;
	const setTarget = (newTarget) => {
		_target = newTarget;
	};
	let proxy = new Proxy({}, {});
	proxy = new Proxy({}, {
		has(_, key) {
			return key in getters || key in _target;
		},
		get(_, prop, __) {
			if (prop in getters) return getters[prop](_target);
			return _target[prop];
		},
		set(_, prop, val) {
			if (setters[prop]) setters[prop](val, _target, proxy, setTarget);
			else _target[prop] = val;
			return true;
		}
	});
	return proxy;
}
var supportedPointerEvents = [
	"onClick",
	"onContextmenu",
	"onPointermove",
	"onPointerenter",
	"onPointerleave",
	"onPointerover",
	"onPointerout",
	"onDblclick",
	"onPointerdown",
	"onPointerup",
	"onPointercancel",
	"onLostpointercapture",
	"onWheel"
];
var pointerEventsMapVueToThree = {
	onClick: "click",
	onContextmenu: "contextmenu",
	onPointermove: "pointermove",
	onPointerenter: "pointerenter",
	onPointerleave: "pointerleave",
	onPointerover: "pointerover",
	onPointerout: "pointerout",
	onDblclick: "dblclick",
	onPointerdown: "pointerdown",
	onPointerup: "pointerup",
	onPointercancel: "pointercancel",
	onLostpointercapture: "lostpointercapture",
	onWheel: "wheel"
};
var isSupportedPointerEvent = (event) => supportedPointerEvents.includes(event);
var textNodeSymbol = Symbol("tresTextNode");
var commentNodeSymbol = Symbol("tresComment");
var nodeOps = ({ context, options = { primitivePrefix: "" } }) => {
	const scene = context.scene.value;
	const createTextNode = () => {
		if (scene?.__tres?.isUnmounting) return;
		return {
			[textNodeSymbol]: true,
			__tres: { parent: null }
		};
	};
	const createCommentNode = () => ({
		[commentNodeSymbol]: true,
		__tres: { parent: null }
	});
	const isTextNode = (node) => !!node && typeof node === "object" && textNodeSymbol in node;
	const isCommentNode = (node) => !!node && typeof node === "object" && commentNodeSymbol in node;
	function createElement(tag, _namespace, _isCustomizedBuiltIn, props) {
		if (!props) props = {};
		if (!props.args) props.args = [];
		if (isHTMLTag(tag)) return null;
		if (tag.includes("-")) tag = tag.replace(/-([a-z])/g, (_, c) => c.toUpperCase()).replace(/^[a-z]/, (c) => c.toUpperCase());
		let name = tag.replace("Tres", "");
		let obj;
		if (tag === `${options?.primitivePrefix ?? ""}primitive`) {
			if (!isObject(props.object) || isRef$1(props.object)) logError("Tres primitives need an 'object' prop, whose value is an object or shallowRef<object>");
			name = props.object.type;
			const __tres = {};
			obj = createRetargetingProxy(props.object, {
				object: (t) => t,
				isPrimitive: () => true,
				__tres: () => __tres
			}, {
				object: (object, _, primitive, setTarget) => {
					setPrimitiveObject(object, primitive, setTarget, {
						patchProp,
						remove,
						insert
					}, context);
				},
				__tres: (t) => {
					Object.assign(__tres, t);
				}
			});
		} else {
			const target = catalogue.value[name];
			if (!target) logError(`${name} is not defined on the THREE namespace. Use extend to add it to the catalog.`);
			obj = new target(...props.args);
		}
		if (!obj) return null;
		if (isTresCamera(obj)) {
			if (!props?.position) obj.position.set(3, 3, 3);
			if (!props?.lookAt) obj.lookAt(0, 0, 0);
		}
		obj = prepareTresInstance(obj, {
			...isTresInstance(obj) ? obj.__tres : {},
			type: name,
			memoizedProps: props,
			primitive: tag === "primitive",
			attach: props.attach
		}, context);
		return obj;
	}
	function insert(child, parent, anchor) {
		if (!child) return;
		parent = parent || scene;
		if (isTextNode(child) || isCommentNode(child)) {
			const parentInstance$1 = parent.__tres ? parent : prepareTresInstance(parent, {}, context);
			child.__tres.parent = parentInstance$1;
			if (parentInstance$1.__tres.objects) {
				const insertIndex = anchor ? parentInstance$1.__tres.objects.findIndex((obj) => obj === anchor) : -1;
				if (insertIndex >= 0) parentInstance$1.__tres.objects.splice(insertIndex, 0, child);
				else parentInstance$1.__tres.objects.push(child);
			}
			return;
		}
		const childInstance = child.__tres ? child : prepareTresInstance(child, {}, context);
		const parentInstance = parent.__tres ? parent : prepareTresInstance(parent, {}, context);
		child = unboxTresPrimitive(childInstance);
		parent = unboxTresPrimitive(parentInstance);
		if (isTresCamera(child)) context.camera?.registerCamera(child);
		if (childInstance.__tres.attach) attach(parentInstance, childInstance, childInstance.__tres.attach);
		else if (isObject3D(child) && isObject3D(parentInstance)) {
			parentInstance.add(child);
			child.dispatchEvent({ type: "added" });
		}
		childInstance.__tres.parent = parentInstance;
		if (parentInstance.__tres.objects && !parentInstance.__tres.objects.includes(childInstance)) {
			const insertIndex = anchor ? parentInstance.__tres.objects.findIndex((obj) => obj === anchor) : -1;
			if (~insertIndex) parentInstance.__tres.objects.splice(insertIndex, 0, childInstance);
			else parentInstance.__tres.objects.push(childInstance);
		}
	}
	/**
	* @param node – the node root to remove
	* @param dispose – the disposal type
	*/
	function remove(node, dispose) {
		if (!node) return;
		if (isTextNode(node) || isCommentNode(node)) {
			const parent = node.__tres.parent;
			if (parent?.__tres?.objects) filterInPlace(parent.__tres.objects, (obj) => obj !== node);
			node.__tres.parent = null;
			return;
		}
		dispose = isUndefined$1(dispose) ? "default" : dispose;
		const userDispose = node.__tres?.dispose;
		if (!isUndefined$1(userDispose)) if (userDispose === null) dispose = false;
		else dispose = userDispose;
		const isPrimitive = node.__tres?.primitive;
		const shouldDispose = dispose === "default" ? !isPrimitive : !!dispose;
		if (node.__tres && "objects" in node.__tres) [...node.__tres.objects].forEach((obj) => remove(obj, dispose));
		if (shouldDispose) {
			if (node.children) [...node.children].forEach((child) => remove(child, dispose));
		}
		doRemoveDetach(node, context);
		doRemoveDeregister(node, context);
		if (shouldDispose && !isScene(node)) {
			if (isFunction(dispose)) dispose(node);
			else if (isFunction(node.dispose)) try {
				node.dispose();
			} catch (e) {}
		}
		if ("__tres" in node) delete node.__tres;
	}
	function patchProp(node, prop, prevValue, nextValue) {
		if (!node) return;
		let root = node;
		const key = prop;
		if (node.__tres) node.__tres.memoizedProps[prop] = nextValue;
		if (prop === "attach") {
			const maybeParent = node.__tres?.parent || node.parent;
			remove(node);
			prepareTresInstance(node, { attach: nextValue }, context);
			if (maybeParent) insert(node, maybeParent);
			return;
		}
		if (prop === "dispose") {
			if (!node.__tres) node = prepareTresInstance(node, {}, context);
			node.__tres.dispose = nextValue;
			return;
		}
		if (isSupportedPointerEvent(prop) && isFunction(nextValue)) node.addEventListener(pointerEventsMapVueToThree[prop], nextValue);
		let finalKey = camel(key);
		let target = root?.[finalKey];
		if (key === "args") {
			const prevNode = node;
			const prevArgs = prevValue ?? [];
			const args = nextValue ?? [];
			const instanceName = node.__tres?.type || node.type;
			if (instanceName && prevArgs.length && !isEqual(prevArgs, args)) {
				const newInstance = new catalogue.value[instanceName](...nextValue);
				Object.entries(Object.getOwnPropertyDescriptors(newInstance)).forEach(([key$1, descriptor]) => {
					if (!descriptor.writable && !descriptor.set) return;
					if (key$1 in prevNode) try {
						prevNode[key$1] = newInstance[key$1];
					} catch (e) {
						console.warn(`Could not set property ${key$1} on ${instanceName}:`, e);
					}
				});
				root = prevNode;
			}
			return;
		}
		if (root.type === "BufferGeometry") {
			if (key === "args") return;
			root.setAttribute(camel(key), new BufferAttribute(...nextValue));
			return;
		}
		if (key.includes("-") && target === void 0) {
			const resolved = resolve(root, key);
			target = resolved.target;
			root = resolved.target;
			finalKey = resolved.key;
			if (target && finalKey) {
				target[finalKey] = nextValue;
				if (isTresCamera(node)) node.updateProjectionMatrix();
				invalidateInstance(node);
				return;
			}
		}
		let value = nextValue;
		if (value === "") value = true;
		if (isFunction(target)) {
			if (!isSupportedPointerEvent(prop)) if (Array.isArray(value)) node[finalKey](...value);
			else node[finalKey](value);
			if (finalKey.startsWith("on") && isFunction(value)) root[finalKey] = value;
			return;
		}
		if (isLayers(target) && isLayers(value)) target.mask = value.mask;
		else if (isColor(target) && isColorRepresentation(value)) target.set(value);
		else if (isCopyable(target) && isClassInstance(value) && target.constructor === value.constructor) target.copy(value);
		else if (isVectorLike(target) && Array.isArray(value)) if ("fromArray" in target && typeof target.fromArray === "function") target.fromArray(value);
		else target.set(...value);
		else if (isVectorLike(target) && typeof value === "number") if ("setScalar" in target && typeof target.setScalar === "function") target.setScalar(value);
		else target.set(value);
		else root[finalKey] = value;
		if (isTresCamera(node)) node.updateProjectionMatrix();
		invalidateInstance(node);
	}
	function parentNode(node) {
		return node?.__tres?.parent || null;
	}
	function nextSibling(node) {
		if (!node || !("__tres" in node)) return null;
		const siblings = parentNode(node)?.__tres?.objects || [];
		const index = siblings.findIndex((sibling) => sibling === node);
		if (index < 0 || index >= siblings.length - 1) return null;
		return siblings[index + 1];
	}
	const noop = () => {};
	return {
		insert,
		remove,
		createElement,
		patchProp,
		parentNode,
		createText: createTextNode,
		createComment: createCommentNode,
		setText: noop,
		setElementText: noop,
		nextSibling,
		querySelector: noop,
		setScopeId: noop,
		cloneNode: noop,
		insertStaticContent: noop
	};
};
var QUEUEABLE_MESSAGE_TYPES = ["asset-load"];
/**
* Messenger class for communicating with Tres DevTools
* This class will be attached to window.__TRES__DEVTOOLS__
*/
var DevtoolsMessenger = class {
	subscribers = /* @__PURE__ */ new Set();
	messageQueue = [];
	maxQueueSize = 100;
	/**
	* Send a message to devtools subscribers
	* If no subscribers are available, only queueable message types are queued
	*/
	send(type, data) {
		const message = {
			type,
			data,
			timestamp: Date.now()
		};
		if (this.subscribers.size > 0) this.subscribers.forEach((subscriber) => subscriber(message));
		else if (QUEUEABLE_MESSAGE_TYPES.includes(type)) this.queueMessage(message);
	}
	/**
	* Queue a message for later delivery
	*/
	queueMessage(message) {
		this.messageQueue.push(message);
		if (this.messageQueue.length > this.maxQueueSize) this.messageQueue.shift();
	}
	/**
	* Flush all queued messages to current subscribers
	*/
	flushQueue() {
		if (this.messageQueue.length === 0 || this.subscribers.size === 0) return;
		this.messageQueue.forEach((message) => {
			this.subscribers.forEach((subscriber) => subscriber(message));
		});
		this.messageQueue = [];
	}
	/**
	* Subscribe to devtools messages
	* When a new subscriber is added, all queued messages (asset-load events) are immediately delivered
	*/
	subscribe(subscriber) {
		this.subscribers.add(subscriber);
		this.flushQueue();
		return () => {
			this.subscribers.delete(subscriber);
		};
	}
	/**
	* Check if there are any subscribers
	*/
	get hasSubscribers() {
		return this.subscribers.size > 0;
	}
	/**
	* Get the current queue size
	*/
	get queueSize() {
		return this.messageQueue.length;
	}
	/**
	* Clear all queued messages
	*/
	clearQueue() {
		this.messageQueue = [];
	}
};
/**
* Shows a toast or console.log
*
* @param message - message to log
* @param type - different color of the tooltip
*/
function toastMessage(message, type) {
	const tresMessage = `▲ ■ ●${message}`;
	if (typeof __VUE_DEVTOOLS_TOAST__ === "function") __VUE_DEVTOOLS_TOAST__(tresMessage, type);
	else if (type === "error") console.error(tresMessage);
	else if (type === "warn") console.warn(tresMessage);
	else console.log(tresMessage);
}
function __VUE_DEVTOOLS_TOAST__(tresMessage, type) {
	throw new Error(tresMessage + type);
}
function calculateMemoryUsage(object) {
	let totalMemory = 0;
	object.traverse((node) => {
		if (isMesh(node) && node.type !== "HightlightMesh") {
			const geometry = node.geometry;
			const verticesMemory = geometry.attributes.position.count * 3 * Float32Array.BYTES_PER_ELEMENT;
			const facesMemory = geometry.index ? geometry.index.count * Uint32Array.BYTES_PER_ELEMENT : 0;
			const normalsMemory = geometry.attributes.normal ? geometry.attributes.normal.count * 3 * Float32Array.BYTES_PER_ELEMENT : 0;
			const uvsMemory = geometry.attributes.uv ? geometry.attributes.uv.count * 2 * Float32Array.BYTES_PER_ELEMENT : 0;
			const geometryMemory = verticesMemory + facesMemory + normalsMemory + uvsMemory;
			totalMemory += geometryMemory;
		}
	});
	return totalMemory;
}
function boundedPush(arr, value, max) {
	arr.push(value);
	if (arr.length > max) arr.shift();
}
function bytesToKB(bytes) {
	return (bytes / 1024).toFixed(2);
}
function setupTresDevtools(ctx) {
	if (!ctx) return;
	if (typeof window !== "undefined" && !window.__TRES__DEVTOOLS__) window.__TRES__DEVTOOLS__ = new DevtoolsMessenger();
	const performanceState = {
		maxFrames: 160,
		fps: {
			value: 0,
			accumulator: []
		},
		memory: {
			currentMem: 0,
			allocatedMem: 0,
			accumulator: []
		}
	};
	const updateInterval = 100;
	const fps = useFps({ every: updateInterval });
	const { isSupported, memory } = useMemory({ interval: updateInterval });
	const maxFrames = 160;
	let lastUpdateTime = performance.now();
	let accumulatedTime = 0;
	const interval = 1;
	const updatePerformanceData = ({ timestamp }) => {
		if (ctx.scene.value) performanceState.memory.allocatedMem = calculateMemoryUsage(ctx.scene.value);
		if (timestamp - lastUpdateTime >= updateInterval) {
			lastUpdateTime = timestamp;
			boundedPush(performanceState.fps.accumulator, fps.value, maxFrames);
			performanceState.fps.value = fps.value;
			if (isSupported.value && memory.value?.usedJSHeapSize) {
				boundedPush(performanceState.memory.accumulator, memory.value.usedJSHeapSize / 1024 / 1024, maxFrames);
				if (performanceState.memory.accumulator.length > 0) performanceState.memory.currentMem = performanceState.memory.accumulator.reduce((a, b) => a + b, 0) / performanceState.memory.accumulator.length;
			}
		}
	};
	const { pause } = useRafFn(({ delta }) => {
		if (!window.__TRES__DEVTOOLS__) return;
		updatePerformanceData({ timestamp: performance.now() });
		accumulatedTime += delta;
		if (accumulatedTime >= interval) {
			window.__TRES__DEVTOOLS__.send("context", ctx);
			window.__TRES__DEVTOOLS__.send("performance", performanceState);
			accumulatedTime = 0;
		}
	}, { immediate: true });
	onUnmounted(() => {
		pause();
	});
}
/**
* Recursively searches for an Object3D with the specified UUID within a Three.js scene graph.
*
* @param node - The root Object3D to start searching from
* @param uuid - The unique identifier of the object to find
* @returns The Object3D with the matching UUID, or undefined if not found
*/
var getObjectByUuid = (node, uuid) => {
	if (node.uuid === uuid) return node;
	for (const child of node.children) {
		const found = getObjectByUuid(child, uuid);
		if (found) return found;
	}
};
var HightlightMesh = class extends Mesh {
	type = "HightlightMesh";
	createTime;
	constructor(...args) {
		super(...args);
		this.createTime = Date.now();
	}
	onBeforeRender() {
		const time = (Date.now() - this.createTime) / 1e3;
		const scaleFactor = 1 + .07 * Math.sin(2.5 * time);
		this.scale.set(scaleFactor, scaleFactor, scaleFactor);
	}
};
/**
* Creates a node representation of a Three.js object for the inspector tree
* @param object - The Three.js object to create a node for
* @returns A SceneGraphObject representing the Three.js object with relevant metadata
*/
var createNode = (object) => {
	const node = {
		id: `scene-${object.uuid}`,
		label: object.type,
		children: [],
		tags: []
	};
	if (object.name !== "") node.tags.push({
		label: object.name,
		textColor: 5750629,
		backgroundColor: 15793395
	});
	const memory = calculateMemoryUsage(object);
	if (memory > 0) node.tags.push({
		label: `${bytesToKB(memory)} KB`,
		textColor: 15707189,
		backgroundColor: 16775644,
		tooltip: "Memory usage"
	});
	if (object.type.includes("Light")) {
		if (isLight(object)) node.tags.push({
			label: `${object.intensity}`,
			textColor: 9738662,
			backgroundColor: 16316922,
			tooltip: "Intensity"
		});
		node.tags.push({
			label: `#${new Color(object.color).getHexString()}`,
			textColor: 9738662,
			backgroundColor: 16316922,
			tooltip: "Color"
		});
	}
	if (object.type.includes("Camera")) {
		node.tags.push({
			label: `${object.fov}°`,
			textColor: 9738662,
			backgroundColor: 16316922,
			tooltip: "Field of view"
		});
		node.tags.push({
			label: `x: ${Math.round(object.position.x)} y: ${Math.round(object.position.y)} z: ${Math.round(object.position.z)}`,
			textColor: 9738662,
			backgroundColor: 16316922,
			tooltip: "Position"
		});
	}
	return node;
};
/**
* Creates a context node for the inspector tree
* @param key - The key identifier for the context node
* @param uuid - The unique identifier for the context
* @param parentKey - Optional parent key for nested context nodes
* @returns A SceneGraphObject representing the context node
*/
function createContextNode(key, uuid, parentKey = "") {
	return {
		id: `context-${uuid}-${parentKey ? `${parentKey}.${key}` : key}`,
		label: key,
		children: [],
		tags: []
	};
}
/**
* Recursively builds a graph representation of Three.js objects for the inspector
* @param object - The root Three.js object to build the graph from
* @param node - The current node in the graph being built
* @param filter - Optional filter string to filter objects by type or name
*/
function buildGraph$1(object, node, filter = "") {
	object.children.forEach((child) => {
		if (child.type === "HightlightMesh") return;
		if (filter && !child.type.includes(filter) && !child.name.includes(filter)) return;
		const childNode = createNode(child);
		node.children.push(childNode);
		buildGraph$1(child, childNode, filter);
	});
}
/**
* Recursively builds a graph representation of context objects for the inspector
* @param object - The root object to build the context graph from
* @param node - The current node in the graph being built
* @param visited - WeakSet to track visited objects and prevent circular references
* @param depth - Current depth in the object tree
* @param maxDepth - Maximum depth to traverse
* @param contextUuid - Optional UUID for the context
* @param parentKey - Optional parent key for nested objects
*/
function buildContextGraph(object, node, visited = /* @__PURE__ */ new WeakSet(), depth = 0, maxDepth = 4, contextUuid, parentKey = "") {
	if (depth >= maxDepth || !object || visited.has(object)) return;
	const uuid = depth === 0 ? object?.scene?.value?.uuid || Math.random().toString(36).slice(2, 11) : contextUuid;
	visited.add(object);
	Object.entries(object).forEach(([key, value]) => {
		if (key.startsWith("_") || typeof value === "function") return;
		const chainedKey = parentKey ? `${parentKey}.${key}` : key;
		const childNode = createContextNode(key, uuid, parentKey);
		if (key === "scene") return;
		if (isRef$1(value)) {
			childNode.tags.push({
				label: `Ref<${typeof value.value}>`,
				textColor: 4372611,
				backgroundColor: 15793395
			});
			if (value.value && typeof value.value === "object") buildContextGraph(value.value, childNode, visited, depth + 1, maxDepth, uuid, chainedKey);
			else childNode.label = `${key}: ${JSON.stringify(value.value)}`;
		} else if (value && typeof value === "object" && !Array.isArray(value)) if (Object.keys(value).length > 0) if (visited.has(value)) childNode.tags.push({
			label: "Circular",
			textColor: 16711680,
			backgroundColor: 16773360
		});
		else buildContextGraph(value, childNode, visited, depth + 1, maxDepth, uuid, chainedKey);
		else childNode.label = `${key}: {}`;
		else if (Array.isArray(value)) {
			childNode.label = `${key}: Array(${value.length})`;
			childNode.tags.push({
				label: `length: ${value.length}`,
				textColor: 9738662,
				backgroundColor: 16316922
			});
		} else childNode.label = `${key}: ${JSON.stringify(value)}`;
		node.children.push(childNode);
	});
}
/**
* Handler for inspector tree updates
* @param tres - The TresContext instance
* @returns A function that handles inspector tree payload updates
*/
var inspectorTreeHandler = (tres) => (payload) => {
	if (payload.inspectorId === INSPECTOR_ID) {
		const root = createNode(tres.scene.value);
		buildGraph$1(tres.scene.value, root, payload.filter);
		const rootContext = {
			id: "context-root",
			label: "Context",
			children: [],
			tags: []
		};
		buildContextGraph(tres, rootContext);
		payload.rootNodes = [root, rootContext];
	}
};
/**
* Handler for inspector state updates
* @param tres - The TresContext instance
* @param options - Options for the handler
* @param options.highlightMesh - The currently highlighted mesh
* @param options.prevInstance - The previously selected instance
* @returns A function that handles inspector state payload updates
*/
var inspectorStateHandler = (tres, { highlightMesh, prevInstance }) => (payload) => {
	if (payload.inspectorId !== INSPECTOR_ID) return;
	const highlightMaterial = new MeshBasicMaterial({
		color: 11003607,
		transparent: true,
		opacity: .2,
		depthTest: false,
		side: 2
	});
	if (payload.nodeId.includes("scene")) {
		const match = payload.nodeId.match(/^scene-(.+)$/);
		const uuid = match ? match[1] : null;
		if (!uuid) return;
		const [instance] = tres.scene.value.getObjectsByProperty("uuid", uuid);
		if (!instance) return;
		if (prevInstance && highlightMesh && highlightMesh.parent) prevInstance.remove(highlightMesh);
		if (isMesh(instance)) {
			const newHighlightMesh = new HightlightMesh(instance.geometry.clone(), highlightMaterial);
			instance.add(newHighlightMesh);
			highlightMesh = newHighlightMesh;
			prevInstance = instance;
		}
		payload.state = { object: Object.entries(instance).map(([key, value]) => {
			if (key === "children") return {
				key,
				value: value.filter((child) => child.type !== "HightlightMesh")
			};
			return {
				key,
				value,
				editable: true
			};
		}).filter(({ key }) => {
			return key !== "parent";
		}) };
		if (isScene(instance)) {
			const sceneState = {
				...payload.state,
				state: [{
					key: "Scene Info",
					value: {
						objects: instance.children.length,
						memory: calculateMemoryUsage(instance),
						calls: tres.renderer.instance.info.render.calls,
						triangles: tres.renderer.instance.info.render.triangles,
						points: tres.renderer.instance.info.render.points,
						lines: tres.renderer.instance.info.render.lines
					}
				}]
			};
			if ("programs" in tres.renderer.instance.info) sceneState.state.push({
				key: "Programs",
				value: tres.renderer.instance.info.programs?.map((program) => ({
					...program,
					programName: program.name
				}))
			});
			payload.state = sceneState;
		}
	} else if (payload.nodeId.includes("context")) {
		const match = payload.nodeId.match(/^context-([^-]+(?:-[^-]+)*)-(.+)$/);
		const chainedKey = match ? match[2] : "context";
		if (!chainedKey || chainedKey === "context") {
			payload.state = { object: Object.entries(tres).filter(([key]) => !key.startsWith("_") && key !== "parent").map(([key, value$1]) => ({
				key,
				value: isRef$1(value$1) ? value$1.value : value$1,
				editable: false
			})) };
			return;
		}
		const parts = chainedKey.split(".");
		let value = tres;
		for (const part of parts) {
			if (!value || typeof value !== "object") break;
			value = isRef$1(value[part]) ? value[part].value : value[part];
		}
		if (value !== void 0) payload.state = { object: Object.entries(value).filter(([key]) => !key.startsWith("_") && key !== "parent").map(([key, val]) => {
			if (isRef$1(val)) return {
				key,
				value: val.value,
				editable: false
			};
			if (typeof val === "function") return {
				key,
				value: "ƒ()",
				editable: false
			};
			if (val && typeof val === "object") return {
				key,
				value: Array.isArray(val) ? `Array(${val.length})` : "Object",
				editable: false
			};
			return {
				key,
				value: val,
				editable: false
			};
		}) };
	}
};
var editSceneObject = (scene, objectUuid, propertyPath, value) => {
	const targetObject = getObjectByUuid(scene, objectUuid);
	if (!targetObject) {
		console.warn("Object with UUID not found in the scene.");
		return;
	}
	let currentProperty = targetObject;
	for (let i = 0; i < propertyPath.length - 1; i++) if (currentProperty[propertyPath[i]] !== void 0) currentProperty = currentProperty[propertyPath[i]];
	else {
		console.warn(`Property path is not valid: ${propertyPath.join(".")}`);
		return;
	}
	const lastProperty = propertyPath[propertyPath.length - 1];
	if (currentProperty[lastProperty] !== void 0) currentProperty[lastProperty] = value;
	else console.warn(`Property path is not valid: ${propertyPath.join(".")}`);
};
/**
* Handler for inspector state edits
* @param tres - The TresContext instance
* @returns A function that handles inspector state edit payload updates
*/
var inspectorEditStateHandler = (tres) => (payload) => {
	if (payload.inspectorId === INSPECTOR_ID) {
		if (payload.nodeId.includes("scene")) {
			const match = payload.nodeId.match(/^scene-(.+)$/);
			const uuid = match ? match[1] : null;
			if (!uuid) return;
			editSceneObject(tres.scene.value, uuid, payload.path, payload.state.value);
		}
	}
};
var INSPECTOR_ID = "tres:inspector";
function registerTresDevtools(app, tres) {
	const pluginDescriptor = {
		id: "dev.esm.tres",
		label: "TresJS 🪐",
		logo: "https://raw.githubusercontent.com/Tresjs/tres/main/public/favicon.svg",
		packageName: "tresjs",
		homepage: "https://docs.tresjs.org",
		app
	};
	const highlightMesh = null;
	const prevInstance = null;
	setupTresDevtools(tres);
	setupDevToolsPlugin(pluginDescriptor, (api) => {
		if (typeof api.now !== "function") toastMessage("You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.");
		api.addInspector({
			id: INSPECTOR_ID,
			label: "TresJS 🪐",
			icon: "account_tree",
			treeFilterPlaceholder: "Search instances"
		});
		setInterval(() => {
			api.sendInspectorTree(INSPECTOR_ID);
		}, 1e3);
		setInterval(() => {
			api.notifyComponentUpdate();
		}, 5e3);
		api.on.getInspectorTree(inspectorTreeHandler(tres));
		api.on.getInspectorState(inspectorStateHandler(tres, {
			highlightMesh,
			prevInstance
		}));
		api.on.editInspectorState(inspectorEditStateHandler(tres));
	});
}
var Context_default = /* @__PURE__ */ defineComponent({
	__name: "Context",
	props: {
		camera: {
			type: null,
			required: false
		},
		windowSize: {
			type: Boolean,
			required: false
		},
		fpsLimit: {
			type: Number,
			required: false
		},
		enableProvideBridge: {
			type: Boolean,
			required: false
		},
		customRendererOptions: {
			type: Object,
			required: false
		},
		antialias: {
			type: Boolean,
			required: false
		},
		stencil: {
			type: Boolean,
			required: false
		},
		depth: {
			type: Boolean,
			required: false
		},
		precision: {
			type: String,
			required: false
		},
		logarithmicDepthBuffer: {
			type: Boolean,
			required: false
		},
		preserveDrawingBuffer: {
			type: Boolean,
			required: false
		},
		powerPreference: {
			type: null,
			required: false
		},
		alpha: {
			type: Boolean,
			required: false
		},
		premultipliedAlpha: {
			type: Boolean,
			required: false
		},
		failIfMajorPerformanceCaveat: {
			type: Boolean,
			required: false
		},
		clearColor: {
			type: [
				Object,
				String,
				Number
			],
			required: false
		},
		clearAlpha: {
			type: Number,
			required: false
		},
		shadows: {
			type: Boolean,
			required: false
		},
		toneMapping: {
			type: null,
			required: false
		},
		shadowMapType: {
			type: null,
			required: false
		},
		useLegacyLights: {
			type: Boolean,
			required: false
		},
		outputColorSpace: {
			type: null,
			required: false
		},
		toneMappingExposure: {
			type: Number,
			required: false
		},
		renderMode: {
			type: String,
			required: false
		},
		dpr: {
			type: [Number, Array],
			required: false
		},
		renderer: {
			type: Function,
			required: false
		},
		canvas: {
			type: null,
			required: true
		}
	},
	emits: [
		"ready",
		"error",
		"pointermissed",
		"render",
		"beforeLoop",
		"loop",
		"click",
		"contextmenu",
		"pointermove",
		"pointerenter",
		"pointerleave",
		"pointerover",
		"pointerout",
		"dblclick",
		"pointerdown",
		"pointerup",
		"pointercancel",
		"lostpointercapture",
		"wheel"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const slots = useSlots();
		const scene = shallowRef(new Scene());
		const instance = getCurrentInstance();
		extend(three_module_exports);
		const createInternalComponent = (context$1, empty = false) => defineComponent({ setup() {
			const ctx = getCurrentInstance()?.appContext;
			if (ctx) ctx.app = instance?.appContext.app;
			const provides = {};
			function mergeProvides(currentInstance$1) {
				if (!currentInstance$1) return;
				if (currentInstance$1.parent) mergeProvides(currentInstance$1.parent);
				if (currentInstance$1.provides) Object.assign(provides, currentInstance$1.provides);
			}
			if (instance?.parent && props.enableProvideBridge) {
				mergeProvides(instance.parent);
				Reflect.ownKeys(provides).forEach((key) => {
					provide(key, provides[key]);
				});
			}
			provide(INJECTION_KEY, context$1);
			provide("extend", extend);
			if (typeof window !== "undefined" && ctx?.app) registerTresDevtools(ctx?.app, context$1);
			return () => h(Fragment, null, !empty ? slots.default() : []);
		} });
		const mountCustomRenderer = (context$1, empty = false) => {
			const InternalComponent = createInternalComponent(context$1, empty);
			const { render } = createRenderer(nodeOps({
				context: context$1,
				options: props.customRendererOptions
			}));
			render(h(InternalComponent), scene.value);
		};
		const dispose = (context$1, force = false) => {
			disposeObject3D(context$1.scene.value);
			if (force) {
				context$1.renderer.instance.dispose();
				if (context$1.renderer.instance instanceof WebGLRenderer) {
					context$1.renderer.instance.renderLists.dispose();
					context$1.renderer.instance.forceContextLoss();
				}
			}
			scene.value.__tres = {
				root: context$1,
				objects: [],
				isUnmounting: true
			};
		};
		const context = shallowRef(useTresContextProvider({
			scene: scene.value,
			canvas: props.canvas,
			fpsLimit: () => props.fpsLimit ?? Infinity,
			windowSize: props.windowSize ?? false,
			rendererOptions: props
		}));
		__expose({
			context,
			dispose: () => dispose(context.value, true)
		});
		const unmountCanvas = () => {
			const isTresScene = (value) => isScene(value) && "__tres" in value;
			if (isTresScene(scene.value)) scene.value.__tres.isUnmounting = true;
			mountCustomRenderer(context.value, true);
			dispose(context.value);
		};
		const { camera, renderer } = context.value;
		const { registerCamera, cameras, activeCamera, deregisterCamera } = camera;
		const addDefaultCamera = () => {
			const camera$1 = new PerspectiveCamera(45, window.innerWidth / window.innerHeight, .1, 1e3);
			camera$1.position.set(3, 3, 3);
			camera$1.lookAt(0, 0, 0);
			registerCamera(camera$1);
			const unwatch = watchEffect(() => {
				if (cameras.value.length >= 2) {
					camera$1.removeFromParent();
					deregisterCamera(camera$1);
					unwatch?.();
				}
			});
		};
		context.value.events.onPointerMissed((event) => {
			emit("pointermissed", event);
		});
		watch(() => props.camera, (newCamera, oldCamera) => {
			if (newCamera) registerCamera(toValue(newCamera), true);
			if (oldCamera) {
				toValue(oldCamera).removeFromParent();
				deregisterCamera(toValue(oldCamera));
			}
		}, { immediate: true });
		renderer.onRender(() => {
			if (context.value) emit("render", context.value);
		});
		renderer.loop.onLoop((loopContext) => {
			if (context.value) emit("loop", {
				...context.value,
				...loopContext
			});
		});
		renderer.loop.onBeforeLoop((loopContext) => {
			if (context.value) emit("beforeLoop", {
				...context.value,
				...loopContext
			});
		});
		renderer.onReady(() => {
			mountCustomRenderer(context.value, false);
			emit("ready", context.value);
			if (!activeCamera.value) addDefaultCamera();
		});
		renderer.onError((error) => {
			emit("error", error);
		});
		onMounted(async () => {
			await promiseTimeout(3e3);
			if (!context.value.sizes.width || !context.value.sizes.height.value) console.warn(`TresCanvas: The canvas has no area, so nothing can be rendered. Set it manually on the parent element or use the prop windowSize.`);
		});
		onUnmounted(unmountCanvas);
		return () => {};
	}
});
var _hoisted_1 = ["data-scene", "data-tres"];
var TresCanvas_default = /* @__PURE__ */ defineComponent({
	__name: "TresCanvas",
	props: {
		camera: {
			type: null,
			required: false
		},
		windowSize: {
			type: Boolean,
			required: false,
			default: void 0
		},
		fpsLimit: {
			type: Number,
			required: false
		},
		enableProvideBridge: {
			type: Boolean,
			required: false,
			default: true
		},
		customRendererOptions: {
			type: Object,
			required: false
		},
		antialias: {
			type: Boolean,
			required: false,
			default: true
		},
		stencil: {
			type: Boolean,
			required: false,
			default: void 0
		},
		depth: {
			type: Boolean,
			required: false,
			default: void 0
		},
		precision: {
			type: String,
			required: false
		},
		logarithmicDepthBuffer: {
			type: Boolean,
			required: false,
			default: void 0
		},
		preserveDrawingBuffer: {
			type: Boolean,
			required: false,
			default: void 0
		},
		powerPreference: {
			type: null,
			required: false
		},
		alpha: {
			type: Boolean,
			required: false,
			default: void 0
		},
		premultipliedAlpha: {
			type: Boolean,
			required: false
		},
		failIfMajorPerformanceCaveat: {
			type: Boolean,
			required: false,
			default: void 0
		},
		clearColor: {
			type: [
				Object,
				String,
				Number
			],
			required: false,
			default: "#000000"
		},
		clearAlpha: {
			type: Number,
			required: false,
			default: 1
		},
		shadows: {
			type: Boolean,
			required: false,
			default: void 0
		},
		toneMapping: {
			type: null,
			required: false,
			default: 4
		},
		shadowMapType: {
			type: null,
			required: false,
			default: 2
		},
		useLegacyLights: {
			type: Boolean,
			required: false,
			default: void 0
		},
		outputColorSpace: {
			type: null,
			required: false
		},
		toneMappingExposure: {
			type: Number,
			required: false
		},
		renderMode: {
			type: String,
			required: false,
			default: "always"
		},
		dpr: {
			type: [Number, Array],
			required: false
		},
		renderer: {
			type: Function,
			required: false
		}
	},
	emits: [
		"ready",
		"error",
		"pointermissed",
		"render",
		"beforeLoop",
		"loop",
		"click",
		"contextmenu",
		"pointermove",
		"pointerenter",
		"pointerleave",
		"pointerover",
		"pointerout",
		"dblclick",
		"pointerdown",
		"pointerup",
		"pointercancel",
		"lostpointercapture",
		"wheel"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const canvasRef = ref();
		const contextRef = shallowRef();
		__expose({
			get context() {
				return contextRef.value?.context;
			},
			dispose: () => contextRef.value?.dispose()
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("canvas", {
				ref_key: "canvasRef",
				ref: canvasRef,
				"data-scene": contextRef.value?.context?.scene.value.uuid,
				class: normalizeClass(_ctx.$attrs.class),
				"data-tres": `tresjs ${unref(version)}`,
				style: normalizeStyle({
					display: "block",
					width: "100%",
					height: "100%",
					position: __props.windowSize ? "fixed" : "relative",
					top: 0,
					left: 0,
					pointerEvents: "auto",
					touchAction: "none",
					..._ctx.$attrs.style
				})
			}, [canvasRef.value ? (openBlock(), createBlock(Context_default, mergeProps({
				key: 0,
				ref_key: "contextRef",
				ref: contextRef,
				canvas: canvasRef.value
			}, props, {
				onReady: _cache[0] || (_cache[0] = ($event) => emit("ready", $event)),
				onError: _cache[1] || (_cache[1] = ($event) => emit("error", $event)),
				onPointermissed: _cache[2] || (_cache[2] = ($event) => emit("pointermissed", $event)),
				onRender: _cache[3] || (_cache[3] = ($event) => emit("render", $event)),
				onBeforeLoop: _cache[4] || (_cache[4] = ($event) => emit("beforeLoop", $event)),
				onLoop: _cache[5] || (_cache[5] = ($event) => emit("loop", $event)),
				onClick: _cache[6] || (_cache[6] = ($event) => emit("click", $event)),
				onContextmenu: _cache[7] || (_cache[7] = ($event) => emit("contextmenu", $event)),
				onPointermove: _cache[8] || (_cache[8] = ($event) => emit("pointermove", $event)),
				onPointerenter: _cache[9] || (_cache[9] = ($event) => emit("pointerenter", $event)),
				onPointerleave: _cache[10] || (_cache[10] = ($event) => emit("pointerleave", $event)),
				onPointerover: _cache[11] || (_cache[11] = ($event) => emit("pointerover", $event)),
				onPointerout: _cache[12] || (_cache[12] = ($event) => emit("pointerout", $event)),
				onDblclick: _cache[13] || (_cache[13] = ($event) => emit("dblclick", $event)),
				onPointerdown: _cache[14] || (_cache[14] = ($event) => emit("pointerdown", $event)),
				onPointerup: _cache[15] || (_cache[15] = ($event) => emit("pointerup", $event)),
				onPointercancel: _cache[16] || (_cache[16] = ($event) => emit("pointercancel", $event)),
				onLostpointercapture: _cache[17] || (_cache[17] = ($event) => emit("lostpointercapture", $event)),
				onWheel: _cache[18] || (_cache[18] = ($event) => emit("wheel", $event))
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, ["canvas"])) : createCommentVNode("v-if", true)], 14, _hoisted_1);
		};
	}
});
var src_default = { install(app) {
	app.component("TresCanvas", TresCanvas_default);
} };
//#endregion
export { useTres as a, useLoop as i, extend as n, useTresContext as o, src_default as r, TresCanvas_default as t };
