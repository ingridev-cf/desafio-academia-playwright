#language: pt

@desafio
Funcionalidade: Desafio Banco QA

    Cenário: Realizar depósito pela tela
        Dado que acesso a plataforma
        E faço login com o meu usuário do arquivo .env
        Quando acesso o módulo BancoQA
        E adiciono um valor para depósito "100"
        Então confiro a mensagem "Saldo adicionado com sucesso."

    Cenário: Realizar depósito via API
        Dado que faço login pela API com usuário do .env guardando o token
        Quando deposito 100
        Então a API responde com o status 201
        E a resposta traz a mensagem "Saldo adicionado com sucesso."

