import { launchBrowser } from "@/lib/browser";

export const screenshotCard = async (url: string) => {
  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 1280, deviceScaleFactor: 3 });
    await page.goto(url, { waitUntil: "networkidle0" });
    await page.evaluate(() => document.fonts.ready);

    const card = await page.waitForSelector("[data-capture]");
    if (!card) throw new Error("Donate card not found");

    await card.evaluate((element) => {
      for (let node = element.parentElement; node; node = node.parentElement) {
        node.style.background = "transparent";
      }
      const card = element as HTMLElement;
      card.dataset.capturing = "";
      card.style.width = "24rem";
      card.style.maxWidth = "none";
      card.style.transition = "none";
      card.style.transform = "none";
      document.querySelectorAll<HTMLElement>("[data-capture-ignore]").forEach((node) => {
        node.style.display = "none";
      });
    });

    return await card.screenshot({ type: "png", omitBackground: true });
  } finally {
    await browser.close();
  }
};

export const pngResponse = (png: Uint8Array, fileName: string) =>
  new Response(Buffer.from(png), {
    headers: {
      "Content-Type": "image/png",
      "Content-Disposition": `inline; filename="${fileName}"`,
      "Cache-Control": `public, s-maxage=${CACHE_TTL_SECONDS}, stale-while-revalidate=${CACHE_TTL_SECONDS}`,
    },
  });

const CACHE_TTL_SECONDS = 60 * 60 * 24;
