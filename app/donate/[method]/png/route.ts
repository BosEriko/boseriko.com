import { allQRCodes } from "@/config/donate";
import { pngResponse, screenshotCard } from "@/lib/screenshot";

export const maxDuration = 60;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ method: string }> },
) {
  const { method } = await params;
  const qr = allQRCodes.find((code) => code.slug === method);

  if (!qr) return new Response("Not found", { status: 404 });

  const png = await screenshotCard(new URL(`/donate/${qr.slug}`, request.url).toString());

  return pngResponse(png, `${qr.slug}-qr.png`);
}
