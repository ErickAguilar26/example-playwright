import { World, IWorldOptions, setWorldConstructor } from "@cucumber/cucumber";
import { Browser, BrowserContext, Page, chromium } from "playwright";
import { LoginPage } from "../src/pages/loginPage";
import { ProductsPage } from "../src/pages/productsPage";

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  loginPage!: LoginPage;
  productsPage!: ProductsPage;

    constructor(options: IWorldOptions){
        super(options);
    }
}

setWorldConstructor(CustomWorld);