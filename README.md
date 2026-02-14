# Eterna Prometida Web

Next.js + TinaCMS website.

## Requirements

- Node.js 18+
- Docker (local MongoDB)

## Quick start

1. Copy envs: `cp .env.example .env` and fill in values.
2. Install deps: `npm ci`
3. Run dev: `npm run dev` (starts MongoDB via `docker-compose.dev.yml`).
4. Stop local DB: `docker-compose -f docker-compose.dev.yml down`

## Environment notes

- `TINA_PUBLIC_IS_LOCAL=true` uses the local Tina database.
- Set it to `false` and provide GitHub, MongoDB, Cloudinary, and `NEXTAUTH_SECRET` for the remote Tina setup.

## Docker deployment

A production `Dockerfile` is included.

```bash
docker build -t eterna-prometida-web .
docker run --env-file .env -p 3000:3000 eterna-prometida-web
```
