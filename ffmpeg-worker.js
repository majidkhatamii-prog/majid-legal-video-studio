/* Same-origin module-worker entry point for FFmpeg.wasm.
   Keeping this tiny entry on GitHub Pages avoids the browser's cross-origin
   Worker constructor restriction. The official worker's own relative imports
   still resolve from the pinned jsDelivr module URL. */
import 'https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.12.10/dist/esm/worker.js';
