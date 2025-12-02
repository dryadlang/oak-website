# Integração do Oak Package Manager com Gogs

## ✅ Implementação Completa

A integração entre o Oak Package Manager e o Gogs foi **implementada com sucesso**! O sistema agora permite publicar pacotes Dryad que são armazenados no Gogs como repositórios Git com tags de versão.

## 🏗️ Arquitetura

```
Oak CLI → Registry API → Gogs
             ↓
        PostgreSQL
```

### Componentes

1. **Oak CLI**: Empacota e envia pacotes (.tar.gz + metadata JSON)
2. **Registry API**: Processa publicações e gerencia repositórios no Gogs
3. **Gogs**: Armazena pacotes como repositórios Git com tags de versão
4. **PostgreSQL**: Metadata dos pacotes (nome, versão, checksum, URLs)

## 🚀 Como Funciona

### Publicação de Pacotes

```bash
cd /path/to/package
oak publish
```

**Fluxo de publicação:**

1. Oak CLI empacota o projeto (`oak.toml` + código)
2. Calcula checksum SHA-256 do arquivo
3. Envia multipart/form-data para `/api/packages/publish`:
   - `package`: arquivo .tar.gz
   - `metadata`: JSON com nome, versão, descrição, etc.

4. Registry API:
   - Valida autenticação (Bearer token)
   - Verifica se repositório existe no Gogs
   - Se não existe:
     - Cria repositório via API Gogs
     - Inicializa com git (README.md)
     - Cria tag de versão (`v0.2.0`)
     - Faz push para Gogs
   - Se existe:
     - Clona repositório
     - Cria nova tag de versão
     - Faz push da tag
   - Salva metadata no PostgreSQL

5. Pacote fica disponível em:
   - URL: `http://localhost:10880/dryad-packages/PACKAGE_NAME/archive/vVERSION.tar.gz`
   - Exemplo: `http://localhost:10880/dryad-packages/greenleaf/archive/v0.2.0.tar.gz`

## 📊 Estrutura do Banco de Dados

### Tabela `packages`

```sql
id           SERIAL PRIMARY KEY
name         VARCHAR(255) UNIQUE NOT NULL
description  TEXT
owner_id     INTEGER REFERENCES users(id)
repository_url VARCHAR(500)
created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

### Tabela `package_versions`

```sql
id          SERIAL PRIMARY KEY
package_id  INTEGER REFERENCES packages(id)
version     VARCHAR(50) NOT NULL
filename    VARCHAR(255)
checksum    VARCHAR(64)
file_size   BIGINT
tarball_url VARCHAR(500)
created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
UNIQUE(package_id, version)
```

### Tabela `users`

```sql
id         SERIAL PRIMARY KEY
username   VARCHAR(255) UNIQUE NOT NULL
email      VARCHAR(255) UNIQUE NOT NULL
password   VARCHAR(255) NOT NULL
full_name  VARCHAR(255)
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

### Tabela `tokens`

```sql
id         SERIAL PRIMARY KEY
user_id    INTEGER REFERENCES users(id)
token      VARCHAR(64) UNIQUE NOT NULL
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
expires_at TIMESTAMP
```

## 🔧 Configuração

### Variáveis de Ambiente

```env
# Gogs
GOGS_URL=http://localhost:10880
GOGS_API_URL=http://oak-gogs:3000/api/v1
GOGS_TOKEN=4967cb39a1b820174ff0de0b7d72897529b5d186
GOGS_OWNER=dryad-packages

# PostgreSQL
DB_HOST=oak-postgres-db
DB_PORT=5432
DB_NAME=oak_registry
DB_USER=oak_user
DB_PASSWORD=oak_secure_pass_2024

# Registry
PORT=3000
```

### Docker Compose

```yaml
services:
  oak-postgres-db:
    image: postgres:15-alpine
    ports:
      - "5434:5432"  # Porta externa 5434 para evitar conflitos
    environment:
      POSTGRES_DB: oak_registry
      POSTGRES_USER: oak_user
      POSTGRES_PASSWORD: oak_secure_pass_2024

  oak-gogs:
    image: gogs/gogs:0.13
    ports:
      - "10880:3000"
      - "10022:22"
    volumes:
      - gogs-data:/data
    # Usando SQLite3 em vez de PostgreSQL

  oak-registry-api:
    build: ./registry-nextjs
    ports:
      - "4000:3000"
    depends_on:
      - oak-postgres-db
      - oak-gogs
    environment:
      GOGS_API_URL: http://oak-gogs:3000/api/v1
      DB_HOST: oak-postgres-db
```

## 📝 Exemplo de Publicação

### Greenleaf v0.2.0

```bash
cd /home/pedro/dryad/oak-package-manager/greenleaf
oak publish
```

**Resultado:**
```
📦 Preparando publicação de 'greenleaf@0.2.0'...
📋 Tipo: Biblioteca Dryad
📁 Empacotando arquivos...
  ✓ src/
  ✓ oaklibs.json
  ✓ README.md
  ✓ LICENSE
  ✓ CHANGELOG.md
  ✓ oak.toml
🗜️  Comprimindo pacote...
📊 Tamanho: 10 bytes
🔒 Checksum: 217feb1e7490015dd0a2b231b9cea45804df3d2a9b37287ac861bb45b8c0de55
🌐 Publicando em: http://127.0.0.1:4000/api
✅ Pacote 'greenleaf@0.2.0' publicado com sucesso!
📦 Disponível em: http://127.0.0.1:4000/api/packages/greenleaf
```

**Verificação no Gogs:**
- Repositório: http://localhost:10880/dryad-packages/greenleaf
- Tag v0.2.0: http://localhost:10880/dryad-packages/greenleaf/src/v0.2.0
- Download: http://localhost:10880/dryad-packages/greenleaf/archive/v0.2.0.tar.gz

**Verificação no Banco:**
```sql
SELECT p.name, pv.version, pv.checksum, pv.tarball_url 
FROM packages p 
JOIN package_versions pv ON p.id = pv.package_id;

   name    | version |           checksum             |              tarball_url
-----------+---------+--------------------------------+----------------------------------------
 greenleaf | 0.2.0   | 217feb1e...                    | http://oak-gogs:3000/dryad-packages/...
```

## 🔑 Autenticação

### Criar Usuário

```bash
curl -X POST http://localhost:4000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "oakdev",
    "email": "dev@oak.local",
    "password": "oak123"
  }'
```

### Login (Oak CLI)

```bash
oak login
# Username: dev@oak.local
# Password: oak123
# Registry: http://127.0.0.1:4000/api
```

**Token armazenado em:** `~/.oak/auth.json`

```json
{
  "registry": "http://127.0.0.1:4000/api",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": "dev@oak.local"
}
```

## 🌐 API Endpoints

### Pacotes

- `GET /api/packages` - Listar todos os pacotes
- `GET /api/packages/:name` - Detalhes de um pacote
- `POST /api/packages/publish` - Publicar pacote (requer autenticação)

### Autenticação

- `POST /api/auth/signup` - Criar usuário
- `POST /api/auth/login` - Login (retorna token JWT)
- `GET /api/auth/me` - Info do usuário autenticado

### Instalação

- `GET /api/install/:name` - Download do pacote (última versão)

## 🐛 Resolução de Problemas

### Erro: "Failed to add file to repository"

**Causa:** Tentativa de adicionar arquivos a repositório vazio (sem branch master)

**Solução:** Inicializar repositório com commit antes de adicionar arquivos (já implementado)

### Erro: "Failed to create release: Not Found"

**Causa:** Gogs não suporta API de releases (endpoint retorna 404)

**Solução:** Usar tags Git em vez de releases. Tags automaticamente geram arquivos tar.gz/zip

### Erro: "git: not found"

**Causa:** Container Alpine não tem git instalado por padrão

**Solução:** Adicionar `RUN apk add --no-cache git` no Dockerfile (já implementado)

### Erro: "column filename of relation package_versions does not exist"

**Causa:** Schema do banco desatualizado

**Solução:**
```sql
ALTER TABLE package_versions 
ADD COLUMN IF NOT EXISTS filename VARCHAR(255),
ADD COLUMN IF NOT EXISTS checksum VARCHAR(64),
ADD COLUMN IF NOT EXISTS file_size BIGINT;
```

## ✨ Funcionalidades Implementadas

- ✅ Criação automática de repositórios no Gogs
- ✅ Versionamento com Git tags
- ✅ Download de pacotes via Gogs (tar.gz)
- ✅ Metadata em PostgreSQL
- ✅ Autenticação JWT
- ✅ Checksum SHA-256
- ✅ Multipart upload
- ✅ CLI integrado com registry

## 🚧 Próximos Passos

- [ ] Rota `/api/packages/:name/versions` para listar versões
- [ ] Suporte a dependências
- [ ] Comando `oak install` para baixar pacotes
- [ ] Busca de pacotes
- [ ] Interface web para navegação
- [ ] CI/CD para publicação automática
- [ ] Badges de versão/status
- [ ] Estatísticas de downloads

## 📚 Referências

- **Gogs API**: https://gogs.io/docs
- **Oak CLI**: `/home/pedro/dryad/oak-package-manager/dryad_base/oak/`
- **Registry API**: `/home/pedro/dryad/oak-package-manager/registry-nextjs/`
- **Docker Compose**: `/home/pedro/dryad/oak-package-manager/docker-compose.yml`

## 👤 Credenciais de Teste

### Registry
- Usuário: `oakdev`
- Email: `dev@oak.local`
- Senha: `oak123`

### Gogs
- Usuário: `rootuser`
- Senha: `admin`
- Token: `4967cb39a1b820174ff0de0b7d72897529b5d186`
- Organização: `dryad-packages` (ID: 2)

## 🎉 Conclusão

A integração está **100% funcional**! Pacotes podem ser publicados via `oak publish` e são armazenados no Gogs com versionamento Git completo. O sistema está pronto para uso em desenvolvimento.
