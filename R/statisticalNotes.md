# Estadística Básica: Media, Varianza y Dispersión

## Introducción
La estadística básica nos ayuda a entender y resumir datos. Empezaremos con conceptos clave como media, varianza y dispersión, usando ejemplos sencillos.

## Media (Promedio)
La **media** es el "punto de equilibrio" de un conjunto de números. Se calcula sumando todos los valores y dividiendo por la cantidad de valores.

**Fórmula**:  
\[\bar{x} = \frac{\sum x_i}{n}\]

**Ejemplo**:  
Datos: `5, 6, 5, 7, 6`  
Suma = 5 + 6 + 5 + 7 + 6 = 29  
Media = 29 / 5 = **5.8**

## Dispersión
La **dispersión** mide cuánto se extienden los datos alrededor de la media.

- Si todos los datos son iguales, **no hay dispersión** (todos coinciden con la media).
- Si los datos están muy separados, **la dispersión es grande**.

**Ejemplos**:
- Grupo A: `5, 5, 5, 5, 5` → Media = 5, dispersión = 0 (todos iguales).
- Grupo B: `1, 9, 5, 0, 10` → Media ≈ 5, pero valores alejados → mucha dispersión.

## Varianza
La varianza toma cada número, mide cuánto se aleja de la media y luego combina esas diferencias en un solo número.

- **Varianza pequeña**: Datos cerca de la media.
- **Varianza grande**: Datos alejados de la media.

**Fórmula** (para población):  
\[\sigma^2 = \frac{\sum (x_i - \bar{x})^2}{n}\]

**Fórmula** (para muestra):  
\[s^2 = \frac{\sum (x_i - \bar{x})^2}{n-1}\]

**Ejemplo paso a paso** (datos: `5, 6, 5, 7, 6`, media = 5.8):  
1. Diferencias: 5-5.8=-0.8, 6-5.8=0.2, 5-5.8=-0.8, 7-5.8=1.2, 6-5.8=0.2  
2. Al cuadrado: 0.64, 0.04, 0.64, 1.44, 0.04  
3. Suma de cuadrados: 0.64 + 0.04 + 0.64 + 1.44 + 0.04 = 2.8  
4. Varianza (muestra): 2.8 / (5-1) = **0.7**

## Desviación Estándar
La **desviación estándar** es la raíz cuadrada de la varianza. Mide la dispersión en las mismas unidades que los datos.

**Fórmula**:  
\[\sigma = \sqrt{\sigma^2}\] o \(s = \sqrt{s^2}\)

**Ejemplo**: Para varianza 0.7, desviación estándar ≈ **0.84**

## Rango
El **rango** es la diferencia entre el valor máximo y mínimo. Es una medida simple de dispersión.

**Ejemplo**: Datos `5, 6, 5, 7, 6` → Rango = 7 - 5 = **2**

## Cuantiles y Mediana
- **Mediana**: Valor central cuando los datos están ordenados.
- **Cuantiles**: Dividen los datos en partes iguales (e.g., cuartiles: 25%, 50%, 75%).

**Ejemplo**: Datos ordenados `5, 5, 6, 6, 7`  
- Mediana: **6**  
- 1er cuartil (25%): **5**  
- 3er cuartil (75%): **6.5**

## Imagen Mental
Imagina los datos como personas alrededor de un "líder" (la media).  
- Si están pegados: varianza baja.  
- Si se alejan: varianza alta.


## Atributos Redundantes: Qué son y cómo detectarlos

Cuando te preguntan si ves **atributos redundantes**, quieren saber si hay variables que **aportan (casi) la misma información** que otras. Esto puede ocurrir por:

- **Duplicados/derivados**: Ejemplo, Temp °C vs Temp °F; km vs m; “fecha” y “año/mes/día” si luego vuelves a crear dummies.
- **Colinealidad fuerte**: dos numéricas con **correlación muy alta** (por ejemplo, |r| > 0.9).
- **Combinación lineal**: una variable es suma/resta de otras (por ejemplo, Total = A + B).
- **Codificación categórica redundante**: one-hot de una categoría sin eliminar una columna (trampa de la dummy), o dos categóricas en **relación 1–a–1** (código postal ↔ barrio).

¿Por qué importa?

- En modelos lineales, la **multicolinealidad** hace inestables los coeficientes (grandes errores estándar).
- Empeora interpretabilidad, puede inflar el overfitting y ralentiza entrenamiento.
- Muchas veces puedes **eliminar una** de las variables redundantes sin perder capacidad predictiva.

### Cómo detectarlos (rápido) en R

```r
library(dplyr)
library(caret)   # para findCorrelation, findLinearCombos, nearZeroVar
library(car)     # para VIF

# Solo numéricas
num <- df %>% dplyr::select(where(is.numeric))

# 1) Pares muy correlacionados (p. ej. > 0.9)
M <- cor(num, use = "pairwise.complete.obs")
alt_corr <- caret::findCorrelation(M, cutoff = 0.9)
names(num)[alt_corr]   # candidatas a eliminar

# 2) Combinaciones lineales exactas (Total = A+B, etc.)
lc <- caret::findLinearCombos(as.matrix(num))  # requiere numérico y sin NAs
lc$remove      # columnas a quitar (si hay)

# 3) Varianza casi cero (no es “redundante” con otras, pero es inútil)
nzv <- caret::nearZeroVar(num)
names(num)[nzv]

# 4) Multicolinealidad respecto a un objetivo y (VIF)
mod <- lm(y ~ ., data = cbind(y = df$y, num))
car::vif(mod)          # > 5 (o 10) sugiere redundancia con otras

# 5) Duplicadas exactas
dup_pairs <- combn(names(num), 2, simplify = FALSE)
dups <- Filter(function(p) isTRUE(all.equal(num[[p[1]]], num[[p[2]]])), dup_pairs)
dups  # lista de pares idénticos
```

Para **categóricas** (chequear relación 1–a–1):

```r
# ¿Cada barrio tiene un único código postal? (entonces uno sobra)
df %>% group_by(barrio) %>%
	summarise(n_cp = n_distinct(cod_postal), .groups="drop") %>%
	filter(n_cp == 1)    # si todos son 1, hay mapeo 1–a–1 → redundantes
```

### Qué hacer si encuentras redundancia

- **Quédate con una**: la más interpretable, con menos NAs o menor error de medida.
- En lineales/logísticos: elimina la redundante o usa **regularización** (ridge/lasso).
- En árboles/boosting: suelen tolerarlo, pero quitar ruido acelera y clarifica.

Si tienes los nombres de tus variables (y si hay una variable objetivo), puedes identificar exactamente cuáles parecen redundantes y limpiar el dataset fácilmente.