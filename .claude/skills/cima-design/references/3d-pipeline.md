# Pipeline 3D, video y Rive

Originales en `design/assets/` (nunca se sirven). Servidos en `frontend/public/assets/{3d,rive,video}/`.

## Escenas 3D (Blender → web)

1. Modelar en Blender con pocos polígonos; la belleza viene de la luz y el material. Fuentes en `design/assets/blender/`.
2. Hornear la iluminación en texturas (bake).
3. Exportar glTF binario a `design/assets/blender/export/<nombre>.glb`.
4. Comprimir hacia la carpeta servida:
   `gltf-transform optimize design/assets/blender/export/<nombre>.glb frontend/public/assets/3d/<nombre>.glb --compress meshopt --texture-compress webp`
5. Presupuesto: ≤ 2 MB por escena, ≤ 50 000 triángulos, texturas ≤ 2048 px. Instrumento ≤ 400 KB.
6. Componente con `gltfjsx` en `frontend/src/experience/scenes/`, cargado con `next/dynamic` y `ssr: false`.
7. Carga diferida después del contenido principal, con póster mientras tanto.
8. Hasta que haya modelos reales: escenas procedurales (geometría y shaders) marcadas con `// TODO: modelo final`.

## Respaldo

En equipos lentos (`navigator.hardwareConcurrency`, `deviceMemory` o FPS bajos con el monitor de drei) y con `prefers-reduced-motion`:

- Video en bucle `.webm` (AV1 o VP9) + `.mp4` (H.264), ≤ 3 MB, sin audio, en `frontend/public/assets/video/`. El render maestro queda en `design/assets/blender/`.
- O el póster AVIF/WebP.

## Rive

- Archivo editable en `design/assets/rive/`; el `.riv` de producción en `frontend/public/assets/rive/`.
- Componente en `frontend/src/experience/rive/` con `@rive-app/react-canvas`, solo cliente, con SVG estático de respaldo (`atoms/Avatar`).
- El Rive del avatar es el **primer asset que se encarga** a un artista.
