import { useEffect, useRef, useState, useSyncExternalStore, useCallback } from "react";
import "./App.css";
import Logo from "./assets/logo.png";
import Cima from "./assets/cima.png";
import Baixo from "./assets/baixo.png";
import Foto from "./assets/foto.png";
import Cardapio from "./Cardapio.jsx";
import Galeria from "./Galeria.jsx";
import Carrinho from "./Carrinho.jsx";
import { useCarrinho } from "./useCarrinho.js";
import { WHATSAPP } from "./cardapio.js";
import { brl } from "./util.js";
import {
  IconPin,
  IconPhone,
  IconCamera,
  IconClock,
  IconWhatsapp,
  IconCart,
  IconHeart,
  IconCalendar,
  IconGift,
  IconList,
  IconSend,
  IconLeaf,
} from "./Icones.jsx";

const LINKS = [
  { id: "inicio", nome: "Início" },
  { id: "sobre", nome: "Sobre" },
  { id: "destaque", nome: "Galeria" },
  { id: "cardapio", nome: "Cardápio" },
  { id: "contato", nome: "Contato" },
];

const PASSOS = [
  { icone: <IconList />, titulo: "Escolha no cardápio", texto: "Bolos, docinhos e doces finos." },
  { icone: <IconCart />, titulo: "Monte o carrinho", texto: "Ajuste as quantidades." },
  { icone: <IconCalendar />, titulo: "Informe a data", texto: "Conte o dia do seu evento." },
  { icone: <IconSend />, titulo: "Envie no WhatsApp", texto: "Seu pedido chega pronto." },
];

function rolarPara(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

function assinarRota(callback) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function lerRota() {
  return window.location.hash.startsWith("#/cardapio") ? "cardapio" : "inicio";
}

function App() {
  const rota = useSyncExternalStore(assinarRota, lerRota);
  const secaoPendente = useRef(null);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const carrinho = useCarrinho();

  useEffect(() => {
    if (rota === "cardapio") {
      window.scrollTo(0, 0);
      return;
    }
    const id = secaoPendente.current;
    if (id) {
      secaoPendente.current = null;
      rolarPara(id);
    }
  }, [rota]);

  const navegar = useCallback(
    (id) => {
      setCarrinhoAberto(false);
      if (id === "cardapio") {
        if (rota === "cardapio") window.scrollTo({ top: 0, behavior: "smooth" });
        else window.location.hash = "#/cardapio";
        return;
      }
      if (rota === "cardapio") {
        secaoPendente.current = id;
        window.location.hash = "#/";
        return;
      }
      rolarPara(id);
    },
    [rota]
  );

  const fecharCarrinho = useCallback(() => setCarrinhoAberto(false), []);
  const qtdLinhas = carrinho.itens.length;

  return (
    <main>
      <header className="nav-fixa">
        <button type="button" className="nav-logo" onClick={() => navegar("inicio")} aria-label="Tia Nane Confeitaria, início">
          <img src={Logo} alt="" width="167" height="146" />
        </button>

        <nav className="nav-links">
          {LINKS.map((l) => (
            <button
              key={l.id}
              type="button"
              className={l.id === "cardapio" && rota === "cardapio" ? "nav-item nav-item-ativa" : "nav-item"}
              onClick={() => navegar(l.id)}
            >
              {l.nome}
            </button>
          ))}
        </nav>

        <div className="nav-acoes">
          <button type="button" className="btn-carrinho" onClick={() => setCarrinhoAberto(true)} aria-label="Abrir carrinho">
            <IconCart />
            {qtdLinhas > 0 && <span className="badge">{qtdLinhas}</span>}
          </button>
          <button type="button" className="fazer" onClick={() => navegar("cardapio")}>
            Fazer pedido
          </button>
        </div>
      </header>

      {rota === "cardapio" ? (
        <Cardapio onAdicionar={carrinho.adicionar} onAdicionarEspecial={carrinho.adicionarEspecial} />
      ) : (
        <>
          <section id="inicio" className="hero">
            <div className="hero-texto">
              <p className="eyebrow">Confeitaria artesanal</p>
              <h1 className="hero-titulo">
                Cada bolo conta uma <em>história.</em>
              </h1>
              <p className="hero-paragrafo">
                Doces feitos com carinho, ingredientes selecionados e o sabor afetivo de receitas de família.
              </p>
              <div className="hero-cta">
                <button type="button" className="btn-primario" onClick={() => navegar("cardapio")}>
                  Fazer encomenda
                </button>
                <button type="button" className="btn-secundario" onClick={() => navegar("destaque")}>
                  Ver galeria
                </button>
              </div>
              <ul className="hero-destaques">
                <li>
                  <span className="icone-redondo"><IconHeart /></span>
                  Receitas de família
                </li>
                <li>
                  <span className="icone-redondo"><IconLeaf /></span>
                  Ingredientes selecionados
                </li>
                <li>
                  <span className="icone-redondo"><IconGift /></span>
                  Feito com carinho
                </li>
              </ul>
            </div>
            <div className="hero-imagem">
              <img src="/galeria/bolo-parabens.webp" alt="Bolo decorado com topper Parabéns" width="880" height="1100" fetchPriority="high" />
            </div>
          </section>

          <section id="sobre" className="sobre">
            <img src={Cima} alt="" className="onda" width="1440" height="194" />
            <div className="sobre-div">
              <img src={Foto} alt="Tia Nane na cozinha" className="sobre-foto" width="408" height="544" />
              <div className="sobre-texto">
                <p className="eyebrow">Nossa história</p>
                <h2 className="titulo-secao esquerda">
                  Feito com <em>carinho</em>, como em casa.
                </h2>
                <p>
                  A Tia Nane Confeitaria nasceu na cozinha de casa, do desejo de transformar momentos comuns em memórias
                  doces.
                </p>
                <p>
                  Hoje atendemos festas, casamentos e encomendas especiais. Sempre com o capricho de quem coloca o coração
                  em cada detalhe.
                </p>
              </div>
            </div>
            <img src={Baixo} alt="" className="onda" width="1440" height="194" />
          </section>

          <Galeria />

          <section className="passos">
            <div className="passos-card">
              <div className="passos-titulo">
                <p className="eyebrow">Como encomendar</p>
                <h2 className="titulo-secao esquerda">
                  Simples e <em>sem complicação</em>
                </h2>
              </div>
              <ol className="passos-lista">
                {PASSOS.map((p, i) => (
                  <li key={p.titulo} className="passo">
                    <span className="icone-redondo grande">{p.icone}</span>
                    <p className="passo-num">Passo {i + 1}</p>
                    <p className="passo-titulo">{p.titulo}</p>
                    <p className="passo-texto">{p.texto}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="contato" className="contato-container">
            <div className="contato-inner">
              <div className="contato-info">
                <p className="eyebrow">Contato</p>
                <h2 className="titulo-secao esquerda">
                  Faça sua <em>encomenda</em>
                </h2>
                <div className="info-item">
                  <span className="info-icon"><IconPin /></span>
                  <div>
                    <p className="info-label">Localização</p>
                    <p className="info-valor">ZS · São Paulo</p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon"><IconPhone /></span>
                  <div>
                    <p className="info-label">Whatsapp</p>
                    <p className="info-valor">11-95275-2921</p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon"><IconCamera /></span>
                  <div>
                    <p className="info-label">Instagram</p>
                    <p className="info-valor">
                      <a className="info-link" href="https://instagram.com/tianane_confeitaria" target="_blank" rel="noreferrer">
                        @tianane_confeitaria
                      </a>
                    </p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon"><IconClock /></span>
                  <div>
                    <p className="info-label">Atendimento</p>
                    <p className="info-valor">Seg – Sáb, 08h às 18h</p>
                  </div>
                </div>
              </div>

              <div className="contato-card">
                <h3>Monte seu pedido</h3>
                <p>
                  Escolha bolos, docinhos e doces finos no cardápio, adicione ao carrinho e envie tudo pronto pelo
                  WhatsApp. Para algo fora do cardápio, use a opção de pedido especial.
                </p>
                <button type="button" className="btn-primario" onClick={() => navegar("cardapio")}>
                  Ir para o cardápio
                </button>
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="link-whatsapp">
                  <IconWhatsapp /> Prefere conversar? Chame no WhatsApp
                </a>
              </div>
            </div>
          </section>
        </>
      )}

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-marca">
            <img src={Logo} alt="Tia Nane" className="footer-logo" />
            <p className="footer-slogan">Cada bolo conta uma história.</p>
          </div>
          <div className="footer-links">
            <p className="footer-titulo-col">Navegação</p>
            {LINKS.map((l) => (
              <p key={l.id} onClick={() => navegar(l.id)} className="footer-link">
                {l.nome}
              </p>
            ))}
          </div>
          <div className="footer-contato">
            <p className="footer-titulo-col">Contato</p>
            <p><IconPhone /> 11-95275-2921</p>
            <p><IconCamera /> @tianane_confeitaria</p>
            <p><IconPin /> ZS · São Paulo</p>
            <p><IconClock /> Seg – Sáb, 08h às 18h</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Tia Nane Confeitaria</p>
        </div>
      </footer>

      {rota === "cardapio" && qtdLinhas > 0 && !carrinhoAberto && (
        <button type="button" className="barra-carrinho" onClick={() => setCarrinhoAberto(true)}>
          <IconCart />
          Ver carrinho · {qtdLinhas} {qtdLinhas === 1 ? "item" : "itens"}
          {carrinho.total > 0 && <strong>{brl(carrinho.total)}</strong>}
        </button>
      )}

      <Carrinho
        aberto={carrinhoAberto}
        onFechar={fecharCarrinho}
        itens={carrinho.itens}
        total={carrinho.total}
        temEspecial={carrinho.temEspecial}
        onQtd={carrinho.alterarQuantidade}
        onRemover={carrinho.remover}
        onLimpar={carrinho.limpar}
        onIrCardapio={() => navegar("cardapio")}
      />

      <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="whatsapp-float" title="Chamar no WhatsApp">
        <IconWhatsapp />
      </a>
    </main>
  );
}

export default App;
