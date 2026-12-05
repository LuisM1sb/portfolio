# Luis Méndez · Fotografía

Portfolio de retrato y fotografía corporativa para `luismendez.photo`. Proyecto estático en React y Vite.

## Desarrollo local

Con Node.js 22.12 o posterior, desde esta carpeta:

```sh
npm install
npm run dev
```

`npm run build` genera el sitio en `dist/`. `npm run preview` permite revisar esa compilación en local.

## Fotografías y contacto

Las galerías se editan en `src/photos.js`. Cada foto tiene dos copias JPG de 640 y 1200 px de ancho en `public/fotos/`. Usa el mismo nombre base en ambas copias, registra las dimensiones de la versión de 1200 px y escribe un texto alternativo que describa la imagen. El orden del arreglo determina el orden de la galería.

La selección inicial usa `IMG_0192_1.jpg`, `IMG_0218.jpg` y `IMG_0184.jpg`. La sección Corporativa espera su selección. El correo de contacto se puede agregar en `contactEmail`.
