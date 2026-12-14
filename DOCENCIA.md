# Guía docente · ¿Qué significa que dos envíos se parezcan?

**Alejandro Montejo de Luna** · [Ficha](FICHA.md) · [Laboratorio](https://alexmontejodeluna.github.io/fp-ia-clustering-5072/)

## Encaje y objetivos

Propuesta parcial para el Curso de Especialización en Inteligencia Artificial y Big Data. Módulo **5072, Sistemas de Aprendizaje Automático**. Se trabaja el RA 4 sobre aprendizaje no supervisado y se aporta evidencia para el RA 6 sobre valoración de resultados. Fuentes consultadas el 14 de diciembre de 2026 en el [anexo I del RD 279/2021](https://www.boe.es/buscar/doc.php?id=BOE-A-2021-7686) y la [modificación del RD 497/2024](https://www.boe.es/buscar/doc.php?id=BOE-A-2024-10682). El conjunto de datos, el algoritmo elegido, la duración y la rúbrica son decisiones de esta propuesta.

| Referencia curricular | Qué debe poder hacer el alumnado | Evidencia observable |
|---|---|---|
| RA 4 a, b | Reconocer un problema sin etiquetas y describir el papel de la distancia y los centros. | Predicción y explicación de A–D. |
| RA 4 c | Aplicar k-medias con dos representaciones y comparar las particiones. | Registro de controles y parejas identificadas. |
| RA 4 d, contribución parcial | Escoger el preprocesamiento con los datos de ajuste y verificar su estabilidad en datos reservados. | Decisión escrita antes de ver M–R y comprobación posterior. |
| RA 6 a, b | Valorar si la similitud matemática responde al objetivo planteado. | Defensa de una decisión logística y sus límites. |

Se presupone que el grupo conoce la media, la desviación típica y la distancia euclídea. Si necesita apoyo, dibuja dos ejes y pide que sitúe A, D y G antes de usar la fórmula. Los gráficos combinan forma y color. La tabla de la demo permite trabajar sin interpretar posiciones visuales.

## Guion de dos sesiones de 50 minutos

| Momento | Intervención del docente | Trabajo del grupo |
|---|---|---|
| Sesión 1 · 0–10 | Presentar A y D sin mostrar los grupos. Preguntar qué se quiere decidir. | Predicción individual con justificación. |
| 10–25 | Pedir el cálculo a mano en dos unidades. | Comparar los dos términos. |
| 25–40 | Revelar ambos modelos. Proponer kg frente a kg como control. | Contrastar tres parejas y registrar discrepancias. |
| 40–50 | Intercambiar deliberadamente los nombres de los grupos. | Defender una medida que ignore el nombre. |
| Sesión 2 · 0–10 | Intercambiar roles. Introducir la estandarización. | Elegir preparación y registrar el motivo antes de pasar a prueba. |
| 10–25 | Abrir M–R sin reajustar. | Completar tabla y revisar M–N y M–O. |
| 25–40 | Separar los objetivos de carga y ruta. | Redactar la recomendación y proponer una métrica de negocio. |
| 40–50 | Organizar defensas simultáneas por parejas y recoger una salida individual. | Explicar una discrepancia, su mecanismo y una limitación. |

**Sin ordenador.** Entrega el [CSV](data/envios.csv) impreso y, una vez recogidas las predicciones, las tarjetas de la sección siguiente. El grupo puede comparar grupos y verificar la aritmética. Para acreditar la ejecución del algoritmo, reserva una rotación posterior con la demo. Si alguien usa un asistente para explicar el resultado, pídele que compruebe su afirmación con una pareja específica.

## Soluciones y tarjetas para recortar

| Lote y preparación | Grupo 1 | Grupo 2 |
|---|---|---|
| Ajuste en kg | A B C D E F | G H I J K L |
| Ajuste en g | A B C G H I | D E F J K L |
| Prueba en kg | M N Q | O P R |
| Prueba en g | N P Q | M O R |
| Ajuste estandarizado, en ambas unidades | A B C D E F | G H I J K L |
| Prueba estandarizada, en ambas unidades | M N Q | O P R |

1. **A–D.** La distancia cuadrática en la representación inicial es 2² + 13² = 173. Al convertir el peso a gramos es 2² + 13.000² = 169.000.004. Esta comparación explica el efecto de la escala. Para asignar un envío hay que examinar los centros. Las unidades no alteran las propiedades físicas.
2. **Control.** De kg a kg no cambia ninguna relación. Al convertir a gramos sin estandarizar, A–D se separan, A–G se juntan y A–B continúan juntos.
3. **Recuento.** Hay 12 × 11 / 2 = 66 parejas. Con los grupos orientados como en la tabla, seis envíos cambian de etiqueta y seis la mantienen. Solo una pareja con un miembro de cada conjunto cambia su relación, de ahí 6 × 6 = 36. Intercambiar las dos etiquetas de un modelo conserva el recuento.
4. **Prueba.** M–N se separan y M–O se juntan. Las letras M y P cambian de etiqueta. Hay 2 × 4 = 8 cambios en 6 × 5 / 2 = 15 parejas. La estandarización deja cero cambios en ambos lotes. La escala del ajuste se conserva para evitar que la prueba modifique la transformación.
5. **Negocio.** Para decidir capacidad conviene contrastar la partición con restricciones de carga y volumen. Para rutas faltan, por ejemplo, coordenadas y ventanas de entrega. Dos destinos igual de lejanos pueden estar en sentidos opuestos. Se podrían medir kilómetros por entrega manteniendo el nivel de servicio. No hay evidencia aquí de ahorro ni de que el número de grupos sea óptimo.

## Rúbrica formativa y coordinación

| Dimensión | 0 puntos | 1 punto | 2 puntos | 3 puntos |
|---|---|---|---|---|
| Objetivo | Omite el problema. | Nombra los grupos. | Identifica la falta de etiquetas. | Además relaciona similitud y decisión. |
| Escala | No aporta cálculo. | Reconoce la conversión. | Calcula A–D en ambas unidades. | Explica también la cancelación al estandarizar. |
| Experimento | Sin evidencia. | Solo lee un gráfico. | Contrasta parejas y separa los lotes. | Añade el control y justifica por qué se comparan parejas. |
| Defensa | Conclusión sin apoyo. | Repite una cifra. | Propone una decisión y un límite. | Especifica el dato pendiente y una medida externa de utilidad. |

Total formativo sobre 12. Antes de impartir la unidad en grupos distintos, corregid por separado esta respuesta ficticia: «En prueba cambian ocho de quince parejas y con la estandarización ninguna. Por tanto ahorraremos combustible». Para defensa corresponde 1 punto. La cifra es verificable, pero se afirma un ahorro sin medición. Anotad el criterio y el motivo del desacuerdo si lo hubiera. Reutilizad el mismo ejemplo en ambas clases.

**Recuperación.** Explicar B–H en vez de A–D. Pasan de estar separados a estar juntos sin estandarizar. Pedir la comparación con el control de kg a kg y una nueva defensa sin inferir beneficios no observados.

**Ampliación.** Buscar una partición alternativa y comparar su objetivo con el mínimo dentro de la misma representación. No comparar directamente las sumas cuadráticas de kg y g. La enumeración completa solo es viable aquí por el pequeño tamaño del ejercicio.
