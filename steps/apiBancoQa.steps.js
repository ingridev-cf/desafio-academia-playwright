import { Given, When } from "../support/bdd";
import { UsuariosApi } from "../api/UsuariosApi";
import { ContaApi } from "../api/ContaApi";

Given('que faço login pela API com usuário do .env guardando o token', async ({ request, ctx }) => {
  const usuariosApi = new UsuariosApi(request);
  ctx.resposta = await usuariosApi.login(process.env.USUARIO_EMAIL, process.env.USUARIO_SENHA);
  ctx.corpo = await ctx.resposta.json();
  ctx.token = ctx.corpo.accessToken;
    
});

When('deposito {int}', async ({ request, ctx }, valor) => {
  const contaAPi = new ContaApi(request);
  ctx.resposta = await contaAPi.depositar(ctx.token, valor);
  ctx.corpo = await ctx.resposta.json();
});