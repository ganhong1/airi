import { Pt as SkinnedMesh, Vt as Texture, st as Mesh } from "./three.module-DRKmVe_e.js";
import { a as createContext, o as defineEventa } from "./src-CTs6h4Ci-FQd70Q66.js";
//#region ../../packages/stage-ui-three/src/trace/context.ts
var context = createContext();
var tokenLeaseCount = /* @__PURE__ */ new Map();
var leaseCount = 0;
function createTraceToken() {
	return `stage-three-runtime-trace:${Math.random().toString(36).slice(2, 10)}`;
}
function getStageThreeRuntimeTraceContext() {
	return context;
}
function isStageThreeRuntimeTraceEnabled() {
	return leaseCount > 0;
}
function releaseStageThreeRuntimeTrace(token) {
	if (!token) return;
	const current = tokenLeaseCount.get(token);
	if (!current) return;
	if (current <= 1) tokenLeaseCount.delete(token);
	else tokenLeaseCount.set(token, current - 1);
	leaseCount = Math.max(0, leaseCount - 1);
}
function acquireStageThreeRuntimeTrace(token = createTraceToken()) {
	tokenLeaseCount.set(token, (tokenLeaseCount.get(token) ?? 0) + 1);
	leaseCount += 1;
	let released = false;
	return () => {
		if (released) return;
		released = true;
		releaseStageThreeRuntimeTrace(token);
	};
}
//#endregion
//#region ../../packages/stage-ui-three/src/trace/eventa.ts
var stageThreeTraceRenderInfoEvent = defineEventa("stage-ui-three:trace:three-scene:render-info");
var stageThreeTraceThreeScenePhaseEvent = defineEventa("stage-ui-three:trace:three-scene:phase");
var stageThreeTraceThreeSceneSubtreeEvent = defineEventa("stage-ui-three:trace:three-scene:subtree");
var stageThreeTraceThreeSceneTransactionEvent = defineEventa("stage-ui-three:trace:three-scene:transaction");
var stageThreeTraceThreeSceneComponentStateEvent = defineEventa("stage-ui-three:trace:three-scene:component-state");
var stageThreeTraceThreeSceneMutationLockEvent = defineEventa("stage-ui-three:trace:three-scene:mutation-lock");
var stageThreeTraceHitTestReadEvent = defineEventa("stage-ui-three:trace:three-scene:hit-test-read");
var stageThreeTraceVrmUpdateFrameEvent = defineEventa("stage-ui-three:trace:vrm:update-frame");
var stageThreeTraceVrmLoadStartEvent = defineEventa("stage-ui-three:trace:vrm:load:start");
var stageThreeTraceVrmLoadEndEvent = defineEventa("stage-ui-three:trace:vrm:load:end");
var stageThreeTraceVrmLoadErrorEvent = defineEventa("stage-ui-three:trace:vrm:load:error");
var stageThreeTraceVrmDisposeStartEvent = defineEventa("stage-ui-three:trace:vrm:dispose:start");
var stageThreeTraceVrmDisposeEndEvent = defineEventa("stage-ui-three:trace:vrm:dispose:end");
var stageThreeTraceVrmCacheEvent = defineEventa("stage-ui-three:trace:vrm:cache");
//#endregion
//#region ../../packages/stage-ui-three/src/trace/snapshots.ts
function maybeGetJsHeapUsedBytes() {
	const heapUsed = (globalThis.performance?.memory)?.usedJSHeapSize;
	return typeof heapUsed === "number" && Number.isFinite(heapUsed) ? heapUsed : void 0;
}
function createThreeRendererMemorySnapshot(renderer) {
	if (!renderer) return {
		calls: 0,
		geometries: 0,
		jsHeapUsedBytes: maybeGetJsHeapUsedBytes(),
		lines: 0,
		points: 0,
		textures: 0,
		triangles: 0
	};
	return {
		calls: renderer.info.render.calls,
		geometries: renderer.info.memory.geometries,
		jsHeapUsedBytes: maybeGetJsHeapUsedBytes(),
		lines: renderer.info.render.lines,
		points: renderer.info.render.points,
		programs: renderer.info.programs?.length,
		textures: renderer.info.memory.textures,
		triangles: renderer.info.render.triangles
	};
}
function collectMaterialTextures(material, textures) {
	for (const value of Object.values(material)) if (value instanceof Texture) textures.add(value);
}
function createVrmSceneSummarySnapshot(input, maybeMixer) {
	const params = input && "scene" in input ? {
		mixer: maybeMixer,
		vrm: input
	} : input ?? {};
	const activeVrm = params.vrm;
	if (!activeVrm) return {
		animationActionCount: params.mixer ? params.mixer._actions?.length ?? 0 : 0,
		materialCount: 0,
		meshCount: 0,
		sceneChildCount: 0,
		skinnedMeshCount: 0,
		textureRefCount: 0
	};
	let meshCount = 0;
	let skinnedMeshCount = 0;
	const materials = /* @__PURE__ */ new Set();
	const textures = /* @__PURE__ */ new Set();
	activeVrm.scene.traverse((child) => {
		if (child instanceof Mesh) meshCount += 1;
		if (child instanceof SkinnedMesh) skinnedMeshCount += 1;
		const maybeMaterial = child.material;
		if (!maybeMaterial) return;
		const materialList = Array.isArray(maybeMaterial) ? maybeMaterial : [maybeMaterial];
		for (const material of materialList) {
			if (!material || materials.has(material)) continue;
			materials.add(material);
			collectMaterialTextures(material, textures);
		}
	});
	return {
		animationActionCount: params.mixer ? params.mixer._actions?.length ?? 0 : 0,
		materialCount: materials.size,
		meshCount,
		sceneChildCount: activeVrm.scene.children.length,
		skinnedMeshCount,
		textureRefCount: textures.size
	};
}
//#endregion
export { acquireStageThreeRuntimeTrace as _, stageThreeTraceThreeSceneComponentStateEvent as a, stageThreeTraceThreeSceneSubtreeEvent as c, stageThreeTraceVrmDisposeEndEvent as d, stageThreeTraceVrmDisposeStartEvent as f, stageThreeTraceVrmUpdateFrameEvent as g, stageThreeTraceVrmLoadStartEvent as h, stageThreeTraceRenderInfoEvent as i, stageThreeTraceThreeSceneTransactionEvent as l, stageThreeTraceVrmLoadErrorEvent as m, createVrmSceneSummarySnapshot as n, stageThreeTraceThreeSceneMutationLockEvent as o, stageThreeTraceVrmLoadEndEvent as p, stageThreeTraceHitTestReadEvent as r, stageThreeTraceThreeScenePhaseEvent as s, createThreeRendererMemorySnapshot as t, stageThreeTraceVrmCacheEvent as u, getStageThreeRuntimeTraceContext as v, isStageThreeRuntimeTraceEnabled as y };
