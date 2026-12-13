/*
  ONZE CLUB · Catálogo
  ------------------------------------------------------------
  Para agregar una camiseta: copiá un bloque { ... } y cambiá los datos.
  - id:        sin espacios ni acentos (se usa en el link: onze.../#camisa-<id>)
  - liga:      "Brasileirão", "La Liga", "Serie A", "Premier League",
               "Bundesliga", "Ligue 1", "Seleções" u "Outras ligas"
               (el menú lateral se arma solo con las ligas que tengan camisas)
  - linha:     "atual" o "retro"
  - fotos:     la primera es la principal; la segunda aparece al pasar el mouse.
               ajuste: "contain" = foto de estudio con fondo blanco
                       "cover"   = foto ambientada o detalle (llena el cuadro)
  - destaque:  true = aparece en la portada (ideal: 3)
  - busca:     otras palabras con las que la gente puede buscarla
  - artigo:    (opcional) "da" para nombres femeninos, ej. Seleção ("Camisa I da Seleção").
               Si no se pone, el mensaje usa "do" ("Camisa I do Flamengo").
*/
window.ONZE_CONFIG = {
  instagram: 'onze.11club',
  preco: 129.99,
  tamanhos: [
    { br: 'P',  intl: 'S'   },
    { br: 'M',  intl: 'M'   },
    { br: 'G',  intl: 'L'   },
    { br: 'GG', intl: 'XL'  },
    { br: 'G1', intl: '2XL' },
    { br: 'G2', intl: '3XL' },
    { br: 'G3', intl: '4XL' },
  ],
};

window.ONZE_PRODUTOS = [
  {
    id: 'flamengo-i-2025',
    clube: 'Flamengo',
    liga: 'Brasileirão',
    linha: 'atual',
    modelo: 'Camisa I',
    temporada: '2025',
    destaque: true,
    busca: ['mengão', 'mengao', 'fla', 'rubro-negro', 'adidas'],
    fotos: [
      { src: 'img/produtos/flamengo-1.webp', w: 687, h: 853, ajuste: 'contain', alt: 'Camisa I do Flamengo, frente' },
      { src: 'img/produtos/flamengo-2.webp', w: 699, h: 847, ajuste: 'contain', alt: 'Camisa I do Flamengo, costas' },
      { src: 'img/produtos/flamengo-3.webp', w: 910, h: 847, ajuste: 'cover',   alt: 'Escudo bordado e gola da camisa do Flamengo' },
    ],
  },
  {
    id: 'palmeiras-i-2025',
    clube: 'Palmeiras',
    liga: 'Brasileirão',
    linha: 'atual',
    modelo: 'Camisa I',
    temporada: '2025',
    destaque: true,
    busca: ['verdão', 'verdao', 'porco', 'puma'],
    fotos: [
      { src: 'img/produtos/palmeiras-1.webp', w: 718, h: 743, ajuste: 'contain', alt: 'Camisa I do Palmeiras, frente' },
      { src: 'img/produtos/palmeiras-2.webp', w: 895, h: 839, ajuste: 'contain', alt: 'Camisa I do Palmeiras, costas' },
      { src: 'img/produtos/palmeiras-3.webp', w: 920, h: 912, ajuste: 'cover',   alt: 'Escudo do Palmeiras bordado na camisa' },
    ],
  },
  {
    id: 'corinthians-i-2025',
    clube: 'Corinthians',
    liga: 'Brasileirão',
    linha: 'atual',
    modelo: 'Camisa I',
    temporada: '2025',
    destaque: false,
    busca: ['timão', 'timao', 'corintians', 'nike'],
    fotos: [
      { src: 'img/produtos/corinthians-1.webp', w: 518, h: 705, ajuste: 'contain', alt: 'Camisa I do Corinthians, frente' },
      { src: 'img/produtos/corinthians-2.webp', w: 742, h: 735, ajuste: 'cover',   alt: 'Escudo e gola da camisa do Corinthians' },
    ],
  },
  {
    id: 'barcelona-i-2025-26',
    clube: 'Barcelona',
    liga: 'La Liga',
    linha: 'atual',
    modelo: 'Camisa I',
    temporada: '2025/26',
    destaque: true,
    busca: ['barça', 'barca', 'fc barcelona', 'blaugrana', 'nike', 'espanha'],
    fotos: [
      { src: 'img/produtos/barcelona-1.webp', w: 590, h: 565, ajuste: 'contain', alt: 'Camisa I do Barcelona, frente' },
      { src: 'img/produtos/barcelona-2.webp', w: 562, h: 596, ajuste: 'contain', alt: 'Camisa I do Barcelona, costas' },
      { src: 'img/produtos/barcelona-3.webp', w: 602, h: 691, ajuste: 'cover',   alt: 'Camisa do Barcelona sobre um carro vermelho' },
    ],
  },
  {
    id: 'como-ii-2025-26',
    clube: 'Como',
    liga: 'Serie A',
    linha: 'atual',
    modelo: 'Camisa II',
    temporada: '2025/26',
    destaque: false,
    busca: ['como 1907', 'itália', 'italia', 'adidas', 'branca'],
    fotos: [
      { src: 'img/produtos/como-1.webp', w: 900, h: 1200, ajuste: 'cover', alt: 'Camisa II do Como, branca, no cabide' },
      { src: 'img/produtos/como-2.webp', w: 900, h: 1200, ajuste: 'cover', alt: 'Camisa II do Como vista de lado' },
      { src: 'img/produtos/como-3.webp', w: 900, h: 1200, ajuste: 'cover', alt: 'Escudo do Como e gola azul-marinho' },
    ],
  },
];
