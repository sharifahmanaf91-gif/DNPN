// Transcribe public/narration.wav with word timestamps -> src/transcript.json
import fs from "node:fs";
import { pipeline, env } from "@huggingface/transformers";
if (process.env.HF_CACHE) env.cacheDir = process.env.HF_CACHE;
import wavefile from "wavefile";

const model = process.argv[2] || "onnx-community/whisper-small";
const wav = new wavefile.WaveFile(fs.readFileSync("public/narration.wav"));
wav.toBitDepth("32f");
wav.toSampleRate(16000);
let samples = wav.getSamples();
if (Array.isArray(samples)) samples = samples[0];

const asr = await pipeline("automatic-speech-recognition", model, { dtype: "fp32" });
const out = await asr(samples, {
  return_timestamps: true,
  chunk_length_s: 30,
  language: process.argv[3] || "malay",
  task: "transcribe",
});
fs.writeFileSync("src/transcript.json", JSON.stringify(out, null, 2));
console.log(out.text);
