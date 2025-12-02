# 📦 Guia de Instalação - Greenleaf

Este guia mostra como instalar e configurar a biblioteca Greenleaf no seu projeto Dryad.

---

## 🚀 Instalação Rápida

### Usando Oak Package Manager (Recomendado)

```bash
oak install greenleaf
```

Isso irá:
- Baixar a biblioteca do registry
- Instalar em `oak_modules/greenleaf/`
- Atualizar `oak.toml` com a dependência

---

## 📋 Requisitos

- **Dryad**: Versão 1.0.0 ou superior
- **Oak**: Versão 0.1.0 ou superior (para instalação via Oak)
- **Sistema Operacional**: Windows, Linux, macOS

---

## 🔧 Métodos de Instalação

### Método 1: Via Oak Package Manager

O método mais simples e recomendado:

```bash
# Instalar última versão
oak install greenleaf

# Instalar versão específica
oak install greenleaf@0.2.0

# Instalar e salvar em oak.toml
oak install greenleaf --save
```

### Método 2: Clone Manual do Repositório

Se você quer contribuir ou modificar a biblioteca:

```bash
# Clone o repositório
git clone https://github.com/Dryad-lang/greenleaf.git

# Entre no diretório
cd greenleaf

# Copie para o diretório de bibliotecas Dryad
cp -r src/* /caminho/para/dryad/libs/greenleaf/
```

### Método 3: Download Direto

1. Baixe o arquivo `.zip` da release desejada
2. Extraia para `oak_modules/greenleaf/`
3. Adicione manualmente em `oak.toml`:

```toml
[dependencies]
greenleaf = "0.2.0"
```

---

## ✅ Verificando a Instalação

Crie um arquivo `test_greenleaf.dryad`:

```dryad
import { zeros, ones, arange } from "greenleaf/math/arrays";

print("🌿 Testando Greenleaf...");

// Criar arrays
let arr_zeros = zeros([2, 3]);
let arr_ones = ones([2, 2]);
let arr_seq = arange(1, 6, 1);

print("Array de zeros: " + arr_zeros.to_string());
print("Array de uns: " + arr_ones.to_string());
print("Array sequencial: " + arr_seq.to_string());

print("✅ Greenleaf instalado com sucesso!");
```

Execute:

```bash
dryad test_greenleaf.dryad
```

Se você ver a saída sem erros, a instalação foi bem-sucedida! ✅

---

## 📚 Uso Básico

### Importando Módulos Específicos

```dryad
// Importar funções específicas de arrays
import { zeros, ones, arange } from "greenleaf/math/arrays";

// Importar funções de estatística
import { mean, median, std_dev } from "greenleaf/math/statistics";

// Importar funções de álgebra linear
import { matmul, det, inv } from "greenleaf/math/linalg";
```

### Importando Biblioteca Completa

```dryad
// Importar tudo como namespace
import * as greenleaf from "greenleaf";

// Usar com prefixo
let arr = greenleaf.arrays.zeros([3, 3]);
let result = greenleaf.linalg.det(arr);
```

### Importando Módulos Inteiros

```dryad
// Importar módulo completo
import * as arrays from "greenleaf/math/arrays";
import * as stats from "greenleaf/math/statistics";

// Usar funções do módulo
let data = arrays.arange(1, 11, 1);
let mean_value = stats.mean(data.data);
```

---

## 🗂️ Estrutura de Diretórios após Instalação

```
seu_projeto/
├── seu_codigo.dryad
├── oak.toml
└── oak_modules/
    └── greenleaf/
        ├── src/
        │   ├── lib.dryad
        │   ├── math/
        │   │   ├── arrays.dryad
        │   │   ├── linalg.dryad
        │   │   └── statistics.dryad
        │   ├── data/
        │   │   └── frames.dryad
        │   ├── scientific/
        │   │   ├── functions.dryad
        │   │   └── optimize.dryad
        │   └── symbolic/
        │       └── algebra.dryad
        ├── examples/
        ├── oak.toml
        └── README.md
```

---

## 🔄 Atualizando a Biblioteca

### Via Oak

```bash
# Atualizar para última versão
oak update greenleaf

# Atualizar para versão específica
oak install greenleaf@0.3.0
```

### Manual

1. Remova a versão antiga: `rm -rf oak_modules/greenleaf/`
2. Instale a nova versão usando um dos métodos acima

---

## 🐛 Problemas Comuns

### Erro: "Módulo greenleaf não encontrado"

**Solução**: Verifique se `oak_modules/greenleaf/` existe e contém os arquivos.

```bash
ls oak_modules/greenleaf/src/
```

### Erro: "Função X não está definida"

**Solução**: Certifique-se de importar a função corretamente:

```dryad
// ❌ Errado
import { mean } from "greenleaf";

// ✅ Correto
import { mean } from "greenleaf/math/statistics";
```

### Erro de Versão Incompatível

**Solução**: Verifique a compatibilidade no `oak.toml`:

```toml
[dependencies]
greenleaf = "^0.2.0"  # Permite 0.2.x
```

---

## 🔐 Configuração do Registry (Opcional)

Se você usa um registry privado, configure em `.oakrc`:

```toml
registry = "https://seu-registry.exemplo.com/api"
```

---

## 📞 Suporte

Se você encontrar problemas:

1. Verifique a [documentação completa](README.md)
2. Procure em [Issues](https://github.com/Dryad-lang/greenleaf/issues)
3. Abra uma nova issue descrevendo o problema

---

## 🎓 Próximos Passos

Após a instalação:

1. Leia o [README.md](README.md) completo
2. Explore os [exemplos](examples/)
3. Consulte o [CHANGELOG.md](CHANGELOG.md) para novidades
4. Veja [CONTRIBUTING.md](CONTRIBUTING.md) para contribuir

---

**Greenleaf instalado! Comece a programar! 🌿**
