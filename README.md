# Onze Club · Catálogo web

La página no necesita programas ni servidor: son archivos comunes (HTML, CSS y JS). Se publica sola en GitHub Pages cada vez que se guarda un cambio.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | La página (textos fijos: portada, tabla de talles, cómo comprar) |
| `produtos.js` | **Las camisetas.** Acá se agregan, sacan o cambian |
| `app.js` | Filtros, buscador, ficha de la camiseta y botón de compra |
| `estilo.css` | Colores, tipografías y diseño |
| `img/produtos/` | Fotos de las camisetas (cada una en 3 tamaños: normal, `-640` y `-160`) |
| `img/marca/` | Escudo, corona e ícono de la pestaña |

## Agregar una camiseta

1. Pasale las fotos a Claude y pedile que las prepare. Recorta el fondo y genera los 3 tamaños.
2. En `produtos.js`, copiá un bloque `{ ... }` y cambiá los datos. Las instrucciones están arriba de todo en ese archivo.
3. El menú de ligas, los contadores y el filtro Retrô se actualizan solos.

## Link directo a una camiseta

Cada camiseta tiene su propio link, que sirve para historias o para responder un DM:
`https://<dirección-de-la-página>/#camisa-<id>`, por ejemplo `#camisa-flamengo-i-2025`.

## Cómo funciona "Comprar pelo Instagram"

Instagram no permite abrir un mensaje directo con el texto ya escrito. Por eso el botón hace dos cosas a la vez: copia el mensaje y abre el direct de @onze.11club. El cliente solo tiene que pegarlo y enviarlo. Un ejemplo de mensaje:

> Boa tarde! Tenho interesse na Camisa I do Flamengo (temporada 2025), tamanho G. Ainda tem disponível?

El saludo cambia solo según la hora: Bom dia, Boa tarde o Boa noite.
