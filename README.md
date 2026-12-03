# El museo de las cosas simples

Una web para montar una exposición con las cosas de tu vida. Se instala en el móvil como una app y funciona sin conexión.

Gira una ruleta de emociones, reúne cosas que te lleven a ella (una foto, un audio, un enlace, unas palabras), elige entre tres y siete, ordénalas, escribe un texto y míralas colgadas con marco y cartela. Al final se genera un cartel para compartir.

Proyecto de clase del Máster en Investigación en Prácticas Artísticas y Visuales (asignatura Arte, Interfaz y Nuevos Medios). Las decisiones de diseño, con su fecha y su porqué, están en [DECISIONES.md](DECISIONES.md).

## Qué hay en esta carpeta

```
index.html            la única página; las pantallas cambian dentro de ella
manifest.webmanifest  hace que se pueda instalar
sw.js                 hace que funcione sin conexión
datos/preguntas.json  las preguntas de cierre (se editan sin tocar el código)
iconos/               el logo (dibujo de la autora) y sus iconos; en originales/ están los dibujos completos
favicon.ico           el icono de la pestaña del navegador
obras/                las imágenes de las obras de museo
DECISIONES.md         el diario de decisiones de diseño
```

No hay que compilar nada: es HTML y JavaScript a mano, y GitHub Pages lo sirve tal cual.

## Publicarla en GitHub Pages

1. En [github.com](https://github.com) pulsa **New** (repositorio nuevo). Ponle un nombre, por ejemplo `museo-cosas-simples`, márcalo como **Public** y pulsa **Create repository**.
2. Sube los archivos. GitHub solo deja subir unos cien de una vez, así que la app viene también en dos tandas, `tanda-1` y `tanda-2`, con las carpetas ya colocadas:
   - En el repositorio vacío pulsa **uploading an existing file**. Abre la carpeta `tanda-1`, selecciona **todo lo que hay dentro** y arrástralo a la página. Espera a que termine de cargar y pulsa **Commit changes**.
   - Después pulsa **Add file** → **Upload files**. Haz lo mismo con el contenido de `tanda-2` y pulsa **Commit changes**.
3. Activa Pages: **Settings** → **Pages** → en *Source* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y pulsa **Save**.
4. Espera uno o dos minutos. Arriba, en esa misma página, aparece la dirección:
   `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`

Todas las rutas son relativas, así que funciona igual en `/museo-cosas-simples/` que en cualquier otra carpeta.

## Instalarla en el móvil

**Android (Chrome).** Abre la dirección. Pulsa el menú de los tres puntos y elige **Instalar aplicación** (o **Añadir a la pantalla de inicio**).

**iPhone (Safari).** Abre la dirección en **Safari** (en otros navegadores no aparece la opción). Pulsa el botón **Compartir** y elige **Añadir a pantalla de inicio**.

La primera vez hace falta conexión. Después, la página y las obras que ya hayas visto se abren sin ella.

## Cambiar las preguntas

Las preguntas de cierre están en `datos/preguntas.json`. Se pueden editar desde la propia web de GitHub (lápiz) sin tocar el código. Cada pregunta tiene:

- `clave`: un nombre interno, sin espacios ni tildes.
- `texto`: lo que se ve. Admite `{laC}` (la tristeza), `{deC}` (de la tristeza) y `{C}` (tristeza), que se sustituyen por la emoción de la persona.
- `ayuda`: la frase de ejemplo que sale en la casilla.
- `base`: de dónde sale la idea. No se muestra.

Los cambios se ven al recargar. Si falta el archivo, la app usa las mismas preguntas que lleva dentro.

## Cuando cambies algo de la app

Si cambias `index.html` u otro archivo, sube el número de `VERSION` en `sw.js` (de `v1` a `v2`). Así los móviles que ya la tienen recogen la versión nueva.

## Qué sale del móvil

- Las exposiciones, fotos, audios y vídeos se guardan solo en el móvil de cada persona, en el almacenamiento del navegador. No se sube nada.
- Al abrir la app se piden las letras a Google Fonts.
- Si una pieza es una publicación de Instagram o de TikTok, se carga el visor oficial de esa plataforma, que pertenece a ella. Solo ocurre cuando esa pieza se enseña.
- **Nuestro museo** es hoy una versión de ejemplo: las piezas de muestra son inventadas y lo que se dona se queda en el móvil. Para que dos personas compartan obras de verdad hace falta un servidor.

## Qué falta

- Un servidor para Nuestro museo, con revisión antes de que algo sea visible.
- Buscar en los museos en directo (hoy las obras vienen dentro de la app).
- Compartir desde el menú de Android y copia de seguridad en un archivo.
- El visor de TikTok no se ha podido probar.

## Obras de museo

Las imágenes proceden de las colecciones de acceso abierto (dominio público, CC0) del [Art Institute of Chicago](https://www.artic.edu) y del [Cleveland Museum of Art](https://www.clevelandart.org). Cada cartela enlaza con la ficha de la obra en su museo.
