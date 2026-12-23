#language: pt

@desafio
Funcionalidade: Desafio Banco QA

    Cenário: Realizar depósito pela tela
        Dado que acesso a plataforma
        E faço login com o meu usuário do arquivo .env
        Quando acesso o módulo BancoQA
        E adiciono um valor para depósito "100"
        Então confiro a mensagem "Saldo adicionado com sucesso."
