//#region ../../packages/stage-ui/src/workers/vad/process.worklet.ts
/**
* Minimum chunk size for processing audio
*/
const MIN_CHUNK_SIZE = 512;
/**
* Global state for audio buffer accumulation
*/
let globalPointer = 0;
const globalBuffer = new Float32Array(MIN_CHUNK_SIZE);
/**
* VAD AudioWorklet Processor - processes audio chunks and sends them to the main thread
*/
var VADProcessor = class extends AudioWorkletProcessor {
	process(inputs, _outputs, _parameters) {
		const buffer = inputs[0][0];
		if (!buffer) return true;
		if (buffer.length > MIN_CHUNK_SIZE) this.port.postMessage({ buffer });
		else {
			const remaining = MIN_CHUNK_SIZE - globalPointer;
			if (buffer.length >= remaining) {
				globalBuffer.set(buffer.subarray(0, remaining), globalPointer);
				this.port.postMessage({ buffer: globalBuffer });
				globalBuffer.fill(0);
				globalBuffer.set(buffer.subarray(remaining), 0);
				globalPointer = buffer.length - remaining;
			} else {
				globalBuffer.set(buffer, globalPointer);
				globalPointer += buffer.length;
			}
		}
		return true;
	}
};
registerProcessor("vad-audio-worklet-processor", VADProcessor);
//#endregion
