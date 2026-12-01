// Same-origin entry point for FFmpeg's module worker.
// The browser creates this worker from GitHub Pages, then loads the official
// version-pinned worker module. Its relative imports resolve on jsDelivr.
import('https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.12.10/dist/esm/worker.js').catch((error) => {
  self.postMessage({ type: 'FFMPEG_WORKER_BOOT_ERROR', data: String(error && (error.stack || error.message) || error) });
});
