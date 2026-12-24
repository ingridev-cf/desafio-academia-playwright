export class BancoQaPage {
    constructor(page) {
        this.page = page;
        this.campoDeposito = page.getByLabel('Valor do depósito');
        this.botaoAdcSaldo = page.getByRole('button', { name: "Adicionar saldo"})
        this.depositoStatus = page.getByRole('status')
    }

    async realizarDeposito(deposito) {
        await this.campoDeposito.fill(deposito);
        await this.botaoAdcSaldo.click();
    }
}