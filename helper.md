# Medusa Template Helper

## Bootstrap (obrigatorio)

```bash
cp .env.common.example .env.common
cp .env.local.example .env.local
cp .env.example .env
```

Depois, edita os arquivos .env gerados com os teus valores.

## Configurar a base de dados

Entrar na BD:
```sql
CREATE DATABASE bellypet_db;
```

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
DATABASE_URL=postgres://<DB_USERNAME>:<DB_PASSWORD>@postgres-prod:5432/bellypet_db?sslmode=disable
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
## Criar utilizador admin
```bash 
docker exec -it bellypet-medusa-1 sh -lc "cd /workspace/storefront/apps/backend && npx medusa user -e bellypet@admin.com -p v3ryStr0ngPassw0rd"
```

## Backup e restore da base de dados

```bash
# Backup de prod copiar file GZ para local
cd ~/LocalDocs/projects/docker/bellypet

docker compose stop medusa

# Carrega o dump da base de dados para o container do PostgreSQL
 gunzip -c ~/Downloads/bellypet_db-latest.sql.gz | "/Applications/pgAdmin 4.app/Contents/SharedSupport/psql" -h 127.0.0.1 -p 5432 -U admin -d bellypet_db
```

## Testar envio de email

```bash
docker compose exec medusa sh -c "cd apps/backend && npx medusa exec ./src/scripts/test-email.ts"
```

## Teste de conectividade

```bash
docker logs bellypet-medusa-1 --tail 20
docker ps --filter name=bellypet-medusa

docker logs traefik --since 5m 2>&1 | grep -i -E 'medusa|bellypet'
curl -sI https://bellypet.ostec.pt | head -n 3
curl -sI https://bellypet-admin.ostec.pt/app | head -n 3
curl -s https://bellypet-admin.ostec.pt/health
```


curl -i "https://bellypet.ostec.pt/api/revalidate?tags=products&secret=daca965cb4b5f6e7585c5abf23b48a873374a7a8603910faf128887f3bc6b13e"

docker exec -it <nome_do_contentor_storefront> rm -rf .next/cache
docker restart <nome_do_contentor_storefront>

curl -sI http://localhost:8001 | head -n 3
curl -sI http://localhost:9001/app | head -n 3
curl -s http://localhost:9001/health