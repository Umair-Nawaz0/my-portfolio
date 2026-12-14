import { certificatePdfs } from "@/data/certificates-pdf";

export const dynamic = "force-static";

export function generateStaticParams() {
  return Object.keys(certificatePdfs).map((file) => ({ file }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const base64 = certificatePdfs[file];
  if (!base64) {
    return new Response("Certificate not found", { status: 404 });
  }
  const bytes = Buffer.from(base64, "base64");
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${file}"`,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
