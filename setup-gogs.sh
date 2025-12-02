#!/bin/bash

set -e

echo "🔧 Configurando Gogs Git Server para Oak Package Manager..."
echo ""

# Aguardar Gogs estar pronto
echo "⏳ Aguardando Gogs iniciar (15 segundos)..."
sleep 15

# Verificar se Gogs está rodando
if ! docker ps | grep -q oak-gogs; then
    echo "❌ Container oak-gogs não está rodando!"
    echo "Execute: docker-compose up -d gogs"
    exit 1
fi

echo "📝 Criando configuração inicial do Gogs com SQLite..."

# Criar configuração dentro do container
docker exec oak-gogs bash -c 'mkdir -p /data/gogs/conf'

docker exec oak-gogs bash -c 'cat > /data/gogs/conf/app.ini << "APPINI"
APP_NAME = Oak Package Registry
RUN_USER = git
RUN_MODE = prod

[database]
DB_TYPE = sqlite3
PATH    = /data/gogs/data/gogs.db

[repository]
ROOT = /data/git/gogs-repositories

[server]
DOMAIN           = localhost
HTTP_PORT        = 3000
ROOT_URL         = http://localhost:10880/
DISABLE_SSH      = false
SSH_PORT         = 22
OFFLINE_MODE     = false
START_SSH_SERVER = false

[mailer]
ENABLED = false

[service]
REGISTER_EMAIL_CONFIRM = false
ENABLE_NOTIFY_MAIL     = false
DISABLE_REGISTRATION   = false
ENABLE_CAPTCHA         = false
REQUIRE_SIGNIN_VIEW    = false

[picture]
DISABLE_GRAVATAR        = true
ENABLE_FEDERATED_AVATAR = false

[session]
PROVIDER = file

[log]
MODE      = file
LEVEL     = Info
ROOT_PATH = /data/gogs/log

[security]
INSTALL_LOCK   = true
SECRET_KEY     = oak-gogs-secret-key-2024-change-in-production
LOGIN_REMEMBER_DAYS = 7
COOKIE_USERNAME = gogs_username
COOKIE_REMEMBER_NAME = gogs_remember
APPINI
'

docker exec oak-gogs chown -R git:git /data/gogs

echo "✅ Configuração criada"

# Reiniciar Gogs para aplicar configuração
echo "🔄 Reiniciando Gogs..."
docker-compose restart gogs
sleep 10

echo "👤 Criando usuário admin..."

# Criar usuário admin
docker exec oak-gogs su git -c '/app/gogs/gogs admin create-user \
  --name admin \
  --password admin123 \
  --email admin@oak.local \
  --admin' 2>&1 || echo "⚠️  Usuário admin pode já existir"

sleep 3

echo "🔑 Gerando token de acesso..."

# Criar token via API
TOKEN=$(curl -s -X POST http://localhost:10880/api/v1/users/admin/tokens \
  -u "admin:admin123" \
  -H "Content-Type: application/json" \
  -d '{"name":"oak-registry-token","scopes":["all"]}' 2>/dev/null | grep -o '"sha1":"[^"]*"' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "⚠️  Erro ao criar novo token. Tentando listar tokens existentes..."
  TOKEN=$(curl -s http://localhost:10880/api/v1/users/admin/tokens \
    -u "admin:admin123" 2>/dev/null | grep -o '"sha1":"[^"]*"' | head -1 | cut -d'"' -f4)
fi

if [ -n "$TOKEN" ]; then
  echo "✅ Token obtido: $TOKEN"
  
  # Salvar token no .env
  if [ -f .env ]; then
    sed -i '/^GOGS_TOKEN=/d' .env
  fi
  echo "GOGS_TOKEN=$TOKEN" >> .env
  
  echo ""
  echo "🏢 Criando organização dryad-packages..."
  
  # Criar organização
  curl -s -X POST http://localhost:10880/api/v1/admin/users/admin/orgs \
    -H "Authorization: token $TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "username": "dryad-packages",
      "full_name": "Dryad Packages",
      "description": "Official Dryad package repository"
    }' > /dev/null 2>&1 && echo "✅ Organização criada" || echo "⚠️  Organização já existe"
  
  echo ""
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo "✅ Gogs configurado com sucesso!"
  echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
  echo ""
  echo "📋 Informações de acesso:"
  echo "   🌐 URL: http://localhost:10880"
  echo "   👤 Usuário: admin"
  echo "   🔑 Senha: admin123"
  echo "   🔐 Token: $TOKEN"
  echo ""
  echo "📝 Próximos passos:"
  echo "   1. Reinicie a API do registry:"
  echo "      docker-compose restart registry-api"
  echo ""
  echo "   2. Teste a publicação do Greenleaf:"
  echo "      cd greenleaf && oak publish"
  echo ""
else
  echo "❌ Não foi possível obter o token"
  echo ""
  echo "Configure manualmente:"
  echo "1. Acesse http://localhost:10880"
  echo "2. Faça login com admin/admin123"
  echo "3. Vá em Settings > Applications > Generate New Token"
  echo "4. Adicione o token ao arquivo .env: GOGS_TOKEN=seu_token"
fi
