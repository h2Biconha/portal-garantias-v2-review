# Portal de Garantias

Aplicação web para organizar solicitações de garantia, análise técnica e acompanhamento de etapas em um único fluxo.

## Funcionalidades

- Abertura e acompanhamento de solicitações
- Triagem e análise técnica
- Registro de documentos e anexos
- Atualização de status e histórico
- Painéis de consulta para diferentes perfis de uso

## Tecnologias

- JavaScript
- Node.js
- Express
- HTML e CSS

## Executar localmente

Requisitos: Node.js 20 ou superior e npm.

Instale as dependências na raiz e no servidor e inicie a aplicação:

```sh
npm install
npm --prefix server install
npm start
```

O servidor inicia na porta 3001. Consulte `.env.example` para as configurações opcionais de desenvolvimento.

## Testes

```sh
npm run validate:syntax
npm run test:all
```

Este repositório apresenta uma aplicação de demonstração. Não inclua dados pessoais, credenciais ou informações de clientes em ambientes públicos.
