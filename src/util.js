export function brl(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function normalizar(texto) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function passoDe(unidade) {
  return unidade === "kg" ? 0.5 : 1;
}

export function rotuloQtd(qtd, unidade) {
  if (unidade === "kg") return `${String(qtd).replace(".", ",")} kg`;
  if (unidade === "cento") return qtd === 1 ? "1 cento" : `${qtd} centos`;
  return String(qtd);
}

export function dataBR(iso) {
  return iso.split("-").reverse().join("/");
}
