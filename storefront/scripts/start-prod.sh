#!/bin/bash
# Arranque de produção.
# - O backend de produção corre a partir de apps/backend/.medusa/server (inclui o admin buildado).
# - O "next build" faz fetch ao backend (páginas estáticas e sitemap), por isso o backend
#   fica a correr durante o build do storefront e continua a correr depois.
set -euo pipefail

cd /workspace/storefront

BACKEND_DIR="/workspace/storefront/apps/backend/.medusa/server"
STATIC_VOLUME="/workspace/storefront/apps/backend/static"

BACKEND_PID=""
STORE_PID=""
cleanup() {
  trap - EXIT
  [ -n "$BACKEND_PID" ] && kill "$BACKEND_PID" 2>/dev/null || true
  [ -n "$STORE_PID" ] && kill "$STORE_PID" 2>/dev/null || true
}
trap cleanup EXIT
trap 'exit 143' TERM INT

echo "[start-prod] Migrações..."
(cd apps/backend && npx medusa db:migrate && npx medusa db:migrate:scripts)

echo "[start-prod] Publishable key..."
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY="$(node scripts/get-publishable-key.cjs)"
export NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY

echo "[start-prod] Build do backend..."
npm run build --workspace @dtc/backend

echo "[start-prod] Dependências do backend buildado..."
# --legacy-peer-deps: o .medusa/server não herda o .npmrc (auto-install-peers) do monorepo e o
# peerOptional @medusajs/ui@4.2.14 do draft-order conflita com a 4.2.9 fixada no backend.
(cd "$BACKEND_DIR" && npm install --omit=dev --legacy-peer-deps --no-audit --no-fund)

# O file-local grava uploads em ./static relativo ao cwd; apontar para o volume persistente.
rm -rf "$BACKEND_DIR/static"
ln -sfn "$STATIC_VOLUME" "$BACKEND_DIR/static"

echo "[start-prod] A arrancar o backend..."
(cd "$BACKEND_DIR" && exec ./node_modules/.bin/medusa start) &
BACKEND_PID=$!

ATTEMPTS=0
until node -e "fetch('http://127.0.0.1:9000/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"; do
  if ! kill -0 "$BACKEND_PID" 2>/dev/null; then
    echo "[start-prod] O backend terminou durante o arranque."
    exit 1
  fi
  ATTEMPTS=$((ATTEMPTS + 1))
  if [ "$ATTEMPTS" -ge 90 ]; then
    echo "[start-prod] Timeout à espera do backend."
    exit 1
  fi
  sleep 2
done

echo "[start-prod] Build do storefront..."
npm run build --workspace @dtc/storefront

echo "[start-prod] A arrancar o storefront..."
NEXT_BIN="$(cd apps/storefront && node -p "require.resolve('next/dist/bin/next')")"
(cd apps/storefront && exec node "$NEXT_BIN" start -p 8000) &
STORE_PID=$!

# Se qualquer um dos processos terminar, o container termina (e o Docker reinicia-o).
wait -n
echo "[start-prod] Um dos processos terminou."
exit 1
