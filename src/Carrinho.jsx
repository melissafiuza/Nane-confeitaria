import { useState, useEffect } from "react";
import "./Carrinho.css";
import { WHATSAPP } from "./cardapio.js";
import { brl, dataBR, rotuloQtd } from "./util.js";

function hojeISO() {
  const h = new Date();
  const mes = String(h.getMonth() + 1).padStart(2, "0");
  const dia = String(h.getDate()).padStart(2, "0");
  return `${h.getFullYear()}-${mes}-${dia}`;
}
const HOJE = hojeISO();

function Carrinho({ aberto, onFechar, itens, total, temEspecial, onQtd, onRemover, onLimpar, onIrCardapio }) {
  const [nome, setNome] = useState("");
  const [data, setData] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    if (!aberto) return;
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function aoTeclar(e) {
      if (e.key === "Escape") onFechar();
    }
    window.addEventListener("keydown", aoTeclar);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener("keydown", aoTeclar);
    };
  }, [aberto, onFechar]);

  if (!aberto) return null;

  const sinal = total * 0.5;

  function enviar(e) {
    e.preventDefault();
    if (itens.length === 0) return;

    const linhas = itens.map((i) => {
      if (i.especial) return `• Pedido especial: ${i.detalhe} — valor a combinar`;
      return `• ${rotuloQtd(i.quantidade, i.unidade)} — ${i.grupo}: ${i.nome} (${brl(i.preco * i.quantidade)})`;
    });

    const partes = [
      `Olá, Tia Nane! Me chamo *${nome.trim()}* e gostaria de fazer uma encomenda:`,
      "",
      ...linhas,
      "",
    ];
    if (total > 0) {
      partes.push(`*Total estimado:* ${brl(total)}${temEspecial ? " (+ itens a combinar)" : ""}`);
      partes.push(`*Sinal de 50%:* ${brl(sinal)}`);
    } else {
      partes.push("*Valor:* a combinar");
    }
    partes.push("", `*Data do evento:* ${dataBR(data)}`);
    if (info.trim()) partes.push("", "*Informações adicionais:*", info.trim());
    partes.push("", "_Cobertura dos bolos: chantilly. Decoração cobrada à parte._");

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(partes.join("\n"))}`, "_blank");
  }

  return (
    <div className="carrinho-overlay" onClick={onFechar}>
      <aside className="carrinho-drawer" role="dialog" aria-modal="true" aria-label="Seu carrinho" onClick={(e) => e.stopPropagation()}>
        <div className="carrinho-topo">
          <h2>Seu carrinho</h2>
          <button type="button" className="btn-fechar" onClick={onFechar} aria-label="Fechar carrinho">
            ×
          </button>
        </div>

        {itens.length === 0 ? (
          <div className="carrinho-vazio">
            <p>Seu carrinho está vazio.</p>
            <button type="button" className="btn-primario" onClick={onIrCardapio}>
              Ver cardápio
            </button>
          </div>
        ) : (
          <>
            <ul className="carrinho-lista">
              {itens.map((i) => (
                <li key={i.id} className="carrinho-item">
                  <div className="carrinho-item-texto">
                    <p className="carrinho-item-nome">{i.nome}</p>
                    {i.especial ? (
                      <p className="carrinho-item-detalhe">{i.detalhe}</p>
                    ) : (
                      <p className="carrinho-item-detalhe">{i.grupo}</p>
                    )}
                    <p className="carrinho-item-preco">{i.preco !== null ? brl(i.preco * i.quantidade) : "Valor a combinar"}</p>
                  </div>
                  <div className="carrinho-item-acoes">
                    {!i.especial && (
                      <div className="qtd-box">
                        <button type="button" onClick={() => onQtd(i.id, -1)} aria-label="Diminuir quantidade">
                          −
                        </button>
                        <span>{rotuloQtd(i.quantidade, i.unidade)}</span>
                        <button type="button" onClick={() => onQtd(i.id, 1)} aria-label="Aumentar quantidade">
                          +
                        </button>
                      </div>
                    )}
                    <button type="button" className="btn-remover" onClick={() => onRemover(i.id)}>
                      Remover
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <form className="carrinho-rodape" onSubmit={enviar}>
              <div className="resumo-linha">
                <span>Total estimado</span>
                <strong>{total > 0 ? brl(total) : "A combinar"}</strong>
              </div>
              {total > 0 && (
                <div className="resumo-linha sinal">
                  <span>Sinal de 50% para confirmar</span>
                  <strong>{brl(sinal)}</strong>
                </div>
              )}
              {temEspecial && total > 0 && <p className="aviso">Pedidos especiais têm valor combinado pelo WhatsApp.</p>}

              <label className="campo">
                Seu nome
                <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como podemos te chamar?" required />
              </label>
              <label className="campo">
                Data do evento
                <input type="date" value={data} min={HOJE} onChange={(e) => setData(e.target.value)} required />
              </label>
              <label className="campo">
                Informações adicionais
                <textarea
                  rows={3}
                  value={info}
                  onChange={(e) => setInfo(e.target.value)}
                  placeholder="Horário, retirada ou entrega, tema, cores, dedicatória, alergias..."
                />
              </label>

              <p className="aviso">Cobertura dos bolos: chantilly. Decoração cobrada à parte. Pedido confirmado após o sinal de 50%.</p>

              <button type="submit" className="btn-enviar-pedido">
                Enviar pedido no WhatsApp
              </button>
              <button type="button" className="btn-limpar" onClick={onLimpar}>
                Limpar carrinho
              </button>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}

export default Carrinho;
