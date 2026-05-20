import { After, Before, setDefaultTimeout, setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium, firefox, webkit } from 'playwright';

setDefaultTimeout(60_000);

type BrowserName = 'chromium' | 'firefox' | 'webkit';

const launchers = { chromium, firefox, webkit };

export class TestWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  baseURL = process.env.BASE_URL ?? 'https://www.saucedemo.com';

  constructor(options: IWorldOptions) {
    super(options);
  }

  async openBrowser(): Promise<void> {
    const name = (process.env.BROWSER as BrowserName) ?? 'chromium';
    const headed = process.env.HEADED === '1';
    this.browser = await launchers[name].launch({ headless: !headed });
    this.context = await this.browser.newContext({ baseURL: this.baseURL });
    this.page = await this.context.newPage();
  }

  async closeBrowser(): Promise<void> {
    await this.context?.close();
    await this.browser?.close();
  }
}

setWorldConstructor(TestWorld);

Before(async function (this: TestWorld) {
  await this.openBrowser();
});

After(async function (this: TestWorld, scenario) {
  if (scenario.result?.status === 'FAILED' && this.page) {
    const buf = await this.page.screenshot({ fullPage: true });
    this.attach(buf, 'image/png');
  }
  await this.closeBrowser();
});
