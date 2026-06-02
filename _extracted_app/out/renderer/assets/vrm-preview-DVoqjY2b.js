import { G as onUnmounted, St as ref, ot as watch } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { $ as LinearSRGBColorSpace, At as SRGBColorSpace, B as Interpolant, Ct as PointsMaterial, E as Euler, Et as QuaternionKeyframeTrack, F as ImageLoader, Ft as Sphere, G as Line, H as InterpolateLinear, Ht as TextureLoader, I as InstancedBufferAttribute, J as LineLoop, Kt as UniformsUtils, L as InstancedMesh, M as Group, Mt as ShaderMaterial, Nt as Skeleton, O as FileLoader, P as ImageBitmapLoader, Pt as SkinnedMesh, Q as LinearMipmapNearestFilter, R as InterleavedBuffer, St as Points, T as DynamicDrawUsage, Tt as Quaternion, V as InterpolateDiscrete, Vt as Texture, X as LinearFilter, Xt as Vector3, Y as LineSegments, Yt as Vector2, Z as LinearMipmapLinearFilter, Zt as VectorKeyframeTrack, _ as Color, _t as Object3D, at as Matrix3, c as AnimationMixer, ct as MeshBasicMaterial, d as Bone, dt as MeshStandardMaterial, et as Loader, f as Box3, ft as MirroredRepeatWrapping, gt as NumberKeyframeTrack, h as ClampToEdgeWrapping, ht as NearestMipmapNearestFilter, i as WebGLRenderer, it as MathUtils, j as GLBufferAttribute, jt as Scene, kt as RepeatWrapping, l as AxesHelper, m as BufferGeometry, mt as NearestMipmapLinearFilter, n as UniformsLib, o as AmbientLight, ot as Matrix4, p as BufferAttribute, pt as NearestFilter, q as LineBasicMaterial, rt as Material, s as AnimationClip, st as Mesh, tt as LoaderUtils, ut as MeshPhysicalMaterial, v as ColorManagement, vt as OrthographicCamera, w as DirectionalLight, wt as PropertyBinding, xt as PointLight, yt as PerspectiveCamera, z as InterleavedBufferAttribute, zt as SpotLight } from "./three.module-DRKmVe_e.js";
import { o as useAsyncState } from "./dist-BtQB_GF6.js";
import { t as useAudioContext } from "./audio-vEBuLOxJ.js";
//#region ../../node_modules/.pnpm/@pixiv+three-vrm@3.5.2_@types+three@0.184.0_three@0.184.0/node_modules/@pixiv/three-vrm/lib/three-vrm.module.js
/*!
* @pixiv/three-vrm v3.5.2
* VRM file loader for three.js.
*
* Copyright (c) 2019-2026 pixiv Inc.
* @pixiv/three-vrm is distributed under MIT License
* https://github.com/pixiv/three-vrm/blob/release/LICENSE
*/
var __async$1 = (__this, __arguments, generator) => {
	return new Promise((resolve, reject) => {
		var fulfilled = (value) => {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		};
		var rejected = (value) => {
			try {
				step(generator.throw(value));
			} catch (e) {
				reject(e);
			}
		};
		var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
		step((generator = generator.apply(__this, __arguments)).next());
	});
};
var __async2$1 = (__this, __arguments, generator) => {
	return new Promise((resolve, reject) => {
		var fulfilled = (value) => {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		};
		var rejected = (value) => {
			try {
				step(generator.throw(value));
			} catch (e) {
				reject(e);
			}
		};
		var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
		step((generator = generator.apply(__this, __arguments)).next());
	});
};
var VRMExpression$1 = class extends Object3D {
	constructor(expressionName) {
		super();
		this.weight = 0;
		this.isBinary = false;
		this.overrideBlink = "none";
		this.overrideLookAt = "none";
		this.overrideMouth = "none";
		this._binds = [];
		this.name = `VRMExpression_${expressionName}`;
		this.expressionName = expressionName;
		this.type = "VRMExpression";
		this.visible = false;
	}
	/**
	* Binds that this expression influences.
	*/
	get binds() {
		return this._binds;
	}
	/**
	* A value represents how much it should override blink expressions.
	* `0.0` == no override at all, `1.0` == completely block the expressions.
	*/
	get overrideBlinkAmount() {
		if (this.overrideBlink === "block") return 0 < this.outputWeight ? 1 : 0;
		else if (this.overrideBlink === "blend") return this.outputWeight;
		else return 0;
	}
	/**
	* A value represents how much it should override lookAt expressions.
	* `0.0` == no override at all, `1.0` == completely block the expressions.
	*/
	get overrideLookAtAmount() {
		if (this.overrideLookAt === "block") return 0 < this.outputWeight ? 1 : 0;
		else if (this.overrideLookAt === "blend") return this.outputWeight;
		else return 0;
	}
	/**
	* A value represents how much it should override mouth expressions.
	* `0.0` == no override at all, `1.0` == completely block the expressions.
	*/
	get overrideMouthAmount() {
		if (this.overrideMouth === "block") return 0 < this.outputWeight ? 1 : 0;
		else if (this.overrideMouth === "blend") return this.outputWeight;
		else return 0;
	}
	/**
	* An output weight of this expression, considering the {@link isBinary}.
	*/
	get outputWeight() {
		if (this.isBinary) return this.weight > .5 ? 1 : 0;
		return this.weight;
	}
	/**
	* Add an expression bind to the expression.
	*
	* @param bind A bind to add
	*/
	addBind(bind) {
		this._binds.push(bind);
	}
	/**
	* Delete an expression bind from the expression.
	*
	* @param bind A bind to delete
	*/
	deleteBind(bind) {
		const index = this._binds.indexOf(bind);
		if (index >= 0) this._binds.splice(index, 1);
	}
	/**
	* Apply weight to every assigned blend shapes.
	* Should be called every frame.
	*/
	applyWeight(options) {
		var _a;
		let actualWeight = this.outputWeight;
		actualWeight *= (_a = options == null ? void 0 : options.multiplier) != null ? _a : 1;
		if (this.isBinary && actualWeight < 1) actualWeight = 0;
		this._binds.forEach((bind) => bind.applyWeight(actualWeight));
	}
	/**
	* Clear previously assigned blend shapes.
	*/
	clearAppliedWeight() {
		this._binds.forEach((bind) => bind.clearAppliedWeight());
	}
};
function extractPrimitivesInternal$1(gltf, nodeIndex, node) {
	var _a, _b;
	const json = gltf.parser.json;
	const schemaNode = (_a = json.nodes) == null ? void 0 : _a[nodeIndex];
	if (schemaNode == null) {
		console.warn(`extractPrimitivesInternal: Attempt to use nodes[${nodeIndex}] of glTF but the node doesn't exist`);
		return null;
	}
	const meshIndex = schemaNode.mesh;
	if (meshIndex == null) return null;
	const schemaMesh = (_b = json.meshes) == null ? void 0 : _b[meshIndex];
	if (schemaMesh == null) {
		console.warn(`extractPrimitivesInternal: Attempt to use meshes[${meshIndex}] of glTF but the mesh doesn't exist`);
		return null;
	}
	const primitiveCount = schemaMesh.primitives.length;
	const primitives = [];
	node.traverse((object) => {
		if (primitives.length < primitiveCount) {
			if (object.isMesh) primitives.push(object);
		}
	});
	return primitives;
}
function gltfExtractPrimitivesFromNode$1(gltf, nodeIndex) {
	return __async2$1(this, null, function* () {
		return extractPrimitivesInternal$1(gltf, nodeIndex, yield gltf.parser.getDependency("node", nodeIndex));
	});
}
function gltfExtractPrimitivesFromNodes(gltf) {
	return __async2$1(this, null, function* () {
		const nodes = yield gltf.parser.getDependencies("node");
		const map = /* @__PURE__ */ new Map();
		nodes.forEach((node, index) => {
			const result = extractPrimitivesInternal$1(gltf, index, node);
			if (result != null) map.set(index, result);
		});
		return map;
	});
}
var VRMExpressionPresetName$1 = {
	Aa: "aa",
	Ih: "ih",
	Ou: "ou",
	Ee: "ee",
	Oh: "oh",
	Blink: "blink",
	Happy: "happy",
	Angry: "angry",
	Sad: "sad",
	Relaxed: "relaxed",
	LookUp: "lookUp",
	Surprised: "surprised",
	LookDown: "lookDown",
	LookLeft: "lookLeft",
	LookRight: "lookRight",
	BlinkLeft: "blinkLeft",
	BlinkRight: "blinkRight",
	Neutral: "neutral"
};
function saturate$1(value) {
	return Math.max(Math.min(value, 1), 0);
}
var VRMExpressionManager$1 = class _VRMExpressionManager {
	/**
	* Create a new {@link VRMExpressionManager}.
	*/
	constructor() {
		this.blinkExpressionNames = [
			"blink",
			"blinkLeft",
			"blinkRight"
		];
		this.lookAtExpressionNames = [
			"lookLeft",
			"lookRight",
			"lookUp",
			"lookDown"
		];
		this.mouthExpressionNames = [
			"aa",
			"ee",
			"ih",
			"oh",
			"ou"
		];
		this._expressions = [];
		this._expressionMap = {};
	}
	get expressions() {
		return this._expressions.concat();
	}
	get expressionMap() {
		return Object.assign({}, this._expressionMap);
	}
	/**
	* A map from name to expression, but excluding custom expressions.
	*/
	get presetExpressionMap() {
		const result = {};
		const presetNameSet = new Set(Object.values(VRMExpressionPresetName$1));
		Object.entries(this._expressionMap).forEach(([name, expression]) => {
			if (presetNameSet.has(name)) result[name] = expression;
		});
		return result;
	}
	/**
	* A map from name to expression, but excluding preset expressions.
	*/
	get customExpressionMap() {
		const result = {};
		const presetNameSet = new Set(Object.values(VRMExpressionPresetName$1));
		Object.entries(this._expressionMap).forEach(([name, expression]) => {
			if (!presetNameSet.has(name)) result[name] = expression;
		});
		return result;
	}
	/**
	* Copy the given {@link VRMExpressionManager} into this one.
	* @param source The {@link VRMExpressionManager} you want to copy
	* @returns this
	*/
	copy(source) {
		this._expressions.concat().forEach((expression) => {
			this.unregisterExpression(expression);
		});
		source._expressions.forEach((expression) => {
			this.registerExpression(expression);
		});
		this.blinkExpressionNames = source.blinkExpressionNames.concat();
		this.lookAtExpressionNames = source.lookAtExpressionNames.concat();
		this.mouthExpressionNames = source.mouthExpressionNames.concat();
		return this;
	}
	/**
	* Returns a clone of this {@link VRMExpressionManager}.
	* @returns Copied {@link VRMExpressionManager}
	*/
	clone() {
		return new _VRMExpressionManager().copy(this);
	}
	/**
	* Return a registered expression.
	* If it cannot find an expression, it will return `null` instead.
	*
	* @param name Name or preset name of the expression
	*/
	getExpression(name) {
		var _a;
		return (_a = this._expressionMap[name]) != null ? _a : null;
	}
	/**
	* Register an expression.
	*
	* @param expression {@link VRMExpression} that describes the expression
	*/
	registerExpression(expression) {
		this._expressions.push(expression);
		this._expressionMap[expression.expressionName] = expression;
	}
	/**
	* Unregister an expression.
	*
	* @param expression The expression you want to unregister
	*/
	unregisterExpression(expression) {
		const index = this._expressions.indexOf(expression);
		if (index === -1) console.warn("VRMExpressionManager: The specified expressions is not registered");
		this._expressions.splice(index, 1);
		delete this._expressionMap[expression.expressionName];
	}
	/**
	* Get the current weight of the specified expression.
	* If it doesn't have an expression of given name, it will return `null` instead.
	*
	* @param name Name of the expression
	*/
	getValue(name) {
		var _a;
		const expression = this.getExpression(name);
		return (_a = expression == null ? void 0 : expression.weight) != null ? _a : null;
	}
	/**
	* Set a weight to the specified expression.
	*
	* @param name Name of the expression
	* @param weight Weight
	*/
	setValue(name, weight) {
		const expression = this.getExpression(name);
		if (expression) expression.weight = saturate$1(weight);
	}
	/**
	* Reset weights of all expressions to `0.0`.
	*/
	resetValues() {
		this._expressions.forEach((expression) => {
			expression.weight = 0;
		});
	}
	/**
	* Get a track name of specified expression.
	* This track name is needed to manipulate its expression via keyframe animations.
	*
	* @example Manipulate an expression using keyframe animation
	* ```js
	* const trackName = vrm.expressionManager.getExpressionTrackName( 'blink' );
	* const track = new THREE.NumberKeyframeTrack(
	*   name,
	*   [ 0.0, 0.5, 1.0 ], // times
	*   [ 0.0, 1.0, 0.0 ] // values
	* );
	*
	* const clip = new THREE.AnimationClip(
	*   'blink', // name
	*   1.0, // duration
	*   [ track ] // tracks
	* );
	*
	* const mixer = new THREE.AnimationMixer( vrm.scene );
	* const action = mixer.clipAction( clip );
	* action.play();
	* ```
	*
	* @param name Name of the expression
	*/
	getExpressionTrackName(name) {
		const expression = this.getExpression(name);
		return expression ? `${expression.name}.weight` : null;
	}
	/**
	* Update every expressions.
	*/
	update() {
		const weightMultipliers = this._calculateWeightMultipliers();
		this._expressions.forEach((expression) => {
			expression.clearAppliedWeight();
		});
		this._expressions.forEach((expression) => {
			let multiplier = 1;
			const name = expression.expressionName;
			if (this.blinkExpressionNames.indexOf(name) !== -1) multiplier *= weightMultipliers.blink;
			if (this.lookAtExpressionNames.indexOf(name) !== -1) multiplier *= weightMultipliers.lookAt;
			if (this.mouthExpressionNames.indexOf(name) !== -1) multiplier *= weightMultipliers.mouth;
			expression.applyWeight({ multiplier });
		});
	}
	/**
	* Calculate sum of override amounts to see how much we should multiply weights of certain expressions.
	*/
	_calculateWeightMultipliers() {
		let blink = 1;
		let lookAt = 1;
		let mouth = 1;
		this._expressions.forEach((expression) => {
			blink -= expression.overrideBlinkAmount;
			lookAt -= expression.overrideLookAtAmount;
			mouth -= expression.overrideMouthAmount;
		});
		blink = Math.max(0, blink);
		lookAt = Math.max(0, lookAt);
		mouth = Math.max(0, mouth);
		return {
			blink,
			lookAt,
			mouth
		};
	}
};
var VRMExpressionMaterialColorType$1 = {
	Color: "color",
	EmissionColor: "emissionColor",
	ShadeColor: "shadeColor",
	MatcapColor: "matcapColor",
	RimColor: "rimColor",
	OutlineColor: "outlineColor"
};
var v0ExpressionMaterialColorMap$1 = {
	_Color: VRMExpressionMaterialColorType$1.Color,
	_EmissionColor: VRMExpressionMaterialColorType$1.EmissionColor,
	_ShadeColor: VRMExpressionMaterialColorType$1.ShadeColor,
	_RimColor: VRMExpressionMaterialColorType$1.RimColor,
	_OutlineColor: VRMExpressionMaterialColorType$1.OutlineColor
};
var _color$1 = new Color();
var _VRMExpressionMaterialColorBind$1 = class _VRMExpressionMaterialColorBind2 {
	constructor({ material, type, targetValue, targetAlpha }) {
		this.material = material;
		this.type = type;
		this.targetValue = targetValue;
		this.targetAlpha = targetAlpha != null ? targetAlpha : 1;
		this._state = {
			color: this._initColorBindState(),
			alpha: this._initAlphaBindState()
		};
	}
	applyWeight(weight) {
		const { color, alpha } = this._state;
		if (color != null) {
			const { propertyName, deltaValue } = color;
			const target = this.material[propertyName];
			if (target != void 0) target.add(_color$1.copy(deltaValue).multiplyScalar(weight));
		}
		if (alpha != null) {
			const { propertyName, deltaValue } = alpha;
			if (this.material[propertyName] != void 0) this.material[propertyName] += deltaValue * weight;
		}
	}
	clearAppliedWeight() {
		const { color, alpha } = this._state;
		if (color != null) {
			const { propertyName, initialValue } = color;
			const target = this.material[propertyName];
			if (target != void 0) target.copy(initialValue);
		}
		if (alpha != null) {
			const { propertyName, initialValue } = alpha;
			if (this.material[propertyName] != void 0) this.material[propertyName] = initialValue;
		}
	}
	_initColorBindState() {
		var _a, _b, _c;
		const { material, type, targetValue } = this;
		const propertyNameMap = this._getPropertyNameMap();
		const propertyName = (_b = (_a = propertyNameMap == null ? void 0 : propertyNameMap[type]) == null ? void 0 : _a[0]) != null ? _b : null;
		if (propertyName == null) {
			console.warn(`Tried to add a material color bind to the material ${(_c = material.name) != null ? _c : "(no name)"}, the type ${type} but the material or the type is not supported.`);
			return null;
		}
		const initialValue = material[propertyName].clone();
		return {
			propertyName,
			initialValue,
			deltaValue: new Color(targetValue.r - initialValue.r, targetValue.g - initialValue.g, targetValue.b - initialValue.b)
		};
	}
	_initAlphaBindState() {
		var _a, _b, _c;
		const { material, type, targetAlpha } = this;
		const propertyNameMap = this._getPropertyNameMap();
		const propertyName = (_b = (_a = propertyNameMap == null ? void 0 : propertyNameMap[type]) == null ? void 0 : _a[1]) != null ? _b : null;
		if (propertyName == null && targetAlpha !== 1) {
			console.warn(`Tried to add a material alpha bind to the material ${(_c = material.name) != null ? _c : "(no name)"}, the type ${type} but the material or the type does not support alpha.`);
			return null;
		}
		if (propertyName == null) return null;
		const initialValue = material[propertyName];
		return {
			propertyName,
			initialValue,
			deltaValue: targetAlpha - initialValue
		};
	}
	_getPropertyNameMap() {
		var _a, _b;
		return (_b = (_a = Object.entries(_VRMExpressionMaterialColorBind2._propertyNameMapMap).find(([distinguisher]) => {
			return this.material[distinguisher] === true;
		})) == null ? void 0 : _a[1]) != null ? _b : null;
	}
};
_VRMExpressionMaterialColorBind$1._propertyNameMapMap = {
	isMeshStandardMaterial: {
		color: ["color", "opacity"],
		emissionColor: ["emissive", null]
	},
	isMeshBasicMaterial: { color: ["color", "opacity"] },
	isMToonMaterial: {
		color: ["color", "opacity"],
		emissionColor: ["emissive", null],
		outlineColor: ["outlineColorFactor", null],
		matcapColor: ["matcapFactor", null],
		rimColor: ["parametricRimColorFactor", null],
		shadeColor: ["shadeColorFactor", null]
	}
};
var VRMExpressionMaterialColorBind$1 = _VRMExpressionMaterialColorBind$1;
var VRMExpressionMorphTargetBind$1 = class {
	constructor({ primitives, index, weight }) {
		this.primitives = primitives;
		this.index = index;
		this.weight = weight;
	}
	applyWeight(weight) {
		this.primitives.forEach((mesh) => {
			var _a;
			if (((_a = mesh.morphTargetInfluences) == null ? void 0 : _a[this.index]) != null) mesh.morphTargetInfluences[this.index] += this.weight * weight;
		});
	}
	clearAppliedWeight() {
		this.primitives.forEach((mesh) => {
			var _a;
			if (((_a = mesh.morphTargetInfluences) == null ? void 0 : _a[this.index]) != null) mesh.morphTargetInfluences[this.index] = 0;
		});
	}
};
var _v2$1 = new Vector2();
var _VRMExpressionTextureTransformBind$1 = class _VRMExpressionTextureTransformBind2 {
	constructor({ material, scale, offset }) {
		var _a, _b;
		this.material = material;
		this.scale = scale;
		this.offset = offset;
		const propertyNames = (_a = Object.entries(_VRMExpressionTextureTransformBind2._propertyNamesMap).find(([distinguisher]) => {
			return material[distinguisher] === true;
		})) == null ? void 0 : _a[1];
		if (propertyNames == null) {
			console.warn(`Tried to add a texture transform bind to the material ${(_b = material.name) != null ? _b : "(no name)"} but the material is not supported.`);
			this._properties = [];
		} else {
			this._properties = [];
			propertyNames.forEach((propertyName) => {
				var _a2;
				const texture = (_a2 = material[propertyName]) == null ? void 0 : _a2.clone();
				if (!texture) return null;
				material[propertyName] = texture;
				const initialOffset = texture.offset.clone();
				const initialScale = texture.repeat.clone();
				const deltaOffset = offset.clone().sub(initialOffset);
				const deltaScale = scale.clone().sub(initialScale);
				this._properties.push({
					name: propertyName,
					initialOffset,
					deltaOffset,
					initialScale,
					deltaScale
				});
			});
		}
	}
	applyWeight(weight) {
		this._properties.forEach((property) => {
			const target = this.material[property.name];
			if (target === void 0) return;
			target.offset.add(_v2$1.copy(property.deltaOffset).multiplyScalar(weight));
			target.repeat.add(_v2$1.copy(property.deltaScale).multiplyScalar(weight));
		});
	}
	clearAppliedWeight() {
		this._properties.forEach((property) => {
			const target = this.material[property.name];
			if (target === void 0) return;
			target.offset.copy(property.initialOffset);
			target.repeat.copy(property.initialScale);
		});
	}
};
_VRMExpressionTextureTransformBind$1._propertyNamesMap = {
	isMeshStandardMaterial: [
		"map",
		"emissiveMap",
		"bumpMap",
		"normalMap",
		"displacementMap",
		"roughnessMap",
		"metalnessMap",
		"alphaMap"
	],
	isMeshBasicMaterial: [
		"map",
		"specularMap",
		"alphaMap"
	],
	isMToonMaterial: [
		"map",
		"normalMap",
		"emissiveMap",
		"shadeMultiplyTexture",
		"rimMultiplyTexture",
		"outlineWidthMultiplyTexture",
		"uvAnimationMaskTexture"
	]
};
var VRMExpressionTextureTransformBind$1 = _VRMExpressionTextureTransformBind$1;
var POSSIBLE_SPEC_VERSIONS$1 = /* @__PURE__ */ new Set(["1.0", "1.0-beta"]);
var _VRMExpressionLoaderPlugin$1 = class _VRMExpressionLoaderPlugin2 {
	get name() {
		return "VRMExpressionLoaderPlugin";
	}
	constructor(parser) {
		this.parser = parser;
	}
	afterRoot(gltf) {
		return __async2$1(this, null, function* () {
			gltf.userData.vrmExpressionManager = yield this._import(gltf);
		});
	}
	/**
	* Import a {@link VRMExpressionManager} from a VRM.
	*
	* @param gltf A parsed result of GLTF taken from GLTFLoader
	*/
	_import(gltf) {
		return __async2$1(this, null, function* () {
			const v1Result = yield this._v1Import(gltf);
			if (v1Result) return v1Result;
			const v0Result = yield this._v0Import(gltf);
			if (v0Result) return v0Result;
			return null;
		});
	}
	_v1Import(gltf) {
		return __async2$1(this, null, function* () {
			var _a, _b;
			const json = this.parser.json;
			if (!(((_a = json.extensionsUsed) == null ? void 0 : _a.indexOf("VRMC_vrm")) !== -1)) return null;
			const extension = (_b = json.extensions) == null ? void 0 : _b["VRMC_vrm"];
			if (!extension) return null;
			const specVersion = extension.specVersion;
			if (!POSSIBLE_SPEC_VERSIONS$1.has(specVersion)) {
				console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${specVersion}"`);
				return null;
			}
			const schemaExpressions = extension.expressions;
			if (!schemaExpressions) return null;
			const presetNameSet = new Set(Object.values(VRMExpressionPresetName$1));
			const nameSchemaExpressionMap = /* @__PURE__ */ new Map();
			if (schemaExpressions.preset != null) Object.entries(schemaExpressions.preset).forEach(([name, schemaExpression]) => {
				if (schemaExpression == null) return;
				if (!presetNameSet.has(name)) {
					console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${name}" detected. Ignoring the expression`);
					return;
				}
				nameSchemaExpressionMap.set(name, schemaExpression);
			});
			if (schemaExpressions.custom != null) Object.entries(schemaExpressions.custom).forEach(([name, schemaExpression]) => {
				if (presetNameSet.has(name)) {
					console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${name}". Ignoring the expression`);
					return;
				}
				nameSchemaExpressionMap.set(name, schemaExpression);
			});
			const manager = new VRMExpressionManager$1();
			yield Promise.all(Array.from(nameSchemaExpressionMap.entries()).map((_0) => __async2$1(this, [_0], function* ([name, schemaExpression]) {
				var _a2, _b2, _c, _d, _e, _f, _g;
				const expression = new VRMExpression$1(name);
				gltf.scene.add(expression);
				expression.isBinary = (_a2 = schemaExpression.isBinary) != null ? _a2 : false;
				expression.overrideBlink = (_b2 = schemaExpression.overrideBlink) != null ? _b2 : "none";
				expression.overrideLookAt = (_c = schemaExpression.overrideLookAt) != null ? _c : "none";
				expression.overrideMouth = (_d = schemaExpression.overrideMouth) != null ? _d : "none";
				(_e = schemaExpression.morphTargetBinds) == null || _e.forEach((bind) => __async2$1(this, null, function* () {
					var _a3;
					if (bind.node === void 0 || bind.index === void 0) return;
					const primitives = yield gltfExtractPrimitivesFromNode$1(gltf, bind.node);
					const morphTargetIndex = bind.index;
					if (!primitives.every((primitive) => Array.isArray(primitive.morphTargetInfluences) && morphTargetIndex < primitive.morphTargetInfluences.length)) {
						console.warn(`VRMExpressionLoaderPlugin: ${schemaExpression.name} attempts to index morph #${morphTargetIndex} but not found.`);
						return;
					}
					expression.addBind(new VRMExpressionMorphTargetBind$1({
						primitives,
						index: morphTargetIndex,
						weight: (_a3 = bind.weight) != null ? _a3 : 1
					}));
				}));
				if (schemaExpression.materialColorBinds || schemaExpression.textureTransformBinds) {
					const gltfMaterials = [];
					gltf.scene.traverse((object) => {
						const material = object.material;
						if (material) if (Array.isArray(material)) gltfMaterials.push(...material);
						else gltfMaterials.push(material);
					});
					(_f = schemaExpression.materialColorBinds) == null || _f.forEach((bind) => __async2$1(this, null, function* () {
						gltfMaterials.filter((material) => {
							var _a3;
							const materialIndex = (_a3 = this.parser.associations.get(material)) == null ? void 0 : _a3.materials;
							return bind.material === materialIndex;
						}).forEach((material) => {
							expression.addBind(new VRMExpressionMaterialColorBind$1({
								material,
								type: bind.type,
								targetValue: new Color().fromArray(bind.targetValue),
								targetAlpha: bind.targetValue[3]
							}));
						});
					}));
					(_g = schemaExpression.textureTransformBinds) == null || _g.forEach((bind) => __async2$1(this, null, function* () {
						gltfMaterials.filter((material) => {
							var _a3;
							const materialIndex = (_a3 = this.parser.associations.get(material)) == null ? void 0 : _a3.materials;
							return bind.material === materialIndex;
						}).forEach((material) => {
							var _a3, _b3;
							expression.addBind(new VRMExpressionTextureTransformBind$1({
								material,
								offset: new Vector2().fromArray((_a3 = bind.offset) != null ? _a3 : [0, 0]),
								scale: new Vector2().fromArray((_b3 = bind.scale) != null ? _b3 : [1, 1])
							}));
						});
					}));
				}
				manager.registerExpression(expression);
			})));
			return manager;
		});
	}
	_v0Import(gltf) {
		return __async2$1(this, null, function* () {
			var _a;
			const json = this.parser.json;
			const vrmExt = (_a = json.extensions) == null ? void 0 : _a.VRM;
			if (!vrmExt) return null;
			const schemaBlendShape = vrmExt.blendShapeMaster;
			if (!schemaBlendShape) return null;
			const manager = new VRMExpressionManager$1();
			const schemaBlendShapeGroups = schemaBlendShape.blendShapeGroups;
			if (!schemaBlendShapeGroups) return manager;
			const blendShapeNameSet = /* @__PURE__ */ new Set();
			yield Promise.all(schemaBlendShapeGroups.map((schemaGroup) => __async2$1(this, null, function* () {
				var _a2;
				const v0PresetName = schemaGroup.presetName;
				const v1PresetName = v0PresetName != null && _VRMExpressionLoaderPlugin2.v0v1PresetNameMap[v0PresetName] || null;
				const name = v1PresetName != null ? v1PresetName : schemaGroup.name;
				if (name == null) {
					console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");
					return;
				}
				if (blendShapeNameSet.has(name)) {
					console.warn(`VRMExpressionLoaderPlugin: An expression preset ${v0PresetName} has duplicated entries. Ignoring the expression`);
					return;
				}
				blendShapeNameSet.add(name);
				const expression = new VRMExpression$1(name);
				gltf.scene.add(expression);
				expression.isBinary = (_a2 = schemaGroup.isBinary) != null ? _a2 : false;
				if (schemaGroup.binds) schemaGroup.binds.forEach((bind) => __async2$1(this, null, function* () {
					var _a3;
					if (bind.mesh === void 0 || bind.index === void 0) return;
					const nodesUsingMesh = [];
					(_a3 = json.nodes) == null || _a3.forEach((node, i) => {
						if (node.mesh === bind.mesh) nodesUsingMesh.push(i);
					});
					const morphTargetIndex = bind.index;
					yield Promise.all(nodesUsingMesh.map((nodeIndex) => __async2$1(this, null, function* () {
						var _a4;
						const primitives = yield gltfExtractPrimitivesFromNode$1(gltf, nodeIndex);
						if (!primitives.every((primitive) => Array.isArray(primitive.morphTargetInfluences) && morphTargetIndex < primitive.morphTargetInfluences.length)) {
							console.warn(`VRMExpressionLoaderPlugin: ${schemaGroup.name} attempts to index ${morphTargetIndex}th morph but not found.`);
							return;
						}
						expression.addBind(new VRMExpressionMorphTargetBind$1({
							primitives,
							index: morphTargetIndex,
							weight: .01 * ((_a4 = bind.weight) != null ? _a4 : 100)
						}));
					})));
				}));
				const materialValues = schemaGroup.materialValues;
				if (materialValues && materialValues.length !== 0) materialValues.forEach((materialValue) => {
					if (materialValue.materialName === void 0 || materialValue.propertyName === void 0 || materialValue.targetValue === void 0) return;
					const materials = [];
					gltf.scene.traverse((object) => {
						if (object.material) {
							const material = object.material;
							if (Array.isArray(material)) materials.push(...material.filter((mtl) => (mtl.name === materialValue.materialName || mtl.name === materialValue.materialName + " (Outline)") && materials.indexOf(mtl) === -1));
							else if (material.name === materialValue.materialName && materials.indexOf(material) === -1) materials.push(material);
						}
					});
					const materialPropertyName = materialValue.propertyName;
					materials.forEach((material) => {
						if (materialPropertyName === "_MainTex_ST") {
							const scale = new Vector2(materialValue.targetValue[0], materialValue.targetValue[1]);
							const offset = new Vector2(materialValue.targetValue[2], materialValue.targetValue[3]);
							offset.y = 1 - offset.y - scale.y;
							expression.addBind(new VRMExpressionTextureTransformBind$1({
								material,
								scale,
								offset
							}));
							return;
						}
						const materialColorType = v0ExpressionMaterialColorMap$1[materialPropertyName];
						if (materialColorType) {
							expression.addBind(new VRMExpressionMaterialColorBind$1({
								material,
								type: materialColorType,
								targetValue: new Color().fromArray(materialValue.targetValue),
								targetAlpha: materialValue.targetValue[3]
							}));
							return;
						}
						console.warn(materialPropertyName + " is not supported");
					});
				});
				manager.registerExpression(expression);
			})));
			return manager;
		});
	}
};
_VRMExpressionLoaderPlugin$1.v0v1PresetNameMap = {
	a: "aa",
	e: "ee",
	i: "ih",
	o: "oh",
	u: "ou",
	blink: "blink",
	joy: "happy",
	angry: "angry",
	sorrow: "sad",
	fun: "relaxed",
	lookup: "lookUp",
	lookdown: "lookDown",
	lookleft: "lookLeft",
	lookright: "lookRight",
	blink_l: "blinkLeft",
	blink_r: "blinkRight",
	neutral: "neutral"
};
var VRMExpressionLoaderPlugin = _VRMExpressionLoaderPlugin$1;
var _VRMFirstPerson$1 = class _VRMFirstPerson2 {
	/**
	* Create a new VRMFirstPerson object.
	*
	* @param humanoid A {@link VRMHumanoid}
	* @param meshAnnotations A {@link VRMFirstPersonMeshAnnotation}
	*/
	constructor(humanoid, meshAnnotations) {
		this._firstPersonOnlyLayer = _VRMFirstPerson2.DEFAULT_FIRSTPERSON_ONLY_LAYER;
		this._thirdPersonOnlyLayer = _VRMFirstPerson2.DEFAULT_THIRDPERSON_ONLY_LAYER;
		this._initializedLayers = false;
		this.humanoid = humanoid;
		this.meshAnnotations = meshAnnotations;
	}
	/**
	* Copy the given {@link VRMFirstPerson} into this one.
	* {@link humanoid} must be same as the source one.
	* @param source The {@link VRMFirstPerson} you want to copy
	* @returns this
	*/
	copy(source) {
		if (this.humanoid !== source.humanoid) throw new Error("VRMFirstPerson: humanoid must be same in order to copy");
		this.meshAnnotations = source.meshAnnotations.map((annotation) => ({
			meshes: annotation.meshes.concat(),
			type: annotation.type
		}));
		return this;
	}
	/**
	* Returns a clone of this {@link VRMFirstPerson}.
	* @returns Copied {@link VRMFirstPerson}
	*/
	clone() {
		return new _VRMFirstPerson2(this.humanoid, this.meshAnnotations).copy(this);
	}
	/**
	* A camera layer represents `FirstPersonOnly` layer.
	* Note that **you must call {@link setup} first before you use the layer feature** or it does not work properly.
	*
	* The value is {@link DEFAULT_FIRSTPERSON_ONLY_LAYER} by default but you can change the layer by specifying via {@link setup} if you prefer.
	*
	* @see https://vrm.dev/en/univrm/api/univrm_use_firstperson/
	* @see https://threejs.org/docs/#api/en/core/Layers
	*/
	get firstPersonOnlyLayer() {
		return this._firstPersonOnlyLayer;
	}
	/**
	* A camera layer represents `ThirdPersonOnly` layer.
	* Note that **you must call {@link setup} first before you use the layer feature** or it does not work properly.
	*
	* The value is {@link DEFAULT_THIRDPERSON_ONLY_LAYER} by default but you can change the layer by specifying via {@link setup} if you prefer.
	*
	* @see https://vrm.dev/en/univrm/api/univrm_use_firstperson/
	* @see https://threejs.org/docs/#api/en/core/Layers
	*/
	get thirdPersonOnlyLayer() {
		return this._thirdPersonOnlyLayer;
	}
	/**
	* In this method, it assigns layers for every meshes based on mesh annotations.
	* You must call this method first before you use the layer feature.
	*
	* This is an equivalent of [VRMFirstPerson.Setup](https://github.com/vrm-c/UniVRM/blob/73a5bd8fcddaa2a7a8735099a97e63c9db3e5ea0/Assets/VRM/Runtime/FirstPerson/VRMFirstPerson.cs#L295-L299) of the UniVRM.
	*
	* The `cameraLayer` parameter specifies which layer will be assigned for `FirstPersonOnly` / `ThirdPersonOnly`.
	* In UniVRM, we specified those by naming each desired layer as `FIRSTPERSON_ONLY_LAYER` / `THIRDPERSON_ONLY_LAYER`
	* but we are going to specify these layers at here since we are unable to name layers in Three.js.
	*
	* @param cameraLayer Specify which layer will be for `FirstPersonOnly` / `ThirdPersonOnly`.
	*/
	setup({ firstPersonOnlyLayer = _VRMFirstPerson2.DEFAULT_FIRSTPERSON_ONLY_LAYER, thirdPersonOnlyLayer = _VRMFirstPerson2.DEFAULT_THIRDPERSON_ONLY_LAYER } = {}) {
		if (this._initializedLayers) return;
		this._firstPersonOnlyLayer = firstPersonOnlyLayer;
		this._thirdPersonOnlyLayer = thirdPersonOnlyLayer;
		this.meshAnnotations.forEach((item) => {
			item.meshes.forEach((mesh) => {
				if (item.type === "firstPersonOnly") {
					mesh.layers.set(this._firstPersonOnlyLayer);
					mesh.traverse((child) => child.layers.set(this._firstPersonOnlyLayer));
				} else if (item.type === "thirdPersonOnly") {
					mesh.layers.set(this._thirdPersonOnlyLayer);
					mesh.traverse((child) => child.layers.set(this._thirdPersonOnlyLayer));
				} else if (item.type === "auto") this._createHeadlessModel(mesh);
			});
		});
		this._initializedLayers = true;
	}
	_excludeTriangles(triangles, bws, skinIndex, exclude) {
		let count = 0;
		if (bws != null && bws.length > 0) for (let i = 0; i < triangles.length; i += 3) {
			const a = triangles[i];
			const b = triangles[i + 1];
			const c = triangles[i + 2];
			const bw0 = bws[a];
			const skin0 = skinIndex[a];
			if (bw0[0] > 0 && exclude.includes(skin0[0])) continue;
			if (bw0[1] > 0 && exclude.includes(skin0[1])) continue;
			if (bw0[2] > 0 && exclude.includes(skin0[2])) continue;
			if (bw0[3] > 0 && exclude.includes(skin0[3])) continue;
			const bw1 = bws[b];
			const skin1 = skinIndex[b];
			if (bw1[0] > 0 && exclude.includes(skin1[0])) continue;
			if (bw1[1] > 0 && exclude.includes(skin1[1])) continue;
			if (bw1[2] > 0 && exclude.includes(skin1[2])) continue;
			if (bw1[3] > 0 && exclude.includes(skin1[3])) continue;
			const bw2 = bws[c];
			const skin2 = skinIndex[c];
			if (bw2[0] > 0 && exclude.includes(skin2[0])) continue;
			if (bw2[1] > 0 && exclude.includes(skin2[1])) continue;
			if (bw2[2] > 0 && exclude.includes(skin2[2])) continue;
			if (bw2[3] > 0 && exclude.includes(skin2[3])) continue;
			triangles[count++] = a;
			triangles[count++] = b;
			triangles[count++] = c;
		}
		return count;
	}
	_createErasedMesh(src, erasingBonesIndex) {
		const dst = new SkinnedMesh(src.geometry.clone(), src.material);
		dst.name = `${src.name}(erase)`;
		dst.frustumCulled = src.frustumCulled;
		dst.layers.set(this._firstPersonOnlyLayer);
		const geometry = dst.geometry;
		const skinIndexAttr = geometry.getAttribute("skinIndex");
		const skinIndexAttrArray = skinIndexAttr instanceof GLBufferAttribute ? [] : skinIndexAttr.array;
		const skinIndex = [];
		for (let i = 0; i < skinIndexAttrArray.length; i += 4) skinIndex.push([
			skinIndexAttrArray[i],
			skinIndexAttrArray[i + 1],
			skinIndexAttrArray[i + 2],
			skinIndexAttrArray[i + 3]
		]);
		const skinWeightAttr = geometry.getAttribute("skinWeight");
		const skinWeightAttrArray = skinWeightAttr instanceof GLBufferAttribute ? [] : skinWeightAttr.array;
		const skinWeight = [];
		for (let i = 0; i < skinWeightAttrArray.length; i += 4) skinWeight.push([
			skinWeightAttrArray[i],
			skinWeightAttrArray[i + 1],
			skinWeightAttrArray[i + 2],
			skinWeightAttrArray[i + 3]
		]);
		const index = geometry.getIndex();
		if (!index) throw new Error("The geometry doesn't have an index buffer");
		const oldTriangles = Array.from(index.array);
		const count = this._excludeTriangles(oldTriangles, skinWeight, skinIndex, erasingBonesIndex);
		const newTriangle = [];
		for (let i = 0; i < count; i++) newTriangle[i] = oldTriangles[i];
		geometry.setIndex(newTriangle);
		if (src.onBeforeRender) dst.onBeforeRender = src.onBeforeRender;
		dst.bind(new Skeleton(src.skeleton.bones, src.skeleton.boneInverses), new Matrix4());
		return dst;
	}
	_createHeadlessModelForSkinnedMesh(parent, mesh) {
		const eraseBoneIndexes = [];
		mesh.skeleton.bones.forEach((bone, index) => {
			if (this._isEraseTarget(bone)) eraseBoneIndexes.push(index);
		});
		if (!eraseBoneIndexes.length) {
			mesh.layers.enable(this._thirdPersonOnlyLayer);
			mesh.layers.enable(this._firstPersonOnlyLayer);
			return;
		}
		mesh.layers.set(this._thirdPersonOnlyLayer);
		const newMesh = this._createErasedMesh(mesh, eraseBoneIndexes);
		parent.add(newMesh);
	}
	_createHeadlessModel(node) {
		if (node.type === "Group") {
			node.layers.set(this._thirdPersonOnlyLayer);
			if (this._isEraseTarget(node)) node.traverse((child) => child.layers.set(this._thirdPersonOnlyLayer));
			else {
				const parent = new Group();
				parent.name = `_headless_${node.name}`;
				parent.layers.set(this._firstPersonOnlyLayer);
				node.parent.add(parent);
				node.children.filter((child) => child.type === "SkinnedMesh").forEach((child) => {
					const skinnedMesh = child;
					this._createHeadlessModelForSkinnedMesh(parent, skinnedMesh);
				});
			}
		} else if (node.type === "SkinnedMesh") {
			const skinnedMesh = node;
			this._createHeadlessModelForSkinnedMesh(node.parent, skinnedMesh);
		} else if (this._isEraseTarget(node)) {
			node.layers.set(this._thirdPersonOnlyLayer);
			node.traverse((child) => child.layers.set(this._thirdPersonOnlyLayer));
		}
	}
	_isEraseTarget(bone) {
		if (bone === this.humanoid.getRawBoneNode("head")) return true;
		else if (!bone.parent) return false;
		else return this._isEraseTarget(bone.parent);
	}
};
_VRMFirstPerson$1.DEFAULT_FIRSTPERSON_ONLY_LAYER = 9;
_VRMFirstPerson$1.DEFAULT_THIRDPERSON_ONLY_LAYER = 10;
var VRMFirstPerson = _VRMFirstPerson$1;
var POSSIBLE_SPEC_VERSIONS2$1 = /* @__PURE__ */ new Set(["1.0", "1.0-beta"]);
var VRMFirstPersonLoaderPlugin = class {
	get name() {
		return "VRMFirstPersonLoaderPlugin";
	}
	constructor(parser) {
		this.parser = parser;
	}
	afterRoot(gltf) {
		return __async2$1(this, null, function* () {
			const vrmHumanoid = gltf.userData.vrmHumanoid;
			if (vrmHumanoid === null) return;
			else if (vrmHumanoid === void 0) throw new Error("VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");
			gltf.userData.vrmFirstPerson = yield this._import(gltf, vrmHumanoid);
		});
	}
	/**
	* Import a {@link VRMFirstPerson} from a VRM.
	*
	* @param gltf A parsed result of GLTF taken from GLTFLoader
	* @param humanoid A {@link VRMHumanoid} instance that represents the VRM
	*/
	_import(gltf, humanoid) {
		return __async2$1(this, null, function* () {
			if (humanoid == null) return null;
			const v1Result = yield this._v1Import(gltf, humanoid);
			if (v1Result) return v1Result;
			const v0Result = yield this._v0Import(gltf, humanoid);
			if (v0Result) return v0Result;
			return null;
		});
	}
	_v1Import(gltf, humanoid) {
		return __async2$1(this, null, function* () {
			var _a, _b;
			const json = this.parser.json;
			if (!(((_a = json.extensionsUsed) == null ? void 0 : _a.indexOf("VRMC_vrm")) !== -1)) return null;
			const extension = (_b = json.extensions) == null ? void 0 : _b["VRMC_vrm"];
			if (!extension) return null;
			const specVersion = extension.specVersion;
			if (!POSSIBLE_SPEC_VERSIONS2$1.has(specVersion)) {
				console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${specVersion}"`);
				return null;
			}
			const schemaFirstPerson = extension.firstPerson;
			const meshAnnotations = [];
			const nodePrimitivesMap = yield gltfExtractPrimitivesFromNodes(gltf);
			Array.from(nodePrimitivesMap.entries()).forEach(([nodeIndex, primitives]) => {
				var _a2, _b2;
				const annotation = (_a2 = schemaFirstPerson == null ? void 0 : schemaFirstPerson.meshAnnotations) == null ? void 0 : _a2.find((a) => a.node === nodeIndex);
				meshAnnotations.push({
					meshes: primitives,
					type: (_b2 = annotation == null ? void 0 : annotation.type) != null ? _b2 : "auto"
				});
			});
			return new VRMFirstPerson(humanoid, meshAnnotations);
		});
	}
	_v0Import(gltf, humanoid) {
		return __async2$1(this, null, function* () {
			var _a;
			const json = this.parser.json;
			const vrmExt = (_a = json.extensions) == null ? void 0 : _a.VRM;
			if (!vrmExt) return null;
			const schemaFirstPerson = vrmExt.firstPerson;
			if (!schemaFirstPerson) return null;
			const meshAnnotations = [];
			const nodePrimitivesMap = yield gltfExtractPrimitivesFromNodes(gltf);
			Array.from(nodePrimitivesMap.entries()).forEach(([nodeIndex, primitives]) => {
				const schemaNode = json.nodes[nodeIndex];
				const flag = schemaFirstPerson.meshAnnotations ? schemaFirstPerson.meshAnnotations.find((a) => a.mesh === schemaNode.mesh) : void 0;
				meshAnnotations.push({
					meshes: primitives,
					type: this._convertV0FlagToV1Type(flag == null ? void 0 : flag.firstPersonFlag)
				});
			});
			return new VRMFirstPerson(humanoid, meshAnnotations);
		});
	}
	_convertV0FlagToV1Type(flag) {
		if (flag === "FirstPersonOnly") return "firstPersonOnly";
		else if (flag === "ThirdPersonOnly") return "thirdPersonOnly";
		else if (flag === "Both") return "both";
		else return "auto";
	}
};
var _v3A = new Vector3();
var _v3B = new Vector3();
var _quatA = new Quaternion();
var VRMHumanoidHelper = class extends Group {
	constructor(humanoid) {
		super();
		this.vrmHumanoid = humanoid;
		this._boneAxesMap = /* @__PURE__ */ new Map();
		Object.values(humanoid.humanBones).forEach((bone) => {
			const helper = new AxesHelper(1);
			helper.matrixAutoUpdate = false;
			helper.material.depthTest = false;
			helper.material.depthWrite = false;
			this.add(helper);
			this._boneAxesMap.set(bone, helper);
		});
	}
	dispose() {
		Array.from(this._boneAxesMap.values()).forEach((axes) => {
			axes.geometry.dispose();
			axes.material.dispose();
		});
	}
	updateMatrixWorld(force) {
		Array.from(this._boneAxesMap.entries()).forEach(([bone, axes]) => {
			bone.node.updateWorldMatrix(true, false);
			bone.node.matrixWorld.decompose(_v3A, _quatA, _v3B);
			const scale = _v3A.set(.1, .1, .1).divide(_v3B);
			axes.matrix.copy(bone.node.matrixWorld).scale(scale);
		});
		super.updateMatrixWorld(force);
	}
};
var VRMHumanBoneList = [
	"hips",
	"spine",
	"chest",
	"upperChest",
	"neck",
	"head",
	"leftEye",
	"rightEye",
	"jaw",
	"leftUpperLeg",
	"leftLowerLeg",
	"leftFoot",
	"leftToes",
	"rightUpperLeg",
	"rightLowerLeg",
	"rightFoot",
	"rightToes",
	"leftShoulder",
	"leftUpperArm",
	"leftLowerArm",
	"leftHand",
	"rightShoulder",
	"rightUpperArm",
	"rightLowerArm",
	"rightHand",
	"leftThumbMetacarpal",
	"leftThumbProximal",
	"leftThumbDistal",
	"leftIndexProximal",
	"leftIndexIntermediate",
	"leftIndexDistal",
	"leftMiddleProximal",
	"leftMiddleIntermediate",
	"leftMiddleDistal",
	"leftRingProximal",
	"leftRingIntermediate",
	"leftRingDistal",
	"leftLittleProximal",
	"leftLittleIntermediate",
	"leftLittleDistal",
	"rightThumbMetacarpal",
	"rightThumbProximal",
	"rightThumbDistal",
	"rightIndexProximal",
	"rightIndexIntermediate",
	"rightIndexDistal",
	"rightMiddleProximal",
	"rightMiddleIntermediate",
	"rightMiddleDistal",
	"rightRingProximal",
	"rightRingIntermediate",
	"rightRingDistal",
	"rightLittleProximal",
	"rightLittleIntermediate",
	"rightLittleDistal"
];
var VRMHumanBoneParentMap$1 = {
	hips: null,
	spine: "hips",
	chest: "spine",
	upperChest: "chest",
	neck: "upperChest",
	head: "neck",
	leftEye: "head",
	rightEye: "head",
	jaw: "head",
	leftUpperLeg: "hips",
	leftLowerLeg: "leftUpperLeg",
	leftFoot: "leftLowerLeg",
	leftToes: "leftFoot",
	rightUpperLeg: "hips",
	rightLowerLeg: "rightUpperLeg",
	rightFoot: "rightLowerLeg",
	rightToes: "rightFoot",
	leftShoulder: "upperChest",
	leftUpperArm: "leftShoulder",
	leftLowerArm: "leftUpperArm",
	leftHand: "leftLowerArm",
	rightShoulder: "upperChest",
	rightUpperArm: "rightShoulder",
	rightLowerArm: "rightUpperArm",
	rightHand: "rightLowerArm",
	leftThumbMetacarpal: "leftHand",
	leftThumbProximal: "leftThumbMetacarpal",
	leftThumbDistal: "leftThumbProximal",
	leftIndexProximal: "leftHand",
	leftIndexIntermediate: "leftIndexProximal",
	leftIndexDistal: "leftIndexIntermediate",
	leftMiddleProximal: "leftHand",
	leftMiddleIntermediate: "leftMiddleProximal",
	leftMiddleDistal: "leftMiddleIntermediate",
	leftRingProximal: "leftHand",
	leftRingIntermediate: "leftRingProximal",
	leftRingDistal: "leftRingIntermediate",
	leftLittleProximal: "leftHand",
	leftLittleIntermediate: "leftLittleProximal",
	leftLittleDistal: "leftLittleIntermediate",
	rightThumbMetacarpal: "rightHand",
	rightThumbProximal: "rightThumbMetacarpal",
	rightThumbDistal: "rightThumbProximal",
	rightIndexProximal: "rightHand",
	rightIndexIntermediate: "rightIndexProximal",
	rightIndexDistal: "rightIndexIntermediate",
	rightMiddleProximal: "rightHand",
	rightMiddleIntermediate: "rightMiddleProximal",
	rightMiddleDistal: "rightMiddleIntermediate",
	rightRingProximal: "rightHand",
	rightRingIntermediate: "rightRingProximal",
	rightRingDistal: "rightRingIntermediate",
	rightLittleProximal: "rightHand",
	rightLittleIntermediate: "rightLittleProximal",
	rightLittleDistal: "rightLittleIntermediate"
};
function quatInvertCompat$1(target) {
	if (target.invert) target.invert();
	else target.inverse();
	return target;
}
var _v3A2 = new Vector3();
var _quatA2 = new Quaternion();
var VRMRig = class {
	/**
	* Create a new {@link VRMHumanoid}.
	* @param humanBones A {@link VRMHumanBones} contains all the bones of the new humanoid
	*/
	constructor(humanBones) {
		this.humanBones = humanBones;
		this.restPose = this.getAbsolutePose();
	}
	/**
	* Return the current absolute pose of this humanoid as a {@link VRMPose}.
	* Note that the output result will contain initial state of the VRM and not compatible between different models.
	* You might want to use {@link getPose} instead.
	*/
	getAbsolutePose() {
		const pose = {};
		Object.keys(this.humanBones).forEach((vrmBoneNameString) => {
			const vrmBoneName = vrmBoneNameString;
			const node = this.getBoneNode(vrmBoneName);
			if (!node) return;
			_v3A2.copy(node.position);
			_quatA2.copy(node.quaternion);
			pose[vrmBoneName] = {
				position: _v3A2.toArray(),
				rotation: _quatA2.toArray()
			};
		});
		return pose;
	}
	/**
	* Return the current pose of this humanoid as a {@link VRMPose}.
	*
	* Each transform is a local transform relative from rest pose (T-pose).
	*/
	getPose() {
		const pose = {};
		Object.keys(this.humanBones).forEach((boneNameString) => {
			const boneName = boneNameString;
			const node = this.getBoneNode(boneName);
			if (!node) return;
			_v3A2.set(0, 0, 0);
			_quatA2.identity();
			const restState = this.restPose[boneName];
			if (restState == null ? void 0 : restState.position) _v3A2.fromArray(restState.position).negate();
			if (restState == null ? void 0 : restState.rotation) quatInvertCompat$1(_quatA2.fromArray(restState.rotation));
			_v3A2.add(node.position);
			_quatA2.premultiply(node.quaternion);
			pose[boneName] = {
				position: _v3A2.toArray(),
				rotation: _quatA2.toArray()
			};
		});
		return pose;
	}
	/**
	* Let the humanoid do a specified pose.
	*
	* Each transform have to be a local transform relative from rest pose (T-pose).
	* You can pass what you got from {@link getPose}.
	*
	* @param poseObject A {@link VRMPose} that represents a single pose
	*/
	setPose(poseObject) {
		Object.entries(poseObject).forEach(([boneNameString, state]) => {
			const boneName = boneNameString;
			const node = this.getBoneNode(boneName);
			if (!node) return;
			const restState = this.restPose[boneName];
			if (!restState) return;
			if (state == null ? void 0 : state.position) {
				node.position.fromArray(state.position);
				if (restState.position) node.position.add(_v3A2.fromArray(restState.position));
			}
			if (state == null ? void 0 : state.rotation) {
				node.quaternion.fromArray(state.rotation);
				if (restState.rotation) node.quaternion.multiply(_quatA2.fromArray(restState.rotation));
			}
		});
	}
	/**
	* Reset the humanoid to its rest pose.
	*/
	resetPose() {
		Object.entries(this.restPose).forEach(([boneName, rest]) => {
			const node = this.getBoneNode(boneName);
			if (!node) return;
			if (rest == null ? void 0 : rest.position) node.position.fromArray(rest.position);
			if (rest == null ? void 0 : rest.rotation) node.quaternion.fromArray(rest.rotation);
		});
	}
	/**
	* Return a bone bound to a specified {@link VRMHumanBoneName}, as a {@link VRMHumanBone}.
	*
	* @param name Name of the bone you want
	*/
	getBone(name) {
		var _a;
		return (_a = this.humanBones[name]) != null ? _a : void 0;
	}
	/**
	* Return a bone bound to a specified {@link VRMHumanBoneName}, as a `THREE.Object3D`.
	*
	* @param name Name of the bone you want
	*/
	getBoneNode(name) {
		var _a, _b;
		return (_b = (_a = this.humanBones[name]) == null ? void 0 : _a.node) != null ? _b : null;
	}
};
var _v3A3 = new Vector3();
var _quatA3 = new Quaternion();
var _boneWorldPos = new Vector3();
var VRMHumanoidRig = class _VRMHumanoidRig extends VRMRig {
	static _setupTransforms(modelRig) {
		const root = new Object3D();
		root.name = "VRMHumanoidRig";
		const boneWorldPositions = {};
		const boneWorldRotations = {};
		const boneRotations = {};
		const parentWorldRotations = {};
		VRMHumanBoneList.forEach((boneName) => {
			var _a;
			const boneNode = modelRig.getBoneNode(boneName);
			if (boneNode) {
				const boneWorldPosition = new Vector3();
				const boneWorldRotation = new Quaternion();
				boneNode.updateWorldMatrix(true, false);
				boneNode.matrixWorld.decompose(boneWorldPosition, boneWorldRotation, _v3A3);
				boneWorldPositions[boneName] = boneWorldPosition;
				boneWorldRotations[boneName] = boneWorldRotation;
				boneRotations[boneName] = boneNode.quaternion.clone();
				const parentWorldRotation = new Quaternion();
				(_a = boneNode.parent) == null || _a.matrixWorld.decompose(_v3A3, parentWorldRotation, _v3A3);
				parentWorldRotations[boneName] = parentWorldRotation;
			}
		});
		const rigBones = {};
		VRMHumanBoneList.forEach((boneName) => {
			var _a;
			const boneNode = modelRig.getBoneNode(boneName);
			if (boneNode) {
				const boneWorldPosition = boneWorldPositions[boneName];
				let currentBoneName = boneName;
				let parentBoneWorldPosition;
				while (parentBoneWorldPosition == null) {
					currentBoneName = VRMHumanBoneParentMap$1[currentBoneName];
					if (currentBoneName == null) break;
					parentBoneWorldPosition = boneWorldPositions[currentBoneName];
				}
				const rigBoneNode = new Object3D();
				rigBoneNode.name = "Normalized_" + boneNode.name;
				(currentBoneName ? (_a = rigBones[currentBoneName]) == null ? void 0 : _a.node : root).add(rigBoneNode);
				rigBoneNode.position.copy(boneWorldPosition);
				if (parentBoneWorldPosition) rigBoneNode.position.sub(parentBoneWorldPosition);
				rigBones[boneName] = { node: rigBoneNode };
			}
		});
		return {
			rigBones,
			root,
			parentWorldRotations,
			boneRotations
		};
	}
	constructor(humanoid) {
		const { rigBones, root, parentWorldRotations, boneRotations } = _VRMHumanoidRig._setupTransforms(humanoid);
		super(rigBones);
		this.original = humanoid;
		this.root = root;
		this._parentWorldRotations = parentWorldRotations;
		this._boneRotations = boneRotations;
	}
	/**
	* Update this humanoid rig.
	*/
	update() {
		VRMHumanBoneList.forEach((boneName) => {
			const boneNode = this.original.getBoneNode(boneName);
			if (boneNode != null) {
				const rigBoneNode = this.getBoneNode(boneName);
				const parentWorldRotation = this._parentWorldRotations[boneName];
				const invParentWorldRotation = _quatA3.copy(parentWorldRotation).invert();
				const boneRotation = this._boneRotations[boneName];
				boneNode.quaternion.copy(rigBoneNode.quaternion).multiply(parentWorldRotation).premultiply(invParentWorldRotation).multiply(boneRotation);
				if (boneName === "hips") {
					const boneWorldPosition = rigBoneNode.getWorldPosition(_boneWorldPos);
					boneNode.parent.updateWorldMatrix(true, false);
					const parentWorldMatrix = boneNode.parent.matrixWorld;
					const localPosition = boneWorldPosition.applyMatrix4(parentWorldMatrix.invert());
					boneNode.position.copy(localPosition);
				}
			}
		});
	}
};
var VRMHumanoid = class _VRMHumanoid {
	/**
	* @deprecated Deprecated. Use either {@link rawRestPose} or {@link normalizedRestPose} instead.
	*/
	get restPose() {
		console.warn("VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead.");
		return this.rawRestPose;
	}
	/**
	* A {@link VRMPose} of its raw human bones that is its default state.
	* Note that it's not compatible with {@link setRawPose} and {@link getRawPose}, since it contains non-relative values of each local transforms.
	*/
	get rawRestPose() {
		return this._rawHumanBones.restPose;
	}
	/**
	* A {@link VRMPose} of its normalized human bones that is its default state.
	* Note that it's not compatible with {@link setNormalizedPose} and {@link getNormalizedPose}, since it contains non-relative values of each local transforms.
	*/
	get normalizedRestPose() {
		return this._normalizedHumanBones.restPose;
	}
	/**
	* A map from {@link VRMHumanBoneName} to raw {@link VRMHumanBone}s.
	*/
	get humanBones() {
		return this._rawHumanBones.humanBones;
	}
	/**
	* A map from {@link VRMHumanBoneName} to raw {@link VRMHumanBone}s.
	*/
	get rawHumanBones() {
		return this._rawHumanBones.humanBones;
	}
	/**
	* A map from {@link VRMHumanBoneName} to normalized {@link VRMHumanBone}s.
	*/
	get normalizedHumanBones() {
		return this._normalizedHumanBones.humanBones;
	}
	/**
	* The root of normalized {@link VRMHumanBone}s.
	*/
	get normalizedHumanBonesRoot() {
		return this._normalizedHumanBones.root;
	}
	/**
	* Create a new {@link VRMHumanoid}.
	* @param humanBones A {@link VRMHumanBones} contains all the bones of the new humanoid
	* @param autoUpdateHumanBones Whether it copies pose from normalizedHumanBones to rawHumanBones on {@link update}. `true` by default.
	*/
	constructor(humanBones, options) {
		var _a;
		this.autoUpdateHumanBones = (_a = options == null ? void 0 : options.autoUpdateHumanBones) != null ? _a : true;
		this._rawHumanBones = new VRMRig(humanBones);
		this._normalizedHumanBones = new VRMHumanoidRig(this._rawHumanBones);
	}
	/**
	* Copy the given {@link VRMHumanoid} into this one.
	* @param source The {@link VRMHumanoid} you want to copy
	* @returns this
	*/
	copy(source) {
		this.autoUpdateHumanBones = source.autoUpdateHumanBones;
		this._rawHumanBones = new VRMRig(source.humanBones);
		this._normalizedHumanBones = new VRMHumanoidRig(this._rawHumanBones);
		return this;
	}
	/**
	* Returns a clone of this {@link VRMHumanoid}.
	* @returns Copied {@link VRMHumanoid}
	*/
	clone() {
		return new _VRMHumanoid(this.humanBones, { autoUpdateHumanBones: this.autoUpdateHumanBones }).copy(this);
	}
	/**
	* @deprecated Deprecated. Use either {@link getRawAbsolutePose} or {@link getNormalizedAbsolutePose} instead.
	*/
	getAbsolutePose() {
		console.warn("VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead.");
		return this.getRawAbsolutePose();
	}
	/**
	* Return the current absolute pose of this raw human bones as a {@link VRMPose}.
	* Note that the output result will contain initial state of the VRM and not compatible between different models.
	* You might want to use {@link getRawPose} instead.
	*/
	getRawAbsolutePose() {
		return this._rawHumanBones.getAbsolutePose();
	}
	/**
	* Return the current absolute pose of this normalized human bones as a {@link VRMPose}.
	* Note that the output result will contain initial state of the VRM and not compatible between different models.
	* You might want to use {@link getNormalizedPose} instead.
	*/
	getNormalizedAbsolutePose() {
		return this._normalizedHumanBones.getAbsolutePose();
	}
	/**
	* @deprecated Deprecated. Use either {@link getRawPose} or {@link getNormalizedPose} instead.
	*/
	getPose() {
		console.warn("VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead.");
		return this.getRawPose();
	}
	/**
	* Return the current pose of raw human bones as a {@link VRMPose}.
	*
	* Each transform is a local transform relative from rest pose (T-pose).
	*/
	getRawPose() {
		return this._rawHumanBones.getPose();
	}
	/**
	* Return the current pose of normalized human bones as a {@link VRMPose}.
	*
	* Each transform is a local transform relative from rest pose (T-pose).
	*/
	getNormalizedPose() {
		return this._normalizedHumanBones.getPose();
	}
	/**
	* @deprecated Deprecated. Use either {@link setRawPose} or {@link setNormalizedPose} instead.
	*/
	setPose(poseObject) {
		console.warn("VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead.");
		return this.setRawPose(poseObject);
	}
	/**
	* Let the raw human bones do a specified pose.
	*
	* Each transform have to be a local transform relative from rest pose (T-pose).
	* You can pass what you got from {@link getRawPose}.
	*
	* If you are using {@link autoUpdateHumanBones}, you might want to use {@link setNormalizedPose} instead.
	*
	* @param poseObject A {@link VRMPose} that represents a single pose
	*/
	setRawPose(poseObject) {
		return this._rawHumanBones.setPose(poseObject);
	}
	/**
	* Let the normalized human bones do a specified pose.
	*
	* Each transform have to be a local transform relative from rest pose (T-pose).
	* You can pass what you got from {@link getNormalizedPose}.
	*
	* @param poseObject A {@link VRMPose} that represents a single pose
	*/
	setNormalizedPose(poseObject) {
		return this._normalizedHumanBones.setPose(poseObject);
	}
	/**
	* @deprecated Deprecated. Use either {@link resetRawPose} or {@link resetNormalizedPose} instead.
	*/
	resetPose() {
		console.warn("VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead.");
		return this.resetRawPose();
	}
	/**
	* Reset the raw humanoid to its rest pose.
	*
	* If you are using {@link autoUpdateHumanBones}, you might want to use {@link resetNormalizedPose} instead.
	*/
	resetRawPose() {
		return this._rawHumanBones.resetPose();
	}
	/**
	* Reset the normalized humanoid to its rest pose.
	*/
	resetNormalizedPose() {
		return this._normalizedHumanBones.resetPose();
	}
	/**
	* @deprecated Deprecated. Use either {@link getRawBone} or {@link getNormalizedBone} instead.
	*/
	getBone(name) {
		console.warn("VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead.");
		return this.getRawBone(name);
	}
	/**
	* Return a raw {@link VRMHumanBone} bound to a specified {@link VRMHumanBoneName}.
	*
	* @param name Name of the bone you want
	*/
	getRawBone(name) {
		return this._rawHumanBones.getBone(name);
	}
	/**
	* Return a normalized {@link VRMHumanBone} bound to a specified {@link VRMHumanBoneName}.
	*
	* @param name Name of the bone you want
	*/
	getNormalizedBone(name) {
		return this._normalizedHumanBones.getBone(name);
	}
	/**
	* @deprecated Deprecated. Use either {@link getRawBoneNode} or {@link getNormalizedBoneNode} instead.
	*/
	getBoneNode(name) {
		console.warn("VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead.");
		return this.getRawBoneNode(name);
	}
	/**
	* Return a raw bone as a `THREE.Object3D` bound to a specified {@link VRMHumanBoneName}.
	*
	* @param name Name of the bone you want
	*/
	getRawBoneNode(name) {
		return this._rawHumanBones.getBoneNode(name);
	}
	/**
	* Return a normalized bone as a `THREE.Object3D` bound to a specified {@link VRMHumanBoneName}.
	*
	* @param name Name of the bone you want
	*/
	getNormalizedBoneNode(name) {
		return this._normalizedHumanBones.getBoneNode(name);
	}
	/**
	* Update the humanoid component.
	*
	* If {@link autoUpdateHumanBones} is `true`, it transfers the pose of normalized human bones to raw human bones.
	*/
	update() {
		if (this.autoUpdateHumanBones) this._normalizedHumanBones.update();
	}
};
var VRMRequiredHumanBoneName = {
	Hips: "hips",
	Spine: "spine",
	Head: "head",
	LeftUpperLeg: "leftUpperLeg",
	LeftLowerLeg: "leftLowerLeg",
	LeftFoot: "leftFoot",
	RightUpperLeg: "rightUpperLeg",
	RightLowerLeg: "rightLowerLeg",
	RightFoot: "rightFoot",
	LeftUpperArm: "leftUpperArm",
	LeftLowerArm: "leftLowerArm",
	LeftHand: "leftHand",
	RightUpperArm: "rightUpperArm",
	RightLowerArm: "rightLowerArm",
	RightHand: "rightHand"
};
var POSSIBLE_SPEC_VERSIONS3 = /* @__PURE__ */ new Set(["1.0", "1.0-beta"]);
var thumbBoneNameMap = {
	leftThumbProximal: "leftThumbMetacarpal",
	leftThumbIntermediate: "leftThumbProximal",
	rightThumbProximal: "rightThumbMetacarpal",
	rightThumbIntermediate: "rightThumbProximal"
};
var VRMHumanoidLoaderPlugin = class {
	get name() {
		return "VRMHumanoidLoaderPlugin";
	}
	constructor(parser, options) {
		this.parser = parser;
		this.helperRoot = options == null ? void 0 : options.helperRoot;
		this.autoUpdateHumanBones = options == null ? void 0 : options.autoUpdateHumanBones;
	}
	afterRoot(gltf) {
		return __async2$1(this, null, function* () {
			gltf.userData.vrmHumanoid = yield this._import(gltf);
		});
	}
	/**
	* Import a {@link VRMHumanoid} from a VRM.
	*
	* @param gltf A parsed result of GLTF taken from GLTFLoader
	*/
	_import(gltf) {
		return __async2$1(this, null, function* () {
			const v1Result = yield this._v1Import(gltf);
			if (v1Result) return v1Result;
			const v0Result = yield this._v0Import(gltf);
			if (v0Result) return v0Result;
			return null;
		});
	}
	_v1Import(gltf) {
		return __async2$1(this, null, function* () {
			var _a, _b;
			const json = this.parser.json;
			if (!(((_a = json.extensionsUsed) == null ? void 0 : _a.indexOf("VRMC_vrm")) !== -1)) return null;
			const extension = (_b = json.extensions) == null ? void 0 : _b["VRMC_vrm"];
			if (!extension) return null;
			const specVersion = extension.specVersion;
			if (!POSSIBLE_SPEC_VERSIONS3.has(specVersion)) {
				console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${specVersion}"`);
				return null;
			}
			const schemaHumanoid = extension.humanoid;
			if (!schemaHumanoid) return null;
			const existsPreviousThumbName = schemaHumanoid.humanBones.leftThumbIntermediate != null || schemaHumanoid.humanBones.rightThumbIntermediate != null;
			const humanBones = {};
			if (schemaHumanoid.humanBones != null) yield Promise.all(Object.entries(schemaHumanoid.humanBones).map((_0) => __async2$1(this, [_0], function* ([boneNameString, schemaHumanBone]) {
				let boneName = boneNameString;
				const index = schemaHumanBone.node;
				if (existsPreviousThumbName) {
					const thumbBoneName = thumbBoneNameMap[boneName];
					if (thumbBoneName != null) boneName = thumbBoneName;
				}
				const node = yield this.parser.getDependency("node", index);
				if (node == null) {
					console.warn(`A glTF node bound to the humanoid bone ${boneName} (index = ${index}) does not exist`);
					return;
				}
				humanBones[boneName] = { node };
			})));
			const humanoid = new VRMHumanoid(this._ensureRequiredBonesExist(humanBones), { autoUpdateHumanBones: this.autoUpdateHumanBones });
			gltf.scene.add(humanoid.normalizedHumanBonesRoot);
			if (this.helperRoot) {
				const helper = new VRMHumanoidHelper(humanoid);
				this.helperRoot.add(helper);
				helper.renderOrder = this.helperRoot.renderOrder;
			}
			return humanoid;
		});
	}
	_v0Import(gltf) {
		return __async2$1(this, null, function* () {
			var _a;
			const vrmExt = (_a = this.parser.json.extensions) == null ? void 0 : _a.VRM;
			if (!vrmExt) return null;
			const schemaHumanoid = vrmExt.humanoid;
			if (!schemaHumanoid) return null;
			const humanBones = {};
			if (schemaHumanoid.humanBones != null) yield Promise.all(schemaHumanoid.humanBones.map((bone) => __async2$1(this, null, function* () {
				const boneName = bone.bone;
				const index = bone.node;
				if (boneName == null || index == null) return;
				const node = yield this.parser.getDependency("node", index);
				if (node == null) {
					console.warn(`A glTF node bound to the humanoid bone ${boneName} (index = ${index}) does not exist`);
					return;
				}
				const thumbBoneName = thumbBoneNameMap[boneName];
				const newBoneName = thumbBoneName != null ? thumbBoneName : boneName;
				if (humanBones[newBoneName] != null) {
					console.warn(`Multiple bone entries for ${newBoneName} detected (index = ${index}), ignoring duplicated entries.`);
					return;
				}
				humanBones[newBoneName] = { node };
			})));
			const humanoid = new VRMHumanoid(this._ensureRequiredBonesExist(humanBones), { autoUpdateHumanBones: this.autoUpdateHumanBones });
			gltf.scene.add(humanoid.normalizedHumanBonesRoot);
			if (this.helperRoot) {
				const helper = new VRMHumanoidHelper(humanoid);
				this.helperRoot.add(helper);
				helper.renderOrder = this.helperRoot.renderOrder;
			}
			return humanoid;
		});
	}
	/**
	* Ensure required bones exist in given human bones.
	* @param humanBones Human bones
	* @returns Human bones, no longer partial!
	*/
	_ensureRequiredBonesExist(humanBones) {
		const missingRequiredBones = Object.values(VRMRequiredHumanBoneName).filter((requiredBoneName) => humanBones[requiredBoneName] == null);
		if (missingRequiredBones.length > 0) throw new Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${missingRequiredBones.join(", ")}`);
		return humanBones;
	}
};
var FanBufferGeometry = class extends BufferGeometry {
	constructor() {
		super();
		this._currentTheta = 0;
		this._currentRadius = 0;
		this.theta = 0;
		this.radius = 0;
		this._currentTheta = 0;
		this._currentRadius = 0;
		this._attrPos = new BufferAttribute(new Float32Array(195), 3);
		this.setAttribute("position", this._attrPos);
		this._attrIndex = new BufferAttribute(new Uint16Array(189), 1);
		this.setIndex(this._attrIndex);
		this._buildIndex();
		this.update();
	}
	update() {
		let shouldUpdateGeometry = false;
		if (this._currentTheta !== this.theta) {
			this._currentTheta = this.theta;
			shouldUpdateGeometry = true;
		}
		if (this._currentRadius !== this.radius) {
			this._currentRadius = this.radius;
			shouldUpdateGeometry = true;
		}
		if (shouldUpdateGeometry) this._buildPosition();
	}
	_buildPosition() {
		this._attrPos.setXYZ(0, 0, 0, 0);
		for (let i = 0; i < 64; i++) {
			const t = i / 63 * this._currentTheta;
			this._attrPos.setXYZ(i + 1, this._currentRadius * Math.sin(t), 0, this._currentRadius * Math.cos(t));
		}
		this._attrPos.needsUpdate = true;
	}
	_buildIndex() {
		for (let i = 0; i < 63; i++) this._attrIndex.setXYZ(i * 3, 0, i + 1, i + 2);
		this._attrIndex.needsUpdate = true;
	}
};
var LineAndSphereBufferGeometry = class extends BufferGeometry {
	constructor() {
		super();
		this.radius = 0;
		this._currentRadius = 0;
		this.tail = new Vector3();
		this._currentTail = new Vector3();
		this._attrPos = new BufferAttribute(new Float32Array(294), 3);
		this.setAttribute("position", this._attrPos);
		this._attrIndex = new BufferAttribute(new Uint16Array(194), 1);
		this.setIndex(this._attrIndex);
		this._buildIndex();
		this.update();
	}
	update() {
		let shouldUpdateGeometry = false;
		if (this._currentRadius !== this.radius) {
			this._currentRadius = this.radius;
			shouldUpdateGeometry = true;
		}
		if (!this._currentTail.equals(this.tail)) {
			this._currentTail.copy(this.tail);
			shouldUpdateGeometry = true;
		}
		if (shouldUpdateGeometry) this._buildPosition();
	}
	_buildPosition() {
		for (let i = 0; i < 32; i++) {
			const t = i / 16 * Math.PI;
			this._attrPos.setXYZ(i, Math.cos(t), Math.sin(t), 0);
			this._attrPos.setXYZ(32 + i, 0, Math.cos(t), Math.sin(t));
			this._attrPos.setXYZ(64 + i, Math.sin(t), 0, Math.cos(t));
		}
		this.scale(this._currentRadius, this._currentRadius, this._currentRadius);
		this.translate(this._currentTail.x, this._currentTail.y, this._currentTail.z);
		this._attrPos.setXYZ(96, 0, 0, 0);
		this._attrPos.setXYZ(97, this._currentTail.x, this._currentTail.y, this._currentTail.z);
		this._attrPos.needsUpdate = true;
	}
	_buildIndex() {
		for (let i = 0; i < 32; i++) {
			const i1 = (i + 1) % 32;
			this._attrIndex.setXY(i * 2, i, i1);
			this._attrIndex.setXY(64 + i * 2, 32 + i, 32 + i1);
			this._attrIndex.setXY(128 + i * 2, 64 + i, 64 + i1);
		}
		this._attrIndex.setXY(192, 96, 97);
		this._attrIndex.needsUpdate = true;
	}
};
var _quatA4 = new Quaternion();
var _quatB = new Quaternion();
var _v3A4 = new Vector3();
var _v3B2 = new Vector3();
var SQRT_2_OVER_2$1 = Math.sqrt(2) / 2;
var QUAT_XY_CW90 = new Quaternion(0, 0, -SQRT_2_OVER_2$1, SQRT_2_OVER_2$1);
var VEC3_POSITIVE_Y = new Vector3(0, 1, 0);
var VRMLookAtHelper = class extends Group {
	constructor(lookAt) {
		super();
		this.matrixAutoUpdate = false;
		this.vrmLookAt = lookAt;
		{
			const geometry = new FanBufferGeometry();
			geometry.radius = .5;
			this._meshPitch = new Mesh(geometry, new MeshBasicMaterial({
				color: 65280,
				transparent: true,
				opacity: .5,
				side: 2,
				depthTest: false,
				depthWrite: false
			}));
			this.add(this._meshPitch);
		}
		{
			const geometry = new FanBufferGeometry();
			geometry.radius = .5;
			this._meshYaw = new Mesh(geometry, new MeshBasicMaterial({
				color: 16711680,
				transparent: true,
				opacity: .5,
				side: 2,
				depthTest: false,
				depthWrite: false
			}));
			this.add(this._meshYaw);
		}
		{
			const geometry = new LineAndSphereBufferGeometry();
			geometry.radius = .1;
			this._lineTarget = new LineSegments(geometry, new LineBasicMaterial({
				color: 16777215,
				depthTest: false,
				depthWrite: false
			}));
			this._lineTarget.frustumCulled = false;
			this.add(this._lineTarget);
		}
	}
	dispose() {
		this._meshYaw.geometry.dispose();
		this._meshYaw.material.dispose();
		this._meshPitch.geometry.dispose();
		this._meshPitch.material.dispose();
		this._lineTarget.geometry.dispose();
		this._lineTarget.material.dispose();
	}
	updateMatrixWorld(force) {
		const yaw = MathUtils.DEG2RAD * this.vrmLookAt.yaw;
		this._meshYaw.geometry.theta = yaw;
		this._meshYaw.geometry.update();
		const pitch = MathUtils.DEG2RAD * this.vrmLookAt.pitch;
		this._meshPitch.geometry.theta = pitch;
		this._meshPitch.geometry.update();
		this.vrmLookAt.getLookAtWorldPosition(_v3A4);
		this.vrmLookAt.getLookAtWorldQuaternion(_quatA4);
		_quatA4.multiply(this.vrmLookAt.getFaceFrontQuaternion(_quatB));
		this._meshYaw.position.copy(_v3A4);
		this._meshYaw.quaternion.copy(_quatA4);
		this._meshPitch.position.copy(_v3A4);
		this._meshPitch.quaternion.copy(_quatA4);
		this._meshPitch.quaternion.multiply(_quatB.setFromAxisAngle(VEC3_POSITIVE_Y, yaw));
		this._meshPitch.quaternion.multiply(QUAT_XY_CW90);
		const { target, autoUpdate } = this.vrmLookAt;
		if (target != null && autoUpdate) {
			target.getWorldPosition(_v3B2).sub(_v3A4);
			this._lineTarget.geometry.tail.copy(_v3B2);
			this._lineTarget.geometry.update();
			this._lineTarget.position.copy(_v3A4);
		}
		super.updateMatrixWorld(force);
	}
};
var _position$1 = new Vector3();
var _scale$1 = new Vector3();
function getWorldQuaternionLite$1(object, out) {
	object.matrixWorld.decompose(_position$1, out, _scale$1);
	return out;
}
function calcAzimuthAltitude$1(vector) {
	return [Math.atan2(-vector.z, vector.x), Math.atan2(vector.y, Math.sqrt(vector.x * vector.x + vector.z * vector.z))];
}
function sanitizeAngle$1(angle) {
	const roundTurn = Math.round(angle / 2 / Math.PI);
	return angle - 2 * Math.PI * roundTurn;
}
var VEC3_POSITIVE_Z$1 = new Vector3(0, 0, 1);
var _v3A5$1 = new Vector3();
var _v3B3$1 = new Vector3();
var _v3C$1 = new Vector3();
var _quatA5$1 = new Quaternion();
var _quatB2$1 = new Quaternion();
var _quatC$1 = new Quaternion();
var _quatD$1 = new Quaternion();
var _eulerA$1 = new Euler();
var _VRMLookAt$1 = class _VRMLookAt2 {
	/**
	* Create a new {@link VRMLookAt}.
	*
	* @param humanoid A {@link VRMHumanoid}
	* @param applier A {@link VRMLookAtApplier}
	*/
	constructor(humanoid, applier) {
		this.offsetFromHeadBone = new Vector3();
		this.autoUpdate = true;
		this.faceFront = new Vector3(0, 0, 1);
		this.humanoid = humanoid;
		this.applier = applier;
		this._yaw = 0;
		this._pitch = 0;
		this._needsUpdate = true;
		this._restHeadWorldQuaternion = this.getLookAtWorldQuaternion(new Quaternion());
	}
	/**
	* Its current angle around Y axis, in degree.
	*/
	get yaw() {
		return this._yaw;
	}
	/**
	* Its current angle around Y axis, in degree.
	*/
	set yaw(value) {
		this._yaw = value;
		this._needsUpdate = true;
	}
	/**
	* Its current angle around X axis, in degree.
	*/
	get pitch() {
		return this._pitch;
	}
	/**
	* Its current angle around X axis, in degree.
	*/
	set pitch(value) {
		this._pitch = value;
		this._needsUpdate = true;
	}
	/**
	* @deprecated Use {@link getEuler} instead.
	*/
	get euler() {
		console.warn("VRMLookAt: euler is deprecated. use getEuler() instead.");
		return this.getEuler(new Euler());
	}
	/**
	* Get its yaw-pitch angles as an `Euler`.
	* Does NOT consider {@link faceFront}; it returns `Euler(0, 0, 0; "YXZ")` by default regardless of the faceFront value.
	*
	* @param target The target euler
	*/
	getEuler(target) {
		return target.set(MathUtils.DEG2RAD * this._pitch, MathUtils.DEG2RAD * this._yaw, 0, "YXZ");
	}
	/**
	* Copy the given {@link VRMLookAt} into this one.
	* {@link humanoid} must be same as the source one.
	* {@link applier} will reference the same instance as the source one.
	* @param source The {@link VRMLookAt} you want to copy
	* @returns this
	*/
	copy(source) {
		if (this.humanoid !== source.humanoid) throw new Error("VRMLookAt: humanoid must be same in order to copy");
		this.offsetFromHeadBone.copy(source.offsetFromHeadBone);
		this.applier = source.applier;
		this.autoUpdate = source.autoUpdate;
		this.target = source.target;
		this.faceFront.copy(source.faceFront);
		return this;
	}
	/**
	* Returns a clone of this {@link VRMLookAt}.
	* Note that {@link humanoid} and {@link applier} will reference the same instance as this one.
	* @returns Copied {@link VRMLookAt}
	*/
	clone() {
		return new _VRMLookAt2(this.humanoid, this.applier).copy(this);
	}
	/**
	* Reset the lookAt direction (yaw and pitch) to the initial direction.
	*/
	reset() {
		this._yaw = 0;
		this._pitch = 0;
		this._needsUpdate = true;
	}
	/**
	* Get its lookAt position in world coordinate.
	*
	* @param target A target `THREE.Vector3`
	*/
	getLookAtWorldPosition(target) {
		const head = this.humanoid.getRawBoneNode("head");
		return target.copy(this.offsetFromHeadBone).applyMatrix4(head.matrixWorld);
	}
	/**
	* Get its lookAt rotation in world coordinate.
	* Does NOT consider {@link faceFront}.
	*
	* @param target A target `THREE.Quaternion`
	*/
	getLookAtWorldQuaternion(target) {
		return getWorldQuaternionLite$1(this.humanoid.getRawBoneNode("head"), target);
	}
	/**
	* Get a quaternion that rotates the +Z unit vector of the humanoid Head to the {@link faceFront} direction.
	*
	* @param target A target `THREE.Quaternion`
	*/
	getFaceFrontQuaternion(target) {
		if (this.faceFront.distanceToSquared(VEC3_POSITIVE_Z$1) < .01) return target.copy(this._restHeadWorldQuaternion).invert();
		const [faceFrontAzimuth, faceFrontAltitude] = calcAzimuthAltitude$1(this.faceFront);
		_eulerA$1.set(0, .5 * Math.PI + faceFrontAzimuth, faceFrontAltitude, "YZX");
		return target.setFromEuler(_eulerA$1).premultiply(_quatD$1.copy(this._restHeadWorldQuaternion).invert());
	}
	/**
	* Get its LookAt direction in world coordinate.
	*
	* @param target A target `THREE.Vector3`
	*/
	getLookAtWorldDirection(target) {
		this.getLookAtWorldQuaternion(_quatB2$1);
		this.getFaceFrontQuaternion(_quatC$1);
		return target.copy(VEC3_POSITIVE_Z$1).applyQuaternion(_quatB2$1).applyQuaternion(_quatC$1).applyEuler(this.getEuler(_eulerA$1));
	}
	/**
	* Set its lookAt target position.
	*
	* Note that its result will be instantly overwritten if {@link VRMLookAtHead.autoUpdate} is enabled.
	*
	* If you want to track an object continuously, you might want to use {@link target} instead.
	*
	* @param position A target position, in world space
	*/
	lookAt(position) {
		const headRotDiffInv = _quatA5$1.copy(this._restHeadWorldQuaternion).multiply(quatInvertCompat$1(this.getLookAtWorldQuaternion(_quatB2$1)));
		const headPos = this.getLookAtWorldPosition(_v3B3$1);
		const lookAtDir = _v3C$1.copy(position).sub(headPos).applyQuaternion(headRotDiffInv).normalize();
		const [azimuthFrom, altitudeFrom] = calcAzimuthAltitude$1(this.faceFront);
		const [azimuthTo, altitudeTo] = calcAzimuthAltitude$1(lookAtDir);
		const yaw = sanitizeAngle$1(azimuthTo - azimuthFrom);
		const pitch = sanitizeAngle$1(altitudeFrom - altitudeTo);
		this._yaw = MathUtils.RAD2DEG * yaw;
		this._pitch = MathUtils.RAD2DEG * pitch;
		this._needsUpdate = true;
	}
	/**
	* Update the VRMLookAtHead.
	* If {@link autoUpdate} is enabled, this will make it look at the {@link target}.
	*
	* @param delta deltaTime, it isn't used though. You can use the parameter if you want to use this in your own extended {@link VRMLookAt}.
	*/
	update(delta) {
		if (this.target != null && this.autoUpdate) this.lookAt(this.target.getWorldPosition(_v3A5$1));
		if (this._needsUpdate) {
			this._needsUpdate = false;
			this.applier.applyYawPitch(this._yaw, this._pitch);
		}
	}
};
_VRMLookAt$1.EULER_ORDER = "YXZ";
var VRMLookAt$1 = _VRMLookAt$1;
var VEC3_POSITIVE_Z2$1 = new Vector3(0, 0, 1);
var _quatA6$1 = new Quaternion();
var _quatB3$1 = new Quaternion();
var _eulerA2$1 = new Euler(0, 0, 0, "YXZ");
var VRMLookAtBoneApplier$1 = class {
	/**
	* Create a new {@link VRMLookAtBoneApplier}.
	*
	* @param humanoid A {@link VRMHumanoid}
	* @param rangeMapHorizontalInner A {@link VRMLookAtRangeMap} used for inner transverse direction
	* @param rangeMapHorizontalOuter A {@link VRMLookAtRangeMap} used for outer transverse direction
	* @param rangeMapVerticalDown A {@link VRMLookAtRangeMap} used for down direction
	* @param rangeMapVerticalUp A {@link VRMLookAtRangeMap} used for up direction
	*/
	constructor(humanoid, rangeMapHorizontalInner, rangeMapHorizontalOuter, rangeMapVerticalDown, rangeMapVerticalUp) {
		this.humanoid = humanoid;
		this.rangeMapHorizontalInner = rangeMapHorizontalInner;
		this.rangeMapHorizontalOuter = rangeMapHorizontalOuter;
		this.rangeMapVerticalDown = rangeMapVerticalDown;
		this.rangeMapVerticalUp = rangeMapVerticalUp;
		this.faceFront = new Vector3(0, 0, 1);
		this._restQuatLeftEye = new Quaternion();
		this._restQuatRightEye = new Quaternion();
		this._restLeftEyeParentWorldQuat = new Quaternion();
		this._restRightEyeParentWorldQuat = new Quaternion();
		const leftEye = this.humanoid.getRawBoneNode("leftEye");
		const rightEye = this.humanoid.getRawBoneNode("rightEye");
		if (leftEye) {
			this._restQuatLeftEye.copy(leftEye.quaternion);
			getWorldQuaternionLite$1(leftEye.parent, this._restLeftEyeParentWorldQuat);
		}
		if (rightEye) {
			this._restQuatRightEye.copy(rightEye.quaternion);
			getWorldQuaternionLite$1(rightEye.parent, this._restRightEyeParentWorldQuat);
		}
	}
	/**
	* Apply the input angle to its associated VRM model.
	*
	* @param yaw Rotation around Y axis, in degree
	* @param pitch Rotation around X axis, in degree
	*/
	applyYawPitch(yaw, pitch) {
		const leftEye = this.humanoid.getRawBoneNode("leftEye");
		const rightEye = this.humanoid.getRawBoneNode("rightEye");
		const leftEyeNormalized = this.humanoid.getNormalizedBoneNode("leftEye");
		const rightEyeNormalized = this.humanoid.getNormalizedBoneNode("rightEye");
		if (leftEye) {
			if (pitch < 0) _eulerA2$1.x = -MathUtils.DEG2RAD * this.rangeMapVerticalDown.map(-pitch);
			else _eulerA2$1.x = MathUtils.DEG2RAD * this.rangeMapVerticalUp.map(pitch);
			if (yaw < 0) _eulerA2$1.y = -MathUtils.DEG2RAD * this.rangeMapHorizontalInner.map(-yaw);
			else _eulerA2$1.y = MathUtils.DEG2RAD * this.rangeMapHorizontalOuter.map(yaw);
			_quatA6$1.setFromEuler(_eulerA2$1);
			this._getWorldFaceFrontQuat(_quatB3$1);
			leftEyeNormalized.quaternion.copy(_quatB3$1).multiply(_quatA6$1).multiply(_quatB3$1.invert());
			_quatA6$1.copy(this._restLeftEyeParentWorldQuat);
			leftEye.quaternion.copy(leftEyeNormalized.quaternion).multiply(_quatA6$1).premultiply(_quatA6$1.invert()).multiply(this._restQuatLeftEye);
		}
		if (rightEye) {
			if (pitch < 0) _eulerA2$1.x = -MathUtils.DEG2RAD * this.rangeMapVerticalDown.map(-pitch);
			else _eulerA2$1.x = MathUtils.DEG2RAD * this.rangeMapVerticalUp.map(pitch);
			if (yaw < 0) _eulerA2$1.y = -MathUtils.DEG2RAD * this.rangeMapHorizontalOuter.map(-yaw);
			else _eulerA2$1.y = MathUtils.DEG2RAD * this.rangeMapHorizontalInner.map(yaw);
			_quatA6$1.setFromEuler(_eulerA2$1);
			this._getWorldFaceFrontQuat(_quatB3$1);
			rightEyeNormalized.quaternion.copy(_quatB3$1).multiply(_quatA6$1).multiply(_quatB3$1.invert());
			_quatA6$1.copy(this._restRightEyeParentWorldQuat);
			rightEye.quaternion.copy(rightEyeNormalized.quaternion).multiply(_quatA6$1).premultiply(_quatA6$1.invert()).multiply(this._restQuatRightEye);
		}
	}
	/**
	* @deprecated Use {@link applyYawPitch} instead.
	*/
	lookAt(euler) {
		console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");
		const yaw = MathUtils.RAD2DEG * euler.y;
		const pitch = MathUtils.RAD2DEG * euler.x;
		this.applyYawPitch(yaw, pitch);
	}
	/**
	* Get a quaternion that rotates the world-space +Z unit vector to the {@link faceFront} direction.
	*
	* @param target A target `THREE.Quaternion`
	*/
	_getWorldFaceFrontQuat(target) {
		if (this.faceFront.distanceToSquared(VEC3_POSITIVE_Z2$1) < .01) return target.identity();
		const [faceFrontAzimuth, faceFrontAltitude] = calcAzimuthAltitude$1(this.faceFront);
		_eulerA2$1.set(0, .5 * Math.PI + faceFrontAzimuth, faceFrontAltitude, "YZX");
		return target.setFromEuler(_eulerA2$1);
	}
};
VRMLookAtBoneApplier$1.type = "bone";
var VRMLookAtExpressionApplier$1 = class {
	/**
	* Create a new {@link VRMLookAtExpressionApplier}.
	*
	* @param expressions A {@link VRMExpressionManager}
	* @param rangeMapHorizontalInner A {@link VRMLookAtRangeMap} used for inner transverse direction
	* @param rangeMapHorizontalOuter A {@link VRMLookAtRangeMap} used for outer transverse direction
	* @param rangeMapVerticalDown A {@link VRMLookAtRangeMap} used for down direction
	* @param rangeMapVerticalUp A {@link VRMLookAtRangeMap} used for up direction
	*/
	constructor(expressions, rangeMapHorizontalInner, rangeMapHorizontalOuter, rangeMapVerticalDown, rangeMapVerticalUp) {
		this.expressions = expressions;
		this.rangeMapHorizontalInner = rangeMapHorizontalInner;
		this.rangeMapHorizontalOuter = rangeMapHorizontalOuter;
		this.rangeMapVerticalDown = rangeMapVerticalDown;
		this.rangeMapVerticalUp = rangeMapVerticalUp;
	}
	/**
	* Apply the input angle to its associated VRM model.
	*
	* @param yaw Rotation around Y axis, in degree
	* @param pitch Rotation around X axis, in degree
	*/
	applyYawPitch(yaw, pitch) {
		if (pitch < 0) {
			this.expressions.setValue("lookDown", 0);
			this.expressions.setValue("lookUp", this.rangeMapVerticalUp.map(-pitch));
		} else {
			this.expressions.setValue("lookUp", 0);
			this.expressions.setValue("lookDown", this.rangeMapVerticalDown.map(pitch));
		}
		if (yaw < 0) {
			this.expressions.setValue("lookLeft", 0);
			this.expressions.setValue("lookRight", this.rangeMapHorizontalOuter.map(-yaw));
		} else {
			this.expressions.setValue("lookRight", 0);
			this.expressions.setValue("lookLeft", this.rangeMapHorizontalOuter.map(yaw));
		}
	}
	/**
	* @deprecated Use {@link applyYawPitch} instead.
	*/
	lookAt(euler) {
		console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");
		const yaw = MathUtils.RAD2DEG * euler.y;
		const pitch = MathUtils.RAD2DEG * euler.x;
		this.applyYawPitch(yaw, pitch);
	}
};
VRMLookAtExpressionApplier$1.type = "expression";
var VRMLookAtRangeMap = class {
	/**
	* Create a new {@link VRMLookAtRangeMap}.
	*
	* @param inputMaxValue The {@link inputMaxValue} of the map
	* @param outputScale The {@link outputScale} of the map
	*/
	constructor(inputMaxValue, outputScale) {
		this.inputMaxValue = inputMaxValue;
		this.outputScale = outputScale;
	}
	/**
	* Evaluate an input value and output a mapped value.
	* @param src The input value
	*/
	map(src) {
		return this.outputScale * saturate$1(src / this.inputMaxValue);
	}
};
var POSSIBLE_SPEC_VERSIONS4 = /* @__PURE__ */ new Set(["1.0", "1.0-beta"]);
var INPUT_MAX_VALUE_MINIMUM = .01;
var VRMLookAtLoaderPlugin = class {
	get name() {
		return "VRMLookAtLoaderPlugin";
	}
	constructor(parser, options) {
		this.parser = parser;
		this.helperRoot = options == null ? void 0 : options.helperRoot;
	}
	afterRoot(gltf) {
		return __async2$1(this, null, function* () {
			const vrmHumanoid = gltf.userData.vrmHumanoid;
			if (vrmHumanoid === null) return;
			else if (vrmHumanoid === void 0) throw new Error("VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first");
			const vrmExpressionManager = gltf.userData.vrmExpressionManager;
			if (vrmExpressionManager === null) return;
			else if (vrmExpressionManager === void 0) throw new Error("VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first");
			gltf.userData.vrmLookAt = yield this._import(gltf, vrmHumanoid, vrmExpressionManager);
		});
	}
	/**
	* Import a {@link VRMLookAt} from a VRM.
	*
	* @param gltf A parsed result of GLTF taken from GLTFLoader
	* @param humanoid A {@link VRMHumanoid} instance that represents the VRM
	* @param expressions A {@link VRMExpressionManager} instance that represents the VRM
	*/
	_import(gltf, humanoid, expressions) {
		return __async2$1(this, null, function* () {
			if (humanoid == null || expressions == null) return null;
			const v1Result = yield this._v1Import(gltf, humanoid, expressions);
			if (v1Result) return v1Result;
			const v0Result = yield this._v0Import(gltf, humanoid, expressions);
			if (v0Result) return v0Result;
			return null;
		});
	}
	_v1Import(gltf, humanoid, expressions) {
		return __async2$1(this, null, function* () {
			var _a, _b, _c;
			const json = this.parser.json;
			if (!(((_a = json.extensionsUsed) == null ? void 0 : _a.indexOf("VRMC_vrm")) !== -1)) return null;
			const extension = (_b = json.extensions) == null ? void 0 : _b["VRMC_vrm"];
			if (!extension) return null;
			const specVersion = extension.specVersion;
			if (!POSSIBLE_SPEC_VERSIONS4.has(specVersion)) {
				console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${specVersion}"`);
				return null;
			}
			const schemaLookAt = extension.lookAt;
			if (!schemaLookAt) return null;
			const defaultOutputScale = schemaLookAt.type === "expression" ? 1 : 10;
			const mapHI = this._v1ImportRangeMap(schemaLookAt.rangeMapHorizontalInner, defaultOutputScale);
			const mapHO = this._v1ImportRangeMap(schemaLookAt.rangeMapHorizontalOuter, defaultOutputScale);
			const mapVD = this._v1ImportRangeMap(schemaLookAt.rangeMapVerticalDown, defaultOutputScale);
			const mapVU = this._v1ImportRangeMap(schemaLookAt.rangeMapVerticalUp, defaultOutputScale);
			let applier;
			if (schemaLookAt.type === "expression") applier = new VRMLookAtExpressionApplier$1(expressions, mapHI, mapHO, mapVD, mapVU);
			else applier = new VRMLookAtBoneApplier$1(humanoid, mapHI, mapHO, mapVD, mapVU);
			const lookAt = this._importLookAt(humanoid, applier);
			lookAt.offsetFromHeadBone.fromArray((_c = schemaLookAt.offsetFromHeadBone) != null ? _c : [
				0,
				.06,
				0
			]);
			return lookAt;
		});
	}
	_v1ImportRangeMap(schemaRangeMap, defaultOutputScale) {
		var _a, _b;
		let inputMaxValue = (_a = schemaRangeMap == null ? void 0 : schemaRangeMap.inputMaxValue) != null ? _a : 90;
		const outputScale = (_b = schemaRangeMap == null ? void 0 : schemaRangeMap.outputScale) != null ? _b : defaultOutputScale;
		if (inputMaxValue < INPUT_MAX_VALUE_MINIMUM) {
			console.warn("VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!");
			inputMaxValue = INPUT_MAX_VALUE_MINIMUM;
		}
		return new VRMLookAtRangeMap(inputMaxValue, outputScale);
	}
	_v0Import(gltf, humanoid, expressions) {
		return __async2$1(this, null, function* () {
			var _a, _b, _c, _d;
			const vrmExt = (_a = this.parser.json.extensions) == null ? void 0 : _a.VRM;
			if (!vrmExt) return null;
			const schemaFirstPerson = vrmExt.firstPerson;
			if (!schemaFirstPerson) return null;
			const defaultOutputScale = schemaFirstPerson.lookAtTypeName === "BlendShape" ? 1 : 10;
			const mapHI = this._v0ImportDegreeMap(schemaFirstPerson.lookAtHorizontalInner, defaultOutputScale);
			const mapHO = this._v0ImportDegreeMap(schemaFirstPerson.lookAtHorizontalOuter, defaultOutputScale);
			const mapVD = this._v0ImportDegreeMap(schemaFirstPerson.lookAtVerticalDown, defaultOutputScale);
			const mapVU = this._v0ImportDegreeMap(schemaFirstPerson.lookAtVerticalUp, defaultOutputScale);
			let applier;
			if (schemaFirstPerson.lookAtTypeName === "BlendShape") applier = new VRMLookAtExpressionApplier$1(expressions, mapHI, mapHO, mapVD, mapVU);
			else applier = new VRMLookAtBoneApplier$1(humanoid, mapHI, mapHO, mapVD, mapVU);
			const lookAt = this._importLookAt(humanoid, applier);
			if (schemaFirstPerson.firstPersonBoneOffset) lookAt.offsetFromHeadBone.set((_b = schemaFirstPerson.firstPersonBoneOffset.x) != null ? _b : 0, (_c = schemaFirstPerson.firstPersonBoneOffset.y) != null ? _c : .06, -((_d = schemaFirstPerson.firstPersonBoneOffset.z) != null ? _d : 0));
			else lookAt.offsetFromHeadBone.set(0, .06, 0);
			lookAt.faceFront.set(0, 0, -1);
			if (applier instanceof VRMLookAtBoneApplier$1) applier.faceFront.set(0, 0, -1);
			return lookAt;
		});
	}
	_v0ImportDegreeMap(schemaDegreeMap, defaultOutputScale) {
		var _a, _b;
		const curve = schemaDegreeMap == null ? void 0 : schemaDegreeMap.curve;
		if (JSON.stringify(curve) !== "[0,0,0,1,1,1,1,0]") console.warn("Curves of LookAtDegreeMap defined in VRM 0.0 are not supported");
		let xRange = (_a = schemaDegreeMap == null ? void 0 : schemaDegreeMap.xRange) != null ? _a : 90;
		const yRange = (_b = schemaDegreeMap == null ? void 0 : schemaDegreeMap.yRange) != null ? _b : defaultOutputScale;
		if (xRange < INPUT_MAX_VALUE_MINIMUM) {
			console.warn("VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!");
			xRange = INPUT_MAX_VALUE_MINIMUM;
		}
		return new VRMLookAtRangeMap(xRange, yRange);
	}
	_importLookAt(humanoid, applier) {
		const lookAt = new VRMLookAt$1(humanoid, applier);
		if (this.helperRoot) {
			const helper = new VRMLookAtHelper(lookAt);
			this.helperRoot.add(helper);
			helper.renderOrder = this.helperRoot.renderOrder;
		}
		return lookAt;
	}
};
function resolveURL(url, path) {
	if (typeof url !== "string" || url === "") return "";
	if (/^https?:\/\//i.test(path) && /^\//.test(url)) path = path.replace(/(^https?:\/\/[^/]+).*/i, "$1");
	if (/^(https?:)?\/\//i.test(url)) return url;
	if (/^data:.*,.*$/i.test(url)) return url;
	if (/^blob:.*$/i.test(url)) return url;
	return path + url;
}
var POSSIBLE_SPEC_VERSIONS5 = /* @__PURE__ */ new Set(["1.0", "1.0-beta"]);
var VRMMetaLoaderPlugin = class {
	get name() {
		return "VRMMetaLoaderPlugin";
	}
	constructor(parser, options) {
		var _a, _b, _c;
		this.parser = parser;
		this.needThumbnailImage = (_a = options == null ? void 0 : options.needThumbnailImage) != null ? _a : false;
		this.acceptLicenseUrls = (_b = options == null ? void 0 : options.acceptLicenseUrls) != null ? _b : ["https://vrm.dev/licenses/1.0/"];
		this.acceptV0Meta = (_c = options == null ? void 0 : options.acceptV0Meta) != null ? _c : true;
	}
	afterRoot(gltf) {
		return __async2$1(this, null, function* () {
			gltf.userData.vrmMeta = yield this._import(gltf);
		});
	}
	_import(gltf) {
		return __async2$1(this, null, function* () {
			const v1Result = yield this._v1Import(gltf);
			if (v1Result != null) return v1Result;
			const v0Result = yield this._v0Import(gltf);
			if (v0Result != null) return v0Result;
			return null;
		});
	}
	_v1Import(gltf) {
		return __async2$1(this, null, function* () {
			var _a, _b, _c;
			const json = this.parser.json;
			if (!(((_a = json.extensionsUsed) == null ? void 0 : _a.indexOf("VRMC_vrm")) !== -1)) return null;
			const extension = (_b = json.extensions) == null ? void 0 : _b["VRMC_vrm"];
			if (extension == null) return null;
			const specVersion = extension.specVersion;
			if (!POSSIBLE_SPEC_VERSIONS5.has(specVersion)) {
				console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${specVersion}"`);
				return null;
			}
			const schemaMeta = extension.meta;
			if (!schemaMeta) return null;
			const licenseUrl = schemaMeta.licenseUrl;
			if (!new Set(this.acceptLicenseUrls).has(licenseUrl)) throw new Error(`VRMMetaLoaderPlugin: The license url "${licenseUrl}" is not accepted`);
			let thumbnailImage = void 0;
			if (this.needThumbnailImage && schemaMeta.thumbnailImage != null) thumbnailImage = (_c = yield this._extractGLTFImage(schemaMeta.thumbnailImage)) != null ? _c : void 0;
			return {
				metaVersion: "1",
				name: schemaMeta.name,
				version: schemaMeta.version,
				authors: schemaMeta.authors,
				copyrightInformation: schemaMeta.copyrightInformation,
				contactInformation: schemaMeta.contactInformation,
				references: schemaMeta.references,
				thirdPartyLicenses: schemaMeta.thirdPartyLicenses,
				thumbnailImage,
				licenseUrl: schemaMeta.licenseUrl,
				avatarPermission: schemaMeta.avatarPermission,
				allowExcessivelyViolentUsage: schemaMeta.allowExcessivelyViolentUsage,
				allowExcessivelySexualUsage: schemaMeta.allowExcessivelySexualUsage,
				commercialUsage: schemaMeta.commercialUsage,
				allowPoliticalOrReligiousUsage: schemaMeta.allowPoliticalOrReligiousUsage,
				allowAntisocialOrHateUsage: schemaMeta.allowAntisocialOrHateUsage,
				creditNotation: schemaMeta.creditNotation,
				allowRedistribution: schemaMeta.allowRedistribution,
				modification: schemaMeta.modification,
				otherLicenseUrl: schemaMeta.otherLicenseUrl
			};
		});
	}
	_v0Import(gltf) {
		return __async2$1(this, null, function* () {
			var _a;
			const vrmExt = (_a = this.parser.json.extensions) == null ? void 0 : _a.VRM;
			if (!vrmExt) return null;
			const schemaMeta = vrmExt.meta;
			if (!schemaMeta) return null;
			if (!this.acceptV0Meta) throw new Error("VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false");
			let texture;
			if (this.needThumbnailImage && schemaMeta.texture != null && schemaMeta.texture !== -1) texture = yield this.parser.getDependency("texture", schemaMeta.texture);
			return {
				metaVersion: "0",
				allowedUserName: schemaMeta.allowedUserName,
				author: schemaMeta.author,
				commercialUssageName: schemaMeta.commercialUssageName,
				contactInformation: schemaMeta.contactInformation,
				licenseName: schemaMeta.licenseName,
				otherLicenseUrl: schemaMeta.otherLicenseUrl,
				otherPermissionUrl: schemaMeta.otherPermissionUrl,
				reference: schemaMeta.reference,
				sexualUssageName: schemaMeta.sexualUssageName,
				texture: texture != null ? texture : void 0,
				title: schemaMeta.title,
				version: schemaMeta.version,
				violentUssageName: schemaMeta.violentUssageName
			};
		});
	}
	_extractGLTFImage(index) {
		return __async2$1(this, null, function* () {
			var _a;
			const source = (_a = this.parser.json.images) == null ? void 0 : _a[index];
			if (source == null) {
				console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${index}] of glTF as a thumbnail but the image doesn't exist`);
				return null;
			}
			let sourceURI = source.uri;
			if (source.bufferView != null) {
				const bufferView = yield this.parser.getDependency("bufferView", source.bufferView);
				const blob = new Blob([bufferView], { type: source.mimeType });
				sourceURI = URL.createObjectURL(blob);
			}
			if (sourceURI == null) {
				console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${index}] of glTF as a thumbnail but the image couldn't load properly`);
				return null;
			}
			return yield new ImageLoader().loadAsync(resolveURL(sourceURI, this.parser.options.path)).catch((error) => {
				console.error(error);
				console.warn("VRMMetaLoaderPlugin: Failed to load a thumbnail image");
				return null;
			});
		});
	}
};
var VRMCore = class {
	/**
	* Create a new VRM instance.
	*
	* @param params {@link VRMParameters} that represents components of the VRM
	*/
	constructor(params) {
		this.scene = params.scene;
		this.meta = params.meta;
		this.humanoid = params.humanoid;
		this.expressionManager = params.expressionManager;
		this.firstPerson = params.firstPerson;
		this.lookAt = params.lookAt;
	}
	/**
	* **You need to call this on your update loop.**
	*
	* This function updates every VRM components.
	*
	* @param delta deltaTime
	*/
	update(delta) {
		this.humanoid.update();
		if (this.lookAt) this.lookAt.update(delta);
		if (this.expressionManager) this.expressionManager.update();
	}
};
var VRM = class extends VRMCore {
	/**
	* Create a new VRM instance.
	*
	* @param params {@link VRMParameters} that represents components of the VRM
	*/
	constructor(params) {
		super(params);
		this.materials = params.materials;
		this.springBoneManager = params.springBoneManager;
		this.nodeConstraintManager = params.nodeConstraintManager;
	}
	/**
	* **You need to call this on your update loop.**
	*
	* This function updates every VRM components.
	*
	* @param delta deltaTime
	*/
	update(delta) {
		super.update(delta);
		if (this.nodeConstraintManager) this.nodeConstraintManager.update();
		if (this.springBoneManager) this.springBoneManager.update(delta);
		if (this.materials) this.materials.forEach((material) => {
			if (material.update) material.update(delta);
		});
	}
};
var __defProp = Object.defineProperty;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, {
	enumerable: true,
	configurable: true,
	writable: true,
	value
}) : obj[key] = value;
var __spreadValues = (a, b) => {
	for (var prop in b || (b = {})) if (__hasOwnProp.call(b, prop)) __defNormalProp(a, prop, b[prop]);
	if (__getOwnPropSymbols) {
		for (var prop of __getOwnPropSymbols(b)) if (__propIsEnum.call(b, prop)) __defNormalProp(a, prop, b[prop]);
	}
	return a;
};
var __async3 = (__this, __arguments, generator) => {
	return new Promise((resolve, reject) => {
		var fulfilled = (value) => {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		};
		var rejected = (value) => {
			try {
				step(generator.throw(value));
			} catch (e) {
				reject(e);
			}
		};
		var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
		step((generator = generator.apply(__this, __arguments)).next());
	});
};
var colorSpaceEncodingMap = {
	"": 3e3,
	srgb: 3001
};
function setTextureColorSpace(texture, colorSpace) {
	if (parseInt("184", 10) >= 152) texture.colorSpace = colorSpace;
	else texture.encoding = colorSpaceEncodingMap[colorSpace];
}
var GLTFMToonMaterialParamsAssignHelper = class {
	get pending() {
		return Promise.all(this._pendings);
	}
	constructor(parser, materialParams) {
		this._parser = parser;
		this._materialParams = materialParams;
		this._pendings = [];
	}
	assignPrimitive(key, value) {
		if (value != null) this._materialParams[key] = value;
	}
	assignColor(key, value, convertSRGBToLinear) {
		if (value != null) {
			const color = new Color().fromArray(value);
			if (convertSRGBToLinear) color.convertSRGBToLinear();
			this._materialParams[key] = color;
		}
	}
	assignTexture(key, texture, isColorTexture) {
		return __async3(this, null, function* () {
			const promise = __async3(this, null, function* () {
				if (texture != null) {
					yield this._parser.assignTexture(this._materialParams, key, texture);
					if (isColorTexture) setTextureColorSpace(this._materialParams[key], "srgb");
				}
			});
			this._pendings.push(promise);
			return promise;
		});
	}
	assignTextureByIndex(key, textureIndex, isColorTexture) {
		return __async3(this, null, function* () {
			return this.assignTexture(key, textureIndex != null ? { index: textureIndex } : void 0, isColorTexture);
		});
	}
};
var mtoon_default = "// #define PHONG\n\nvarying vec3 vViewPosition;\n\n#ifndef FLAT_SHADED\n  varying vec3 vNormal;\n#endif\n\n#include <common>\n\n// #include <uv_pars_vertex>\n#ifdef MTOON_USE_UV\n  varying vec2 vUv;\n\n  // COMPAT: pre-r151 uses a common uvTransform\n  #if THREE_VRM_THREE_REVISION < 151\n    uniform mat3 uvTransform;\n  #endif\n#endif\n\n// #include <uv2_pars_vertex>\n// COMAPT: pre-r151 uses uv2 for lightMap and aoMap\n#if THREE_VRM_THREE_REVISION < 151\n  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n    attribute vec2 uv2;\n    varying vec2 vUv2;\n    uniform mat3 uv2Transform;\n  #endif\n#endif\n\n// #include <displacementmap_pars_vertex>\n// #include <envmap_pars_vertex>\n#include <color_pars_vertex>\n#include <fog_pars_vertex>\n#include <morphtarget_pars_vertex>\n#include <skinning_pars_vertex>\n#include <shadowmap_pars_vertex>\n#include <logdepthbuf_pars_vertex>\n#include <clipping_planes_pars_vertex>\n\n#ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE\n  uniform sampler2D outlineWidthMultiplyTexture;\n  uniform mat3 outlineWidthMultiplyTextureUvTransform;\n#endif\n\nuniform float outlineWidthFactor;\n\nvoid main() {\n\n  // #include <uv_vertex>\n  #ifdef MTOON_USE_UV\n    // COMPAT: pre-r151 uses a common uvTransform\n    #if THREE_VRM_THREE_REVISION >= 151\n      vUv = uv;\n    #else\n      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;\n    #endif\n  #endif\n\n  // #include <uv2_vertex>\n  // COMAPT: pre-r151 uses uv2 for lightMap and aoMap\n  #if THREE_VRM_THREE_REVISION < 151\n    #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n      vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;\n    #endif\n  #endif\n\n  #include <color_vertex>\n\n  #include <beginnormal_vertex>\n  #include <morphnormal_vertex>\n  #include <skinbase_vertex>\n  #include <skinnormal_vertex>\n\n  // we need this to compute the outline properly\n  objectNormal = normalize( objectNormal );\n\n  #include <defaultnormal_vertex>\n\n  #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED\n    vNormal = normalize( transformedNormal );\n  #endif\n\n  #include <begin_vertex>\n\n  #include <morphtarget_vertex>\n  #include <skinning_vertex>\n  // #include <displacementmap_vertex>\n  #include <project_vertex>\n  #include <logdepthbuf_vertex>\n  #include <clipping_planes_vertex>\n\n  vViewPosition = - mvPosition.xyz;\n\n  #ifdef OUTLINE\n    float worldNormalLength = length( transformedNormal );\n    vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;\n\n    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE\n      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;\n      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;\n      outlineOffset *= outlineTex;\n    #endif\n\n    #ifdef OUTLINE_WIDTH_SCREEN\n      outlineOffset *= vViewPosition.z / projectionMatrix[ 1 ].y;\n    #endif\n\n    gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );\n\n    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic\n  #endif\n\n  #include <worldpos_vertex>\n  // #include <envmap_vertex>\n  #include <shadowmap_vertex>\n  #include <fog_vertex>\n\n}";
var mtoon_default2 = "// #define PHONG\n\nuniform vec3 litFactor;\n\nuniform float opacity;\n\nuniform vec3 shadeColorFactor;\n#ifdef USE_SHADEMULTIPLYTEXTURE\n  uniform sampler2D shadeMultiplyTexture;\n  uniform mat3 shadeMultiplyTextureUvTransform;\n#endif\n\nuniform float shadingShiftFactor;\nuniform float shadingToonyFactor;\n\n#ifdef USE_SHADINGSHIFTTEXTURE\n  uniform sampler2D shadingShiftTexture;\n  uniform mat3 shadingShiftTextureUvTransform;\n  uniform float shadingShiftTextureScale;\n#endif\n\nuniform float giEqualizationFactor;\n\nuniform vec3 parametricRimColorFactor;\n#ifdef USE_RIMMULTIPLYTEXTURE\n  uniform sampler2D rimMultiplyTexture;\n  uniform mat3 rimMultiplyTextureUvTransform;\n#endif\nuniform float rimLightingMixFactor;\nuniform float parametricRimFresnelPowerFactor;\nuniform float parametricRimLiftFactor;\n\n#ifdef USE_MATCAPTEXTURE\n  uniform vec3 matcapFactor;\n  uniform sampler2D matcapTexture;\n  uniform mat3 matcapTextureUvTransform;\n#endif\n\nuniform vec3 emissive;\nuniform float emissiveIntensity;\n\nuniform vec3 outlineColorFactor;\nuniform float outlineLightingMixFactor;\n\n#ifdef USE_UVANIMATIONMASKTEXTURE\n  uniform sampler2D uvAnimationMaskTexture;\n  uniform mat3 uvAnimationMaskTextureUvTransform;\n#endif\n\nuniform float uvAnimationScrollXOffset;\nuniform float uvAnimationScrollYOffset;\nuniform float uvAnimationRotationPhase;\n\n#include <common>\n#include <packing>\n#include <dithering_pars_fragment>\n#include <color_pars_fragment>\n\n// #include <uv_pars_fragment>\n#if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )\n  varying vec2 vUv;\n#endif\n\n// #include <uv2_pars_fragment>\n// COMAPT: pre-r151 uses uv2 for lightMap and aoMap\n#if THREE_VRM_THREE_REVISION < 151\n  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )\n    varying vec2 vUv2;\n  #endif\n#endif\n\n#include <map_pars_fragment>\n\n#ifdef USE_MAP\n  uniform mat3 mapUvTransform;\n#endif\n\n// #include <alphamap_pars_fragment>\n\n#include <alphatest_pars_fragment>\n\n#include <aomap_pars_fragment>\n// #include <lightmap_pars_fragment>\n#include <emissivemap_pars_fragment>\n\n#ifdef USE_EMISSIVEMAP\n  uniform mat3 emissiveMapUvTransform;\n#endif\n\n// #include <envmap_common_pars_fragment>\n// #include <envmap_pars_fragment>\n// #include <cube_uv_reflection_fragment>\n#include <fog_pars_fragment>\n\n// #include <bsdfs>\n// COMPAT: pre-r151 doesn't have BRDF_Lambert in <common>\n#if THREE_VRM_THREE_REVISION < 151\n  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {\n    return RECIPROCAL_PI * diffuseColor;\n  }\n#endif\n\n#include <lights_pars_begin>\n\n#include <normal_pars_fragment>\n\n// #include <lights_phong_pars_fragment>\nvarying vec3 vViewPosition;\n\nstruct MToonMaterial {\n  vec3 diffuseColor;\n  vec3 shadeColor;\n  float shadingShift;\n};\n\nfloat linearstep( float a, float b, float t ) {\n  return clamp( ( t - a ) / ( b - a ), 0.0, 1.0 );\n}\n\n/**\n * Convert NdotL into toon shading factor using shadingShift and shadingToony\n */\nfloat getShading(\n  const in float dotNL,\n  const in float shadow,\n  const in float shadingShift\n) {\n  float shading = dotNL;\n  shading = shading + shadingShift;\n  shading = linearstep( -1.0 + shadingToonyFactor, 1.0 - shadingToonyFactor, shading );\n  shading *= shadow;\n  return shading;\n}\n\n/**\n * Mix diffuseColor and shadeColor using shading factor and light color\n */\nvec3 getDiffuse(\n  const in MToonMaterial material,\n  const in float shading,\n  in vec3 lightColor\n) {\n  #ifdef DEBUG_LITSHADERATE\n    return vec3( BRDF_Lambert( shading * lightColor ) );\n  #endif\n\n  vec3 col = lightColor * BRDF_Lambert( mix( material.shadeColor, material.diffuseColor, shading ) );\n\n  // The \"comment out if you want to PBR absolutely\" line\n  #ifdef V0_COMPAT_SHADE\n    col = min( col, material.diffuseColor );\n  #endif\n\n  return col;\n}\n\n// COMPAT: pre-r156 uses a struct GeometricContext\n#if THREE_VRM_THREE_REVISION >= 157\n  void RE_Direct_MToon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {\n    float dotNL = clamp( dot( geometryNormal, directLight.direction ), -1.0, 1.0 );\n    vec3 irradiance = directLight.color;\n\n    // directSpecular will be used for rim lighting, not an actual specular\n    reflectedLight.directSpecular += irradiance;\n\n    irradiance *= dotNL;\n\n    float shading = getShading( dotNL, shadow, material.shadingShift );\n\n    // toon shaded diffuse\n    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );\n  }\n\n  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {\n    // indirect diffuse will use diffuseColor, no shadeColor involved\n    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n\n    // directSpecular will be used for rim lighting, not an actual specular\n    reflectedLight.directSpecular += irradiance;\n  }\n#else\n  void RE_Direct_MToon( const in IncidentLight directLight, const in GeometricContext geometry, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {\n    float dotNL = clamp( dot( geometry.normal, directLight.direction ), -1.0, 1.0 );\n    vec3 irradiance = directLight.color;\n\n    // directSpecular will be used for rim lighting, not an actual specular\n    reflectedLight.directSpecular += irradiance;\n\n    irradiance *= dotNL;\n\n    float shading = getShading( dotNL, shadow, material.shadingShift );\n\n    // toon shaded diffuse\n    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );\n  }\n\n  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in GeometricContext geometry, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {\n    // indirect diffuse will use diffuseColor, no shadeColor involved\n    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );\n\n    // directSpecular will be used for rim lighting, not an actual specular\n    reflectedLight.directSpecular += irradiance;\n  }\n#endif\n\n#define RE_Direct RE_Direct_MToon\n#define RE_IndirectDiffuse RE_IndirectDiffuse_MToon\n#define Material_LightProbeLOD( material ) (0)\n\n#include <shadowmap_pars_fragment>\n// #include <bumpmap_pars_fragment>\n\n// #include <normalmap_pars_fragment>\n#ifdef USE_NORMALMAP\n\n  uniform sampler2D normalMap;\n  uniform mat3 normalMapUvTransform;\n  uniform vec2 normalScale;\n\n#endif\n\n// COMPAT: pre-r151\n// USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151\n#if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )\n\n  uniform mat3 normalMatrix;\n\n#endif\n\n// COMPAT: pre-r151\n// USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151\n#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( TANGENTSPACE_NORMALMAP ) )\n\n  // Per-Pixel Tangent Space Normal Mapping\n  // http://hacksoflife.blogspot.ch/2009/11/per-pixel-tangent-space-normal-mapping.html\n\n  // three-vrm specific change: it requires `uv` as an input in order to support uv scrolls\n\n  // Temporary compat against shader change @ Three.js r126, r151\n  #if THREE_VRM_THREE_REVISION >= 151\n\n    mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {\n\n      vec3 q0 = dFdx( eye_pos.xyz );\n      vec3 q1 = dFdy( eye_pos.xyz );\n      vec2 st0 = dFdx( uv.st );\n      vec2 st1 = dFdy( uv.st );\n\n      vec3 N = surf_norm;\n\n      vec3 q1perp = cross( q1, N );\n      vec3 q0perp = cross( N, q0 );\n\n      vec3 T = q1perp * st0.x + q0perp * st1.x;\n      vec3 B = q1perp * st0.y + q0perp * st1.y;\n\n      float det = max( dot( T, T ), dot( B, B ) );\n      float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );\n\n      return mat3( T * scale, B * scale, N );\n\n    }\n\n  #else\n\n    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {\n\n      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );\n      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );\n      vec2 st0 = dFdx( uv.st );\n      vec2 st1 = dFdy( uv.st );\n\n      vec3 N = normalize( surf_norm );\n\n      vec3 q1perp = cross( q1, N );\n      vec3 q0perp = cross( N, q0 );\n\n      vec3 T = q1perp * st0.x + q0perp * st1.x;\n      vec3 B = q1perp * st0.y + q0perp * st1.y;\n\n      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0\n      // TODO: Is this still required? Or shall I make a PR about it?\n      if ( length( T ) == 0.0 || length( B ) == 0.0 ) {\n        return surf_norm;\n      }\n\n      float det = max( dot( T, T ), dot( B, B ) );\n      float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );\n\n      return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );\n\n    }\n\n  #endif\n\n#endif\n\n// #include <specularmap_pars_fragment>\n#include <logdepthbuf_pars_fragment>\n#include <clipping_planes_pars_fragment>\n\n// == post correction ==========================================================\nvoid postCorrection() {\n  #include <tonemapping_fragment>\n  #include <colorspace_fragment>\n  #include <fog_fragment>\n  #include <premultiplied_alpha_fragment>\n  #include <dithering_fragment>\n}\n\n// == main procedure ===========================================================\nvoid main() {\n  #include <clipping_planes_fragment>\n\n  vec2 uv = vec2(0.5, 0.5);\n\n  #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )\n    uv = vUv;\n\n    float uvAnimMask = 1.0;\n    #ifdef USE_UVANIMATIONMASKTEXTURE\n      vec2 uvAnimationMaskTextureUv = ( uvAnimationMaskTextureUvTransform * vec3( uv, 1 ) ).xy;\n      uvAnimMask = texture2D( uvAnimationMaskTexture, uvAnimationMaskTextureUv ).b;\n    #endif\n\n    float uvRotCos = cos( uvAnimationRotationPhase * uvAnimMask );\n    float uvRotSin = sin( uvAnimationRotationPhase * uvAnimMask );\n    uv = mat2( uvRotCos, -uvRotSin, uvRotSin, uvRotCos ) * ( uv - 0.5 ) + 0.5;\n    uv = uv + vec2( uvAnimationScrollXOffset, uvAnimationScrollYOffset ) * uvAnimMask;\n  #endif\n\n  #ifdef DEBUG_UV\n    gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );\n    #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )\n      gl_FragColor = vec4( uv, 0.0, 1.0 );\n    #endif\n    return;\n  #endif\n\n  vec4 diffuseColor = vec4( litFactor, opacity );\n  ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );\n  vec3 totalEmissiveRadiance = emissive * emissiveIntensity;\n\n  #include <logdepthbuf_fragment>\n\n  // #include <map_fragment>\n  #ifdef USE_MAP\n    vec2 mapUv = ( mapUvTransform * vec3( uv, 1 ) ).xy;\n    vec4 sampledDiffuseColor = texture2D( map, mapUv );\n    #ifdef DECODE_VIDEO_TEXTURE\n      sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );\n    #endif\n    diffuseColor *= sampledDiffuseColor;\n  #endif\n\n  // #include <color_fragment>\n  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )\n    diffuseColor.rgb *= vColor;\n  #endif\n\n  // #include <alphamap_fragment>\n\n  #include <alphatest_fragment>\n\n  // #include <specularmap_fragment>\n\n  // #include <normal_fragment_begin>\n  float faceDirection = gl_FrontFacing ? 1.0 : -1.0;\n\n  #ifdef FLAT_SHADED\n\n    vec3 fdx = dFdx( vViewPosition );\n    vec3 fdy = dFdy( vViewPosition );\n    vec3 normal = normalize( cross( fdx, fdy ) );\n\n  #else\n\n    vec3 normal = normalize( vNormal );\n\n    #ifdef DOUBLE_SIDED\n\n      normal *= faceDirection;\n\n    #endif\n\n  #endif\n\n  #ifdef USE_NORMALMAP\n\n    vec2 normalMapUv = ( normalMapUvTransform * vec3( uv, 1 ) ).xy;\n\n  #endif\n\n  #ifdef USE_NORMALMAP_TANGENTSPACE\n\n    #ifdef USE_TANGENT\n\n      mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\n    #else\n\n      mat3 tbn = getTangentFrame( - vViewPosition, normal, normalMapUv );\n\n    #endif\n\n    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\n      tbn[0] *= faceDirection;\n      tbn[1] *= faceDirection;\n\n    #endif\n\n  #endif\n\n  #ifdef USE_CLEARCOAT_NORMALMAP\n\n    #ifdef USE_TANGENT\n\n      mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );\n\n    #else\n\n      mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );\n\n    #endif\n\n    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )\n\n      tbn2[0] *= faceDirection;\n      tbn2[1] *= faceDirection;\n\n    #endif\n\n  #endif\n\n  // non perturbed normal for clearcoat among others\n\n  vec3 nonPerturbedNormal = normal;\n\n  #ifdef OUTLINE\n    normal *= -1.0;\n  #endif\n\n  // #include <normal_fragment_maps>\n\n  // COMPAT: pre-r151\n  // USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151\n  #if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )\n\n    normal = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals\n\n    #ifdef FLIP_SIDED\n\n      normal = - normal;\n\n    #endif\n\n    #ifdef DOUBLE_SIDED\n\n      normal = normal * faceDirection;\n\n    #endif\n\n    normal = normalize( normalMatrix * normal );\n\n  // COMPAT: pre-r151\n  // USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151\n  #elif defined( USE_NORMALMAP_TANGENTSPACE ) || defined( TANGENTSPACE_NORMALMAP )\n\n    vec3 mapN = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0;\n    mapN.xy *= normalScale;\n\n    // COMPAT: pre-r151\n    #if THREE_VRM_THREE_REVISION >= 151 || defined( USE_TANGENT )\n\n      normal = normalize( tbn * mapN );\n\n    #else\n\n      normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN, faceDirection );\n\n    #endif\n\n  #endif\n\n  // #include <emissivemap_fragment>\n  #ifdef USE_EMISSIVEMAP\n    vec2 emissiveMapUv = ( emissiveMapUvTransform * vec3( uv, 1 ) ).xy;\n    totalEmissiveRadiance *= texture2D( emissiveMap, emissiveMapUv ).rgb;\n  #endif\n\n  #ifdef DEBUG_NORMAL\n    gl_FragColor = vec4( 0.5 + 0.5 * normal, 1.0 );\n    return;\n  #endif\n\n  // -- MToon: lighting --------------------------------------------------------\n  // accumulation\n  // #include <lights_phong_fragment>\n  MToonMaterial material;\n\n  material.diffuseColor = diffuseColor.rgb;\n\n  material.shadeColor = shadeColorFactor;\n  #ifdef USE_SHADEMULTIPLYTEXTURE\n    vec2 shadeMultiplyTextureUv = ( shadeMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;\n    material.shadeColor *= texture2D( shadeMultiplyTexture, shadeMultiplyTextureUv ).rgb;\n  #endif\n\n  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )\n    material.shadeColor.rgb *= vColor;\n  #endif\n\n  material.shadingShift = shadingShiftFactor;\n  #ifdef USE_SHADINGSHIFTTEXTURE\n    vec2 shadingShiftTextureUv = ( shadingShiftTextureUvTransform * vec3( uv, 1 ) ).xy;\n    material.shadingShift += texture2D( shadingShiftTexture, shadingShiftTextureUv ).r * shadingShiftTextureScale;\n  #endif\n\n  // #include <lights_fragment_begin>\n\n  // MToon Specific changes:\n  // Since we want to take shadows into account of shading instead of irradiance,\n  // we had to modify the codes that multiplies the results of shadowmap into color of direct lights.\n\n  // COMPAT: pre-r156 uses a struct GeometricContext\n  #if THREE_VRM_THREE_REVISION >= 157\n    vec3 geometryPosition = - vViewPosition;\n    vec3 geometryNormal = normal;\n    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\n\n    vec3 geometryClearcoatNormal;\n\n    #ifdef USE_CLEARCOAT\n\n      geometryClearcoatNormal = clearcoatNormal;\n\n    #endif\n  #else\n    GeometricContext geometry;\n\n    geometry.position = - vViewPosition;\n    geometry.normal = normal;\n    geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );\n\n    #ifdef USE_CLEARCOAT\n\n      geometry.clearcoatNormal = clearcoatNormal;\n\n    #endif\n  #endif\n\n  IncidentLight directLight;\n\n  // since these variables will be used in unrolled loop, we have to define in prior\n  float shadow;\n\n  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )\n\n    PointLight pointLight;\n    #if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0\n    PointLightShadow pointLightShadow;\n    #endif\n\n    #pragma unroll_loop_start\n    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {\n\n      pointLight = pointLights[ i ];\n\n      // COMPAT: pre-r156 uses a struct GeometricContext\n      #if THREE_VRM_THREE_REVISION >= 157\n        getPointLightInfo( pointLight, geometryPosition, directLight );\n      #else\n        getPointLightInfo( pointLight, geometry, directLight );\n      #endif\n\n      shadow = 1.0;\n      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )\n      pointLightShadow = pointLightShadows[ i ];\n      // COMPAT: pre-r166\n      // r166 introduced shadowIntensity\n      #if THREE_VRM_THREE_REVISION >= 166\n        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n      #else\n        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;\n      #endif\n      #endif\n\n      // COMPAT: pre-r156 uses a struct GeometricContext\n      #if THREE_VRM_THREE_REVISION >= 157\n        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );\n      #else\n        RE_Direct( directLight, geometry, material, shadow, reflectedLight );\n      #endif\n\n    }\n    #pragma unroll_loop_end\n\n  #endif\n\n  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )\n\n    SpotLight spotLight;\n    // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS, r144+ uses NUM_SPOT_LIGHT_COORDS\n    #if THREE_VRM_THREE_REVISION >= 144\n      #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_COORDS > 0\n      SpotLightShadow spotLightShadow;\n      #endif\n    #elif defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0\n    SpotLightShadow spotLightShadow;\n    #endif\n\n    #pragma unroll_loop_start\n    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {\n\n      spotLight = spotLights[ i ];\n\n      // COMPAT: pre-r156 uses a struct GeometricContext\n      #if THREE_VRM_THREE_REVISION >= 157\n        getSpotLightInfo( spotLight, geometryPosition, directLight );\n      #else\n        getSpotLightInfo( spotLight, geometry, directLight );\n      #endif\n\n      shadow = 1.0;\n      // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS and vSpotShadowCoord, r144+ uses NUM_SPOT_LIGHT_COORDS and vSpotLightCoord\n      // COMPAT: pre-r166 does not have shadowIntensity, r166+ has shadowIntensity\n      #if THREE_VRM_THREE_REVISION >= 166\n        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )\n        spotLightShadow = spotLightShadows[ i ];\n        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n        #endif\n      #elif THREE_VRM_THREE_REVISION >= 144\n        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )\n        spotLightShadow = spotLightShadows[ i ];\n        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;\n        #endif\n      #elif defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )\n      spotLightShadow = spotLightShadows[ i ];\n      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;\n      #endif\n\n      // COMPAT: pre-r156 uses a struct GeometricContext\n      #if THREE_VRM_THREE_REVISION >= 157\n        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );\n      #else\n        RE_Direct( directLight, geometry, material, shadow, reflectedLight );\n      #endif\n\n    }\n    #pragma unroll_loop_end\n\n  #endif\n\n  #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )\n\n    DirectionalLight directionalLight;\n    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0\n    DirectionalLightShadow directionalLightShadow;\n    #endif\n\n    #pragma unroll_loop_start\n    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {\n\n      directionalLight = directionalLights[ i ];\n\n      // COMPAT: pre-r156 uses a struct GeometricContext\n      #if THREE_VRM_THREE_REVISION >= 157\n        getDirectionalLightInfo( directionalLight, directLight );\n      #else\n        getDirectionalLightInfo( directionalLight, geometry, directLight );\n      #endif\n\n      shadow = 1.0;\n      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )\n      directionalLightShadow = directionalLightShadows[ i ];\n      // COMPAT: pre-r166\n      // r166 introduced shadowIntensity\n      #if THREE_VRM_THREE_REVISION >= 166\n        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n      #else\n        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;\n      #endif\n      #endif\n\n      // COMPAT: pre-r156 uses a struct GeometricContext\n      #if THREE_VRM_THREE_REVISION >= 157\n        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );\n      #else\n        RE_Direct( directLight, geometry, material, shadow, reflectedLight );\n      #endif\n\n    }\n    #pragma unroll_loop_end\n\n  #endif\n\n  // #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )\n\n  //   RectAreaLight rectAreaLight;\n\n  //   #pragma unroll_loop_start\n  //   for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {\n\n  //     rectAreaLight = rectAreaLights[ i ];\n  //     RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );\n\n  //   }\n  //   #pragma unroll_loop_end\n\n  // #endif\n\n  #if defined( RE_IndirectDiffuse )\n\n    vec3 iblIrradiance = vec3( 0.0 );\n\n    vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );\n\n    // COMPAT: pre-r156 uses a struct GeometricContext\n    // COMPAT: pre-r156 doesn't have a define USE_LIGHT_PROBES\n    #if THREE_VRM_THREE_REVISION >= 157\n      #if defined( USE_LIGHT_PROBES )\n        irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );\n      #endif\n    #else\n      irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );\n    #endif\n\n    #if ( NUM_HEMI_LIGHTS > 0 )\n\n      #pragma unroll_loop_start\n      for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {\n\n        // COMPAT: pre-r156 uses a struct GeometricContext\n        #if THREE_VRM_THREE_REVISION >= 157\n          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );\n        #else\n          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );\n        #endif\n\n      }\n      #pragma unroll_loop_end\n\n    #endif\n\n  #endif\n\n  // #if defined( RE_IndirectSpecular )\n\n  //   vec3 radiance = vec3( 0.0 );\n  //   vec3 clearcoatRadiance = vec3( 0.0 );\n\n  // #endif\n\n  #include <lights_fragment_maps>\n  #include <lights_fragment_end>\n\n  // modulation\n  #include <aomap_fragment>\n\n  vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;\n\n  #ifdef DEBUG_LITSHADERATE\n    gl_FragColor = vec4( col, diffuseColor.a );\n    postCorrection();\n    return;\n  #endif\n\n  // -- MToon: rim lighting -----------------------------------------\n  vec3 viewDir = normalize( vViewPosition );\n\n  #ifndef PHYSICALLY_CORRECT_LIGHTS\n    reflectedLight.directSpecular /= PI;\n  #endif\n  vec3 rimMix = mix( vec3( 1.0 ), reflectedLight.directSpecular, rimLightingMixFactor );\n\n  vec3 rim = parametricRimColorFactor * pow( saturate( 1.0 - dot( viewDir, normal ) + parametricRimLiftFactor ), parametricRimFresnelPowerFactor );\n\n  #ifdef USE_MATCAPTEXTURE\n    {\n      vec3 x = normalize( vec3( viewDir.z, 0.0, -viewDir.x ) );\n      vec3 y = cross( viewDir, x ); // guaranteed to be normalized\n      vec2 sphereUv = 0.5 + 0.5 * vec2( dot( x, normal ), -dot( y, normal ) );\n      sphereUv = ( matcapTextureUvTransform * vec3( sphereUv, 1 ) ).xy;\n      vec3 matcap = texture2D( matcapTexture, sphereUv ).rgb;\n      rim += matcapFactor * matcap;\n    }\n  #endif\n\n  #ifdef USE_RIMMULTIPLYTEXTURE\n    vec2 rimMultiplyTextureUv = ( rimMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;\n    rim *= texture2D( rimMultiplyTexture, rimMultiplyTextureUv ).rgb;\n  #endif\n\n  col += rimMix * rim;\n\n  // -- MToon: Emission --------------------------------------------------------\n  col += totalEmissiveRadiance;\n\n  // #include <envmap_fragment>\n\n  // -- Almost done! -----------------------------------------------------------\n  #if defined( OUTLINE )\n    col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );\n  #endif\n\n  #ifdef OPAQUE\n    diffuseColor.a = 1.0;\n  #endif\n\n  gl_FragColor = vec4( col, diffuseColor.a );\n  postCorrection();\n}\n";
var MToonMaterialDebugMode = {
	None: "none",
	Normal: "normal",
	LitShadeRate: "litShadeRate",
	UV: "uv"
};
var MToonMaterialOutlineWidthMode = {
	None: "none",
	WorldCoordinates: "worldCoordinates",
	ScreenCoordinates: "screenCoordinates"
};
var encodingColorSpaceMap = {
	3e3: "",
	3001: "srgb"
};
function getTextureColorSpace(texture) {
	if (parseInt("184", 10) >= 152) return texture.colorSpace;
	else return encodingColorSpaceMap[texture.encoding];
}
var MToonMaterial = class extends ShaderMaterial {
	constructor(parameters = {}) {
		var _a;
		super({
			vertexShader: mtoon_default,
			fragmentShader: mtoon_default2
		});
		this.uvAnimationScrollXSpeedFactor = 0;
		this.uvAnimationScrollYSpeedFactor = 0;
		this.uvAnimationRotationSpeedFactor = 0;
		this.fog = true;
		this.normalMapType = 0;
		this._ignoreVertexColor = true;
		this._v0CompatShade = false;
		this._debugMode = MToonMaterialDebugMode.None;
		this._outlineWidthMode = MToonMaterialOutlineWidthMode.None;
		this._isOutline = false;
		if (parameters.transparentWithZWrite) parameters.depthWrite = true;
		delete parameters.transparentWithZWrite;
		parameters.fog = true;
		parameters.lights = true;
		parameters.clipping = true;
		this.uniforms = UniformsUtils.merge([
			UniformsLib.common,
			UniformsLib.normalmap,
			UniformsLib.emissivemap,
			UniformsLib.fog,
			UniformsLib.lights,
			{
				litFactor: { value: new Color(1, 1, 1) },
				mapUvTransform: { value: new Matrix3() },
				colorAlpha: { value: 1 },
				normalMapUvTransform: { value: new Matrix3() },
				shadeColorFactor: { value: new Color(0, 0, 0) },
				shadeMultiplyTexture: { value: null },
				shadeMultiplyTextureUvTransform: { value: new Matrix3() },
				shadingShiftFactor: { value: 0 },
				shadingShiftTexture: { value: null },
				shadingShiftTextureUvTransform: { value: new Matrix3() },
				shadingShiftTextureScale: { value: 1 },
				shadingToonyFactor: { value: .9 },
				giEqualizationFactor: { value: .9 },
				matcapFactor: { value: new Color(1, 1, 1) },
				matcapTexture: { value: null },
				matcapTextureUvTransform: { value: new Matrix3() },
				parametricRimColorFactor: { value: new Color(0, 0, 0) },
				rimMultiplyTexture: { value: null },
				rimMultiplyTextureUvTransform: { value: new Matrix3() },
				rimLightingMixFactor: { value: 1 },
				parametricRimFresnelPowerFactor: { value: 5 },
				parametricRimLiftFactor: { value: 0 },
				emissive: { value: new Color(0, 0, 0) },
				emissiveIntensity: { value: 1 },
				emissiveMapUvTransform: { value: new Matrix3() },
				outlineWidthMultiplyTexture: { value: null },
				outlineWidthMultiplyTextureUvTransform: { value: new Matrix3() },
				outlineWidthFactor: { value: 0 },
				outlineColorFactor: { value: new Color(0, 0, 0) },
				outlineLightingMixFactor: { value: 1 },
				uvAnimationMaskTexture: { value: null },
				uvAnimationMaskTextureUvTransform: { value: new Matrix3() },
				uvAnimationScrollXOffset: { value: 0 },
				uvAnimationScrollYOffset: { value: 0 },
				uvAnimationRotationPhase: { value: 0 }
			},
			(_a = parameters.uniforms) != null ? _a : {}
		]);
		this.setValues(parameters);
		this._uploadUniformsWorkaround();
		this.customProgramCacheKey = () => [
			...Object.entries(this._generateDefines()).map(([token, macro]) => `${token}:${macro}`),
			this.matcapTexture ? `matcapTextureColorSpace:${getTextureColorSpace(this.matcapTexture)}` : "",
			this.shadeMultiplyTexture ? `shadeMultiplyTextureColorSpace:${getTextureColorSpace(this.shadeMultiplyTexture)}` : "",
			this.rimMultiplyTexture ? `rimMultiplyTextureColorSpace:${getTextureColorSpace(this.rimMultiplyTexture)}` : ""
		].join(",");
		this.onBeforeCompile = (shader) => {
			const threeRevision = parseInt("184", 10);
			const defines = Object.entries(__spreadValues(__spreadValues({}, this._generateDefines()), this.defines)).filter(([token, macro]) => !!macro).map(([token, macro]) => `#define ${token} ${macro}`).join("\n") + "\n";
			shader.vertexShader = defines + shader.vertexShader;
			shader.fragmentShader = defines + shader.fragmentShader;
			if (threeRevision < 154) shader.fragmentShader = shader.fragmentShader.replace("#include <colorspace_fragment>", "#include <encodings_fragment>");
		};
	}
	get color() {
		return this.uniforms.litFactor.value;
	}
	set color(value) {
		this.uniforms.litFactor.value = value;
	}
	get map() {
		return this.uniforms.map.value;
	}
	set map(value) {
		this.uniforms.map.value = value;
	}
	get normalMap() {
		return this.uniforms.normalMap.value;
	}
	set normalMap(value) {
		this.uniforms.normalMap.value = value;
	}
	get normalScale() {
		return this.uniforms.normalScale.value;
	}
	set normalScale(value) {
		this.uniforms.normalScale.value = value;
	}
	get emissive() {
		return this.uniforms.emissive.value;
	}
	set emissive(value) {
		this.uniforms.emissive.value = value;
	}
	get emissiveIntensity() {
		return this.uniforms.emissiveIntensity.value;
	}
	set emissiveIntensity(value) {
		this.uniforms.emissiveIntensity.value = value;
	}
	get emissiveMap() {
		return this.uniforms.emissiveMap.value;
	}
	set emissiveMap(value) {
		this.uniforms.emissiveMap.value = value;
	}
	get shadeColorFactor() {
		return this.uniforms.shadeColorFactor.value;
	}
	set shadeColorFactor(value) {
		this.uniforms.shadeColorFactor.value = value;
	}
	get shadeMultiplyTexture() {
		return this.uniforms.shadeMultiplyTexture.value;
	}
	set shadeMultiplyTexture(value) {
		this.uniforms.shadeMultiplyTexture.value = value;
	}
	get shadingShiftFactor() {
		return this.uniforms.shadingShiftFactor.value;
	}
	set shadingShiftFactor(value) {
		this.uniforms.shadingShiftFactor.value = value;
	}
	get shadingShiftTexture() {
		return this.uniforms.shadingShiftTexture.value;
	}
	set shadingShiftTexture(value) {
		this.uniforms.shadingShiftTexture.value = value;
	}
	get shadingShiftTextureScale() {
		return this.uniforms.shadingShiftTextureScale.value;
	}
	set shadingShiftTextureScale(value) {
		this.uniforms.shadingShiftTextureScale.value = value;
	}
	get shadingToonyFactor() {
		return this.uniforms.shadingToonyFactor.value;
	}
	set shadingToonyFactor(value) {
		this.uniforms.shadingToonyFactor.value = value;
	}
	get giEqualizationFactor() {
		return this.uniforms.giEqualizationFactor.value;
	}
	set giEqualizationFactor(value) {
		this.uniforms.giEqualizationFactor.value = value;
	}
	get matcapFactor() {
		return this.uniforms.matcapFactor.value;
	}
	set matcapFactor(value) {
		this.uniforms.matcapFactor.value = value;
	}
	get matcapTexture() {
		return this.uniforms.matcapTexture.value;
	}
	set matcapTexture(value) {
		this.uniforms.matcapTexture.value = value;
	}
	get parametricRimColorFactor() {
		return this.uniforms.parametricRimColorFactor.value;
	}
	set parametricRimColorFactor(value) {
		this.uniforms.parametricRimColorFactor.value = value;
	}
	get rimMultiplyTexture() {
		return this.uniforms.rimMultiplyTexture.value;
	}
	set rimMultiplyTexture(value) {
		this.uniforms.rimMultiplyTexture.value = value;
	}
	get rimLightingMixFactor() {
		return this.uniforms.rimLightingMixFactor.value;
	}
	set rimLightingMixFactor(value) {
		this.uniforms.rimLightingMixFactor.value = value;
	}
	get parametricRimFresnelPowerFactor() {
		return this.uniforms.parametricRimFresnelPowerFactor.value;
	}
	set parametricRimFresnelPowerFactor(value) {
		this.uniforms.parametricRimFresnelPowerFactor.value = value;
	}
	get parametricRimLiftFactor() {
		return this.uniforms.parametricRimLiftFactor.value;
	}
	set parametricRimLiftFactor(value) {
		this.uniforms.parametricRimLiftFactor.value = value;
	}
	get outlineWidthMultiplyTexture() {
		return this.uniforms.outlineWidthMultiplyTexture.value;
	}
	set outlineWidthMultiplyTexture(value) {
		this.uniforms.outlineWidthMultiplyTexture.value = value;
	}
	get outlineWidthFactor() {
		return this.uniforms.outlineWidthFactor.value;
	}
	set outlineWidthFactor(value) {
		this.uniforms.outlineWidthFactor.value = value;
	}
	get outlineColorFactor() {
		return this.uniforms.outlineColorFactor.value;
	}
	set outlineColorFactor(value) {
		this.uniforms.outlineColorFactor.value = value;
	}
	get outlineLightingMixFactor() {
		return this.uniforms.outlineLightingMixFactor.value;
	}
	set outlineLightingMixFactor(value) {
		this.uniforms.outlineLightingMixFactor.value = value;
	}
	get uvAnimationMaskTexture() {
		return this.uniforms.uvAnimationMaskTexture.value;
	}
	set uvAnimationMaskTexture(value) {
		this.uniforms.uvAnimationMaskTexture.value = value;
	}
	get uvAnimationScrollXOffset() {
		return this.uniforms.uvAnimationScrollXOffset.value;
	}
	set uvAnimationScrollXOffset(value) {
		this.uniforms.uvAnimationScrollXOffset.value = value;
	}
	get uvAnimationScrollYOffset() {
		return this.uniforms.uvAnimationScrollYOffset.value;
	}
	set uvAnimationScrollYOffset(value) {
		this.uniforms.uvAnimationScrollYOffset.value = value;
	}
	get uvAnimationRotationPhase() {
		return this.uniforms.uvAnimationRotationPhase.value;
	}
	set uvAnimationRotationPhase(value) {
		this.uniforms.uvAnimationRotationPhase.value = value;
	}
	/**
	* When this is `true`, vertex colors will be ignored.
	* `true` by default.
	*/
	get ignoreVertexColor() {
		return this._ignoreVertexColor;
	}
	set ignoreVertexColor(value) {
		this._ignoreVertexColor = value;
		this.needsUpdate = true;
	}
	/**
	* There is a line of the shader called "comment out if you want to PBR absolutely" in VRM0.0 MToon.
	* When this is true, the material enables the line to make it compatible with the legacy rendering of VRM.
	* Usually not recommended to turn this on.
	* `false` by default.
	*/
	get v0CompatShade() {
		return this._v0CompatShade;
	}
	/**
	* There is a line of the shader called "comment out if you want to PBR absolutely" in VRM0.0 MToon.
	* When this is true, the material enables the line to make it compatible with the legacy rendering of VRM.
	* Usually not recommended to turn this on.
	* `false` by default.
	*/
	set v0CompatShade(v) {
		this._v0CompatShade = v;
		this.needsUpdate = true;
	}
	/**
	* Debug mode for the material.
	* You can visualize several components for diagnosis using debug mode.
	*
	* See: {@link MToonMaterialDebugMode}
	*/
	get debugMode() {
		return this._debugMode;
	}
	/**
	* Debug mode for the material.
	* You can visualize several components for diagnosis using debug mode.
	*
	* See: {@link MToonMaterialDebugMode}
	*/
	set debugMode(m) {
		this._debugMode = m;
		this.needsUpdate = true;
	}
	get outlineWidthMode() {
		return this._outlineWidthMode;
	}
	set outlineWidthMode(m) {
		this._outlineWidthMode = m;
		this.needsUpdate = true;
	}
	get isOutline() {
		return this._isOutline;
	}
	set isOutline(b) {
		this._isOutline = b;
		this.needsUpdate = true;
	}
	/**
	* Readonly boolean that indicates this is a {@link MToonMaterial}.
	*/
	get isMToonMaterial() {
		return true;
	}
	/**
	* Update this material.
	*
	* @param delta deltaTime since last update
	*/
	update(delta) {
		this._uploadUniformsWorkaround();
		this._updateUVAnimation(delta);
	}
	copy(source) {
		super.copy(source);
		this.map = source.map;
		this.normalMap = source.normalMap;
		this.emissiveMap = source.emissiveMap;
		this.shadeMultiplyTexture = source.shadeMultiplyTexture;
		this.shadingShiftTexture = source.shadingShiftTexture;
		this.matcapTexture = source.matcapTexture;
		this.rimMultiplyTexture = source.rimMultiplyTexture;
		this.outlineWidthMultiplyTexture = source.outlineWidthMultiplyTexture;
		this.uvAnimationMaskTexture = source.uvAnimationMaskTexture;
		this.normalMapType = source.normalMapType;
		this.uvAnimationScrollXSpeedFactor = source.uvAnimationScrollXSpeedFactor;
		this.uvAnimationScrollYSpeedFactor = source.uvAnimationScrollYSpeedFactor;
		this.uvAnimationRotationSpeedFactor = source.uvAnimationRotationSpeedFactor;
		this.ignoreVertexColor = source.ignoreVertexColor;
		this.v0CompatShade = source.v0CompatShade;
		this.debugMode = source.debugMode;
		this.outlineWidthMode = source.outlineWidthMode;
		this.isOutline = source.isOutline;
		this.needsUpdate = true;
		return this;
	}
	/**
	* Update UV animation state.
	* Intended to be called via {@link update}.
	* @param delta deltaTime
	*/
	_updateUVAnimation(delta) {
		this.uniforms.uvAnimationScrollXOffset.value += delta * this.uvAnimationScrollXSpeedFactor;
		this.uniforms.uvAnimationScrollYOffset.value += delta * this.uvAnimationScrollYSpeedFactor;
		this.uniforms.uvAnimationRotationPhase.value += delta * this.uvAnimationRotationSpeedFactor;
		this.uniforms.alphaTest.value = this.alphaTest;
		this.uniformsNeedUpdate = true;
	}
	/**
	* Upload uniforms that need to upload but doesn't automatically because of reasons.
	* Intended to be called via {@link constructor} and {@link update}.
	*/
	_uploadUniformsWorkaround() {
		this.uniforms.opacity.value = this.opacity;
		this._updateTextureMatrix(this.uniforms.map, this.uniforms.mapUvTransform);
		this._updateTextureMatrix(this.uniforms.normalMap, this.uniforms.normalMapUvTransform);
		this._updateTextureMatrix(this.uniforms.emissiveMap, this.uniforms.emissiveMapUvTransform);
		this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture, this.uniforms.shadeMultiplyTextureUvTransform);
		this._updateTextureMatrix(this.uniforms.shadingShiftTexture, this.uniforms.shadingShiftTextureUvTransform);
		this._updateTextureMatrix(this.uniforms.matcapTexture, this.uniforms.matcapTextureUvTransform);
		this._updateTextureMatrix(this.uniforms.rimMultiplyTexture, this.uniforms.rimMultiplyTextureUvTransform);
		this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture, this.uniforms.outlineWidthMultiplyTextureUvTransform);
		this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture, this.uniforms.uvAnimationMaskTextureUvTransform);
		this.uniformsNeedUpdate = true;
	}
	/**
	* Returns a map object of preprocessor token and macro of the shader program.
	*/
	_generateDefines() {
		const threeRevision = parseInt("184", 10);
		const useUvInVert = this.outlineWidthMultiplyTexture !== null;
		const useUvInFrag = this.map !== null || this.normalMap !== null || this.emissiveMap !== null || this.shadeMultiplyTexture !== null || this.shadingShiftTexture !== null || this.rimMultiplyTexture !== null || this.uvAnimationMaskTexture !== null;
		return {
			THREE_VRM_THREE_REVISION: threeRevision,
			OUTLINE: this._isOutline,
			MTOON_USE_UV: useUvInVert || useUvInFrag,
			MTOON_UVS_VERTEX_ONLY: useUvInVert && !useUvInFrag,
			V0_COMPAT_SHADE: this._v0CompatShade,
			USE_SHADEMULTIPLYTEXTURE: this.shadeMultiplyTexture !== null,
			USE_SHADINGSHIFTTEXTURE: this.shadingShiftTexture !== null,
			USE_MATCAPTEXTURE: this.matcapTexture !== null,
			USE_RIMMULTIPLYTEXTURE: this.rimMultiplyTexture !== null,
			USE_OUTLINEWIDTHMULTIPLYTEXTURE: this._isOutline && this.outlineWidthMultiplyTexture !== null,
			USE_UVANIMATIONMASKTEXTURE: this.uvAnimationMaskTexture !== null,
			IGNORE_VERTEX_COLOR: this._ignoreVertexColor === true,
			DEBUG_NORMAL: this._debugMode === "normal",
			DEBUG_LITSHADERATE: this._debugMode === "litShadeRate",
			DEBUG_UV: this._debugMode === "uv",
			OUTLINE_WIDTH_SCREEN: this._isOutline && this._outlineWidthMode === MToonMaterialOutlineWidthMode.ScreenCoordinates
		};
	}
	_updateTextureMatrix(src, dst) {
		if (src.value) {
			if (src.value.matrixAutoUpdate) src.value.updateMatrix();
			dst.value.copy(src.value.matrix);
		}
	}
};
var POSSIBLE_SPEC_VERSIONS6 = /* @__PURE__ */ new Set(["1.0", "1.0-beta"]);
var _MToonMaterialLoaderPlugin = class _MToonMaterialLoaderPlugin2 {
	get name() {
		return _MToonMaterialLoaderPlugin2.EXTENSION_NAME;
	}
	constructor(parser, options = {}) {
		var _a, _b, _c, _d;
		this.parser = parser;
		this.materialType = (_a = options.materialType) != null ? _a : MToonMaterial;
		this.renderOrderOffset = (_b = options.renderOrderOffset) != null ? _b : 0;
		this.v0CompatShade = (_c = options.v0CompatShade) != null ? _c : false;
		this.debugMode = (_d = options.debugMode) != null ? _d : "none";
		this._mToonMaterialSet = /* @__PURE__ */ new Set();
	}
	beforeRoot() {
		return __async3(this, null, function* () {
			this._removeUnlitExtensionIfMToonExists();
		});
	}
	afterRoot(gltf) {
		return __async3(this, null, function* () {
			gltf.userData.vrmMToonMaterials = Array.from(this._mToonMaterialSet);
		});
	}
	getMaterialType(materialIndex) {
		if (this._getMToonExtension(materialIndex)) return this.materialType;
		return null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = this._getMToonExtension(materialIndex);
		if (extension) return this._extendMaterialParams(extension, materialParams);
		return null;
	}
	loadMesh(meshIndex) {
		return __async3(this, null, function* () {
			var _a;
			const parser = this.parser;
			const meshDef = (_a = parser.json.meshes) == null ? void 0 : _a[meshIndex];
			if (meshDef == null) throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${meshIndex}] of glTF but the mesh doesn't exist`);
			const primitivesDef = meshDef.primitives;
			const meshOrGroup = yield parser.loadMesh(meshIndex);
			if (primitivesDef.length === 1) {
				const mesh = meshOrGroup;
				const materialIndex = primitivesDef[0].material;
				if (materialIndex != null) this._setupPrimitive(mesh, materialIndex);
			} else {
				const group = meshOrGroup;
				for (let i = 0; i < primitivesDef.length; i++) {
					const mesh = group.children[i];
					const materialIndex = primitivesDef[i].material;
					if (materialIndex != null) this._setupPrimitive(mesh, materialIndex);
				}
			}
			return meshOrGroup;
		});
	}
	/**
	* Delete use of `KHR_materials_unlit` from its `materials` if the material is using MToon.
	*
	* Since GLTFLoader have so many hardcoded procedure related to `KHR_materials_unlit`
	* we have to delete the extension before we start to parse the glTF.
	*/
	_removeUnlitExtensionIfMToonExists() {
		this.parser.json.materials?.map((materialDef, iMaterial) => {
			var _a;
			if (this._getMToonExtension(iMaterial) && ((_a = materialDef.extensions) == null ? void 0 : _a["KHR_materials_unlit"])) delete materialDef.extensions["KHR_materials_unlit"];
		});
	}
	_getMToonExtension(materialIndex) {
		var _a, _b;
		const materialDef = (_a = this.parser.json.materials) == null ? void 0 : _a[materialIndex];
		if (materialDef == null) {
			console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${materialIndex}] of glTF but the material doesn't exist`);
			return;
		}
		const extension = (_b = materialDef.extensions) == null ? void 0 : _b[_MToonMaterialLoaderPlugin2.EXTENSION_NAME];
		if (extension == null) return;
		const specVersion = extension.specVersion;
		if (!POSSIBLE_SPEC_VERSIONS6.has(specVersion)) {
			console.warn(`MToonMaterialLoaderPlugin: Unknown ${_MToonMaterialLoaderPlugin2.EXTENSION_NAME} specVersion "${specVersion}"`);
			return;
		}
		return extension;
	}
	_extendMaterialParams(extension, materialParams) {
		return __async3(this, null, function* () {
			var _a;
			delete materialParams.metalness;
			delete materialParams.roughness;
			const assignHelper = new GLTFMToonMaterialParamsAssignHelper(this.parser, materialParams);
			assignHelper.assignPrimitive("transparentWithZWrite", extension.transparentWithZWrite);
			assignHelper.assignColor("shadeColorFactor", extension.shadeColorFactor);
			assignHelper.assignTexture("shadeMultiplyTexture", extension.shadeMultiplyTexture, true);
			assignHelper.assignPrimitive("shadingShiftFactor", extension.shadingShiftFactor);
			assignHelper.assignTexture("shadingShiftTexture", extension.shadingShiftTexture, true);
			assignHelper.assignPrimitive("shadingShiftTextureScale", (_a = extension.shadingShiftTexture) == null ? void 0 : _a.scale);
			assignHelper.assignPrimitive("shadingToonyFactor", extension.shadingToonyFactor);
			assignHelper.assignPrimitive("giEqualizationFactor", extension.giEqualizationFactor);
			assignHelper.assignColor("matcapFactor", extension.matcapFactor);
			assignHelper.assignTexture("matcapTexture", extension.matcapTexture, true);
			assignHelper.assignColor("parametricRimColorFactor", extension.parametricRimColorFactor);
			assignHelper.assignTexture("rimMultiplyTexture", extension.rimMultiplyTexture, true);
			assignHelper.assignPrimitive("rimLightingMixFactor", extension.rimLightingMixFactor);
			assignHelper.assignPrimitive("parametricRimFresnelPowerFactor", extension.parametricRimFresnelPowerFactor);
			assignHelper.assignPrimitive("parametricRimLiftFactor", extension.parametricRimLiftFactor);
			assignHelper.assignPrimitive("outlineWidthMode", extension.outlineWidthMode);
			assignHelper.assignPrimitive("outlineWidthFactor", extension.outlineWidthFactor);
			assignHelper.assignTexture("outlineWidthMultiplyTexture", extension.outlineWidthMultiplyTexture, false);
			assignHelper.assignColor("outlineColorFactor", extension.outlineColorFactor);
			assignHelper.assignPrimitive("outlineLightingMixFactor", extension.outlineLightingMixFactor);
			assignHelper.assignTexture("uvAnimationMaskTexture", extension.uvAnimationMaskTexture, false);
			assignHelper.assignPrimitive("uvAnimationScrollXSpeedFactor", extension.uvAnimationScrollXSpeedFactor);
			assignHelper.assignPrimitive("uvAnimationScrollYSpeedFactor", extension.uvAnimationScrollYSpeedFactor);
			assignHelper.assignPrimitive("uvAnimationRotationSpeedFactor", extension.uvAnimationRotationSpeedFactor);
			assignHelper.assignPrimitive("v0CompatShade", this.v0CompatShade);
			assignHelper.assignPrimitive("debugMode", this.debugMode);
			yield assignHelper.pending;
		});
	}
	/**
	* This will do two processes that is required to render MToon properly.
	*
	* - Set render order
	* - Generate outline
	*
	* @param mesh A target GLTF primitive
	* @param materialIndex The material index of the primitive
	*/
	_setupPrimitive(mesh, materialIndex) {
		const extension = this._getMToonExtension(materialIndex);
		if (extension) {
			mesh.renderOrder = this._parseRenderOrder(extension) + this.renderOrderOffset;
			this._generateOutline(mesh);
			this._addToMaterialSet(mesh);
			return;
		}
	}
	/**
	* Check whether the material should generate outline or not.
	* @param surfaceMaterial The material to check
	* @returns True if the material should generate outline
	*/
	_shouldGenerateOutline(surfaceMaterial) {
		return typeof surfaceMaterial.outlineWidthMode === "string" && surfaceMaterial.outlineWidthMode !== "none" && typeof surfaceMaterial.outlineWidthFactor === "number" && surfaceMaterial.outlineWidthFactor > 0;
	}
	/**
	* Generate outline for the given mesh, if it needs.
	*
	* @param mesh The target mesh
	*/
	_generateOutline(mesh) {
		const surfaceMaterial = mesh.material;
		if (!(surfaceMaterial instanceof Material)) return;
		if (!this._shouldGenerateOutline(surfaceMaterial)) return;
		mesh.material = [surfaceMaterial];
		const outlineMaterial = surfaceMaterial.clone();
		outlineMaterial.name += " (Outline)";
		outlineMaterial.isOutline = true;
		outlineMaterial.side = 1;
		mesh.material.push(outlineMaterial);
		const geometry = mesh.geometry;
		const primitiveVertices = geometry.index ? geometry.index.count : geometry.attributes.position.count / 3;
		geometry.addGroup(0, primitiveVertices, 0);
		geometry.addGroup(0, primitiveVertices, 1);
	}
	_addToMaterialSet(mesh) {
		const materialOrMaterials = mesh.material;
		const materialSet = /* @__PURE__ */ new Set();
		if (Array.isArray(materialOrMaterials)) materialOrMaterials.forEach((material) => materialSet.add(material));
		else materialSet.add(materialOrMaterials);
		for (const material of materialSet) this._mToonMaterialSet.add(material);
	}
	_parseRenderOrder(extension) {
		var _a;
		return (extension.transparentWithZWrite ? 0 : 19) + ((_a = extension.renderQueueOffsetNumber) != null ? _a : 0);
	}
};
_MToonMaterialLoaderPlugin.EXTENSION_NAME = "VRMC_materials_mtoon";
var MToonMaterialLoaderPlugin = _MToonMaterialLoaderPlugin;
var __async4 = (__this, __arguments, generator) => {
	return new Promise((resolve, reject) => {
		var fulfilled = (value) => {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		};
		var rejected = (value) => {
			try {
				step(generator.throw(value));
			} catch (e) {
				reject(e);
			}
		};
		var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
		step((generator = generator.apply(__this, __arguments)).next());
	});
};
var _VRMMaterialsHDREmissiveMultiplierLoaderPlugin = class _VRMMaterialsHDREmissiveMultiplierLoaderPlugin2 {
	get name() {
		return _VRMMaterialsHDREmissiveMultiplierLoaderPlugin2.EXTENSION_NAME;
	}
	constructor(parser) {
		this.parser = parser;
	}
	extendMaterialParams(materialIndex, materialParams) {
		return __async4(this, null, function* () {
			const extension = this._getHDREmissiveMultiplierExtension(materialIndex);
			if (extension == null) return;
			console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");
			materialParams.emissiveIntensity = extension.emissiveMultiplier;
		});
	}
	_getHDREmissiveMultiplierExtension(materialIndex) {
		var _a, _b;
		const materialDef = (_a = this.parser.json.materials) == null ? void 0 : _a[materialIndex];
		if (materialDef == null) {
			console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${materialIndex}] of glTF but the material doesn't exist`);
			return;
		}
		const extension = (_b = materialDef.extensions) == null ? void 0 : _b[_VRMMaterialsHDREmissiveMultiplierLoaderPlugin2.EXTENSION_NAME];
		if (extension == null) return;
		return extension;
	}
};
_VRMMaterialsHDREmissiveMultiplierLoaderPlugin.EXTENSION_NAME = "VRMC_materials_hdr_emissiveMultiplier";
var VRMMaterialsHDREmissiveMultiplierLoaderPlugin = _VRMMaterialsHDREmissiveMultiplierLoaderPlugin;
var __defProp2 = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols2 = Object.getOwnPropertySymbols;
var __hasOwnProp2 = Object.prototype.hasOwnProperty;
var __propIsEnum2 = Object.prototype.propertyIsEnumerable;
var __defNormalProp2 = (obj, key, value) => key in obj ? __defProp2(obj, key, {
	enumerable: true,
	configurable: true,
	writable: true,
	value
}) : obj[key] = value;
var __spreadValues2 = (a, b) => {
	for (var prop in b || (b = {})) if (__hasOwnProp2.call(b, prop)) __defNormalProp2(a, prop, b[prop]);
	if (__getOwnPropSymbols2) {
		for (var prop of __getOwnPropSymbols2(b)) if (__propIsEnum2.call(b, prop)) __defNormalProp2(a, prop, b[prop]);
	}
	return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __async5 = (__this, __arguments, generator) => {
	return new Promise((resolve, reject) => {
		var fulfilled = (value) => {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		};
		var rejected = (value) => {
			try {
				step(generator.throw(value));
			} catch (e) {
				reject(e);
			}
		};
		var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
		step((generator = generator.apply(__this, __arguments)).next());
	});
};
function gammaEOTF(e) {
	return Math.pow(e, 2.2);
}
var VRMMaterialsV0CompatPlugin = class {
	get name() {
		return "VRMMaterialsV0CompatPlugin";
	}
	constructor(parser) {
		var _a;
		this.parser = parser;
		this._renderQueueMapTransparent = /* @__PURE__ */ new Map();
		this._renderQueueMapTransparentZWrite = /* @__PURE__ */ new Map();
		const json = this.parser.json;
		json.extensionsUsed = (_a = json.extensionsUsed) != null ? _a : [];
		if (json.extensionsUsed.indexOf("KHR_texture_transform") === -1) json.extensionsUsed.push("KHR_texture_transform");
	}
	beforeRoot() {
		return __async5(this, null, function* () {
			var _a;
			const json = this.parser.json;
			const v0VRMExtension = (_a = json.extensions) == null ? void 0 : _a["VRM"];
			const v0MaterialProperties = v0VRMExtension == null ? void 0 : v0VRMExtension.materialProperties;
			if (!v0MaterialProperties) return;
			this._populateRenderQueueMap(v0MaterialProperties);
			v0MaterialProperties.forEach((materialProperties, materialIndex) => {
				var _a2, _b;
				const materialDef = (_a2 = json.materials) == null ? void 0 : _a2[materialIndex];
				if (materialDef == null) {
					console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${materialIndex}] of glTF but the material doesn't exist`);
					return;
				}
				if (materialProperties.shader === "VRM/MToon") {
					const material = this._parseV0MToonProperties(materialProperties, materialDef);
					json.materials[materialIndex] = material;
				} else if ((_b = materialProperties.shader) == null ? void 0 : _b.startsWith("VRM/Unlit")) {
					const material = this._parseV0UnlitProperties(materialProperties, materialDef);
					json.materials[materialIndex] = material;
				} else if (materialProperties.shader === "VRM_USE_GLTFSHADER") {} else console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${materialProperties.shader}`);
			});
		});
	}
	_parseV0MToonProperties(materialProperties, schemaMaterial) {
		var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D, _E, _F, _G, _H, _I, _J, _K, _L, _M, _N, _O, _P, _Q, _R, _S, _T, _U, _V, _W, _X, _Y, _Z, __, _$, _aa;
		const isTransparent = (_b = (_a = materialProperties.keywordMap) == null ? void 0 : _a["_ALPHABLEND_ON"]) != null ? _b : false;
		const transparentWithZWrite = ((_c = materialProperties.floatProperties) == null ? void 0 : _c["_ZWrite"]) === 1 && isTransparent;
		const renderQueueOffsetNumber = this._v0ParseRenderQueue(materialProperties);
		const isCutoff = (_e = (_d = materialProperties.keywordMap) == null ? void 0 : _d["_ALPHATEST_ON"]) != null ? _e : false;
		const alphaMode = isTransparent ? "BLEND" : isCutoff ? "MASK" : "OPAQUE";
		const alphaCutoff = isCutoff ? (_g = (_f = materialProperties.floatProperties) == null ? void 0 : _f["_Cutoff"]) != null ? _g : .5 : void 0;
		const doubleSided = ((_i = (_h = materialProperties.floatProperties) == null ? void 0 : _h["_CullMode"]) != null ? _i : 2) === 0;
		const textureTransformExt = this._portTextureTransform(materialProperties);
		const baseColorFactor = ((_k = (_j = materialProperties.vectorProperties) == null ? void 0 : _j["_Color"]) != null ? _k : [
			1,
			1,
			1,
			1
		]).map((v, i) => i === 3 ? v : gammaEOTF(v));
		const baseColorTextureIndex = (_l = materialProperties.textureProperties) == null ? void 0 : _l["_MainTex"];
		const baseColorTexture = baseColorTextureIndex != null ? {
			index: baseColorTextureIndex,
			extensions: __spreadValues2({}, textureTransformExt)
		} : void 0;
		const normalTextureScale = (_n = (_m = materialProperties.floatProperties) == null ? void 0 : _m["_BumpScale"]) != null ? _n : 1;
		const normalTextureIndex = (_o = materialProperties.textureProperties) == null ? void 0 : _o["_BumpMap"];
		const normalTexture = normalTextureIndex != null ? {
			index: normalTextureIndex,
			scale: normalTextureScale,
			extensions: __spreadValues2({}, textureTransformExt)
		} : void 0;
		const emissiveFactor = ((_q = (_p = materialProperties.vectorProperties) == null ? void 0 : _p["_EmissionColor"]) != null ? _q : [
			0,
			0,
			0,
			1
		]).map(gammaEOTF);
		const emissiveTextureIndex = (_r = materialProperties.textureProperties) == null ? void 0 : _r["_EmissionMap"];
		const emissiveTexture = emissiveTextureIndex != null ? {
			index: emissiveTextureIndex,
			extensions: __spreadValues2({}, textureTransformExt)
		} : void 0;
		const shadeColorFactor = ((_t = (_s = materialProperties.vectorProperties) == null ? void 0 : _s["_ShadeColor"]) != null ? _t : [
			.97,
			.81,
			.86,
			1
		]).map(gammaEOTF);
		const shadeMultiplyTextureIndex = (_u = materialProperties.textureProperties) == null ? void 0 : _u["_ShadeTexture"];
		const shadeMultiplyTexture = shadeMultiplyTextureIndex != null ? {
			index: shadeMultiplyTextureIndex,
			extensions: __spreadValues2({}, textureTransformExt)
		} : void 0;
		let shadingShiftFactor = (_w = (_v = materialProperties.floatProperties) == null ? void 0 : _v["_ShadeShift"]) != null ? _w : 0;
		let shadingToonyFactor = (_y = (_x = materialProperties.floatProperties) == null ? void 0 : _x["_ShadeToony"]) != null ? _y : .9;
		shadingToonyFactor = MathUtils.lerp(shadingToonyFactor, 1, .5 + .5 * shadingShiftFactor);
		shadingShiftFactor = -shadingShiftFactor - (1 - shadingToonyFactor);
		const giIntensityFactor = (_A = (_z = materialProperties.floatProperties) == null ? void 0 : _z["_IndirectLightIntensity"]) != null ? _A : .1;
		const giEqualizationFactor = giIntensityFactor ? 1 - giIntensityFactor : void 0;
		const matcapTextureIndex = (_B = materialProperties.textureProperties) == null ? void 0 : _B["_SphereAdd"];
		const matcapFactor = matcapTextureIndex != null ? [
			1,
			1,
			1
		] : void 0;
		const matcapTexture = matcapTextureIndex != null ? { index: matcapTextureIndex } : void 0;
		const rimLightingMixFactor = (_D = (_C = materialProperties.floatProperties) == null ? void 0 : _C["_RimLightingMix"]) != null ? _D : 0;
		const rimMultiplyTextureIndex = (_E = materialProperties.textureProperties) == null ? void 0 : _E["_RimTexture"];
		const rimMultiplyTexture = rimMultiplyTextureIndex != null ? {
			index: rimMultiplyTextureIndex,
			extensions: __spreadValues2({}, textureTransformExt)
		} : void 0;
		const parametricRimColorFactor = ((_G = (_F = materialProperties.vectorProperties) == null ? void 0 : _F["_RimColor"]) != null ? _G : [
			0,
			0,
			0,
			1
		]).map(gammaEOTF);
		const parametricRimFresnelPowerFactor = (_I = (_H = materialProperties.floatProperties) == null ? void 0 : _H["_RimFresnelPower"]) != null ? _I : 1;
		const parametricRimLiftFactor = (_K = (_J = materialProperties.floatProperties) == null ? void 0 : _J["_RimLift"]) != null ? _K : 0;
		const outlineWidthMode = [
			"none",
			"worldCoordinates",
			"screenCoordinates"
		][(_M = (_L = materialProperties.floatProperties) == null ? void 0 : _L["_OutlineWidthMode"]) != null ? _M : 0];
		let outlineWidthFactor = (_O = (_N = materialProperties.floatProperties) == null ? void 0 : _N["_OutlineWidth"]) != null ? _O : 0;
		outlineWidthFactor = .01 * outlineWidthFactor;
		const outlineWidthMultiplyTextureIndex = (_P = materialProperties.textureProperties) == null ? void 0 : _P["_OutlineWidthTexture"];
		const outlineWidthMultiplyTexture = outlineWidthMultiplyTextureIndex != null ? {
			index: outlineWidthMultiplyTextureIndex,
			extensions: __spreadValues2({}, textureTransformExt)
		} : void 0;
		const outlineColorFactor = ((_R = (_Q = materialProperties.vectorProperties) == null ? void 0 : _Q["_OutlineColor"]) != null ? _R : [
			0,
			0,
			0
		]).map(gammaEOTF);
		const outlineLightingMixFactor = ((_T = (_S = materialProperties.floatProperties) == null ? void 0 : _S["_OutlineColorMode"]) != null ? _T : 0) === 1 ? (_V = (_U = materialProperties.floatProperties) == null ? void 0 : _U["_OutlineLightingMix"]) != null ? _V : 1 : 0;
		const uvAnimationMaskTextureIndex = (_W = materialProperties.textureProperties) == null ? void 0 : _W["_UvAnimMaskTexture"];
		const uvAnimationMaskTexture = uvAnimationMaskTextureIndex != null ? {
			index: uvAnimationMaskTextureIndex,
			extensions: __spreadValues2({}, textureTransformExt)
		} : void 0;
		const uvAnimationScrollXSpeedFactor = (_Y = (_X = materialProperties.floatProperties) == null ? void 0 : _X["_UvAnimScrollX"]) != null ? _Y : 0;
		let uvAnimationScrollYSpeedFactor = (__ = (_Z = materialProperties.floatProperties) == null ? void 0 : _Z["_UvAnimScrollY"]) != null ? __ : 0;
		if (uvAnimationScrollYSpeedFactor != null) uvAnimationScrollYSpeedFactor = -uvAnimationScrollYSpeedFactor;
		const uvAnimationRotationSpeedFactor = (_aa = (_$ = materialProperties.floatProperties) == null ? void 0 : _$["_UvAnimRotation"]) != null ? _aa : 0;
		const mtoonExtension = {
			specVersion: "1.0",
			transparentWithZWrite,
			renderQueueOffsetNumber,
			shadeColorFactor,
			shadeMultiplyTexture,
			shadingShiftFactor,
			shadingToonyFactor,
			giEqualizationFactor,
			matcapFactor,
			matcapTexture,
			rimLightingMixFactor,
			rimMultiplyTexture,
			parametricRimColorFactor,
			parametricRimFresnelPowerFactor,
			parametricRimLiftFactor,
			outlineWidthMode,
			outlineWidthFactor,
			outlineWidthMultiplyTexture,
			outlineColorFactor,
			outlineLightingMixFactor,
			uvAnimationMaskTexture,
			uvAnimationScrollXSpeedFactor,
			uvAnimationScrollYSpeedFactor,
			uvAnimationRotationSpeedFactor
		};
		return __spreadProps(__spreadValues2({}, schemaMaterial), {
			pbrMetallicRoughness: {
				baseColorFactor,
				baseColorTexture
			},
			normalTexture,
			emissiveTexture,
			emissiveFactor,
			alphaMode,
			alphaCutoff,
			doubleSided,
			extensions: { VRMC_materials_mtoon: mtoonExtension }
		});
	}
	_parseV0UnlitProperties(materialProperties, schemaMaterial) {
		var _a, _b, _c, _d, _e;
		const isTransparentZWrite = materialProperties.shader === "VRM/UnlitTransparentZWrite";
		const isTransparent = materialProperties.shader === "VRM/UnlitTransparent" || isTransparentZWrite;
		const renderQueueOffsetNumber = this._v0ParseRenderQueue(materialProperties);
		const isCutoff = materialProperties.shader === "VRM/UnlitCutout";
		const alphaMode = isTransparent ? "BLEND" : isCutoff ? "MASK" : "OPAQUE";
		const alphaCutoff = isCutoff ? (_b = (_a = materialProperties.floatProperties) == null ? void 0 : _a["_Cutoff"]) != null ? _b : .5 : void 0;
		const textureTransformExt = this._portTextureTransform(materialProperties);
		const baseColorFactor = ((_d = (_c = materialProperties.vectorProperties) == null ? void 0 : _c["_Color"]) != null ? _d : [
			1,
			1,
			1,
			1
		]).map(gammaEOTF);
		const baseColorTextureIndex = (_e = materialProperties.textureProperties) == null ? void 0 : _e["_MainTex"];
		const baseColorTexture = baseColorTextureIndex != null ? {
			index: baseColorTextureIndex,
			extensions: __spreadValues2({}, textureTransformExt)
		} : void 0;
		const mtoonExtension = {
			specVersion: "1.0",
			transparentWithZWrite: isTransparentZWrite,
			renderQueueOffsetNumber,
			shadeColorFactor: baseColorFactor,
			shadeMultiplyTexture: baseColorTexture
		};
		return __spreadProps(__spreadValues2({}, schemaMaterial), {
			pbrMetallicRoughness: {
				baseColorFactor,
				baseColorTexture
			},
			alphaMode,
			alphaCutoff,
			extensions: { VRMC_materials_mtoon: mtoonExtension }
		});
	}
	/**
	* Create a glTF `KHR_texture_transform` extension from v0 texture transform info.
	*/
	_portTextureTransform(materialProperties) {
		var _a, _b, _c, _d, _e;
		const textureTransform = (_a = materialProperties.vectorProperties) == null ? void 0 : _a["_MainTex"];
		if (textureTransform == null) return {};
		const offset = [(_b = textureTransform == null ? void 0 : textureTransform[0]) != null ? _b : 0, (_c = textureTransform == null ? void 0 : textureTransform[1]) != null ? _c : 0];
		const scale = [(_d = textureTransform == null ? void 0 : textureTransform[2]) != null ? _d : 1, (_e = textureTransform == null ? void 0 : textureTransform[3]) != null ? _e : 1];
		offset[1] = 1 - scale[1] - offset[1];
		return { KHR_texture_transform: {
			offset,
			scale
		} };
	}
	/**
	* Convert v0 render order into v1 render order.
	* This uses a map from v0 render queue to v1 compliant render queue offset which is generated in {@link _populateRenderQueueMap}.
	*/
	_v0ParseRenderQueue(materialProperties) {
		var _a, _b;
		const isTransparentZWrite = materialProperties.shader === "VRM/UnlitTransparentZWrite";
		const isTransparent = ((_a = materialProperties.keywordMap) == null ? void 0 : _a["_ALPHABLEND_ON"]) != void 0 || materialProperties.shader === "VRM/UnlitTransparent" || isTransparentZWrite;
		const enabledZWrite = ((_b = materialProperties.floatProperties) == null ? void 0 : _b["_ZWrite"]) === 1 || isTransparentZWrite;
		let offset = 0;
		if (isTransparent) {
			const v0Queue = materialProperties.renderQueue;
			if (v0Queue != null) if (enabledZWrite) offset = this._renderQueueMapTransparentZWrite.get(v0Queue);
			else offset = this._renderQueueMapTransparent.get(v0Queue);
		}
		return offset;
	}
	/**
	* Create a map which maps v0 render queue to v1 compliant render queue offset.
	* This lists up all render queues the model use and creates a map to new render queue offsets in the same order.
	*/
	_populateRenderQueueMap(materialPropertiesList) {
		const renderQueuesTransparent = /* @__PURE__ */ new Set();
		const renderQueuesTransparentZWrite = /* @__PURE__ */ new Set();
		materialPropertiesList.forEach((materialProperties) => {
			var _a, _b;
			const isTransparentZWrite = materialProperties.shader === "VRM/UnlitTransparentZWrite";
			const isTransparent = ((_a = materialProperties.keywordMap) == null ? void 0 : _a["_ALPHABLEND_ON"]) != void 0 || materialProperties.shader === "VRM/UnlitTransparent" || isTransparentZWrite;
			const enabledZWrite = ((_b = materialProperties.floatProperties) == null ? void 0 : _b["_ZWrite"]) === 1 || isTransparentZWrite;
			if (isTransparent) {
				const v0Queue = materialProperties.renderQueue;
				if (v0Queue != null) if (enabledZWrite) renderQueuesTransparentZWrite.add(v0Queue);
				else renderQueuesTransparent.add(v0Queue);
			}
		});
		if (renderQueuesTransparent.size > 10) console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${renderQueuesTransparent.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`);
		if (renderQueuesTransparentZWrite.size > 10) console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${renderQueuesTransparentZWrite.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`);
		Array.from(renderQueuesTransparent).sort().forEach((queue, i) => {
			const newQueueOffset = Math.min(Math.max(i - renderQueuesTransparent.size + 1, -9), 0);
			this._renderQueueMapTransparent.set(queue, newQueueOffset);
		});
		Array.from(renderQueuesTransparentZWrite).sort().forEach((queue, i) => {
			const newQueueOffset = Math.min(Math.max(i, 0), 9);
			this._renderQueueMapTransparentZWrite.set(queue, newQueueOffset);
		});
	}
};
var __async6 = (__this, __arguments, generator) => {
	return new Promise((resolve, reject) => {
		var fulfilled = (value) => {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		};
		var rejected = (value) => {
			try {
				step(generator.throw(value));
			} catch (e) {
				reject(e);
			}
		};
		var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
		step((generator = generator.apply(__this, __arguments)).next());
	});
};
var _v3A6$1 = new Vector3();
var VRMNodeConstraintHelper = class extends Group {
	constructor(constraint) {
		super();
		this._attrPosition = new BufferAttribute(new Float32Array([
			0,
			0,
			0,
			0,
			0,
			0
		]), 3);
		this._attrPosition.setUsage(DynamicDrawUsage);
		const geometry = new BufferGeometry();
		geometry.setAttribute("position", this._attrPosition);
		this._line = new Line(geometry, new LineBasicMaterial({
			color: 16711935,
			depthTest: false,
			depthWrite: false
		}));
		this.add(this._line);
		this.constraint = constraint;
	}
	updateMatrixWorld(force) {
		_v3A6$1.setFromMatrixPosition(this.constraint.destination.matrixWorld);
		this._attrPosition.setXYZ(0, _v3A6$1.x, _v3A6$1.y, _v3A6$1.z);
		if (this.constraint.source) _v3A6$1.setFromMatrixPosition(this.constraint.source.matrixWorld);
		this._attrPosition.setXYZ(1, _v3A6$1.x, _v3A6$1.y, _v3A6$1.z);
		this._attrPosition.needsUpdate = true;
		super.updateMatrixWorld(force);
	}
};
function decomposePosition(matrix, target) {
	return target.set(matrix.elements[12], matrix.elements[13], matrix.elements[14]);
}
var _v3A22 = new Vector3();
var _v3B4 = new Vector3();
function decomposeRotation(matrix, target) {
	matrix.decompose(_v3A22, target, _v3B4);
	return target;
}
function quatInvertCompat2(target) {
	if (target.invert) target.invert();
	else target.inverse();
	return target;
}
var VRMNodeConstraint = class {
	/**
	* @param destination The destination object
	* @param source The source object
	*/
	constructor(destination, source) {
		this.destination = destination;
		this.source = source;
		this.weight = 1;
	}
};
var _v3A32 = new Vector3();
var _v3B22 = new Vector3();
var _v3C2 = new Vector3();
var _quatA7$1 = new Quaternion();
var _quatB4$1 = new Quaternion();
var _quatC2$1 = new Quaternion();
var VRMAimConstraint = class extends VRMNodeConstraint {
	/**
	* The aim axis of the constraint.
	*/
	get aimAxis() {
		return this._aimAxis;
	}
	/**
	* The aim axis of the constraint.
	*/
	set aimAxis(aimAxis) {
		this._aimAxis = aimAxis;
		this._v3AimAxis.set(aimAxis === "PositiveX" ? 1 : aimAxis === "NegativeX" ? -1 : 0, aimAxis === "PositiveY" ? 1 : aimAxis === "NegativeY" ? -1 : 0, aimAxis === "PositiveZ" ? 1 : aimAxis === "NegativeZ" ? -1 : 0);
	}
	get dependencies() {
		const set = /* @__PURE__ */ new Set([this.source]);
		if (this.destination.parent) set.add(this.destination.parent);
		return set;
	}
	constructor(destination, source) {
		super(destination, source);
		this._aimAxis = "PositiveX";
		this._v3AimAxis = new Vector3(1, 0, 0);
		this._dstRestQuat = new Quaternion();
	}
	setInitState() {
		this._dstRestQuat.copy(this.destination.quaternion);
	}
	update() {
		this.destination.updateWorldMatrix(true, false);
		this.source.updateWorldMatrix(true, false);
		const dstParentWorldQuat = _quatA7$1.identity();
		const invDstParentWorldQuat = _quatB4$1.identity();
		if (this.destination.parent) {
			decomposeRotation(this.destination.parent.matrixWorld, dstParentWorldQuat);
			quatInvertCompat2(invDstParentWorldQuat.copy(dstParentWorldQuat));
		}
		const a0 = _v3A32.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(dstParentWorldQuat);
		const a1 = decomposePosition(this.source.matrixWorld, _v3B22).sub(decomposePosition(this.destination.matrixWorld, _v3C2)).normalize();
		const targetQuat = _quatC2$1.setFromUnitVectors(a0, a1).premultiply(invDstParentWorldQuat).multiply(dstParentWorldQuat).multiply(this._dstRestQuat);
		this.destination.quaternion.copy(this._dstRestQuat).slerp(targetQuat, this.weight);
	}
};
function traverseAncestorsFromRoot(object, callback) {
	const ancestors = [object];
	let head = object.parent;
	while (head !== null) {
		ancestors.unshift(head);
		head = head.parent;
	}
	ancestors.forEach((ancestor) => {
		callback(ancestor);
	});
}
var VRMNodeConstraintManager = class {
	constructor() {
		this._constraints = /* @__PURE__ */ new Set();
		this._objectConstraintsMap = /* @__PURE__ */ new Map();
	}
	get constraints() {
		return this._constraints;
	}
	addConstraint(constraint) {
		this._constraints.add(constraint);
		let objectSet = this._objectConstraintsMap.get(constraint.destination);
		if (objectSet == null) {
			objectSet = /* @__PURE__ */ new Set();
			this._objectConstraintsMap.set(constraint.destination, objectSet);
		}
		objectSet.add(constraint);
	}
	deleteConstraint(constraint) {
		this._constraints.delete(constraint);
		this._objectConstraintsMap.get(constraint.destination).delete(constraint);
	}
	setInitState() {
		const constraintsTried = /* @__PURE__ */ new Set();
		const constraintsDone = /* @__PURE__ */ new Set();
		for (const constraint of this._constraints) this._processConstraint(constraint, constraintsTried, constraintsDone, (constraint2) => constraint2.setInitState());
	}
	update() {
		const constraintsTried = /* @__PURE__ */ new Set();
		const constraintsDone = /* @__PURE__ */ new Set();
		for (const constraint of this._constraints) this._processConstraint(constraint, constraintsTried, constraintsDone, (constraint2) => constraint2.update());
	}
	/**
	* Update a constraint.
	* If there are other constraints that are dependant, it will try to update them recursively.
	* It might throw an error if there are circular dependencies.
	*
	* Intended to be used in {@link update} and {@link _processConstraint} itself recursively.
	*
	* @param constraint A constraint you want to update
	* @param constraintsTried Set of constraints that are already tried to be updated
	* @param constraintsDone Set of constraints that are already up to date
	*/
	_processConstraint(constraint, constraintsTried, constraintsDone, callback) {
		if (constraintsDone.has(constraint)) return;
		if (constraintsTried.has(constraint)) throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");
		constraintsTried.add(constraint);
		const depObjects = constraint.dependencies;
		for (const depObject of depObjects) traverseAncestorsFromRoot(depObject, (depObjectAncestor) => {
			const objectSet = this._objectConstraintsMap.get(depObjectAncestor);
			if (objectSet) for (const depConstraint of objectSet) this._processConstraint(depConstraint, constraintsTried, constraintsDone, callback);
		});
		callback(constraint);
		constraintsDone.add(constraint);
	}
};
var _quatA22 = new Quaternion();
var _quatB22 = new Quaternion();
var VRMRotationConstraint = class extends VRMNodeConstraint {
	get dependencies() {
		return /* @__PURE__ */ new Set([this.source]);
	}
	constructor(destination, source) {
		super(destination, source);
		this._dstRestQuat = new Quaternion();
		this._invSrcRestQuat = new Quaternion();
	}
	setInitState() {
		this._dstRestQuat.copy(this.destination.quaternion);
		quatInvertCompat2(this._invSrcRestQuat.copy(this.source.quaternion));
	}
	update() {
		const srcDeltaQuat = _quatA22.copy(this._invSrcRestQuat).multiply(this.source.quaternion);
		const targetQuat = _quatB22.copy(this._dstRestQuat).multiply(srcDeltaQuat);
		this.destination.quaternion.copy(this._dstRestQuat).slerp(targetQuat, this.weight);
	}
};
var _v3A42 = new Vector3();
var _quatA32 = new Quaternion();
var _quatB32 = new Quaternion();
var VRMRollConstraint = class extends VRMNodeConstraint {
	/**
	* The roll axis of the constraint.
	*/
	get rollAxis() {
		return this._rollAxis;
	}
	/**
	* The roll axis of the constraint.
	*/
	set rollAxis(rollAxis) {
		this._rollAxis = rollAxis;
		this._v3RollAxis.set(rollAxis === "X" ? 1 : 0, rollAxis === "Y" ? 1 : 0, rollAxis === "Z" ? 1 : 0);
	}
	get dependencies() {
		return /* @__PURE__ */ new Set([this.source]);
	}
	constructor(destination, source) {
		super(destination, source);
		this._rollAxis = "X";
		this._v3RollAxis = new Vector3(1, 0, 0);
		this._dstRestQuat = new Quaternion();
		this._invDstRestQuat = new Quaternion();
		this._invSrcRestQuatMulDstRestQuat = new Quaternion();
	}
	setInitState() {
		this._dstRestQuat.copy(this.destination.quaternion);
		quatInvertCompat2(this._invDstRestQuat.copy(this._dstRestQuat));
		quatInvertCompat2(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat);
	}
	update() {
		const quatDelta = _quatA32.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat);
		const n1 = _v3A42.copy(this._v3RollAxis).applyQuaternion(quatDelta);
		const targetQuat = _quatB32.setFromUnitVectors(n1, this._v3RollAxis).premultiply(this._dstRestQuat).multiply(quatDelta);
		this.destination.quaternion.copy(this._dstRestQuat).slerp(targetQuat, this.weight);
	}
};
var POSSIBLE_SPEC_VERSIONS7 = /* @__PURE__ */ new Set(["1.0", "1.0-beta"]);
var _VRMNodeConstraintLoaderPlugin = class _VRMNodeConstraintLoaderPlugin2 {
	get name() {
		return _VRMNodeConstraintLoaderPlugin2.EXTENSION_NAME;
	}
	constructor(parser, options) {
		this.parser = parser;
		this.helperRoot = options == null ? void 0 : options.helperRoot;
	}
	afterRoot(gltf) {
		return __async6(this, null, function* () {
			gltf.userData.vrmNodeConstraintManager = yield this._import(gltf);
		});
	}
	/**
	* Import constraints from a GLTF and returns a {@link VRMNodeConstraintManager}.
	* It might return `null` instead when it does not need to be created or something go wrong.
	*
	* @param gltf A parsed result of GLTF taken from GLTFLoader
	*/
	_import(gltf) {
		return __async6(this, null, function* () {
			var _a;
			const json = this.parser.json;
			if (!(((_a = json.extensionsUsed) == null ? void 0 : _a.indexOf(_VRMNodeConstraintLoaderPlugin2.EXTENSION_NAME)) !== -1)) return null;
			const manager = new VRMNodeConstraintManager();
			const threeNodes = yield this.parser.getDependencies("node");
			threeNodes.forEach((node, nodeIndex) => {
				var _a2;
				const schemaNode = json.nodes[nodeIndex];
				const extension = (_a2 = schemaNode == null ? void 0 : schemaNode.extensions) == null ? void 0 : _a2[_VRMNodeConstraintLoaderPlugin2.EXTENSION_NAME];
				if (extension == null) return;
				const specVersion = extension.specVersion;
				if (!POSSIBLE_SPEC_VERSIONS7.has(specVersion)) {
					console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${_VRMNodeConstraintLoaderPlugin2.EXTENSION_NAME} specVersion "${specVersion}"`);
					return;
				}
				const constraintDef = extension.constraint;
				if (constraintDef.roll != null) {
					const constraint = this._importRollConstraint(node, threeNodes, constraintDef.roll);
					manager.addConstraint(constraint);
				} else if (constraintDef.aim != null) {
					const constraint = this._importAimConstraint(node, threeNodes, constraintDef.aim);
					manager.addConstraint(constraint);
				} else if (constraintDef.rotation != null) {
					const constraint = this._importRotationConstraint(node, threeNodes, constraintDef.rotation);
					manager.addConstraint(constraint);
				}
			});
			gltf.scene.updateMatrixWorld();
			manager.setInitState();
			return manager;
		});
	}
	_importRollConstraint(destination, nodes, rollConstraintDef) {
		const { source: sourceIndex, rollAxis, weight } = rollConstraintDef;
		const source = nodes[sourceIndex];
		const constraint = new VRMRollConstraint(destination, source);
		if (rollAxis != null) constraint.rollAxis = rollAxis;
		if (weight != null) constraint.weight = weight;
		if (this.helperRoot) {
			const helper = new VRMNodeConstraintHelper(constraint);
			this.helperRoot.add(helper);
		}
		return constraint;
	}
	_importAimConstraint(destination, nodes, aimConstraintDef) {
		const { source: sourceIndex, aimAxis, weight } = aimConstraintDef;
		const source = nodes[sourceIndex];
		const constraint = new VRMAimConstraint(destination, source);
		if (aimAxis != null) constraint.aimAxis = aimAxis;
		if (weight != null) constraint.weight = weight;
		if (this.helperRoot) {
			const helper = new VRMNodeConstraintHelper(constraint);
			this.helperRoot.add(helper);
		}
		return constraint;
	}
	_importRotationConstraint(destination, nodes, rotationConstraintDef) {
		const { source: sourceIndex, weight } = rotationConstraintDef;
		const source = nodes[sourceIndex];
		const constraint = new VRMRotationConstraint(destination, source);
		if (weight != null) constraint.weight = weight;
		if (this.helperRoot) {
			const helper = new VRMNodeConstraintHelper(constraint);
			this.helperRoot.add(helper);
		}
		return constraint;
	}
};
_VRMNodeConstraintLoaderPlugin.EXTENSION_NAME = "VRMC_node_constraint";
var VRMNodeConstraintLoaderPlugin = _VRMNodeConstraintLoaderPlugin;
var __async7 = (__this, __arguments, generator) => {
	return new Promise((resolve, reject) => {
		var fulfilled = (value) => {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		};
		var rejected = (value) => {
			try {
				step(generator.throw(value));
			} catch (e) {
				reject(e);
			}
		};
		var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
		step((generator = generator.apply(__this, __arguments)).next());
	});
};
var VRMSpringBoneColliderShape = class {};
var _v3A7 = new Vector3();
var _v3B5 = new Vector3();
var VRMSpringBoneColliderShapeCapsule = class extends VRMSpringBoneColliderShape {
	get type() {
		return "capsule";
	}
	constructor(params) {
		var _a, _b, _c, _d;
		super();
		this.offset = (_a = params == null ? void 0 : params.offset) != null ? _a : new Vector3(0, 0, 0);
		this.tail = (_b = params == null ? void 0 : params.tail) != null ? _b : new Vector3(0, 0, 0);
		this.radius = (_c = params == null ? void 0 : params.radius) != null ? _c : 0;
		this.inside = (_d = params == null ? void 0 : params.inside) != null ? _d : false;
	}
	calculateCollision(colliderMatrix, objectPosition, objectRadius, target) {
		_v3A7.setFromMatrixPosition(colliderMatrix);
		_v3B5.subVectors(this.tail, this.offset).applyMatrix4(colliderMatrix);
		_v3B5.sub(_v3A7);
		const lengthSqCapsule = _v3B5.lengthSq();
		target.copy(objectPosition).sub(_v3A7);
		const dot = _v3B5.dot(target);
		if (dot <= 0) {} else if (lengthSqCapsule <= dot) target.sub(_v3B5);
		else {
			_v3B5.multiplyScalar(dot / lengthSqCapsule);
			target.sub(_v3B5);
		}
		const length = target.length();
		const distance = this.inside ? this.radius - objectRadius - length : length - objectRadius - this.radius;
		if (distance < 0) {
			target.multiplyScalar(1 / length);
			if (this.inside) target.negate();
		}
		return distance;
	}
};
var _v3A23 = new Vector3();
var _mat3A = new Matrix3();
var VRMSpringBoneColliderShapePlane = class extends VRMSpringBoneColliderShape {
	get type() {
		return "plane";
	}
	constructor(params) {
		var _a, _b;
		super();
		this.offset = (_a = params == null ? void 0 : params.offset) != null ? _a : new Vector3(0, 0, 0);
		this.normal = (_b = params == null ? void 0 : params.normal) != null ? _b : new Vector3(0, 0, 1);
	}
	calculateCollision(colliderMatrix, objectPosition, objectRadius, target) {
		target.setFromMatrixPosition(colliderMatrix);
		target.negate().add(objectPosition);
		_mat3A.getNormalMatrix(colliderMatrix);
		_v3A23.copy(this.normal).applyNormalMatrix(_mat3A).normalize();
		const distance = target.dot(_v3A23) - objectRadius;
		target.copy(_v3A23);
		return distance;
	}
};
var _v3A33 = new Vector3();
var VRMSpringBoneColliderShapeSphere = class extends VRMSpringBoneColliderShape {
	get type() {
		return "sphere";
	}
	constructor(params) {
		var _a, _b, _c;
		super();
		this.offset = (_a = params == null ? void 0 : params.offset) != null ? _a : new Vector3(0, 0, 0);
		this.radius = (_b = params == null ? void 0 : params.radius) != null ? _b : 0;
		this.inside = (_c = params == null ? void 0 : params.inside) != null ? _c : false;
	}
	calculateCollision(colliderMatrix, objectPosition, objectRadius, target) {
		target.subVectors(objectPosition, _v3A33.setFromMatrixPosition(colliderMatrix));
		const length = target.length();
		const distance = this.inside ? this.radius - objectRadius - length : length - objectRadius - this.radius;
		if (distance < 0) {
			target.multiplyScalar(1 / length);
			if (this.inside) target.negate();
		}
		return distance;
	}
};
var _v3A43 = new Vector3();
var ColliderShapeCapsuleBufferGeometry = class extends BufferGeometry {
	constructor(shape) {
		super();
		this.worldScale = 1;
		this._currentRadius = 0;
		this._currentOffset = new Vector3();
		this._currentTail = new Vector3();
		this._shape = shape;
		this._attrPos = new BufferAttribute(new Float32Array(396), 3);
		this.setAttribute("position", this._attrPos);
		this._attrIndex = new BufferAttribute(new Uint16Array(264), 1);
		this.setIndex(this._attrIndex);
		this._buildIndex();
		this.update();
	}
	update() {
		let shouldUpdateGeometry = false;
		const radius = this._shape.radius / this.worldScale;
		if (this._currentRadius !== radius) {
			this._currentRadius = radius;
			shouldUpdateGeometry = true;
		}
		if (!this._currentOffset.equals(this._shape.offset)) {
			this._currentOffset.copy(this._shape.offset);
			shouldUpdateGeometry = true;
		}
		const tail = _v3A43.copy(this._shape.tail).divideScalar(this.worldScale);
		if (this._currentTail.distanceToSquared(tail) > 1e-10) {
			this._currentTail.copy(tail);
			shouldUpdateGeometry = true;
		}
		if (shouldUpdateGeometry) this._buildPosition();
	}
	_buildPosition() {
		_v3A43.copy(this._currentTail).sub(this._currentOffset);
		const l = _v3A43.length() / this._currentRadius;
		for (let i = 0; i <= 16; i++) {
			const t = i / 16 * Math.PI;
			this._attrPos.setXYZ(i, -Math.sin(t), -Math.cos(t), 0);
			this._attrPos.setXYZ(17 + i, l + Math.sin(t), Math.cos(t), 0);
			this._attrPos.setXYZ(34 + i, -Math.sin(t), 0, -Math.cos(t));
			this._attrPos.setXYZ(51 + i, l + Math.sin(t), 0, Math.cos(t));
		}
		for (let i = 0; i < 32; i++) {
			const t = i / 16 * Math.PI;
			this._attrPos.setXYZ(68 + i, 0, Math.sin(t), Math.cos(t));
			this._attrPos.setXYZ(100 + i, l, Math.sin(t), Math.cos(t));
		}
		const theta = Math.atan2(_v3A43.y, Math.sqrt(_v3A43.x * _v3A43.x + _v3A43.z * _v3A43.z));
		const phi = -Math.atan2(_v3A43.z, _v3A43.x);
		this.rotateZ(theta);
		this.rotateY(phi);
		this.scale(this._currentRadius, this._currentRadius, this._currentRadius);
		this.translate(this._currentOffset.x, this._currentOffset.y, this._currentOffset.z);
		this._attrPos.needsUpdate = true;
	}
	_buildIndex() {
		for (let i = 0; i < 34; i++) {
			const i1 = (i + 1) % 34;
			this._attrIndex.setXY(i * 2, i, i1);
			this._attrIndex.setXY(68 + i * 2, 34 + i, 34 + i1);
		}
		for (let i = 0; i < 32; i++) {
			const i1 = (i + 1) % 32;
			this._attrIndex.setXY(136 + i * 2, 68 + i, 68 + i1);
			this._attrIndex.setXY(200 + i * 2, 100 + i, 100 + i1);
		}
		this._attrIndex.needsUpdate = true;
	}
};
var ColliderShapePlaneBufferGeometry = class extends BufferGeometry {
	constructor(shape) {
		super();
		this.worldScale = 1;
		this._currentOffset = new Vector3();
		this._currentNormal = new Vector3();
		this._shape = shape;
		this._attrPos = new BufferAttribute(new Float32Array(18), 3);
		this.setAttribute("position", this._attrPos);
		this._attrIndex = new BufferAttribute(new Uint16Array(10), 1);
		this.setIndex(this._attrIndex);
		this._buildIndex();
		this.update();
	}
	update() {
		let shouldUpdateGeometry = false;
		if (!this._currentOffset.equals(this._shape.offset)) {
			this._currentOffset.copy(this._shape.offset);
			shouldUpdateGeometry = true;
		}
		if (!this._currentNormal.equals(this._shape.normal)) {
			this._currentNormal.copy(this._shape.normal);
			shouldUpdateGeometry = true;
		}
		if (shouldUpdateGeometry) this._buildPosition();
	}
	_buildPosition() {
		this._attrPos.setXYZ(0, -.5, -.5, 0);
		this._attrPos.setXYZ(1, .5, -.5, 0);
		this._attrPos.setXYZ(2, .5, .5, 0);
		this._attrPos.setXYZ(3, -.5, .5, 0);
		this._attrPos.setXYZ(4, 0, 0, 0);
		this._attrPos.setXYZ(5, 0, 0, .25);
		this.translate(this._currentOffset.x, this._currentOffset.y, this._currentOffset.z);
		this.lookAt(this._currentNormal);
		this._attrPos.needsUpdate = true;
	}
	_buildIndex() {
		this._attrIndex.setXY(0, 0, 1);
		this._attrIndex.setXY(2, 1, 2);
		this._attrIndex.setXY(4, 2, 3);
		this._attrIndex.setXY(6, 3, 0);
		this._attrIndex.setXY(8, 4, 5);
		this._attrIndex.needsUpdate = true;
	}
};
var ColliderShapeSphereBufferGeometry = class extends BufferGeometry {
	constructor(shape) {
		super();
		this.worldScale = 1;
		this._currentRadius = 0;
		this._currentOffset = new Vector3();
		this._shape = shape;
		this._attrPos = new BufferAttribute(new Float32Array(288), 3);
		this.setAttribute("position", this._attrPos);
		this._attrIndex = new BufferAttribute(new Uint16Array(192), 1);
		this.setIndex(this._attrIndex);
		this._buildIndex();
		this.update();
	}
	update() {
		let shouldUpdateGeometry = false;
		const radius = this._shape.radius / this.worldScale;
		if (this._currentRadius !== radius) {
			this._currentRadius = radius;
			shouldUpdateGeometry = true;
		}
		if (!this._currentOffset.equals(this._shape.offset)) {
			this._currentOffset.copy(this._shape.offset);
			shouldUpdateGeometry = true;
		}
		if (shouldUpdateGeometry) this._buildPosition();
	}
	_buildPosition() {
		for (let i = 0; i < 32; i++) {
			const t = i / 16 * Math.PI;
			this._attrPos.setXYZ(i, Math.cos(t), Math.sin(t), 0);
			this._attrPos.setXYZ(32 + i, 0, Math.cos(t), Math.sin(t));
			this._attrPos.setXYZ(64 + i, Math.sin(t), 0, Math.cos(t));
		}
		this.scale(this._currentRadius, this._currentRadius, this._currentRadius);
		this.translate(this._currentOffset.x, this._currentOffset.y, this._currentOffset.z);
		this._attrPos.needsUpdate = true;
	}
	_buildIndex() {
		for (let i = 0; i < 32; i++) {
			const i1 = (i + 1) % 32;
			this._attrIndex.setXY(i * 2, i, i1);
			this._attrIndex.setXY(64 + i * 2, 32 + i, 32 + i1);
			this._attrIndex.setXY(128 + i * 2, 64 + i, 64 + i1);
		}
		this._attrIndex.needsUpdate = true;
	}
};
var _v3A52 = new Vector3();
var VRMSpringBoneColliderHelper = class extends Group {
	constructor(collider) {
		super();
		this.matrixAutoUpdate = false;
		this.collider = collider;
		if (this.collider.shape instanceof VRMSpringBoneColliderShapeSphere) this._geometry = new ColliderShapeSphereBufferGeometry(this.collider.shape);
		else if (this.collider.shape instanceof VRMSpringBoneColliderShapeCapsule) this._geometry = new ColliderShapeCapsuleBufferGeometry(this.collider.shape);
		else if (this.collider.shape instanceof VRMSpringBoneColliderShapePlane) this._geometry = new ColliderShapePlaneBufferGeometry(this.collider.shape);
		else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");
		const material = new LineBasicMaterial({
			color: 16711935,
			depthTest: false,
			depthWrite: false
		});
		this._line = new LineSegments(this._geometry, material);
		this.add(this._line);
	}
	dispose() {
		this._geometry.dispose();
	}
	updateMatrixWorld(force) {
		this.collider.updateWorldMatrix(true, false);
		this.matrix.copy(this.collider.matrixWorld);
		const matrixWorldElements = this.matrix.elements;
		this._geometry.worldScale = _v3A52.set(matrixWorldElements[0], matrixWorldElements[1], matrixWorldElements[2]).length();
		this._geometry.update();
		super.updateMatrixWorld(force);
	}
};
var SpringBoneBufferGeometry = class extends BufferGeometry {
	constructor(springBone) {
		super();
		this.worldScale = 1;
		this._currentRadius = 0;
		this._currentTail = new Vector3();
		this._springBone = springBone;
		this._attrPos = new BufferAttribute(new Float32Array(294), 3);
		this.setAttribute("position", this._attrPos);
		this._attrIndex = new BufferAttribute(new Uint16Array(194), 1);
		this.setIndex(this._attrIndex);
		this._buildIndex();
		this.update();
	}
	update() {
		let shouldUpdateGeometry = false;
		const radius = this._springBone.settings.hitRadius / this.worldScale;
		if (this._currentRadius !== radius) {
			this._currentRadius = radius;
			shouldUpdateGeometry = true;
		}
		if (!this._currentTail.equals(this._springBone.initialLocalChildPosition)) {
			this._currentTail.copy(this._springBone.initialLocalChildPosition);
			shouldUpdateGeometry = true;
		}
		if (shouldUpdateGeometry) this._buildPosition();
	}
	_buildPosition() {
		for (let i = 0; i < 32; i++) {
			const t = i / 16 * Math.PI;
			this._attrPos.setXYZ(i, Math.cos(t), Math.sin(t), 0);
			this._attrPos.setXYZ(32 + i, 0, Math.cos(t), Math.sin(t));
			this._attrPos.setXYZ(64 + i, Math.sin(t), 0, Math.cos(t));
		}
		this.scale(this._currentRadius, this._currentRadius, this._currentRadius);
		this.translate(this._currentTail.x, this._currentTail.y, this._currentTail.z);
		this._attrPos.setXYZ(96, 0, 0, 0);
		this._attrPos.setXYZ(97, this._currentTail.x, this._currentTail.y, this._currentTail.z);
		this._attrPos.needsUpdate = true;
	}
	_buildIndex() {
		for (let i = 0; i < 32; i++) {
			const i1 = (i + 1) % 32;
			this._attrIndex.setXY(i * 2, i, i1);
			this._attrIndex.setXY(64 + i * 2, 32 + i, 32 + i1);
			this._attrIndex.setXY(128 + i * 2, 64 + i, 64 + i1);
		}
		this._attrIndex.setXY(192, 96, 97);
		this._attrIndex.needsUpdate = true;
	}
};
var _v3A62 = new Vector3();
var VRMSpringBoneJointHelper = class extends Group {
	constructor(springBone) {
		super();
		this.matrixAutoUpdate = false;
		this.springBone = springBone;
		this._geometry = new SpringBoneBufferGeometry(this.springBone);
		const material = new LineBasicMaterial({
			color: 16776960,
			depthTest: false,
			depthWrite: false
		});
		this._line = new LineSegments(this._geometry, material);
		this.add(this._line);
	}
	dispose() {
		this._geometry.dispose();
	}
	updateMatrixWorld(force) {
		this.springBone.bone.updateWorldMatrix(true, false);
		this.matrix.copy(this.springBone.bone.matrixWorld);
		const matrixWorldElements = this.matrix.elements;
		this._geometry.worldScale = _v3A62.set(matrixWorldElements[0], matrixWorldElements[1], matrixWorldElements[2]).length();
		this._geometry.update();
		super.updateMatrixWorld(force);
	}
};
var VRMSpringBoneCollider = class extends Object3D {
	constructor(shape) {
		super();
		this.colliderMatrix = new Matrix4();
		this.shape = shape;
	}
	updateWorldMatrix(updateParents, updateChildren) {
		super.updateWorldMatrix(updateParents, updateChildren);
		updateColliderMatrix(this.colliderMatrix, this.matrixWorld, this.shape.offset);
	}
};
function updateColliderMatrix(colliderMatrix, matrixWorld, offset) {
	const me = matrixWorld.elements;
	colliderMatrix.copy(matrixWorld);
	if (offset) {
		colliderMatrix.elements[12] = me[0] * offset.x + me[4] * offset.y + me[8] * offset.z + me[12];
		colliderMatrix.elements[13] = me[1] * offset.x + me[5] * offset.y + me[9] * offset.z + me[13];
		colliderMatrix.elements[14] = me[2] * offset.x + me[6] * offset.y + me[10] * offset.z + me[14];
	}
}
var _matA = new Matrix4();
function mat4InvertCompat(target) {
	if (target.invert) target.invert();
	else target.getInverse(_matA.copy(target));
	return target;
}
var Matrix4InverseCache = class {
	constructor(matrix) {
		this._inverseCache = new Matrix4();
		this._shouldUpdateInverse = true;
		this.matrix = matrix;
		const handler = { set: (obj, prop, newVal) => {
			this._shouldUpdateInverse = true;
			obj[prop] = newVal;
			return true;
		} };
		this._originalElements = matrix.elements;
		matrix.elements = new Proxy(matrix.elements, handler);
	}
	/**
	* Inverse of given matrix.
	* Note that it will return its internal private instance.
	* Make sure copying this before mutate this.
	*/
	get inverse() {
		if (this._shouldUpdateInverse) {
			mat4InvertCompat(this._inverseCache.copy(this.matrix));
			this._shouldUpdateInverse = false;
		}
		return this._inverseCache;
	}
	revert() {
		this.matrix.elements = this._originalElements;
	}
};
var IDENTITY_MATRIX4 = new Matrix4();
var _v3A72 = new Vector3();
var _v3B23 = new Vector3();
var _worldSpacePosition = new Vector3();
var _nextTail = new Vector3();
var _matA2 = new Matrix4();
var VRMSpringBoneJoint = class {
	/**
	* Create a new VRMSpringBone.
	*
	* @param bone An Object3D that will be attached to this bone
	* @param child An Object3D that will be used as a tail of this spring bone. It can be null when the spring bone is imported from VRM 0.0
	* @param settings Several parameters related to behavior of the spring bone
	* @param colliderGroups Collider groups that will be collided with this spring bone
	*/
	constructor(bone, child, settings = {}, colliderGroups = []) {
		this._currentTail = new Vector3();
		this._prevTail = new Vector3();
		this._boneAxis = new Vector3();
		this._worldSpaceBoneLength = 0;
		this._center = null;
		this._initialLocalMatrix = new Matrix4();
		this._initialLocalRotation = new Quaternion();
		this._initialLocalChildPosition = new Vector3();
		var _a, _b, _c, _d, _e, _f;
		this.bone = bone;
		this.bone.matrixAutoUpdate = false;
		this.child = child;
		this.settings = {
			hitRadius: (_a = settings.hitRadius) != null ? _a : 0,
			stiffness: (_b = settings.stiffness) != null ? _b : 1,
			gravityPower: (_c = settings.gravityPower) != null ? _c : 0,
			gravityDir: (_e = (_d = settings.gravityDir) == null ? void 0 : _d.clone()) != null ? _e : new Vector3(0, -1, 0),
			dragForce: (_f = settings.dragForce) != null ? _f : .4
		};
		this.colliderGroups = colliderGroups;
	}
	/**
	* Set of dependencies that need to be updated before this joint.
	*/
	get dependencies() {
		const set = /* @__PURE__ */ new Set();
		const parent = this.bone.parent;
		if (parent) set.add(parent);
		for (let cg = 0; cg < this.colliderGroups.length; cg++) for (let c = 0; c < this.colliderGroups[cg].colliders.length; c++) set.add(this.colliderGroups[cg].colliders[c]);
		return set;
	}
	get center() {
		return this._center;
	}
	set center(center) {
		var _a;
		if ((_a = this._center) == null ? void 0 : _a.userData.inverseCacheProxy) {
			this._center.userData.inverseCacheProxy.revert();
			delete this._center.userData.inverseCacheProxy;
		}
		this._center = center;
		if (this._center) {
			if (!this._center.userData.inverseCacheProxy) this._center.userData.inverseCacheProxy = new Matrix4InverseCache(this._center.matrixWorld);
		}
	}
	get initialLocalChildPosition() {
		return this._initialLocalChildPosition;
	}
	/**
	* Returns the world matrix of its parent object.
	* Note that it returns a reference to the matrix. Don't mutate this directly!
	*/
	get _parentMatrixWorld() {
		return this.bone.parent ? this.bone.parent.matrixWorld : IDENTITY_MATRIX4;
	}
	/**
	* Set the initial state of this spring bone.
	* You might want to call {@link VRMSpringBoneManager.setInitState} instead.
	*/
	setInitState() {
		this._initialLocalMatrix.copy(this.bone.matrix);
		this._initialLocalRotation.copy(this.bone.quaternion);
		if (this.child) this._initialLocalChildPosition.copy(this.child.position);
		else this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);
		const matrixWorldToCenter = this._getMatrixWorldToCenter();
		this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(matrixWorldToCenter);
		this._prevTail.copy(this._currentTail);
		this._boneAxis.copy(this._initialLocalChildPosition).normalize();
	}
	/**
	* Reset the state of this bone.
	* You might want to call {@link VRMSpringBoneManager.reset} instead.
	*/
	reset() {
		this.bone.quaternion.copy(this._initialLocalRotation);
		this.bone.updateMatrix();
		this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld, this.bone.matrix);
		const matrixWorldToCenter = this._getMatrixWorldToCenter();
		this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(matrixWorldToCenter);
		this._prevTail.copy(this._currentTail);
	}
	/**
	* Update the state of this bone.
	* You might want to call {@link VRMSpringBoneManager.update} instead.
	*
	* @param delta deltaTime
	*/
	update(delta) {
		if (delta <= 0) return;
		this._calcWorldSpaceBoneLength();
		const worldSpaceBoneAxis = _v3B23.copy(this._boneAxis).transformDirection(this._initialLocalMatrix).transformDirection(this._parentMatrixWorld);
		_nextTail.copy(this._currentTail).add(_v3A72.subVectors(this._currentTail, this._prevTail).multiplyScalar(1 - this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(worldSpaceBoneAxis, this.settings.stiffness * delta).addScaledVector(this.settings.gravityDir, this.settings.gravityPower * delta);
		_worldSpacePosition.setFromMatrixPosition(this.bone.matrixWorld);
		_nextTail.sub(_worldSpacePosition).normalize().multiplyScalar(this._worldSpaceBoneLength).add(_worldSpacePosition);
		this._collision(_nextTail);
		this._prevTail.copy(this._currentTail);
		this._currentTail.copy(_nextTail).applyMatrix4(this._getMatrixWorldToCenter());
		const worldSpaceInitialMatrixInv = _matA2.multiplyMatrices(this._parentMatrixWorld, this._initialLocalMatrix).invert();
		this.bone.quaternion.setFromUnitVectors(this._boneAxis, _v3A72.copy(_nextTail).applyMatrix4(worldSpaceInitialMatrixInv).normalize()).premultiply(this._initialLocalRotation);
		this.bone.updateMatrix();
		this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld, this.bone.matrix);
	}
	/**
	* Do collision math against every colliders attached to this bone.
	*
	* @param tail The tail you want to process
	*/
	_collision(tail) {
		for (let cg = 0; cg < this.colliderGroups.length; cg++) for (let c = 0; c < this.colliderGroups[cg].colliders.length; c++) {
			const collider = this.colliderGroups[cg].colliders[c];
			const dist = collider.shape.calculateCollision(collider.colliderMatrix, tail, this.settings.hitRadius, _v3A72);
			if (dist < 0) {
				tail.addScaledVector(_v3A72, -dist);
				tail.sub(_worldSpacePosition);
				const length = tail.length();
				tail.multiplyScalar(this._worldSpaceBoneLength / length).add(_worldSpacePosition);
			}
		}
	}
	/**
	* Calculate the {@link _worldSpaceBoneLength}.
	* Intended to be used in {@link update}.
	*/
	_calcWorldSpaceBoneLength() {
		_v3A72.setFromMatrixPosition(this.bone.matrixWorld);
		if (this.child) _v3B23.setFromMatrixPosition(this.child.matrixWorld);
		else {
			_v3B23.copy(this._initialLocalChildPosition);
			_v3B23.applyMatrix4(this.bone.matrixWorld);
		}
		this._worldSpaceBoneLength = _v3A72.sub(_v3B23).length();
	}
	/**
	* Create a matrix that converts center space into world space.
	*/
	_getMatrixCenterToWorld() {
		return this._center ? this._center.matrixWorld : IDENTITY_MATRIX4;
	}
	/**
	* Create a matrix that converts world space into center space.
	*/
	_getMatrixWorldToCenter() {
		return this._center ? this._center.userData.inverseCacheProxy.inverse : IDENTITY_MATRIX4;
	}
};
function traverseAncestorsFromRoot2(object, callback) {
	const ancestors = [];
	let head = object;
	while (head !== null) {
		ancestors.unshift(head);
		head = head.parent;
	}
	ancestors.forEach((ancestor) => {
		callback(ancestor);
	});
}
function traverseChildrenUntilConditionMet(object, callback) {
	object.children.forEach((child) => {
		if (!callback(child)) traverseChildrenUntilConditionMet(child, callback);
	});
}
function lowestCommonAncestor(objects) {
	var _a;
	const sharedAncestors = /* @__PURE__ */ new Map();
	for (const object of objects) {
		let current = object;
		do {
			const newValue = ((_a = sharedAncestors.get(current)) != null ? _a : 0) + 1;
			if (newValue === objects.size) return current;
			sharedAncestors.set(current, newValue);
			current = current.parent;
		} while (current !== null);
	}
	return null;
}
var VRMSpringBoneManager = class {
	constructor() {
		this._joints = /* @__PURE__ */ new Set();
		this._sortedJoints = [];
		this._hasWarnedCircularDependency = false;
		this._ancestors = [];
		this._objectSpringBonesMap = /* @__PURE__ */ new Map();
		this._isSortedJointsDirty = false;
		this._relevantChildrenUpdated = this._relevantChildrenUpdated.bind(this);
	}
	get joints() {
		return this._joints;
	}
	/**
	* @deprecated Use {@link joints} instead.
	*/
	get springBones() {
		console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead.");
		return this._joints;
	}
	get colliderGroups() {
		const set = /* @__PURE__ */ new Set();
		this._joints.forEach((springBone) => {
			springBone.colliderGroups.forEach((colliderGroup) => {
				set.add(colliderGroup);
			});
		});
		return Array.from(set);
	}
	get colliders() {
		const set = /* @__PURE__ */ new Set();
		this.colliderGroups.forEach((colliderGroup) => {
			colliderGroup.colliders.forEach((collider) => {
				set.add(collider);
			});
		});
		return Array.from(set);
	}
	addJoint(joint) {
		this._joints.add(joint);
		let objectSet = this._objectSpringBonesMap.get(joint.bone);
		if (objectSet == null) {
			objectSet = /* @__PURE__ */ new Set();
			this._objectSpringBonesMap.set(joint.bone, objectSet);
		}
		objectSet.add(joint);
		this._isSortedJointsDirty = true;
	}
	/**
	* @deprecated Use {@link addJoint} instead.
	*/
	addSpringBone(joint) {
		console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead.");
		this.addJoint(joint);
	}
	deleteJoint(joint) {
		this._joints.delete(joint);
		this._objectSpringBonesMap.get(joint.bone).delete(joint);
		this._isSortedJointsDirty = true;
	}
	/**
	* @deprecated Use {@link deleteJoint} instead.
	*/
	deleteSpringBone(joint) {
		console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead.");
		this.deleteJoint(joint);
	}
	setInitState() {
		this._sortJoints();
		for (let i = 0; i < this._sortedJoints.length; i++) {
			const springBone = this._sortedJoints[i];
			springBone.bone.updateMatrix();
			springBone.bone.updateWorldMatrix(false, false);
			springBone.setInitState();
		}
	}
	reset() {
		this._sortJoints();
		for (let i = 0; i < this._sortedJoints.length; i++) {
			const springBone = this._sortedJoints[i];
			springBone.bone.updateMatrix();
			springBone.bone.updateWorldMatrix(false, false);
			springBone.reset();
		}
	}
	update(delta) {
		this._sortJoints();
		for (let i = 0; i < this._ancestors.length; i++) this._ancestors[i].updateWorldMatrix(i === 0, false);
		for (let i = 0; i < this._sortedJoints.length; i++) {
			const springBone = this._sortedJoints[i];
			springBone.bone.updateMatrix();
			springBone.bone.updateWorldMatrix(false, false);
			springBone.update(delta);
			traverseChildrenUntilConditionMet(springBone.bone, this._relevantChildrenUpdated);
		}
	}
	/**
	* Sorts the joints ensuring they are updated in the correct order taking dependencies into account.
	*
	* This method updates {@link _sortedJoints} and {@link _ancestors}.
	* Make sure to call this before using them.
	*/
	_sortJoints() {
		if (!this._isSortedJointsDirty) return;
		const springBoneOrder = [];
		const springBonesTried = /* @__PURE__ */ new Set();
		const springBonesDone = /* @__PURE__ */ new Set();
		const ancestors = /* @__PURE__ */ new Set();
		for (const springBone of this._joints) this._insertJointSort(springBone, springBonesTried, springBonesDone, springBoneOrder, ancestors);
		this._sortedJoints = springBoneOrder;
		const lca = lowestCommonAncestor(ancestors);
		this._ancestors = [];
		if (lca) {
			this._ancestors.push(lca);
			traverseChildrenUntilConditionMet(lca, (object) => {
				var _a, _b;
				if (((_b = (_a = this._objectSpringBonesMap.get(object)) == null ? void 0 : _a.size) != null ? _b : 0) > 0) return true;
				this._ancestors.push(object);
				return false;
			});
		}
		this._isSortedJointsDirty = false;
	}
	_insertJointSort(springBone, springBonesTried, springBonesDone, springBoneOrder, ancestors) {
		if (springBonesDone.has(springBone)) return;
		if (springBonesTried.has(springBone)) {
			if (!this._hasWarnedCircularDependency) {
				console.warn("VRMSpringBoneManager: Circular dependency detected");
				this._hasWarnedCircularDependency = true;
			}
			return;
		}
		springBonesTried.add(springBone);
		const depObjects = springBone.dependencies;
		for (const depObject of depObjects) {
			let encounteredSpringBone = false;
			let ancestor = null;
			traverseAncestorsFromRoot2(depObject, (depObjectAncestor) => {
				const objectSet = this._objectSpringBonesMap.get(depObjectAncestor);
				if (objectSet) for (const depSpringBone of objectSet) {
					encounteredSpringBone = true;
					this._insertJointSort(depSpringBone, springBonesTried, springBonesDone, springBoneOrder, ancestors);
				}
				else if (!encounteredSpringBone) ancestor = depObjectAncestor;
			});
			if (ancestor) ancestors.add(ancestor);
		}
		springBoneOrder.push(springBone);
		springBonesDone.add(springBone);
	}
	_relevantChildrenUpdated(object) {
		var _a, _b;
		if (((_b = (_a = this._objectSpringBonesMap.get(object)) == null ? void 0 : _a.size) != null ? _b : 0) > 0) return true;
		object.updateWorldMatrix(false, false);
		return false;
	}
};
var EXTENSION_NAME_EXTENDED_COLLIDER = "VRMC_springBone_extended_collider";
var POSSIBLE_SPEC_VERSIONS8 = /* @__PURE__ */ new Set(["1.0", "1.0-beta"]);
var POSSIBLE_SPEC_VERSIONS_EXTENDED_COLLIDERS = /* @__PURE__ */ new Set(["1.0"]);
var _VRMSpringBoneLoaderPlugin = class _VRMSpringBoneLoaderPlugin2 {
	get name() {
		return _VRMSpringBoneLoaderPlugin2.EXTENSION_NAME;
	}
	constructor(parser, options) {
		var _a;
		this.parser = parser;
		this.jointHelperRoot = options == null ? void 0 : options.jointHelperRoot;
		this.colliderHelperRoot = options == null ? void 0 : options.colliderHelperRoot;
		this.useExtendedColliders = (_a = options == null ? void 0 : options.useExtendedColliders) != null ? _a : true;
	}
	afterRoot(gltf) {
		return __async7(this, null, function* () {
			gltf.userData.vrmSpringBoneManager = yield this._import(gltf);
		});
	}
	/**
	* Import spring bones from a GLTF and return a {@link VRMSpringBoneManager}.
	* It might return `null` instead when it does not need to be created or something go wrong.
	*
	* @param gltf A parsed result of GLTF taken from GLTFLoader
	*/
	_import(gltf) {
		return __async7(this, null, function* () {
			const v1Result = yield this._v1Import(gltf);
			if (v1Result != null) return v1Result;
			const v0Result = yield this._v0Import(gltf);
			if (v0Result != null) return v0Result;
			return null;
		});
	}
	_v1Import(gltf) {
		return __async7(this, null, function* () {
			var _a, _b, _c, _d, _e;
			const json = gltf.parser.json;
			if (!(((_a = json.extensionsUsed) == null ? void 0 : _a.indexOf(_VRMSpringBoneLoaderPlugin2.EXTENSION_NAME)) !== -1)) return null;
			const manager = new VRMSpringBoneManager();
			const threeNodes = yield gltf.parser.getDependencies("node");
			const extension = (_b = json.extensions) == null ? void 0 : _b[_VRMSpringBoneLoaderPlugin2.EXTENSION_NAME];
			if (!extension) return null;
			const specVersion = extension.specVersion;
			if (!POSSIBLE_SPEC_VERSIONS8.has(specVersion)) {
				console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${_VRMSpringBoneLoaderPlugin2.EXTENSION_NAME} specVersion "${specVersion}"`);
				return null;
			}
			const colliders = (_c = extension.colliders) == null ? void 0 : _c.map((schemaCollider, iCollider) => {
				var _a2, _b2, _c2, _d2, _e2, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o;
				const node = threeNodes[schemaCollider.node];
				if (node == null) {
					console.warn(`VRMSpringBoneLoaderPlugin: The collider #${iCollider} attempted to use the node #${schemaCollider.node} but not found`);
					return null;
				}
				const schemaShape = schemaCollider.shape;
				const schemaExCollider = (_a2 = schemaCollider.extensions) == null ? void 0 : _a2[EXTENSION_NAME_EXTENDED_COLLIDER];
				if (this.useExtendedColliders && schemaExCollider != null) {
					const specVersionExCollider = schemaExCollider.specVersion;
					if (!POSSIBLE_SPEC_VERSIONS_EXTENDED_COLLIDERS.has(specVersionExCollider)) console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${EXTENSION_NAME_EXTENDED_COLLIDER} specVersion "${specVersionExCollider}". Fallbacking to the ${_VRMSpringBoneLoaderPlugin2.EXTENSION_NAME} definition`);
					else {
						const schemaExShape = schemaExCollider.shape;
						if (schemaExShape.sphere) return this._importSphereCollider(node, {
							offset: new Vector3().fromArray((_b2 = schemaExShape.sphere.offset) != null ? _b2 : [
								0,
								0,
								0
							]),
							radius: (_c2 = schemaExShape.sphere.radius) != null ? _c2 : 0,
							inside: (_d2 = schemaExShape.sphere.inside) != null ? _d2 : false
						});
						else if (schemaExShape.capsule) return this._importCapsuleCollider(node, {
							offset: new Vector3().fromArray((_e2 = schemaExShape.capsule.offset) != null ? _e2 : [
								0,
								0,
								0
							]),
							radius: (_f = schemaExShape.capsule.radius) != null ? _f : 0,
							tail: new Vector3().fromArray((_g = schemaExShape.capsule.tail) != null ? _g : [
								0,
								0,
								0
							]),
							inside: (_h = schemaExShape.capsule.inside) != null ? _h : false
						});
						else if (schemaExShape.plane) return this._importPlaneCollider(node, {
							offset: new Vector3().fromArray((_i = schemaExShape.plane.offset) != null ? _i : [
								0,
								0,
								0
							]),
							normal: new Vector3().fromArray((_j = schemaExShape.plane.normal) != null ? _j : [
								0,
								0,
								1
							])
						});
					}
				}
				if (schemaShape.sphere) return this._importSphereCollider(node, {
					offset: new Vector3().fromArray((_k = schemaShape.sphere.offset) != null ? _k : [
						0,
						0,
						0
					]),
					radius: (_l = schemaShape.sphere.radius) != null ? _l : 0,
					inside: false
				});
				else if (schemaShape.capsule) return this._importCapsuleCollider(node, {
					offset: new Vector3().fromArray((_m = schemaShape.capsule.offset) != null ? _m : [
						0,
						0,
						0
					]),
					radius: (_n = schemaShape.capsule.radius) != null ? _n : 0,
					tail: new Vector3().fromArray((_o = schemaShape.capsule.tail) != null ? _o : [
						0,
						0,
						0
					]),
					inside: false
				});
				throw new Error(`VRMSpringBoneLoaderPlugin: The collider #${iCollider} has no valid shape`);
			});
			const colliderGroups = (_d = extension.colliderGroups) == null ? void 0 : _d.map((schemaColliderGroup, iColliderGroup) => {
				var _a2;
				return {
					colliders: ((_a2 = schemaColliderGroup.colliders) != null ? _a2 : []).flatMap((iCollider) => {
						const col = colliders == null ? void 0 : colliders[iCollider];
						if (col == null) {
							console.warn(`VRMSpringBoneLoaderPlugin: The colliderGroup #${iColliderGroup} attempted to use a collider #${iCollider} but not found`);
							return [];
						}
						return col;
					}),
					name: schemaColliderGroup.name
				};
			});
			(_e = extension.springs) == null || _e.forEach((schemaSpring, iSpring) => {
				var _a2;
				const schemaJoints = schemaSpring.joints;
				const colliderGroupsForSpring = (_a2 = schemaSpring.colliderGroups) == null ? void 0 : _a2.map((iColliderGroup) => {
					const group = colliderGroups == null ? void 0 : colliderGroups[iColliderGroup];
					if (group == null) throw new Error(`VRMSpringBoneLoaderPlugin: The spring #${iSpring} attempted to use a colliderGroup ${iColliderGroup} but not found`);
					return group;
				});
				const center = schemaSpring.center != null ? threeNodes[schemaSpring.center] : void 0;
				let prevSchemaJoint;
				schemaJoints.forEach((schemaJoint) => {
					if (prevSchemaJoint) {
						const node = threeNodes[prevSchemaJoint.node];
						const child = threeNodes[schemaJoint.node];
						const setting = {
							hitRadius: prevSchemaJoint.hitRadius,
							dragForce: prevSchemaJoint.dragForce,
							gravityPower: prevSchemaJoint.gravityPower,
							stiffness: prevSchemaJoint.stiffness,
							gravityDir: prevSchemaJoint.gravityDir != null ? new Vector3().fromArray(prevSchemaJoint.gravityDir) : void 0
						};
						const joint = this._importJoint(node, child, setting, colliderGroupsForSpring);
						if (center) joint.center = center;
						manager.addJoint(joint);
					}
					prevSchemaJoint = schemaJoint;
				});
			});
			manager.setInitState();
			return manager;
		});
	}
	_v0Import(gltf) {
		return __async7(this, null, function* () {
			var _a, _b, _c;
			const json = gltf.parser.json;
			if (!(((_a = json.extensionsUsed) == null ? void 0 : _a.indexOf("VRM")) !== -1)) return null;
			const extension = (_b = json.extensions) == null ? void 0 : _b["VRM"];
			const schemaSecondaryAnimation = extension == null ? void 0 : extension.secondaryAnimation;
			if (!schemaSecondaryAnimation) return null;
			const schemaBoneGroups = schemaSecondaryAnimation == null ? void 0 : schemaSecondaryAnimation.boneGroups;
			if (!schemaBoneGroups) return null;
			const manager = new VRMSpringBoneManager();
			const threeNodes = yield gltf.parser.getDependencies("node");
			const colliderGroups = (_c = schemaSecondaryAnimation.colliderGroups) == null ? void 0 : _c.map((schemaColliderGroup) => {
				var _a2;
				const node = threeNodes[schemaColliderGroup.node];
				return { colliders: ((_a2 = schemaColliderGroup.colliders) != null ? _a2 : []).map((schemaCollider, iCollider) => {
					var _a3, _b2, _c2;
					const offset = new Vector3(0, 0, 0);
					if (schemaCollider.offset) offset.set((_a3 = schemaCollider.offset.x) != null ? _a3 : 0, (_b2 = schemaCollider.offset.y) != null ? _b2 : 0, schemaCollider.offset.z ? -schemaCollider.offset.z : 0);
					return this._importSphereCollider(node, {
						offset,
						radius: (_c2 = schemaCollider.radius) != null ? _c2 : 0,
						inside: false
					});
				}) };
			});
			schemaBoneGroups?.forEach((schemaBoneGroup, iBoneGroup) => {
				const rootIndices = schemaBoneGroup.bones;
				if (!rootIndices) return;
				rootIndices.forEach((rootIndex) => {
					var _a2, _b2, _c2, _d;
					const root = threeNodes[rootIndex];
					const gravityDir = new Vector3();
					if (schemaBoneGroup.gravityDir) gravityDir.set((_a2 = schemaBoneGroup.gravityDir.x) != null ? _a2 : 0, (_b2 = schemaBoneGroup.gravityDir.y) != null ? _b2 : 0, (_c2 = schemaBoneGroup.gravityDir.z) != null ? _c2 : 0);
					else gravityDir.set(0, -1, 0);
					const center = schemaBoneGroup.center != null ? threeNodes[schemaBoneGroup.center] : void 0;
					const setting = {
						hitRadius: schemaBoneGroup.hitRadius,
						dragForce: schemaBoneGroup.dragForce,
						gravityPower: schemaBoneGroup.gravityPower,
						stiffness: schemaBoneGroup.stiffiness,
						gravityDir
					};
					const colliderGroupsForSpring = (_d = schemaBoneGroup.colliderGroups) == null ? void 0 : _d.map((iColliderGroup) => {
						const group = colliderGroups == null ? void 0 : colliderGroups[iColliderGroup];
						if (group == null) throw new Error(`VRMSpringBoneLoaderPlugin: The spring #${iBoneGroup} attempted to use a colliderGroup ${iColliderGroup} but not found`);
						return group;
					});
					root.traverse((node) => {
						var _a3;
						const child = (_a3 = node.children[0]) != null ? _a3 : null;
						const joint = this._importJoint(node, child, setting, colliderGroupsForSpring);
						if (center) joint.center = center;
						manager.addJoint(joint);
					});
				});
			});
			gltf.scene.updateMatrixWorld();
			manager.setInitState();
			return manager;
		});
	}
	_importJoint(node, child, setting, colliderGroupsForSpring) {
		const springBone = new VRMSpringBoneJoint(node, child, setting, colliderGroupsForSpring);
		if (this.jointHelperRoot) {
			const helper = new VRMSpringBoneJointHelper(springBone);
			this.jointHelperRoot.add(helper);
			helper.renderOrder = this.jointHelperRoot.renderOrder;
		}
		return springBone;
	}
	_importSphereCollider(destination, params) {
		const collider = new VRMSpringBoneCollider(new VRMSpringBoneColliderShapeSphere(params));
		destination.add(collider);
		if (this.colliderHelperRoot) {
			const helper = new VRMSpringBoneColliderHelper(collider);
			this.colliderHelperRoot.add(helper);
			helper.renderOrder = this.colliderHelperRoot.renderOrder;
		}
		return collider;
	}
	_importCapsuleCollider(destination, params) {
		const collider = new VRMSpringBoneCollider(new VRMSpringBoneColliderShapeCapsule(params));
		destination.add(collider);
		if (this.colliderHelperRoot) {
			const helper = new VRMSpringBoneColliderHelper(collider);
			this.colliderHelperRoot.add(helper);
			helper.renderOrder = this.colliderHelperRoot.renderOrder;
		}
		return collider;
	}
	_importPlaneCollider(destination, params) {
		const collider = new VRMSpringBoneCollider(new VRMSpringBoneColliderShapePlane(params));
		destination.add(collider);
		if (this.colliderHelperRoot) {
			const helper = new VRMSpringBoneColliderHelper(collider);
			this.colliderHelperRoot.add(helper);
			helper.renderOrder = this.colliderHelperRoot.renderOrder;
		}
		return collider;
	}
};
_VRMSpringBoneLoaderPlugin.EXTENSION_NAME = "VRMC_springBone";
var VRMSpringBoneLoaderPlugin = _VRMSpringBoneLoaderPlugin;
var VRMLoaderPlugin = class {
	get name() {
		return "VRMLoaderPlugin";
	}
	constructor(parser, options) {
		var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
		this.parser = parser;
		const helperRoot = options == null ? void 0 : options.helperRoot;
		const autoUpdateHumanBones = options == null ? void 0 : options.autoUpdateHumanBones;
		this.expressionPlugin = (_a = options == null ? void 0 : options.expressionPlugin) != null ? _a : new VRMExpressionLoaderPlugin(parser);
		this.firstPersonPlugin = (_b = options == null ? void 0 : options.firstPersonPlugin) != null ? _b : new VRMFirstPersonLoaderPlugin(parser);
		this.humanoidPlugin = (_c = options == null ? void 0 : options.humanoidPlugin) != null ? _c : new VRMHumanoidLoaderPlugin(parser, {
			helperRoot,
			autoUpdateHumanBones
		});
		this.lookAtPlugin = (_d = options == null ? void 0 : options.lookAtPlugin) != null ? _d : new VRMLookAtLoaderPlugin(parser, { helperRoot });
		this.metaPlugin = (_e = options == null ? void 0 : options.metaPlugin) != null ? _e : new VRMMetaLoaderPlugin(parser);
		this.mtoonMaterialPlugin = (_f = options == null ? void 0 : options.mtoonMaterialPlugin) != null ? _f : new MToonMaterialLoaderPlugin(parser);
		this.materialsHDREmissiveMultiplierPlugin = (_g = options == null ? void 0 : options.materialsHDREmissiveMultiplierPlugin) != null ? _g : new VRMMaterialsHDREmissiveMultiplierLoaderPlugin(parser);
		this.materialsV0CompatPlugin = (_h = options == null ? void 0 : options.materialsV0CompatPlugin) != null ? _h : new VRMMaterialsV0CompatPlugin(parser);
		this.springBonePlugin = (_i = options == null ? void 0 : options.springBonePlugin) != null ? _i : new VRMSpringBoneLoaderPlugin(parser, {
			colliderHelperRoot: helperRoot,
			jointHelperRoot: helperRoot
		});
		this.nodeConstraintPlugin = (_j = options == null ? void 0 : options.nodeConstraintPlugin) != null ? _j : new VRMNodeConstraintLoaderPlugin(parser, { helperRoot });
	}
	beforeRoot() {
		return __async$1(this, null, function* () {
			yield this.materialsV0CompatPlugin.beforeRoot();
			yield this.mtoonMaterialPlugin.beforeRoot();
		});
	}
	loadMesh(meshIndex) {
		return __async$1(this, null, function* () {
			return yield this.mtoonMaterialPlugin.loadMesh(meshIndex);
		});
	}
	getMaterialType(materialIndex) {
		const mtoonType = this.mtoonMaterialPlugin.getMaterialType(materialIndex);
		if (mtoonType != null) return mtoonType;
		return null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		return __async$1(this, null, function* () {
			yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(materialIndex, materialParams);
			yield this.mtoonMaterialPlugin.extendMaterialParams(materialIndex, materialParams);
		});
	}
	afterRoot(gltf) {
		return __async$1(this, null, function* () {
			yield this.metaPlugin.afterRoot(gltf);
			yield this.humanoidPlugin.afterRoot(gltf);
			yield this.expressionPlugin.afterRoot(gltf);
			yield this.lookAtPlugin.afterRoot(gltf);
			yield this.firstPersonPlugin.afterRoot(gltf);
			yield this.springBonePlugin.afterRoot(gltf);
			yield this.nodeConstraintPlugin.afterRoot(gltf);
			yield this.mtoonMaterialPlugin.afterRoot(gltf);
			const meta = gltf.userData.vrmMeta;
			const humanoid = gltf.userData.vrmHumanoid;
			if (meta && humanoid) {
				const vrm = new VRM({
					scene: gltf.scene,
					expressionManager: gltf.userData.vrmExpressionManager,
					firstPerson: gltf.userData.vrmFirstPerson,
					humanoid,
					lookAt: gltf.userData.vrmLookAt,
					meta,
					materials: gltf.userData.vrmMToonMaterials,
					springBoneManager: gltf.userData.vrmSpringBoneManager,
					nodeConstraintManager: gltf.userData.vrmNodeConstraintManager
				});
				gltf.userData.vrm = vrm;
			}
		});
	}
};
function collectMeshes(scene) {
	const meshes = /* @__PURE__ */ new Set();
	scene.traverse((obj) => {
		if (!obj.isMesh) return;
		const mesh = obj;
		meshes.add(mesh);
	});
	return meshes;
}
function combineMorph(positionAttributes, binds, morphTargetsRelative) {
	if (binds.size === 1) {
		const bind = binds.values().next().value;
		if (bind.weight === 1) return positionAttributes[bind.index];
	}
	const newArray = new Float32Array(positionAttributes[0].count * 3);
	let weightSum = 0;
	if (morphTargetsRelative) weightSum = 1;
	else for (const bind of binds) weightSum += bind.weight;
	for (const bind of binds) {
		const src = positionAttributes[bind.index];
		const weight = bind.weight / weightSum;
		for (let i = 0; i < src.count; i++) {
			newArray[i * 3 + 0] += src.getX(i) * weight;
			newArray[i * 3 + 1] += src.getY(i) * weight;
			newArray[i * 3 + 2] += src.getZ(i) * weight;
		}
	}
	return new BufferAttribute(newArray, 3);
}
function combineMorphs(vrm) {
	var _a;
	const meshes = collectMeshes(vrm.scene);
	const meshNameBindSetMapMap = /* @__PURE__ */ new Map();
	const expressionMap = (_a = vrm.expressionManager) == null ? void 0 : _a.expressionMap;
	if (expressionMap != null) for (const [expressionName, expression] of Object.entries(expressionMap)) {
		const bindsToDeleteSet = /* @__PURE__ */ new Set();
		for (const bind of expression.binds) if (bind instanceof VRMExpressionMorphTargetBind$1) {
			if (bind.weight !== 0) for (const mesh of bind.primitives) {
				let nameBindSetMap = meshNameBindSetMapMap.get(mesh);
				if (nameBindSetMap == null) {
					nameBindSetMap = /* @__PURE__ */ new Map();
					meshNameBindSetMapMap.set(mesh, nameBindSetMap);
				}
				let bindSet = nameBindSetMap.get(expressionName);
				if (bindSet == null) {
					bindSet = /* @__PURE__ */ new Set();
					nameBindSetMap.set(expressionName, bindSet);
				}
				bindSet.add(bind);
			}
			bindsToDeleteSet.add(bind);
		}
		for (const bind of bindsToDeleteSet) expression.deleteBind(bind);
	}
	for (const mesh of meshes) {
		const nameBindSetMap = meshNameBindSetMapMap.get(mesh);
		if (nameBindSetMap == null) continue;
		const originalMorphAttributes = mesh.geometry.morphAttributes;
		mesh.geometry.morphAttributes = {};
		const geometry = mesh.geometry.clone();
		mesh.geometry = geometry;
		const morphTargetsRelative = geometry.morphTargetsRelative;
		const hasPMorph = originalMorphAttributes.position != null;
		const hasNMorph = originalMorphAttributes.normal != null;
		const morphAttributes = {};
		const morphTargetDictionary = {};
		const morphTargetInfluences = [];
		if (hasPMorph || hasNMorph) {
			if (hasPMorph) morphAttributes.position = [];
			if (hasNMorph) morphAttributes.normal = [];
			let i = 0;
			for (const [name, bindSet] of nameBindSetMap) {
				if (hasPMorph) morphAttributes.position[i] = combineMorph(originalMorphAttributes.position, bindSet, morphTargetsRelative);
				if (hasNMorph) morphAttributes.normal[i] = combineMorph(originalMorphAttributes.normal, bindSet, morphTargetsRelative);
				expressionMap?.[name].addBind(new VRMExpressionMorphTargetBind$1({
					index: i,
					weight: 1,
					primitives: [mesh]
				}));
				morphTargetDictionary[name] = i;
				morphTargetInfluences.push(0);
				i++;
			}
		}
		geometry.morphAttributes = morphAttributes;
		mesh.morphTargetDictionary = morphTargetDictionary;
		mesh.morphTargetInfluences = morphTargetInfluences;
	}
}
function attributeGetComponentCompat(attribute, index, component) {
	if (attribute.getComponent) return attribute.getComponent(index, component);
	else {
		let value = attribute.array[index * attribute.itemSize + component];
		if (attribute.normalized) value = MathUtils.denormalize(value, attribute.array);
		return value;
	}
}
function attributeSetComponentCompat(attribute, index, component, value) {
	if (attribute.setComponent) attribute.setComponent(index, component, value);
	else {
		if (attribute.normalized) value = MathUtils.normalize(value, attribute.array);
		attribute.array[index * attribute.itemSize + component] = value;
	}
}
function combineSkeletons(root) {
	var _a;
	const skinnedMeshes = collectSkinnedMeshes(root);
	const geometries = /* @__PURE__ */ new Set();
	for (const mesh of skinnedMeshes) {
		if (geometries.has(mesh.geometry)) mesh.geometry = shallowCloneBufferGeometry(mesh.geometry);
		geometries.add(mesh.geometry);
	}
	const attributeUsedIndexSetMap = /* @__PURE__ */ new Map();
	for (const geometry of geometries) {
		const skinIndexAttr = geometry.getAttribute("skinIndex");
		const skinIndexMap = (_a = attributeUsedIndexSetMap.get(skinIndexAttr)) != null ? _a : /* @__PURE__ */ new Map();
		attributeUsedIndexSetMap.set(skinIndexAttr, skinIndexMap);
		const skinWeightAttr = geometry.getAttribute("skinWeight");
		const usedIndicesSet = listUsedIndices(skinIndexAttr, skinWeightAttr);
		skinIndexMap.set(skinWeightAttr, usedIndicesSet);
	}
	const meshBoneInverseMapMap = /* @__PURE__ */ new Map();
	for (const mesh of skinnedMeshes) {
		const boneInverseMap = listUsedBones(mesh, attributeUsedIndexSetMap);
		meshBoneInverseMapMap.set(mesh, boneInverseMap);
	}
	const groups = [];
	for (const [mesh, boneInverseMap] of meshBoneInverseMapMap) {
		let foundMergeableGroup = false;
		for (const candidate of groups) if (boneInverseMapIsMergeable(boneInverseMap, candidate.boneInverseMap)) {
			foundMergeableGroup = true;
			candidate.meshes.add(mesh);
			for (const [bone, boneInverse] of boneInverseMap) candidate.boneInverseMap.set(bone, boneInverse);
			break;
		}
		if (!foundMergeableGroup) groups.push({
			boneInverseMap,
			meshes: /* @__PURE__ */ new Set([mesh])
		});
	}
	const cache = /* @__PURE__ */ new Map();
	const skinIndexDispatcher = new ObjectIndexDispatcher();
	const skeletonDispatcher = new ObjectIndexDispatcher();
	const boneDispatcher = new ObjectIndexDispatcher();
	for (const group of groups) {
		const { boneInverseMap, meshes } = group;
		const newBones = Array.from(boneInverseMap.keys());
		const newSkeleton = new Skeleton(newBones, Array.from(boneInverseMap.values()));
		const skeletonKey = skeletonDispatcher.getOrCreate(newSkeleton);
		for (const mesh of meshes) {
			const skinIndexAttr = mesh.geometry.getAttribute("skinIndex");
			const skinIndexKey = skinIndexDispatcher.getOrCreate(skinIndexAttr);
			const bones = mesh.skeleton.bones;
			const key = `${skinIndexKey};${skeletonKey};${bones.map((bone) => boneDispatcher.getOrCreate(bone)).join(",")}`;
			let newSkinIndexAttr = cache.get(key);
			if (newSkinIndexAttr == null) {
				newSkinIndexAttr = skinIndexAttr.clone();
				remapSkinIndexAttribute(newSkinIndexAttr, bones, newBones);
				cache.set(key, newSkinIndexAttr);
			}
			mesh.geometry.setAttribute("skinIndex", newSkinIndexAttr);
		}
		for (const mesh of meshes) mesh.bind(newSkeleton, new Matrix4());
	}
}
function collectSkinnedMeshes(scene) {
	const skinnedMeshes = /* @__PURE__ */ new Set();
	scene.traverse((obj) => {
		if (!obj.isSkinnedMesh) return;
		const skinnedMesh = obj;
		skinnedMeshes.add(skinnedMesh);
	});
	return skinnedMeshes;
}
function listUsedIndices(skinIndexAttr, skinWeightAttr) {
	const usedIndices = /* @__PURE__ */ new Set();
	for (let i = 0; i < skinIndexAttr.count; i++) for (let j = 0; j < skinIndexAttr.itemSize; j++) {
		const index = attributeGetComponentCompat(skinIndexAttr, i, j);
		if (attributeGetComponentCompat(skinWeightAttr, i, j) !== 0) usedIndices.add(index);
	}
	return usedIndices;
}
function listUsedBones(mesh, attributeUsedIndexSetMap) {
	const boneInverseMap = /* @__PURE__ */ new Map();
	const skeleton = mesh.skeleton;
	const geometry = mesh.geometry;
	const skinIndexAttr = geometry.getAttribute("skinIndex");
	const skinWeightAttr = geometry.getAttribute("skinWeight");
	const skinIndexMap = attributeUsedIndexSetMap.get(skinIndexAttr);
	const usedIndicesSet = skinIndexMap == null ? void 0 : skinIndexMap.get(skinWeightAttr);
	if (!usedIndicesSet) throw new Error("Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.");
	for (const index of usedIndicesSet) boneInverseMap.set(skeleton.bones[index], skeleton.boneInverses[index]);
	return boneInverseMap;
}
function boneInverseMapIsMergeable(toCheck, candidate) {
	for (const [bone, boneInverse] of toCheck.entries()) {
		const candidateBoneInverse = candidate.get(bone);
		if (candidateBoneInverse != null) {
			if (!matrixEquals(boneInverse, candidateBoneInverse)) return false;
		}
	}
	return true;
}
function remapSkinIndexAttribute(attribute, oldBones, newBones) {
	const boneOldIndexMap = /* @__PURE__ */ new Map();
	for (const bone of oldBones) boneOldIndexMap.set(bone, boneOldIndexMap.size);
	const oldToNew = /* @__PURE__ */ new Map();
	for (const [i, bone] of newBones.entries()) {
		const oldIndex = boneOldIndexMap.get(bone);
		oldToNew.set(oldIndex, i);
	}
	for (let i = 0; i < attribute.count; i++) for (let j = 0; j < attribute.itemSize; j++) {
		const oldIndex = attributeGetComponentCompat(attribute, i, j);
		const newIndex = oldToNew.get(oldIndex);
		attributeSetComponentCompat(attribute, i, j, newIndex);
	}
	attribute.needsUpdate = true;
}
function matrixEquals(a, b, tolerance) {
	tolerance = tolerance || 1e-4;
	if (a.elements.length != b.elements.length) return false;
	for (let i = 0, il = a.elements.length; i < il; i++) if (Math.abs(a.elements[i] - b.elements[i]) > tolerance) return false;
	return true;
}
var ObjectIndexDispatcher = class {
	constructor() {
		this._objectIndexMap = /* @__PURE__ */ new Map();
		this._index = 0;
	}
	get(obj) {
		return this._objectIndexMap.get(obj);
	}
	getOrCreate(obj) {
		let index = this._objectIndexMap.get(obj);
		if (index == null) {
			index = this._index;
			this._objectIndexMap.set(obj, index);
			this._index++;
		}
		return index;
	}
};
function shallowCloneBufferGeometry(geometry) {
	var _a, _b, _c, _d;
	const clone = new BufferGeometry();
	clone.name = geometry.name;
	clone.setIndex(geometry.index);
	for (const [name, attribute] of Object.entries(geometry.attributes)) clone.setAttribute(name, attribute);
	for (const [key, morphAttributes] of Object.entries(geometry.morphAttributes)) {
		const attributeName = key;
		clone.morphAttributes[attributeName] = morphAttributes.concat();
	}
	clone.morphTargetsRelative = geometry.morphTargetsRelative;
	clone.groups = [];
	for (const group of geometry.groups) clone.addGroup(group.start, group.count, group.materialIndex);
	clone.boundingSphere = (_b = (_a = geometry.boundingSphere) == null ? void 0 : _a.clone()) != null ? _b : null;
	clone.boundingBox = (_d = (_c = geometry.boundingBox) == null ? void 0 : _c.clone()) != null ? _d : null;
	clone.drawRange.start = geometry.drawRange.start;
	clone.drawRange.count = geometry.drawRange.count;
	clone.userData = geometry.userData;
	return clone;
}
function disposeMaterial(material) {
	Object.values(material).forEach((value) => {
		if (value == null ? void 0 : value.isTexture) value.dispose();
	});
	if (material.isShaderMaterial) {
		const uniforms = material.uniforms;
		if (uniforms) Object.values(uniforms).forEach((uniform) => {
			const value = uniform.value;
			if (value == null ? void 0 : value.isTexture) value.dispose();
		});
	}
	material.dispose();
}
function dispose(object3D) {
	const geometry = object3D.geometry;
	if (geometry) geometry.dispose();
	const skeleton = object3D.skeleton;
	if (skeleton) skeleton.dispose();
	const material = object3D.material;
	if (material) {
		if (Array.isArray(material)) material.forEach((material2) => disposeMaterial(material2));
		else if (material) disposeMaterial(material);
	}
}
function deepDispose(object3D) {
	object3D.traverse(dispose);
}
function removeUnnecessaryJoints(root, options) {
	var _a, _b;
	console.warn("VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.");
	const experimentalSameBoneCounts = (_a = options == null ? void 0 : options.experimentalSameBoneCounts) != null ? _a : false;
	const skinnedMeshes = [];
	root.traverse((obj) => {
		if (obj.type !== "SkinnedMesh") return;
		skinnedMeshes.push(obj);
	});
	const attributeToBoneIndexMapMap = /* @__PURE__ */ new Map();
	let maxBones = 0;
	for (const mesh of skinnedMeshes) {
		const attribute = mesh.geometry.getAttribute("skinIndex");
		if (attributeToBoneIndexMapMap.has(attribute)) continue;
		const oldToNew = /* @__PURE__ */ new Map();
		const newToOld = /* @__PURE__ */ new Map();
		for (let i = 0; i < attribute.count; i++) for (let j = 0; j < attribute.itemSize; j++) {
			const oldIndex = attributeGetComponentCompat(attribute, i, j);
			let newIndex = oldToNew.get(oldIndex);
			if (newIndex == null) {
				newIndex = oldToNew.size;
				oldToNew.set(oldIndex, newIndex);
				newToOld.set(newIndex, oldIndex);
			}
			attributeSetComponentCompat(attribute, i, j, newIndex);
		}
		attribute.needsUpdate = true;
		attributeToBoneIndexMapMap.set(attribute, newToOld);
		maxBones = Math.max(maxBones, oldToNew.size);
	}
	for (const mesh of skinnedMeshes) {
		const attribute = mesh.geometry.getAttribute("skinIndex");
		const newToOld = attributeToBoneIndexMapMap.get(attribute);
		const bones = [];
		const boneInverses = [];
		const nBones = experimentalSameBoneCounts ? maxBones : newToOld.size;
		for (let newIndex = 0; newIndex < nBones; newIndex++) {
			const oldIndex = (_b = newToOld.get(newIndex)) != null ? _b : 0;
			bones.push(mesh.skeleton.bones[oldIndex]);
			boneInverses.push(mesh.skeleton.boneInverses[oldIndex]);
		}
		const skeleton = new Skeleton(bones, boneInverses);
		mesh.bind(skeleton, new Matrix4());
	}
}
function checkIsVertexUsed(attributes, originalIndex) {
	const vertexCount = attributes.position.count;
	const isVertexUsed = new Array(vertexCount);
	let verticesUsed = 0;
	const originalIndexArray = originalIndex.array;
	for (let i = 0; i < originalIndexArray.length; i++) {
		const index = originalIndexArray[i];
		if (!isVertexUsed[index]) {
			isVertexUsed[index] = true;
			verticesUsed++;
		}
	}
	return {
		isVertexUsed,
		vertexCount,
		verticesUsed
	};
}
function buildIndexMapsFromIsVertexUsed(isVertexUsed) {
	const originalIndexNewIndexMap = [];
	const newIndexOriginalIndexMap = [];
	let indexHead = 0;
	for (let i = 0; i < isVertexUsed.length; i++) if (isVertexUsed[i]) {
		const newIndex = indexHead++;
		originalIndexNewIndexMap[i] = newIndex;
		newIndexOriginalIndexMap[newIndex] = i;
	}
	return {
		originalIndexNewIndexMap,
		newIndexOriginalIndexMap
	};
}
function copyGeometryProperties(source, target) {
	var _a, _b, _c, _d;
	target.name = source.name;
	target.morphTargetsRelative = source.morphTargetsRelative;
	source.groups.forEach((group) => {
		target.addGroup(group.start, group.count, group.materialIndex);
	});
	target.boundingBox = (_b = (_a = source.boundingBox) == null ? void 0 : _a.clone()) != null ? _b : null;
	target.boundingSphere = (_d = (_c = source.boundingSphere) == null ? void 0 : _c.clone()) != null ? _d : null;
	target.setDrawRange(source.drawRange.start, source.drawRange.count);
	target.userData = source.userData;
}
function reorganizeIndexAttribute(newGeometry, originalIndex, originalIndexNewIndexMap) {
	const originalIndexArray = originalIndex.array;
	const newIndexArray = new originalIndexArray.constructor(originalIndexArray.length);
	for (let i = 0; i < originalIndexArray.length; i++) newIndexArray[i] = originalIndexNewIndexMap[originalIndexArray[i]];
	newGeometry.setIndex(new BufferAttribute(newIndexArray, originalIndex.itemSize, originalIndex.normalized));
}
function remapAttributeArray(originalArray, newIndexOriginalIndexMap, stride) {
	const ArrayCtor = originalArray.constructor;
	const newArray = new ArrayCtor(newIndexOriginalIndexMap.length * stride);
	let isAllZero = true;
	for (let i = 0; i < newIndexOriginalIndexMap.length; i++) {
		const srcBase = newIndexOriginalIndexMap[i] * stride;
		const dstBase = i * stride;
		for (let j = 0; j < stride; j++) {
			const v = originalArray[srcBase + j];
			newArray[dstBase + j] = v;
			isAllZero = isAllZero && v === 0;
		}
	}
	return [newArray, isAllZero];
}
function collectGeometryAttributeGroups(attributes) {
	var _a;
	const interleavedBufferAttributeMap = /* @__PURE__ */ new Map();
	const nonInterleavedAttributes = [];
	for (const [attributeName, originalAttribute] of Object.entries(attributes)) if (originalAttribute.isInterleavedBufferAttribute) {
		const interleavedAttribute = originalAttribute;
		const interleavedBuffer = interleavedAttribute.data;
		const group = (_a = interleavedBufferAttributeMap.get(interleavedBuffer)) != null ? _a : [];
		interleavedBufferAttributeMap.set(interleavedBuffer, group);
		group.push([attributeName, interleavedAttribute]);
	} else {
		const attribute = originalAttribute;
		nonInterleavedAttributes.push([attributeName, attribute]);
	}
	return [interleavedBufferAttributeMap, nonInterleavedAttributes];
}
function reorganizeGeometryAttributes(newGeometry, attributes, newIndexOriginalIndexMap) {
	const [interleavedBufferAttributeMap, nonInterleavedAttributes] = collectGeometryAttributeGroups(attributes);
	for (const [interleavedBuffer, attributesInGroup] of interleavedBufferAttributeMap) {
		const originalInterleavedBufferArray = interleavedBuffer.array;
		const { stride } = interleavedBuffer;
		const [newInterleavedArray, _] = remapAttributeArray(originalInterleavedBufferArray, newIndexOriginalIndexMap, stride);
		const newInterleavedBuffer = new InterleavedBuffer(newInterleavedArray, stride);
		newInterleavedBuffer.setUsage(interleavedBuffer.usage);
		for (const [attributeName, originalAttribute] of attributesInGroup) {
			const { itemSize, offset, normalized } = originalAttribute;
			const newAttribute = new InterleavedBufferAttribute(newInterleavedBuffer, itemSize, offset, normalized);
			newGeometry.setAttribute(attributeName, newAttribute);
		}
	}
	for (const [attributeName, originalAttribute] of nonInterleavedAttributes) {
		const originalAttributeArray = originalAttribute.array;
		const { itemSize, normalized } = originalAttribute;
		const [newAttributeArray, _] = remapAttributeArray(originalAttributeArray, newIndexOriginalIndexMap, itemSize);
		newGeometry.setAttribute(attributeName, new BufferAttribute(newAttributeArray, itemSize, normalized));
	}
}
function collectMorphAttributeGroups(morphAttributes) {
	var _a;
	const interleavedBufferAttributeMap = /* @__PURE__ */ new Map();
	const nonInterleavedAttributes = [];
	for (const [key, attributes] of Object.entries(morphAttributes)) {
		const attributeName = key;
		for (let iMorph = 0; iMorph < attributes.length; iMorph++) {
			const originalAttribute = attributes[iMorph];
			if (originalAttribute.isInterleavedBufferAttribute) {
				const interleavedAttribute = originalAttribute;
				const interleavedBuffer = interleavedAttribute.data;
				const group = (_a = interleavedBufferAttributeMap.get(interleavedBuffer)) != null ? _a : [];
				interleavedBufferAttributeMap.set(interleavedBuffer, group);
				group.push([
					attributeName,
					iMorph,
					interleavedAttribute
				]);
			} else {
				const attribute = originalAttribute;
				nonInterleavedAttributes.push([
					attributeName,
					iMorph,
					attribute
				]);
			}
		}
	}
	return [interleavedBufferAttributeMap, nonInterleavedAttributes];
}
function reorganizeMorphAttributes(newGeometry, morphAttributes, newIndexOriginalIndexMap) {
	let allMorphsAreZero = true;
	const [interleavedBufferAttributeMap, nonInterleavedAttributes] = collectMorphAttributeGroups(morphAttributes);
	const newMorphAttributes = {};
	for (const [interleavedBuffer, attributesInGroup] of interleavedBufferAttributeMap) {
		const originalInterleavedBufferArray = interleavedBuffer.array;
		const { stride } = interleavedBuffer;
		const [newInterleavedArray, isAllZero] = remapAttributeArray(originalInterleavedBufferArray, newIndexOriginalIndexMap, stride);
		allMorphsAreZero = allMorphsAreZero && isAllZero;
		const newInterleavedBuffer = new InterleavedBuffer(newInterleavedArray, stride);
		newInterleavedBuffer.setUsage(interleavedBuffer.usage);
		for (const [attributeName, morphIndex, attribute] of attributesInGroup) {
			const { itemSize, offset, normalized } = attribute;
			const newAttribute = new InterleavedBufferAttribute(newInterleavedBuffer, itemSize, offset, normalized);
			newMorphAttributes[attributeName] ?? (newMorphAttributes[attributeName] = []);
			newMorphAttributes[attributeName][morphIndex] = newAttribute;
		}
	}
	for (const [attributeName, morphIndex, attribute] of nonInterleavedAttributes) {
		const originalAttribute = attribute;
		const originalAttributeArray = originalAttribute.array;
		const { itemSize, normalized } = originalAttribute;
		const [newAttributeArray, isAllZero] = remapAttributeArray(originalAttributeArray, newIndexOriginalIndexMap, itemSize);
		allMorphsAreZero = allMorphsAreZero && isAllZero;
		newMorphAttributes[attributeName] ?? (newMorphAttributes[attributeName] = []);
		newMorphAttributes[attributeName][morphIndex] = new BufferAttribute(newAttributeArray, itemSize, normalized);
	}
	newGeometry.morphAttributes = allMorphsAreZero ? {} : newMorphAttributes;
}
function removeUnnecessaryVertices(root) {
	const geometryMap = /* @__PURE__ */ new Map();
	root.traverse((obj) => {
		if (!obj.isMesh) return;
		const mesh = obj;
		const geometry = mesh.geometry;
		const originalIndex = geometry.index;
		if (originalIndex == null) return;
		const newGeometryAlreadyExisted = geometryMap.get(geometry);
		if (newGeometryAlreadyExisted != null) {
			mesh.geometry = newGeometryAlreadyExisted;
			return;
		}
		const { isVertexUsed, vertexCount, verticesUsed } = checkIsVertexUsed(geometry.attributes, originalIndex);
		if (verticesUsed === vertexCount) return;
		const { originalIndexNewIndexMap, newIndexOriginalIndexMap } = buildIndexMapsFromIsVertexUsed(isVertexUsed);
		const newGeometry = new BufferGeometry();
		copyGeometryProperties(geometry, newGeometry);
		geometryMap.set(geometry, newGeometry);
		reorganizeIndexAttribute(newGeometry, originalIndex, originalIndexNewIndexMap);
		reorganizeGeometryAttributes(newGeometry, geometry.attributes, newIndexOriginalIndexMap);
		reorganizeMorphAttributes(newGeometry, geometry.morphAttributes, newIndexOriginalIndexMap);
		mesh.geometry = newGeometry;
	});
	Array.from(geometryMap.keys()).forEach((originalGeometry) => {
		originalGeometry.dispose();
	});
}
function rotateVRM0(vrm) {
	var _a;
	if (((_a = vrm.meta) == null ? void 0 : _a.metaVersion) === "0") vrm.scene.rotation.y = Math.PI;
}
var VRMUtils = class {
	constructor() {}
};
VRMUtils.combineMorphs = combineMorphs;
VRMUtils.combineSkeletons = combineSkeletons;
VRMUtils.deepDispose = deepDispose;
VRMUtils.removeUnnecessaryJoints = removeUnnecessaryJoints;
VRMUtils.removeUnnecessaryVertices = removeUnnecessaryVertices;
VRMUtils.rotateVRM0 = rotateVRM0;
/*!
* @pixiv/three-vrm-core v3.5.2
* The implementation of core features of VRM, for @pixiv/three-vrm
*
* Copyright (c) 2019-2026 pixiv Inc.
* @pixiv/three-vrm-core is distributed under MIT License
* https://github.com/pixiv/three-vrm/blob/release/LICENSE
*/
/*!
* @pixiv/three-vrm-materials-mtoon v3.5.2
* MToon (toon material) module for @pixiv/three-vrm
*
* Copyright (c) 2019-2026 pixiv Inc.
* @pixiv/three-vrm-materials-mtoon is distributed under MIT License
* https://github.com/pixiv/three-vrm/blob/release/LICENSE
*/
/*!
* @pixiv/three-vrm-materials-hdr-emissive-multiplier v3.5.2
* Support VRMC_hdr_emissiveMultiplier for @pixiv/three-vrm
*
* Copyright (c) 2019-2026 pixiv Inc.
* @pixiv/three-vrm-materials-hdr-emissive-multiplier is distributed under MIT License
* https://github.com/pixiv/three-vrm/blob/release/LICENSE
*/
/*!
* @pixiv/three-vrm-materials-v0compat v3.5.2
* VRM0.0 materials compatibility layer plugin for @pixiv/three-vrm
*
* Copyright (c) 2019-2026 pixiv Inc.
* @pixiv/three-vrm-materials-v0compat is distributed under MIT License
* https://github.com/pixiv/three-vrm/blob/release/LICENSE
*/
/*!
* @pixiv/three-vrm-node-constraint v3.5.2
* Node constraint module for @pixiv/three-vrm
*
* Copyright (c) 2019-2026 pixiv Inc.
* @pixiv/three-vrm-node-constraint is distributed under MIT License
* https://github.com/pixiv/three-vrm/blob/release/LICENSE
*/
/*!
* @pixiv/three-vrm-springbone v3.5.2
* Spring bone module for @pixiv/three-vrm
*
* Copyright (c) 2019-2026 pixiv Inc.
* @pixiv/three-vrm-springbone is distributed under MIT License
* https://github.com/pixiv/three-vrm/blob/release/LICENSE
*/
//#endregion
//#region ../../node_modules/.pnpm/@pixiv+three-vrm-animation@_017d8d5b96be2ae8daa4c66c8f64b345/node_modules/@pixiv/three-vrm-animation/lib/three-vrm-animation.module.js
/*!
* @pixiv/three-vrm-animation v3.5.2
* The implementation of VRM Animation
*
* Copyright (c) 2019-2026 pixiv Inc.
* @pixiv/three-vrm-animation is distributed under MIT License
* https://github.com/pixiv/three-vrm/blob/release/LICENSE
*/
var __async = (__this, __arguments, generator) => {
	return new Promise((resolve, reject) => {
		var fulfilled = (value) => {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		};
		var rejected = (value) => {
			try {
				step(generator.throw(value));
			} catch (e) {
				reject(e);
			}
		};
		var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
		step((generator = generator.apply(__this, __arguments)).next());
	});
};
var __async2 = (__this, __arguments, generator) => {
	return new Promise((resolve, reject) => {
		var fulfilled = (value) => {
			try {
				step(generator.next(value));
			} catch (e) {
				reject(e);
			}
		};
		var rejected = (value) => {
			try {
				step(generator.throw(value));
			} catch (e) {
				reject(e);
			}
		};
		var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
		step((generator = generator.apply(__this, __arguments)).next());
	});
};
var VRMExpression = class extends Object3D {
	constructor(expressionName) {
		super();
		this.weight = 0;
		this.isBinary = false;
		this.overrideBlink = "none";
		this.overrideLookAt = "none";
		this.overrideMouth = "none";
		this._binds = [];
		this.name = `VRMExpression_${expressionName}`;
		this.expressionName = expressionName;
		this.type = "VRMExpression";
		this.visible = false;
	}
	/**
	* Binds that this expression influences.
	*/
	get binds() {
		return this._binds;
	}
	/**
	* A value represents how much it should override blink expressions.
	* `0.0` == no override at all, `1.0` == completely block the expressions.
	*/
	get overrideBlinkAmount() {
		if (this.overrideBlink === "block") return 0 < this.outputWeight ? 1 : 0;
		else if (this.overrideBlink === "blend") return this.outputWeight;
		else return 0;
	}
	/**
	* A value represents how much it should override lookAt expressions.
	* `0.0` == no override at all, `1.0` == completely block the expressions.
	*/
	get overrideLookAtAmount() {
		if (this.overrideLookAt === "block") return 0 < this.outputWeight ? 1 : 0;
		else if (this.overrideLookAt === "blend") return this.outputWeight;
		else return 0;
	}
	/**
	* A value represents how much it should override mouth expressions.
	* `0.0` == no override at all, `1.0` == completely block the expressions.
	*/
	get overrideMouthAmount() {
		if (this.overrideMouth === "block") return 0 < this.outputWeight ? 1 : 0;
		else if (this.overrideMouth === "blend") return this.outputWeight;
		else return 0;
	}
	/**
	* An output weight of this expression, considering the {@link isBinary}.
	*/
	get outputWeight() {
		if (this.isBinary) return this.weight > .5 ? 1 : 0;
		return this.weight;
	}
	/**
	* Add an expression bind to the expression.
	*
	* @param bind A bind to add
	*/
	addBind(bind) {
		this._binds.push(bind);
	}
	/**
	* Delete an expression bind from the expression.
	*
	* @param bind A bind to delete
	*/
	deleteBind(bind) {
		const index = this._binds.indexOf(bind);
		if (index >= 0) this._binds.splice(index, 1);
	}
	/**
	* Apply weight to every assigned blend shapes.
	* Should be called every frame.
	*/
	applyWeight(options) {
		var _a;
		let actualWeight = this.outputWeight;
		actualWeight *= (_a = options == null ? void 0 : options.multiplier) != null ? _a : 1;
		if (this.isBinary && actualWeight < 1) actualWeight = 0;
		this._binds.forEach((bind) => bind.applyWeight(actualWeight));
	}
	/**
	* Clear previously assigned blend shapes.
	*/
	clearAppliedWeight() {
		this._binds.forEach((bind) => bind.clearAppliedWeight());
	}
};
function extractPrimitivesInternal(gltf, nodeIndex, node) {
	var _a, _b;
	const json = gltf.parser.json;
	const schemaNode = (_a = json.nodes) == null ? void 0 : _a[nodeIndex];
	if (schemaNode == null) {
		console.warn(`extractPrimitivesInternal: Attempt to use nodes[${nodeIndex}] of glTF but the node doesn't exist`);
		return null;
	}
	const meshIndex = schemaNode.mesh;
	if (meshIndex == null) return null;
	const schemaMesh = (_b = json.meshes) == null ? void 0 : _b[meshIndex];
	if (schemaMesh == null) {
		console.warn(`extractPrimitivesInternal: Attempt to use meshes[${meshIndex}] of glTF but the mesh doesn't exist`);
		return null;
	}
	const primitiveCount = schemaMesh.primitives.length;
	const primitives = [];
	node.traverse((object) => {
		if (primitives.length < primitiveCount) {
			if (object.isMesh) primitives.push(object);
		}
	});
	return primitives;
}
function gltfExtractPrimitivesFromNode(gltf, nodeIndex) {
	return __async2(this, null, function* () {
		return extractPrimitivesInternal(gltf, nodeIndex, yield gltf.parser.getDependency("node", nodeIndex));
	});
}
var VRMExpressionPresetName = {
	Aa: "aa",
	Ih: "ih",
	Ou: "ou",
	Ee: "ee",
	Oh: "oh",
	Blink: "blink",
	Happy: "happy",
	Angry: "angry",
	Sad: "sad",
	Relaxed: "relaxed",
	LookUp: "lookUp",
	Surprised: "surprised",
	LookDown: "lookDown",
	LookLeft: "lookLeft",
	LookRight: "lookRight",
	BlinkLeft: "blinkLeft",
	BlinkRight: "blinkRight",
	Neutral: "neutral"
};
function saturate(value) {
	return Math.max(Math.min(value, 1), 0);
}
var VRMExpressionManager = class _VRMExpressionManager {
	/**
	* Create a new {@link VRMExpressionManager}.
	*/
	constructor() {
		this.blinkExpressionNames = [
			"blink",
			"blinkLeft",
			"blinkRight"
		];
		this.lookAtExpressionNames = [
			"lookLeft",
			"lookRight",
			"lookUp",
			"lookDown"
		];
		this.mouthExpressionNames = [
			"aa",
			"ee",
			"ih",
			"oh",
			"ou"
		];
		this._expressions = [];
		this._expressionMap = {};
	}
	get expressions() {
		return this._expressions.concat();
	}
	get expressionMap() {
		return Object.assign({}, this._expressionMap);
	}
	/**
	* A map from name to expression, but excluding custom expressions.
	*/
	get presetExpressionMap() {
		const result = {};
		const presetNameSet = new Set(Object.values(VRMExpressionPresetName));
		Object.entries(this._expressionMap).forEach(([name, expression]) => {
			if (presetNameSet.has(name)) result[name] = expression;
		});
		return result;
	}
	/**
	* A map from name to expression, but excluding preset expressions.
	*/
	get customExpressionMap() {
		const result = {};
		const presetNameSet = new Set(Object.values(VRMExpressionPresetName));
		Object.entries(this._expressionMap).forEach(([name, expression]) => {
			if (!presetNameSet.has(name)) result[name] = expression;
		});
		return result;
	}
	/**
	* Copy the given {@link VRMExpressionManager} into this one.
	* @param source The {@link VRMExpressionManager} you want to copy
	* @returns this
	*/
	copy(source) {
		this._expressions.concat().forEach((expression) => {
			this.unregisterExpression(expression);
		});
		source._expressions.forEach((expression) => {
			this.registerExpression(expression);
		});
		this.blinkExpressionNames = source.blinkExpressionNames.concat();
		this.lookAtExpressionNames = source.lookAtExpressionNames.concat();
		this.mouthExpressionNames = source.mouthExpressionNames.concat();
		return this;
	}
	/**
	* Returns a clone of this {@link VRMExpressionManager}.
	* @returns Copied {@link VRMExpressionManager}
	*/
	clone() {
		return new _VRMExpressionManager().copy(this);
	}
	/**
	* Return a registered expression.
	* If it cannot find an expression, it will return `null` instead.
	*
	* @param name Name or preset name of the expression
	*/
	getExpression(name) {
		var _a;
		return (_a = this._expressionMap[name]) != null ? _a : null;
	}
	/**
	* Register an expression.
	*
	* @param expression {@link VRMExpression} that describes the expression
	*/
	registerExpression(expression) {
		this._expressions.push(expression);
		this._expressionMap[expression.expressionName] = expression;
	}
	/**
	* Unregister an expression.
	*
	* @param expression The expression you want to unregister
	*/
	unregisterExpression(expression) {
		const index = this._expressions.indexOf(expression);
		if (index === -1) console.warn("VRMExpressionManager: The specified expressions is not registered");
		this._expressions.splice(index, 1);
		delete this._expressionMap[expression.expressionName];
	}
	/**
	* Get the current weight of the specified expression.
	* If it doesn't have an expression of given name, it will return `null` instead.
	*
	* @param name Name of the expression
	*/
	getValue(name) {
		var _a;
		const expression = this.getExpression(name);
		return (_a = expression == null ? void 0 : expression.weight) != null ? _a : null;
	}
	/**
	* Set a weight to the specified expression.
	*
	* @param name Name of the expression
	* @param weight Weight
	*/
	setValue(name, weight) {
		const expression = this.getExpression(name);
		if (expression) expression.weight = saturate(weight);
	}
	/**
	* Reset weights of all expressions to `0.0`.
	*/
	resetValues() {
		this._expressions.forEach((expression) => {
			expression.weight = 0;
		});
	}
	/**
	* Get a track name of specified expression.
	* This track name is needed to manipulate its expression via keyframe animations.
	*
	* @example Manipulate an expression using keyframe animation
	* ```js
	* const trackName = vrm.expressionManager.getExpressionTrackName( 'blink' );
	* const track = new THREE.NumberKeyframeTrack(
	*   name,
	*   [ 0.0, 0.5, 1.0 ], // times
	*   [ 0.0, 1.0, 0.0 ] // values
	* );
	*
	* const clip = new THREE.AnimationClip(
	*   'blink', // name
	*   1.0, // duration
	*   [ track ] // tracks
	* );
	*
	* const mixer = new THREE.AnimationMixer( vrm.scene );
	* const action = mixer.clipAction( clip );
	* action.play();
	* ```
	*
	* @param name Name of the expression
	*/
	getExpressionTrackName(name) {
		const expression = this.getExpression(name);
		return expression ? `${expression.name}.weight` : null;
	}
	/**
	* Update every expressions.
	*/
	update() {
		const weightMultipliers = this._calculateWeightMultipliers();
		this._expressions.forEach((expression) => {
			expression.clearAppliedWeight();
		});
		this._expressions.forEach((expression) => {
			let multiplier = 1;
			const name = expression.expressionName;
			if (this.blinkExpressionNames.indexOf(name) !== -1) multiplier *= weightMultipliers.blink;
			if (this.lookAtExpressionNames.indexOf(name) !== -1) multiplier *= weightMultipliers.lookAt;
			if (this.mouthExpressionNames.indexOf(name) !== -1) multiplier *= weightMultipliers.mouth;
			expression.applyWeight({ multiplier });
		});
	}
	/**
	* Calculate sum of override amounts to see how much we should multiply weights of certain expressions.
	*/
	_calculateWeightMultipliers() {
		let blink = 1;
		let lookAt = 1;
		let mouth = 1;
		this._expressions.forEach((expression) => {
			blink -= expression.overrideBlinkAmount;
			lookAt -= expression.overrideLookAtAmount;
			mouth -= expression.overrideMouthAmount;
		});
		blink = Math.max(0, blink);
		lookAt = Math.max(0, lookAt);
		mouth = Math.max(0, mouth);
		return {
			blink,
			lookAt,
			mouth
		};
	}
};
var VRMExpressionMaterialColorType = {
	Color: "color",
	EmissionColor: "emissionColor",
	ShadeColor: "shadeColor",
	MatcapColor: "matcapColor",
	RimColor: "rimColor",
	OutlineColor: "outlineColor"
};
var v0ExpressionMaterialColorMap = {
	_Color: VRMExpressionMaterialColorType.Color,
	_EmissionColor: VRMExpressionMaterialColorType.EmissionColor,
	_ShadeColor: VRMExpressionMaterialColorType.ShadeColor,
	_RimColor: VRMExpressionMaterialColorType.RimColor,
	_OutlineColor: VRMExpressionMaterialColorType.OutlineColor
};
var _color = new Color();
var _VRMExpressionMaterialColorBind = class _VRMExpressionMaterialColorBind2 {
	constructor({ material, type, targetValue, targetAlpha }) {
		this.material = material;
		this.type = type;
		this.targetValue = targetValue;
		this.targetAlpha = targetAlpha != null ? targetAlpha : 1;
		this._state = {
			color: this._initColorBindState(),
			alpha: this._initAlphaBindState()
		};
	}
	applyWeight(weight) {
		const { color, alpha } = this._state;
		if (color != null) {
			const { propertyName, deltaValue } = color;
			const target = this.material[propertyName];
			if (target != void 0) target.add(_color.copy(deltaValue).multiplyScalar(weight));
		}
		if (alpha != null) {
			const { propertyName, deltaValue } = alpha;
			if (this.material[propertyName] != void 0) this.material[propertyName] += deltaValue * weight;
		}
	}
	clearAppliedWeight() {
		const { color, alpha } = this._state;
		if (color != null) {
			const { propertyName, initialValue } = color;
			const target = this.material[propertyName];
			if (target != void 0) target.copy(initialValue);
		}
		if (alpha != null) {
			const { propertyName, initialValue } = alpha;
			if (this.material[propertyName] != void 0) this.material[propertyName] = initialValue;
		}
	}
	_initColorBindState() {
		var _a, _b, _c;
		const { material, type, targetValue } = this;
		const propertyNameMap = this._getPropertyNameMap();
		const propertyName = (_b = (_a = propertyNameMap == null ? void 0 : propertyNameMap[type]) == null ? void 0 : _a[0]) != null ? _b : null;
		if (propertyName == null) {
			console.warn(`Tried to add a material color bind to the material ${(_c = material.name) != null ? _c : "(no name)"}, the type ${type} but the material or the type is not supported.`);
			return null;
		}
		const initialValue = material[propertyName].clone();
		return {
			propertyName,
			initialValue,
			deltaValue: new Color(targetValue.r - initialValue.r, targetValue.g - initialValue.g, targetValue.b - initialValue.b)
		};
	}
	_initAlphaBindState() {
		var _a, _b, _c;
		const { material, type, targetAlpha } = this;
		const propertyNameMap = this._getPropertyNameMap();
		const propertyName = (_b = (_a = propertyNameMap == null ? void 0 : propertyNameMap[type]) == null ? void 0 : _a[1]) != null ? _b : null;
		if (propertyName == null && targetAlpha !== 1) {
			console.warn(`Tried to add a material alpha bind to the material ${(_c = material.name) != null ? _c : "(no name)"}, the type ${type} but the material or the type does not support alpha.`);
			return null;
		}
		if (propertyName == null) return null;
		const initialValue = material[propertyName];
		return {
			propertyName,
			initialValue,
			deltaValue: targetAlpha - initialValue
		};
	}
	_getPropertyNameMap() {
		var _a, _b;
		return (_b = (_a = Object.entries(_VRMExpressionMaterialColorBind2._propertyNameMapMap).find(([distinguisher]) => {
			return this.material[distinguisher] === true;
		})) == null ? void 0 : _a[1]) != null ? _b : null;
	}
};
_VRMExpressionMaterialColorBind._propertyNameMapMap = {
	isMeshStandardMaterial: {
		color: ["color", "opacity"],
		emissionColor: ["emissive", null]
	},
	isMeshBasicMaterial: { color: ["color", "opacity"] },
	isMToonMaterial: {
		color: ["color", "opacity"],
		emissionColor: ["emissive", null],
		outlineColor: ["outlineColorFactor", null],
		matcapColor: ["matcapFactor", null],
		rimColor: ["parametricRimColorFactor", null],
		shadeColor: ["shadeColorFactor", null]
	}
};
var VRMExpressionMaterialColorBind = _VRMExpressionMaterialColorBind;
var VRMExpressionMorphTargetBind = class {
	constructor({ primitives, index, weight }) {
		this.primitives = primitives;
		this.index = index;
		this.weight = weight;
	}
	applyWeight(weight) {
		this.primitives.forEach((mesh) => {
			var _a;
			if (((_a = mesh.morphTargetInfluences) == null ? void 0 : _a[this.index]) != null) mesh.morphTargetInfluences[this.index] += this.weight * weight;
		});
	}
	clearAppliedWeight() {
		this.primitives.forEach((mesh) => {
			var _a;
			if (((_a = mesh.morphTargetInfluences) == null ? void 0 : _a[this.index]) != null) mesh.morphTargetInfluences[this.index] = 0;
		});
	}
};
var _v2 = new Vector2();
var _VRMExpressionTextureTransformBind = class _VRMExpressionTextureTransformBind2 {
	constructor({ material, scale, offset }) {
		var _a, _b;
		this.material = material;
		this.scale = scale;
		this.offset = offset;
		const propertyNames = (_a = Object.entries(_VRMExpressionTextureTransformBind2._propertyNamesMap).find(([distinguisher]) => {
			return material[distinguisher] === true;
		})) == null ? void 0 : _a[1];
		if (propertyNames == null) {
			console.warn(`Tried to add a texture transform bind to the material ${(_b = material.name) != null ? _b : "(no name)"} but the material is not supported.`);
			this._properties = [];
		} else {
			this._properties = [];
			propertyNames.forEach((propertyName) => {
				var _a2;
				const texture = (_a2 = material[propertyName]) == null ? void 0 : _a2.clone();
				if (!texture) return null;
				material[propertyName] = texture;
				const initialOffset = texture.offset.clone();
				const initialScale = texture.repeat.clone();
				const deltaOffset = offset.clone().sub(initialOffset);
				const deltaScale = scale.clone().sub(initialScale);
				this._properties.push({
					name: propertyName,
					initialOffset,
					deltaOffset,
					initialScale,
					deltaScale
				});
			});
		}
	}
	applyWeight(weight) {
		this._properties.forEach((property) => {
			const target = this.material[property.name];
			if (target === void 0) return;
			target.offset.add(_v2.copy(property.deltaOffset).multiplyScalar(weight));
			target.repeat.add(_v2.copy(property.deltaScale).multiplyScalar(weight));
		});
	}
	clearAppliedWeight() {
		this._properties.forEach((property) => {
			const target = this.material[property.name];
			if (target === void 0) return;
			target.offset.copy(property.initialOffset);
			target.repeat.copy(property.initialScale);
		});
	}
};
_VRMExpressionTextureTransformBind._propertyNamesMap = {
	isMeshStandardMaterial: [
		"map",
		"emissiveMap",
		"bumpMap",
		"normalMap",
		"displacementMap",
		"roughnessMap",
		"metalnessMap",
		"alphaMap"
	],
	isMeshBasicMaterial: [
		"map",
		"specularMap",
		"alphaMap"
	],
	isMToonMaterial: [
		"map",
		"normalMap",
		"emissiveMap",
		"shadeMultiplyTexture",
		"rimMultiplyTexture",
		"outlineWidthMultiplyTexture",
		"uvAnimationMaskTexture"
	]
};
var VRMExpressionTextureTransformBind = _VRMExpressionTextureTransformBind;
var POSSIBLE_SPEC_VERSIONS = /* @__PURE__ */ new Set(["1.0", "1.0-beta"]);
var _VRMExpressionLoaderPlugin = class _VRMExpressionLoaderPlugin2 {
	get name() {
		return "VRMExpressionLoaderPlugin";
	}
	constructor(parser) {
		this.parser = parser;
	}
	afterRoot(gltf) {
		return __async2(this, null, function* () {
			gltf.userData.vrmExpressionManager = yield this._import(gltf);
		});
	}
	/**
	* Import a {@link VRMExpressionManager} from a VRM.
	*
	* @param gltf A parsed result of GLTF taken from GLTFLoader
	*/
	_import(gltf) {
		return __async2(this, null, function* () {
			const v1Result = yield this._v1Import(gltf);
			if (v1Result) return v1Result;
			const v0Result = yield this._v0Import(gltf);
			if (v0Result) return v0Result;
			return null;
		});
	}
	_v1Import(gltf) {
		return __async2(this, null, function* () {
			var _a, _b;
			const json = this.parser.json;
			if (!(((_a = json.extensionsUsed) == null ? void 0 : _a.indexOf("VRMC_vrm")) !== -1)) return null;
			const extension = (_b = json.extensions) == null ? void 0 : _b["VRMC_vrm"];
			if (!extension) return null;
			const specVersion = extension.specVersion;
			if (!POSSIBLE_SPEC_VERSIONS.has(specVersion)) {
				console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${specVersion}"`);
				return null;
			}
			const schemaExpressions = extension.expressions;
			if (!schemaExpressions) return null;
			const presetNameSet = new Set(Object.values(VRMExpressionPresetName));
			const nameSchemaExpressionMap = /* @__PURE__ */ new Map();
			if (schemaExpressions.preset != null) Object.entries(schemaExpressions.preset).forEach(([name, schemaExpression]) => {
				if (schemaExpression == null) return;
				if (!presetNameSet.has(name)) {
					console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${name}" detected. Ignoring the expression`);
					return;
				}
				nameSchemaExpressionMap.set(name, schemaExpression);
			});
			if (schemaExpressions.custom != null) Object.entries(schemaExpressions.custom).forEach(([name, schemaExpression]) => {
				if (presetNameSet.has(name)) {
					console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${name}". Ignoring the expression`);
					return;
				}
				nameSchemaExpressionMap.set(name, schemaExpression);
			});
			const manager = new VRMExpressionManager();
			yield Promise.all(Array.from(nameSchemaExpressionMap.entries()).map((_0) => __async2(this, [_0], function* ([name, schemaExpression]) {
				var _a2, _b2, _c, _d, _e, _f, _g;
				const expression = new VRMExpression(name);
				gltf.scene.add(expression);
				expression.isBinary = (_a2 = schemaExpression.isBinary) != null ? _a2 : false;
				expression.overrideBlink = (_b2 = schemaExpression.overrideBlink) != null ? _b2 : "none";
				expression.overrideLookAt = (_c = schemaExpression.overrideLookAt) != null ? _c : "none";
				expression.overrideMouth = (_d = schemaExpression.overrideMouth) != null ? _d : "none";
				(_e = schemaExpression.morphTargetBinds) == null || _e.forEach((bind) => __async2(this, null, function* () {
					var _a3;
					if (bind.node === void 0 || bind.index === void 0) return;
					const primitives = yield gltfExtractPrimitivesFromNode(gltf, bind.node);
					const morphTargetIndex = bind.index;
					if (!primitives.every((primitive) => Array.isArray(primitive.morphTargetInfluences) && morphTargetIndex < primitive.morphTargetInfluences.length)) {
						console.warn(`VRMExpressionLoaderPlugin: ${schemaExpression.name} attempts to index morph #${morphTargetIndex} but not found.`);
						return;
					}
					expression.addBind(new VRMExpressionMorphTargetBind({
						primitives,
						index: morphTargetIndex,
						weight: (_a3 = bind.weight) != null ? _a3 : 1
					}));
				}));
				if (schemaExpression.materialColorBinds || schemaExpression.textureTransformBinds) {
					const gltfMaterials = [];
					gltf.scene.traverse((object) => {
						const material = object.material;
						if (material) if (Array.isArray(material)) gltfMaterials.push(...material);
						else gltfMaterials.push(material);
					});
					(_f = schemaExpression.materialColorBinds) == null || _f.forEach((bind) => __async2(this, null, function* () {
						gltfMaterials.filter((material) => {
							var _a3;
							const materialIndex = (_a3 = this.parser.associations.get(material)) == null ? void 0 : _a3.materials;
							return bind.material === materialIndex;
						}).forEach((material) => {
							expression.addBind(new VRMExpressionMaterialColorBind({
								material,
								type: bind.type,
								targetValue: new Color().fromArray(bind.targetValue),
								targetAlpha: bind.targetValue[3]
							}));
						});
					}));
					(_g = schemaExpression.textureTransformBinds) == null || _g.forEach((bind) => __async2(this, null, function* () {
						gltfMaterials.filter((material) => {
							var _a3;
							const materialIndex = (_a3 = this.parser.associations.get(material)) == null ? void 0 : _a3.materials;
							return bind.material === materialIndex;
						}).forEach((material) => {
							var _a3, _b3;
							expression.addBind(new VRMExpressionTextureTransformBind({
								material,
								offset: new Vector2().fromArray((_a3 = bind.offset) != null ? _a3 : [0, 0]),
								scale: new Vector2().fromArray((_b3 = bind.scale) != null ? _b3 : [1, 1])
							}));
						});
					}));
				}
				manager.registerExpression(expression);
			})));
			return manager;
		});
	}
	_v0Import(gltf) {
		return __async2(this, null, function* () {
			var _a;
			const json = this.parser.json;
			const vrmExt = (_a = json.extensions) == null ? void 0 : _a.VRM;
			if (!vrmExt) return null;
			const schemaBlendShape = vrmExt.blendShapeMaster;
			if (!schemaBlendShape) return null;
			const manager = new VRMExpressionManager();
			const schemaBlendShapeGroups = schemaBlendShape.blendShapeGroups;
			if (!schemaBlendShapeGroups) return manager;
			const blendShapeNameSet = /* @__PURE__ */ new Set();
			yield Promise.all(schemaBlendShapeGroups.map((schemaGroup) => __async2(this, null, function* () {
				var _a2;
				const v0PresetName = schemaGroup.presetName;
				const v1PresetName = v0PresetName != null && _VRMExpressionLoaderPlugin2.v0v1PresetNameMap[v0PresetName] || null;
				const name = v1PresetName != null ? v1PresetName : schemaGroup.name;
				if (name == null) {
					console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");
					return;
				}
				if (blendShapeNameSet.has(name)) {
					console.warn(`VRMExpressionLoaderPlugin: An expression preset ${v0PresetName} has duplicated entries. Ignoring the expression`);
					return;
				}
				blendShapeNameSet.add(name);
				const expression = new VRMExpression(name);
				gltf.scene.add(expression);
				expression.isBinary = (_a2 = schemaGroup.isBinary) != null ? _a2 : false;
				if (schemaGroup.binds) schemaGroup.binds.forEach((bind) => __async2(this, null, function* () {
					var _a3;
					if (bind.mesh === void 0 || bind.index === void 0) return;
					const nodesUsingMesh = [];
					(_a3 = json.nodes) == null || _a3.forEach((node, i) => {
						if (node.mesh === bind.mesh) nodesUsingMesh.push(i);
					});
					const morphTargetIndex = bind.index;
					yield Promise.all(nodesUsingMesh.map((nodeIndex) => __async2(this, null, function* () {
						var _a4;
						const primitives = yield gltfExtractPrimitivesFromNode(gltf, nodeIndex);
						if (!primitives.every((primitive) => Array.isArray(primitive.morphTargetInfluences) && morphTargetIndex < primitive.morphTargetInfluences.length)) {
							console.warn(`VRMExpressionLoaderPlugin: ${schemaGroup.name} attempts to index ${morphTargetIndex}th morph but not found.`);
							return;
						}
						expression.addBind(new VRMExpressionMorphTargetBind({
							primitives,
							index: morphTargetIndex,
							weight: .01 * ((_a4 = bind.weight) != null ? _a4 : 100)
						}));
					})));
				}));
				const materialValues = schemaGroup.materialValues;
				if (materialValues && materialValues.length !== 0) materialValues.forEach((materialValue) => {
					if (materialValue.materialName === void 0 || materialValue.propertyName === void 0 || materialValue.targetValue === void 0) return;
					const materials = [];
					gltf.scene.traverse((object) => {
						if (object.material) {
							const material = object.material;
							if (Array.isArray(material)) materials.push(...material.filter((mtl) => (mtl.name === materialValue.materialName || mtl.name === materialValue.materialName + " (Outline)") && materials.indexOf(mtl) === -1));
							else if (material.name === materialValue.materialName && materials.indexOf(material) === -1) materials.push(material);
						}
					});
					const materialPropertyName = materialValue.propertyName;
					materials.forEach((material) => {
						if (materialPropertyName === "_MainTex_ST") {
							const scale = new Vector2(materialValue.targetValue[0], materialValue.targetValue[1]);
							const offset = new Vector2(materialValue.targetValue[2], materialValue.targetValue[3]);
							offset.y = 1 - offset.y - scale.y;
							expression.addBind(new VRMExpressionTextureTransformBind({
								material,
								scale,
								offset
							}));
							return;
						}
						const materialColorType = v0ExpressionMaterialColorMap[materialPropertyName];
						if (materialColorType) {
							expression.addBind(new VRMExpressionMaterialColorBind({
								material,
								type: materialColorType,
								targetValue: new Color().fromArray(materialValue.targetValue),
								targetAlpha: materialValue.targetValue[3]
							}));
							return;
						}
						console.warn(materialPropertyName + " is not supported");
					});
				});
				manager.registerExpression(expression);
			})));
			return manager;
		});
	}
};
_VRMExpressionLoaderPlugin.v0v1PresetNameMap = {
	a: "aa",
	e: "ee",
	i: "ih",
	o: "oh",
	u: "ou",
	blink: "blink",
	joy: "happy",
	angry: "angry",
	sorrow: "sad",
	fun: "relaxed",
	lookup: "lookUp",
	lookdown: "lookDown",
	lookleft: "lookLeft",
	lookright: "lookRight",
	blink_l: "blinkLeft",
	blink_r: "blinkRight",
	neutral: "neutral"
};
var _VRMFirstPerson = class _VRMFirstPerson2 {
	/**
	* Create a new VRMFirstPerson object.
	*
	* @param humanoid A {@link VRMHumanoid}
	* @param meshAnnotations A {@link VRMFirstPersonMeshAnnotation}
	*/
	constructor(humanoid, meshAnnotations) {
		this._firstPersonOnlyLayer = _VRMFirstPerson2.DEFAULT_FIRSTPERSON_ONLY_LAYER;
		this._thirdPersonOnlyLayer = _VRMFirstPerson2.DEFAULT_THIRDPERSON_ONLY_LAYER;
		this._initializedLayers = false;
		this.humanoid = humanoid;
		this.meshAnnotations = meshAnnotations;
	}
	/**
	* Copy the given {@link VRMFirstPerson} into this one.
	* {@link humanoid} must be same as the source one.
	* @param source The {@link VRMFirstPerson} you want to copy
	* @returns this
	*/
	copy(source) {
		if (this.humanoid !== source.humanoid) throw new Error("VRMFirstPerson: humanoid must be same in order to copy");
		this.meshAnnotations = source.meshAnnotations.map((annotation) => ({
			meshes: annotation.meshes.concat(),
			type: annotation.type
		}));
		return this;
	}
	/**
	* Returns a clone of this {@link VRMFirstPerson}.
	* @returns Copied {@link VRMFirstPerson}
	*/
	clone() {
		return new _VRMFirstPerson2(this.humanoid, this.meshAnnotations).copy(this);
	}
	/**
	* A camera layer represents `FirstPersonOnly` layer.
	* Note that **you must call {@link setup} first before you use the layer feature** or it does not work properly.
	*
	* The value is {@link DEFAULT_FIRSTPERSON_ONLY_LAYER} by default but you can change the layer by specifying via {@link setup} if you prefer.
	*
	* @see https://vrm.dev/en/univrm/api/univrm_use_firstperson/
	* @see https://threejs.org/docs/#api/en/core/Layers
	*/
	get firstPersonOnlyLayer() {
		return this._firstPersonOnlyLayer;
	}
	/**
	* A camera layer represents `ThirdPersonOnly` layer.
	* Note that **you must call {@link setup} first before you use the layer feature** or it does not work properly.
	*
	* The value is {@link DEFAULT_THIRDPERSON_ONLY_LAYER} by default but you can change the layer by specifying via {@link setup} if you prefer.
	*
	* @see https://vrm.dev/en/univrm/api/univrm_use_firstperson/
	* @see https://threejs.org/docs/#api/en/core/Layers
	*/
	get thirdPersonOnlyLayer() {
		return this._thirdPersonOnlyLayer;
	}
	/**
	* In this method, it assigns layers for every meshes based on mesh annotations.
	* You must call this method first before you use the layer feature.
	*
	* This is an equivalent of [VRMFirstPerson.Setup](https://github.com/vrm-c/UniVRM/blob/73a5bd8fcddaa2a7a8735099a97e63c9db3e5ea0/Assets/VRM/Runtime/FirstPerson/VRMFirstPerson.cs#L295-L299) of the UniVRM.
	*
	* The `cameraLayer` parameter specifies which layer will be assigned for `FirstPersonOnly` / `ThirdPersonOnly`.
	* In UniVRM, we specified those by naming each desired layer as `FIRSTPERSON_ONLY_LAYER` / `THIRDPERSON_ONLY_LAYER`
	* but we are going to specify these layers at here since we are unable to name layers in Three.js.
	*
	* @param cameraLayer Specify which layer will be for `FirstPersonOnly` / `ThirdPersonOnly`.
	*/
	setup({ firstPersonOnlyLayer = _VRMFirstPerson2.DEFAULT_FIRSTPERSON_ONLY_LAYER, thirdPersonOnlyLayer = _VRMFirstPerson2.DEFAULT_THIRDPERSON_ONLY_LAYER } = {}) {
		if (this._initializedLayers) return;
		this._firstPersonOnlyLayer = firstPersonOnlyLayer;
		this._thirdPersonOnlyLayer = thirdPersonOnlyLayer;
		this.meshAnnotations.forEach((item) => {
			item.meshes.forEach((mesh) => {
				if (item.type === "firstPersonOnly") {
					mesh.layers.set(this._firstPersonOnlyLayer);
					mesh.traverse((child) => child.layers.set(this._firstPersonOnlyLayer));
				} else if (item.type === "thirdPersonOnly") {
					mesh.layers.set(this._thirdPersonOnlyLayer);
					mesh.traverse((child) => child.layers.set(this._thirdPersonOnlyLayer));
				} else if (item.type === "auto") this._createHeadlessModel(mesh);
			});
		});
		this._initializedLayers = true;
	}
	_excludeTriangles(triangles, bws, skinIndex, exclude) {
		let count = 0;
		if (bws != null && bws.length > 0) for (let i = 0; i < triangles.length; i += 3) {
			const a = triangles[i];
			const b = triangles[i + 1];
			const c = triangles[i + 2];
			const bw0 = bws[a];
			const skin0 = skinIndex[a];
			if (bw0[0] > 0 && exclude.includes(skin0[0])) continue;
			if (bw0[1] > 0 && exclude.includes(skin0[1])) continue;
			if (bw0[2] > 0 && exclude.includes(skin0[2])) continue;
			if (bw0[3] > 0 && exclude.includes(skin0[3])) continue;
			const bw1 = bws[b];
			const skin1 = skinIndex[b];
			if (bw1[0] > 0 && exclude.includes(skin1[0])) continue;
			if (bw1[1] > 0 && exclude.includes(skin1[1])) continue;
			if (bw1[2] > 0 && exclude.includes(skin1[2])) continue;
			if (bw1[3] > 0 && exclude.includes(skin1[3])) continue;
			const bw2 = bws[c];
			const skin2 = skinIndex[c];
			if (bw2[0] > 0 && exclude.includes(skin2[0])) continue;
			if (bw2[1] > 0 && exclude.includes(skin2[1])) continue;
			if (bw2[2] > 0 && exclude.includes(skin2[2])) continue;
			if (bw2[3] > 0 && exclude.includes(skin2[3])) continue;
			triangles[count++] = a;
			triangles[count++] = b;
			triangles[count++] = c;
		}
		return count;
	}
	_createErasedMesh(src, erasingBonesIndex) {
		const dst = new SkinnedMesh(src.geometry.clone(), src.material);
		dst.name = `${src.name}(erase)`;
		dst.frustumCulled = src.frustumCulled;
		dst.layers.set(this._firstPersonOnlyLayer);
		const geometry = dst.geometry;
		const skinIndexAttr = geometry.getAttribute("skinIndex");
		const skinIndexAttrArray = skinIndexAttr instanceof GLBufferAttribute ? [] : skinIndexAttr.array;
		const skinIndex = [];
		for (let i = 0; i < skinIndexAttrArray.length; i += 4) skinIndex.push([
			skinIndexAttrArray[i],
			skinIndexAttrArray[i + 1],
			skinIndexAttrArray[i + 2],
			skinIndexAttrArray[i + 3]
		]);
		const skinWeightAttr = geometry.getAttribute("skinWeight");
		const skinWeightAttrArray = skinWeightAttr instanceof GLBufferAttribute ? [] : skinWeightAttr.array;
		const skinWeight = [];
		for (let i = 0; i < skinWeightAttrArray.length; i += 4) skinWeight.push([
			skinWeightAttrArray[i],
			skinWeightAttrArray[i + 1],
			skinWeightAttrArray[i + 2],
			skinWeightAttrArray[i + 3]
		]);
		const index = geometry.getIndex();
		if (!index) throw new Error("The geometry doesn't have an index buffer");
		const oldTriangles = Array.from(index.array);
		const count = this._excludeTriangles(oldTriangles, skinWeight, skinIndex, erasingBonesIndex);
		const newTriangle = [];
		for (let i = 0; i < count; i++) newTriangle[i] = oldTriangles[i];
		geometry.setIndex(newTriangle);
		if (src.onBeforeRender) dst.onBeforeRender = src.onBeforeRender;
		dst.bind(new Skeleton(src.skeleton.bones, src.skeleton.boneInverses), new Matrix4());
		return dst;
	}
	_createHeadlessModelForSkinnedMesh(parent, mesh) {
		const eraseBoneIndexes = [];
		mesh.skeleton.bones.forEach((bone, index) => {
			if (this._isEraseTarget(bone)) eraseBoneIndexes.push(index);
		});
		if (!eraseBoneIndexes.length) {
			mesh.layers.enable(this._thirdPersonOnlyLayer);
			mesh.layers.enable(this._firstPersonOnlyLayer);
			return;
		}
		mesh.layers.set(this._thirdPersonOnlyLayer);
		const newMesh = this._createErasedMesh(mesh, eraseBoneIndexes);
		parent.add(newMesh);
	}
	_createHeadlessModel(node) {
		if (node.type === "Group") {
			node.layers.set(this._thirdPersonOnlyLayer);
			if (this._isEraseTarget(node)) node.traverse((child) => child.layers.set(this._thirdPersonOnlyLayer));
			else {
				const parent = new Group();
				parent.name = `_headless_${node.name}`;
				parent.layers.set(this._firstPersonOnlyLayer);
				node.parent.add(parent);
				node.children.filter((child) => child.type === "SkinnedMesh").forEach((child) => {
					const skinnedMesh = child;
					this._createHeadlessModelForSkinnedMesh(parent, skinnedMesh);
				});
			}
		} else if (node.type === "SkinnedMesh") {
			const skinnedMesh = node;
			this._createHeadlessModelForSkinnedMesh(node.parent, skinnedMesh);
		} else if (this._isEraseTarget(node)) {
			node.layers.set(this._thirdPersonOnlyLayer);
			node.traverse((child) => child.layers.set(this._thirdPersonOnlyLayer));
		}
	}
	_isEraseTarget(bone) {
		if (bone === this.humanoid.getRawBoneNode("head")) return true;
		else if (!bone.parent) return false;
		else return this._isEraseTarget(bone.parent);
	}
};
_VRMFirstPerson.DEFAULT_FIRSTPERSON_ONLY_LAYER = 9;
_VRMFirstPerson.DEFAULT_THIRDPERSON_ONLY_LAYER = 10;
new Vector3();
new Vector3();
new Quaternion();
var VRMHumanBoneParentMap = {
	hips: null,
	spine: "hips",
	chest: "spine",
	upperChest: "chest",
	neck: "upperChest",
	head: "neck",
	leftEye: "head",
	rightEye: "head",
	jaw: "head",
	leftUpperLeg: "hips",
	leftLowerLeg: "leftUpperLeg",
	leftFoot: "leftLowerLeg",
	leftToes: "leftFoot",
	rightUpperLeg: "hips",
	rightLowerLeg: "rightUpperLeg",
	rightFoot: "rightLowerLeg",
	rightToes: "rightFoot",
	leftShoulder: "upperChest",
	leftUpperArm: "leftShoulder",
	leftLowerArm: "leftUpperArm",
	leftHand: "leftLowerArm",
	rightShoulder: "upperChest",
	rightUpperArm: "rightShoulder",
	rightLowerArm: "rightUpperArm",
	rightHand: "rightLowerArm",
	leftThumbMetacarpal: "leftHand",
	leftThumbProximal: "leftThumbMetacarpal",
	leftThumbDistal: "leftThumbProximal",
	leftIndexProximal: "leftHand",
	leftIndexIntermediate: "leftIndexProximal",
	leftIndexDistal: "leftIndexIntermediate",
	leftMiddleProximal: "leftHand",
	leftMiddleIntermediate: "leftMiddleProximal",
	leftMiddleDistal: "leftMiddleIntermediate",
	leftRingProximal: "leftHand",
	leftRingIntermediate: "leftRingProximal",
	leftRingDistal: "leftRingIntermediate",
	leftLittleProximal: "leftHand",
	leftLittleIntermediate: "leftLittleProximal",
	leftLittleDistal: "leftLittleIntermediate",
	rightThumbMetacarpal: "rightHand",
	rightThumbProximal: "rightThumbMetacarpal",
	rightThumbDistal: "rightThumbProximal",
	rightIndexProximal: "rightHand",
	rightIndexIntermediate: "rightIndexProximal",
	rightIndexDistal: "rightIndexIntermediate",
	rightMiddleProximal: "rightHand",
	rightMiddleIntermediate: "rightMiddleProximal",
	rightMiddleDistal: "rightMiddleIntermediate",
	rightRingProximal: "rightHand",
	rightRingIntermediate: "rightRingProximal",
	rightRingDistal: "rightRingIntermediate",
	rightLittleProximal: "rightHand",
	rightLittleIntermediate: "rightLittleProximal",
	rightLittleDistal: "rightLittleIntermediate"
};
function quatInvertCompat(target) {
	if (target.invert) target.invert();
	else target.inverse();
	return target;
}
new Vector3();
new Quaternion();
new Vector3();
new Quaternion();
new Vector3();
new Quaternion();
new Quaternion();
new Vector3();
new Vector3();
var SQRT_2_OVER_2 = Math.sqrt(2) / 2;
new Quaternion(0, 0, -SQRT_2_OVER_2, SQRT_2_OVER_2);
new Vector3(0, 1, 0);
var _position = new Vector3();
var _scale = new Vector3();
function getWorldQuaternionLite(object, out) {
	object.matrixWorld.decompose(_position, out, _scale);
	return out;
}
function calcAzimuthAltitude(vector) {
	return [Math.atan2(-vector.z, vector.x), Math.atan2(vector.y, Math.sqrt(vector.x * vector.x + vector.z * vector.z))];
}
function sanitizeAngle(angle) {
	const roundTurn = Math.round(angle / 2 / Math.PI);
	return angle - 2 * Math.PI * roundTurn;
}
var VEC3_POSITIVE_Z = new Vector3(0, 0, 1);
var _v3A5 = new Vector3();
var _v3B3 = new Vector3();
var _v3C = new Vector3();
var _quatA5 = new Quaternion();
var _quatB2 = new Quaternion();
var _quatC = new Quaternion();
var _quatD = new Quaternion();
var _eulerA = new Euler();
var _VRMLookAt = class _VRMLookAt2 {
	/**
	* Create a new {@link VRMLookAt}.
	*
	* @param humanoid A {@link VRMHumanoid}
	* @param applier A {@link VRMLookAtApplier}
	*/
	constructor(humanoid, applier) {
		this.offsetFromHeadBone = new Vector3();
		this.autoUpdate = true;
		this.faceFront = new Vector3(0, 0, 1);
		this.humanoid = humanoid;
		this.applier = applier;
		this._yaw = 0;
		this._pitch = 0;
		this._needsUpdate = true;
		this._restHeadWorldQuaternion = this.getLookAtWorldQuaternion(new Quaternion());
	}
	/**
	* Its current angle around Y axis, in degree.
	*/
	get yaw() {
		return this._yaw;
	}
	/**
	* Its current angle around Y axis, in degree.
	*/
	set yaw(value) {
		this._yaw = value;
		this._needsUpdate = true;
	}
	/**
	* Its current angle around X axis, in degree.
	*/
	get pitch() {
		return this._pitch;
	}
	/**
	* Its current angle around X axis, in degree.
	*/
	set pitch(value) {
		this._pitch = value;
		this._needsUpdate = true;
	}
	/**
	* @deprecated Use {@link getEuler} instead.
	*/
	get euler() {
		console.warn("VRMLookAt: euler is deprecated. use getEuler() instead.");
		return this.getEuler(new Euler());
	}
	/**
	* Get its yaw-pitch angles as an `Euler`.
	* Does NOT consider {@link faceFront}; it returns `Euler(0, 0, 0; "YXZ")` by default regardless of the faceFront value.
	*
	* @param target The target euler
	*/
	getEuler(target) {
		return target.set(MathUtils.DEG2RAD * this._pitch, MathUtils.DEG2RAD * this._yaw, 0, "YXZ");
	}
	/**
	* Copy the given {@link VRMLookAt} into this one.
	* {@link humanoid} must be same as the source one.
	* {@link applier} will reference the same instance as the source one.
	* @param source The {@link VRMLookAt} you want to copy
	* @returns this
	*/
	copy(source) {
		if (this.humanoid !== source.humanoid) throw new Error("VRMLookAt: humanoid must be same in order to copy");
		this.offsetFromHeadBone.copy(source.offsetFromHeadBone);
		this.applier = source.applier;
		this.autoUpdate = source.autoUpdate;
		this.target = source.target;
		this.faceFront.copy(source.faceFront);
		return this;
	}
	/**
	* Returns a clone of this {@link VRMLookAt}.
	* Note that {@link humanoid} and {@link applier} will reference the same instance as this one.
	* @returns Copied {@link VRMLookAt}
	*/
	clone() {
		return new _VRMLookAt2(this.humanoid, this.applier).copy(this);
	}
	/**
	* Reset the lookAt direction (yaw and pitch) to the initial direction.
	*/
	reset() {
		this._yaw = 0;
		this._pitch = 0;
		this._needsUpdate = true;
	}
	/**
	* Get its lookAt position in world coordinate.
	*
	* @param target A target `THREE.Vector3`
	*/
	getLookAtWorldPosition(target) {
		const head = this.humanoid.getRawBoneNode("head");
		return target.copy(this.offsetFromHeadBone).applyMatrix4(head.matrixWorld);
	}
	/**
	* Get its lookAt rotation in world coordinate.
	* Does NOT consider {@link faceFront}.
	*
	* @param target A target `THREE.Quaternion`
	*/
	getLookAtWorldQuaternion(target) {
		return getWorldQuaternionLite(this.humanoid.getRawBoneNode("head"), target);
	}
	/**
	* Get a quaternion that rotates the +Z unit vector of the humanoid Head to the {@link faceFront} direction.
	*
	* @param target A target `THREE.Quaternion`
	*/
	getFaceFrontQuaternion(target) {
		if (this.faceFront.distanceToSquared(VEC3_POSITIVE_Z) < .01) return target.copy(this._restHeadWorldQuaternion).invert();
		const [faceFrontAzimuth, faceFrontAltitude] = calcAzimuthAltitude(this.faceFront);
		_eulerA.set(0, .5 * Math.PI + faceFrontAzimuth, faceFrontAltitude, "YZX");
		return target.setFromEuler(_eulerA).premultiply(_quatD.copy(this._restHeadWorldQuaternion).invert());
	}
	/**
	* Get its LookAt direction in world coordinate.
	*
	* @param target A target `THREE.Vector3`
	*/
	getLookAtWorldDirection(target) {
		this.getLookAtWorldQuaternion(_quatB2);
		this.getFaceFrontQuaternion(_quatC);
		return target.copy(VEC3_POSITIVE_Z).applyQuaternion(_quatB2).applyQuaternion(_quatC).applyEuler(this.getEuler(_eulerA));
	}
	/**
	* Set its lookAt target position.
	*
	* Note that its result will be instantly overwritten if {@link VRMLookAtHead.autoUpdate} is enabled.
	*
	* If you want to track an object continuously, you might want to use {@link target} instead.
	*
	* @param position A target position, in world space
	*/
	lookAt(position) {
		const headRotDiffInv = _quatA5.copy(this._restHeadWorldQuaternion).multiply(quatInvertCompat(this.getLookAtWorldQuaternion(_quatB2)));
		const headPos = this.getLookAtWorldPosition(_v3B3);
		const lookAtDir = _v3C.copy(position).sub(headPos).applyQuaternion(headRotDiffInv).normalize();
		const [azimuthFrom, altitudeFrom] = calcAzimuthAltitude(this.faceFront);
		const [azimuthTo, altitudeTo] = calcAzimuthAltitude(lookAtDir);
		const yaw = sanitizeAngle(azimuthTo - azimuthFrom);
		const pitch = sanitizeAngle(altitudeFrom - altitudeTo);
		this._yaw = MathUtils.RAD2DEG * yaw;
		this._pitch = MathUtils.RAD2DEG * pitch;
		this._needsUpdate = true;
	}
	/**
	* Update the VRMLookAtHead.
	* If {@link autoUpdate} is enabled, this will make it look at the {@link target}.
	*
	* @param delta deltaTime, it isn't used though. You can use the parameter if you want to use this in your own extended {@link VRMLookAt}.
	*/
	update(delta) {
		if (this.target != null && this.autoUpdate) this.lookAt(this.target.getWorldPosition(_v3A5));
		if (this._needsUpdate) {
			this._needsUpdate = false;
			this.applier.applyYawPitch(this._yaw, this._pitch);
		}
	}
};
_VRMLookAt.EULER_ORDER = "YXZ";
var VRMLookAt = _VRMLookAt;
var VEC3_POSITIVE_Z2 = new Vector3(0, 0, 1);
var _quatA6 = new Quaternion();
var _quatB3 = new Quaternion();
var _eulerA2 = new Euler(0, 0, 0, "YXZ");
var VRMLookAtBoneApplier = class {
	/**
	* Create a new {@link VRMLookAtBoneApplier}.
	*
	* @param humanoid A {@link VRMHumanoid}
	* @param rangeMapHorizontalInner A {@link VRMLookAtRangeMap} used for inner transverse direction
	* @param rangeMapHorizontalOuter A {@link VRMLookAtRangeMap} used for outer transverse direction
	* @param rangeMapVerticalDown A {@link VRMLookAtRangeMap} used for down direction
	* @param rangeMapVerticalUp A {@link VRMLookAtRangeMap} used for up direction
	*/
	constructor(humanoid, rangeMapHorizontalInner, rangeMapHorizontalOuter, rangeMapVerticalDown, rangeMapVerticalUp) {
		this.humanoid = humanoid;
		this.rangeMapHorizontalInner = rangeMapHorizontalInner;
		this.rangeMapHorizontalOuter = rangeMapHorizontalOuter;
		this.rangeMapVerticalDown = rangeMapVerticalDown;
		this.rangeMapVerticalUp = rangeMapVerticalUp;
		this.faceFront = new Vector3(0, 0, 1);
		this._restQuatLeftEye = new Quaternion();
		this._restQuatRightEye = new Quaternion();
		this._restLeftEyeParentWorldQuat = new Quaternion();
		this._restRightEyeParentWorldQuat = new Quaternion();
		const leftEye = this.humanoid.getRawBoneNode("leftEye");
		const rightEye = this.humanoid.getRawBoneNode("rightEye");
		if (leftEye) {
			this._restQuatLeftEye.copy(leftEye.quaternion);
			getWorldQuaternionLite(leftEye.parent, this._restLeftEyeParentWorldQuat);
		}
		if (rightEye) {
			this._restQuatRightEye.copy(rightEye.quaternion);
			getWorldQuaternionLite(rightEye.parent, this._restRightEyeParentWorldQuat);
		}
	}
	/**
	* Apply the input angle to its associated VRM model.
	*
	* @param yaw Rotation around Y axis, in degree
	* @param pitch Rotation around X axis, in degree
	*/
	applyYawPitch(yaw, pitch) {
		const leftEye = this.humanoid.getRawBoneNode("leftEye");
		const rightEye = this.humanoid.getRawBoneNode("rightEye");
		const leftEyeNormalized = this.humanoid.getNormalizedBoneNode("leftEye");
		const rightEyeNormalized = this.humanoid.getNormalizedBoneNode("rightEye");
		if (leftEye) {
			if (pitch < 0) _eulerA2.x = -MathUtils.DEG2RAD * this.rangeMapVerticalDown.map(-pitch);
			else _eulerA2.x = MathUtils.DEG2RAD * this.rangeMapVerticalUp.map(pitch);
			if (yaw < 0) _eulerA2.y = -MathUtils.DEG2RAD * this.rangeMapHorizontalInner.map(-yaw);
			else _eulerA2.y = MathUtils.DEG2RAD * this.rangeMapHorizontalOuter.map(yaw);
			_quatA6.setFromEuler(_eulerA2);
			this._getWorldFaceFrontQuat(_quatB3);
			leftEyeNormalized.quaternion.copy(_quatB3).multiply(_quatA6).multiply(_quatB3.invert());
			_quatA6.copy(this._restLeftEyeParentWorldQuat);
			leftEye.quaternion.copy(leftEyeNormalized.quaternion).multiply(_quatA6).premultiply(_quatA6.invert()).multiply(this._restQuatLeftEye);
		}
		if (rightEye) {
			if (pitch < 0) _eulerA2.x = -MathUtils.DEG2RAD * this.rangeMapVerticalDown.map(-pitch);
			else _eulerA2.x = MathUtils.DEG2RAD * this.rangeMapVerticalUp.map(pitch);
			if (yaw < 0) _eulerA2.y = -MathUtils.DEG2RAD * this.rangeMapHorizontalOuter.map(-yaw);
			else _eulerA2.y = MathUtils.DEG2RAD * this.rangeMapHorizontalInner.map(yaw);
			_quatA6.setFromEuler(_eulerA2);
			this._getWorldFaceFrontQuat(_quatB3);
			rightEyeNormalized.quaternion.copy(_quatB3).multiply(_quatA6).multiply(_quatB3.invert());
			_quatA6.copy(this._restRightEyeParentWorldQuat);
			rightEye.quaternion.copy(rightEyeNormalized.quaternion).multiply(_quatA6).premultiply(_quatA6.invert()).multiply(this._restQuatRightEye);
		}
	}
	/**
	* @deprecated Use {@link applyYawPitch} instead.
	*/
	lookAt(euler) {
		console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");
		const yaw = MathUtils.RAD2DEG * euler.y;
		const pitch = MathUtils.RAD2DEG * euler.x;
		this.applyYawPitch(yaw, pitch);
	}
	/**
	* Get a quaternion that rotates the world-space +Z unit vector to the {@link faceFront} direction.
	*
	* @param target A target `THREE.Quaternion`
	*/
	_getWorldFaceFrontQuat(target) {
		if (this.faceFront.distanceToSquared(VEC3_POSITIVE_Z2) < .01) return target.identity();
		const [faceFrontAzimuth, faceFrontAltitude] = calcAzimuthAltitude(this.faceFront);
		_eulerA2.set(0, .5 * Math.PI + faceFrontAzimuth, faceFrontAltitude, "YZX");
		return target.setFromEuler(_eulerA2);
	}
};
VRMLookAtBoneApplier.type = "bone";
var VRMLookAtExpressionApplier = class {
	/**
	* Create a new {@link VRMLookAtExpressionApplier}.
	*
	* @param expressions A {@link VRMExpressionManager}
	* @param rangeMapHorizontalInner A {@link VRMLookAtRangeMap} used for inner transverse direction
	* @param rangeMapHorizontalOuter A {@link VRMLookAtRangeMap} used for outer transverse direction
	* @param rangeMapVerticalDown A {@link VRMLookAtRangeMap} used for down direction
	* @param rangeMapVerticalUp A {@link VRMLookAtRangeMap} used for up direction
	*/
	constructor(expressions, rangeMapHorizontalInner, rangeMapHorizontalOuter, rangeMapVerticalDown, rangeMapVerticalUp) {
		this.expressions = expressions;
		this.rangeMapHorizontalInner = rangeMapHorizontalInner;
		this.rangeMapHorizontalOuter = rangeMapHorizontalOuter;
		this.rangeMapVerticalDown = rangeMapVerticalDown;
		this.rangeMapVerticalUp = rangeMapVerticalUp;
	}
	/**
	* Apply the input angle to its associated VRM model.
	*
	* @param yaw Rotation around Y axis, in degree
	* @param pitch Rotation around X axis, in degree
	*/
	applyYawPitch(yaw, pitch) {
		if (pitch < 0) {
			this.expressions.setValue("lookDown", 0);
			this.expressions.setValue("lookUp", this.rangeMapVerticalUp.map(-pitch));
		} else {
			this.expressions.setValue("lookUp", 0);
			this.expressions.setValue("lookDown", this.rangeMapVerticalDown.map(pitch));
		}
		if (yaw < 0) {
			this.expressions.setValue("lookLeft", 0);
			this.expressions.setValue("lookRight", this.rangeMapHorizontalOuter.map(-yaw));
		} else {
			this.expressions.setValue("lookRight", 0);
			this.expressions.setValue("lookLeft", this.rangeMapHorizontalOuter.map(yaw));
		}
	}
	/**
	* @deprecated Use {@link applyYawPitch} instead.
	*/
	lookAt(euler) {
		console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");
		const yaw = MathUtils.RAD2DEG * euler.y;
		const pitch = MathUtils.RAD2DEG * euler.x;
		this.applyYawPitch(yaw, pitch);
	}
};
VRMLookAtExpressionApplier.type = "expression";
var RAD2DEG$1 = 180 / Math.PI;
var _eulerA3 = /* @__PURE__ */ new Euler();
var VRMLookAtQuaternionProxy = class extends Object3D {
	constructor(lookAt) {
		super();
		this.vrmLookAt = lookAt;
		this.type = "VRMLookAtQuaternionProxy";
		const prevRotationOnChangeCallback = this.rotation._onChangeCallback;
		this.rotation._onChange(() => {
			prevRotationOnChangeCallback();
			this._applyToLookAt();
		});
		const prevQuaternionOnChangeCallback = this.quaternion._onChangeCallback;
		this.quaternion._onChange(() => {
			prevQuaternionOnChangeCallback();
			this._applyToLookAt();
		});
	}
	_applyToLookAt() {
		_eulerA3.setFromQuaternion(this.quaternion, VRMLookAt.EULER_ORDER);
		this.vrmLookAt.yaw = RAD2DEG$1 * _eulerA3.y;
		this.vrmLookAt.pitch = RAD2DEG$1 * _eulerA3.x;
	}
};
function createVRMAnimationHumanoidTracks(vrmAnimation, humanoid, metaVersion) {
	var _a, _b;
	const translation = /* @__PURE__ */ new Map();
	const rotation = /* @__PURE__ */ new Map();
	for (const [name, origTrack] of vrmAnimation.humanoidTracks.rotation.entries()) {
		const nodeName = (_a = humanoid.getNormalizedBoneNode(name)) == null ? void 0 : _a.name;
		if (nodeName != null) {
			const track = new QuaternionKeyframeTrack(`${nodeName}.quaternion`, origTrack.times, origTrack.values.map((v, i) => metaVersion === "0" && i % 2 === 0 ? -v : v));
			rotation.set(name, track);
		}
	}
	for (const [name, origTrack] of vrmAnimation.humanoidTracks.translation.entries()) {
		const nodeName = (_b = humanoid.getNormalizedBoneNode(name)) == null ? void 0 : _b.name;
		if (nodeName != null) {
			const animationY = vrmAnimation.restHipsPosition.y;
			const scale = humanoid.normalizedRestPose.hips.position[1] / animationY;
			const track = origTrack.clone();
			track.values = track.values.map((v, i) => (metaVersion === "0" && i % 3 !== 1 ? -v : v) * scale);
			track.name = `${nodeName}.position`;
			translation.set(name, track);
		}
	}
	return {
		translation,
		rotation
	};
}
function createVRMAnimationExpressionTracks(vrmAnimation, expressionManager) {
	const preset = /* @__PURE__ */ new Map();
	const custom = /* @__PURE__ */ new Map();
	for (const [name, origTrack] of vrmAnimation.expressionTracks.preset.entries()) {
		const trackName = expressionManager.getExpressionTrackName(name);
		if (trackName != null) {
			const track = origTrack.clone();
			track.name = trackName;
			preset.set(name, track);
		}
	}
	for (const [name, origTrack] of vrmAnimation.expressionTracks.custom.entries()) {
		const trackName = expressionManager.getExpressionTrackName(name);
		if (trackName != null) {
			const track = origTrack.clone();
			track.name = trackName;
			custom.set(name, track);
		}
	}
	return {
		preset,
		custom
	};
}
function createVRMAnimationLookAtTrack(vrmAnimation, trackName) {
	if (vrmAnimation.lookAtTrack == null) return null;
	const track = vrmAnimation.lookAtTrack.clone();
	track.name = trackName;
	return track;
}
function createVRMAnimationClip(vrmAnimation, vrm) {
	const tracks = [];
	const humanoidTracks = createVRMAnimationHumanoidTracks(vrmAnimation, vrm.humanoid, vrm.meta.metaVersion);
	tracks.push(...humanoidTracks.translation.values());
	tracks.push(...humanoidTracks.rotation.values());
	if (vrm.expressionManager != null) {
		const expressionTracks = createVRMAnimationExpressionTracks(vrmAnimation, vrm.expressionManager);
		tracks.push(...expressionTracks.preset.values());
		tracks.push(...expressionTracks.custom.values());
	}
	if (vrm.lookAt != null) {
		let proxy = vrm.scene.children.find((obj) => obj instanceof VRMLookAtQuaternionProxy);
		if (proxy == null) {
			console.warn("createVRMAnimationClip: VRMLookAtQuaternionProxy is not found. Creating a new one automatically. To suppress this warning, create a VRMLookAtQuaternionProxy manually");
			proxy = new VRMLookAtQuaternionProxy(vrm.lookAt);
			proxy.name = "VRMLookAtQuaternionProxy";
			vrm.scene.add(proxy);
		} else if (proxy.name === "") {
			console.warn("createVRMAnimationClip: VRMLookAtQuaternionProxy is found but its name is not set. Setting the name automatically. To suppress this warning, set the name manually");
			proxy.name = "VRMLookAtQuaternionProxy";
		}
		const track = createVRMAnimationLookAtTrack(vrmAnimation, `${proxy.name}.quaternion`);
		if (track != null) tracks.push(track);
	}
	return new AnimationClip("Clip", vrmAnimation.duration, tracks);
}
var VRMAnimation = class {
	constructor() {
		this.duration = 0;
		this.restHipsPosition = new Vector3();
		this.humanoidTracks = {
			translation: /* @__PURE__ */ new Map(),
			rotation: /* @__PURE__ */ new Map()
		};
		this.expressionTracks = {
			preset: /* @__PURE__ */ new Map(),
			custom: /* @__PURE__ */ new Map()
		};
		this.lookAtTrack = null;
	}
};
function arrayChunk(array, every) {
	const N = array.length;
	const ret = [];
	let current = [];
	let remaining = 0;
	for (let i = 0; i < N; i++) {
		const el = array[i];
		if (remaining <= 0) {
			remaining = every;
			current = [];
			ret.push(current);
		}
		current.push(el);
		remaining--;
	}
	return ret;
}
var MAT4_IDENTITY = /* @__PURE__ */ new Matrix4();
var _v3A6 = /* @__PURE__ */ new Vector3();
var _quatA7 = /* @__PURE__ */ new Quaternion();
var _quatB4 = /* @__PURE__ */ new Quaternion();
var _quatC2 = /* @__PURE__ */ new Quaternion();
var POSSIBLE_SPEC_VERSIONS2 = /* @__PURE__ */ new Set(["1.0", "1.0-draft"]);
var vrmExpressionPresetNameSet = /* @__PURE__ */ new Set(Object.values(VRMExpressionPresetName));
var VRMAnimationLoaderPlugin = class {
	constructor(parser) {
		this.parser = parser;
	}
	get name() {
		return "VRMC_vrm_animation";
	}
	afterRoot(gltf) {
		return __async(this, null, function* () {
			var _a, _b, _c;
			const defGltf = gltf.parser.json;
			const defExtensionsUsed = defGltf.extensionsUsed;
			if (defExtensionsUsed == null || defExtensionsUsed.indexOf(this.name) == -1) return;
			const defExtension = (_a = defGltf.extensions) == null ? void 0 : _a[this.name];
			if (defExtension == null) return;
			const specVersion = defExtension.specVersion;
			if (specVersion == null) console.warn("VRMAnimationLoaderPlugin: specVersion of the VRMA is not defined. Consider updating the animation file. Assuming the spec version is 1.0.");
			else {
				if (!POSSIBLE_SPEC_VERSIONS2.has(specVersion)) {
					console.warn(`VRMAnimationLoaderPlugin: Unknown VRMC_vrm_animation spec version: ${specVersion}`);
					return;
				}
				if (specVersion === "1.0-draft") console.warn("VRMAnimationLoaderPlugin: Using a draft spec version: 1.0-draft. Some behaviors may be different. Consider updating the animation file.");
			}
			const nodeMap = this._createNodeMap(defExtension);
			const worldMatrixMap = yield this._createBoneWorldMatrixMap(gltf, defExtension);
			const hipsNode = (_c = (_b = defExtension.humanoid) == null ? void 0 : _b.humanBones["hips"]) == null ? void 0 : _c.node;
			const hips = hipsNode != null ? yield gltf.parser.getDependency("node", hipsNode) : null;
			const restHipsPosition = new Vector3();
			hips?.getWorldPosition(restHipsPosition);
			if (restHipsPosition.y < .001) console.warn("VRMAnimationLoaderPlugin: The loaded VRM Animation might violate the VRM T-pose (The y component of the rest hips position is approximately zero or below.)");
			const animations = gltf.animations.map((clip, iAnimation) => {
				const defAnimation = defGltf.animations[iAnimation];
				const animation = this._parseAnimation(clip, defAnimation, nodeMap, worldMatrixMap);
				animation.restHipsPosition = restHipsPosition;
				return animation;
			});
			gltf.userData.vrmAnimations = animations;
		});
	}
	_createNodeMap(defExtension) {
		var _a, _b, _c, _d, _e;
		const humanoidIndexToName = /* @__PURE__ */ new Map();
		const expressionsIndexToName = /* @__PURE__ */ new Map();
		const humanBones = (_a = defExtension.humanoid) == null ? void 0 : _a.humanBones;
		if (humanBones) Object.entries(humanBones).forEach(([name, bone]) => {
			const node = bone == null ? void 0 : bone.node;
			if (node != null) humanoidIndexToName.set(node, name);
		});
		const preset = (_b = defExtension.expressions) == null ? void 0 : _b.preset;
		if (preset) Object.entries(preset).forEach(([name, expression]) => {
			const node = expression == null ? void 0 : expression.node;
			if (node != null) expressionsIndexToName.set(node, name);
		});
		const custom = (_c = defExtension.expressions) == null ? void 0 : _c.custom;
		if (custom) Object.entries(custom).forEach(([name, expression]) => {
			const { node } = expression;
			expressionsIndexToName.set(node, name);
		});
		return {
			humanoidIndexToName,
			expressionsIndexToName,
			lookAtIndex: (_e = (_d = defExtension.lookAt) == null ? void 0 : _d.node) != null ? _e : null
		};
	}
	_createBoneWorldMatrixMap(gltf, defExtension) {
		return __async(this, null, function* () {
			var _a, _b;
			gltf.scene.updateWorldMatrix(false, true);
			const threeNodes = yield gltf.parser.getDependencies("node");
			const worldMatrixMap = /* @__PURE__ */ new Map();
			if (defExtension.humanoid == null) return worldMatrixMap;
			for (const [boneName, humanBone] of Object.entries(defExtension.humanoid.humanBones)) {
				const node = humanBone == null ? void 0 : humanBone.node;
				if (node != null) {
					const threeNode = threeNodes[node];
					worldMatrixMap.set(boneName, threeNode.matrixWorld);
					if (boneName === "hips") worldMatrixMap.set("hipsParent", (_b = (_a = threeNode.parent) == null ? void 0 : _a.matrixWorld) != null ? _b : MAT4_IDENTITY);
				}
			}
			return worldMatrixMap;
		});
	}
	_parseAnimation(animationClip, defAnimation, nodeMap, worldMatrixMap) {
		const tracks = animationClip.tracks;
		const defChannels = defAnimation.channels;
		const result = new VRMAnimation();
		result.duration = animationClip.duration;
		defChannels.forEach((channel, iChannel) => {
			const { node, path } = channel.target;
			const origTrack = tracks[iChannel];
			if (node == null) return;
			const boneName = nodeMap.humanoidIndexToName.get(node);
			if (boneName != null) {
				let parentBoneName = VRMHumanBoneParentMap[boneName];
				while (parentBoneName != null && worldMatrixMap.get(parentBoneName) == null) parentBoneName = VRMHumanBoneParentMap[parentBoneName];
				if (parentBoneName == null) parentBoneName = "hipsParent";
				if (path === "translation") if (boneName !== "hips") console.warn(`The loading animation contains a translation track for ${boneName}, which is not permitted in the VRMC_vrm_animation spec. ignoring the track`);
				else {
					const hipsParentWorldMatrix = worldMatrixMap.get("hipsParent");
					const trackValues = arrayChunk(origTrack.values, 3).flatMap((v) => _v3A6.fromArray(v).applyMatrix4(hipsParentWorldMatrix).toArray());
					const track = origTrack.clone();
					track.values = new Float32Array(trackValues);
					result.humanoidTracks.translation.set(boneName, track);
				}
				else if (path === "rotation") {
					const worldMatrix = worldMatrixMap.get(boneName);
					const parentWorldMatrix = worldMatrixMap.get(parentBoneName);
					worldMatrix.decompose(_v3A6, _quatA7, _v3A6);
					_quatA7.invert();
					parentWorldMatrix.decompose(_v3A6, _quatB4, _v3A6);
					const trackValues = arrayChunk(origTrack.values, 4).flatMap((q) => _quatC2.fromArray(q).premultiply(_quatB4).multiply(_quatA7).toArray());
					const track = origTrack.clone();
					track.values = new Float32Array(trackValues);
					result.humanoidTracks.rotation.set(boneName, track);
				} else throw new Error(`Invalid path "${path}"`);
				return;
			}
			const expressionName = nodeMap.expressionsIndexToName.get(node);
			if (expressionName != null) {
				if (path === "translation") {
					const times = origTrack.times;
					const values = new Float32Array(origTrack.values.length / 3);
					for (let i = 0; i < values.length; i++) values[i] = origTrack.values[3 * i];
					const newTrack = new NumberKeyframeTrack(`${expressionName}.weight`, times, values);
					if (vrmExpressionPresetNameSet.has(expressionName)) result.expressionTracks.preset.set(expressionName, newTrack);
					else result.expressionTracks.custom.set(expressionName, newTrack);
				} else throw new Error(`Invalid path "${path}"`);
				return;
			}
			if (node === nodeMap.lookAtIndex) if (path === "rotation") result.lookAtTrack = origTrack;
			else throw new Error(`Invalid path "${path}"`);
		});
		return result;
	}
};
Math.PI / 180;
180 / Math.PI;
/**
* Returns a random float from `<low, high>` interval.
*
* @param {number} low - The lower value boundary.
* @param {number} high - The upper value boundary
* @return {number} A random float.
*/
function randFloat(low, high) {
	return low + Math.random() * (high - low);
}
//#endregion
//#region ../../node_modules/.pnpm/three@0.184.0/node_modules/three/examples/jsm/utils/BufferGeometryUtils.js
/**
* Returns a new indexed geometry based on `TrianglesDrawMode` draw mode.
* This mode corresponds to the `gl.TRIANGLES` primitive in WebGL.
*
* @param {BufferGeometry} geometry - The geometry to convert.
* @param {number} drawMode - The current draw mode.
* @return {BufferGeometry} The new geometry using `TrianglesDrawMode`.
*/
function toTrianglesDrawMode(geometry, drawMode) {
	if (drawMode === 0) {
		console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.");
		return geometry;
	}
	if (drawMode === 2 || drawMode === 1) {
		let index = geometry.getIndex();
		if (index === null) {
			const indices = [];
			const position = geometry.getAttribute("position");
			if (position !== void 0) {
				for (let i = 0; i < position.count; i++) indices.push(i);
				geometry.setIndex(indices);
				index = geometry.getIndex();
			} else {
				console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.");
				return geometry;
			}
		}
		const numberOfTriangles = index.count - 2;
		const newIndices = [];
		if (drawMode === 2) for (let i = 1; i <= numberOfTriangles; i++) {
			newIndices.push(index.getX(0));
			newIndices.push(index.getX(i));
			newIndices.push(index.getX(i + 1));
		}
		else for (let i = 0; i < numberOfTriangles; i++) if (i % 2 === 0) {
			newIndices.push(index.getX(i));
			newIndices.push(index.getX(i + 1));
			newIndices.push(index.getX(i + 2));
		} else {
			newIndices.push(index.getX(i + 2));
			newIndices.push(index.getX(i + 1));
			newIndices.push(index.getX(i));
		}
		if (newIndices.length / 3 !== numberOfTriangles) console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
		const newGeometry = geometry.clone();
		newGeometry.setIndex(newIndices);
		newGeometry.clearGroups();
		return newGeometry;
	} else {
		console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", drawMode);
		return geometry;
	}
}
//#endregion
//#region ../../node_modules/.pnpm/three@0.184.0/node_modules/three/examples/jsm/utils/SkeletonUtils.js
/**
* Clones the given 3D object and its descendants, ensuring that any `SkinnedMesh` instances are
* correctly associated with their bones. Bones are also cloned, and must be descendants of the
* object passed to this method. Other data, like geometries and materials, are reused by reference.
*
* @param {Object3D} source - The 3D object to clone.
* @return {Object3D} The cloned 3D object.
*/
function clone(source) {
	const sourceLookup = /* @__PURE__ */ new Map();
	const cloneLookup = /* @__PURE__ */ new Map();
	const clone = source.clone();
	parallelTraverse(source, clone, function(sourceNode, clonedNode) {
		sourceLookup.set(clonedNode, sourceNode);
		cloneLookup.set(sourceNode, clonedNode);
	});
	clone.traverse(function(node) {
		if (!node.isSkinnedMesh) return;
		const clonedMesh = node;
		const sourceMesh = sourceLookup.get(node);
		const sourceBones = sourceMesh.skeleton.bones;
		clonedMesh.skeleton = sourceMesh.skeleton.clone();
		clonedMesh.bindMatrix.copy(sourceMesh.bindMatrix);
		clonedMesh.skeleton.bones = sourceBones.map(function(bone) {
			return cloneLookup.get(bone);
		});
		clonedMesh.bind(clonedMesh.skeleton, clonedMesh.bindMatrix);
	});
	return clone;
}
function parallelTraverse(a, b, callback) {
	callback(a, b);
	for (let i = 0; i < a.children.length; i++) parallelTraverse(a.children[i], b.children[i], callback);
}
//#endregion
//#region ../../node_modules/.pnpm/three@0.184.0/node_modules/three/examples/jsm/loaders/GLTFLoader.js
/**
* A loader for the glTF 2.0 format.
*
* [glTF](https://www.khronos.org/gltf/) (GL Transmission Format) is an [open format specification]{@link https://github.com/KhronosGroup/glTF/tree/main/specification/2.0)
* for efficient delivery and loading of 3D content. Assets may be provided either in JSON (.gltf) or binary (.glb)
* format. External files store textures (.jpg, .png) and additional binary data (.bin). A glTF asset may deliver
* one or more scenes, including meshes, materials, textures, skins, skeletons, morph targets, animations, lights,
* and/or cameras.
*
* `GLTFLoader` uses {@link ImageBitmapLoader} whenever possible. Be advised that image bitmaps are not
* automatically GC-collected when they are no longer referenced, and they require special handling during
* the disposal process.
*
* `GLTFLoader` supports the following glTF 2.0 extensions:
* - KHR_draco_mesh_compression
* - KHR_lights_punctual
* - KHR_materials_anisotropy
* - KHR_materials_clearcoat
* - KHR_materials_dispersion
* - KHR_materials_emissive_strength
* - KHR_materials_ior
* - KHR_materials_specular
* - KHR_materials_transmission
* - KHR_materials_iridescence
* - KHR_materials_unlit
* - KHR_materials_volume
* - KHR_mesh_quantization
* - KHR_meshopt_compression
* - KHR_texture_basisu
* - KHR_texture_transform
* - EXT_materials_bump
* - EXT_meshopt_compression
* - EXT_mesh_gpu_instancing
* - EXT_texture_avif
* - EXT_texture_webp
*
* The following glTF 2.0 extension is supported by an external user plugin:
* - [KHR_materials_variants](https://github.com/takahirox/three-gltf-extensions)
* - [MSFT_texture_dds](https://github.com/takahirox/three-gltf-extensions)
* - [KHR_animation_pointer](https://github.com/needle-tools/three-animation-pointer)
* - [NEEDLE_progressive](https://github.com/needle-tools/gltf-progressive)
*
* ```js
* const loader = new GLTFLoader();
*
* // Optional: Provide a DRACOLoader instance to decode compressed mesh data
* const dracoLoader = new DRACOLoader();
* dracoLoader.setDecoderPath( '/examples/jsm/libs/draco/' );
* loader.setDRACOLoader( dracoLoader );
*
* const gltf = await loader.loadAsync( 'models/gltf/duck/duck.gltf' );
* scene.add( gltf.scene );
* ```
*
* @augments Loader
* @three_import import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
*/
var GLTFLoader = class extends Loader {
	/**
	* Constructs a new glTF loader.
	*
	* @param {LoadingManager} [manager] - The loading manager.
	*/
	constructor(manager) {
		super(manager);
		this.dracoLoader = null;
		this.ktx2Loader = null;
		this.meshoptDecoder = null;
		this.pluginCallbacks = [];
		this.register(function(parser) {
			return new GLTFMaterialsClearcoatExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFMaterialsDispersionExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFTextureBasisUExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFTextureWebPExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFTextureAVIFExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFMaterialsSheenExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFMaterialsTransmissionExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFMaterialsVolumeExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFMaterialsIorExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFMaterialsEmissiveStrengthExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFMaterialsSpecularExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFMaterialsIridescenceExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFMaterialsAnisotropyExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFMaterialsBumpExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFLightsExtension(parser);
		});
		this.register(function(parser) {
			return new GLTFMeshoptCompression(parser, EXTENSIONS.EXT_MESHOPT_COMPRESSION);
		});
		this.register(function(parser) {
			return new GLTFMeshoptCompression(parser, EXTENSIONS.KHR_MESHOPT_COMPRESSION);
		});
		this.register(function(parser) {
			return new GLTFMeshGpuInstancing(parser);
		});
	}
	/**
	* Starts loading from the given URL and passes the loaded glTF asset
	* to the `onLoad()` callback.
	*
	* @param {string} url - The path/URL of the file to be loaded. This can also be a data URI.
	* @param {function(GLTFLoader~LoadObject)} onLoad - Executed when the loading process has been finished.
	* @param {onProgressCallback} onProgress - Executed while the loading is in progress.
	* @param {onErrorCallback} onError - Executed when errors occur.
	*/
	load(url, onLoad, onProgress, onError) {
		const scope = this;
		let resourcePath;
		if (this.resourcePath !== "") resourcePath = this.resourcePath;
		else if (this.path !== "") {
			const relativeUrl = LoaderUtils.extractUrlBase(url);
			resourcePath = LoaderUtils.resolveURL(relativeUrl, this.path);
		} else resourcePath = LoaderUtils.extractUrlBase(url);
		this.manager.itemStart(url);
		const _onError = function(e) {
			if (onError) onError(e);
			else console.error(e);
			scope.manager.itemError(url);
			scope.manager.itemEnd(url);
		};
		const loader = new FileLoader(this.manager);
		loader.setPath(this.path);
		loader.setResponseType("arraybuffer");
		loader.setRequestHeader(this.requestHeader);
		loader.setWithCredentials(this.withCredentials);
		loader.load(url, function(data) {
			try {
				scope.parse(data, resourcePath, function(gltf) {
					onLoad(gltf);
					scope.manager.itemEnd(url);
				}, _onError);
			} catch (e) {
				_onError(e);
			}
		}, onProgress, _onError);
	}
	/**
	* Sets the given Draco loader to this loader. Required for decoding assets
	* compressed with the `KHR_draco_mesh_compression` extension.
	*
	* @param {DRACOLoader} dracoLoader - The Draco loader to set.
	* @return {GLTFLoader} A reference to this loader.
	*/
	setDRACOLoader(dracoLoader) {
		this.dracoLoader = dracoLoader;
		return this;
	}
	/**
	* Sets the given KTX2 loader to this loader. Required for loading KTX2
	* compressed textures.
	*
	* @param {KTX2Loader} ktx2Loader - The KTX2 loader to set.
	* @return {GLTFLoader} A reference to this loader.
	*/
	setKTX2Loader(ktx2Loader) {
		this.ktx2Loader = ktx2Loader;
		return this;
	}
	/**
	* Sets the given meshopt decoder. Required for decoding assets
	* compressed with the `EXT_meshopt_compression` extension.
	*
	* @param {Object} meshoptDecoder - The meshopt decoder to set.
	* @return {GLTFLoader} A reference to this loader.
	*/
	setMeshoptDecoder(meshoptDecoder) {
		this.meshoptDecoder = meshoptDecoder;
		return this;
	}
	/**
	* Registers a plugin callback. This API is internally used to implement the various
	* glTF extensions but can also used by third-party code to add additional logic
	* to the loader.
	*
	* @param {function(parser:GLTFParser)} callback - The callback function to register.
	* @return {GLTFLoader} A reference to this loader.
	*/
	register(callback) {
		if (this.pluginCallbacks.indexOf(callback) === -1) this.pluginCallbacks.push(callback);
		return this;
	}
	/**
	* Unregisters a plugin callback.
	*
	* @param {Function} callback - The callback function to unregister.
	* @return {GLTFLoader} A reference to this loader.
	*/
	unregister(callback) {
		if (this.pluginCallbacks.indexOf(callback) !== -1) this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(callback), 1);
		return this;
	}
	/**
	* Parses the given glTF data and returns the resulting group.
	*
	* @param {string|ArrayBuffer} data - The raw glTF data.
	* @param {string} path - The URL base path.
	* @param {function(GLTFLoader~LoadObject)} onLoad - Executed when the loading process has been finished.
	* @param {onErrorCallback} onError - Executed when errors occur.
	*/
	parse(data, path, onLoad, onError) {
		let json;
		const extensions = {};
		const plugins = {};
		const textDecoder = new TextDecoder();
		if (typeof data === "string") json = JSON.parse(data);
		else if (data instanceof ArrayBuffer) if (textDecoder.decode(new Uint8Array(data, 0, 4)) === BINARY_EXTENSION_HEADER_MAGIC) {
			try {
				extensions[EXTENSIONS.KHR_BINARY_GLTF] = new GLTFBinaryExtension(data);
			} catch (error) {
				if (onError) onError(error);
				return;
			}
			json = JSON.parse(extensions[EXTENSIONS.KHR_BINARY_GLTF].content);
		} else json = JSON.parse(textDecoder.decode(data));
		else json = data;
		if (json.asset === void 0 || json.asset.version[0] < 2) {
			if (onError) onError(/* @__PURE__ */ new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
			return;
		}
		const parser = new GLTFParser(json, {
			path: path || this.resourcePath || "",
			crossOrigin: this.crossOrigin,
			requestHeader: this.requestHeader,
			manager: this.manager,
			ktx2Loader: this.ktx2Loader,
			meshoptDecoder: this.meshoptDecoder
		});
		parser.fileLoader.setRequestHeader(this.requestHeader);
		for (let i = 0; i < this.pluginCallbacks.length; i++) {
			const plugin = this.pluginCallbacks[i](parser);
			if (!plugin.name) console.error("THREE.GLTFLoader: Invalid plugin found: missing name");
			plugins[plugin.name] = plugin;
			extensions[plugin.name] = true;
		}
		if (json.extensionsUsed) for (let i = 0; i < json.extensionsUsed.length; ++i) {
			const extensionName = json.extensionsUsed[i];
			const extensionsRequired = json.extensionsRequired || [];
			switch (extensionName) {
				case EXTENSIONS.KHR_MATERIALS_UNLIT:
					extensions[extensionName] = new GLTFMaterialsUnlitExtension();
					break;
				case EXTENSIONS.KHR_DRACO_MESH_COMPRESSION:
					extensions[extensionName] = new GLTFDracoMeshCompressionExtension(json, this.dracoLoader);
					break;
				case EXTENSIONS.KHR_TEXTURE_TRANSFORM:
					extensions[extensionName] = new GLTFTextureTransformExtension();
					break;
				case EXTENSIONS.KHR_MESH_QUANTIZATION:
					extensions[extensionName] = new GLTFMeshQuantizationExtension();
					break;
				default: if (extensionsRequired.indexOf(extensionName) >= 0 && plugins[extensionName] === void 0) console.warn("THREE.GLTFLoader: Unknown extension \"" + extensionName + "\".");
			}
		}
		parser.setExtensions(extensions);
		parser.setPlugins(plugins);
		parser.parse(onLoad, onError);
	}
	/**
	* Async version of {@link GLTFLoader#parse}.
	*
	* @async
	* @param {string|ArrayBuffer} data - The raw glTF data.
	* @param {string} path - The URL base path.
	* @return {Promise<GLTFLoader~LoadObject>} A Promise that resolves with the loaded glTF when the parsing has been finished.
	*/
	parseAsync(data, path) {
		const scope = this;
		return new Promise(function(resolve, reject) {
			scope.parse(data, path, resolve, reject);
		});
	}
};
function GLTFRegistry() {
	let objects = {};
	return {
		get: function(key) {
			return objects[key];
		},
		add: function(key, object) {
			objects[key] = object;
		},
		remove: function(key) {
			delete objects[key];
		},
		removeAll: function() {
			objects = {};
		}
	};
}
/********** EXTENSIONS ***********/
function getMaterialExtension(parser, materialIndex, extensionName) {
	const materialDef = parser.json.materials[materialIndex];
	if (materialDef.extensions && materialDef.extensions[extensionName]) return materialDef.extensions[extensionName];
	return null;
}
var EXTENSIONS = {
	KHR_BINARY_GLTF: "KHR_binary_glTF",
	KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
	KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
	KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
	KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
	KHR_MATERIALS_IOR: "KHR_materials_ior",
	KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
	KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
	KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
	KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
	KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
	KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
	KHR_MATERIALS_VOLUME: "KHR_materials_volume",
	KHR_TEXTURE_BASISU: "KHR_texture_basisu",
	KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
	KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
	KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
	EXT_MATERIALS_BUMP: "EXT_materials_bump",
	EXT_TEXTURE_WEBP: "EXT_texture_webp",
	EXT_TEXTURE_AVIF: "EXT_texture_avif",
	EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
	KHR_MESHOPT_COMPRESSION: "KHR_meshopt_compression",
	EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
};
/**
* Punctual Lights Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_lights_punctual
*
* @private
*/
var GLTFLightsExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_LIGHTS_PUNCTUAL;
		this.cache = {
			refs: {},
			uses: {}
		};
	}
	_markDefs() {
		const parser = this.parser;
		const nodeDefs = this.parser.json.nodes || [];
		for (let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex++) {
			const nodeDef = nodeDefs[nodeIndex];
			if (nodeDef.extensions && nodeDef.extensions[this.name] && nodeDef.extensions[this.name].light !== void 0) parser._addNodeRef(this.cache, nodeDef.extensions[this.name].light);
		}
	}
	_loadLight(lightIndex) {
		const parser = this.parser;
		const cacheKey = "light:" + lightIndex;
		let dependency = parser.cache.get(cacheKey);
		if (dependency) return dependency;
		const json = parser.json;
		const lightDef = ((json.extensions && json.extensions[this.name] || {}).lights || [])[lightIndex];
		let lightNode;
		const color = new Color(16777215);
		if (lightDef.color !== void 0) color.setRGB(lightDef.color[0], lightDef.color[1], lightDef.color[2], LinearSRGBColorSpace);
		const range = lightDef.range !== void 0 ? lightDef.range : 0;
		switch (lightDef.type) {
			case "directional":
				lightNode = new DirectionalLight(color);
				lightNode.target.position.set(0, 0, -1);
				lightNode.add(lightNode.target);
				break;
			case "point":
				lightNode = new PointLight(color);
				lightNode.distance = range;
				break;
			case "spot":
				lightNode = new SpotLight(color);
				lightNode.distance = range;
				lightDef.spot = lightDef.spot || {};
				lightDef.spot.innerConeAngle = lightDef.spot.innerConeAngle !== void 0 ? lightDef.spot.innerConeAngle : 0;
				lightDef.spot.outerConeAngle = lightDef.spot.outerConeAngle !== void 0 ? lightDef.spot.outerConeAngle : Math.PI / 4;
				lightNode.angle = lightDef.spot.outerConeAngle;
				lightNode.penumbra = 1 - lightDef.spot.innerConeAngle / lightDef.spot.outerConeAngle;
				lightNode.target.position.set(0, 0, -1);
				lightNode.add(lightNode.target);
				break;
			default: throw new Error("THREE.GLTFLoader: Unexpected light type: " + lightDef.type);
		}
		lightNode.position.set(0, 0, 0);
		assignExtrasToUserData(lightNode, lightDef);
		if (lightDef.intensity !== void 0) lightNode.intensity = lightDef.intensity;
		lightNode.name = parser.createUniqueName(lightDef.name || "light_" + lightIndex);
		dependency = Promise.resolve(lightNode);
		parser.cache.add(cacheKey, dependency);
		return dependency;
	}
	getDependency(type, index) {
		if (type !== "light") return;
		return this._loadLight(index);
	}
	createNodeAttachment(nodeIndex) {
		const self = this;
		const parser = this.parser;
		const nodeDef = parser.json.nodes[nodeIndex];
		const lightIndex = (nodeDef.extensions && nodeDef.extensions[this.name] || {}).light;
		if (lightIndex === void 0) return null;
		return this._loadLight(lightIndex).then(function(light) {
			return parser._getNodeRef(self.cache, lightIndex, light);
		});
	}
};
/**
* Unlit Materials Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_unlit
*
* @private
*/
var GLTFMaterialsUnlitExtension = class {
	constructor() {
		this.name = EXTENSIONS.KHR_MATERIALS_UNLIT;
	}
	getMaterialType() {
		return MeshBasicMaterial;
	}
	extendParams(materialParams, materialDef, parser) {
		const pending = [];
		materialParams.color = new Color(1, 1, 1);
		materialParams.opacity = 1;
		const metallicRoughness = materialDef.pbrMetallicRoughness;
		if (metallicRoughness) {
			if (Array.isArray(metallicRoughness.baseColorFactor)) {
				const array = metallicRoughness.baseColorFactor;
				materialParams.color.setRGB(array[0], array[1], array[2], LinearSRGBColorSpace);
				materialParams.opacity = array[3];
			}
			if (metallicRoughness.baseColorTexture !== void 0) pending.push(parser.assignTexture(materialParams, "map", metallicRoughness.baseColorTexture, SRGBColorSpace));
		}
		return Promise.all(pending);
	}
};
/**
* Materials Emissive Strength Extension
*
* Specification: https://github.com/KhronosGroup/glTF/blob/5768b3ce0ef32bc39cdf1bef10b948586635ead3/extensions/2.0/Khronos/KHR_materials_emissive_strength/README.md
*
* @private
*/
var GLTFMaterialsEmissiveStrengthExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_EMISSIVE_STRENGTH;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = getMaterialExtension(this.parser, materialIndex, this.name);
		if (extension === null) return Promise.resolve();
		if (extension.emissiveStrength !== void 0) materialParams.emissiveIntensity = extension.emissiveStrength;
		return Promise.resolve();
	}
};
/**
* Clearcoat Materials Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_clearcoat
*
* @private
*/
var GLTFMaterialsClearcoatExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_CLEARCOAT;
	}
	getMaterialType(materialIndex) {
		return getMaterialExtension(this.parser, materialIndex, this.name) !== null ? MeshPhysicalMaterial : null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = getMaterialExtension(this.parser, materialIndex, this.name);
		if (extension === null) return Promise.resolve();
		const pending = [];
		if (extension.clearcoatFactor !== void 0) materialParams.clearcoat = extension.clearcoatFactor;
		if (extension.clearcoatTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "clearcoatMap", extension.clearcoatTexture));
		if (extension.clearcoatRoughnessFactor !== void 0) materialParams.clearcoatRoughness = extension.clearcoatRoughnessFactor;
		if (extension.clearcoatRoughnessTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "clearcoatRoughnessMap", extension.clearcoatRoughnessTexture));
		if (extension.clearcoatNormalTexture !== void 0) {
			pending.push(this.parser.assignTexture(materialParams, "clearcoatNormalMap", extension.clearcoatNormalTexture));
			if (extension.clearcoatNormalTexture.scale !== void 0) {
				const scale = extension.clearcoatNormalTexture.scale;
				materialParams.clearcoatNormalScale = new Vector2(scale, scale);
			}
		}
		return Promise.all(pending);
	}
};
/**
* Materials dispersion Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_materials_dispersion
*
* @private
*/
var GLTFMaterialsDispersionExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_DISPERSION;
	}
	getMaterialType(materialIndex) {
		return getMaterialExtension(this.parser, materialIndex, this.name) !== null ? MeshPhysicalMaterial : null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = getMaterialExtension(this.parser, materialIndex, this.name);
		if (extension === null) return Promise.resolve();
		materialParams.dispersion = extension.dispersion !== void 0 ? extension.dispersion : 0;
		return Promise.resolve();
	}
};
/**
* Iridescence Materials Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_iridescence
*
* @private
*/
var GLTFMaterialsIridescenceExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_IRIDESCENCE;
	}
	getMaterialType(materialIndex) {
		return getMaterialExtension(this.parser, materialIndex, this.name) !== null ? MeshPhysicalMaterial : null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = getMaterialExtension(this.parser, materialIndex, this.name);
		if (extension === null) return Promise.resolve();
		const pending = [];
		if (extension.iridescenceFactor !== void 0) materialParams.iridescence = extension.iridescenceFactor;
		if (extension.iridescenceTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "iridescenceMap", extension.iridescenceTexture));
		if (extension.iridescenceIor !== void 0) materialParams.iridescenceIOR = extension.iridescenceIor;
		if (materialParams.iridescenceThicknessRange === void 0) materialParams.iridescenceThicknessRange = [100, 400];
		if (extension.iridescenceThicknessMinimum !== void 0) materialParams.iridescenceThicknessRange[0] = extension.iridescenceThicknessMinimum;
		if (extension.iridescenceThicknessMaximum !== void 0) materialParams.iridescenceThicknessRange[1] = extension.iridescenceThicknessMaximum;
		if (extension.iridescenceThicknessTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "iridescenceThicknessMap", extension.iridescenceThicknessTexture));
		return Promise.all(pending);
	}
};
/**
* Sheen Materials Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_materials_sheen
*
* @private
*/
var GLTFMaterialsSheenExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_SHEEN;
	}
	getMaterialType(materialIndex) {
		return getMaterialExtension(this.parser, materialIndex, this.name) !== null ? MeshPhysicalMaterial : null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = getMaterialExtension(this.parser, materialIndex, this.name);
		if (extension === null) return Promise.resolve();
		const pending = [];
		materialParams.sheenColor = new Color(0, 0, 0);
		materialParams.sheenRoughness = 0;
		materialParams.sheen = 1;
		if (extension.sheenColorFactor !== void 0) {
			const colorFactor = extension.sheenColorFactor;
			materialParams.sheenColor.setRGB(colorFactor[0], colorFactor[1], colorFactor[2], LinearSRGBColorSpace);
		}
		if (extension.sheenRoughnessFactor !== void 0) materialParams.sheenRoughness = extension.sheenRoughnessFactor;
		if (extension.sheenColorTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "sheenColorMap", extension.sheenColorTexture, SRGBColorSpace));
		if (extension.sheenRoughnessTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "sheenRoughnessMap", extension.sheenRoughnessTexture));
		return Promise.all(pending);
	}
};
/**
* Transmission Materials Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_transmission
* Draft: https://github.com/KhronosGroup/glTF/pull/1698
*
* @private
*/
var GLTFMaterialsTransmissionExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_TRANSMISSION;
	}
	getMaterialType(materialIndex) {
		return getMaterialExtension(this.parser, materialIndex, this.name) !== null ? MeshPhysicalMaterial : null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = getMaterialExtension(this.parser, materialIndex, this.name);
		if (extension === null) return Promise.resolve();
		const pending = [];
		if (extension.transmissionFactor !== void 0) materialParams.transmission = extension.transmissionFactor;
		if (extension.transmissionTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "transmissionMap", extension.transmissionTexture));
		return Promise.all(pending);
	}
};
/**
* Materials Volume Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_volume
*
* @private
*/
var GLTFMaterialsVolumeExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_VOLUME;
	}
	getMaterialType(materialIndex) {
		return getMaterialExtension(this.parser, materialIndex, this.name) !== null ? MeshPhysicalMaterial : null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = getMaterialExtension(this.parser, materialIndex, this.name);
		if (extension === null) return Promise.resolve();
		const pending = [];
		materialParams.thickness = extension.thicknessFactor !== void 0 ? extension.thicknessFactor : 0;
		if (extension.thicknessTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "thicknessMap", extension.thicknessTexture));
		materialParams.attenuationDistance = extension.attenuationDistance || Infinity;
		const colorArray = extension.attenuationColor || [
			1,
			1,
			1
		];
		materialParams.attenuationColor = new Color().setRGB(colorArray[0], colorArray[1], colorArray[2], LinearSRGBColorSpace);
		return Promise.all(pending);
	}
};
/**
* Materials ior Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_ior
*
* @private
*/
var GLTFMaterialsIorExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_IOR;
	}
	getMaterialType(materialIndex) {
		return getMaterialExtension(this.parser, materialIndex, this.name) !== null ? MeshPhysicalMaterial : null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = getMaterialExtension(this.parser, materialIndex, this.name);
		if (extension === null) return Promise.resolve();
		materialParams.ior = extension.ior !== void 0 ? extension.ior : 1.5;
		if (materialParams.ior === 0) materialParams.ior = 1e3;
		return Promise.resolve();
	}
};
/**
* Materials specular Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_specular
*
* @private
*/
var GLTFMaterialsSpecularExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_SPECULAR;
	}
	getMaterialType(materialIndex) {
		return getMaterialExtension(this.parser, materialIndex, this.name) !== null ? MeshPhysicalMaterial : null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = getMaterialExtension(this.parser, materialIndex, this.name);
		if (extension === null) return Promise.resolve();
		const pending = [];
		materialParams.specularIntensity = extension.specularFactor !== void 0 ? extension.specularFactor : 1;
		if (extension.specularTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "specularIntensityMap", extension.specularTexture));
		const colorArray = extension.specularColorFactor || [
			1,
			1,
			1
		];
		materialParams.specularColor = new Color().setRGB(colorArray[0], colorArray[1], colorArray[2], LinearSRGBColorSpace);
		if (extension.specularColorTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "specularColorMap", extension.specularColorTexture, SRGBColorSpace));
		return Promise.all(pending);
	}
};
/**
* Materials bump Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/EXT_materials_bump
*
* @private
*/
var GLTFMaterialsBumpExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.EXT_MATERIALS_BUMP;
	}
	getMaterialType(materialIndex) {
		return getMaterialExtension(this.parser, materialIndex, this.name) !== null ? MeshPhysicalMaterial : null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = getMaterialExtension(this.parser, materialIndex, this.name);
		if (extension === null) return Promise.resolve();
		const pending = [];
		materialParams.bumpScale = extension.bumpFactor !== void 0 ? extension.bumpFactor : 1;
		if (extension.bumpTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "bumpMap", extension.bumpTexture));
		return Promise.all(pending);
	}
};
/**
* Materials anisotropy Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_materials_anisotropy
*
* @private
*/
var GLTFMaterialsAnisotropyExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_MATERIALS_ANISOTROPY;
	}
	getMaterialType(materialIndex) {
		return getMaterialExtension(this.parser, materialIndex, this.name) !== null ? MeshPhysicalMaterial : null;
	}
	extendMaterialParams(materialIndex, materialParams) {
		const extension = getMaterialExtension(this.parser, materialIndex, this.name);
		if (extension === null) return Promise.resolve();
		const pending = [];
		if (extension.anisotropyStrength !== void 0) materialParams.anisotropy = extension.anisotropyStrength;
		if (extension.anisotropyRotation !== void 0) materialParams.anisotropyRotation = extension.anisotropyRotation;
		if (extension.anisotropyTexture !== void 0) pending.push(this.parser.assignTexture(materialParams, "anisotropyMap", extension.anisotropyTexture));
		return Promise.all(pending);
	}
};
/**
* BasisU Texture Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_texture_basisu
*
* @private
*/
var GLTFTextureBasisUExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.KHR_TEXTURE_BASISU;
	}
	loadTexture(textureIndex) {
		const parser = this.parser;
		const json = parser.json;
		const textureDef = json.textures[textureIndex];
		if (!textureDef.extensions || !textureDef.extensions[this.name]) return null;
		const extension = textureDef.extensions[this.name];
		const loader = parser.options.ktx2Loader;
		if (!loader) if (json.extensionsRequired && json.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
		else return null;
		return parser.loadTextureImage(textureIndex, extension.source, loader);
	}
};
/**
* WebP Texture Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_texture_webp
*
* @private
*/
var GLTFTextureWebPExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.EXT_TEXTURE_WEBP;
	}
	loadTexture(textureIndex) {
		const name = this.name;
		const parser = this.parser;
		const json = parser.json;
		const textureDef = json.textures[textureIndex];
		if (!textureDef.extensions || !textureDef.extensions[name]) return null;
		const extension = textureDef.extensions[name];
		const source = json.images[extension.source];
		let loader = parser.textureLoader;
		if (source.uri) {
			const handler = parser.options.manager.getHandler(source.uri);
			if (handler !== null) loader = handler;
		}
		return parser.loadTextureImage(textureIndex, extension.source, loader);
	}
};
/**
* AVIF Texture Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_texture_avif
*
* @private
*/
var GLTFTextureAVIFExtension = class {
	constructor(parser) {
		this.parser = parser;
		this.name = EXTENSIONS.EXT_TEXTURE_AVIF;
	}
	loadTexture(textureIndex) {
		const name = this.name;
		const parser = this.parser;
		const json = parser.json;
		const textureDef = json.textures[textureIndex];
		if (!textureDef.extensions || !textureDef.extensions[name]) return null;
		const extension = textureDef.extensions[name];
		const source = json.images[extension.source];
		let loader = parser.textureLoader;
		if (source.uri) {
			const handler = parser.options.manager.getHandler(source.uri);
			if (handler !== null) loader = handler;
		}
		return parser.loadTextureImage(textureIndex, extension.source, loader);
	}
};
/**
* meshopt BufferView Compression Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_meshopt_compression
*
* @private
*/
var GLTFMeshoptCompression = class {
	constructor(parser, name) {
		this.name = name;
		this.parser = parser;
	}
	loadBufferView(index) {
		const json = this.parser.json;
		const bufferView = json.bufferViews[index];
		if (bufferView.extensions && bufferView.extensions[this.name]) {
			const extensionDef = bufferView.extensions[this.name];
			const buffer = this.parser.getDependency("buffer", extensionDef.buffer);
			const decoder = this.parser.options.meshoptDecoder;
			if (!decoder || !decoder.supported) if (json.extensionsRequired && json.extensionsRequired.indexOf(this.name) >= 0) throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
			else return null;
			return buffer.then(function(res) {
				const byteOffset = extensionDef.byteOffset || 0;
				const byteLength = extensionDef.byteLength || 0;
				const count = extensionDef.count;
				const stride = extensionDef.byteStride;
				const source = new Uint8Array(res, byteOffset, byteLength);
				if (decoder.decodeGltfBufferAsync) return decoder.decodeGltfBufferAsync(count, stride, source, extensionDef.mode, extensionDef.filter).then(function(res) {
					return res.buffer;
				});
				else return decoder.ready.then(function() {
					const result = new ArrayBuffer(count * stride);
					decoder.decodeGltfBuffer(new Uint8Array(result), count, stride, source, extensionDef.mode, extensionDef.filter);
					return result;
				});
			});
		} else return null;
	}
};
/**
* GPU Instancing Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Vendor/EXT_mesh_gpu_instancing
*
* @private
*/
var GLTFMeshGpuInstancing = class {
	constructor(parser) {
		this.name = EXTENSIONS.EXT_MESH_GPU_INSTANCING;
		this.parser = parser;
	}
	createNodeMesh(nodeIndex) {
		const json = this.parser.json;
		const nodeDef = json.nodes[nodeIndex];
		if (!nodeDef.extensions || !nodeDef.extensions[this.name] || nodeDef.mesh === void 0) return null;
		const meshDef = json.meshes[nodeDef.mesh];
		for (const primitive of meshDef.primitives) if (primitive.mode !== WEBGL_CONSTANTS.TRIANGLES && primitive.mode !== WEBGL_CONSTANTS.TRIANGLE_STRIP && primitive.mode !== WEBGL_CONSTANTS.TRIANGLE_FAN && primitive.mode !== void 0) return null;
		const attributesDef = nodeDef.extensions[this.name].attributes;
		const pending = [];
		const attributes = {};
		for (const key in attributesDef) pending.push(this.parser.getDependency("accessor", attributesDef[key]).then((accessor) => {
			attributes[key] = accessor;
			return attributes[key];
		}));
		if (pending.length < 1) return null;
		pending.push(this.parser.createNodeMesh(nodeIndex));
		return Promise.all(pending).then((results) => {
			const nodeObject = results.pop();
			const meshes = nodeObject.isGroup ? nodeObject.children : [nodeObject];
			const count = results[0].count;
			const instancedMeshes = [];
			for (const mesh of meshes) {
				const m = new Matrix4();
				const p = new Vector3();
				const q = new Quaternion();
				const s = new Vector3(1, 1, 1);
				const instancedMesh = new InstancedMesh(mesh.geometry, mesh.material, count);
				for (let i = 0; i < count; i++) {
					if (attributes.TRANSLATION) p.fromBufferAttribute(attributes.TRANSLATION, i);
					if (attributes.ROTATION) q.fromBufferAttribute(attributes.ROTATION, i);
					if (attributes.SCALE) s.fromBufferAttribute(attributes.SCALE, i);
					instancedMesh.setMatrixAt(i, m.compose(p, q, s));
				}
				for (const attributeName in attributes) if (attributeName === "_COLOR_0") {
					const attr = attributes[attributeName];
					instancedMesh.instanceColor = new InstancedBufferAttribute(attr.array, attr.itemSize, attr.normalized);
				} else if (attributeName !== "TRANSLATION" && attributeName !== "ROTATION" && attributeName !== "SCALE") mesh.geometry.setAttribute(attributeName, attributes[attributeName]);
				Object3D.prototype.copy.call(instancedMesh, mesh);
				this.parser.assignFinalMaterial(instancedMesh);
				instancedMeshes.push(instancedMesh);
			}
			if (nodeObject.isGroup) {
				nodeObject.clear();
				nodeObject.add(...instancedMeshes);
				return nodeObject;
			}
			return instancedMeshes[0];
		});
	}
};
var BINARY_EXTENSION_HEADER_MAGIC = "glTF";
var BINARY_EXTENSION_HEADER_LENGTH = 12;
var BINARY_EXTENSION_CHUNK_TYPES = {
	JSON: 1313821514,
	BIN: 5130562
};
var GLTFBinaryExtension = class {
	constructor(data) {
		this.name = EXTENSIONS.KHR_BINARY_GLTF;
		this.content = null;
		this.body = null;
		const headerView = new DataView(data, 0, BINARY_EXTENSION_HEADER_LENGTH);
		const textDecoder = new TextDecoder();
		this.header = {
			magic: textDecoder.decode(new Uint8Array(data.slice(0, 4))),
			version: headerView.getUint32(4, true),
			length: headerView.getUint32(8, true)
		};
		if (this.header.magic !== BINARY_EXTENSION_HEADER_MAGIC) throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
		else if (this.header.version < 2) throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
		const chunkContentsLength = this.header.length - BINARY_EXTENSION_HEADER_LENGTH;
		const chunkView = new DataView(data, BINARY_EXTENSION_HEADER_LENGTH);
		let chunkIndex = 0;
		while (chunkIndex < chunkContentsLength) {
			const chunkLength = chunkView.getUint32(chunkIndex, true);
			chunkIndex += 4;
			const chunkType = chunkView.getUint32(chunkIndex, true);
			chunkIndex += 4;
			if (chunkType === BINARY_EXTENSION_CHUNK_TYPES.JSON) {
				const contentArray = new Uint8Array(data, BINARY_EXTENSION_HEADER_LENGTH + chunkIndex, chunkLength);
				this.content = textDecoder.decode(contentArray);
			} else if (chunkType === BINARY_EXTENSION_CHUNK_TYPES.BIN) {
				const byteOffset = BINARY_EXTENSION_HEADER_LENGTH + chunkIndex;
				this.body = data.slice(byteOffset, byteOffset + chunkLength);
			}
			chunkIndex += chunkLength;
		}
		if (this.content === null) throw new Error("THREE.GLTFLoader: JSON content not found.");
	}
};
/**
* DRACO Mesh Compression Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_draco_mesh_compression
*
* @private
*/
var GLTFDracoMeshCompressionExtension = class {
	constructor(json, dracoLoader) {
		if (!dracoLoader) throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
		this.name = EXTENSIONS.KHR_DRACO_MESH_COMPRESSION;
		this.json = json;
		this.dracoLoader = dracoLoader;
		this.dracoLoader.preload();
	}
	decodePrimitive(primitive, parser) {
		const json = this.json;
		const dracoLoader = this.dracoLoader;
		const bufferViewIndex = primitive.extensions[this.name].bufferView;
		const gltfAttributeMap = primitive.extensions[this.name].attributes;
		const threeAttributeMap = {};
		const attributeNormalizedMap = {};
		const attributeTypeMap = {};
		for (const attributeName in gltfAttributeMap) {
			const threeAttributeName = ATTRIBUTES[attributeName] || attributeName.toLowerCase();
			threeAttributeMap[threeAttributeName] = gltfAttributeMap[attributeName];
		}
		for (const attributeName in primitive.attributes) {
			const threeAttributeName = ATTRIBUTES[attributeName] || attributeName.toLowerCase();
			if (gltfAttributeMap[attributeName] !== void 0) {
				const accessorDef = json.accessors[primitive.attributes[attributeName]];
				attributeTypeMap[threeAttributeName] = WEBGL_COMPONENT_TYPES[accessorDef.componentType].name;
				attributeNormalizedMap[threeAttributeName] = accessorDef.normalized === true;
			}
		}
		return parser.getDependency("bufferView", bufferViewIndex).then(function(bufferView) {
			return new Promise(function(resolve, reject) {
				dracoLoader.decodeDracoFile(bufferView, function(geometry) {
					for (const attributeName in geometry.attributes) {
						const attribute = geometry.attributes[attributeName];
						const normalized = attributeNormalizedMap[attributeName];
						if (normalized !== void 0) attribute.normalized = normalized;
					}
					resolve(geometry);
				}, threeAttributeMap, attributeTypeMap, LinearSRGBColorSpace, reject);
			});
		});
	}
};
/**
* Texture Transform Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_texture_transform
*
* @private
*/
var GLTFTextureTransformExtension = class {
	constructor() {
		this.name = EXTENSIONS.KHR_TEXTURE_TRANSFORM;
	}
	extendTexture(texture, transform) {
		if ((transform.texCoord === void 0 || transform.texCoord === texture.channel) && transform.offset === void 0 && transform.rotation === void 0 && transform.scale === void 0) return texture;
		texture = texture.clone();
		if (transform.texCoord !== void 0) texture.channel = transform.texCoord;
		if (transform.offset !== void 0) texture.offset.fromArray(transform.offset);
		if (transform.rotation !== void 0) texture.rotation = transform.rotation;
		if (transform.scale !== void 0) texture.repeat.fromArray(transform.scale);
		texture.needsUpdate = true;
		return texture;
	}
};
/**
* Mesh Quantization Extension
*
* Specification: https://github.com/KhronosGroup/glTF/tree/master/extensions/2.0/Khronos/KHR_mesh_quantization
*
* @private
*/
var GLTFMeshQuantizationExtension = class {
	constructor() {
		this.name = EXTENSIONS.KHR_MESH_QUANTIZATION;
	}
};
/********** INTERPOLATION ********/
var GLTFCubicSplineInterpolant = class extends Interpolant {
	constructor(parameterPositions, sampleValues, sampleSize, resultBuffer) {
		super(parameterPositions, sampleValues, sampleSize, resultBuffer);
	}
	copySampleValue_(index) {
		const result = this.resultBuffer, values = this.sampleValues, valueSize = this.valueSize, offset = index * valueSize * 3 + valueSize;
		for (let i = 0; i !== valueSize; i++) result[i] = values[offset + i];
		return result;
	}
	interpolate_(i1, t0, t, t1) {
		const result = this.resultBuffer;
		const values = this.sampleValues;
		const stride = this.valueSize;
		const stride2 = stride * 2;
		const stride3 = stride * 3;
		const td = t1 - t0;
		const p = (t - t0) / td;
		const pp = p * p;
		const ppp = pp * p;
		const offset1 = i1 * stride3;
		const offset0 = offset1 - stride3;
		const s2 = -2 * ppp + 3 * pp;
		const s3 = ppp - pp;
		const s0 = 1 - s2;
		const s1 = s3 - pp + p;
		for (let i = 0; i !== stride; i++) {
			const p0 = values[offset0 + i + stride];
			const m0 = values[offset0 + i + stride2] * td;
			const p1 = values[offset1 + i + stride];
			const m1 = values[offset1 + i] * td;
			result[i] = s0 * p0 + s1 * m0 + s2 * p1 + s3 * m1;
		}
		return result;
	}
};
var _quaternion = new Quaternion();
var GLTFCubicSplineQuaternionInterpolant = class extends GLTFCubicSplineInterpolant {
	interpolate_(i1, t0, t, t1) {
		const result = super.interpolate_(i1, t0, t, t1);
		_quaternion.fromArray(result).normalize().toArray(result);
		return result;
	}
};
/********** INTERNALS ************/
var WEBGL_CONSTANTS = {
	FLOAT: 5126,
	FLOAT_MAT3: 35675,
	FLOAT_MAT4: 35676,
	FLOAT_VEC2: 35664,
	FLOAT_VEC3: 35665,
	FLOAT_VEC4: 35666,
	LINEAR: 9729,
	REPEAT: 10497,
	SAMPLER_2D: 35678,
	POINTS: 0,
	LINES: 1,
	LINE_LOOP: 2,
	LINE_STRIP: 3,
	TRIANGLES: 4,
	TRIANGLE_STRIP: 5,
	TRIANGLE_FAN: 6,
	UNSIGNED_BYTE: 5121,
	UNSIGNED_SHORT: 5123
};
var WEBGL_COMPONENT_TYPES = {
	5120: Int8Array,
	5121: Uint8Array,
	5122: Int16Array,
	5123: Uint16Array,
	5125: Uint32Array,
	5126: Float32Array
};
var WEBGL_FILTERS = {
	9728: NearestFilter,
	9729: LinearFilter,
	9984: NearestMipmapNearestFilter,
	9985: LinearMipmapNearestFilter,
	9986: NearestMipmapLinearFilter,
	9987: LinearMipmapLinearFilter
};
var WEBGL_WRAPPINGS = {
	33071: ClampToEdgeWrapping,
	33648: MirroredRepeatWrapping,
	10497: RepeatWrapping
};
var WEBGL_TYPE_SIZES = {
	"SCALAR": 1,
	"VEC2": 2,
	"VEC3": 3,
	"VEC4": 4,
	"MAT2": 4,
	"MAT3": 9,
	"MAT4": 16
};
var ATTRIBUTES = {
	POSITION: "position",
	NORMAL: "normal",
	TANGENT: "tangent",
	TEXCOORD_0: "uv",
	TEXCOORD_1: "uv1",
	TEXCOORD_2: "uv2",
	TEXCOORD_3: "uv3",
	COLOR_0: "color",
	WEIGHTS_0: "skinWeight",
	JOINTS_0: "skinIndex"
};
var PATH_PROPERTIES = {
	scale: "scale",
	translation: "position",
	rotation: "quaternion",
	weights: "morphTargetInfluences"
};
var INTERPOLATION = {
	CUBICSPLINE: void 0,
	LINEAR: InterpolateLinear,
	STEP: InterpolateDiscrete
};
var ALPHA_MODES = {
	OPAQUE: "OPAQUE",
	MASK: "MASK",
	BLEND: "BLEND"
};
/**
* Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#default-material
*
* @private
* @param {Object<string, Material>} cache
* @return {Material}
*/
function createDefaultMaterial(cache) {
	if (cache["DefaultMaterial"] === void 0) cache["DefaultMaterial"] = new MeshStandardMaterial({
		color: 16777215,
		emissive: 0,
		metalness: 1,
		roughness: 1,
		transparent: false,
		depthTest: true,
		side: 0
	});
	return cache["DefaultMaterial"];
}
function addUnknownExtensionsToUserData(knownExtensions, object, objectDef) {
	for (const name in objectDef.extensions) if (knownExtensions[name] === void 0) {
		object.userData.gltfExtensions = object.userData.gltfExtensions || {};
		object.userData.gltfExtensions[name] = objectDef.extensions[name];
	}
}
/**
*
* @private
* @param {Object3D|Material|BufferGeometry|Object|AnimationClip} object
* @param {GLTF.definition} gltfDef
*/
function assignExtrasToUserData(object, gltfDef) {
	if (gltfDef.extras !== void 0) if (typeof gltfDef.extras === "object") Object.assign(object.userData, gltfDef.extras);
	else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + gltfDef.extras);
}
/**
* Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#morph-targets
*
* @private
* @param {BufferGeometry} geometry
* @param {Array<GLTF.Target>} targets
* @param {GLTFParser} parser
* @return {Promise<BufferGeometry>}
*/
function addMorphTargets(geometry, targets, parser) {
	let hasMorphPosition = false;
	let hasMorphNormal = false;
	let hasMorphColor = false;
	for (let i = 0, il = targets.length; i < il; i++) {
		const target = targets[i];
		if (target.POSITION !== void 0) hasMorphPosition = true;
		if (target.NORMAL !== void 0) hasMorphNormal = true;
		if (target.COLOR_0 !== void 0) hasMorphColor = true;
		if (hasMorphPosition && hasMorphNormal && hasMorphColor) break;
	}
	if (!hasMorphPosition && !hasMorphNormal && !hasMorphColor) return Promise.resolve(geometry);
	const pendingPositionAccessors = [];
	const pendingNormalAccessors = [];
	const pendingColorAccessors = [];
	for (let i = 0, il = targets.length; i < il; i++) {
		const target = targets[i];
		if (hasMorphPosition) {
			const pendingAccessor = target.POSITION !== void 0 ? parser.getDependency("accessor", target.POSITION) : geometry.attributes.position;
			pendingPositionAccessors.push(pendingAccessor);
		}
		if (hasMorphNormal) {
			const pendingAccessor = target.NORMAL !== void 0 ? parser.getDependency("accessor", target.NORMAL) : geometry.attributes.normal;
			pendingNormalAccessors.push(pendingAccessor);
		}
		if (hasMorphColor) {
			const pendingAccessor = target.COLOR_0 !== void 0 ? parser.getDependency("accessor", target.COLOR_0) : geometry.attributes.color;
			pendingColorAccessors.push(pendingAccessor);
		}
	}
	return Promise.all([
		Promise.all(pendingPositionAccessors),
		Promise.all(pendingNormalAccessors),
		Promise.all(pendingColorAccessors)
	]).then(function(accessors) {
		const morphPositions = accessors[0];
		const morphNormals = accessors[1];
		const morphColors = accessors[2];
		if (hasMorphPosition) geometry.morphAttributes.position = morphPositions;
		if (hasMorphNormal) geometry.morphAttributes.normal = morphNormals;
		if (hasMorphColor) geometry.morphAttributes.color = morphColors;
		geometry.morphTargetsRelative = true;
		return geometry;
	});
}
/**
*
* @private
* @param {Mesh} mesh
* @param {GLTF.Mesh} meshDef
*/
function updateMorphTargets(mesh, meshDef) {
	mesh.updateMorphTargets();
	if (meshDef.weights !== void 0) for (let i = 0, il = meshDef.weights.length; i < il; i++) mesh.morphTargetInfluences[i] = meshDef.weights[i];
	if (meshDef.extras && Array.isArray(meshDef.extras.targetNames)) {
		const targetNames = meshDef.extras.targetNames;
		if (mesh.morphTargetInfluences.length === targetNames.length) {
			mesh.morphTargetDictionary = {};
			for (let i = 0, il = targetNames.length; i < il; i++) mesh.morphTargetDictionary[targetNames[i]] = i;
		} else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.");
	}
}
function createPrimitiveKey(primitiveDef) {
	let geometryKey;
	const dracoExtension = primitiveDef.extensions && primitiveDef.extensions[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION];
	if (dracoExtension) geometryKey = "draco:" + dracoExtension.bufferView + ":" + dracoExtension.indices + ":" + createAttributesKey(dracoExtension.attributes);
	else geometryKey = primitiveDef.indices + ":" + createAttributesKey(primitiveDef.attributes) + ":" + primitiveDef.mode;
	if (primitiveDef.targets !== void 0) for (let i = 0, il = primitiveDef.targets.length; i < il; i++) geometryKey += ":" + createAttributesKey(primitiveDef.targets[i]);
	return geometryKey;
}
function createAttributesKey(attributes) {
	let attributesKey = "";
	const keys = Object.keys(attributes).sort();
	for (let i = 0, il = keys.length; i < il; i++) attributesKey += keys[i] + ":" + attributes[keys[i]] + ";";
	return attributesKey;
}
function getNormalizedComponentScale(constructor) {
	switch (constructor) {
		case Int8Array: return 1 / 127;
		case Uint8Array: return 1 / 255;
		case Int16Array: return 1 / 32767;
		case Uint16Array: return 1 / 65535;
		default: throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.");
	}
}
function getImageURIMimeType(uri) {
	if (uri.search(/\.jpe?g($|\?)/i) > 0 || uri.search(/^data\:image\/jpeg/) === 0) return "image/jpeg";
	if (uri.search(/\.webp($|\?)/i) > 0 || uri.search(/^data\:image\/webp/) === 0) return "image/webp";
	if (uri.search(/\.ktx2($|\?)/i) > 0 || uri.search(/^data\:image\/ktx2/) === 0) return "image/ktx2";
	return "image/png";
}
var _identityMatrix = new Matrix4();
var GLTFParser = class {
	constructor(json = {}, options = {}) {
		this.json = json;
		this.extensions = {};
		this.plugins = {};
		this.options = options;
		this.cache = new GLTFRegistry();
		this.associations = /* @__PURE__ */ new Map();
		this.primitiveCache = {};
		this.nodeCache = {};
		this.meshCache = {
			refs: {},
			uses: {}
		};
		this.cameraCache = {
			refs: {},
			uses: {}
		};
		this.lightCache = {
			refs: {},
			uses: {}
		};
		this.sourceCache = {};
		this.textureCache = {};
		this.nodeNamesUsed = {};
		let isSafari = false;
		let safariVersion = -1;
		let isFirefox = false;
		let firefoxVersion = -1;
		if (typeof navigator !== "undefined" && typeof navigator.userAgent !== "undefined") {
			const userAgent = navigator.userAgent;
			isSafari = /^((?!chrome|android).)*safari/i.test(userAgent) === true;
			const safariMatch = userAgent.match(/Version\/(\d+)/);
			safariVersion = isSafari && safariMatch ? parseInt(safariMatch[1], 10) : -1;
			isFirefox = userAgent.indexOf("Firefox") > -1;
			firefoxVersion = isFirefox ? userAgent.match(/Firefox\/([0-9]+)\./)[1] : -1;
		}
		if (typeof createImageBitmap === "undefined" || isSafari && safariVersion < 17 || isFirefox && firefoxVersion < 98) this.textureLoader = new TextureLoader(this.options.manager);
		else this.textureLoader = new ImageBitmapLoader(this.options.manager);
		this.textureLoader.setCrossOrigin(this.options.crossOrigin);
		this.textureLoader.setRequestHeader(this.options.requestHeader);
		this.fileLoader = new FileLoader(this.options.manager);
		this.fileLoader.setResponseType("arraybuffer");
		if (this.options.crossOrigin === "use-credentials") this.fileLoader.setWithCredentials(true);
	}
	setExtensions(extensions) {
		this.extensions = extensions;
	}
	setPlugins(plugins) {
		this.plugins = plugins;
	}
	parse(onLoad, onError) {
		const parser = this;
		const json = this.json;
		const extensions = this.extensions;
		this.cache.removeAll();
		this.nodeCache = {};
		this._invokeAll(function(ext) {
			return ext._markDefs && ext._markDefs();
		});
		Promise.all(this._invokeAll(function(ext) {
			return ext.beforeRoot && ext.beforeRoot();
		})).then(function() {
			return Promise.all([
				parser.getDependencies("scene"),
				parser.getDependencies("animation"),
				parser.getDependencies("camera")
			]);
		}).then(function(dependencies) {
			const result = {
				scene: dependencies[0][json.scene || 0],
				scenes: dependencies[0],
				animations: dependencies[1],
				cameras: dependencies[2],
				asset: json.asset,
				parser,
				userData: {}
			};
			addUnknownExtensionsToUserData(extensions, result, json);
			assignExtrasToUserData(result, json);
			return Promise.all(parser._invokeAll(function(ext) {
				return ext.afterRoot && ext.afterRoot(result);
			})).then(function() {
				for (const scene of result.scenes) scene.updateMatrixWorld();
				onLoad(result);
			});
		}).catch(onError);
	}
	/**
	* Marks the special nodes/meshes in json for efficient parse.
	*
	* @private
	*/
	_markDefs() {
		const nodeDefs = this.json.nodes || [];
		const skinDefs = this.json.skins || [];
		const meshDefs = this.json.meshes || [];
		for (let skinIndex = 0, skinLength = skinDefs.length; skinIndex < skinLength; skinIndex++) {
			const joints = skinDefs[skinIndex].joints;
			for (let i = 0, il = joints.length; i < il; i++) nodeDefs[joints[i]].isBone = true;
		}
		for (let nodeIndex = 0, nodeLength = nodeDefs.length; nodeIndex < nodeLength; nodeIndex++) {
			const nodeDef = nodeDefs[nodeIndex];
			if (nodeDef.mesh !== void 0) {
				this._addNodeRef(this.meshCache, nodeDef.mesh);
				if (nodeDef.skin !== void 0) meshDefs[nodeDef.mesh].isSkinnedMesh = true;
			}
			if (nodeDef.camera !== void 0) this._addNodeRef(this.cameraCache, nodeDef.camera);
		}
	}
	/**
	* Counts references to shared node / Object3D resources. These resources
	* can be reused, or "instantiated", at multiple nodes in the scene
	* hierarchy. Mesh, Camera, and Light instances are instantiated and must
	* be marked. Non-scenegraph resources (like Materials, Geometries, and
	* Textures) can be reused directly and are not marked here.
	*
	* Example: CesiumMilkTruck sample model reuses "Wheel" meshes.
	*
	* @private
	* @param {Object} cache
	* @param {Object3D} index
	*/
	_addNodeRef(cache, index) {
		if (index === void 0) return;
		if (cache.refs[index] === void 0) cache.refs[index] = cache.uses[index] = 0;
		cache.refs[index]++;
	}
	/**
	* Returns a reference to a shared resource, cloning it if necessary.
	*
	* @private
	* @param {Object} cache
	* @param {number} index
	* @param {Object} object
	* @return {Object}
	*/
	_getNodeRef(cache, index, object) {
		if (cache.refs[index] <= 1) return object;
		const ref = object.clone();
		const updateMappings = (original, clone) => {
			const mappings = this.associations.get(original);
			if (mappings != null) this.associations.set(clone, mappings);
			for (const [i, child] of original.children.entries()) updateMappings(child, clone.children[i]);
		};
		updateMappings(object, ref);
		ref.name += "_instance_" + cache.uses[index]++;
		return ref;
	}
	_invokeOne(func) {
		const extensions = Object.values(this.plugins);
		extensions.push(this);
		for (let i = 0; i < extensions.length; i++) {
			const result = func(extensions[i]);
			if (result) return result;
		}
		return null;
	}
	_invokeAll(func) {
		const extensions = Object.values(this.plugins);
		extensions.unshift(this);
		const pending = [];
		for (let i = 0; i < extensions.length; i++) {
			const result = func(extensions[i]);
			if (result) pending.push(result);
		}
		return pending;
	}
	/**
	* Requests the specified dependency asynchronously, with caching.
	*
	* @private
	* @param {string} type
	* @param {number} index
	* @return {Promise<Object3D|Material|Texture|AnimationClip|ArrayBuffer|Object>}
	*/
	getDependency(type, index) {
		const cacheKey = type + ":" + index;
		let dependency = this.cache.get(cacheKey);
		if (!dependency) {
			switch (type) {
				case "scene":
					dependency = this.loadScene(index);
					break;
				case "node":
					dependency = this._invokeOne(function(ext) {
						return ext.loadNode && ext.loadNode(index);
					});
					break;
				case "mesh":
					dependency = this._invokeOne(function(ext) {
						return ext.loadMesh && ext.loadMesh(index);
					});
					break;
				case "accessor":
					dependency = this.loadAccessor(index);
					break;
				case "bufferView":
					dependency = this._invokeOne(function(ext) {
						return ext.loadBufferView && ext.loadBufferView(index);
					});
					break;
				case "buffer":
					dependency = this.loadBuffer(index);
					break;
				case "material":
					dependency = this._invokeOne(function(ext) {
						return ext.loadMaterial && ext.loadMaterial(index);
					});
					break;
				case "texture":
					dependency = this._invokeOne(function(ext) {
						return ext.loadTexture && ext.loadTexture(index);
					});
					break;
				case "skin":
					dependency = this.loadSkin(index);
					break;
				case "animation":
					dependency = this._invokeOne(function(ext) {
						return ext.loadAnimation && ext.loadAnimation(index);
					});
					break;
				case "camera":
					dependency = this.loadCamera(index);
					break;
				default:
					dependency = this._invokeOne(function(ext) {
						return ext != this && ext.getDependency && ext.getDependency(type, index);
					});
					if (!dependency) throw new Error("Unknown type: " + type);
					break;
			}
			this.cache.add(cacheKey, dependency);
		}
		return dependency;
	}
	/**
	* Requests all dependencies of the specified type asynchronously, with caching.
	*
	* @private
	* @param {string} type
	* @return {Promise<Array<Object>>}
	*/
	getDependencies(type) {
		let dependencies = this.cache.get(type);
		if (!dependencies) {
			const parser = this;
			const defs = this.json[type + (type === "mesh" ? "es" : "s")] || [];
			dependencies = Promise.all(defs.map(function(def, index) {
				return parser.getDependency(type, index);
			}));
			this.cache.add(type, dependencies);
		}
		return dependencies;
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
	*
	* @private
	* @param {number} bufferIndex
	* @return {Promise<ArrayBuffer>}
	*/
	loadBuffer(bufferIndex) {
		const bufferDef = this.json.buffers[bufferIndex];
		const loader = this.fileLoader;
		if (bufferDef.type && bufferDef.type !== "arraybuffer") throw new Error("THREE.GLTFLoader: " + bufferDef.type + " buffer type is not supported.");
		if (bufferDef.uri === void 0 && bufferIndex === 0) return Promise.resolve(this.extensions[EXTENSIONS.KHR_BINARY_GLTF].body);
		const options = this.options;
		return new Promise(function(resolve, reject) {
			loader.load(LoaderUtils.resolveURL(bufferDef.uri, options.path), resolve, void 0, function() {
				reject(/* @__PURE__ */ new Error("THREE.GLTFLoader: Failed to load buffer \"" + bufferDef.uri + "\"."));
			});
		});
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#buffers-and-buffer-views
	*
	* @private
	* @param {number} bufferViewIndex
	* @return {Promise<ArrayBuffer>}
	*/
	loadBufferView(bufferViewIndex) {
		const bufferViewDef = this.json.bufferViews[bufferViewIndex];
		return this.getDependency("buffer", bufferViewDef.buffer).then(function(buffer) {
			const byteLength = bufferViewDef.byteLength || 0;
			const byteOffset = bufferViewDef.byteOffset || 0;
			return buffer.slice(byteOffset, byteOffset + byteLength);
		});
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#accessors
	*
	* @private
	* @param {number} accessorIndex
	* @return {Promise<BufferAttribute|InterleavedBufferAttribute>}
	*/
	loadAccessor(accessorIndex) {
		const parser = this;
		const json = this.json;
		const accessorDef = this.json.accessors[accessorIndex];
		if (accessorDef.bufferView === void 0 && accessorDef.sparse === void 0) {
			const itemSize = WEBGL_TYPE_SIZES[accessorDef.type];
			const TypedArray = WEBGL_COMPONENT_TYPES[accessorDef.componentType];
			const normalized = accessorDef.normalized === true;
			const array = new TypedArray(accessorDef.count * itemSize);
			return Promise.resolve(new BufferAttribute(array, itemSize, normalized));
		}
		const pendingBufferViews = [];
		if (accessorDef.bufferView !== void 0) pendingBufferViews.push(this.getDependency("bufferView", accessorDef.bufferView));
		else pendingBufferViews.push(null);
		if (accessorDef.sparse !== void 0) {
			pendingBufferViews.push(this.getDependency("bufferView", accessorDef.sparse.indices.bufferView));
			pendingBufferViews.push(this.getDependency("bufferView", accessorDef.sparse.values.bufferView));
		}
		return Promise.all(pendingBufferViews).then(function(bufferViews) {
			const bufferView = bufferViews[0];
			const itemSize = WEBGL_TYPE_SIZES[accessorDef.type];
			const TypedArray = WEBGL_COMPONENT_TYPES[accessorDef.componentType];
			const elementBytes = TypedArray.BYTES_PER_ELEMENT;
			const itemBytes = elementBytes * itemSize;
			const byteOffset = accessorDef.byteOffset || 0;
			const byteStride = accessorDef.bufferView !== void 0 ? json.bufferViews[accessorDef.bufferView].byteStride : void 0;
			const normalized = accessorDef.normalized === true;
			let array, bufferAttribute;
			if (byteStride && byteStride !== itemBytes) {
				const ibSlice = Math.floor(byteOffset / byteStride);
				const ibCacheKey = "InterleavedBuffer:" + accessorDef.bufferView + ":" + accessorDef.componentType + ":" + ibSlice + ":" + accessorDef.count;
				let ib = parser.cache.get(ibCacheKey);
				if (!ib) {
					array = new TypedArray(bufferView, ibSlice * byteStride, accessorDef.count * byteStride / elementBytes);
					ib = new InterleavedBuffer(array, byteStride / elementBytes);
					parser.cache.add(ibCacheKey, ib);
				}
				bufferAttribute = new InterleavedBufferAttribute(ib, itemSize, byteOffset % byteStride / elementBytes, normalized);
			} else {
				if (bufferView === null) array = new TypedArray(accessorDef.count * itemSize);
				else array = new TypedArray(bufferView, byteOffset, accessorDef.count * itemSize);
				bufferAttribute = new BufferAttribute(array, itemSize, normalized);
			}
			if (accessorDef.sparse !== void 0) {
				const itemSizeIndices = WEBGL_TYPE_SIZES.SCALAR;
				const TypedArrayIndices = WEBGL_COMPONENT_TYPES[accessorDef.sparse.indices.componentType];
				const byteOffsetIndices = accessorDef.sparse.indices.byteOffset || 0;
				const byteOffsetValues = accessorDef.sparse.values.byteOffset || 0;
				const sparseIndices = new TypedArrayIndices(bufferViews[1], byteOffsetIndices, accessorDef.sparse.count * itemSizeIndices);
				const sparseValues = new TypedArray(bufferViews[2], byteOffsetValues, accessorDef.sparse.count * itemSize);
				if (bufferView !== null) bufferAttribute = new BufferAttribute(bufferAttribute.array.slice(), bufferAttribute.itemSize, bufferAttribute.normalized);
				bufferAttribute.normalized = false;
				for (let i = 0, il = sparseIndices.length; i < il; i++) {
					const index = sparseIndices[i];
					bufferAttribute.setX(index, sparseValues[i * itemSize]);
					if (itemSize >= 2) bufferAttribute.setY(index, sparseValues[i * itemSize + 1]);
					if (itemSize >= 3) bufferAttribute.setZ(index, sparseValues[i * itemSize + 2]);
					if (itemSize >= 4) bufferAttribute.setW(index, sparseValues[i * itemSize + 3]);
					if (itemSize >= 5) throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.");
				}
				bufferAttribute.normalized = normalized;
			}
			return bufferAttribute;
		});
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#textures
	*
	* @private
	* @param {number} textureIndex
	* @return {Promise<?Texture>}
	*/
	loadTexture(textureIndex) {
		const json = this.json;
		const options = this.options;
		const sourceIndex = json.textures[textureIndex].source;
		const sourceDef = json.images[sourceIndex];
		let loader = this.textureLoader;
		if (sourceDef.uri) {
			const handler = options.manager.getHandler(sourceDef.uri);
			if (handler !== null) loader = handler;
		}
		return this.loadTextureImage(textureIndex, sourceIndex, loader);
	}
	loadTextureImage(textureIndex, sourceIndex, loader) {
		const parser = this;
		const json = this.json;
		const textureDef = json.textures[textureIndex];
		const sourceDef = json.images[sourceIndex];
		const cacheKey = (sourceDef.uri || sourceDef.bufferView) + ":" + textureDef.sampler;
		if (this.textureCache[cacheKey]) return this.textureCache[cacheKey];
		const promise = this.loadImageSource(sourceIndex, loader).then(function(texture) {
			texture.flipY = false;
			texture.name = textureDef.name || sourceDef.name || "";
			if (texture.name === "" && typeof sourceDef.uri === "string" && sourceDef.uri.startsWith("data:image/") === false) texture.name = sourceDef.uri;
			const sampler = (json.samplers || {})[textureDef.sampler] || {};
			texture.magFilter = WEBGL_FILTERS[sampler.magFilter] || 1006;
			texture.minFilter = WEBGL_FILTERS[sampler.minFilter] || 1008;
			texture.wrapS = WEBGL_WRAPPINGS[sampler.wrapS] || 1e3;
			texture.wrapT = WEBGL_WRAPPINGS[sampler.wrapT] || 1e3;
			texture.generateMipmaps = !texture.isCompressedTexture && texture.minFilter !== 1003 && texture.minFilter !== 1006;
			parser.associations.set(texture, { textures: textureIndex });
			return texture;
		}).catch(function() {
			return null;
		});
		this.textureCache[cacheKey] = promise;
		return promise;
	}
	loadImageSource(sourceIndex, loader) {
		const parser = this;
		const json = this.json;
		const options = this.options;
		if (this.sourceCache[sourceIndex] !== void 0) return this.sourceCache[sourceIndex].then((texture) => texture.clone());
		const sourceDef = json.images[sourceIndex];
		const URL = self.URL || self.webkitURL;
		let sourceURI = sourceDef.uri || "";
		let isObjectURL = false;
		if (sourceDef.bufferView !== void 0) sourceURI = parser.getDependency("bufferView", sourceDef.bufferView).then(function(bufferView) {
			isObjectURL = true;
			const blob = new Blob([bufferView], { type: sourceDef.mimeType });
			sourceURI = URL.createObjectURL(blob);
			return sourceURI;
		});
		else if (sourceDef.uri === void 0) throw new Error("THREE.GLTFLoader: Image " + sourceIndex + " is missing URI and bufferView");
		const promise = Promise.resolve(sourceURI).then(function(sourceURI) {
			return new Promise(function(resolve, reject) {
				let onLoad = resolve;
				if (loader.isImageBitmapLoader === true) onLoad = function(imageBitmap) {
					const texture = new Texture(imageBitmap);
					texture.needsUpdate = true;
					resolve(texture);
				};
				loader.load(LoaderUtils.resolveURL(sourceURI, options.path), onLoad, void 0, reject);
			});
		}).then(function(texture) {
			if (isObjectURL === true) URL.revokeObjectURL(sourceURI);
			assignExtrasToUserData(texture, sourceDef);
			texture.userData.mimeType = sourceDef.mimeType || getImageURIMimeType(sourceDef.uri);
			return texture;
		}).catch(function(error) {
			console.error("THREE.GLTFLoader: Couldn't load texture", sourceURI);
			throw error;
		});
		this.sourceCache[sourceIndex] = promise;
		return promise;
	}
	/**
	* Asynchronously assigns a texture to the given material parameters.
	*
	* @private
	* @param {Object} materialParams
	* @param {string} mapName
	* @param {Object} mapDef
	* @param {string} [colorSpace]
	* @return {Promise<Texture>}
	*/
	assignTexture(materialParams, mapName, mapDef, colorSpace) {
		const parser = this;
		return this.getDependency("texture", mapDef.index).then(function(texture) {
			if (!texture) return null;
			if (mapDef.texCoord !== void 0 && mapDef.texCoord > 0) {
				texture = texture.clone();
				texture.channel = mapDef.texCoord;
			}
			if (parser.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM]) {
				const transform = mapDef.extensions !== void 0 ? mapDef.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM] : void 0;
				if (transform) {
					const gltfReference = parser.associations.get(texture);
					texture = parser.extensions[EXTENSIONS.KHR_TEXTURE_TRANSFORM].extendTexture(texture, transform);
					parser.associations.set(texture, gltfReference);
				}
			}
			if (colorSpace !== void 0) texture.colorSpace = colorSpace;
			materialParams[mapName] = texture;
			return texture;
		});
	}
	/**
	* Assigns final material to a Mesh, Line, or Points instance. The instance
	* already has a material (generated from the glTF material options alone)
	* but reuse of the same glTF material may require multiple threejs materials
	* to accommodate different primitive types, defines, etc. New materials will
	* be created if necessary, and reused from a cache.
	*
	* @private
	* @param {Object3D} mesh Mesh, Line, or Points instance.
	*/
	assignFinalMaterial(mesh) {
		const geometry = mesh.geometry;
		let material = mesh.material;
		const useDerivativeTangents = geometry.attributes.tangent === void 0;
		const useVertexColors = geometry.attributes.color !== void 0;
		const useFlatShading = geometry.attributes.normal === void 0;
		if (mesh.isPoints) {
			const cacheKey = "PointsMaterial:" + material.uuid;
			let pointsMaterial = this.cache.get(cacheKey);
			if (!pointsMaterial) {
				pointsMaterial = new PointsMaterial();
				Material.prototype.copy.call(pointsMaterial, material);
				pointsMaterial.color.copy(material.color);
				pointsMaterial.map = material.map;
				pointsMaterial.sizeAttenuation = false;
				this.cache.add(cacheKey, pointsMaterial);
			}
			material = pointsMaterial;
		} else if (mesh.isLine) {
			const cacheKey = "LineBasicMaterial:" + material.uuid;
			let lineMaterial = this.cache.get(cacheKey);
			if (!lineMaterial) {
				lineMaterial = new LineBasicMaterial();
				Material.prototype.copy.call(lineMaterial, material);
				lineMaterial.color.copy(material.color);
				lineMaterial.map = material.map;
				this.cache.add(cacheKey, lineMaterial);
			}
			material = lineMaterial;
		}
		if (useDerivativeTangents || useVertexColors || useFlatShading) {
			let cacheKey = "ClonedMaterial:" + material.uuid + ":";
			if (useDerivativeTangents) cacheKey += "derivative-tangents:";
			if (useVertexColors) cacheKey += "vertex-colors:";
			if (useFlatShading) cacheKey += "flat-shading:";
			let cachedMaterial = this.cache.get(cacheKey);
			if (!cachedMaterial) {
				cachedMaterial = material.clone();
				if (useVertexColors) cachedMaterial.vertexColors = true;
				if (useFlatShading) cachedMaterial.flatShading = true;
				if (useDerivativeTangents) {
					if (cachedMaterial.normalScale) cachedMaterial.normalScale.y *= -1;
					if (cachedMaterial.clearcoatNormalScale) cachedMaterial.clearcoatNormalScale.y *= -1;
				}
				this.cache.add(cacheKey, cachedMaterial);
				this.associations.set(cachedMaterial, this.associations.get(material));
			}
			material = cachedMaterial;
		}
		mesh.material = material;
	}
	getMaterialType() {
		return MeshStandardMaterial;
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#materials
	*
	* @private
	* @param {number} materialIndex
	* @return {Promise<Material>}
	*/
	loadMaterial(materialIndex) {
		const parser = this;
		const json = this.json;
		const extensions = this.extensions;
		const materialDef = json.materials[materialIndex];
		let materialType;
		const materialParams = {};
		const materialExtensions = materialDef.extensions || {};
		const pending = [];
		if (materialExtensions[EXTENSIONS.KHR_MATERIALS_UNLIT]) {
			const kmuExtension = extensions[EXTENSIONS.KHR_MATERIALS_UNLIT];
			materialType = kmuExtension.getMaterialType();
			pending.push(kmuExtension.extendParams(materialParams, materialDef, parser));
		} else {
			const metallicRoughness = materialDef.pbrMetallicRoughness || {};
			materialParams.color = new Color(1, 1, 1);
			materialParams.opacity = 1;
			if (Array.isArray(metallicRoughness.baseColorFactor)) {
				const array = metallicRoughness.baseColorFactor;
				materialParams.color.setRGB(array[0], array[1], array[2], LinearSRGBColorSpace);
				materialParams.opacity = array[3];
			}
			if (metallicRoughness.baseColorTexture !== void 0) pending.push(parser.assignTexture(materialParams, "map", metallicRoughness.baseColorTexture, SRGBColorSpace));
			materialParams.metalness = metallicRoughness.metallicFactor !== void 0 ? metallicRoughness.metallicFactor : 1;
			materialParams.roughness = metallicRoughness.roughnessFactor !== void 0 ? metallicRoughness.roughnessFactor : 1;
			if (metallicRoughness.metallicRoughnessTexture !== void 0) {
				pending.push(parser.assignTexture(materialParams, "metalnessMap", metallicRoughness.metallicRoughnessTexture));
				pending.push(parser.assignTexture(materialParams, "roughnessMap", metallicRoughness.metallicRoughnessTexture));
			}
			materialType = this._invokeOne(function(ext) {
				return ext.getMaterialType && ext.getMaterialType(materialIndex);
			});
			pending.push(Promise.all(this._invokeAll(function(ext) {
				return ext.extendMaterialParams && ext.extendMaterialParams(materialIndex, materialParams);
			})));
		}
		if (materialDef.doubleSided === true) materialParams.side = 2;
		const alphaMode = materialDef.alphaMode || ALPHA_MODES.OPAQUE;
		if (alphaMode === ALPHA_MODES.BLEND) {
			materialParams.transparent = true;
			materialParams.depthWrite = false;
		} else {
			materialParams.transparent = false;
			if (alphaMode === ALPHA_MODES.MASK) materialParams.alphaTest = materialDef.alphaCutoff !== void 0 ? materialDef.alphaCutoff : .5;
		}
		if (materialDef.normalTexture !== void 0 && materialType !== MeshBasicMaterial) {
			pending.push(parser.assignTexture(materialParams, "normalMap", materialDef.normalTexture));
			materialParams.normalScale = new Vector2(1, 1);
			if (materialDef.normalTexture.scale !== void 0) {
				const scale = materialDef.normalTexture.scale;
				materialParams.normalScale.set(scale, scale);
			}
		}
		if (materialDef.occlusionTexture !== void 0 && materialType !== MeshBasicMaterial) {
			pending.push(parser.assignTexture(materialParams, "aoMap", materialDef.occlusionTexture));
			if (materialDef.occlusionTexture.strength !== void 0) materialParams.aoMapIntensity = materialDef.occlusionTexture.strength;
		}
		if (materialDef.emissiveFactor !== void 0 && materialType !== MeshBasicMaterial) {
			const emissiveFactor = materialDef.emissiveFactor;
			materialParams.emissive = new Color().setRGB(emissiveFactor[0], emissiveFactor[1], emissiveFactor[2], LinearSRGBColorSpace);
		}
		if (materialDef.emissiveTexture !== void 0 && materialType !== MeshBasicMaterial) pending.push(parser.assignTexture(materialParams, "emissiveMap", materialDef.emissiveTexture, SRGBColorSpace));
		return Promise.all(pending).then(function() {
			const material = new materialType(materialParams);
			if (materialDef.name) material.name = materialDef.name;
			assignExtrasToUserData(material, materialDef);
			parser.associations.set(material, { materials: materialIndex });
			if (materialDef.extensions) addUnknownExtensionsToUserData(extensions, material, materialDef);
			return material;
		});
	}
	/**
	* When Object3D instances are targeted by animation, they need unique names.
	*
	* @private
	* @param {string} originalName
	* @return {string}
	*/
	createUniqueName(originalName) {
		const sanitizedName = PropertyBinding.sanitizeNodeName(originalName || "");
		if (sanitizedName in this.nodeNamesUsed) return sanitizedName + "_" + ++this.nodeNamesUsed[sanitizedName];
		else {
			this.nodeNamesUsed[sanitizedName] = 0;
			return sanitizedName;
		}
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#geometry
	*
	* Creates BufferGeometries from primitives.
	*
	* @private
	* @param {Array<GLTF.Primitive>} primitives
	* @return {Promise<Array<BufferGeometry>>}
	*/
	loadGeometries(primitives) {
		const parser = this;
		const extensions = this.extensions;
		const cache = this.primitiveCache;
		function createDracoPrimitive(primitive) {
			return extensions[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(primitive, parser).then(function(geometry) {
				return addPrimitiveAttributes(geometry, primitive, parser);
			});
		}
		const pending = [];
		for (let i = 0, il = primitives.length; i < il; i++) {
			const primitive = primitives[i];
			const cacheKey = createPrimitiveKey(primitive);
			const cached = cache[cacheKey];
			if (cached) pending.push(cached.promise);
			else {
				let geometryPromise;
				if (primitive.extensions && primitive.extensions[EXTENSIONS.KHR_DRACO_MESH_COMPRESSION]) geometryPromise = createDracoPrimitive(primitive);
				else geometryPromise = addPrimitiveAttributes(new BufferGeometry(), primitive, parser);
				cache[cacheKey] = {
					primitive,
					promise: geometryPromise
				};
				pending.push(geometryPromise);
			}
		}
		return Promise.all(pending);
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/blob/master/specification/2.0/README.md#meshes
	*
	* @private
	* @param {number} meshIndex
	* @return {Promise<Group|Mesh|SkinnedMesh|Line|Points>}
	*/
	loadMesh(meshIndex) {
		const parser = this;
		const json = this.json;
		const extensions = this.extensions;
		const meshDef = json.meshes[meshIndex];
		const primitives = meshDef.primitives;
		const pending = [];
		for (let i = 0, il = primitives.length; i < il; i++) {
			const material = primitives[i].material === void 0 ? createDefaultMaterial(this.cache) : this.getDependency("material", primitives[i].material);
			pending.push(material);
		}
		pending.push(parser.loadGeometries(primitives));
		return Promise.all(pending).then(function(results) {
			const materials = results.slice(0, results.length - 1);
			const geometries = results[results.length - 1];
			const meshes = [];
			for (let i = 0, il = geometries.length; i < il; i++) {
				const geometry = geometries[i];
				const primitive = primitives[i];
				let mesh;
				const material = materials[i];
				if (primitive.mode === WEBGL_CONSTANTS.TRIANGLES || primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP || primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN || primitive.mode === void 0) {
					mesh = meshDef.isSkinnedMesh === true ? new SkinnedMesh(geometry, material) : new Mesh(geometry, material);
					if (mesh.isSkinnedMesh === true) mesh.normalizeSkinWeights();
					if (primitive.mode === WEBGL_CONSTANTS.TRIANGLE_STRIP) mesh.geometry = toTrianglesDrawMode(mesh.geometry, 1);
					else if (primitive.mode === WEBGL_CONSTANTS.TRIANGLE_FAN) mesh.geometry = toTrianglesDrawMode(mesh.geometry, 2);
				} else if (primitive.mode === WEBGL_CONSTANTS.LINES) mesh = new LineSegments(geometry, material);
				else if (primitive.mode === WEBGL_CONSTANTS.LINE_STRIP) mesh = new Line(geometry, material);
				else if (primitive.mode === WEBGL_CONSTANTS.LINE_LOOP) mesh = new LineLoop(geometry, material);
				else if (primitive.mode === WEBGL_CONSTANTS.POINTS) mesh = new Points(geometry, material);
				else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + primitive.mode);
				if (Object.keys(mesh.geometry.morphAttributes).length > 0) updateMorphTargets(mesh, meshDef);
				mesh.name = parser.createUniqueName(meshDef.name || "mesh_" + meshIndex);
				assignExtrasToUserData(mesh, meshDef);
				if (primitive.extensions) addUnknownExtensionsToUserData(extensions, mesh, primitive);
				parser.assignFinalMaterial(mesh);
				meshes.push(mesh);
			}
			for (let i = 0, il = meshes.length; i < il; i++) parser.associations.set(meshes[i], {
				meshes: meshIndex,
				primitives: i
			});
			if (meshes.length === 1) {
				if (meshDef.extensions) addUnknownExtensionsToUserData(extensions, meshes[0], meshDef);
				return meshes[0];
			}
			const group = new Group();
			if (meshDef.extensions) addUnknownExtensionsToUserData(extensions, group, meshDef);
			parser.associations.set(group, { meshes: meshIndex });
			for (let i = 0, il = meshes.length; i < il; i++) group.add(meshes[i]);
			return group;
		});
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#cameras
	*
	* @private
	* @param {number} cameraIndex
	* @return {Promise<Camera>|undefined}
	*/
	loadCamera(cameraIndex) {
		let camera;
		const cameraDef = this.json.cameras[cameraIndex];
		const params = cameraDef[cameraDef.type];
		if (!params) {
			console.warn("THREE.GLTFLoader: Missing camera parameters.");
			return;
		}
		if (cameraDef.type === "perspective") camera = new PerspectiveCamera(MathUtils.radToDeg(params.yfov), params.aspectRatio || 1, params.znear || 1, params.zfar || 2e6);
		else if (cameraDef.type === "orthographic") camera = new OrthographicCamera(-params.xmag, params.xmag, params.ymag, -params.ymag, params.znear, params.zfar);
		if (cameraDef.name) camera.name = this.createUniqueName(cameraDef.name);
		assignExtrasToUserData(camera, cameraDef);
		return Promise.resolve(camera);
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#skins
	*
	* @private
	* @param {number} skinIndex
	* @return {Promise<Skeleton>}
	*/
	loadSkin(skinIndex) {
		const skinDef = this.json.skins[skinIndex];
		const pending = [];
		for (let i = 0, il = skinDef.joints.length; i < il; i++) pending.push(this._loadNodeShallow(skinDef.joints[i]));
		if (skinDef.inverseBindMatrices !== void 0) pending.push(this.getDependency("accessor", skinDef.inverseBindMatrices));
		else pending.push(null);
		return Promise.all(pending).then(function(results) {
			const inverseBindMatrices = results.pop();
			const jointNodes = results;
			const bones = [];
			const boneInverses = [];
			for (let i = 0, il = jointNodes.length; i < il; i++) {
				const jointNode = jointNodes[i];
				if (jointNode) {
					bones.push(jointNode);
					const mat = new Matrix4();
					if (inverseBindMatrices !== null) mat.fromArray(inverseBindMatrices.array, i * 16);
					boneInverses.push(mat);
				} else console.warn("THREE.GLTFLoader: Joint \"%s\" could not be found.", skinDef.joints[i]);
			}
			return new Skeleton(bones, boneInverses);
		});
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#animations
	*
	* @private
	* @param {number} animationIndex
	* @return {Promise<AnimationClip>}
	*/
	loadAnimation(animationIndex) {
		const json = this.json;
		const parser = this;
		const animationDef = json.animations[animationIndex];
		const animationName = animationDef.name ? animationDef.name : "animation_" + animationIndex;
		const pendingNodes = [];
		const pendingInputAccessors = [];
		const pendingOutputAccessors = [];
		const pendingSamplers = [];
		const pendingTargets = [];
		for (let i = 0, il = animationDef.channels.length; i < il; i++) {
			const channel = animationDef.channels[i];
			const sampler = animationDef.samplers[channel.sampler];
			const target = channel.target;
			const name = target.node;
			const input = animationDef.parameters !== void 0 ? animationDef.parameters[sampler.input] : sampler.input;
			const output = animationDef.parameters !== void 0 ? animationDef.parameters[sampler.output] : sampler.output;
			if (target.node === void 0) continue;
			pendingNodes.push(this.getDependency("node", name));
			pendingInputAccessors.push(this.getDependency("accessor", input));
			pendingOutputAccessors.push(this.getDependency("accessor", output));
			pendingSamplers.push(sampler);
			pendingTargets.push(target);
		}
		return Promise.all([
			Promise.all(pendingNodes),
			Promise.all(pendingInputAccessors),
			Promise.all(pendingOutputAccessors),
			Promise.all(pendingSamplers),
			Promise.all(pendingTargets)
		]).then(function(dependencies) {
			const nodes = dependencies[0];
			const inputAccessors = dependencies[1];
			const outputAccessors = dependencies[2];
			const samplers = dependencies[3];
			const targets = dependencies[4];
			const tracks = [];
			for (let i = 0, il = nodes.length; i < il; i++) {
				const node = nodes[i];
				const inputAccessor = inputAccessors[i];
				const outputAccessor = outputAccessors[i];
				const sampler = samplers[i];
				const target = targets[i];
				if (node === void 0) continue;
				if (node.updateMatrix) node.updateMatrix();
				const createdTracks = parser._createAnimationTracks(node, inputAccessor, outputAccessor, sampler, target);
				if (createdTracks) for (let k = 0; k < createdTracks.length; k++) tracks.push(createdTracks[k]);
			}
			const animation = new AnimationClip(animationName, void 0, tracks);
			assignExtrasToUserData(animation, animationDef);
			return animation;
		});
	}
	createNodeMesh(nodeIndex) {
		const json = this.json;
		const parser = this;
		const nodeDef = json.nodes[nodeIndex];
		if (nodeDef.mesh === void 0) return null;
		return parser.getDependency("mesh", nodeDef.mesh).then(function(mesh) {
			const node = parser._getNodeRef(parser.meshCache, nodeDef.mesh, mesh);
			if (nodeDef.weights !== void 0) node.traverse(function(o) {
				if (!o.isMesh) return;
				for (let i = 0, il = nodeDef.weights.length; i < il; i++) o.morphTargetInfluences[i] = nodeDef.weights[i];
			});
			return node;
		});
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#nodes-and-hierarchy
	*
	* @private
	* @param {number} nodeIndex
	* @return {Promise<Object3D>}
	*/
	loadNode(nodeIndex) {
		const json = this.json;
		const parser = this;
		const nodeDef = json.nodes[nodeIndex];
		const nodePending = parser._loadNodeShallow(nodeIndex);
		const childPending = [];
		const childrenDef = nodeDef.children || [];
		for (let i = 0, il = childrenDef.length; i < il; i++) childPending.push(parser.getDependency("node", childrenDef[i]));
		const skeletonPending = nodeDef.skin === void 0 ? Promise.resolve(null) : parser.getDependency("skin", nodeDef.skin);
		return Promise.all([
			nodePending,
			Promise.all(childPending),
			skeletonPending
		]).then(function(results) {
			const node = results[0];
			const children = results[1];
			const skeleton = results[2];
			if (skeleton !== null) node.traverse(function(mesh) {
				if (!mesh.isSkinnedMesh) return;
				mesh.bind(skeleton, _identityMatrix);
			});
			for (let i = 0, il = children.length; i < il; i++) node.add(children[i]);
			if (node.userData.pivot !== void 0 && children.length > 0) {
				const pivot = node.userData.pivot;
				const pivotChild = children[0];
				node.pivot = new Vector3().fromArray(pivot);
				node.position.x -= pivot[0];
				node.position.y -= pivot[1];
				node.position.z -= pivot[2];
				pivotChild.position.set(0, 0, 0);
				delete node.userData.pivot;
			}
			return node;
		});
	}
	_loadNodeShallow(nodeIndex) {
		const json = this.json;
		const extensions = this.extensions;
		const parser = this;
		if (this.nodeCache[nodeIndex] !== void 0) return this.nodeCache[nodeIndex];
		const nodeDef = json.nodes[nodeIndex];
		const nodeName = nodeDef.name ? parser.createUniqueName(nodeDef.name) : "";
		const pending = [];
		const meshPromise = parser._invokeOne(function(ext) {
			return ext.createNodeMesh && ext.createNodeMesh(nodeIndex);
		});
		if (meshPromise) pending.push(meshPromise);
		if (nodeDef.camera !== void 0) pending.push(parser.getDependency("camera", nodeDef.camera).then(function(camera) {
			return parser._getNodeRef(parser.cameraCache, nodeDef.camera, camera);
		}));
		parser._invokeAll(function(ext) {
			return ext.createNodeAttachment && ext.createNodeAttachment(nodeIndex);
		}).forEach(function(promise) {
			pending.push(promise);
		});
		this.nodeCache[nodeIndex] = Promise.all(pending).then(function(objects) {
			let node;
			if (nodeDef.isBone === true) node = new Bone();
			else if (objects.length > 1) node = new Group();
			else if (objects.length === 1) node = objects[0];
			else node = new Object3D();
			if (node !== objects[0]) for (let i = 0, il = objects.length; i < il; i++) node.add(objects[i]);
			if (nodeDef.name) {
				node.userData.name = nodeDef.name;
				node.name = nodeName;
			}
			assignExtrasToUserData(node, nodeDef);
			if (nodeDef.extensions) addUnknownExtensionsToUserData(extensions, node, nodeDef);
			if (nodeDef.matrix !== void 0) {
				const matrix = new Matrix4();
				matrix.fromArray(nodeDef.matrix);
				node.applyMatrix4(matrix);
			} else {
				if (nodeDef.translation !== void 0) node.position.fromArray(nodeDef.translation);
				if (nodeDef.rotation !== void 0) node.quaternion.fromArray(nodeDef.rotation);
				if (nodeDef.scale !== void 0) node.scale.fromArray(nodeDef.scale);
			}
			if (!parser.associations.has(node)) parser.associations.set(node, {});
			else if (nodeDef.mesh !== void 0 && parser.meshCache.refs[nodeDef.mesh] > 1) {
				const mapping = parser.associations.get(node);
				parser.associations.set(node, { ...mapping });
			}
			parser.associations.get(node).nodes = nodeIndex;
			return node;
		});
		return this.nodeCache[nodeIndex];
	}
	/**
	* Specification: https://github.com/KhronosGroup/glTF/tree/master/specification/2.0#scenes
	*
	* @private
	* @param {number} sceneIndex
	* @return {Promise<Group>}
	*/
	loadScene(sceneIndex) {
		const extensions = this.extensions;
		const sceneDef = this.json.scenes[sceneIndex];
		const parser = this;
		const scene = new Group();
		if (sceneDef.name) scene.name = parser.createUniqueName(sceneDef.name);
		assignExtrasToUserData(scene, sceneDef);
		if (sceneDef.extensions) addUnknownExtensionsToUserData(extensions, scene, sceneDef);
		const nodeIds = sceneDef.nodes || [];
		const pending = [];
		for (let i = 0, il = nodeIds.length; i < il; i++) pending.push(parser.getDependency("node", nodeIds[i]));
		return Promise.all(pending).then(function(nodes) {
			for (let i = 0, il = nodes.length; i < il; i++) {
				const node = nodes[i];
				if (node.parent !== null) scene.add(clone(node));
				else scene.add(node);
			}
			const reduceAssociations = (node) => {
				const reducedAssociations = /* @__PURE__ */ new Map();
				for (const [key, value] of parser.associations) if (key instanceof Material || key instanceof Texture) reducedAssociations.set(key, value);
				node.traverse((node) => {
					const mappings = parser.associations.get(node);
					if (mappings != null) reducedAssociations.set(node, mappings);
				});
				return reducedAssociations;
			};
			parser.associations = reduceAssociations(scene);
			return scene;
		});
	}
	_createAnimationTracks(node, inputAccessor, outputAccessor, sampler, target) {
		const tracks = [];
		const targetName = node.name ? node.name : node.uuid;
		const targetNames = [];
		function collectMorphTargets(object) {
			if (object.morphTargetInfluences) targetNames.push(object.name ? object.name : object.uuid);
		}
		if (PATH_PROPERTIES[target.path] === PATH_PROPERTIES.weights) {
			collectMorphTargets(node);
			if (node.isGroup) node.children.forEach(collectMorphTargets);
		} else targetNames.push(targetName);
		let TypedKeyframeTrack;
		switch (PATH_PROPERTIES[target.path]) {
			case PATH_PROPERTIES.weights:
				TypedKeyframeTrack = NumberKeyframeTrack;
				break;
			case PATH_PROPERTIES.rotation:
				TypedKeyframeTrack = QuaternionKeyframeTrack;
				break;
			case PATH_PROPERTIES.translation:
			case PATH_PROPERTIES.scale:
				TypedKeyframeTrack = VectorKeyframeTrack;
				break;
			default:
				switch (outputAccessor.itemSize) {
					case 1:
						TypedKeyframeTrack = NumberKeyframeTrack;
						break;
					default:
						TypedKeyframeTrack = VectorKeyframeTrack;
						break;
				}
				break;
		}
		const interpolation = sampler.interpolation !== void 0 ? INTERPOLATION[sampler.interpolation] : InterpolateLinear;
		const outputArray = this._getArrayFromAccessor(outputAccessor);
		for (let j = 0, jl = targetNames.length; j < jl; j++) {
			const track = new TypedKeyframeTrack(targetNames[j] + "." + PATH_PROPERTIES[target.path], inputAccessor.array, outputArray, interpolation);
			if (sampler.interpolation === "CUBICSPLINE") this._createCubicSplineTrackInterpolant(track);
			tracks.push(track);
		}
		return tracks;
	}
	_getArrayFromAccessor(accessor) {
		let outputArray = accessor.array;
		if (accessor.normalized) {
			const scale = getNormalizedComponentScale(outputArray.constructor);
			const scaled = new Float32Array(outputArray.length);
			for (let j = 0, jl = outputArray.length; j < jl; j++) scaled[j] = outputArray[j] * scale;
			outputArray = scaled;
		}
		return outputArray;
	}
	_createCubicSplineTrackInterpolant(track) {
		track.createInterpolant = function InterpolantFactoryMethodGLTFCubicSpline(result) {
			return new (this instanceof QuaternionKeyframeTrack ? GLTFCubicSplineQuaternionInterpolant : GLTFCubicSplineInterpolant)(this.times, this.values, this.getValueSize() / 3, result);
		};
		track.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = true;
	}
};
/**
*
* @private
* @param {BufferGeometry} geometry
* @param {GLTF.Primitive} primitiveDef
* @param {GLTFParser} parser
*/
function computeBounds(geometry, primitiveDef, parser) {
	const attributes = primitiveDef.attributes;
	const box = new Box3();
	if (attributes.POSITION !== void 0) {
		const accessor = parser.json.accessors[attributes.POSITION];
		const min = accessor.min;
		const max = accessor.max;
		if (min !== void 0 && max !== void 0) {
			box.set(new Vector3(min[0], min[1], min[2]), new Vector3(max[0], max[1], max[2]));
			if (accessor.normalized) {
				const boxScale = getNormalizedComponentScale(WEBGL_COMPONENT_TYPES[accessor.componentType]);
				box.min.multiplyScalar(boxScale);
				box.max.multiplyScalar(boxScale);
			}
		} else {
			console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			return;
		}
	} else return;
	const targets = primitiveDef.targets;
	if (targets !== void 0) {
		const maxDisplacement = new Vector3();
		const vector = new Vector3();
		for (let i = 0, il = targets.length; i < il; i++) {
			const target = targets[i];
			if (target.POSITION !== void 0) {
				const accessor = parser.json.accessors[target.POSITION];
				const min = accessor.min;
				const max = accessor.max;
				if (min !== void 0 && max !== void 0) {
					vector.setX(Math.max(Math.abs(min[0]), Math.abs(max[0])));
					vector.setY(Math.max(Math.abs(min[1]), Math.abs(max[1])));
					vector.setZ(Math.max(Math.abs(min[2]), Math.abs(max[2])));
					if (accessor.normalized) {
						const boxScale = getNormalizedComponentScale(WEBGL_COMPONENT_TYPES[accessor.componentType]);
						vector.multiplyScalar(boxScale);
					}
					maxDisplacement.max(vector);
				} else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
			}
		}
		box.expandByVector(maxDisplacement);
	}
	geometry.boundingBox = box;
	const sphere = new Sphere();
	box.getCenter(sphere.center);
	sphere.radius = box.min.distanceTo(box.max) / 2;
	geometry.boundingSphere = sphere;
}
/**
*
* @private
* @param {BufferGeometry} geometry
* @param {GLTF.Primitive} primitiveDef
* @param {GLTFParser} parser
* @return {Promise<BufferGeometry>}
*/
function addPrimitiveAttributes(geometry, primitiveDef, parser) {
	const attributes = primitiveDef.attributes;
	const pending = [];
	function assignAttributeAccessor(accessorIndex, attributeName) {
		return parser.getDependency("accessor", accessorIndex).then(function(accessor) {
			geometry.setAttribute(attributeName, accessor);
		});
	}
	for (const gltfAttributeName in attributes) {
		const threeAttributeName = ATTRIBUTES[gltfAttributeName] || gltfAttributeName.toLowerCase();
		if (threeAttributeName in geometry.attributes) continue;
		pending.push(assignAttributeAccessor(attributes[gltfAttributeName], threeAttributeName));
	}
	if (primitiveDef.indices !== void 0 && !geometry.index) {
		const accessor = parser.getDependency("accessor", primitiveDef.indices).then(function(accessor) {
			geometry.setIndex(accessor);
		});
		pending.push(accessor);
	}
	if (ColorManagement.workingColorSpace !== "srgb-linear" && "COLOR_0" in attributes) console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ColorManagement.workingColorSpace}" not supported.`);
	assignExtrasToUserData(geometry, primitiveDef);
	computeBounds(geometry, primitiveDef, parser);
	return Promise.all(pending).then(function() {
		return primitiveDef.targets !== void 0 ? addMorphTargets(geometry, primitiveDef.targets, parser) : geometry;
	});
}
//#endregion
//#region ../../packages/stage-ui-three/src/composables/vrm/loader.ts
var loader;
var AiriMToonMaterialLoaderPlugin = class extends MToonMaterialLoaderPlugin {
	_outlineFallbackSettings;
	async beforeRoot() {
		await super.beforeRoot();
	}
	extendMaterialParams(materialIndex, materialParams) {
		return super.extendMaterialParams(materialIndex, materialParams);
	}
	_hasEnabledOutline(extension) {
		return typeof extension.outlineWidthMode === "string" && extension.outlineWidthMode !== MToonMaterialOutlineWidthMode.None && typeof extension.outlineWidthFactor === "number" && extension.outlineWidthFactor > 0;
	}
	_resolveOutlineFallbackSettings() {
		const materials = this.parser.json.materials;
		if (!materials?.length) return void 0;
		const groupedWidthFactors = /* @__PURE__ */ new Map();
		for (let materialIndex = 0; materialIndex < materials.length; materialIndex++) {
			const extension = this._getMToonExtension(materialIndex);
			if (!extension || !this._hasEnabledOutline(extension)) continue;
			const mode = extension.outlineWidthMode;
			const widthFactors = groupedWidthFactors.get(mode) ?? [];
			widthFactors.push(extension.outlineWidthFactor);
			groupedWidthFactors.set(mode, widthFactors);
		}
		if (groupedWidthFactors.size === 0) return void 0;
		let dominantMode;
		let dominantModeWidthFactors = [];
		for (const [mode, widthFactors] of groupedWidthFactors) {
			if (widthFactors.length <= dominantModeWidthFactors.length) continue;
			dominantMode = mode;
			dominantModeWidthFactors = widthFactors;
		}
		if (!dominantMode || dominantModeWidthFactors.length === 0) return void 0;
		const widthFactorAverage = dominantModeWidthFactors.reduce((sum, value) => sum + value, 0) / dominantModeWidthFactors.length;
		return {
			mode: dominantMode,
			widthFactor: widthFactorAverage
		};
	}
};
function useVRMLoader() {
	if (loader) return loader;
	loader = new GLTFLoader();
	loader.crossOrigin = "anonymous";
	loader.register((parser) => {
		return new VRMLoaderPlugin(parser, { mtoonMaterialPlugin: new AiriMToonMaterialLoaderPlugin(parser) });
	});
	loader.register((parser) => new VRMAnimationLoaderPlugin(parser));
	return loader;
}
//#endregion
//#region ../../packages/stage-ui-three/src/composables/vrm/utils/eye-motions.ts
var EYE_SACCADE_INT_STEP = 400;
var EYE_SACCADE_INT_P = [
	[.075, 800],
	[.11, 0],
	[.125, 0],
	[.14, 0],
	[.125, 0],
	[.05, 0],
	[.04, 0],
	[.03, 0],
	[.02, 0],
	[1, 0]
];
for (let i = 1; i < EYE_SACCADE_INT_P.length; i++) {
	EYE_SACCADE_INT_P[i][0] += EYE_SACCADE_INT_P[i - 1][0];
	EYE_SACCADE_INT_P[i][1] = EYE_SACCADE_INT_P[i - 1][1] + EYE_SACCADE_INT_STEP;
}
/**
* This is a simple function to generate a random interval between eye saccades.
*
* @returns Interval in milliseconds
*/
function randomSaccadeInterval() {
	const r = Math.random();
	for (let i = 0; i < EYE_SACCADE_INT_P.length; i++) if (r <= EYE_SACCADE_INT_P[i][0]) return EYE_SACCADE_INT_P[i][1] + Math.random() * EYE_SACCADE_INT_STEP;
	return EYE_SACCADE_INT_P.at(-1)[1] + Math.random() * EYE_SACCADE_INT_STEP;
}
//#endregion
//#region ../../packages/stage-ui-three/src/composables/vrm/animation.ts
async function loadVRMAnimation(url) {
	const userData = (await useVRMLoader().loadAsync(url)).userData;
	if (!userData.vrmAnimations) {
		console.warn("No VRM animations found in the .vrma file");
		return;
	}
	if (userData.vrmAnimations.length === 0) {
		console.warn("No VRM animations found in the .vrma file");
		return;
	}
	return userData.vrmAnimations[0];
}
async function clipFromVRMAnimation(vrm, animation) {
	if (!vrm) {
		console.warn("No VRM found");
		return;
	}
	if (!animation) return;
	return createVRMAnimationClip(animation, vrm);
}
function reAnchorRootPositionTrack(clip, _vrm) {
	const hipNode = _vrm.humanoid?.getNormalizedBoneNode("hips");
	if (!hipNode) {
		console.warn("No hips node found in VRM model.");
		return;
	}
	hipNode.updateMatrixWorld(true);
	const defaultHipPos = new Vector3();
	hipNode.getWorldPosition(defaultHipPos);
	const hipsTrack = clip.tracks.find((track) => track instanceof VectorKeyframeTrack && track.name === `${hipNode.name}.position`);
	if (!(hipsTrack instanceof VectorKeyframeTrack)) {
		console.warn("No Hips.position track of type VectorKeyframeTrack found in animation.");
		return;
	}
	const animeHipPos = new Vector3(hipsTrack.values[0], hipsTrack.values[1], hipsTrack.values[2]);
	const animeDelta = new Vector3().subVectors(animeHipPos, defaultHipPos);
	clip.tracks.forEach((track) => {
		if (track.name.endsWith(".position") && track instanceof VectorKeyframeTrack) for (let i = 0; i < track.values.length; i += 3) {
			track.values[i] -= animeDelta.x;
			track.values[i + 1] -= animeDelta.y;
			track.values[i + 2] -= animeDelta.z;
		}
	});
}
function useBlink() {
	/**
	* Eye blinking animation
	*/
	const isBlinking = ref(false);
	const blinkProgress = ref(0);
	const timeSinceLastBlink = ref(0);
	const BLINK_DURATION = .2;
	const MIN_BLINK_INTERVAL = 1;
	const MAX_BLINK_INTERVAL = 6;
	const nextBlinkTime = ref(Math.random() * (MAX_BLINK_INTERVAL - MIN_BLINK_INTERVAL) + MIN_BLINK_INTERVAL);
	function update(vrm, delta) {
		if (!vrm?.expressionManager) return;
		timeSinceLastBlink.value += delta;
		if (!isBlinking.value && timeSinceLastBlink.value >= nextBlinkTime.value) {
			isBlinking.value = true;
			blinkProgress.value = 0;
		}
		if (isBlinking.value) {
			blinkProgress.value += delta / BLINK_DURATION;
			const blinkValue = Math.sin(Math.PI * blinkProgress.value);
			vrm.expressionManager.setValue("blink", blinkValue);
			if (blinkProgress.value >= 1) {
				isBlinking.value = false;
				timeSinceLastBlink.value = 0;
				vrm.expressionManager.setValue("blink", 0);
				nextBlinkTime.value = Math.random() * (MAX_BLINK_INTERVAL - MIN_BLINK_INTERVAL) + MIN_BLINK_INTERVAL;
			}
		}
	}
	return { update };
}
/**
* This is to simulate idle eye saccades in a *pretty* naive way.
* Not using any reactivity here as it's not yet needed.
* Keeping it here as a composable for future extension.
*/
function useIdleEyeSaccades() {
	let nextSaccadeAfter = -1;
	const fixationTarget = new Vector3();
	let timeSinceLastSaccade = 0;
	function updateFixationTarget(lookAtTarget) {
		fixationTarget.set(lookAtTarget.value.x + randFloat(-.25, .25), lookAtTarget.value.y + randFloat(-.25, .25), lookAtTarget.value.z);
	}
	function update(vrm, lookAtTarget, delta) {
		if (!vrm?.expressionManager || !vrm.lookAt) return;
		if (timeSinceLastSaccade >= nextSaccadeAfter) {
			updateFixationTarget(lookAtTarget);
			timeSinceLastSaccade = 0;
			nextSaccadeAfter = randomSaccadeInterval() / 1e3;
		} else if (!fixationTarget) updateFixationTarget(lookAtTarget);
		if (!vrm.lookAt.target) vrm.lookAt.target = new Object3D();
		vrm.lookAt.target?.position.lerp(fixationTarget, 1);
		vrm.lookAt?.update(delta);
		timeSinceLastSaccade += delta;
	}
	function instantUpdate(vrm, lookAtTarget) {
		fixationTarget.set(lookAtTarget.x, lookAtTarget.y, lookAtTarget.z);
		if (!vrm?.expressionManager || !vrm.lookAt) return;
		if (!vrm.lookAt.target) vrm.lookAt.target = new Object3D();
		vrm.lookAt.target?.position.lerp(fixationTarget, 1);
		vrm.lookAt?.update(.016);
	}
	return {
		update,
		instantUpdate
	};
}
//#endregion
//#region ../../packages/stage-ui-three/src/composables/vrm/core.ts
async function loadVrm(model, options) {
	const userData = (await useVRMLoader().loadAsync(model, (progress) => options?.onProgress?.(progress))).userData;
	if (!userData.vrm) return;
	const _vrm = userData.vrm;
	VRMUtils.removeUnnecessaryVertices(_vrm.scene);
	VRMUtils.combineSkeletons(_vrm.scene);
	_vrm.scene.traverse((object) => {
		object.frustumCulled = false;
	});
	if (options?.lookAt && _vrm.lookAt) {
		const lookAtQuatProxy = new VRMLookAtQuaternionProxy(_vrm.lookAt);
		lookAtQuatProxy.name = "lookAtQuaternionProxy";
		_vrm.scene.add(lookAtQuatProxy);
	}
	const _vrmGroup = new Group();
	_vrmGroup.add(_vrm.scene);
	if (options?.scene) options.scene.add(_vrmGroup);
	const targetDirection = new Vector3(0, 0, -1);
	const lookAt = _vrm.lookAt;
	const quaternion = new Quaternion();
	if (lookAt) {
		const facingDirection = lookAt.faceFront;
		quaternion.setFromUnitVectors(facingDirection.normalize(), targetDirection.normalize());
		_vrmGroup.quaternion.premultiply(quaternion);
		_vrmGroup.updateMatrixWorld(true);
	} else console.warn("No look-at target found in VRM model");
	_vrm.springBoneManager?.reset();
	_vrmGroup.updateMatrixWorld(true);
	function computeBoundingBox(vrm) {
		const box = new Box3();
		const childBox = new Box3();
		vrm.updateMatrixWorld(true);
		vrm.traverse((obj) => {
			if (!obj.visible) return;
			const mesh = obj;
			if (!mesh.isMesh) return;
			if (!mesh.geometry) return;
			if (mesh.name.startsWith("VRMC_springBone_collider")) return;
			const geometry = mesh.geometry;
			if (!geometry.boundingBox) geometry.computeBoundingBox();
			childBox.copy(geometry.boundingBox);
			childBox.applyMatrix4(mesh.matrixWorld);
			box.union(childBox);
		});
		return box;
	}
	const box = computeBoundingBox(_vrm.scene);
	const modelSize = new Vector3();
	const modelCenter = new Vector3();
	box.getSize(modelSize);
	box.getCenter(modelCenter);
	modelCenter.y += modelSize.y / 5;
	const radians = 40 / 2 * Math.PI / 180;
	return {
		_vrm,
		_vrmGroup,
		modelCenter,
		modelSize,
		initialCameraOffset: new Vector3(modelSize.x / 16, modelSize.y / 8, -(modelSize.y / 3) / Math.tan(radians))
	};
}
//#endregion
//#region ../../packages/stage-ui-three/src/composables/vrm/expression.ts
function useVRMEmote(vrm) {
	const currentEmotion = ref(null);
	const isTransitioning = ref(false);
	const transitionProgress = ref(0);
	const currentExpressionValues = ref(/* @__PURE__ */ new Map());
	const targetExpressionValues = ref(/* @__PURE__ */ new Map());
	const resetTimeout = ref();
	const lerp = (start, end, t) => {
		return start + (end - start) * t;
	};
	const easeInOutCubic = (t) => {
		return t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
	};
	const clampIntensity = (value) => {
		return Math.min(1, Math.max(0, value));
	};
	const emotionStates = new Map([
		["happy", {
			expression: [{
				name: "happy",
				value: .7,
				duration: .3
			}, {
				name: "aa",
				value: .2
			}],
			blendDuration: .4
		}],
		["sad", {
			expression: [{
				name: "sad",
				value: .7
			}, {
				name: "oh",
				value: .15
			}],
			blendDuration: .4
		}],
		["angry", {
			expression: [{
				name: "angry",
				value: .7
			}, {
				name: "ee",
				value: .3
			}],
			blendDuration: .3
		}],
		["surprised", {
			expression: [{
				name: "surprised",
				value: .8
			}, {
				name: "oh",
				value: .4
			}],
			blendDuration: .15
		}],
		["neutral", {
			expression: [{
				name: "neutral",
				value: 1
			}],
			blendDuration: .6
		}],
		["think", {
			expression: [{
				name: "think",
				value: .7
			}],
			blendDuration: .5
		}]
	]);
	const clearResetTimeout = () => {
		if (resetTimeout.value) {
			clearTimeout(resetTimeout.value);
			resetTimeout.value = void 0;
		}
	};
	const setEmotion = (emotionName, intensity = 1) => {
		clearResetTimeout();
		if (!emotionStates.has(emotionName)) {
			console.warn(`Emotion ${emotionName} not found`);
			return;
		}
		const emotionState = emotionStates.get(emotionName);
		currentEmotion.value = emotionName;
		isTransitioning.value = true;
		transitionProgress.value = 0;
		currentExpressionValues.value.clear();
		targetExpressionValues.value.clear();
		const normalizedIntensity = clampIntensity(intensity);
		if (vrm.expressionManager) {
			const expressionNames = Object.keys(vrm.expressionManager.expressionMap);
			for (const name of expressionNames) {
				const currentValue = vrm.expressionManager.getValue(name) || 0;
				currentExpressionValues.value.set(name, currentValue);
				targetExpressionValues.value.set(name, 0);
			}
		}
		for (const expr of emotionState.expression || []) targetExpressionValues.value.set(expr.name, expr.value * normalizedIntensity);
	};
	const setEmotionWithResetAfter = (emotionName, ms, intensity = 1) => {
		clearResetTimeout();
		setEmotion(emotionName, intensity);
		resetTimeout.value = setTimeout(() => {
			setEmotion("neutral");
			resetTimeout.value = void 0;
		}, ms);
	};
	const update = (deltaTime) => {
		if (!isTransitioning.value || !currentEmotion.value) return;
		const blendDuration = emotionStates.get(currentEmotion.value).blendDuration || .3;
		transitionProgress.value += deltaTime / blendDuration;
		if (transitionProgress.value >= 1) {
			transitionProgress.value = 1;
			isTransitioning.value = false;
		}
		for (const [exprName, targetValue] of targetExpressionValues.value) {
			const currentValue = lerp(currentExpressionValues.value.get(exprName) || 0, targetValue, easeInOutCubic(transitionProgress.value));
			vrm.expressionManager?.setValue(exprName, currentValue);
		}
	};
	const addEmotionState = (emotionName, state) => {
		emotionStates.set(emotionName, state);
	};
	const removeEmotionState = (emotionName) => {
		emotionStates.delete(emotionName);
	};
	const dispose = () => {
		clearResetTimeout();
	};
	return {
		currentEmotion,
		isTransitioning,
		setEmotion,
		setEmotionWithResetAfter,
		update,
		addEmotionState,
		removeEmotionState,
		dispose
	};
}
//#endregion
//#region ../../node_modules/.pnpm/wlipsync@1.3.0/node_modules/wlipsync/dist/wlipsync-single.js
var A = "data:application/wasm;base64,AGFzbQEAAAABbRBgAAF/YAAAYAJ/fwBgBn9/f39/fwBgA39/fwBgAn9/AX1gA39/fQBgB39/f39/f38Bf2ABfwBgAX8Bf2AFf39/f38AYAR/f39/AGAFf39/f30AYAZ/f31/f38AYAZ/f319fX8AYAV/f399fwACDwEDZW52Bm1lbW9yeQIABAMdHAEBBwEACAAAAAkKBAsMBAINDg8FBgIGBQMDAwIGlgEXfwFB0L0OC38AQfi4BAt/AEGguQQLfwBBkDgLfwBBwDgLfwBBkAgLfwBBgAgLfwBBjAgLfwBB9LgEC38AQfA4C38AQfC4BAt/AEGguQoLfwBB0LkKC38AQYAIC38AQdC9Cgt/AEHQvQoLfwBB0L0OC38AQYAIC38AQdC9Dgt/AEGAgBALfwBBAAt/AEEBC38AQYCABAsHpAYyEV9fd2FzbV9jYWxsX2N0b3JzAAAMbG9hZF9wcm9maWxlAAIHcHJvZmlsZQMBDnByb2ZpbGVNZmNjUmF3AwIScHJlY29tcHV0ZV9wcm9maWxlAAMMcHJvZmlsZU1lYW5zAwMNcHJvZmlsZVN0ZERldgMEC3Byb2ZpbGVNZmNjAwUQZ2V0X3Byb2ZpbGVfcHRycwAEC3Byb2ZpbGVQdHJzAwYJc2V0X2lucHV0AAUQb3V0cHV0U2FtcGxlUmF0ZQMHEGlucHV0U2FtcGxlQ291bnQDCBBnZXRfaW5wdXRfYnVmZmVyAAYLaW5wdXRCdWZmZXIDCRVnZXRfaW5wdXRfYnVmZmVyX3NpemUABw5nZXRfdm9sdW1lX3B0cgAIBnZvbHVtZQMKB2V4ZWN1dGUACRBjb3B5X3JpbmdfYnVmZmVyAAoKcm1zX3ZvbHVtZQAXD2xvd19wYXNzX2ZpbHRlcgAREWRvd25fc2FtcGxlX2V4YWN0AAwLZG93bl9zYW1wbGUADQxwcmVfZW1waGFzaXMAFg5oYW1taW5nX3dpbmRvdwAPCW5vcm1hbGl6ZQAUA2ZmdAAOD21lbF9maWx0ZXJfYmFuawASC3Bvd2VyX3RvX2RiABUDZGN0AAsHbWZjY091dAMLBnNjb3JlcwMMEmNhbGNfbDFub3JtX3Njb3JlcwAZEmNhbGNfbDJub3JtX3Njb3JlcwAaHWNhbGNfY29zaW5lX3NpbWlsYXJpdHlfc2NvcmVzABgQbm9ybWFsaXplX3Njb3JlcwAbFGxvd19wYXNzX2ZpbHRlcl9pbXBsABANZ2V0X21heF92YWx1ZQATDF9fZHNvX2hhbmRsZQMNCl9fZGF0YV9lbmQDDgtfX3N0YWNrX2xvdwMPDF9fc3RhY2tfaGlnaAMQDV9fZ2xvYmFsX2Jhc2UDEQtfX2hlYXBfYmFzZQMSCl9faGVhcF9lbmQDEw1fX21lbW9yeV9iYXNlAxQMX190YWJsZV9iYXNlAxUVX193YXNtX2ZpcnN0X3BhZ2VfZW5kAxYSX193YXNtX2luaXRfbWVtb3J5AAEIAQEMAQEK7FccAgALDgBBkAhBAEHAtQr8CwALRQBBkLkEIAY2AgBBjLkEIAU2AgBBiLkEIAQ2AgBBhLkEIAM2AgBBgLkEIAI2AgBB/LgEIAE2AgBB+LgEIAA2AgBBoLkEC8QgAil/H30CQAJAQYi5BCgCACIEQQBKBEBBuDhCADcDAEGwOEIANwMAQag4QgA3AwBBoDhCADcDAEGYOEIANwMAQZA4QgA3AwBBwDhCADcDAEHIOEIANwMAQdA4QgA3AwBB2DhCADcDAEHgOEIANwMAQeg4QgA3AwAgBEEDcSECIARBAWsiBUEDTwRAIARB/P///wdxIQNBkAghAANAIABBADYCACAAQZABakEANgIAIABB4ABqQQA2AgAgAEEwakEANgIAIABBwAFqIQAgAyABQQRqIgFHDQALCyACBEAgAUEwbEGQCGohAANAIABBADYCACAAQTBqIQAgAkEBayICDQALCyAEQQNxIQJBACEBIAVBA08EQCAEQfz///8HcSEDQaQJIQADQCAAQQA2AgAgAEEwa0EANgIAIABB4ABrQQA2AgAgAEGQAWtBADYCACAAQcABaiEAIAMgAUEEaiIBRw0ACwsgAgRAIAFBMGxBlAhqIQADQCAAQQA2AgAgAEEwaiEAIAJBAWsiAg0ACwsgBEEDcSECQQAhASAFQQNPBEAgBEH8////B3EhA0GoCSEAA0AgAEEANgIAIABBMGtBADYCACAAQeAAa0EANgIAIABBkAFrQQA2AgAgAEHAAWohACADIAFBBGoiAUcNAAsLIAIEQCABQTBsQZgIaiEAA0AgAEEANgIAIABBMGohACACQQFrIgINAAsLIARBA3EhAkEAIQEgBUEDTwRAIARB/P///wdxIQNBrAkhAANAIABBADYCACAAQTBrQQA2AgAgAEHgAGtBADYCACAAQZABa0EANgIAIABBwAFqIQAgAyABQQRqIgFHDQALCyACBEAgAUEwbEGcCGohAANAIABBADYCACAAQTBqIQAgAkEBayICDQALCyAEQQNxIQJBACEBIAVBA08EQCAEQfz///8HcSEDQbAJIQADQCAAQQA2AgAgAEEwa0EANgIAIABB4ABrQQA2AgAgAEGQAWtBADYCACAAQcABaiEAIAMgAUEEaiIBRw0ACwsgAgRAIAFBMGxBoAhqIQADQCAAQQA2AgAgAEEwaiEAIAJBAWsiAg0ACwsgBEEDcSECQQAhASAFQQNPBEAgBEH8////B3EhA0G0CSEAA0AgAEEANgIAIABBMGtBADYCACAAQeAAa0EANgIAIABBkAFrQQA2AgAgAEHAAWohACADIAFBBGoiAUcNAAsLIAIEQCABQTBsQaQIaiEAA0AgAEEANgIAIABBMGohACACQQFrIgINAAsLIARBA3EhAkEAIQEgBUEDTwRAIARB/P///wdxIQNBuAkhAANAIABBADYCACAAQTBrQQA2AgAgAEHgAGtBADYCACAAQZABa0EANgIAIABBwAFqIQAgAyABQQRqIgFHDQALCyACBEAgAUEwbEGoCGohAANAIABBADYCACAAQTBqIQAgAkEBayICDQALCyAEQQNxIQJBACEBIAVBA08EQCAEQfz///8HcSEDQbwJIQADQCAAQQA2AgAgAEEwa0EANgIAIABB4ABrQQA2AgAgAEGQAWtBADYCACAAQcABaiEAIAMgAUEEaiIBRw0ACwsgAgRAIAFBMGxBrAhqIQADQCAAQQA2AgAgAEEwaiEAIAJBAWsiAg0ACwsgBEEDcSECQQAhASAFQQNPBEAgBEH8////B3EhA0HACSEAA0AgAEEANgIAIABBMGtBADYCACAAQeAAa0EANgIAIABBkAFrQQA2AgAgAEHAAWohACADIAFBBGoiAUcNAAsLIAIEQCABQTBsQbAIaiEAA0AgAEEANgIAIABBMGohACACQQFrIgINAAsLIARBA3EhAkEAIQEgBUEDTwRAIARB/P///wdxIQNBxAkhAANAIABBADYCACAAQTBrQQA2AgAgAEHgAGtBADYCACAAQZABa0EANgIAIABBwAFqIQAgAyABQQRqIgFHDQALCyACBEAgAUEwbEG0CGohAANAIABBADYCACAAQTBqIQAgAkEBayICDQALCyAEQQNxIQJBACEBIAVBA08EQCAEQfz///8HcSEDQcgJIQADQCAAQQA2AgAgAEEwa0EANgIAIABB4ABrQQA2AgAgAEGQAWtBADYCACAAQcABaiEAIAMgAUEEaiIBRw0ACwsgAgRAIAFBMGxBuAhqIQADQCAAQQA2AgAgAEEwaiEAIAJBAWsiAg0ACwsgBEEDcSECQQAhASAFQQNPBEAgBEH8////B3EhA0HMCSEAA0AgAEEANgIAIABBMGtBADYCACAAQeAAa0EANgIAIABBkAFrQQA2AgAgAEHAAWohACADIAFBBGoiAUcNAAsLIAIEQCABQTBsQbwIaiEAA0AgAEEANgIAIABBMGohACACQQFrIgINAAsLQYy5BCgCACIFQTBsIRJDAACAPyAFspUhK0G8OCoCACE8Qbg4KgIAIT1BtDgqAgAhPkGwOCoCACE/Qaw4KgIAIUBBqDgqAgAhQUGkOCoCACE4QaA4KgIAITlBnDgqAgAhOkGYOCoCACE7QZQ4KgIAISxBkDgqAgAhKUGguQQhAwNAAkAgBUEATARAIAZBDGwiAUELaiEHIAFBCmohCCABQQlqIQkgAUEIaiEKIAFBB2ohCyABQQZqIQwgAUEFaiENIAFBBGohDiABQQNyIQ8gAUECciEQIAFBAXIhEQwBCyAGQQxsIgFBAnQiE0GQCGogAUELaiIHQQJ0IhVBkAhqIRYgAUEKaiIIQQJ0IhdBkAhqIRggAUEJaiIJQQJ0IhlBkAhqIRogAUEIaiIKQQJ0IhtBkAhqIRwgAUEHaiILQQJ0Ih1BkAhqIR4gAUEGaiIMQQJ0Ih9BkAhqISAgAUEFaiINQQJ0IiFBkAhqISIgAUEEaiIOQQJ0IiNBkAhqISQgAUEDciIPQQJ0IiVBkAhqISYgAUECciIQQQJ0IgBBkAhqIScgAUEBciIRQQJ0IgJBkAhqIBMqApAIISogFSoCkAghLSAXKgKQCCEuIBkqApAIIS8gGyoCkAghMCAdKgKQCCExIB8qApAIITIgISoCkAghMyAjKgKQCCE0ICUqApAIITUgACoCkAghNiACKgKQCCE3IAMhACAFIQIDQCAqIAAqAgCSISogLSAAQSxqKgIAkiEtIC4gAEEoaioCAJIhLiAvIABBJGoqAgCSIS8gMCAAQSBqKgIAkiEwIDEgAEEcaioCAJIhMSAyIABBGGoqAgCSITIgMyAAQRRqKgIAkiEzIDQgAEEQaioCAJIhNCA1IABBDGoqAgCSITUgNiAAQQhqKgIAkiE2IDcgAEEEaioCAJIhNyAAQTBqIQAgAkEBayICDQALIDc4AgAgKjgCACAnIDY4AgAgJiA1OAIAICQgNDgCACAiIDM4AgAgICAyOAIAIB4gMTgCACAcIDA4AgAgGiAvOAIAIBggLjgCACAWIC04AgAgPCEtID0hLiA+IS8gPyEwIEAhMSBBITIgOCEzIDkhNCA6ITUgOyE2ICwhNyApISoLIBFBAnQiAiACKgKQCCArlCJDOAKQCCAQQQJ0IgIgAioCkAggK5QiRDgCkAggAUECdCICIAIqApAIICuUIkU4ApAIIA9BAnQiAiACKgKQCCArlCJGOAKQCCAOQQJ0IgIgAioCkAggK5QiRzgCkAggDUECdCICIAIqApAIICuUIkI4ApAIIAxBAnQiAiACKgKQCCArlCI4OAKQCCALQQJ0IgIgAioCkAggK5QiOTgCkAggCkECdCICIAIqApAIICuUIjo4ApAIIAlBAnQiAiACKgKQCCArlCI7OAKQCCAIQQJ0IgIgAioCkAggK5QiLDgCkAggB0ECdCICIAIqApAIICuUIik4ApAIIAMgEmohAyAtICmSIjwhLSAuICySIj0hLiAvIDuSIj4hLyAwIDqSIj8hMCAxIDmSIkAhMSAyIDiSIkEhMiAzIEKSIjghMyA0IEeSIjkhNCA1IEaSIjohNSA2IESSIjshNiA3IEOSIiwhNyAqIEWSIikhKiAEIAZBAWoiBkcNAAsMAQtBqDhCADcDAEGgOEIANwMAQZg4QgA3AwBBkDhCADcDAEHAOEIANwMAQcg4QgA3AwBB0DhCADcDAEHYOEIANwMAQeA4QgA3AwBB6DhCADcDAAwBC0G8OCA8OAIAQbg4ID04AgBBtDggPjgCAEGwOCA/OAIAQaw4IEA4AgBBqDggQTgCAEGkOCA4OAIAQaA4IDk4AgBBnDggOjgCAEGYOCA7OAIAQZQ4ICw4AgBBkDggKTgCAAtBkLkEKAIARQRAQbg4QgA3AwBBsDhCADcDAEGoOEIANwMAQaA4QgA3AwBBmDhCADcDAEGQOEIANwMAQeg4QoCAgPyDgIDAPzcDAEHgOEKAgID8g4CAwD83AwBB2DhCgICA/IOAgMA/NwMAQdA4QoCAgPyDgIDAPzcDAEHIOEKAgID8g4CAwD83AwBBwDhCgICA/IOAgMA/NwMADwtBvDggPCAEsiIqlSJCOAIAQbg4ID0gKpUiPDgCAEG0OCA+ICqVIj04AgBBsDggPyAqlSI+OAIAQaw4IEAgKpUiPzgCAEGoOCBBICqVIkA4AgBBpDggOCAqlSJBOAIAQaA4IDkgKpUiODgCAEGcOCA6ICqVIjk4AgBBmDggOyAqlSI6OAIAQZQ4ICwgKpUiOzgCAEGQOCApICqVOAIAQYy5BCgCACEDAkAgBEEATA0AQQAhBiADQQBMDQAgA0EwbCEFQcA4KgIAIS1BkDgqAgAhLEHsOCoCACEuQeg4KgIAIS9B5DgqAgAhMEHgOCoCACExQdw4KgIAITJB2DgqAgAhM0HUOCoCACE0QdA4KgIAITVBzDgqAgAhNkHIOCoCACE3QcQ4KgIAISpBoLkEIQEDQCADIQIgASEAA0AgACoCACAskyIpICmUIC2SIS0gAEEsaioCACBCkyIpICmUIC6SIS4gAEEoaioCACA8kyIpICmUIC+SIS8gAEEkaioCACA9kyIpICmUIDCSITAgAEEgaioCACA+kyIpICmUIDGSITEgAEEcaioCACA/kyIpICmUIDKSITIgAEEYaioCACBAkyIpICmUIDOSITMgAEEUaioCACBBkyIpICmUIDSSITQgAEEQaioCACA4kyIpICmUIDWSITUgAEEMaioCACA5kyIpICmUIDaSITYgAEEIaioCACA6kyIpICmUIDeSITcgAEEEaioCACA7kyIpICmUICqSISogAEEwaiEAIAJBAWsiAg0ACyABIAVqIQEgBkEBaiIGIARHDQALQew4IC44AgBB6DggLzgCAEHkOCAwOAIAQeA4IDE4AgBB3DggMjgCAEHYOCAzOAIAQdQ4IDQ4AgBB0DggNTgCAEHMOCA2OAIAQcg4IDc4AgBBxDggKjgCAEHAOCAtOAIAQYy5BCgCACEDC0MAAIA/IAMgBGyylSEsQVAhAANAIABB8DhqIgMgAyoCACAslCIpICkgKbxBgICABGtBAXVBgICAgAJqviIplSApkkMAAAA/lCIplSApkkMAAAA/lDgCACAAQQRqIgANAAsLBQBBgAgLOgBBjAggADYCAEH0uARB/LgEKAIAsiAAspRB+LgEKAIAspVDAAAAP5JDAABAS5JDAABAy5L8ADYCAAsFAEHwOAsGAEGAgAELBgBB8LgEC70GAgl/BX0jACIBIQggAUH0uAQoAgAiAUECdEEPakFwcSIDayICJABBgLkEKAIAIQVB+LgEKAIAIQQgAkHwOCAAIAFrQYCAAWpBgIABIAEQCkHwuAQgAiABEBc4AgAgBEECbSEGIAIgA2siACQAAkAgBEGMCCgCACIDTgRAIAIgASADsiAGskMAAPpDQQEQESACIAAgAUEBEAwMAQsgAyADIARtIgcgBGxGBEAgAiABIAOyIAayQwAA+kMgBxARIAIgACABIAdtIgEgBxAMDAELIAIgASADsiIKIAayQwAA+kNBARARIAIgASAAIAGyIAogBLKVIgqVu0QAAAAAAAA4Q6BEAAAAAAAAOMOg/AIiASAKEA0LIAAgAUPsUXg/EBYgACABEA8gACABQwAAgD8QFCAAIAFBAnRBD2pBcHFrIgIkACAAIAIgARAOIAIgBUECdEEPakFwcSIDayIAJAAgAiABIAAgBLIgBRASIAAgBRAVIAAgA2siASQAIAAgASAFEAsCQEGIuQQoAgAiAEEATA0AIABBAnQiAkUNAEGguQogAUEEaiAC/AoAAAsCQAJAAkACQEGEuQQoAgAOAgABAgtBoLkKQZAIQZA4QcA4QdC5CiAAEBkMAgtBoLkKQZAIQZA4QcA4QdC5CiAAEBoMAQtBoLkKQZAIQZA4QcA4QdC5CiAAEBgLQQAhAUHQuQpBiLkEKAIAEBtBiLkEKAIAIgBBAEwEQCAIJABBfw8LIABBA3EhBAJAIABBBEkEQEF/IQJDAACAvyEKDAELIABB/P///wdxIQNBfyECQwAAgL8hCkHQuQohAANAIABBDGoqAgAiCyAAQQhqKgIAIgwgAEEEaioCACINIAAqAgAiDiAKIAogDl0iBRsiCiAKIA1dIgYbIgogCiAMXSIHGyIKIAogC10iCRshCiABQQNqIAFBAmogAUEBaiABIAIgBRsgBhsgBxsgCRshAiAAQRBqIQAgAUEEaiIBIANHDQALCyAEBEAgAUECdEHQuQpqIQADQCAAKgIAIgsgCiAKIAtdIgMbIQogASACIAMbIQIgAEEEaiEAIAFBAWohASAEQQFrIgQNAAsLIAgkACACC0wBAX8gAyACIANwIgNrIgIgBCACIARIGyIFQQJ0IgIEQCAAIAEgA0ECdGogAvwKAAALIAQgBWtBAnQiAwRAIAAgAmogASAD/AoAAAsLtgECBH0DfyACBEBEGC1EVPshCUAgArijtkOD+SI+lCEFA0AgBSAHs5QhBkMAAAAAIQQgACEIQQAhCQNAQwAAAD8gBiAJs0MAAAA/kpRDAACAPpIiA0MAAEDLIAOTQwAAQEuSkiIDi5MgA5QiA4tDZWJlQpRDZ6dGQZIgA5QgCCoCAJQgBJIhBCAIQQRqIQggAiAJQQFqIglHDQALIAEgB0ECdGogBDgCACAHQQFqIgcgAkcNAAsLC+QBAQh/AkAgAkUNACACQQNxIQYgAkEETwRAIANBAnQhByADQQN0IQggA0EEdCEJIANBDGwhCiACQXxxIQsgASECIAAhBANAIAIgBCoCADgCACACQQRqIAQgB2oqAgA4AgAgAkEIaiAEIAhqKgIAOAIAIAJBDGogBCAKaioCADgCACACQRBqIQIgBCAJaiEEIAsgBUEEaiIFRw0ACwsgBkUNACADQQJ0IQcgASAFQQJ0aiECIAAgAyAFbEECdGohBANAIAIgBCoCADgCACAEIAdqIQQgAkEEaiECIAZBAWsiBg0ACwsLhQECAn8CfSADBEAgAUEBayEGQQAhAQNAIAIgACAEIAGzlCIHu0QAAAAAAADgv6BEAAAAAAAAOEOgRAAAAAAAADjDoPwCIgUgBiAFIAZIG0ECdGoqAgAgACAFQQJ0aioCACIIkyAHIAWyk5QgCJI4AgAgAkEEaiECIAMgAUEBaiIBRw0ACwsLoAgDEX8GfQJ8IwAgAkECdCIGQQ9qQXBxIgNrIgcgA2siCSELIAIEQAJAIAJnIgNBH0cEQCAGBEAgCUEAIAb8CwALQR8gA2siBkF8cSEIIAZBA3EhCiADQRxrQQNJIQwDQEEAIQVBACEDIAxFBEADQCAEIANBA2p2QQFxIAQgA0ECanZBAXRBAnEgBCADQQFqdkEBcSAEIAN2QQF0QQJxIAVBAnRyckECdHJyIQUgA0EEaiIDIAhHDQALCyAKBEAgCiEGA0AgBCADdkEBcSAFQQF0ciEFIANBAWohAyAGQQFrIgYNAAsLIAcgBEECdGogACAFQQJ0aioCADgCACAEQQFqIgQgAkcNAAsMAQsgACoCACEUIAJBAnQiAARAIAlBACAA/AsACyACQQdxIQQgAkEITwRAIAJBeHEhACAHIQMDQCADIBQ4AgAgA0EcaiAUOAIAIANBGGogFDgCACADQRRqIBQ4AgAgA0EQaiAUOAIAIANBDGogFDgCACADQQhqIBQ4AgAgA0EEaiAUOAIAIANBIGohAyAAIAVBCGoiBUcNAAsLIARFDQAgByAFQQJ0aiEDA0AgAyAUOAIAIANBBGohAyAEQQFrIgQNAAsLIAsgAkEBdiIFQQJ0QQ9qQXBxIgBrIgwgAGshDSACQQFHBEBEAAAAAAAA8D8gArijIRsgDCEDIA0hBANAIARDAAAAPyAaRBgtRFT7IRnAoiAborZDg/kiPpQiFEMAAEDLIBSTQwAAQEuSkiIVi5MgFZQiFYtDZWJlQpRDZ6dGQZIgFZQ4AgAgA0MAAAA/IBRDAACAPpIiFEMAAEDLIBSTQwAAQEuSkiIUi5MgFJQiFItDZWJlQpRDZ6dGQZIgFJQ4AgAgA0EEaiEDIARBBGohBCAaRAAAAAAAAPA/oCEaIAVBAWsiBQ0AC0EBIQgDQCAIIgBBAXQhCCAAQQBKBEAgAEEDdCEOIABBAnQhDyACIAhodkECdCERQQAhECAHIQogCSELA0AgCiEDIAshBEEAIQUgACEGA0AgBCAFIA1qKgIAIhQgAyAPaiISKgIAIhWUIAUgDGoqAgAiFiAEIA9qIhMqAgAiF5SSIhggBCoCACIZkjgCACADIBYgFZQgFCAXlJMiFCADKgIAIhWSOAIAIBMgGSAYkzgCACASIBUgFJM4AgAgA0EEaiEDIARBBGohBCAFIBFqIQUgBkEBayIGDQALIAogDmohCiALIA5qIQsgCCAQaiIQIAJJDQALCyACIAhLDQALCwNAIAEgCSoCACIUIBSUIAcqAgAiFCAUlJIiFCAUIBS8QYCAgARrQQF1QYCAgIACar4iFJUgFJJDAAAAP5QiFJUgFJJDAAAAP5Q4AgAgB0EEaiEHIAlBBGohCSABQQRqIQEgAkEBayICDQALCwuWAQICfQF/IAFBAEoEQEMAAIA/IAFBAWuzlSEDA0AgACAAKgIAQwAAAD8gBLMgA5S7RBgtRFT7IRlAorZDg/kiPpRDAACAPpIiAkMAAEDLIAKTQwAAQEuSkiICi5MgApQiAkMfheu+lCACi0NlYmVClENnp0ZBkpRDcT0KP5KUOAIAIABBBGohACABIARBAWoiBEcNAAsLC5sCAwN9Bn8BfCAEQQJOBEAgBEECbSELIANBBGohCiAFQQJ0IQwgAyAEQQJ0aiENIAK7RBgtRFT7IRlAoiEPIARBAWuzQwAAAD+UIQgDQCABIAUgCSAFb2sgBW8iBCAJaiIDSgRAIAJDAAAAPyAPIAmzIAiTu6K2IgdDg/kiPpQiBkMAAEDLIAaTQwAAQEuSkiIGi5MgBpQiBpQgBotDZWJlQpRDZ6dGQZKUIgYgBpIhBiAEQQJ0IQRDAACAPyAHlSEHA0AgACAEaiIOIAYgBCAKaioCACAEIA1qKgIAkpQgB5QgDioCAJI4AgAgBCAMaiEEIAMgBWoiAyABSA0ACwsgCkEIaiEKIABBBGohACAJQQFqIgkgC0cNAAsLC48DAwh/AX0BfCMAIAJDZmZGQJQgBJVDAABAS5JDAABAy5L8ACIIQQFxIgogCGoiByABakECdEEPakFwcWshBiAHQQJ0IgkEQCAGQQAgCfwLAAsgAUECdCILBEAgBiAJaiAAIAv8CgAACyAHQQJOBEAgB0ECbSELIAYgCEECdCAKQQJ0amohCiAGQQRqIQggBUECdCEMIAdBAWuzQwAAAD+UIQ4gAyAEkyAClSICu0QYLURU+yEZQKIhDyACIAKSIQJBACEHA0AgASAFIAcgBW9rIAVvIgYgB2oiCUoEQCACQwAAAD8gDyAHsyAOk7uitiIDQ4P5Ij6UIgRDAABAyyAEk0MAAEBLkpIiBIuTIASUIgSUIASLQ2ViZUKUQ2enRkGSlCEEIAZBAnQhBkMAAIA/IAOVIQMDQCAAIAZqIg0gBCAGIAhqKgIAIAYgCmoqAgCSlCADlCANKgIAkjgCACAGIAxqIQYgBSAJaiIJIAFIDQALCyAIQQhqIQggAEEEaiEAIAdBAWoiByALRw0ACwsLuAQCCX0FfyAEQQBKBEAgA0PnPjs6lEMAAIA/krwiD0EXdbJDq6oAw5IgD0H///8DcUGAgID8A3K+IgVDq6qqvpRDAAAAQJIgBZSSIARBAWqzlSEHIABBBGohEEMAAIA/IANDAAAAP5QgAUEBdrOVIgqVIQgDQCAOQQFqIQ9DAAAAACEDIAcgDrOUIgVDAAD+QpL8ACIAQRd0vkMAAC9ElCAFQf8AIABrspIiBUPQ9a0+lEMYBSk/kiAFlEMAAIA/kpQiBkMAAC/EkiILIAiUQwAAAD+SQwAAQEuSQwAAQMuS/AAiASAHIA5BAmqzlCIFQwAA/kKS/AAiAEEXdL5DAAAvRJQgBUH/ACAAa7KSIgVD0PWtPpRDGAUpP5IgBZRDAACAP5KUIgVDAAAvxJIiDCAIlEMAAAC/kkMAAEBLkkMAAEDLkvwAIhFIBEAgByAPs5QiA0MAAP5CkvwAIgBBF3S+QwAAL0SUIANB/wAgAGuykiIDQ9D1rT6UQxgFKT+SIAOUQwAAgD+SlCIDQwAAL8SSIAiUQwAAQEuSQwAAQMuS/AAhEiAQIAFBAnRqIQBDAACAPyAFIAaTlSEJQwAAgD8gBSADk5UhDUMAAIA/IAMgBpOVIQZDAAAAACEDA0AgACoCACAKIAFBAWoiAbKUIgUgC5MgBpQgDCAFkyANlCABIBJIG5QgCSAJkpQgA5IhAyAAQQRqIQAgASARRw0ACwsgAiAOQQJ0aiADOAIAIA8iDiAERw0ACwsLpQECAX0DfyABQQBMBEBDAAAAAA8LIAFBA3EhBAJAIAFBBEkEQAwBCyABQfz///8HcSEFIAAhAQNAIAFBDGoqAgCLIAFBCGoqAgCLIAFBBGoqAgCLIAIgASoCAIuXl5eXIQIgAUEQaiEBIAUgA0EEaiIDRw0ACwsgBARAIAAgA0ECdGohAQNAIAIgASoCAIuXIQIgAUEEaiEBIARBAWsiBA0ACwsgAgupAgIEfwJ9AkAgAUEATA0AIAFBA3EhBAJAIAFBBEkEQAwBCyABQfz///8HcSEGIAAhAwNAIANBDGoqAgCLIANBCGoqAgCLIANBBGoqAgCLIAcgAyoCAIuXl5eXIQcgA0EQaiEDIAYgBUEEaiIFRw0ACwsgBARAIAAgBUECdGohAwNAIAcgAyoCAIuXIQcgA0EEaiEDIARBAWsiBA0ACwsgB0OVv9YzXQ0AQQAhBCABQQFHBEBDAACAPyAHlSEIIAFB/v///wdxIQUgACEDA0AgAyACIAMqAgCUIAiUOAIAIANBBGoiBiACIAYqAgCUIAiUOAIAIANBCGohAyAFIARBAmoiBEcNAAsLIAFBAXFFDQAgACAEQQJ0aiIAIAIgACoCAJQgB5U4AgALC1wCAX8BfSABBEADQCAAIAAoAgAiAkEXdbJDq6oAw5IgAkH///8DcUGAgID8A3K+IgNDq6qqvpRDAAAAQJIgA5SSQ8KoQECUOAIAIABBBGohACABQQFrIgENAAsLC6EBAgJ/AX0CQCABQQBMDQAgASEDIAFBAXEEQCAAIAFBAnRqIgMgAyoCACADQQRrKgIAIAKUkzgCACABQQFrIQMLIAFBAUYNACADQQFqIQQgA0ECdCAAakEIayEBA0AgAUEEaiIAIAAqAgAiBSABKgIAIAKUkzgCACABQQhqIgAgACoCACAFIAKUkzgCACABQQhrIQEgBEECayIEQQFLDQALCwvmAQICfQR/AkAgAUUEQAwBCyABQQNxIQYCQCABQQRJBEAMAQsgAUF8cSEHIAAhBANAIARBDGoqAgAiAyADlCAEQQhqKgIAIgMgA5QgBEEEaioCACIDIAOUIAQqAgAiAyADlCACkpKSkiECIARBEGohBCAHIAVBBGoiBUcNAAsLIAZFDQAgACAFQQJ0aiEEA0AgBCoCACIDIAOUIAKSIQIgBEEEaiEEIAZBAWsiBg0ACwsgAiABs5UiAiACIAK8QYCAgARrQQF1QYCAgIACar4iApUgApJDAAAAP5QiApUgApJDAAAAP5QLrwICBn0DfyAFBEADQCAEIA1BAnRqIg5BADYCAEEAIQxDAAAAACEGQwAAAAAhCUMAAAAAIQcDQCABIAxqKgIAIAIgDGoqAgAiCJMgAyAMaioCACILlSIKIAAgDGoqAgAgCJMgC5UiCJQgCZIhCSAKIAqUIAeSIQcgCCAIlCAGkiEGIAxBBGoiDEEwRw0ACyAOIAkgByAHIAe8QYCAgARrQQF1QYCAgIACar4iB5UgB5JDAAAAP5QiB5UgB5JDAACAPpQgBiAGIAa8QYCAgARrQQF1QYCAgIACar4iBpUgBpJDAAAAP5QiBpUgBpKUlUMAAAAAlyIGIAaUIgYgBpQiBiAGIAaUIgYgBpQiBiAGlCIGlCAGIAaUlDgCACABQTBqIQEgDUEBaiINIAVHDQALCwuWBQICfQN/IAUEQANAIAQgCUECdGoiAkEANgIAIAIgACoCACABIAlBMGxqIggqAgCTIAMqAgCViyIGOAIAIAIgACoCBCAIKgIEkyADKgIElYsgBpIiBjgCACACIAAqAgggCCoCCJMgAyoCCJWLIAaSIgY4AgAgAiAAKgIMIAgqAgyTIAMqAgyViyAGkiIGOAIAIAIgACoCECAIKgIQkyADKgIQlYsgBpIiBjgCACACIAAqAhQgCCoCFJMgAyoCFJWLIAaSIgY4AgAgAiAAKgIYIAgqAhiTIAMqAhiViyAGkiIGOAIAIAIgACoCHCAIKgIckyADKgIclYsgBpIiBjgCACACIAAqAiAgCCoCIJMgAyoCIJWLIAaSIgY4AgAgAiAAKgIkIAgqAiSTIAMqAiSViyAGkiIGOAIAIAIgACoCKCAIKgIokyADKgIolYsgBpIiBjgCAAJAIAAqAiwgCCoCLJMgAyoCLJWLIAaSQ6uqqj2UIgZDAAAAAF9FBEAgBiAGj5ND6v9TQJQiB0H/ACAHQwAA/kKS/AAiCGuykiIHQ9D1rT6UQxgFKT+SIAeUQwAAgD+SIAhBF3S+lCEHIAb8ASIIBEBDAAAgQSEGA0AgByAGQwAAgD8gCEEBcRuUIQcgCEEBSyAGIAaUIQYgCEEBdiEIDQALC0MAAIA/IAeVIQcMAQsgBowiBiAGj5ND6v9TQJQiB0H/ACAHQwAA/kKS/AAiCGuykiIHQ9D1rT6UQxgFKT+SIAeUQwAAgD+SIAhBF3S+lCEHIAb8ASIIRQ0AQwAAIEEhBgNAIAcgBkMAAIA/IAhBAXEblCEHIAhBAUsgBiAGlCEGIAhBAXYhCA0ACwsgAiAHOAIAIAlBAWoiCSAFRw0ACwsL9gUCAn0DfyAFBEADQCAEIAlBAnRqIgJBADYCACACIAAqAgAgASAJQTBsaiIIKgIAkyADKgIAlSIGIAaUIgY4AgAgAiAGIAAqAgQgCCoCBJMgAyoCBJUiBiAGlJIiBjgCACACIAYgACoCCCAIKgIIkyADKgIIlSIGIAaUkiIGOAIAIAIgBiAAKgIMIAgqAgyTIAMqAgyVIgYgBpSSIgY4AgAgAiAGIAAqAhAgCCoCEJMgAyoCEJUiBiAGlJIiBjgCACACIAYgACoCFCAIKgIUkyADKgIUlSIGIAaUkiIGOAIAIAIgBiAAKgIYIAgqAhiTIAMqAhiVIgYgBpSSIgY4AgAgAiAGIAAqAhwgCCoCHJMgAyoCHJUiBiAGlJIiBjgCACACIAYgACoCICAIKgIgkyADKgIglSIGIAaUkiIGOAIAIAIgBiAAKgIkIAgqAiSTIAMqAiSVIgYgBpSSIgY4AgAgAiAGIAAqAiggCCoCKJMgAyoCKJUiBiAGlJIiBjgCAAJAIAYgACoCLCAIKgIskyADKgIslSIGIAaUkkOrqqo9lCIGIAYgBrxBgICABGtBAXVBgICAgAJqviIGlSAGkkMAAAA/lCIGlSAGkkMAAAA/lCIGQwAAAABfRQRAIAYgBo+TQ+r/U0CUIgdB/wAgB0MAAP5CkvwAIghrspIiB0PQ9a0+lEMYBSk/kiAHlEMAAIA/kiAIQRd0vpQhByAG/AEiCARAQwAAIEEhBgNAIAcgBkMAAIA/IAhBAXEblCEHIAhBAUsgBiAGlCEGIAhBAXYhCA0ACwtDAACAPyAHlSEHDAELIAaMIgYgBo+TQ+r/U0CUIgdB/wAgB0MAAP5CkvwAIghrspIiB0PQ9a0+lEMYBSk/kiAHlEMAAIA/kiAIQRd0vpQhByAG/AEiCEUNAEMAACBBIQYDQCAHIAZDAACAPyAIQQFxG5QhByAIQQFLIAYgBpQhBiAIQQF2IQgNAAsLIAIgBzgCACAJQQFqIgkgBUcNAAsLC6gCAgR/An0CQCABRQ0AIAFBA3EhAwJAIAFBBEkEQAwBCyABQXxxIQUgACECA0AgAkEMaioCACACQQhqKgIAIAJBBGoqAgAgAioCACAGkpKSkiEGIAJBEGohAiAFIARBBGoiBEcNAAsLIAMEQCAAIARBAnRqIQIDQCACKgIAIAaSIQYgAkEEaiECIANBAWsiAw0ACwsgBkMAAAAAX0UEQEEAIQMgAUEBRwRAQwAAgD8gBpUhByABQX5xIQQgACECA0AgAiACKgIAIAeUOAIAIAJBBGoiBSAFKgIAIAeUOAIAIAJBCGohAiAEIANBAmoiA0cNAAsLIAFBAXFFDQEgACADQQJ0aiIAIAAqAgAgBpU4AgAMAQsgAUECdCIBRQ0AIABBACAB/AsACwsLFwEAQYAICxAQBAAAEBwAAEAcAACAuwAAACYJcHJvZHVjZXJzAQxwcm9jZXNzZWQtYnkBBWNsYW5nBjIxLjEuMQB8D3RhcmdldF9mZWF0dXJlcwcrD211dGFibGUtZ2xvYmFscysTbm9udHJhcHBpbmctZnB0b2ludCsLYnVsay1tZW1vcnkrCHNpZ24tZXh0Kw9yZWZlcmVuY2UtdHlwZXMrCm11bHRpdmFsdWUrD2J1bGstbWVtb3J5LW9wdA==";
function I(A, I, g, C, B) {
	let Q = 2 / C;
	let E = Q * B;
	let i = 1 / (1 + E + .48 * E * E + .235 * E * E * E);
	let D = A - I;
	let o = (g + Q * D) * B;
	g = (g - Q * o) * i;
	return [I + (D + o) * i, g];
}
var g = { wasmModule: void 0 };
var C = class extends AudioWorkletNode {
	openCloseVelocity = 0;
	lastTimestamp = 0;
	weightVelocities = {};
	minVolume = -2.5;
	maxVolume = -1.5;
	smoothness = .05;
	volume = 0;
	weights = {};
	constructor(A, I, C = g.wasmModule) {
		super(A, "wlipsync-processor", { processorOptions: {
			wasmModule: C,
			profile: I
		} });
		for (const A of I.mfccs) {
			this.weights[A.name] = 0;
			this.weightVelocities[A.name] = 0;
		}
		this.port.onmessage = this.onMessage.bind(this);
	}
	onMessage(A) {
		const g = A.data.timestamp - this.lastTimestamp;
		this.lastTimestamp = A.data.timestamp;
		const C = Number.isNaN(A.data.volume) ? 0 : A.data.volume;
		let B = Math.log10(C);
		B = (B - this.minVolume) / (this.maxVolume - this.minVolume);
		B = Math.max(Math.min(B, 1), 0);
		[this.volume, this.openCloseVelocity] = I(this.volume, B, this.openCloseVelocity, this.smoothness, g);
		for (const C in this.weights) {
			const B = C === A.data.name ? 1 : 0;
			let Q = this.weightVelocities[C];
			[this.weights[C], Q] = I(this.weights[C], B, Q, this.smoothness, g);
			this.weightVelocities[C] = Q;
		}
	}
	get blockSize() {
		return this.parameters.get("blockSize").value;
	}
	set blockSize(A) {
		this.parameters.get("blockSize").setValueAtTime(A, this.context.currentTime);
	}
};
new TextDecoder();
g.wasmModule = await WebAssembly.compileStreaming(fetch(A));
async function E(A, I) {
	try {
		return new C(A, I);
	} catch {
		await A.audioWorklet.addModule(new URL("data:text/javascript;base64,dmFyIEI9bmV3IFdlYkFzc2VtYmx5Lk1lbW9yeSh7aW5pdGlhbDo0fSksWD17ZW52OnttZW1vcnk6Qn19O2NsYXNzIFUgZXh0ZW5kcyBBdWRpb1dvcmtsZXRQcm9jZXNzb3J7aW5wdXRCdWZmZXJJbmRleD0tMTtpbnB1dEJ1ZmZlclB0cj0tMTtpbnB1dEJ1ZmZlclNpemU9LTE7aW5wdXRCdWZmZXI9bnVsbDtsYXN0SW5kZXg9MDt2b2x1bWVQdHI9LTE7dm9sdW1lVmlldz1udWxsO21mY2NzPVtdO2V4cG9ydHM9bnVsbDtjb25zdHJ1Y3RvcihKKXtzdXBlcigpO2NvbnN0e3dhc21Nb2R1bGU6Uyxwcm9maWxlOmt9PUoucHJvY2Vzc29yT3B0aW9ucztXZWJBc3NlbWJseS5pbnN0YW50aWF0ZShTLFgpLnRoZW4oKEcpPT57Y29uc3Qgej10aGlzLmV4cG9ydHM9Ry5leHBvcnRzLEU9ay5tZmNjcy5sZW5ndGgsVz16LmxvYWRfcHJvZmlsZShrLnRhcmdldFNhbXBsZVJhdGUsay5zYW1wbGVDb3VudCxrLm1lbEZpbHRlckJhbmtDaGFubmVscyxrLmNvbXBhcmVNZXRob2QsRSxrLm1mY2NEYXRhQ291bnQsay51c2VTdGFuZGFyZGl6YXRpb24/MTowKSxUPXRoaXMubWZjY3M9ay5tZmNjcztpZighay5tZWFucyl7Y29uc3QgSz1uZXcgRGF0YVZpZXcoQi5idWZmZXIsVyxFKmsubWZjY0RhdGFDb3VudCoxMio0KTtsZXQgRj0wO2ZvcihsZXQgTiBvZiBUKWZvcihsZXQgUSBvZiBOLm1mY2NDYWxpYnJhdGlvbkRhdGFMaXN0KWZvcihsZXQgUiBvZiBRLmFycmF5KUsuc2V0RmxvYXQzMihGLFIsITApLEYrPTQ7ei5wcmVjb21wdXRlX3Byb2ZpbGUoKX1lbHNle2NvbnN0IEs9ei5nZXRfcHJvZmlsZV9wdHJzKCksRj1uZXcgRGF0YVZpZXcoQi5idWZmZXIsSywxMiksTj1uZXcgRGF0YVZpZXcoQi5idWZmZXIsRi5nZXRJbnQzMigwLCEwKSxFKjEyKjQpO2ZvcihsZXQgQT0wO0E8RTtBKyspZm9yKGxldCBIPTA7SDwxMjtIKyspTi5zZXRGbG9hdDMyKChBKjEyK0gpKjQsVFtBXS52YWx1ZXNbSF0sITApO2NvbnN0IFE9bmV3IERhdGFWaWV3KEIuYnVmZmVyLEYuZ2V0SW50MzIoNCwhMCksNDgpLFI9bmV3IERhdGFWaWV3KEIuYnVmZmVyLEYuZ2V0SW50MzIoOCwhMCksNDgpO2ZvcihsZXQgQT0wO0E8MTI7QSsrKVEuc2V0RmxvYXQzMihBKjQsay5tZWFuc1tBXSwhMCksUi5zZXRGbG9hdDMyKEEqNCxrLnN0ZERldnNbQV0sITApfXouc2V0X2lucHV0KHNhbXBsZVJhdGUpLHRoaXMuaW5wdXRCdWZmZXJQdHI9ei5nZXRfaW5wdXRfYnVmZmVyKCksdGhpcy5pbnB1dEJ1ZmZlclNpemU9ei5nZXRfaW5wdXRfYnVmZmVyX3NpemUoKSx0aGlzLmlucHV0QnVmZmVyPW5ldyBGbG9hdDMyQXJyYXkoQi5idWZmZXIsdGhpcy5pbnB1dEJ1ZmZlclB0cix0aGlzLmlucHV0QnVmZmVyU2l6ZSksdGhpcy5pbnB1dEJ1ZmZlckluZGV4PTAsdGhpcy5sYXN0SW5kZXg9MCx0aGlzLnZvbHVtZVB0cj16LmdldF92b2x1bWVfcHRyKCksdGhpcy52b2x1bWVWaWV3PW5ldyBEYXRhVmlldyhCLmJ1ZmZlcix0aGlzLnZvbHVtZVB0ciw0KX0pfXN0YXRpYyBnZXQgcGFyYW1ldGVyRGVzY3JpcHRvcnMoKXtyZXR1cm5be25hbWU6ImJsb2NrU2l6ZSIsZGVmYXVsdFZhbHVlOjUxMixtaW5WYWx1ZToxMjgsYXV0b21hdGlvblJhdGU6ImstcmF0ZSJ9XX1wcm9jZXNzKEosUyxrKXtjb25zdCBHPUpbMF1bMF07aWYoIUcpcmV0dXJuITA7aWYodGhpcy5pbnB1dEJ1ZmZlckluZGV4PT09LTEpcmV0dXJuITA7Zm9yKGxldCB6PTA7ejxHLmxlbmd0aDt6KyspdGhpcy5pbnB1dEJ1ZmZlclt0aGlzLmlucHV0QnVmZmVySW5kZXhdPUdbel0sdGhpcy5pbnB1dEJ1ZmZlckluZGV4PSh0aGlzLmlucHV0QnVmZmVySW5kZXgrMSkldGhpcy5pbnB1dEJ1ZmZlclNpemU7aWYoKHRoaXMuaW5wdXRCdWZmZXJJbmRleCt0aGlzLmlucHV0QnVmZmVyU2l6ZS10aGlzLmxhc3RJbmRleCkldGhpcy5pbnB1dEJ1ZmZlclNpemU9PT1rLmJsb2NrU2l6ZVswXSl7Y29uc3Qgej10aGlzLmV4cG9ydHMuZXhlY3V0ZSh0aGlzLmlucHV0QnVmZmVySW5kZXgpLEU9dGhpcy52b2x1bWVWaWV3LmdldEZsb2F0MzIoMCwhMCk7dGhpcy5wb3J0LnBvc3RNZXNzYWdlKHt0aW1lc3RhbXA6Y3VycmVudFRpbWUsaW5kZXg6eixuYW1lOnRoaXMubWZjY3Nbel0ubmFtZSx2b2x1bWU6RX0pLHRoaXMubGFzdEluZGV4PXRoaXMuaW5wdXRCdWZmZXJJbmRleH1yZXR1cm4hMH19cmVnaXN0ZXJQcm9jZXNzb3IoIndsaXBzeW5jLXByb2Nlc3NvciIsVSk7Cg==", import.meta.url));
		return new C(A, I);
	}
}
var lip_sync_profile_default = {
	jsonPath: "/home/steamvr/projects/wLipSync/www/profile.json",
	mfccNum: 12,
	mfccDataCount: 12,
	melFilterBankChannels: 30,
	targetSampleRate: 16e3,
	sampleCount: 1024,
	useStandardization: false,
	compareMethod: 2,
	mfccs: [
		{
			"name": "A",
			"mfccCalibrationDataList": [
				{ "array": [
					94.40318298339844,
					.32245922088623047,
					-65.5116195678711,
					-29.537851333618164,
					4.888294219970703,
					14.523965835571289,
					-32.6411247253418,
					1.6505765914916992,
					-9.960077285766602,
					-5.7025322914123535,
					-11.886154174804688,
					-24.35236358642578
				] },
				{ "array": [
					94.40318298339844,
					.32245922088623047,
					-65.5116195678711,
					-29.537851333618164,
					4.888294219970703,
					14.523965835571289,
					-32.6411247253418,
					1.6505765914916992,
					-9.960077285766602,
					-5.7025322914123535,
					-11.886154174804688,
					-24.35236358642578
				] },
				{ "array": [
					102.16287231445312,
					-3.3587560653686523,
					-65.58428192138672,
					-25.24440574645996,
					3.224522590637207,
					12.005892753601074,
					-29.293079376220703,
					.6378564834594727,
					-10.817683219909668,
					-1.3263540267944336,
					-14.543159484863281,
					-24.169780731201172
				] },
				{ "array": [
					99.35592651367188,
					-3.681424140930176,
					-65.20439910888672,
					-23.45950698852539,
					6.205645561218262,
					14.96288013458252,
					-29.882709503173828,
					.6733551025390625,
					-7.077619552612305,
					-3.5570802688598633,
					-14.427347183227539,
					-23.340003967285156
				] },
				{ "array": [
					99.35592651367188,
					-3.681424140930176,
					-65.20439910888672,
					-23.45950698852539,
					6.205645561218262,
					14.96288013458252,
					-29.882709503173828,
					.6733551025390625,
					-7.077619552612305,
					-3.5570802688598633,
					-14.427347183227539,
					-23.340003967285156
				] },
				{ "array": [
					104.24951171875,
					-2.8328847885131836,
					-66.59016418457031,
					-22.962886810302734,
					5.519782066345215,
					16.50394058227539,
					-32.338768005371094,
					5.820473670959473,
					-10.59586238861084,
					-2.7398462295532227,
					-12.5281400680542,
					-24.459365844726562
				] },
				{ "array": [
					104.24951171875,
					-2.8328847885131836,
					-66.59016418457031,
					-22.962886810302734,
					5.519782066345215,
					16.50394058227539,
					-32.338768005371094,
					5.820473670959473,
					-10.59586238861084,
					-2.7398462295532227,
					-12.5281400680542,
					-24.459365844726562
				] },
				{ "array": [
					95.58644104003906,
					-5.775191307067871,
					-61.220008850097656,
					-24.658382415771484,
					4.4112701416015625,
					13.673284530639648,
					-25.223039627075195,
					-2.0546646118164062,
					-6.887641906738281,
					-5.683987617492676,
					-11.20918083190918,
					-23.215322494506836
				] },
				{ "array": [
					98.24864196777344,
					-3.8367862701416016,
					-62.34006118774414,
					-24.563793182373047,
					4.608433723449707,
					16.228965759277344,
					-28.992279052734375,
					2.1237001419067383,
					-9.07174015045166,
					-4.581008434295654,
					-10.662440299987793,
					-26.19581413269043
				] },
				{ "array": [
					102.7921142578125,
					-4.580304145812988,
					-62.531837463378906,
					-26.292770385742188,
					7.911410331726074,
					17.136384963989258,
					-31.118263244628906,
					5.196089744567871,
					-10.010396957397461,
					-.8527965545654297,
					-12.346561431884766,
					-23.580944061279297
				] },
				{ "array": [
					102.12345123291016,
					-1.5254135131835938,
					-62.21220397949219,
					-26.728734970092773,
					10.62057876586914,
					16.918357849121094,
					-28.815664291381836,
					3.6714258193969727,
					-9.673786163330078,
					-.7385025024414062,
					-9.717185020446777,
					-27.09702491760254
				] },
				{ "array": [
					102.12345123291016,
					-1.5254135131835938,
					-62.21220397949219,
					-26.728734970092773,
					10.62057876586914,
					16.918357849121094,
					-28.815664291381836,
					3.6714258193969727,
					-9.673786163330078,
					-.7385025024414062,
					-9.717185020446777,
					-27.09702491760254
				] }
			]
		},
		{
			"name": "I",
			"mfccCalibrationDataList": [
				{ "array": [
					14.441835403442383,
					52.400115966796875,
					57.377838134765625,
					-33.70046615600586,
					-12.751934051513672,
					-15.709930419921875,
					-41.381065368652344,
					-12.190519332885742,
					-2.863154411315918,
					-8.727733612060547,
					2.6656012535095215,
					1.4855976104736328
				] },
				{ "array": [
					14.441835403442383,
					52.400115966796875,
					57.377838134765625,
					-33.70046615600586,
					-12.751934051513672,
					-15.709930419921875,
					-41.381065368652344,
					-12.190519332885742,
					-2.863154411315918,
					-8.727733612060547,
					2.6656012535095215,
					1.4855976104736328
				] },
				{ "array": [
					15.294279098510742,
					50.07628631591797,
					57.262847900390625,
					-31.748844146728516,
					-13.642471313476562,
					-13.48408031463623,
					-41.535011291503906,
					-16.863862991333008,
					-1.739903450012207,
					-9.32723331451416,
					8.31618881225586,
					-1.779850959777832
				] },
				{ "array": [
					15.685098648071289,
					49.68647766113281,
					58.447113037109375,
					-32.513519287109375,
					-16.664287567138672,
					-13.78364372253418,
					-40.48309326171875,
					-16.04582405090332,
					-3.5356569290161133,
					-8.654275894165039,
					10.645575523376465,
					-2.556441307067871
				] },
				{ "array": [
					15.685098648071289,
					49.68647766113281,
					58.447113037109375,
					-32.513519287109375,
					-16.664287567138672,
					-13.78364372253418,
					-40.48309326171875,
					-16.04582405090332,
					-3.5356569290161133,
					-8.654275894165039,
					10.645575523376465,
					-2.556441307067871
				] },
				{ "array": [
					15.685098648071289,
					49.68647766113281,
					58.447113037109375,
					-32.513519287109375,
					-16.664287567138672,
					-13.78364372253418,
					-40.48309326171875,
					-16.04582405090332,
					-3.5356569290161133,
					-8.654275894165039,
					10.645575523376465,
					-2.556441307067871
				] },
				{ "array": [
					15.225826263427734,
					43.872196197509766,
					52.844512939453125,
					-32.51786804199219,
					-17.806241989135742,
					-10.609650611877441,
					-40.13084411621094,
					-11.58648681640625,
					-5.082568168640137,
					-14.396997451782227,
					6.896979331970215,
					-.785430908203125
				] },
				{ "array": [
					15.571629524230957,
					48.634883880615234,
					59.5339469909668,
					-34.59955596923828,
					-21.959871292114258,
					-10.298498153686523,
					-39.11286926269531,
					-11.998537063598633,
					-8.433327674865723,
					-10.80599594116211,
					8.789299011230469,
					-1.884697437286377
				] },
				{ "array": [
					15.571629524230957,
					48.634883880615234,
					59.5339469909668,
					-34.59955596923828,
					-21.959871292114258,
					-10.298498153686523,
					-39.11286926269531,
					-11.998537063598633,
					-8.433327674865723,
					-10.80599594116211,
					8.789299011230469,
					-1.884697437286377
				] },
				{ "array": [
					15.571629524230957,
					48.634883880615234,
					59.5339469909668,
					-34.59955596923828,
					-21.959871292114258,
					-10.298498153686523,
					-39.11286926269531,
					-11.998537063598633,
					-8.433327674865723,
					-10.80599594116211,
					8.789299011230469,
					-1.884697437286377
				] },
				{ "array": [
					19.23290252685547,
					47.433998107910156,
					54.90937423706055,
					-33.7783203125,
					-13.836353302001953,
					-5.141571044921875,
					-39.34584045410156,
					-13.409493446350098,
					-4.945652008056641,
					-12.960502624511719,
					12.210061073303223,
					.5807018280029297
				] },
				{ "array": [
					19.124774932861328,
					46.46723937988281,
					53.41281509399414,
					-34.65093994140625,
					-18.181049346923828,
					-7.733134746551514,
					-45.67931365966797,
					-10.64135456085205,
					-2.624391555786133,
					-15.708955764770508,
					7.3649187088012695,
					-5.627689361572266
				] }
			]
		},
		{
			"name": "U",
			"mfccCalibrationDataList": [
				{ "array": [
					83.38372802734375,
					42.39790725708008,
					27.812450408935547,
					10.696150779724121,
					-13.612553596496582,
					-32.487091064453125,
					-35.2574348449707,
					-6.425739288330078,
					-4.214997291564941,
					-6.896385669708252,
					-3.49631404876709,
					4.997060775756836
				] },
				{ "array": [
					103.65653228759766,
					38.661563873291016,
					30.985050201416016,
					17.432451248168945,
					-14.383820533752441,
					-39.810001373291016,
					-39.63761901855469,
					1.2333955764770508,
					-4.217883110046387,
					-3.005303382873535,
					-6.272947311401367,
					4.751875877380371
				] },
				{ "array": [
					103.44242095947266,
					45.238216400146484,
					27.622669219970703,
					18.682138442993164,
					-16.854982376098633,
					-39.85029602050781,
					-34.15940856933594,
					-2.7482595443725586,
					-3.7410573959350586,
					-1.0625238418579102,
					-4.215768814086914,
					6.514510154724121
				] },
				{ "array": [
					103.44242095947266,
					45.238216400146484,
					27.622669219970703,
					18.682138442993164,
					-16.854982376098633,
					-39.85029602050781,
					-34.15940856933594,
					-2.7482595443725586,
					-3.7410573959350586,
					-1.0625238418579102,
					-4.215768814086914,
					6.514510154724121
				] },
				{ "array": [
					99.99739837646484,
					39.48998260498047,
					26.057384490966797,
					23.26814079284668,
					-16.25522804260254,
					-38.15496063232422,
					-35.70051574707031,
					-1.2821111679077148,
					-2.3941946029663086,
					-.15543842315673828,
					-4.757769584655762,
					2.198577880859375
				] },
				{ "array": [
					99.99739837646484,
					39.48998260498047,
					26.057384490966797,
					23.26814079284668,
					-16.25522804260254,
					-38.15496063232422,
					-35.70051574707031,
					-1.2821111679077148,
					-2.3941946029663086,
					-.15543842315673828,
					-4.757769584655762,
					2.198577880859375
				] },
				{ "array": [
					107.09538269042969,
					37.704010009765625,
					17.795482635498047,
					21.882326126098633,
					-14.739266395568848,
					-36.407527923583984,
					-37.95854949951172,
					-1.4393510818481445,
					-1.9593324661254883,
					-.7294750213623047,
					-7.93386173248291,
					3.9560585021972656
				] },
				{ "array": [
					103.5069351196289,
					35.08988952636719,
					23.21630859375,
					23.947580337524414,
					-14.157055854797363,
					-38.546836853027344,
					-39.75208282470703,
					.516876220703125,
					-2.715259552001953,
					-4.0768208503723145,
					-4.716378211975098,
					4.662134170532227
				] },
				{ "array": [
					103.5069351196289,
					35.08988952636719,
					23.21630859375,
					23.947580337524414,
					-14.157055854797363,
					-38.546836853027344,
					-39.75208282470703,
					.516876220703125,
					-2.715259552001953,
					-4.0768208503723145,
					-4.716378211975098,
					4.662134170532227
				] },
				{ "array": [
					103.5069351196289,
					35.08988952636719,
					23.21630859375,
					23.947580337524414,
					-14.157055854797363,
					-38.546836853027344,
					-39.75208282470703,
					.516876220703125,
					-2.715259552001953,
					-4.0768208503723145,
					-4.716378211975098,
					4.662134170532227
				] },
				{ "array": [
					98.43344116210938,
					35.42580032348633,
					29.2958984375,
					24.73729133605957,
					-15.485936164855957,
					-44.676483154296875,
					-39.978858947753906,
					.5548343658447266,
					-2.2034664154052734,
					-3.485844612121582,
					-7.421210289001465,
					6.30616569519043
				] },
				{ "array": [
					94.0390625,
					36.81925582885742,
					24.73573875427246,
					22.579418182373047,
					-14.354126930236816,
					-37.92849349975586,
					-44.69046401977539,
					.7474861145019531,
					-3.3195743560791016,
					-3.9850082397460938,
					-5.991059303283691,
					6.134122848510742
				] }
			]
		},
		{
			"name": "E",
			"mfccCalibrationDataList": [
				{ "array": [
					60.52040481567383,
					14.444153785705566,
					50.91899108886719,
					6.730878829956055,
					-58.12107467651367,
					-16.403745651245117,
					-25.244909286499023,
					5.399906158447266,
					-7.63681697845459,
					-2.4964828491210938,
					7.271292209625244,
					1.7322711944580078
				] },
				{ "array": [
					59.327247619628906,
					14.82846450805664,
					51.402244567871094,
					5.413976669311523,
					-55.603240966796875,
					-15.348665237426758,
					-25.923606872558594,
					3.0006580352783203,
					-4.183259963989258,
					-3.4587841033935547,
					7.941498756408691,
					3.4499120712280273
				] },
				{ "array": [
					59.327247619628906,
					14.82846450805664,
					51.402244567871094,
					5.413976669311523,
					-55.603240966796875,
					-15.348665237426758,
					-25.923606872558594,
					3.0006580352783203,
					-4.183259963989258,
					-3.4587841033935547,
					7.941498756408691,
					3.4499120712280273
				] },
				{ "array": [
					64.61061096191406,
					7.8438310623168945,
					54.753726959228516,
					11.154451370239258,
					-62.99680709838867,
					-10.397377967834473,
					-36.124359130859375,
					12.57413387298584,
					-6.086113452911377,
					-3.032306671142578,
					10.453157424926758,
					-.00012826919555664062
				] },
				{ "array": [
					59.8906135559082,
					13.646936416625977,
					53.14240646362305,
					11.346290588378906,
					-60.17724609375,
					-15.942718505859375,
					-29.547088623046875,
					8.241331100463867,
					-6.8904523849487305,
					-3.6554131507873535,
					14.714229583740234,
					-2.811859607696533
				] },
				{ "array": [
					53.77520751953125,
					6.071747779846191,
					47.870723724365234,
					5.943275451660156,
					-51.11442184448242,
					-16.625276565551758,
					-24.842336654663086,
					4.076478004455566,
					-8.835965156555176,
					-4.306196689605713,
					13.907751083374023,
					-.6555676460266113
				] },
				{ "array": [
					53.77520751953125,
					6.071747779846191,
					47.870723724365234,
					5.943275451660156,
					-51.11442184448242,
					-16.625276565551758,
					-24.842336654663086,
					4.076478004455566,
					-8.835965156555176,
					-4.306196689605713,
					13.907751083374023,
					-.6555676460266113
				] },
				{ "array": [
					53.77520751953125,
					6.071747779846191,
					47.870723724365234,
					5.943275451660156,
					-51.11442184448242,
					-16.625276565551758,
					-24.842336654663086,
					4.076478004455566,
					-8.835965156555176,
					-4.306196689605713,
					13.907751083374023,
					-.6555676460266113
				] },
				{ "array": [
					62.81553649902344,
					6.203365325927734,
					48.45057678222656,
					8.571174621582031,
					-53.907508850097656,
					-16.376169204711914,
					-25.989578247070312,
					5.736949920654297,
					-8.150140762329102,
					-5.895424842834473,
					13.745902061462402,
					-4.22935676574707
				] },
				{ "array": [
					53.43303680419922,
					7.019550323486328,
					43.32084655761719,
					7.639513969421387,
					-49.81471633911133,
					-18.708377838134766,
					-21.690540313720703,
					.34458446502685547,
					-8.689970970153809,
					-3.96992826461792,
					11.29841423034668,
					-4.165286540985107
				] },
				{ "array": [
					56.29218673706055,
					7.115049362182617,
					47.741546630859375,
					4.102975845336914,
					-50.46143341064453,
					-18.235626220703125,
					-22.557659149169922,
					6.925202369689941,
					-13.170380592346191,
					-1.0300326347351074,
					8.813325881958008,
					-3.2347850799560547
				] },
				{ "array": [
					56.29218673706055,
					7.115049362182617,
					47.741546630859375,
					4.102975845336914,
					-50.46143341064453,
					-18.235626220703125,
					-22.557659149169922,
					6.925202369689941,
					-13.170380592346191,
					-1.0300326347351074,
					8.813325881958008,
					-3.2347850799560547
				] }
			]
		},
		{
			"name": "O",
			"mfccCalibrationDataList": [
				{ "array": [
					108.12348937988281,
					57.48288345336914,
					.23154354095458984,
					-31.144771575927734,
					-38.093109130859375,
					-18.33026885986328,
					-11.250101089477539,
					-.7636222839355469,
					-1.371236801147461,
					-9.181392669677734,
					-1.6202507019042969,
					-7.501105308532715
				] },
				{ "array": [
					108.12348937988281,
					57.48288345336914,
					.23154354095458984,
					-31.144771575927734,
					-38.093109130859375,
					-18.33026885986328,
					-11.250101089477539,
					-.7636222839355469,
					-1.371236801147461,
					-9.181392669677734,
					-1.6202507019042969,
					-7.501105308532715
				] },
				{ "array": [
					120.48326873779297,
					61.383270263671875,
					-2.6785545349121094,
					-32.3900146484375,
					-40.94635772705078,
					-12.681024551391602,
					-10.979912757873535,
					-.7160100936889648,
					-2.9078426361083984,
					-12.300739288330078,
					1.8719825744628906,
					-6.2853875160217285
				] },
				{ "array": [
					109.58128356933594,
					58.46321105957031,
					.1479501724243164,
					-31.080230712890625,
					-34.73053741455078,
					-17.423336029052734,
					-10.221624374389648,
					.3863086700439453,
					-1.2579708099365234,
					-7.037452220916748,
					-2.894855499267578,
					-7.0971550941467285
				] },
				{ "array": [
					109.58128356933594,
					58.46321105957031,
					.1479501724243164,
					-31.080230712890625,
					-34.73053741455078,
					-17.423336029052734,
					-10.221624374389648,
					.3863086700439453,
					-1.2579708099365234,
					-7.037452220916748,
					-2.894855499267578,
					-7.0971550941467285
				] },
				{ "array": [
					116.19681549072266,
					60.3573112487793,
					.07350921630859375,
					-32.384727478027344,
					-34.47290802001953,
					-16.373615264892578,
					-14.695085525512695,
					.3102083206176758,
					.28844451904296875,
					-8.948881149291992,
					-3.104994773864746,
					-9.900266647338867
				] },
				{ "array": [
					116.19681549072266,
					60.3573112487793,
					.07350921630859375,
					-32.384727478027344,
					-34.47290802001953,
					-16.373615264892578,
					-14.695085525512695,
					.3102083206176758,
					.28844451904296875,
					-8.948881149291992,
					-3.104994773864746,
					-9.900266647338867
				] },
				{ "array": [
					98.63448333740234,
					48.661781311035156,
					2.394181251525879,
					-28.785797119140625,
					-31.548860549926758,
					-18.37759017944336,
					-14.998208999633789,
					-1.8050260543823242,
					-2.018402099609375,
					-4.584748268127441,
					-5.160560607910156,
					-7.968695163726807
				] },
				{ "array": [
					124.25032043457031,
					59.27610397338867,
					2.7454710006713867,
					-36.72577667236328,
					-38.65552520751953,
					-3.116687774658203,
					-24.24558448791504,
					.5085678100585938,
					2.3633852005004883,
					-10.51361083984375,
					1.7447805404663086,
					-13.22685432434082
				] },
				{ "array": [
					87.89213562011719,
					45.08750534057617,
					4.292821884155273,
					-26.482845306396484,
					-30.386096954345703,
					-20.410654067993164,
					-11.817208290100098,
					-3.1270408630371094,
					-1.1370172500610352,
					-6.159217357635498,
					-3.454045295715332,
					-5.7265400886535645
				] },
				{ "array": [
					87.89213562011719,
					45.08750534057617,
					4.292821884155273,
					-26.482845306396484,
					-30.386096954345703,
					-20.410654067993164,
					-11.817208290100098,
					-3.1270408630371094,
					-1.1370172500610352,
					-6.159217357635498,
					-3.454045295715332,
					-5.7265400886535645
				] },
				{ "array": [
					87.89213562011719,
					45.08750534057617,
					4.292821884155273,
					-26.482845306396484,
					-30.386096954345703,
					-20.410654067993164,
					-11.817208290100098,
					-3.1270408630371094,
					-1.1370172500610352,
					-6.159217357635498,
					-3.454045295715332,
					-5.7265400886535645
				] }
			]
		},
		{
			"name": "S",
			"mfccCalibrationDataList": [
				{ "array": [
					-94.29214477539062,
					9.299236297607422,
					-21.6169376373291,
					4.123956203460693,
					1.3645498752593994,
					-2.339733839035034,
					12.92388916015625,
					-7.490560531616211,
					10.520170211791992,
					-5.4832611083984375,
					2.1621110439300537,
					2.6961774826049805
				] },
				{ "array": [
					-94.29214477539062,
					9.299236297607422,
					-21.6169376373291,
					4.123956203460693,
					1.3645498752593994,
					-2.339733839035034,
					12.92388916015625,
					-7.490560531616211,
					10.520170211791992,
					-5.4832611083984375,
					2.1621110439300537,
					2.6961774826049805
				] },
				{ "array": [
					-92.13811492919922,
					8.712703704833984,
					-17.194181442260742,
					4.387561798095703,
					2.288078784942627,
					-9.562786102294922,
					9.854814529418945,
					-7.843216896057129,
					8.969221115112305,
					-7.9670305252075195,
					.38271141052246094,
					2.731431007385254
				] },
				{ "array": [
					-92.13811492919922,
					8.712703704833984,
					-17.194181442260742,
					4.387561798095703,
					2.288078784942627,
					-9.562786102294922,
					9.854814529418945,
					-7.843216896057129,
					8.969221115112305,
					-7.9670305252075195,
					.38271141052246094,
					2.731431007385254
				] },
				{ "array": [
					-90.87933349609375,
					12.622742652893066,
					-12.25172233581543,
					6.775156497955322,
					6.892632007598877,
					-4.708589553833008,
					10.558273315429688,
					-10.194192886352539,
					10.907587051391602,
					.7259445190429688,
					6.631969451904297,
					1.2803831100463867
				] },
				{ "array": [
					-90.87933349609375,
					12.622742652893066,
					-12.25172233581543,
					6.775156497955322,
					6.892632007598877,
					-4.708589553833008,
					10.558273315429688,
					-10.194192886352539,
					10.907587051391602,
					.7259445190429688,
					6.631969451904297,
					1.2803831100463867
				] },
				{ "array": [
					-94.86066436767578,
					18.40726089477539,
					-5.981902599334717,
					7.446142196655273,
					11.998884201049805,
					1.1316719055175781,
					5.726372718811035,
					-9.411809921264648,
					9.966836929321289,
					.6692547798156738,
					3.0949947834014893,
					-.5439543724060059
				] },
				{ "array": [
					-94.86066436767578,
					18.40726089477539,
					-5.981902599334717,
					7.446142196655273,
					11.998884201049805,
					1.1316719055175781,
					5.726372718811035,
					-9.411809921264648,
					9.966836929321289,
					.6692547798156738,
					3.0949947834014893,
					-.5439543724060059
				] },
				{ "array": [
					-94.86066436767578,
					18.40726089477539,
					-5.981902599334717,
					7.446142196655273,
					11.998884201049805,
					1.1316719055175781,
					5.726372718811035,
					-9.411809921264648,
					9.966836929321289,
					.6692547798156738,
					3.0949947834014893,
					-.5439543724060059
				] },
				{ "array": [
					-100.9681396484375,
					15.002283096313477,
					-4.994745254516602,
					.22259855270385742,
					-.15606117248535156,
					-1.8661277294158936,
					1.5652005672454834,
					-13.30648422241211,
					12.554527282714844,
					-2.990779399871826,
					3.5510034561157227,
					5.119507312774658
				] },
				{ "array": [
					-100.9681396484375,
					15.002283096313477,
					-4.994745254516602,
					.22259855270385742,
					-.15606117248535156,
					-1.8661277294158936,
					1.5652005672454834,
					-13.30648422241211,
					12.554527282714844,
					-2.990779399871826,
					3.5510034561157227,
					5.119507312774658
				] },
				{ "array": [
					-101.28047943115234,
					14.962509155273438,
					-10.988410949707031,
					3.6384878158569336,
					-1.4698257446289062,
					-4.758091449737549,
					-1.3547701835632324,
					-12.941855430603027,
					3.3519961833953857,
					-5.5131611824035645,
					9.386914253234863,
					3.8310816287994385
				] }
			]
		},
		{
			"name": "A",
			"mfccCalibrationDataList": [
				{ "array": [
					4.20286750793457,
					-73.493896484375,
					-24.746726989746094,
					-41.51460266113281,
					36.48657989501953,
					-18.2531795501709,
					-42.99116516113281,
					25.612823486328125,
					-18.336681365966797,
					-15.366691589355469,
					-4.867555618286133,
					-8.545194625854492
				] },
				{ "array": [
					6.645953178405762,
					-70.99688720703125,
					-23.49920082092285,
					-40.70307922363281,
					35.09113311767578,
					-19.63579750061035,
					-41.851219177246094,
					26.548370361328125,
					-20.361244201660156,
					-15.091900825500488,
					-5.332237243652344,
					-7.199653625488281
				] },
				{ "array": [
					6.645953178405762,
					-70.99688720703125,
					-23.49920082092285,
					-40.70307922363281,
					35.09113311767578,
					-19.63579750061035,
					-41.851219177246094,
					26.548370361328125,
					-20.361244201660156,
					-15.091900825500488,
					-5.332237243652344,
					-7.199653625488281
				] },
				{ "array": [
					3.4860363006591797,
					-73.30689239501953,
					-21.244325637817383,
					-38.725765228271484,
					41.22803497314453,
					-15.975458145141602,
					-42.09079360961914,
					27.367385864257812,
					-19.52243995666504,
					-16.397735595703125,
					-3.7795209884643555,
					-4.958502292633057
				] },
				{ "array": [
					.09921550750732422,
					-70.22235107421875,
					-20.888980865478516,
					-33.53620910644531,
					48.01523208618164,
					-13.365336418151855,
					-42.88488006591797,
					26.451934814453125,
					-13.952343940734863,
					-16.65743064880371,
					-1.894343376159668,
					-1.8812918663024902
				] },
				{ "array": [
					.09921550750732422,
					-70.22235107421875,
					-20.888980865478516,
					-33.53620910644531,
					48.01523208618164,
					-13.365336418151855,
					-42.88488006591797,
					26.451934814453125,
					-13.952343940734863,
					-16.65743064880371,
					-1.894343376159668,
					-1.8812918663024902
				] },
				{ "array": [
					.09921550750732422,
					-70.22235107421875,
					-20.888980865478516,
					-33.53620910644531,
					48.01523208618164,
					-13.365336418151855,
					-42.88488006591797,
					26.451934814453125,
					-13.952343940734863,
					-16.65743064880371,
					-1.894343376159668,
					-1.8812918663024902
				] },
				{ "array": [
					-4.117016792297363,
					-72.00682830810547,
					-19.490331649780273,
					-34.48163986206055,
					51.383995056152344,
					-9.989368438720703,
					-41.8690185546875,
					23.824867248535156,
					-11.14547061920166,
					-14.500547409057617,
					-2.504335403442383,
					1.0616645812988281
				] },
				{ "array": [
					-3.0772790908813477,
					-77.95940399169922,
					-21.169992446899414,
					-43.19057846069336,
					47.594181060791016,
					-14.239681243896484,
					-43.05297088623047,
					23.796558380126953,
					-16.033828735351562,
					-14.308491706848145,
					-4.90071964263916,
					-.6597251892089844
				] },
				{ "array": [
					-3.0772790908813477,
					-77.95940399169922,
					-21.169992446899414,
					-43.19057846069336,
					47.594181060791016,
					-14.239681243896484,
					-43.05297088623047,
					23.796558380126953,
					-16.033828735351562,
					-14.308491706848145,
					-4.90071964263916,
					-.6597251892089844
				] },
				{ "array": [
					.27674388885498047,
					-74.16876220703125,
					-19.241043090820312,
					-43.69765853881836,
					45.94886779785156,
					-15.777923583984375,
					-40.226318359375,
					25.209468841552734,
					-19.91909408569336,
					-14.123311042785645,
					-6.749327659606934,
					-2.186051368713379
				] },
				{ "array": [
					1.313084602355957,
					-70.17343139648438,
					-20.149150848388672,
					-40.1507568359375,
					43.281288146972656,
					-17.598236083984375,
					-39.989742279052734,
					19.475574493408203,
					-18.73434066772461,
					-15.377893447875977,
					-3.6761083602905273,
					-2.3720903396606445
				] }
			]
		},
		{
			"name": "I",
			"mfccCalibrationDataList": [
				{ "array": [
					-43.23860549926758,
					15.659211158752441,
					48.96119689941406,
					-84.8009033203125,
					-2.832998275756836,
					-25.101383209228516,
					-19.283388137817383,
					-1.3310365676879883,
					-3.9067935943603516,
					-5.5547566413879395,
					-24.206161499023438,
					19.690078735351562
				] },
				{ "array": [
					-43.23860549926758,
					15.659211158752441,
					48.96119689941406,
					-84.8009033203125,
					-2.832998275756836,
					-25.101383209228516,
					-19.283388137817383,
					-1.3310365676879883,
					-3.9067935943603516,
					-5.5547566413879395,
					-24.206161499023438,
					19.690078735351562
				] },
				{ "array": [
					-43.23860549926758,
					15.659211158752441,
					48.96119689941406,
					-84.8009033203125,
					-2.832998275756836,
					-25.101383209228516,
					-19.283388137817383,
					-1.3310365676879883,
					-3.9067935943603516,
					-5.5547566413879395,
					-24.206161499023438,
					19.690078735351562
				] },
				{ "array": [
					-35.28649139404297,
					11.94938850402832,
					46.56689453125,
					-80.19161987304688,
					-5.332358360290527,
					-16.747013092041016,
					-17.014617919921875,
					-6.106320381164551,
					-3.5759763717651367,
					-11.297148704528809,
					-19.73563575744629,
					19.95285415649414
				] },
				{ "array": [
					-35.28649139404297,
					11.94938850402832,
					46.56689453125,
					-80.19161987304688,
					-5.332358360290527,
					-16.747013092041016,
					-17.014617919921875,
					-6.106320381164551,
					-3.5759763717651367,
					-11.297148704528809,
					-19.73563575744629,
					19.95285415649414
				] },
				{ "array": [
					-33.85117721557617,
					12.748700141906738,
					48.141944885253906,
					-75.80270385742188,
					-.9702749252319336,
					-14.077031135559082,
					-15.911153793334961,
					-4.433165073394775,
					-4.00740909576416,
					-9.756240844726562,
					-20.910476684570312,
					18.42697525024414
				] },
				{ "array": [
					-29.72378921508789,
					13.039468765258789,
					47.7448616027832,
					-74.11089324951172,
					.8275318145751953,
					-16.012189865112305,
					-17.36796760559082,
					-1.0376081466674805,
					-4.8292741775512695,
					-6.667880058288574,
					-23.82168960571289,
					16.032718658447266
				] },
				{ "array": [
					-29.259418487548828,
					11.963765144348145,
					41.54622268676758,
					-75.67298889160156,
					-2.0329294204711914,
					-20.586360931396484,
					-21.125045776367188,
					.5504961013793945,
					-5.419882774353027,
					-6.314876556396484,
					-25.0130615234375,
					14.262750625610352
				] },
				{ "array": [
					-29.259418487548828,
					11.963765144348145,
					41.54622268676758,
					-75.67298889160156,
					-2.0329294204711914,
					-20.586360931396484,
					-21.125045776367188,
					.5504961013793945,
					-5.419882774353027,
					-6.314876556396484,
					-25.0130615234375,
					14.262750625610352
				] },
				{ "array": [
					-28.383831024169922,
					13.103409767150879,
					39.94292449951172,
					-81.08953857421875,
					-4.134577751159668,
					-21.590072631835938,
					-23.217021942138672,
					-.3798789978027344,
					-5.0724334716796875,
					-5.94474983215332,
					-26.63843536376953,
					16.777332305908203
				] },
				{ "array": [
					-30.048954010009766,
					16.332015991210938,
					44.49327850341797,
					-81.91828155517578,
					-4.171995162963867,
					-19.618621826171875,
					-20.534595489501953,
					-.9673957824707031,
					-3.2188777923583984,
					-6.572293758392334,
					-26.59181785583496,
					18.48187255859375
				] },
				{ "array": [
					-30.987979888916016,
					14.425168991088867,
					48.951114654541016,
					-82.33119201660156,
					-4.302616119384766,
					-17.642169952392578,
					-19.921981811523438,
					-1.7414522171020508,
					-1.7319145202636719,
					-6.870545387268066,
					-22.85688591003418,
					19.475980758666992
				] }
			]
		},
		{
			"name": "U",
			"mfccCalibrationDataList": [
				{ "array": [
					35.53300476074219,
					-11.371288299560547,
					16.699298858642578,
					-39.32943344116211,
					2.8931827545166016,
					-39.35669708251953,
					-22.81580924987793,
					-8.255973815917969,
					-7.3601884841918945,
					3.866161346435547,
					-36.18340301513672,
					.44779300689697266
				] },
				{ "array": [
					34.92810821533203,
					-12.66100025177002,
					19.551185607910156,
					-38.589942932128906,
					1.5609407424926758,
					-42.781375885009766,
					-22.405025482177734,
					-4.380008220672607,
					-9.27183723449707,
					5.952349662780762,
					-38.181243896484375,
					1.4162702560424805
				] },
				{ "array": [
					34.508079528808594,
					-10.0599946975708,
					18.88445281982422,
					-34.42189407348633,
					-.8881950378417969,
					-42.52379608154297,
					-20.37147331237793,
					-.6865062713623047,
					-8.89057731628418,
					6.381434440612793,
					-34.816715240478516,
					3.530543327331543
				] },
				{ "array": [
					34.508079528808594,
					-10.0599946975708,
					18.88445281982422,
					-34.42189407348633,
					-.8881950378417969,
					-42.52379608154297,
					-20.37147331237793,
					-.6865062713623047,
					-8.89057731628418,
					6.381434440612793,
					-34.816715240478516,
					3.530543327331543
				] },
				{ "array": [
					37.634185791015625,
					-14.223724365234375,
					21.262420654296875,
					-39.50825119018555,
					.31142520904541016,
					-43.201324462890625,
					-19.136680603027344,
					-.7461652755737305,
					-8.253379821777344,
					9.12716293334961,
					-33.483253479003906,
					9.340311050415039
				] },
				{ "array": [
					38.28554916381836,
					-15.814170837402344,
					19.503570556640625,
					-40.19694900512695,
					-.7106151580810547,
					-45.373783111572266,
					-20.631587982177734,
					-2.2332963943481445,
					-6.609874725341797,
					8.43967342376709,
					-33.560943603515625,
					8.549976348876953
				] },
				{ "array": [
					38.28554916381836,
					-15.814170837402344,
					19.503570556640625,
					-40.19694900512695,
					-.7106151580810547,
					-45.373783111572266,
					-20.631587982177734,
					-2.2332963943481445,
					-6.609874725341797,
					8.43967342376709,
					-33.560943603515625,
					8.549976348876953
				] },
				{ "array": [
					36.15192413330078,
					-19.43944549560547,
					19.22710609436035,
					-40.229862213134766,
					-1.7119722366333008,
					-44.58899688720703,
					-22.39651870727539,
					-4.6873579025268555,
					-5.184035301208496,
					5.601207733154297,
					-35.313777923583984,
					6.856324195861816
				] },
				{ "array": [
					33.697601318359375,
					-19.53946304321289,
					18.151920318603516,
					-38.29360580444336,
					-1.9536991119384766,
					-39.185218811035156,
					-21.181903839111328,
					-8.092260360717773,
					-6.441320419311523,
					3.8472461700439453,
					-32.4590950012207,
					8.79825210571289
				] },
				{ "array": [
					31.768585205078125,
					-17.137840270996094,
					15.726847648620605,
					-36.897605895996094,
					-3.8221397399902344,
					-35.492652893066406,
					-19.920631408691406,
					-10.421395301818848,
					-7.471479415893555,
					1.7216854095458984,
					-25.726573944091797,
					12.090950965881348
				] },
				{ "array": [
					31.768585205078125,
					-17.137840270996094,
					15.726847648620605,
					-36.897605895996094,
					-3.8221397399902344,
					-35.492652893066406,
					-19.920631408691406,
					-10.421395301818848,
					-7.471479415893555,
					1.7216854095458984,
					-25.726573944091797,
					12.090950965881348
				] },
				{ "array": [
					32.6759033203125,
					-15.928326606750488,
					16.0853271484375,
					-34.126686096191406,
					-6.689325332641602,
					-33.79350662231445,
					-19.242847442626953,
					-10.59890079498291,
					-10.992877006530762,
					-2.9957642555236816,
					-23.329811096191406,
					14.231583595275879
				] }
			]
		},
		{
			"name": "U",
			"mfccCalibrationDataList": [
				{ "array": [
					50.45172882080078,
					-7.723395347595215,
					32.294891357421875,
					-11.293773651123047,
					-22.777332305908203,
					-36.17817687988281,
					-17.044910430908203,
					-3.7672786712646484,
					-14.233147621154785,
					-17.250513076782227,
					-19.240345001220703,
					-6.971443176269531
				] },
				{ "array": [
					53.59954071044922,
					-9.874463081359863,
					35.237457275390625,
					-11.929043769836426,
					-23.915904998779297,
					-38.07780838012695,
					-15.71041202545166,
					-6.737283706665039,
					-12.06786060333252,
					-14.436643600463867,
					-20.401880264282227,
					-7.594654560089111
				] },
				{ "array": [
					57.36424255371094,
					-14.57245922088623,
					35.10681915283203,
					-13.044787406921387,
					-24.196090698242188,
					-36.5896110534668,
					-16.161855697631836,
					-10.228910446166992,
					-10.43470287322998,
					-10.997936248779297,
					-20.92641830444336,
					-7.631929397583008
				] },
				{ "array": [
					57.65166473388672,
					-16.92430305480957,
					33.022151947021484,
					-12.667181968688965,
					-21.69562530517578,
					-32.90369415283203,
					-14.275350570678711,
					-10.332601547241211,
					-10.544659614562988,
					-6.801647186279297,
					-22.47809410095215,
					-8.94782543182373
				] },
				{ "array": [
					49.60702133178711,
					-9.94367504119873,
					25.04156494140625,
					-9.98995304107666,
					-21.814006805419922,
					-28.99759292602539,
					-16.792327880859375,
					-9.5930814743042,
					-11.523345947265625,
					-7.568509578704834,
					-20.688356399536133,
					-10.5545015335083
				] },
				{ "array": [
					53.433990478515625,
					-10.947863578796387,
					30.426055908203125,
					-10.506410598754883,
					-22.997278213500977,
					-31.270254135131836,
					-16.90880584716797,
					-9.606002807617188,
					-10.785472869873047,
					-9.04238510131836,
					-22.82281494140625,
					-12.42250919342041
				] },
				{ "array": [
					57.11727523803711,
					-14.77857780456543,
					33.16322326660156,
					-13.437588691711426,
					-25.450626373291016,
					-33.84945297241211,
					-17.6593017578125,
					-11.152002334594727,
					-12.203851699829102,
					-9.72322940826416,
					-26.653217315673828,
					-12.098143577575684
				] },
				{ "array": [
					58.65357208251953,
					-15.040183067321777,
					32.92494583129883,
					-12.598053932189941,
					-24.03311538696289,
					-33.4146728515625,
					-15.565327644348145,
					-11.081777572631836,
					-10.47522258758545,
					-9.327695846557617,
					-28.43020248413086,
					-11.224303245544434
				] },
				{ "array": [
					53.888484954833984,
					-13.592279434204102,
					31.6711368560791,
					-9.440587043762207,
					-23.316177368164062,
					-35.3663444519043,
					-19.26239776611328,
					-13.472862243652344,
					-11.312352180480957,
					-7.2335309982299805,
					-25.466888427734375,
					-8.924440383911133
				] },
				{ "array": [
					54.30769348144531,
					-13.315286636352539,
					26.960655212402344,
					-11.682543754577637,
					-23.105655670166016,
					-32.507049560546875,
					-17.883333206176758,
					-10.961587905883789,
					-11.377249717712402,
					-7.610130786895752,
					-24.951541900634766,
					-9.38066577911377
				] },
				{ "array": [
					57.15829849243164,
					-13.771659851074219,
					31.29568099975586,
					-9.493865966796875,
					-23.708837509155273,
					-33.85169982910156,
					-19.99985122680664,
					-12.555244445800781,
					-14.447962760925293,
					-7.608822822570801,
					-23.899951934814453,
					-6.755941867828369
				] },
				{ "array": [
					47.781307220458984,
					-14.279045104980469,
					23.228328704833984,
					-14.190330505371094,
					-23.399112701416016,
					-34.95072555541992,
					-21.406070709228516,
					-10.15461254119873,
					-14.686234474182129,
					-9.932022094726562,
					-22.141719818115234,
					-8.354757308959961
				] }
			]
		},
		{
			"name": "E",
			"mfccCalibrationDataList": [
				{ "array": [
					7.131360054016113,
					-36.049346923828125,
					45.31159210205078,
					-45.00178527832031,
					-15.53347110748291,
					1.3071203231811523,
					2.57974910736084,
					-1.8762083053588867,
					-25.02313995361328,
					-22.275257110595703,
					-16.383546829223633,
					-17.868574142456055
				] },
				{ "array": [
					7.131360054016113,
					-36.049346923828125,
					45.31159210205078,
					-45.00178527832031,
					-15.53347110748291,
					1.3071203231811523,
					2.57974910736084,
					-1.8762083053588867,
					-25.02313995361328,
					-22.275257110595703,
					-16.383546829223633,
					-17.868574142456055
				] },
				{ "array": [
					11.067873001098633,
					-36.16781234741211,
					45.893943786621094,
					-43.60368347167969,
					-15.017866134643555,
					-1.2796411514282227,
					2.090773582458496,
					-2.00726318359375,
					-22.139572143554688,
					-22.111957550048828,
					-16.975831985473633,
					-17.187711715698242
				] },
				{ "array": [
					9.000146865844727,
					-36.58183288574219,
					46.39983367919922,
					-45.5433349609375,
					-15.245804786682129,
					-2.223395347595215,
					4.547385215759277,
					-1.7552833557128906,
					-24.691539764404297,
					-22.836109161376953,
					-15.247169494628906,
					-15.090204238891602
				] },
				{ "array": [
					6.99749755859375,
					-37.912235260009766,
					46.3832893371582,
					-47.186683654785156,
					-13.492773056030273,
					-2.4662675857543945,
					5.109303951263428,
					-1.4368247985839844,
					-25.965919494628906,
					-23.327587127685547,
					-14.712173461914062,
					-15.369802474975586
				] },
				{ "array": [
					8.53531551361084,
					-38.04619598388672,
					47.71860885620117,
					-47.188323974609375,
					-12.696022987365723,
					.9119815826416016,
					5.812184810638428,
					1.9683570861816406,
					-28.441104888916016,
					-21.203857421875,
					-16.284610748291016,
					-15.28965950012207
				] },
				{ "array": [
					8.53531551361084,
					-38.04619598388672,
					47.71860885620117,
					-47.188323974609375,
					-12.696022987365723,
					.9119815826416016,
					5.812184810638428,
					1.9683570861816406,
					-28.441104888916016,
					-21.203857421875,
					-16.284610748291016,
					-15.28965950012207
				] },
				{ "array": [
					10.728363037109375,
					-37.86867141723633,
					48.31739044189453,
					-47.47754669189453,
					-12.409613609313965,
					-.4410533905029297,
					5.663397789001465,
					3.449146270751953,
					-27.80557632446289,
					-20.967662811279297,
					-15.19067096710205,
					-14.877350807189941
				] },
				{ "array": [
					10.065123558044434,
					-36.660072326660156,
					44.76460266113281,
					-47.56492233276367,
					-12.322249412536621,
					-2.3014774322509766,
					3.445328712463379,
					3.1899805068969727,
					-25.734312057495117,
					-21.715232849121094,
					-13.482653617858887,
					-17.041053771972656
				] },
				{ "array": [
					8.782588958740234,
					-36.92534255981445,
					44.4034309387207,
					-46.98899841308594,
					-8.84085464477539,
					-3.2711610794067383,
					2.8354501724243164,
					3.1592531204223633,
					-24.939672470092773,
					-21.54747772216797,
					-15.242938041687012,
					-17.53165054321289
				] },
				{ "array": [
					6.508709907531738,
					-36.80110168457031,
					42.792266845703125,
					-46.29795837402344,
					-6.919498443603516,
					-3.788252830505371,
					2.5329980850219727,
					4.23353385925293,
					-24.539836883544922,
					-21.791210174560547,
					-16.75529670715332,
					-18.159324645996094
				] },
				{ "array": [
					6.508709907531738,
					-36.80110168457031,
					42.792266845703125,
					-46.29795837402344,
					-6.919498443603516,
					-3.788252830505371,
					2.5329980850219727,
					4.23353385925293,
					-24.539836883544922,
					-21.791210174560547,
					-16.75529670715332,
					-18.159324645996094
				] }
			]
		},
		{
			"name": "O",
			"mfccCalibrationDataList": [
				{ "array": [
					53.443660736083984,
					-12.53360652923584,
					-26.871780395507812,
					-71.98885345458984,
					-5.861575126647949,
					-1.7120800018310547,
					-32.90825653076172,
					23.514209747314453,
					-10.125606536865234,
					-11.977684020996094,
					9.883563041687012,
					-5.261895179748535
				] },
				{ "array": [
					55.69048309326172,
					-10.316678047180176,
					-26.289718627929688,
					-74.05561828613281,
					-4.348355293273926,
					-1.1102313995361328,
					-32.498268127441406,
					22.016807556152344,
					-11.227481842041016,
					-11.753466606140137,
					10.583023071289062,
					-3.583785057067871
				] },
				{ "array": [
					55.69048309326172,
					-10.316678047180176,
					-26.289718627929688,
					-74.05561828613281,
					-4.348355293273926,
					-1.1102313995361328,
					-32.498268127441406,
					22.016807556152344,
					-11.227481842041016,
					-11.753466606140137,
					10.583023071289062,
					-3.583785057067871
				] },
				{ "array": [
					56.333030700683594,
					-9.761429786682129,
					-24.525028228759766,
					-75.67504119873047,
					-2.9411144256591797,
					-1.0509262084960938,
					-32.58983612060547,
					20.397789001464844,
					-13.52730941772461,
					-10.221673965454102,
					8.806441307067871,
					-6.1672868728637695
				] },
				{ "array": [
					58.425559997558594,
					-13.048576354980469,
					-26.326568603515625,
					-77.33265686035156,
					.8971290588378906,
					-.13758087158203125,
					-34.79779052734375,
					22.524978637695312,
					-15.138383865356445,
					-9.027335166931152,
					10.94324779510498,
					-6.867808818817139
				] },
				{ "array": [
					57.16611099243164,
					-17.380069732666016,
					-26.70465087890625,
					-76.53448486328125,
					3.203751564025879,
					1.6217775344848633,
					-36.67759323120117,
					24.14405059814453,
					-12.522785186767578,
					-8.60572338104248,
					13.969680786132812,
					-4.909186840057373
				] },
				{ "array": [
					55.17543029785156,
					-22.491680145263672,
					-25.568838119506836,
					-74.10460662841797,
					2.1666202545166016,
					4.1397705078125,
					-37.21670913696289,
					21.997055053710938,
					-11.680967330932617,
					-8.396781921386719,
					13.454421997070312,
					-3.452665328979492
				] },
				{ "array": [
					55.18680953979492,
					-23.176528930664062,
					-23.64011573791504,
					-69.64533233642578,
					1.9893865585327148,
					7.129931449890137,
					-35.871803283691406,
					19.410160064697266,
					-13.193324089050293,
					-8.643393516540527,
					10.173726081848145,
					-3.2846717834472656
				] },
				{ "array": [
					55.18680953979492,
					-23.176528930664062,
					-23.64011573791504,
					-69.64533233642578,
					1.9893865585327148,
					7.129931449890137,
					-35.871803283691406,
					19.410160064697266,
					-13.193324089050293,
					-8.643393516540527,
					10.173726081848145,
					-3.2846717834472656
				] },
				{ "array": [
					52.92599105834961,
					-22.969005584716797,
					-25.62136459350586,
					-65.79485321044922,
					.01132965087890625,
					5.457650184631348,
					-33.96955871582031,
					16.389381408691406,
					-14.026248931884766,
					-7.287093162536621,
					11.159339904785156,
					-3.7541093826293945
				] },
				{ "array": [
					51.816688537597656,
					-22.891870498657227,
					-29.805912017822266,
					-68.66901397705078,
					-1.9484624862670898,
					1.6389532089233398,
					-33.593971252441406,
					17.095460891723633,
					-13.046170234680176,
					-8.923750877380371,
					13.052698135375977,
					-5.068996429443359
				] },
				{ "array": [
					54.392459869384766,
					-23.71658706665039,
					-31.424976348876953,
					-75.520263671875,
					-4.738470077514648,
					-.12287521362304688,
					-36.41456604003906,
					18.125713348388672,
					-14.02833366394043,
					-11.63118839263916,
					12.234237670898438,
					-4.546117782592773
				] }
			]
		}
	]
};
//#endregion
//#region ../../packages/stage-ui-three/src/composables/vrm/lip-sync.ts
function useVRMLipSync(audioNode) {
	const { audioContext } = useAudioContext();
	const { state: lipSyncNode, isReady } = useAsyncState(E(audioContext, lip_sync_profile_default), void 0);
	const RAW_KEYS = [
		"A",
		"E",
		"I",
		"O",
		"U",
		"S"
	];
	const LIP_KEYS = [
		"A",
		"E",
		"I",
		"O",
		"U"
	];
	const BLENDSHAPE_MAP = {
		A: "aa",
		E: "ee",
		I: "ih",
		O: "oh",
		U: "ou"
	};
	const RAW_TO_LIP = {
		A: "A",
		E: "E",
		I: "I",
		O: "O",
		U: "U",
		S: "I"
	};
	const smoothState = {
		A: 0,
		E: 0,
		I: 0,
		O: 0,
		U: 0
	};
	const ATTACK = 50;
	const RELEASE = 30;
	const CAP = .7;
	const SILENCE_VOL = .04;
	const SILENCE_GAIN = .05;
	const IDLE_MS = 160;
	let lastActiveAt = 0;
	watch([isReady, audioNode], ([ready, newAudioNode], [, oldAudioNode]) => {
		if (oldAudioNode && oldAudioNode !== newAudioNode) try {
			oldAudioNode.disconnect();
		} catch {}
		if (!ready || !newAudioNode || !lipSyncNode.value) return;
		try {
			newAudioNode.connect(lipSyncNode.value);
		} catch {}
	}, { immediate: true });
	onUnmounted(() => audioNode.value?.disconnect());
	function update(vrm, delta = .016) {
		const node = lipSyncNode.value;
		if (!vrm?.expressionManager || !node) return;
		const vol = node.volume ?? 0;
		const amp = Math.min(vol * .9, 1) ** .7;
		const projected = {
			A: 0,
			E: 0,
			I: 0,
			O: 0,
			U: 0
		};
		for (const raw of RAW_KEYS) {
			const lip = RAW_TO_LIP[raw];
			const rawVal = node.weights[raw] ?? 0;
			projected[lip] = Math.max(projected[lip], rawVal * amp);
		}
		let winner = "I";
		let runner = "E";
		let winnerVal = -Infinity;
		let runnerVal = -Infinity;
		for (const key of LIP_KEYS) {
			const val = projected[key];
			if (val > winnerVal) {
				runnerVal = winnerVal;
				runner = winner;
				winnerVal = val;
				winner = key;
			} else if (val > runnerVal) {
				runnerVal = val;
				runner = key;
			}
		}
		const now = performance.now();
		let silent = amp < SILENCE_VOL || winnerVal < SILENCE_GAIN;
		if (!silent) lastActiveAt = now;
		if (now - lastActiveAt > IDLE_MS) silent = true;
		const target = {
			A: 0,
			E: 0,
			I: 0,
			O: 0,
			U: 0
		};
		if (!silent) {
			target[winner] = Math.min(CAP, winnerVal);
			target[runner] = Math.min(CAP * .5, runnerVal * .6);
		}
		for (const key of LIP_KEYS) {
			const from = smoothState[key];
			const to = target[key];
			const rate = 1 - Math.exp(-(to > from ? ATTACK : RELEASE) * delta);
			smoothState[key] = from + (to - from) * rate;
			const weight = (smoothState[key] <= .01 ? 0 : smoothState[key]) * .7;
			vrm.expressionManager.setValue(BLENDSHAPE_MAP[key], weight);
		}
	}
	return { update };
}
//#endregion
//#region ../../packages/stage-ui-three/src/assets/vrm/animations/index.ts
var animations = { idleLoop: new URL("" + new URL("idle_loop-Cs1QaHgK.vrma", import.meta.url).href, "" + import.meta.url) };
//#endregion
//#region ../../packages/stage-ui-three/src/utils/vrm-preview.ts
function disposePreviewVrm(vrm, group) {
	group?.removeFromParent();
	if (vrm) VRMUtils.deepDispose(vrm.scene);
}
function disposePreviewRenderer(renderer) {
	renderer.renderLists.dispose();
	renderer.dispose();
	renderer.forceContextLoss();
}
function hasMaterialUpdate(material) {
	return typeof material.update === "function";
}
function updatePreviewVrmMaterials(vrm, delta) {
	vrm?.materials?.forEach((material) => {
		if (hasMaterialUpdate(material)) material.update(delta);
	});
}
/**
* Render a VRM file to an offscreen canvas and return a preview data URL.
*/
async function loadVrmModelPreview(file) {
	const offscreenCanvas = document.createElement("canvas");
	offscreenCanvas.width = 1440;
	offscreenCanvas.height = 2560;
	const renderer = new WebGLRenderer({
		canvas: offscreenCanvas,
		alpha: true,
		antialias: true,
		preserveDrawingBuffer: true
	});
	renderer.setSize(offscreenCanvas.width, offscreenCanvas.height, false);
	renderer.setPixelRatio(1);
	const scene = new Scene();
	const camera = new PerspectiveCamera(40, offscreenCanvas.width / offscreenCanvas.height, .01, 1e3);
	const ambientLight = new AmbientLight(16777215, .8);
	const directionalLight = new DirectionalLight(16777215, .8);
	directionalLight.position.set(1, 1, 1);
	scene.add(ambientLight, directionalLight);
	const objUrl = URL.createObjectURL(file);
	let vrmInstance;
	let vrmGroup;
	let mixer;
	const previewDelta = .1;
	try {
		const vrmData = await loadVrm(objUrl, {
			scene,
			lookAt: true
		});
		if (!vrmData) return;
		vrmInstance = vrmData._vrm;
		vrmGroup = vrmData._vrmGroup;
		const { modelCenter, initialCameraOffset } = vrmData;
		camera.position.copy(modelCenter).add(initialCameraOffset);
		camera.lookAt(modelCenter);
		camera.updateProjectionMatrix();
		try {
			const animation = await loadVRMAnimation(animations.idleLoop.toString());
			const clip = await clipFromVRMAnimation(vrmData._vrm, animation);
			if (clip) {
				reAnchorRootPositionTrack(clip, vrmData._vrm);
				mixer = new AnimationMixer(vrmData._vrm.scene);
				mixer.clipAction(clip).play();
				mixer.update(previewDelta);
			}
		} catch (err) {
			console.warn("Failed to load VRM animation for preview:", err);
		}
		updatePreviewVrmMaterials(vrmInstance, previewDelta);
		renderer.render(scene, camera);
		return offscreenCanvas.toDataURL();
	} finally {
		mixer?.stopAllAction();
		disposePreviewVrm(vrmInstance, vrmGroup);
		scene.clear();
		disposePreviewRenderer(renderer);
		URL.revokeObjectURL(objUrl);
		offscreenCanvas.width = 0;
		offscreenCanvas.height = 0;
	}
}
//#endregion
export { useVRMEmote as a, loadVRMAnimation as c, useIdleEyeSaccades as d, VRMUtils as f, E as i, reAnchorRootPositionTrack as l, animations as n, loadVrm as o, useVRMLipSync as r, clipFromVRMAnimation as s, loadVrmModelPreview as t, useBlink as u };
