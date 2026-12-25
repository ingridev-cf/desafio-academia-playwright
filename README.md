# Academia de Automação: Playwright + Cucumber

Testes automatizados da plataforma [Testa aí QA](https://projeto-front-automacao.vercel.app/).

## Como rodar

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Instale o navegador: `npx playwright install chromium`
4. Copie o `.env.example` para `.env` , substituindo o conteúdo de USUARIO_EMAIL e USUARIO_SENHA pelos dados de um usuário criado manualmente no site
5. Rode os testes: `npm test`
6. Veja o relatório: `npm run report`

Para ver o navegador abrindo: `npm run test:headed`
Para rodar só uma tag: `npm test -- --grep "@desafio"`

## Objetivo
Este repositório representa parte dos estudos realizados durante a Academia de QE.
Nele, trazemos a solução para um dos desafios passados referente à automatização de testes utilizando o framework Playwright.