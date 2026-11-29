# En Palabras

Cartas con preguntas para conversar de verdad. Pensado para una juntada distendida, sin puntaje ni ganadores.

## Cómo se juega

Elegís un mazo, leés la pregunta en voz alta y respondés. Después pasan a la siguiente. Eso es todo.

Hay cuatro niveles ordenados de menor a mayor profundidad, con 40 preguntas cada uno (160 en total):

1. **Presentación**: para romper el hielo y conocerse sin presión.
2. **Descomprimir**: humor, imaginación y preguntas livianas para soltarse.
3. **Perspectiva**: dilemas, opiniones y charlas para debatir en la mesa.
4. **Profundidad**: preguntas honestas y vulnerables para ir al hueso.

**Empezar a jugar** arma una mezcla progresiva de 100 cartas: 25 de cada nivel, primero las más livianas y al final las más profundas. También podés elegir cualquier nivel por separado; en ese caso se mezclan sus 40 preguntas.

## Decisiones del juego

- **Saltear una carta está bien.** Si una pregunta no va, la pasás y listo: esa libertad es parte de la gracia.
- **Sin respuestas correctas.** Cada uno contesta lo que quiere y hasta donde quiere.
- **Se juega en grupo o de a dos.** No hay turnos estrictos; el ritmo lo pone la mesa.
- **Cada mazo tiene sus preguntas únicas.** Ninguna se repite entre mazos.

## Estructura

- `index.html`: vistas (inicio, juego, diálogo "Cómo se juega").
- `AGENTS.md`: convenciones para editarlo.
- `assets/app.js`: estado, DOM y armado de mazos (`window.EN_PALABRAS_CORE`).
- `assets/styles.css`: estilos, temas claro/oscuro, mobile-first.
- `data/decks.js`: 4 niveles ordenados, con 40 preguntas cada uno, en `window.EN_PALABRAS_DECKS`.
- `test/game.test.js`: validación de contenido y armado de mazos.

## Verificación

```sh
node test/game.test.js
```
