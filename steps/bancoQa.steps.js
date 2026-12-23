import { When } from "../support/bdd";
import { HomePage } from "../pages/HomePage";
import { BancoQaPage } from "../pages/BancoQaPage";

When('acesso o módulo BancoQA', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.acessarBancoQa();
});

When('adiciono um valor para depósito {string}', async ({ page }, deposito) => {
  const bancoQaPage = new BancoQaPage(page);
  await bancoQaPage.inserirDeposito(deposito);
});

Then('confiro a mensagem {string}', async ({ page }, mensagem) => {
  // Step: Então confiro a mensagem "Saldo adicionado com sucesso."
  // From: features\bancoQa.feature:11:9
});