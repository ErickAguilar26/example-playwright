import { Before, After, BeforeAll, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from '@playwright/test';

let browser: Browser;
let context: BrowserContext;

setDefaultTimeout(60*1000);

BeforeAll(async function () {
  const headless = process.env.HEADED !== 'true';
  
  browser = await chromium.launch({
    channel: 'msedge',
    headless: headless,
    args: ['--start-maximized']
  });
});

Before(async function () {
  context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    baseURL: 'https://www.saucedemo.com'
  });
  
  this.page = await context.newPage();
});

After(async function ({ pickle, result }) {
  if (result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ 
      path: `screenshots/failed-${pickle.name.replace(/\s+/g, '-')}-${Date.now()}.png`,
      fullPage: true 
    });
    this.attach(screenshot, 'image/png');
  }
  
  await this.page.close();
  await context.close();
});

AfterAll(async function () {
  await browser.close();
});
