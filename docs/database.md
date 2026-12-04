# Modelo do Firestore

| Coleção |
|---|
| `parking_lots` |
| `spaces` |
| `reservations` |
| `payments` |
| `access_events` |
| `tickets` |
| `devices` |
| `notifications` |
| `users` |
| `telegram_link_codes` |

## Estados da reserva

`PENDING_PAYMENT` -> `CONFIRMED` -> `CHECKED_IN` -> `COMPLETED`

Saídas laterais: `EXPIRED`, `CANCELLED`

## Índices obrigatórios

> Firestore Console → Índices → Criar índice composto.

| Coleção | Campos | Motivo |
|---|---|---|
| `reservations` | user_id ASC, created_at DESC | Listagem do usuário |
| `reservations` | status ASC, arrival_expected ASC | Job de expiração (no-show) |
| `reservations` | status ASC, expires_at ASC | Job de expiração (pending) |
| `devices` | last_seen ASC, offline_alerted ASC | Job de watch |

## Regras de Segurança

> Todo acesso é via API e o cliente fica bloqueado

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```
