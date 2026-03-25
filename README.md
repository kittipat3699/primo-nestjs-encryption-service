# NestJS Encryption Service

A small NestJS HTTP service that matches the requested API contract.

## Features

- NestJS HTTP server
- Swagger UI at `/api-docs`
- Input validation with `class-validator`
- Unit tests with Jest
- README with startup instructions

## API

### `POST /get-encrypt-data`

Request body:

```json
{
  "payload": "string"
}
```

Response body:

```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "data1": "string",
    "data2": "string"
  }
}
```

### `POST /get-decrypt-data`

Request body:

```json
{
  "data1": "string",
  "data2": "string"
}
```

Response body:

```json
{
  "successful": true,
  "error_code": "",
  "data": {
    "payload": "string"
  }
}
```

## Encryption flow implemented

1. Validate request body
2. Generate random AES key and IV
3. Encrypt `payload` with AES-256-CBC -> `data2`
4. Encrypt AES key package with RSA private key -> `data1`
5. Decrypt using RSA public key and AES key package

## Prerequisites

- Node.js 20+
- npm 10+
- RSA public/private key pair generated externally, for example from cryptotools.net

## Environment

Copy `.env.example` to `.env` and paste your RSA keys.

```bash
cp .env.example .env
```

Example:

```env
PORT=3000
RSA_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----\n...\n-----END PUBLIC KEY-----"
RSA_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----"
```

## How to start service

```bash
npm install
npm run start:dev
```

Production build:

```bash
npm run build
npm run start:prod
```

Swagger (API documentation):

- **Production:** [https://primo-nestjs-encryption-service-production.up.railway.app/api-docs](https://primo-nestjs-encryption-service-production.up.railway.app/api-docs)
- **Local:** `http://localhost:3000/api-docs`

## Run tests

```bash
npm test
```

## Notes

- The requested flow uses RSA private-key encryption and public-key decryption for `data1`, which is unusual for confidentiality but was implemented exactly as described.
- `data1` stores the AES key package (`key` + `iv`) encrypted with the RSA private key.
- `data2` stores the AES-encrypted payload.
