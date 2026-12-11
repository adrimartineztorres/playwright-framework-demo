class InventoryPage {
  constructor(page) {
    this.page = page;
    this.titulo = page.locator('[data-test="title"]');
    this.productos = page.locator('[data-test="inventory-item"]');
    this.carrito = page.locator('[data-test="shopping-cart-link"]');
    this.contadorCarrito = page.locator('[data-test="shopping-cart-badge"]');
  }
  async anadir(nombre) {
    await this.productos.filter({ hasText: nombre }).getByRole('button', { name: 'Add to cart' }).click();
  }
}
module.exports = { InventoryPage };
