export default function Footer() {
  return (
    <footer className="pie">
      <div className="contenedor pie-grid">
        <div className="pie-marca">
          <p className="f-marca"><span className="t-serif">Al</span> <span className="t-sans">grano</span></p>
          <p className="f-promesa">Tu grupo de WhatsApp, solo lo que importa.</p>
        </div>
        <ul className="f-lista">
          <li>Tu chat no se guarda</li>
          <li>Sin cuentas ni registros</li>
          <li><a href="https://github.com/ISBR462/algrano" target="_blank" rel="noopener">Código abierto en GitHub</a></li>
        </ul>
      </div>
      <div className="pie-gigante" aria-hidden="true">
        <span>AL grano</span>
      </div>
      <div className="contenedor">
        <p className="f-legal">© 2026 AlGrano · Hecho en Manta, Ecuador · Supabase + Gemini</p>
      </div>
    </footer>
  );
}
