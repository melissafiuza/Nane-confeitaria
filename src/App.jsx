import { useEffect, useState } from "react";
import "./App.css";
import Logo from "./assets/logo.png";
import Banner from "./assets/hero.png";
import Cima from "./assets/cima.png";
import Baixo from "./assets/baixo.png";
import Foto from "./assets/foto.png";
import DiaDasMaes from "./assets/diadasmaes.png";
import Abelha from "./assets/abelha.png";
import PapelArroz from "./assets/papelarroz.png";
import Revelacao from "./assets/revelacao.png";
import Xicara from "./assets/xicara.png";
import Escrito from "./assets/escrito.png";
import Cardapio from "./Cardapio.jsx";

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

/* ── Ícones (SVG, sem emoji) ── */
const IconPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const IconPhone = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);
const IconCamera = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2Z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
);
const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);
const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
const IconMessage = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
  </svg>
);
const IconWhatsapp = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.285 7.047L.787 23.462l4.522-1.448C7.06 23.31 9.459 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-2.323 0-4.48-.7-6.269-1.894l-.449-.267-3.148 1.007 1.023-3.076-.293-.477C1.614 15.578 1 13.87 1 12 1 5.925 5.925 1 12 1s11 4.925 11 11-4.925 11-11 11z" />
  </svg>
);
const IconExpand = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
    <polyline points="15 3 21 3 21 9" />
    <polyline points="9 21 3 21 3 15" />
    <line x1="21" y1="3" x2="14" y2="10" />
    <line x1="3" y1="21" x2="10" y2="14" />
  </svg>
);

const FILTROS_DESTAQUE = [
  { id: "todos", label: "Todas" },
  { id: "bolos", label: "Bolos" },
  { id: "doces", label: "Doces" },
  { id: "tematicos", label: "Temáticos" },
];

const destaques = [
  {
    img: DiaDasMaes,
    alt: "Bolo tema Dia das Mães",
    titulo: "Especial Dia das Mães",
    categoria: "tematicos",
    descricao: "Cobertura em chantilly com acabamento delicado para presentear.",
  },
  {
    img: PapelArroz,
    alt: "Bolo decorado com papel arroz",
    titulo: "Papel Arroz Personalizado",
    categoria: "bolos",
    descricao: "Massa fofinha, recheio cremoso e tema escolhido pelo cliente.",
  },
  {
    img: Xicara,
    alt: "Doce em formato de xícara",
    titulo: "Docinhos & Modelados",
    categoria: "doces",
    descricao: "Modelagem artesanal ideal para festas, chás e celebrações.",
  },
  {
    img: Abelha,
    alt: "Bolo tema abelhinha",
    titulo: "Tema Abelhinha",
    categoria: "tematicos",
    descricao: "Visual encantador para mesversário e festas infantis.",
  },
  {
    img: Revelacao,
    alt: "Bolo de revelação",
    titulo: "Chá Revelação",
    categoria: "tematicos",
    descricao: "Preparado com todo cuidado para tornar o momento inesquecível.",
  },
  {
    img: Escrito,
    alt: "Bolo personalizado com escrita",
    titulo: "Frases & Dedicatórias",
    categoria: "bolos",
    descricao: "Escrita personalizada no topo para celebrar datas especiais.",
  },
];

const rotulos = {
  inicio: "Início",
  sobre: "Sobre",
  destaque: "Destaque",
  conviteCardapio: "Cardápio",
  contato: "Contato",
};

function App() {
  const [abaAtiva, setAbaAtiva] = useState("inicio");
  const [filtroDestaque, setFiltroDestaque] = useState("todos");
  const [fotoAbertaIdx, setFotoAbertaIdx] = useState(null);
  const [nome, setNome] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [mensagem, setMensagem] = useState("");

  const fotosFiltradas =
    filtroDestaque === "todos"
      ? destaques
      : destaques.filter((item) => item.categoria === filtroDestaque);

  const fotoAtual =
    fotoAbertaIdx !== null && fotosFiltradas[fotoAbertaIdx]
      ? fotosFiltradas[fotoAbertaIdx]
      : null;

  useEffect(() => {
    if (fotoAbertaIdx === null) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setFotoAbertaIdx(null);
      } else if (e.key === "ArrowRight") {
        setFotoAbertaIdx((prev) =>
          prev === null ? null : (prev + 1) % fotosFiltradas.length
        );
      } else if (e.key === "ArrowLeft") {
        setFotoAbertaIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + fotosFiltradas.length) % fotosFiltradas.length
        );
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [fotoAbertaIdx, fotosFiltradas.length]);

  function navegarSecao(secaoId) {
    setFotoAbertaIdx(null);

    if (secaoId === "cardapio") {
      setAbaAtiva("cardapio");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (abaAtiva !== "inicio") {
      setAbaAtiva("inicio");
      setTimeout(() => scrollToSection(secaoId), 60);
    } else {
      scrollToSection(secaoId);
    }
  }

  function handleEnviar(e) {
    e.preventDefault();
    const texto = encodeURIComponent(
      `Olá, Tia Nane! Me chamo *${nome}*.\n\n${mensagem}`
    );
    window.open(`https://wa.me/5511952752921?text=${texto}`, "_blank");
  }

  return (
    <main>
      <header className="nav-fixa">
        <img
          src={Logo}
          alt="Tia Nane Confeitaria"
          onClick={() => navegarSecao("inicio")}
          style={{ cursor: "pointer" }}
        />
        <p onClick={() => navegarSecao("inicio")} className="nav-item">
          Início
        </p>
        <p onClick={() => navegarSecao("sobre")} className="nav-item">
          Sobre
        </p>
        <p onClick={() => navegarSecao("destaque")} className="nav-item">
          Destaque
        </p>
        <p
          onClick={() => navegarSecao("cardapio")}
          className={`nav-item ${
            abaAtiva === "cardapio" ? "nav-item-ativa" : ""
          }`}
        >
          Cardápio
        </p>
        <p onClick={() => navegarSecao("contato")} className="nav-item">
          Contato
        </p>
        <button className="fazer" onClick={() => navegarSecao("cardapio")}>
          Fazer pedido
        </button>
      </header>

      {abaAtiva === "cardapio" ? (
        <Cardapio onVoltarInicio={() => navegarSecao("inicio")} />
      ) : (
        <>
          <section id="inicio" className="hero">
            <div className="s1">
              <p className="hero-eyebrow">Tia Nane Confeitaria</p>
              <h2>
                <span>Cada bolo conta uma história. </span>
                Doces feitos com carinho, ingredientes selecionados e o sabor
                afetivo de receitas de família.
              </h2>
              <div className="hero-cta">
                <button
                  type="button"
                  className="btn-primario"
                  onClick={() => navegarSecao("cardapio")}
                >
                  Ver cardápio
                </button>
                <button
                  type="button"
                  className="btn-secundario"
                  onClick={() => navegarSecao("contato")}
                >
                  Encomendar
                </button>
              </div>
            </div>
            <div className="s2">
              <img src={Banner} alt="" />
            </div>
          </section>

          <section id="sobre" className="sobre">
            <img src={Cima} alt="" />
            <h1>Nossa história</h1>
            <div className="sobre-div">
              <img src={Foto} alt="" />
              <p>
                A Tia Nane Confeitaria nasceu na cozinha de casa, do desejo de
                transformar momentos comuns em memórias doces. <br />
                <br />
                Hoje atendemos festas, casamentos e encomendas especiais. Sempre
                com o capricho de quem coloca o coração em cada detalhe.
              </p>
            </div>
            <img src={Baixo} alt="" />
          </section>

          {/* Galeria em destaque bonita e interativa */}
          <section id="destaque" className="destaque-container">
            <h1>Em destaque</h1>
            <p className="destaque-subtitulo">
              Clique em uma foto para ampliar ou filtre por categoria
            </p>

            <div className="galeria-filtros" role="tablist">
              {FILTROS_DESTAQUE.map((filtro) => (
                <button
                  key={filtro.id}
                  type="button"
                  role="tab"
                  aria-selected={filtroDestaque === filtro.id}
                  className={`galeria-filtro-btn ${
                    filtroDestaque === filtro.id ? "ativo" : ""
                  }`}
                  onClick={() => {
                    setFiltroDestaque(filtro.id);
                    setFotoAbertaIdx(null);
                  }}
                >
                  {filtro.label}
                </button>
              ))}
            </div>

            <div className="instagram-grid">
              {fotosFiltradas.map((item, i) => (
                <button
                  key={item.titulo}
                  type="button"
                  className="instagram-grid-item"
                  onClick={() => setFotoAbertaIdx(i)}
                >
                  <img src={item.img} alt={item.alt} />
                  <span className="instagram-grid-overlay">
                    <span className="galeria-expand-icon">
                      <IconExpand />
                    </span>
                    <strong className="galeria-card-titulo">{item.titulo}</strong>
                    <small className="galeria-card-desc">{item.descricao}</small>
                  </span>
                </button>
              ))}
            </div>

            <p className="veja">
              Veja mais criações como essas em nosso instagram
              <br />
              <br />
              <a
                href="https://instagram.com/tianane_confeitaria"
                target="_blank"
                rel="noreferrer"
                className="veja-link"
              >
                @tianane_confeitaria
              </a>
            </p>
          </section>

          {/* Seção convidando a ver o cardápio */}
          <section id="conviteCardapio" className="convite-cardapio-banner">
            <div className="convite-cardapio-inner">
              <div className="convite-cardapio-texto">
                <p className="convite-eyebrow">Cardápio completo</p>
                <h2>Pronto para escolher os sabores da sua encomenda?</h2>
                <p>
                  Confira todos os bolos de massa de chocolate e massa branca por
                  quilo, docinhos por cento e doces finos, com fotos e carrinho
                  para montar seu pedido.
                </p>
              </div>
              <div className="convite-cardapio-acao">
                <button
                  type="button"
                  className="btn-primario"
                  onClick={() => navegarSecao("cardapio")}
                >
                  Abrir aba do cardápio
                </button>
              </div>
            </div>
          </section>

          <section id="contato" className="contato-container">
            <div className="contato-inner">
              <div className="contato-info">
                <h1 className="contato-titulo">Faça sua encomenda</h1>
                <div className="info-item">
                  <span className="info-icon">
                    <IconPin />
                  </span>
                  <div>
                    <p className="info-label">Localização</p>
                    <p className="info-valor">ZS · São Paulo</p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">
                    <IconPhone />
                  </span>
                  <div>
                    <p className="info-label">Whatsapp</p>
                    <p className="info-valor">11-95275-2921</p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">
                    <IconCamera />
                  </span>
                  <div>
                    <p className="info-label">Instagram</p>
                    <p className="info-valor">
                      <a
                        className="info-link"
                        href="https://instagram.com/tianane_confeitaria"
                        target="_blank"
                        rel="noreferrer"
                      >
                        @tianane_confeitaria
                      </a>
                    </p>
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-icon">
                    <IconClock />
                  </span>
                  <div>
                    <p className="info-label">Atendimento</p>
                    <p className="info-valor">Seg – Sáb, 08h às 18h</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/5511952752921"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                >
                  <IconWhatsapp /> Chamar no WhatsApp
                </a>
              </div>
              <div className="contato-form">
                <h2 className="form-titulo">Envie uma mensagem</h2>
                <form onSubmit={handleEnviar} className="form">
                  <div className="form-group">
                    <label>Nome</label>
                    <div className="input-wrap">
                      <IconUser />
                      <input
                        type="text"
                        placeholder="Seu nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Whatsapp</label>
                    <div className="input-wrap">
                      <IconPhone />
                      <input
                        type="tel"
                        placeholder="(11) 9 0000-0000"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Mensagem</label>
                    <div className="input-wrap input-wrap-textarea">
                      <IconMessage />
                      <textarea
                        rows={5}
                        placeholder="Conte sobre seu pedido, tema, data..."
                        value={mensagem}
                        onChange={(e) => setMensagem(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <button type="submit" className="btn-enviar">
                    Enviar mensagem
                  </button>
                </form>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Lightbox interativo das fotos em destaque */}
      {fotoAtual && (
        <div
          className="lightbox-overlay"
          onClick={() => setFotoAbertaIdx(null)}
          role="dialog"
          aria-modal="true"
          aria-label={fotoAtual.titulo}
        >
          <div
            className="lightbox-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-fechar"
              onClick={() => setFotoAbertaIdx(null)}
              aria-label="Fechar foto"
            >
              ✕
            </button>

            <div className="lightbox-midia">
              {fotosFiltradas.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav prev"
                  onClick={() =>
                    setFotoAbertaIdx(
                      (prev) =>
                        (prev - 1 + fotosFiltradas.length) %
                        fotosFiltradas.length
                    )
                  }
                  aria-label="Foto anterior"
                >
                  ‹
                </button>
              )}

              <img src={fotoAtual.img} alt={fotoAtual.alt} />

              {fotosFiltradas.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav next"
                  onClick={() =>
                    setFotoAbertaIdx(
                      (prev) => (prev + 1) % fotosFiltradas.length
                    )
                  }
                  aria-label="Próxima foto"
                >
                  ›
                </button>
              )}
            </div>

            <div className="lightbox-info">
              <div>
                <h3>{fotoAtual.titulo}</h3>
                <p>{fotoAtual.descricao}</p>
              </div>

              <div className="lightbox-acoes">
                <button
                  type="button"
                  className="btn-primario"
                  onClick={() => navegarSecao("cardapio")}
                >
                  Ver cardápio
                </button>
                <a
                  href="https://instagram.com/tianane_confeitaria"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secundario"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-marca">
            <img src={Logo} alt="Tia Nane" className="footer-logo" />
            <p className="footer-slogan">Cada bolo conta uma história.</p>
          </div>
          <div className="footer-links">
            <p className="footer-titulo-col">Navegação</p>
            {Object.entries(rotulos).map(([id, rotulo]) => (
              <p
                key={id}
                onClick={() => navegarSecao(id)}
                className="footer-link"
              >
                {rotulo}
              </p>
            ))}
          </div>
          <div className="footer-contato">
            <p className="footer-titulo-col">Contato</p>
            <p>
              <IconPhone /> 11-95275-2921
            </p>
            <p>
              <IconCamera /> @tianane_confeitaria
            </p>
            <p>
              <IconPin /> ZS · São Paulo
            </p>
            <p>
              <IconClock /> Seg – Sáb, 08h às 18h
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Tia Nane Confeitaria · Feito com 🩷</p>
        </div>
      </footer>

      <a
        href="https://wa.me/5511952752921"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        title="Chamar no WhatsApp"
      >
        <IconWhatsapp />
      </a>
    </main>
  );
}

export default App;
