# SmartPark API

![Express](https://img.shields.io/badge/Express-18181B?style=flat-square&logo=express&logoColor=FFFFFF)
![Firebase](https://img.shields.io/badge/Firebase_Admin-18181B?style=flat-square&logo=firebase&logoColor=DD2C00)
![Mercado Pago](https://img.shields.io/badge/Mercado_Pago-18181B?style=flat-square&logo=mercadopago&logoColor=00B1EA)
![Telegram](https://img.shields.io/badge/Telegram-18181B?style=flat-square&logo=telegram&logoColor=26A5E4)
![Zod](https://img.shields.io/badge/Zod-18181B?style=flat-square&logo=zod&logoColor=3E67B1)

> API REST para estacionamento inteligente.  
> **Projeto acadêmico** desenvolvido em equipe no SENAI. Não é um produto comercial.

## Visão geral

Motoristas encontram estacionamentos, consultam disponibilidade e tarifa, reservam uma vaga com horário de chegada e saída, pagam online via Mercado Pago e entram por uma cancela simulada (ESP32 no Wokwi). Confirmações, alertas e tickets chegam pelo Telegram.

## Deploy

A API está publicada em https://smartpark-api-x974.onrender.com

## Projetos relacionados

- **[SmartPark - Web](https://github.com/kauanpinto/smartpark-web)** - Interface do SmartPark.
- **[SmartPark - IoT](https://github.com/kauanpinto/smartpark-iot)** - Firmware do SmartPark.

## Funcionalidades

- Reserva antecipada com preço calculado no servidor.
- Pagamento via Mercado Pago.
- Controle de acesso por dispositivo IoT autenticado.
- Notificações e tickets pelo Telegram.
- Painel admin com ocupação, reservas, dispositivos e alertas.

## Tecnologias

- **Node.js** (22.x) - Runtime
- **Express** (5.3.0) - Framework
- **Firebase Admin** (14.5.1) - Autenticação e banco
- **Mercado Pago** (3.6.2) - Pagamento (Checkout Pro)
- **Telegram Bot API** - Notificação
- **Zod** (4.6.7) - Validação
- **Axios** (1.21.1) - Requisições
- **Cors** (2.8.6) - Origins
- **Helmet** (8.3.0) - Segurança
- **Express Rate Limit** (8.7.4) - Limitação
- **Prettier** (3.10.1) - Formatação

## Estrutura

```text
src/
|- config/          # Configurações de ferramentas usadas no app
|- constants/       # Constantes
|- controllers/     # Requisições e respostas HTTP
|- jobs/            # Serviços em segundo plano
|- middlewares/     # Autenticação
|- repositories/    # Acesso ao banco
|- routes/          # Rotas
|- schemas/         # Validacões
|- services/        # Regras de negócio
|- utils/           # Funções auxiliares
|- app.js           # Configuração do app
|- server.js        # Execução do app

scripts/            # Scripts para popular o banco e setar admin
```

## Como executar

> **Pré-requisitos:** Node.js 22+, projeto no Firebase, conta de desenvolvedor no Mercado Pago, bot do Telegram (@BotFather).

1. Clone o repositório e instale as dependências:

```bash
git clone https://github.com/kauanpinto/smartpark-api.git
cd smartpark-api
npm install
```

2. Gere a chave em Firebase Console → Configurações do projeto → Contas de serviço e salve em `secrets/service-account.json`.

3. Preencha as variáveisde ambiente:

```bash
cp .env.example .env
```

4. Popule o banco e suba a aplicação:

```bash
npm run seed
npm run dev
```

A API estará disponível em http://localhost:3000 em modo desenvolvimento.

## Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `NODE_ENV` | Modo da aplicação |
| `PORT` | Porta do servidor |
| `APP_BASE_URL` | URL pública da API |
| `WEB_ORIGIN` | URL do frontend |
| `FIREBASE_PROJECT_ID` | ID do projeto Firebase |
| `FIREBASE_API_KEY` | API Key pública (SDK Web) |
| `GOOGLE_APPLICATION_CREDENTIALS` | Caminho da conta de serviço |
| `MERCADOPAGO_ACCESS_TOKEN` | Token de acesso |
| `MERCADOPAGO_WEBHOOK_SECRET` | Segredo do webhook |
| `TELEGRAM_BOT_TOKEN` | Token do bot |
| `TELEGRAM_BOT_USERNAME` | Username do bot (sem @) |
| `TELEGRAM_DEFAULT_CHAT_ID` | Chat ID do admin |
| `DEVICE_SHARED_SECRET` | Segredo HMAC do ESP32 (≥16 chars) |

## Documentação

- [Endpoints](./docs/endpoints.md).
- [Banco de Dados](./docs/database.md).

## Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia em desenvolvimento |
| `npm run format` | Formata o código |
| `npm run format:check` | Verifica a formatação |
| `npm run seed` | Cria dados iniciais |
| `npm run set-admin` | Promove um usuário a admin (via UID) |
| `npm start` | Inicia o servidor |

## Autores

- [Everson Miranda](https://github.com/eversonMI)
- [Kauan Fernando](https://github.com/kauanpinto)
- [Simon Henrique](https://github.com/SimHen90)
