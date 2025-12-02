# Contribuindo para Greenleaf

Obrigado por considerar contribuir para o Greenleaf! Este documento fornece diretrizes para contribuições.

## 📋 Índice

1. [Código de Conduta](#código-de-conduta)
2. [Como Contribuir](#como-contribuir)
3. [Diretrizes de Desenvolvimento](#diretrizes-de-desenvolvimento)
4. [Processo de Pull Request](#processo-de-pull-request)
5. [Estilo de Código](#estilo-de-código)

---

## 🤝 Código de Conduta

Este projeto adota um Código de Conduta. Ao participar, você concorda em respeitar este código.

### Nossos Padrões

- Seja respeitoso e inclusivo
- Aceite críticas construtivas
- Foque no que é melhor para a comunidade
- Demonstre empatia com outros membros da comunidade

---

## 🚀 Como Contribuir

### Reportar Bugs

Antes de reportar um bug, verifique se ele já não foi reportado. Se não:

1. Abra uma issue no GitHub
2. Use um título claro e descritivo
3. Descreva os passos para reproduzir o problema
4. Explique o comportamento esperado vs. o observado
5. Inclua informações do ambiente (versão Dryad, OS, etc.)

### Sugerir Melhorias

Sugestões são bem-vindas! Para sugerir uma melhoria:

1. Verifique se a sugestão já não existe
2. Abra uma issue descrevendo a melhoria
3. Explique por que a melhoria seria útil
4. Forneça exemplos de uso, se possível

### Contribuir com Código

1. Faça fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

---

## 🛠️ Diretrizes de Desenvolvimento

### Estrutura do Projeto

```
greenleaf/
├── src/                    # Código fonte da biblioteca
│   ├── lib.dryad          # Arquivo principal
│   ├── math/              # Módulos matemáticos
│   ├── data/              # Estruturas de dados
│   ├── scientific/        # Funções científicas
│   └── symbolic/          # Álgebra simbólica
├── examples/              # Exemplos de uso
├── manuals/               # Documentação técnica
├── oak.toml               # Configuração Oak
└── package.json           # Metadados NPM
```

### Adicionando Novas Funcionalidades

1. **Escolha o módulo apropriado**: Coloque a função no módulo correto
2. **Documente a função**: Use comentários claros explicando:
   - O que a função faz
   - Parâmetros esperados
   - Valor de retorno
   - Exemplos de uso
3. **Adicione testes**: Crie exemplos demonstrando a funcionalidade
4. **Atualize o README**: Adicione a função na documentação
5. **Atualize o CHANGELOG**: Registre a adição

### Exemplo de Documentação de Função

```dryad
// Calcula a média de um array
// Parâmetros:
//   arr: Array de números
// Retorna: Média aritmética dos valores
// Exemplo:
//   mean([1, 2, 3, 4, 5]) => 3
export function mean(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
    }
    return sum / arr.length;
}
```

---

## 📝 Processo de Pull Request

1. **Atualize a documentação**: Certifique-se que o README reflete as mudanças
2. **Atualize o CHANGELOG**: Adicione suas mudanças na seção [Unreleased]
3. **Teste suas mudanças**: Execute todos os exemplos relevantes
4. **Mantenha commits limpos**: Use mensagens descritivas
5. **Aguarde revisão**: Responda aos comentários construtivamente

### Checklist do Pull Request

- [ ] Código segue o estilo do projeto
- [ ] Comentários adicionados em código complexo
- [ ] Documentação atualizada
- [ ] CHANGELOG.md atualizado
- [ ] Exemplos funcionam corretamente
- [ ] Nenhuma dependência externa adicionada

---

## 💅 Estilo de Código

### Convenções de Nomenclatura

- **Funções**: `snake_case` (ex: `calculate_mean`, `matrix_multiply`)
- **Classes**: `PascalCase` (ex: `DataFrame`, `SymbolicExpression`)
- **Constantes**: `UPPER_SNAKE_CASE` (ex: `PI`, `GOLDEN_RATIO`)
- **Variáveis locais**: `snake_case` (ex: `result`, `temp_value`)

### Indentação e Formatação

- Use **4 espaços** para indentação (não tabs)
- Máximo de **80 caracteres por linha** quando possível
- Linhas em branco entre funções para legibilidade
- Comentários em português para documentação de usuário

### Exemplo de Código Bem Formatado

```dryad
// Calcula o fatorial de um número
// Usa recursão com caso base n = 0
export function factorial(n) {
    // Caso base
    if (n == 0 || n == 1) {
        return 1;
    }
    
    // Caso recursivo
    return n * factorial(n - 1);
}
```

---

## 🧪 Testando Suas Mudanças

### Testes Manuais

Execute os exemplos relevantes para verificar suas mudanças:

```bash
# Exemplo básico
dryad greenleaf/example.dryad

# Exemplo avançado (v0.2.0+)
dryad greenleaf/example_advanced.dryad

# Exemplos específicos
dryad greenleaf/examples/basic/funcoes.dryad
```

### Validação de Integração

Teste a importação da biblioteca:

```dryad
import * as greenleaf from "greenleaf";
import { zeros, ones } from "greenleaf/math/arrays";
import { mean } from "greenleaf/math/statistics";
```

---

## 📊 Prioridades de Desenvolvimento

### Alta Prioridade

- Correções de bugs
- Melhorias de performance
- Correções de documentação
- Funções básicas faltando

### Média Prioridade

- Novas funcionalidades matemáticas
- Melhorias de API
- Exemplos adicionais
- Testes automatizados

### Baixa Prioridade

- Otimizações avançadas
- Funcionalidades experimentais
- Integrações com outras bibliotecas

---

## 🎯 Áreas que Precisam de Ajuda

- [ ] Testes unitários automatizados
- [ ] Mais exemplos práticos
- [ ] Benchmarks de performance
- [ ] Documentação de API detalhada
- [ ] Tutoriais passo a passo
- [ ] Decomposições matriciais avançadas (SVD, QR, LU)
- [ ] Mais distribuições estatísticas
- [ ] Algoritmos de machine learning básicos

---

## 💬 Comunicação

- **Issues**: Para bugs e sugestões
- **Pull Requests**: Para contribuições de código
- **Discussões**: Para perguntas gerais e ideias

---

## 📜 Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a mesma licença MIT do projeto.

---

**Obrigado por contribuir para o Greenleaf! 🌿**
