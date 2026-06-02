import { A as defineComponent, C as createCommentVNode, It as toDisplayString, O as createVNode, St as ref, W as onMounted, b as computed, bt as reactive, jt as unref, ot as watch, q as openBlock, ut as withCtx, w as createElementBlock, x as createBaseVNode } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { o as section_default } from "./widgets-3W1yaz7i.js";
import { D as field_checkbox_default, E as field_combobox_select_default, o as callout_default, s as button_default, y as field_range_default } from "./src-B9AWYGn3.js";
import { S as useRafFn } from "./dist-BtQB_GF6.js";
import "./components-BbB614h0.js";
import { t as route_block_default } from "./route-block-C2yNms2O.js";
import { a as createBeatSyncController } from "./src-mEK1UAhH.js";
//#region ../../packages/stage-pages/src/pages/devtools/beat-sync.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "grid gap-4 p-4 lg:grid-cols-[2fr_1fr]" };
var _hoisted_2 = { class: "flex flex-wrap items-center gap-3" };
var _hoisted_3 = { class: "grid gap-4 md:grid-cols-2" };
var _hoisted_4 = { class: "text-sm text-neutral-800 dark:text-neutral-100" };
var _hoisted_5 = { class: "grid gap-4 md:grid-cols-2" };
var _hoisted_6 = { class: "grid gap-4 md:grid-cols-2" };
var _hoisted_7 = { class: "h-80 w-full overflow-hidden border border-neutral-200/70 rounded-xl bg-neutral-900/80 dark:border-neutral-800/60" };
var _hoisted_8 = { class: "space-y-3" };
var _hoisted_9 = { class: "text-sm text-neutral-500 dark:text-neutral-400" };
var _hoisted_10 = { class: "text-xs text-neutral-500 space-y-1 dark:text-neutral-400" };
var _hoisted_11 = { key: 0 };
var timeWindowMs = 4e3;
var beat_sync_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
	__name: "beat-sync",
	setup(__props) {
		const baseAngleX = ref(0);
		const baseAngleY = ref(0);
		const baseAngleZ = ref(0);
		const scale = ref(6);
		const dampingOverlay = ref(.08);
		const style = ref("punchy-v");
		const autoStyleShift = ref(false);
		const controller = createBeatSyncController({
			baseAngles: () => ({
				x: baseAngleX.value,
				y: baseAngleY.value,
				z: baseAngleZ.value
			}),
			initialStyle: style.value,
			autoStyleShift: autoStyleShift.value
		});
		const state = reactive({
			angleX: baseAngleX.value,
			angleY: baseAngleY.value,
			angleZ: baseAngleZ.value,
			velX: 0,
			velY: 0,
			velZ: 0,
			last: performance.now()
		});
		const trail = ref([]);
		const scalars = ref([]);
		const canvasXY = ref();
		const debugState = computed(() => controller.debugState());
		const nowTs = ref(performance.now());
		const styleOptions = [
			{
				label: "Punchy V (10/8/4)",
				value: "punchy-v"
			},
			{
				label: "Balanced V (6/0/6)",
				value: "balanced-v"
			},
			{
				label: "Swing L/R (A-shape side-to-side)",
				value: "swing-lr"
			},
			{
				label: "Sway Sine (lifted arc between sides)",
				value: "sway-sine"
			}
		];
		watch(style, (val) => controller.setStyle(val));
		watch(autoStyleShift, (enabled) => controller.setAutoStyleShift(enabled));
		const currentPose = computed(() => ({
			x: controller.targetX.value,
			y: controller.targetY.value,
			z: controller.targetZ.value
		}));
		const formatDegrees = (value) => `${value.toFixed(1)}°`;
		const formatScale = (value) => `${value.toFixed(1)} px/deg`;
		const formatFade = (value) => value.toFixed(2);
		function springTowardTarget(now) {
			const dt = now - state.last;
			if (!Number.isFinite(dt)) return;
			state.last = now;
			controller.updateTargets(now);
			const stiffness = 120;
			const damping = 16;
			const mass = 1;
			{
				const target = controller.targetX.value;
				const pos = state.angleX;
				const vel = state.velX;
				state.velX = vel + (stiffness * (target - pos) - damping * vel) / mass * dt;
				state.angleX = pos + state.velX * dt;
			}
			{
				const target = controller.targetY.value;
				const pos = state.angleY;
				const vel = state.velY;
				state.velY = vel + (stiffness * (target - pos) - damping * vel) / mass * dt;
				state.angleY = pos + state.velY * dt;
			}
			{
				const target = controller.targetZ.value;
				const pos = state.angleZ;
				const vel = state.velZ;
				state.velZ = vel + (stiffness * (target - pos) - damping * vel) / mass * dt;
				state.angleZ = pos + state.velZ * dt;
			}
		}
		function pushSamples(now) {
			if (!Number.isFinite(state.angleX) || !Number.isFinite(state.angleZ)) return;
			trail.value.push({
				x: state.angleX,
				y: state.angleZ,
				t: now
			});
			scalars.value.push({
				t: now,
				x: state.angleX,
				y: state.angleY,
				z: state.angleZ
			});
			const cutoff = now - timeWindowMs;
			while (trail.value.length && trail.value[0].t < cutoff) trail.value.shift();
			while (scalars.value.length && scalars.value[0].t < cutoff) scalars.value.shift();
		}
		function drawXY() {
			const canvas = canvasXY.value;
			if (!canvas) return;
			const dpr = window.devicePixelRatio || 1;
			const { clientWidth, clientHeight } = canvas;
			if (canvas.width !== clientWidth * dpr || canvas.height !== clientHeight * dpr) {
				canvas.width = clientWidth * dpr;
				canvas.height = clientHeight * dpr;
			}
			const ctx = canvas.getContext("2d");
			if (!ctx) return;
			ctx.save();
			ctx.scale(dpr, dpr);
			ctx.fillStyle = `rgba(0, 0, 0, ${dampingOverlay.value})`;
			ctx.fillRect(0, 0, clientWidth, clientHeight);
			const centerX = clientWidth / 2;
			const centerY = clientHeight / 2;
			ctx.strokeStyle = "rgba(255,255,255,0.12)";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.moveTo(0, centerY);
			ctx.lineTo(clientWidth, centerY);
			ctx.moveTo(centerX, 0);
			ctx.lineTo(centerX, clientHeight);
			ctx.stroke();
			ctx.fillStyle = "rgba(94,234,212,0.4)";
			ctx.strokeStyle = "rgba(94,234,212,1)";
			ctx.lineWidth = 2;
			ctx.beginPath();
			trail.value.forEach((p, idx) => {
				const x = centerX + p.x * scale.value;
				const y = centerY - p.y * scale.value;
				if (idx === 0) ctx.moveTo(x, y);
				else ctx.lineTo(x, y);
			});
			ctx.stroke();
			const head = trail.value.at(-1);
			if (head) {
				ctx.beginPath();
				ctx.arc(centerX + head.x * scale.value, centerY - head.y * scale.value, 5, 0, Math.PI * 2);
				ctx.fill();
			}
			ctx.fillStyle = "rgba(244,114,182,0.8)";
			ctx.beginPath();
			ctx.arc(centerX + controller.targetY.value * scale.value, centerY - controller.targetZ.value * scale.value, 4, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
		}
		useRafFn(({ timestamp }) => {
			nowTs.value = timestamp;
			springTowardTarget(timestamp);
			pushSamples(timestamp);
			drawXY();
		});
		onMounted(() => {
			pushSamples(performance.now());
			drawXY();
		});
		function hitBeat() {
			controller.scheduleBeat(performance.now());
		}
		function hitVSequence() {
			const now = performance.now();
			const spacing = 180;
			controller.scheduleBeat(now);
			controller.scheduleBeat(now + spacing);
			controller.scheduleBeat(now + spacing * 2);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createVNode(unref(section_default), {
				title: "Beat sync driver",
				icon: "i-solar:cursor-linear",
				"inner-class": "gap-4"
			}, {
				default: withCtx(() => [
					createBaseVNode("div", _hoisted_2, [
						createVNode(unref(button_default), {
							label: "Hit beat",
							icon: "i-solar:flash-bold-duotone",
							size: "sm",
							onClick: hitBeat
						}),
						createVNode(unref(button_default), {
							label: "Hit V sequence",
							icon: "i-solar:repeat-one-minimalistic-bold-duotone",
							size: "sm",
							variant: "secondary",
							onClick: hitVSequence
						}),
						createVNode(unref(field_checkbox_default), {
							modelValue: autoStyleShift.value,
							"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => autoStyleShift.value = $event),
							class: "min-w-[240px]",
							label: "Auto style by BPM",
							description: "Switch styles based on detected tempo"
						}, null, 8, ["modelValue"])
					]),
					createBaseVNode("div", _hoisted_3, [createVNode(unref(field_combobox_select_default), {
						modelValue: style.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => style.value = $event),
						label: "Style",
						description: "Choose how head motion is sculpted between beats",
						options: styleOptions,
						layout: "vertical",
						"select-class": "w-full"
					}, null, 8, ["modelValue"]), createVNode(unref(callout_default), {
						label: "Current targets",
						theme: "violet"
					}, {
						default: withCtx(() => [createBaseVNode("div", _hoisted_4, " X/Y/Z: " + toDisplayString(currentPose.value.x.toFixed(2)) + " / " + toDisplayString(currentPose.value.y.toFixed(2)) + " / " + toDisplayString(currentPose.value.z.toFixed(2)), 1), _cache[7] || (_cache[7] = createBaseVNode("div", { class: "text-xs text-neutral-500 dark:text-neutral-400" }, " Live targets fed into the spring solver. ", -1))]),
						_: 1
					})]),
					createBaseVNode("div", _hoisted_5, [
						createVNode(unref(field_range_default), {
							modelValue: baseAngleX.value,
							"onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => baseAngleX.value = $event),
							label: "Base X",
							description: "Baseline tilt forward/back",
							min: -20,
							max: 20,
							step: .1,
							"format-value": formatDegrees
						}, null, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: baseAngleY.value,
							"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => baseAngleY.value = $event),
							label: "Base Y",
							description: "Baseline tilt left/right",
							min: -20,
							max: 20,
							step: .1,
							"format-value": formatDegrees
						}, null, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: baseAngleZ.value,
							"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => baseAngleZ.value = $event),
							label: "Base Z",
							description: "Baseline roll",
							min: -20,
							max: 20,
							step: .1,
							"format-value": formatDegrees
						}, null, 8, ["modelValue"]),
						createVNode(unref(field_range_default), {
							modelValue: scale.value,
							"onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => scale.value = $event),
							label: "Scale (px/deg)",
							description: "Trail & marker scale",
							min: 2,
							max: 18,
							step: .5,
							"format-value": formatScale
						}, null, 8, ["modelValue"])
					]),
					createBaseVNode("div", _hoisted_6, [createVNode(unref(field_range_default), {
						modelValue: dampingOverlay.value,
						"onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => dampingOverlay.value = $event),
						label: "Trail fade",
						description: "Overlay alpha for XY trace",
						min: .02,
						max: .3,
						step: .01,
						"format-value": formatFade
					}, null, 8, ["modelValue"]), createVNode(unref(callout_default), {
						label: "Controller",
						theme: "lime"
					}, {
						default: withCtx(() => [..._cache[8] || (_cache[8] = [createBaseVNode("div", { class: "text-xs text-neutral-700 dark:text-neutral-200" }, " Beat targets update each frame; the spring here mirrors the runtime Live2D hook. ", -1)])]),
						_: 1
					})]),
					createBaseVNode("div", _hoisted_7, [createBaseVNode("canvas", {
						ref_key: "canvasXY",
						ref: canvasXY,
						class: "h-full w-full"
					}, null, 512)])
				]),
				_: 1
			}), createVNode(unref(section_default), {
				title: "Signals & debug",
				icon: "i-solar:chart-2-bold-duotone",
				"inner-class": "gap-4"
			}, {
				default: withCtx(() => [
					createBaseVNode("div", _hoisted_8, [createBaseVNode("div", _hoisted_9, " Scalars (Y / Z over time, last " + toDisplayString((timeWindowMs / 1e3).toFixed(1)) + "s) ", 1)]),
					createVNode(unref(callout_default), {
						label: "Spring model",
						theme: "orange"
					}, {
						default: withCtx(() => [..._cache[9] || (_cache[9] = [createBaseVNode("div", { class: "text-xs text-neutral-700 dark:text-neutral-200" }, " Semi-implicit Euler spring matches Live2D hook (stiffness 120, damping 16). Targets driven by beat controller. ", -1)])]),
						_: 1
					}),
					createBaseVNode("div", _hoisted_10, [
						createBaseVNode("div", null, "Style: " + toDisplayString(debugState.value.style), 1),
						createBaseVNode("div", null, "BPM (avg): " + toDisplayString(debugState.value.bpm ? debugState.value.bpm.toFixed(1) : "—"), 1),
						createBaseVNode("div", null, "Primed: " + toDisplayString(debugState.value.primed), 1),
						createBaseVNode("div", null, "Pattern started: " + toDisplayString(debugState.value.patternStarted), 1),
						createBaseVNode("div", null, "Segments: " + toDisplayString(debugState.value.segments.length), 1),
						debugState.value.segments.length ? (openBlock(), createElementBlock("div", _hoisted_11, " Next segment: toY " + toDisplayString(debugState.value.segments[0].toY.toFixed(2)) + ", toZ " + toDisplayString(debugState.value.segments[0].toZ.toFixed(2)) + ", starts in " + toDisplayString(Math.max(0, debugState.value.segments[0].start - nowTs.value).toFixed(0)) + " ms ", 1)) : createCommentVNode("", true)
					])
				]),
				_: 1
			})]);
		};
	}
});
//#endregion
//#region ../../packages/stage-pages/src/pages/devtools/beat-sync.vue
if (typeof route_block_default === "function") route_block_default(beat_sync_vue_vue_type_script_setup_true_lang_default);
var beat_sync_default = beat_sync_vue_vue_type_script_setup_true_lang_default;
//#endregion
export { beat_sync_default as default };
