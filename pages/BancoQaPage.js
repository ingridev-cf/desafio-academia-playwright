export class BancoQaPage {
    constructor(page) {
        this.page = page;
        this.campoDeposito = page.getByTestId('deposit-amount');
        this.botaoAdcSaldo = page.getByRole('button', { name: "Adicionar saldo"})
        this.depositoStatus = page.getByRole('status')
    }

    async inserirDeposito(deposito) {
        await this.campoDeposito.fill(deposito);
    }
}