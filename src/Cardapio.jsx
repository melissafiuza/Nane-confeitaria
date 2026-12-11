import { useState } from "react";
import { CATEGORIAS, ITENS_CARDAPIO, OBSERVACOES } from "./cardapio.js";
import Banner from "./assets/hero.png";
import Foto from "./assets/foto.png";
import DiaDasMaes from "./assets/diadasmaes.png";
import Abelha from "./assets/abelha.png";
import PapelArroz from "./assets/papelarroz.png";
import Revelacao from "./assets/revelacao.png";
import Xicara from "./assets/xicara.png";
import Escrito from "./assets/escrito.png";
import "./Cardapio.css";

const FOTOS_LATERAIS = {
  todos: [
    { src: DiaDasMaes, legenda: "Bolos com chantilly" },
    { src: Xicara, legenda: "Docinhos & finos" },
    { src: Revelacao, legenda: "Sabores especiais" },
  ],
  chocolate: [
    { src: Banner, legenda: "Massa de chocolate" },
    { src: Escrito, legenda: "Recheios cremosos" },
    { src: Abelha, legenda: "Feito com carinho" },
  ],
  branca: [
    { src: DiaDasMaes, legenda: "Massa branca" },
    { src: PapelArroz, legenda: "Ninho & frutas" },
    { src: Foto, legenda: "Receita afetiva" },
  ],
  docinhos: [
    { src: Xicara, legenda: "Cento de docinhos" },
    { src: Abelha, legenda: "Festa & encomendas" },
  ],
  finos: [
    { src: Revelacao, legenda: "Doces finos (cento)" },
    { src: Escrito, legenda: "Celebrações" },
  ],
};

export default function Cardapio({ onVoltarInicio }) {
  const [categoriaAtiva, setCategoriaAtiva] = useState("todos");
  const [busca, setBusca] = useState("");
  const [carrinho, setCarrinho] = useState([]);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [quantidadesItem, setQuantidadesItem] = useState({});

  const formatarPreco = (valor) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const getQuantidade = (item) => quantidadesItem[item.id] ?? 1;

  const alterarQuantidade = (item, delta) => {
    const atual = getQuantidade(item);
    const passo = item.unidade === "kg" ? 0.5 : 1;
    const novoValor = Math.max(1, atual + delta * passo);
    setQuantidadesItem((prev) => ({ ...prev, [item.id]: novoValor }));
  };

  const adicionarAoCarrinho = (item) => {
    const qtd = getQuantidade(item);
    setCarrinho((prev) => {
      const existente = prev.find((c) => c.id === item.id);
      if (existente) {
        return prev.map((c) =>
          c.id === item.id ? { ...c, quantidade: c.quantidade + qtd } : c
        );
      }
      return [...prev, { ...item, quantidade: qtd }];
    });
    setCarrinhoAberto(true);
  };

  const atualizarQuantidadeCarrinho = (id, delta) => {
    setCarrinho((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const passo = item.unidade === "kg" ? 0.5 : 1;
          return { ...item, quantidade: item.quantidade + delta * passo };
        })
        .filter((item) => item.quantidade > 0)
    );
  };

  const removerDoCarrinho = (id) => {
    setCarrinho((prev) => prev.filter((item) => item.id !== id));
  };

  const totalPedido = carrinho.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );
  const valorSinal = totalPedido * 0.5;

  const finalizarWhatsApp = () => {
    if (carrinho.length === 0) return;

    const linhasItens = carrinho
      .map(
        (item) =>
          `• ${item.quantidade} ${item.unidade} de ${item.nome} (${formatarPreco(
            item.preco * item.quantidade
          )})`
      )
      .join("\n");

    const mensagem = `Olá, Tia Nane! Gostaria de fazer uma encomenda:\n\n${linhasItens}\n\n*Total estimado:* ${formatarPreco(
      totalPedido
    )}\n*Sinal de 50%:* ${formatarPreco(
      valorSinal
    )}\n\n_Cobertura dos bolos: chantilly. Decoração cobrada à parte._`;

    window.open(
      `https://wa.me/5511952752921?text=${encodeURIComponent(mensagem)}`,
      "_blank"
    );
  };

  const categoriasVisiveis =
    categoriaAtiva === "todos"
      ? CATEGORIAS.filter((c) => c.id !== "todos")
      : CATEGORIAS.filter((c) => c.id === categoriaAtiva);

  const fotosColuna = FOTOS_LATERAIS[categoriaAtiva] || FOTOS_LATERAIS.todos;

  return (
    <section id="cardapio" className="cardapio-folha-wrapper">
      <div className="cardapio-barra-superior">
        {onVoltarInicio && (
          <button
            type="button"
            className="btn-voltar-site"
            onClick={onVoltarInicio}
          >
            ← Voltar ao site
          </button>
        )}

        <button
          type="button"
          className="btn-carrinho-topo"
          onClick={() => setCarrinhoAberto(true)}
        >
          Carrinho
          {carrinho.length > 0 && (
            <span className="badge-qtd">{carrinho.length}</span>
          )}
        </button>
      </div>

      <div className="cardapio-folha">
        <header className="folha-header">
          <p className="folha-sub">Tia Nane Confeitaria</p>
          <h1 className="folha-titulo">
            Cardápio <span>de encomendas</span>
          </h1>
        </header>

        <div className="folha-controles">
          <div className="folha-abas">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`folha-aba-btn ${
                  categoriaAtiva === cat.id ? "ativa" : ""
                }`}
                onClick={() => setCategoriaAtiva(cat.id)}
              >
                {cat.nome}
              </button>
            ))}
          </div>

          <input
            type="text"
            className="folha-busca"
            placeholder="Filtrar sabor..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        </div>

        {/* Layout principal: Lista à esquerda + Fotos ao lado à direita */}
        <div className="folha-corpo">
          <div className="folha-lista-coluna">
            {categoriasVisiveis.map((cat) => {
              const itensDaCategoria = ITENS_CARDAPIO.filter(
                (item) =>
                  item.categoria === cat.id &&
                  item.nome.toLowerCase().includes(busca.toLowerCase())
              );

              if (itensDaCategoria.length === 0) return null;

              return (
                <div key={cat.id} className="folha-secao">
                  <h2 className="folha-categoria-titulo">{cat.nome}</h2>

                  <ul className="folha-itens-lista">
                    {itensDaCategoria.map((item) => {
                      const qtd = getQuantidade(item);
                      return (
                        <li key={item.id} className="folha-item-linha">
                          <div className="folha-item-info">
                            <span className="folha-item-nome">{item.nome}</span>
                            <span className="folha-item-unidade">
                              /{item.unidade}
                            </span>
                          </div>

                          <div className="folha-item-direita">
                            <span className="folha-item-preco">
                              {formatarPreco(item.preco)}
                            </span>

                            <div className="folha-qtd-box">
                              <button
                                type="button"
                                onClick={() => alterarQuantidade(item, -1)}
                                aria-label="Diminuir"
                              >
                                −
                              </button>
                              <span>
                                {qtd} {item.unidade}
                              </span>
                              <button
                                type="button"
                                onClick={() => alterarQuantidade(item, 1)}
                                aria-label="Aumentar"
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              className="folha-btn-add"
                              onClick={() => adicionarAoCarrinho(item)}
                            >
                              + Carrinho
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}

            <aside className="folha-observacoes">
              <h3>Observações importantes</h3>
              <ul>
                {OBSERVACOES.map((obs, idx) => (
                  <li key={idx}>{obs}</li>
                ))}
              </ul>
            </aside>
          </div>

          {/* Coluna de fotos ao lado (estilo polaroid) */}
          <aside className="folha-fotos-coluna" aria-label="Fotos do cardápio">
            {fotosColuna.map((foto, idx) => (
              <figure
                key={`${categoriaAtiva}-${idx}`}
                className={`polaroid-foto rotacao-${idx % 3}`}
              >
                <img src={foto.src} alt={foto.legenda} loading="lazy" />
                <figcaption>{foto.legenda}</figcaption>
              </figure>
            ))}
          </aside>
        </div>
      </div>

      {/* Carrinho Lateral */}
      {carrinhoAberto && (
        <div
          className="carrinho-overlay"
          onClick={() => setCarrinhoAberto(false)}
        >
          <aside
            className="carrinho-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="carrinho-topo">
              <h2>Seu carrinho</h2>
              <button
                type="button"
                className="btn-fechar"
                onClick={() => setCarrinhoAberto(false)}
              >
                ✕
              </button>
            </div>

            {carrinho.length === 0 ? (
              <div className="carrinho-vazio">
                <p>Seu carrinho está vazio.</p>
                <span>Clique em “+ Carrinho” nos itens do cardápio.</span>
              </div>
            ) : (
              <>
                <div className="carrinho-lista">
                  {carrinho.map((item) => (
                    <div key={item.id} className="carrinho-item">
                      <img src={item.imagem} alt={item.nome} />
                      <div className="carrinho-item-detalhes">
                        <h4>{item.nome}</h4>
                        <span className="carrinho-item-unit">
                          {formatarPreco(item.preco)} / {item.unidade}
                        </span>

                        <div className="carrinho-item-controles">
                          <div className="folha-qtd-box mini">
                            <button
                              type="button"
                              onClick={() =>
                                atualizarQuantidadeCarrinho(item.id, -1)
                              }
                            >
                              −
                            </button>
                            <span>
                              {item.quantidade} {item.unidade}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                atualizarQuantidadeCarrinho(item.id, 1)
                              }
                            >
                              +
                            </button>
                          </div>

                          <strong>
                            {formatarPreco(item.preco * item.quantidade)}
                          </strong>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="btn-remover"
                        onClick={() => removerDoCarrinho(item.id)}
                        title="Remover item"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>

                <div className="carrinho-rodape">
                  <div className="resumo-linha">
                    <span>Total estimado:</span>
                    <strong>{formatarPreco(totalPedido)}</strong>
                  </div>
                  <div className="resumo-linha sinal">
                    <span>Sinal de 50% para confirmação:</span>
                    <strong>{formatarPreco(valorSinal)}</strong>
                  </div>
                  <small className="aviso-rodape">
                    Cobertura dos bolos: chantilly. Decoração cobrada à parte.
                  </small>

                  <button
                    type="button"
                    className="btn-enviar-pedido"
                    onClick={finalizarWhatsApp}
                  >
                    Enviar pedido no WhatsApp
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}
