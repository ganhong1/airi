import { i as __toESM } from "./chunk-CZjH_9Fs.js";
import { A as defineComponent, C as createCommentVNode, Dt as toRef, G as onUnmounted, It as toDisplayString, O as createVNode, R as mergeModels, S as createBlock, St as ref, Tt as shallowRef, W as onMounted, X as renderSlot, _t as isRef, b as computed, h as Fragment, jt as unref, n as Transition, ot as watch, q as openBlock, rt as useModel, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { it as MathUtils } from "./three.module-DRKmVe_e.js";
import { n as animate } from "./animation-tyD7eYjS.js";
import { i as storeToRefs, n as defineStore } from "./pinia-BYJWgWmD.js";
import { b as round_range_default, n as useTheme, u as screen_default } from "./src-B9AWYGn3.js";
import { _ as useLocalStorage, c as useBroadcastChannel, s as useBreakpoints, t as breakpointsTailwind, z as until } from "./dist-BtQB_GF6.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-C1bvVpgr.js";
import { c as formatHex } from "./settings-CiQYUc5J.js";
import { B as Mutex } from "./providers-rVYc154M.js";
import { t as useLocalStorageManualReset } from "./use-local-storage-manual-reset-4XWWir7T.js";
import { a as listenBeatSyncBeatSignal } from "./beat-sync-BjtOGgOB.js";
import { C as BLEND_MODES, E as SCALE_MODES, S as settings, T as MIPMAP_MODES, a as MotionPriority, b as hex2rgb, c as Filter, f as DEG_TO_RAD, g as TickerPlugin, h as Ticker, i as Live2DModel, l as Texture, m as Point, p as ObservablePoint, r as Live2DFactory, v as extensions, w as CLEAR_MODES, x as rgb2hex } from "./cubism4.es-BZPe0ZL1.js";
import { n as Application } from "./live2d-preview-J_U_i2LU.js";
import { t as randomSaccadeInterval } from "./eye-motions-YTEMqkiz.js";
import "./live2d-opfs-registration-D-NdHuJg.js";
import { i as require_jszip_min } from "./live2d-zip-loader-BbC2-aqa.js";
try { localStorage.setItem("__MODULE_OK", "1"); } catch(e) {}
//#endregion
//#region ../../packages/stage-ui-live2d/src/components/scenes/live2d/Canvas.vue
var Canvas_default = /* @__PURE__ */ defineComponent({
	__name: "Canvas",
	props: /* @__PURE__ */ mergeModels({
		width: {},
		height: {},
		resolution: { default: 2 },
		maxFps: { default: 0 }
	}, {
		"state": { default: "pending" },
		"stateModifiers": {}
	}),
	emits: ["update:state"],
	setup(__props, { expose: __expose }) {
		const props = __props;
		const componentState = useModel(__props, "state");
		const containerRef = ref();
		const isPixiCanvasReady = ref(false);
		const pixiApp = ref();
		const pixiAppCanvas = ref();
		function resolveMaxFps(limit) {
			if (!limit || limit <= 0) return 0;
			return Math.max(1, Math.round(limit));
		}
		function installRenderGuard(app) {
			const guardedRender = () => {
				try {
					app.render();
				} catch (error) {
					console.error("[Live2D] Pixi render error.", error);
					app.ticker.stop();
				}
			};
			app.ticker.remove(app.render, app);
			app.ticker.add(guardedRender);
			app.ticker.maxFPS = resolveMaxFps(props.maxFps);
		}
		async function initLive2DPixiStage(parent) {
			componentState.value = "loading";
			isPixiCanvasReady.value = false;
			Live2DModel.registerTicker(Ticker);
			extensions.add(TickerPlugin);
			pixiApp.value = new Application({
				width: props.width * props.resolution,
				height: props.height * props.resolution,
				backgroundAlpha: 0,
				preserveDrawingBuffer: true,
				autoDensity: false,
				resolution: 1
			});
			installRenderGuard(pixiApp.value);
			pixiApp.value.stage.scale.set(props.resolution);
			pixiAppCanvas.value = pixiApp.value.view;
			pixiAppCanvas.value.style.width = "100%";
			pixiAppCanvas.value.style.height = "100%";
			pixiAppCanvas.value.style.objectFit = "cover";
			pixiAppCanvas.value.style.display = "block";
			parent.appendChild(pixiApp.value.view);
			isPixiCanvasReady.value = true;
			componentState.value = "mounted";
		}
		function handleResize() {
			if (pixiApp.value) {
				pixiApp.value.renderer.resize(props.width * props.resolution, props.height * props.resolution);
				pixiApp.value.stage.scale.set(props.resolution);
			}
		}
		watch([
			() => props.width,
			() => props.height,
			() => props.resolution
		], handleResize);
		watch(() => props.maxFps, (limit) => {
			if (pixiApp.value) pixiApp.value.ticker.maxFPS = resolveMaxFps(limit);
		});
		onMounted(async () => containerRef.value && await initLive2DPixiStage(containerRef.value));
		onUnmounted(() => pixiApp.value?.destroy());
		async function captureFrame() {
			return new Promise((resolve) => {
				if (!pixiAppCanvas.value || !pixiApp.value) return resolve(null);
				try {
					pixiApp.value.render();
				} catch (error) {
					console.error("[Live2D] Pixi render error during capture.", error);
					return resolve(null);
				}
				pixiAppCanvas.value.toBlob(resolve);
			});
		}
		function canvasElement() {
			return pixiAppCanvas.value;
		}
		__expose({
			captureFrame,
			canvasElement
		});
		(void 0)?.dispose(() => {
			console.warn("[Dev] Reload on HMR dispose is active for this component. Performing a full reload.");
			window.location.reload();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "containerRef",
				ref: containerRef,
				"h-full": "",
				"w-full": ""
			}, [isPixiCanvasReady.value ? renderSlot(_ctx.$slots, "default", {
				key: 0,
				app: pixiApp.value
			}) : createCommentVNode("", true)], 512);
		};
	}
});
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-adjustment@4.2_16196080849018b70f1fee220d821b6b/node_modules/@pixi/filter-adjustment/dist/filter-adjustment.esm.mjs
/*!
* @pixi/filter-adjustment - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-adjustment is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$33 = function(d, b) {
	extendStatics$33 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$33(d, b);
};
function __extends$33(d, b) {
	extendStatics$33(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$30 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$31 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform float gamma;\nuniform float contrast;\nuniform float saturation;\nuniform float brightness;\nuniform float red;\nuniform float green;\nuniform float blue;\nuniform float alpha;\n\nvoid main(void)\n{\n    vec4 c = texture2D(uSampler, vTextureCoord);\n\n    if (c.a > 0.0) {\n        c.rgb /= c.a;\n\n        vec3 rgb = pow(c.rgb, vec3(1. / gamma));\n        rgb = mix(vec3(.5), mix(vec3(dot(vec3(.2125, .7154, .0721), rgb)), rgb, saturation), contrast);\n        rgb.r *= red;\n        rgb.g *= green;\n        rgb.b *= blue;\n        c.rgb = rgb * brightness;\n\n        c.rgb *= c.a;\n    }\n\n    gl_FragColor = c * alpha;\n}\n";
(function(_super) {
	__extends$33(AdjustmentFilter, _super);
	/**
	* @param {object|number} [options] - The optional parameters of the filter.
	* @param {number} [options.gamma=1] - The amount of luminance
	* @param {number} [options.saturation=1] - The amount of color saturation
	* @param {number} [options.contrast=1] - The amount of contrast
	* @param {number} [options.brightness=1] - The overall brightness
	* @param {number} [options.red=1] - The multipled red channel
	* @param {number} [options.green=1] - The multipled green channel
	* @param {number} [options.blue=1] - The multipled blue channel
	* @param {number} [options.alpha=1] - The overall alpha amount
	*/
	function AdjustmentFilter(options) {
		var _this = _super.call(this, vertex$30, fragment$31) || this;
		/** The amount of luminance */
		_this.gamma = 1;
		/** The amount of saturation */
		_this.saturation = 1;
		/** The amount of contrast */
		_this.contrast = 1;
		/** The amount of brightness */
		_this.brightness = 1;
		/** The amount of red channel */
		_this.red = 1;
		/** The amount of green channel */
		_this.green = 1;
		/** The amount of blue channel */
		_this.blue = 1;
		/** The amount of alpha channel */
		_this.alpha = 1;
		Object.assign(_this, options);
		return _this;
	}
	/**
	* Override existing apply method in PIXI.Filter
	* @ignore
	*/
	AdjustmentFilter.prototype.apply = function(filterManager, input, output, clear) {
		this.uniforms.gamma = Math.max(this.gamma, 1e-4);
		this.uniforms.saturation = this.saturation;
		this.uniforms.contrast = this.contrast;
		this.uniforms.brightness = this.brightness;
		this.uniforms.red = this.red;
		this.uniforms.green = this.green;
		this.uniforms.blue = this.blue;
		this.uniforms.alpha = this.alpha;
		filterManager.applyFilter(this, input, output, clear);
	};
	return AdjustmentFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-kawase-blur@4._c0cf88ea895e9dd95da5cf12c6b8e260/node_modules/@pixi/filter-kawase-blur/dist/filter-kawase-blur.esm.mjs
/*!
* @pixi/filter-kawase-blur - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-kawase-blur is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$32 = function(d, b) {
	extendStatics$32 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$32(d, b);
};
function __extends$32(d, b) {
	extendStatics$32(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$29 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$30 = "\nvarying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform vec2 uOffset;\n\nvoid main(void)\n{\n    vec4 color = vec4(0.0);\n\n    // Sample top left pixel\n    color += texture2D(uSampler, vec2(vTextureCoord.x - uOffset.x, vTextureCoord.y + uOffset.y));\n\n    // Sample top right pixel\n    color += texture2D(uSampler, vec2(vTextureCoord.x + uOffset.x, vTextureCoord.y + uOffset.y));\n\n    // Sample bottom right pixel\n    color += texture2D(uSampler, vec2(vTextureCoord.x + uOffset.x, vTextureCoord.y - uOffset.y));\n\n    // Sample bottom left pixel\n    color += texture2D(uSampler, vec2(vTextureCoord.x - uOffset.x, vTextureCoord.y - uOffset.y));\n\n    // Average\n    color *= 0.25;\n\n    gl_FragColor = color;\n}";
var fragmentClamp = "\nvarying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform vec2 uOffset;\nuniform vec4 filterClamp;\n\nvoid main(void)\n{\n    vec4 color = vec4(0.0);\n\n    // Sample top left pixel\n    color += texture2D(uSampler, clamp(vec2(vTextureCoord.x - uOffset.x, vTextureCoord.y + uOffset.y), filterClamp.xy, filterClamp.zw));\n\n    // Sample top right pixel\n    color += texture2D(uSampler, clamp(vec2(vTextureCoord.x + uOffset.x, vTextureCoord.y + uOffset.y), filterClamp.xy, filterClamp.zw));\n\n    // Sample bottom right pixel\n    color += texture2D(uSampler, clamp(vec2(vTextureCoord.x + uOffset.x, vTextureCoord.y - uOffset.y), filterClamp.xy, filterClamp.zw));\n\n    // Sample bottom left pixel\n    color += texture2D(uSampler, clamp(vec2(vTextureCoord.x - uOffset.x, vTextureCoord.y - uOffset.y), filterClamp.xy, filterClamp.zw));\n\n    // Average\n    color *= 0.25;\n\n    gl_FragColor = color;\n}\n";
/**
* A much faster blur than Gaussian blur, but more complicated to use.<br>
* ![original](../tools/screenshots/dist/original.png)![filter](../tools/screenshots/dist/kawase-blur.png)
*
* @see https://software.intel.com/en-us/blogs/2014/07/15/an-investigation-of-fast-real-time-gpu-based-image-blur-algorithms
* @class
* @extends PIXI.Filter
* @memberof PIXI.filters
* @see {@link https://www.npmjs.com/package/@pixi/filter-kawase-blur|@pixi/filter-kawase-blur}
* @see {@link https://www.npmjs.com/package/pixi-filters|pixi-filters}
*/
var KawaseBlurFilter = function(_super) {
	__extends$32(KawaseBlurFilter, _super);
	/**
	* @param {number|number[]} [blur=4] - The blur of the filter. Should be greater than `0`. If
	*        value is an Array, setting kernels.
	* @param {number} [quality=3] - The quality of the filter. Should be an integer greater than `1`.
	* @param {boolean} [clamp=false] - Clamp edges, useful for removing dark edges
	*        from fullscreen filters or bleeding to the edge of filterArea.
	*/
	function KawaseBlurFilter(blur, quality, clamp) {
		if (blur === void 0) blur = 4;
		if (quality === void 0) quality = 3;
		if (clamp === void 0) clamp = false;
		var _this = _super.call(this, vertex$29, clamp ? fragmentClamp : fragment$30) || this;
		_this._kernels = [];
		_this._blur = 4;
		_this._quality = 3;
		_this.uniforms.uOffset = new Float32Array(2);
		_this._pixelSize = new Point();
		_this.pixelSize = 1;
		_this._clamp = clamp;
		if (Array.isArray(blur)) _this.kernels = blur;
		else {
			_this._blur = blur;
			_this.quality = quality;
		}
		return _this;
	}
	/**
	* Overrides apply
	* @private
	*/
	KawaseBlurFilter.prototype.apply = function(filterManager, input, output, clear) {
		var uvX = this._pixelSize.x / input._frame.width;
		var uvY = this._pixelSize.y / input._frame.height;
		var offset;
		if (this._quality === 1 || this._blur === 0) {
			offset = this._kernels[0] + .5;
			this.uniforms.uOffset[0] = offset * uvX;
			this.uniforms.uOffset[1] = offset * uvY;
			filterManager.applyFilter(this, input, output, clear);
		} else {
			var renderTarget = filterManager.getFilterTexture();
			var source = input;
			var target = renderTarget;
			var tmp = void 0;
			var last = this._quality - 1;
			for (var i = 0; i < last; i++) {
				offset = this._kernels[i] + .5;
				this.uniforms.uOffset[0] = offset * uvX;
				this.uniforms.uOffset[1] = offset * uvY;
				filterManager.applyFilter(this, source, target, 1);
				tmp = source;
				source = target;
				target = tmp;
			}
			offset = this._kernels[last] + .5;
			this.uniforms.uOffset[0] = offset * uvX;
			this.uniforms.uOffset[1] = offset * uvY;
			filterManager.applyFilter(this, source, output, clear);
			filterManager.returnFilterTexture(renderTarget);
		}
	};
	KawaseBlurFilter.prototype._updatePadding = function() {
		this.padding = Math.ceil(this._kernels.reduce(function(acc, v) {
			return acc + v + .5;
		}, 0));
	};
	/**
	* Auto generate kernels by blur & quality
	* @private
	*/
	KawaseBlurFilter.prototype._generateKernels = function() {
		var blur = this._blur;
		var quality = this._quality;
		var kernels = [blur];
		if (blur > 0) {
			var k = blur;
			var step = blur / quality;
			for (var i = 1; i < quality; i++) {
				k -= step;
				kernels.push(k);
			}
		}
		this._kernels = kernels;
		this._updatePadding();
	};
	Object.defineProperty(KawaseBlurFilter.prototype, "kernels", {
		get: function() {
			return this._kernels;
		},
		set: function(value) {
			if (Array.isArray(value) && value.length > 0) {
				this._kernels = value;
				this._quality = value.length;
				this._blur = Math.max.apply(Math, value);
			} else {
				this._kernels = [0];
				this._quality = 1;
			}
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(KawaseBlurFilter.prototype, "clamp", {
		get: function() {
			return this._clamp;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(KawaseBlurFilter.prototype, "pixelSize", {
		get: function() {
			return this._pixelSize;
		},
		set: function(value) {
			if (typeof value === "number") {
				this._pixelSize.x = value;
				this._pixelSize.y = value;
			} else if (Array.isArray(value)) {
				this._pixelSize.x = value[0];
				this._pixelSize.y = value[1];
			} else if (value instanceof Point) {
				this._pixelSize.x = value.x;
				this._pixelSize.y = value.y;
			} else {
				this._pixelSize.x = 1;
				this._pixelSize.y = 1;
			}
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(KawaseBlurFilter.prototype, "quality", {
		get: function() {
			return this._quality;
		},
		set: function(value) {
			this._quality = Math.max(1, Math.round(value));
			this._generateKernels();
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(KawaseBlurFilter.prototype, "blur", {
		get: function() {
			return this._blur;
		},
		set: function(value) {
			this._blur = value;
			this._generateKernels();
		},
		enumerable: false,
		configurable: true
	});
	return KawaseBlurFilter;
}(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-advanced-bloom_91484dd61ee730cff4d9af25827edf20/node_modules/@pixi/filter-advanced-bloom/dist/filter-advanced-bloom.esm.mjs
/*!
* @pixi/filter-advanced-bloom - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-advanced-bloom is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$31 = function(d, b) {
	extendStatics$31 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$31(d, b);
};
function __extends$31(d, b) {
	extendStatics$31(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$28 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$29 = "\nuniform sampler2D uSampler;\nvarying vec2 vTextureCoord;\n\nuniform float threshold;\n\nvoid main() {\n    vec4 color = texture2D(uSampler, vTextureCoord);\n\n    // A simple & fast algorithm for getting brightness.\n    // It's inaccuracy , but good enought for this feature.\n    float _max = max(max(color.r, color.g), color.b);\n    float _min = min(min(color.r, color.g), color.b);\n    float brightness = (_max + _min) * 0.5;\n\n    if(brightness > threshold) {\n        gl_FragColor = color;\n    } else {\n        gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);\n    }\n}\n";
/**
* Internal filter for AdvancedBloomFilter to get brightness.
* @class
* @private
*/
var ExtractBrightnessFilter = function(_super) {
	__extends$31(ExtractBrightnessFilter, _super);
	/**
	* @param {number} [threshold] - Defines how bright a color needs to be extracted.
	*/
	function ExtractBrightnessFilter(threshold) {
		if (threshold === void 0) threshold = .5;
		var _this = _super.call(this, vertex$28, fragment$29) || this;
		_this.threshold = threshold;
		return _this;
	}
	Object.defineProperty(ExtractBrightnessFilter.prototype, "threshold", {
		get: function() {
			return this.uniforms.threshold;
		},
		set: function(value) {
			this.uniforms.threshold = value;
		},
		enumerable: false,
		configurable: true
	});
	return ExtractBrightnessFilter;
}(Filter);
var fragment$1$1 = "uniform sampler2D uSampler;\nvarying vec2 vTextureCoord;\n\nuniform sampler2D bloomTexture;\nuniform float bloomScale;\nuniform float brightness;\n\nvoid main() {\n    vec4 color = texture2D(uSampler, vTextureCoord);\n    color.rgb *= brightness;\n    vec4 bloomColor = vec4(texture2D(bloomTexture, vTextureCoord).rgb, 0.0);\n    bloomColor.rgb *= bloomScale;\n    gl_FragColor = color + bloomColor;\n}\n";
(function(_super) {
	__extends$31(AdvancedBloomFilter, _super);
	/**
	* @param {object|number} [options] - The optional parameters of advanced bloom filter.
	*                        When options is a number , it will be `options.threshold`.
	* @param {number} [options.threshold=0.5] - Defines how bright a color needs to be to affect bloom.
	* @param {number} [options.bloomScale=1.0] - To adjust the strength of the bloom. Higher values is
	*        more intense brightness.
	* @param {number} [options.brightness=1.0] - The brightness, lower value is more subtle brightness,
	*        higher value is blown-out.
	* @param {number} [options.blur=8] - Sets the strength of the Blur properties simultaneously
	* @param {number} [options.quality=4] - The quality of the Blur filter.
	* @param {number[]} [options.kernels=null] - The kernels of the Blur filter.
	* @param {number|number[]|PIXI.Point} [options.pixelSize=1] - the pixelSize of the Blur filter.
	* @param {number} [options.resolution=PIXI.settings.FILTER_RESOLUTION] - The resolution of the Blur filter.
	*/
	function AdvancedBloomFilter(options) {
		var _this = _super.call(this, vertex$28, fragment$1$1) || this;
		/** To adjust the strength of the bloom. Higher values is more intense brightness. */
		_this.bloomScale = 1;
		/** The brightness, lower value is more subtle brightness, higher value is blown-out. */
		_this.brightness = 1;
		_this._resolution = settings.FILTER_RESOLUTION;
		if (typeof options === "number") options = { threshold: options };
		var opt = Object.assign(AdvancedBloomFilter.defaults, options);
		_this.bloomScale = opt.bloomScale;
		_this.brightness = opt.brightness;
		var kernels = opt.kernels, blur = opt.blur, quality = opt.quality, pixelSize = opt.pixelSize, resolution = opt.resolution;
		_this._extractFilter = new ExtractBrightnessFilter(opt.threshold);
		_this._extractFilter.resolution = resolution;
		_this._blurFilter = kernels ? new KawaseBlurFilter(kernels) : new KawaseBlurFilter(blur, quality);
		_this.pixelSize = pixelSize;
		_this.resolution = resolution;
		return _this;
	}
	/**
	* Override existing apply method in PIXI.Filter
	*
	* @private
	*/
	AdvancedBloomFilter.prototype.apply = function(filterManager, input, output, clear, currentState) {
		var brightTarget = filterManager.getFilterTexture();
		this._extractFilter.apply(filterManager, input, brightTarget, 1, currentState);
		var bloomTarget = filterManager.getFilterTexture();
		this._blurFilter.apply(filterManager, brightTarget, bloomTarget, 1);
		this.uniforms.bloomScale = this.bloomScale;
		this.uniforms.brightness = this.brightness;
		this.uniforms.bloomTexture = bloomTarget;
		filterManager.applyFilter(this, input, output, clear);
		filterManager.returnFilterTexture(bloomTarget);
		filterManager.returnFilterTexture(brightTarget);
	};
	Object.defineProperty(AdvancedBloomFilter.prototype, "resolution", {
		get: function() {
			return this._resolution;
		},
		set: function(value) {
			this._resolution = value;
			if (this._extractFilter) this._extractFilter.resolution = value;
			if (this._blurFilter) this._blurFilter.resolution = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(AdvancedBloomFilter.prototype, "threshold", {
		get: function() {
			return this._extractFilter.threshold;
		},
		set: function(value) {
			this._extractFilter.threshold = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(AdvancedBloomFilter.prototype, "kernels", {
		get: function() {
			return this._blurFilter.kernels;
		},
		set: function(value) {
			this._blurFilter.kernels = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(AdvancedBloomFilter.prototype, "blur", {
		get: function() {
			return this._blurFilter.blur;
		},
		set: function(value) {
			this._blurFilter.blur = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(AdvancedBloomFilter.prototype, "quality", {
		get: function() {
			return this._blurFilter.quality;
		},
		set: function(value) {
			this._blurFilter.quality = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(AdvancedBloomFilter.prototype, "pixelSize", {
		get: function() {
			return this._blurFilter.pixelSize;
		},
		set: function(value) {
			this._blurFilter.pixelSize = value;
		},
		enumerable: false,
		configurable: true
	});
	/** Default construction options. */
	AdvancedBloomFilter.defaults = {
		threshold: .5,
		bloomScale: 1,
		brightness: 1,
		kernels: null,
		blur: 8,
		quality: 4,
		pixelSize: 1,
		resolution: settings.FILTER_RESOLUTION
	};
	return AdvancedBloomFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-ascii@4.2.0_@p_ec8eab35c21d989f53fc4d5f405352db/node_modules/@pixi/filter-ascii/dist/filter-ascii.esm.mjs
/*!
* @pixi/filter-ascii - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-ascii is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$30 = function(d, b) {
	extendStatics$30 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$30(d, b);
};
function __extends$30(d, b) {
	extendStatics$30(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$27 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$28 = "varying vec2 vTextureCoord;\n\nuniform vec4 filterArea;\nuniform float pixelSize;\nuniform sampler2D uSampler;\n\nvec2 mapCoord( vec2 coord )\n{\n    coord *= filterArea.xy;\n    coord += filterArea.zw;\n\n    return coord;\n}\n\nvec2 unmapCoord( vec2 coord )\n{\n    coord -= filterArea.zw;\n    coord /= filterArea.xy;\n\n    return coord;\n}\n\nvec2 pixelate(vec2 coord, vec2 size)\n{\n    return floor( coord / size ) * size;\n}\n\nvec2 getMod(vec2 coord, vec2 size)\n{\n    return mod( coord , size) / size;\n}\n\nfloat character(float n, vec2 p)\n{\n    p = floor(p*vec2(4.0, -4.0) + 2.5);\n\n    if (clamp(p.x, 0.0, 4.0) == p.x)\n    {\n        if (clamp(p.y, 0.0, 4.0) == p.y)\n        {\n            if (int(mod(n/exp2(p.x + 5.0*p.y), 2.0)) == 1) return 1.0;\n        }\n    }\n    return 0.0;\n}\n\nvoid main()\n{\n    vec2 coord = mapCoord(vTextureCoord);\n\n    // get the rounded color..\n    vec2 pixCoord = pixelate(coord, vec2(pixelSize));\n    pixCoord = unmapCoord(pixCoord);\n\n    vec4 color = texture2D(uSampler, pixCoord);\n\n    // determine the character to use\n    float gray = (color.r + color.g + color.b) / 3.0;\n\n    float n =  65536.0;             // .\n    if (gray > 0.2) n = 65600.0;    // :\n    if (gray > 0.3) n = 332772.0;   // *\n    if (gray > 0.4) n = 15255086.0; // o\n    if (gray > 0.5) n = 23385164.0; // &\n    if (gray > 0.6) n = 15252014.0; // 8\n    if (gray > 0.7) n = 13199452.0; // @\n    if (gray > 0.8) n = 11512810.0; // #\n\n    // get the mod..\n    vec2 modd = getMod(coord, vec2(pixelSize));\n\n    gl_FragColor = color * character( n, vec2(-1.0) + modd * 2.0);\n\n}\n";
(function(_super) {
	__extends$30(AsciiFilter, _super);
	/**
	* @param {number} [size=8] - Size of the font
	*/
	function AsciiFilter(size) {
		if (size === void 0) size = 8;
		var _this = _super.call(this, vertex$27, fragment$28) || this;
		_this.size = size;
		return _this;
	}
	Object.defineProperty(AsciiFilter.prototype, "size", {
		get: function() {
			return this.uniforms.pixelSize;
		},
		set: function(value) {
			this.uniforms.pixelSize = value;
		},
		enumerable: false,
		configurable: true
	});
	return AsciiFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-bevel@4.2.0_@p_30012092890182330f4507618768fca0/node_modules/@pixi/filter-bevel/dist/filter-bevel.esm.mjs
/*!
* @pixi/filter-bevel - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-bevel is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$29 = function(d, b) {
	extendStatics$29 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$29(d, b);
};
function __extends$29(d, b) {
	extendStatics$29(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$26 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$27 = "precision mediump float;\n\nvarying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform vec4 filterArea;\n\nuniform float transformX;\nuniform float transformY;\nuniform vec3 lightColor;\nuniform float lightAlpha;\nuniform vec3 shadowColor;\nuniform float shadowAlpha;\n\nvoid main(void) {\n    vec2 transform = vec2(1.0 / filterArea) * vec2(transformX, transformY);\n    vec4 color = texture2D(uSampler, vTextureCoord);\n    float light = texture2D(uSampler, vTextureCoord - transform).a;\n    float shadow = texture2D(uSampler, vTextureCoord + transform).a;\n\n    color.rgb = mix(color.rgb, lightColor, clamp((color.a - light) * lightAlpha, 0.0, 1.0));\n    color.rgb = mix(color.rgb, shadowColor, clamp((color.a - shadow) * shadowAlpha, 0.0, 1.0));\n    gl_FragColor = vec4(color.rgb * color.a, color.a);\n}\n";
(function(_super) {
	__extends$29(BevelFilter, _super);
	/**
	* @param {object} [options] - The optional parameters of the filter.
	* @param {number} [options.rotation = 45] - The angle of the light in degrees.
	* @param {number} [options.thickness = 2] - The tickness of the bevel.
	* @param {number} [options.lightColor = 0xffffff] - Color of the light.
	* @param {number} [options.lightAlpha = 0.7] - Alpha of the light.
	* @param {number} [options.shadowColor = 0x000000] - Color of the shadow.
	* @param {number} [options.shadowAlpha = 0.7] - Alpha of the shadow.
	*/
	function BevelFilter(options) {
		var _this = _super.call(this, vertex$26, fragment$27) || this;
		_this._thickness = 2;
		_this._angle = 0;
		_this.uniforms.lightColor = new Float32Array(3);
		_this.uniforms.shadowColor = new Float32Array(3);
		Object.assign(_this, {
			rotation: 45,
			thickness: 2,
			lightColor: 16777215,
			lightAlpha: .7,
			shadowColor: 0,
			shadowAlpha: .7
		}, options);
		_this.padding = 1;
		return _this;
	}
	/**
	* Update the transform matrix of offset angle.
	* @private
	*/
	BevelFilter.prototype._updateTransform = function() {
		this.uniforms.transformX = this._thickness * Math.cos(this._angle);
		this.uniforms.transformY = this._thickness * Math.sin(this._angle);
	};
	Object.defineProperty(BevelFilter.prototype, "rotation", {
		get: function() {
			return this._angle / DEG_TO_RAD;
		},
		set: function(value) {
			this._angle = value * DEG_TO_RAD;
			this._updateTransform();
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BevelFilter.prototype, "thickness", {
		get: function() {
			return this._thickness;
		},
		set: function(value) {
			this._thickness = value;
			this._updateTransform();
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BevelFilter.prototype, "lightColor", {
		get: function() {
			return rgb2hex(this.uniforms.lightColor);
		},
		set: function(value) {
			hex2rgb(value, this.uniforms.lightColor);
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BevelFilter.prototype, "lightAlpha", {
		get: function() {
			return this.uniforms.lightAlpha;
		},
		set: function(value) {
			this.uniforms.lightAlpha = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BevelFilter.prototype, "shadowColor", {
		get: function() {
			return rgb2hex(this.uniforms.shadowColor);
		},
		set: function(value) {
			hex2rgb(value, this.uniforms.shadowColor);
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BevelFilter.prototype, "shadowAlpha", {
		get: function() {
			return this.uniforms.shadowAlpha;
		},
		set: function(value) {
			this.uniforms.shadowAlpha = value;
		},
		enumerable: false,
		configurable: true
	});
	return BevelFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-alpha@6.5.10_@_34f75dcb4effbe7e796aae43a600200f/node_modules/@pixi/filter-alpha/dist/esm/filter-alpha.mjs
/*!
* @pixi/filter-alpha - v6.5.10
* Compiled Thu, 06 Jul 2023 15:25:11 UTC
*
* @pixi/filter-alpha is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$28 = function(d, b) {
	extendStatics$28 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
	};
	return extendStatics$28(d, b);
};
function __extends$28(d, b) {
	extendStatics$28(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var fragment$26 = "varying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\nuniform float uAlpha;\n\nvoid main(void)\n{\n   gl_FragColor = texture2D(uSampler, vTextureCoord) * uAlpha;\n}\n";
/**
* Simplest filter - applies alpha.
*
* Use this instead of Container's alpha property to avoid visual layering of individual elements.
* AlphaFilter applies alpha evenly across the entire display object and any opaque elements it contains.
* If elements are not opaque, they will blend with each other anyway.
*
* Very handy if you want to use common features of all filters:
*
* 1. Assign a blendMode to this filter, blend all elements inside display object with background.
*
* 2. To use clipping in display coordinates, assign a filterArea to the same container that has this filter.
* @memberof PIXI.filters
*/
var AlphaFilter = function(_super) {
	__extends$28(AlphaFilter, _super);
	/**
	* @param alpha - Amount of alpha from 0 to 1, where 0 is transparent
	*/
	function AlphaFilter(alpha) {
		if (alpha === void 0) alpha = 1;
		var _this = _super.call(this, "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}", fragment$26, { uAlpha: 1 }) || this;
		_this.alpha = alpha;
		return _this;
	}
	Object.defineProperty(AlphaFilter.prototype, "alpha", {
		get: function() {
			return this.uniforms.uAlpha;
		},
		set: function(value) {
			this.uniforms.uAlpha = value;
		},
		enumerable: false,
		configurable: true
	});
	return AlphaFilter;
}(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-blur@6.5.10_@p_f9e26a0a963e942d3fab932543674425/node_modules/@pixi/filter-blur/dist/esm/filter-blur.mjs
/*!
* @pixi/filter-blur - v6.5.10
* Compiled Thu, 06 Jul 2023 15:25:11 UTC
*
* @pixi/filter-blur is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$27 = function(d, b) {
	extendStatics$27 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
	};
	return extendStatics$27(d, b);
};
function __extends$27(d, b) {
	extendStatics$27(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertTemplate = "\n    attribute vec2 aVertexPosition;\n\n    uniform mat3 projectionMatrix;\n\n    uniform float strength;\n\n    varying vec2 vBlurTexCoords[%size%];\n\n    uniform vec4 inputSize;\n    uniform vec4 outputFrame;\n\n    vec4 filterVertexPosition( void )\n    {\n        vec2 position = aVertexPosition * max(outputFrame.zw, vec2(0.)) + outputFrame.xy;\n\n        return vec4((projectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);\n    }\n\n    vec2 filterTextureCoord( void )\n    {\n        return aVertexPosition * (outputFrame.zw * inputSize.zw);\n    }\n\n    void main(void)\n    {\n        gl_Position = filterVertexPosition();\n\n        vec2 textureCoord = filterTextureCoord();\n        %blur%\n    }";
function generateBlurVertSource(kernelSize, x) {
	var halfLength = Math.ceil(kernelSize / 2);
	var vertSource = vertTemplate;
	var blurLoop = "";
	var template;
	if (x) template = "vBlurTexCoords[%index%] =  textureCoord + vec2(%sampleIndex% * strength, 0.0);";
	else template = "vBlurTexCoords[%index%] =  textureCoord + vec2(0.0, %sampleIndex% * strength);";
	for (var i = 0; i < kernelSize; i++) {
		var blur = template.replace("%index%", i.toString());
		blur = blur.replace("%sampleIndex%", i - (halfLength - 1) + ".0");
		blurLoop += blur;
		blurLoop += "\n";
	}
	vertSource = vertSource.replace("%blur%", blurLoop);
	vertSource = vertSource.replace("%size%", kernelSize.toString());
	return vertSource;
}
var GAUSSIAN_VALUES = {
	5: [
		.153388,
		.221461,
		.250301
	],
	7: [
		.071303,
		.131514,
		.189879,
		.214607
	],
	9: [
		.028532,
		.067234,
		.124009,
		.179044,
		.20236
	],
	11: [
		.0093,
		.028002,
		.065984,
		.121703,
		.175713,
		.198596
	],
	13: [
		.002406,
		.009255,
		.027867,
		.065666,
		.121117,
		.174868,
		.197641
	],
	15: [
		489e-6,
		.002403,
		.009246,
		.02784,
		.065602,
		.120999,
		.174697,
		.197448
	]
};
var fragTemplate = [
	"varying vec2 vBlurTexCoords[%size%];",
	"uniform sampler2D uSampler;",
	"void main(void)",
	"{",
	"    gl_FragColor = vec4(0.0);",
	"    %blur%",
	"}"
].join("\n");
function generateBlurFragSource(kernelSize) {
	var kernel = GAUSSIAN_VALUES[kernelSize];
	var halfLength = kernel.length;
	var fragSource = fragTemplate;
	var blurLoop = "";
	var template = "gl_FragColor += texture2D(uSampler, vBlurTexCoords[%index%]) * %value%;";
	var value;
	for (var i = 0; i < kernelSize; i++) {
		var blur = template.replace("%index%", i.toString());
		value = i;
		if (i >= halfLength) value = kernelSize - i - 1;
		blur = blur.replace("%value%", kernel[value].toString());
		blurLoop += blur;
		blurLoop += "\n";
	}
	fragSource = fragSource.replace("%blur%", blurLoop);
	fragSource = fragSource.replace("%size%", kernelSize.toString());
	return fragSource;
}
/**
* The BlurFilterPass applies a horizontal or vertical Gaussian blur to an object.
* @memberof PIXI.filters
*/
var BlurFilterPass = function(_super) {
	__extends$27(BlurFilterPass, _super);
	/**
	* @param horizontal - Do pass along the x-axis (`true`) or y-axis (`false`).
	* @param strength - The strength of the blur filter.
	* @param quality - The quality of the blur filter.
	* @param resolution - The resolution of the blur filter.
	* @param kernelSize - The kernelSize of the blur filter.Options: 5, 7, 9, 11, 13, 15.
	*/
	function BlurFilterPass(horizontal, strength, quality, resolution, kernelSize) {
		if (strength === void 0) strength = 8;
		if (quality === void 0) quality = 4;
		if (resolution === void 0) resolution = settings.FILTER_RESOLUTION;
		if (kernelSize === void 0) kernelSize = 5;
		var _this = this;
		var vertSrc = generateBlurVertSource(kernelSize, horizontal);
		var fragSrc = generateBlurFragSource(kernelSize);
		_this = _super.call(this, vertSrc, fragSrc) || this;
		_this.horizontal = horizontal;
		_this.resolution = resolution;
		_this._quality = 0;
		_this.quality = quality;
		_this.blur = strength;
		return _this;
	}
	/**
	* Applies the filter.
	* @param filterManager - The manager.
	* @param input - The input target.
	* @param output - The output target.
	* @param clearMode - How to clear
	*/
	BlurFilterPass.prototype.apply = function(filterManager, input, output, clearMode) {
		if (output) if (this.horizontal) this.uniforms.strength = 1 / output.width * (output.width / input.width);
		else this.uniforms.strength = 1 / output.height * (output.height / input.height);
		else if (this.horizontal) this.uniforms.strength = 1 / filterManager.renderer.width * (filterManager.renderer.width / input.width);
		else this.uniforms.strength = 1 / filterManager.renderer.height * (filterManager.renderer.height / input.height);
		this.uniforms.strength *= this.strength;
		this.uniforms.strength /= this.passes;
		if (this.passes === 1) filterManager.applyFilter(this, input, output, clearMode);
		else {
			var renderTarget = filterManager.getFilterTexture();
			var renderer = filterManager.renderer;
			var flip = input;
			var flop = renderTarget;
			this.state.blend = false;
			filterManager.applyFilter(this, flip, flop, CLEAR_MODES.CLEAR);
			for (var i = 1; i < this.passes - 1; i++) {
				filterManager.bindAndClear(flip, CLEAR_MODES.BLIT);
				this.uniforms.uSampler = flop;
				var temp = flop;
				flop = flip;
				flip = temp;
				renderer.shader.bind(this);
				renderer.geometry.draw(5);
			}
			this.state.blend = true;
			filterManager.applyFilter(this, flop, output, clearMode);
			filterManager.returnFilterTexture(renderTarget);
		}
	};
	Object.defineProperty(BlurFilterPass.prototype, "blur", {
		get: function() {
			return this.strength;
		},
		set: function(value) {
			this.padding = 1 + Math.abs(value) * 2;
			this.strength = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BlurFilterPass.prototype, "quality", {
		get: function() {
			return this._quality;
		},
		set: function(value) {
			this._quality = value;
			this.passes = value;
		},
		enumerable: false,
		configurable: true
	});
	return BlurFilterPass;
}(Filter);
(function(_super) {
	__extends$27(BlurFilter, _super);
	/**
	* @param strength - The strength of the blur filter.
	* @param quality - The quality of the blur filter.
	* @param [resolution=PIXI.settings.FILTER_RESOLUTION] - The resolution of the blur filter.
	* @param kernelSize - The kernelSize of the blur filter.Options: 5, 7, 9, 11, 13, 15.
	*/
	function BlurFilter(strength, quality, resolution, kernelSize) {
		if (strength === void 0) strength = 8;
		if (quality === void 0) quality = 4;
		if (resolution === void 0) resolution = settings.FILTER_RESOLUTION;
		if (kernelSize === void 0) kernelSize = 5;
		var _this = _super.call(this) || this;
		_this.blurXFilter = new BlurFilterPass(true, strength, quality, resolution, kernelSize);
		_this.blurYFilter = new BlurFilterPass(false, strength, quality, resolution, kernelSize);
		_this.resolution = resolution;
		_this.quality = quality;
		_this.blur = strength;
		_this.repeatEdgePixels = false;
		return _this;
	}
	/**
	* Applies the filter.
	* @param filterManager - The manager.
	* @param input - The input target.
	* @param output - The output target.
	* @param clearMode - How to clear
	*/
	BlurFilter.prototype.apply = function(filterManager, input, output, clearMode) {
		var xStrength = Math.abs(this.blurXFilter.strength);
		var yStrength = Math.abs(this.blurYFilter.strength);
		if (xStrength && yStrength) {
			var renderTarget = filterManager.getFilterTexture();
			this.blurXFilter.apply(filterManager, input, renderTarget, CLEAR_MODES.CLEAR);
			this.blurYFilter.apply(filterManager, renderTarget, output, clearMode);
			filterManager.returnFilterTexture(renderTarget);
		} else if (yStrength) this.blurYFilter.apply(filterManager, input, output, clearMode);
		else this.blurXFilter.apply(filterManager, input, output, clearMode);
	};
	BlurFilter.prototype.updatePadding = function() {
		if (this._repeatEdgePixels) this.padding = 0;
		else this.padding = Math.max(Math.abs(this.blurXFilter.strength), Math.abs(this.blurYFilter.strength)) * 2;
	};
	Object.defineProperty(BlurFilter.prototype, "blur", {
		get: function() {
			return this.blurXFilter.blur;
		},
		set: function(value) {
			this.blurXFilter.blur = this.blurYFilter.blur = value;
			this.updatePadding();
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BlurFilter.prototype, "quality", {
		get: function() {
			return this.blurXFilter.quality;
		},
		set: function(value) {
			this.blurXFilter.quality = this.blurYFilter.quality = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BlurFilter.prototype, "blurX", {
		get: function() {
			return this.blurXFilter.blur;
		},
		set: function(value) {
			this.blurXFilter.blur = value;
			this.updatePadding();
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BlurFilter.prototype, "blurY", {
		get: function() {
			return this.blurYFilter.blur;
		},
		set: function(value) {
			this.blurYFilter.blur = value;
			this.updatePadding();
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BlurFilter.prototype, "blendMode", {
		get: function() {
			return this.blurYFilter.blendMode;
		},
		set: function(value) {
			this.blurYFilter.blendMode = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BlurFilter.prototype, "repeatEdgePixels", {
		get: function() {
			return this._repeatEdgePixels;
		},
		set: function(value) {
			this._repeatEdgePixels = value;
			this.updatePadding();
		},
		enumerable: false,
		configurable: true
	});
	return BlurFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-bloom@4.2.0_84172d5a9c3f97ab2b843c48c30bfc44/node_modules/@pixi/filter-bloom/dist/filter-bloom.esm.mjs
/*!
* @pixi/filter-bloom - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-bloom is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$26 = function(d, b) {
	extendStatics$26 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$26(d, b);
};
function __extends$26(d, b) {
	extendStatics$26(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
(function(_super) {
	__extends$26(BloomFilter, _super);
	/**
	* @param {number|PIXI.Point|number[]} [blur=2] - Sets the strength of both the blurX and blurY properties simultaneously
	* @param {number} [quality=4] - The quality of the blurX & blurY filter.
	* @param {number} [resolution=PIXI.settings.FILTER_RESOLUTION] - The resolution of the blurX & blurY filter.
	* @param {number} [kernelSize=5] - The kernelSize of the blurX & blurY filter.Options: 5, 7, 9, 11, 13, 15.
	*/
	function BloomFilter(blur, quality, resolution, kernelSize) {
		if (blur === void 0) blur = 2;
		if (quality === void 0) quality = 4;
		if (resolution === void 0) resolution = settings.FILTER_RESOLUTION;
		if (kernelSize === void 0) kernelSize = 5;
		var _this = _super.call(this) || this;
		var blurX;
		var blurY;
		if (typeof blur === "number") {
			blurX = blur;
			blurY = blur;
		} else if (blur instanceof Point) {
			blurX = blur.x;
			blurY = blur.y;
		} else if (Array.isArray(blur)) {
			blurX = blur[0];
			blurY = blur[1];
		}
		_this.blurXFilter = new BlurFilterPass(true, blurX, quality, resolution, kernelSize);
		_this.blurYFilter = new BlurFilterPass(false, blurY, quality, resolution, kernelSize);
		_this.blurYFilter.blendMode = BLEND_MODES.SCREEN;
		_this.defaultFilter = new AlphaFilter();
		return _this;
	}
	BloomFilter.prototype.apply = function(filterManager, input, output, clear) {
		var renderTarget = filterManager.getFilterTexture();
		this.defaultFilter.apply(filterManager, input, output, clear);
		this.blurXFilter.apply(filterManager, input, renderTarget, 1);
		this.blurYFilter.apply(filterManager, renderTarget, output, 0);
		filterManager.returnFilterTexture(renderTarget);
	};
	Object.defineProperty(BloomFilter.prototype, "blur", {
		get: function() {
			return this.blurXFilter.blur;
		},
		set: function(value) {
			this.blurXFilter.blur = this.blurYFilter.blur = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BloomFilter.prototype, "blurX", {
		get: function() {
			return this.blurXFilter.blur;
		},
		set: function(value) {
			this.blurXFilter.blur = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BloomFilter.prototype, "blurY", {
		get: function() {
			return this.blurYFilter.blur;
		},
		set: function(value) {
			this.blurYFilter.blur = value;
		},
		enumerable: false,
		configurable: true
	});
	return BloomFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-bulge-pinch@4._e160d07abce2b7054eb37fcb26b11ede/node_modules/@pixi/filter-bulge-pinch/dist/filter-bulge-pinch.esm.mjs
/*!
* @pixi/filter-bulge-pinch - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-bulge-pinch is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$25 = function(d, b) {
	extendStatics$25 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$25(d, b);
};
function __extends$25(d, b) {
	extendStatics$25(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$25 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$25 = "uniform float radius;\nuniform float strength;\nuniform vec2 center;\nuniform sampler2D uSampler;\nvarying vec2 vTextureCoord;\n\nuniform vec4 filterArea;\nuniform vec4 filterClamp;\nuniform vec2 dimensions;\n\nvoid main()\n{\n    vec2 coord = vTextureCoord * filterArea.xy;\n    coord -= center * dimensions.xy;\n    float distance = length(coord);\n    if (distance < radius) {\n        float percent = distance / radius;\n        if (strength > 0.0) {\n            coord *= mix(1.0, smoothstep(0.0, radius / distance, percent), strength * 0.75);\n        } else {\n            coord *= mix(1.0, pow(percent, 1.0 + strength * 0.75) * radius / distance, 1.0 - percent);\n        }\n    }\n    coord += center * dimensions.xy;\n    coord /= filterArea.xy;\n    vec2 clampedCoord = clamp(coord, filterClamp.xy, filterClamp.zw);\n    vec4 color = texture2D(uSampler, clampedCoord);\n    if (coord != clampedCoord) {\n        color *= max(0.0, 1.0 - length(coord - clampedCoord));\n    }\n\n    gl_FragColor = color;\n}\n";
(function(_super) {
	__extends$25(BulgePinchFilter, _super);
	/**
	* @param {object} [options] - Options to use for filter.
	* @param {PIXI.Point|Array<number>} [options.center=[0,0]] - The x and y coordinates of the center
	*        of the circle of effect.
	* @param {number} [options.radius=100] - The radius of the circle of effect.
	* @param {number} [options.strength=1] - -1 to 1 (-1 is strong pinch, 0 is no effect, 1 is strong bulge)
	*/
	function BulgePinchFilter(options) {
		var _this = _super.call(this, vertex$25, fragment$25) || this;
		_this.uniforms.dimensions = new Float32Array(2);
		Object.assign(_this, BulgePinchFilter.defaults, options);
		return _this;
	}
	BulgePinchFilter.prototype.apply = function(filterManager, input, output, clear) {
		var _a = input.filterFrame, width = _a.width, height = _a.height;
		this.uniforms.dimensions[0] = width;
		this.uniforms.dimensions[1] = height;
		filterManager.applyFilter(this, input, output, clear);
	};
	Object.defineProperty(BulgePinchFilter.prototype, "radius", {
		get: function() {
			return this.uniforms.radius;
		},
		set: function(value) {
			this.uniforms.radius = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BulgePinchFilter.prototype, "strength", {
		get: function() {
			return this.uniforms.strength;
		},
		set: function(value) {
			this.uniforms.strength = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(BulgePinchFilter.prototype, "center", {
		get: function() {
			return this.uniforms.center;
		},
		set: function(value) {
			this.uniforms.center = value;
		},
		enumerable: false,
		configurable: true
	});
	/** Default constructor options. */
	BulgePinchFilter.defaults = {
		center: [.5, .5],
		radius: 100,
		strength: 1
	};
	return BulgePinchFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-color-map@4.2._a67ff8698bf6093ec2e54d01c5af865b/node_modules/@pixi/filter-color-map/dist/filter-color-map.esm.mjs
/*!
* @pixi/filter-color-map - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-color-map is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$24 = function(d, b) {
	extendStatics$24 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$24(d, b);
};
function __extends$24(d, b) {
	extendStatics$24(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$24 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$24 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform sampler2D colorMap;\nuniform float _mix;\nuniform float _size;\nuniform float _sliceSize;\nuniform float _slicePixelSize;\nuniform float _sliceInnerSize;\nvoid main() {\n    vec4 color = texture2D(uSampler, vTextureCoord.xy);\n\n    vec4 adjusted;\n    if (color.a > 0.0) {\n        color.rgb /= color.a;\n        float innerWidth = _size - 1.0;\n        float zSlice0 = min(floor(color.b * innerWidth), innerWidth);\n        float zSlice1 = min(zSlice0 + 1.0, innerWidth);\n        float xOffset = _slicePixelSize * 0.5 + color.r * _sliceInnerSize;\n        float s0 = xOffset + (zSlice0 * _sliceSize);\n        float s1 = xOffset + (zSlice1 * _sliceSize);\n        float yOffset = _sliceSize * 0.5 + color.g * (1.0 - _sliceSize);\n        vec4 slice0Color = texture2D(colorMap, vec2(s0,yOffset));\n        vec4 slice1Color = texture2D(colorMap, vec2(s1,yOffset));\n        float zOffset = fract(color.b * innerWidth);\n        adjusted = mix(slice0Color, slice1Color, zOffset);\n\n        color.rgb *= color.a;\n    }\n    gl_FragColor = vec4(mix(color, adjusted, _mix).rgb, color.a);\n\n}";
(function(_super) {
	__extends$24(ColorMapFilter, _super);
	/**
	* @param {HTMLImageElement|HTMLCanvasElement|PIXI.BaseTexture|PIXI.Texture} [colorMap] - The
	*        colorMap texture of the filter.
	* @param {boolean} [nearest=false] - Whether use NEAREST for colorMap texture.
	* @param {number} [mix=1] - The mix from 0 to 1, where 0 is the original image and 1 is the color mapped image.
	*/
	function ColorMapFilter(colorMap, nearest, mix) {
		if (nearest === void 0) nearest = false;
		if (mix === void 0) mix = 1;
		var _this = _super.call(this, vertex$24, fragment$24) || this;
		/** The mix from 0 to 1, where 0 is the original image and 1 is the color mapped image. */
		_this.mix = 1;
		_this._size = 0;
		_this._sliceSize = 0;
		_this._slicePixelSize = 0;
		_this._sliceInnerSize = 0;
		_this._nearest = false;
		_this._scaleMode = null;
		_this._colorMap = null;
		_this._scaleMode = null;
		_this.nearest = nearest;
		_this.mix = mix;
		_this.colorMap = colorMap;
		return _this;
	}
	/**
	* Override existing apply method in PIXI.Filter
	* @private
	*/
	ColorMapFilter.prototype.apply = function(filterManager, input, output, clear) {
		this.uniforms._mix = this.mix;
		filterManager.applyFilter(this, input, output, clear);
	};
	Object.defineProperty(ColorMapFilter.prototype, "colorSize", {
		get: function() {
			return this._size;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ColorMapFilter.prototype, "colorMap", {
		get: function() {
			return this._colorMap;
		},
		set: function(colorMap) {
			var _a;
			if (!colorMap) return;
			if (!(colorMap instanceof Texture)) colorMap = Texture.from(colorMap);
			if ((_a = colorMap) === null || _a === void 0 ? void 0 : _a.baseTexture) {
				colorMap.baseTexture.scaleMode = this._scaleMode;
				colorMap.baseTexture.mipmap = MIPMAP_MODES.OFF;
				this._size = colorMap.height;
				this._sliceSize = 1 / this._size;
				this._slicePixelSize = this._sliceSize / this._size;
				this._sliceInnerSize = this._slicePixelSize * (this._size - 1);
				this.uniforms._size = this._size;
				this.uniforms._sliceSize = this._sliceSize;
				this.uniforms._slicePixelSize = this._slicePixelSize;
				this.uniforms._sliceInnerSize = this._sliceInnerSize;
				this.uniforms.colorMap = colorMap;
			}
			this._colorMap = colorMap;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ColorMapFilter.prototype, "nearest", {
		get: function() {
			return this._nearest;
		},
		set: function(nearest) {
			this._nearest = nearest;
			this._scaleMode = nearest ? SCALE_MODES.NEAREST : SCALE_MODES.LINEAR;
			var texture = this._colorMap;
			if (texture && texture.baseTexture) {
				texture.baseTexture._glTextures = {};
				texture.baseTexture.scaleMode = this._scaleMode;
				texture.baseTexture.mipmap = MIPMAP_MODES.OFF;
				texture._updateID++;
				texture.baseTexture.emit("update", texture.baseTexture);
			}
		},
		enumerable: false,
		configurable: true
	});
	/**
	* If the colorMap is based on canvas , and the content of canvas has changed,
	*   then call `updateColorMap` for update texture.
	*/
	ColorMapFilter.prototype.updateColorMap = function() {
		var texture = this._colorMap;
		if (texture && texture.baseTexture) {
			texture._updateID++;
			texture.baseTexture.emit("update", texture.baseTexture);
			this.colorMap = texture;
		}
	};
	/**
	* Destroys this filter
	*
	* @param {boolean} [destroyBase=false] - Whether to destroy the base texture of colorMap as well
	*/
	ColorMapFilter.prototype.destroy = function(destroyBase) {
		if (destroyBase === void 0) destroyBase = false;
		if (this._colorMap) this._colorMap.destroy(destroyBase);
		_super.prototype.destroy.call(this);
	};
	return ColorMapFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-color-overlay@_5baa5e6c30e91611282d9af33a5f9de9/node_modules/@pixi/filter-color-overlay/dist/filter-color-overlay.esm.mjs
/*!
* @pixi/filter-color-overlay - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-color-overlay is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$23 = function(d, b) {
	extendStatics$23 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$23(d, b);
};
function __extends$23(d, b) {
	extendStatics$23(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$23 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$23 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform vec3 color;\nuniform float alpha;\n\nvoid main(void) {\n    vec4 currentColor = texture2D(uSampler, vTextureCoord);\n    gl_FragColor = vec4(mix(currentColor.rgb, color.rgb, currentColor.a * alpha), currentColor.a);\n}\n";
(function(_super) {
	__extends$23(ColorOverlayFilter, _super);
	/**
	* @param {number|Array<number>} [color=0x000000] - The resulting color, as a 3 component RGB e.g. [1.0, 0.5, 1.0]
	* @param {number} [alpha=1] - The alpha value of the color
	*/
	function ColorOverlayFilter(color, alpha) {
		if (color === void 0) color = 0;
		if (alpha === void 0) alpha = 1;
		var _this = _super.call(this, vertex$23, fragment$23) || this;
		_this._color = 0;
		_this._alpha = 1;
		_this.uniforms.color = new Float32Array(3);
		_this.color = color;
		_this.alpha = alpha;
		return _this;
	}
	Object.defineProperty(ColorOverlayFilter.prototype, "color", {
		get: function() {
			return this._color;
		},
		set: function(value) {
			var arr = this.uniforms.color;
			if (typeof value === "number") {
				hex2rgb(value, arr);
				this._color = value;
			} else {
				arr[0] = value[0];
				arr[1] = value[1];
				arr[2] = value[2];
				this._color = rgb2hex(arr);
			}
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ColorOverlayFilter.prototype, "alpha", {
		get: function() {
			return this._alpha;
		},
		set: function(value) {
			this.uniforms.alpha = value;
			this._alpha = value;
		},
		enumerable: false,
		configurable: true
	});
	return ColorOverlayFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-color-replace@_28c8f29e9860e50e66f62f8899408b50/node_modules/@pixi/filter-color-replace/dist/filter-color-replace.esm.mjs
/*!
* @pixi/filter-color-replace - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-color-replace is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$22 = function(d, b) {
	extendStatics$22 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$22(d, b);
};
function __extends$22(d, b) {
	extendStatics$22(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$22 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$22 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform vec3 originalColor;\nuniform vec3 newColor;\nuniform float epsilon;\nvoid main(void) {\n    vec4 currentColor = texture2D(uSampler, vTextureCoord);\n    vec3 colorDiff = originalColor - (currentColor.rgb / max(currentColor.a, 0.0000000001));\n    float colorDistance = length(colorDiff);\n    float doReplace = step(colorDistance, epsilon);\n    gl_FragColor = vec4(mix(currentColor.rgb, (newColor + colorDiff) * currentColor.a, doReplace), currentColor.a);\n}\n";
(function(_super) {
	__extends$22(ColorReplaceFilter, _super);
	/**
	* @param {number|Array<number>|Float32Array} [originalColor=0xFF0000] - The color that will be changed,
	*        as a 3 component RGB e.g. `[1.0, 1.0, 1.0]`
	* @param {number|Array<number>|Float32Array} [newColor=0x000000] - The resulting color, as a 3 component
	*        RGB e.g. `[1.0, 0.5, 1.0]`
	* @param {number} [epsilon=0.4] - Tolerance/sensitivity of the floating-point comparison between colors
	*        (lower = more exact, higher = more inclusive)
	*/
	function ColorReplaceFilter(originalColor, newColor, epsilon) {
		if (originalColor === void 0) originalColor = 16711680;
		if (newColor === void 0) newColor = 0;
		if (epsilon === void 0) epsilon = .4;
		var _this = _super.call(this, vertex$22, fragment$22) || this;
		_this._originalColor = 16711680;
		_this._newColor = 0;
		_this.uniforms.originalColor = new Float32Array(3);
		_this.uniforms.newColor = new Float32Array(3);
		_this.originalColor = originalColor;
		_this.newColor = newColor;
		_this.epsilon = epsilon;
		return _this;
	}
	Object.defineProperty(ColorReplaceFilter.prototype, "originalColor", {
		get: function() {
			return this._originalColor;
		},
		set: function(value) {
			var arr = this.uniforms.originalColor;
			if (typeof value === "number") {
				hex2rgb(value, arr);
				this._originalColor = value;
			} else {
				arr[0] = value[0];
				arr[1] = value[1];
				arr[2] = value[2];
				this._originalColor = rgb2hex(arr);
			}
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ColorReplaceFilter.prototype, "newColor", {
		get: function() {
			return this._newColor;
		},
		set: function(value) {
			var arr = this.uniforms.newColor;
			if (typeof value === "number") {
				hex2rgb(value, arr);
				this._newColor = value;
			} else {
				arr[0] = value[0];
				arr[1] = value[1];
				arr[2] = value[2];
				this._newColor = rgb2hex(arr);
			}
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ColorReplaceFilter.prototype, "epsilon", {
		get: function() {
			return this.uniforms.epsilon;
		},
		set: function(value) {
			this.uniforms.epsilon = value;
		},
		enumerable: false,
		configurable: true
	});
	return ColorReplaceFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-convolution@4._b2e2fad1b4c564931780237a003f74ed/node_modules/@pixi/filter-convolution/dist/filter-convolution.esm.mjs
/*!
* @pixi/filter-convolution - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-convolution is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$21 = function(d, b) {
	extendStatics$21 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$21(d, b);
};
function __extends$21(d, b) {
	extendStatics$21(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$21 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$21 = "precision mediump float;\n\nvarying mediump vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\nuniform vec2 texelSize;\nuniform float matrix[9];\n\nvoid main(void)\n{\n   vec4 c11 = texture2D(uSampler, vTextureCoord - texelSize); // top left\n   vec4 c12 = texture2D(uSampler, vec2(vTextureCoord.x, vTextureCoord.y - texelSize.y)); // top center\n   vec4 c13 = texture2D(uSampler, vec2(vTextureCoord.x + texelSize.x, vTextureCoord.y - texelSize.y)); // top right\n\n   vec4 c21 = texture2D(uSampler, vec2(vTextureCoord.x - texelSize.x, vTextureCoord.y)); // mid left\n   vec4 c22 = texture2D(uSampler, vTextureCoord); // mid center\n   vec4 c23 = texture2D(uSampler, vec2(vTextureCoord.x + texelSize.x, vTextureCoord.y)); // mid right\n\n   vec4 c31 = texture2D(uSampler, vec2(vTextureCoord.x - texelSize.x, vTextureCoord.y + texelSize.y)); // bottom left\n   vec4 c32 = texture2D(uSampler, vec2(vTextureCoord.x, vTextureCoord.y + texelSize.y)); // bottom center\n   vec4 c33 = texture2D(uSampler, vTextureCoord + texelSize); // bottom right\n\n   gl_FragColor =\n       c11 * matrix[0] + c12 * matrix[1] + c13 * matrix[2] +\n       c21 * matrix[3] + c22 * matrix[4] + c23 * matrix[5] +\n       c31 * matrix[6] + c32 * matrix[7] + c33 * matrix[8];\n\n   gl_FragColor.a = c22.a;\n}\n";
(function(_super) {
	__extends$21(ConvolutionFilter, _super);
	/**
	* @param {number[]} [matrix=[0,0,0,0,0,0,0,0,0]] - An array of values used for matrix transformation.
	*        Specified as a 9 point Array.
	* @param {number} [width=200] - Width of the object you are transforming
	* @param {number} [height=200] - Height of the object you are transforming
	*/
	function ConvolutionFilter(matrix, width, height) {
		if (width === void 0) width = 200;
		if (height === void 0) height = 200;
		var _this = _super.call(this, vertex$21, fragment$21) || this;
		_this.uniforms.texelSize = new Float32Array(2);
		_this.uniforms.matrix = new Float32Array(9);
		if (matrix !== void 0) _this.matrix = matrix;
		_this.width = width;
		_this.height = height;
		return _this;
	}
	Object.defineProperty(ConvolutionFilter.prototype, "matrix", {
		get: function() {
			return this.uniforms.matrix;
		},
		set: function(matrix) {
			var _this = this;
			matrix.forEach(function(v, i) {
				_this.uniforms.matrix[i] = v;
			});
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ConvolutionFilter.prototype, "width", {
		get: function() {
			return 1 / this.uniforms.texelSize[0];
		},
		set: function(value) {
			this.uniforms.texelSize[0] = 1 / value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ConvolutionFilter.prototype, "height", {
		get: function() {
			return 1 / this.uniforms.texelSize[1];
		},
		set: function(value) {
			this.uniforms.texelSize[1] = 1 / value;
		},
		enumerable: false,
		configurable: true
	});
	return ConvolutionFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-cross-hatch@4._ebd3e55518419dd3148441fe30f070cd/node_modules/@pixi/filter-cross-hatch/dist/filter-cross-hatch.esm.mjs
/*!
* @pixi/filter-cross-hatch - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-cross-hatch is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$20 = function(d, b) {
	extendStatics$20 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$20(d, b);
};
function __extends$20(d, b) {
	extendStatics$20(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$20 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$20 = "precision mediump float;\n\nvarying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\n\nvoid main(void)\n{\n    float lum = length(texture2D(uSampler, vTextureCoord.xy).rgb);\n\n    gl_FragColor = vec4(1.0, 1.0, 1.0, 1.0);\n\n    if (lum < 1.00)\n    {\n        if (mod(gl_FragCoord.x + gl_FragCoord.y, 10.0) == 0.0)\n        {\n            gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);\n        }\n    }\n\n    if (lum < 0.75)\n    {\n        if (mod(gl_FragCoord.x - gl_FragCoord.y, 10.0) == 0.0)\n        {\n            gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);\n        }\n    }\n\n    if (lum < 0.50)\n    {\n        if (mod(gl_FragCoord.x + gl_FragCoord.y - 5.0, 10.0) == 0.0)\n        {\n            gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);\n        }\n    }\n\n    if (lum < 0.3)\n    {\n        if (mod(gl_FragCoord.x - gl_FragCoord.y - 5.0, 10.0) == 0.0)\n        {\n            gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);\n        }\n    }\n}\n";
(function(_super) {
	__extends$20(CrossHatchFilter, _super);
	function CrossHatchFilter() {
		return _super.call(this, vertex$20, fragment$20) || this;
	}
	return CrossHatchFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-crt@4.2.0_@pix_0c52d279edb5c2dcff6782ca3571f821/node_modules/@pixi/filter-crt/dist/filter-crt.esm.mjs
/*!
* @pixi/filter-crt - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-crt is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$19 = function(d, b) {
	extendStatics$19 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$19(d, b);
};
function __extends$19(d, b) {
	extendStatics$19(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$19 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$19 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform vec4 filterArea;\nuniform vec2 dimensions;\n\nconst float SQRT_2 = 1.414213;\n\nconst float light = 1.0;\n\nuniform float curvature;\nuniform float lineWidth;\nuniform float lineContrast;\nuniform bool verticalLine;\nuniform float noise;\nuniform float noiseSize;\n\nuniform float vignetting;\nuniform float vignettingAlpha;\nuniform float vignettingBlur;\n\nuniform float seed;\nuniform float time;\n\nfloat rand(vec2 co) {\n    return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);\n}\n\nvoid main(void)\n{\n    vec2 pixelCoord = vTextureCoord.xy * filterArea.xy;\n    vec2 dir = vec2(vTextureCoord.xy * filterArea.xy / dimensions - vec2(0.5, 0.5));\n    \n    gl_FragColor = texture2D(uSampler, vTextureCoord);\n    vec3 rgb = gl_FragColor.rgb;\n\n    if (noise > 0.0 && noiseSize > 0.0)\n    {\n        pixelCoord.x = floor(pixelCoord.x / noiseSize);\n        pixelCoord.y = floor(pixelCoord.y / noiseSize);\n        float _noise = rand(pixelCoord * noiseSize * seed) - 0.5;\n        rgb += _noise * noise;\n    }\n\n    if (lineWidth > 0.0)\n    {\n        float _c = curvature > 0. ? curvature : 1.;\n        float k = curvature > 0. ?(length(dir * dir) * 0.25 * _c * _c + 0.935 * _c) : 1.;\n        vec2 uv = dir * k;\n\n        float v = (verticalLine ? uv.x * dimensions.x : uv.y * dimensions.y) * min(1.0, 2.0 / lineWidth ) / _c;\n        float j = 1. + cos(v * 1.2 - time) * 0.5 * lineContrast;\n        rgb *= j;\n        float segment = verticalLine ? mod((dir.x + .5) * dimensions.x, 4.) : mod((dir.y + .5) * dimensions.y, 4.);\n        rgb *= 0.99 + ceil(segment) * 0.015;\n    }\n\n    if (vignetting > 0.0)\n    {\n        float outter = SQRT_2 - vignetting * SQRT_2;\n        float darker = clamp((outter - length(dir) * SQRT_2) / ( 0.00001 + vignettingBlur * SQRT_2), 0.0, 1.0);\n        rgb *= darker + (1.0 - darker) * (1.0 - vignettingAlpha);\n    }\n\n    gl_FragColor.rgb = rgb;\n}\n";
(function(_super) {
	__extends$19(CRTFilter, _super);
	/**
	* @param {object} [options] - The optional parameters of CRT effect
	* @param {number} [options.curvature=1.0] - Bent of interlaced lines, higher value means more bend
	* @param {number} [options.lineWidth=1.0] - Width of the interlaced lines
	* @param {number} [options.lineContrast=0.25] - Contrast of interlaced lines
	* @param {number} [options.verticalLine=false] - `true` is vertical lines, `false` is horizontal
	* @param {number} [options.noise=0.3] - Opacity/intensity of the noise effect between `0` and `1`
	* @param {number} [options.noiseSize=1.0] - The size of the noise particles
	* @param {number} [options.seed=0] - A seed value to apply to the random noise generation
	* @param {number} [options.vignetting=0.3] - The radius of the vignette effect, smaller
	*        values produces a smaller vignette
	* @param {number} [options.vignettingAlpha=1.0] - Amount of opacity of vignette
	* @param {number} [options.vignettingBlur=0.3] - Blur intensity of the vignette
	* @param {number} [options.time=0] - For animating interlaced lines
	*/
	function CRTFilter(options) {
		var _this = _super.call(this, vertex$19, fragment$19) || this;
		/** For animating interlaced lines */
		_this.time = 0;
		/** A seed value to apply to the random noise generation */
		_this.seed = 0;
		_this.uniforms.dimensions = new Float32Array(2);
		Object.assign(_this, CRTFilter.defaults, options);
		return _this;
	}
	/**
	* Override existing apply method in PIXI.Filter
	* @private
	*/
	CRTFilter.prototype.apply = function(filterManager, input, output, clear) {
		var _a = input.filterFrame, width = _a.width, height = _a.height;
		this.uniforms.dimensions[0] = width;
		this.uniforms.dimensions[1] = height;
		this.uniforms.seed = this.seed;
		this.uniforms.time = this.time;
		filterManager.applyFilter(this, input, output, clear);
	};
	Object.defineProperty(CRTFilter.prototype, "curvature", {
		get: function() {
			return this.uniforms.curvature;
		},
		set: function(value) {
			this.uniforms.curvature = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(CRTFilter.prototype, "lineWidth", {
		get: function() {
			return this.uniforms.lineWidth;
		},
		set: function(value) {
			this.uniforms.lineWidth = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(CRTFilter.prototype, "lineContrast", {
		get: function() {
			return this.uniforms.lineContrast;
		},
		set: function(value) {
			this.uniforms.lineContrast = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(CRTFilter.prototype, "verticalLine", {
		get: function() {
			return this.uniforms.verticalLine;
		},
		set: function(value) {
			this.uniforms.verticalLine = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(CRTFilter.prototype, "noise", {
		get: function() {
			return this.uniforms.noise;
		},
		set: function(value) {
			this.uniforms.noise = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(CRTFilter.prototype, "noiseSize", {
		get: function() {
			return this.uniforms.noiseSize;
		},
		set: function(value) {
			this.uniforms.noiseSize = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(CRTFilter.prototype, "vignetting", {
		get: function() {
			return this.uniforms.vignetting;
		},
		set: function(value) {
			this.uniforms.vignetting = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(CRTFilter.prototype, "vignettingAlpha", {
		get: function() {
			return this.uniforms.vignettingAlpha;
		},
		set: function(value) {
			this.uniforms.vignettingAlpha = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(CRTFilter.prototype, "vignettingBlur", {
		get: function() {
			return this.uniforms.vignettingBlur;
		},
		set: function(value) {
			this.uniforms.vignettingBlur = value;
		},
		enumerable: false,
		configurable: true
	});
	/** Default constructor options */
	CRTFilter.defaults = {
		curvature: 1,
		lineWidth: 1,
		lineContrast: .25,
		verticalLine: false,
		noise: 0,
		noiseSize: 1,
		seed: 0,
		vignetting: .3,
		vignettingAlpha: 1,
		vignettingBlur: .3,
		time: 0
	};
	return CRTFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-dot@4.2.0_@pix_46406a952c194e0485ee2204bfd9f1e4/node_modules/@pixi/filter-dot/dist/filter-dot.esm.mjs
/*!
* @pixi/filter-dot - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-dot is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$18 = function(d, b) {
	extendStatics$18 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$18(d, b);
};
function __extends$18(d, b) {
	extendStatics$18(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$18 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$18 = "precision mediump float;\n\nvarying vec2 vTextureCoord;\nvarying vec4 vColor;\n\nuniform vec4 filterArea;\nuniform sampler2D uSampler;\n\nuniform float angle;\nuniform float scale;\n\nfloat pattern()\n{\n   float s = sin(angle), c = cos(angle);\n   vec2 tex = vTextureCoord * filterArea.xy;\n   vec2 point = vec2(\n       c * tex.x - s * tex.y,\n       s * tex.x + c * tex.y\n   ) * scale;\n   return (sin(point.x) * sin(point.y)) * 4.0;\n}\n\nvoid main()\n{\n   vec4 color = texture2D(uSampler, vTextureCoord);\n   float average = (color.r + color.g + color.b) / 3.0;\n   gl_FragColor = vec4(vec3(average * 10.0 - 5.0 + pattern()), color.a);\n}\n";
(function(_super) {
	__extends$18(DotFilter, _super);
	/**
	* @param {number} [scale=1] - The scale of the effect.
	* @param {number} [angle=5] - The radius of the effect.
	*/
	function DotFilter(scale, angle) {
		if (scale === void 0) scale = 1;
		if (angle === void 0) angle = 5;
		var _this = _super.call(this, vertex$18, fragment$18) || this;
		_this.scale = scale;
		_this.angle = angle;
		return _this;
	}
	Object.defineProperty(DotFilter.prototype, "scale", {
		get: function() {
			return this.uniforms.scale;
		},
		set: function(value) {
			this.uniforms.scale = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(DotFilter.prototype, "angle", {
		get: function() {
			return this.uniforms.angle;
		},
		set: function(value) {
			this.uniforms.angle = value;
		},
		enumerable: false,
		configurable: true
	});
	return DotFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-drop-shadow@4._4325a404897f877d73b65f2251b1ab12/node_modules/@pixi/filter-drop-shadow/dist/filter-drop-shadow.esm.mjs
/*!
* @pixi/filter-drop-shadow - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-drop-shadow is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$17 = function(d, b) {
	extendStatics$17 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$17(d, b);
};
function __extends$17(d, b) {
	extendStatics$17(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var __assign = function() {
	__assign = Object.assign || function __assign(t) {
		var arguments$1 = arguments;
		for (var s, i = 1, n = arguments.length; i < n; i++) {
			s = arguments$1[i];
			for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
		}
		return t;
	};
	return __assign.apply(this, arguments);
};
var vertex$17 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$17 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform float alpha;\nuniform vec3 color;\n\nuniform vec2 shift;\nuniform vec4 inputSize;\n\nvoid main(void){\n    vec4 sample = texture2D(uSampler, vTextureCoord - shift * inputSize.zw);\n\n    // Premultiply alpha\n    sample.rgb = color.rgb * sample.a;\n\n    // alpha user alpha\n    sample *= alpha;\n\n    gl_FragColor = sample;\n}";
/**
* Drop shadow filter.<br>
* ![original](../tools/screenshots/dist/original.png)![filter](../tools/screenshots/dist/drop-shadow.png)
* @class
* @extends PIXI.Filter
* @memberof PIXI.filters
* @see {@link https://www.npmjs.com/package/@pixi/filter-drop-shadow|@pixi/filter-drop-shadow}
* @see {@link https://www.npmjs.com/package/pixi-filters|pixi-filters}
*/
var DropShadowFilter = function(_super) {
	__extends$17(DropShadowFilter, _super);
	/**
	* @param {object} [options] - Filter options
	* @param {number} [options.rotation=45] - The angle of the shadow in degrees.
	* @param {number} [options.distance=5] - Distance of shadow
	* @param {number} [options.color=0x000000] - Color of the shadow
	* @param {number} [options.alpha=0.5] - Alpha of the shadow
	* @param {boolean} [options.shadowOnly=false] - Whether render shadow only
	* @param {number} [options.blur=2] - Sets the strength of the Blur properties simultaneously
	* @param {number} [options.quality=3] - The quality of the Blur filter.
	* @param {number[]} [options.kernels=null] - The kernels of the Blur filter.
	* @param {number|number[]|PIXI.Point} [options.pixelSize=1] - the pixelSize of the Blur filter.
	* @param {number} [options.resolution=PIXI.settings.FILTER_RESOLUTION] - The resolution of the Blur filter.
	*/
	function DropShadowFilter(options) {
		var _this = _super.call(this) || this;
		/** Angle of the shadow in degrees. */
		_this.angle = 45;
		_this._distance = 5;
		_this._resolution = settings.FILTER_RESOLUTION;
		var opt = options ? __assign(__assign({}, DropShadowFilter.defaults), options) : DropShadowFilter.defaults;
		var kernels = opt.kernels, blur = opt.blur, quality = opt.quality, pixelSize = opt.pixelSize, resolution = opt.resolution;
		_this._tintFilter = new Filter(vertex$17, fragment$17);
		_this._tintFilter.uniforms.color = new Float32Array(4);
		_this._tintFilter.uniforms.shift = new Point();
		_this._tintFilter.resolution = resolution;
		_this._blurFilter = kernels ? new KawaseBlurFilter(kernels) : new KawaseBlurFilter(blur, quality);
		_this.pixelSize = pixelSize;
		_this.resolution = resolution;
		var shadowOnly = opt.shadowOnly, rotation = opt.rotation, distance = opt.distance, alpha = opt.alpha, color = opt.color;
		_this.shadowOnly = shadowOnly;
		_this.rotation = rotation;
		_this.distance = distance;
		_this.alpha = alpha;
		_this.color = color;
		_this._updatePadding();
		return _this;
	}
	DropShadowFilter.prototype.apply = function(filterManager, input, output, clear) {
		var target = filterManager.getFilterTexture();
		this._tintFilter.apply(filterManager, input, target, 1);
		this._blurFilter.apply(filterManager, target, output, clear);
		if (this.shadowOnly !== true) filterManager.applyFilter(this, input, output, 0);
		filterManager.returnFilterTexture(target);
	};
	/**
	* Recalculate the proper padding amount.
	* @private
	*/
	DropShadowFilter.prototype._updatePadding = function() {
		this.padding = this.distance + this.blur * 2;
	};
	/**
	* Update the transform matrix of offset angle.
	* @private
	*/
	DropShadowFilter.prototype._updateShift = function() {
		this._tintFilter.uniforms.shift.set(this.distance * Math.cos(this.angle), this.distance * Math.sin(this.angle));
	};
	Object.defineProperty(DropShadowFilter.prototype, "resolution", {
		get: function() {
			return this._resolution;
		},
		set: function(value) {
			this._resolution = value;
			if (this._tintFilter) this._tintFilter.resolution = value;
			if (this._blurFilter) this._blurFilter.resolution = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(DropShadowFilter.prototype, "distance", {
		get: function() {
			return this._distance;
		},
		set: function(value) {
			this._distance = value;
			this._updatePadding();
			this._updateShift();
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(DropShadowFilter.prototype, "rotation", {
		get: function() {
			return this.angle / DEG_TO_RAD;
		},
		set: function(value) {
			this.angle = value * DEG_TO_RAD;
			this._updateShift();
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(DropShadowFilter.prototype, "alpha", {
		get: function() {
			return this._tintFilter.uniforms.alpha;
		},
		set: function(value) {
			this._tintFilter.uniforms.alpha = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(DropShadowFilter.prototype, "color", {
		get: function() {
			return rgb2hex(this._tintFilter.uniforms.color);
		},
		set: function(value) {
			hex2rgb(value, this._tintFilter.uniforms.color);
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(DropShadowFilter.prototype, "kernels", {
		get: function() {
			return this._blurFilter.kernels;
		},
		set: function(value) {
			this._blurFilter.kernels = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(DropShadowFilter.prototype, "blur", {
		get: function() {
			return this._blurFilter.blur;
		},
		set: function(value) {
			this._blurFilter.blur = value;
			this._updatePadding();
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(DropShadowFilter.prototype, "quality", {
		get: function() {
			return this._blurFilter.quality;
		},
		set: function(value) {
			this._blurFilter.quality = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(DropShadowFilter.prototype, "pixelSize", {
		get: function() {
			return this._blurFilter.pixelSize;
		},
		set: function(value) {
			this._blurFilter.pixelSize = value;
		},
		enumerable: false,
		configurable: true
	});
	/** Default constructor options. */
	DropShadowFilter.defaults = {
		rotation: 45,
		distance: 5,
		color: 0,
		alpha: .5,
		shadowOnly: false,
		kernels: null,
		blur: 2,
		quality: 3,
		pixelSize: 1,
		resolution: settings.FILTER_RESOLUTION
	};
	return DropShadowFilter;
}(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-emboss@4.2.0_@_8458d3fe998fd9f70b4e7da43bcc67bc/node_modules/@pixi/filter-emboss/dist/filter-emboss.esm.mjs
/*!
* @pixi/filter-emboss - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-emboss is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$16 = function(d, b) {
	extendStatics$16 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$16(d, b);
};
function __extends$16(d, b) {
	extendStatics$16(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$16 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$16 = "precision mediump float;\n\nvarying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\nuniform float strength;\nuniform vec4 filterArea;\n\n\nvoid main(void)\n{\n	vec2 onePixel = vec2(1.0 / filterArea);\n\n	vec4 color;\n\n	color.rgb = vec3(0.5);\n\n	color -= texture2D(uSampler, vTextureCoord - onePixel) * strength;\n	color += texture2D(uSampler, vTextureCoord + onePixel) * strength;\n\n	color.rgb = vec3((color.r + color.g + color.b) / 3.0);\n\n	float alpha = texture2D(uSampler, vTextureCoord).a;\n\n	gl_FragColor = vec4(color.rgb * alpha, alpha);\n}\n";
(function(_super) {
	__extends$16(EmbossFilter, _super);
	/**
	* @param {number} [strength=5] - Strength of the emboss.
	*/
	function EmbossFilter(strength) {
		if (strength === void 0) strength = 5;
		var _this = _super.call(this, vertex$16, fragment$16) || this;
		_this.strength = strength;
		return _this;
	}
	Object.defineProperty(EmbossFilter.prototype, "strength", {
		get: function() {
			return this.uniforms.strength;
		},
		set: function(value) {
			this.uniforms.strength = value;
		},
		enumerable: false,
		configurable: true
	});
	return EmbossFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-glitch@4.2.0_@_6c7e9043c2ba727216dd15e03615df05/node_modules/@pixi/filter-glitch/dist/filter-glitch.esm.mjs
/*!
* @pixi/filter-glitch - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-glitch is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$15 = function(d, b) {
	extendStatics$15 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$15(d, b);
};
function __extends$15(d, b) {
	extendStatics$15(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$15 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$15 = "// precision highp float;\n\nvarying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform vec4 filterArea;\nuniform vec4 filterClamp;\nuniform vec2 dimensions;\nuniform float aspect;\n\nuniform sampler2D displacementMap;\nuniform float offset;\nuniform float sinDir;\nuniform float cosDir;\nuniform int fillMode;\n\nuniform float seed;\nuniform vec2 red;\nuniform vec2 green;\nuniform vec2 blue;\n\nconst int TRANSPARENT = 0;\nconst int ORIGINAL = 1;\nconst int LOOP = 2;\nconst int CLAMP = 3;\nconst int MIRROR = 4;\n\nvoid main(void)\n{\n    vec2 coord = (vTextureCoord * filterArea.xy) / dimensions;\n\n    if (coord.x > 1.0 || coord.y > 1.0) {\n        return;\n    }\n\n    float cx = coord.x - 0.5;\n    float cy = (coord.y - 0.5) * aspect;\n    float ny = (-sinDir * cx + cosDir * cy) / aspect + 0.5;\n\n    // displacementMap: repeat\n    // ny = ny > 1.0 ? ny - 1.0 : (ny < 0.0 ? 1.0 + ny : ny);\n\n    // displacementMap: mirror\n    ny = ny > 1.0 ? 2.0 - ny : (ny < 0.0 ? -ny : ny);\n\n    vec4 dc = texture2D(displacementMap, vec2(0.5, ny));\n\n    float displacement = (dc.r - dc.g) * (offset / filterArea.x);\n\n    coord = vTextureCoord + vec2(cosDir * displacement, sinDir * displacement * aspect);\n\n    if (fillMode == CLAMP) {\n        coord = clamp(coord, filterClamp.xy, filterClamp.zw);\n    } else {\n        if( coord.x > filterClamp.z ) {\n            if (fillMode == TRANSPARENT) {\n                discard;\n            } else if (fillMode == LOOP) {\n                coord.x -= filterClamp.z;\n            } else if (fillMode == MIRROR) {\n                coord.x = filterClamp.z * 2.0 - coord.x;\n            }\n        } else if( coord.x < filterClamp.x ) {\n            if (fillMode == TRANSPARENT) {\n                discard;\n            } else if (fillMode == LOOP) {\n                coord.x += filterClamp.z;\n            } else if (fillMode == MIRROR) {\n                coord.x *= -filterClamp.z;\n            }\n        }\n\n        if( coord.y > filterClamp.w ) {\n            if (fillMode == TRANSPARENT) {\n                discard;\n            } else if (fillMode == LOOP) {\n                coord.y -= filterClamp.w;\n            } else if (fillMode == MIRROR) {\n                coord.y = filterClamp.w * 2.0 - coord.y;\n            }\n        } else if( coord.y < filterClamp.y ) {\n            if (fillMode == TRANSPARENT) {\n                discard;\n            } else if (fillMode == LOOP) {\n                coord.y += filterClamp.w;\n            } else if (fillMode == MIRROR) {\n                coord.y *= -filterClamp.w;\n            }\n        }\n    }\n\n    gl_FragColor.r = texture2D(uSampler, coord + red * (1.0 - seed * 0.4) / filterArea.xy).r;\n    gl_FragColor.g = texture2D(uSampler, coord + green * (1.0 - seed * 0.3) / filterArea.xy).g;\n    gl_FragColor.b = texture2D(uSampler, coord + blue * (1.0 - seed * 0.2) / filterArea.xy).b;\n    gl_FragColor.a = texture2D(uSampler, coord).a;\n}\n";
(function(_super) {
	__extends$15(GlitchFilter, _super);
	/**
	* @param {object} [options] - The more optional parameters of the filter.
	* @param {number} [options.slices=5] - The maximum number of slices.
	* @param {number} [options.offset=100] - The maximum offset amount of slices.
	* @param {number} [options.direction=0] - The angle in degree of the offset of slices.
	* @param {number} [options.fillMode=0] - The fill mode of the space after the offset. Acceptable values:
	*  - `0` {@link PIXI.filters.GlitchFilter.TRANSPARENT TRANSPARENT}
	*  - `1` {@link PIXI.filters.GlitchFilter.ORIGINAL ORIGINAL}
	*  - `2` {@link PIXI.filters.GlitchFilter.LOOP LOOP}
	*  - `3` {@link PIXI.filters.GlitchFilter.CLAMP CLAMP}
	*  - `4` {@link PIXI.filters.GlitchFilter.MIRROR MIRROR}
	* @param {number} [options.seed=0] - A seed value for randomizing glitch effect.
	* @param {boolean} [options.average=false] - `true` will divide the bands roughly based on equal amounts
	*                 where as setting to `false` will vary the band sizes dramatically (more random looking).
	* @param {number} [options.minSize=8] - Minimum size of individual slice. Segment of total `sampleSize`
	* @param {number} [options.sampleSize=512] - The resolution of the displacement map texture.
	* @param {number[]} [options.red=[0,0]] - Red channel offset
	* @param {number[]} [options.green=[0,0]] - Green channel offset.
	* @param {number[]} [options.blue=[0,0]] - Blue channel offset.
	*/
	function GlitchFilter(options) {
		var _this = _super.call(this, vertex$15, fragment$15) || this;
		/** The maximum offset value for each of the slices. */
		_this.offset = 100;
		/** The fill mode of the space after the offset. */
		_this.fillMode = GlitchFilter.TRANSPARENT;
		/**
		* `true` will divide the bands roughly based on equal amounts
		* where as setting to `false` will vary the band sizes dramatically (more random looking).
		*/
		_this.average = false;
		/**
		* A seed value for randomizing color offset. Animating
		* this value to `Math.random()` produces a twitching effect.
		*/
		_this.seed = 0;
		/** Minimum size of slices as a portion of the `sampleSize` */
		_this.minSize = 8;
		/** Height of the displacement map canvas. */
		_this.sampleSize = 512;
		/** Internal number of slices */
		_this._slices = 0;
		_this._offsets = new Float32Array(1);
		_this._sizes = new Float32Array(1);
		/** direction is actually a setter for uniform.cosDir and uniform.sinDir.
		* Must be initialized to something different than the default value.
		*/
		_this._direction = -1;
		_this.uniforms.dimensions = new Float32Array(2);
		_this._canvas = document.createElement("canvas");
		_this._canvas.width = 4;
		_this._canvas.height = _this.sampleSize;
		_this.texture = Texture.from(_this._canvas, { scaleMode: SCALE_MODES.NEAREST });
		Object.assign(_this, GlitchFilter.defaults, options);
		return _this;
	}
	/**
	* Override existing apply method in PIXI.Filter
	* @private
	*/
	GlitchFilter.prototype.apply = function(filterManager, input, output, clear) {
		var _a = input.filterFrame, width = _a.width, height = _a.height;
		this.uniforms.dimensions[0] = width;
		this.uniforms.dimensions[1] = height;
		this.uniforms.aspect = height / width;
		this.uniforms.seed = this.seed;
		this.uniforms.offset = this.offset;
		this.uniforms.fillMode = this.fillMode;
		filterManager.applyFilter(this, input, output, clear);
	};
	/**
	* Randomize the slices size (heights).
	*
	* @private
	*/
	GlitchFilter.prototype._randomizeSizes = function() {
		var arr = this._sizes;
		var last = this._slices - 1;
		var size = this.sampleSize;
		var min = Math.min(this.minSize / size, .9 / this._slices);
		if (this.average) {
			var count = this._slices;
			var rest = 1;
			for (var i = 0; i < last; i++) {
				var averageWidth = rest / (count - i);
				var w = Math.max(averageWidth * (1 - Math.random() * .6), min);
				arr[i] = w;
				rest -= w;
			}
			arr[last] = rest;
		} else {
			var rest = 1;
			var ratio = Math.sqrt(1 / this._slices);
			for (var i = 0; i < last; i++) {
				var w = Math.max(ratio * rest * Math.random(), min);
				arr[i] = w;
				rest -= w;
			}
			arr[last] = rest;
		}
		this.shuffle();
	};
	/**
	* Shuffle the sizes of the slices, advanced usage.
	*/
	GlitchFilter.prototype.shuffle = function() {
		var arr = this._sizes;
		for (var i = this._slices - 1; i > 0; i--) {
			var rand = Math.random() * i >> 0;
			var temp = arr[i];
			arr[i] = arr[rand];
			arr[rand] = temp;
		}
	};
	/**
	* Randomize the values for offset from -1 to 1
	*
	* @private
	*/
	GlitchFilter.prototype._randomizeOffsets = function() {
		for (var i = 0; i < this._slices; i++) this._offsets[i] = Math.random() * (Math.random() < .5 ? -1 : 1);
	};
	/**
	* Regenerating random size, offsets for slices.
	*/
	GlitchFilter.prototype.refresh = function() {
		this._randomizeSizes();
		this._randomizeOffsets();
		this.redraw();
	};
	/**
	* Redraw displacement bitmap texture, advanced usage.
	*/
	GlitchFilter.prototype.redraw = function() {
		var size = this.sampleSize;
		var texture = this.texture;
		var ctx = this._canvas.getContext("2d");
		ctx.clearRect(0, 0, 8, size);
		var offset;
		var y = 0;
		for (var i = 0; i < this._slices; i++) {
			offset = Math.floor(this._offsets[i] * 256);
			var height = this._sizes[i] * size;
			var red = offset > 0 ? offset : 0;
			var green = offset < 0 ? -offset : 0;
			ctx.fillStyle = "rgba(" + red + ", " + green + ", 0, 1)";
			ctx.fillRect(0, y >> 0, size, height + 1 >> 0);
			y += height;
		}
		texture.baseTexture.update();
		this.uniforms.displacementMap = texture;
	};
	Object.defineProperty(GlitchFilter.prototype, "sizes", {
		get: function() {
			return this._sizes;
		},
		set: function(sizes) {
			var len = Math.min(this._slices, sizes.length);
			for (var i = 0; i < len; i++) this._sizes[i] = sizes[i];
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GlitchFilter.prototype, "offsets", {
		get: function() {
			return this._offsets;
		},
		set: function(offsets) {
			var len = Math.min(this._slices, offsets.length);
			for (var i = 0; i < len; i++) this._offsets[i] = offsets[i];
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GlitchFilter.prototype, "slices", {
		get: function() {
			return this._slices;
		},
		set: function(value) {
			if (this._slices === value) return;
			this._slices = value;
			this.uniforms.slices = value;
			this._sizes = this.uniforms.slicesWidth = new Float32Array(value);
			this._offsets = this.uniforms.slicesOffset = new Float32Array(value);
			this.refresh();
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GlitchFilter.prototype, "direction", {
		get: function() {
			return this._direction;
		},
		set: function(value) {
			if (this._direction === value) return;
			this._direction = value;
			var radians = value * DEG_TO_RAD;
			this.uniforms.sinDir = Math.sin(radians);
			this.uniforms.cosDir = Math.cos(radians);
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GlitchFilter.prototype, "red", {
		get: function() {
			return this.uniforms.red;
		},
		set: function(value) {
			this.uniforms.red = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GlitchFilter.prototype, "green", {
		get: function() {
			return this.uniforms.green;
		},
		set: function(value) {
			this.uniforms.green = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GlitchFilter.prototype, "blue", {
		get: function() {
			return this.uniforms.blue;
		},
		set: function(value) {
			this.uniforms.blue = value;
		},
		enumerable: false,
		configurable: true
	});
	/**
	* Removes all references
	*/
	GlitchFilter.prototype.destroy = function() {
		var _a;
		(_a = this.texture) === null || _a === void 0 || _a.destroy(true);
		this.texture = this._canvas = this.red = this.green = this.blue = this._sizes = this._offsets = null;
	};
	/** Default constructor options. */
	GlitchFilter.defaults = {
		slices: 5,
		offset: 100,
		direction: 0,
		fillMode: 0,
		average: false,
		seed: 0,
		red: [0, 0],
		green: [0, 0],
		blue: [0, 0],
		minSize: 8,
		sampleSize: 512
	};
	/** Fill mode as transparent */
	GlitchFilter.TRANSPARENT = 0;
	/** Fill mode as original */
	GlitchFilter.ORIGINAL = 1;
	/** Fill mode as loop */
	GlitchFilter.LOOP = 2;
	/** Fill mode as clamp */
	GlitchFilter.CLAMP = 3;
	/** Fill mode as mirror */
	GlitchFilter.MIRROR = 4;
	return GlitchFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-glow@4.2.0_@pi_bdcf237842ef399f1337cd67c766eb93/node_modules/@pixi/filter-glow/dist/filter-glow.esm.mjs
/*!
* @pixi/filter-glow - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-glow is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$14 = function(d, b) {
	extendStatics$14 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$14(d, b);
};
function __extends$14(d, b) {
	extendStatics$14(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$14 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$14 = "varying vec2 vTextureCoord;\nvarying vec4 vColor;\n\nuniform sampler2D uSampler;\n\nuniform float outerStrength;\nuniform float innerStrength;\n\nuniform vec4 glowColor;\n\nuniform vec4 filterArea;\nuniform vec4 filterClamp;\nuniform bool knockout;\n\nconst float PI = 3.14159265358979323846264;\n\nconst float DIST = __DIST__;\nconst float ANGLE_STEP_SIZE = min(__ANGLE_STEP_SIZE__, PI * 2.0);\nconst float ANGLE_STEP_NUM = ceil(PI * 2.0 / ANGLE_STEP_SIZE);\n\nconst float MAX_TOTAL_ALPHA = ANGLE_STEP_NUM * DIST * (DIST + 1.0) / 2.0;\n\nvoid main(void) {\n    vec2 px = vec2(1.0 / filterArea.x, 1.0 / filterArea.y);\n\n    float totalAlpha = 0.0;\n\n    vec2 direction;\n    vec2 displaced;\n    vec4 curColor;\n\n    for (float angle = 0.0; angle < PI * 2.0; angle += ANGLE_STEP_SIZE) {\n       direction = vec2(cos(angle), sin(angle)) * px;\n\n       for (float curDistance = 0.0; curDistance < DIST; curDistance++) {\n           displaced = clamp(vTextureCoord + direction * \n                   (curDistance + 1.0), filterClamp.xy, filterClamp.zw);\n\n           curColor = texture2D(uSampler, displaced);\n\n           totalAlpha += (DIST - curDistance) * curColor.a;\n       }\n    }\n    \n    curColor = texture2D(uSampler, vTextureCoord);\n\n    float alphaRatio = (totalAlpha / MAX_TOTAL_ALPHA);\n\n    float innerGlowAlpha = (1.0 - alphaRatio) * innerStrength * curColor.a;\n    float innerGlowStrength = min(1.0, innerGlowAlpha);\n    \n    vec4 innerColor = mix(curColor, glowColor, innerGlowStrength);\n\n    float outerGlowAlpha = alphaRatio * outerStrength * (1. - curColor.a);\n    float outerGlowStrength = min(1.0 - innerColor.a, outerGlowAlpha);\n\n    vec4 outerGlowColor = outerGlowStrength * glowColor.rgba;\n    \n    if (knockout) {\n      float resultAlpha = outerGlowAlpha + innerGlowAlpha;\n      gl_FragColor = vec4(glowColor.rgb * resultAlpha, resultAlpha);\n    }\n    else {\n      gl_FragColor = innerColor + outerGlowColor;\n    }\n}\n";
(function(_super) {
	__extends$14(GlowFilter, _super);
	/**
	* @param {number} [options] - Options for glow.
	* @param {number} [options.distance=10] - The distance of the glow. Make it 2 times more for resolution=2.
	*        It can't be changed after filter creation.
	* @param {number} [options.outerStrength=4] - The strength of the glow outward from the edge of the sprite.
	* @param {number} [options.innerStrength=0] - The strength of the glow inward from the edge of the sprite.
	* @param {number} [options.color=0xffffff] - The color of the glow.
	* @param {number} [options.quality=0.1] - A number between 0 and 1 that describes the quality of the glow.
	*        The higher the number the less performant.
	* @param {boolean} [options.knockout=false] - Toggle to hide the contents and only show glow.
	*/
	function GlowFilter(options) {
		var _this = this;
		var opts = Object.assign({}, GlowFilter.defaults, options);
		var outerStrength = opts.outerStrength, innerStrength = opts.innerStrength, color = opts.color, knockout = opts.knockout, quality = opts.quality;
		var distance = Math.round(opts.distance);
		_this = _super.call(this, vertex$14, fragment$14.replace(/__ANGLE_STEP_SIZE__/gi, "" + (1 / quality / distance).toFixed(7)).replace(/__DIST__/gi, distance.toFixed(0) + ".0")) || this;
		_this.uniforms.glowColor = new Float32Array([
			0,
			0,
			0,
			1
		]);
		Object.assign(_this, {
			color,
			outerStrength,
			innerStrength,
			padding: distance,
			knockout
		});
		return _this;
	}
	Object.defineProperty(GlowFilter.prototype, "color", {
		get: function() {
			return rgb2hex(this.uniforms.glowColor);
		},
		set: function(value) {
			hex2rgb(value, this.uniforms.glowColor);
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GlowFilter.prototype, "outerStrength", {
		get: function() {
			return this.uniforms.outerStrength;
		},
		set: function(value) {
			this.uniforms.outerStrength = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GlowFilter.prototype, "innerStrength", {
		get: function() {
			return this.uniforms.innerStrength;
		},
		set: function(value) {
			this.uniforms.innerStrength = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GlowFilter.prototype, "knockout", {
		get: function() {
			return this.uniforms.knockout;
		},
		set: function(value) {
			this.uniforms.knockout = value;
		},
		enumerable: false,
		configurable: true
	});
	/** Default values for options. */
	GlowFilter.defaults = {
		distance: 10,
		outerStrength: 4,
		innerStrength: 0,
		color: 16777215,
		quality: .1,
		knockout: false
	};
	return GlowFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-godray@4.2.0_@_41842dbe687c085efd1e58fae48fa86d/node_modules/@pixi/filter-godray/dist/filter-godray.esm.mjs
/*!
* @pixi/filter-godray - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-godray is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$13 = function(d, b) {
	extendStatics$13 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$13(d, b);
};
function __extends$13(d, b) {
	extendStatics$13(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$13 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var perlin = "vec3 mod289(vec3 x)\n{\n    return x - floor(x * (1.0 / 289.0)) * 289.0;\n}\nvec4 mod289(vec4 x)\n{\n    return x - floor(x * (1.0 / 289.0)) * 289.0;\n}\nvec4 permute(vec4 x)\n{\n    return mod289(((x * 34.0) + 1.0) * x);\n}\nvec4 taylorInvSqrt(vec4 r)\n{\n    return 1.79284291400159 - 0.85373472095314 * r;\n}\nvec3 fade(vec3 t)\n{\n    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);\n}\n// Classic Perlin noise, periodic variant\nfloat pnoise(vec3 P, vec3 rep)\n{\n    vec3 Pi0 = mod(floor(P), rep); // Integer part, modulo period\n    vec3 Pi1 = mod(Pi0 + vec3(1.0), rep); // Integer part + 1, mod period\n    Pi0 = mod289(Pi0);\n    Pi1 = mod289(Pi1);\n    vec3 Pf0 = fract(P); // Fractional part for interpolation\n    vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0\n    vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);\n    vec4 iy = vec4(Pi0.yy, Pi1.yy);\n    vec4 iz0 = Pi0.zzzz;\n    vec4 iz1 = Pi1.zzzz;\n    vec4 ixy = permute(permute(ix) + iy);\n    vec4 ixy0 = permute(ixy + iz0);\n    vec4 ixy1 = permute(ixy + iz1);\n    vec4 gx0 = ixy0 * (1.0 / 7.0);\n    vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;\n    gx0 = fract(gx0);\n    vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);\n    vec4 sz0 = step(gz0, vec4(0.0));\n    gx0 -= sz0 * (step(0.0, gx0) - 0.5);\n    gy0 -= sz0 * (step(0.0, gy0) - 0.5);\n    vec4 gx1 = ixy1 * (1.0 / 7.0);\n    vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;\n    gx1 = fract(gx1);\n    vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);\n    vec4 sz1 = step(gz1, vec4(0.0));\n    gx1 -= sz1 * (step(0.0, gx1) - 0.5);\n    gy1 -= sz1 * (step(0.0, gy1) - 0.5);\n    vec3 g000 = vec3(gx0.x, gy0.x, gz0.x);\n    vec3 g100 = vec3(gx0.y, gy0.y, gz0.y);\n    vec3 g010 = vec3(gx0.z, gy0.z, gz0.z);\n    vec3 g110 = vec3(gx0.w, gy0.w, gz0.w);\n    vec3 g001 = vec3(gx1.x, gy1.x, gz1.x);\n    vec3 g101 = vec3(gx1.y, gy1.y, gz1.y);\n    vec3 g011 = vec3(gx1.z, gy1.z, gz1.z);\n    vec3 g111 = vec3(gx1.w, gy1.w, gz1.w);\n    vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));\n    g000 *= norm0.x;\n    g010 *= norm0.y;\n    g100 *= norm0.z;\n    g110 *= norm0.w;\n    vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));\n    g001 *= norm1.x;\n    g011 *= norm1.y;\n    g101 *= norm1.z;\n    g111 *= norm1.w;\n    float n000 = dot(g000, Pf0);\n    float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));\n    float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));\n    float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));\n    float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));\n    float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));\n    float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));\n    float n111 = dot(g111, Pf1);\n    vec3 fade_xyz = fade(Pf0);\n    vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);\n    vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);\n    float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x);\n    return 2.2 * n_xyz;\n}\nfloat turb(vec3 P, vec3 rep, float lacunarity, float gain)\n{\n    float sum = 0.0;\n    float sc = 1.0;\n    float totalgain = 1.0;\n    for (float i = 0.0; i < 6.0; i++)\n    {\n        sum += totalgain * pnoise(P * sc, rep);\n        sc *= lacunarity;\n        totalgain *= gain;\n    }\n    return abs(sum);\n}\n";
var fragment$13 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform vec4 filterArea;\nuniform vec2 dimensions;\n\nuniform vec2 light;\nuniform bool parallel;\nuniform float aspect;\n\nuniform float gain;\nuniform float lacunarity;\nuniform float time;\nuniform float alpha;\n\n${perlin}\n\nvoid main(void) {\n    vec2 coord = vTextureCoord * filterArea.xy / dimensions.xy;\n\n    float d;\n\n    if (parallel) {\n        float _cos = light.x;\n        float _sin = light.y;\n        d = (_cos * coord.x) + (_sin * coord.y * aspect);\n    } else {\n        float dx = coord.x - light.x / dimensions.x;\n        float dy = (coord.y - light.y / dimensions.y) * aspect;\n        float dis = sqrt(dx * dx + dy * dy) + 0.00001;\n        d = dy / dis;\n    }\n\n    vec3 dir = vec3(d, d, 0.0);\n\n    float noise = turb(dir + vec3(time, 0.0, 62.1 + time) * 0.05, vec3(480.0, 320.0, 480.0), lacunarity, gain);\n    noise = mix(noise, 0.0, 0.3);\n    //fade vertically.\n    vec4 mist = vec4(noise, noise, noise, 1.0) * (1.0 - coord.y);\n    mist.a = 1.0;\n    // apply user alpha\n    mist *= alpha;\n\n    gl_FragColor = texture2D(uSampler, vTextureCoord) + mist;\n\n}\n";
(function(_super) {
	__extends$13(GodrayFilter, _super);
	/**
	* @param {object} [options] - Filter options
	* @param {number} [options.angle=30] - Angle/Light-source of the rays.
	* @param {number} [options.gain=0.5] - General intensity of the effect.
	* @param {number} [options.lacunarity=2.5] - The density of the fractal noise.
	* @param {boolean} [options.parallel=true] - `true` to use `angle`, `false` to use `center`
	* @param {number} [options.time=0] - The current time position.
	* @param {PIXI.Point|number[]} [options.center=[0,0]] - Focal point for non-parallel rays,
	*        to use this `parallel` must be set to `false`.
	* @param {number} [options.alpha=1.0] - the alpha, defaults to 1, affects transparency of rays
	*/
	function GodrayFilter(options) {
		var _this = _super.call(this, vertex$13, fragment$13.replace("${perlin}", perlin)) || this;
		/**
		* `true` if light rays are parallel (uses angle),
		* `false` to use the focal `center` point
		*/
		_this.parallel = true;
		/** The current time. */
		_this.time = 0;
		_this._angle = 0;
		_this.uniforms.dimensions = new Float32Array(2);
		var opts = Object.assign(GodrayFilter.defaults, options);
		_this._angleLight = new Point();
		_this.angle = opts.angle;
		_this.gain = opts.gain;
		_this.lacunarity = opts.lacunarity;
		_this.alpha = opts.alpha;
		_this.parallel = opts.parallel;
		_this.center = opts.center;
		_this.time = opts.time;
		return _this;
	}
	/**
	* Applies the filter.
	* @private
	* @param {PIXI.FilterManager} filterManager - The manager.
	* @param {PIXI.RenderTarget} input - The input target.
	* @param {PIXI.RenderTarget} output - The output target.
	*/
	GodrayFilter.prototype.apply = function(filterManager, input, output, clear) {
		var _a = input.filterFrame, width = _a.width, height = _a.height;
		this.uniforms.light = this.parallel ? this._angleLight : this.center;
		this.uniforms.parallel = this.parallel;
		this.uniforms.dimensions[0] = width;
		this.uniforms.dimensions[1] = height;
		this.uniforms.aspect = height / width;
		this.uniforms.time = this.time;
		this.uniforms.alpha = this.alpha;
		filterManager.applyFilter(this, input, output, clear);
	};
	Object.defineProperty(GodrayFilter.prototype, "angle", {
		get: function() {
			return this._angle;
		},
		set: function(value) {
			this._angle = value;
			var radians = value * DEG_TO_RAD;
			this._angleLight.x = Math.cos(radians);
			this._angleLight.y = Math.sin(radians);
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GodrayFilter.prototype, "gain", {
		get: function() {
			return this.uniforms.gain;
		},
		set: function(value) {
			this.uniforms.gain = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GodrayFilter.prototype, "lacunarity", {
		get: function() {
			return this.uniforms.lacunarity;
		},
		set: function(value) {
			this.uniforms.lacunarity = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(GodrayFilter.prototype, "alpha", {
		get: function() {
			return this.uniforms.alpha;
		},
		set: function(value) {
			this.uniforms.alpha = value;
		},
		enumerable: false,
		configurable: true
	});
	/** Default for constructior options. */
	GodrayFilter.defaults = {
		angle: 30,
		gain: .5,
		lacunarity: 2.5,
		time: 0,
		parallel: true,
		center: [0, 0],
		alpha: 1
	};
	return GodrayFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-motion-blur@4._10a85c2c094fb457c701374c4b1e02be/node_modules/@pixi/filter-motion-blur/dist/filter-motion-blur.esm.mjs
/*!
* @pixi/filter-motion-blur - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-motion-blur is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$12 = function(d, b) {
	extendStatics$12 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$12(d, b);
};
function __extends$12(d, b) {
	extendStatics$12(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$12 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$12 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform vec4 filterArea;\n\nuniform vec2 uVelocity;\nuniform int uKernelSize;\nuniform float uOffset;\n\nconst int MAX_KERNEL_SIZE = 2048;\n\n// Notice:\n// the perfect way:\n//    int kernelSize = min(uKernelSize, MAX_KERNELSIZE);\n// BUT in real use-case , uKernelSize < MAX_KERNELSIZE almost always.\n// So use uKernelSize directly.\n\nvoid main(void)\n{\n    vec4 color = texture2D(uSampler, vTextureCoord);\n\n    if (uKernelSize == 0)\n    {\n        gl_FragColor = color;\n        return;\n    }\n\n    vec2 velocity = uVelocity / filterArea.xy;\n    float offset = -uOffset / length(uVelocity) - 0.5;\n    int k = uKernelSize - 1;\n\n    for(int i = 0; i < MAX_KERNEL_SIZE - 1; i++) {\n        if (i == k) {\n            break;\n        }\n        vec2 bias = velocity * (float(i) / float(k) + offset);\n        color += texture2D(uSampler, vTextureCoord + bias);\n    }\n    gl_FragColor = color / float(uKernelSize);\n}\n";
(function(_super) {
	__extends$12(MotionBlurFilter, _super);
	/**
	* @param {PIXI.ObservablePoint|PIXI.Point|number[]} [velocity=[0, 0]] - Sets the velocity of the motion for blur effect.
	* @param {number} [kernelSize=5] - The kernelSize of the blur filter. Must be odd number >= 5
	* @param {number} [offset=0] - The offset of the blur filter.
	*/
	function MotionBlurFilter(velocity, kernelSize, offset) {
		if (velocity === void 0) velocity = [0, 0];
		if (kernelSize === void 0) kernelSize = 5;
		if (offset === void 0) offset = 0;
		var _this = _super.call(this, vertex$12, fragment$12) || this;
		/**
		* The kernelSize of the blur, higher values are slower but look better.
		* Use odd value greater than 5.
		*/
		_this.kernelSize = 5;
		_this.uniforms.uVelocity = new Float32Array(2);
		_this._velocity = new ObservablePoint(_this.velocityChanged, _this);
		_this.setVelocity(velocity);
		_this.kernelSize = kernelSize;
		_this.offset = offset;
		return _this;
	}
	/**
	* Override existing apply method in PIXI.Filter
	* @private
	*/
	MotionBlurFilter.prototype.apply = function(filterManager, input, output, clear) {
		var _a = this.velocity, x = _a.x, y = _a.y;
		this.uniforms.uKernelSize = x !== 0 || y !== 0 ? this.kernelSize : 0;
		filterManager.applyFilter(this, input, output, clear);
	};
	Object.defineProperty(MotionBlurFilter.prototype, "velocity", {
		get: function() {
			return this._velocity;
		},
		set: function(value) {
			this.setVelocity(value);
		},
		enumerable: false,
		configurable: true
	});
	/**
	* Set velocity with more broad types
	*/
	MotionBlurFilter.prototype.setVelocity = function(value) {
		if (Array.isArray(value)) {
			var x = value[0], y = value[1];
			this._velocity.set(x, y);
		} else this._velocity.copyFrom(value);
	};
	/**
	* Handle velocity changed
	* @private
	*/
	MotionBlurFilter.prototype.velocityChanged = function() {
		this.uniforms.uVelocity[0] = this._velocity.x;
		this.uniforms.uVelocity[1] = this._velocity.y;
		this.padding = (Math.max(Math.abs(this._velocity.x), Math.abs(this._velocity.y)) >> 0) + 1;
	};
	Object.defineProperty(MotionBlurFilter.prototype, "offset", {
		get: function() {
			return this.uniforms.uOffset;
		},
		set: function(value) {
			this.uniforms.uOffset = value;
		},
		enumerable: false,
		configurable: true
	});
	return MotionBlurFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-multi-color-re_d7b26902ebfc07c3dd2469780035e54d/node_modules/@pixi/filter-multi-color-replace/dist/filter-multi-color-replace.esm.mjs
/*!
* @pixi/filter-multi-color-replace - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-multi-color-replace is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$11 = function(d, b) {
	extendStatics$11 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$11(d, b);
};
function __extends$11(d, b) {
	extendStatics$11(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$11 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$11 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform float epsilon;\n\nconst int MAX_COLORS = %maxColors%;\n\nuniform vec3 originalColors[MAX_COLORS];\nuniform vec3 targetColors[MAX_COLORS];\n\nvoid main(void)\n{\n    gl_FragColor = texture2D(uSampler, vTextureCoord);\n\n    float alpha = gl_FragColor.a;\n    if (alpha < 0.0001)\n    {\n      return;\n    }\n\n    vec3 color = gl_FragColor.rgb / alpha;\n\n    for(int i = 0; i < MAX_COLORS; i++)\n    {\n      vec3 origColor = originalColors[i];\n      if (origColor.r < 0.0)\n      {\n        break;\n      }\n      vec3 colorDiff = origColor - color;\n      if (length(colorDiff) < epsilon)\n      {\n        vec3 targetColor = targetColors[i];\n        gl_FragColor = vec4((targetColor + colorDiff) * alpha, alpha);\n        return;\n      }\n    }\n}\n";
(function(_super) {
	__extends$11(MultiColorReplaceFilter, _super);
	/**
	* @param {Array<Array>} replacements - The collection of replacement items. Each item is color-pair
	*        (an array length is 2). In the pair, the first value is original color , the second value
	*        is target color.
	* @param {number} [epsilon=0.05] - Tolerance of the floating-point comparison between colors
	*        (lower = more exact, higher = more inclusive)
	* @param {number} [maxColors] - The maximum number of replacements filter is able to use. Because the
	*        fragment is only compiled once, this cannot be changed after construction.
	*        If omitted, the default value is the length of `replacements`.
	*/
	function MultiColorReplaceFilter(replacements, epsilon, maxColors) {
		if (epsilon === void 0) epsilon = .05;
		if (maxColors === void 0) maxColors = replacements.length;
		var _this = _super.call(this, vertex$11, fragment$11.replace(/%maxColors%/g, maxColors.toFixed(0))) || this;
		_this._replacements = [];
		_this._maxColors = 0;
		_this.epsilon = epsilon;
		_this._maxColors = maxColors;
		_this.uniforms.originalColors = new Float32Array(maxColors * 3);
		_this.uniforms.targetColors = new Float32Array(maxColors * 3);
		_this.replacements = replacements;
		return _this;
	}
	Object.defineProperty(MultiColorReplaceFilter.prototype, "replacements", {
		get: function() {
			return this._replacements;
		},
		set: function(replacements) {
			var originals = this.uniforms.originalColors;
			var targets = this.uniforms.targetColors;
			var colorCount = replacements.length;
			if (colorCount > this._maxColors) throw new Error("Length of replacements (" + colorCount + ") exceeds the maximum colors length (" + this._maxColors + ")");
			originals[colorCount * 3] = -1;
			for (var i = 0; i < colorCount; i++) {
				var pair = replacements[i];
				var color = pair[0];
				if (typeof color === "number") color = hex2rgb(color);
				else pair[0] = rgb2hex(color);
				originals[i * 3] = color[0];
				originals[i * 3 + 1] = color[1];
				originals[i * 3 + 2] = color[2];
				var targetColor = pair[1];
				if (typeof targetColor === "number") targetColor = hex2rgb(targetColor);
				else pair[1] = rgb2hex(targetColor);
				targets[i * 3] = targetColor[0];
				targets[i * 3 + 1] = targetColor[1];
				targets[i * 3 + 2] = targetColor[2];
			}
			this._replacements = replacements;
		},
		enumerable: false,
		configurable: true
	});
	/**
	* Should be called after changing any of the contents of the replacements.
	* This is a convenience method for resetting the `replacements`.
	*/
	MultiColorReplaceFilter.prototype.refresh = function() {
		this.replacements = this._replacements;
	};
	Object.defineProperty(MultiColorReplaceFilter.prototype, "maxColors", {
		get: function() {
			return this._maxColors;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(MultiColorReplaceFilter.prototype, "epsilon", {
		get: function() {
			return this.uniforms.epsilon;
		},
		set: function(value) {
			this.uniforms.epsilon = value;
		},
		enumerable: false,
		configurable: true
	});
	return MultiColorReplaceFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-old-film@4.2.0_9c9cc5ac43f5220a6b1dfdacf42203ff/node_modules/@pixi/filter-old-film/dist/filter-old-film.esm.mjs
/*!
* @pixi/filter-old-film - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-old-film is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$10 = function(d, b) {
	extendStatics$10 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$10(d, b);
};
function __extends$10(d, b) {
	extendStatics$10(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$10 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$10 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform vec4 filterArea;\nuniform vec2 dimensions;\n\nuniform float sepia;\nuniform float noise;\nuniform float noiseSize;\nuniform float scratch;\nuniform float scratchDensity;\nuniform float scratchWidth;\nuniform float vignetting;\nuniform float vignettingAlpha;\nuniform float vignettingBlur;\nuniform float seed;\n\nconst float SQRT_2 = 1.414213;\nconst vec3 SEPIA_RGB = vec3(112.0 / 255.0, 66.0 / 255.0, 20.0 / 255.0);\n\nfloat rand(vec2 co) {\n    return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);\n}\n\nvec3 Overlay(vec3 src, vec3 dst)\n{\n    // if (dst <= 0.5) then: 2 * src * dst\n    // if (dst > 0.5) then: 1 - 2 * (1 - dst) * (1 - src)\n    return vec3((dst.x <= 0.5) ? (2.0 * src.x * dst.x) : (1.0 - 2.0 * (1.0 - dst.x) * (1.0 - src.x)),\n                (dst.y <= 0.5) ? (2.0 * src.y * dst.y) : (1.0 - 2.0 * (1.0 - dst.y) * (1.0 - src.y)),\n                (dst.z <= 0.5) ? (2.0 * src.z * dst.z) : (1.0 - 2.0 * (1.0 - dst.z) * (1.0 - src.z)));\n}\n\n\nvoid main()\n{\n    gl_FragColor = texture2D(uSampler, vTextureCoord);\n    vec3 color = gl_FragColor.rgb;\n\n    if (sepia > 0.0)\n    {\n        float gray = (color.x + color.y + color.z) / 3.0;\n        vec3 grayscale = vec3(gray);\n\n        color = Overlay(SEPIA_RGB, grayscale);\n\n        color = grayscale + sepia * (color - grayscale);\n    }\n\n    vec2 coord = vTextureCoord * filterArea.xy / dimensions.xy;\n\n    if (vignetting > 0.0)\n    {\n        float outter = SQRT_2 - vignetting * SQRT_2;\n        vec2 dir = vec2(vec2(0.5, 0.5) - coord);\n        dir.y *= dimensions.y / dimensions.x;\n        float darker = clamp((outter - length(dir) * SQRT_2) / ( 0.00001 + vignettingBlur * SQRT_2), 0.0, 1.0);\n        color.rgb *= darker + (1.0 - darker) * (1.0 - vignettingAlpha);\n    }\n\n    if (scratchDensity > seed && scratch != 0.0)\n    {\n        float phase = seed * 256.0;\n        float s = mod(floor(phase), 2.0);\n        float dist = 1.0 / scratchDensity;\n        float d = distance(coord, vec2(seed * dist, abs(s - seed * dist)));\n        if (d < seed * 0.6 + 0.4)\n        {\n            highp float period = scratchDensity * 10.0;\n\n            float xx = coord.x * period + phase;\n            float aa = abs(mod(xx, 0.5) * 4.0);\n            float bb = mod(floor(xx / 0.5), 2.0);\n            float yy = (1.0 - bb) * aa + bb * (2.0 - aa);\n\n            float kk = 2.0 * period;\n            float dw = scratchWidth / dimensions.x * (0.75 + seed);\n            float dh = dw * kk;\n\n            float tine = (yy - (2.0 - dh));\n\n            if (tine > 0.0) {\n                float _sign = sign(scratch);\n\n                tine = s * tine / period + scratch + 0.1;\n                tine = clamp(tine + 1.0, 0.5 + _sign * 0.5, 1.5 + _sign * 0.5);\n\n                color.rgb *= tine;\n            }\n        }\n    }\n\n    if (noise > 0.0 && noiseSize > 0.0)\n    {\n        vec2 pixelCoord = vTextureCoord.xy * filterArea.xy;\n        pixelCoord.x = floor(pixelCoord.x / noiseSize);\n        pixelCoord.y = floor(pixelCoord.y / noiseSize);\n        // vec2 d = pixelCoord * noiseSize * vec2(1024.0 + seed * 512.0, 1024.0 - seed * 512.0);\n        // float _noise = snoise(d) * 0.5;\n        float _noise = rand(pixelCoord * noiseSize * seed) - 0.5;\n        color += _noise * noise;\n    }\n\n    gl_FragColor.rgb = color;\n}\n";
(function(_super) {
	__extends$10(OldFilmFilter, _super);
	/**
	* @param {object|number} [options] - The optional parameters of old film effect.
	*                        When options is a number , it will be `seed`
	* @param {number} [options.sepia=0.3] - The amount of saturation of sepia effect,
	*        a value of `1` is more saturation and closer to `0` is less, and a value of
	*        `0` produces no sepia effect
	* @param {number} [options.noise=0.3] - Opacity/intensity of the noise effect between `0` and `1`
	* @param {number} [options.noiseSize=1.0] - The size of the noise particles
	* @param {number} [options.scratch=0.5] - How often scratches appear
	* @param {number} [options.scratchDensity=0.3] - The density of the number of scratches
	* @param {number} [options.scratchWidth=1.0] - The width of the scratches
	* @param {number} [options.vignetting=0.3] - The radius of the vignette effect, smaller
	*        values produces a smaller vignette
	* @param {number} [options.vignettingAlpha=1.0] - Amount of opacity of vignette
	* @param {number} [options.vignettingBlur=0.3] - Blur intensity of the vignette
	* @param {number} [seed=0] - A see value to apply to the random noise generation
	*/
	function OldFilmFilter(options, seed) {
		if (seed === void 0) seed = 0;
		var _this = _super.call(this, vertex$10, fragment$10) || this;
		/** A see value to apply to the random noise generation */
		_this.seed = 0;
		_this.uniforms.dimensions = new Float32Array(2);
		if (typeof options === "number") {
			_this.seed = options;
			options = void 0;
		} else _this.seed = seed;
		Object.assign(_this, OldFilmFilter.defaults, options);
		return _this;
	}
	/**
	* Override existing apply method in PIXI.Filter
	* @private
	*/
	OldFilmFilter.prototype.apply = function(filterManager, input, output, clear) {
		var _a, _b;
		this.uniforms.dimensions[0] = (_a = input.filterFrame) === null || _a === void 0 ? void 0 : _a.width;
		this.uniforms.dimensions[1] = (_b = input.filterFrame) === null || _b === void 0 ? void 0 : _b.height;
		this.uniforms.seed = this.seed;
		filterManager.applyFilter(this, input, output, clear);
	};
	Object.defineProperty(OldFilmFilter.prototype, "sepia", {
		get: function() {
			return this.uniforms.sepia;
		},
		set: function(value) {
			this.uniforms.sepia = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(OldFilmFilter.prototype, "noise", {
		get: function() {
			return this.uniforms.noise;
		},
		set: function(value) {
			this.uniforms.noise = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(OldFilmFilter.prototype, "noiseSize", {
		get: function() {
			return this.uniforms.noiseSize;
		},
		set: function(value) {
			this.uniforms.noiseSize = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(OldFilmFilter.prototype, "scratch", {
		get: function() {
			return this.uniforms.scratch;
		},
		set: function(value) {
			this.uniforms.scratch = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(OldFilmFilter.prototype, "scratchDensity", {
		get: function() {
			return this.uniforms.scratchDensity;
		},
		set: function(value) {
			this.uniforms.scratchDensity = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(OldFilmFilter.prototype, "scratchWidth", {
		get: function() {
			return this.uniforms.scratchWidth;
		},
		set: function(value) {
			this.uniforms.scratchWidth = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(OldFilmFilter.prototype, "vignetting", {
		get: function() {
			return this.uniforms.vignetting;
		},
		set: function(value) {
			this.uniforms.vignetting = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(OldFilmFilter.prototype, "vignettingAlpha", {
		get: function() {
			return this.uniforms.vignettingAlpha;
		},
		set: function(value) {
			this.uniforms.vignettingAlpha = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(OldFilmFilter.prototype, "vignettingBlur", {
		get: function() {
			return this.uniforms.vignettingBlur;
		},
		set: function(value) {
			this.uniforms.vignettingBlur = value;
		},
		enumerable: false,
		configurable: true
	});
	/** Default constructor options */
	OldFilmFilter.defaults = {
		sepia: .3,
		noise: .3,
		noiseSize: 1,
		scratch: .5,
		scratchDensity: .3,
		scratchWidth: 1,
		vignetting: .3,
		vignettingAlpha: 1,
		vignettingBlur: .3
	};
	return OldFilmFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-outline@4.2.0__139a40dd1b3284208de0bf2ba78d695f/node_modules/@pixi/filter-outline/dist/filter-outline.esm.mjs
/*!
* @pixi/filter-outline - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-outline is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$9 = function(d, b) {
	extendStatics$9 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$9(d, b);
};
function __extends$9(d, b) {
	extendStatics$9(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$9 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$9 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform vec2 thickness;\nuniform vec4 outlineColor;\nuniform vec4 filterClamp;\n\nconst float DOUBLE_PI = 3.14159265358979323846264 * 2.;\n\nvoid main(void) {\n    vec4 ownColor = texture2D(uSampler, vTextureCoord);\n    vec4 curColor;\n    float maxAlpha = 0.;\n    vec2 displaced;\n    for (float angle = 0.; angle <= DOUBLE_PI; angle += ${angleStep}) {\n        displaced.x = vTextureCoord.x + thickness.x * cos(angle);\n        displaced.y = vTextureCoord.y + thickness.y * sin(angle);\n        curColor = texture2D(uSampler, clamp(displaced, filterClamp.xy, filterClamp.zw));\n        maxAlpha = max(maxAlpha, curColor.a);\n    }\n    float resultAlpha = max(maxAlpha, ownColor.a);\n    gl_FragColor = vec4((ownColor.rgb + outlineColor.rgb * (1. - ownColor.a)) * resultAlpha, resultAlpha);\n}\n";
(function(_super) {
	__extends$9(OutlineFilter, _super);
	/**
	* @param {number} [thickness=1] - The tickness of the outline. Make it 2 times more for resolution 2
	* @param {number} [color=0x000000] - The color of the outline.
	* @param {number} [quality=0.1] - The quality of the outline from `0` to `1`, using a higher quality
	*        setting will result in slower performance and more accuracy.
	*/
	function OutlineFilter(thickness, color, quality) {
		if (thickness === void 0) thickness = 1;
		if (color === void 0) color = 0;
		if (quality === void 0) quality = .1;
		var _this = _super.call(this, vertex$9, fragment$9.replace(/\$\{angleStep\}/, OutlineFilter.getAngleStep(quality))) || this;
		_this._thickness = 1;
		_this.uniforms.thickness = new Float32Array([0, 0]);
		_this.uniforms.outlineColor = new Float32Array([
			0,
			0,
			0,
			1
		]);
		Object.assign(_this, {
			thickness,
			color,
			quality
		});
		return _this;
	}
	/**
	* Get the angleStep by quality
	* @private
	*/
	OutlineFilter.getAngleStep = function(quality) {
		var samples = Math.max(quality * OutlineFilter.MAX_SAMPLES, OutlineFilter.MIN_SAMPLES);
		return (Math.PI * 2 / samples).toFixed(7);
	};
	OutlineFilter.prototype.apply = function(filterManager, input, output, clear) {
		this.uniforms.thickness[0] = this._thickness / input._frame.width;
		this.uniforms.thickness[1] = this._thickness / input._frame.height;
		filterManager.applyFilter(this, input, output, clear);
	};
	Object.defineProperty(OutlineFilter.prototype, "color", {
		get: function() {
			return rgb2hex(this.uniforms.outlineColor);
		},
		set: function(value) {
			hex2rgb(value, this.uniforms.outlineColor);
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(OutlineFilter.prototype, "thickness", {
		get: function() {
			return this._thickness;
		},
		set: function(value) {
			this._thickness = value;
			this.padding = value;
		},
		enumerable: false,
		configurable: true
	});
	/** The minimum number of samples for rendering outline. */
	OutlineFilter.MIN_SAMPLES = 1;
	/** The maximum number of samples for rendering outline. */
	OutlineFilter.MAX_SAMPLES = 100;
	return OutlineFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-pixelate@4.2.0_a89c966588beee5b7f0e8c0795a962d0/node_modules/@pixi/filter-pixelate/dist/filter-pixelate.esm.mjs
/*!
* @pixi/filter-pixelate - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-pixelate is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$8 = function(d, b) {
	extendStatics$8 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$8(d, b);
};
function __extends$8(d, b) {
	extendStatics$8(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$8 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$8 = "precision mediump float;\n\nvarying vec2 vTextureCoord;\n\nuniform vec2 size;\nuniform sampler2D uSampler;\n\nuniform vec4 filterArea;\n\nvec2 mapCoord( vec2 coord )\n{\n    coord *= filterArea.xy;\n    coord += filterArea.zw;\n\n    return coord;\n}\n\nvec2 unmapCoord( vec2 coord )\n{\n    coord -= filterArea.zw;\n    coord /= filterArea.xy;\n\n    return coord;\n}\n\nvec2 pixelate(vec2 coord, vec2 size)\n{\n	return floor( coord / size ) * size;\n}\n\nvoid main(void)\n{\n    vec2 coord = mapCoord(vTextureCoord);\n\n    coord = pixelate(coord, size);\n\n    coord = unmapCoord(coord);\n\n    gl_FragColor = texture2D(uSampler, coord);\n}\n";
(function(_super) {
	__extends$8(PixelateFilter, _super);
	/**
	* @param {PIXI.Point|Array<number>|number} [size=10] - Either the width/height of the size of the pixels, or square size
	*/
	function PixelateFilter(size) {
		if (size === void 0) size = 10;
		var _this = _super.call(this, vertex$8, fragment$8) || this;
		_this.size = size;
		return _this;
	}
	Object.defineProperty(PixelateFilter.prototype, "size", {
		get: function() {
			return this.uniforms.size;
		},
		set: function(value) {
			if (typeof value === "number") value = [value, value];
			this.uniforms.size = value;
		},
		enumerable: false,
		configurable: true
	});
	return PixelateFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-radial-blur@4._8d6e7a26767f9a5e686755810e216578/node_modules/@pixi/filter-radial-blur/dist/filter-radial-blur.esm.mjs
/*!
* @pixi/filter-radial-blur - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-radial-blur is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$7 = function(d, b) {
	extendStatics$7 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$7(d, b);
};
function __extends$7(d, b) {
	extendStatics$7(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$7 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$7 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform vec4 filterArea;\n\nuniform float uRadian;\nuniform vec2 uCenter;\nuniform float uRadius;\nuniform int uKernelSize;\n\nconst int MAX_KERNEL_SIZE = 2048;\n\nvoid main(void)\n{\n    vec4 color = texture2D(uSampler, vTextureCoord);\n\n    if (uKernelSize == 0)\n    {\n        gl_FragColor = color;\n        return;\n    }\n\n    float aspect = filterArea.y / filterArea.x;\n    vec2 center = uCenter.xy / filterArea.xy;\n    float gradient = uRadius / filterArea.x * 0.3;\n    float radius = uRadius / filterArea.x - gradient * 0.5;\n    int k = uKernelSize - 1;\n\n    vec2 coord = vTextureCoord;\n    vec2 dir = vec2(center - coord);\n    float dist = length(vec2(dir.x, dir.y * aspect));\n\n    float radianStep = uRadian;\n    if (radius >= 0.0 && dist > radius) {\n        float delta = dist - radius;\n        float gap = gradient;\n        float scale = 1.0 - abs(delta / gap);\n        if (scale <= 0.0) {\n            gl_FragColor = color;\n            return;\n        }\n        radianStep *= scale;\n    }\n    radianStep /= float(k);\n\n    float s = sin(radianStep);\n    float c = cos(radianStep);\n    mat2 rotationMatrix = mat2(vec2(c, -s), vec2(s, c));\n\n    for(int i = 0; i < MAX_KERNEL_SIZE - 1; i++) {\n        if (i == k) {\n            break;\n        }\n\n        coord -= center;\n        coord.y *= aspect;\n        coord = rotationMatrix * coord;\n        coord.y /= aspect;\n        coord += center;\n\n        vec4 sample = texture2D(uSampler, coord);\n\n        // switch to pre-multiplied alpha to correctly blur transparent images\n        // sample.rgb *= sample.a;\n\n        color += sample;\n    }\n\n    gl_FragColor = color / float(uKernelSize);\n}\n";
(function(_super) {
	__extends$7(RadialBlurFilter, _super);
	/**
	* @param {number} [angle=0] - Sets the angle of the motion for blur effect.
	* @param {PIXI.Point|number[]} [center=[0,0]] - The center of the radial.
	* @param {number} [kernelSize=5] - The kernelSize of the blur filter. Must be odd number >= 3
	* @param {number} [radius=-1] - The maximum size of the blur radius, `-1` is infinite
	*/
	function RadialBlurFilter(angle, center, kernelSize, radius) {
		if (angle === void 0) angle = 0;
		if (center === void 0) center = [0, 0];
		if (kernelSize === void 0) kernelSize = 5;
		if (radius === void 0) radius = -1;
		var _this = _super.call(this, vertex$7, fragment$7) || this;
		_this._angle = 0;
		_this.angle = angle;
		_this.center = center;
		_this.kernelSize = kernelSize;
		_this.radius = radius;
		return _this;
	}
	/**
	* Override existing apply method in PIXI.Filter
	* @private
	*/
	RadialBlurFilter.prototype.apply = function(filterManager, input, output, clear) {
		this.uniforms.uKernelSize = this._angle !== 0 ? this.kernelSize : 0;
		filterManager.applyFilter(this, input, output, clear);
	};
	Object.defineProperty(RadialBlurFilter.prototype, "angle", {
		get: function() {
			return this._angle;
		},
		set: function(value) {
			this._angle = value;
			this.uniforms.uRadian = value * Math.PI / 180;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(RadialBlurFilter.prototype, "center", {
		get: function() {
			return this.uniforms.uCenter;
		},
		set: function(value) {
			this.uniforms.uCenter = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(RadialBlurFilter.prototype, "radius", {
		get: function() {
			return this.uniforms.uRadius;
		},
		set: function(value) {
			if (value < 0 || value === Infinity) value = -1;
			this.uniforms.uRadius = value;
		},
		enumerable: false,
		configurable: true
	});
	return RadialBlurFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-reflection@4.2_ce4b3c96c74c4f3e64ad84b4eccc6e9a/node_modules/@pixi/filter-reflection/dist/filter-reflection.esm.mjs
/*!
* @pixi/filter-reflection - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-reflection is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$6 = function(d, b) {
	extendStatics$6 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$6(d, b);
};
function __extends$6(d, b) {
	extendStatics$6(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$6 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$6 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\n\nuniform vec4 filterArea;\nuniform vec4 filterClamp;\nuniform vec2 dimensions;\n\nuniform bool mirror;\nuniform float boundary;\nuniform vec2 amplitude;\nuniform vec2 waveLength;\nuniform vec2 alpha;\nuniform float time;\n\nfloat rand(vec2 co) {\n    return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);\n}\n\nvoid main(void)\n{\n    vec2 pixelCoord = vTextureCoord.xy * filterArea.xy;\n    vec2 coord = pixelCoord / dimensions;\n\n    if (coord.y < boundary) {\n        gl_FragColor = texture2D(uSampler, vTextureCoord);\n        return;\n    }\n\n    float k = (coord.y - boundary) / (1. - boundary + 0.0001);\n    float areaY = boundary * dimensions.y / filterArea.y;\n    float v = areaY + areaY - vTextureCoord.y;\n    float y = mirror ? v : vTextureCoord.y;\n\n    float _amplitude = ((amplitude.y - amplitude.x) * k + amplitude.x ) / filterArea.x;\n    float _waveLength = ((waveLength.y - waveLength.x) * k + waveLength.x) / filterArea.y;\n    float _alpha = (alpha.y - alpha.x) * k + alpha.x;\n\n    float x = vTextureCoord.x + cos(v * 6.28 / _waveLength - time) * _amplitude;\n    x = clamp(x, filterClamp.x, filterClamp.z);\n\n    vec4 color = texture2D(uSampler, vec2(x, y));\n\n    gl_FragColor = color * _alpha;\n}\n";
(function(_super) {
	__extends$6(ReflectionFilter, _super);
	/**
	* @param {object} [options] - The optional parameters of Reflection effect.
	* @param {number} [options.mirror=true] - `true` to reflect the image, `false` for waves-only
	* @param {number} [options.boundary=0.5] - Vertical position of the reflection point, default is 50% (middle)
	*                 smaller numbers produce a larger reflection, larger numbers produce a smaller reflection.
	* @param {number} [options.amplitude=[0, 20]] - Starting and ending amplitude of waves
	* @param {number} [options.waveLength=[30, 100]] - Starting and ending length of waves
	* @param {number} [options.alpha=[1, 1]] - Starting and ending alpha values
	* @param {number} [options.time=0] - Time for animating position of waves
	*/
	function ReflectionFilter(options) {
		var _this = _super.call(this, vertex$6, fragment$6) || this;
		/** Time for animating position of waves */
		_this.time = 0;
		_this.uniforms.amplitude = new Float32Array(2);
		_this.uniforms.waveLength = new Float32Array(2);
		_this.uniforms.alpha = new Float32Array(2);
		_this.uniforms.dimensions = new Float32Array(2);
		Object.assign(_this, ReflectionFilter.defaults, options);
		return _this;
	}
	/**
	* Override existing apply method in PIXI.Filter
	* @private
	*/
	ReflectionFilter.prototype.apply = function(filterManager, input, output, clear) {
		var _a, _b;
		this.uniforms.dimensions[0] = (_a = input.filterFrame) === null || _a === void 0 ? void 0 : _a.width;
		this.uniforms.dimensions[1] = (_b = input.filterFrame) === null || _b === void 0 ? void 0 : _b.height;
		this.uniforms.time = this.time;
		filterManager.applyFilter(this, input, output, clear);
	};
	Object.defineProperty(ReflectionFilter.prototype, "mirror", {
		get: function() {
			return this.uniforms.mirror;
		},
		set: function(value) {
			this.uniforms.mirror = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ReflectionFilter.prototype, "boundary", {
		get: function() {
			return this.uniforms.boundary;
		},
		set: function(value) {
			this.uniforms.boundary = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ReflectionFilter.prototype, "amplitude", {
		get: function() {
			return this.uniforms.amplitude;
		},
		set: function(value) {
			this.uniforms.amplitude[0] = value[0];
			this.uniforms.amplitude[1] = value[1];
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ReflectionFilter.prototype, "waveLength", {
		get: function() {
			return this.uniforms.waveLength;
		},
		set: function(value) {
			this.uniforms.waveLength[0] = value[0];
			this.uniforms.waveLength[1] = value[1];
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ReflectionFilter.prototype, "alpha", {
		get: function() {
			return this.uniforms.alpha;
		},
		set: function(value) {
			this.uniforms.alpha[0] = value[0];
			this.uniforms.alpha[1] = value[1];
		},
		enumerable: false,
		configurable: true
	});
	/** Default constructor options */
	ReflectionFilter.defaults = {
		mirror: true,
		boundary: .5,
		amplitude: [0, 20],
		waveLength: [30, 100],
		alpha: [1, 1],
		time: 0
	};
	return ReflectionFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-rgb-split@4.2._d3544fe7f6c4f94b910dbca89be3a680/node_modules/@pixi/filter-rgb-split/dist/filter-rgb-split.esm.mjs
/*!
* @pixi/filter-rgb-split - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-rgb-split is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$5 = function(d, b) {
	extendStatics$5 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$5(d, b);
};
function __extends$5(d, b) {
	extendStatics$5(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$5 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$5 = "precision mediump float;\n\nvarying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\nuniform vec4 filterArea;\nuniform vec2 red;\nuniform vec2 green;\nuniform vec2 blue;\n\nvoid main(void)\n{\n   gl_FragColor.r = texture2D(uSampler, vTextureCoord + red/filterArea.xy).r;\n   gl_FragColor.g = texture2D(uSampler, vTextureCoord + green/filterArea.xy).g;\n   gl_FragColor.b = texture2D(uSampler, vTextureCoord + blue/filterArea.xy).b;\n   gl_FragColor.a = texture2D(uSampler, vTextureCoord).a;\n}\n";
(function(_super) {
	__extends$5(RGBSplitFilter, _super);
	/**
	* @param {PIXI.Point | number[]} [red=[-10,0]] - Red channel offset
	* @param {PIXI.Point | number[]} [green=[0, 10]] - Green channel offset
	* @param {PIXI.Point | number[]} [blue=[0, 0]] - Blue channel offset
	*/
	function RGBSplitFilter(red, green, blue) {
		if (red === void 0) red = [-10, 0];
		if (green === void 0) green = [0, 10];
		if (blue === void 0) blue = [0, 0];
		var _this = _super.call(this, vertex$5, fragment$5) || this;
		_this.red = red;
		_this.green = green;
		_this.blue = blue;
		return _this;
	}
	Object.defineProperty(RGBSplitFilter.prototype, "red", {
		get: function() {
			return this.uniforms.red;
		},
		set: function(value) {
			this.uniforms.red = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(RGBSplitFilter.prototype, "green", {
		get: function() {
			return this.uniforms.green;
		},
		set: function(value) {
			this.uniforms.green = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(RGBSplitFilter.prototype, "blue", {
		get: function() {
			return this.uniforms.blue;
		},
		set: function(value) {
			this.uniforms.blue = value;
		},
		enumerable: false,
		configurable: true
	});
	return RGBSplitFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-shockwave@4.2._0efc0e6410262dd59b62dbb6167e7d5c/node_modules/@pixi/filter-shockwave/dist/filter-shockwave.esm.mjs
/*!
* @pixi/filter-shockwave - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-shockwave is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$4 = function(d, b) {
	extendStatics$4 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$4(d, b);
};
function __extends$4(d, b) {
	extendStatics$4(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$4 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$4 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform vec4 filterArea;\nuniform vec4 filterClamp;\n\nuniform vec2 center;\n\nuniform float amplitude;\nuniform float wavelength;\n// uniform float power;\nuniform float brightness;\nuniform float speed;\nuniform float radius;\n\nuniform float time;\n\nconst float PI = 3.14159;\n\nvoid main()\n{\n    float halfWavelength = wavelength * 0.5 / filterArea.x;\n    float maxRadius = radius / filterArea.x;\n    float currentRadius = time * speed / filterArea.x;\n\n    float fade = 1.0;\n\n    if (maxRadius > 0.0) {\n        if (currentRadius > maxRadius) {\n            gl_FragColor = texture2D(uSampler, vTextureCoord);\n            return;\n        }\n        fade = 1.0 - pow(currentRadius / maxRadius, 2.0);\n    }\n\n    vec2 dir = vec2(vTextureCoord - center / filterArea.xy);\n    dir.y *= filterArea.y / filterArea.x;\n    float dist = length(dir);\n\n    if (dist <= 0.0 || dist < currentRadius - halfWavelength || dist > currentRadius + halfWavelength) {\n        gl_FragColor = texture2D(uSampler, vTextureCoord);\n        return;\n    }\n\n    vec2 diffUV = normalize(dir);\n\n    float diff = (dist - currentRadius) / halfWavelength;\n\n    float p = 1.0 - pow(abs(diff), 2.0);\n\n    // float powDiff = diff * pow(p, 2.0) * ( amplitude * fade );\n    float powDiff = 1.25 * sin(diff * PI) * p * ( amplitude * fade );\n\n    vec2 offset = diffUV * powDiff / filterArea.xy;\n\n    // Do clamp :\n    vec2 coord = vTextureCoord + offset;\n    vec2 clampedCoord = clamp(coord, filterClamp.xy, filterClamp.zw);\n    vec4 color = texture2D(uSampler, clampedCoord);\n    if (coord != clampedCoord) {\n        color *= max(0.0, 1.0 - length(coord - clampedCoord));\n    }\n\n    // No clamp :\n    // gl_FragColor = texture2D(uSampler, vTextureCoord + offset);\n\n    color.rgb *= 1.0 + (brightness - 1.0) * p * fade;\n\n    gl_FragColor = color;\n}\n";
(function(_super) {
	__extends$4(ShockwaveFilter, _super);
	/**
	* @param {PIXI.Point|number[]} [center=[0.5, 0.5]] - See `center` property.
	* @param {object} [options] - The optional parameters of shockwave filter.
	* @param {number} [options.amplitude=0.5] - See `amplitude`` property.
	* @param {number} [options.wavelength=1.0] - See `wavelength` property.
	* @param {number} [options.speed=500.0] - See `speed` property.
	* @param {number} [options.brightness=8] - See `brightness` property.
	* @param {number} [options.radius=4] - See `radius` property.
	* @param {number} [time=0] - See `time` property.
	*/
	function ShockwaveFilter(center, options, time) {
		if (center === void 0) center = [0, 0];
		if (time === void 0) time = 0;
		var _this = _super.call(this, vertex$4, fragment$4) || this;
		_this.center = center;
		Object.assign(_this, ShockwaveFilter.defaults, options);
		_this.time = time;
		return _this;
	}
	ShockwaveFilter.prototype.apply = function(filterManager, input, output, clear) {
		this.uniforms.time = this.time;
		filterManager.applyFilter(this, input, output, clear);
	};
	Object.defineProperty(ShockwaveFilter.prototype, "center", {
		get: function() {
			return this.uniforms.center;
		},
		set: function(value) {
			this.uniforms.center = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ShockwaveFilter.prototype, "amplitude", {
		get: function() {
			return this.uniforms.amplitude;
		},
		set: function(value) {
			this.uniforms.amplitude = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ShockwaveFilter.prototype, "wavelength", {
		get: function() {
			return this.uniforms.wavelength;
		},
		set: function(value) {
			this.uniforms.wavelength = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ShockwaveFilter.prototype, "brightness", {
		get: function() {
			return this.uniforms.brightness;
		},
		set: function(value) {
			this.uniforms.brightness = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ShockwaveFilter.prototype, "speed", {
		get: function() {
			return this.uniforms.speed;
		},
		set: function(value) {
			this.uniforms.speed = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ShockwaveFilter.prototype, "radius", {
		get: function() {
			return this.uniforms.radius;
		},
		set: function(value) {
			this.uniforms.radius = value;
		},
		enumerable: false,
		configurable: true
	});
	/** Default constructor options. */
	ShockwaveFilter.defaults = {
		amplitude: 30,
		wavelength: 160,
		brightness: 1,
		speed: 500,
		radius: -1
	};
	return ShockwaveFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-simple-lightma_460668d77e0d5ca1c69e24ee2139afd2/node_modules/@pixi/filter-simple-lightmap/dist/filter-simple-lightmap.esm.mjs
/*!
* @pixi/filter-simple-lightmap - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-simple-lightmap is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$3 = function(d, b) {
	extendStatics$3 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$3(d, b);
};
function __extends$3(d, b) {
	extendStatics$3(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$3 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$3 = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform sampler2D uLightmap;\nuniform vec4 filterArea;\nuniform vec2 dimensions;\nuniform vec4 ambientColor;\nvoid main() {\n    vec4 diffuseColor = texture2D(uSampler, vTextureCoord);\n    vec2 lightCoord = (vTextureCoord * filterArea.xy) / dimensions;\n    vec4 light = texture2D(uLightmap, lightCoord);\n    vec3 ambient = ambientColor.rgb * ambientColor.a;\n    vec3 intensity = ambient + light.rgb;\n    vec3 finalColor = diffuseColor.rgb * intensity;\n    gl_FragColor = vec4(finalColor, diffuseColor.a);\n}\n";
(function(_super) {
	__extends$3(SimpleLightmapFilter, _super);
	/**
	* @param {PIXI.Texture} texture - a texture where your lightmap is rendered
	* @param {Array<number>|number} [color=0x000000] - An RGBA array of the ambient color
	* @param {number} [alpha=1] - Default alpha set independent of color (if it's a number, not array).
	*/
	function SimpleLightmapFilter(texture, color, alpha) {
		if (color === void 0) color = 0;
		if (alpha === void 0) alpha = 1;
		var _this = _super.call(this, vertex$3, fragment$3) || this;
		_this._color = 0;
		_this.uniforms.dimensions = new Float32Array(2);
		_this.uniforms.ambientColor = new Float32Array([
			0,
			0,
			0,
			alpha
		]);
		_this.texture = texture;
		_this.color = color;
		return _this;
	}
	/**
	* Applies the filter.
	* @private
	* @param {PIXI.FilterManager} filterManager - The manager.
	* @param {PIXI.RenderTarget} input - The input target.
	* @param {PIXI.RenderTarget} output - The output target.
	*/
	SimpleLightmapFilter.prototype.apply = function(filterManager, input, output, clear) {
		var _a, _b;
		this.uniforms.dimensions[0] = (_a = input.filterFrame) === null || _a === void 0 ? void 0 : _a.width;
		this.uniforms.dimensions[1] = (_b = input.filterFrame) === null || _b === void 0 ? void 0 : _b.height;
		filterManager.applyFilter(this, input, output, clear);
	};
	Object.defineProperty(SimpleLightmapFilter.prototype, "texture", {
		get: function() {
			return this.uniforms.uLightmap;
		},
		set: function(value) {
			this.uniforms.uLightmap = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(SimpleLightmapFilter.prototype, "color", {
		get: function() {
			return this._color;
		},
		set: function(value) {
			var arr = this.uniforms.ambientColor;
			if (typeof value === "number") {
				hex2rgb(value, arr);
				this._color = value;
			} else {
				arr[0] = value[0];
				arr[1] = value[1];
				arr[2] = value[2];
				arr[3] = value[3];
				this._color = rgb2hex(arr);
			}
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(SimpleLightmapFilter.prototype, "alpha", {
		get: function() {
			return this.uniforms.ambientColor[3];
		},
		set: function(value) {
			this.uniforms.ambientColor[3] = value;
		},
		enumerable: false,
		configurable: true
	});
	return SimpleLightmapFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-tilt-shift@4.2_06da17d7b4abd04911ebf70db226d5af/node_modules/@pixi/filter-tilt-shift/dist/filter-tilt-shift.esm.mjs
/*!
* @pixi/filter-tilt-shift - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-tilt-shift is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$2 = function(d, b) {
	extendStatics$2 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$2(d, b);
};
function __extends$2(d, b) {
	extendStatics$2(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$2 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$2 = "varying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\nuniform float blur;\nuniform float gradientBlur;\nuniform vec2 start;\nuniform vec2 end;\nuniform vec2 delta;\nuniform vec2 texSize;\n\nfloat random(vec3 scale, float seed)\n{\n    return fract(sin(dot(gl_FragCoord.xyz + seed, scale)) * 43758.5453 + seed);\n}\n\nvoid main(void)\n{\n    vec4 color = vec4(0.0);\n    float total = 0.0;\n\n    float offset = random(vec3(12.9898, 78.233, 151.7182), 0.0);\n    vec2 normal = normalize(vec2(start.y - end.y, end.x - start.x));\n    float radius = smoothstep(0.0, 1.0, abs(dot(vTextureCoord * texSize - start, normal)) / gradientBlur) * blur;\n\n    for (float t = -30.0; t <= 30.0; t++)\n    {\n        float percent = (t + offset - 0.5) / 30.0;\n        float weight = 1.0 - abs(percent);\n        vec4 sample = texture2D(uSampler, vTextureCoord + delta / texSize * percent * radius);\n        sample.rgb *= sample.a;\n        color += sample * weight;\n        total += weight;\n    }\n\n    color /= total;\n    color.rgb /= color.a + 0.00001;\n\n    gl_FragColor = color;\n}\n";
/**
* A TiltShiftAxisFilter.
*
* @class
* @extends PIXI.Filter
* @memberof PIXI.filters
* @private
*/
var TiltShiftAxisFilter = function(_super) {
	__extends$2(TiltShiftAxisFilter, _super);
	function TiltShiftAxisFilter(blur, gradientBlur, start, end) {
		if (blur === void 0) blur = 100;
		if (gradientBlur === void 0) gradientBlur = 600;
		var _this = _super.call(this, vertex$2, fragment$2) || this;
		_this.uniforms.blur = blur;
		_this.uniforms.gradientBlur = gradientBlur;
		_this.uniforms.start = start || new Point(0, window.innerHeight / 2);
		_this.uniforms.end = end || new Point(600, window.innerHeight / 2);
		_this.uniforms.delta = new Point(30, 30);
		_this.uniforms.texSize = new Point(window.innerWidth, window.innerHeight);
		_this.updateDelta();
		return _this;
	}
	/**
	* Updates the filter delta values.
	* This is overridden in the X and Y filters, does nothing for this class.
	*
	*/
	TiltShiftAxisFilter.prototype.updateDelta = function() {
		this.uniforms.delta.x = 0;
		this.uniforms.delta.y = 0;
	};
	Object.defineProperty(TiltShiftAxisFilter.prototype, "blur", {
		get: function() {
			return this.uniforms.blur;
		},
		set: function(value) {
			this.uniforms.blur = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(TiltShiftAxisFilter.prototype, "gradientBlur", {
		get: function() {
			return this.uniforms.gradientBlur;
		},
		set: function(value) {
			this.uniforms.gradientBlur = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(TiltShiftAxisFilter.prototype, "start", {
		get: function() {
			return this.uniforms.start;
		},
		set: function(value) {
			this.uniforms.start = value;
			this.updateDelta();
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(TiltShiftAxisFilter.prototype, "end", {
		get: function() {
			return this.uniforms.end;
		},
		set: function(value) {
			this.uniforms.end = value;
			this.updateDelta();
		},
		enumerable: false,
		configurable: true
	});
	return TiltShiftAxisFilter;
}(Filter);
/**
* A TiltShiftXFilter.
*
* @class
* @extends PIXI.TiltShiftAxisFilter
* @memberof PIXI.filters
* @private
*/
var TiltShiftXFilter = function(_super) {
	__extends$2(TiltShiftXFilter, _super);
	function TiltShiftXFilter() {
		return _super !== null && _super.apply(this, arguments) || this;
	}
	/**
	* Updates the filter delta values.
	*/
	TiltShiftXFilter.prototype.updateDelta = function() {
		var dx = this.uniforms.end.x - this.uniforms.start.x;
		var dy = this.uniforms.end.y - this.uniforms.start.y;
		var d = Math.sqrt(dx * dx + dy * dy);
		this.uniforms.delta.x = dx / d;
		this.uniforms.delta.y = dy / d;
	};
	return TiltShiftXFilter;
}(TiltShiftAxisFilter);
/**
* A TiltShiftYFilter.
*
* @class
* @extends PIXI.TiltShiftAxisFilter
* @memberof PIXI.filters
* @private
*/
var TiltShiftYFilter = function(_super) {
	__extends$2(TiltShiftYFilter, _super);
	function TiltShiftYFilter() {
		return _super !== null && _super.apply(this, arguments) || this;
	}
	/**
	* Updates the filter delta values.
	*/
	TiltShiftYFilter.prototype.updateDelta = function() {
		var dx = this.uniforms.end.x - this.uniforms.start.x;
		var dy = this.uniforms.end.y - this.uniforms.start.y;
		var d = Math.sqrt(dx * dx + dy * dy);
		this.uniforms.delta.x = -dy / d;
		this.uniforms.delta.y = dx / d;
	};
	return TiltShiftYFilter;
}(TiltShiftAxisFilter);
(function(_super) {
	__extends$2(TiltShiftFilter, _super);
	/**
	* @param {number} [blur=100] - The strength of the blur.
	* @param {number} [gradientBlur=600] - The strength of the gradient blur.
	* @param {PIXI.Point} [start=null] - The Y value to start the effect at.
	* @param {PIXI.Point} [end=null] - The Y value to end the effect at.
	*/
	function TiltShiftFilter(blur, gradientBlur, start, end) {
		if (blur === void 0) blur = 100;
		if (gradientBlur === void 0) gradientBlur = 600;
		var _this = _super.call(this) || this;
		_this.tiltShiftXFilter = new TiltShiftXFilter(blur, gradientBlur, start, end);
		_this.tiltShiftYFilter = new TiltShiftYFilter(blur, gradientBlur, start, end);
		return _this;
	}
	TiltShiftFilter.prototype.apply = function(filterManager, input, output, clearMode) {
		var renderTarget = filterManager.getFilterTexture();
		this.tiltShiftXFilter.apply(filterManager, input, renderTarget, 1);
		this.tiltShiftYFilter.apply(filterManager, renderTarget, output, clearMode);
		filterManager.returnFilterTexture(renderTarget);
	};
	Object.defineProperty(TiltShiftFilter.prototype, "blur", {
		get: function() {
			return this.tiltShiftXFilter.blur;
		},
		set: function(value) {
			this.tiltShiftXFilter.blur = this.tiltShiftYFilter.blur = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(TiltShiftFilter.prototype, "gradientBlur", {
		get: function() {
			return this.tiltShiftXFilter.gradientBlur;
		},
		set: function(value) {
			this.tiltShiftXFilter.gradientBlur = this.tiltShiftYFilter.gradientBlur = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(TiltShiftFilter.prototype, "start", {
		get: function() {
			return this.tiltShiftXFilter.start;
		},
		set: function(value) {
			this.tiltShiftXFilter.start = this.tiltShiftYFilter.start = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(TiltShiftFilter.prototype, "end", {
		get: function() {
			return this.tiltShiftXFilter.end;
		},
		set: function(value) {
			this.tiltShiftXFilter.end = this.tiltShiftYFilter.end = value;
		},
		enumerable: false,
		configurable: true
	});
	return TiltShiftFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-twist@4.2.0_@p_af4b1d0a245f062fc59b392f7355a910/node_modules/@pixi/filter-twist/dist/filter-twist.esm.mjs
/*!
* @pixi/filter-twist - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-twist is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics$1 = function(d, b) {
	extendStatics$1 = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics$1(d, b);
};
function __extends$1(d, b) {
	extendStatics$1(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
var vertex$1 = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment$1 = "varying vec2 vTextureCoord;\n\nuniform sampler2D uSampler;\nuniform float radius;\nuniform float angle;\nuniform vec2 offset;\nuniform vec4 filterArea;\n\nvec2 mapCoord( vec2 coord )\n{\n    coord *= filterArea.xy;\n    coord += filterArea.zw;\n\n    return coord;\n}\n\nvec2 unmapCoord( vec2 coord )\n{\n    coord -= filterArea.zw;\n    coord /= filterArea.xy;\n\n    return coord;\n}\n\nvec2 twist(vec2 coord)\n{\n    coord -= offset;\n\n    float dist = length(coord);\n\n    if (dist < radius)\n    {\n        float ratioDist = (radius - dist) / radius;\n        float angleMod = ratioDist * ratioDist * angle;\n        float s = sin(angleMod);\n        float c = cos(angleMod);\n        coord = vec2(coord.x * c - coord.y * s, coord.x * s + coord.y * c);\n    }\n\n    coord += offset;\n\n    return coord;\n}\n\nvoid main(void)\n{\n\n    vec2 coord = mapCoord(vTextureCoord);\n\n    coord = twist(coord);\n\n    coord = unmapCoord(coord);\n\n    gl_FragColor = texture2D(uSampler, coord );\n\n}\n";
(function(_super) {
	__extends$1(TwistFilter, _super);
	/**
	* @param {object} [options] - Object object to use.
	* @param {number} [options.radius=200] - The radius of the twist.
	* @param {number} [options.angle=4] - The angle of the twist.
	* @param {number} [options.padding=20] - Padding for filter area.
	* @param {PIXI.Point} [options.offset] - Center of twist, in local, pixel coordinates.
	*/
	function TwistFilter(options) {
		var _this = _super.call(this, vertex$1, fragment$1) || this;
		Object.assign(_this, TwistFilter.defaults, options);
		return _this;
	}
	Object.defineProperty(TwistFilter.prototype, "offset", {
		get: function() {
			return this.uniforms.offset;
		},
		set: function(value) {
			this.uniforms.offset = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(TwistFilter.prototype, "radius", {
		get: function() {
			return this.uniforms.radius;
		},
		set: function(value) {
			this.uniforms.radius = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(TwistFilter.prototype, "angle", {
		get: function() {
			return this.uniforms.angle;
		},
		set: function(value) {
			this.uniforms.angle = value;
		},
		enumerable: false,
		configurable: true
	});
	/** Default constructor options. */
	TwistFilter.defaults = {
		radius: 200,
		angle: 4,
		padding: 20,
		offset: new Point()
	};
	return TwistFilter;
})(Filter);
//#endregion
//#region ../../node_modules/.pnpm/@pixi+filter-zoom-blur@4.2._9e0c441fa3bd8c53a09e9a32cb7e1cc5/node_modules/@pixi/filter-zoom-blur/dist/filter-zoom-blur.esm.mjs
/*!
* @pixi/filter-zoom-blur - v4.2.0
* Compiled Fri, 05 Aug 2022 19:53:35 UTC
*
* @pixi/filter-zoom-blur is licensed under the MIT License.
* http://www.opensource.org/licenses/mit-license
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var extendStatics = function(d, b) {
	extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d, b) {
		d.__proto__ = b;
	} || function(d, b) {
		for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p];
	};
	return extendStatics(d, b);
};
function __extends(d, b) {
	extendStatics(d, b);
	function __() {
		this.constructor = d;
	}
	d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
function __rest(s, e) {
	var t = {};
	for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0) t[p] = s[p];
	if (s != null && typeof Object.getOwnPropertySymbols === "function") {
		for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i])) t[p[i]] = s[p[i]];
	}
	return t;
}
var vertex = "attribute vec2 aVertexPosition;\nattribute vec2 aTextureCoord;\n\nuniform mat3 projectionMatrix;\n\nvarying vec2 vTextureCoord;\n\nvoid main(void)\n{\n    gl_Position = vec4((projectionMatrix * vec3(aVertexPosition, 1.0)).xy, 0.0, 1.0);\n    vTextureCoord = aTextureCoord;\n}";
var fragment = "varying vec2 vTextureCoord;\nuniform sampler2D uSampler;\nuniform vec4 filterArea;\n\nuniform vec2 uCenter;\nuniform float uStrength;\nuniform float uInnerRadius;\nuniform float uRadius;\n\nconst float MAX_KERNEL_SIZE = ${maxKernelSize};\n\n// author: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/\nhighp float rand(vec2 co, float seed) {\n    const highp float a = 12.9898, b = 78.233, c = 43758.5453;\n    highp float dt = dot(co + seed, vec2(a, b)), sn = mod(dt, 3.14159);\n    return fract(sin(sn) * c + seed);\n}\n\nvoid main() {\n\n    float minGradient = uInnerRadius * 0.3;\n    float innerRadius = (uInnerRadius + minGradient * 0.5) / filterArea.x;\n\n    float gradient = uRadius * 0.3;\n    float radius = (uRadius - gradient * 0.5) / filterArea.x;\n\n    float countLimit = MAX_KERNEL_SIZE;\n\n    vec2 dir = vec2(uCenter.xy / filterArea.xy - vTextureCoord);\n    float dist = length(vec2(dir.x, dir.y * filterArea.y / filterArea.x));\n\n    float strength = uStrength;\n\n    float delta = 0.0;\n    float gap;\n    if (dist < innerRadius) {\n        delta = innerRadius - dist;\n        gap = minGradient;\n    } else if (radius >= 0.0 && dist > radius) { // radius < 0 means it's infinity\n        delta = dist - radius;\n        gap = gradient;\n    }\n\n    if (delta > 0.0) {\n        float normalCount = gap / filterArea.x;\n        delta = (normalCount - delta) / normalCount;\n        countLimit *= delta;\n        strength *= delta;\n        if (countLimit < 1.0)\n        {\n            gl_FragColor = texture2D(uSampler, vTextureCoord);\n            return;\n        }\n    }\n\n    // randomize the lookup values to hide the fixed number of samples\n    float offset = rand(vTextureCoord, 0.0);\n\n    float total = 0.0;\n    vec4 color = vec4(0.0);\n\n    dir *= strength;\n\n    for (float t = 0.0; t < MAX_KERNEL_SIZE; t++) {\n        float percent = (t + offset) / MAX_KERNEL_SIZE;\n        float weight = 4.0 * (percent - percent * percent);\n        vec2 p = vTextureCoord + dir * percent;\n        vec4 sample = texture2D(uSampler, p);\n\n        // switch to pre-multiplied alpha to correctly blur transparent images\n        // sample.rgb *= sample.a;\n\n        color += sample * weight;\n        total += weight;\n\n        if (t > countLimit){\n            break;\n        }\n    }\n\n    color /= total;\n    // switch back from pre-multiplied alpha\n    // color.rgb /= color.a + 0.00001;\n\n    gl_FragColor = color;\n}\n";
(function(_super) {
	__extends(ZoomBlurFilter, _super);
	/**
	* @param {object} [options] - Filter options to use.
	* @param {number} [options.strength=0.1] - Sets the strength of the zoom blur effect
	* @param {PIXI.Point|number[]} [options.center=[0,0]] - The center of the zoom.
	* @param {number} [options.innerRadius=0] - The inner radius of zoom. The part in inner circle won't apply
	*        zoom blur effect.
	* @param {number} [options.radius=-1] - See `radius` property.
	* @param {number} [options.maxKernelSize=32] - On older iOS devices, it's better to not go above `13.0`.
	*        Decreasing this value will produce a lower-quality blur effect with more dithering.
	*/
	function ZoomBlurFilter(options) {
		var _this = this;
		var _a = Object.assign(ZoomBlurFilter.defaults, options), maxKernelSize = _a.maxKernelSize, rest = __rest(_a, ["maxKernelSize"]);
		_this = _super.call(this, vertex, fragment.replace("${maxKernelSize}", maxKernelSize.toFixed(1))) || this;
		Object.assign(_this, rest);
		return _this;
	}
	Object.defineProperty(ZoomBlurFilter.prototype, "center", {
		get: function() {
			return this.uniforms.uCenter;
		},
		set: function(value) {
			this.uniforms.uCenter = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ZoomBlurFilter.prototype, "strength", {
		get: function() {
			return this.uniforms.uStrength;
		},
		set: function(value) {
			this.uniforms.uStrength = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ZoomBlurFilter.prototype, "innerRadius", {
		get: function() {
			return this.uniforms.uInnerRadius;
		},
		set: function(value) {
			this.uniforms.uInnerRadius = value;
		},
		enumerable: false,
		configurable: true
	});
	Object.defineProperty(ZoomBlurFilter.prototype, "radius", {
		get: function() {
			return this.uniforms.uRadius;
		},
		set: function(value) {
			if (value < 0 || value === Infinity) value = -1;
			this.uniforms.uRadius = value;
		},
		enumerable: false,
		configurable: true
	});
	/** Default constructor options. */
	ZoomBlurFilter.defaults = {
		strength: .1,
		center: [0, 0],
		innerRadius: 0,
		radius: -1,
		maxKernelSize: 32
	};
	return ZoomBlurFilter;
})(Filter);
//#endregion
//#region ../../packages/stage-ui-live2d/src/utils/live2d-validator.ts
var import_jszip_min = /* @__PURE__ */ __toESM(require_jszip_min(), 1);
async function validateLive2DZip(file) {
	const zip = await import_jszip_min.default.loadAsync(file);
	const allPaths = Object.keys(zip.files);
	const report = {
		fileName: file.name || "live2d-model.zip",
		totalFiles: allPaths.length,
		status: "VALID",
		entryPoint: null,
		structureType: "Unknown",
		errors: [],
		warnings: [],
		checks: []
	};
	const model3Files = allPaths.filter((p) => p.endsWith(".model3.json"));
	if (model3Files.length > 0) {
		report.entryPoint = model3Files[0];
		report.structureType = "Standard (model3.json)";
		report.checks.push(`Entry point identified: ${report.entryPoint}`);
	} else {
		const mocFiles = allPaths.filter((p) => p.endsWith(".moc3"));
		if (mocFiles.length === 1) {
			report.structureType = "Heuristic (Loose Files)";
			report.checks.push(`Heuristic match found: Unique MOC file ${mocFiles[0]}`);
		} else report.errors.push(`Invalid Structure: No .model3.json found and ${mocFiles.length} .moc3 files encountered.`);
	}
	const mocPath = allPaths.find((p) => p.endsWith(".moc3"));
	if (mocPath) {
		const buf = await zip.file(mocPath).async("uint8array");
		const header = String.fromCharCode(...buf.slice(0, 4));
		const ver = buf[4];
		const sizeMb = buf.length / 1024 / 1024;
		report.mocInfo = {
			header,
			ver,
			size: buf.length
		};
		if (header !== "MOC3") report.errors.push(`Invalid MOC Header: "${header}" (Expected MOC3)`);
		else report.checks.push(`MOC3 Header Valid (Sub-version: ${ver}, Size: ${sizeMb.toFixed(2)} MB)`);
		if (sizeMb > 100) report.errors.push(`CRITICAL WEIGHT: MOC file is ${sizeMb.toFixed(2)} MB. This "Mega-Model" likely exceeds browser WASM memory limits.`);
		else if (sizeMb > 30) report.warnings.push(`HEAVY RESOURCE: MOC file is ${sizeMb.toFixed(2)} MB. This may cause performance issues in web browsers.`);
	}
	const basenames = /* @__PURE__ */ new Map();
	allPaths.forEach((p) => {
		if (p.endsWith("/")) return;
		const base = p.split(/[\\/]/).pop();
		if (!basenames.has(base)) basenames.set(base, []);
		basenames.get(base).push(p);
	});
	for (const [base, paths] of basenames.entries()) if (paths.length > 1) report.errors.push(`BASENAME COLLISION: Filename "${base}" exists in multiple locations: ${paths.join(", ")}. This causes data loss in AIRI's loader.`);
	if (report.entryPoint) try {
		const content = await zip.file(report.entryPoint).async("text");
		const json = JSON.parse(content);
		const baseDir = report.entryPoint.split(/[\\/]/).slice(0, -1).join("/");
		const resolve = (rel) => {
			if (!rel) return "";
			const parts = baseDir ? [...baseDir.split("/"), ...rel.split(/[\\/]/)] : rel.split(/[\\/]/);
			const stack = [];
			for (const p of parts) {
				if (p === "." || p === "") continue;
				if (p === "..") stack.pop();
				else stack.push(p);
			}
			return stack.join("/");
		};
		const checkRef = (rel, type) => {
			const full = resolve(rel);
			if (!allPaths.includes(full)) {
				const fuzzy = allPaths.find((p) => p.toLowerCase() === full.toLowerCase());
				if (fuzzy) report.errors.push(`CASE SENSITIVITY MISMATCH: "${rel}" expects "${full}" but ZIP contains "${fuzzy}". Browsers are case-sensitive.`);
				else report.errors.push(`MISSING REFERENCE: ${type} "${rel}" (expected at "${full}") not found in ZIP.`);
			}
		};
		const refs = json.FileReferences || {};
		if (refs.Moc) checkRef(refs.Moc, "MOC");
		if (Array.isArray(refs.Textures)) refs.Textures.forEach((t) => checkRef(t, "Texture"));
		if (refs.Physics) checkRef(refs.Physics, "Physics");
		if (Array.isArray(refs.Expressions)) refs.Expressions.forEach((e) => checkRef(typeof e === "string" ? e : e.File, "Expression"));
	} catch (e) {
		report.errors.push(`JSON PARSE ERROR: Failed to parse ${report.entryPoint}: ${e.message}`);
	}
	if (report.errors.length > 0) report.status = "INVALID";
	else if (report.warnings.length > 0) report.status = "WARNING";
	else report.status = "VALID";
	return report;
}
//#endregion
//#region ../../packages/stage-ui-live2d/src/composables/live2d/animation.ts
/**
* This is to simulate idle eye saccades and focus (head) movements in a *pretty* naive way.
* Not using any reactivity here as it's not yet needed.
* Keeping it here as a composable for future extension.
*/
function useLive2DIdleEyeFocus() {
	let nextSaccadeAfter = -1;
	let focusTarget;
	let lastSaccadeAt = -1;
	function update(model, now) {
		if (now >= nextSaccadeAfter || now < lastSaccadeAt) {
			focusTarget = [MathUtils.randFloat(-1, 1), MathUtils.randFloat(-1, .7)];
			lastSaccadeAt = now;
			nextSaccadeAfter = now + randomSaccadeInterval() / 1e3;
			model.focusController.focus(focusTarget[0] * .5, focusTarget[1] * .5, false);
		}
		model.focusController.update(now - lastSaccadeAt);
		const coreModel = model.coreModel;
		coreModel.setParameterValueById("ParamEyeBallX", MathUtils.lerp(coreModel.getParameterValueById("ParamEyeBallX"), focusTarget[0], .3));
		coreModel.setParameterValueById("ParamEyeBallY", MathUtils.lerp(coreModel.getParameterValueById("ParamEyeBallY"), focusTarget[1], .3));
	}
	return { update };
}
//#endregion
//#region ../../packages/stage-ui-live2d/src/composables/live2d/beat-sync.ts
var defaultStyles = {
	"punchy-v": {
		topYaw: 10,
		topRoll: 8,
		bottomDip: 4,
		pattern: "v"
	},
	"balanced-v": {
		topYaw: 6,
		topRoll: 0,
		bottomDip: 6,
		pattern: "v"
	},
	"swing-lr": {
		topYaw: 8,
		topRoll: 0,
		bottomDip: 6,
		swingLift: 8,
		pattern: "swing"
	},
	"sway-sine": {
		topYaw: 10,
		topRoll: 0,
		bottomDip: 0,
		swingLift: 10,
		pattern: "sway"
	}
};
function createBeatSyncController(options) {
	const { baseAngles: baseAnglesGetter, releaseDelayMs = 1800, defaultIntervalMs = 600, styles = {}, initialStyle = "punchy-v", autoStyleShift = false } = options;
	const styleMap = {
		...defaultStyles,
		...styles
	};
	const targetX = ref(0);
	const targetY = ref(0);
	const targetZ = ref(0);
	const velocityX = ref(0);
	const velocityY = ref(0);
	const velocityZ = ref(0);
	const segments = ref([]);
	const currentTopSide = ref("left");
	const primed = ref(false);
	const patternStarted = ref(false);
	const lastBeatTimestamp = ref(null);
	const lastInterval = ref(null);
	const avgInterval = ref(null);
	const style = ref(initialStyle);
	const autoShift = ref(autoStyleShift);
	const baseAngles = computed(() => baseAnglesGetter());
	function lerp(from, to, t) {
		return from + (to - from) * t;
	}
	function easeOutCubic(t) {
		return 1 - (1 - t) ** 3;
	}
	function getStyleConfig() {
		return styleMap[style.value] || defaultStyles["punchy-v"];
	}
	function getTopPose(side) {
		const { topYaw, topRoll, swingLift, pattern } = getStyleConfig();
		const direction = side === "left" ? -1 : 1;
		const zOffset = pattern === "swing" || pattern === "sway" ? swingLift ?? topRoll : topRoll;
		const z = baseAngles.value.z + (pattern === "swing" || pattern === "sway" ? zOffset : direction * zOffset);
		return {
			y: baseAngles.value.y + direction * topYaw,
			z
		};
	}
	function getBottomPose() {
		const { bottomDip } = getStyleConfig();
		return {
			y: baseAngles.value.y,
			z: baseAngles.value.z - bottomDip
		};
	}
	function updateTargets(now) {
		let currentY = targetY.value;
		let currentZ = targetZ.value;
		if (!primed.value && !segments.value.length) {
			currentY = baseAngles.value.y;
			currentZ = baseAngles.value.z;
		}
		currentY ??= baseAngles.value.y;
		currentZ ??= baseAngles.value.z;
		while (segments.value.length) {
			const segment = segments.value[0];
			if (now < segment.start) {
				currentY = segment.fromY;
				currentZ = segment.fromZ;
				break;
			}
			const progress = Math.min(1, (now - segment.start) / Math.max(segment.duration, 1));
			const eased = easeOutCubic(progress);
			currentY = lerp(segment.fromY, segment.toY, eased);
			currentZ = lerp(segment.fromZ, segment.toZ, eased);
			if (progress >= 1) {
				segments.value.shift();
				continue;
			}
			break;
		}
		const lastBeat = lastBeatTimestamp.value;
		const timeSinceBeat = primed.value && lastBeat != null ? now - lastBeat : Infinity;
		if (primed.value && !segments.value.length && timeSinceBeat > releaseDelayMs) {
			primed.value = false;
			patternStarted.value = false;
			currentTopSide.value = "left";
			segments.value = [];
			lastBeatTimestamp.value = null;
			currentY = baseAngles.value.y;
			currentZ = baseAngles.value.z;
			velocityY.value *= .5;
			velocityZ.value *= .5;
		}
		targetY.value = currentY;
		targetZ.value = currentZ;
	}
	function scheduleBeat(timestamp) {
		const now = timestamp != null && Number.isFinite(timestamp) ? Number(timestamp) : typeof performance !== "undefined" ? performance.now() : Date.now();
		updateTargets(now);
		if (!primed.value) {
			primed.value = true;
			lastBeatTimestamp.value = now;
			return;
		}
		const interval = Math.min(2e3, Math.max(220, lastBeatTimestamp.value != null ? now - lastBeatTimestamp.value : defaultIntervalMs));
		lastBeatTimestamp.value = now;
		lastInterval.value = interval;
		avgInterval.value = avgInterval.value == null ? interval : avgInterval.value * .7 + interval * .3;
		if (autoShift.value && avgInterval.value) {
			const bpm = 6e4 / avgInterval.value;
			const targetStyle = bpm < 120 ? "swing-lr" : bpm < 180 ? "balanced-v" : "punchy-v";
			if (targetStyle !== style.value) style.value = targetStyle;
		}
		const halfDuration = Math.max(80, interval / 2);
		const startPose = {
			y: targetY.value,
			z: targetZ.value
		};
		segments.value = [];
		const styleConfig = getStyleConfig();
		const nextSide = currentTopSide.value === "left" ? "right" : "left";
		if (styleConfig.pattern === "v") {
			if (!patternStarted.value) {
				const topPose = getTopPose("left");
				segments.value.push({
					start: now,
					duration: halfDuration,
					fromY: startPose.y,
					fromZ: startPose.z,
					toY: topPose.y,
					toZ: topPose.z
				});
				patternStarted.value = true;
				currentTopSide.value = "left";
				return;
			}
			const bottomPose = getBottomPose();
			const nextTopPose = getTopPose(nextSide);
			segments.value.push({
				start: now,
				duration: halfDuration,
				fromY: startPose.y,
				fromZ: startPose.z,
				toY: bottomPose.y,
				toZ: bottomPose.z
			});
			segments.value.push({
				start: now + halfDuration,
				duration: halfDuration,
				fromY: bottomPose.y,
				fromZ: bottomPose.z,
				toY: nextTopPose.y,
				toZ: nextTopPose.z
			});
			currentTopSide.value = nextSide;
		} else if (styleConfig.pattern === "swing") {
			const currentSide = currentTopSide.value;
			const sidePose = getTopPose(currentSide);
			const oppositePose = getTopPose(nextSide);
			const sideDuration = Math.max(60, interval * .35);
			const crossDuration = Math.max(60, interval - sideDuration);
			segments.value.push({
				start: now,
				duration: sideDuration,
				fromY: startPose.y,
				fromZ: startPose.z,
				toY: sidePose.y,
				toZ: sidePose.z
			});
			segments.value.push({
				start: now + sideDuration,
				duration: crossDuration,
				fromY: sidePose.y,
				fromZ: sidePose.z,
				toY: oppositePose.y,
				toZ: oppositePose.z
			});
			patternStarted.value = true;
			currentTopSide.value = nextSide;
		} else if (styleConfig.pattern === "sway") {
			const currentSide = currentTopSide.value;
			const sidePose = getTopPose(currentSide);
			const oppositePose = getTopPose(nextSide);
			const centerPose = {
				y: baseAngles.value.y,
				z: baseAngles.value.z
			};
			const lift = styleConfig.swingLift ?? 10;
			if (!patternStarted.value) {
				segments.value.push({
					start: now,
					duration: halfDuration,
					fromY: startPose.y,
					fromZ: startPose.z,
					toY: sidePose.y,
					toZ: sidePose.z
				});
				patternStarted.value = true;
				currentTopSide.value = currentSide;
				return;
			}
			const apexPose = {
				y: 0,
				z: centerPose.z + lift
			};
			const leg1 = Math.max(60, interval * .5);
			const leg2 = Math.max(60, interval - leg1);
			segments.value.push({
				start: now,
				duration: leg1,
				fromY: startPose.y,
				fromZ: startPose.z,
				toY: apexPose.y,
				toZ: apexPose.z
			});
			segments.value.push({
				start: now + leg1,
				duration: leg2,
				fromY: apexPose.y,
				fromZ: apexPose.z,
				toY: oppositePose.y,
				toZ: oppositePose.z
			});
			patternStarted.value = true;
			currentTopSide.value = nextSide;
		}
	}
	return {
		targetX,
		targetY,
		targetZ,
		velocityX,
		velocityY,
		velocityZ,
		updateTargets,
		scheduleBeat,
		setStyle: (s) => {
			style.value = s;
		},
		getStyle: () => style.value,
		setAutoStyleShift: (enabled) => {
			autoShift.value = enabled;
		},
		debugState: () => ({
			primed: primed.value,
			patternStarted: patternStarted.value,
			lastBeatTimestamp: lastBeatTimestamp.value,
			lastInterval: lastInterval.value,
			avgInterval: avgInterval.value,
			bpm: avgInterval.value ? 6e4 / avgInterval.value : null,
			style: style.value,
			segments: [...segments.value]
		})
	};
}
//#endregion
//#region ../../packages/stage-ui-live2d/src/stores/expression-store.ts
function persistenceKey(modelId) {
	return `expression-defaults:${modelId}`;
}
function loadPersistedDefaults(modelId) {
	try {
		const raw = localStorage.getItem(persistenceKey(modelId));
		if (!raw) return null;
		return JSON.parse(raw);
	} catch {
		return null;
	}
}
function savePersistedDefaults(modelId, defaults) {
	try {
		localStorage.setItem(persistenceKey(modelId), JSON.stringify(defaults));
	} catch (err) {
		console.warn("[expression-store] Failed to persist defaults:", err);
	}
}
var useExpressionStore = defineStore("live2d-expressions", () => {
	/** Map keyed by expression/parameter name -> entry. */
	const expressions = ref(/* @__PURE__ */ new Map());
	/** Currently loaded model ID (used for persistence scoping). */
	const modelId = ref("");
	/**
	* Named expression groups parsed from model3.json + exp3.json.
	* Keyed by expression name.
	*/
	const expressionGroups = ref(/* @__PURE__ */ new Map());
	/** Currently toggled-on group name (for mutual exclusion). */
	const _activeGroup = ref(null);

	/** LLM exposure mode: 'all' exposes everything, 'none' exposes nothing, 'custom' uses per-group map. */
	const llmMode = ref("none");
	/** Per-group LLM exposure flags (only used when llmMode === 'custom'). */
	const llmExposed = ref(/* @__PURE__ */ new Map());
	function clearAllTimers() {
		for (const entry of expressions.value.values()) if (entry.resetTimer != null) {
			clearTimeout(entry.resetTimer);
			entry.resetTimer = void 0;
		}
	}
	function toState(entry) {
		return {
			name: entry.name,
			value: entry.currentValue,
			default: entry.defaultValue,
			active: entry.currentValue !== entry.defaultValue,
			autoResetAt: entry.resetTimer != null ? Date.now() : void 0
		};
	}
	function allNames() {
		return Array.from(expressions.value.keys());
	}
	/**
	* Register all expression entries parsed from the model.
	* Called by the expression-controller after parsing exp3 data.
	*/
	function registerExpressions(id, groups, parameterEntries) {
		clearAllTimers();
		expressions.value.clear();
		expressionGroups.value.clear();
		_activeGroup.value = null;
		modelId.value = id;
		try { localStorage.removeItem("__AIRI_EXPR_STATE"); } catch(e) {}
		for (const group of groups) expressionGroups.value.set(group.name, group);
		for (const entry of parameterEntries) expressions.value.set(entry.name, { ...entry });
		try { localStorage.setItem("__AIRI_EXPR_DATA", JSON.stringify({ modelId: id, groups: groups.map(function(g) { return {name:g.name,params:g.parameters}; }), entries: Array.from(expressions.value.values()).map(function(e) { return {name:e.name,parameterId:e.parameterId,blend:e.blend,modelDefault:e.modelDefault,defaultValue:e.defaultValue,targetValue:e.targetValue}; }) })); } catch(e) {}
		const persisted = loadPersistedDefaults(id);
		if (persisted) for (const [name, defaultVal] of Object.entries(persisted)) {
			const entry = expressions.value.get(name);
			if (entry) {
				entry.defaultValue = defaultVal;
				entry.currentValue = defaultVal;
			}
		}

	}
	/**
	* Resolve a name to either an expression group or a direct parameter entry.
	* Returns `'group'`, `'param'`, or `null`.
	*/
	function resolve(name) {
		const group = expressionGroups.value.get(name);
		if (group) return {
			kind: "group",
			group
		};
		const entry = expressions.value.get(name);
		if (entry) return {
			kind: "param",
			entry
		};
		return null;
	}
	/**
	* Set an expression or parameter value.
	*/
	function set(name, value, duration) {
		const resolved = resolve(name);
		if (!resolved) return {
			success: false,
			error: `Expression or parameter "${name}" not found.`,
			available: allNames()
		};
		const numericValue = typeof value === "boolean" ? value ? 1 : 0 : value;
		if (resolved.kind === "group") {
			const states = [];
			for (const param of resolved.group.parameters) {
				const entry = expressions.value.get(param.parameterId);
				if (entry) {
					applyValue(entry, numericValue, duration);
					states.push(toState(entry));
				}
			}
			_pushExprState();
			return {
				success: true,
				state: states
			};
		}
		applyValue(resolved.entry, numericValue, duration);
		_pushExprState();
		return {
			success: true,
			state: toState(resolved.entry)
		};
	}
	/**
	* Get expression state.
	*/
	function get(name) {
		if (!name) {
			const states = [];
			for (const entry of expressions.value.values()) states.push(toState(entry));
			return {
				success: true,
				state: states
			};
		}
		const resolved = resolve(name);
		if (!resolved) return {
			success: false,
			error: `Expression or parameter "${name}" not found.`,
			available: allNames()
		};
		if (resolved.kind === "group") {
			const states = [];
			for (const param of resolved.group.parameters) {
				const entry = expressions.value.get(param.parameterId);
				if (entry) states.push(toState(entry));
			}
			return {
				success: true,
				state: states
			};
		}
		return {
			success: true,
			state: toState(resolved.entry)
		};
	}
	/**
	* Toggle an expression (flip between default and non-default).
	*/
	function toggle(name, duration, intensity) {
				const resolved = resolve(name);
		if (!resolved) return {
			success: false,
			error: `Expression or parameter "${name}" not found.`,
			available: allNames()
		};
		if (resolved.kind === "group") {
			const isActive = _activeGroup.value === name;
			const states = [];
			if (!isActive) {
				// mutual exclusion: reset all entries to defaults before activating
				for (const [_, entry] of expressions.value.entries()) {
					applyValue(entry, entry.modelDefault);
				}
				_activeGroup.value = name;
				try { localStorage.setItem("__AIRI_ACTIVE_GROUP", name); } catch(e) {}
			} else {
				_activeGroup.value = null;
				try { localStorage.removeItem("__AIRI_ACTIVE_GROUP"); } catch(e) {}
			}
			for (const param of resolved.group.parameters) {
				const entry = expressions.value.get(param.parameterId);
				if (entry) {
					applyValue(entry, isActive ? entry.modelDefault : param.value * (intensity != null ? intensity : 1), duration);
					states.push(toState(entry));
				}
			}
			_pushExprState();
			return {
				success: true,
				state: states
			};
		}
		const entry = resolved.entry;
		applyValue(entry, entry.currentValue !== entry.modelDefault ? entry.modelDefault : entry.targetValue, duration);
		_pushExprState();
		return {
			success: true,
			state: toState(entry)
		};
	}
	/**
	* Save current values as defaults (persisted across restarts).
	*/
			function activate(name, duration, intensity) {
						var resolved = resolve(name);
			if (!resolved) return { success: false, error: 'Expression or parameter "' + name + '" not found.', available: allNames() };
			var scale = intensity != null ? intensity : 1;
			if (resolved.kind === 'group') {
				for (const [_, entry] of expressions.value.entries()) {
					applyValue(entry, entry.modelDefault);
				}
				_activeGroup.value = name;
				try { localStorage.setItem('__AIRI_ACTIVE_GROUP', name); } catch(e) {}
				var states = [];
				for (const param of resolved.group.parameters) {
					var entry = expressions.value.get(param.parameterId);
					if (entry) {
						applyValue(entry, param.value * scale, duration);
						states.push(toState(entry));
					}
				}
				_pushExprState();
				return { success: true, state: states };
			}
			var entry = resolved.entry;
			applyValue(entry, entry.targetValue * scale, duration);
			_pushExprState();
			return { success: true, state: toState(entry) };
		}
		/**
		* Save current values as defaults (persisted across restarts).
		*/

		function saveDefaults() {
		if (!modelId.value) return {
			success: false,
			error: "No model loaded."
		};
		const defaults = {};
		for (const [name, entry] of expressions.value) {
			entry.defaultValue = entry.currentValue;
			defaults[name] = entry.currentValue;
		}
		savePersistedDefaults(modelId.value, defaults);
		return { success: true };
	}
	/**
	* Reset all expressions to their default values.
	*/
	function resetAll() {
		_activeGroup.value = null;
		try { localStorage.removeItem("__AIRI_ACTIVE_GROUP"); } catch(e) {}
		clearAllTimers();
		const states = [];
		for (const entry of expressions.value.values()) {
			entry.currentValue = entry.modelDefault;
			states.push(toState(entry));
		}
		_pushExprState();
		return {
			success: true,
			state: states
		};
	}
	/**
	* Full cleanup when a model is unloaded.
	*/
	function dispose() {
		clearAllTimers();

		expressions.value.clear();
		expressionGroups.value.clear();
		llmMode.value = "none";
		llmExposed.value = /* @__PURE__ */ new Map();
		modelId.value = "";
	}
	function setLlmMode(mode) {
		llmMode.value = mode;
	}
	function setLlmExposed(name, value) {
		llmExposed.value.set(name, value);
	}
	/** Check if a specific expression group is exposed to LLM tools. */
	function isExposedToLlm(name) {
		if (llmMode.value === "all") return true;
		if (llmMode.value === "none") return false;
		return llmExposed.value.get(name) ?? false;
	}
	function applyValue(entry, value, duration) {
		if (entry.resetTimer != null) {
			clearTimeout(entry.resetTimer);
			entry.resetTimer = void 0;
		}
		entry.currentValue = value;
		if (duration && duration > 0) {
			const resetTo = entry.defaultValue;
			entry.resetTimer = setTimeout(() => {
				entry.currentValue = resetTo;
				entry.resetTimer = void 0;
				_pushExprState();
			}, duration * 1e3);
		}
	}
	function _pushExprState() {
		var state = { ts: Date.now(), entries: {} };
		for (var _e of expressions.value.values()) {
			if (_e.currentValue !== _e.modelDefault) {
				state.entries[_e.parameterId || _e.name] = _e.currentValue;
			}
		}
		try { localStorage.setItem("__AIRI_EXPR_STATE", JSON.stringify(state)); } catch(e) {}
		try { localStorage.setItem("__AIRI_EXPR_PUSH", JSON.stringify({ ts: state.ts, keys: Object.keys(state.entries), full: state.entries })); } catch(e) {}
			var _pushKeys = Object.keys(state.entries);
			if (_pushKeys.length > 0) try { localStorage.setItem("__DX_PUSH_KEYS", JSON.stringify(_pushKeys)); localStorage.setItem("__DX_PUSH_VALS", JSON.stringify(state.entries)); } catch(e) {}
	}
	return {
		expressions,
		modelId,
		expressionGroups,
		_activeGroup,
		llmMode,
		llmExposed,
		registerExpressions,
		resolve,
		set,
		get,
		toggle,
		activate,
		saveDefaults,
		resetAll,
		dispose,
		setLlmMode,
		setLlmExposed,
		isExposedToLlm
	};
});
//#endregion
//#region ../../packages/stage-ui-live2d/src/composables/live2d/expression-controller.ts
/**
* Create an expression controller that:
* 1. Parses exp3 data from the model settings
* 2. Registers entries into the Pinia expression store
* 3. Provides an `applyExpressions()` function to be called every frame
*/
function useExpressionController(options) {
	const store = useExpressionStore();
	const activeLastFrame = /* @__PURE__ */ new Set();
	/**
	* Parse model3.json expression references and the corresponding exp3 data,
	* then register everything in the store.
	*
	* @param expressionRefs - `FileReferences.Expressions` from model3.json
	* @param readExpFile    - An async function that reads the content of an
	*                         exp3.json file given its path (relative to the
	*                         model root inside the ZIP / OPFS).
	*/
	async function initialise(expressionRefs, readExpFile) {

		const groups = [];
		const entryMap = /* @__PURE__ */ new Map();
		for (const expRef of expressionRefs) try {
			const raw = await readExpFile(expRef.File);
			const exp3 = JSON.parse(raw);
			const groupParams = [];
			for (const param of exp3.Parameters) {
				const blend = normaliseBlend(param.Blend);
				groupParams.push({
					parameterId: param.Id,
					blend,
					value: param.Value
				});
				if (!entryMap.has(param.Id)) {
					const modelDefault = getModelParameterDefault(param.Id);
					entryMap.set(param.Id, {
						name: param.Id,
						parameterId: param.Id,
						blend,
						currentValue: modelDefault,
						defaultValue: modelDefault,
						modelDefault,
						targetValue: param.Value
					});
				} else if (param.Value !== 0) {
					const existing = entryMap.get(param.Id);
					if (existing.targetValue === 0) existing.targetValue = param.Value;
				}
			}
			groups.push({
				name: expRef.Name,
				parameters: groupParams
			});
		} catch (err) {

			console.warn(`[expression-controller] Failed to parse exp3 for "${expRef.Name}" (${expRef.File}):`, err);
		}

		store.registerExpressions(options.modelId ?? "unknown", groups, Array.from(entryMap.values()));
	}
	/**
	* Apply all expression entries from the store onto the Live2D model.
	*
	* Two key mechanisms:
	*
	* 1. **Noop detection**: entries whose currentValue is the blend-mode
	*    identity (Add:0, Multiply:1, Overwrite:modelDefault) are skipped.
	*
	* 2. **Transition reset**: when an entry was active last frame but is
	*    noop this frame, we explicitly write modelDefault to clear the
	*    stale value (expression-only params are not reset by motion).
	*
	* Multiply blend reads the current frame parameter value (post-blink)
	* so auto-blink modulation is naturally preserved.
	*
	* @param coreModel - The Cubism core model (coreModel from internalModel).
	*/
	function _pullExprState() {
		try {
			var raw = localStorage.getItem("__AIRI_EXPR_STATE");
			if (!raw) return;
			var state = JSON.parse(raw);
			var applied = [];
			for (var _e of store.expressions.values()) {
				var id = _e.parameterId || _e.name;
				if (id in state.entries) {
					_e.currentValue = state.entries[id];
					applied.push(id + "=" + state.entries[id]);
				} else if (_e.currentValue !== _e.modelDefault && !_e.resetTimer) {
					_e.currentValue = _e.modelDefault;
				}
			}
			try { if (applied.length > 0) localStorage.setItem("__AIRI_EXPR_PULL", JSON.stringify({ ts: Date.now(), applied: applied })); } catch(e) {}
		} catch(e) {}
	}
	function applyExpressions(coreModel) {
		_pullExprState();
		const activeThisFrame = /* @__PURE__ */ new Set();
		for (const entry of store.expressions.values()) {
			if (isNoopValue(entry)) continue;
			const blendedValue = computeTargetValue(entry, coreModel);
			coreModel.setParameterValueById(entry.parameterId, blendedValue);
			activeThisFrame.add(entry.parameterId);
		}
		for (const paramId of activeLastFrame) if (!activeThisFrame.has(paramId)) {
			const entry = findEntryByParameterId(paramId);
			if (entry) coreModel.setParameterValueById(paramId, entry.modelDefault);
		}
		activeLastFrame.clear();
		for (const id of activeThisFrame) activeLastFrame.add(id);
	}
	/**
	* Does this entry's currentValue produce no visual effect when blended?
	* - Add: adding 0 changes nothing.
	* - Multiply: multiplying by 1 changes nothing.
	* - Overwrite: writing modelDefault changes nothing.
	*/
	function isNoopValue(entry) {
		switch (entry.blend) {
			case "Add": return entry.currentValue === 0;
			case "Multiply": return entry.currentValue === 1;
			default: return entry.currentValue === entry.modelDefault;
		}
	}
	/**
	* Compute the final blended value for a parameter.
	*
	* - **Add**: modelDefault + currentValue (stable base prevents accumulation
	*   on expression-only parameters not reset by motion each frame).
	* - **Multiply**: reads the CURRENT frame parameter value (post-blink/motion)
	*   and scales it.  This preserves auto-blink modulation because blink/motion
	*   always write a fresh value before the expression plugin runs.
	* - **Overwrite**: direct replacement.
	*/
	function computeTargetValue(entry, coreModel) {
		switch (entry.blend) {
			case "Add": return entry.modelDefault + entry.currentValue;
			case "Multiply": return coreModel.getParameterValueById(entry.parameterId) * entry.currentValue;
			default: return entry.currentValue;
		}
	}
	/** Look up an entry by its Live2D parameter ID. */
	function findEntryByParameterId(paramId) {
		for (const entry of store.expressions.values()) if (entry.parameterId === paramId) return entry;
	}
	function dispose() {
		store.dispose();
	}
	function normaliseBlend(raw) {
		switch (raw) {
			case "Add": return "Add";
			case "Multiply": return "Multiply";
			default: return "Overwrite";
		}
	}
	/**
	* Read the model default for a parameter from the currently loaded model.
	* Falls back to 0 if the model is not available yet (the store will sync
	* later via `restoreDefaults`).
	*/
	function getModelParameterDefault(parameterId) {
		const im = options.internalModel.value;
		if (!im) return 0;
		try {
			const defaultApi = im.coreModel.getParameterDefaultValueById;
			if (typeof defaultApi === "function") {
				const val = defaultApi.call(im.coreModel, parameterId);
				if (val != null) return val;
			}
			return im.coreModel.getParameterValueById(parameterId) ?? 0;
		} catch {
			return 0;
		}
	}
	return {
		initialise,
		applyExpressions,
		dispose
	};
}
//#endregion
//#region ../../packages/stage-ui-live2d/src/composables/live2d/motion-manager.ts
function useLive2DMotionManagerUpdate(options) {
	const { internalModel, motionManager, modelParameters, live2dIdleAnimationEnabled, live2dAutoBlinkEnabled, live2dForceAutoBlinkEnabled, lastUpdateTime } = options;
	const prePlugins = [];
	const postPlugins = [];
	const finalPlugins = [];
	function register(plugin, stage = "pre") {
		if (stage === "pre") prePlugins.push(plugin);
		else if (stage === "final") finalPlugins.push(plugin);
		else postPlugins.push(plugin);
	}
	function runPlugins(plugins, ctx) {
		for (const plugin of plugins) {
			if (ctx.handled) break;
			plugin(ctx);
		}
	}
	function hookUpdate(model, now, hookedUpdate) {
		const timeDelta = lastUpdateTime.value ? now - lastUpdateTime.value : 0;
		const selectedMotionGroup = localStorage.getItem("selected-runtime-motion-group");
		const ctx = {
			model,
			now,
			timeDelta,
			hookedUpdate,
			internalModel,
			motionManager,
			modelParameters,
			live2dIdleAnimationEnabled,
			live2dAutoBlinkEnabled,
			live2dForceAutoBlinkEnabled,
			isIdleMotion: !motionManager.state.currentGroup || motionManager.state.currentGroup === motionManager.groups.idle || !!selectedMotionGroup && motionManager.state.currentGroup === selectedMotionGroup,
			handled: false,
			markHandled: () => {
				ctx.handled = true;
			}
		};
		runPlugins(prePlugins, ctx);
		if (!ctx.handled && ctx.hookedUpdate) {
			if (ctx.hookedUpdate.call(motionManager, model, now)) ctx.handled = true;
		}
		runPlugins(postPlugins, ctx);
		for (const plugin of finalPlugins) plugin(ctx);
		lastUpdateTime.value = now;
		return ctx.handled;
	}
	return {
		register,
		hookUpdate
	};
}
function useMotionUpdatePluginBeatSync(beatSync) {
	return (ctx) => {
		beatSync.updateTargets(ctx.now);
		const stiffness = 120;
		const damping = 16;
		const mass = 1;
		let paramAngleX = ctx.model.getParameterValueById("ParamAngleX");
		let paramAngleY = ctx.model.getParameterValueById("ParamAngleY");
		let paramAngleZ = ctx.model.getParameterValueById("ParamAngleZ");
		{
			const target = beatSync.targetX.value;
			const pos = paramAngleX;
			const vel = beatSync.velocityX.value;
			const accel = (stiffness * (target - pos) - damping * vel) / mass;
			beatSync.velocityX.value = vel + accel * ctx.timeDelta;
			paramAngleX = pos + beatSync.velocityX.value * ctx.timeDelta;
			if (Math.abs(target - paramAngleX) < .01 && Math.abs(beatSync.velocityX.value) < .01) {
				paramAngleX = target;
				beatSync.velocityX.value = 0;
			}
		}
		{
			const target = beatSync.targetY.value;
			const pos = paramAngleY;
			const vel = beatSync.velocityY.value;
			const accel = (stiffness * (target - pos) - damping * vel) / mass;
			beatSync.velocityY.value = vel + accel * ctx.timeDelta;
			paramAngleY = pos + beatSync.velocityY.value * ctx.timeDelta;
			if (Math.abs(target - paramAngleY) < .01 && Math.abs(beatSync.velocityY.value) < .01) {
				paramAngleY = target;
				beatSync.velocityY.value = 0;
			}
		}
		{
			const target = beatSync.targetZ.value;
			const pos = paramAngleZ;
			const vel = beatSync.velocityZ.value;
			const accel = (stiffness * (target - pos) - damping * vel) / mass;
			beatSync.velocityZ.value = vel + accel * ctx.timeDelta;
			paramAngleZ = pos + beatSync.velocityZ.value * ctx.timeDelta;
			if (Math.abs(target - paramAngleZ) < .01 && Math.abs(beatSync.velocityZ.value) < .01) {
				paramAngleZ = target;
				beatSync.velocityZ.value = 0;
			}
		}
		ctx.model.setParameterValueById("ParamAngleX", paramAngleX);
		ctx.model.setParameterValueById("ParamAngleY", paramAngleY);
		ctx.model.setParameterValueById("ParamAngleZ", paramAngleZ);
	};
}
function useMotionUpdatePluginIdleDisable(idleEyeFocus = useLive2DIdleEyeFocus()) {
	return (ctx) => {
		if (ctx.handled) return;
		if (!ctx.live2dIdleAnimationEnabled.value && ctx.isIdleMotion) {
			ctx.motionManager.stopAllMotions();
			idleEyeFocus.update(ctx.internalModel, ctx.now);
			if (ctx.internalModel.eyeBlink != null) ctx.internalModel.eyeBlink.updateParameters(ctx.model, ctx.timeDelta / 1e3);
			ctx.model.setParameterValueById("ParamEyeLOpen", ctx.modelParameters.value.leftEyeOpen);
			ctx.model.setParameterValueById("ParamEyeROpen", ctx.modelParameters.value.rightEyeOpen);
			ctx.markHandled();
		}
	};
}
function useMotionUpdatePluginIdleFocus(idleEyeFocus = useLive2DIdleEyeFocus()) {
	return (ctx) => {
		if (!ctx.isIdleMotion || ctx.handled) return;
		idleEyeFocus.update(ctx.internalModel, ctx.now);
	};
}
function useMotionUpdatePluginAutoEyeBlink(live2dExpressionEnabled) {
	const blinkState = {
		phase: "idle",
		progress: 0,
		startLeft: 1,
		startRight: 1,
		delayMs: 0
	};
	let preBlinkLeft = 1;
	let preBlinkRight = 1;
	const blinkCloseDuration = 75;
	const blinkOpenDuration = 75;
	const minDelay = 3e3;
	const maxDelay = 8e3;
	const clamp01 = (value) => Math.min(1, Math.max(0, value));
	function resetBlinkState() {
		blinkState.phase = "idle";
		blinkState.progress = 0;
		blinkState.delayMs = minDelay + Math.random() * (maxDelay - minDelay);
	}
	resetBlinkState();
	function easeOutQuad(t) {
		return 1 - (1 - t) * (1 - t);
	}
	function easeInQuad(t) {
		return t * t;
	}
	function updateForcedBlink(dt, baseLeft, baseRight) {
		if (blinkState.phase === "idle") {
			blinkState.delayMs = Math.max(0, blinkState.delayMs - dt);
			if (blinkState.delayMs === 0) {
				blinkState.phase = "closing";
				blinkState.progress = 0;
				blinkState.startLeft = baseLeft;
				blinkState.startRight = baseRight;
			}
			return {
				eyeLOpen: baseLeft,
				eyeROpen: baseRight
			};
		}
		if (blinkState.phase === "closing") {
			blinkState.progress = Math.min(1, blinkState.progress + dt / blinkCloseDuration);
			const eased = easeOutQuad(blinkState.progress);
			const eyeLOpen = clamp01(blinkState.startLeft * (1 - eased));
			const eyeROpen = clamp01(blinkState.startRight * (1 - eased));
			if (blinkState.progress >= 1) {
				blinkState.phase = "opening";
				blinkState.progress = 0;
			}
			return {
				eyeLOpen,
				eyeROpen
			};
		}
		blinkState.progress = Math.min(1, blinkState.progress + dt / blinkOpenDuration);
		const eased = easeInQuad(blinkState.progress);
		const eyeLOpen = clamp01(blinkState.startLeft * eased);
		const eyeROpen = clamp01(blinkState.startRight * eased);
		if (blinkState.progress >= 1) resetBlinkState();
		return {
			eyeLOpen,
			eyeROpen
		};
	}
	return (ctx) => {
		if (!live2dExpressionEnabled?.value) {
			if (!ctx.isIdleMotion || ctx.handled) return;
			const baseLeft = clamp01(ctx.modelParameters.value.leftEyeOpen);
			const baseRight = clamp01(ctx.modelParameters.value.rightEyeOpen);
			if (!ctx.live2dAutoBlinkEnabled.value) {
				resetBlinkState();
				ctx.model.setParameterValueById("ParamEyeLOpen", baseLeft);
				ctx.model.setParameterValueById("ParamEyeROpen", baseRight);
				ctx.markHandled();
				return;
			}
			if (ctx.live2dForceAutoBlinkEnabled.value || !ctx.internalModel.eyeBlink) {
				const rawDelta = Math.max(ctx.timeDelta ?? 0, 0);
				const { eyeLOpen, eyeROpen } = updateForcedBlink((rawDelta < 5 ? rawDelta * 1e3 : rawDelta) || 16, baseLeft, baseRight);
				ctx.model.setParameterValueById("ParamEyeLOpen", eyeLOpen);
				ctx.model.setParameterValueById("ParamEyeROpen", eyeROpen);
				ctx.markHandled();
				return;
			}
			ctx.internalModel.eyeBlink.updateParameters(ctx.model, ctx.timeDelta / 1e3);
			const blinkLeft = ctx.model.getParameterValueById("ParamEyeLOpen");
			const blinkRight = ctx.model.getParameterValueById("ParamEyeROpen");
			ctx.model.setParameterValueById("ParamEyeLOpen", clamp01(blinkLeft * baseLeft));
			ctx.model.setParameterValueById("ParamEyeROpen", clamp01(blinkRight * baseRight));
			ctx.markHandled();
			return;
		}
		if (!ctx.isIdleMotion) return;
		const baseLeft = clamp01(ctx.modelParameters.value.leftEyeOpen);
		const baseRight = clamp01(ctx.modelParameters.value.rightEyeOpen);
		if (!ctx.live2dAutoBlinkEnabled.value) {
			resetBlinkState();
			const currentLeft = ctx.model.getParameterValueById("ParamEyeLOpen");
			const currentRight = ctx.model.getParameterValueById("ParamEyeROpen");
			ctx.model.setParameterValueById("ParamEyeLOpen", clamp01(currentLeft * baseLeft));
			ctx.model.setParameterValueById("ParamEyeROpen", clamp01(currentRight * baseRight));
			return;
		}
		if (!ctx.live2dForceAutoBlinkEnabled.value && ctx.internalModel.eyeBlink != null) {
			resetBlinkState();
			const currentLeft = ctx.model.getParameterValueById("ParamEyeLOpen");
			const currentRight = ctx.model.getParameterValueById("ParamEyeROpen");
			ctx.model.setParameterValueById("ParamEyeLOpen", clamp01(currentLeft * baseLeft));
			ctx.model.setParameterValueById("ParamEyeROpen", clamp01(currentRight * baseRight));
			return;
		}
		const currentLeft = ctx.model.getParameterValueById("ParamEyeLOpen");
		const currentRight = ctx.model.getParameterValueById("ParamEyeROpen");
		const BLINK_THRESHOLD = .15;
		if (blinkState.phase === "idle" && currentLeft <= BLINK_THRESHOLD && currentRight <= BLINK_THRESHOLD) {
			resetBlinkState();
			return;
		}
		if (blinkState.phase === "idle") {
			preBlinkLeft = currentLeft;
			preBlinkRight = currentRight;
		}
		const wasActive = blinkState.phase !== "idle";
		const rawDelta = Math.max(ctx.timeDelta ?? 0, 0);
		const { eyeLOpen: blinkFactorL, eyeROpen: blinkFactorR } = updateForcedBlink((rawDelta < 5 ? rawDelta * 1e3 : rawDelta) || 16, 1, 1);
		if (wasActive && blinkState.phase === "idle") {
			ctx.model.setParameterValueById("ParamEyeLOpen", clamp01(preBlinkLeft * baseLeft));
			ctx.model.setParameterValueById("ParamEyeROpen", clamp01(preBlinkRight * baseRight));
			return;
		}
		if (blinkState.phase === "idle") return;
		ctx.model.setParameterValueById("ParamEyeLOpen", clamp01(preBlinkLeft * blinkFactorL * baseLeft));
		ctx.model.setParameterValueById("ParamEyeROpen", clamp01(preBlinkRight * blinkFactorR * baseRight));
	};
}
/**
* Post-plugin that applies expression parameter overrides from the expression
* store onto the Live2D model every frame.
*
* This plugin intentionally ignores `ctx.handled` so that expression values
* are always applied on top of whatever the motion / blink plugins produced.
* It also does NOT call `ctx.markHandled()` so it never blocks other plugins.
*/
function useMotionUpdatePluginExpression(controller) {
	return (ctx) => {
		controller.applyExpressions(ctx.model);
	};
}
//#endregion
//#region ../../packages/stage-ui-live2d/src/constants/emotions.ts
var Emotion = /* @__PURE__ */ function(Emotion) {
	Emotion["Happy"] = "happy";
	Emotion["Sad"] = "sad";
	Emotion["Angry"] = "angry";
	Emotion["Think"] = "think";
	Emotion["Surprise"] = "surprised";
	Emotion["Awkward"] = "awkward";
	Emotion["Question"] = "question";
	Emotion["Curious"] = "curious";
	Emotion["Neutral"] = "neutral";
	return Emotion;
}({});
Object.values(Emotion);
var EmotionNeutralMotionName = "Idle";
Emotion.Happy, Emotion.Sad, Emotion.Angry, Emotion.Think, Emotion.Surprise, Emotion.Awkward, Emotion.Question, Emotion.Neutral, Emotion.Curious;
Emotion.Happy, Emotion.Sad, Emotion.Angry, Emotion.Think, Emotion.Surprise, Emotion.Awkward, Emotion.Question, Emotion.Neutral, Emotion.Curious;
//#endregion
//#region ../../packages/stage-ui-live2d/src/stores/view-control.ts
var supportedControl = [
	"x",
	"y",
	"scale"
];
/** show or hide the control element(slider) on stage */
var viewControlsEnabled = ref(false);
/** what value to control for the control element */
var viewControlMode = ref("scale");
/** model position relative to the center of the screen, in pixels */
var position = useLocalStorage("settings/live2d/position", {
	x: 0,
	y: 0
});
/** model scaling. `1` means no scaling. */
var scale = useLocalStorage("settings/live2d/scale", 1);
var formatPercentD1 = (val) => `${val.toFixed(1)}%`;
var formatToPercent = (val) => `${(val * 100).toFixed(0)}%`;
var controlConfig = {
	x: {
		min: -500,
		max: 500,
		step: .1,
		default: 0,
		format: formatPercentD1
	},
	y: {
		min: -500,
		max: 500,
		step: .1,
		default: 0,
		format: formatPercentD1
	},
	scale: {
		min: .01,
		max: 3,
		step: .01,
		default: 1,
		format: formatToPercent
	}
};
function useL2dViewControl() {
	/**
	* reset the given control to its default value.
	*  @param key the control to reset
	*/
	function reset(key) {
		switch (key) {
			case "x":
				position.value.x = controlConfig.x.default;
				break;
			case "y":
				position.value.y = controlConfig.y.default;
				break;
			case "scale":
				scale.value = controlConfig.scale.default;
				break;
		}
	}
	return {
		position,
		scale,
		reset,
		viewControlsEnabled,
		viewControlMode
	};
}
//#endregion
//#region ../../packages/stage-ui-live2d/src/stores/live2d.ts
var defaultModelParameters = {
	angleX: 0,
	angleY: 0,
	angleZ: 0,
	leftEyeOpen: 1,
	rightEyeOpen: 1,
	leftEyeSmile: 0,
	rightEyeSmile: 0,
	leftEyebrowLR: 0,
	rightEyebrowLR: 0,
	leftEyebrowY: 0,
	rightEyebrowY: 0,
	leftEyebrowAngle: 0,
	rightEyebrowAngle: 0,
	leftEyebrowForm: 0,
	rightEyebrowForm: 0,
	mouthOpen: 0,
	mouthForm: 0,
	cheek: 0,
	bodyAngleX: 0,
	bodyAngleY: 0,
	bodyAngleZ: 0,
	breath: 0
};
var useLive2d = defineStore("live2d", () => {
	const { post, data } = useBroadcastChannel({ name: "airi-stores-stage-ui-live2d" });
	const shouldUpdateViewHooks = ref(/* @__PURE__ */ new Set());
	const onShouldUpdateView = (hook) => {
		shouldUpdateViewHooks.value.add(hook);
		return () => {
			shouldUpdateViewHooks.value.delete(hook);
		};
	};
	function shouldUpdateView() {
		post({ type: "live2d-should-update-view" });
		shouldUpdateViewHooks.value.forEach((hook) => hook());
	}
	watch(data, (event) => {
		if (event?.type === "live2d-should-update-view") shouldUpdateViewHooks.value.forEach((hook) => hook());
	});
	const currentMotion = useLocalStorageManualReset("settings/live2d/current-motion", () => ({
		group: "Idle",
		index: 0
	}));
	const availableMotions = useLocalStorageManualReset("settings/live2d/available-motions", () => []);
	const motionMap = useLocalStorageManualReset("settings/live2d/motion-map", {});
	const { position, scale, reset: resetViewControl } = useL2dViewControl();
	const modelParameters = useLocalStorageManualReset("settings/live2d/parameters", defaultModelParameters);
	var DEFAULT_EMOTION_MAP = {};
	const emotionMapRegistry = useLocalStorageManualReset("settings/live2d/emotion-map-registry", () => ({}));
	const globalEmotionDefaults = useLocalStorageManualReset("settings/live2d/emotion-global-defaults", () => ({intensity: 1, duration: 3}));
	var _migratedEmotionMap = false;
	function _migrateOldEmotionMap() {
	  if (_migratedEmotionMap) return; _migratedEmotionMap = true;
	  try {
	    var oldRaw = localStorage.getItem("settings/live2d/emotion-map-v2");
	    if (!oldRaw) return;
	    var oldMap = JSON.parse(oldRaw);
	    if (!oldMap || typeof oldMap !== "object" || Object.keys(emotionMapRegistry.value).length > 0) return;
	    var newRoutes = {};
	    for (var emo in oldMap) {
	      if (!oldMap.hasOwnProperty(emo)) continue;
	      var old = oldMap[emo];
	      var slot = {concurrent: false};
	      if (old.type === "expression") slot.expression = {target: old.target, intensity: old.intensity ?? 1, duration: 3};
	      else slot.motion = {group: old.target, index: old.motionIndex ?? 0};
	      newRoutes[emo] = slot;
	    }
	    emotionMapRegistry.value = {"__migrated__": {name: "Migrated Preset", routes: newRoutes}};
	    localStorage.removeItem("settings/live2d/emotion-map-v2");
	  } catch (e) { /* silent */ }
	}
	setTimeout(_migrateOldEmotionMap, 0);
	const supportsNativeEmotionMotions = computed(() => availableMotions.value.some((m) => m.motionName in Emotion));
	// --- Registry management ---
	function deleteKeywordRoute(modelId, keyword) {
		var reg = emotionMapRegistry.value;
		if (reg[modelId] && reg[modelId].routes) {
			delete reg[modelId].routes[keyword];
			reg[modelId]._lastUpdated = Date.now();
			emotionMapRegistry.value = JSON.parse(JSON.stringify(reg));
		}
	}
	function deleteModelRegistry(modelId) {
		var reg = JSON.parse(JSON.stringify(emotionMapRegistry.value));
		delete reg[modelId];
		emotionMapRegistry.value = reg;
	}
	function purgeOrphanedRegistries(knownModelIds) {
		var reg = JSON.parse(JSON.stringify(emotionMapRegistry.value));
		var ids = knownModelIds || [];
		for (var mid in reg) {
			if (reg.hasOwnProperty(mid) && ids.indexOf(mid) === -1) {
				delete reg[mid];
			}
		}
		emotionMapRegistry.value = reg;
	}
	function resetState() {
		supportedControl.forEach((c) => resetViewControl(c));
		currentMotion.reset();
		availableMotions.reset();
		motionMap.reset();
		modelParameters.reset();
		emotionMapRegistry.reset();
		shouldUpdateView();
	}
	return {
		position,
		currentMotion,
		availableMotions,
		motionMap,
		scale,
		modelParameters,
		emotionMapRegistry,
		DEFAULT_EMOTION_MAP,
		globalEmotionDefaults,
		supportsNativeEmotionMotions,
		deleteKeywordRoute,
		deleteModelRegistry,
		purgeOrphanedRegistries,
		onShouldUpdateView,
		shouldUpdateView,
		resetState
	};
});
//#endregion
//#region ../../packages/stage-ui-live2d/src/components/scenes/live2d/Model.vue
var Model_default = /* @__PURE__ */ defineComponent({
	__name: "Model",
	props: /* @__PURE__ */ mergeModels({
		modelSrc: {},
		modelId: {},
		app: {},
		mouthOpenSize: { default: 0 },
		width: {},
		height: {},
		paused: {
			type: Boolean,
			default: false
		},
		focusAt: { default: () => ({
			x: 0,
			y: 0
		}) },
		disableFocusAt: {
			type: Boolean,
			default: false
		},
		themeColorsHue: { default: 220.44 },
		themeColorsHueDynamic: {
			type: Boolean,
			default: false
		},
		live2dIdleAnimationEnabled: {
			type: Boolean,
			default: true
		},
		live2dAutoBlinkEnabled: {
			type: Boolean,
			default: true
		},
		live2dForceAutoBlinkEnabled: {
			type: Boolean,
			default: false
		},
		live2dExpressionEnabled: {
			type: Boolean,
			default: true
		},
		live2dShadowEnabled: {
			type: Boolean,
			default: true
		}
	}, {
		"state": { default: "pending" },
		"stateModifiers": {}
	}),
	emits: /* @__PURE__ */ mergeModels(["modelLoaded", "error"], ["update:state"]),
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const componentState = useModel(__props, "state");
		const { position, scale } = useL2dViewControl();
		function parsePropsOffset() {
			return {
				xOffset: position.value.x / 100 * props.width,
				yOffset: -(position.value.y / 100) * props.height
			};
		}
		const modelSrcRef = toRef(() => props.modelSrc);
		const modelLoading = ref(false);
		let isUnmounted = false;
		const modelLoadMutex = new Mutex();
		const offset = computed(() => parsePropsOffset());
		const pixiApp = toRef(() => props.app);
		const paused = toRef(() => props.paused);
		const focusAt = toRef(() => props.focusAt);
		const model = ref();
		const initialModelWidth = ref(0);
		const initialModelHeight = ref(0);
		const mouthOpenSize = computed(() => Math.max(0, Math.min(100, props.mouthOpenSize)));
		const lastUpdateTime = ref(0);
		const { isDark: dark } = useTheme();
		const breakpoints = useBreakpoints(breakpointsTailwind);
		const isMobile = computed(() => breakpoints.between("sm", "md").value || breakpoints.smaller("sm").value);
		const dropShadowFilter = shallowRef(new DropShadowFilter({
			alpha: .2,
			blur: 0,
			distance: 20,
			rotation: 45
		}));
		function getCoreModel() {
			return model.value.internalModel.coreModel;
		}
		let resizeAnimation;
		function computeScaleAndPosition() {
			let offsetFactor = 2.2;
			if (isMobile.value) offsetFactor = 2.2;
			const heightScale = props.height * .95 / initialModelHeight.value * offsetFactor;
			const widthScale = props.width * .95 / initialModelWidth.value * offsetFactor;
			let minScale = Math.min(heightScale, widthScale);
			if (Number.isNaN(minScale) || minScale <= 0) minScale = 1e-6;
			return {
				scale: minScale * scale.value,
				x: props.width / 2 + offset.value.xOffset,
				y: props.height + offset.value.yOffset
			};
		}
		function setScaleAndPosition(animated = false) {
			if (!model.value) return;
			const target = computeScaleAndPosition();
			if (!animated) {
				model.value.scale.set(target.scale, target.scale);
				model.value.x = target.x;
				model.value.y = target.y;
				return;
			}
			resizeAnimation?.pause();
			const current = {
				scale: model.value.scale.x,
				x: model.value.x,
				y: model.value.y
			};
			resizeAnimation = animate(current, {
				scale: target.scale,
				x: target.x,
				y: target.y,
				duration: 200,
				ease: "outQuad",
				onUpdate: () => {
					if (!model.value) return;
					model.value.scale.set(current.scale, current.scale);
					model.value.x = current.x;
					model.value.y = current.y;
				}
			});
		}
		const live2dStore = useLive2d();
		const { currentMotion, availableMotions, motionMap, modelParameters } = storeToRefs(live2dStore);
		const themeColorsHue = toRef(() => props.themeColorsHue);
		const themeColorsHueDynamic = toRef(() => props.themeColorsHueDynamic);
		const live2dIdleAnimationEnabled = toRef(() => props.live2dIdleAnimationEnabled);
		const live2dAutoBlinkEnabled = toRef(() => props.live2dAutoBlinkEnabled);
		const live2dForceAutoBlinkEnabled = toRef(() => props.live2dForceAutoBlinkEnabled);
		const live2dExpressionEnabled = toRef(() => props.live2dExpressionEnabled);
		const live2dShadowEnabled = toRef(() => props.live2dShadowEnabled);
		const internalModelRef = ref();
		const expressionController = useExpressionController({
			internalModel: internalModelRef,
			modelId: props.modelId
		});
		const savedEyeBlink = shallowRef(null);
		const savedExpressionManager = shallowRef(null);
		const localCurrentMotion = ref({
			group: "Idle",
			index: 0
		});
		const beatSync = createBeatSyncController({
			baseAngles: () => ({
				x: modelParameters.value.angleX,
				y: modelParameters.value.angleY,
				z: modelParameters.value.angleZ
			}),
			initialStyle: "sway-sine"
		});
		const disposeShouldUpdateView = live2dStore.onShouldUpdateView(() => {
			loadModel();
		});
		async function loadModel() {
			await until(modelLoading).not.toBeTruthy();
			await modelLoadMutex.acquire();
			modelLoading.value = true;
			componentState.value = "loading";
			if (!pixiApp.value || !pixiApp.value.stage) try {
				await until(() => !!pixiApp.value && !!pixiApp.value.stage).toBeTruthy({ timeout: 1500 });
			} catch {
				modelLoading.value = false;
				componentState.value = "mounted";
				return;
			}
			if (model.value && pixiApp.value?.stage) {
				expressionController.dispose();
				internalModelRef.value = void 0;
				try {
					pixiApp.value.stage.removeChild(model.value);
					model.value.destroy();
				} catch (error) {
					console.warn("Error removing old model:", error);
				}
				model.value = void 0;
			}
			if (!modelSrcRef.value) {
				console.warn("No Live2D model source provided.");
				modelLoading.value = false;
				componentState.value = "mounted";
				return;
			}
			try {
				if (isUnmounted) {
					modelLoading.value = false;
					componentState.value = "mounted";
					return;
				}
				const live2DModel = new Live2DModel();
				await Live2DFactory.setupLive2DModel(live2DModel, {
					url: modelSrcRef.value,
					id: props.modelId
				}, { autoInteract: false });
				availableMotions.value.forEach((motion) => {
					if (motion.motionName in Emotion) motionMap.value[motion.fileName] = motion.motionName;
					else motionMap.value[motion.fileName] = EmotionNeutralMotionName;
				});
				model.value = live2DModel;
				pixiApp.value.stage.addChild(model.value);
				initialModelWidth.value = model.value.width;
				initialModelHeight.value = model.value.height;
				model.value.anchor.set(.5, .5);
				setScaleAndPosition();
				model.value.on("hit", (hitAreas) => {
					if (model.value && hitAreas.includes("body")) model.value.motion("tap_body");
				});
				const internalModel = model.value.internalModel;
				const coreModel = internalModel.coreModel;
				const motionManager = internalModel.motionManager;
				coreModel.setParameterValueById("ParamMouthOpenY", mouthOpenSize.value);
				availableMotions.value = Object.entries(motionManager.definitions).flatMap(([motionName, definition]) => definition?.map((motion, index) => ({
					motionName,
					motionIndex: index,
					fileName: motion.File
				})) || []).filter(Boolean);
				const selectedMotionGroup = localStorage.getItem("selected-runtime-motion-group");
				const selectedMotionIndex = localStorage.getItem("selected-runtime-motion-index");
				if (selectedMotionGroup !== null && selectedMotionIndex) {
					const groupIndex = motionManager.groups[selectedMotionGroup];
					if (groupIndex !== void 0 && motionManager.motionGroups[groupIndex]) {
						const motionIndex = Number.parseInt(selectedMotionIndex);
						const motion = motionManager.motionGroups[groupIndex][motionIndex];
						if (motion && motion._looper) {
							motion._looper.loopDuration = 0;
							console.info("Configured motion to loop infinitely:", selectedMotionGroup, motionIndex);
						}
					}
				}
				if (selectedMotionGroup !== null && selectedMotionIndex && live2dIdleAnimationEnabled.value) setTimeout(() => {
					console.info("Playing selected runtime motion:", selectedMotionGroup, selectedMotionIndex);
					currentMotion.value = {
						group: selectedMotionGroup,
						index: Number.parseInt(selectedMotionIndex)
					};
				}, 300);
				if (motionManager.groups.idle) motionManager.motionGroups[motionManager.groups.idle]?.forEach((motion) => {
					motion._motionData.curves.forEach((curve) => {
						if (curve.id === "ParamEyeBallX" || curve.id === "ParamEyeBallY") curve.id = `_${curve.id}`;
					});
				});
				const motionManagerUpdate = useLive2DMotionManagerUpdate({
					internalModel,
					motionManager,
					modelParameters,
					live2dIdleAnimationEnabled,
					live2dAutoBlinkEnabled,
					live2dForceAutoBlinkEnabled,
					lastUpdateTime
				});
				motionManagerUpdate.register(useMotionUpdatePluginBeatSync(beatSync), "pre");
				motionManagerUpdate.register(useMotionUpdatePluginIdleDisable(), "pre");
				motionManagerUpdate.register(useMotionUpdatePluginIdleFocus(), "post");
				motionManagerUpdate.register(useMotionUpdatePluginExpression(expressionController), "final");
				motionManagerUpdate.register(useMotionUpdatePluginAutoEyeBlink(live2dExpressionEnabled), "final");
				const hookedUpdate = motionManager.update;
				motionManager.update = function(model, now) {
					return motionManagerUpdate.hookUpdate(model, now, hookedUpdate);
				};
				motionManager.on("motionStart", (group, index) => {
					localCurrentMotion.value = {
						group,
						index
					};
				});
				motionManager.on("motionFinish", () => {
					const selectedMotionGroup = localStorage.getItem("selected-runtime-motion-group");
					const selectedMotionIndex = localStorage.getItem("selected-runtime-motion-index");
					if (selectedMotionGroup !== null && selectedMotionIndex && live2dIdleAnimationEnabled.value) {
						console.info("Motion finished, restarting runtime motion:", selectedMotionGroup, selectedMotionIndex);
						requestAnimationFrame(() => {
							currentMotion.value = {
								group: selectedMotionGroup,
								index: Number.parseInt(selectedMotionIndex)
							};
						});
					}
				});
				coreModel.setParameterValueById("ParamAngleX", modelParameters.value.angleX);
				coreModel.setParameterValueById("ParamAngleY", modelParameters.value.angleY);
				coreModel.setParameterValueById("ParamAngleZ", modelParameters.value.angleZ);
				coreModel.setParameterValueById("ParamEyeLOpen", modelParameters.value.leftEyeOpen);
				coreModel.setParameterValueById("ParamEyeROpen", modelParameters.value.rightEyeOpen);
				coreModel.setParameterValueById("ParamEyeSmile", modelParameters.value.leftEyeSmile);
				coreModel.setParameterValueById("ParamBrowLX", modelParameters.value.leftEyebrowLR);
				coreModel.setParameterValueById("ParamBrowRX", modelParameters.value.rightEyebrowLR);
				coreModel.setParameterValueById("ParamBrowLY", modelParameters.value.leftEyebrowY);
				coreModel.setParameterValueById("ParamBrowRY", modelParameters.value.rightEyebrowY);
				coreModel.setParameterValueById("ParamBrowLAngle", modelParameters.value.leftEyebrowAngle);
				coreModel.setParameterValueById("ParamBrowRAngle", modelParameters.value.rightEyebrowAngle);
				coreModel.setParameterValueById("ParamBrowLForm", modelParameters.value.leftEyebrowForm);
				coreModel.setParameterValueById("ParamBrowRForm", modelParameters.value.rightEyebrowForm);
				coreModel.setParameterValueById("ParamMouthOpenY", modelParameters.value.mouthOpen);
				coreModel.setParameterValueById("ParamMouthForm", modelParameters.value.mouthForm);
				coreModel.setParameterValueById("ParamCheek", modelParameters.value.cheek);
				coreModel.setParameterValueById("ParamBodyAngleX", modelParameters.value.bodyAngleX);
				coreModel.setParameterValueById("ParamBodyAngleY", modelParameters.value.bodyAngleY);
				coreModel.setParameterValueById("ParamBodyAngleZ", modelParameters.value.bodyAngleZ);
				coreModel.setParameterValueById("ParamBreath", modelParameters.value.breath);
				savedEyeBlink.value = internalModel.eyeBlink;
				savedExpressionManager.value = motionManager.expressionManager;
				if (live2dExpressionEnabled.value) {
					if (motionManager.expressionManager) motionManager.expressionManager = null;
					if (internalModel.eyeBlink) internalModel.eyeBlink = null;
					internalModelRef.value = internalModel;
					initExpressionController(internalModel).catch((err) => {
						console.warn("[Model.vue] Expression controller initialisation failed:", err);
					});
				}
				emits("modelLoaded");
			} catch (error) {
				console.error("[Live2D] Failed to load model:", error);
				emits("error", error instanceof Error ? error : new Error(String(error)));
			} finally {
				modelLoading.value = false;
				componentState.value = "mounted";
				modelLoadMutex.release();
			}
		}
		/**
		* Initialise the expression controller by reading expression definitions from
		* the model settings (model3.json) and parsing each referenced exp3.json file.
		*
		* This is intentionally fire-and-forget from loadModel so that a failure in
		* expression loading does not prevent the model itself from rendering.
		*/
		async function initExpressionController(internalModel) {
			try { localStorage.setItem("__F1_INITEC", internalModel && internalModel.settings ? "hasSettings" : "noSettings"); } catch(e) {}
			expressionController.dispose();
			const settings = internalModel.settings;
			if (!settings) return;
			const expressionRefs = settings.expressions ?? [];
			try { localStorage.setItem("__AIRI_EXPR_DBG", JSON.stringify({ modelId: props.modelId, exprCount: expressionRefs.length, names: expressionRefs.slice(0, 10).map(function(e) { return e.Name || "(no-name)"; }), files: expressionRefs.slice(0, 10).map(function(e) { return e.File || "(no-file)"; }) })); } catch(e) {}

			if (expressionRefs.length === 0) { try { localStorage.setItem("__AIRI_EXPR_DATA", JSON.stringify({ modelId: "", groups: [], entries: [] })); } catch(e) {} try { localStorage.removeItem("__AIRI_EXPR_STATE"); } catch(e) {} return; }
			const readExpFile = async (filePath) => {

				const resolvedUrl = settings.resolveURL?.(filePath) ?? filePath;
				const response = await fetch(resolvedUrl);
				if (!response.ok) throw new Error(`Failed to fetch exp3 file: ${filePath} (${response.status})`);
				return response.text();
			};
			try { var _saveExprData = localStorage.getItem("__AIRI_EXPR_DATA"); } catch(e) {}
		await expressionController.initialise(expressionRefs, readExpFile);
		try { if (_saveExprData) { var _saved = JSON.parse(_saveExprData); var _curr2 = JSON.parse(localStorage.getItem("__AIRI_EXPR_DATA") || "{}"); var _currKeys = {}; (_curr2.entries||[]).forEach(function(e){ _currKeys[typeof e==="string"?e:(e.name||e.parameterId)] = true; }); var _added = false; var _saveEntries = _saved.entries || []; for (var _si = 0; _si < _saveEntries.length; _si++) { var _se = _saveEntries[_si]; var _sk = typeof _se === "string" ? _se : (_se.name || _se.parameterId); if (!_currKeys[_sk]) { _curr2.entries.push(_se); try { var _xs2 = useExpressionStore(); _xs2.expressions.set(_sk, typeof _se === "string" ? {name:_sk} : {name:_sk, parameterId:_se.parameterId||"", blend:_se.blend||"Multiply", modelDefault:_se.modelDefault||0, defaultValue:_se.defaultValue||0, targetValue:_se.targetValue||1, currentValue:_se.modelDefault||0}); } catch(e2) {} _added = true; } }if (_added) { localStorage.setItem("__AIRI_EXPR_DATA", JSON.stringify(_curr2)); }} } catch(e) {}
		}
		async function setMotion(motionName, index) {
			if (!model.value) {
				console.warn("Cannot set motion: model not loaded");
				return;
			}
			console.info("Setting motion:", motionName, "index:", index);
			try {
				await model.value.motion(motionName, index, MotionPriority.FORCE);
				console.info("Motion started successfully:", motionName);
			} catch (error) {
				console.error("Failed to start motion:", motionName, error);
			}
		}
		function handleResize() {
			setScaleAndPosition(true);
		}
		const dropShadowColorComputer = ref();
		const dropShadowAnimationId = ref(0);
		function updateDropShadowFilter() {
			if (!model.value) return;
			if (!live2dShadowEnabled.value) {
				model.value.filters = [];
				return;
			}
			if (!dropShadowColorComputer.value) return;
			const color = getComputedStyle(dropShadowColorComputer.value).backgroundColor;
			dropShadowFilter.value.color = Number(formatHex(color).replace("#", "0x"));
			model.value.filters = [dropShadowFilter.value];
		}
		watch([() => props.width, () => props.height], handleResize);
		watch(modelSrcRef, async () => await loadModel(), { immediate: true });
		watch(dark, updateDropShadowFilter, { immediate: true });
		watch([model, themeColorsHue], updateDropShadowFilter);
		watch(live2dShadowEnabled, updateDropShadowFilter);
		watch([offset, scale], () => setScaleAndPosition());
		function updateDropShadowFilterLoop() {
			updateDropShadowFilter();
			if (!live2dShadowEnabled.value) {
				dropShadowAnimationId.value = 0;
				return;
			}
			dropShadowAnimationId.value = requestAnimationFrame(updateDropShadowFilterLoop);
		}
		watch([themeColorsHueDynamic, live2dShadowEnabled], ([dynamic, shadowEnabled]) => {
			if (dynamic && shadowEnabled) dropShadowAnimationId.value = requestAnimationFrame(updateDropShadowFilterLoop);
			else {
				cancelAnimationFrame(dropShadowAnimationId.value);
				dropShadowAnimationId.value = 0;
			}
		}, { immediate: true });
		watch(mouthOpenSize, (value) => getCoreModel().setParameterValueById("ParamMouthOpenY", value));
		watch(currentMotion, (value) => setMotion(value.group, value.index));
		watch(paused, (value) => value ? pixiApp.value?.stop() : pixiApp.value?.start());
		watch(() => modelParameters.value.angleX, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamAngleX", value);
		});
		watch(() => modelParameters.value.angleY, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamAngleY", value);
		});
		watch(() => modelParameters.value.angleZ, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamAngleZ", value);
		});
		watch(() => modelParameters.value.leftEyeOpen, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamEyeLOpen", value);
		});
		watch(() => modelParameters.value.rightEyeOpen, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamEyeROpen", value);
		});
		watch(() => modelParameters.value.mouthOpen, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamMouthOpenY", value);
		});
		watch(() => modelParameters.value.mouthForm, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamMouthForm", value);
		});
		watch(() => modelParameters.value.cheek, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamCheek", value);
		});
		watch(() => modelParameters.value.bodyAngleX, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBodyAngleX", value);
		});
		watch(() => modelParameters.value.bodyAngleY, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBodyAngleY", value);
		});
		watch(() => modelParameters.value.bodyAngleZ, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBodyAngleZ", value);
		});
		watch(() => modelParameters.value.breath, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBreath", value);
		});
		watch(() => modelParameters.value.leftEyebrowLR, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBrowLX", value);
		});
		watch(() => modelParameters.value.rightEyebrowLR, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBrowRX", value);
		});
		watch(() => modelParameters.value.leftEyebrowY, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBrowLY", value);
		});
		watch(() => modelParameters.value.rightEyebrowY, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBrowRY", value);
		});
		watch(() => modelParameters.value.leftEyebrowAngle, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBrowLAngle", value);
		});
		watch(() => modelParameters.value.rightEyebrowAngle, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBrowRAngle", value);
		});
		watch(() => modelParameters.value.leftEyebrowForm, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBrowLForm", value);
		});
		watch(() => modelParameters.value.rightEyebrowForm, (value) => {
			if (model.value) model.value.internalModel.coreModel.setParameterValueById("ParamBrowRForm", value);
		});
		watch(live2dIdleAnimationEnabled, (enabled) => {
			if (!enabled && model.value) {
				const internalModel = model.value.internalModel;
				if (internalModel?.motionManager) internalModel.motionManager.stopAllMotions();
			}
		});
		watch(live2dExpressionEnabled, (enabled) => {
			if (!model.value) return;
			const im = model.value.internalModel;
			const mm = im.motionManager;
			if (enabled) {
				if (mm.expressionManager) mm.expressionManager = null;
				if (im.eyeBlink) im.eyeBlink = null;
				internalModelRef.value = im;
				initExpressionController(im).catch((err) => {
					console.warn("[Model.vue] Expression controller initialisation failed:", err);
				});
			} else {
				mm.expressionManager = savedExpressionManager.value;
				im.eyeBlink = savedEyeBlink.value;
				expressionController.dispose();
				internalModelRef.value = void 0;
			}
		});
		watch(focusAt, (value) => {
			if (!model.value) return;
			if (props.disableFocusAt) return;
			model.value.focus(value.x, value.y);
		});
		onMounted(() => {
			const removeListener = listenBeatSyncBeatSignal(() => beatSync.scheduleBeat());
			onUnmounted(() => removeListener());
		});
		onMounted(async () => {
			updateDropShadowFilter();
		});
		onUnmounted(() => {
			isUnmounted = true;
			resizeAnimation?.pause();
			disposeShouldUpdateView?.();
			expressionController.dispose();
		});
		function listMotionGroups() {
			return availableMotions.value;
		}
		__expose({
			setMotion,
			listMotionGroups
		});
		(void 0)?.dispose(() => {
			console.warn("[Dev] Reload on HMR dispose is active for this component. Performing a full reload.");
			window.location.reload();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock(Fragment, null, [createBaseVNode("div", {
				ref_key: "dropShadowColorComputer",
				ref: dropShadowColorComputer,
				hidden: "",
				bg: "primary-400 dark:primary-500"
			}, null, 512), renderSlot(_ctx.$slots, "default")], 64);
		};
	}
});
//#endregion
//#region ../../packages/stage-ui-live2d/src/components/ViewControls/SliderControls.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = { key: 0 };
var _hoisted_2 = {
	key: 0,
	relative: "",
	class: "[&_.round-range-tooltip]:hover:opacity-100"
};
var _hoisted_3 = {
	class: "round-range-tooltip",
	top: "50%",
	"translate-y": "[-50%]",
	absolute: "",
	"left-10": "",
	"font-mono": "",
	"op-0": "",
	transition: "all duration-200 ease-in-out"
};
var _hoisted_4 = {
	key: 1,
	relative: "",
	class: "[&_.round-range-tooltip]:hover:opacity-100"
};
var _hoisted_5 = {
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
//#endregion
//#region ../../packages/stage-ui-live2d/src/components/ViewControls/SliderControls.vue
var SliderControls_default = /* @__PURE__ */ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "SliderControls",
	setup(__props) {
		const { scale, position, viewControlsEnabled, viewControlMode } = useL2dViewControl();
		onUnmounted(() => {
			viewControlsEnabled.value = false;
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(Transition, { name: "fade-side-pops-in" }, {
				default: withCtx(() => [unref(viewControlsEnabled) ? (openBlock(), createElementBlock("div", _hoisted_1$1, [createVNode(Transition, {
					name: "fade-side-pops-in",
					mode: "out-in"
				}, {
					default: withCtx(() => [unref(viewControlMode) === "x" ? (openBlock(), createElementBlock("div", _hoisted_2, [createVNode(unref(round_range_default), {
						modelValue: unref(position).x,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => unref(position).x = $event),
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
					]), createBaseVNode("div", _hoisted_3, toDisplayString(unref(controlConfig).x.format(unref(position).x)), 1)])) : unref(viewControlMode) === "y" ? (openBlock(), createElementBlock("div", _hoisted_4, [createVNode(unref(round_range_default), {
						modelValue: unref(position).y,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => unref(position).y = $event),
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
					]), createBaseVNode("div", _hoisted_5, toDisplayString(unref(controlConfig).y.format(unref(position).y)), 1)])) : unref(viewControlMode) === "scale" ? (openBlock(), createElementBlock("div", _hoisted_6, [createVNode(unref(round_range_default), {
						modelValue: unref(scale),
						"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => isRef(scale) ? scale.value = $event : null),
						min: unref(controlConfig).scale.min,
						max: unref(controlConfig).scale.max,
						step: unref(controlConfig).scale.step,
						"handle-wheel": "",
						"data-direction": "vertical",
						h: "50%",
						"write-vertical-left": ""
					}, null, 8, [
						"modelValue",
						"min",
						"max",
						"step"
					]), createBaseVNode("div", _hoisted_7, toDisplayString(unref(controlConfig).scale.format(unref(scale))), 1)])) : createCommentVNode("", true)]),
					_: 1
				})])) : createCommentVNode("", true)]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-061cfa22"]]);
//#endregion
//#region ../../packages/stage-ui-live2d/src/components/scenes/Live2D.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = {
	absolute: "",
	"top-0": "",
	"z-15": "",
	"h-full": "",
	"px-3": "",
	py: "20vh"
};
//#endregion
//#region ../../packages/stage-ui-live2d/src/components/scenes/Live2D.vue
var Live2D_default = /* @__PURE__ */ defineComponent({
	__name: "Live2D",
	props: /* @__PURE__ */ mergeModels({
		modelSrc: {},
		modelId: {},
		paused: {
			type: Boolean,
			default: false
		},
		mouthOpenSize: { default: 0 },
		focusAt: { default: () => ({
			x: 0,
			y: 0
		}) },
		disableFocusAt: { type: Boolean },
		themeColorsHue: { default: 220.44 },
		themeColorsHueDynamic: {
			type: Boolean,
			default: false
		},
		live2dIdleAnimationEnabled: {
			type: Boolean,
			default: true
		},
		live2dAutoBlinkEnabled: {
			type: Boolean,
			default: true
		},
		live2dForceAutoBlinkEnabled: {
			type: Boolean,
			default: false
		},
		live2dExpressionEnabled: {
			type: Boolean,
			default: true
		},
		live2dShadowEnabled: {
			type: Boolean,
			default: true
		},
		live2dMaxFps: { default: 0 },
		live2dRenderScale: { default: 2 }
	}, {
		"state": { default: "pending" },
		"stateModifiers": {},
		"canvasState": { default: "pending" },
		"canvasStateModifiers": {},
		"modelState": { default: "pending" },
		"modelStateModifiers": {}
	}),
	emits: [
		"update:state",
		"update:canvasState",
		"update:modelState"
	],
	setup(__props, { expose: __expose }) {
		const componentState = useModel(__props, "state");
		const componentStateCanvas = useModel(__props, "canvasState");
		const componentStateModel = useModel(__props, "modelState");
		const live2dCanvasRef = ref();
		watch([componentStateModel, componentStateCanvas], () => {
			componentState.value = componentStateModel.value === "mounted" && componentStateCanvas.value === "mounted" ? "mounted" : "loading";
		});
		__expose({
			canvasElement: () => {
				return live2dCanvasRef.value?.canvasElement();
			},
			captureFrame: () => {
				return live2dCanvasRef.value?.captureFrame();
			}
		});
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(screen_default), { relative: "" }, {
				default: withCtx(({ width, height }) => [createBaseVNode("div", _hoisted_1, [createVNode(SliderControls_default)]), createVNode(Canvas_default, {
					ref_key: "live2dCanvasRef",
					ref: live2dCanvasRef,
					state: componentStateCanvas.value,
					"onUpdate:state": _cache[1] || (_cache[1] = ($event) => componentStateCanvas.value = $event),
					width,
					height,
					resolution: __props.live2dRenderScale,
					"max-fps": __props.live2dMaxFps,
					"max-h": "100dvh"
				}, {
					default: withCtx(({ app }) => [createVNode(Model_default, {
						state: componentStateModel.value,
						"onUpdate:state": _cache[0] || (_cache[0] = ($event) => componentStateModel.value = $event),
						"model-src": __props.modelSrc,
						"model-id": __props.modelId,
						app,
						"mouth-open-size": __props.mouthOpenSize,
						width,
						height,
						paused: __props.paused,
						"focus-at": __props.focusAt,
						"disable-focus-at": __props.disableFocusAt,
						"theme-colors-hue": __props.themeColorsHue,
						"theme-colors-hue-dynamic": __props.themeColorsHueDynamic,
						"live2d-idle-animation-enabled": __props.live2dIdleAnimationEnabled,
						"live2d-auto-blink-enabled": __props.live2dAutoBlinkEnabled,
						"live2d-force-auto-blink-enabled": __props.live2dForceAutoBlinkEnabled,
						"live2d-expression-enabled": __props.live2dExpressionEnabled,
						"live2d-shadow-enabled": __props.live2dShadowEnabled
					}, null, 8, [
						"state",
						"model-src",
						"model-id",
						"app",
						"mouth-open-size",
						"width",
						"height",
						"paused",
						"focus-at",
						"disable-focus-at",
						"theme-colors-hue",
						"theme-colors-hue-dynamic",
						"live2d-idle-animation-enabled",
						"live2d-auto-blink-enabled",
						"live2d-force-auto-blink-enabled",
						"live2d-expression-enabled",
						"live2d-shadow-enabled"
					])]),
					_: 2
				}, 1032, [
					"state",
					"width",
					"height",
					"resolution",
					"max-fps"
				])]),
				_: 1
			});
		};
	}
});
//#endregion
export { createBeatSyncController as a, useExpressionStore as i, defaultModelParameters as n, validateLive2DZip as o, useLive2d as r, Live2D_default as t };
