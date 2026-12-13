import { useState } from "react";
import "./Cardapio.css";
import { CATEGORIAS, GRUPOS, ITENS_CARDAPIO, OBSERVACOES, FOTOS_CATEGORIA } from "./cardapio.js";
import { brl, normalizar, passoDe, rotuloQtd } from "./util.js";
import Lightbox from "./Lightbox.jsx";

function Cardapio({ onAdicionar, onAdicionarEspecial }) {
  const [categoriaAtiva, setCategoriaAtiva] = useState("todos");
  const [busca, setBusca] = useState("");
  const [quantidades, setQuantidades] = useState({});
  const [adicionadoId, setAdicionadoId] = useState(null);
  const [textoEspecial, setTextoEspecial] = useState("");
  const [especialOk, setEspecialOk] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  const termo = normalizar(busca.trim());
  const categoriasVisiveis = CATEGORIAS.filter(
    (c) => c.id !== "todos" && c.id !== "especial" && (categoriaAtiva === "todos" || categoriaAtiva === c.id)
  );
  const mostrarEspecial = categoriaAtiva === "todos" || categoriaAtiva === "especial";
  const totalVisivel = ITENS_CARDAPIO.filter(
    (item) => categoriasVisiveis.some((c) => c.id === item.categoria) && normalizar(item.nome).includes(termo)
  ).length;

  function qtdDe(item) {
    return quantidades[item.id] ?? 1;
  }

  function mudarQtd(item, delta) {
    setQuantidades((prev) => {
      const atual = prev[item.id] ?? 1;
      const novo = Math.min(999, Math.max(1, atual + delta * passoDe(item.unidade)));
      return { ...prev, [item.id]: novo };
    });
  }

  function adicionar(item) {
    onAdicionar({ ...item, grupo: GRUPOS[item.categoria].rotulo }, qtdDe(item));
    setAdicionadoId(item.id);
    setTimeout(() => setAdicionadoId((atual) => (atual === item.id ? null : atual)), 1400);
  }

  function enviarEspecial(e) {
    e.preventDefault();
    const texto = textoEspecial.trim();
    if (!texto) return;
    onAdicionarEspecial(texto);
    setTextoEspecial("");
    setEspecialOk(true);
    setTimeout(() => setEspecialOk(false), 2600);
  }

  return (
    <div className="cardapio-pagina">
      <header className="cardapio-topo">
        <p className="eyebrow">Tia Nane Confeitaria</p>
        <h1 className="titulo-pagina">
          Nosso <em>cardápio</em>
        </h1>
        <p className="cardapio-sub">
          Escolha os itens, adicione ao carrinho e envie seu pedido pelo WhatsApp.
        </p>
      </header>

      <div className="cardapio-controles">
        <div className="cardapio-abas" role="tablist">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={categoriaAtiva === cat.id}
              className={categoriaAtiva === cat.id ? "aba aba-ativa" : "aba"}
              onClick={() => setCategoriaAtiva(cat.id)}
            >
              {cat.nome}
            </button>
          ))}
        </div>
        {categoriaAtiva !== "especial" && (
          <input
            type="search"
            className="cardapio-busca"
            placeholder="Buscar sabor"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />
        )}
      </div>

      <div className="cardapio-corpo">
        {categoriasVisiveis.map((cat) => {
          const itens = ITENS_CARDAPIO.filter(
            (item) => item.categoria === cat.id && normalizar(item.nome).includes(termo)
          );
          if (itens.length === 0) return null;
          const fotosDaCategoria = FOTOS_CATEGORIA[cat.id] || [];

          return (
            <section key={cat.id} className="cardapio-secao">
              <h2 className="cardapio-categoria">{cat.nome}</h2>

              {termo === "" && fotosDaCategoria.length > 0 && (
                <div className="faixa-fotos">
                  {fotosDaCategoria.map((f, i) => (
                    <button
                      key={f.src}
                      type="button"
                      className="faixa-foto"
                      onClick={() => setLightbox({ fotos: fotosDaCategoria, indice: i })}
                      aria-label={f.alt}
                    >
                      <img src={f.src} alt={f.alt} loading="lazy" />
                    </button>
                  ))}
                </div>
              )}

              <ul className="item-lista">
                {itens.map((item) => (
                  <li key={item.id} className="item-linha">
                    {item.foto && <img className="item-thumb" src={item.foto.src} alt={item.foto.alt} loading="lazy" />}
                    <span className="item-nome">{item.nome}</span>
                    <span className="item-preco">
                      {brl(item.preco)}
                      <small> /{item.unidade}</small>
                    </span>
                    <div className="qtd-box">
                      <button type="button" onClick={() => mudarQtd(item, -1)} aria-label="Diminuir quantidade">
                        −
                      </button>
                      <span>{rotuloQtd(qtdDe(item), item.unidade)}</span>
                      <button type="button" onClick={() => mudarQtd(item, 1)} aria-label="Aumentar quantidade">
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className={adicionadoId === item.id ? "btn-add btn-add-ok" : "btn-add"}
                      onClick={() => adicionar(item)}
                    >
                      {adicionadoId === item.id ? "Adicionado" : "+ Carrinho"}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}

        {termo !== "" && totalVisivel === 0 && categoriaAtiva !== "especial" && (
          <p className="cardapio-vazio">
            Nenhum sabor encontrado. Se for algo fora do cardápio, use a opção de pedido especial.
          </p>
        )}

        {mostrarEspecial && (
          <section className="cardapio-secao especial">
            <h2 className="cardapio-categoria">Pedido especial</h2>
            <p className="especial-texto">
              Não encontrou o que procura? Conte o que você precisa (sabor, tema, quantidade, referência) e o valor é
              combinado pelo WhatsApp.
            </p>
            <form className="especial-form" onSubmit={enviarEspecial}>
              <textarea
                rows={4}
                value={textoEspecial}
                onChange={(e) => setTextoEspecial(e.target.value)}
                placeholder="Ex.: bolo de 3 kg com tema de jardim, recheio de ninho com frutas vermelhas..."
                required
              />
              <button type="submit" className="btn-primario">
                Adicionar pedido especial
              </button>
              {especialOk && <p className="especial-ok">Pedido especial adicionado ao carrinho.</p>}
            </form>
          </section>
        )}

        {categoriaAtiva !== "especial" && (
          <aside className="observacoes">
            <h3>Observações importantes</h3>
            <ul>
              {OBSERVACOES.map((obs) => (
                <li key={obs}>{obs}</li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      

      {lightbox && (
        <Lightbox
          fotos={lightbox.fotos}
          indice={lightbox.indice}
          onFechar={() => setLightbox(null)}
          onIndice={(i) => setLightbox((atual) => (atual ? { ...atual, indice: i } : atual))}
        />
      )}
    </div>
  );
}

export default Cardapio;
