import { expect } from "@playwright/test";
import { When, Then } from "../support/bdd";
import { HomePage } from "../pages/HomePage";
import { BancoQaPage } from "../pages/BancoQaPage";

When('acesso o módulo BancoQA', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.acessarBancoQa();
});

When('adiciono um valor para depósito {string}', async ({ page }, deposito) => {
  const bancoQaPage = new BancoQaPage(page);
  await bancoQaPage.realizarDeposito(deposito);
});

Then('confiro a mensagem {string}', async ({ page }, mensagem) => {
  const bancoQaPage = new BancoQaPage(page);
  await expect(bancoQaPage.depositoStatus).toHaveText(mensagem);
});