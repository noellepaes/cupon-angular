# Cupon Angular

Interface Angular simples para consumir a API de cupons (`POST /coupon` e `DELETE /coupon/{id}`), com uma página de links úteis (Swagger, OpenAPI e H2 Console).

Este front-end integra com o backend Java que segue conceitos de **DDD (Domain-Driven Design)** e uso de **Value Objects** no domínio de cupom.

## Requisitos

- Node.js 20+ (recomendado)
- npm

## Rodando o projeto

Na pasta `cupon-angular`:

```bash
npm install
npm start
```

App local: `http://localhost:4200`

## Integração com backend

Durante o desenvolvimento, o Angular usa proxy (`proxy.conf.json`) para encaminhar rotas para a API em `http://localhost:8080`, evitando problemas de CORS.

Suba o backend antes de usar os formulários de criação/exclusão.

## Funcionalidades

- Criar cupom com validações básicas de formulário
- Excluir cupom por UUID (soft delete no backend)
- Página de links do projeto:
  - `/swagger-ui.html`
  - `/v3/api-docs`
  - `/h2-console`

## Imagens da interface

Adicione aqui suas capturas de tela:

```md
![Tela inicial](docs/images/home.png)
![Tela de cupons](docs/images/cupons.png)
![Tela de links](docs/images/links.png)
```

> Dica: crie a pasta `docs/images` neste projeto e coloque os arquivos lá.

## Build e testes

```bash
npm run build
npm test
```
