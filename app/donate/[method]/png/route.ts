import { qrCodes } from "@/config/donate";
import { launchBrowser } from "@/lib/browser";

export const maxDuration = 60;

const CACHE_TTL_SECONDS = 60 * 60 * 24;

export async function GET(
  request: Request,
  { params }: { params: Promise<{ method: string }> },
) {
  const { method } = await params;
  const qr = qrCodes.find((code) => code.slug === method);

  if (!qr) return new Response("Not found", { status: 404 });

  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 1280, deviceScaleFactor: 3 });
    await page.goto(new URL(`/donate/${qr.slug}`, request.url).toString(), {
      waitUntil: "networkidle0",
    });
    await page.evaluate(() => document.fonts.ready);

    const card = await page.waitForSelector("[data-capture]");
    if (!card) throw new Error("Donate card not found");

    await card.evaluate((element) => {
      document.documentElement.style.background = "transparent";
      (element as HTMLElement).dataset.capturing = "";
      element.querySelectorAll<HTMLElement>("[data-capture-ignore]").forEach((node) => {
        node.style.display = "none";
      });
    });

    const png = await card.screenshot({ type: "png", omitBackground: true });

    return new Response(Buffer.from(png), {
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": `inline; filename="${qr.slug}-qr.png"`,
        "Cache-Control": `public, s-maxage=${CACHE_TTL_SECONDS}, stale-while-revalidate=${CACHE_TTL_SECONDS}`,
      },
    });
  } finally {
    await browser.close();
  }
}
