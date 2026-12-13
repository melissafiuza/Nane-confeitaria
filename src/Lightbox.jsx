import { useEffect } from "react";

function Lightbox({ fotos, indice, onFechar, onIndice }) {
  const total = fotos.length;
  const foto = fotos[indice];

  useEffect(() => {
    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function aoTeclar(e) {
      if (e.key === "Escape") onFechar();
      if (e.key === "ArrowLeft") onIndice((indice - 1 + total) % total);
      if (e.key === "ArrowRight") onIndice((indice + 1) % total);
    }
    window.addEventListener("keydown", aoTeclar);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener("keydown", aoTeclar);
    };
  }, [indice, total, onFechar, onIndice]);

  if (!foto) return null;

  return (
    <div className="lightbox" onClick={onFechar} role="dialog" aria-modal="true" aria-label="Foto ampliada">
      <button type="button" className="lightbox-fechar" onClick={onFechar} aria-label="Fechar">
        ×
      </button>
      {total > 1 && (
        <button
          type="button"
          className="lightbox-seta lightbox-esq"
          onClick={(e) => {
            e.stopPropagation();
            onIndice((indice - 1 + total) % total);
          }}
          aria-label="Foto anterior"
        >
          ‹
        </button>
      )}
      <img src={foto.src} alt={foto.alt} onClick={(e) => e.stopPropagation()} />
      {total > 1 && (
        <button
          type="button"
          className="lightbox-seta lightbox-dir"
          onClick={(e) => {
            e.stopPropagation();
            onIndice((indice + 1) % total);
          }}
          aria-label="Próxima foto"
        >
          ›
        </button>
      )}
    </div>
  );
}

export default Lightbox;
