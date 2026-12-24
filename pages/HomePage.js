export class HomePage {
  constructor(page) {
    this.page = page;
    this.titulo = page.getByRole('heading', { name: 'Bem-vindo ao Testa aí QA' });
    this.saudacao = page.getByTestId('header-user-name');
    this.botaoBancoQa = page.locator('.module-card')
      .filter({ has: page.getByRole('heading', { name: 'Banco QA' }) })
      .getByRole('button', { name: 'Acessar' })
  }

  async acessarBancoQa() {
    await this.botaoBancoQa.click();
  }

}
