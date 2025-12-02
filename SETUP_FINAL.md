# 🚀 Guia de Configuração Final do Gogs

## ✅ Status Atual

Todos os serviços estão rodando corretamente:

- ✅ **PostgreSQL**: oak-postgres-db na porta **5434**
- ✅ **Gogs**: oak-gogs na porta **10880** (instalado com SQLite3)
- ✅ **Registry API**: oak-registry-api na porta **4000**
- ✅ **Registry Frontend**: oak-registry-frontend na porta **3002**

## 📝 Próximos Passos (2 minutos)

### 1. Criar Token de Acesso no Gogs

```bash
# Acesse o Gogs no navegador
open http://localhost:10880
```

**Credenciais:**
- Usuário: `admin`
- Senha: `admin123`

### 2. Gerar Token da API

1. Faça login no Gogs
2. Clique no avatar (canto superior direito) → **Settings**
3. No menu lateral, clique em **Applications**
4. Em **Generate New Token**:
   - Nome: `oak-registry-token`
   - Selecione todos os scopes (ou pelo menos `repo`, `admin:org`)
5. Clique em **Generate Token**
6. **COPIE O TOKEN** (você não poderá vê-lo novamente!)

### 3. Adicionar Token ao Projeto

```bash
# Edite o arquivo .env
nano .env

# Encontre a linha GOGS_TOKEN= e adicione seu token:
GOGS_TOKEN=seu_token_aqui_copiado_do_gogs

# Salve e feche (Ctrl+O, Enter, Ctrl+X)
```

### 4. Criar Organização "dryad-packages"

No Gogs, após fazer login:

1. Clique no **+** ao lado do avatar → **New Organization**
2. Preencha:
   - **Organization Name**: `dryad-packages`
   - **Full Name**: `Dryad Packages`
   - **Description**: `Official Dryad package repository`
3. Clique em **Create Organization**

### 5. Reiniciar API do Registry

```bash
# Reinicie para carregar o novo token
docker-compose restart registry-api

# Aguarde alguns segundos
sleep 5

# Verifique se está rodando
docker-compose logs --tail=20 registry-api
```

## 🧪 Testar Publicação

Agora você pode tentar publicar o Greenleaf:

```bash
# Navegue até o diretório do Greenleaf
cd greenleaf

# Publique o pacote
oak publish
```

## 🔧 Comandos Úteis

```bash
# Ver todos os containers
docker-compose ps

# Ver logs do Gogs
docker logs oak-gogs --tail=50

# Ver logs da API
docker logs oak-registry-api --tail=50

# Reiniciar todos os serviços
docker-compose restart

# Acessar bash no container do Gogs
docker exec -it oak-gogs bash
```

## 📊 Portas do Projeto

| Serviço | Porta Host | Porta Container | URL |
|---------|-----------|----------------|-----|
| PostgreSQL | 5434 | 5432 | `postgresql://oak_user:oak_secure_pass_2024@localhost:5434/oak_registry` |
| Gogs Web | 10880 | 3000 | http://localhost:10880 |
| Gogs SSH | 10022 | 22 | `git@localhost:10022` |
| Registry API | 4000 | 3000 | http://localhost:4000 |
| Registry Frontend | 3002 | 3000 | http://localhost:3002 |

## 🆘 Solução de Problemas

### Gogs não está acessível
```bash
docker logs oak-gogs --tail=50
docker restart oak-gogs
```

### API retorna erro 500
```bash
# Verifique se o token está configurado
docker exec oak-registry-api env | grep GOGS_TOKEN

# Reinicie a API
docker-compose restart registry-api
```

### PostgreSQL não conecta
```bash
# Teste a conexão
docker exec oak-postgres-db psql -U oak_user -d oak_registry -c "SELECT version();"
```

## 📚 Documentação

- **Gogs API**: http://localhost:10880/api/swagger
- **Gogs Docs**: https://gogs.io/docs
- **Oak CLI**: `oak --help`

---

**💡 Dica:** Mantenha seu token GOGS_TOKEN seguro e não o commite no git!
