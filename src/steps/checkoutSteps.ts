import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutCompletePage } from '../pages/checkoutCompletePage';

When('el usuario hace clic en el botón de checkout', async function () {
  this.cartPage = this.cartPage || new CartPage(this.page);
  await this.cartPage.proceedToCheckout();
});

Then('el usuario debería estar en la página de información de checkout', async function () {
  this.checkoutPage = new CheckoutPage(this.page);
  await this.page.waitForURL('**/checkout-step-one.html');
  expect(await this.checkoutPage.isOnCheckoutStepOne()).toBeTruthy();
});

When('el usuario ingresa la información de checkout:', async function (dataTable) {
  this.checkoutPage = this.checkoutPage || new CheckoutPage(this.page);
  const data = dataTable.hashes()[0];
  await this.checkoutPage.fillCheckoutInformation(
    data.firstName,
    data.lastName,
    data.postalCode
  );
});

When('el usuario hace clic en continuar', async function () {
  this.checkoutPage = this.checkoutPage || new CheckoutPage(this.page);
  await this.checkoutPage.clickContinue();
});

Then('el usuario debería estar en la página de resumen de checkout', async function () {
  this.checkoutPage = this.checkoutPage || new CheckoutPage(this.page);
  await this.page.waitForURL('**/checkout-step-two.html');
  expect(await this.checkoutPage.isOnCheckoutStepTwo()).toBeTruthy();
});

When('el usuario hace clic en finalizar', async function () {
  this.checkoutPage = this.checkoutPage || new CheckoutPage(this.page);
  await this.checkoutPage.clickFinish();
});

Then('el usuario debería estar en la página de confirmación', async function () {
  this.checkoutCompletePage = new CheckoutCompletePage(this.page);
  await this.page.waitForURL('**/checkout-complete.html');
  expect(await this.checkoutCompletePage.isOnCheckoutCompletePage()).toBeTruthy();
});

Then('debería mostrarse el mensaje {string}', async function (expectedMessage: string) {
  this.checkoutCompletePage = this.checkoutCompletePage || new CheckoutCompletePage(this.page);
  const header = await this.checkoutCompletePage.getCompleteHeader();
  expect(header).toContain(expectedMessage);
});
