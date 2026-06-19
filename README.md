# Lele Creative Studio Website

Proyecto web responsive creado con HTML5, CSS3 y JavaScript.

## Cómo abrirlo

1. Descomprime el ZIP.
2. Abre la carpeta `lele-creative-studio` en Visual Studio Code.
3. Abre `index.html` en el navegador.

Recomendado: instala la extensión **Live Server** en VS Code y usa **Open with Live Server**.

## Archivos principales

- `index.html`: estructura del sitio.
- `styles.css`: estilos, responsive design y animaciones.
- `script.js`: menú móvil, carousels y animaciones.
- `assets/logo.jpg`: logo de la marca.

## Reemplazar imágenes de proyectos

Busca en `index.html` bloques como:

```html
<div class="media-placeholder pink">Project Visual 01</div>
```

Y reemplázalos por:

```html
<img src="assets/nombre-imagen.jpg" alt="Project visual" class="project-image">
```

Para videos:

```html
<video controls class="project-video">
  <source src="assets/video.mp4" type="video/mp4">
</video>
```
