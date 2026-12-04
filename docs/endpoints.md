# Endpoints

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| GET | `/health` | Público | Verifica a API |
| GET | `/api/parking-lots` | Público | Lista estacionamentos |
| GET | `/api/parking-lots/:id/availability` | Público | Consulta disponibilidade |
| POST | `/api/reservations` | Usuário | Cria reserva |
| GET | `/api/reservations` | Usuário | Lista reservas |
| GET | `/api/reservations/:id` | Dono/Admin | Consulta reserva |
| POST | `/api/reservations/:id/cancel` | Usuário | Cancela reserva |
| POST | `/api/reservations/:id/checkout` | Usuário | Inicia pagamento |
| POST | `/webhooks/mercadopago` | Mercado Pago | Recebe notificações |
| POST | `/api/telegram/link-code` | Usuário | Gera código de vínculo |
| GET | `/api/me` | Usuário | Consulta dados da conta |
| POST | `/api/iot/access-request` | Device | Solicita acesso |
| POST | `/api/iot/telemetry` | Device | Envia telemetria |
| POST | `/api/admin/parking-lots` | Admin | Cadastra estacionamento |
| GET | `/api/admin/dashboard` | Admin | Consulta indicadores |

## Autenticação

- **Usuário/Admin:** Firebase Auth via Bearer Token.
- **Dispositivo:** HMAC-SHA256 via headers de autenticação.
- **Webhook:** Assinatura HMAC do Mercado Pago.
