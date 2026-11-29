# AGENTS.md

Sitio estático sin build ni dependencias. Se abre `index.html` directamente (`file://`) o desde `node ../scripts/serve.js`.

## Estructura

- `index.html`: seis vistas (inicio, situación, intersticial, votación, revelado con termómetro y ranking) y diálogo "Cómo se juega". Carga `../shared/theme.js`, `../shared/chrome.css` y `../shared/chrome.js`.
- `assets/app.js`: estado de la partida, selección persistida de nivel, DOM y lógica pura exportada en `window.INCOMODOMETRO_LOGIC` (`LEVELS`, `buildPrompts`, `shuffle`, `createDeck`, `thermometerNote`, `countVotes`, `topIds`, `addRoundScores`, `rankScores`, `formatVoteCount`, `joinNames`).
- `assets/styles.css`: estilos mobile-first con temas claro/oscuro.
- `data/prompts.js`: tres niveles de 40 situaciones cada uno (120 total) en `window.INCOMODOMETRO_DATA`, además de la opción Mezcla.
- `test/game.test.js`: pruebas de contenido, mazo, conteo de votos y tramos del termómetro.

## Convenciones

- Las situaciones completan `"¿Quién incomoda más cuando…?"`: empiezan en minúscula y no llevan puntuación final.
- Los niveles son `leve`, `incomodo` y `extremo`; `mezcla` reúne las 120 situaciones sin duplicados.
- Contenido: incomodidad social cotidiana, sin crueldad, violencia ni explicitud.
- Usá siempre el vocabulario del juego: `situación` / `situaciones`.
- Toda lógica pura de mazo, conteo o termómetro va en `INCOMODOMETRO_LOGIC` con pruebas en `test/game.test.js`.
- El tema y el botón de volver vienen de `../shared/`.
- Usá siempre el vocabulario del juego: `situación` / `situaciones`.
- Al terminar: `node test/game.test.js`.
