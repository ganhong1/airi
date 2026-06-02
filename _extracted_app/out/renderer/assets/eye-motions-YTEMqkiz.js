//#region ../../packages/stage-ui-live2d/src/utils/eye-motions.ts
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
export { randomSaccadeInterval as t };
