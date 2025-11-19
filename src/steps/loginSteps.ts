import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../../hooks/world';
import { LoginPage } from "../pages/loginPage";
import { ProductsPage } from "../pages/productsPage";

Given('que el usuario está en la página de inicio de sesión', async function (this: CustomWorld) {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.goto();
});

When('el usuario ingresa el nombre de usuario {string}', async function (username: string) {
    await this.loginPage.user.fill(username);
});

When('el usuario ingresa la contraseña {string}', async function (password: string) {
    await this.loginPage.pass.fill(password);
});

When('el usuario hace clic en el botón de inicio de sesión', async function () {
    await this.loginPage.loginButton.click();
});

When('el usuario inicia sesión como {string} con contraseña {string}', async function (username: string, password: string) {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.login(username, password);
});

Then('el usuario debería ser redirigido a la página de productos', async function () {
    this.productsPage = new ProductsPage(this.page);
    await this.page.waitForURL('**/inventory.html');
    expect(await this.productsPage.isOnProductsPage()).toBeTruthy();
});

Then('la página debería mostrar el título {string}', async function (expectedTitle: string) {
    const title = await this.productsPage.pageTitle.textContent();
    expect(title).toBe(expectedTitle);
});

Then('debería mostrarse un mensaje de error', async function () {
    expect(await this.loginPage.isErrorMessageVisible()).toBeTruthy();
});

Then('el mensaje de error debería contener {string}', async function (expectedMessage: string) {
    const errorMessage = await this.loginPage.getErrorMessage();
    expect(errorMessage).toContain(expectedMessage);
});

Then('el usuario debería estar en la página de productos', async function () {
    this.productsPage = new ProductsPage(this.page);
    await this.page.waitForURL('**/inventory.html');
    expect(await this.productsPage.isOnProductsPage()).toBeTruthy();
});

Then('cada producto debería mostrar una imagen diferente', async function (this: CustomWorld) {
    this.productsPage = new ProductsPage(this.page);
    const srcs = await this.productsPage.getProductImageSrcs();
    const unique = new Set(srcs);
    expect(unique.size).toBe(srcs.length);
});

Then(
    'las imágenes de los productos deberían estar repetidas', async function (this: CustomWorld) {
        this.productsPage = new ProductsPage(this.page);
        const srcs = await this.productsPage.getProductImageSrcs();

        const unique = new Set(srcs);
        //Validación con solo una imagen repetida
        expect(unique.size).toBeLessThan(srcs.length);
        //Validación de todas las imagenes iguales, como la del perro de problem_user
        // expect(unique.size).toBe(1);
    }
);

Then(
    'el resultado para {string} debería ser {string}',
    async function (this: CustomWorld, tipo: string, mensaje: string) {
        this.productsPage = new ProductsPage(this.page);

        // 1) Caso exitoso (happy path)
        if (tipo === 'happy') {
            // Esperamos que esté en la página de productos
            await this.page.waitForURL('**/inventory.html');
            const title = await this.productsPage.pageTitle.textContent();
            expect(title).toBe(mensaje); // "Products"

            // Y además que las imágenes NO se repitan
            const srcs = await this.productsPage.getProductImageSrcs();
            const unique = new Set(srcs);
            expect(unique.size).toBe(srcs.length);
            return;
        }

        // 2) Caso bug conocido (problem_user)
        if (tipo === 'known_bug') {
            await this.page.waitForURL('**/inventory.html');

            const srcs = await this.productsPage.getProductImageSrcs();
            const unique = new Set(srcs);

            // Aquí ESPERAMOS que HAYA repetidas (el bug)
            expect(unique.size).toBeLessThan(srcs.length);
            return;
        }

        // 3) Caso unhappy (errores de login)
        // En este caso, el usuario se queda en la página de login y
        // debe aparecer un mensaje de error que contenga "mensaje"
        const errorMessage = await this.loginPage.getErrorMessage();
        expect(errorMessage).toContain(mensaje);
    }
);