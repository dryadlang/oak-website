# Makefile para Greenleaf
# Facilita tarefas comuns de desenvolvimento

.PHONY: help install test examples clean build publish

# Variáveis
DRYAD = dryad
OAK = oak
SRC_DIR = src
EXAMPLES_DIR = examples
BUILD_DIR = build

# Ajuda padrão
help:
	@echo "Greenleaf - Comandos Disponíveis"
	@echo "================================="
	@echo ""
	@echo "  make install     - Instalar biblioteca localmente"
	@echo "  make test        - Executar testes básicos"
	@echo "  make examples    - Executar todos os exemplos"
	@echo "  make example-basic      - Exemplo básico"
	@echo "  make example-advanced   - Exemplo avançado"
	@echo "  make clean       - Limpar arquivos temporários"
	@echo "  make build       - Preparar para distribuição"
	@echo "  make publish     - Publicar no registry Oak"
	@echo "  make lint        - Verificar estilo de código"
	@echo "  make docs        - Gerar documentação"
	@echo ""

# Instalar dependências
install:
	@echo "📦 Instalando Greenleaf..."
	@$(OAK) install
	@echo "✅ Instalação concluída!"

# Executar testes básicos
test:
	@echo "🧪 Executando testes..."
	@$(DRYAD) example.dryad
	@echo "✅ Testes básicos concluídos!"

# Executar exemplo básico
example-basic:
	@echo "🌿 Executando exemplo básico..."
	@$(DRYAD) example.dryad

# Executar exemplo avançado
example-advanced:
	@echo "🚀 Executando exemplo avançado..."
	@$(DRYAD) example_advanced.dryad

# Executar todos exemplos
examples:
	@echo "📚 Executando todos os exemplos..."
	@echo ""
	@echo "=== Exemplo Básico ==="
	@$(DRYAD) example.dryad
	@echo ""
	@echo "=== Exemplo Avançado ==="
	@$(DRYAD) example_advanced.dryad
	@echo ""
	@echo "=== Exemplos de Arrays ==="
	@$(DRYAD) $(EXAMPLES_DIR)/basic/funcoes.dryad
	@echo ""
	@echo "✅ Todos os exemplos executados!"

# Limpar arquivos temporários
clean:
	@echo "🧹 Limpando arquivos temporários..."
	@rm -rf $(BUILD_DIR)
	@rm -rf oak.lock
	@rm -rf *.log
	@rm -rf .oak
	@find . -name "*.tmp" -delete
	@find . -name "*.cache" -delete
	@echo "✅ Limpeza concluída!"

# Preparar para distribuição
build: clean
	@echo "🔨 Preparando build para distribuição..."
	@mkdir -p $(BUILD_DIR)
	@cp -r $(SRC_DIR) $(BUILD_DIR)/
	@cp oak.toml $(BUILD_DIR)/
	@cp package.json $(BUILD_DIR)/
	@cp README.md $(BUILD_DIR)/
	@cp LICENSE $(BUILD_DIR)/
	@cp CHANGELOG.md $(BUILD_DIR)/
	@echo "✅ Build preparado em $(BUILD_DIR)/"

# Publicar no registry
publish: build
	@echo "📤 Publicando no Oak Registry..."
	@$(OAK) publish
	@echo "✅ Publicação concluída!"

# Verificar estilo (placeholder)
lint:
	@echo "🔍 Verificando estilo de código..."
	@echo "ℹ️  Verificação de estilo não implementada ainda"
	@echo "💡 Sugestão: Adicione um linter para Dryad no futuro"

# Gerar documentação (placeholder)
docs:
	@echo "📖 Gerando documentação..."
	@echo "ℹ️  Geração automática de docs não implementada ainda"
	@echo "💡 Documentação disponível em README.md"

# Verificar versão
version:
	@echo "Greenleaf v$$(grep 'version' oak.toml | cut -d'"' -f2)"

# Criar release
release: clean test build
	@echo "🎉 Criando release..."
	@echo "Versão: $$(grep 'version' oak.toml | cut -d'"' -f2)"
	@zip -r greenleaf-$$(grep 'version' oak.toml | cut -d'"' -f2).zip $(BUILD_DIR)
	@echo "✅ Release criado: greenleaf-$$(grep 'version' oak.toml | cut -d'"' -f2).zip"
