const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { InventoryPage } = require('../../pages/InventoryPage');

test('añadir un producto actualiza el contador del carrito', async ({ page }) => {
  const login = new LoginPage(page);
  await login.abrir();
  await login.entrar('standard_user', 'secret_sauce');
  const inventario = new InventoryPage(page);
  await inventario.anadir('Sauce Labs Backpack');
  await expect(inventario.contadorCarrito).toHaveText('1');
});
