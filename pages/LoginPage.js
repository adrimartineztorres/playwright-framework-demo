class LoginPage {
  constructor(page) {
    this.page = page;
    this.usuario = page.getByPlaceholder('Username');
    this.clave = page.getByPlaceholder('Password');
    this.boton = page.getByRole('button', { name: 'Login' });
    this.error = page.locator('[data-test="error"]');
  }
  async abrir() { await this.page.goto('/'); }
  async entrar(usuario, clave) {
    await this.usuario.fill(usuario);
    await this.clave.fill(clave);
    await this.boton.click();
  }
}
module.exports = { LoginPage };
