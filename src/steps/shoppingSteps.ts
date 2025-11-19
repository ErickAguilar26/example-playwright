import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ProductsPage } from '../pages/productsPage';
import { CartPage } from '../pages/cartPage';

When('el usuario agrega el producto {string} al carrito', async function (productName: string) {
  this.productsPage = this.productsPage || new ProductsPage(this.page);
  await this.productsPage.addProductToCart(productName);
});

When('el usuario hace clic en el icono del carrito', async function () {
  this.productsPage = this.productsPage || new ProductsPage(this.page);
  await this.productsPage.goToCart();
});

Then('el contador del carrito debería mostrar {string}', async function (expectedCount: string) {
  this.productsPage = this.productsPage || new ProductsPage(this.page);
  const cartCount = await this.productsPage.getCartItemCount();
  expect(cartCount).toBe(expectedCount);
});

Then('el usuario debería estar en la página del carrito', async function () {
  this.cartPage = new CartPage(this.page);
  await this.page.waitForURL('**/cart.html');
  expect(await this.cartPage.isOnCartPage()).toBeTruthy();
});

Then('el carrito debería contener {string} producto', async function (expectedCount: string) {
  this.cartPage = this.cartPage || new CartPage(this.page);
  const itemCount = await this.cartPage.getCartItemsCount();
  expect(itemCount.toString()).toBe(expectedCount);
});

Then('el carrito debería contener {string} productos', async function (expectedCount: string) {
  this.cartPage = this.cartPage || new CartPage(this.page);
  const itemCount = await this.cartPage.getCartItemsCount();
  expect(itemCount.toString()).toBe(expectedCount);
});

Then('el producto {string} debería estar en el carrito', async function (productName: string) {
  this.cartPage = this.cartPage || new CartPage(this.page);
  expect(await this.cartPage.isProductInCart(productName)).toBeTruthy();
});

When('el usuario regresa a la página de productos', async function () {
  this.cartPage = this.cartPage || new CartPage(this.page);
  await this.cartPage.continueShopping();
  this.productsPage = new ProductsPage(this.page);
});
