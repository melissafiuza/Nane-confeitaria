import { useState } from "react";
import "./Galeria.css";
import { fotos } from "./galeria.js";
import Lightbox from "./Lightbox.jsx";

const POR_PAGINA = 12;

function Galeria() {
  const [limite, setLimite] = useState(POR_PAGINA);
  const [aberta, setAberta] = useState(null);

  const visiveis = fotos.slice(0, limite);

  return (
    <section id="destaque" className="galeria">
      <div className="secao-cabecalho">
        <p className="eyebrow">Nossas criações</p>
        <h2 className="titulo-secao">
          Em <em>destaque</em>
        </h2>
      </div>

      <div className="galeria-mosaico">
        {visiveis.map((f, i) => (
          <button key={f.src} type="button" className="galeria-item" onClick={() => setAberta(i)} aria-label={f.alt}>
            <img src={f.src} alt={f.alt} width={f.w} height={f.h} loading="lazy" />
          </button>
        ))}
      </div>

      {limite < fotos.length && (
        <button type="button" className="btn-secundario" onClick={() => setLimite((l) => l + POR_PAGINA)}>
          Ver mais fotos
        </button>
      )}

      <p className="galeria-insta">
        Mais criações no Instagram{" "}
        <a href="https://instagram.com/tianane_confeitaria" target="_blank" rel="noreferrer">
          @tianane_confeitaria
        </a>
      </p>

      {aberta !== null && (
        <Lightbox fotos={visiveis} indice={aberta} onFechar={() => setAberta(null)} onIndice={setAberta} />
      )}
    </section>
  );
}

export default Galeria;
