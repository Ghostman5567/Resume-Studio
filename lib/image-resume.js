/** MIME types and extensions we treat as resume images (OCR). */
const IMAGE_MIME = new Set([
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/webp",
  "image/gif",
  "image/bmp",
  "image/tiff",
  "image/x-ms-bmp",
]);

export function isResumeImageFile(filename, mimeType) {
  const m = mimeType.toLowerCase().split(";")[0]?.trim() ?? "";
  if (m && IMAGE_MIME.has(m)) return true;
  return /\.(png|jpe?g|webp|gif|bmp|tiff?)$/i.test(filename.toLowerCase());
}

export async function extractTextFromImage(buffer) {
  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("eng");
  try {
    const {
      data: { text },
    } = await worker.recognize(buffer);
    return typeof text === "string" ? text.trim() : "";
  } finally {
    await worker.terminate();
  }
}
