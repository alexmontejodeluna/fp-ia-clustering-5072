# ¿Kilos o gramos? Agrupamiento de envíos con k-medias

**Alejandro Montejo de Luna** · FP · Módulo 5072 · Sistemas de Aprendizaje Automático

[![Comprobación de resultados](https://github.com/alexmontejodeluna/fp-ia-clustering-5072/actions/workflows/ci.yml/badge.svg)](https://github.com/alexmontejodeluna/fp-ia-clustering-5072/actions/workflows/ci.yml) · [Licencia MIT](LICENSE)

**[Abrir el laboratorio](https://alexmontejodeluna.github.io/fp-ia-clustering-5072/)** · [Ficha del alumnado](FICHA.md) · [Guía, soluciones y rúbrica](DOCENCIA.md) · [Descargar HTML sin conexión](https://github.com/alexmontejodeluna/fp-ia-clustering-5072/raw/refs/heads/main/docs/index.html)

Un envío de 2 kg recorre 20 km. Otro de 15 kg recorre 22 km. ¿Los agruparías para planificar una ruta? ¿Y para decidir qué vehículo asignar? Anota tu predicción antes de abrir la solución.

## Uso en el aula

1. Abre la demo y elige qué crees que ocurrirá cuando el peso se exprese en gramos. Busca los envíos **A y D**.
2. Activa la estandarización. Los gráficos conservan los mismos ejes para que puedas comparar grupos sin perder la posición física de los envíos.
3. Cambia a **Prueba**. Explica qué ocurre con M y N, a los que el modelo no vio durante el ajuste.

La unidad dura 100 minutos, repartidos en dos sesiones. Funciona en un navegador sin cuentas, instalaciones ni servicios de IA. Incluye una alternativa en papel y una tarea de recuperación. Para trabajar a ciegas, comparte solo el enlace de la demo y la ficha.

## Resultados reproducibles

Los [18 registros](data/envios.csv) son **sintéticos**, diseñados para separar distancia y peso. Se ajustan los centros con A–L y se reservan M–R. Una pareja cuenta como cambio cuando sus dos miembros pasan de estar juntos a separados o al revés. Si solo se intercambian los nombres de los grupos, la medida vale cero.

| Comparación de kg y g | Parejas que cambian en ajuste | Parejas que cambian en prueba |
|---|---:|---:|
| Sin estandarizar | **36 de 66** | **8 de 15** |
| Estandarizando con estadísticas del ajuste | **0 de 66** | **0 de 15** |

![Los 12 envíos sintéticos se agrupan principalmente por distancia con kilos y por peso con gramos. Sin estandarizar cambian 36 de las 66 parejas.](grupos.png)

El objetivo de k-medias es minimizar la suma de las distancias cuadráticas de cada punto al centro de su grupo. Para dos grupos y 12 filas, fijar A en el primer grupo deja 2¹¹ − 1 = **2.047** particiones no vacías distintas. Se evalúan todas. Así se elimina la variación debida a la inicialización de un algoritmo iterativo. Cada envío de prueba se asigna al centro más cercano sin recalcular medias, escalas ni centros.

**Interpretación.** Al pasar de kg a g, la contribución del peso a la distancia cuadrática se multiplica por 1.000². Al estandarizar, el mismo factor de conversión se aplica a la media y a la desviación típica y se cancela. Que la partición sea estable ante un cambio de unidades no demuestra su utilidad logística. El ejercicio carece de etiquetas de éxito, costes y direcciones reales. Las parejas comparten envíos y no son observaciones independientes.

## Cómo comprobarlo

Con Node.js 24 y Python 3.12, sin instalar paquetes, desde la raíz del repositorio:

```sh
node --test modelo.test.js
node generar.js --check
python verificar.py
```

- [JavaScript](modelo.js) usa distancias a los centros. [Python](verificar.py) comprueba con fracciones exactas una formulación diferente basada en distancias entre parejas. Compara los grupos, los identificadores de cada pareja y la unicidad del óptimo.
- [Resultados completos](resultados.json) · [Pruebas](modelo.test.js) · [Flujo de CI](.github/workflows/ci.yml).
- Para reconstruir el HTML y los resultados ejecuta `node generar.js`. El comando `--check` comprueba ambos archivos sin modificarlos. El [gráfico](grafico.ps1) se puede reproducir en Windows con PowerShell 7 y System.Drawing, ejecutando `./grafico.ps1` después de regenerar los resultados.
- La demo está diseñada para esta tabla concreta. La búsqueda exhaustiva crece exponencialmente. Para otros conjuntos habría que adaptar gráficos, pruebas y estrategia de optimización. No se utiliza información de alumnado ni de empresas reales.

[Marco curricular y evaluación de la unidad](DOCENCIA.md) · [Laboratorio anterior de modelos supervisados](https://github.com/alexmontejodeluna/fp-ia-unidad-didactica-ml)
