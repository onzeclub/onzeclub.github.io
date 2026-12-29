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

## Cambiar precios

En `produtos.js`, arriba de todo: `preco` es el de las camisetas actuales y `precoRetro` el de todas las retrô.
Si una camiseta tiene un precio distinto, agregale una línea en su bloque: `preco: 179.90,`.
Si cambia el precio más bajo, actualizá también los dos "A partir de R$ 144,90" del principio de `index.html` (es lo que se ve al compartir el link).

## Link directo a una camiseta

Cada camiseta tiene su propio link, que sirve para historias o para responder un DM:
`https://<dirección-de-la-página>/#camisa-<id>`, por ejemplo `#camisa-flamengo-i-2026`.

## Cómo funciona "Comprar pelo Instagram"

Instagram no permite abrir un mensaje directo con el texto ya escrito. Por eso el botón hace dos cosas a la vez: copia el mensaje y abre el direct de @onze.11club. El cliente solo tiene que pegarlo y enviarlo. Un ejemplo de mensaje:

> Boa tarde! Tenho interesse na Camisa I do Flamengo (temporada 2026), tamanho G. Ainda tem disponível?

El saludo cambia solo según la hora: Bom dia, Boa tarde o Boa noite.

## Textos de Dúvidas, garantías y política

Están en `index.html`:

- **Perguntas frequentes:** buscá `sanfona__item`. Cada pregunta es un bloque; para agregar una, copiá un bloque entero y cambiá el texto y los `id` (`p-...` y `r-...`).
- **Garantías:** buscá `garantias`.
- **Política de troca e devolução:** buscá `politica__lista`.
- **Plazo de entrega:** aparece en tres lugares (preguntas, garantías y la ficha de cada camisa): buscá `15 dias`.
