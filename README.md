# wannit · Landing

Landing estática basada en los diseños aportados, con la identidad actual de wannit.

HTML, CSS y JavaScript sin dependencias de ejecución ni compilación. Las fuentes y sus licencias están en `assets/fonts/`. Ilustraciones SVG originales creadas para la demo. Datos de la demo ficticios, separados de la colección real. No se incluyen datos personales de la wishlist.

## Desarrollo

Servir la carpeta con un servidor HTTP estático.

## Publicación

GitHub Pages desde la raíz de la rama `main`. URL: https://martinzg16.github.io/wannit/

La descarga incluye la extensión v0.12.1 para instalación manual en Chrome. No está publicada en Chrome Web Store.

Diseño actualizado con «Diseños Wannit v.0.1.zip»: movimientos del hero, símbolos de marca, revelado al entrar en pantalla, sección de listas e ilustraciones aprobadas. La web pública sigue siendo una landing. La creación y gestión de listas ocurre en el popup y la wishlist que abre la extensión; no requiere cuenta ni backend.


## Onboarding 0.9.5

Adaptación de los diseños «Onboardings»: descarga directa, guía de seis pasos con progreso local, ilustraciones de instalación, demo reversible de guardado y recorrido móvil para continuar en ordenador. La extensión incluye una bienvenida de tres pasos, acceso desde la ayuda y el popup, y primeros pasos en la colección vacía. El módulo onboarding.js y sus estilos se comparten entre ambas superficies; mantener sus copias sincronizadas al editar.

La bienvenida se abre solamente en una instalación nueva. No interrumpe las actualizaciones. Las escenas son ilustraciones, sin solicitudes de registro ni datos de ejemplo añadidos a la colección.

Instrucciones de instalación contrastadas con https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked

Vista previa: servir esta carpeta con un servidor HTTP estático. Publicar en GitHub Pages es un paso separado de compilar DEV.
