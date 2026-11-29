# Charadas

Mímica contra reloj para jugar en grupo con un solo celular. El que adivina se apoya el teléfono en la frente con la pantalla hacia afuera: el grupo ve la palabra, hace mímica y toca **Alcancé** o **Paso**. Sin puntos en contra, sin explicaciones largas.

Sitio estático: se abre `index.html` con doble clic o se sirve la carpeta. No hay build, dependencias ni cuentas.

## Cómo se juega

1. Elegís categoría, dificultad y duración (60, 90 o 120 segundos).
2. Cuenta regresiva de 3 a 1 y arranca el reloj.
3. El grupo hace mímica y el que tiene el celular adivina. **Alcancé** suma uno; **Paso** no resta.
4. Al terminar el tiempo ves la lista de acertadas y salteadas, el total y la mejor marca de esa categoría.

Los récords se guardan por categoría y dificultad en `localStorage` (Todas conserva las marcas anteriores), junto con los últimos ajustes usados.

### Sensor de inclinación (opcional)

En celulares compatibles aparece el interruptor **Inclinar el celular**: el que lleva el celular lo inclina hacia arriba para sumar un acierto y hacia abajo para pasar de palabra. En iOS pide permiso explícito con `DeviceOrientationEvent.requestPermission()`.

Si el dispositivo no manda datos, el sensor se apaga solo. **Los botones nunca se desactivan**: el juego no depende del sensor.

La referencia es la postura neutra al arrancar la ronda: 42° de inclinación disparan el gesto y hay que volver a ±12° para habilitar el siguiente. El gesto se dispara una sola vez hasta volver al centro, y `nextWord()` no reancla el sensor — si lo hiciera, volver al centro después de un gesto contaría como el gesto contrario.

## Contenido

4 categorías de 120 items (480 en total): **Películas y series**, **Objetos**, **Animales** y **Acciones**. Cada una tiene 40 items por dificultad: **Fácil**, **Media** y **Difícil**. **Todas** combina las tres dificultades; **Mezcla** no es un quinto mazo, sino una categoría compuesta (`mixed: true`) que combina las cuatro categorías. Todo vive en `data/words.js` (`window.CHARADAS_DATA`).

## Estructura

```
charadas/
├── index.html          vistas: inicio, juego, fin, cuenta regresiva, diálogo
├── AGENTS.md           convenciones para editarlo
├── assets/app.js       estado, timer, sensor, récords, Wake Lock y CharadasCore
├── assets/styles.css   estilos, temas claro/oscuro, mobile-first
├── data/words.js       contenido
└── test/game.test.js   pruebas de contenido, mazo y sensor
```

## Detalles técnicos

- 100dvh, safe areas y cero scroll durante la partida.
- La tipografía de la palabra se ajusta por JS para que entre entera desde lejos.
- `prefers-reduced-motion` desactiva animaciones.
- Wake Lock mantiene la pantalla encendida mientras se juega; el timer se pausa si la pestaña pasa a segundo plano.
- Sin módulos ES ni `fetch`: abrir desde `file://` funciona igual.
- Teclado para probar en la compu: espacio o ↑ acierta, ↓ o → pasa, Esc termina.

## Verificación

```bash
node test/game.test.js
```
