import { NextResponse } from "next/server";
import mammoth from "mammoth";
import { extractTextFromImage, isResumeImageFile } from "@/lib/image-resume";
import { structureFromPlainText } from "@/lib/parse-heuristics";

export const runtime = "nodejs";
/** Allow long OCR runs on hosts that support it (e.g. Vercel Pro). */
export const maxDuration = 60;

export async function POST(req) {
  const form = await req.formData();
  const file = form.get("file");
  if (!file || !(file instanceof Blob)) {
    return NextResponse.json({ error: "No file uploaded." }, { status: 400 });
  }

  const f = file;
  const name = f.name?.toLowerCase() ?? "";
  const mime = f.type?.toLowerCase() ?? "";
  const buf = Buffer.from(await file.arrayBuffer());
  let text = "";

  try {
    if (name.endsWith(".pdf")) {
      const pdfParse = (await import("pdf-parse")).default;
      const data = await pdfParse(buf);
      text = typeof data?.text === "string" ? data.text : "";
    } else if (name.endsWith(".docx")) {
      const result = await mammoth.extractRawText({ buffer: buf });
      text = result.value || "";
    } else if (isResumeImageFile(name, mime)) {
      text = await extractTextFromImage(buf);
    } else {
      return NextResponse.json(
        {
          error:
            "Supported formats: PDF, DOCX, or common images (PNG, JPEG, WebP, GIF, BMP, TIFF).",
        },
        { status: 400 }
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Could not read this file. Try another export or format." },
      { status: 422 }
    );
  }

  const trimmed = text.trim();
  if (!trimmed) {
    return NextResponse.json(
      {
        error:
          "No extractable text found. For PDFs, the file may be scan-only; try uploading the image directly. For photos, use good lighting and contrast.",
      },
      { status: 422 }
    );
  }

  const resume = structureFromPlainText(trimmed);
  return NextResponse.json({ resume });
}
