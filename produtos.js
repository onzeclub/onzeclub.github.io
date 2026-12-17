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
  preco: 134.90,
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
    id: 'flamengo-i-2026',
    clube: 'Flamengo',
    liga: 'Brasileirão',
    linha: 'atual',
    modelo: 'Camisa I',
    temporada: '2026',
    destaque: true,
    busca: ['mengão', 'mengao', 'fla', 'rubro-negro', 'adidas'],
    fotos: [
      { src: 'img/produtos/flamengo-1.webp', w: 687, h: 853, ajuste: 'contain', alt: 'Camisa I do Flamengo, frente' },
      { src: 'img/produtos/flamengo-2.webp', w: 699, h: 847, ajuste: 'contain', alt: 'Camisa I do Flamengo, costas' },
      { src: 'img/produtos/flamengo-escudo.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Escudo do Flamengo bordado, com a estrela dourada' },
      { src: 'img/produtos/flamengo-gola.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Gola polo preta e vermelha da camisa do Flamengo' },
      { src: 'img/produtos/flamengo-logo.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Logo da adidas bordado na faixa vermelha' },
    ],
  },
  {
    id: 'palmeiras-i-2026',
    clube: 'Palmeiras',
    liga: 'Brasileirão',
    linha: 'atual',
    modelo: 'Camisa I',
    temporada: '2026',
    destaque: true,
    busca: ['verdão', 'verdao', 'porco', 'puma'],
    fotos: [
      { src: 'img/produtos/palmeiras-frente.webp', w: 1000, h: 1000, ajuste: 'cover',  alt: 'Camisa I do Palmeiras no manequim, frente' },
      { src: 'img/produtos/palmeiras-costas.webp', w: 1000, h: 1000, ajuste: 'cover',  alt: 'Camisa I do Palmeiras no manequim, costas' },
      { src: 'img/produtos/palmeiras-patrocinio.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Escudo do Palmeiras, logo da Puma e patrocínio' },
      { src: 'img/produtos/palmeiras-gola.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Gola listrada e escudo do Palmeiras' },
    ],
  },
  {
    id: 'corinthians-i-2026',
    clube: 'Corinthians',
    liga: 'Brasileirão',
    linha: 'atual',
    modelo: 'Camisa I',
    temporada: '2026',
    destaque: false,
    busca: ['timão', 'timao', 'corintians', 'nike'],
    fotos: [
      { src: 'img/produtos/corinthians-1.webp', w: 518, h: 705, ajuste: 'contain', alt: 'Camisa I do Corinthians, frente' },
      { src: 'img/produtos/corinthians-2.webp', w: 742, h: 735, ajuste: 'cover',   alt: 'Escudo e gola da camisa do Corinthians' },
    ],
  },
  {
    id: 'barcelona-i-2026',
    clube: 'Barcelona',
    liga: 'La Liga',
    linha: 'atual',
    modelo: 'Camisa I',
    temporada: '2026',
    destaque: true,
    busca: ['barça', 'barca', 'fc barcelona', 'blaugrana', 'nike', 'espanha'],
    fotos: [
      { src: 'img/produtos/barcelona-1.webp', w: 590, h: 565, ajuste: 'contain', alt: 'Camisa I do Barcelona, frente' },
      { src: 'img/produtos/barcelona-2.webp', w: 562, h: 596, ajuste: 'contain', alt: 'Camisa I do Barcelona, costas' },
      { src: 'img/produtos/barcelona-escudo.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Escudo do Barcelona na camisa listrada' },
      { src: 'img/produtos/barcelona-logo.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Logo da Nike dourado bordado' },
    ],
  },
  {
    id: 'como-ii-2026',
    clube: 'Como',
    liga: 'Serie A',
    linha: 'atual',
    modelo: 'Camisa II',
    temporada: '2026',
    destaque: false,
    busca: ['como 1907', 'itália', 'italia', 'adidas', 'branca'],
    fotos: [
      { src: 'img/produtos/como-1.webp', w: 900, h: 1200, ajuste: 'cover', alt: 'Camisa II do Como, branca, no cabide' },
      { src: 'img/produtos/como-2.webp', w: 900, h: 1200, ajuste: 'cover', alt: 'Camisa II do Como vista de lado' },
      { src: 'img/produtos/como-3.webp', w: 900, h: 1200, ajuste: 'cover', alt: 'Escudo do Como e gola azul-marinho' },
    ],
  },
  {
    id: 'santos-ii-2026',
    clube: 'Santos',
    liga: 'Brasileirão',
    linha: 'atual',
    modelo: 'Camisa II',
    temporada: '2026',
    destaque: false,
    busca: ['peixe', 'santástico', 'umbro', 'listrada', 'alvinegro'],
    fotos: [
      { src: 'img/produtos/santos-1.webp', w: 614, h: 784, ajuste: 'contain', alt: 'Camisa II do Santos, frente' },
      { src: 'img/produtos/santos-2.webp', w: 384, h: 558, ajuste: 'contain', alt: 'Camisa II do Santos, costas' },
      { src: 'img/produtos/santos-3.webp', w: 601, h: 601, ajuste: 'cover',  alt: 'Escudo do Santos bordado na camisa' },
    ],
  },
  {
    id: 'real-madrid-iii-2026-27',
    clube: 'Real Madrid',
    liga: 'La Liga',
    linha: 'atual',
    modelo: 'Camisa III',
    temporada: '2026/27',
    destaque: false,
    busca: ['real', 'madrid', 'merengue', 'adidas', 'verde', 'espanha'],
    fotos: [
      { src: 'img/produtos/realmadrid-1.webp', w: 691, h: 856, ajuste: 'contain', alt: 'Camisa III do Real Madrid, verde, frente' },
      { src: 'img/produtos/realmadrid-2.webp', w: 670, h: 853, ajuste: 'contain', alt: 'Camisa III do Real Madrid, costas' },
      { src: 'img/produtos/realmadrid-3.webp', w: 904, h: 892, ajuste: 'cover',  alt: 'Escudo do Real Madrid e patrocínio na camisa verde' },
    ],
  },
  {
    id: 'bayern-i-2026-27',
    clube: 'Bayern de Munique',
    liga: 'Bundesliga',
    linha: 'atual',
    modelo: 'Camisa I',
    temporada: '2026/27',
    destaque: false,
    busca: ['bayern', 'munique', 'munchen', 'münchen', 'alemanha', 'adidas', 'vermelha'],
    fotos: [
      { src: 'img/produtos/bayern-frente.webp', w: 1000, h: 1000, ajuste: 'cover',  alt: 'Camisa I do Bayern de Munique no manequim, frente' },
      { src: 'img/produtos/bayern-costas.webp', w: 1000, h: 1000, ajuste: 'cover',  alt: 'Camisa I do Bayern de Munique no manequim, costas' },
      { src: 'img/produtos/bayern-escudo.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Escudo do Bayern com cinco estrelas douradas' },
      { src: 'img/produtos/bayern-logo.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Logo da adidas bordado na camisa vermelha' },
    ],
  },
  {
    id: 'brasil-i-2026',
    clube: 'Brasil',
    liga: 'Seleções',
    linha: 'atual',
    modelo: 'Camisa I',
    temporada: '2026',
    destaque: false,
    busca: ['seleção', 'selecao', 'seleção brasileira', 'canarinho', 'cbf', 'nike', 'amarela', 'copa'],
    fotos: [
      { src: 'img/produtos/brasil-1.webp', w: 492, h: 623, ajuste: 'cover',  alt: 'Camisa I do Brasil, amarela, no cabide' },
      { src: 'img/produtos/brasil-2.webp', w: 282, h: 428, ajuste: 'contain', alt: 'Camisa I do Brasil, costas' },
      { src: 'img/produtos/brasil-3.webp', w: 554, h: 554, ajuste: 'cover',  alt: 'Escudo da CBF bordado na camisa amarela' },
    ],
  },
  {
    id: 'argentina-i-2026',
    clube: 'Argentina',
    liga: 'Seleções',
    linha: 'atual',
    modelo: 'Camisa I',
    temporada: '2026',
    artigo: 'da',
    destaque: false,
    busca: ['afa', 'albiceleste', 'messi', 'adidas', 'copa'],
    fotos: [
      { src: 'img/produtos/argentina-1.webp', w: 624, h: 786, ajuste: 'contain', alt: 'Camisa I da Argentina, frente' },
      { src: 'img/produtos/argentina-2.webp', w: 425, h: 577, ajuste: 'contain', alt: 'Camisa I da Argentina, costas' },
      { src: 'img/produtos/argentina-3.webp', w: 591, h: 596, ajuste: 'cover',  alt: 'Escudo da AFA com três estrelas' },
    ],
  },
  {
    id: 'espanha-ii-2026',
    clube: 'Espanha',
    liga: 'Seleções',
    linha: 'atual',
    modelo: 'Camisa II',
    temporada: '2026',
    artigo: 'da',
    destaque: false,
    busca: ['espanha', 'españa', 'espana', 'la roja', 'adidas', 'branca', 'copa'],
    fotos: [
      { src: 'img/produtos/espanha-1.webp', w: 623, h: 798, ajuste: 'contain', alt: 'Camisa II da Espanha, branca, frente' },
      { src: 'img/produtos/espanha-2.webp', w: 430, h: 590, ajuste: 'contain', alt: 'Camisa II da Espanha, costas' },
      { src: 'img/produtos/espanha-escudo.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Escudo da Espanha em grená sobre a camisa branca' },
      { src: 'img/produtos/espanha-logo.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Trevo da adidas e a textura do tecido' },
    ],
  },
  {
    id: 'franca-ii-2026',
    clube: 'França',
    liga: 'Seleções',
    linha: 'atual',
    modelo: 'Camisa II',
    temporada: '2026',
    artigo: 'da',
    destaque: false,
    busca: ['frança', 'franca', 'france', 'les bleus', 'nike', 'verde-água', 'copa'],
    fotos: [
      { src: 'img/produtos/franca-1.webp', w: 386, h: 534, ajuste: 'contain', alt: 'Camisa II da França, verde-água, frente' },
      { src: 'img/produtos/franca-2.webp', w: 388, h: 534, ajuste: 'contain', alt: 'Camisa II da França, costas' },
      { src: 'img/produtos/franca-escudo.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Escudo da França com o galo e duas estrelas' },
      { src: 'img/produtos/franca-logo.webp', w: 860, h: 860, ajuste: 'cover',  alt: 'Logo da Nike na camisa verde-água' },
    ],
  },
  {
    id: 'santos-ii-2012',
    clube: 'Santos',
    liga: 'Brasileirão',
    linha: 'retro',
    modelo: 'Camisa II',
    temporada: '2012',
    destaque: false,
    busca: ['peixe', 'retrô', 'retro', 'centenário', 'centenario', 'nike', 'azul', 'bmg'],
    fotos: [
      { src: 'img/produtos/santos2012-frente.webp', w: 787, h: 790, ajuste: 'cover', alt: 'Camisa II retrô do Santos 2012, azul, no manequim, frente' },
      { src: 'img/produtos/santos2012-costas.webp', w: 787, h: 787, ajuste: 'cover', alt: 'Camisa II retrô do Santos 2012, costas' },
      { src: 'img/produtos/santos2012-escudo.webp', w: 860, h: 854, ajuste: 'cover', alt: 'Escudo do Santos com o bordado do centenário 1912–2012' },
      { src: 'img/produtos/santos2012-patrocinio.webp', w: 860, h: 856, ajuste: 'cover', alt: 'Patrocínio Banco BMG na camisa azul do Santos' },
    ],
  },
  {
    id: 'milan-iii-2007',
    clube: 'Milan',
    liga: 'Serie A',
    linha: 'retro',
    modelo: 'Camisa III',
    temporada: '2007',
    destaque: false,
    busca: ['ac milan', 'rossoneri', 'retrô', 'retro', 'itália', 'italia', 'adidas', 'preta', 'bwin'],
    fotos: [
      { src: 'img/produtos/milan2007-frente.webp', w: 772, h: 776, ajuste: 'cover', alt: 'Camisa III retrô do Milan 2007, preta, no manequim, frente' },
      { src: 'img/produtos/milan2007-costas.webp', w: 786, h: 785, ajuste: 'cover', alt: 'Camisa III retrô do Milan 2007, costas' },
      { src: 'img/produtos/milan2007-escudo.webp', w: 853, h: 860, ajuste: 'cover', alt: 'Escudo do Milan com a estrela dourada' },
      { src: 'img/produtos/milan2007-manga.webp', w: 860, h: 860, ajuste: 'cover', alt: 'Manga preta com as três listras vermelhas' },
    ],
  },
];
