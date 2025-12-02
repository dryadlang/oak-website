# Changelog - Greenleaf

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

## [0.2.0] - 2025-12-01

### ✨ Adicionado

#### Novo Módulo: Álgebra Linear (`math/linalg.dryad`)
- `matmul(A, B)` - Multiplicação de matrizes
- `det(matrix)` - Determinante (2x2 e 3x3)
- `inv(matrix)` - Inversa de matriz (2x2)
- `solve(A, b)` - Solução de sistemas lineares
- `norm(vector)` - Norma L2 de vetor
- `trace(matrix)` - Traço de matriz
- `outer(a, b)` - Produto externo
- `normalize(vector)` - Normalizar vetor
- `distance(a, b)` - Distância euclidiana
- `kron(A, B)` - Produto de Kronecker
- `identity(n)` - Matriz identidade
- `diag(values)` - Matriz diagonal

#### Novo Módulo: Otimização Numérica (`scientific/optimize.dryad`)
- `gradient_descent(func, x0, lr, max_iter)` - Gradiente descendente
- `newton_minimize(func, x0, max_iter)` - Minimização via Newton
- `minimize_scalar(func, a, b, tol)` - Busca de mínimo (Golden Section)
- `bisect(func, a, b, tol)` - Método da bisseção para raízes
- `newton_root(func, func_deriv, x0, max_iter)` - Newton-Raphson para raízes
- `secant(func, x0, x1, max_iter)` - Método da secante
- `curve_fit_linear(x_data, y_data)` - Ajuste linear (least squares)
- `curve_fit_quadratic(x_data, y_data)` - Ajuste polinomial grau 2
- `gradient_descent_2d(func, x0, y0, lr, max_iter)` - Gradiente 2D
- `simpson(func, a, b, n)` - Integração de Simpson
- `derivative_nth(func, x, n, h)` - Derivadas de ordem superior

#### Expansão: Arrays (`math/arrays.dryad`)
- `transpose(arr)` - Transpor matriz
- `reshape(arr, new_shape)` - Reformatar dimensões
- `concatenate(arrays)` - Concatenar arrays
- `linspace(start, end, num)` - Valores espaçados uniformemente
- `logspace(start, end, num)` - Valores espaçados logaritmicamente
- `clip(arr, min_val, max_val)` - Limitar valores
- `abs_array(arr)` - Valores absolutos
- `round_array(arr, decimals)` - Arredondar valores
- `unique(arr)` - Valores únicos
- `argmax(arr)` - Índice do valor máximo
- `argmin(arr)` - Índice do valor mínimo

#### Expansão: Estatísticas (`math/statistics.dryad`)

**Distribuições:**
- `binomial_pmf(k, n, p)` - Distribuição binomial
- `poisson_pmf(k, lambda)` - Distribuição de Poisson
- `exponential_pdf(x, lambda)` - Distribuição exponencial

**Análise e Regressão:**
- `linear_regression(x, y)` - Regressão linear simples
- `r_squared(x, y)` - Coeficiente de determinação (R²)
- `confidence_interval(data, confidence_level)` - Intervalo de confiança
- `percentile(data, p)` - Percentis personalizados

#### Expansão: Funções Científicas (`scientific/functions.dryad`)

**Trigonométricas Inversas:**
- `atan(x)` - Arco tangente
- `atan2(y, x)` - Arco tangente de dois argumentos
- `sec(x)` - Secante
- `csc(x)` - Cossecante
- `cot(x)` - Cotangente

**Hiperbólicas Aprimoradas:**
- `sinh_improved(x)` - Seno hiperbólico melhorado
- `cosh_improved(x)` - Cosseno hiperbólico melhorado
- `tanh_improved(x)` - Tangente hiperbólica melhorada
- `asinh(x)` - Arco seno hiperbólico
- `acosh(x)` - Arco cosseno hiperbólico
- `atanh(x)` - Arco tangente hiperbólica

**Logaritmos:**
- `log2(x)` - Logaritmo base 2
- `logbase(x, base)` - Logaritmo base arbitrária

**Raízes:**
- `sqrt_improved(x)` - Raiz quadrada melhorada (Newton)
- `cbrt(x)` - Raiz cúbica

**Utilitários Matemáticos:**
- `abs(x)` - Valor absoluto
- `sign(x)` - Sinal
- `max(a, b)` - Máximo de dois números
- `min(a, b)` - Mínimo de dois números
- `trunc(x)` - Truncar para inteiro
- `round(x)` - Arredondar
- `ceil(x)` - Teto
- `floor(x)` - Piso
- `mod(a, b)` - Módulo
- `gcd(a, b)` - Máximo Divisor Comum
- `lcm(a, b)` - Mínimo Múltiplo Comum
- `lerp(a, b, t)` - Interpolação linear
- `clamp(x, min_val, max_val)` - Limitar valor
- `normalize_value(x, min_val, max_val)` - Normalizar para [0,1]
- `deg2rad(degrees)` - Converter graus para radianos
- `rad2deg(radians)` - Converter radianos para graus

#### Expansão: DataFrames (`data/frames.dryad`)
- `apply(df, col_name, func)` - Aplicar função a coluna
- `drop_duplicates(df)` - Remover linhas duplicadas
- `dropna(df)` - Remover linhas com valores nulos
- `fillna(df, value)` - Preencher valores nulos
- `select(df, column_names)` - Selecionar múltiplas colunas
- `rename_columns(df, old_names, new_names)` - Renomear colunas
- `head(df, n)` - Primeiras n linhas
- `tail(df, n)` - Últimas n linhas
- `sample(df, n)` - Amostra aleatória
- `nunique(df, col_name)` - Número de valores únicos
- `value_counts(df, col_name)` - Contar valores por coluna
- `pivot_table(df, index_col, values_col, aggfunc)` - Pivot table simples

### 📝 Documentação
- Criado `example_advanced.dryad` demonstrando todas as novas funcionalidades
- Atualizado `lib.dryad` com referências aos novos módulos
- Versão atualizada para 0.2.0

### 🎯 Estatísticas da Versão 0.2.0
- **Novos módulos:** 2 (linalg, optimize)
- **Funções adicionadas em arrays:** 11
- **Funções adicionadas em statistics:** 7
- **Funções adicionadas em functions:** 26
- **Funções adicionadas em frames:** 12
- **Total de novas funções:** ~70+

---

## [0.1.0] - 2025-11-XX

### ✨ Lançamento Inicial

#### Módulos Base
- `math/arrays.dryad` - Arrays multidimensionais
- `math/statistics.dryad` - Estatísticas básicas
- `data/frames.dryad` - DataFrames estilo Pandas
- `symbolic/algebra.dryad` - Álgebra simbólica
- `scientific/functions.dryad` - Funções científicas básicas

#### Funcionalidades Iniciais
- Arrays: zeros, ones, arange, eye, operações básicas
- Statistics: média, mediana, variância, correlação
- DataFrames: criação, seleção, filtragem, merge
- Algebra: expressões simbólicas, derivação
- Functions: trigonométricas, exponenciais, logarítmicas

### 📄 Licença
MIT License

---

**Formato:** [Semantic Versioning](https://semver.org/)
**Convenções:** [Keep a Changelog](https://keepachangelog.com/)
