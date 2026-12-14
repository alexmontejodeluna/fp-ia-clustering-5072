# Ficha de trabajo · ¿Kilos o gramos?

**Alejandro Montejo de Luna** · [Laboratorio](https://alexmontejodeluna.github.io/fp-ia-clustering-5072/) · [Datos sintéticos](data/envios.csv)

Una cooperativa ficticia quiere dividir sus envíos en dos grupos. Cada envío tiene una distancia en kilómetros y un peso. No hay un grupo correcto conocido. Se minimiza la suma de distancias cuadráticas a los centros.

Trabaja por parejas. Una persona maneja la demo y la otra pide evidencias. Intercambiad los papeles en la segunda sesión. Entregad una hoja con el razonamiento y preparad una defensa individual breve. No incluyáis datos personales.

## Sesión 1 · Predice y comprueba

1. **Predicción individual.** A recorre 20 km y pesa 2 kg. D recorre 22 km y pesa 15 kg. ¿Deben ir juntos? Escribe qué objetivo de negocio has supuesto. Predice si la respuesta del modelo cambiará al convertir el peso a gramos.
2. **Cálculo manual.** Para A y D calcula la distancia cuadrática como (diferencia en km)² + (diferencia en peso)², primero en kg y después en g. ¿Qué término cambia? Distingue la distancia entre dos puntos del objetivo del modelo completo.
3. **Prueba controlada.** Usa el lote de ajuste sin estandarizar. Prueba kg frente a kg y después kg frente a g. Busca A–D, A–G y A–B. ¿Qué pareja conserva su relación? Anota cómo lo has comprobado.
4. **Reto de etiquetas.** Si renombramos los grupos 1 y 2 sin mover ningún envío, ¿qué debería marcar la comparación? Explica por qué.

## Sesión 2 · Contrasta y decide

Antes de abrir el lote de prueba, elige el tratamiento que esperas que conserve las relaciones al cambiar de unidad. Justifica cuándo lo emplearías. Aplica la misma decisión a los envíos reservados. Después completa también la otra condición para contrastarla.

| Lote | Preparación | Parejas que cambian / total | Pareja examinada y evidencia |
|---|---|---|---|
| A–L | Sin estandarizar | | |
| A–L | Estandarizada | | |
| M–R | Sin estandarizar | | |
| M–R | Estandarizada | | |

- En «Prueba», compara M–N y M–O. ¿Qué ocurriría si calculases las medias de nuevo incluyendo esos envíos?
- Explica a la cooperativa qué agrupación estudiarías para asignar capacidad de carga. Para planificar rutas, identifica un dato que no está en la tabla. ¿Qué medida externa usarías para comparar alternativas?
- **Entrega individual.** Explica en tres frases qué cambia, por qué ocurre y qué no puedes concluir. Puedes defender una decisión diferente de la de tu pareja si aportas una prueba.

### Alternativa en papel

El docente facilita las tarjetas de partición tras recoger las predicciones. Rodea las parejas que permanecen juntas en ambos modelos. Cuenta los cambios por bloques o utiliza una matriz triangular. La posición de cada letra en la tarjeta equivale a su etiqueta. Usa la misma ficha de evidencias.
