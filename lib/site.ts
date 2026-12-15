import fotos from "./fotos.json";

export const WA_NUMBER = "5521995515124";
export const WA_DISPLAY = "(21) 99551-5124";
export const EMAIL = "contato.criamood@gmail.com";
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps/place/CriaMood/data=!4m2!3m1!1s0x0:0xedfd80bfcf9a4003?sa=X&ved=1t%3A2428&ictx=111";
export const INSTAGRAM_URL = "https://www.instagram.com/cria.mood";
export const SITE_URL = "https://www.criamood.com.br";
// Loja da Doxa (Nuvemshop). Quando ela mudar de endereço, é só trocar aqui.
export const DOXA_STORE_URL = "https://criamood.lojavirtualnuvem.com.br";

export const waLink = (msg: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

export const slugify = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Procura a foto pelo nome do produto (arquivo public/produtos/<nome-do-produto>.jpg)
export const fotoDe = (name: string): string | undefined => (fotos as Record<string, string>)[slugify(name)];

export type Product = { name: string; detail?: string; img?: string; price?: number };
export type Category = {
  slug: string; title: string; sub: string; intro: string; color: string; products: Product[];
};

// Preços de varejo exibidos como "a partir de": o valor final varia conforme a arte
// e é confirmado no orçamento pelo WhatsApp. Atacado não é exibido no site.
// Para usar foto, coloque o arquivo em /public/produtos/ e preencha img: "/produtos/arquivo.jpg"
export const categories: Category[] = [
  { slug: "canecas", title: "Canecas e xícaras", sub: "do clássico ao especial", color: "#f1f8c4",
    intro: "Canecas e xícaras personalizadas com a sua arte, foto ou frase.",
    products: [
      { name: "Caneca de porcelana", detail: "325 ml", price: 34.9 },
      { name: "Caneca Imperial", detail: "325 ml · consulte cores", price: 69.9 },
      { name: "Caneca mágica", detail: "325 ml", price: 49.9 },
      { name: "Caneca mágica com alça de coração", detail: "325 ml", price: 59.9 },
      { name: "Caneca com colher", detail: "325 ml", price: 54.9 },
      { name: "Caneca com alça e interior colorido", detail: "325 ml", price: 44.9 },
      { name: "Caneca coração branca", detail: "325 ml", price: 54.9 },
      { name: "Caneca preta com tarja branca", detail: "325 ml", price: 49.9 },
      { name: "Caneca interior cromado", detail: "325 ml", price: 59.9 },
      { name: "Caneca alça sport", detail: "325 ml", price: 54.9 },
      { name: "Caneca glitter", detail: "325 ml", price: 54.9 },
      { name: "Caneca perolada", detail: "325 ml", price: 54.9 },
      { name: "Caneca base glitter", detail: "325 ml", price: 54.9 },
      { name: "Xícara de cerâmica", detail: "180 ml", price: 34.9 },
      { name: "Xícara borda bronze", detail: "240 ml", price: 49.9 },
      { name: "Xícara de cerâmica com interior colorido", detail: "150 ml", price: 39.9 },
      { name: "Xícara mágica com pires", detail: "88 ml", price: 54.9 },
      { name: "Torre quarteto de xícaras", detail: "150 ml · suporte incluso", price: 109.9 },
      { name: "Pires branco de cerâmica", price: 10.9 },
    ] },
  { slug: "garrafas", title: "Garrafas e copos", sub: "térmicos e semitérmicos", color: "#d9f3f0",
    intro: "Garrafas, squeezes e copos térmicos com nome, frase ou arte.",
    products: [
      { name: "Garrafa térmica squeeze", detail: "650 ml · consulte cores", price: 119.9 },
      { name: "Garrafa térmica Fresh", detail: "650 ml", price: 119.9 },
      { name: "Garrafa squeeze térmica", detail: "900 ml", price: 129.9 },
      { name: "Garrafa térmica bicolor", detail: "500 ml", price: 89.9 },
      { name: "Copo jarra térmico", detail: "500 ml", price: 89.9 },
      { name: "Copo térmico com tampa e abridor", detail: "473 ml", price: 39.9 },
      { name: "Garrafa squeeze branca com bico dosador retrátil", detail: "500 ml", price: 44.9 },
      { name: "Squeeze tampa bolinha", detail: "600 ml", price: 44.9 },
      { name: "Garrafa squeeze branca", detail: "750 ml", price: 49.9 },
      { name: "Garrafa de vidro Ecoline", detail: "400 ml", price: 39.9 },
    ] },
  { slug: "camisetas", title: "Camisetas e ecobags", sub: "estampa do seu jeito", color: "#ffd9e2",
    intro: "Camisetas de algodão e de poliéster personalizadas, além de ecobags de algodão cru.",
    products: [
      { name: "Camiseta de algodão personalizada", detail: "consulte cores e tamanhos", price: 59.9 },
      { name: "Camiseta de poliéster personalizada", detail: "consulte cores e tamanhos", price: 34.9 },
      { name: "Ecobag de algodão cru personalizada", price: 39.9 },
    ] },
  { slug: "acessorios", title: "Acessórios", sub: "pequenos e muito pedidos", color: "#ffeaa8",
    intro: "Bottons, chaveiros e porta-cartão para lembranças e brindes.",
    products: [
      { name: "Bottons personalizados", detail: "25 mm, 35 mm e 55 mm", price: 3 },
      { name: "Chaveiro personalizado", detail: "25 mm", price: 7 },
      { name: "Porta-cartão com photocard", detail: "7 x 11 cm", price: 10 },
    ] },
  { slug: "casa", title: "Azulejos e quadros", sub: "para decorar", color: "#f6c79a",
    intro: "Azulejos decorativos e quadros em MDF, todos com suporte.",
    products: [
      { name: "Azulejo decorativo", detail: "10 x 10 cm · com suporte", price: 19.9 },
      { name: "Quadros em azulejo", detail: "vários tamanhos · com suporte", price: 19.9 },
      { name: "Quadro decorativo em MDF", detail: "10 x 10 cm · com suporte", price: 14.9 },
      { name: "Quadros em MDF", detail: "vários tamanhos · com suporte", price: 14.9 },
    ] },
  { slug: "kids", title: "Linha Kids", sub: "para os pequenos", color: "#c8e6b0",
    intro: "Garrafas e acessórios infantis com o nome da criança.",
    products: [
      { name: "Garrafa térmica Sport Pop", detail: "600 ml", price: 79.9 },
      { name: "Garrafa de alumínio Sport Pop", detail: "600 ml", price: 59.9 },
      { name: "Copo inox térmico Kawaii", detail: "500 ml", price: 74.9 },
      { name: "Garrafa inox térmica Baby Pop", detail: "700 ml", price: 89.9 },
      { name: "Toalha lavabo infantil", price: 14.9 },
    ] },
  { slug: "kits", title: "Kits especiais", sub: "para presentear", color: "#e6f6c8",
    intro: "Combinações prontas para dar um upgrade no presente.",
    products: [
      { name: "Kit caneca + pote com biscoitos", price: 54.9 },
      { name: "Kit garrafa térmica + quadro MDF", detail: "garrafa 650 ml + quadro 15 x 15 cm", price: 134.9 },
      { name: "Kit garrafa infantil + toalha lavabo", detail: "garrafa 600 ml", price: 69.9 },
      { name: "Lembrancinhas", detail: "peça um modelo sob medida" },
    ] },
  { slug: "corporativo", title: "Linha corporativa", sub: "para empresas", color: "#d9d4c4",
    intro: "Brindes com a marca da sua empresa. Quanto maior o pedido, melhor o valor.",
    products: [
      { name: "Copo térmico inox personalizado", detail: "360 ml", price: 39.9 },
      { name: "Agenda personalizada", detail: "380 folhas · 145 x 200 mm", price: 54.9 },
      { name: "Mousepad personalizado", detail: "21 x 25 cm", price: 14.9 },
      { name: "Bottons personalizados", detail: "valores por quantidade", price: 2.5 },
    ] },
];

export const menu = [
  { href: "/produtos/canecas", label: "Canecas" },
  { href: "/produtos/garrafas", label: "Garrafas" },
  { href: "/produtos/camisetas", label: "Camisetas" },
  { href: "/produtos/acessorios", label: "Acessórios" },
  { href: "/produtos/casa", label: "Casa" },
  { href: "/produtos/kids", label: "Kids" },
  { href: "/produtos/kits", label: "Kits" },
  { href: "/produtos/corporativo", label: "Corporativo" },
  { href: "/criaclick", label: "CriaClick" },
  { href: "/doxa", label: "Doxa" },
];

export const faq = [
  { q: "Quanto tempo leva?", a: "Em geral, de 3 a 5 dias após a aprovação da arte, dependendo do produto e da quantidade. O prazo do seu pedido é confirmado junto com o orçamento." },
  { q: "Posso aprovar a arte antes?", a: "Sim. Enviamos a prova da arte e só produzimos depois da sua confirmação." },
  { q: "Como recebo meu pedido?", a: "Enviamos pelos Correios para todo o Brasil. Em São Gonçalo, dependendo do local, a entrega pode ser por motoboy ou você pode retirar em Alcântara. O custo e a forma de entrega são combinados no orçamento." },
  { q: "Vocês atendem presencialmente onde?", a: "Presencialmente, somente em São Gonçalo, com retirada em Alcântara. Para outras cidades, o pedido é feito pelo WhatsApp e enviado pelos Correios." },
  { q: "Existe pedido mínimo?", a: "Para a maioria dos itens, você pode pedir uma única peça. Alguns itens corporativos e lembranças têm valores especiais por quantidade — consulte no WhatsApp." },
  { q: "Como pago?", a: "Aceitamos Pix e cartão de crédito por link de pagamento. No cartão, os juros da operadora são acrescentados ao valor. As condições são combinadas no pedido pelo WhatsApp." },
];
