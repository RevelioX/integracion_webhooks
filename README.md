# Webhooks Lab

Este laboratorio incluye un Receiver y un Sender que trabajan juntos para simular eventos webhooks firmados.

## Servicios

- **Receiver**: API HTTP que expone `POST /webhooks/:provider`, valida la firma HMAC-SHA256 y previene replay attacks.
- **Sender**: CLI que firma eventos demo y los reenvía al Receiver.

## Scripts principales

```bash
npm run dev -w webhooks/receiver
npm run test -w webhooks/receiver
npm run dev -w webhooks/sender
```
