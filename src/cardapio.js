import { fotos } from "./galeria.js";

export const WHATSAPP = "5511952752921";

export const CATEGORIAS = [
  { id: "todos", nome: "Todos" },
  { id: "chocolate", nome: "Massa de chocolate" },
  { id: "branca", nome: "Massa branca" },
  { id: "docinhos", nome: "Docinhos (cento)" },
  { id: "finos", nome: "Doces finos" },
  { id: "especial", nome: "Pedido especial" },
];

export const GRUPOS = {
  chocolate: { nome: "Massa de chocolate", rotulo: "Bolo de massa de chocolate", unidade: "kg" },
  branca: { nome: "Massa branca", rotulo: "Bolo de massa branca", unidade: "kg" },
  docinhos: { nome: "Docinhos (cento)", rotulo: "Docinho", unidade: "cento" },
  finos: { nome: "Doces finos", rotulo: "Doces finos", unidade: "cento" },
};

export const OBSERVACOES = [
  "Todos os valores dos bolos são calculados por quilo (R$/kg).",
  "Os docinhos são vendidos por cento.",
  "Cobertura dos bolos: chantilly.",
  "Decoração cobrada à parte.",
  "O pedido só será confirmado após o pagamento do sinal de 50% do valor.",
];

function montar(categoria, lista) {
  const unidade = GRUPOS[categoria].unidade;
  return lista.map(([nome, preco], i) => ({
    id: `${categoria}-${i + 1}`,
    categoria,
    nome,
    preco,
    unidade,
    // foto: { src: "/galeria/arquivo.webp", alt: "..." } -> aparece ao lado do item na lista
    foto: null,
  }));
}

export const ITENS_CARDAPIO = [
  ...montar("chocolate", [
    ["Brigadeiro", 75],
    ["Brigadeiro de maracujá", 72],
    ["Dois Amores", 75],
    ["Flocos", 74],
    ["Kinder Ovo", 82],
    ["Mousse de Alpino", 79],
    ["Mousse de chocolate", 75],
    ["Nata com Nutella", 80],
    ["Negresco", 73],
    ["Oreo", 78],
    ["Prestígio", 74],
    ["Sensação", 74],
    ["Sonho de Valsa", 75],
    ["Três Amores", 80],
  ]),
  ...montar("branca", [
    ["Abacaxi com coco", 75],
    ["Beijinho", 70],
    ["Beijinho com ameixa", 75],
    ["Goiabada com cream cheese", 72],
    ["Limão siciliano com geleia de frutas vermelhas", 75],
    ["Mousse de doce de leite com abacaxi", 75],
    ["Mousse de doce de leite com ameixa", 73],
    ["Mousse de doce de leite com amendoim", 70],
    ["Mousse de doce de leite com maracujá", 75],
    ["Mousse de doce de leite com morango", 75],
    ["Ninho com maracujá", 70],
    ["Ninho com morango", 83],
    ["Ninho com mousse de limão siciliano", 75],
    ["Ninho com Nutella", 80],
    ["Raffaello", 80],
  ]),
  ...montar("docinhos", [
    ["Beijinho", 140],
    ["Bicho de pé", 140],
    ["Brigadeiro", 140],
    ["Brigadeiro gourmet", 200],
    ["Brigadeiro salgado", 140],
    ["Churros", 140],
    ["Escondidinho de uva", 145],
    ["Mesclado", 140],
    ["Ninho", 140],
  ]),
  ...montar("finos", [["Doces finos", 250]]),
];

function pegar(nomes) {
  return nomes
    .map((nome) => fotos.find((f) => f.src === `/galeria/${nome}.webp`))
    .filter(Boolean);
}

// Fotos que aparecem acima da lista de cada categoria.
// Para trocar, use o nome do arquivo (sem .webp) que está em public/galeria.
export const FOTOS_CATEGORIA = {
  chocolate: pegar(["bolo-detalhes-dourados", "bolo-verde-flores", "bolo-topper-dourado", "bolo-abelhinhas"]),
  branca: pegar(["bolo-rosa-flores", "bolo-flores-rosa", "caixa-docinhos", "bolo-parabens"]),
  docinhos: pegar(["docinhos-maracuja", "diadasmaes", "docinhos-verdes", "kit-mae"]),
  finos: pegar(["escrito", "doces-finos1", "doces-finos2", "doce-embalado"]),
};
