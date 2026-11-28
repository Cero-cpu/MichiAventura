# Michi Engine · Motor 2D + Editor de Niveles

```
michi-engine/
  game/            <- Juego listo para publicar (Web, Play Store, etc.)
    michi-aventura.html  <- ¡NUEVO! Juego completo en 1 solo archivo (se regenera al guardar)
    index.html
    game.js        <- Motor gráfico 2D, físicas y renderizado por capas
    levels.js      <- Niveles exportados / editados
  editor/          <- Suite de desarrollo y editor de niveles
    editor.html
  LEEME.md
```

## Flujo de trabajo
1. Abre `editor/editor.html` en tu navegador (Chrome, Edge, Firefox, Brave, etc.).
2. Pulsa **Conectar carpeta** y elige la carpeta `game/` (solo la primera vez; el navegador la recuerda con IndexedDB).
3. Diseña tu nivel con las herramientas 2D y el panel de capas.
4. Pulsa **Guardar** (`Ctrl+S`): actualiza `game/levels.js` **y además genera `game/michi-aventura.html`**, el juego completo en un solo archivo.
5. Pulsa **Probar ▶**: lanza el juego directamente en el nivel que estás editando.
6. También cuentas con **Exportar** e **Importar** JSON directo para guardar respaldos o compartir niveles.

---

## 🎨 Sistema de Capas y Z-Index (Profundidad 2D)
El motor organiza los elementos por su valor `Z`:
- `Z < 0`: Se dibuja **detrás del terreno** (fondos, árboles distantes, decorados de profundidad).
- `Z = 0`: Capa de **terreno y bloques** sólidos (`#`), además de metas y checkpoints.
- `Z > 0`: Se dibuja **delante del terreno** (jugador, enemigos, trampas, resortes, monedas).

### Controles de Z-Index:
- **Badge flotante en Canvas**: Al seleccionar cualquier objeto, verás su profundidad en tiempo real (`Z: 40 · Enemigo`).
- **Pestaña Capas (Z)**:
  - Lista completa de objetos clasificados y ordenados por su Z real.
  - Botones **▲** y **▼** en cada fila para subir/bajar de capa al instante.
  - Separador visual del terreno (`z=0`).
  - Filtros de visibilidad: Ocultar/Mostrar Fondo, Terreno o Frente.
  - Modo **"Solo capa"**: atenúa los demás elementos al 25% para editar la capa activa con máxima claridad.
- **Capas rápidas (Presets con 1 tecla)**:
  - `1`: Fondo / Árboles (`Z: -20`)
  - `2`: Terreno (`Z: 0`)
  - `3`: Resortes (`Z: 10`)
  - `4`: Pinchos (`Z: 20`)
  - `5`: Peces / Monedas (`Z: 30`)
  - `6`: Enemigos (`Z: 40`)
  - `7`: Jugador / Gato (`Z: 50`)
- **Teclas directas**: `[` baja 1 nivel de Z, `]` sube 1 nivel de Z.

---

## 🛠️ Herramientas de Edición 2D
- **V (Seleccionar / Mover)**: Selecciona objetos, muévelos arrastrando o con flechas de dirección (`Shift` = 1 px). `Alt + Arrastrar` clona el objeto inmediatamente.
- **B (Pincel de Bloques)**: Pinta bloques sólidos de terreno de forma continua.
- **R (Rectángulo de Bloques)**: Haz clic y arrastra para rellenar áreas rectangulares completas de bloques en segundos.
- **L (Línea de Bloques)**: Crea plataformas y paredes rectas.
- **E (Borrador de Bloques)**: Elimina bloques uno a uno.
- **Borrar área**: Limpia rectángulos de bloques.
- **Espacio + Arrastre o Rueda del Ratón**: Desplaza el mapa y la cámara.
- **Ctrl + Z / Ctrl + Y**: Deshacer / Rehacer hasta 150 pasos.
- **Ctrl + D**: Duplicar entidad seleccionada (+16px).
- **Supr / Backspace**: Eliminar entidad seleccionada.

---

## 🌍 Pestaña Mundo e Inspector
- **Inspector**: Ajuste milimétrico de X, Y, Z, variante estética del decorado, centrado de cámara y clonación.
- **Mundo**:
  - Cambia el **Tema Visual** (Bosque, Desierto, Noche, Nieve, Volcán, Cristal, Tropical, etc.).
  - Cambia la **Música** chiptune del nivel en tiempo real.
  - Cambia el ancho del nivel (desde 24 hasta 400 bloques).
  - Regenerar suelo base o vaciar bloques.
  - Copiar / Pegar JSON del nivel para respaldo rápido.

---

## 🖥️ Interfaz del editor (v2)
- Barra superior: nivel, deshacer/rehacer, zoom, ajuste, rejilla, carpeta, guardar y probar.
- Barra de herramientas vertical a la izquierda + paleta de objetos con **los sprites reales del juego**.
- Minimapa del nivel bajo el visor (clic o arrastra para moverte).
- Panel derecho: **Inspector**, **Capas** y **Mundo** (temas con vista previa de color).
- `?` abre la lista de atajos. Iconos: [Lucide](https://lucide.dev) (licencia ISC), incrustados: no necesita internet.
- La **música** del nivel ahora se guarda (campo `mu` en `levels.js`) y el juego la respeta. Cambio de 2 líneas en `game.js`.

---

## 🗺️ Mundos 10 a 15 (nuevos)
El juego ahora tiene **15 mundos**. Los 6 nuevos están en `game/levels.js` (formato del editor, se pueden abrir y retocar) y cada uno tiene su propia música (temas 11-16 en `MT` de `game.js`):

| # | Mundo | Mecánica principal |
|---|-------|--------------------|
| 10 | Pantano | Islas flotantes sobre agua mortal, troncos que trepar, abejas |
| 11 | Mina de oro | Túneles con techo, pinchos, fantasmas, chimenea de dos torres |
| 12 | Ciudad neón | Resortes: puentes de 5 bloques, plataformas altas, ruta del cielo |
| 13 | Cementerio | Fantasmas que persiguen, lápidas, criptas que trepar |
| 14 | Cañón rojo | Mesas, paredes altas, cactus, saltar de pared a pared |
| 15 | Camino a casa | Final: mezcla de todo, amanecer, meta junto a casa |

Cambios en el motor para soportarlos:
- **Mapa de mundos** compacto: hasta 15 niveles (3 filas). El editor también permite crear hasta 15.
- `lava:2` en un nivel dibuja **agua** mortal en vez de lava (Pantano).
- `nc:1` en un nivel quita las nubes del fondo (Mina).
- El mundo 8 pasó de "CIELO FINAL" a "CIELO", porque ya no es el último.
- El final del juego ("¡Michi volvió a casa!") ahora se activa al completar el mundo 15. Quien ya había terminado el juego conserva sus estrellas y debe volver a pasar el mundo 9 para desbloquear el 10.
- El editor lista los 15 mundos, los 16 temas de música y los 15 temas visuales.

---

## 📦 HTML completo para compartir (nuevo)
Cada vez que guardas, el editor crea `game/michi-aventura.html`: motor + niveles + fuente en **un solo archivo**.
Mándalo por WhatsApp/Drive/Telegram: se abre en cualquier navegador (también en móvil) sin internet ni carpetas.

- **Siempre al guardar**: activo por defecto (pestaña **Juego → Generar al guardar**). Si tu navegador no permite elegir carpeta, se descarga solo.
- **Botón compartir** (barra superior) o **Descargar HTML**: baja el HTML con lo que ves ahora, aunque no hayas guardado.
- **Todos los mundos abiertos**: opción para que tus amigos prueben cualquier mundo sin pasar los anteriores.
- Puedes cambiar el **nombre del archivo** y el **título** de la pestaña.
- Si cambias `game.js` o `index.html` a mano, el HTML se regenera con esos cambios en el siguiente guardado.

## 🎛️ Nuevas opciones para manipular el juego
**Pestaña Juego (global, afecta a todos los niveles):** velocidad, salto, gravedad, caída máxima, resorte, rebote al pisar enemigos (con y sin salto), tiempo coyote y buffer de salto. Incluye presets **Normal / Luna / Rápido / Pesado** y botón de valores originales. Se guardan en `levels.js` como `window.MICHI_CFG`.

**Pestaña Mundo → Física y ambiente del nivel (por nivel):**
- Multiplicador de **gravedad** y de **velocidad** (`gv`, `sv`).
- **Líquido**: ninguno / lava / agua mortal.
- **Quitar nubes**.
- **Carteles de ayuda**: edítalos como texto (`columna|TEXTO`, una línea por cartel).

**Probar desde aquí (`P` o el icono de mira):** lanza el juego en el objeto seleccionado, o en el centro de la vista si no hay ninguno. También al reaparecer. Ideal para probar el final de un nivel largo sin recorrerlo.

Cambios en el motor: `game.js` lee `MICHI_CFG` y los campos `gv`/`sv` por nivel; `index.html?nivel=N&x=PX&y=PY` arranca en esa posición.

---

## ➕ Más funciones (v3)
**Motor**
- **Doble salto** (pestaña Juego → *Saltos extra* 0–3 y *Fuerza extra*). Por defecto está en 0, así que el juego se siente igual hasta que lo actives.
- **Modo dios** y **cámara lenta** solo para pruebas: `index.html?nivel=N&god=1&ts=0.5`. No se incluyen en el HTML para compartir.

**Editor**
- **Opciones de prueba** (pestaña Juego): modo dios y velocidad ¼× / ½× / 1× / 2× al pulsar *Probar* o *Probar desde aquí*.
- **Resumen del nivel** (pestaña Mundo): cuenta peces, enemigos, pinchos, resortes, checkpoints y bloques, y avisa de problemas (sin inicio, sin meta, nivel largo sin checkpoint, sin peces, meta antes del inicio).
- **Duplicar / copiar nivel**: si hay hueco crea una copia; con los 15 niveles ocupados te deja elegir otro nivel para reemplazarlo con una copia del actual (conserva el nombre del destino). No se puede deshacer.

## 🌲 Arreglos de árboles (v3.1)
- Las miniaturas del **árbol** (Inspector, paleta Decorado y lista de Capas) ahora usan el sprite real del nivel (nieve, volcán, cielo...) en vez de un pino verde fijo.
- **Temas visuales**: se aplican desde una copia de los temas originales. Antes, aplicar un tema a un nivel pisaba sus propios colores y «Montaña nevada» ya no se podía recuperar hasta recargar el editor.
- El motor guarda los árboles teñidos por sus colores y no solo por el nombre del nivel, así que al cambiar de tema se repintan bien.

---

## 📱 UI móvil blanca pixel art (v4)
- **Estilo nuevo**: paneles, botones y HUD en pixel art **blanco translúcido** (borde blanco con esquinas cortadas, relleno suave, **sin blur**). Títulos y textos en blanco con sombra suave para leerse sobre cualquier tema.
- **Partículas blancas**: destellos flotando en menús y botones, ráfaga al pulsar cualquier botón (canvas y controles táctiles), brillo que barre el botón seleccionado y chispas en el título.
- **Controles táctiles**: flechas y salto en pixel art, más grandes (se adaptan a la altura del teléfono), zonas seguras (notch) respetadas, multitáctil (moverse + saltar a la vez).
- **Botón de pantalla completa** (Android/PC): bloquea la orientación horizontal. En iPhone no existe y se oculta solo.
- **Vertical**: el juego sigue jugable; los botones de pausa/sonido bajan debajo del juego y aparece un aviso animado para girar el teléfono.
- Código: `ui()`, `gbox()`, `tx()` y `drawUP()` en `game.js`; estilos y partículas de los controles en `index.html`.
- `michi-aventura.html` ya está regenerado con todo esto.

## 📦 Versión Android (APK)
En `android/` hay un proyecto Gradle + Java 17 que empaqueta el juego como APK. Lee `android/LEEME-APK.md` (se puede compilar en GitHub sin instalar nada).

## 🧙 Skin BRUJITO
Nueva skin (300 peces) al final de la tienda: gatito violeta oscuro de ojos verdes con gorro de bruja y chispas lila. Las skins con `hat` en `SKD` dibujan el sprite `WHAT` sobre la cabeza.
