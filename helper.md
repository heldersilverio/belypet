# Medusa Template Helper

## Bootstrap (obrigatorio)

```bash
cp .env.common.example .env.common
cp .env.local.example .env.local
cp .env.example .env
```

Depois, edita os arquivos .env gerados com os teus valores.

## Configurar a base de dados

Este template assume que a base de dados PostgreSQL corre num Docker network externo chamado `database_network` e que o container do Medusa se liga a esse network.

1. Cria a network e o volume se ainda não existirem:

```bash
docker network create database_network

docker volume create postgres_data
```

2. Inicia o PostgreSQL com o hostname `postgres-prod`:

```bash
cd ../postgres
docker compose -f docker-compose-prd.yml up -d
```

3. Configura o ficheiro `.env.common` com a connection string correta:

```env
DATABASE_URL=postgres://<DB_USERNAME>:<DB_PASSWORD>@postgres-prod:5432/medusa_db?sslmode=disable
REDIS_URL=redis://redis:6379
```

4. Confirma que o Medusa também está ligado ao mesmo network em `docker-compose.yml`:

```yaml
networks:
  - default
  - database_network
```

> Importante: dentro do container, o hostname da base de dados deve ser `postgres-prod` e não `localhost`.

## Subir stack local (dev)

```bash
docker compose up --build
```

## URLs locais

- Storefront: http://localhost:8001
- Backend/Admin: http://localhost:9001
- Admin login: http://localhost:9001/app

## Build local com compose de producao

```bash
docker compose -f docker-compose.build-prod.yml build medusa
docker compose -f docker-compose.build-prod.yml up -d
```

## Deploy com compose de producao

```bash
docker compose --env-file .env -f docker-compose.deploy.yml up -d
```

## Comandos uteis

```bash
docker compose ps
docker compose logs -f medusa
docker compose down
```
