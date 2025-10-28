Guía rápida para la plantilla de la tienda "Zapatillera"
===============================================

Archivos creados en esta carpeta:
- `index.html` — Plantilla HTML de la página principal.
- `styles.css` — Estilos básicos y responsive.
- `script.js` — Pequeño script para demo del carrito (contador y toast).

Añadir imágenes
---------------
Crea una carpeta `images/` en la misma carpeta y añade imágenes con estos nombres (o cambia los `src` en `index.html`):
- `hero_shoes.jpg` (imagen para el hero)
- `product_shoe_1.jpg`, `product_shoe_2.jpg`, `product_shoe_3.jpg` (imágenes de producto)

Recomendaciones:
- Usa imágenes optimizadas para web (máx. 1600 px de ancho para hero, 800 px para productos).
- Añade las atribuciones si las imágenes no son de tu autoría.

Personalizar productos
----------------------
Los productos están marcados como elementos `.card` con `data-*`:
- `data-id` — identificador del producto
- `data-name` — nombre mostrado
- `data-price` — precio en euros (punto decimal)

Puedes clonar/duplicar los bloques `.card` en `index.html` para añadir más productos.

Ejecutar / Ver
--------------
Abre `index.html` en tu navegador (doble clic o con PowerShell):
```powershell
Start-Process "c:\Users\Mañana\Desktop\Entornos\VSGit\entornos\index.html"
```

Mejoras sugeridas (opcionales)
------------------------------
- Añadir un lightbox para ver imágenes ampliadas.
- Implementar un carrito persistente (localStorage) con resumen y flujo de pago.
- Añadir un pequeño CMS o JSON para gestionar productos dinámicamente.

Si quieres, puedo:
- Preparar un JSON con 12 productos de ejemplo y actualizar `index.html` para cargarlos dinámicamente.
- Integrar un lightbox simple y persistencia de carrito en `localStorage`.
- Crear una versión con build (npm) y bundler si vas a escalar la tienda.