# Sistema de Registro

Pequeño sitio estático para registrar y gestionar juegos. Incluye una página de inicio y una de contacto.

Estado: En construcción

## Estructura del proyecto

- [index.html](index.html) — Página principal.
- [contacto.html](contacto.html) — Página de contacto.
- [app.js](app.js) — JavaScript de comportamiento (fecha en footer y navegación activa).
- [styles.css](styles.css) — Estilos CSS.

## Requisitos

No requiere servidor ni dependencias para funcionar como sitio estático. Para desarrollo local opcionalmente puedes usar Node o Python para servir archivos estáticos.

## Ejecutar localmente

Abrir directamente [index.html](index.html) en el navegador, o ejecutar un servidor simple desde la carpeta del proyecto:

Usando Python 3:

```sh
python3 -m http.server 8000
# luego abrir http://localhost:8000
```
