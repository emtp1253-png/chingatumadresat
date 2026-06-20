// Shared components — Lotería art, Sello, icons, etc.
// All SVG art is original geometric/iconographic — bold flat shapes,
// not recreations of any copyrighted lotería deck.

const { useState, useEffect, useRef, useMemo } = React;

// ─── LOTERÍA ART (geometric originals) ──────────────────────────────
// Each "art" is a bold flat composition inside a 100x100 viewBox.

const ArtSAT = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <rect x="18" y="14" width="64" height="76" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="3"/>
    <rect x="26" y="22" width="48" height="8" fill="#e63946"/>
    <rect x="26" y="36" width="48" height="3" fill="#1d1d1d"/>
    <rect x="26" y="44" width="36" height="3" fill="#1d1d1d"/>
    <rect x="26" y="52" width="40" height="3" fill="#1d1d1d"/>
    <rect x="26" y="60" width="30" height="3" fill="#1d1d1d"/>
    <circle cx="62" cy="76" r="10" fill="none" stroke="#e63946" strokeWidth="2.5"/>
    <text x="62" y="80" textAnchor="middle" fontFamily="Ultra,serif" fontSize="10" fill="#e63946">$</text>
  </svg>
);

const ArtMultа = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <circle cx="50" cy="50" r="36" fill="#e63946" stroke="#1d1d1d" strokeWidth="3"/>
    <rect x="22" y="46" width="56" height="8" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="2" transform="rotate(-45 50 50)"/>
    <text x="50" y="38" textAnchor="middle" fontFamily="Ultra,serif" fontSize="14" fill="#fffbe7">$$$</text>
  </svg>
);

const ArtContador = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <rect x="32" y="20" width="36" height="40" rx="18" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="3"/>
    <rect x="42" y="32" width="4" height="6" fill="#1d1d1d"/>
    <rect x="54" y="32" width="4" height="6" fill="#1d1d1d"/>
    <path d="M40 46 Q50 52 60 46" fill="none" stroke="#1d1d1d" strokeWidth="2.5"/>
    <rect x="22" y="58" width="56" height="28" fill="#0f7c3a" stroke="#1d1d1d" strokeWidth="3"/>
    <rect x="40" y="22" width="20" height="4" fill="#1d1d1d"/>
    <circle cx="42" cy="22" r="3" fill="#e63946" stroke="#1d1d1d" strokeWidth="1.5"/>
    <circle cx="58" cy="22" r="3" fill="#e63946" stroke="#1d1d1d" strokeWidth="1.5"/>
  </svg>
);

const ArtChofer = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <rect x="14" y="52" width="72" height="22" rx="3" fill="#0f7c3a" stroke="#1d1d1d" strokeWidth="3"/>
    <path d="M22 52 L30 36 L70 36 L78 52 Z" fill="#0f7c3a" stroke="#1d1d1d" strokeWidth="3"/>
    <rect x="34" y="40" width="14" height="10" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="2"/>
    <rect x="52" y="40" width="14" height="10" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="2"/>
    <circle cx="28" cy="76" r="7" fill="#1d1d1d"/>
    <circle cx="28" cy="76" r="3" fill="#fffbe7"/>
    <circle cx="72" cy="76" r="7" fill="#1d1d1d"/>
    <circle cx="72" cy="76" r="3" fill="#fffbe7"/>
    <rect x="44" y="22" width="12" height="10" fill="#e0a800" stroke="#1d1d1d" strokeWidth="2"/>
    <text x="50" y="30" textAnchor="middle" fontFamily="JetBrains Mono,monospace" fontSize="6" fontWeight="700" fill="#1d1d1d">TAXI</text>
  </svg>
);

const ArtEmprendedor = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <path d="M50 18 L62 38 L82 42 L68 56 L72 78 L50 68 L28 78 L32 56 L18 42 L38 38 Z" fill="#e0a800" stroke="#1d1d1d" strokeWidth="3" strokeLinejoin="round"/>
    <text x="50" y="56" textAnchor="middle" fontFamily="Ultra,serif" fontSize="16" fill="#1d1d1d">$</text>
  </svg>
);

const ArtEmpleado = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <rect x="20" y="34" width="60" height="50" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="3"/>
    <circle cx="50" cy="28" r="12" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="3"/>
    <rect x="38" y="44" width="24" height="6" fill="#e63946"/>
    <rect x="28" y="58" width="44" height="3" fill="#1d1d1d"/>
    <rect x="28" y="66" width="32" height="3" fill="#1d1d1d"/>
    <rect x="28" y="74" width="36" height="3" fill="#1d1d1d"/>
    <rect x="46" y="44" width="8" height="14" fill="#0f7c3a" stroke="#1d1d1d" strokeWidth="1.5"/>
  </svg>
);

const ArtPyme = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <rect x="14" y="40" width="30" height="44" fill="#0f7c3a" stroke="#1d1d1d" strokeWidth="3"/>
    <rect x="44" y="26" width="42" height="58" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="3"/>
    <rect x="20" y="48" width="8" height="8" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="1.5"/>
    <rect x="30" y="48" width="8" height="8" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="1.5"/>
    <rect x="20" y="60" width="8" height="8" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="1.5"/>
    <rect x="30" y="60" width="8" height="8" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="1.5"/>
    <rect x="52" y="34" width="10" height="10" fill="#e63946" stroke="#1d1d1d" strokeWidth="1.5"/>
    <rect x="68" y="34" width="10" height="10" fill="#e63946" stroke="#1d1d1d" strokeWidth="1.5"/>
    <rect x="52" y="50" width="10" height="10" fill="#e63946" stroke="#1d1d1d" strokeWidth="1.5"/>
    <rect x="68" y="50" width="10" height="10" fill="#e63946" stroke="#1d1d1d" strokeWidth="1.5"/>
    <rect x="60" y="66" width="10" height="18" fill="#1d1d1d"/>
  </svg>
);

const ArtGanadero = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <ellipse cx="50" cy="62" rx="28" ry="18" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="3"/>
    <circle cx="50" cy="42" r="14" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="3"/>
    <path d="M40 30 Q34 18 28 22 Q34 24 38 34" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="2.5"/>
    <path d="M60 30 Q66 18 72 22 Q66 24 62 34" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="2.5"/>
    <circle cx="44" cy="42" r="2" fill="#1d1d1d"/>
    <circle cx="56" cy="42" r="2" fill="#1d1d1d"/>
    <ellipse cx="50" cy="52" rx="6" ry="3" fill="#e63946" stroke="#1d1d1d" strokeWidth="1.5"/>
    <rect x="42" y="60" width="4" height="4" fill="#1d1d1d"/>
    <rect x="54" y="60" width="4" height="4" fill="#1d1d1d"/>
    <rect x="46" y="58" width="8" height="8" fill="#e0a800" stroke="#1d1d1d" strokeWidth="1.5" transform="rotate(45 50 62)"/>
  </svg>
);

const ArtAgricultor = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <rect x="0" y="68" width="100" height="20" fill="#0f7c3a"/>
    <rect x="0" y="68" width="100" height="3" fill="#1d1d1d"/>
    <circle cx="78" cy="24" r="12" fill="#e0a800" stroke="#1d1d1d" strokeWidth="3"/>
    <g stroke="#e0a800" strokeWidth="2">
      <line x1="78" y1="6" x2="78" y2="10"/>
      <line x1="78" y1="38" x2="78" y2="42"/>
      <line x1="60" y1="24" x2="64" y2="24"/>
      <line x1="92" y1="24" x2="96" y2="24"/>
    </g>
    <path d="M20 68 Q22 50 24 68" fill="#e0a800" stroke="#1d1d1d" strokeWidth="2"/>
    <path d="M28 68 Q30 46 32 68" fill="#e0a800" stroke="#1d1d1d" strokeWidth="2"/>
    <path d="M36 68 Q38 50 40 68" fill="#e0a800" stroke="#1d1d1d" strokeWidth="2"/>
    <path d="M44 68 Q46 44 48 68" fill="#e0a800" stroke="#1d1d1d" strokeWidth="2"/>
    <path d="M52 68 Q54 50 56 68" fill="#e0a800" stroke="#1d1d1d" strokeWidth="2"/>
  </svg>
);

const ArtFactura = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <path d="M24 14 L24 88 L32 82 L40 88 L48 82 L56 88 L64 82 L72 88 L76 14 Z" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="3" strokeLinejoin="round"/>
    <rect x="30" y="22" width="40" height="4" fill="#e63946"/>
    <rect x="30" y="32" width="30" height="2.5" fill="#1d1d1d"/>
    <rect x="30" y="40" width="36" height="2.5" fill="#1d1d1d"/>
    <rect x="30" y="48" width="22" height="2.5" fill="#1d1d1d"/>
    <rect x="30" y="60" width="40" height="2.5" fill="#1d1d1d"/>
    <text x="50" y="76" textAnchor="middle" fontFamily="Ultra,serif" fontSize="12" fill="#0f7c3a">$</text>
  </svg>
);

const ArtFirma = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <rect x="16" y="40" width="68" height="44" rx="3" fill="#1d1d1d"/>
    <rect x="16" y="40" width="68" height="44" rx="3" fill="none" stroke="#1d1d1d" strokeWidth="3"/>
    <path d="M30 40 L30 26 Q30 16 50 16 Q70 16 70 26 L70 40" fill="none" stroke="#1d1d1d" strokeWidth="4"/>
    <circle cx="50" cy="58" r="6" fill="#e0a800"/>
    <rect x="48" y="62" width="4" height="10" fill="#e0a800"/>
  </svg>
);

const ArtResico = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <circle cx="50" cy="50" r="34" fill="#0f7c3a" stroke="#1d1d1d" strokeWidth="3"/>
    <text x="50" y="58" textAnchor="middle" fontFamily="Ultra,serif" fontSize="22" fill="#fffbe7">1%</text>
    <text x="50" y="74" textAnchor="middle" fontFamily="JetBrains Mono,monospace" fontSize="7" fontWeight="700" fill="#fffbe7">RESICO</text>
  </svg>
);

const ArtCalavera = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <circle cx="50" cy="44" r="28" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="3"/>
    <rect x="36" y="72" width="28" height="10" fill="#fffbe7" stroke="#1d1d1d" strokeWidth="3"/>
    <circle cx="40" cy="44" r="6" fill="#1d1d1d"/>
    <circle cx="60" cy="44" r="6" fill="#1d1d1d"/>
    <path d="M40 44 L40 50 M60 44 L60 50" stroke="#e63946" strokeWidth="2"/>
    <path d="M48 56 L50 60 L52 56" fill="none" stroke="#1d1d1d" strokeWidth="2"/>
    <rect x="42" y="72" width="3" height="6" fill="#1d1d1d"/>
    <rect x="48.5" y="72" width="3" height="6" fill="#1d1d1d"/>
    <rect x="55" y="72" width="3" height="6" fill="#1d1d1d"/>
    <path d="M34 38 Q38 32 42 36" stroke="#e63946" strokeWidth="2" fill="none"/>
    <path d="M58 36 Q62 32 66 38" stroke="#e63946" strokeWidth="2" fill="none"/>
  </svg>
);

const ArtMaiz = () => (
  <svg viewBox="0 0 100 100" width="100%" height="100%">
    <ellipse cx="50" cy="58" rx="14" ry="30" fill="#e0a800" stroke="#1d1d1d" strokeWidth="3"/>
    <g fill="#1d1d1d">
      {[0,1,2,3,4,5,6,7].map(r =>
        [0,1,2].map(c => (
          <circle key={r+'-'+c} cx={42 + c*8} cy={36 + r*7} r="1.6"/>
        ))
      )}
    </g>
    <path d="M40 32 Q24 26 22 42 Q36 38 42 46" fill="#0f7c3a" stroke="#1d1d1d" strokeWidth="2.5"/>
    <path d="M60 32 Q76 26 78 42 Q64 38 58 46" fill="#0f7c3a" stroke="#1d1d1d" strokeWidth="2.5"/>
  </svg>
);

// Map audiences to art + names + numbers
const AUDIENCIAS = [
  { n: "01", name: "EL CHOFER",        sub: "uber · didi · rappi",     art: ArtChofer,       desc: "Deduce gasolina, mantenimiento y comisiones. Declaración en 4 minutos." },
  { n: "02", name: "EL EMPRENDEDOR",   sub: "freelancer · agencias",   art: ArtEmprendedor,  desc: "Factura, conciliación y planeación fiscal. Tu CFO sin sueldo de CFO." },
  { n: "03", name: "EL ASALARIADO",    sub: "empleado · sueldos",      art: ArtEmpleado,     desc: "Anual lista en 10 min. Saldo a favor garantizado o te devolvemos." },
  { n: "04", name: "LA PYME",          sub: "1-50 empleados",          art: ArtPyme,         desc: "Nómina, ISR retenido, IVA y reportes financieros en un panel." },
  { n: "05", name: "EL GANADERO",      sub: "rancho · pecuario",       art: ArtGanadero,     desc: "Régimen ganadero, AGAPES y subsidios. Tu contador conoce el campo." },
  { n: "06", name: "EL AGRICULTOR",    sub: "siembra · cosecha",       art: ArtAgricultor,   desc: "AGAPES, exenciones y facilidades. Le entendemos al campo mexicano." },
  { n: "07", name: "LA PFAE",          sub: "actividad empresarial",   art: ArtFactura,      desc: "Persona Física con Actividad Empresarial. Facturas, gastos y declaración mensual." },
  { n: "08", name: "EL RESICO",        sub: "régimen simplificado",    art: ArtResico,       desc: "Tasa del 1% al 2.5%. Te dejamos pagando lo mínimo legal, ni un peso más." },
];

// ─── Sello paródico ─────────────────────────────────────────────────
function Sello({ children, sub, style }) {
  return (
    <div className="sello" style={style}>
      <div>
        <span className="big">{children}</span>
        {sub && <span className="small">{sub}</span>}
      </div>
    </div>
  );
}

// ─── LoteriaCard reusable ───────────────────────────────────────────
function LoteriaCard({ num, name, sub, art: Art, tilt, onClick, children }) {
  const cls = "loteria " + (tilt === 'l' ? 'tilt-l' : tilt === 'r' ? 'tilt-r' : 'flat');
  return (
    <div className={cls} onClick={onClick} style={onClick ? { cursor: 'pointer' } : null}>
      {num && <div className="loteria-num">{num}</div>}
      <div className="loteria-art">{Art && <Art />}</div>
      <div className="loteria-name">
        {name}
        {sub && <small>{sub}</small>}
      </div>
      {children}
    </div>
  );
}

// ─── Brand mark + nav ───────────────────────────────────────────────
function BrandMark({ small }) {
  const size = small ? 28 : 36;
  const fs = small ? 14 : 18;
  return (
    <div className="brand-mark" style={{ width: size, height: size, fontSize: fs }}>
      ✕
    </div>
  );
}

function Nav({ route, setRoute }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand" onClick={() => setRoute('home')} style={{ cursor: 'pointer' }}>
          <BrandMark />
          <div className="brand-name">
            CHINGA TU MADRE
            <small>S.A.T. — contabilidad popular®</small>
          </div>
        </div>
        <div className="nav-links">
          <a className={route === 'home' ? 'active' : ''} onClick={() => setRoute('home')}>Inicio</a>
          <a onClick={() => scrollToId('audiencias')}>¿Para quién?</a>
          <a onClick={() => scrollToId('features')}>Qué hacemos</a>
          <a className={route === 'calc' ? 'active' : ''} onClick={() => setRoute('calc')}>Calculadora</a>
          <a className={route === 'dash' ? 'active' : ''} onClick={() => setRoute('dash')}>Dashboard</a>
          <a onClick={() => scrollToId('precios')}>Precios</a>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-sm btn-ghost">Iniciar sesión</button>
          <button className="btn btn-sm btn-primary">Empezar gratis</button>
        </div>
      </div>
    </nav>
  );
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
}

// Export to window for cross-script use
Object.assign(window, {
  ArtSAT, ArtMultа, ArtContador, ArtChofer, ArtEmprendedor, ArtEmpleado,
  ArtPyme, ArtGanadero, ArtAgricultor, ArtFactura, ArtFirma, ArtResico,
  ArtCalavera, ArtMaiz,
  AUDIENCIAS, Sello, LoteriaCard, BrandMark, Nav, scrollToId,
});
