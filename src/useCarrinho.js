import { useState, useEffect } from "react";
import { passoDe } from "./util.js";

const CHAVE = "tia-nane-carrinho-v2";

function lerSalvo() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    const lista = bruto ? JSON.parse(bruto) : [];
    if (!Array.isArray(lista)) return [];
    return lista.filter(
      (i) => i && typeof i.id === "string" && typeof i.nome === "string" && Number.isFinite(i.quantidade)
    );
  } catch {
    return [];
  }
}

export function useCarrinho() {
  const [itens, setItens] = useState(lerSalvo);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(itens));
    } catch {
      // sem armazenamento no navegador: o carrinho continua funcionando enquanto a página estiver aberta
    }
  }, [itens]);

  function adicionar(item, quantidade) {
    setItens((atual) => {
      const existe = atual.find((i) => i.id === item.id);
      if (existe) {
        return atual.map((i) => (i.id === item.id ? { ...i, quantidade: i.quantidade + quantidade } : i));
      }
      return [
        ...atual,
        { id: item.id, nome: item.nome, grupo: item.grupo, preco: item.preco, unidade: item.unidade, quantidade },
      ];
    });
  }

  function adicionarEspecial(texto) {
    setItens((atual) => [
      ...atual,
      {
        id: `especial-${Date.now()}`,
        nome: "Pedido especial",
        grupo: "",
        detalhe: texto,
        preco: null,
        unidade: "",
        quantidade: 1,
        especial: true,
      },
    ]);
  }

  function alterarQuantidade(id, delta) {
    setItens((atual) =>
      atual
        .map((i) => (i.id === id && !i.especial ? { ...i, quantidade: i.quantidade + delta * passoDe(i.unidade) } : i))
        .filter((i) => i.especial || i.quantidade >= 1)
    );
  }

  function remover(id) {
    setItens((atual) => atual.filter((i) => i.id !== id));
  }

  function limpar() {
    setItens([]);
  }

  const total = itens.reduce((soma, i) => (i.preco !== null ? soma + i.preco * i.quantidade : soma), 0);
  const temEspecial = itens.some((i) => i.preco === null);

  return { itens, total, temEspecial, adicionar, adicionarEspecial, alterarQuantidade, remover, limpar };
}
