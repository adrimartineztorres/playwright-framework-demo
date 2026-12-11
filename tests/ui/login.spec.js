const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');

test.describe('Login', () => {
  test('usuario válido accede al inventario', async ({ page }) => {
    const login = new LoginPage(page);
    await login.abrir();
    await login.entrar('standard_user', 'secret_sauce');
    await expect(new InventoryPage(page).titulo).toHaveText('Products');
  });

  test('contraseña incorrecta muestra error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.abrir();
    await login.entrar('standard_user', 'mala');
    await expect(login.error).toContainText('do not match');
  });

  test('usuario bloqueado no puede entrar', async ({ page }) => {
    const login = new LoginPage(page);
    await login.abrir();
    await login.entrar('locked_out_user', 'secret_sauce');
    await expect(login.error).toContainText('locked out');
  });
});
