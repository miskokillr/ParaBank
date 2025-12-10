import { chromium, firefox, webkit, Browser, BrowserContext, Page } from 'playwright';
import { BrowserTypesEnum } from './BrowserTypesEnum';
import { PlaywrightTimeouts } from './PlaywrightTimeouts';


export type BrowserSession = {
  browser: Browser;
  context: BrowserContext;
  page: Page;
};


export class PlaywrightBrowserFactory {
  static async createBrowserSession(
    browserName: BrowserTypesEnum = BrowserTypesEnum.CHROMIUM,
    headless = true,
    viewport = { width: 1280, height: 720 }
  ): Promise<BrowserSession> {
    let browser: Browser;


    switch (browserName) {
      case BrowserTypesEnum.CHROMIUM:
        browser = await chromium.launch({ headless });
        break;
      case BrowserTypesEnum.FIREFOX:
        browser = await firefox.launch({ headless });
        break;
      case BrowserTypesEnum.WEBKIT:
        browser = await webkit.launch({ headless });
        break;
      default:
        browser = await chromium.launch({ headless });
    }


    const context = await browser.newContext({
      viewport,
      ignoreHTTPSErrors: true,
      permissions: [],
      bypassCSP: true
    });

    context.setDefaultTimeout(PlaywrightTimeouts.NAVIGATION);
    context.setDefaultNavigationTimeout(PlaywrightTimeouts.NAVIGATION);


    const page = await context.newPage();
    await page.setViewportSize(viewport);


    return { browser, context, page };
  }


  static async close(session?: BrowserSession) {
    try {
      if (!session) return;
      await session.context.close();
      await session.browser.close();
    } catch (err) {
      console.error('Error closing browser session', err);
    }
  }
}