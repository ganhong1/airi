import { A as defineComponent, B as nextTick, C as createCommentVNode, F as inject, G as onUnmounted, It as toDisplayString, J as provide, M as guardReactiveProps, O as createVNode, Ot as toRefs, Pt as normalizeProps, R as mergeModels, S as createBlock, St as ref, Tt as shallowRef, W as onMounted, X as renderSlot, _t as isRef, b as computed, g as Suspense, jt as unref, n as Transition, ot as watch, q as openBlock, rt as useModel, st as watchEffect, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { $ as LinearSRGBColorSpace, $t as WebGLRenderTarget, A as FloatType, At as SRGBColorSpace, Bt as TOUCH, C as DepthTexture, D as EventDispatcher, Dt as Ray, E as Euler, Gt as Uniform, Jt as UnsignedInt248Type, Lt as Spherical, Mt as ShaderMaterial, N as HalfFloatType, Ot as Raycaster, Rt as SphericalHarmonics3, S as DepthStencilFormat, Tt as Quaternion, Vt as Texture, W as LightProbe, X as LinearFilter, Xt as Vector3, Yt as Vector2, Z as LinearMipmapLinearFilter, _ as Color, b as DataTextureLoader, bt as Plane, c as AnimationMixer, dt as MeshStandardMaterial, f as Box3, it as MathUtils, jt as Scene, k as Float32BufferAttribute, lt as MeshNormalMaterial, m as BufferGeometry, nt as MOUSE, p as BufferAttribute, pt as NearestFilter, r as WebGLCubeRenderTarget, rt as Material, st as Mesh, t as PMREMGenerator, u as BasicDepthPacking, ut as MeshPhysicalMaterial, vt as OrthographicCamera, x as DataUtils, y as Controls, yt as PerspectiveCamera } from "./three.module-DRKmVe_e.js";
import { a as useTres, i as useLoop, n as extend, o as useTresContext, t as TresCanvas_default } from "./tres-CK1COh-Y.js";
import { i as storeToRefs, n as defineStore } from "./pinia-BYJWgWmD.js";
import { b as round_range_default, u as screen_default } from "./src-B9AWYGn3.js";
import { I as toRef, _ as useLocalStorage, c as useBroadcastChannel, y as useMouse, z as until } from "./dist-BtQB_GF6.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { c as formatHex } from "./settings-CiQYUc5J.js";
import { t as clamp } from "./clamp-CG59hNBp.js";
import { a as stageThreeTraceThreeSceneComponentStateEvent, c as stageThreeTraceThreeSceneSubtreeEvent, d as stageThreeTraceVrmDisposeEndEvent, f as stageThreeTraceVrmDisposeStartEvent, g as stageThreeTraceVrmUpdateFrameEvent, h as stageThreeTraceVrmLoadStartEvent, i as stageThreeTraceRenderInfoEvent, l as stageThreeTraceThreeSceneTransactionEvent, m as stageThreeTraceVrmLoadErrorEvent, n as createVrmSceneSummarySnapshot, o as stageThreeTraceThreeSceneMutationLockEvent, p as stageThreeTraceVrmLoadEndEvent, r as stageThreeTraceHitTestReadEvent, s as stageThreeTraceThreeScenePhaseEvent, t as createThreeRendererMemorySnapshot, u as stageThreeTraceVrmCacheEvent, v as getStageThreeRuntimeTraceContext, y as isStageThreeRuntimeTraceEnabled } from "./trace-CYVoA0dA.js";
import { a as useVRMEmote, c as loadVRMAnimation, d as useIdleEyeSaccades, f as VRMUtils, l as reAnchorRootPositionTrack, o as loadVrm, r as useVRMLipSync, s as clipFromVRMAnimation, u as useBlink } from "./vrm-preview-DVoqjY2b.js";
//#region ../../node_modules/.pnpm/postprocessing@6.39.1_three@0.184.0/node_modules/postprocessing/build/index.js
var fullscreenGeometry = /* @__PURE__ */ (() => {
	const vertices = new Float32Array([
		-1,
		-1,
		0,
		3,
		-1,
		0,
		-1,
		3,
		0
	]);
	const uvs = new Float32Array([
		0,
		0,
		2,
		0,
		0,
		2
	]);
	const geometry = new BufferGeometry();
	geometry.setAttribute("position", new BufferAttribute(vertices, 3));
	geometry.setAttribute("uv", new BufferAttribute(uvs, 2));
	return geometry;
})();
var Pass = class _Pass {
	/**
	* A shared fullscreen triangle.
	*
	* The screen size is 2x2 units (NDC). A triangle needs to be 4x4 units to fill the screen.
	* @see https://michaldrobot.com/2014/04/01/gcn-execution-patterns-in-full-screen-passes/
	* @type {BufferGeometry}
	* @internal
	*/
	static get fullscreenGeometry() {
		return fullscreenGeometry;
	}
	/**
	* Constructs a new pass.
	*
	* @param {String} [name] - The name of this pass. Does not have to be unique.
	* @param {Scene} [scene] - The scene to render. The default scene contains a single mesh that fills the screen.
	* @param {Camera} [camera] - A camera. Fullscreen effect passes don't require a camera.
	*/
	constructor(name = "Pass", scene = new Scene(), camera = new OrthographicCamera()) {
		this.name = name;
		this.renderer = null;
		this.scene = scene;
		this.camera = camera;
		this.screen = null;
		this.rtt = true;
		this.needsSwap = true;
		this.needsDepthBlit = false;
		this.needsDepthTexture = false;
		this.enabled = true;
	}
	/**
	* Sets the render to screen flag.
	*
	* If this flag is changed, the fullscreen material will be updated as well.
	*
	* @type {Boolean}
	*/
	get renderToScreen() {
		return !this.rtt;
	}
	set renderToScreen(value) {
		if (this.rtt === value) {
			const material = this.fullscreenMaterial;
			if (material !== null) material.needsUpdate = true;
			this.rtt = !value;
		}
	}
	/**
	* Sets the main scene.
	*
	* @type {Scene}
	*/
	set mainScene(value) {}
	/**
	* Sets the main camera.
	*
	* @type {Camera}
	*/
	set mainCamera(value) {}
	/**
	* Sets the renderer
	*
	* @deprecated
	* @param {WebGLRenderer} renderer - The renderer.
	*/
	setRenderer(renderer) {
		this.renderer = renderer;
	}
	/**
	* Indicates whether this pass is enabled.
	*
	* @deprecated Use enabled instead.
	* @return {Boolean} Whether this pass is enabled.
	*/
	isEnabled() {
		return this.enabled;
	}
	/**
	* Enables or disables this pass.
	*
	* @deprecated Use enabled instead.
	* @param {Boolean} value - Whether the pass should be enabled.
	*/
	setEnabled(value) {
		this.enabled = value;
	}
	/**
	* The fullscreen material.
	*
	* @type {Material}
	*/
	get fullscreenMaterial() {
		return this.screen !== null ? this.screen.material : null;
	}
	set fullscreenMaterial(value) {
		let screen = this.screen;
		if (screen !== null) screen.material = value;
		else {
			screen = new Mesh(_Pass.fullscreenGeometry, value);
			screen.frustumCulled = false;
			if (this.scene === null) this.scene = new Scene();
			this.scene.add(screen);
			this.screen = screen;
		}
	}
	/**
	* Returns the current fullscreen material.
	*
	* @deprecated Use fullscreenMaterial instead.
	* @return {Material} The current fullscreen material, or null if there is none.
	*/
	getFullscreenMaterial() {
		return this.fullscreenMaterial;
	}
	/**
	* Sets the fullscreen material.
	*
	* @deprecated Use fullscreenMaterial instead.
	* @protected
	* @param {Material} value - A fullscreen material.
	*/
	setFullscreenMaterial(value) {
		this.fullscreenMaterial = value;
	}
	/**
	* Returns the current depth texture.
	*
	* @return {Texture} The current depth texture, or null if there is none.
	*/
	getDepthTexture() {
		return null;
	}
	/**
	* Sets the depth texture.
	*
	* This method will be called automatically by the {@link EffectComposer}.
	* You may override this method if your pass relies on the depth information of a preceding {@link RenderPass}.
	*
	* @param {Texture} depthTexture - A depth texture.
	* @param {DepthPackingStrategy} [depthPacking=BasicDepthPacking] - The depth packing.
	*/
	setDepthTexture(depthTexture, depthPacking = BasicDepthPacking) {}
	/**
	* Renders this pass.
	*
	* This is an abstract method that must be overridden.
	*
	* @abstract
	* @throws {Error} An error is thrown if the method is not overridden.
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		throw new Error("Render method not implemented!");
	}
	/**
	* Sets the size.
	*
	* You may override this method if you want to be informed about the size of the backbuffer/canvas.
	* This method is called before {@link initialize} and every time the size of the {@link EffectComposer} changes.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {}
	/**
	* Performs initialization tasks.
	*
	* This method is called when this pass is added to an {@link EffectComposer}.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel or not.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {}
	/**
	* Performs a shallow search for disposable properties and deletes them.
	*
	* The {@link EffectComposer} calls this method when it is being destroyed. You can use it independently to free
	* memory when you're certain that you don't need this pass anymore.
	*/
	dispose() {
		for (const key of Object.keys(this)) {
			const property = this[key];
			if (property instanceof WebGLRenderTarget || property instanceof Material || property instanceof Texture || property instanceof _Pass) this[key].dispose();
		}
		if (this.fullscreenMaterial !== null) this.fullscreenMaterial.dispose();
	}
};
var ClearMaskPass = class extends Pass {
	/**
	* Constructs a new clear mask pass.
	*/
	constructor() {
		super("ClearMaskPass", null, null);
		this.needsSwap = false;
	}
	/**
	* Disables the global stencil test.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const stencil = renderer.state.buffers.stencil;
		stencil.setLocked(false);
		stencil.setTest(false);
	}
};
var copy_default = `#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`;
var common_default = `varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}`;
var CopyMaterial = class extends ShaderMaterial {
	/**
	* Constructs a new copy material.
	*/
	constructor() {
		super({
			name: "CopyMaterial",
			defines: {
				COLOR_SPACE_CONVERSION: "1",
				DEPTH_PACKING: "0",
				COLOR_WRITE: "1"
			},
			uniforms: {
				inputBuffer: new Uniform(null),
				depthBuffer: new Uniform(null),
				channelWeights: new Uniform(null),
				opacity: new Uniform(1)
			},
			blending: 0,
			toneMapped: false,
			depthWrite: false,
			depthTest: false,
			fragmentShader: copy_default,
			vertexShader: common_default
		});
		this.depthFunc = 1;
	}
	/**
	* The input buffer.
	*
	* @type {Texture}
	*/
	get inputBuffer() {
		return this.uniforms.inputBuffer.value;
	}
	set inputBuffer(value) {
		const colorWrite = value !== null;
		if (this.colorWrite !== colorWrite) {
			if (colorWrite) this.defines.COLOR_WRITE = true;
			else delete this.defines.COLOR_WRITE;
			this.colorWrite = colorWrite;
			this.needsUpdate = true;
		}
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* A depth buffer.
	*
	* @type {Texture}
	*/
	get depthBuffer() {
		return this.uniforms.depthBuffer.value;
	}
	set depthBuffer(value) {
		const depthWrite = value !== null;
		if (this.depthWrite !== depthWrite) {
			if (depthWrite) this.defines.DEPTH_WRITE = true;
			else delete this.defines.DEPTH_WRITE;
			this.depthTest = depthWrite;
			this.depthWrite = depthWrite;
			this.needsUpdate = true;
		}
		this.uniforms.depthBuffer.value = value;
	}
	/**
	* The depth packing strategy of the depth buffer.
	*
	* @type {DepthPackingStrategies}
	*/
	set depthPacking(value) {
		this.defines.DEPTH_PACKING = value.toFixed(0);
		this.needsUpdate = true;
	}
	/**
	* Indicates whether output color space conversion is enabled.
	*
	* @type {Boolean}
	*/
	get colorSpaceConversion() {
		return this.defines.COLOR_SPACE_CONVERSION !== void 0;
	}
	set colorSpaceConversion(value) {
		if (this.colorSpaceConversion !== value) {
			if (value) this.defines.COLOR_SPACE_CONVERSION = true;
			else delete this.defines.COLOR_SPACE_CONVERSION;
			this.needsUpdate = true;
		}
	}
	/**
	* Color channel weights that modulate texels from the input buffer.
	*
	* Set to `null` to disable.
	*
	* @type {Vector4 | null}
	*/
	get channelWeights() {
		return this.uniforms.channelWeights.value;
	}
	set channelWeights(value) {
		if (value !== null) {
			this.defines.USE_WEIGHTS = "1";
			this.uniforms.channelWeights.value = value;
		} else delete this.defines.USE_WEIGHTS;
		this.needsUpdate = true;
	}
	/**
	* Sets the input buffer.
	*
	* @deprecated Use inputBuffer instead.
	* @param {Number} value - The buffer.
	*/
	setInputBuffer(value) {
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* Returns the opacity.
	*
	* @deprecated Use opacity instead.
	* @return {Number} The opacity.
	*/
	getOpacity(value) {
		return this.uniforms.opacity.value;
	}
	/**
	* Sets the opacity.
	*
	* @deprecated Use opacity instead.
	* @param {Number} value - The opacity.
	*/
	setOpacity(value) {
		this.uniforms.opacity.value = value;
	}
};
var CopyPass = class extends Pass {
	/**
	* Constructs a new save pass.
	*
	* @param {WebGLRenderTarget} [renderTarget] - A render target.
	* @param {Boolean} [autoResize=true] - Whether the render target size should be updated automatically.
	*/
	constructor(renderTarget, autoResize = true) {
		super("CopyPass");
		this.fullscreenMaterial = new CopyMaterial();
		this.needsSwap = false;
		this.renderTarget = renderTarget;
		if (renderTarget === void 0) {
			this.renderTarget = new WebGLRenderTarget(1, 1, {
				minFilter: LinearFilter,
				magFilter: LinearFilter,
				stencilBuffer: false,
				depthBuffer: false
			});
			this.renderTarget.texture.name = "CopyPass.Target";
		}
		this.autoResize = autoResize;
	}
	/**
	* Enables or disables auto resizing of the render target.
	*
	* @deprecated Use autoResize instead.
	* @type {Boolean}
	*/
	get resize() {
		return this.autoResize;
	}
	set resize(value) {
		this.autoResize = value;
	}
	/**
	* The output texture.
	*
	* @type {Texture}
	*/
	get texture() {
		return this.renderTarget.texture;
	}
	/**
	* Returns the output texture.
	*
	* @deprecated Use texture instead.
	* @return {Texture} The texture.
	*/
	getTexture() {
		return this.renderTarget.texture;
	}
	/**
	* Enables or disables auto resizing of the render target.
	*
	* @deprecated Use autoResize instead.
	* @param {Boolean} value - Whether the render target size should be updated automatically.
	*/
	setAutoResizeEnabled(value) {
		this.autoResize = value;
	}
	/**
	* Saves the input buffer.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		this.fullscreenMaterial.inputBuffer = inputBuffer.texture;
		renderer.setRenderTarget(this.renderToScreen ? null : this.renderTarget);
		renderer.render(this.scene, this.camera);
	}
	/**
	* Updates the size of this pass.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		if (this.autoResize) this.renderTarget.setSize(width, height);
	}
	/**
	* Performs initialization tasks.
	*
	* @param {WebGLRenderer} renderer - A renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {
		if (frameBufferType !== void 0) {
			this.renderTarget.texture.type = frameBufferType;
			if (frameBufferType !== 1009) this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1";
			else if (renderer !== null && renderer.outputColorSpace === "srgb") this.renderTarget.texture.colorSpace = SRGBColorSpace;
		}
	}
};
var color = /* @__PURE__ */ new Color();
var ClearPass = class extends Pass {
	/**
	* Constructs a new clear pass.
	*
	* @param {Boolean} [color=true] - Determines whether the color buffer should be cleared.
	* @param {Boolean} [depth=true] - Determines whether the depth buffer should be cleared.
	* @param {Boolean} [stencil=false] - Determines whether the stencil buffer should be cleared.
	*/
	constructor(color2 = true, depth = true, stencil = false) {
		super("ClearPass", null, null);
		this.needsSwap = false;
		this.color = color2;
		this.depth = depth;
		this.stencil = stencil;
		this.overrideClearColor = null;
		this.overrideClearAlpha = -1;
	}
	/**
	* Sets the clear flags.
	*
	* @param {Boolean} color - Whether the color buffer should be cleared.
	* @param {Boolean} depth - Whether the depth buffer should be cleared.
	* @param {Boolean} stencil - Whether the stencil buffer should be cleared.
	*/
	setClearFlags(color2, depth, stencil) {
		this.color = color2;
		this.depth = depth;
		this.stencil = stencil;
	}
	/**
	* Returns the override clear color. Default is null.
	*
	* @deprecated Use overrideClearColor instead.
	* @return {Color} The clear color.
	*/
	getOverrideClearColor() {
		return this.overrideClearColor;
	}
	/**
	* Sets the override clear color.
	*
	* @deprecated Use overrideClearColor instead.
	* @param {Color} value - The clear color.
	*/
	setOverrideClearColor(value) {
		this.overrideClearColor = value;
	}
	/**
	* Returns the override clear alpha. Default is -1.
	*
	* @deprecated Use overrideClearAlpha instead.
	* @return {Number} The clear alpha.
	*/
	getOverrideClearAlpha() {
		return this.overrideClearAlpha;
	}
	/**
	* Sets the override clear alpha.
	*
	* @deprecated Use overrideClearAlpha instead.
	* @param {Number} value - The clear alpha.
	*/
	setOverrideClearAlpha(value) {
		this.overrideClearAlpha = value;
	}
	/**
	* Clears the input buffer or the screen.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const overrideClearColor = this.overrideClearColor;
		const overrideClearAlpha = this.overrideClearAlpha;
		const clearAlpha = renderer.getClearAlpha();
		const hasOverrideClearColor = overrideClearColor !== null;
		const hasOverrideClearAlpha = overrideClearAlpha >= 0;
		if (hasOverrideClearColor) {
			renderer.getClearColor(color);
			renderer.setClearColor(overrideClearColor, hasOverrideClearAlpha ? overrideClearAlpha : clearAlpha);
		} else if (hasOverrideClearAlpha) renderer.setClearAlpha(overrideClearAlpha);
		renderer.setRenderTarget(this.renderToScreen ? null : inputBuffer);
		renderer.clear(this.color, this.depth, this.stencil);
		if (hasOverrideClearColor) renderer.setClearColor(color, clearAlpha);
		else if (hasOverrideClearAlpha) renderer.setClearAlpha(clearAlpha);
	}
};
var MaskPass = class extends Pass {
	/**
	* Constructs a new mask pass.
	*
	* @param {Scene} scene - The scene to render.
	* @param {Camera} camera - The camera to use.
	*/
	constructor(scene, camera) {
		super("MaskPass", scene, camera);
		this.needsSwap = false;
		this.clearPass = new ClearPass(false, false, true);
		this.inverse = false;
	}
	set mainScene(value) {
		this.scene = value;
	}
	set mainCamera(value) {
		this.camera = value;
	}
	/**
	* Indicates whether the mask should be inverted.
	*
	* @type {Boolean}
	*/
	get inverted() {
		return this.inverse;
	}
	set inverted(value) {
		this.inverse = value;
	}
	/**
	* Indicates whether this pass should clear the stencil buffer.
	*
	* @type {Boolean}
	* @deprecated Use clearPass.enabled instead.
	*/
	get clear() {
		return this.clearPass.enabled;
	}
	set clear(value) {
		this.clearPass.enabled = value;
	}
	/**
	* Returns the internal clear pass.
	*
	* @deprecated Use clearPass.enabled instead.
	* @return {ClearPass} The clear pass.
	*/
	getClearPass() {
		return this.clearPass;
	}
	/**
	* Indicates whether the mask is inverted.
	*
	* @deprecated Use inverted instead.
	* @return {Boolean} Whether the mask is inverted.
	*/
	isInverted() {
		return this.inverted;
	}
	/**
	* Enables or disable mask inversion.
	*
	* @deprecated Use inverted instead.
	* @param {Boolean} value - Whether the mask should be inverted.
	*/
	setInverted(value) {
		this.inverted = value;
	}
	/**
	* Renders the effect.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const context = renderer.getContext();
		const buffers = renderer.state.buffers;
		const scene = this.scene;
		const camera = this.camera;
		const clearPass = this.clearPass;
		const writeValue = this.inverted ? 0 : 1;
		const clearValue = 1 - writeValue;
		buffers.color.setMask(false);
		buffers.depth.setMask(false);
		buffers.color.setLocked(true);
		buffers.depth.setLocked(true);
		buffers.stencil.setTest(true);
		buffers.stencil.setOp(context.REPLACE, context.REPLACE, context.REPLACE);
		buffers.stencil.setFunc(context.ALWAYS, writeValue, 4294967295);
		buffers.stencil.setClear(clearValue);
		buffers.stencil.setLocked(true);
		if (this.clearPass.enabled) if (this.renderToScreen) clearPass.render(renderer, null);
		else {
			clearPass.render(renderer, inputBuffer);
			clearPass.render(renderer, outputBuffer);
		}
		if (this.renderToScreen) {
			renderer.setRenderTarget(null);
			renderer.render(scene, camera);
		} else {
			renderer.setRenderTarget(inputBuffer);
			renderer.render(scene, camera);
			renderer.setRenderTarget(outputBuffer);
			renderer.render(scene, camera);
		}
		buffers.color.setLocked(false);
		buffers.depth.setLocked(false);
		buffers.stencil.setLocked(false);
		buffers.stencil.setFunc(context.EQUAL, 1, 4294967295);
		buffers.stencil.setOp(context.KEEP, context.KEEP, context.KEEP);
		buffers.stencil.setLocked(true);
	}
};
var MILLISECONDS_TO_SECONDS = 1 / 1e3;
var SECONDS_TO_MILLISECONDS = 1e3;
var Timer = class {
	/**
	* Constructs a new timer.
	*/
	constructor() {
		this.startTime = performance.now();
		this.previousTime = 0;
		this.currentTime = 0;
		this._delta = 0;
		this._elapsed = 0;
		this._fixedDelta = 1e3 / 60;
		this.timescale = 1;
		this.useFixedDelta = false;
		this._autoReset = false;
	}
	/**
	* Enables or disables auto reset based on page visibility.
	*
	* If enabled, the timer will be reset when the page becomes visible. This effectively pauses the timer when the page
	* is hidden. Has no effect if the API is not supported.
	*
	* @type {Boolean}
	* @see https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API
	*/
	get autoReset() {
		return this._autoReset;
	}
	set autoReset(value) {
		if (typeof document !== "undefined" && document.hidden !== void 0) {
			if (value) document.addEventListener("visibilitychange", this);
			else document.removeEventListener("visibilitychange", this);
			this._autoReset = value;
		}
	}
	get delta() {
		return this._delta * MILLISECONDS_TO_SECONDS;
	}
	get fixedDelta() {
		return this._fixedDelta * MILLISECONDS_TO_SECONDS;
	}
	set fixedDelta(value) {
		this._fixedDelta = value * SECONDS_TO_MILLISECONDS;
	}
	get elapsed() {
		return this._elapsed * MILLISECONDS_TO_SECONDS;
	}
	/**
	* Updates this timer.
	*
	* @param {Boolean} [timestamp] - The current time in milliseconds.
	*/
	update(timestamp) {
		if (this.useFixedDelta) this._delta = this.fixedDelta;
		else {
			this.previousTime = this.currentTime;
			this.currentTime = (timestamp !== void 0 ? timestamp : performance.now()) - this.startTime;
			this._delta = this.currentTime - this.previousTime;
		}
		this._delta *= this.timescale;
		this._elapsed += this._delta;
	}
	/**
	* Resets this timer.
	*/
	reset() {
		this._delta = 0;
		this._elapsed = 0;
		this.currentTime = performance.now() - this.startTime;
	}
	getDelta() {
		return this.delta;
	}
	getElapsed() {
		return this.elapsed;
	}
	handleEvent(e) {
		if (!document.hidden) this.currentTime = performance.now() - this.startTime;
	}
	dispose() {
		this.autoReset = false;
	}
};
var EffectComposer = class {
	/**
	* Constructs a new effect composer.
	*
	* @param {WebGLRenderer} renderer - The renderer that should be used.
	* @param {Object} [options] - The options.
	* @param {Boolean} [options.depthBuffer=true] - Whether the main render targets should have a depth buffer.
	* @param {Boolean} [options.stencilBuffer=false] - Whether the main render targets should have a stencil buffer.
	* @param {Number} [options.multisampling=0] - The number of samples used for multisample antialiasing. Requires WebGL 2.
	* @param {Number} [options.frameBufferType] - The type of the internal frame buffers. It's recommended to use HalfFloatType if possible.
	*/
	constructor(renderer = null, { depthBuffer = true, stencilBuffer = false, multisampling = 0, frameBufferType } = {}) {
		this.renderer = null;
		this.inputBuffer = this.createBuffer(depthBuffer, stencilBuffer, frameBufferType, multisampling);
		this.outputBuffer = this.inputBuffer.clone();
		this.copyPass = new CopyPass();
		this.depthTexture = null;
		this.depthRenderTarget = null;
		this.passes = [];
		this.timer = new Timer();
		this.autoRenderToScreen = true;
		this.setRenderer(renderer);
	}
	/**
	* The current amount of samples used for multisample anti-aliasing.
	*
	* @type {Number}
	*/
	get multisampling() {
		return this.inputBuffer.samples;
	}
	/**
	* Sets the amount of MSAA samples.
	*
	* Requires WebGL 2. Set to zero to disable multisampling.
	*
	* @type {Number}
	*/
	set multisampling(value) {
		const buffer = this.inputBuffer;
		const multisampling = this.multisampling;
		if (multisampling > 0 && value > 0) {
			this.inputBuffer.samples = value;
			this.outputBuffer.samples = value;
			this.inputBuffer.dispose();
			this.outputBuffer.dispose();
		} else if (multisampling !== value) {
			this.inputBuffer.dispose();
			this.outputBuffer.dispose();
			this.inputBuffer = this.createBuffer(buffer.depthBuffer, buffer.stencilBuffer, buffer.texture.type, value);
			this.outputBuffer = this.inputBuffer.clone();
		}
	}
	/**
	* Returns the internal timer.
	*
	* @return {Timer} The timer.
	*/
	getTimer() {
		return this.timer;
	}
	/**
	* Returns the renderer.
	*
	* @return {WebGLRenderer} The renderer.
	*/
	getRenderer() {
		return this.renderer;
	}
	/**
	* Sets the renderer.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	*/
	setRenderer(renderer) {
		this.renderer = renderer;
		if (renderer !== null) {
			const size = renderer.getSize(new Vector2());
			const alpha = renderer.getContext().getContextAttributes().alpha;
			const frameBufferType = this.inputBuffer.texture.type;
			if (frameBufferType === 1009 && renderer.outputColorSpace === "srgb") {
				this.inputBuffer.texture.colorSpace = SRGBColorSpace;
				this.outputBuffer.texture.colorSpace = SRGBColorSpace;
				this.inputBuffer.dispose();
				this.outputBuffer.dispose();
			}
			renderer.autoClear = false;
			this.setSize(size.width, size.height);
			for (const pass of this.passes) pass.initialize(renderer, alpha, frameBufferType);
		}
	}
	/**
	* Replaces the current renderer with the given one.
	*
	* The auto clear mechanism of the provided renderer will be disabled. If the new render size differs from the
	* previous one, all passes will be updated.
	*
	* By default, the DOM element of the current renderer will automatically be removed from its parent node and the DOM
	* element of the new renderer will take its place.
	*
	* @deprecated Use setRenderer instead.
	* @param {WebGLRenderer} renderer - The new renderer.
	* @param {Boolean} updateDOM - Indicates whether the old canvas should be replaced by the new one in the DOM.
	* @return {WebGLRenderer} The old renderer.
	*/
	replaceRenderer(renderer, updateDOM = true) {
		const oldRenderer = this.renderer;
		const parent = oldRenderer.domElement.parentNode;
		this.setRenderer(renderer);
		if (updateDOM && parent !== null) {
			parent.removeChild(oldRenderer.domElement);
			parent.appendChild(renderer.domElement);
		}
		return oldRenderer;
	}
	/**
	* Creates a depth texture attachment that will be provided to all passes.
	*
	* To prevent errors or incorrect behavior when the same depth buffer is attached to the input and output buffers,
	* a separate stable depth target is created alongside the ping-pong buffers.  All passes receive the stable target's
	* depth texture, which is never used as a render output and therefore cannot create a feedback loop.  The stable
	* texture is populated each frame via blitFramebuffer immediately before the first buffer swap.
	*
	* @private
	* @return {DepthTexture} The stable depth texture distributed to passes.
	*/
	createDepthTexture() {
		const inputBuffer = this.inputBuffer;
		const depthTexture = new DepthTexture();
		this.depthTexture = depthTexture;
		if (inputBuffer.stencilBuffer) {
			depthTexture.format = DepthStencilFormat;
			depthTexture.type = UnsignedInt248Type;
		} else depthTexture.type = FloatType;
		const stableDepthTexture = depthTexture.clone();
		stableDepthTexture.name = "EffectComposer.StableDepth";
		this.depthRenderTarget = new WebGLRenderTarget(inputBuffer.width, inputBuffer.height, {
			depthBuffer: true,
			stencilBuffer: inputBuffer.stencilBuffer,
			depthTexture: stableDepthTexture
		});
		return stableDepthTexture;
	}
	/**
	* Copies the depth buffer from the src render target into the stable depth target.
	*
	* @private
	* @param {WebGLRenderTarget} renderTarget - The render target whose depth buffer should be copied.
	*/
	blitDepthBuffer(renderTarget) {
		const renderer = this.renderer;
		const depthRenderTarget = this.depthRenderTarget;
		const props = renderer.properties;
		const gl = renderer.getContext();
		renderer.setRenderTarget(depthRenderTarget);
		const srcFBO = props.get(renderTarget).__webglFramebuffer;
		const dstFBO = props.get(depthRenderTarget).__webglFramebuffer;
		const blitMask = renderTarget.stencilBuffer ? gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT : gl.DEPTH_BUFFER_BIT;
		gl.bindFramebuffer(gl.READ_FRAMEBUFFER, srcFBO);
		gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, dstFBO);
		gl.blitFramebuffer(0, 0, renderTarget.width, renderTarget.height, 0, 0, depthRenderTarget.width, depthRenderTarget.height, blitMask, gl.NEAREST);
		gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
		gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
		renderer.setRenderTarget(null);
	}
	/**
	* Deletes the current depth texture.
	*
	* @private
	*/
	deleteDepthTexture() {
		if (this.depthTexture !== null) {
			this.depthTexture.dispose();
			this.depthTexture = null;
			this.depthRenderTarget.dispose();
			this.depthRenderTarget = null;
			this.inputBuffer.depthTexture = null;
			this.outputBuffer.depthTexture = null;
			for (const pass of this.passes) pass.setDepthTexture(null);
		}
	}
	/**
	* Creates a new render target.
	*
	* @private
	* @param {Boolean} depthBuffer - Whether the render target should have a depth buffer.
	* @param {Boolean} stencilBuffer - Whether the render target should have a stencil buffer.
	* @param {Number} type - The frame buffer type.
	* @param {Number} multisampling - The number of samples to use for antialiasing.
	* @return {WebGLRenderTarget} A new render target that equals the renderer's canvas.
	*/
	createBuffer(depthBuffer, stencilBuffer, type, multisampling) {
		const renderer = this.renderer;
		const size = renderer === null ? new Vector2() : renderer.getDrawingBufferSize(new Vector2());
		const options = {
			minFilter: LinearFilter,
			magFilter: LinearFilter,
			stencilBuffer,
			depthBuffer,
			type
		};
		const renderTarget = new WebGLRenderTarget(size.width, size.height, options);
		if (multisampling > 0) renderTarget.samples = multisampling;
		if (type === 1009 && renderer !== null && renderer.outputColorSpace === "srgb") renderTarget.texture.colorSpace = SRGBColorSpace;
		renderTarget.texture.name = "EffectComposer.Buffer";
		renderTarget.texture.generateMipmaps = false;
		return renderTarget;
	}
	/**
	* Can be used to change the main scene for all registered passes and effects.
	*
	* @param {Scene} scene - The scene.
	*/
	setMainScene(scene) {
		for (const pass of this.passes) pass.mainScene = scene;
	}
	/**
	* Can be used to change the main camera for all registered passes and effects.
	*
	* @param {Camera} camera - The camera.
	*/
	setMainCamera(camera) {
		for (const pass of this.passes) pass.mainCamera = camera;
	}
	/**
	* Adds a pass, optionally at a specific index.
	*
	* @param {Pass} pass - A new pass.
	* @param {Number} [index] - An index at which the pass should be inserted.
	*/
	addPass(pass, index) {
		const passes = this.passes;
		const renderer = this.renderer;
		const drawingBufferSize = renderer.getDrawingBufferSize(new Vector2());
		const alpha = renderer.getContext().getContextAttributes().alpha;
		const frameBufferType = this.inputBuffer.texture.type;
		pass.renderer = renderer;
		pass.setSize(drawingBufferSize.width, drawingBufferSize.height);
		pass.initialize(renderer, alpha, frameBufferType);
		if (this.autoRenderToScreen) {
			if (passes.length > 0) passes[passes.length - 1].renderToScreen = false;
			if (pass.renderToScreen) this.autoRenderToScreen = false;
		}
		if (index !== void 0) passes.splice(index, 0, pass);
		else passes.push(pass);
		if (this.autoRenderToScreen) passes[passes.length - 1].renderToScreen = true;
		if (pass.needsDepthTexture || this.depthTexture !== null) if (this.depthTexture === null) {
			const stableDepthTexture = this.createDepthTexture();
			for (pass of passes) pass.setDepthTexture(stableDepthTexture);
		} else {
			const stableDepthTexture = this.depthRenderTarget.depthTexture;
			pass.setDepthTexture(stableDepthTexture);
		}
	}
	/**
	* Removes a pass.
	*
	* @param {Pass} pass - The pass.
	*/
	removePass(pass) {
		const passes = this.passes;
		const index = passes.indexOf(pass);
		if (index !== -1 && passes.splice(index, 1).length > 0) {
			if (this.depthTexture !== null) {
				const reducer = (a, b) => a || b.needsDepthTexture;
				if (!passes.reduce(reducer, false)) {
					const stableDepthTexture = this.depthRenderTarget.depthTexture;
					if (pass.getDepthTexture() === stableDepthTexture) pass.setDepthTexture(null);
					this.deleteDepthTexture();
				}
			}
			if (this.autoRenderToScreen) {
				if (index === passes.length) {
					pass.renderToScreen = false;
					if (passes.length > 0) passes[passes.length - 1].renderToScreen = true;
				}
			}
		}
	}
	/**
	* Removes all passes.
	*/
	removeAllPasses() {
		const passes = this.passes;
		this.deleteDepthTexture();
		if (passes.length > 0) {
			if (this.autoRenderToScreen) passes[passes.length - 1].renderToScreen = false;
			this.passes = [];
		}
	}
	/**
	* Renders all enabled passes in the order in which they were added.
	*
	* @param {Number} [deltaTime] - The time since the last frame in seconds.
	*/
	render(deltaTime) {
		const renderer = this.renderer;
		const copyPass = this.copyPass;
		let inputBuffer = this.inputBuffer;
		let outputBuffer = this.outputBuffer;
		let buffer;
		let stencilTest = false;
		if (deltaTime === void 0) {
			this.timer.update();
			deltaTime = this.timer.getDelta();
		}
		for (const pass of this.passes) {
			if (!pass.enabled) continue;
			inputBuffer.depthTexture = this.depthTexture;
			outputBuffer.depthTexture = null;
			pass.render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest);
			if (pass.needsDepthBlit) {
				if (this.depthRenderTarget !== null) this.blitDepthBuffer(inputBuffer);
			}
			if (pass.needsSwap) {
				if (stencilTest) {
					copyPass.renderToScreen = pass.renderToScreen;
					const context = renderer.getContext();
					const stencil = renderer.state.buffers.stencil;
					stencil.setFunc(context.NOTEQUAL, 1, 4294967295);
					copyPass.render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest);
					stencil.setFunc(context.EQUAL, 1, 4294967295);
				}
				buffer = inputBuffer;
				inputBuffer = outputBuffer;
				outputBuffer = buffer;
			}
			if (pass instanceof MaskPass) stencilTest = true;
			else if (pass instanceof ClearMaskPass) stencilTest = false;
		}
	}
	/**
	* Sets the size of the buffers, passes and the renderer.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	* @param {Boolean} [updateStyle] - Determines whether the style of the canvas should be updated.
	*/
	setSize(width, height, updateStyle) {
		const renderer = this.renderer;
		const currentSize = renderer.getSize(new Vector2());
		if (width === void 0 || height === void 0) {
			width = currentSize.width;
			height = currentSize.height;
		}
		if (currentSize.width !== width || currentSize.height !== height) renderer.setSize(width, height, updateStyle);
		const drawingBufferSize = renderer.getDrawingBufferSize(new Vector2());
		this.inputBuffer.setSize(drawingBufferSize.width, drawingBufferSize.height);
		this.outputBuffer.setSize(drawingBufferSize.width, drawingBufferSize.height);
		if (this.depthRenderTarget !== null) this.depthRenderTarget.setSize(drawingBufferSize.width, drawingBufferSize.height);
		for (const pass of this.passes) pass.setSize(drawingBufferSize.width, drawingBufferSize.height);
	}
	/**
	* Resets this composer by deleting all passes and creating new buffers.
	*/
	reset() {
		this.dispose();
		this.autoRenderToScreen = true;
	}
	/**
	* Disposes this composer and all passes.
	*/
	dispose() {
		for (const pass of this.passes) pass.dispose();
		this.passes = [];
		if (this.inputBuffer !== null) this.inputBuffer.dispose();
		if (this.outputBuffer !== null) this.outputBuffer.dispose();
		this.deleteDepthTexture();
		this.copyPass.dispose();
		this.timer.dispose();
		Pass.fullscreenGeometry.dispose();
	}
};
var EffectAttribute = {
	NONE: 0,
	DEPTH: 1,
	CONVOLUTION: 2
};
var EffectShaderSection = {
	FRAGMENT_HEAD: "FRAGMENT_HEAD",
	FRAGMENT_MAIN_UV: "FRAGMENT_MAIN_UV",
	FRAGMENT_MAIN_IMAGE: "FRAGMENT_MAIN_IMAGE",
	VERTEX_HEAD: "VERTEX_HEAD",
	VERTEX_MAIN_SUPPORT: "VERTEX_MAIN_SUPPORT"
};
var EffectShaderData = class {
	/**
	* Constructs new shader data.
	*/
	constructor() {
		this.shaderParts = /* @__PURE__ */ new Map([
			[EffectShaderSection.FRAGMENT_HEAD, null],
			[EffectShaderSection.FRAGMENT_MAIN_UV, null],
			[EffectShaderSection.FRAGMENT_MAIN_IMAGE, null],
			[EffectShaderSection.VERTEX_HEAD, null],
			[EffectShaderSection.VERTEX_MAIN_SUPPORT, null]
		]);
		this.defines = /* @__PURE__ */ new Map();
		this.uniforms = /* @__PURE__ */ new Map();
		this.blendModes = /* @__PURE__ */ new Map();
		this.extensions = /* @__PURE__ */ new Set();
		this.attributes = EffectAttribute.NONE;
		this.varyings = /* @__PURE__ */ new Set();
		this.uvTransformation = false;
		this.readDepth = false;
		this.colorSpace = LinearSRGBColorSpace;
	}
};
var workaroundEnabled = false;
var OverrideMaterialManager = class {
	/**
	* Constructs a new override material manager.
	*
	* @param {Material} [material=null] - An override material.
	*/
	constructor(material = null) {
		this.originalMaterials = /* @__PURE__ */ new Map();
		this.material = null;
		this.materials = null;
		this.materialsBackSide = null;
		this.materialsDoubleSide = null;
		this.materialsFlatShaded = null;
		this.materialsFlatShadedBackSide = null;
		this.materialsFlatShadedDoubleSide = null;
		this.setMaterial(material);
		this.meshCount = 0;
		this.replaceMaterial = (node) => {
			if (node.isMesh) {
				let materials;
				if (node.material.flatShading) switch (node.material.side) {
					case 2:
						materials = this.materialsFlatShadedDoubleSide;
						break;
					case 1:
						materials = this.materialsFlatShadedBackSide;
						break;
					default:
						materials = this.materialsFlatShaded;
						break;
				}
				else switch (node.material.side) {
					case 2:
						materials = this.materialsDoubleSide;
						break;
					case 1:
						materials = this.materialsBackSide;
						break;
					default:
						materials = this.materials;
						break;
				}
				this.originalMaterials.set(node, node.material);
				if (node.isSkinnedMesh) node.material = materials[2];
				else if (node.isInstancedMesh) node.material = materials[1];
				else node.material = materials[0];
				++this.meshCount;
			}
		};
	}
	/**
	* Clones the given material.
	*
	* @private
	* @param {Material} material - The material.
	* @return {Material} The cloned material.
	*/
	cloneMaterial(material) {
		if (!(material instanceof ShaderMaterial)) return material.clone();
		const uniforms = material.uniforms;
		const textureUniforms = /* @__PURE__ */ new Map();
		for (const key in uniforms) {
			const value = uniforms[key].value;
			if (value.isRenderTargetTexture) {
				uniforms[key].value = null;
				textureUniforms.set(key, value);
			}
		}
		const clone = material.clone();
		for (const entry of textureUniforms) {
			uniforms[entry[0]].value = entry[1];
			clone.uniforms[entry[0]].value = entry[1];
		}
		return clone;
	}
	/**
	* Sets the override material.
	*
	* @param {Material} material - The material.
	*/
	setMaterial(material) {
		this.disposeMaterials();
		this.material = material;
		if (material !== null) {
			const materials = this.materials = [
				this.cloneMaterial(material),
				this.cloneMaterial(material),
				this.cloneMaterial(material)
			];
			for (const m2 of materials) {
				m2.uniforms = Object.assign({}, material.uniforms);
				m2.side = 0;
			}
			materials[2].skinning = true;
			this.materialsBackSide = materials.map((m2) => {
				const c2 = this.cloneMaterial(m2);
				c2.uniforms = Object.assign({}, material.uniforms);
				c2.side = 1;
				return c2;
			});
			this.materialsDoubleSide = materials.map((m2) => {
				const c2 = this.cloneMaterial(m2);
				c2.uniforms = Object.assign({}, material.uniforms);
				c2.side = 2;
				return c2;
			});
			this.materialsFlatShaded = materials.map((m2) => {
				const c2 = this.cloneMaterial(m2);
				c2.uniforms = Object.assign({}, material.uniforms);
				c2.flatShading = true;
				return c2;
			});
			this.materialsFlatShadedBackSide = materials.map((m2) => {
				const c2 = this.cloneMaterial(m2);
				c2.uniforms = Object.assign({}, material.uniforms);
				c2.flatShading = true;
				c2.side = 1;
				return c2;
			});
			this.materialsFlatShadedDoubleSide = materials.map((m2) => {
				const c2 = this.cloneMaterial(m2);
				c2.uniforms = Object.assign({}, material.uniforms);
				c2.flatShading = true;
				c2.side = 2;
				return c2;
			});
		}
	}
	/**
	* Renders the scene with the override material.
	*
	* @private
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Scene} scene - A scene.
	* @param {Camera} camera - A camera.
	*/
	render(renderer, scene, camera) {
		const shadowMapEnabled = renderer.shadowMap.enabled;
		renderer.shadowMap.enabled = false;
		if (workaroundEnabled) {
			const originalMaterials = this.originalMaterials;
			this.meshCount = 0;
			scene.traverse(this.replaceMaterial);
			renderer.render(scene, camera);
			for (const entry of originalMaterials) entry[0].material = entry[1];
			if (this.meshCount !== originalMaterials.size) originalMaterials.clear();
		} else {
			const overrideMaterial = scene.overrideMaterial;
			scene.overrideMaterial = this.material;
			renderer.render(scene, camera);
			scene.overrideMaterial = overrideMaterial;
		}
		renderer.shadowMap.enabled = shadowMapEnabled;
	}
	/**
	* Deletes cloned override materials.
	*
	* @private
	*/
	disposeMaterials() {
		if (this.material !== null) {
			const materials = this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);
			for (const m2 of materials) m2.dispose();
		}
	}
	/**
	* Performs cleanup tasks.
	*/
	dispose() {
		this.originalMaterials.clear();
		this.disposeMaterials();
	}
	/**
	* Indicates whether the override material workaround is enabled.
	*
	* @type {Boolean}
	*/
	static get workaroundEnabled() {
		return workaroundEnabled;
	}
	/**
	* Enables or disables the override material workaround globally.
	*
	* This only affects post processing passes and effects.
	*
	* @type {Boolean}
	*/
	static set workaroundEnabled(value) {
		workaroundEnabled = value;
	}
};
var AUTO_SIZE = -1;
var Resolution = class extends EventDispatcher {
	/**
	* Constructs a new resolution.
	*
	* @param {Resizable} [resizable=null] - Deprecated. Use `addEventListener("change", listener)` instead.
	* @param {Number} [width=Resolution.AUTO_SIZE] - The preferred width.
	* @param {Number} [height=Resolution.AUTO_SIZE] - The preferred height.
	* @param {Number} [scale=1.0] - A resolution scale.
	*/
	constructor(resizable = null, width = AUTO_SIZE, height = AUTO_SIZE, scale = 1) {
		super();
		if (resizable !== null) this.addEventListener("change", () => resizable.setSize(this.baseSize.width, this.baseSize.height));
		this.baseSize = new Vector2(1, 1);
		this.preferredSize = new Vector2(width, height);
		this.target = this.preferredSize;
		this.s = scale;
		this.effectiveSize = new Vector2();
		this.addEventListener("change", () => this.updateEffectiveSize());
		this.updateEffectiveSize();
	}
	/**
	* Calculates the effective size.
	*
	* @private
	*/
	updateEffectiveSize() {
		const base = this.baseSize;
		const preferred = this.preferredSize;
		const effective = this.effectiveSize;
		const scale = this.scale;
		if (preferred.width !== AUTO_SIZE) effective.width = preferred.width;
		else if (preferred.height !== AUTO_SIZE) effective.width = Math.round(preferred.height * (base.width / Math.max(base.height, 1)));
		else effective.width = Math.round(base.width * scale);
		if (preferred.height !== AUTO_SIZE) effective.height = preferred.height;
		else if (preferred.width !== AUTO_SIZE) effective.height = Math.round(preferred.width / Math.max(base.width / Math.max(base.height, 1), 1));
		else effective.height = Math.round(base.height * scale);
	}
	/**
	* The effective width.
	*
	* If the preferred width and height are set to {@link Resizer.AUTO_SIZE}, the base width will be returned.
	*
	* @type {Number}
	*/
	get width() {
		return this.effectiveSize.width;
	}
	set width(value) {
		this.preferredWidth = value;
	}
	/**
	* The effective height.
	*
	* If the preferred width and height are set to {@link Resizer.AUTO_SIZE}, the base height will be returned.
	*
	* @type {Number}
	*/
	get height() {
		return this.effectiveSize.height;
	}
	set height(value) {
		this.preferredHeight = value;
	}
	/**
	* Returns the effective width.
	*
	* If the preferred width and height are set to {@link Resizer.AUTO_SIZE}, the base width will be returned.
	*
	* @deprecated Use width instead.
	* @return {Number} The effective width.
	*/
	getWidth() {
		return this.width;
	}
	/**
	* Returns the effective height.
	*
	* If the preferred width and height are set to {@link Resizer.AUTO_SIZE}, the base height will be returned.
	*
	* @deprecated Use height instead.
	* @return {Number} The effective height.
	*/
	getHeight() {
		return this.height;
	}
	/**
	* The resolution scale.
	*
	* @type {Number}
	*/
	get scale() {
		return this.s;
	}
	set scale(value) {
		if (this.s !== value) {
			this.s = value;
			this.preferredSize.setScalar(AUTO_SIZE);
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Returns the current resolution scale.
	*
	* @deprecated Use scale instead.
	* @return {Number} The scale.
	*/
	getScale() {
		return this.scale;
	}
	/**
	* Sets the resolution scale.
	*
	* Also sets the preferred resolution to {@link Resizer.AUTO_SIZE}.
	*
	* @deprecated Use scale instead.
	* @param {Number} value - The scale.
	*/
	setScale(value) {
		this.scale = value;
	}
	/**
	* The base width.
	*
	* @type {Number}
	*/
	get baseWidth() {
		return this.baseSize.width;
	}
	set baseWidth(value) {
		if (this.baseSize.width !== value) {
			this.baseSize.width = value;
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Returns the base width.
	*
	* @deprecated Use baseWidth instead.
	* @return {Number} The base width.
	*/
	getBaseWidth() {
		return this.baseWidth;
	}
	/**
	* Sets the base width.
	*
	* @deprecated Use baseWidth instead.
	* @param {Number} value - The width.
	*/
	setBaseWidth(value) {
		this.baseWidth = value;
	}
	/**
	* The base height.
	*
	* @type {Number}
	*/
	get baseHeight() {
		return this.baseSize.height;
	}
	set baseHeight(value) {
		if (this.baseSize.height !== value) {
			this.baseSize.height = value;
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Returns the base height.
	*
	* @deprecated Use baseHeight instead.
	* @return {Number} The base height.
	*/
	getBaseHeight() {
		return this.baseHeight;
	}
	/**
	* Sets the base height.
	*
	* @deprecated Use baseHeight instead.
	* @param {Number} value - The height.
	*/
	setBaseHeight(value) {
		this.baseHeight = value;
	}
	/**
	* Sets the base size.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setBaseSize(width, height) {
		if (this.baseSize.width !== width || this.baseSize.height !== height) {
			this.baseSize.set(width, height);
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* The preferred width.
	*
	* @type {Number}
	*/
	get preferredWidth() {
		return this.preferredSize.width;
	}
	set preferredWidth(value) {
		if (this.preferredSize.width !== value) {
			this.preferredSize.width = value;
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Returns the preferred width.
	*
	* @deprecated Use preferredWidth instead.
	* @return {Number} The preferred width.
	*/
	getPreferredWidth() {
		return this.preferredWidth;
	}
	/**
	* Sets the preferred width.
	*
	* Use {@link Resizer.AUTO_SIZE} to automatically calculate the width based on the height and aspect ratio.
	*
	* @deprecated Use preferredWidth instead.
	* @param {Number} value - The width.
	*/
	setPreferredWidth(value) {
		this.preferredWidth = value;
	}
	/**
	* The preferred height.
	*
	* @type {Number}
	*/
	get preferredHeight() {
		return this.preferredSize.height;
	}
	set preferredHeight(value) {
		if (this.preferredSize.height !== value) {
			this.preferredSize.height = value;
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Returns the preferred height.
	*
	* @deprecated Use preferredHeight instead.
	* @return {Number} The preferred height.
	*/
	getPreferredHeight() {
		return this.preferredHeight;
	}
	/**
	* Sets the preferred height.
	*
	* Use {@link Resizer.AUTO_SIZE} to automatically calculate the height based on the width and aspect ratio.
	*
	* @deprecated Use preferredHeight instead.
	* @param {Number} value - The height.
	*/
	setPreferredHeight(value) {
		this.preferredHeight = value;
	}
	/**
	* Sets the preferred size.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setPreferredSize(width, height) {
		if (this.preferredSize.width !== width || this.preferredSize.height !== height) {
			this.preferredSize.set(width, height);
			this.dispatchEvent({ type: "change" });
		}
	}
	/**
	* Copies the given resolution.
	*
	* @param {Resolution} resolution - The resolution.
	*/
	copy(resolution) {
		this.s = resolution.scale;
		this.baseSize.set(resolution.baseWidth, resolution.baseHeight);
		this.preferredSize.set(resolution.preferredWidth, resolution.preferredHeight);
		this.dispatchEvent({ type: "change" });
	}
	/**
	* An auto sizing constant.
	*
	* Can be used to automatically calculate the width or height based on the original aspect ratio.
	*
	* @type {Number}
	*/
	static get AUTO_SIZE() {
		return AUTO_SIZE;
	}
};
var BlendFunction = {
	SKIP: 9,
	SET: 30,
	ADD: 0,
	ALPHA: 1,
	AVERAGE: 2,
	COLOR: 3,
	COLOR_BURN: 4,
	COLOR_DODGE: 5,
	DARKEN: 6,
	DIFFERENCE: 7,
	DIVIDE: 8,
	DST: 9,
	EXCLUSION: 10,
	HARD_LIGHT: 11,
	HARD_MIX: 12,
	HUE: 13,
	INVERT: 14,
	INVERT_RGB: 15,
	LIGHTEN: 16,
	LINEAR_BURN: 17,
	LINEAR_DODGE: 18,
	LINEAR_LIGHT: 19,
	LUMINOSITY: 20,
	MULTIPLY: 21,
	NEGATION: 22,
	NORMAL: 23,
	OVERLAY: 24,
	PIN_LIGHT: 25,
	REFLECT: 26,
	SATURATION: 27,
	SCREEN: 28,
	SOFT_LIGHT: 29,
	SRC: 30,
	SUBTRACT: 31,
	VIVID_LIGHT: 32
};
var blendFunctions = /* @__PURE__ */ new Map([
	[BlendFunction.ADD, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.ALPHA, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}`],
	[BlendFunction.AVERAGE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.COLOR, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.COLOR_BURN, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.COLOR_DODGE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.DARKEN, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.DIFFERENCE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.DIVIDE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.DST, null],
	[BlendFunction.EXCLUSION, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.HARD_LIGHT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.HARD_MIX, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.HUE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.INVERT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.INVERT_RGB, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.LIGHTEN, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.LINEAR_BURN, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.LINEAR_DODGE, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.LINEAR_LIGHT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.LUMINOSITY, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.MULTIPLY, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.NEGATION, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.NORMAL, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}`],
	[BlendFunction.OVERLAY, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.PIN_LIGHT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.REFLECT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.SATURATION, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.SCREEN, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.SOFT_LIGHT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.SRC, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}`],
	[BlendFunction.SUBTRACT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],
	[BlendFunction.VIVID_LIGHT, `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`]
]);
var BlendMode = class extends EventDispatcher {
	/**
	* Constructs a new blend mode.
	*
	* @param {BlendFunction} blendFunction - The blend function.
	* @param {Number} opacity - The opacity of the color that will be blended with the base color.
	*/
	constructor(blendFunction, opacity = 1) {
		super();
		this._blendFunction = blendFunction;
		this.opacity = new Uniform(opacity);
	}
	/**
	* Returns the opacity.
	*
	* @return {Number} The opacity.
	*/
	getOpacity() {
		return this.opacity.value;
	}
	/**
	* Sets the opacity.
	*
	* @param {Number} value - The opacity.
	*/
	setOpacity(value) {
		this.opacity.value = value;
	}
	/**
	* The blend function.
	*
	* @type {BlendFunction}
	*/
	get blendFunction() {
		return this._blendFunction;
	}
	set blendFunction(value) {
		this._blendFunction = value;
		this.dispatchEvent({ type: "change" });
	}
	/**
	* Returns the blend function.
	*
	* @deprecated Use blendFunction instead.
	* @return {BlendFunction} The blend function.
	*/
	getBlendFunction() {
		return this.blendFunction;
	}
	/**
	* Sets the blend function.
	*
	* @deprecated Use blendFunction instead.
	* @param {BlendFunction} value - The blend function.
	*/
	setBlendFunction(value) {
		this.blendFunction = value;
	}
	/**
	* Returns the blend function shader code.
	*
	* @return {String} The blend function shader code.
	*/
	getShaderCode() {
		return blendFunctions.get(this.blendFunction);
	}
};
var Effect = class extends EventDispatcher {
	/**
	* Constructs a new effect.
	*
	* @param {String} name - The name of this effect. Doesn't have to be unique.
	* @param {String} fragmentShader - The fragment shader. This shader is required.
	* @param {Object} [options] - Additional options.
	* @param {EffectAttribute} [options.attributes=EffectAttribute.NONE] - The effect attributes that determine the execution priority and resource requirements.
	* @param {BlendFunction} [options.blendFunction=BlendFunction.NORMAL] - The blend function of this effect.
	* @param {Map<String, String>} [options.defines] - Custom preprocessor macro definitions. Keys are names and values are code.
	* @param {Map<String, Uniform>} [options.uniforms] - Custom shader uniforms. Keys are names and values are uniforms.
	* @param {Set<WebGLExtension>} [options.extensions] - WebGL extensions.
	* @param {String} [options.vertexShader=null] - The vertex shader. Most effects don't need one.
	*/
	constructor(name, fragmentShader, { attributes = EffectAttribute.NONE, blendFunction = BlendFunction.NORMAL, defines = /* @__PURE__ */ new Map(), uniforms = /* @__PURE__ */ new Map(), extensions = null, vertexShader = null } = {}) {
		super();
		this.name = name;
		this.renderer = null;
		this.attributes = attributes;
		this.fragmentShader = fragmentShader;
		this.vertexShader = vertexShader;
		this.defines = defines;
		this.uniforms = uniforms;
		this.extensions = extensions;
		this.blendMode = new BlendMode(blendFunction);
		this.blendMode.addEventListener("change", (event) => this.setChanged());
		this._inputColorSpace = LinearSRGBColorSpace;
		this._outputColorSpace = "";
	}
	/**
	* The input color space.
	*
	* @type {ColorSpace}
	* @experimental
	*/
	get inputColorSpace() {
		return this._inputColorSpace;
	}
	/**
	* @type {ColorSpace}
	* @protected
	* @experimental
	*/
	set inputColorSpace(value) {
		this._inputColorSpace = value;
		this.setChanged();
	}
	/**
	* The output color space.
	*
	* Should only be changed if this effect converts the input colors to a different color space.
	*
	* @type {ColorSpace}
	* @experimental
	*/
	get outputColorSpace() {
		return this._outputColorSpace;
	}
	/**
	* @type {ColorSpace}
	* @protected
	* @experimental
	*/
	set outputColorSpace(value) {
		this._outputColorSpace = value;
		this.setChanged();
	}
	/**
	* Sets the main scene.
	*
	* @type {Scene}
	*/
	set mainScene(value) {}
	/**
	* Sets the main camera.
	*
	* @type {Camera}
	*/
	set mainCamera(value) {}
	/**
	* Returns the name of this effect.
	*
	* @deprecated Use name instead.
	* @return {String} The name.
	*/
	getName() {
		return this.name;
	}
	/**
	* Sets the renderer.
	*
	* @deprecated
	* @param {WebGLRenderer} renderer - The renderer.
	*/
	setRenderer(renderer) {
		this.renderer = renderer;
	}
	/**
	* Returns the preprocessor macro definitions.
	*
	* @deprecated Use defines instead.
	* @return {Map<String, String>} The extensions.
	*/
	getDefines() {
		return this.defines;
	}
	/**
	* Returns the uniforms of this effect.
	*
	* @deprecated Use uniforms instead.
	* @return {Map<String, Uniform>} The extensions.
	*/
	getUniforms() {
		return this.uniforms;
	}
	/**
	* Returns the WebGL extensions that are required by this effect.
	*
	* @deprecated Use extensions instead.
	* @return {Set<WebGLExtension>} The extensions.
	*/
	getExtensions() {
		return this.extensions;
	}
	/**
	* Returns the blend mode.
	*
	* The result of this effect will be blended with the result of the previous effect using this blend mode.
	*
	* @deprecated Use blendMode instead.
	* @return {BlendMode} The blend mode.
	*/
	getBlendMode() {
		return this.blendMode;
	}
	/**
	* Returns the effect attributes.
	*
	* @return {EffectAttribute} The attributes.
	*/
	getAttributes() {
		return this.attributes;
	}
	/**
	* Sets the effect attributes.
	*
	* Effects that have the same attributes will be executed in the order in which they were registered. Some attributes
	* imply a higher priority.
	*
	* @protected
	* @param {EffectAttribute} attributes - The attributes.
	*/
	setAttributes(attributes) {
		this.attributes = attributes;
		this.setChanged();
	}
	/**
	* Returns the fragment shader.
	*
	* @return {String} The fragment shader.
	*/
	getFragmentShader() {
		return this.fragmentShader;
	}
	/**
	* Sets the fragment shader.
	*
	* @protected
	* @param {String} fragmentShader - The fragment shader.
	*/
	setFragmentShader(fragmentShader) {
		this.fragmentShader = fragmentShader;
		this.setChanged();
	}
	/**
	* Returns the vertex shader.
	*
	* @return {String} The vertex shader.
	*/
	getVertexShader() {
		return this.vertexShader;
	}
	/**
	* Sets the vertex shader.
	*
	* @protected
	* @param {String} vertexShader - The vertex shader.
	*/
	setVertexShader(vertexShader) {
		this.vertexShader = vertexShader;
		this.setChanged();
	}
	/**
	* Informs the associated {@link EffectPass} that this effect requires a shader recompilation.
	*
	* Should be called after changing macros or extensions and after adding/removing uniforms.
	*
	* @protected
	*/
	setChanged() {
		this.dispatchEvent({ type: "change" });
	}
	/**
	* Sets the depth texture.
	*
	* You may override this method if your effect requires direct access to the depth texture that is bound to the
	* associated {@link EffectPass}.
	*
	* @param {Texture} depthTexture - A depth texture.
	* @param {DepthPackingStrategies} [depthPacking=BasicDepthPacking] - The depth packing.
	*/
	setDepthTexture(depthTexture, depthPacking = BasicDepthPacking) {}
	/**
	* Updates this effect by performing supporting operations.
	*
	* This method is called by the {@link EffectPass} right before the main fullscreen render operation, even if the
	* blend function is set to `SKIP`.
	*
	* You may override this method if you need to update custom uniforms or render additional off-screen textures.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	*/
	update(renderer, inputBuffer, deltaTime) {}
	/**
	* Updates the size of this effect.
	*
	* You may override this method if you want to be informed about the size of the backbuffer/canvas.
	* This method is called before {@link initialize} and every time the size of the {@link EffectComposer} changes.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {}
	/**
	* Performs initialization tasks.
	*
	* This method is called when the associated {@link EffectPass} is added to an {@link EffectComposer}.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel or not.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	* @example if(!alpha && frameBufferType === UnsignedByteType) { this.myRenderTarget.texture.format = RGBFormat; }
	*/
	initialize(renderer, alpha, frameBufferType) {}
	/**
	* Performs a shallow search for properties that define a dispose method and deletes them.
	*
	* The {@link EffectComposer} calls this method when it is being destroyed.
	*/
	dispose() {
		for (const key of Object.keys(this)) {
			const property = this[key];
			if (property instanceof WebGLRenderTarget || property instanceof Material || property instanceof Texture || property instanceof Pass) this[key].dispose();
		}
	}
};
new Float32Array([0, 0]), new Float32Array([
	0,
	1,
	1
]), new Float32Array([
	0,
	1,
	1,
	2
]), new Float32Array([
	0,
	1,
	2,
	2,
	3
]), new Float32Array([
	0,
	1,
	2,
	3,
	4,
	4,
	5
]), new Float32Array([
	0,
	1,
	2,
	3,
	4,
	5,
	7,
	8,
	9,
	10
]);
var RenderPass = class extends Pass {
	/**
	* Constructs a new render pass.
	*
	* @param {Scene} scene - The scene to render.
	* @param {Camera} camera - The camera to use to render the scene.
	* @param {Material} [overrideMaterial=null] - An override material.
	*/
	constructor(scene, camera, overrideMaterial = null) {
		super("RenderPass", scene, camera);
		this.needsSwap = false;
		this.needsDepthBlit = true;
		this.clearPass = new ClearPass();
		this.overrideMaterialManager = overrideMaterial === null ? null : new OverrideMaterialManager(overrideMaterial);
		this.ignoreBackground = false;
		this.skipShadowMapUpdate = false;
		this.selection = null;
	}
	set mainScene(value) {
		this.scene = value;
	}
	set mainCamera(value) {
		this.camera = value;
	}
	get renderToScreen() {
		return super.renderToScreen;
	}
	set renderToScreen(value) {
		super.renderToScreen = value;
		this.clearPass.renderToScreen = value;
	}
	/**
	* The current override material.
	*
	* @type {Material}
	*/
	get overrideMaterial() {
		const manager = this.overrideMaterialManager;
		return manager !== null ? manager.material : null;
	}
	set overrideMaterial(value) {
		const manager = this.overrideMaterialManager;
		if (value !== null) if (manager !== null) manager.setMaterial(value);
		else this.overrideMaterialManager = new OverrideMaterialManager(value);
		else if (manager !== null) {
			manager.dispose();
			this.overrideMaterialManager = null;
		}
	}
	/**
	* Returns the current override material.
	*
	* @deprecated Use overrideMaterial instead.
	* @return {Material} The material.
	*/
	getOverrideMaterial() {
		return this.overrideMaterial;
	}
	/**
	* Sets the override material.
	*
	* @deprecated Use overrideMaterial instead.
	* @return {Material} value - The material.
	*/
	setOverrideMaterial(value) {
		this.overrideMaterial = value;
	}
	/**
	* Indicates whether the target buffer should be cleared before rendering.
	*
	* @type {Boolean}
	* @deprecated Use clearPass.enabled instead.
	*/
	get clear() {
		return this.clearPass.enabled;
	}
	set clear(value) {
		this.clearPass.enabled = value;
	}
	/**
	* Returns the selection. Default is `null` (no restriction).
	*
	* @deprecated Use selection instead.
	* @return {Selection} The selection.
	*/
	getSelection() {
		return this.selection;
	}
	/**
	* Sets the selection. Set to `null` to disable.
	*
	* @deprecated Use selection instead.
	* @param {Selection} value - The selection.
	*/
	setSelection(value) {
		this.selection = value;
	}
	/**
	* Indicates whether the scene background is disabled.
	*
	* @deprecated Use ignoreBackground instead.
	* @return {Boolean} Whether the scene background is disabled.
	*/
	isBackgroundDisabled() {
		return this.ignoreBackground;
	}
	/**
	* Enables or disables the scene background.
	*
	* @deprecated Use ignoreBackground instead.
	* @param {Boolean} value - Whether the scene background should be disabled.
	*/
	setBackgroundDisabled(value) {
		this.ignoreBackground = value;
	}
	/**
	* Indicates whether the shadow map auto update is disabled.
	*
	* @deprecated Use skipShadowMapUpdate instead.
	* @return {Boolean} Whether the shadow map update is disabled.
	*/
	isShadowMapDisabled() {
		return this.skipShadowMapUpdate;
	}
	/**
	* Enables or disables the shadow map auto update.
	*
	* @deprecated Use skipShadowMapUpdate instead.
	* @param {Boolean} value - Whether the shadow map auto update should be disabled.
	*/
	setShadowMapDisabled(value) {
		this.skipShadowMapUpdate = value;
	}
	/**
	* Returns the clear pass.
	*
	* @deprecated Use clearPass.enabled instead.
	* @return {ClearPass} The clear pass.
	*/
	getClearPass() {
		return this.clearPass;
	}
	/**
	* Renders the scene.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const scene = this.scene;
		const camera = this.camera;
		const selection = this.selection;
		const mask = camera.layers.mask;
		const background = scene.background;
		const shadowMapAutoUpdate = renderer.shadowMap.autoUpdate;
		const renderTarget = this.renderToScreen ? null : inputBuffer;
		if (selection !== null) camera.layers.set(selection.getLayer());
		if (this.skipShadowMapUpdate) renderer.shadowMap.autoUpdate = false;
		if (this.ignoreBackground || this.clearPass.overrideClearColor !== null) scene.background = null;
		if (this.clearPass.enabled) this.clearPass.render(renderer, inputBuffer);
		renderer.setRenderTarget(renderTarget);
		if (this.overrideMaterialManager !== null) this.overrideMaterialManager.render(renderer, scene, camera);
		else renderer.render(scene, camera);
		camera.layers.mask = mask;
		scene.background = background;
		renderer.shadowMap.autoUpdate = shadowMapAutoUpdate;
	}
};
var hue_saturation_default = `uniform vec3 hue;uniform float saturation;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){vec3 color=vec3(dot(inputColor.rgb,hue.xyz),dot(inputColor.rgb,hue.zxy),dot(inputColor.rgb,hue.yzx));float average=(color.r+color.g+color.b)/3.0;vec3 diff=average-color;if(saturation>0.0){color+=diff*(1.0-1.0/(1.001-saturation));}else{color+=diff*-saturation;}outputColor=vec4(min(color,1.0),inputColor.a);}`;
var HueSaturationEffect = class extends Effect {
	/**
	* Constructs a new hue/saturation effect.
	*
	* @param {Object} [options] - The options.
	* @param {BlendFunction} [options.blendFunction=BlendFunction.SRC] - The blend function of this effect.
	* @param {Number} [options.hue=0.0] - The hue in radians.
	* @param {Number} [options.saturation=0.0] - The saturation factor, ranging from -1 to 1, where 0 means no change.
	*/
	constructor({ blendFunction = BlendFunction.SRC, hue = 0, saturation = 0 } = {}) {
		super("HueSaturationEffect", hue_saturation_default, {
			blendFunction,
			uniforms: /* @__PURE__ */ new Map([["hue", new Uniform(new Vector3())], ["saturation", new Uniform(saturation)]])
		});
		this.hue = hue;
	}
	/**
	* The saturation.
	*
	* @type {Number}
	*/
	get saturation() {
		return this.uniforms.get("saturation").value;
	}
	set saturation(value) {
		this.uniforms.get("saturation").value = value;
	}
	/**
	* Returns the saturation.
	*
	* @deprecated Use saturation instead.
	* @return {Number} The saturation.
	*/
	getSaturation() {
		return this.saturation;
	}
	/**
	* Sets the saturation.
	*
	* @deprecated Use saturation instead.
	* @param {Number} value - The saturation.
	*/
	setSaturation(value) {
		this.saturation = value;
	}
	/**
	* The hue.
	*
	* @type {Number}
	*/
	get hue() {
		const hue = this.uniforms.get("hue").value;
		return Math.acos((hue.x * 3 - 1) / 2);
	}
	set hue(value) {
		const s = Math.sin(value), c2 = Math.cos(value);
		this.uniforms.get("hue").value.set((2 * c2 + 1) / 3, (-Math.sqrt(3) * s - c2 + 1) / 3, (Math.sqrt(3) * s - c2 + 1) / 3);
	}
	/**
	* Returns the hue.
	*
	* @deprecated Use hue instead.
	* @return {Number} The hue in radians.
	*/
	getHue() {
		return this.hue;
	}
	/**
	* Sets the hue.
	*
	* @deprecated Use hue instead.
	* @param {Number} value - The hue in radians.
	*/
	setHue(value) {
		this.hue = value;
	}
};
Math.PI * .5;
var depth_downsampling_default = `#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
#ifdef DOWNSAMPLE_NORMALS
uniform lowp sampler2D normalBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}int findBestDepth(const in float samples[4]){float c=(samples[0]+samples[1]+samples[2]+samples[3])*0.25;float distances[4];distances[0]=abs(c-samples[0]);distances[1]=abs(c-samples[1]);distances[2]=abs(c-samples[2]);distances[3]=abs(c-samples[3]);float maxDistance=max(max(distances[0],distances[1]),max(distances[2],distances[3]));int remaining[3];int rejected[3];int i,j,k;for(i=0,j=0,k=0;i<4;++i){if(distances[i]<maxDistance){remaining[j++]=i;}else{rejected[k++]=i;}}for(;j<3;++j){remaining[j]=rejected[--k];}vec3 s=vec3(samples[remaining[0]],samples[remaining[1]],samples[remaining[2]]);c=(s.x+s.y+s.z)/3.0;distances[0]=abs(c-s.x);distances[1]=abs(c-s.y);distances[2]=abs(c-s.z);float minDistance=min(distances[0],min(distances[1],distances[2]));for(i=0;i<3;++i){if(distances[i]==minDistance){break;}}return remaining[i];}void main(){float d[4];d[0]=readDepth(vUv0);d[1]=readDepth(vUv1);d[2]=readDepth(vUv2);d[3]=readDepth(vUv3);int index=findBestDepth(d);
#ifdef DOWNSAMPLE_NORMALS
vec3 n[4];n[0]=texture2D(normalBuffer,vUv0).rgb;n[1]=texture2D(normalBuffer,vUv1).rgb;n[2]=texture2D(normalBuffer,vUv2).rgb;n[3]=texture2D(normalBuffer,vUv3).rgb;
#else
vec3 n[4];n[0]=vec3(0.0);n[1]=vec3(0.0);n[2]=vec3(0.0);n[3]=vec3(0.0);
#endif
gl_FragColor=vec4(n[index],d[index]);}`;
var depth_downsampling_default2 = `uniform vec2 texelSize;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vUv0=uv;vUv1=vec2(uv.x,uv.y+texelSize.y);vUv2=vec2(uv.x+texelSize.x,uv.y);vUv3=uv+texelSize;gl_Position=vec4(position.xy,1.0,1.0);}`;
var DepthDownsamplingMaterial = class extends ShaderMaterial {
	/**
	* Constructs a new depth downsampling material.
	*/
	constructor() {
		super({
			name: "DepthDownsamplingMaterial",
			defines: { DEPTH_PACKING: "0" },
			uniforms: {
				depthBuffer: new Uniform(null),
				normalBuffer: new Uniform(null),
				texelSize: new Uniform(new Vector2())
			},
			blending: 0,
			toneMapped: false,
			depthWrite: false,
			depthTest: false,
			fragmentShader: depth_downsampling_default,
			vertexShader: depth_downsampling_default2
		});
	}
	/**
	* The depth buffer.
	*
	* @type {Texture}
	*/
	set depthBuffer(value) {
		this.uniforms.depthBuffer.value = value;
	}
	/**
	* The depth packing strategy.
	*
	* @type {DepthPackingStrategies}
	*/
	set depthPacking(value) {
		this.defines.DEPTH_PACKING = value.toFixed(0);
		this.needsUpdate = true;
	}
	/**
	* Sets the depth buffer.
	*
	* @deprecated Use depthBuffer and depthPacking instead.
	* @param {Texture} buffer - The depth texture.
	* @param {DepthPackingStrategies} [depthPacking=BasicDepthPacking] - The depth packing strategy.
	*/
	setDepthBuffer(buffer, depthPacking = BasicDepthPacking) {
		this.depthBuffer = buffer;
		this.depthPacking = depthPacking;
	}
	/**
	* The normal buffer.
	*
	* @type {Texture}
	*/
	set normalBuffer(value) {
		this.uniforms.normalBuffer.value = value;
		if (value !== null) this.defines.DOWNSAMPLE_NORMALS = "1";
		else delete this.defines.DOWNSAMPLE_NORMALS;
		this.needsUpdate = true;
	}
	/**
	* Sets the normal buffer.
	*
	* @deprecated Use normalBuffer instead.
	* @param {Texture} value - The normal buffer.
	*/
	setNormalBuffer(value) {
		this.normalBuffer = value;
	}
	/**
	* Sets the texel size.
	*
	* @deprecated Use setSize() instead.
	* @param {Number} x - The texel width.
	* @param {Number} y - The texel height.
	*/
	setTexelSize(x, y) {
		this.uniforms.texelSize.value.set(x, y);
	}
	/**
	* Sets the size of this object.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		this.uniforms.texelSize.value.set(1 / width, 1 / height);
	}
};
var DepthDownsamplingPass = class extends Pass {
	/**
	* Constructs a new depth downsampling pass.
	*
	* @param {Object} [options] - The options.
	* @param {Texture} [options.normalBuffer=null] - A texture that contains view space normals. See {@link NormalPass}.
	* @param {Number} [options.resolutionScale=0.5] - The resolution scale.
	* @param {Number} [options.resolutionX=Resolution.AUTO_SIZE] - The horizontal resolution.
	* @param {Number} [options.resolutionY=Resolution.AUTO_SIZE] - The vertical resolution.
	* @param {Number} [options.width=Resolution.AUTO_SIZE] - Deprecated. Use resolutionX instead.
	* @param {Number} [options.height=Resolution.AUTO_SIZE] - Deprecated. Use resolutionY instead.
	*/
	constructor({ normalBuffer = null, resolutionScale = .5, width = Resolution.AUTO_SIZE, height = Resolution.AUTO_SIZE, resolutionX = width, resolutionY = height } = {}) {
		super("DepthDownsamplingPass");
		const material = new DepthDownsamplingMaterial();
		material.normalBuffer = normalBuffer;
		this.fullscreenMaterial = material;
		this.needsDepthTexture = true;
		this.needsSwap = false;
		this.renderTarget = new WebGLRenderTarget(1, 1, {
			minFilter: NearestFilter,
			magFilter: NearestFilter,
			depthBuffer: false,
			type: FloatType
		});
		this.renderTarget.texture.name = "DepthDownsamplingPass.Target";
		this.renderTarget.texture.generateMipmaps = false;
		const resolution = this.resolution = new Resolution(this, resolutionX, resolutionY, resolutionScale);
		resolution.addEventListener("change", (e) => this.setSize(resolution.baseWidth, resolution.baseHeight));
	}
	/**
	* The normal(RGB) + depth(A) texture.
	*
	* @type {Texture}
	*/
	get texture() {
		return this.renderTarget.texture;
	}
	/**
	* Returns the normal(RGB) + depth(A) texture.
	*
	* @deprecated Use texture instead.
	* @return {Texture} The texture.
	*/
	getTexture() {
		return this.renderTarget.texture;
	}
	/**
	* Returns the resolution settings.
	*
	* @deprecated Use resolution instead.
	* @return {Resolution} The resolution.
	*/
	getResolution() {
		return this.resolution;
	}
	/**
	* Sets the depth texture.
	*
	* @param {Texture} depthTexture - A depth texture.
	* @param {DepthPackingStrategies} [depthPacking=BasicDepthPacking] - The depth packing strategy.
	*/
	setDepthTexture(depthTexture, depthPacking = BasicDepthPacking) {
		this.fullscreenMaterial.depthBuffer = depthTexture;
		this.fullscreenMaterial.depthPacking = depthPacking;
	}
	/**
	* Downsamples depth and scene normals.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		renderer.setRenderTarget(this.renderToScreen ? null : this.renderTarget);
		renderer.render(this.scene, this.camera);
	}
	/**
	* Updates the size of this pass.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		const resolution = this.resolution;
		resolution.setBaseSize(width, height);
		this.renderTarget.setSize(resolution.width, resolution.height);
		this.fullscreenMaterial.setSize(width, height);
	}
	/**
	* Performs initialization tasks.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel or not.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {
		const gl = renderer.getContext();
		if (!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"))) throw new Error("Rendering to float texture is not supported.");
	}
};
var effect_default = `#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`;
var effect_default2 = `uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}`;
var EffectMaterial = class extends ShaderMaterial {
	/**
	* Constructs a new effect material.
	*
	* @param {Map<String, String>} [shaderParts] - Deprecated. Use setShaderData instead.
	* @param {Map<String, String>} [defines] - Deprecated. Use setShaderData instead.
	* @param {Map<String, Uniform>} [uniforms] - Deprecated. Use setShaderData instead.
	* @param {Camera} [camera] - A camera.
	* @param {Boolean} [dithering=false] - Deprecated.
	*/
	constructor(shaderParts, defines, uniforms, camera, dithering = false) {
		super({
			name: "EffectMaterial",
			defines: {
				THREE_REVISION: "184".replace(/\D+/g, ""),
				DEPTH_PACKING: "0",
				ENCODE_OUTPUT: "1"
			},
			uniforms: {
				inputBuffer: new Uniform(null),
				depthBuffer: new Uniform(null),
				resolution: new Uniform(new Vector2()),
				texelSize: new Uniform(new Vector2()),
				cameraNear: new Uniform(.3),
				cameraFar: new Uniform(1e3),
				aspect: new Uniform(1),
				time: new Uniform(0)
			},
			blending: 0,
			toneMapped: false,
			depthWrite: false,
			depthTest: false,
			dithering
		});
		if (shaderParts) this.setShaderParts(shaderParts);
		if (defines) this.setDefines(defines);
		if (uniforms) this.setUniforms(uniforms);
		this.copyCameraSettings(camera);
	}
	/**
	* The input buffer.
	*
	* @type {Texture}
	*/
	set inputBuffer(value) {
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* Sets the input buffer.
	*
	* @deprecated Use inputBuffer instead.
	* @param {Texture} value - The input buffer.
	*/
	setInputBuffer(value) {
		this.uniforms.inputBuffer.value = value;
	}
	/**
	* The depth buffer.
	*
	* @type {Texture}
	*/
	get depthBuffer() {
		return this.uniforms.depthBuffer.value;
	}
	set depthBuffer(value) {
		this.uniforms.depthBuffer.value = value;
	}
	/**
	* The depth packing strategy.
	*
	* @type {DepthPackingStrategies}
	*/
	get depthPacking() {
		return Number(this.defines.DEPTH_PACKING);
	}
	set depthPacking(value) {
		this.defines.DEPTH_PACKING = value.toFixed(0);
		this.needsUpdate = true;
	}
	/**
	* Sets the depth buffer.
	*
	* @deprecated Use depthBuffer and depthPacking instead.
	* @param {Texture} buffer - The depth texture.
	* @param {DepthPackingStrategies} [depthPacking=BasicDepthPacking] - The depth packing strategy.
	*/
	setDepthBuffer(buffer, depthPacking = BasicDepthPacking) {
		this.depthBuffer = buffer;
		this.depthPacking = depthPacking;
	}
	/**
	* Sets the shader data.
	*
	* @param {EffectShaderData} data - The shader data.
	* @return {EffectMaterial} This material.
	*/
	setShaderData(data) {
		this.setShaderParts(data.shaderParts);
		this.setDefines(data.defines);
		this.setUniforms(data.uniforms);
		this.setExtensions(data.extensions);
	}
	/**
	* Sets the shader parts.
	*
	* @deprecated Use setShaderData instead.
	* @param {Map<String, String>} shaderParts - A collection of shader snippets. See {@link EffectShaderSection}.
	* @return {EffectMaterial} This material.
	*/
	setShaderParts(shaderParts) {
		this.fragmentShader = effect_default.replace(EffectShaderSection.FRAGMENT_HEAD, shaderParts.get(EffectShaderSection.FRAGMENT_HEAD) || "").replace(EffectShaderSection.FRAGMENT_MAIN_UV, shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_UV) || "").replace(EffectShaderSection.FRAGMENT_MAIN_IMAGE, shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_IMAGE) || "");
		this.vertexShader = effect_default2.replace(EffectShaderSection.VERTEX_HEAD, shaderParts.get(EffectShaderSection.VERTEX_HEAD) || "").replace(EffectShaderSection.VERTEX_MAIN_SUPPORT, shaderParts.get(EffectShaderSection.VERTEX_MAIN_SUPPORT) || "");
		this.needsUpdate = true;
		return this;
	}
	/**
	* Sets the shader macros.
	*
	* @deprecated Use setShaderData instead.
	* @param {Map<String, String>} defines - A collection of preprocessor macro definitions.
	* @return {EffectMaterial} This material.
	*/
	setDefines(defines) {
		for (const entry of defines.entries()) this.defines[entry[0]] = entry[1];
		this.needsUpdate = true;
		return this;
	}
	/**
	* Sets the shader uniforms.
	*
	* @deprecated Use setShaderData instead.
	* @param {Map<String, Uniform>} uniforms - A collection of uniforms.
	* @return {EffectMaterial} This material.
	*/
	setUniforms(uniforms) {
		for (const entry of uniforms.entries()) this.uniforms[entry[0]] = entry[1];
		return this;
	}
	/**
	* Sets the required shader extensions.
	*
	* @deprecated Use setShaderData instead.
	* @param {Set<WebGLExtension>} extensions - A collection of extensions.
	* @return {EffectMaterial} This material.
	*/
	setExtensions(extensions) {
		this.extensions = {};
		for (const extension of extensions) this.extensions[extension] = true;
		return this;
	}
	/**
	* Indicates whether output encoding is enabled.
	*
	* @type {Boolean}
	*/
	get encodeOutput() {
		return this.defines.ENCODE_OUTPUT !== void 0;
	}
	set encodeOutput(value) {
		if (this.encodeOutput !== value) {
			if (value) this.defines.ENCODE_OUTPUT = "1";
			else delete this.defines.ENCODE_OUTPUT;
			this.needsUpdate = true;
		}
	}
	/**
	* Indicates whether output encoding is enabled.
	*
	* @deprecated Use encodeOutput instead.
	* @return {Boolean} Whether output encoding is enabled.
	*/
	isOutputEncodingEnabled(value) {
		return this.encodeOutput;
	}
	/**
	* Enables or disables output encoding.
	*
	* @deprecated Use encodeOutput instead.
	* @param {Boolean} value - Whether output encoding should be enabled.
	*/
	setOutputEncodingEnabled(value) {
		this.encodeOutput = value;
	}
	/**
	* The time in seconds.
	*
	* @type {Number}
	*/
	get time() {
		return this.uniforms.time.value;
	}
	set time(value) {
		this.uniforms.time.value = value;
	}
	/**
	* Sets the delta time.
	*
	* @deprecated Use time instead.
	* @param {Number} value - The delta time in seconds.
	*/
	setDeltaTime(value) {
		this.uniforms.time.value += value;
	}
	/**
	* Copies the settings of the given camera.
	*
	* @deprecated Use copyCameraSettings instead.
	* @param {Camera} camera - A camera.
	*/
	adoptCameraSettings(camera) {
		this.copyCameraSettings(camera);
	}
	/**
	* Copies the settings of the given camera.
	*
	* @param {Camera} camera - A camera.
	*/
	copyCameraSettings(camera) {
		if (camera) {
			this.uniforms.cameraNear.value = camera.near;
			this.uniforms.cameraFar.value = camera.far;
			if (camera instanceof PerspectiveCamera) this.defines.PERSPECTIVE_CAMERA = "1";
			else delete this.defines.PERSPECTIVE_CAMERA;
			this.needsUpdate = true;
		}
	}
	/**
	* Sets the resolution.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		const uniforms = this.uniforms;
		uniforms.resolution.value.set(width, height);
		uniforms.texelSize.value.set(1 / width, 1 / height);
		uniforms.aspect.value = width / height;
	}
	/**
	* An enumeration of shader code placeholders.
	*
	* @deprecated Use EffectShaderSection instead.
	* @type {Object}
	*/
	static get Section() {
		return EffectShaderSection;
	}
};
Number("184".replace(/\D+/g, ""));
var unpackDownscale = 255 / 256;
new Float32Array([
	unpackDownscale / 256 ** 3,
	unpackDownscale / 256 ** 2,
	unpackDownscale / 256,
	unpackDownscale
]);
new Float32Array([
	unpackDownscale,
	unpackDownscale / 256,
	unpackDownscale / 256 ** 2,
	1 / 256 ** 3
]);
function prefixSubstrings(prefix, substrings, strings) {
	for (const substring of substrings) {
		const prefixed = "$1" + prefix + substring.charAt(0).toUpperCase() + substring.slice(1);
		const regExp = new RegExp("([^\\.])(\\b" + substring + "\\b)", "g");
		for (const entry of strings.entries()) if (entry[1] !== null) strings.set(entry[0], entry[1].replace(regExp, prefixed));
	}
}
function integrateEffect(prefix, effect, data) {
	let fragmentShader = effect.getFragmentShader();
	let vertexShader = effect.getVertexShader();
	const mainImageExists = fragmentShader !== void 0 && /mainImage/.test(fragmentShader);
	const mainUvExists = fragmentShader !== void 0 && /mainUv/.test(fragmentShader);
	data.attributes |= effect.getAttributes();
	if (fragmentShader === void 0) throw new Error(`Missing fragment shader (${effect.name})`);
	else if (mainUvExists && (data.attributes & EffectAttribute.CONVOLUTION) !== 0) throw new Error(`Effects that transform UVs are incompatible with convolution effects (${effect.name})`);
	else if (!mainImageExists && !mainUvExists) throw new Error(`Could not find mainImage or mainUv function (${effect.name})`);
	else {
		const functionRegExp = /\w+\s+(\w+)\([\w\s,]*\)\s*{/g;
		const shaderParts = data.shaderParts;
		let fragmentHead = shaderParts.get(EffectShaderSection.FRAGMENT_HEAD) || "";
		let fragmentMainUv = shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_UV) || "";
		let fragmentMainImage = shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_IMAGE) || "";
		let vertexHead = shaderParts.get(EffectShaderSection.VERTEX_HEAD) || "";
		let vertexMainSupport = shaderParts.get(EffectShaderSection.VERTEX_MAIN_SUPPORT) || "";
		const varyings = /* @__PURE__ */ new Set();
		const names = /* @__PURE__ */ new Set();
		if (mainUvExists) {
			fragmentMainUv += `	${prefix}MainUv(UV);
`;
			data.uvTransformation = true;
		}
		if (vertexShader !== null && /mainSupport/.test(vertexShader)) {
			const needsUv = /mainSupport *\([\w\s]*?uv\s*?\)/.test(vertexShader);
			vertexMainSupport += `	${prefix}MainSupport(`;
			vertexMainSupport += needsUv ? "vUv);\n" : ");\n";
			for (const m2 of vertexShader.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g)) for (const n of m2[1].split(/\s*,\s*/)) {
				data.varyings.add(n);
				varyings.add(n);
				names.add(n);
			}
			for (const m2 of vertexShader.matchAll(functionRegExp)) names.add(m2[1]);
		}
		for (const m2 of fragmentShader.matchAll(functionRegExp)) names.add(m2[1]);
		for (const d of effect.defines.keys()) names.add(d.replace(/\([\w\s,]*\)/g, ""));
		for (const u of effect.uniforms.keys()) names.add(u);
		names.delete("while");
		names.delete("for");
		names.delete("if");
		effect.uniforms.forEach((val, key) => data.uniforms.set(prefix + key.charAt(0).toUpperCase() + key.slice(1), val));
		effect.defines.forEach((val, key) => data.defines.set(prefix + key.charAt(0).toUpperCase() + key.slice(1), val));
		const shaders = /* @__PURE__ */ new Map([["fragment", fragmentShader], ["vertex", vertexShader]]);
		prefixSubstrings(prefix, names, data.defines);
		prefixSubstrings(prefix, names, shaders);
		fragmentShader = shaders.get("fragment");
		vertexShader = shaders.get("vertex");
		const blendMode = effect.blendMode;
		data.blendModes.set(blendMode.blendFunction, blendMode);
		if (mainImageExists) {
			if (effect.inputColorSpace !== null && effect.inputColorSpace !== data.colorSpace) fragmentMainImage += effect.inputColorSpace === "srgb" ? "color0 = sRGBTransferOETF(color0);\n	" : "color0 = sRGBToLinear(color0);\n	";
			if (effect.outputColorSpace !== "") data.colorSpace = effect.outputColorSpace;
			else if (effect.inputColorSpace !== null) data.colorSpace = effect.inputColorSpace;
			const depthParamRegExp = /MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;
			fragmentMainImage += `${prefix}MainImage(color0, UV, `;
			if ((data.attributes & EffectAttribute.DEPTH) !== 0 && depthParamRegExp.test(fragmentShader)) {
				fragmentMainImage += "depth, ";
				data.readDepth = true;
			}
			fragmentMainImage += "color1);\n	";
			const blendOpacity = prefix + "BlendOpacity";
			data.uniforms.set(blendOpacity, blendMode.opacity);
			fragmentMainImage += `color0 = blend${blendMode.blendFunction}(color0, color1, ${blendOpacity});

	`;
			fragmentHead += `uniform float ${blendOpacity};

`;
		}
		fragmentHead += fragmentShader + "\n";
		if (vertexShader !== null) vertexHead += vertexShader + "\n";
		shaderParts.set(EffectShaderSection.FRAGMENT_HEAD, fragmentHead);
		shaderParts.set(EffectShaderSection.FRAGMENT_MAIN_UV, fragmentMainUv);
		shaderParts.set(EffectShaderSection.FRAGMENT_MAIN_IMAGE, fragmentMainImage);
		shaderParts.set(EffectShaderSection.VERTEX_HEAD, vertexHead);
		shaderParts.set(EffectShaderSection.VERTEX_MAIN_SUPPORT, vertexMainSupport);
		if (effect.extensions !== null) for (const extension of effect.extensions) data.extensions.add(extension);
	}
}
var EffectPass = class extends Pass {
	/**
	* Constructs a new effect pass.
	*
	* @param {Camera} camera - The main camera.
	* @param {...Effect} effects - The effects that will be rendered by this pass.
	*/
	constructor(camera, ...effects) {
		super("EffectPass");
		this.fullscreenMaterial = new EffectMaterial(null, null, null, camera);
		this.listener = (event) => this.handleEvent(event);
		this.effects = [];
		this.setEffects(effects);
		this.skipRendering = false;
		this.minTime = 1;
		this.maxTime = Number.POSITIVE_INFINITY;
		this.timeScale = 1;
	}
	set mainScene(value) {
		for (const effect of this.effects) effect.mainScene = value;
	}
	set mainCamera(value) {
		this.fullscreenMaterial.copyCameraSettings(value);
		for (const effect of this.effects) effect.mainCamera = value;
	}
	/**
	* Indicates whether this pass encodes its output when rendering to screen.
	*
	* @type {Boolean}
	* @deprecated Use fullscreenMaterial.encodeOutput instead.
	*/
	get encodeOutput() {
		return this.fullscreenMaterial.encodeOutput;
	}
	set encodeOutput(value) {
		this.fullscreenMaterial.encodeOutput = value;
	}
	/**
	* Indicates whether dithering is enabled.
	*
	* @type {Boolean}
	*/
	get dithering() {
		return this.fullscreenMaterial.dithering;
	}
	set dithering(value) {
		const material = this.fullscreenMaterial;
		material.dithering = value;
		material.needsUpdate = true;
	}
	/**
	* Sets the effects.
	*
	* @param {Effect[]} effects - The effects.
	* @protected
	*/
	setEffects(effects) {
		for (const effect of this.effects) effect.removeEventListener("change", this.listener);
		this.effects = effects.sort((a, b) => b.attributes - a.attributes);
		for (const effect of this.effects) effect.addEventListener("change", this.listener);
	}
	/**
	* Updates the compound shader material.
	*
	* @protected
	*/
	updateMaterial() {
		const data = new EffectShaderData();
		let id = 0;
		for (const effect of this.effects) if (effect.blendMode.blendFunction === BlendFunction.DST) data.attributes |= effect.getAttributes() & EffectAttribute.DEPTH;
		else if ((data.attributes & effect.getAttributes() & EffectAttribute.CONVOLUTION) !== 0) throw new Error(`Convolution effects cannot be merged (${effect.name})`);
		else integrateEffect("e" + id++, effect, data);
		let fragmentHead = data.shaderParts.get(EffectShaderSection.FRAGMENT_HEAD);
		let fragmentMainImage = data.shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_IMAGE);
		let fragmentMainUv = data.shaderParts.get(EffectShaderSection.FRAGMENT_MAIN_UV);
		const blendRegExp = /\bblend\b/g;
		for (const blendMode of data.blendModes.values()) fragmentHead += blendMode.getShaderCode().replace(blendRegExp, `blend${blendMode.blendFunction}`) + "\n";
		if ((data.attributes & EffectAttribute.DEPTH) !== 0) {
			if (data.readDepth) fragmentMainImage = "float depth = readDepth(UV);\n\n	" + fragmentMainImage;
			this.needsDepthTexture = this.getDepthTexture() === null;
		} else this.needsDepthTexture = false;
		if (data.colorSpace === "srgb") fragmentMainImage += "color0 = sRGBToLinear(color0);\n	";
		if (data.uvTransformation) {
			fragmentMainUv = "vec2 transformedUv = vUv;\n" + fragmentMainUv;
			data.defines.set("UV", "transformedUv");
		} else data.defines.set("UV", "vUv");
		data.shaderParts.set(EffectShaderSection.FRAGMENT_HEAD, fragmentHead);
		data.shaderParts.set(EffectShaderSection.FRAGMENT_MAIN_IMAGE, fragmentMainImage);
		data.shaderParts.set(EffectShaderSection.FRAGMENT_MAIN_UV, fragmentMainUv);
		for (const [key, value] of data.shaderParts) if (value !== null) data.shaderParts.set(key, value.trim().replace(/^#/, "\n#"));
		this.skipRendering = id === 0;
		this.needsSwap = !this.skipRendering;
		this.fullscreenMaterial.setShaderData(data);
	}
	/**
	* Rebuilds the shader material.
	*/
	recompile() {
		this.updateMaterial();
	}
	/**
	* Returns the current depth texture.
	*
	* @return {Texture} The current depth texture, or null if there is none.
	*/
	getDepthTexture() {
		return this.fullscreenMaterial.depthBuffer;
	}
	/**
	* Sets the depth texture.
	*
	* @param {Texture} depthTexture - A depth texture.
	* @param {DepthPackingStrategies} [depthPacking=BasicDepthPacking] - The depth packing.
	*/
	setDepthTexture(depthTexture, depthPacking = BasicDepthPacking) {
		this.fullscreenMaterial.depthBuffer = depthTexture;
		this.fullscreenMaterial.depthPacking = depthPacking;
		for (const effect of this.effects) effect.setDepthTexture(depthTexture, depthPacking);
	}
	/**
	* Renders the effect.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		for (const effect of this.effects) effect.update(renderer, inputBuffer, deltaTime);
		if (!this.skipRendering || this.renderToScreen) {
			const material = this.fullscreenMaterial;
			material.inputBuffer = inputBuffer.texture;
			material.time += deltaTime * this.timeScale;
			renderer.setRenderTarget(this.renderToScreen ? null : outputBuffer);
			renderer.render(this.scene, this.camera);
		}
	}
	/**
	* Updates the size of this pass.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		this.fullscreenMaterial.setSize(width, height);
		for (const effect of this.effects) effect.setSize(width, height);
	}
	/**
	* Performs initialization tasks.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {Boolean} alpha - Whether the renderer uses the alpha channel or not.
	* @param {Number} frameBufferType - The type of the main frame buffers.
	*/
	initialize(renderer, alpha, frameBufferType) {
		this.renderer = renderer;
		for (const effect of this.effects) effect.initialize(renderer, alpha, frameBufferType);
		this.updateMaterial();
		if (frameBufferType !== void 0 && frameBufferType !== 1009) this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = "1";
	}
	/**
	* Deletes disposable objects.
	*/
	dispose() {
		super.dispose();
		for (const effect of this.effects) {
			effect.removeEventListener("change", this.listener);
			effect.dispose();
		}
	}
	/**
	* Handles events.
	*
	* @param {Event} event - An event.
	*/
	handleEvent(event) {
		switch (event.type) {
			case "change":
				this.recompile();
				break;
		}
	}
};
var NormalPass = class extends Pass {
	/**
	* Constructs a new normal pass.
	*
	* @param {Scene} scene - The scene to render.
	* @param {Camera} camera - The camera to use to render the scene.
	* @param {Object} [options] - The options.
	* @param {WebGLRenderTarget} [options.renderTarget] - A custom render target.
	* @param {Number} [options.resolutionScale=1.0] - The resolution scale.
	* @param {Number} [options.resolutionX=Resolution.AUTO_SIZE] - The horizontal resolution.
	* @param {Number} [options.resolutionY=Resolution.AUTO_SIZE] - The vertical resolution.
	* @param {Number} [options.width=Resolution.AUTO_SIZE] - Deprecated. Use resolutionX instead.
	* @param {Number} [options.height=Resolution.AUTO_SIZE] - Deprecated. Use resolutionY instead.
	*/
	constructor(scene, camera, { renderTarget, resolutionScale = 1, width = Resolution.AUTO_SIZE, height = Resolution.AUTO_SIZE, resolutionX = width, resolutionY = height } = {}) {
		super("NormalPass");
		this.needsSwap = false;
		this.renderPass = new RenderPass(scene, camera, new MeshNormalMaterial());
		const renderPass = this.renderPass;
		renderPass.ignoreBackground = true;
		renderPass.skipShadowMapUpdate = true;
		const clearPass = renderPass.getClearPass();
		clearPass.overrideClearColor = new Color(7829503);
		clearPass.overrideClearAlpha = 1;
		this.renderTarget = renderTarget;
		if (this.renderTarget === void 0) {
			this.renderTarget = new WebGLRenderTarget(1, 1, {
				minFilter: NearestFilter,
				magFilter: NearestFilter
			});
			this.renderTarget.texture.name = "NormalPass.Target";
		}
		const resolution = this.resolution = new Resolution(this, resolutionX, resolutionY, resolutionScale);
		resolution.addEventListener("change", (e) => this.setSize(resolution.baseWidth, resolution.baseHeight));
	}
	set mainScene(value) {
		this.renderPass.mainScene = value;
	}
	set mainCamera(value) {
		this.renderPass.mainCamera = value;
	}
	/**
	* The normal texture.
	*
	* @type {Texture}
	*/
	get texture() {
		return this.renderTarget.texture;
	}
	/**
	* The normal texture.
	*
	* @deprecated Use texture instead.
	* @return {Texture} The texture.
	*/
	getTexture() {
		return this.renderTarget.texture;
	}
	/**
	* Returns the resolution settings.
	*
	* @deprecated Use resolution instead.
	* @return {Resolution} The resolution.
	*/
	getResolution() {
		return this.resolution;
	}
	/**
	* Returns the current resolution scale.
	*
	* @return {Number} The resolution scale.
	* @deprecated Use resolution.preferredWidth or resolution.preferredHeight instead.
	*/
	getResolutionScale() {
		return this.resolution.scale;
	}
	/**
	* Sets the resolution scale.
	*
	* @param {Number} scale - The new resolution scale.
	* @deprecated Use resolution.preferredWidth or resolution.preferredHeight instead.
	*/
	setResolutionScale(scale) {
		this.resolution.scale = scale;
	}
	/**
	* Renders the scene normals.
	*
	* @param {WebGLRenderer} renderer - The renderer.
	* @param {WebGLRenderTarget} inputBuffer - A frame buffer that contains the result of the previous pass.
	* @param {WebGLRenderTarget} outputBuffer - A frame buffer that serves as the output render target unless this pass renders to screen.
	* @param {Number} [deltaTime] - The time between the last frame and the current one in seconds.
	* @param {Boolean} [stencilTest] - Indicates whether a stencil mask is active.
	*/
	render(renderer, inputBuffer, outputBuffer, deltaTime, stencilTest) {
		const renderTarget = this.renderToScreen ? null : this.renderTarget;
		this.renderPass.render(renderer, renderTarget, renderTarget);
	}
	/**
	* Updates the size of this pass.
	*
	* @param {Number} width - The width.
	* @param {Number} height - The height.
	*/
	setSize(width, height) {
		const resolution = this.resolution;
		resolution.setBaseSize(width, height);
		this.renderTarget.setSize(resolution.width, resolution.height);
	}
};
new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	1,
	0,
	0
]), new Float32Array([
	1,
	1,
	0
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	1,
	0,
	0
]), new Float32Array([
	1,
	0,
	1
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	0,
	1
]), new Float32Array([
	1,
	0,
	1
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	1,
	0
]), new Float32Array([
	1,
	1,
	0
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	1,
	0
]), new Float32Array([
	0,
	1,
	1
]), new Float32Array([
	1,
	1,
	1
]), new Float32Array([
	0,
	0,
	0
]), new Float32Array([
	0,
	0,
	1
]), new Float32Array([
	0,
	1,
	1
]), new Float32Array([
	1,
	1,
	1
]);
new Float32Array([
	0,
	-.25,
	.25,
	-.125,
	.125,
	-.375,
	.375
]);
new Float32Array([0, 0]), new Float32Array([.25, -.25]), new Float32Array([-.25, .25]), new Float32Array([.125, -.125]), new Float32Array([-.125, .125]);
new Uint8Array([0, 0]), new Uint8Array([3, 0]), new Uint8Array([0, 3]), new Uint8Array([3, 3]), new Uint8Array([1, 0]), new Uint8Array([4, 0]), new Uint8Array([1, 3]), new Uint8Array([4, 3]), new Uint8Array([0, 1]), new Uint8Array([3, 1]), new Uint8Array([0, 4]), new Uint8Array([3, 4]), new Uint8Array([1, 1]), new Uint8Array([4, 1]), new Uint8Array([1, 4]), new Uint8Array([4, 4]);
new Uint8Array([0, 0]), new Uint8Array([1, 0]), new Uint8Array([0, 2]), new Uint8Array([1, 2]), new Uint8Array([2, 0]), new Uint8Array([3, 0]), new Uint8Array([2, 2]), new Uint8Array([3, 2]), new Uint8Array([0, 1]), new Uint8Array([1, 1]), new Uint8Array([0, 3]), new Uint8Array([1, 3]), new Uint8Array([2, 1]), new Uint8Array([3, 1]), new Uint8Array([2, 3]), new Uint8Array([3, 3]);
bilinear(0, 0, 0, 0), new Float32Array([
	0,
	0,
	0,
	0
]), bilinear(0, 0, 0, 1), new Float32Array([
	0,
	0,
	0,
	1
]), bilinear(0, 0, 1, 0), new Float32Array([
	0,
	0,
	1,
	0
]), bilinear(0, 0, 1, 1), new Float32Array([
	0,
	0,
	1,
	1
]), bilinear(0, 1, 0, 0), new Float32Array([
	0,
	1,
	0,
	0
]), bilinear(0, 1, 0, 1), new Float32Array([
	0,
	1,
	0,
	1
]), bilinear(0, 1, 1, 0), new Float32Array([
	0,
	1,
	1,
	0
]), bilinear(0, 1, 1, 1), new Float32Array([
	0,
	1,
	1,
	1
]), bilinear(1, 0, 0, 0), new Float32Array([
	1,
	0,
	0,
	0
]), bilinear(1, 0, 0, 1), new Float32Array([
	1,
	0,
	0,
	1
]), bilinear(1, 0, 1, 0), new Float32Array([
	1,
	0,
	1,
	0
]), bilinear(1, 0, 1, 1), new Float32Array([
	1,
	0,
	1,
	1
]), bilinear(1, 1, 0, 0), new Float32Array([
	1,
	1,
	0,
	0
]), bilinear(1, 1, 0, 1), new Float32Array([
	1,
	1,
	0,
	1
]), bilinear(1, 1, 1, 0), new Float32Array([
	1,
	1,
	1,
	0
]), bilinear(1, 1, 1, 1), new Float32Array([
	1,
	1,
	1,
	1
]);
function lerp2(a, b, p) {
	return a + (b - a) * p;
}
function bilinear(e0, e1, e2, e3) {
	return lerp2(lerp2(e0, e1, .75), lerp2(e2, e3, .75), .875);
}
//#endregion
//#region ../../node_modules/.pnpm/three@0.184.0/node_modules/three/examples/jsm/capabilities/WebGL.js
/**
* A utility module with basic WebGL 2 capability testing.
*
* @hideconstructor
* @three_import import WebGL from 'three/addons/capabilities/WebGL.js';
*/
var WebGL = class {
	/**
	* Returns `true` if WebGL 2 is available.
	*
	* @return {boolean} Whether WebGL 2 is available or not.
	*/
	static isWebGL2Available() {
		try {
			const canvas = document.createElement("canvas");
			return !!(window.WebGL2RenderingContext && canvas.getContext("webgl2"));
		} catch (e) {
			return false;
		}
	}
	/**
	* Returns `true` if the given color space is available. This method can only be used
	* if WebGL 2 is supported.
	*
	* @param {string} colorSpace - The color space to test.
	* @return {boolean} Whether the given color space is available or not.
	*/
	static isColorSpaceAvailable(colorSpace) {
		try {
			const canvas = document.createElement("canvas");
			const ctx = window.WebGL2RenderingContext && canvas.getContext("webgl2");
			ctx.drawingBufferColorSpace = colorSpace;
			return ctx.drawingBufferColorSpace === colorSpace;
		} catch (e) {
			return false;
		}
	}
	/**
	* Returns a `div` element representing a formatted error message that can be appended in
	* web sites if WebGL 2 isn't supported.
	*
	* @return {HTMLDivElement} A `div` element representing a formatted error message that WebGL 2 isn't supported.
	*/
	static getWebGL2ErrorMessage() {
		return this._getErrorMessage(2);
	}
	static _getErrorMessage(version) {
		const names = {
			1: "WebGL",
			2: "WebGL 2"
		};
		const contexts = {
			1: window.WebGLRenderingContext,
			2: window.WebGL2RenderingContext
		};
		let message = "Your $0 does not seem to support <a href=\"http://khronos.org/webgl/wiki/Getting_a_WebGL_Implementation\" style=\"color:#000\">$1</a>";
		const element = document.createElement("div");
		element.id = "webglmessage";
		element.style.fontFamily = "monospace";
		element.style.fontSize = "13px";
		element.style.fontWeight = "normal";
		element.style.textAlign = "center";
		element.style.background = "#fff";
		element.style.color = "#000";
		element.style.padding = "1.5em";
		element.style.width = "400px";
		element.style.margin = "5em auto 0";
		if (contexts[version]) message = message.replace("$0", "graphics card");
		else message = message.replace("$0", "browser");
		message = message.replace("$1", names[version]);
		element.innerHTML = message;
		return element;
	}
};
//#endregion
//#region ../../node_modules/.pnpm/@tresjs+post-processing@3.7_4fa25f578e8455ceed29adfc11ed3a4e/node_modules/@tresjs/post-processing/dist/tres-post-processing.js
/**
* name: @tresjs/post-processing
* version: v3.7.1
* (c) 2026
* description: Post-processing library for TresJS
* author: Alvaro Saburido <hola@alvarosaburido.dev> (https://github.com/alvarosabu/)
*/
var effectComposerInjectionKey$1 = Symbol("effectComposerPmndrs");
var EffectComposerPmndrs_default = /* @__PURE__ */ defineComponent({
	__name: "EffectComposerPmndrs",
	props: {
		enabled: {
			type: Boolean,
			required: false,
			default: true
		},
		depthBuffer: {
			type: Boolean,
			required: false,
			default: void 0
		},
		disableNormalPass: {
			type: Boolean,
			required: false,
			default: false
		},
		stencilBuffer: {
			type: Boolean,
			required: false,
			default: void 0
		},
		resolutionScale: {
			type: Number,
			required: false
		},
		autoClear: {
			type: Boolean,
			required: false,
			default: true
		},
		multisampling: {
			type: Number,
			required: false,
			default: 0
		},
		frameBufferType: {
			type: Number,
			required: false,
			default: HalfFloatType
		}
	},
	emits: ["render"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { scene, camera, renderer, sizes } = useTresContext();
		const effectComposer = shallowRef(null);
		let downSamplingPass = null;
		let normalPass = null;
		provide(effectComposerInjectionKey$1, effectComposer);
		__expose({ composer: effectComposer });
		const setNormalPass = () => {
			if (!effectComposer.value) return;
			normalPass = new NormalPass(scene.value, camera.activeCamera.value);
			normalPass.enabled = false;
			effectComposer.value.addPass(normalPass);
			if (props.resolutionScale !== void 0 && WebGL.isWebGL2Available()) {
				downSamplingPass = new DepthDownsamplingPass({
					normalBuffer: normalPass.texture,
					resolutionScale: props.resolutionScale
				});
				downSamplingPass.enabled = false;
				effectComposer.value.addPass(downSamplingPass);
			}
		};
		const effectComposerParams = computed(() => {
			const plainEffectComposer = new EffectComposer();
			const params = {
				depthBuffer: props.depthBuffer !== void 0 ? props.depthBuffer : plainEffectComposer.inputBuffer.depthBuffer,
				stencilBuffer: props.stencilBuffer !== void 0 ? props.stencilBuffer : plainEffectComposer.inputBuffer.stencilBuffer,
				multisampling: WebGL.isWebGL2Available() ? props.multisampling !== void 0 ? props.multisampling : plainEffectComposer.multisampling : 0,
				frameBufferType: props.frameBufferType !== void 0 ? props.frameBufferType : HalfFloatType
			};
			plainEffectComposer.dispose();
			return params;
		});
		const initEffectComposer = () => {
			if (!renderer.instance && !scene.value && !camera.activeCamera.value) return;
			effectComposer.value?.dispose();
			effectComposer.value = new EffectComposer(renderer.instance, effectComposerParams.value);
			effectComposer.value.addPass(new RenderPass(scene.value, camera.activeCamera.value));
			if (!props.disableNormalPass) setNormalPass();
		};
		watch([
			scene,
			camera.activeCamera,
			() => props.disableNormalPass
		], () => {
			if (!sizes.width.value || !sizes.height.value) return;
			initEffectComposer();
		});
		watch(() => [sizes.width.value, sizes.height.value], ([width, height]) => {
			if (!width && !height) return;
			if (effectComposer.value) effectComposer.value.setSize(width, height);
			else initEffectComposer();
		}, { immediate: true });
		renderer.replaceRenderFunction((notifySuccess) => {
			if (props.enabled && renderer.instance && effectComposer.value && sizes.width.value && sizes.height.value) {
				const currentAutoClear = renderer.instance.autoClear;
				renderer.instance.autoClear = props.autoClear;
				if (props.stencilBuffer && !props.autoClear) renderer.instance.clearStencil();
				effectComposer.value.render();
				emit("render", effectComposer.value);
				renderer.instance.autoClear = currentAutoClear;
				notifySuccess();
			}
		});
		onUnmounted(() => {
			effectComposer.value?.dispose();
		});
		return (_ctx, _cache) => {
			return renderSlot(_ctx.$slots, "default");
		};
	}
});
/**
* @param newEffectFunction - A function that returns a new effect instance.
* @param passDependencies - A reactive object that the pass depends on (usually props). Changes to this object will trigger re-rendering.
* @param dependencyFieldsTriggeringRecreation - fields in passDependencies that require effect recreation when changed
*/
var useEffectPmndrs = (newEffectFunction, passDependencies, dependencyFieldsTriggeringRecreation) => {
	const composer = inject(effectComposerInjectionKey$1);
	const pass = shallowRef(null);
	const effect = shallowRef(null);
	const { scene, camera, invalidate } = useTres();
	watch(passDependencies, () => invalidate());
	const removePass = () => {
		if (pass.value) composer?.value?.removePass(pass.value);
		effect.value?.dispose();
		pass.value?.dispose();
	};
	const createEffect = (index) => {
		if (!camera.value || !composer?.value || !scene.value) return;
		effect.value = newEffectFunction();
		pass.value = new EffectPass(camera.value, effect.value);
		composer.value.addPass(pass.value, index);
	};
	if (dependencyFieldsTriggeringRecreation) watch(() => dependencyFieldsTriggeringRecreation.map((field) => passDependencies[field]), () => {
		if (!composer?.value) return;
		const index = composer.value?.passes.findIndex((p) => p === pass.value);
		if (!~index) return;
		removePass();
		createEffect(index);
	});
	watchEffect(() => {
		if (!camera.value || !effect?.value) return;
		effect.value.mainCamera = camera.value;
	});
	const unwatch = watchEffect(() => {
		if (!camera.value || !composer?.value || !scene.value) return;
		nextTick(() => unwatch());
		if (effect.value) return;
		createEffect();
	});
	onUnmounted(() => {
		removePass();
	});
	return {
		pass,
		effect
	};
};
var pathRegex = /([^[.\]])+/g;
/**
* Retrieves the value at a given path within a provided object.
*
* @template T - The type of value to be returned
*
* @param {any} obj - The object to extract value from
* @param {string | string[]} path - A path or an array of path where the value should be get from
*
* @returns {T | undefined} - The value at the given path in the object, or undefined if path is not found
*
* @example
*
* const obj = { a: { b: { c: 1 } } }
*
* const result = get(obj, 'a.b.c')
*
* console.log(result) // 1
*/
var get = (obj, path) => {
	if (!path) return;
	return (Array.isArray(path) ? path : path.match(pathRegex))?.reduce((prevObj, key) => prevObj && prevObj[key], obj);
};
/**
* Sets a value at a given path within a provided object. If the path does not exist, nested objects will be created.
*
* @param {any} obj - The original object to set value in
* @param {string | string[]} path - A path or an array of path where the value should be set
* @param {any} value - The value to be set at the provided path
*
* @returns {void}
*
* @example
* const obj = { a: { b: { c: 1 } } }
*
* set(obj, 'a.b.c', 2)
*
* console.log(obj) // { a: { b: { c: 2 } } }
*/
var set = (obj, path, value) => {
	const pathArray = Array.isArray(path) ? path : path.match(pathRegex);
	if (pathArray) pathArray.reduce((acc, key, i) => {
		if (acc[key] === void 0) acc[key] = {};
		if (i === pathArray.length - 1) acc[key] = value;
		return acc[key];
	}, obj);
};
/**
* Creates a prop watcher function that monitors changes to a property and updates a target object.
*
* @template T - The type of the property being watched.
* @template E - The type of the target object.
* @param {() => T} propGetter - A function that retrieves the prop value to be watched.
* @param {Ref<E>} target - A Ref representing the target object to be updated.
* @param {string} propertyPath - The dot-separated path to the property within the target object.
* @param {() => E & { dispose?(): void }} newPlainObjectFunction - A function that creates a new plain object to retrieve the defaults from with an optional "dispose" method for cleanup.
* @param {WatchOptions} watchOptions - The options for watch.
*/
var makePropWatcher = (propGetter, target, propertyPath, newPlainObjectFunction, watchOptions = {}) => watch(propGetter, (newValue) => {
	if (!target.value) return;
	if (newValue === void 0) {
		const plainObject = newPlainObjectFunction();
		set(target.value, propertyPath, get(plainObject, propertyPath));
		plainObject.dispose?.();
	} else set(target.value, propertyPath, propGetter());
}, watchOptions);
/**
* Creates multiple prop watchers for monitoring changes to multiple properties and updating a target object.
*
* @template T - The type of the property being watched.
* @template E - The type of the target object.
* @param {(string | (() => T))[][]} propGettersAndPropertyPaths - An array of arrays containing pairs of prop getters and their corresponding property paths within the target object.
* @param {Ref<E>} target - A Ref representing the target object to be updated.
* @param {() => E & { dispose?(): void }} newPlainObjectFunction - A function that creates a new plain object to retrieve the defaults from with an optional "dispose" method for cleanup.
*/
var makePropWatchers = (propGettersAndPropertyPaths, target, newPlainObjectFunction) => propGettersAndPropertyPaths.map(([propGetterFn, path]) => makePropWatcher(propGetterFn, target, path, newPlainObjectFunction));
var HueSaturationPmndrs_default = /* @__PURE__ */ defineComponent({
	__name: "HueSaturationPmndrs",
	props: {
		saturation: {
			type: Number,
			required: false
		},
		hue: {
			type: Number,
			required: false
		},
		blendFunction: {
			type: null,
			required: false
		}
	},
	setup(__props, { expose: __expose }) {
		const props = __props;
		const { pass, effect } = useEffectPmndrs(() => new HueSaturationEffect(props), props);
		__expose({
			pass,
			effect
		});
		makePropWatchers([
			[() => props.blendFunction, "blendMode.blendFunction"],
			[() => props.hue, "hue"],
			[() => props.saturation, "saturation"]
		], effect, () => new HueSaturationEffect());
		return () => {};
	}
});
//#endregion
//#region ../../packages/stage-ui-three/src/composables/render-target.ts
function useRenderTargetRegionAtClientPoint(context) {
	const renderTargetRef = shallowRef();
	const renderTargetSize = new Vector2();
	const stageThreeRuntimeTraceContext = getStageThreeRuntimeTraceContext();
	function ensureRenderTarget(renderer) {
		renderer.getDrawingBufferSize(renderTargetSize);
		const width = Math.max(1, Math.floor(renderTargetSize.x));
		const height = Math.max(1, Math.floor(renderTargetSize.y));
		if (!renderTargetRef.value || renderTargetRef.value.width !== width || renderTargetRef.value.height !== height) {
			renderTargetRef.value?.dispose();
			renderTargetRef.value = new WebGLRenderTarget(width, height, { depthBuffer: false });
		}
		return renderTargetRef.value;
	}
	function readRenderTargetRegionAtClientPoint(clientX, clientY, radius) {
		const traceStart = isStageThreeRuntimeTraceEnabled() ? performance.now() : 0;
		const renderer = context.getRenderer();
		const scene = context.getScene();
		const camera = context.getCamera();
		const canvas = context.getCanvas();
		if (!renderer || !scene || !camera || !canvas) return null;
		const rect = canvas.getBoundingClientRect();
		const xIn = clientX - rect.left;
		const yIn = clientY - rect.top;
		if (!(xIn >= 0 && yIn >= 0 && xIn < rect.width && yIn < rect.height)) return null;
		const renderTarget = ensureRenderTarget(renderer);
		const scaleX = renderTarget.width / rect.width;
		const scaleY = renderTarget.height / rect.height;
		if (!Number.isFinite(scaleX) || !Number.isFinite(scaleY)) return null;
		const centerX = Math.floor(xIn * scaleX);
		const centerY = Math.floor(renderTarget.height - 1 - yIn * scaleY);
		const radiusX = Math.ceil(radius * scaleX);
		const radiusY = Math.ceil(radius * scaleY);
		const startX = clamp(centerX - radiusX, 0, renderTarget.width - 1);
		const endX = clamp(centerX + radiusX, 0, renderTarget.width - 1);
		const startY = clamp(centerY - radiusY, 0, renderTarget.height - 1);
		const endY = clamp(centerY + radiusY, 0, renderTarget.height - 1);
		const readWidth = endX - startX + 1;
		const readHeight = endY - startY + 1;
		const data = new Uint8Array(readWidth * readHeight * 4);
		const prevTarget = renderer.getRenderTarget();
		renderer.setRenderTarget(renderTarget);
		renderer.clear();
		renderer.render(scene, camera);
		renderer.readRenderTargetPixels(renderTarget, startX, startY, readWidth, readHeight, data);
		renderer.setRenderTarget(prevTarget);
		if (traceStart > 0) stageThreeRuntimeTraceContext.emit(stageThreeTraceHitTestReadEvent, {
			durationMs: performance.now() - traceStart,
			radius,
			readHeight,
			readWidth,
			ts: traceStart
		});
		return {
			data,
			readWidth,
			readHeight,
			startX,
			startY,
			centerX,
			centerY,
			scaleX,
			scaleY
		};
	}
	function disposeRenderTarget() {
		renderTargetRef.value?.dispose();
		renderTargetRef.value = void 0;
	}
	return {
		readRenderTargetRegionAtClientPoint,
		disposeRenderTarget
	};
}
//#endregion
//#region ../../packages/stage-ui-three/src/components/Environment/assets/sky_linekotsi_23_HDRI.hdr?url
var sky_linekotsi_23_HDRI_default = "" + new URL("sky_linekotsi_23_HDRI-CDfEmkGI.hdr", import.meta.url).href;
//#endregion
//#region ../../packages/stage-ui-three/src/stores/view-control.ts
var supportedControl = [
	"x",
	"y",
	"z",
	"cameraDistance",
	"cameraFOV"
];
var formatDecimal2Meters = (val) => `${val.toFixed(2)}m`;
var controlConfig = {
	x: {
		min: -10,
		max: 10,
		step: .01,
		default: 0,
		format: formatDecimal2Meters
	},
	y: {
		min: -10,
		max: 10,
		step: .01,
		default: 0,
		format: formatDecimal2Meters
	},
	z: {
		min: -10,
		max: 10,
		step: .01,
		default: 0,
		format: formatDecimal2Meters
	},
	cameraDistance: {
		min: 0,
		max: 10,
		step: .01,
		default: 1,
		format: formatDecimal2Meters
	},
	cameraFOV: {
		min: 10,
		max: 120,
		step: 1,
		default: 40,
		format: (val) => `${val.toFixed(0)}°`
	}
};
/** camera field of view, in degrees. */
var cameraFOV$1 = useLocalStorage("settings/stage-ui-three/cameraFOV", 40);
/**
* euclidean distance between the model center and the camera center, in meters.
* setting this value will move the camera along the axis.
*/
var cameraDistance$1 = useLocalStorage("settings/stage-ui-three/cameraDistance", 1);
/** model position from the scene origin, in meters. */
var modelOffset$1 = useLocalStorage("settings/stage-ui-three/modelOffset", {
	x: 0,
	y: 0,
	z: 0
});
/** show or hide the control element(slider) on HUD. */
var viewControlsEnabled = ref(false);
/** what value to control for the control element */
var viewControlMode = ref("cameraDistance");
/**
* reset the given control to its default value.
*  @param key the control to reset
*/
function reset(key) {
	switch (key) {
		case "x":
			modelOffset$1.value.x = controlConfig.x.default;
			break;
		case "y":
			modelOffset$1.value.y = controlConfig.y.default;
			break;
		case "z":
			modelOffset$1.value.z = controlConfig.z.default;
			break;
		case "cameraDistance":
			cameraDistance$1.value = controlConfig.cameraDistance.default;
			break;
		case "cameraFOV":
			cameraFOV$1.value = controlConfig.cameraFOV.default;
			break;
	}
}
function useThreeViewControl() {
	return {
		cameraFOV: cameraFOV$1,
		cameraDistance: cameraDistance$1,
		modelOffset: modelOffset$1,
		viewControlsEnabled,
		viewControlMode,
		reset
	};
}
//#endregion
//#region ../../packages/stage-ui-three/src/stores/model-store.ts
var vrmViewUpdateRuntimeInstanceId = Math.random().toString(36).slice(2, 10);
var vrmViewUpdateMessageSequence = 0;
var { cameraFOV, cameraDistance, modelOffset, reset: resetViewControl } = useThreeViewControl();
var useModelStore = defineStore("modelStore", () => {
	const { post, data } = useBroadcastChannel({ name: "airi-stores-stage-ui-three-vrm" });
	const shouldUpdateViewHooks = ref(/* @__PURE__ */ new Set());
	const onShouldUpdateView = (hook) => {
		shouldUpdateViewHooks.value.add(hook);
		return () => {
			shouldUpdateViewHooks.value.delete(hook);
		};
	};
	function shouldUpdateView(reason = "unknown") {
		post({
			type: "vrm-should-update-view",
			href: typeof window !== "undefined" ? window.location.href : "unknown",
			instanceId: `${vrmViewUpdateRuntimeInstanceId}:${++vrmViewUpdateMessageSequence}`,
			reason,
			sentAt: Date.now(),
			stack: (/* @__PURE__ */ new Error("[VRM shouldUpdateView]")).stack
		});
		shouldUpdateViewHooks.value.forEach((hook) => hook());
	}
	watch(data, (event) => {
		if (event?.type === "vrm-should-update-view") shouldUpdateViewHooks.value.forEach((hook) => hook());
	});
	const scenePhase = ref("pending");
	const sceneTransactionDepth = ref(0);
	const sceneMutationLocked = computed(() => scenePhase.value !== "mounted" || sceneTransactionDepth.value > 0);
	function setScenePhase(phase) {
		scenePhase.value = phase;
	}
	function beginSceneBindingTransaction() {
		sceneTransactionDepth.value += 1;
	}
	function endSceneBindingTransaction() {
		sceneTransactionDepth.value = Math.max(0, sceneTransactionDepth.value - 1);
	}
	function resetSceneBindingTransactions() {
		sceneTransactionDepth.value = 0;
	}
	const lastCommittedModelSrc = useLocalStorage("settings/stage-ui-three/lastModelSrc", "");
	const modelSize = useLocalStorage("settings/stage-ui-three/modelSize", {
		x: 0,
		y: 0,
		z: 0
	});
	const modelOrigin = useLocalStorage("settings/stage-ui-three/modelOrigin", {
		x: 0,
		y: 0,
		z: 0
	});
	const eyeHeight = useLocalStorage("settings/stage-ui-three/eyeHeight", 0);
	const modelRotationY = useLocalStorage("settings/stage-ui-three/modelRotationY", 0);
	const trackingMode = useLocalStorage("settings/stage-ui-three/trackingMode", "none");
	const cameraPosition = useLocalStorage("settings/stage-ui-three/camera-position", {
		x: 0,
		y: 0,
		z: -1
	});
	const lookAtTarget = useLocalStorage("settings/stage-ui-three/lookAtTarget", {
		x: 0,
		y: 0,
		z: 0
	});
	function resetModelStore() {
		scenePhase.value = "pending";
		sceneTransactionDepth.value = 0;
		lastCommittedModelSrc.value = "";
		modelSize.value = {
			x: 0,
			y: 0,
			z: 0
		};
		modelOrigin.value = {
			x: 0,
			y: 0,
			z: 0
		};
		modelRotationY.value = 0;
		cameraPosition.value = {
			x: 0,
			y: 0,
			z: 0
		};
		supportedControl.forEach((c) => resetViewControl(c));
		lookAtTarget.value = {
			x: 0,
			y: 0,
			z: 0
		};
		trackingMode.value = "none";
		eyeHeight.value = 0;
	}
	const directionalLightPosition = useLocalStorage("settings/stage-ui-three/scenes/scene/directional-light/position", {
		x: 0,
		y: 0,
		z: -1
	});
	const directionalLightTarget = useLocalStorage("settings/stage-ui-three/scenes/scene/directional-light/target", {
		x: 0,
		y: 0,
		z: 0
	});
	const directionalLightRotation = useLocalStorage("settings/stage-ui-three/scenes/scene/directional-light/rotation", {
		x: 0,
		y: 0,
		z: 0
	});
	const directionalLightIntensity = useLocalStorage("settings/stage-ui-three/scenes/scene/directional-light/intensity", 2.02);
	const directionalLightColor = useLocalStorage("settings/stage-ui-three/scenes/scene/directional-light/color", "#fffbf5");
	const hemisphereSkyColor = useLocalStorage("settings/stage-ui-three/scenes/scene/hemisphere-light/sky-color", "#FFFFFF");
	const hemisphereGroundColor = useLocalStorage("settings/stage-ui-three/scenes/scene/hemisphere-light/ground-color", "#222222");
	const hemisphereLightIntensity = useLocalStorage("settings/stage-ui-three/scenes/scene/hemisphere-light/intensity", .4);
	const ambientLightColor = useLocalStorage("settings/stage-ui-three/scenes/scene/ambient-light/color", "#FFFFFF");
	return {
		scenePhase,
		sceneTransactionDepth,
		sceneMutationLocked,
		lastCommittedModelSrc,
		modelSize,
		modelOrigin,
		modelOffset,
		modelRotationY,
		cameraFOV,
		cameraPosition,
		cameraDistance,
		directionalLightPosition,
		directionalLightTarget,
		directionalLightRotation,
		directionalLightIntensity,
		directionalLightColor,
		ambientLightIntensity: useLocalStorage("settings/stage-ui-three/scenes/scene/ambient-light/intensity", .6),
		ambientLightColor,
		hemisphereSkyColor,
		hemisphereGroundColor,
		hemisphereLightIntensity,
		lookAtTarget,
		trackingMode,
		eyeHeight,
		renderScale: useLocalStorage("settings/stage-ui-three/renderScale", Math.min(window.devicePixelRatio, 2)),
		multisampling: useLocalStorage("settings/stage-ui-three/multisampling", 4),
		envSelect: useLocalStorage("settings/stage-ui-three/envEnabled", "hemisphere"),
		skyBoxSrc: useLocalStorage("settings/stage-ui-three/skyBoxUrl", sky_linekotsi_23_HDRI_default),
		skyBoxIntensity: useLocalStorage("settings/stage-ui-three/skyBoxIntensity", .1),
		onShouldUpdateView,
		shouldUpdateView,
		setScenePhase,
		beginSceneBindingTransaction,
		endSceneBindingTransaction,
		resetSceneBindingTransactions,
		resetModelStore
	};
});
//#endregion
//#region ../../node_modules/.pnpm/three@0.184.0/node_modules/three/examples/jsm/controls/OrbitControls.js
/**
* Fires when the camera has been transformed by the controls.
*
* @event OrbitControls#change
* @type {Object}
*/
var _changeEvent = { type: "change" };
/**
* Fires when an interaction was initiated.
*
* @event OrbitControls#start
* @type {Object}
*/
var _startEvent = { type: "start" };
/**
* Fires when an interaction has finished.
*
* @event OrbitControls#end
* @type {Object}
*/
var _endEvent = { type: "end" };
var _ray = new Ray();
var _plane = new Plane();
var _TILT_LIMIT = Math.cos(70 * MathUtils.DEG2RAD);
var _v = new Vector3();
var _twoPI = 2 * Math.PI;
var _STATE = {
	NONE: -1,
	ROTATE: 0,
	DOLLY: 1,
	PAN: 2,
	TOUCH_ROTATE: 3,
	TOUCH_PAN: 4,
	TOUCH_DOLLY_PAN: 5,
	TOUCH_DOLLY_ROTATE: 6
};
var _EPS = 1e-6;
/**
* Orbit controls allow the camera to orbit around a target.
*
* OrbitControls performs orbiting, dollying (zooming), and panning. Unlike {@link TrackballControls},
* it maintains the "up" direction `object.up` (+Y by default).
*
* - Orbit: Left mouse / touch: one-finger move.
* - Zoom: Middle mouse, or mousewheel / touch: two-finger spread or squish.
* - Pan: Right mouse, or left mouse + ctrl/meta/shiftKey, or arrow keys / touch: two-finger move.
*
* ```js
* const controls = new OrbitControls( camera, renderer.domElement );
*
* // controls.update() must be called after any manual changes to the camera's transform
* camera.position.set( 0, 20, 100 );
* controls.update();
*
* function animate() {
*
* 	// required if controls.enableDamping or controls.autoRotate are set to true
* 	controls.update();
*
* 	renderer.render( scene, camera );
*
* }
* ```
*
* @augments Controls
* @three_import import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
*/
var OrbitControls = class extends Controls {
	/**
	* Constructs a new controls instance.
	*
	* @param {Object3D} object - The object that is managed by the controls.
	* @param {?HTMLElement} domElement - The HTML element used for event listeners.
	*/
	constructor(object, domElement = null) {
		super(object, domElement);
		this.state = _STATE.NONE;
		/**
		* The focus point of the controls, the `object` orbits around this.
		* It can be updated manually at any point to change the focus of the controls.
		*
		* @type {Vector3}
		*/
		this.target = new Vector3();
		/**
		* The focus point of the `minTargetRadius` and `maxTargetRadius` limits.
		* It can be updated manually at any point to change the center of interest
		* for the `target`.
		*
		* @type {Vector3}
		*/
		this.cursor = new Vector3();
		/**
		* How far you can dolly in (perspective camera only).
		*
		* @type {number}
		* @default 0
		*/
		this.minDistance = 0;
		/**
		* How far you can dolly out (perspective camera only).
		*
		* @type {number}
		* @default Infinity
		*/
		this.maxDistance = Infinity;
		/**
		* How far you can zoom in (orthographic camera only).
		*
		* @type {number}
		* @default 0
		*/
		this.minZoom = 0;
		/**
		* How far you can zoom out (orthographic camera only).
		*
		* @type {number}
		* @default Infinity
		*/
		this.maxZoom = Infinity;
		/**
		* How close you can get the target to the 3D `cursor`.
		*
		* @type {number}
		* @default 0
		*/
		this.minTargetRadius = 0;
		/**
		* How far you can move the target from the 3D `cursor`.
		*
		* @type {number}
		* @default Infinity
		*/
		this.maxTargetRadius = Infinity;
		/**
		* How far you can orbit vertically, lower limit. Range is `[0, Math.PI]` radians.
		*
		* @type {number}
		* @default 0
		*/
		this.minPolarAngle = 0;
		/**
		* How far you can orbit vertically, upper limit. Range is `[0, Math.PI]` radians.
		*
		* @type {number}
		* @default Math.PI
		*/
		this.maxPolarAngle = Math.PI;
		/**
		* How far you can orbit horizontally, lower limit. If set, the interval `[ min, max ]`
		* must be a sub-interval of `[ - 2 PI, 2 PI ]`, with `( max - min < 2 PI )`.
		*
		* @type {number}
		* @default -Infinity
		*/
		this.minAzimuthAngle = -Infinity;
		/**
		* How far you can orbit horizontally, upper limit. If set, the interval `[ min, max ]`
		* must be a sub-interval of `[ - 2 PI, 2 PI ]`, with `( max - min < 2 PI )`.
		*
		* @type {number}
		* @default -Infinity
		*/
		this.maxAzimuthAngle = Infinity;
		/**
		* Set to `true` to enable damping (inertia), which can be used to give a sense of weight
		* to the controls. Note that if this is enabled, you must call `update()` in your animation
		* loop.
		*
		* @type {boolean}
		* @default false
		*/
		this.enableDamping = false;
		/**
		* The damping inertia used if `enableDamping` is set to `true`.
		*
		* Note that for this to work, you must call `update()` in your animation loop.
		*
		* @type {number}
		* @default 0.05
		*/
		this.dampingFactor = .05;
		/**
		* Enable or disable zooming (dollying) of the camera.
		*
		* @type {boolean}
		* @default true
		*/
		this.enableZoom = true;
		/**
		* Speed of zooming / dollying.
		*
		* @type {number}
		* @default 1
		*/
		this.zoomSpeed = 1;
		/**
		* Enable or disable horizontal and vertical rotation of the camera.
		*
		* Note that it is possible to disable a single axis by setting the min and max of the
		* `minPolarAngle` or `minAzimuthAngle` to the same value, which will cause the vertical
		* or horizontal rotation to be fixed at that value.
		*
		* @type {boolean}
		* @default true
		*/
		this.enableRotate = true;
		/**
		* Speed of rotation.
		*
		* @type {number}
		* @default 1
		*/
		this.rotateSpeed = 1;
		/**
		* How fast to rotate the camera when the keyboard is used.
		*
		* @type {number}
		* @default 1
		*/
		this.keyRotateSpeed = 1;
		/**
		* Enable or disable camera panning.
		*
		* @type {boolean}
		* @default true
		*/
		this.enablePan = true;
		/**
		* Speed of panning.
		*
		* @type {number}
		* @default 1
		*/
		this.panSpeed = 1;
		/**
		* Defines how the camera's position is translated when panning. If `true`, the camera pans
		* in screen space. Otherwise, the camera pans in the plane orthogonal to the camera's up
		* direction.
		*
		* @type {boolean}
		* @default true
		*/
		this.screenSpacePanning = true;
		/**
		* How fast to pan the camera when the keyboard is used in
		* pixels per keypress.
		*
		* @type {number}
		* @default 7
		*/
		this.keyPanSpeed = 7;
		/**
		* Setting this property to `true` allows to zoom to the cursor's position.
		*
		* @type {boolean}
		* @default false
		*/
		this.zoomToCursor = false;
		/**
		* Set to true to automatically rotate around the target
		*
		* Note that if this is enabled, you must call `update()` in your animation loop.
		* If you want the auto-rotate speed to be independent of the frame rate (the refresh
		* rate of the display), you must pass the time `deltaTime`, in seconds, to `update()`.
		*
		* @type {boolean}
		* @default false
		*/
		this.autoRotate = false;
		/**
		* How fast to rotate around the target if `autoRotate` is `true`. The default  equates to 30 seconds
		* per orbit at 60fps.
		*
		* Note that if `autoRotate` is enabled, you must call `update()` in your animation loop.
		*
		* @type {number}
		* @default 2
		*/
		this.autoRotateSpeed = 2;
		/**
		* This object contains references to the keycodes for controlling camera panning.
		*
		* ```js
		* controls.keys = {
		* 	LEFT: 'ArrowLeft', //left arrow
		* 	UP: 'ArrowUp', // up arrow
		* 	RIGHT: 'ArrowRight', // right arrow
		* 	BOTTOM: 'ArrowDown' // down arrow
		* }
		* ```
		* @type {Object}
		*/
		this.keys = {
			LEFT: "ArrowLeft",
			UP: "ArrowUp",
			RIGHT: "ArrowRight",
			BOTTOM: "ArrowDown"
		};
		/**
		* This object contains references to the mouse actions used by the controls.
		*
		* ```js
		* controls.mouseButtons = {
		* 	LEFT: THREE.MOUSE.ROTATE,
		* 	MIDDLE: THREE.MOUSE.DOLLY,
		* 	RIGHT: THREE.MOUSE.PAN
		* }
		* ```
		* @type {Object}
		*/
		this.mouseButtons = {
			LEFT: MOUSE.ROTATE,
			MIDDLE: MOUSE.DOLLY,
			RIGHT: MOUSE.PAN
		};
		/**
		* This object contains references to the touch actions used by the controls.
		*
		* ```js
		* controls.mouseButtons = {
		* 	ONE: THREE.TOUCH.ROTATE,
		* 	TWO: THREE.TOUCH.DOLLY_PAN
		* }
		* ```
		* @type {Object}
		*/
		this.touches = {
			ONE: TOUCH.ROTATE,
			TWO: TOUCH.DOLLY_PAN
		};
		/**
		* Used internally by `saveState()` and `reset()`.
		*
		* @type {Vector3}
		*/
		this.target0 = this.target.clone();
		/**
		* Used internally by `saveState()` and `reset()`.
		*
		* @type {Vector3}
		*/
		this.position0 = this.object.position.clone();
		/**
		* Used internally by `saveState()` and `reset()`.
		*
		* @type {number}
		*/
		this.zoom0 = this.object.zoom;
		this._cursorStyle = "auto";
		this._domElementKeyEvents = null;
		this._lastPosition = new Vector3();
		this._lastQuaternion = new Quaternion();
		this._lastTargetPosition = new Vector3();
		this._quat = new Quaternion().setFromUnitVectors(object.up, new Vector3(0, 1, 0));
		this._quatInverse = this._quat.clone().invert();
		this._spherical = new Spherical();
		this._sphericalDelta = new Spherical();
		this._scale = 1;
		this._panOffset = new Vector3();
		this._rotateStart = new Vector2();
		this._rotateEnd = new Vector2();
		this._rotateDelta = new Vector2();
		this._panStart = new Vector2();
		this._panEnd = new Vector2();
		this._panDelta = new Vector2();
		this._dollyStart = new Vector2();
		this._dollyEnd = new Vector2();
		this._dollyDelta = new Vector2();
		this._dollyDirection = new Vector3();
		this._mouse = new Vector2();
		this._performCursorZoom = false;
		this._pointers = [];
		this._pointerPositions = {};
		this._controlActive = false;
		this._onPointerMove = onPointerMove.bind(this);
		this._onPointerDown = onPointerDown.bind(this);
		this._onPointerUp = onPointerUp.bind(this);
		this._onContextMenu = onContextMenu.bind(this);
		this._onMouseWheel = onMouseWheel.bind(this);
		this._onKeyDown = onKeyDown.bind(this);
		this._onTouchStart = onTouchStart.bind(this);
		this._onTouchMove = onTouchMove.bind(this);
		this._onMouseDown = onMouseDown.bind(this);
		this._onMouseMove = onMouseMove.bind(this);
		this._interceptControlDown = interceptControlDown.bind(this);
		this._interceptControlUp = interceptControlUp.bind(this);
		if (this.domElement !== null) this.connect(this.domElement);
		this.update();
	}
	/**
	* Defines the visual representation of the cursor.
	*
	* @type {('auto'|'grab')}
	* @default 'auto'
	*/
	set cursorStyle(type) {
		this._cursorStyle = type;
		if (type === "grab") this.domElement.style.cursor = "grab";
		else this.domElement.style.cursor = "auto";
	}
	get cursorStyle() {
		return this._cursorStyle;
	}
	connect(element) {
		super.connect(element);
		this.domElement.addEventListener("pointerdown", this._onPointerDown);
		this.domElement.addEventListener("pointercancel", this._onPointerUp);
		this.domElement.addEventListener("contextmenu", this._onContextMenu);
		this.domElement.addEventListener("wheel", this._onMouseWheel, { passive: false });
		this.domElement.getRootNode().addEventListener("keydown", this._interceptControlDown, {
			passive: true,
			capture: true
		});
		this.domElement.style.touchAction = "none";
	}
	disconnect() {
		this.domElement.removeEventListener("pointerdown", this._onPointerDown);
		this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove);
		this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp);
		this.domElement.removeEventListener("pointercancel", this._onPointerUp);
		this.domElement.removeEventListener("wheel", this._onMouseWheel);
		this.domElement.removeEventListener("contextmenu", this._onContextMenu);
		this.stopListenToKeyEvents();
		this.domElement.getRootNode().removeEventListener("keydown", this._interceptControlDown, { capture: true });
		this.domElement.style.touchAction = "";
	}
	dispose() {
		this.disconnect();
	}
	/**
	* Get the current vertical rotation, in radians.
	*
	* @return {number} The current vertical rotation, in radians.
	*/
	getPolarAngle() {
		return this._spherical.phi;
	}
	/**
	* Get the current horizontal rotation, in radians.
	*
	* @return {number} The current horizontal rotation, in radians.
	*/
	getAzimuthalAngle() {
		return this._spherical.theta;
	}
	/**
	* Returns the distance from the camera to the target.
	*
	* @return {number} The distance from the camera to the target.
	*/
	getDistance() {
		return this.object.position.distanceTo(this.target);
	}
	/**
	* Adds key event listeners to the given DOM element.
	* `window` is a recommended argument for using this method.
	*
	* @param {HTMLElement} domElement - The DOM element
	*/
	listenToKeyEvents(domElement) {
		domElement.addEventListener("keydown", this._onKeyDown);
		this._domElementKeyEvents = domElement;
	}
	/**
	* Removes the key event listener previously defined with `listenToKeyEvents()`.
	*/
	stopListenToKeyEvents() {
		if (this._domElementKeyEvents !== null) {
			this._domElementKeyEvents.removeEventListener("keydown", this._onKeyDown);
			this._domElementKeyEvents = null;
		}
	}
	/**
	* Save the current state of the controls. This can later be recovered with `reset()`.
	*/
	saveState() {
		this.target0.copy(this.target);
		this.position0.copy(this.object.position);
		this.zoom0 = this.object.zoom;
	}
	/**
	* Reset the controls to their state from either the last time the `saveState()`
	* was called, or the initial state.
	*/
	reset() {
		this.target.copy(this.target0);
		this.object.position.copy(this.position0);
		this.object.zoom = this.zoom0;
		this.object.updateProjectionMatrix();
		this.dispatchEvent(_changeEvent);
		this.update();
		this.state = _STATE.NONE;
	}
	/**
	* Programmatically pan the camera.
	*
	* @param {number} deltaX - The horizontal pan amount in pixels.
	* @param {number} deltaY - The vertical pan amount in pixels.
	*/
	pan(deltaX, deltaY) {
		this._pan(deltaX, deltaY);
		this.update();
	}
	/**
	* Programmatically dolly in (zoom in for perspective camera).
	*
	* @param {number} dollyScale - The dolly scale factor.
	*/
	dollyIn(dollyScale) {
		this._dollyIn(dollyScale);
		this.update();
	}
	/**
	* Programmatically dolly out (zoom out for perspective camera).
	*
	* @param {number} dollyScale - The dolly scale factor.
	*/
	dollyOut(dollyScale) {
		this._dollyOut(dollyScale);
		this.update();
	}
	/**
	* Programmatically rotate the camera left (around the vertical axis).
	*
	* @param {number} angle - The rotation angle in radians.
	*/
	rotateLeft(angle) {
		this._rotateLeft(angle);
		this.update();
	}
	/**
	* Programmatically rotate the camera up (around the horizontal axis).
	*
	* @param {number} angle - The rotation angle in radians.
	*/
	rotateUp(angle) {
		this._rotateUp(angle);
		this.update();
	}
	update(deltaTime = null) {
		const position = this.object.position;
		_v.copy(position).sub(this.target);
		_v.applyQuaternion(this._quat);
		this._spherical.setFromVector3(_v);
		if (this.autoRotate && this.state === _STATE.NONE) this._rotateLeft(this._getAutoRotationAngle(deltaTime));
		if (this.enableDamping) {
			this._spherical.theta += this._sphericalDelta.theta * this.dampingFactor;
			this._spherical.phi += this._sphericalDelta.phi * this.dampingFactor;
		} else {
			this._spherical.theta += this._sphericalDelta.theta;
			this._spherical.phi += this._sphericalDelta.phi;
		}
		let min = this.minAzimuthAngle;
		let max = this.maxAzimuthAngle;
		if (isFinite(min) && isFinite(max)) {
			if (min < -Math.PI) min += _twoPI;
			else if (min > Math.PI) min -= _twoPI;
			if (max < -Math.PI) max += _twoPI;
			else if (max > Math.PI) max -= _twoPI;
			if (min <= max) this._spherical.theta = Math.max(min, Math.min(max, this._spherical.theta));
			else this._spherical.theta = this._spherical.theta > (min + max) / 2 ? Math.max(min, this._spherical.theta) : Math.min(max, this._spherical.theta);
		}
		this._spherical.phi = Math.max(this.minPolarAngle, Math.min(this.maxPolarAngle, this._spherical.phi));
		this._spherical.makeSafe();
		if (this.enableDamping === true) this.target.addScaledVector(this._panOffset, this.dampingFactor);
		else this.target.add(this._panOffset);
		this.target.sub(this.cursor);
		this.target.clampLength(this.minTargetRadius, this.maxTargetRadius);
		this.target.add(this.cursor);
		let zoomChanged = false;
		if (this.zoomToCursor && this._performCursorZoom || this.object.isOrthographicCamera) this._spherical.radius = this._clampDistance(this._spherical.radius);
		else {
			const prevRadius = this._spherical.radius;
			this._spherical.radius = this._clampDistance(this._spherical.radius * this._scale);
			zoomChanged = prevRadius != this._spherical.radius;
		}
		_v.setFromSpherical(this._spherical);
		_v.applyQuaternion(this._quatInverse);
		position.copy(this.target).add(_v);
		this.object.lookAt(this.target);
		if (this.enableDamping === true) {
			this._sphericalDelta.theta *= 1 - this.dampingFactor;
			this._sphericalDelta.phi *= 1 - this.dampingFactor;
			this._panOffset.multiplyScalar(1 - this.dampingFactor);
		} else {
			this._sphericalDelta.set(0, 0, 0);
			this._panOffset.set(0, 0, 0);
		}
		if (this.zoomToCursor && this._performCursorZoom) {
			let newRadius = null;
			if (this.object.isPerspectiveCamera) {
				const prevRadius = _v.length();
				newRadius = this._clampDistance(prevRadius * this._scale);
				const radiusDelta = prevRadius - newRadius;
				this.object.position.addScaledVector(this._dollyDirection, radiusDelta);
				this.object.updateMatrixWorld();
				zoomChanged = !!radiusDelta;
			} else if (this.object.isOrthographicCamera) {
				const mouseBefore = new Vector3(this._mouse.x, this._mouse.y, 0);
				mouseBefore.unproject(this.object);
				const prevZoom = this.object.zoom;
				this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale));
				this.object.updateProjectionMatrix();
				zoomChanged = prevZoom !== this.object.zoom;
				const mouseAfter = new Vector3(this._mouse.x, this._mouse.y, 0);
				mouseAfter.unproject(this.object);
				this.object.position.sub(mouseAfter).add(mouseBefore);
				this.object.updateMatrixWorld();
				newRadius = _v.length();
			} else {
				console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.");
				this.zoomToCursor = false;
			}
			if (newRadius !== null) if (this.screenSpacePanning) this.target.set(0, 0, -1).transformDirection(this.object.matrix).multiplyScalar(newRadius).add(this.object.position);
			else {
				_ray.origin.copy(this.object.position);
				_ray.direction.set(0, 0, -1).transformDirection(this.object.matrix);
				if (Math.abs(this.object.up.dot(_ray.direction)) < _TILT_LIMIT) this.object.lookAt(this.target);
				else {
					_plane.setFromNormalAndCoplanarPoint(this.object.up, this.target);
					_ray.intersectPlane(_plane, this.target);
				}
			}
		} else if (this.object.isOrthographicCamera) {
			const prevZoom = this.object.zoom;
			this.object.zoom = Math.max(this.minZoom, Math.min(this.maxZoom, this.object.zoom / this._scale));
			if (prevZoom !== this.object.zoom) {
				this.object.updateProjectionMatrix();
				zoomChanged = true;
			}
		}
		this._scale = 1;
		this._performCursorZoom = false;
		if (zoomChanged || this._lastPosition.distanceToSquared(this.object.position) > _EPS || 8 * (1 - this._lastQuaternion.dot(this.object.quaternion)) > _EPS || this._lastTargetPosition.distanceToSquared(this.target) > _EPS) {
			this.dispatchEvent(_changeEvent);
			this._lastPosition.copy(this.object.position);
			this._lastQuaternion.copy(this.object.quaternion);
			this._lastTargetPosition.copy(this.target);
			return true;
		}
		return false;
	}
	_getAutoRotationAngle(deltaTime) {
		if (deltaTime !== null) return _twoPI / 60 * this.autoRotateSpeed * deltaTime;
		else return _twoPI / 60 / 60 * this.autoRotateSpeed;
	}
	_getZoomScale(delta) {
		const normalizedDelta = Math.abs(delta * .01);
		return Math.pow(.95, this.zoomSpeed * normalizedDelta);
	}
	_rotateLeft(angle) {
		this._sphericalDelta.theta -= angle;
	}
	_rotateUp(angle) {
		this._sphericalDelta.phi -= angle;
	}
	_panLeft(distance, objectMatrix) {
		_v.setFromMatrixColumn(objectMatrix, 0);
		_v.multiplyScalar(-distance);
		this._panOffset.add(_v);
	}
	_panUp(distance, objectMatrix) {
		if (this.screenSpacePanning === true) _v.setFromMatrixColumn(objectMatrix, 1);
		else {
			_v.setFromMatrixColumn(objectMatrix, 0);
			_v.crossVectors(this.object.up, _v);
		}
		_v.multiplyScalar(distance);
		this._panOffset.add(_v);
	}
	_pan(deltaX, deltaY) {
		const element = this.domElement;
		if (this.object.isPerspectiveCamera) {
			const position = this.object.position;
			_v.copy(position).sub(this.target);
			let targetDistance = _v.length();
			targetDistance *= Math.tan(this.object.fov / 2 * Math.PI / 180);
			this._panLeft(2 * deltaX * targetDistance / element.clientHeight, this.object.matrix);
			this._panUp(2 * deltaY * targetDistance / element.clientHeight, this.object.matrix);
		} else if (this.object.isOrthographicCamera) {
			this._panLeft(deltaX * (this.object.right - this.object.left) / this.object.zoom / element.clientWidth, this.object.matrix);
			this._panUp(deltaY * (this.object.top - this.object.bottom) / this.object.zoom / element.clientHeight, this.object.matrix);
		} else {
			console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.");
			this.enablePan = false;
		}
	}
	_dollyOut(dollyScale) {
		if (this.object.isPerspectiveCamera || this.object.isOrthographicCamera) this._scale /= dollyScale;
		else {
			console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.");
			this.enableZoom = false;
		}
	}
	_dollyIn(dollyScale) {
		if (this.object.isPerspectiveCamera || this.object.isOrthographicCamera) this._scale *= dollyScale;
		else {
			console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.");
			this.enableZoom = false;
		}
	}
	_updateZoomParameters(x, y) {
		if (!this.zoomToCursor) return;
		this._performCursorZoom = true;
		const rect = this.domElement.getBoundingClientRect();
		const dx = x - rect.left;
		const dy = y - rect.top;
		const w = rect.width;
		const h = rect.height;
		this._mouse.x = dx / w * 2 - 1;
		this._mouse.y = -(dy / h) * 2 + 1;
		this._dollyDirection.set(this._mouse.x, this._mouse.y, 1).unproject(this.object).sub(this.object.position).normalize();
	}
	_clampDistance(dist) {
		return Math.max(this.minDistance, Math.min(this.maxDistance, dist));
	}
	_handleMouseDownRotate(event) {
		this._rotateStart.set(event.clientX, event.clientY);
	}
	_handleMouseDownDolly(event) {
		this._updateZoomParameters(event.clientX, event.clientX);
		this._dollyStart.set(event.clientX, event.clientY);
	}
	_handleMouseDownPan(event) {
		this._panStart.set(event.clientX, event.clientY);
	}
	_handleMouseMoveRotate(event) {
		this._rotateEnd.set(event.clientX, event.clientY);
		this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
		const element = this.domElement;
		this._rotateLeft(_twoPI * this._rotateDelta.x / element.clientHeight);
		this._rotateUp(_twoPI * this._rotateDelta.y / element.clientHeight);
		this._rotateStart.copy(this._rotateEnd);
		this.update();
	}
	_handleMouseMoveDolly(event) {
		this._dollyEnd.set(event.clientX, event.clientY);
		this._dollyDelta.subVectors(this._dollyEnd, this._dollyStart);
		if (this._dollyDelta.y > 0) this._dollyOut(this._getZoomScale(this._dollyDelta.y));
		else if (this._dollyDelta.y < 0) this._dollyIn(this._getZoomScale(this._dollyDelta.y));
		this._dollyStart.copy(this._dollyEnd);
		this.update();
	}
	_handleMouseMovePan(event) {
		this._panEnd.set(event.clientX, event.clientY);
		this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed);
		this._pan(this._panDelta.x, this._panDelta.y);
		this._panStart.copy(this._panEnd);
		this.update();
	}
	_handleMouseWheel(event) {
		this._updateZoomParameters(event.clientX, event.clientY);
		if (event.deltaY < 0) this._dollyIn(this._getZoomScale(event.deltaY));
		else if (event.deltaY > 0) this._dollyOut(this._getZoomScale(event.deltaY));
		this.update();
	}
	_handleKeyDown(event) {
		let needsUpdate = false;
		switch (event.code) {
			case this.keys.UP:
				if (event.ctrlKey || event.metaKey || event.shiftKey) {
					if (this.enableRotate) this._rotateUp(_twoPI * this.keyRotateSpeed / this.domElement.clientHeight);
				} else if (this.enablePan) this._pan(0, this.keyPanSpeed);
				needsUpdate = true;
				break;
			case this.keys.BOTTOM:
				if (event.ctrlKey || event.metaKey || event.shiftKey) {
					if (this.enableRotate) this._rotateUp(-_twoPI * this.keyRotateSpeed / this.domElement.clientHeight);
				} else if (this.enablePan) this._pan(0, -this.keyPanSpeed);
				needsUpdate = true;
				break;
			case this.keys.LEFT:
				if (event.ctrlKey || event.metaKey || event.shiftKey) {
					if (this.enableRotate) this._rotateLeft(_twoPI * this.keyRotateSpeed / this.domElement.clientHeight);
				} else if (this.enablePan) this._pan(this.keyPanSpeed, 0);
				needsUpdate = true;
				break;
			case this.keys.RIGHT:
				if (event.ctrlKey || event.metaKey || event.shiftKey) {
					if (this.enableRotate) this._rotateLeft(-_twoPI * this.keyRotateSpeed / this.domElement.clientHeight);
				} else if (this.enablePan) this._pan(-this.keyPanSpeed, 0);
				needsUpdate = true;
				break;
		}
		if (needsUpdate) {
			event.preventDefault();
			this.update();
		}
	}
	_handleTouchStartRotate(event) {
		if (this._pointers.length === 1) this._rotateStart.set(event.pageX, event.pageY);
		else {
			const position = this._getSecondPointerPosition(event);
			const x = .5 * (event.pageX + position.x);
			const y = .5 * (event.pageY + position.y);
			this._rotateStart.set(x, y);
		}
	}
	_handleTouchStartPan(event) {
		if (this._pointers.length === 1) this._panStart.set(event.pageX, event.pageY);
		else {
			const position = this._getSecondPointerPosition(event);
			const x = .5 * (event.pageX + position.x);
			const y = .5 * (event.pageY + position.y);
			this._panStart.set(x, y);
		}
	}
	_handleTouchStartDolly(event) {
		const position = this._getSecondPointerPosition(event);
		const dx = event.pageX - position.x;
		const dy = event.pageY - position.y;
		const distance = Math.sqrt(dx * dx + dy * dy);
		this._dollyStart.set(0, distance);
	}
	_handleTouchStartDollyPan(event) {
		if (this.enableZoom) this._handleTouchStartDolly(event);
		if (this.enablePan) this._handleTouchStartPan(event);
	}
	_handleTouchStartDollyRotate(event) {
		if (this.enableZoom) this._handleTouchStartDolly(event);
		if (this.enableRotate) this._handleTouchStartRotate(event);
	}
	_handleTouchMoveRotate(event) {
		if (this._pointers.length == 1) this._rotateEnd.set(event.pageX, event.pageY);
		else {
			const position = this._getSecondPointerPosition(event);
			const x = .5 * (event.pageX + position.x);
			const y = .5 * (event.pageY + position.y);
			this._rotateEnd.set(x, y);
		}
		this._rotateDelta.subVectors(this._rotateEnd, this._rotateStart).multiplyScalar(this.rotateSpeed);
		const element = this.domElement;
		this._rotateLeft(_twoPI * this._rotateDelta.x / element.clientHeight);
		this._rotateUp(_twoPI * this._rotateDelta.y / element.clientHeight);
		this._rotateStart.copy(this._rotateEnd);
	}
	_handleTouchMovePan(event) {
		if (this._pointers.length === 1) this._panEnd.set(event.pageX, event.pageY);
		else {
			const position = this._getSecondPointerPosition(event);
			const x = .5 * (event.pageX + position.x);
			const y = .5 * (event.pageY + position.y);
			this._panEnd.set(x, y);
		}
		this._panDelta.subVectors(this._panEnd, this._panStart).multiplyScalar(this.panSpeed);
		this._pan(this._panDelta.x, this._panDelta.y);
		this._panStart.copy(this._panEnd);
	}
	_handleTouchMoveDolly(event) {
		const position = this._getSecondPointerPosition(event);
		const dx = event.pageX - position.x;
		const dy = event.pageY - position.y;
		const distance = Math.sqrt(dx * dx + dy * dy);
		this._dollyEnd.set(0, distance);
		this._dollyDelta.set(0, Math.pow(this._dollyEnd.y / this._dollyStart.y, this.zoomSpeed));
		this._dollyOut(this._dollyDelta.y);
		this._dollyStart.copy(this._dollyEnd);
		const centerX = (event.pageX + position.x) * .5;
		const centerY = (event.pageY + position.y) * .5;
		this._updateZoomParameters(centerX, centerY);
	}
	_handleTouchMoveDollyPan(event) {
		if (this.enableZoom) this._handleTouchMoveDolly(event);
		if (this.enablePan) this._handleTouchMovePan(event);
	}
	_handleTouchMoveDollyRotate(event) {
		if (this.enableZoom) this._handleTouchMoveDolly(event);
		if (this.enableRotate) this._handleTouchMoveRotate(event);
	}
	_addPointer(event) {
		this._pointers.push(event.pointerId);
	}
	_removePointer(event) {
		delete this._pointerPositions[event.pointerId];
		for (let i = 0; i < this._pointers.length; i++) if (this._pointers[i] == event.pointerId) {
			this._pointers.splice(i, 1);
			return;
		}
	}
	_isTrackingPointer(event) {
		for (let i = 0; i < this._pointers.length; i++) if (this._pointers[i] == event.pointerId) return true;
		return false;
	}
	_trackPointer(event) {
		let position = this._pointerPositions[event.pointerId];
		if (position === void 0) {
			position = new Vector2();
			this._pointerPositions[event.pointerId] = position;
		}
		position.set(event.pageX, event.pageY);
	}
	_getSecondPointerPosition(event) {
		const pointerId = event.pointerId === this._pointers[0] ? this._pointers[1] : this._pointers[0];
		return this._pointerPositions[pointerId];
	}
	_customWheelEvent(event) {
		const mode = event.deltaMode;
		const newEvent = {
			clientX: event.clientX,
			clientY: event.clientY,
			deltaY: event.deltaY
		};
		switch (mode) {
			case 1:
				newEvent.deltaY *= 16;
				break;
			case 2:
				newEvent.deltaY *= 100;
				break;
		}
		if (event.ctrlKey && !this._controlActive) newEvent.deltaY *= 10;
		return newEvent;
	}
};
function onPointerDown(event) {
	if (this.enabled === false) return;
	if (this._pointers.length === 0) {
		this.domElement.setPointerCapture(event.pointerId);
		this.domElement.ownerDocument.addEventListener("pointermove", this._onPointerMove);
		this.domElement.ownerDocument.addEventListener("pointerup", this._onPointerUp);
	}
	if (this._isTrackingPointer(event)) return;
	this._addPointer(event);
	if (event.pointerType === "touch") this._onTouchStart(event);
	else this._onMouseDown(event);
	if (this._cursorStyle === "grab") this.domElement.style.cursor = "grabbing";
}
function onPointerMove(event) {
	if (this.enabled === false) return;
	if (event.pointerType === "touch") this._onTouchMove(event);
	else this._onMouseMove(event);
}
function onPointerUp(event) {
	this._removePointer(event);
	switch (this._pointers.length) {
		case 0:
			this.domElement.releasePointerCapture(event.pointerId);
			this.domElement.ownerDocument.removeEventListener("pointermove", this._onPointerMove);
			this.domElement.ownerDocument.removeEventListener("pointerup", this._onPointerUp);
			this.dispatchEvent(_endEvent);
			this.state = _STATE.NONE;
			if (this._cursorStyle === "grab") this.domElement.style.cursor = "grab";
			break;
		case 1:
			const pointerId = this._pointers[0];
			const position = this._pointerPositions[pointerId];
			this._onTouchStart({
				pointerId,
				pageX: position.x,
				pageY: position.y
			});
			break;
	}
}
function onMouseDown(event) {
	let mouseAction;
	switch (event.button) {
		case 0:
			mouseAction = this.mouseButtons.LEFT;
			break;
		case 1:
			mouseAction = this.mouseButtons.MIDDLE;
			break;
		case 2:
			mouseAction = this.mouseButtons.RIGHT;
			break;
		default: mouseAction = -1;
	}
	switch (mouseAction) {
		case MOUSE.DOLLY:
			if (this.enableZoom === false) return;
			this._handleMouseDownDolly(event);
			this.state = _STATE.DOLLY;
			break;
		case MOUSE.ROTATE:
			if (event.ctrlKey || event.metaKey || event.shiftKey) {
				if (this.enablePan === false) return;
				this._handleMouseDownPan(event);
				this.state = _STATE.PAN;
			} else {
				if (this.enableRotate === false) return;
				this._handleMouseDownRotate(event);
				this.state = _STATE.ROTATE;
			}
			break;
		case MOUSE.PAN:
			if (event.ctrlKey || event.metaKey || event.shiftKey) {
				if (this.enableRotate === false) return;
				this._handleMouseDownRotate(event);
				this.state = _STATE.ROTATE;
			} else {
				if (this.enablePan === false) return;
				this._handleMouseDownPan(event);
				this.state = _STATE.PAN;
			}
			break;
		default: this.state = _STATE.NONE;
	}
	if (this.state !== _STATE.NONE) this.dispatchEvent(_startEvent);
}
function onMouseMove(event) {
	switch (this.state) {
		case _STATE.ROTATE:
			if (this.enableRotate === false) return;
			this._handleMouseMoveRotate(event);
			break;
		case _STATE.DOLLY:
			if (this.enableZoom === false) return;
			this._handleMouseMoveDolly(event);
			break;
		case _STATE.PAN:
			if (this.enablePan === false) return;
			this._handleMouseMovePan(event);
			break;
	}
}
function onMouseWheel(event) {
	if (this.enabled === false || this.enableZoom === false || this.state !== _STATE.NONE) return;
	event.preventDefault();
	this.dispatchEvent(_startEvent);
	this._handleMouseWheel(this._customWheelEvent(event));
	this.dispatchEvent(_endEvent);
}
function onKeyDown(event) {
	if (this.enabled === false) return;
	this._handleKeyDown(event);
}
function onTouchStart(event) {
	this._trackPointer(event);
	switch (this._pointers.length) {
		case 1:
			switch (this.touches.ONE) {
				case TOUCH.ROTATE:
					if (this.enableRotate === false) return;
					this._handleTouchStartRotate(event);
					this.state = _STATE.TOUCH_ROTATE;
					break;
				case TOUCH.PAN:
					if (this.enablePan === false) return;
					this._handleTouchStartPan(event);
					this.state = _STATE.TOUCH_PAN;
					break;
				default: this.state = _STATE.NONE;
			}
			break;
		case 2:
			switch (this.touches.TWO) {
				case TOUCH.DOLLY_PAN:
					if (this.enableZoom === false && this.enablePan === false) return;
					this._handleTouchStartDollyPan(event);
					this.state = _STATE.TOUCH_DOLLY_PAN;
					break;
				case TOUCH.DOLLY_ROTATE:
					if (this.enableZoom === false && this.enableRotate === false) return;
					this._handleTouchStartDollyRotate(event);
					this.state = _STATE.TOUCH_DOLLY_ROTATE;
					break;
				default: this.state = _STATE.NONE;
			}
			break;
		default: this.state = _STATE.NONE;
	}
	if (this.state !== _STATE.NONE) this.dispatchEvent(_startEvent);
}
function onTouchMove(event) {
	this._trackPointer(event);
	switch (this.state) {
		case _STATE.TOUCH_ROTATE:
			if (this.enableRotate === false) return;
			this._handleTouchMoveRotate(event);
			this.update();
			break;
		case _STATE.TOUCH_PAN:
			if (this.enablePan === false) return;
			this._handleTouchMovePan(event);
			this.update();
			break;
		case _STATE.TOUCH_DOLLY_PAN:
			if (this.enableZoom === false && this.enablePan === false) return;
			this._handleTouchMoveDollyPan(event);
			this.update();
			break;
		case _STATE.TOUCH_DOLLY_ROTATE:
			if (this.enableZoom === false && this.enableRotate === false) return;
			this._handleTouchMoveDollyRotate(event);
			this.update();
			break;
		default: this.state = _STATE.NONE;
	}
}
function onContextMenu(event) {
	if (this.enabled === false) return;
	event.preventDefault();
}
function interceptControlDown(event) {
	if (event.key === "Control") {
		this._controlActive = true;
		this.domElement.getRootNode().addEventListener("keyup", this._interceptControlUp, {
			passive: true,
			capture: true
		});
	}
}
function interceptControlUp(event) {
	if (event.key === "Control") {
		this._controlActive = false;
		this.domElement.getRootNode().removeEventListener("keyup", this._interceptControlUp, {
			passive: true,
			capture: true
		});
	}
}
//#endregion
//#region ../../packages/stage-ui-three/src/components/Controls/OrbitControls.vue
var OrbitControls_default = /* @__PURE__ */ defineComponent({
	__name: "OrbitControls",
	props: {
		controlEnable: { type: Boolean },
		modelSize: {},
		cameraPosition: {},
		cameraTarget: {},
		cameraFOV: {},
		cameraDistance: {}
	},
	emits: ["orbitControlsCameraChanged", "orbitControlsReady"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { controlEnable, modelSize, cameraPosition, cameraTarget, cameraFOV, cameraDistance } = toRefs(props);
		extend({ OrbitControls });
		const { camera: cameraTres, renderer } = useTres();
		const controls = shallowRef();
		const camera = shallowRef(null);
		let disposeControlsChange;
		function registerInfoFlow() {
			watch(modelSize, (newSize) => {
				if (!controls.value) return;
				controls.value.minDistance = newSize.z;
				controls.value.maxDistance = newSize.z * 20;
				controls.value.update();
			}, {
				immediate: true,
				deep: true
			});
			watch(cameraPosition, (newPosition) => {
				if (!camera.value || !controls.value) return;
				camera.value.position.set(newPosition.x, newPosition.y, newPosition.z);
				camera.value.updateProjectionMatrix();
				controls.value.update();
			}, {
				immediate: true,
				deep: true
			});
			watch(cameraTarget, (newTarget) => {
				if (!controls.value) return;
				controls.value.target.set(newTarget.x, newTarget.y, newTarget.z);
				controls.value.update();
			}, {
				immediate: true,
				deep: true
			});
			watch(cameraFOV, (newFOV) => {
				if (!camera.value || !controls.value) return;
				camera.value.fov = newFOV;
				camera.value.updateProjectionMatrix();
				controls.value.update();
			}, { immediate: true });
			watch(cameraDistance, (newDistance) => {
				if (!camera.value || !controls.value) return;
				const newPosition = new Vector3();
				const target = controls.value.target;
				const direction = new Vector3().subVectors(camera.value.position, target).normalize();
				newPosition.copy(target).addScaledVector(direction, newDistance);
				camera.value.position.set(newPosition.x, newPosition.y, newPosition.z);
				camera.value.updateProjectionMatrix();
				controls.value.update();
			});
			watch(controlEnable, (newEnable) => {
				if (!camera.value || !controls.value) return;
				controls.value.enableRotate = newEnable;
				controls.value.enableZoom = newEnable;
			}, { immediate: true });
			const onChange = () => {
				if (!controlEnable.value || !camera.value || !controls.value) return;
				emit("orbitControlsCameraChanged", {
					newCameraPosition: {
						x: camera.value.position.x,
						y: camera.value.position.y,
						z: camera.value.position.z
					},
					newCameraDistance: controls.value.getDistance()
				});
			};
			disposeControlsChange?.();
			controls.value?.addEventListener("change", onChange);
			disposeControlsChange = () => controls.value?.removeEventListener("change", onChange);
		}
		onMounted(async () => {
			await until(() => cameraTres.value && renderer.domElement).toBeTruthy();
			if (!cameraTres.value || !renderer.domElement) {
				console.warn("Camera or Renderer initialisation failure!");
				return;
			}
			if (!(cameraTres.value instanceof PerspectiveCamera)) {
				console.warn("Camera is not perspective camera, type error!");
				return;
			}
			camera.value = cameraTres.value;
			controls.value = new OrbitControls(camera.value, renderer.domElement);
			controls.value.enablePan = false;
			controls.value.enableZoom = false;
			controls.value.enableRotate = false;
			controls.value.mouseButtons = {
				LEFT: MOUSE.ROTATE,
				MIDDLE: MOUSE.DOLLY,
				RIGHT: MOUSE.PAN
			};
			controls.value.touches = {
				ONE: TOUCH.ROTATE,
				TWO: TOUCH.DOLLY_PAN
			};
			registerInfoFlow();
			controls.value.update();
			emit("orbitControlsReady");
		});
		onUnmounted(() => {
			disposeControlsChange?.();
			disposeControlsChange = void 0;
			controls.value?.dispose();
			controls.value = void 0;
			camera.value = null;
		});
		__expose({
			controls,
			getDistance: () => controls.value?.getDistance(),
			update: () => controls.value?.update(),
			setTarget: (target) => {
				if (controls.value) {
					controls.value.target.set(target.x, target.y, target.z);
					controls.value.update();
				}
			}
		});
		return (_ctx, _cache) => {
			return renderSlot(_ctx.$slots, "default");
		};
	}
});
//#endregion
//#region ../../packages/stage-ui-three/src/components/Controls/SliderControls.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = { key: 0 };
var _hoisted_2$1 = {
	key: 0,
	relative: "",
	class: "[&_.round-range-tooltip]:hover:opacity-100"
};
var _hoisted_3$1 = {
	class: "round-range-tooltip",
	top: "50%",
	"translate-y": "[-50%]",
	absolute: "",
	"left-10": "",
	"font-mono": "",
	"op-0": "",
	transition: "all duration-200 ease-in-out"
};
var _hoisted_4$1 = {
	key: 1,
	relative: "",
	class: "[&_.round-range-tooltip]:hover:opacity-100"
};
var _hoisted_5$1 = {
	class: "round-range-tooltip",
	top: "50%",
	"translate-y": "[-50%]",
	absolute: "",
	"left-10": "",
	"font-mono": "",
	"op-0": "",
	transition: "all duration-200 ease-in-out"
};
var _hoisted_6 = {
	key: 2,
	relative: "",
	class: "[&_.round-range-tooltip]:hover:opacity-100"
};
var _hoisted_7 = {
	class: "round-range-tooltip",
	top: "50%",
	"translate-y": "[-50%]",
	absolute: "",
	"left-10": "",
	"font-mono": "",
	"op-0": "",
	transition: "all duration-200 ease-in-out"
};
var _hoisted_8 = {
	key: 3,
	relative: "",
	class: "[&_.round-range-tooltip]:hover:opacity-100"
};
var _hoisted_9 = {
	class: "round-range-tooltip",
	top: "50%",
	"translate-y": "[-50%]",
	absolute: "",
	"left-10": "",
	"font-mono": "",
	"op-0": "",
	transition: "all duration-200 ease-in-out"
};
var _hoisted_10 = {
	key: 4,
	relative: "",
	class: "[&_.round-range-tooltip]:hover:opacity-100"
};
var _hoisted_11 = {
	class: "round-range-tooltip",
	top: "50%",
	"translate-y": "[-50%]",
	absolute: "",
	"left-10": "",
	"font-mono": "",
	"op-0": "",
	transition: "all duration-200 ease-in-out"
};
//#endregion
//#region ../../packages/stage-ui-three/src/components/Controls/SliderControls.vue
var SliderControls_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SliderControls",
	setup(__props) {
		const { cameraDistance, cameraFOV, modelOffset, viewControlsEnabled, viewControlMode } = useThreeViewControl();
		onUnmounted(() => {
			viewControlsEnabled.value = false;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Transition, { name: "fade-side-pops-in" }, {
				default: withCtx(() => [unref(viewControlsEnabled) ? (openBlock(), createElementBlock("div", _hoisted_1$1, [createVNode(Transition, {
					name: "fade-side-pops-in",
					mode: "out-in"
				}, {
					default: withCtx(() => [unref(viewControlMode) === "x" ? (openBlock(), createElementBlock("div", _hoisted_2$1, [createVNode(unref(round_range_default), {
						modelValue: unref(modelOffset).x,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(modelOffset).x = $event),
						min: unref(controlConfig).x.min,
						max: unref(controlConfig).x.max,
						step: unref(controlConfig).x.step,
						"handle-wheel": "",
						"data-direction": "vertical",
						h: "50%",
						"write-vertical-left": ""
					}, null, 8, [
						"modelValue",
						"min",
						"max",
						"step"
					]), createBaseVNode("div", _hoisted_3$1, toDisplayString(unref(controlConfig).x.format(unref(modelOffset).x)), 1)])) : unref(viewControlMode) === "y" ? (openBlock(), createElementBlock("div", _hoisted_4$1, [createVNode(unref(round_range_default), {
						modelValue: unref(modelOffset).y,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(modelOffset).y = $event),
						min: unref(controlConfig).y.min,
						max: unref(controlConfig).y.max,
						step: unref(controlConfig).y.step,
						"handle-wheel": "",
						"data-direction": "vertical",
						h: "50%",
						"write-vertical-left": ""
					}, null, 8, [
						"modelValue",
						"min",
						"max",
						"step"
					]), createBaseVNode("div", _hoisted_5$1, toDisplayString(unref(controlConfig).y.format(unref(modelOffset).y)), 1)])) : unref(viewControlMode) === "z" ? (openBlock(), createElementBlock("div", _hoisted_6, [createVNode(unref(round_range_default), {
						modelValue: unref(modelOffset).z,
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => unref(modelOffset).z = $event),
						min: unref(controlConfig).z.min,
						max: unref(controlConfig).z.max,
						step: unref(controlConfig).z.step,
						"handle-wheel": "",
						"data-direction": "vertical",
						h: "50%",
						"write-vertical-left": ""
					}, null, 8, [
						"modelValue",
						"min",
						"max",
						"step"
					]), createBaseVNode("div", _hoisted_7, toDisplayString(unref(controlConfig).z.format(unref(modelOffset).z)), 1)])) : unref(viewControlMode) === "cameraDistance" ? (openBlock(), createElementBlock("div", _hoisted_8, [createVNode(unref(round_range_default), {
						modelValue: unref(cameraDistance),
						"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => isRef(cameraDistance) ? cameraDistance.value = $event : null),
						min: unref(controlConfig).cameraDistance.min,
						max: unref(controlConfig).cameraDistance.max,
						step: unref(controlConfig).cameraDistance.step,
						"handle-wheel": "",
						"data-direction": "vertical",
						h: "50%",
						"write-vertical-left": ""
					}, null, 8, [
						"modelValue",
						"min",
						"max",
						"step"
					]), createBaseVNode("div", _hoisted_9, toDisplayString(unref(controlConfig).cameraDistance.format(unref(cameraDistance))), 1)])) : unref(viewControlMode) === "cameraFOV" ? (openBlock(), createElementBlock("div", _hoisted_10, [createVNode(unref(round_range_default), {
						modelValue: unref(cameraFOV),
						"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(cameraFOV) ? cameraFOV.value = $event : null),
						min: unref(controlConfig).cameraFOV.min,
						max: unref(controlConfig).cameraFOV.max,
						step: unref(controlConfig).cameraFOV.step,
						"handle-wheel": "",
						"data-direction": "vertical",
						h: "50%",
						"write-vertical-left": ""
					}, null, 8, [
						"modelValue",
						"min",
						"max",
						"step"
					]), createBaseVNode("div", _hoisted_11, toDisplayString(unref(controlConfig).cameraFOV.format(unref(cameraFOV))), 1)])) : createCommentVNode("", true)]),
					_: 1
				})])) : createCommentVNode("", true)]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-41e3bd72"]]);
//#endregion
//#region ../../node_modules/.pnpm/three@0.184.0/node_modules/three/examples/jsm/lights/LightProbeGenerator.js
/**
* Utility class for creating instances of {@link LightProbe}.
*
* @hideconstructor
* @three_import import { LightProbeGenerator } from 'three/addons/lights/LightProbeGenerator.js';
*/
var LightProbeGenerator = class {
	/**
	* Creates a light probe from the given (radiance) environment map.
	* The method expects that the environment map is represented as a cube texture.
	*
	* @param {CubeTexture} cubeTexture - The environment map.
	* @return {LightProbe} The created light probe.
	*/
	static fromCubeTexture(cubeTexture) {
		let totalWeight = 0;
		const coord = new Vector3();
		const dir = new Vector3();
		const color = new Color();
		const shBasis = [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		];
		const sh = new SphericalHarmonics3();
		const shCoefficients = sh.coefficients;
		for (let faceIndex = 0; faceIndex < 6; faceIndex++) {
			const image = cubeTexture.image[faceIndex];
			const width = image.width;
			const height = image.height;
			const canvas = document.createElement("canvas");
			canvas.width = width;
			canvas.height = height;
			const context = canvas.getContext("2d");
			context.drawImage(image, 0, 0, width, height);
			const imageData = context.getImageData(0, 0, width, height);
			const data = imageData.data;
			const imageWidth = imageData.width;
			const pixelSize = 2 / imageWidth;
			for (let i = 0, il = data.length; i < il; i += 4) {
				color.setRGB(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
				convertColorToLinear(color, cubeTexture.colorSpace);
				const pixelIndex = i / 4;
				const col = -1 + (pixelIndex % imageWidth + .5) * pixelSize;
				const row = 1 - (Math.floor(pixelIndex / imageWidth) + .5) * pixelSize;
				switch (faceIndex) {
					case 0:
						coord.set(-1, row, -col);
						break;
					case 1:
						coord.set(1, row, col);
						break;
					case 2:
						coord.set(-col, 1, -row);
						break;
					case 3:
						coord.set(-col, -1, row);
						break;
					case 4:
						coord.set(-col, row, 1);
						break;
					case 5:
						coord.set(col, row, -1);
						break;
				}
				const lengthSq = coord.lengthSq();
				const weight = 4 / (Math.sqrt(lengthSq) * lengthSq);
				totalWeight += weight;
				dir.copy(coord).normalize();
				SphericalHarmonics3.getBasisAt(dir, shBasis);
				for (let j = 0; j < 9; j++) {
					shCoefficients[j].x += shBasis[j] * color.r * weight;
					shCoefficients[j].y += shBasis[j] * color.g * weight;
					shCoefficients[j].z += shBasis[j] * color.b * weight;
				}
			}
		}
		const norm = 4 * Math.PI / totalWeight;
		for (let j = 0; j < 9; j++) {
			shCoefficients[j].x *= norm;
			shCoefficients[j].y *= norm;
			shCoefficients[j].z *= norm;
		}
		return new LightProbe(sh);
	}
	/**
	* Creates a light probe from the given (radiance) environment map.
	* The method expects that the environment map is represented as a cube render target.
	*
	* The cube render target must be in RGBA so `cubeRenderTarget.texture.format` must be
	* set to {@link RGBAFormat}.
	*
	* @async
	* @param {WebGPURenderer|WebGLRenderer} renderer - The renderer.
	* @param {CubeRenderTarget|WebGLCubeRenderTarget} cubeRenderTarget - The environment map.
	* @return {Promise<LightProbe>} A Promise that resolves with the created light probe.
	*/
	static async fromCubeRenderTarget(renderer, cubeRenderTarget) {
		const flip = renderer.coordinateSystem === 2e3 ? -1 : 1;
		let totalWeight = 0;
		const coord = new Vector3();
		const dir = new Vector3();
		const color = new Color();
		const shBasis = [
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0,
			0
		];
		const sh = new SphericalHarmonics3();
		const shCoefficients = sh.coefficients;
		const dataType = cubeRenderTarget.texture.type;
		const imageWidth = cubeRenderTarget.width;
		let data;
		if (renderer.isWebGLRenderer) if (dataType === 1015) data = new Float32Array(imageWidth * imageWidth * 4);
		else if (dataType === 1016) data = new Uint16Array(imageWidth * imageWidth * 4);
		else data = new Uint8Array(imageWidth * imageWidth * 4);
		for (let faceIndex = 0; faceIndex < 6; faceIndex++) {
			if (renderer.isWebGLRenderer) await renderer.readRenderTargetPixelsAsync(cubeRenderTarget, 0, 0, imageWidth, imageWidth, data, faceIndex);
			else data = await renderer.readRenderTargetPixelsAsync(cubeRenderTarget, 0, 0, imageWidth, imageWidth, 0, faceIndex);
			const pixelSize = 2 / imageWidth;
			for (let i = 0, il = data.length; i < il; i += 4) {
				let r, g, b;
				if (dataType === 1015) {
					r = data[i];
					g = data[i + 1];
					b = data[i + 2];
				} else if (dataType === 1016) {
					r = DataUtils.fromHalfFloat(data[i]);
					g = DataUtils.fromHalfFloat(data[i + 1]);
					b = DataUtils.fromHalfFloat(data[i + 2]);
				} else {
					r = data[i] / 255;
					g = data[i + 1] / 255;
					b = data[i + 2] / 255;
				}
				color.setRGB(r, g, b);
				convertColorToLinear(color, cubeRenderTarget.texture.colorSpace);
				const pixelIndex = i / 4;
				const col = (1 - (pixelIndex % imageWidth + .5) * pixelSize) * flip;
				const row = 1 - (Math.floor(pixelIndex / imageWidth) + .5) * pixelSize;
				switch (faceIndex) {
					case 0:
						coord.set(-1 * flip, row, col * flip);
						break;
					case 1:
						coord.set(1 * flip, row, -col * flip);
						break;
					case 2:
						coord.set(col, 1, -row);
						break;
					case 3:
						coord.set(col, -1, row);
						break;
					case 4:
						coord.set(col, row, 1);
						break;
					case 5:
						coord.set(-col, row, -1);
						break;
				}
				const lengthSq = coord.lengthSq();
				const weight = 4 / (Math.sqrt(lengthSq) * lengthSq);
				totalWeight += weight;
				dir.copy(coord).normalize();
				SphericalHarmonics3.getBasisAt(dir, shBasis);
				for (let j = 0; j < 9; j++) {
					shCoefficients[j].x += shBasis[j] * color.r * weight;
					shCoefficients[j].y += shBasis[j] * color.g * weight;
					shCoefficients[j].z += shBasis[j] * color.b * weight;
				}
			}
		}
		const norm = 4 * Math.PI / totalWeight;
		for (let j = 0; j < 9; j++) {
			shCoefficients[j].x *= norm;
			shCoefficients[j].y *= norm;
			shCoefficients[j].z *= norm;
		}
		return new LightProbe(sh);
	}
};
function convertColorToLinear(color, colorSpace) {
	switch (colorSpace) {
		case SRGBColorSpace:
			color.convertSRGBToLinear();
			break;
		case LinearSRGBColorSpace:
		case "": break;
		default:
			console.warn("WARNING: LightProbeGenerator convertColorToLinear() encountered an unsupported color space.");
			break;
	}
	return color;
}
//#endregion
//#region ../../node_modules/.pnpm/three@0.184.0/node_modules/three/examples/jsm/loaders/HDRLoader.js
/**
* A loader for the RGBE HDR texture format.
*
* ```js
* const loader = new HDRLoader();
* const envMap = await loader.loadAsync( 'textures/equirectangular/blouberg_sunrise_2_1k.hdr' );
* envMap.mapping = THREE.EquirectangularReflectionMapping;
*
* scene.environment = envMap;
* ```
*
* @augments DataTextureLoader
* @three_import import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
*/
var HDRLoader = class extends DataTextureLoader {
	/**
	* Constructs a new RGBE/HDR loader.
	*
	* @param {LoadingManager} [manager] - The loading manager.
	*/
	constructor(manager) {
		super(manager);
		/**
		* The texture type.
		*
		* @type {(HalfFloatType|FloatType)}
		* @default HalfFloatType
		*/
		this.type = HalfFloatType;
	}
	/**
	* Parses the given RGBE texture data.
	*
	* @param {ArrayBuffer} buffer - The raw texture data.
	* @return {DataTextureLoader~TexData} An object representing the parsed texture data.
	*/
	parse(buffer) {
		const rgbe_read_error = 1, rgbe_write_error = 2, rgbe_format_error = 3, rgbe_memory_error = 4, rgbe_error = function(rgbe_error_code, msg) {
			switch (rgbe_error_code) {
				case rgbe_read_error: throw new Error("THREE.HDRLoader: Read Error: " + (msg || ""));
				case rgbe_write_error: throw new Error("THREE.HDRLoader: Write Error: " + (msg || ""));
				case rgbe_format_error: throw new Error("THREE.HDRLoader: Bad File Format: " + (msg || ""));
				default:
				case rgbe_memory_error: throw new Error("THREE.HDRLoader: Memory Error: " + (msg || ""));
			}
		}, RGBE_VALID_PROGRAMTYPE = 1, RGBE_VALID_FORMAT = 2, RGBE_VALID_DIMENSIONS = 4, NEWLINE = "\n", fgets = function(buffer, lineLimit, consume) {
			const chunkSize = 128;
			lineLimit = !lineLimit ? 1024 : lineLimit;
			let p = buffer.pos, i = -1, len = 0, s = "", chunk = String.fromCharCode.apply(null, new Uint16Array(buffer.subarray(p, p + chunkSize)));
			while (0 > (i = chunk.indexOf(NEWLINE)) && len < lineLimit && p < buffer.byteLength) {
				s += chunk;
				len += chunk.length;
				p += chunkSize;
				chunk = String.fromCharCode.apply(null, new Uint16Array(buffer.subarray(p, p + chunkSize)));
			}
			if (-1 < i) {
				if (false !== consume) buffer.pos += len + i + 1;
				return s + chunk.slice(0, i);
			}
			return false;
		}, RGBE_ReadHeader = function(buffer) {
			const magic_token_re = /^#\?(\S+)/, gamma_re = /^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/, exposure_re = /^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/, format_re = /^\s*FORMAT=(\S+)\s*$/, dimensions_re = /^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/, header = {
				valid: 0,
				string: "",
				comments: "",
				programtype: "RGBE",
				format: "",
				gamma: 1,
				exposure: 1,
				width: 0,
				height: 0
			};
			let line, match;
			if (buffer.pos >= buffer.byteLength || !(line = fgets(buffer))) rgbe_error(rgbe_read_error, "no header found");
			if (!(match = line.match(magic_token_re))) rgbe_error(rgbe_format_error, "bad initial token");
			header.valid |= RGBE_VALID_PROGRAMTYPE;
			header.programtype = match[1];
			header.string += line + "\n";
			while (true) {
				line = fgets(buffer);
				if (false === line) break;
				header.string += line + "\n";
				if ("#" === line.charAt(0)) {
					header.comments += line + "\n";
					continue;
				}
				if (match = line.match(gamma_re)) header.gamma = parseFloat(match[1]);
				if (match = line.match(exposure_re)) header.exposure = parseFloat(match[1]);
				if (match = line.match(format_re)) {
					header.valid |= RGBE_VALID_FORMAT;
					header.format = match[1];
				}
				if (match = line.match(dimensions_re)) {
					header.valid |= RGBE_VALID_DIMENSIONS;
					header.height = parseInt(match[1], 10);
					header.width = parseInt(match[2], 10);
				}
				if (header.valid & RGBE_VALID_FORMAT && header.valid & RGBE_VALID_DIMENSIONS) break;
			}
			if (!(header.valid & RGBE_VALID_FORMAT)) rgbe_error(rgbe_format_error, "missing format specifier");
			if (!(header.valid & RGBE_VALID_DIMENSIONS)) rgbe_error(rgbe_format_error, "missing image size specifier");
			return header;
		}, RGBE_ReadPixels_RLE = function(buffer, w, h) {
			const scanline_width = w;
			if (scanline_width < 8 || scanline_width > 32767 || 2 !== buffer[0] || 2 !== buffer[1] || buffer[2] & 128) return new Uint8Array(buffer);
			if (scanline_width !== (buffer[2] << 8 | buffer[3])) rgbe_error(rgbe_format_error, "wrong scanline width");
			const data_rgba = new Uint8Array(4 * w * h);
			if (!data_rgba.length) rgbe_error(rgbe_memory_error, "unable to allocate buffer space");
			let offset = 0, pos = 0;
			const ptr_end = 4 * scanline_width;
			const rgbeStart = new Uint8Array(4);
			const scanline_buffer = new Uint8Array(ptr_end);
			let num_scanlines = h;
			while (num_scanlines > 0 && pos < buffer.byteLength) {
				if (pos + 4 > buffer.byteLength) rgbe_error(rgbe_read_error);
				rgbeStart[0] = buffer[pos++];
				rgbeStart[1] = buffer[pos++];
				rgbeStart[2] = buffer[pos++];
				rgbeStart[3] = buffer[pos++];
				if (2 != rgbeStart[0] || 2 != rgbeStart[1] || (rgbeStart[2] << 8 | rgbeStart[3]) != scanline_width) rgbe_error(rgbe_format_error, "bad rgbe scanline format");
				let ptr = 0, count;
				while (ptr < ptr_end && pos < buffer.byteLength) {
					count = buffer[pos++];
					const isEncodedRun = count > 128;
					if (isEncodedRun) count -= 128;
					if (0 === count || ptr + count > ptr_end) rgbe_error(rgbe_format_error, "bad scanline data");
					if (isEncodedRun) {
						const byteValue = buffer[pos++];
						for (let i = 0; i < count; i++) scanline_buffer[ptr++] = byteValue;
					} else {
						scanline_buffer.set(buffer.subarray(pos, pos + count), ptr);
						ptr += count;
						pos += count;
					}
				}
				const l = scanline_width;
				for (let i = 0; i < l; i++) {
					let off = 0;
					data_rgba[offset] = scanline_buffer[i + off];
					off += scanline_width;
					data_rgba[offset + 1] = scanline_buffer[i + off];
					off += scanline_width;
					data_rgba[offset + 2] = scanline_buffer[i + off];
					off += scanline_width;
					data_rgba[offset + 3] = scanline_buffer[i + off];
					offset += 4;
				}
				num_scanlines--;
			}
			return data_rgba;
		};
		const RGBEByteToRGBFloat = function(sourceArray, sourceOffset, destArray, destOffset) {
			const e = sourceArray[sourceOffset + 3];
			const scale = Math.pow(2, e - 128) / 255;
			destArray[destOffset + 0] = sourceArray[sourceOffset + 0] * scale;
			destArray[destOffset + 1] = sourceArray[sourceOffset + 1] * scale;
			destArray[destOffset + 2] = sourceArray[sourceOffset + 2] * scale;
			destArray[destOffset + 3] = 1;
		};
		const RGBEByteToRGBHalf = function(sourceArray, sourceOffset, destArray, destOffset) {
			const e = sourceArray[sourceOffset + 3];
			const scale = Math.pow(2, e - 128) / 255;
			destArray[destOffset + 0] = DataUtils.toHalfFloat(Math.min(sourceArray[sourceOffset + 0] * scale, 65504));
			destArray[destOffset + 1] = DataUtils.toHalfFloat(Math.min(sourceArray[sourceOffset + 1] * scale, 65504));
			destArray[destOffset + 2] = DataUtils.toHalfFloat(Math.min(sourceArray[sourceOffset + 2] * scale, 65504));
			destArray[destOffset + 3] = DataUtils.toHalfFloat(1);
		};
		const byteArray = new Uint8Array(buffer);
		byteArray.pos = 0;
		const rgbe_header_info = RGBE_ReadHeader(byteArray);
		const w = rgbe_header_info.width, h = rgbe_header_info.height, image_rgba_data = RGBE_ReadPixels_RLE(byteArray.subarray(byteArray.pos), w, h);
		let data, type;
		let numElements;
		switch (this.type) {
			case FloatType:
				numElements = image_rgba_data.length / 4;
				const floatArray = new Float32Array(numElements * 4);
				for (let j = 0; j < numElements; j++) RGBEByteToRGBFloat(image_rgba_data, j * 4, floatArray, j * 4);
				data = floatArray;
				type = FloatType;
				break;
			case HalfFloatType:
				numElements = image_rgba_data.length / 4;
				const halfArray = new Uint16Array(numElements * 4);
				for (let j = 0; j < numElements; j++) RGBEByteToRGBHalf(image_rgba_data, j * 4, halfArray, j * 4);
				data = halfArray;
				type = HalfFloatType;
				break;
			default: throw new Error("THREE.HDRLoader: Unsupported type: " + this.type);
		}
		return {
			width: w,
			height: h,
			data,
			header: rgbe_header_info.string,
			gamma: rgbe_header_info.gamma,
			exposure: rgbe_header_info.exposure,
			type
		};
	}
	/**
	* Sets the texture type.
	*
	* @param {(HalfFloatType|FloatType)} value - The texture type to set.
	* @return {HDRLoader} A reference to this loader.
	*/
	setDataType(value) {
		this.type = value;
		return this;
	}
	load(url, onLoad, onProgress, onError) {
		function onLoadCallback(texture, texData) {
			switch (texture.type) {
				case FloatType:
				case HalfFloatType:
					texture.colorSpace = LinearSRGBColorSpace;
					texture.minFilter = LinearFilter;
					texture.magFilter = LinearFilter;
					texture.generateMipmaps = false;
					texture.flipY = true;
					break;
			}
			if (onLoad) onLoad(texture, texData);
		}
		return super.load(url, onLoadCallback, onProgress, onError);
	}
};
//#endregion
//#region ../../node_modules/.pnpm/three@0.184.0/node_modules/three/examples/jsm/loaders/RGBELoader.js
var RGBELoader = class extends HDRLoader {
	constructor(manager) {
		console.warn("RGBELoader has been deprecated. Please use HDRLoader instead.");
		super(manager);
	}
};
//#endregion
//#region ../../packages/stage-ui-three/src/components/Environment/SkyBox.vue
var SkyBox_default = /* @__PURE__ */ defineComponent({
	__name: "SkyBox",
	props: {
		skyBoxSrc: { default: sky_linekotsi_23_HDRI_default },
		asBackground: {
			type: Boolean,
			default: true
		},
		backgroundBlurriness: { default: 0 },
		backgroundIntensity: { default: 1 }
	},
	emits: ["skyBoxReady"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const environment = ref();
		let _pmrem = null;
		let _envRT = null;
		const { scene, renderer } = useTres();
		function clearEnvironment() {
			const scn = scene.value;
			if (!scn) return;
			scn.environment = null;
			scn.background = null;
			_envRT?.dispose?.();
			_pmrem?.dispose?.();
			_envRT = null;
			_pmrem = null;
		}
		async function loadEnvironment(skyBoxSrc) {
			await until(() => !!renderer && !!renderer.domElement).toBeTruthy();
			clearEnvironment();
			renderer.outputColorSpace = SRGBColorSpace;
			renderer.toneMapping = 4;
			try {
				const hdrTex = await new RGBELoader().loadAsync(skyBoxSrc);
				hdrTex.mapping = 303;
				hdrTex.generateMipmaps = true;
				hdrTex.minFilter = LinearMipmapLinearFilter;
				hdrTex.magFilter = LinearFilter;
				hdrTex.colorSpace = LinearSRGBColorSpace;
				_pmrem = new PMREMGenerator(renderer);
				const rt = _pmrem.fromEquirectangular(hdrTex);
				_envRT = rt;
				const cubeRT = new WebGLCubeRenderTarget(256);
				cubeRT.fromEquirectangularTexture(renderer, hdrTex);
				const probe = await LightProbeGenerator.fromCubeRenderTarget(renderer, cubeRT);
				environment.value = hdrTex;
				const scn = scene.value;
				scn.environment = rt.texture;
				if (props.asBackground) scn.background = rt.texture;
				scn.backgroundBlurriness = props.backgroundBlurriness;
				scn.backgroundIntensity = props.backgroundIntensity;
				emit("skyBoxReady", { irrSH: probe.sh });
			} catch (error) {
				console.warn("Failed to load HDRI environment:", error);
			}
		}
		onMounted(async () => {
			await loadEnvironment(props.skyBoxSrc);
			watch(() => [props.skyBoxSrc], ([skyBoxSrc]) => {
				loadEnvironment(skyBoxSrc);
			}, { deep: false });
		});
		__expose({ reload: async (skyBoxSrc) => await loadEnvironment(skyBoxSrc) });
		onUnmounted(async () => {
			await clearEnvironment();
		});
		return (_ctx, _cache) => {
			return renderSlot(_ctx.$slots, "default");
		};
	}
});
//#endregion
//#region ../../packages/stage-ui-three/src/composables/shader/ibl.ts
var VS_DECL = `
#ifndef AIRI_DIFFUSE_VS_DECL
#define AIRI_DIFFUSE_VS_DECL
varying vec3 vWorldNormal;
#endif
`;
var VS_APPLY = `
#ifndef AIRI_DIFFUSE_VS_APPLY
#define AIRI_DIFFUSE_VS_APPLY
vWorldNormal = normalize( mat3( modelMatrix ) * objectNormal );
#endif
`;
var FS_COMMON = `
#ifndef AIRI_DIFFUSE_COMMON
#define AIRI_DIFFUSE_COMMON
uniform int   uNprEnvMode;    // 0=off, 2=skybox
uniform float uEnvIntensity;
uniform vec3  uSHCoeffs[9];
varying vec3  vWorldNormal;

// 3rd-order SH constants
const float C0=0.2820947918;
const float C1=0.4886025119;
const float C2=1.0925484306;
const float C3=0.3153915653;
const float C4=0.5462742153;

vec3 AIRI_evalIrradianceSH(vec3 n){
  n = normalize(n);
  vec3 r = uSHCoeffs[0]*C0;
  r += uSHCoeffs[1]*(-C1*n.y);
  r += uSHCoeffs[2]*( C1*n.z);
  r += uSHCoeffs[3]*(-C1*n.x);
  r += uSHCoeffs[4]*( C2*n.x*n.y);
  r += uSHCoeffs[5]*(-C2*n.y*n.z);
  r += uSHCoeffs[6]*( C3*(3.0*n.z*n.z-1.0));
  r += uSHCoeffs[7]*(-C2*n.x*n.z);
  r += uSHCoeffs[8]*( C4*(n.x*n.x-n.y*n.y));
  return r;
}
#endif
`;
var FS_APPLY = `
#ifndef AIRI_DIFFUSE_APPLY
#define AIRI_DIFFUSE_APPLY
if (uNprEnvMode == 2) {
  vec3 I = AIRI_evalIrradianceSH(normalize(vWorldNormal));
  gl_FragColor.rgb += (gl_FragColor.rgb / PI) * I * uEnvIntensity;
}
#endif
`;
function normalizeEnvMode(v) {
	if (v === "skyBox") return "skyBox";
	if (v === "hemisphere") return "hemisphere";
	return "off";
}
function assignSHUniform(u, sh) {
	if (!u?.uSHCoeffs || !u.uSHCoeffs.value || !Array.isArray(u.uSHCoeffs.value)) return;
	if (!sh) return;
	for (let i = 0; i < 9; i++) {
		u.uSHCoeffs.value[i] ||= new Vector3();
		u.uSHCoeffs.value[i].copy(sh.coefficients[i]);
	}
}
function injectDiffuseIBL(mat) {
	const baseKey = mat.customProgramCacheKey?.() ?? "";
	mat.customProgramCacheKey = () => `${baseKey}|airi-diffuse-ibl`;
	const prev = mat.onBeforeCompile;
	mat.onBeforeCompile = (shader, renderer) => {
		prev?.(shader, renderer);
		if (!shader.vertexShader.includes("AIRI_DIFFUSE_VS_DECL")) shader.vertexShader = `${VS_DECL}\n${shader.vertexShader}`;
		if (shader.vertexShader.includes("#include <defaultnormal_vertex>") && !shader.vertexShader.includes("AIRI_DIFFUSE_VS_APPLY")) shader.vertexShader = shader.vertexShader.replace("#include <defaultnormal_vertex>", `#include <defaultnormal_vertex>\n${VS_APPLY}`);
		if (!shader.fragmentShader.includes("AIRI_DIFFUSE_COMMON")) shader.fragmentShader = shader.fragmentShader.replace("#include <common>", `#include <common>\n${FS_COMMON}`);
		if (!shader.fragmentShader.includes("AIRI_DIFFUSE_APPLY")) shader.fragmentShader = shader.fragmentShader.replace("#include <dithering_fragment>", `${FS_APPLY}\n#include <dithering_fragment>`);
		const emptySH = Array.from({ length: 9 }).fill(new Vector3());
		shader.uniforms.uNprEnvMode ||= { value: 0 };
		shader.uniforms.uEnvIntensity ||= { value: 0 };
		shader.uniforms.uSHCoeffs ||= { value: emptySH };
		(mat.userData ||= {}).__airiIbl = shader.uniforms;
	};
	if ("toneMapped" in mat) mat.toneMapped = false;
	mat.needsUpdate = true;
}
function updateNprShaderSetting(root, opts) {
	const shaderMode = opts.mode === "skyBox" ? 2 : 0;
	root.traverse((o) => {
		const raw = o.material;
		(raw ? Array.isArray(raw) ? raw : [raw] : []).forEach((m) => {
			const u = m?.userData?.__airiIbl;
			if (!u) return;
			u.uNprEnvMode.value = shaderMode;
			u.uEnvIntensity.value = opts.intensity;
			assignSHUniform(u, opts.sh ?? null);
		});
	});
}
function createIblProbeController(scene) {
	const probe = new LightProbe();
	probe.name = "AIRI_IBL_Probe";
	scene.add(probe);
	function update(mode, intensity, sh) {
		probe.intensity = mode === "skyBox" ? intensity : 0;
		if (sh) probe.sh.copy(sh);
	}
	function dispose() {
		probe.parent?.remove(probe);
	}
	return {
		update,
		dispose
	};
}
//#endregion
//#region ../../packages/stage-ui-three/src/composables/vrm/outline.ts
var AIRI_OUTLINE_NORMAL_ATTRIBUTE_NAME = "outlineNormal";
var AIRI_OUTLINE_PREPROCESS_USER_DATA_KEY = "__airiOutlinePreprocess";
var AIRI_OUTLINE_SHADER_PATCH_USER_DATA_KEY = "__airiOutlineShaderPatch";
var AIRI_OUTLINE_SHADER_PATCH_CACHE_KEY = `airiOutline:viewspace-v1`;
var AIRI_OUTLINE_VIEW_FLATTENED_Z = -.1;
var AIRI_OUTLINE_VIEW_Z_OFFSET = -.001;
var POSITION_WELD_EPSILON = 1e-4;
var ZERO_VECTOR_EPSILON = 1e-10;
var SHADER_COMMON_ANCHOR = "#include <common>";
var SHADER_BEGINNORMAL_ANCHOR = "#include <beginnormal_vertex>";
var SHADER_OUTLINE_BLOCK_ANCHOR = `  #ifdef OUTLINE
    float worldNormalLength = length( transformedNormal );
    vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;

    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
      outlineOffset *= outlineTex;
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      outlineOffset *= vViewPosition.z / projectionMatrix[ 1 ].y;
    #endif

    gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif`;
var geometryStateRegistry = /* @__PURE__ */ new WeakMap();
var materialStateRegistry = /* @__PURE__ */ new WeakMap();
var vrmOutlineRuntimeRegistry = /* @__PURE__ */ new WeakMap();
function hasPatchedState(object, key, version, registry, extraCheck) {
	const registryState = registry.get(object);
	const userDataState = object.userData?.[key];
	if (registryState?.version === version) return true;
	if (userDataState?.version !== version) return false;
	return extraCheck ? extraCheck() : true;
}
function markPatchedState(object, key, version, registry, extraUserData = {}) {
	registry.set(object, { version });
	(object.userData ||= {})[key] = {
		...extraUserData,
		version
	};
}
function isOutlineGeometryPreprocessed(geometry) {
	return hasPatchedState(geometry, AIRI_OUTLINE_PREPROCESS_USER_DATA_KEY, 1, geometryStateRegistry, () => geometry.getAttribute(AIRI_OUTLINE_NORMAL_ATTRIBUTE_NAME) != null);
}
function markOutlineGeometryPreprocessed(geometry) {
	markPatchedState(geometry, AIRI_OUTLINE_PREPROCESS_USER_DATA_KEY, 1, geometryStateRegistry, { attribute: AIRI_OUTLINE_NORMAL_ATTRIBUTE_NAME });
}
function quantizePositionComponent(value) {
	return Math.round(value / POSITION_WELD_EPSILON);
}
function addFaceNormal(accumulatedNormals, vertexIndex, x, y, z) {
	const base = vertexIndex * 3;
	accumulatedNormals[base] += x;
	accumulatedNormals[base + 1] += y;
	accumulatedNormals[base + 2] += z;
}
function writeNormalizedVector(target, vertexIndex, x, y, z) {
	const lengthSq = x * x + y * y + z * z;
	const base = vertexIndex * 3;
	if (lengthSq <= ZERO_VECTOR_EPSILON) {
		target[base] = 0;
		target[base + 1] = 1;
		target[base + 2] = 0;
		return;
	}
	const inverseLength = 1 / Math.sqrt(lengthSq);
	target[base] = x * inverseLength;
	target[base + 1] = y * inverseLength;
	target[base + 2] = z * inverseLength;
}
function accumulateOriginalNormalFallback(targetNormals, vertexIndices, originalNormalAttribute) {
	let fallbackX = 0;
	let fallbackY = 0;
	let fallbackZ = 0;
	if (originalNormalAttribute?.itemSize && originalNormalAttribute.itemSize >= 3) for (const vertexIndex of vertexIndices) {
		fallbackX += originalNormalAttribute.getX(vertexIndex);
		fallbackY += originalNormalAttribute.getY(vertexIndex);
		fallbackZ += originalNormalAttribute.getZ(vertexIndex);
	}
	for (const vertexIndex of vertexIndices) writeNormalizedVector(targetNormals, vertexIndex, fallbackX, fallbackY, fallbackZ);
}
function buildWeldedVertexGroups(geometry) {
	const weldedVertexGroups = /* @__PURE__ */ new Map();
	const positionAttribute = geometry.getAttribute("position");
	for (let vertexIndex = 0; vertexIndex < positionAttribute.count; vertexIndex++) {
		const key = [
			quantizePositionComponent(positionAttribute.getX(vertexIndex)),
			quantizePositionComponent(positionAttribute.getY(vertexIndex)),
			quantizePositionComponent(positionAttribute.getZ(vertexIndex))
		].join(":");
		const group = weldedVertexGroups.get(key) ?? [];
		group.push(vertexIndex);
		weldedVertexGroups.set(key, group);
	}
	return weldedVertexGroups;
}
function accumulateFaceNormals(geometry) {
	const positionAttribute = geometry.getAttribute("position");
	const indexAttribute = geometry.getIndex();
	const accumulatedNormals = new Float32Array(positionAttribute.count * 3);
	const triangleVertexCount = indexAttribute?.count ?? positionAttribute.count;
	const triangleCount = Math.floor(triangleVertexCount / 3);
	for (let triangleIndex = 0; triangleIndex < triangleCount; triangleIndex++) {
		const baseIndex = triangleIndex * 3;
		const a = indexAttribute ? indexAttribute.getX(baseIndex) : baseIndex;
		const b = indexAttribute ? indexAttribute.getX(baseIndex + 1) : baseIndex + 1;
		const c = indexAttribute ? indexAttribute.getX(baseIndex + 2) : baseIndex + 2;
		const ax = positionAttribute.getX(a);
		const ay = positionAttribute.getY(a);
		const az = positionAttribute.getZ(a);
		const bx = positionAttribute.getX(b);
		const by = positionAttribute.getY(b);
		const bz = positionAttribute.getZ(b);
		const cx = positionAttribute.getX(c);
		const cy = positionAttribute.getY(c);
		const cz = positionAttribute.getZ(c);
		const abx = bx - ax;
		const aby = by - ay;
		const abz = bz - az;
		const acx = cx - ax;
		const acy = cy - ay;
		const acz = cz - az;
		const faceNormalX = aby * acz - abz * acy;
		const faceNormalY = abz * acx - abx * acz;
		const faceNormalZ = abx * acy - aby * acx;
		if (!Number.isFinite(faceNormalX) || !Number.isFinite(faceNormalY) || !Number.isFinite(faceNormalZ)) continue;
		addFaceNormal(accumulatedNormals, a, faceNormalX, faceNormalY, faceNormalZ);
		addFaceNormal(accumulatedNormals, b, faceNormalX, faceNormalY, faceNormalZ);
		addFaceNormal(accumulatedNormals, c, faceNormalX, faceNormalY, faceNormalZ);
	}
	return accumulatedNormals;
}
function ensureOutlineNormalAttribute(geometry) {
	if (isOutlineGeometryPreprocessed(geometry)) return false;
	const positionAttribute = geometry.getAttribute("position");
	if (!positionAttribute || positionAttribute.itemSize < 3) return false;
	const weldedVertexGroups = buildWeldedVertexGroups(geometry);
	const accumulatedFaceNormals = accumulateFaceNormals(geometry);
	const originalNormalAttribute = geometry.getAttribute("normal");
	const outlineNormals = new Float32Array(positionAttribute.count * 3);
	for (const vertexIndices of weldedVertexGroups.values()) {
		let smoothX = 0;
		let smoothY = 0;
		let smoothZ = 0;
		for (const vertexIndex of vertexIndices) {
			const base = vertexIndex * 3;
			smoothX += accumulatedFaceNormals[base];
			smoothY += accumulatedFaceNormals[base + 1];
			smoothZ += accumulatedFaceNormals[base + 2];
		}
		if (smoothX * smoothX + smoothY * smoothY + smoothZ * smoothZ <= ZERO_VECTOR_EPSILON) {
			accumulateOriginalNormalFallback(outlineNormals, vertexIndices, originalNormalAttribute);
			continue;
		}
		for (const vertexIndex of vertexIndices) writeNormalizedVector(outlineNormals, vertexIndex, smoothX, smoothY, smoothZ);
	}
	geometry.setAttribute(AIRI_OUTLINE_NORMAL_ATTRIBUTE_NAME, new Float32BufferAttribute(outlineNormals, 3));
	markOutlineGeometryPreprocessed(geometry);
	return true;
}
function isOutlineMaterialPatched(material) {
	return hasPatchedState(material, AIRI_OUTLINE_SHADER_PATCH_USER_DATA_KEY, 1, materialStateRegistry);
}
function markOutlineMaterialPatched(material) {
	markPatchedState(material, AIRI_OUTLINE_SHADER_PATCH_USER_DATA_KEY, 1, materialStateRegistry, { attribute: AIRI_OUTLINE_NORMAL_ATTRIBUTE_NAME });
}
function injectOutlineNormalAttribute(vertexShader) {
	return vertexShader.replace(SHADER_COMMON_ANCHOR, `${SHADER_COMMON_ANCHOR}
attribute vec3 ${AIRI_OUTLINE_NORMAL_ATTRIBUTE_NAME};`);
}
function replaceOutlineNormalSource(vertexShader) {
	return vertexShader.replace(SHADER_BEGINNORMAL_ANCHOR, `${SHADER_BEGINNORMAL_ANCHOR}
  objectNormal = ${AIRI_OUTLINE_NORMAL_ATTRIBUTE_NAME};`);
}
function replaceOutlineExtrusionBlock(vertexShader) {
	return vertexShader.replace(SHADER_OUTLINE_BLOCK_ANCHOR, `  #ifdef OUTLINE
    float worldNormalLength = length( transformedNormal );
    float outlineWidth = outlineWidthFactor * worldNormalLength;

    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
      outlineWidth *= outlineTex;
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      outlineWidth *= vViewPosition.z / projectionMatrix[ 1 ].y;
    #endif

    vec3 outlineDirectionVS = normalize( normalMatrix * objectNormal );
    outlineDirectionVS.z = ${AIRI_OUTLINE_VIEW_FLATTENED_Z.toFixed(1)};
    outlineDirectionVS = normalize( outlineDirectionVS );

    vec4 outlinePositionVS = mvPosition;
    outlinePositionVS.xyz += outlineDirectionVS * outlineWidth;
    outlinePositionVS.z += ${AIRI_OUTLINE_VIEW_Z_OFFSET.toFixed(3)};

    gl_Position = projectionMatrix * outlinePositionVS;

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif`);
}
function patchOutlineVertexShader(vertexShader) {
	const hasCommonAnchor = vertexShader.includes(SHADER_COMMON_ANCHOR);
	const hasBeginNormalAnchor = vertexShader.includes(SHADER_BEGINNORMAL_ANCHOR);
	const hasOutlineBlockAnchor = vertexShader.includes(SHADER_OUTLINE_BLOCK_ANCHOR);
	if (!hasCommonAnchor || !hasBeginNormalAnchor || !hasOutlineBlockAnchor) return void 0;
	return replaceOutlineExtrusionBlock(replaceOutlineNormalSource(injectOutlineNormalAttribute(vertexShader)));
}
function patchBuiltInOutlineMaterial(material) {
	if (!material.isOutline || isOutlineMaterialPatched(material)) return false;
	const originalCustomProgramCacheKey = material.customProgramCacheKey.bind(material);
	const patchedVertexShader = patchOutlineVertexShader(material.vertexShader);
	if (!patchedVertexShader) {
		console.warn("[AIRI] Failed to patch built-in MToon outline shader: expected shader anchors were not found.", material.name);
		return false;
	}
	material.customProgramCacheKey = () => {
		const baseKey = originalCustomProgramCacheKey();
		return baseKey ? `${baseKey},${AIRI_OUTLINE_SHADER_PATCH_CACHE_KEY}` : AIRI_OUTLINE_SHADER_PATCH_CACHE_KEY;
	};
	material.vertexShader = patchedVertexShader;
	material.needsUpdate = true;
	markOutlineMaterialPatched(material);
	return true;
}
function isMToonMaterial(material) {
	return material.isMToonMaterial === true;
}
function resolveBuiltInOutlineMeshTarget(mesh) {
	const materialOrMaterials = mesh.material;
	const materials = Array.isArray(materialOrMaterials) ? materialOrMaterials : [materialOrMaterials];
	let surfaceMaterialIndex = -1;
	let builtInOutlineMaterialIndex = -1;
	materials.forEach((material, materialIndex) => {
		if (!isMToonMaterial(material)) return;
		if (material.isOutline === true) {
			if (builtInOutlineMaterialIndex === -1) builtInOutlineMaterialIndex = materialIndex;
			return;
		}
		if (surfaceMaterialIndex === -1) surfaceMaterialIndex = materialIndex;
	});
	if (surfaceMaterialIndex === -1 || builtInOutlineMaterialIndex === -1) return void 0;
	return {
		builtInOutlineMaterial: materials[builtInOutlineMaterialIndex],
		builtInOutlineMaterialIndex,
		geometry: mesh.geometry,
		mesh,
		surfaceMaterial: materials[surfaceMaterialIndex],
		surfaceMaterialIndex
	};
}
function getVrmOutlineRuntimeState(vrm) {
	return vrmOutlineRuntimeRegistry.get(vrm);
}
function setVrmOutlineRuntimeState(vrm, state) {
	vrmOutlineRuntimeRegistry.set(vrm, state);
}
function clearVrmOutlineRuntime(vrm) {
	vrmOutlineRuntimeRegistry.delete(vrm);
}
function findVrmOutlineMeshTarget({ material, materialIndex, mesh, vrm }) {
	const runtimeState = getVrmOutlineRuntimeState(vrm);
	if (!runtimeState) return void 0;
	return runtimeState.meshes.find((target) => target.mesh === mesh && target.surfaceMaterial === material && target.surfaceMaterialIndex === materialIndex);
}
function prepareVrmOutlineRuntime(vrm) {
	const meshTargets = [];
	vrm.scene.traverse((object) => {
		if (!(object instanceof Mesh)) return;
		const meshTarget = resolveBuiltInOutlineMeshTarget(object);
		if (!meshTarget) return;
		ensureOutlineNormalAttribute(meshTarget.geometry);
		meshTargets.push(meshTarget);
	});
	setVrmOutlineRuntimeState(vrm, { meshes: meshTargets });
}
function disposeVrmOutlineRuntime(vrm) {
	if (!vrm) return;
	clearVrmOutlineRuntime(vrm);
}
function createVrmOutlineHook() {
	return {
		onDispose({ vrm }) {
			disposeVrmOutlineRuntime(vrm);
		},
		onLoad({ vrm }) {
			prepareVrmOutlineRuntime(vrm);
		},
		onMaterial(context) {
			const { material } = context;
			if (!isMToonMaterial(material) || material.isOutline === true) return;
			const meshTarget = findVrmOutlineMeshTarget(context);
			if (!meshTarget) return;
			if (!meshTarget.geometry.getAttribute("outlineNormal")) {
				console.warn("[AIRI] Failed to patch built-in MToon outline shader: outlineNormal is missing on geometry.", meshTarget.mesh.name);
				return;
			}
			patchBuiltInOutlineMaterial(meshTarget.builtInOutlineMaterial);
		}
	};
}
//#endregion
//#region ../../packages/stage-ui-three/src/composables/vrm/internal-hooks.ts
function resolveInternalVrmHooks() {
	return [createVrmOutlineHook()];
}
//#endregion
//#region ../../packages/stage-ui-three/src/components/Model/vrm-instance-cache.ts
var managedVrmCacheState = { detachedByScope: {} };
function emitCacheTrace(action, scopeKey, result, modelSrc) {
	if (!isStageThreeRuntimeTraceEnabled()) return;
	getStageThreeRuntimeTraceContext().emit(stageThreeTraceVrmCacheEvent, {
		action,
		modelSrc,
		result,
		scopeKey,
		ts: performance.now()
	});
}
function takeManagedVrmInstance(scopeKey, modelSrc) {
	const cached = managedVrmCacheState.detachedByScope[scopeKey];
	if (!cached || cached.modelSrc !== modelSrc) {
		emitCacheTrace("take", scopeKey, "miss", modelSrc);
		return;
	}
	delete managedVrmCacheState.detachedByScope[scopeKey];
	emitCacheTrace("take", scopeKey, "hit", modelSrc);
	return cached;
}
function stashManagedVrmInstance(instance) {
	const { scopeKey } = instance;
	const previous = managedVrmCacheState.detachedByScope[scopeKey];
	managedVrmCacheState.detachedByScope[scopeKey] = instance;
	if (previous === instance) return;
	if (previous) {
		emitCacheTrace("stash", scopeKey, "evicted", instance.modelSrc);
		return previous;
	}
	emitCacheTrace("stash", scopeKey, "stored", instance.modelSrc);
}
function clearManagedVrmInstance(scopeKey) {
	const cached = managedVrmCacheState.detachedByScope[scopeKey];
	delete managedVrmCacheState.detachedByScope[scopeKey];
	if (cached) {
		emitCacheTrace("clear", scopeKey, "hit", cached.modelSrc);
		return cached;
	}
	emitCacheTrace("clear", scopeKey, "empty");
}
//#endregion
//#region ../../packages/stage-ui-three/src/components/Model/VRMModel.vue
var VRMModel_default = /* @__PURE__ */ defineComponent({
	__name: "VRMModel",
	props: {
		currentAudioSource: {},
		lastCommittedModelSrc: {},
		modelSrc: {},
		idleAnimation: {},
		paused: {
			type: Boolean,
			default: false
		},
		envSelect: {},
		skyBoxIntensity: {},
		nprIrrSH: {},
		modelOffset: {},
		modelRotationY: {},
		lookAtTarget: {},
		trackingMode: {},
		eyeHeight: {},
		cameraPosition: {},
		camera: {}
	},
	emits: [
		"loadingProgress",
		"loadStart",
		"sceneBootstrap",
		"lookAtTarget",
		"error",
		"loaded"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const { currentAudioSource, lastCommittedModelSrc, modelSrc, idleAnimation, paused, envSelect, skyBoxIntensity, nprIrrSH, modelOffset, modelRotationY, lookAtTarget, trackingMode, eyeHeight, cameraPosition, camera } = toRefs(props);
		const { renderer, scene } = useTresContext();
		const vrm = shallowRef();
		const vrmGroup = shallowRef();
		const modelLoaded = ref(false);
		let loadSequence = 0;
		const { x: mouseX, y: mouseY } = useMouse();
		const raycaster = new Raycaster();
		const mouse = new Vector2();
		const mouseTarget = shallowRef();
		let stopMouseWatch;
		let stopCameraWatch;
		const vrmAnimationMixer = ref();
		const { onBeforeRender, stop, start } = useLoop();
		const vrmHooks = resolveInternalVrmHooks();
		const vrmFrameRuntimeHook = shallowRef();
		let disposeBeforeRenderLoop;
		const blink = useBlink();
		const idleEyeSaccades = useIdleEyeSaccades();
		const vrmEmote = ref();
		const vrmLipSync = useVRMLipSync(currentAudioSource);
		const nprProgramVersion = ref(0);
		let airiIblProbe = null;
		const stageThreeRuntimeTraceContext = getStageThreeRuntimeTraceContext();
		function measureFrameStep(enabled, fn) {
			if (!enabled) {
				fn();
				return 0;
			}
			const startedAt = performance.now();
			fn();
			return performance.now() - startedAt;
		}
		function getRendererInstance() {
			return renderer?.instance;
		}
		function toErrorMessage(error) {
			if (error instanceof Error) return error.message;
			if (typeof error === "string") return error;
			try {
				return JSON.stringify(error);
			} catch {
				return String(error);
			}
		}
		function emitVrmLoadError(reason, startedAt, error) {
			if (!isStageThreeRuntimeTraceEnabled()) return;
			stageThreeRuntimeTraceContext.emit(stageThreeTraceVrmLoadErrorEvent, {
				durationMs: performance.now() - startedAt,
				errorMessage: toErrorMessage(error),
				modelSrc: modelSrc.value,
				reason,
				rendererMemory: createThreeRendererMemorySnapshot(getRendererInstance()),
				sceneSummary: createVrmSceneSummarySnapshot({
					mixer: vrmAnimationMixer.value,
					vrm: vrm.value
				}),
				ts: performance.now()
			});
		}
		function invalidatePendingLoads() {
			loadSequence += 1;
			return loadSequence;
		}
		function isLoadRequestCurrent(requestId) {
			return loadSequence === requestId;
		}
		function disposeDetachedVrm(detachedVrm, detachedGroup) {
			detachedGroup?.removeFromParent();
			if (detachedVrm) VRMUtils.deepDispose(detachedVrm.scene);
		}
		function detachVrmGroup(detachedGroup) {
			detachedGroup?.removeFromParent();
		}
		function createManagedVrmInstance(instance) {
			return {
				modelSrc: modelSrc.value,
				scopeKey: getManagedVrmScopeKey(),
				...instance
			};
		}
		function getManagedVrmScopeKey() {
			return typeof window !== "undefined" ? window.location.href : "unknown";
		}
		function getActiveManagedVrmInstance() {
			if (!modelSrc.value || !vrm.value || !vrmGroup.value || !vrmAnimationMixer.value || !vrmEmote.value) return void 0;
			return createManagedVrmInstance({
				emote: vrmEmote.value,
				group: vrmGroup.value,
				mixer: vrmAnimationMixer.value,
				vrm: vrm.value
			});
		}
		function clearActiveManagedVrmRefs() {
			vrmAnimationMixer.value = void 0;
			vrmEmote.value = void 0;
			vrm.value = void 0;
			vrmGroup.value = void 0;
		}
		function applyManagedVrmInstance(instance) {
			vrm.value = instance.vrm;
			vrmGroup.value = instance.group;
			vrmAnimationMixer.value = instance.mixer;
			vrmEmote.value = instance.emote;
		}
		function destroyManagedVrmInstance(instance) {
			if (!instance) return;
			instance.emote.dispose();
			instance.mixer.stopAllAction();
			disposeDetachedVrm(instance.vrm, instance.group);
		}
		function isManagedVrmInstanceReusable(instance) {
			try {
				instance.group.updateMatrixWorld(true);
				instance.vrm.scene.updateMatrixWorld(true);
				instance.vrm.humanoid.update();
				return true;
			} catch {
				return false;
			}
		}
		function shouldDestroyVrmResources(reason) {
			return reason === "model-switch";
		}
		function shouldStashVrmResources(reason) {
			return reason === "component-unmount";
		}
		function updateManagedVrmMaterials(activeVrm, delta) {
			activeVrm?.materials?.forEach((material) => {
				material.update?.(delta);
			});
		}
		function runVrmLoadHooks(context) {
			for (const hook of vrmHooks) hook.onLoad?.(context);
		}
		function runVrmMaterialHooks(context) {
			for (const hook of vrmHooks) hook.onMaterial?.(context);
		}
		function runVrmFrameHooks(context) {
			for (const hook of vrmHooks) try {
				hook.onFrame?.(context);
			} catch (error) {
				console.error(error);
				emit("error", error);
			}
		}
		function runVrmFrameRuntimeHook(vrm, delta) {
			try {
				vrmFrameRuntimeHook.value?.(vrm, delta);
			} catch (error) {
				console.error(error);
				emit("error", error);
			}
		}
		function runVrmDisposeHooks(context) {
			for (const hook of vrmHooks) try {
				hook.onDispose?.(context);
			} catch (error) {
				console.error(error);
				emit("error", error);
			}
		}
		function runVrmDisposeHooksForInstance(instance, reason) {
			if (!instance) return;
			runVrmDisposeHooks({
				camera: camera.value,
				reason,
				vrm: instance.vrm,
				vrmGroup: instance.group
			});
		}
		function destroyManagedVrmInstanceWithHooks(instance, reason) {
			if (!instance) return;
			runVrmDisposeHooksForInstance(instance, reason);
			destroyManagedVrmInstance(instance);
		}
		function bindManagedVrmInstanceRenderLoop() {
			disposeBeforeRenderLoop?.();
			disposeBeforeRenderLoop = onBeforeRender(({ delta }) => {
				const traceStart = isStageThreeRuntimeTraceEnabled() ? performance.now() : 0;
				const tracingEnabled = traceStart > 0;
				const animationMixerMs = measureFrameStep(tracingEnabled, () => {
					vrmAnimationMixer.value?.update(delta);
				});
				const activeVrm = vrm.value;
				const activeVrmGroup = vrmGroup.value;
				updateManagedVrmMaterials(activeVrm, delta);
				const vrmFrameHookMs = measureFrameStep(tracingEnabled, () => {
					if (activeVrm && activeVrmGroup) runVrmFrameHooks({
						camera: camera.value,
						delta,
						vrm: activeVrm,
						vrmGroup: activeVrmGroup
					});
				});
				const vrmRuntimeHookMs = measureFrameStep(tracingEnabled, () => {
					if (activeVrm) runVrmFrameRuntimeHook(activeVrm, delta);
				});
				const humanoidMs = measureFrameStep(tracingEnabled, () => {
					activeVrm?.humanoid.update();
				});
				const lookAtMs = measureFrameStep(tracingEnabled, () => {
					activeVrm?.lookAt?.update?.(delta);
				});
				const blinkAndSaccadeMs = measureFrameStep(tracingEnabled, () => {
					blink.update(activeVrm, delta);
					idleEyeSaccades.update(activeVrm, lookAtTarget, delta);
				});
				const emoteMs = measureFrameStep(tracingEnabled, () => {
					vrmEmote.value?.update(delta);
				});
				const lipSyncMs = measureFrameStep(tracingEnabled, () => {
					vrmLipSync.update(activeVrm, delta);
				});
				const expressionMs = measureFrameStep(tracingEnabled, () => {
					activeVrm?.expressionManager?.update();
				});
				const nodeConstraintMs = measureFrameStep(tracingEnabled, () => {
					activeVrm?.nodeConstraintManager?.update();
				});
				const springBoneMs = measureFrameStep(tracingEnabled, () => {
					activeVrm?.springBoneManager?.update(delta);
				});
				if (traceStart > 0) stageThreeRuntimeTraceContext.emit(stageThreeTraceVrmUpdateFrameEvent, {
					animationMixerMs,
					blinkAndSaccadeMs,
					deltaMs: delta * 1e3,
					durationMs: performance.now() - traceStart,
					emoteMs,
					expressionMs,
					humanoidMs,
					lipSyncMs,
					lookAtMs,
					nodeConstraintMs,
					springBoneMs,
					ts: traceStart,
					vrmFrameHookMs,
					vrmRuntimeHookMs
				});
			}).off;
		}
		function commitManagedVrmInstance(instance) {
			scene.value?.add(instance.group);
			applyManagedVrmInstance(instance);
			bindManagedVrmInstanceRenderLoop();
			emit("loaded", modelSrc.value);
			modelLoaded.value = true;
		}
		function componentCleanUp(reason, options = {}) {
			const { invalidate = true } = options;
			if (invalidate) invalidatePendingLoads();
			const startedAt = performance.now();
			const activeInstance = getActiveManagedVrmInstance();
			const shouldDestroyResources = shouldDestroyVrmResources(reason);
			const clearedInstance = shouldDestroyResources ? clearManagedVrmInstance(getManagedVrmScopeKey()) : void 0;
			const rendererInstance = getRendererInstance();
			const hasCleanupWork = !!disposeBeforeRenderLoop || !!activeInstance || !!airiIblProbe;
			if (hasCleanupWork && isStageThreeRuntimeTraceEnabled()) stageThreeRuntimeTraceContext.emit(stageThreeTraceVrmDisposeStartEvent, {
				modelSrc: modelSrc.value,
				reason,
				rendererMemory: createThreeRendererMemorySnapshot(rendererInstance),
				sceneSummary: createVrmSceneSummarySnapshot({
					mixer: activeInstance?.mixer,
					vrm: activeInstance?.vrm
				}),
				ts: startedAt
			});
			disposeBeforeRenderLoop?.();
			disposeBeforeRenderLoop = void 0;
			if (activeInstance) detachVrmGroup(activeInstance.group);
			if (shouldDestroyResources) {
				destroyManagedVrmInstanceWithHooks(activeInstance, reason);
				destroyManagedVrmInstanceWithHooks(clearedInstance, reason);
			} else if (shouldStashVrmResources(reason)) destroyManagedVrmInstanceWithHooks(activeInstance ? stashManagedVrmInstance(activeInstance) : void 0, reason);
			else destroyManagedVrmInstanceWithHooks(activeInstance, reason);
			airiIblProbe?.dispose();
			airiIblProbe = null;
			clearActiveManagedVrmRefs();
			modelLoaded.value = false;
			if (hasCleanupWork && isStageThreeRuntimeTraceEnabled()) stageThreeRuntimeTraceContext.emit(stageThreeTraceVrmDisposeEndEvent, {
				durationMs: performance.now() - startedAt,
				modelSrc: modelSrc.value,
				reason,
				rendererMemory: createThreeRendererMemorySnapshot(rendererInstance),
				sceneSummary: createVrmSceneSummarySnapshot(),
				ts: performance.now()
			});
		}
		function lookAtMouse(mouseX, mouseY, camera) {
			mouse.x = mouseX / window.innerWidth * 2 - 1;
			mouse.y = -(mouseY / window.innerHeight) * 2 + 1;
			raycaster.setFromCamera(mouse, camera.value);
			const cameraDirection = new Vector3();
			camera.value.getWorldDirection(cameraDirection);
			const plane = new Plane();
			plane.setFromNormalAndCoplanarPoint(cameraDirection, camera.value.position.clone().add(cameraDirection.multiplyScalar(1)));
			const intersection = new Vector3();
			raycaster.ray.intersectPlane(plane, intersection);
			return {
				x: intersection.x,
				y: intersection.y,
				z: intersection.z
			};
		}
		function defaultTookAt(eyeHeight) {
			return {
				x: 0,
				y: eyeHeight,
				z: -100
			};
		}
		function computeBoundingBox(vrmScene) {
			const box = new Box3();
			const childBox = new Box3();
			vrmScene.updateMatrixWorld(true);
			vrmScene.traverse((obj) => {
				if (!obj.visible) return;
				const mesh = obj;
				if (!mesh.isMesh || !mesh.geometry) return;
				if (mesh.name.startsWith("VRMC_springBone_collider")) return;
				if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
				childBox.copy(mesh.geometry.boundingBox);
				childBox.applyMatrix4(mesh.matrixWorld);
				box.union(childBox);
			});
			return box;
		}
		function getEyePosition(activeVrm) {
			const eye = activeVrm.humanoid?.getNormalizedBoneNode("head");
			if (!eye) return null;
			const eyePos = new Vector3();
			eye.getWorldPosition(eyePos);
			return eyePos.y;
		}
		function buildSceneBootstrap(activeVrm, cacheHit) {
			const bootstrapRoot = activeVrm.scene.parent ?? activeVrm.scene;
			const box = computeBoundingBox(bootstrapRoot);
			const modelSize = new Vector3();
			const modelCenter = new Vector3();
			box.getSize(modelSize);
			box.getCenter(modelCenter);
			modelCenter.y += modelSize.y / 5;
			const radians = (camera.value?.fov ?? 40) / 2 * Math.PI / 180;
			const initialCameraOffset = new Vector3(modelSize.x / 16, modelSize.y / 8, -(modelSize.y / 3) / Math.tan(radians));
			const eyePositionY = getEyePosition(activeVrm) ?? modelCenter.y;
			const cameraPosition = modelCenter.clone().add(initialCameraOffset);
			return {
				cacheHit,
				cameraDistance: cameraPosition.distanceTo(modelCenter),
				cameraPosition: {
					x: cameraPosition.x,
					y: cameraPosition.y,
					z: cameraPosition.z
				},
				eyeHeight: eyePositionY,
				lookAtTarget: defaultTookAt(eyePositionY),
				modelOffset: {
					x: bootstrapRoot.position.x,
					y: bootstrapRoot.position.y,
					z: bootstrapRoot.position.z
				},
				modelOrigin: {
					x: modelCenter.x,
					y: modelCenter.y,
					z: modelCenter.z
				},
				modelSize: {
					x: modelSize.x,
					y: modelSize.y,
					z: modelSize.z
				}
			};
		}
		function resolveVrmLoadReason() {
			if (!lastCommittedModelSrc.value) return "initial-load";
			if (lastCommittedModelSrc.value !== modelSrc.value) return "model-switch";
			return "model-reload";
		}
		async function loadModel() {
			const requestId = invalidatePendingLoads();
			const currentLoadReason = resolveVrmLoadReason();
			const loadStartedAt = performance.now();
			let nextVrm;
			let nextVrmGroup;
			let nextVrmAnimationMixer;
			let nextVrmEmote;
			let didCommitLoad = false;
			try {
				if (!scene.value) {
					await until(() => scene.value).toBeTruthy();
					if (!isLoadRequestCurrent(requestId)) return;
				}
				if (!modelSrc.value) {
					console.warn("NO model src, cannot load VRM model.");
					return;
				}
				emit("loadStart", currentLoadReason);
				if (isStageThreeRuntimeTraceEnabled()) stageThreeRuntimeTraceContext.emit(stageThreeTraceVrmLoadStartEvent, {
					modelSrc: modelSrc.value,
					reason: currentLoadReason,
					rendererMemory: createThreeRendererMemorySnapshot(getRendererInstance()),
					sceneSummary: createVrmSceneSummarySnapshot(),
					ts: loadStartedAt
				});
				modelLoaded.value = false;
				const reusableInstance = takeManagedVrmInstance(getManagedVrmScopeKey(), modelSrc.value);
				if (reusableInstance) if (!isManagedVrmInstanceReusable(reusableInstance)) destroyManagedVrmInstanceWithHooks(reusableInstance, currentLoadReason);
				else {
					if (!isLoadRequestCurrent(requestId)) {
						destroyManagedVrmInstanceWithHooks(stashManagedVrmInstance(reusableInstance), currentLoadReason);
						return;
					}
					nextVrm = reusableInstance.vrm;
					nextVrmGroup = reusableInstance.group;
					nextVrmAnimationMixer = reusableInstance.mixer;
					nextVrmEmote = reusableInstance.emote;
					if (!airiIblProbe && scene.value) airiIblProbe = createIblProbeController(scene.value);
					if (currentLoadReason === "model-switch") componentCleanUp("model-switch", { invalidate: false });
					runVrmLoadHooks({
						cacheHit: true,
						camera: camera.value,
						reason: currentLoadReason,
						vrm: reusableInstance.vrm,
						vrmGroup: reusableInstance.group
					});
					emit("sceneBootstrap", buildSceneBootstrap(reusableInstance.vrm, true));
					commitManagedVrmInstance(reusableInstance);
					didCommitLoad = true;
					if (isStageThreeRuntimeTraceEnabled()) stageThreeRuntimeTraceContext.emit(stageThreeTraceVrmLoadEndEvent, {
						durationMs: performance.now() - loadStartedAt,
						modelSrc: modelSrc.value,
						reason: currentLoadReason,
						rendererMemory: createThreeRendererMemorySnapshot(getRendererInstance()),
						sceneSummary: createVrmSceneSummarySnapshot({
							mixer: reusableInstance.mixer,
							vrm: reusableInstance.vrm
						}),
						ts: performance.now()
					});
					return;
				}
				const _vrmInfo = await loadVrm(modelSrc.value, {
					lookAt: true,
					onProgress: (progress) => emit("loadingProgress", Number((100 * progress.loaded / progress.total).toFixed(2)))
				});
				if (!_vrmInfo || !_vrmInfo._vrm || !_vrmInfo._vrmGroup) {
					if (isLoadRequestCurrent(requestId)) {
						emitVrmLoadError(currentLoadReason, loadStartedAt, "VRM model loading failure");
						console.warn("VRM model loading failure!");
						emit("error", /* @__PURE__ */ new Error("VRM model loading failure"));
					}
					return;
				}
				const { _vrm, _vrmGroup } = _vrmInfo;
				nextVrm = _vrm;
				nextVrmGroup = _vrmGroup;
				if (!isLoadRequestCurrent(requestId)) {
					disposeDetachedVrm(nextVrm, nextVrmGroup);
					return;
				}
				runVrmLoadHooks({
					cacheHit: false,
					camera: camera.value,
					reason: currentLoadReason,
					vrm: _vrm,
					vrmGroup: _vrmGroup
				});
				const clip = await clipFromVRMAnimation(_vrm, await loadVRMAnimation(idleAnimation.value));
				if (!isLoadRequestCurrent(requestId)) {
					disposeDetachedVrm(nextVrm, nextVrmGroup);
					return;
				}
				if (!clip) {
					disposeDetachedVrm(nextVrm, nextVrmGroup);
					emitVrmLoadError(currentLoadReason, loadStartedAt, "No VRM animation loaded");
					console.warn("No VRM animation loaded");
					if (isLoadRequestCurrent(requestId)) emit("error", /* @__PURE__ */ new Error("No VRM animation loaded"));
					return;
				}
				reAnchorRootPositionTrack(clip, _vrm);
				nextVrmAnimationMixer = new AnimationMixer(_vrm.scene);
				nextVrmAnimationMixer.clipAction(clip).play();
				nextVrmEmote = useVRMEmote(_vrm);
				const isShaderMat = (m) => !!m?.isShaderMaterial;
				function configureInjectedShaderMaterial(mat) {
					if ("toneMapped" in mat) mat.toneMapped = false;
					if ("envMap" in mat && mat.envMap) mat.envMap = null;
					const tex = mat.map;
					if (tex && tex.colorSpace !== void 0) try {
						tex.colorSpace = SRGBColorSpace;
					} catch (e) {
						console.warn("Failed to set colorSpace on texture:", e);
					}
					injectDiffuseIBL(mat);
				}
				if (!airiIblProbe && scene.value) airiIblProbe = createIblProbeController(scene.value);
				_vrm.scene.traverse((child) => {
					if (child instanceof Mesh && child.material) (Array.isArray(child.material) ? child.material : [child.material]).forEach((mat, materialIndex) => {
						if (mat instanceof MeshStandardMaterial || mat instanceof MeshPhysicalMaterial) {
							mat.envMapIntensity = 1;
							mat.needsUpdate = true;
						} else if (mat?.isMToonMaterial) {
							if ("toneMapped" in mat) mat.toneMapped = false;
						} else if (isShaderMat(mat)) configureInjectedShaderMaterial(mat);
						runVrmMaterialHooks({
							camera: camera.value,
							material: mat,
							materialIndex,
							mesh: child,
							reason: currentLoadReason,
							vrm: _vrm,
							vrmGroup: _vrmGroup
						});
					});
				});
				if (currentLoadReason === "model-switch") componentCleanUp("model-switch", { invalidate: false });
				emit("sceneBootstrap", buildSceneBootstrap(_vrm, false));
				commitManagedVrmInstance(createManagedVrmInstance({
					emote: nextVrmEmote,
					group: _vrmGroup,
					mixer: nextVrmAnimationMixer,
					vrm: _vrm
				}));
				didCommitLoad = true;
				if (isStageThreeRuntimeTraceEnabled()) stageThreeRuntimeTraceContext.emit(stageThreeTraceVrmLoadEndEvent, {
					durationMs: performance.now() - loadStartedAt,
					modelSrc: modelSrc.value,
					reason: currentLoadReason,
					rendererMemory: createThreeRendererMemorySnapshot(getRendererInstance()),
					sceneSummary: createVrmSceneSummarySnapshot({
						mixer: vrmAnimationMixer.value,
						vrm: _vrm
					}),
					ts: performance.now()
				});
			} catch (err) {
				if (!didCommitLoad) {
					if (nextVrm && nextVrmGroup) runVrmDisposeHooks({
						camera: camera.value,
						reason: currentLoadReason,
						vrm: nextVrm,
						vrmGroup: nextVrmGroup
					});
					nextVrmEmote?.dispose();
					nextVrmAnimationMixer?.stopAllAction();
					disposeDetachedVrm(nextVrm, nextVrmGroup);
				}
				if (!isLoadRequestCurrent(requestId)) return;
				emitVrmLoadError(currentLoadReason, loadStartedAt, err);
				console.error(err);
				emit("error", err);
			}
		}
		onMounted(async () => {
			watch(modelSrc, (newSrc, oldSrc) => {
				if (newSrc !== oldSrc) loadModel();
			});
			await until(() => scene.value).toBeTruthy();
			await loadModel();
			watch(paused, (isPaused) => {
				if (isPaused) stop();
				else start();
			}, { immediate: true });
			watch(modelOffset, () => {
				if (vrmGroup.value) vrmGroup.value.position.set(modelOffset.value.x, modelOffset.value.y, modelOffset.value.z);
			}, {
				immediate: true,
				deep: true
			});
			watch(modelRotationY, (newRotationY) => {
				if (vrmGroup.value) vrmGroup.value.rotation.y = MathUtils.degToRad(newRotationY);
			}, { immediate: true });
			watch([
				envSelect,
				skyBoxIntensity,
				nprIrrSH
			], async () => {
				if (!vrm.value) return;
				nprProgramVersion.value += 1;
				const mode = normalizeEnvMode(envSelect.value);
				updateNprShaderSetting(vrm.value?.scene, {
					mode,
					intensity: skyBoxIntensity.value,
					sh: nprIrrSH.value ?? null
				});
				airiIblProbe?.update(mode, skyBoxIntensity.value, nprIrrSH.value ?? null);
			}, { immediate: true });
			watch(trackingMode, (newMode) => {
				stopCameraWatch?.();
				stopCameraWatch = void 0;
				stopMouseWatch?.();
				stopMouseWatch = void 0;
				if (newMode === "camera") stopCameraWatch = watch(cameraPosition, (newPosition) => {
					emit("lookAtTarget", newPosition);
				}, {
					immediate: true,
					deep: true
				});
				else if (newMode === "mouse") stopMouseWatch = watch([mouseX, mouseY], ([newX, newY]) => {
					mouseTarget.value = lookAtMouse(newX, newY, camera);
					emit("lookAtTarget", mouseTarget.value);
				}, {
					immediate: true,
					deep: true
				});
				else emit("lookAtTarget", defaultTookAt(eyeHeight.value));
			}, { immediate: true });
			watch(lookAtTarget, (newTarget) => {
				idleEyeSaccades.instantUpdate(vrm.value, newTarget);
			}, { deep: true });
		});
		onUnmounted(() => {
			componentCleanUp("component-unmount");
		});
		__expose({
			setExpression(expression, intensity = 1) {
				vrmEmote.value?.setEmotionWithResetAfter(expression, 3e3, intensity);
			},
			setVrmFrameHook(hook) {
				vrmFrameRuntimeHook.value = hook;
			},
			scene: computed(() => vrm.value?.scene),
			lookAtUpdate(target) {
				idleEyeSaccades.instantUpdate(vrm.value, target);
			}
		});
		return (_ctx, _cache) => {
			return modelLoaded.value ? renderSlot(_ctx.$slots, "default", { key: 0 }) : createCommentVNode("", true);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui-three/src/components/ThreeScene.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	top: "50%",
	"translate-y": "[-50%]",
	fixed: "",
	"z-15": "",
	"px-3": ""
};
var _hoisted_2 = [
	"color",
	"ground-color",
	"intensity"
];
var _hoisted_3 = ["color", "intensity"];
var _hoisted_4 = [
	"color",
	"position",
	"intensity"
];
var _hoisted_5 = {
	key: 2,
	size: 1
};
//#endregion
//#region ../../packages/stage-ui-three/src/components/ThreeScene.vue
var ThreeScene_default = /* @__PURE__ */ defineComponent({
	__name: "ThreeScene",
	props: /* @__PURE__ */ mergeModels({
		currentAudioSource: {},
		modelSrc: {},
		skyBoxSrc: {},
		showAxes: {
			type: Boolean,
			default: false
		},
		idleAnimation: { default: new URL("" + new URL("idle_loop-Cs1QaHgK.vrma", import.meta.url).href, "" + import.meta.url).href },
		paused: {
			type: Boolean,
			default: false
		}
	}, {
		"state": { default: "pending" },
		"stateModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels(["loadModelProgress", "error"], ["update:state"]),
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const componentState = useModel(__props, "state");
		const modelStore = useModelStore();
		const { beginSceneBindingTransaction, endSceneBindingTransaction, resetSceneBindingTransactions, setScenePhase } = modelStore;
		const { sceneMutationLocked, scenePhase, sceneTransactionDepth, lastCommittedModelSrc, modelSize, modelOrigin, modelOffset, modelRotationY, cameraFOV, cameraPosition, cameraDistance, directionalLightPosition, directionalLightTarget, directionalLightRotation, directionalLightIntensity, directionalLightColor, ambientLightIntensity, ambientLightColor, hemisphereSkyColor, hemisphereGroundColor, hemisphereLightIntensity, lookAtTarget, trackingMode, eyeHeight, envSelect, skyBoxSrc, skyBoxIntensity, renderScale, multisampling } = storeToRefs(modelStore);
		const modelRef = ref();
		const vrmFrameRuntimeHook = shallowRef();
		const camera = shallowRef(new PerspectiveCamera());
		const controlsRef = shallowRef();
		const tresCanvasRef = shallowRef();
		const skyBoxEnvRef = ref();
		const dirLightRef = ref();
		const stageThreeRuntimeTraceContext = getStageThreeRuntimeTraceContext();
		const stageThreeSceneTraceOriginId = `three-scene:${Math.random().toString(36).slice(2, 10)}`;
		const latestScenePhaseTraceCause = ref("props:model-src");
		const latestSceneTransactionReason = ref("unknown");
		const activeModelSrc = ref();
		const bindingRevision = ref(0);
		const pendingCommittedModelSrc = ref();
		const pendingCommittedModelRevision = ref();
		const pendingSceneBootstrap = shallowRef();
		function emitThreeSceneTrace(label, event, payload) {
			if (isStageThreeRuntimeTraceEnabled()) stageThreeRuntimeTraceContext.emit(event, payload);
		}
		function emitScenePhaseTrace(cause, from, to) {
			emitThreeSceneTrace("phase", stageThreeTraceThreeScenePhaseEvent, {
				cause,
				from,
				modelSrc: props.modelSrc,
				originId: stageThreeSceneTraceOriginId,
				to,
				transactionDepth: sceneTransactionDepth.value,
				ts: performance.now()
			});
		}
		function emitSceneSubtreeTrace(key, action) {
			emitThreeSceneTrace("subtree", stageThreeTraceThreeSceneSubtreeEvent, {
				action,
				key,
				originId: stageThreeSceneTraceOriginId,
				scenePhase: scenePhase.value,
				transactionDepth: sceneTransactionDepth.value,
				ts: performance.now()
			});
		}
		function emitSceneTransactionTrace(action, reason) {
			emitThreeSceneTrace("transaction", stageThreeTraceThreeSceneTransactionEvent, {
				action,
				depth: sceneTransactionDepth.value,
				originId: stageThreeSceneTraceOriginId,
				reason,
				scenePhase: scenePhase.value,
				ts: performance.now()
			});
		}
		function emitSceneMutationLockTrace(locked) {
			emitThreeSceneTrace("mutation-lock", stageThreeTraceThreeSceneMutationLockEvent, {
				locked,
				originId: stageThreeSceneTraceOriginId,
				scenePhase: scenePhase.value,
				transactionDepth: sceneTransactionDepth.value,
				ts: performance.now()
			});
		}
		function emitSceneComponentStateTrace(from, to, diagnostics) {
			emitThreeSceneTrace("component-state", stageThreeTraceThreeSceneComponentStateEvent, {
				canvasReady: diagnostics.canvasReady,
				controlsReady: diagnostics.controlsReady,
				from,
				modelPhase: diagnostics.modelPhase,
				originId: stageThreeSceneTraceOriginId,
				scenePhase: scenePhase.value,
				to,
				transactionDepth: sceneTransactionDepth.value,
				ts: performance.now()
			});
		}
		function toVector3(value) {
			return new Vector3(value.x, value.y, value.z);
		}
		function toVec3(value) {
			return {
				x: value.x,
				y: value.y,
				z: value.z
			};
		}
		function clearPendingCommittedModel() {
			pendingCommittedModelSrc.value = void 0;
			pendingCommittedModelRevision.value = void 0;
		}
		function invalidateBindingRevision() {
			bindingRevision.value += 1;
			clearPendingCommittedModel();
		}
		function applySceneBootstrap(value) {
			const reason = latestSceneTransactionReason.value;
			const previousOrigin = toVector3(modelOrigin.value);
			const previousCameraOffset = toVector3(cameraPosition.value).sub(previousOrigin);
			const previousTargetOffset = toVector3(lookAtTarget.value).sub(previousOrigin);
			const nextOrigin = toVector3(value.modelOrigin);
			const bootstrapCameraOffset = toVector3(value.cameraPosition).sub(nextOrigin);
			modelOrigin.value = { ...value.modelOrigin };
			modelSize.value = { ...value.modelSize };
			eyeHeight.value = value.eyeHeight;
			if (reason === "initial-load" || reason === "unknown" || reason === "no-model" || reason === "model-switch") {
				modelOffset.value = { ...value.modelOffset };
				cameraDistance.value = value.cameraDistance;
				cameraPosition.value = { ...value.cameraPosition };
				lookAtTarget.value = { ...value.lookAtTarget };
				return;
			}
			const effectiveCameraDistance = cameraDistance.value > 1e-6 ? cameraDistance.value : value.cameraDistance;
			cameraDistance.value = effectiveCameraDistance;
			const nextCameraDirection = previousCameraOffset.lengthSq() > 1e-6 ? previousCameraOffset.normalize() : bootstrapCameraOffset.lengthSq() > 1e-6 ? bootstrapCameraOffset.normalize() : new Vector3(0, 0, -1);
			cameraPosition.value = toVec3(nextOrigin.clone().addScaledVector(nextCameraDirection, effectiveCameraDistance));
			if (previousTargetOffset.lengthSq() > 1e-6) {
				lookAtTarget.value = toVec3(nextOrigin.clone().add(previousTargetOffset));
				return;
			}
			lookAtTarget.value = { ...value.lookAtTarget };
		}
		const { readRenderTargetRegionAtClientPoint, disposeRenderTarget } = useRenderTargetRegionAtClientPoint({
			getRenderer: () => tresCanvasRef.value?.renderer.instance,
			getScene: () => tresCanvasRef.value?.scene.value,
			getCamera: () => camera.value,
			getCanvas: () => tresCanvasRef.value?.renderer.instance.domElement
		});
		function onOrbitControlsCameraChanged(value) {
			if (Math.abs(cameraPosition.value.x - value.newCameraPosition.x) > 1e-6 || Math.abs(cameraPosition.value.y - value.newCameraPosition.y) > 1e-6 || Math.abs(cameraPosition.value.z - value.newCameraPosition.z) > 1e-6) cameraPosition.value = value.newCameraPosition;
			if (Math.abs(cameraDistance.value - value.newCameraDistance) > 1e-6) cameraDistance.value = value.newCameraDistance;
		}
		const controlsReady = ref(false);
		const isCompletingBinding = ref(false);
		const canvasReady = ref(false);
		const modelPhase = ref(props.modelSrc ? "loading" : "no-model");
		function beginSceneBindingCycle(reason) {
			latestSceneTransactionReason.value = reason;
			invalidateBindingRevision();
			resetSceneBindingTransactions();
			emitSceneTransactionTrace("reset", reason);
			beginSceneBindingTransaction();
			emitSceneTransactionTrace("begin", reason);
			setScenePhaseWithTrace("loading", "vrm:load-start");
		}
		function beginSceneRebind(reason = "subtree-remount") {
			latestSceneTransactionReason.value = reason;
			invalidateBindingRevision();
			if (sceneTransactionDepth.value === 0) {
				beginSceneBindingTransaction();
				emitSceneTransactionTrace("begin", reason);
			}
			setScenePhaseWithTrace("loading", "controls-ref:detached");
		}
		function setScenePhaseWithTrace(phase, cause) {
			latestScenePhaseTraceCause.value = cause;
			setScenePhase(phase);
		}
		function commitLastCommittedModelSrc(expectedRevision, nextPhase) {
			if (nextPhase !== "mounted") return;
			if (expectedRevision !== bindingRevision.value) return;
			if (!pendingCommittedModelSrc.value || pendingCommittedModelRevision.value !== expectedRevision) return;
			if (!activeModelSrc.value || pendingCommittedModelSrc.value !== activeModelSrc.value) return;
			if (props.modelSrc !== activeModelSrc.value) return;
			lastCommittedModelSrc.value = pendingCommittedModelSrc.value;
			clearPendingCommittedModel();
		}
		function toSceneLoadTransactionReason(reason) {
			switch (reason) {
				case "initial-load":
				case "model-reload":
				case "model-switch": return reason;
				default: return "unknown";
			}
		}
		function resolveScenePhaseAfterBinding() {
			if (!canvasReady.value) return "pending";
			if (!props.modelSrc) return "no-model";
			if (modelPhase.value === "error") return "error";
			if (modelPhase.value === "ready") return "mounted";
			return "loading";
		}
		async function completeSceneBinding(expectedRevision = bindingRevision.value) {
			if (isCompletingBinding.value) return;
			isCompletingBinding.value = true;
			try {
				setScenePhaseWithTrace("binding", "binding:start");
				if (pendingSceneBootstrap.value) {
					applySceneBootstrap(pendingSceneBootstrap.value);
					pendingSceneBootstrap.value = void 0;
				}
				await nextTick();
				if (expectedRevision !== bindingRevision.value) return;
				controlsRef.value?.update();
				if (sceneTransactionDepth.value > 0) {
					endSceneBindingTransaction();
					emitSceneTransactionTrace("end", latestSceneTransactionReason.value);
				}
				const nextPhase = resolveScenePhaseAfterBinding();
				setScenePhaseWithTrace(nextPhase, "binding:complete");
				commitLastCommittedModelSrc(expectedRevision, nextPhase);
			} finally {
				isCompletingBinding.value = false;
			}
		}
		function onOrbitControlsReady() {
			controlsReady.value = true;
			if (modelPhase.value === "ready" && scenePhase.value !== "mounted") completeSceneBinding();
		}
		const controlEnable = computed(() => {
			return controlsReady.value && modelPhase.value === "ready" && scenePhase.value === "mounted" && sceneTransactionDepth.value === 0;
		});
		function onVRMModelLoadStart(reason) {
			modelPhase.value = "loading";
			pendingSceneBootstrap.value = void 0;
			beginSceneBindingCycle(toSceneLoadTransactionReason(reason));
		}
		function onVRMSceneBootstrap(value) {
			pendingSceneBootstrap.value = value;
		}
		function onVRMModelLookAtTarget(value) {
			lookAtTarget.value.x = value.x;
			lookAtTarget.value.y = value.y;
			lookAtTarget.value.z = value.z;
		}
		function onVRMModelLoaded(value) {
			activeModelSrc.value = value;
			pendingCommittedModelSrc.value = value;
			pendingCommittedModelRevision.value = bindingRevision.value;
			modelPhase.value = "ready";
			completeSceneBinding(bindingRevision.value);
		}
		function onVRMModelError(error) {
			invalidateBindingRevision();
			pendingSceneBootstrap.value = void 0;
			modelPhase.value = props.modelSrc ? "error" : "no-model";
			resetSceneBindingTransactions();
			emitSceneTransactionTrace("reset", "unknown");
			setScenePhaseWithTrace(props.modelSrc ? "error" : "no-model", "vrm:error");
			emit("error", error);
		}
		const irrSHTex = ref(null);
		function onSkyBoxReady(EnvPayload) {
			irrSHTex.value = EnvPayload.irrSH || null;
		}
		function onTresReady(context) {
			tresCanvasRef.value = context;
			canvasReady.value = true;
			emitSceneSubtreeTrace("tresCanvasRef", "attached");
			setScenePhaseWithTrace(resolveScenePhaseAfterBinding(), "tres:ready");
		}
		function onTresRender() {
			if (!isStageThreeRuntimeTraceEnabled()) return;
			const renderer = tresCanvasRef.value?.renderer.instance;
			if (!renderer) return;
			stageThreeRuntimeTraceContext.emit(stageThreeTraceRenderInfoEvent, {
				drawCalls: renderer.info.render.calls,
				geometries: renderer.info.memory.geometries,
				lines: renderer.info.render.lines,
				points: renderer.info.render.points,
				textures: renderer.info.memory.textures,
				ts: performance.now(),
				triangles: renderer.info.render.triangles
			});
		}
		onMounted(() => {
			if (envSelect.value === "skyBox") skyBoxEnvRef.value?.reload(skyBoxSrc.value);
		});
		onUnmounted(() => {
			invalidateBindingRevision();
			if (tresCanvasRef.value) emitSceneSubtreeTrace("tresCanvasRef", "detached");
			canvasReady.value = false;
			tresCanvasRef.value = void 0;
			activeModelSrc.value = void 0;
			pendingSceneBootstrap.value = void 0;
			resetSceneBindingTransactions();
			emitSceneTransactionTrace("reset", "component-unmount");
			setScenePhaseWithTrace("pending", "component:unmount");
			disposeRenderTarget();
		});
		const effectProps = {
			saturation: .3,
			hue: 0,
			blendFunction: BlendFunction.SRC
		};
		function applyVrmFrameRuntimeHook() {
			modelRef.value?.setVrmFrameHook(vrmFrameRuntimeHook.value);
		}
		watch(() => props.modelSrc, (modelSrc) => {
			modelPhase.value = modelSrc ? "loading" : "no-model";
			if (!modelSrc) {
				invalidateBindingRevision();
				activeModelSrc.value = void 0;
				pendingSceneBootstrap.value = void 0;
				resetSceneBindingTransactions();
				emitSceneTransactionTrace("reset", "no-model");
			}
			setScenePhaseWithTrace(resolveScenePhaseAfterBinding(), "props:model-src");
		}, { immediate: true });
		watch(modelRef, (next, prev) => {
			if (!prev && next) emitSceneSubtreeTrace("modelRef", "attached");
			if (next) applyVrmFrameRuntimeHook();
			if (prev && !next) {
				emitSceneSubtreeTrace("modelRef", "detached");
				modelPhase.value = props.modelSrc ? "loading" : "no-model";
				setScenePhaseWithTrace(props.modelSrc ? "loading" : "no-model", "model-ref:detached");
			}
		}, { flush: "sync" });
		watch(controlsRef, (next, prev) => {
			if (!prev && next) emitSceneSubtreeTrace("controlsRef", "attached");
			if (prev && !next) {
				emitSceneSubtreeTrace("controlsRef", "detached");
				controlsReady.value = false;
				if (props.modelSrc && !!activeModelSrc.value) beginSceneRebind();
			}
		}, { flush: "sync" });
		watch(dirLightRef, (next, prev) => {
			if (!prev && next) emitSceneSubtreeTrace("dirLightRef", "attached");
			if (prev && !next) emitSceneSubtreeTrace("dirLightRef", "detached");
		}, { flush: "sync" });
		watch([modelPhase, dirLightRef], ([phase, dirLight]) => {
			if (phase !== "ready" || !dirLight) return;
			try {
				dirLight.parent?.add(dirLight.target);
				dirLight.target.position.set(directionalLightTarget.value.x, directionalLightTarget.value.y, directionalLightTarget.value.z);
				dirLight.target.updateMatrixWorld();
			} catch (error) {
				console.error("[ThreeScene] Failed to setup directional light:", error);
			}
		}, { immediate: true });
		watch(scenePhase, (to, from) => {
			emitScenePhaseTrace(latestScenePhaseTraceCause.value, from, to);
		}, { immediate: true });
		watch(sceneMutationLocked, (locked) => {
			emitSceneMutationLockTrace(locked);
		}, { immediate: true });
		watch(computed(() => {
			if (scenePhase.value === "pending") return "pending";
			if (scenePhase.value === "loading" || scenePhase.value === "binding") return "loading";
			return "mounted";
		}), (to, from) => {
			componentState.value = to;
			emitSceneComponentStateTrace(from, to, {
				canvasReady: canvasReady.value,
				controlsReady: controlsReady.value,
				modelPhase: modelPhase.value
			});
		}, { immediate: true });
		function updateDirLightTarget(newRotation) {
			const light = dirLightRef.value;
			if (!light) return;
			const { x: rx, y: ry, z: rz } = newRotation;
			const lightPosition = new Vector3(directionalLightPosition.value.x, directionalLightPosition.value.y, directionalLightPosition.value.z);
			const origin = new Vector3(0, 0, 0);
			const euler = new Euler(MathUtils.degToRad(rx), MathUtils.degToRad(ry), MathUtils.degToRad(rz), "XYZ");
			const newForward = origin.clone().sub(lightPosition).normalize().applyEuler(euler).normalize();
			const distance = lightPosition.distanceTo(origin);
			const target = lightPosition.clone().addScaledVector(newForward, distance);
			light.target.position.copy(target);
			light.target.updateMatrixWorld();
			directionalLightTarget.value = {
				x: target.x,
				y: target.y,
				z: target.z
			};
		}
		watch(directionalLightRotation, (newRotation) => {
			updateDirLightTarget(newRotation);
		}, { deep: true });
		__expose({
			setExpression: (expression, intensity = 1) => {
				modelRef.value?.setExpression(expression, intensity);
			},
			setVrmFrameHook: (hook) => {
				vrmFrameRuntimeHook.value = hook;
				applyVrmFrameRuntimeHook();
			},
			canvasElement: () => {
				return tresCanvasRef.value?.renderer.instance.domElement;
			},
			camera: () => camera.value,
			renderer: () => tresCanvasRef.value?.renderer.instance,
			scene: () => modelRef.value?.scene,
			readRenderTargetRegionAtClientPoint,
			captureFrame: async () => {
				if (!tresCanvasRef.value) return null;
				const { renderer, scene } = tresCanvasRef.value;
				renderer.instance.render(scene.value, camera.value);
				return new Promise((resolve) => {
					renderer.instance.domElement.toBlob(resolve);
				});
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(screen_default), { relative: "" }, {
				default: withCtx(({ width, height }) => [createBaseVNode("div", _hoisted_1, [createVNode(unref(SliderControls_default))]), createVNode(unref(TresCanvas_default), {
					width,
					height,
					camera: camera.value,
					antialias: true,
					dpr: unref(renderScale),
					"tone-mapping": unref(4),
					"tone-mapping-exposure": 1,
					"clear-alpha": 0,
					onReady: onTresReady,
					onRender: onTresRender
				}, {
					default: withCtx(() => [
						createVNode(unref(OrbitControls_default), {
							ref_key: "controlsRef",
							ref: controlsRef,
							"control-enable": controlEnable.value,
							"model-size": unref(modelSize),
							"camera-position": unref(cameraPosition),
							"camera-target": unref(modelOrigin),
							"camera-f-o-v": unref(cameraFOV),
							"camera-distance": unref(cameraDistance),
							onOrbitControlsCameraChanged,
							onOrbitControlsReady
						}, null, 8, [
							"control-enable",
							"model-size",
							"camera-position",
							"camera-target",
							"camera-f-o-v",
							"camera-distance"
						]),
						unref(envSelect) === "skyBox" ? (openBlock(), createBlock(unref(SkyBox_default), {
							key: 0,
							ref_key: "skyBoxEnvRef",
							ref: skyBoxEnvRef,
							"sky-box-src": unref(skyBoxSrc),
							"as-background": true,
							onSkyBoxReady
						}, null, 8, ["sky-box-src"])) : (openBlock(), createElementBlock("TresHemisphereLight", {
							key: 1,
							color: unref(formatHex)(unref(hemisphereSkyColor)),
							"ground-color": unref(formatHex)(unref(hemisphereGroundColor)),
							position: [
								0,
								1,
								0
							],
							intensity: unref(hemisphereLightIntensity),
							"cast-shadow": ""
						}, null, 8, _hoisted_2)),
						createBaseVNode("TresAmbientLight", {
							color: unref(formatHex)(unref(ambientLightColor)),
							intensity: unref(ambientLightIntensity),
							"cast-shadow": ""
						}, null, 8, _hoisted_3),
						createBaseVNode("TresDirectionalLight", {
							ref_key: "dirLightRef",
							ref: dirLightRef,
							color: unref(formatHex)(unref(directionalLightColor)),
							position: [
								unref(directionalLightPosition).x,
								unref(directionalLightPosition).y,
								unref(directionalLightPosition).z
							],
							intensity: unref(directionalLightIntensity),
							"cast-shadow": ""
						}, null, 8, _hoisted_4),
						(openBlock(), createBlock(Suspense, null, {
							default: withCtx(() => [createVNode(unref(EffectComposerPmndrs_default), { multisampling: unref(multisampling) }, {
								default: withCtx(() => [createVNode(unref(HueSaturationPmndrs_default), normalizeProps(guardReactiveProps(effectProps)), null, 16)]),
								_: 1
							}, 8, ["multisampling"])]),
							_: 1
						})),
						createVNode(unref(VRMModel_default), {
							ref_key: "modelRef",
							ref: modelRef,
							"current-audio-source": props.currentAudioSource,
							"last-committed-model-src": unref(lastCommittedModelSrc),
							"model-src": props.modelSrc,
							"idle-animation": props.idleAnimation,
							paused: props.paused,
							"env-select": unref(envSelect),
							"sky-box-intensity": unref(skyBoxIntensity),
							"npr-irr-s-h": irrSHTex.value,
							"model-offset": unref(modelOffset),
							"model-rotation-y": unref(modelRotationY),
							"look-at-target": unref(lookAtTarget),
							"tracking-mode": unref(trackingMode),
							"eye-height": unref(eyeHeight),
							"camera-position": unref(cameraPosition),
							camera: camera.value,
							onLoadingProgress: _cache[0] || (_cache[0] = (val) => emit("loadModelProgress", val)),
							onLoadStart: onVRMModelLoadStart,
							onSceneBootstrap: onVRMSceneBootstrap,
							onLookAtTarget: onVRMModelLookAtTarget,
							onError: onVRMModelError,
							onLoaded: onVRMModelLoaded
						}, null, 8, [
							"current-audio-source",
							"last-committed-model-src",
							"model-src",
							"idle-animation",
							"paused",
							"env-select",
							"sky-box-intensity",
							"npr-irr-s-h",
							"model-offset",
							"model-rotation-y",
							"look-at-target",
							"tracking-mode",
							"eye-height",
							"camera-position",
							"camera"
						]),
						props.showAxes ? (openBlock(), createElementBlock("TresAxesHelper", _hoisted_5)) : createCommentVNode("", true)
					]),
					_: 1
				}, 8, [
					"width",
					"height",
					"camera",
					"dpr",
					"tone-mapping"
				])]),
				_: 1
			});
		};
	}
});
//#endregion
//#region ../../packages/stage-ui-three/src/composables/hit-test.ts
function useThreeSceneIsTransparentAtPoint(scene, pointX, pointY, optionsOrThreshold = 10) {
	const sceneRef = toRef(scene);
	const xRef = toRef(pointX);
	const yRef = toRef(pointY);
	const options = typeof optionsOrThreshold === "number" ? {
		threshold: optionsOrThreshold,
		regionRadius: 0
	} : optionsOrThreshold;
	const threshold = options?.threshold ?? 10;
	const radius = Math.max(0, options?.regionRadius ?? 0);
	return computed(() => {
		const instance = sceneRef.value;
		if (!instance || !instance.readRenderTargetRegionAtClientPoint) return true;
		const result = instance.readRenderTargetRegionAtClientPoint(xRef.value, yRef.value, radius);
		if (!result) return true;
		const { data, readWidth, readHeight, startX, startY, centerX, centerY, scaleX, scaleY } = result;
		const radiusSq = radius * radius;
		for (let y = 0; y < readHeight; y += 1) {
			const dy = (startY + y - centerY) / scaleY;
			const dySq = dy * dy;
			for (let x = 0; x < readWidth; x += 1) {
				const dx = (startX + x - centerX) / scaleX;
				if (dx * dx + dySq > radiusSq) continue;
				if (data[(y * readWidth + x) * 4 + 3] >= threshold) return false;
			}
		}
		return true;
	});
}
//#endregion
export { ThreeScene_default as n, useModelStore as r, useThreeSceneIsTransparentAtPoint as t };
