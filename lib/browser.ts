import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

export const launchBrowser = async () => {
  const localExecutablePath = process.env.CHROME_EXECUTABLE_PATH;

  if (localExecutablePath) {
    return puppeteer.launch({ executablePath: localExecutablePath, headless: true });
  }

  return puppeteer.launch({
    args: await puppeteer.defaultArgs({ args: chromium.args, headless: "shell" }),
    executablePath: await chromium.executablePath(),
    headless: "shell",
  });
};
