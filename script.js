const artworks = [
  {
    title: "Forma e Silêncio",
    price: "R$ 1.200",
    image: "https://picsum.photos/600/600?random=41",
    alt: "Obra abstrata em preto e branco"
  },
  {
    title: "Espaço Negativo",
    price: "R$ 980",
    image: "https://picsum.photos/600/600?random=42",
    alt: "Composição minimalista em alto contraste"
  },
  {
    title: "Ritmo Urbano",
    price: "R$ 1.450",
    image: "https://picsum.photos/600/600?random=43",
    alt: "Fotografia urbana em preto e branco"
  },

  /* === Novos quadros === */

  {
    title: "Contraponto",
    price: "R$ 1.100",
    image: "https://picsum.photos/600/600?random=44",
    alt: "Contraste de formas geométricas em preto e branco"
  },
  {
    title: "Horizonte Fragmentado",
    price: "R$ 1.380",
    image: "https://picsum.photos/600/600?random=45",
    alt: "Paisagem abstrata em tons escuros"
  },
  {
    title: "Silhueta",
    price: "R$ 890",
    image: "https://picsum.photos/600/600?random=46",
    alt: "Figura em sombra com fundo minimalista"
  },
  {
    title: "Geometria Noturna",
    price: "R$ 1.260",
    image: "https://picsum.photos/600/600?random=47",
    alt: "Composição geométrica inspirada em arquitetura"
  },
  {
    title: "Intervalo",
    price: "R$ 940",
    image: "https://picsum.photos/600/600?random=48",
    alt: "Espaços vazios e linhas sutis em preto e branco"
  },
  {
    title: "Matéria Escura",
    price: "R$ 1.520",
    image: "https://picsum.photos/600/600?random=49",
    alt: "Textura abstrata com predominância de preto"
  },
  {
    title: "Verticalidade",
    price: "R$ 1.070",
    image: "https://picsum.photos/600/600?random=50",
    alt: "Linhas verticais em composição minimalista"
  },
  {
    title: "Reflexo Urbano",
    price: "R$ 1.330",
    image: "https://picsum.photos/600/600?random=51",
    alt: "Reflexos arquitetônicos em preto e branco"
  },
  {
    title: "Tensão",
    price: "R$ 1.190",
    image: "https://picsum.photos/600/600?random=52",
    alt: "Composição abstrata com contraste intenso"
  },
  {
    title: "Vazio Controlado",
    price: "R$ 860",
    image: "https://picsum.photos/600/600?random=53",
    alt: "Minimalismo extremo com amplo espaço negativo"
  },
  {
    title: "Estrutura",
    price: "R$ 1.410",
    image: "https://picsum.photos/600/600?random=54",
    alt: "Formas estruturais inspiradas em design industrial"
  }
];

const gallery = document.getElementById("gallery");

for (const item of artworks) {
  const card = document.createElement("article");
  card.className = "card";

  card.innerHTML = `
    <img src="${item.image}" alt="${item.alt}" loading="lazy">
    <div class="card-content">
      <h3>${item.title}</h3>
      <div class="price">${item.price}</div>
    </div>
  `;

  gallery.appendChild(card);
}
