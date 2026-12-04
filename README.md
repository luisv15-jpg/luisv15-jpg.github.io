# luisv15-jpg.github.io

Portafolio de Luis Abel Vasquez Medina, desarrollador full stack.

**En línea:** https://luisv15-jpg.github.io

## Estructura

```
index.html        contenido de la página
styles.css        estilos (escritorio y móvil)
main.js           animación de la trayectoria, menú lateral y año del pie
favicon.svg       ícono de la pestaña
404.html          página de error; además reenvía las rutas internas de la demo de Topitop
assets/img/       foto, capturas de proyectos e imagen para redes (og.png)
assets/CV_...pdf  CV para descargar
demos/topitop/    build de la tienda Topitop (React + Vite), sin backend
demos/velvet/     build de la tienda Velvet (export estático de Next.js), sin backend
demos/optimizador-cortes/         build de Despiece, optimizador de cortes de melamina
demos/editor-flujos-bot/          build del editor de flujos para chatbots
demos/visor-explain/              build del visor de planes de PostgreSQL
demos/comprobantes-electronicos/  build del emisor de comprobantes electrónicos (demo)
demos/sistema-turnos/             build del sistema de turnos con pantalla de llamado
```

Es HTML, CSS y JavaScript sin dependencias ni pasos de compilación. GitHub Pages publica la rama `main` tal como está.

## Cómo actualizarlo

- **Texto:** edita `index.html`.
- **Estilos o JavaScript:** al cambiar `styles.css` o `main.js`, sube el número de `?v=` con que los carga `index.html`, para que los navegadores no sigan usando la versión guardada en caché.
- **CV:** reemplaza `assets/CV_Luis_Abel_Vasquez_Medina.pdf` por la versión nueva con el mismo nombre.
- **Proyecto nuevo:** copia un bloque `<article class="feature">` o un `<li>` de la lista `.more` en `index.html`.
- **Imágenes:** la foto y cada captura tienen una versión reducida (`luis-280.jpg` y `<proyecto>-800.jpg`) que el navegador elige con `srcset`. Las capturas miden 1200 × 750 y la versión reducida 800 × 500. Si cambias una imagen, vuelve a generar también su versión reducida.

## Demos

Cada demo es la salida compilada de su repositorio, copiada aquí:

- **Topitop** ([TESIS-TOPITOP](https://github.com/luisv15-jpg/TESIS-TOPITOP)): compilar con la base `/demos/topitop/` y copiar el contenido de `dist/` en `demos/topitop/`. Es una app de una sola página: cuando alguien abre directamente una ruta interna, `404.html` la reenvía a la demo con `?ruta=…` y la demo la restaura.
- **Velvet** ([Proyectoaws-frontend](https://github.com/luisv15-jpg/Proyectoaws-frontend)): export estático con `basePath` `/demos/velvet` en modo demo (sin backend), copiando el contenido de `out/` en `demos/velvet/`. Cada página existe como archivo, así que no necesita el reenvío.
- **Despiece, editor de flujos, visor de EXPLAIN, comprobantes y turnos** ([optimizador-cortes](https://github.com/luisv15-jpg/optimizador-cortes), [editor-flujos-bot](https://github.com/luisv15-jpg/editor-flujos-bot), [visor-explain](https://github.com/luisv15-jpg/visor-explain), [comprobantes-electronicos](https://github.com/luisv15-jpg/comprobantes-electronicos), [sistema-turnos](https://github.com/luisv15-jpg/sistema-turnos)): cada repositorio ya compila con su `base` (`/demos/<repositorio>/`). Basta `npm run build` y reemplazar `demos/<repositorio>/` por el contenido de `dist/`. Funcionan sin servidor y, cuando tienen rutas, van por hash (`#/kiosko`), así que tampoco necesitan el reenvío.

## Verlo en local

`python3 -m http.server` (en Windows, `py -3 -m http.server`) y abre `http://localhost:8000`.

Las demos usan rutas que empiezan en la raíz del sitio (`/demos/...`), así que el servidor tiene que arrancar desde esta carpeta. El reenvío de `404.html` solo funciona en GitHub Pages.
