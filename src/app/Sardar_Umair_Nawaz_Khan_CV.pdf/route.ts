import { resumePdfBase64 } from "@/data/resume-pdf";

export const dynamic = "force-static";

export function GET() {
  const bytes = Buffer.from(resumePdfBase64, "base64");
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'inline; filename="Sardar_Umair_Nawaz_Khan_CV.pdf"',
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
