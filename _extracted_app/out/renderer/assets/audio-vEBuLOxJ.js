import { St as ref, Tt as shallowRef, b as computed } from "./vue.runtime.esm-bundler-A_UTEEVw.js";
import { n as defineStore } from "./pinia-BYJWgWmD.js";
//#region ../../packages/stage-ui/src/stores/audio.ts
function calculateVolumeWithLinearNormalize(analyser) {
	const dataBuffer = new Uint8Array(analyser.frequencyBinCount);
	analyser.getByteFrequencyData(dataBuffer);
	const volumeVector = [];
	for (let i = 0; i < 700; i += 80) volumeVector.push(dataBuffer[i]);
	return dataBuffer.map((v) => v ** 1.2).map((v) => v * 1.2).reduce((acc, cur) => acc + cur, 0) / dataBuffer.length / 100;
}
function calculateVolumeWithMinMaxNormalize(analyser) {
	const dataBuffer = new Uint8Array(analyser.frequencyBinCount);
	analyser.getByteFrequencyData(dataBuffer);
	const volumeVector = [];
	for (let i = 0; i < 700; i += 80) volumeVector.push(dataBuffer[i]);
	const amplifiedVolumeVector = dataBuffer.map((v) => v ** 1.5);
	const min = Math.min(...amplifiedVolumeVector);
	const range = Math.max(...amplifiedVolumeVector) - min;
	let normalizedVolumeVector;
	if (range === 0) normalizedVolumeVector = amplifiedVolumeVector.map(() => 0);
	else normalizedVolumeVector = amplifiedVolumeVector.map((v) => (v - min) / range);
	return normalizedVolumeVector.reduce((acc, cur) => acc + cur, 0) / dataBuffer.length;
}
function calculateVolume(analyser, mode = "linear") {
	switch (mode) {
		case "linear": return calculateVolumeWithLinearNormalize(analyser);
		case "minmax": return calculateVolumeWithMinMaxNormalize(analyser);
	}
}
var useAudioContext = defineStore("audio-context", () => {
	return {
		audioContext: shallowRef(new AudioContext()),
		calculateVolume
	};
});
var useSpeakingStore = defineStore("character-speaking", () => {
	const nowSpeakingAvatarBorderOpacityMin = 30;
	const nowSpeakingAvatarBorderOpacityMax = 100;
	const mouthOpenSize = ref(0);
	const nowSpeaking = ref(false);
	return {
		mouthOpenSize,
		nowSpeaking,
		nowSpeakingAvatarBorderOpacity: computed(() => {
			if (!nowSpeaking.value) return nowSpeakingAvatarBorderOpacityMin;
			return (nowSpeakingAvatarBorderOpacityMin + (nowSpeakingAvatarBorderOpacityMax - nowSpeakingAvatarBorderOpacityMin) * mouthOpenSize.value) / 100;
		})
	};
});
//#endregion
export { useSpeakingStore as n, useAudioContext as t };
