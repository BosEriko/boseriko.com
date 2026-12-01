import { CACHE_TTL_SECONDS } from "@/config/cache";
import { launchBrowser } from "@/lib/browser";

export const maxDuration = 60;

const PDF_FILENAME = "Bos-Eriko-Reyes-Resume.pdf";

export async function GET(request: Request) {
  const resumeUrl = new URL("/resume", request.url);
  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 1800 });
    await page.goto(resumeUrl.toString(), { waitUntil: "networkidle0" });
    await page.waitForSelector('[data-paginated="true"]');
    await page.emulateMediaType("print");

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });

    return new Response(Buffer.from(pdf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${PDF_FILENAME}"`,
        "Cache-Control": `public, s-maxage=${CACHE_TTL_SECONDS}, stale-while-revalidate=${CACHE_TTL_SECONDS}`,
      },
    });
  } finally {
    await browser.close();
  }
}
