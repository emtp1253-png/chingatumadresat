// Landing page — Chinga tu Madre SAT
const { useState: useStateLanding } = React;

function Landing({ setRoute, tone }) {
  return (
    <>
      <Hero setRoute={setRoute} tone={tone} />
      <Marquee />
      <Audiencias />
      <Features />
      <CalcTeaser setRoute={setRoute} />
      <Pricing tone={tone} />
      <Testimonios />
      <Garantia />
      <FAQ />
      <CTAFinal setRoute={setRoute} tone={tone} />
      <Footer />
    </>
  );
}

function Hero({ setRoute, tone }) {
  const title = tone === 'duro'
    ? <>Mándalo a <span className="strike">la chingada</span><br/><span className="rojo">al SAT</span> sin sudar.</>
    : <>Págale al <span className="strike">SAT</span><br/><span className="verde">menos</span>, legal.</>;

  return (
    <section className="hero">
      <div className="hero-inner">
        <div>
          <div className="eyebrow">
            <span className="dot"></span>
            <span>RFC verificado · CFDI 4.0 · Contadores de carne y hueso</span>
          </div>
          <h1 className="hero-title">{title}</h1>
          <p className="hero-sub">
            Contabilidad 100% en línea para <b>choferes, freelancers, asalariados, PyMEs, ganaderos y agricultores</b>.
            Conectamos tu e.firma, presentamos tus declaraciones y te conseguimos saldo a favor — o no nos pagas.
          </p>
          <div className="hero-cta">
            <button className="btn btn-lg btn-primary" onClick={() => setRoute('calc')}>
              Calcula cuánto te devuelve el SAT →
            </button>
            <button className="btn btn-lg btn-ghost" onClick={() => setRoute('dash')}>
              Ver el panel
            </button>
          </div>
          <div className="hero-mini-trust">
            <span><b>+47,000</b> contribuyentes</span>
            <span><b>$182M</b> recuperados del SAT</span>
            <span><b>4.9★</b> en Google</span>
          </div>
        </div>

        <div className="hero-art">
          <LoteriaCard num="01" name="EL SAT" sub="el villano" art={window.ArtSAT}/>
          <LoteriaCard num="02" name="LA MULTA" sub="ya no más" art={window.ArtMultа}/>
          <LoteriaCard num="03" name="EL CONTADOR" sub="tu nuevo aliado" art={window.ArtContador}/>
          <LoteriaCard num="04" name="LA CALAVERA" sub="del fisco" art={window.ArtCalavera}/>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "DECLARACIÓN MENSUAL EN 4 MINUTOS",
    "CFDI 4.0 ILIMITADAS",
    "SALDO A FAVOR GARANTIZADO",
    "CHAT CON CONTADOR HUMANO",
    "CONECTADO AL SAT 24/7",
    "DESDE $199 AL MES",
  ];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...items, ...items, ...items].map((t, i) => (
          <span key={i}>{t} <em>✕</em></span>
        ))}
      </div>
    </div>
  );
}

function Audiencias() {
  return (
    <section id="audiencias" className="section tinted">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <div className="kicker">PARA TODOS LOS QUE LE DEBEN AL SAT</div>
            <h2>Si pagas impuestos en México,<br/>te toca <em style={{fontStyle:'normal', color:'var(--rojo)'}}>esta lotería</em>.</h2>
          </div>
          <p>Elige tu carta. Cada régimen tiene su contador especializado, sus deducciones y su flujo automatizado. No hay configuración, no hay PDFs.</p>
        </div>

        <div className="aud-grid">
          {window.AUDIENCIAS.map((a, i) => (
            <LoteriaCard
              key={a.n}
              num={a.n}
              name={a.name}
              sub={a.sub}
              art={a.art}
              tilt={i % 3 === 0 ? 'l' : i % 3 === 1 ? 'flat' : 'r'}
              onClick={() => window.alert(`Régimen ${a.name.replace('EL ','').replace('LA ','')} — onboarding aquí`)}
            />
          ))}
        </div>

        <div style={{ marginTop: 36, display: 'flex', gap: 14, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
          <span className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', color: 'var(--muted)', textTransform: 'uppercase' }}>
            ¿No estás seguro de tu régimen?
          </span>
          <button className="btn btn-sm btn-dark">Te lo diagnosticamos gratis →</button>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const feats = [
    { n: "/01", t: "Declaración mensual automática", d: "Conectamos tu RFC con e.firma. Cada día 17 mandamos la declaración con o sin tu intervención. Tú decides.", tag: "AUTOPILOTO" },
    { n: "/02", t: "Facturación CFDI 4.0", d: "Emite, recibe y cancela facturas ilimitadas. Validación contra catálogo SAT en tiempo real, sin sustos.", tag: "SAT-READY" },
    { n: "/03", t: "Conciliación bancaria", d: "Sincroniza BBVA, Santander, Banorte, HSBC, Nu y 14 más. Cada movimiento se clasifica solo y se cruza con tus facturas.", tag: "17 BANCOS" },
    { n: "/04", t: "Calculadora ISR · IVA", d: "Simula tu carga fiscal antes de pagar. Cambia régimen, ingresos y deducciones; ve el impacto en pesos al instante.", tag: "EN VIVO" },
    { n: "/05", t: "Contador humano por chat", d: "WhatsApp y chat web. Respuesta promedio: 11 minutos en horario hábil. Sí, contadores reales con cédula.", tag: "11 MIN" },
    { n: "/06", t: "Avisos antes de la multa", d: "Recordatorios por SMS, WhatsApp y mail. Si nosotros olvidamos un plazo, nosotros pagamos la multa. Por escrito.", tag: "GARANTÍA" },
  ];
  return (
    <section id="features" className="section">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <div className="kicker">QUÉ HACE LA PLATAFORMA</div>
            <h2>Todo lo que tu<br/>contador hace mal,<br/>pero automático.</h2>
          </div>
          <p>Una plataforma 100% en línea conectada al SAT. Sin instalar nada, sin Excel, sin PDFs perdidos en el WhatsApp del despacho.</p>
        </div>

        <div className="feat-grid">
          {feats.map((f) => (
            <div className="feat-cell" key={f.n}>
              <div className="feat-num">{f.n}</div>
              <h3>{f.t}</h3>
              <p>{f.d}</p>
              <span className="feat-tag">{f.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CalcTeaser({ setRoute }) {
  return (
    <section className="section verde">
      <div className="section-inner" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 60, alignItems: 'center' }}>
        <div>
          <div className="kicker">CALCULADORA ISR · IVA</div>
          <h2 style={{ color: 'var(--paper)' }}>
            Adivina cuánto te<br/>regresa el SAT.<br/>
            <span style={{ color: 'var(--mostaza)' }}>Spoiler: más de lo que crees.</span>
          </h2>
          <p style={{ maxWidth: 560, fontSize: 17, marginTop: 20, marginBottom: 28 }}>
            En promedio nuestros usuarios recuperan <b>$8,940 al año</b> en saldo a favor. No es magia, es contabilidad bien hecha.
          </p>
          <button className="btn btn-lg" style={{ background: 'var(--mostaza)', color: 'var(--ink)' }} onClick={() => setRoute('calc')}>
            Abrir calculadora interactiva →
          </button>
        </div>
        <Sello sub="EL SAT TE DEBE">$ 8,940</Sello>
      </div>
    </section>
  );
}

function Pricing({ tone }) {
  const plans = [
    {
      name: "EL ASALARIADO",
      price: "$199",
      per: "/ mes",
      quip: tone === 'duro' ? "Menos que una tortillería al mes." : "Lo que cuesta un Uber al aeropuerto.",
      feats: [
        "Declaración anual incluida",
        "Saldo a favor garantizado",
        "Recordatorios y avisos",
        "Chat con contador humano",
        "Facturas para deducciones personales",
      ],
    },
    {
      name: "EL EMPRENDEDOR",
      price: "$499",
      per: "/ mes",
      quip: tone === 'duro' ? "Duele menos que una multa del SAT ($6,400 mín.)" : "El plan más popular. 7 de cada 10 lo eligen.",
      feats: [
        "Declaraciones mensuales + anual",
        "CFDI 4.0 ilimitadas",
        "Conciliación bancaria automática",
        "Calculadora ISR/IVA en vivo",
        "Contador asignado por nombre",
        "Soporte WhatsApp prioritario",
      ],
      featured: true,
      ribbon: "EL MÁS PEDIDO",
    },
    {
      name: "LA PYME",
      price: "$1,499",
      per: "/ mes",
      quip: tone === 'duro' ? "Un despacho cobra $8,000 y te ignora." : "Hasta 50 empleados. Nómina incluida.",
      feats: [
        "Todo lo anterior",
        "Nómina hasta 50 empleados",
        "Reportes financieros mensuales",
        "Estados financieros para banco",
        "Auditoría preventiva trimestral",
        "Contador senior + auxiliar",
      ],
    },
  ];

  return (
    <section id="precios" className="section">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <div className="kicker">PRECIOS</div>
            <h2>Más barato que<br/>una multa del SAT.</h2>
          </div>
          <p>Sin contratos. Sin letras chiquitas. Si en 30 días no te ahorramos al menos lo que cuesta el plan, te regresamos cada peso.</p>
        </div>

        <div className="price-grid">
          {plans.map((p) => (
            <div key={p.name} className={"price-card " + (p.featured ? 'featured' : '')}>
              {p.ribbon && <div className="ribbon">{p.ribbon}</div>}
              <div className="price-name">{p.name}</div>
              <div className="price-num">{p.price}<small> {p.per}</small></div>
              <div className="price-quip">// {p.quip}</div>
              <ul className="price-list">
                {p.feats.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
              <button className={"btn " + (p.featured ? 'btn-primary' : 'btn-dark')}>
                Empezar con {p.name.toLowerCase().replace('el ','').replace('la ','')} →
              </button>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 40, textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          + RESICO desde $99/mes · Ganaderos y agricultores planes especiales · Anual con 2 meses gratis
        </div>
      </div>
    </section>
  );
}

function Testimonios() {
  const items = [
    {
      txt: "Llevaba 3 años pagando $4,800 al SAT cada mes. En el primer mes con ellos me regresaron $11,200 de saldo a favor. Se me cayó el alma de no haberlos conocido antes.",
      who: "Mariana R.", role: "Diseñadora freelance · CDMX", av: "M",
    },
    {
      txt: "Soy chofer de Uber. Antes no sabía ni qué era una deducción. Ahora cada gasolinazo me sirve. Y el chat me contesta hasta los domingos.",
      who: "Joel A.", role: "Chofer plataforma · GDL", av: "J",
    },
    {
      txt: "Tenemos rancho en Sonora. Por fin un contador que entiende AGAPES y no nos cobra lo que cuesta una vaca. Recomendadísimos.",
      who: "Don Beto", role: "Ganadero · Hermosillo", av: "B",
    },
  ];
  return (
    <section className="section tinted">
      <div className="section-inner">
        <div className="section-head">
          <div>
            <div className="kicker">LO QUE DICEN</div>
            <h2>Testimonios de raza.</h2>
          </div>
          <p>47,000+ contribuyentes ya nos dejaron su contabilidad. Esto es lo que cuentan.</p>
        </div>
        <div className="testi-grid">
          {items.map((t, i) => (
            <div className="testi" key={i}>
              <blockquote>{t.txt}</blockquote>
              <div className="testi-who">
                <div className="testi-avatar">{t.av}</div>
                <div className="testi-meta">
                  <b>{t.who}</b>
                  <small>{t.role}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Garantia() {
  return (
    <section className="section dark">
      <div className="section-inner" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
        <div>
          <div className="kicker">LA GARANTÍA CABRONA</div>
          <h2 style={{ color: 'var(--paper)' }}>
            Si el SAT te multa<br/>por algo nuestro,<br/>
            <span style={{ color: 'var(--mostaza)' }}>la pagamos nosotros.</span>
          </h2>
          <p style={{ fontSize: 17, marginTop: 20, color: 'rgba(255,251,231,.8)', maxWidth: 540 }}>
            Por escrito, en el contrato. Si nuestro equipo se equivoca en una declaración,
            omite un plazo o calcula mal un impuesto y el SAT te multa, nosotros cubrimos
            el 100% de la multa más los intereses. Sin asteriscos.
          </p>
          <div style={{ display: 'flex', gap: 32, marginTop: 32, flexWrap: 'wrap' }}>
            <div>
              <div className="display" style={{ fontSize: 48, color: 'var(--mostaza)' }}>$0</div>
              <div className="mono" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,251,231,.6)' }}>multas pagadas por usuarios en 2025</div>
            </div>
            <div>
              <div className="display" style={{ fontSize: 48, color: 'var(--mostaza)' }}>100%</div>
              <div className="mono" style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,251,231,.6)' }}>declaraciones presentadas a tiempo</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', placeItems: 'center' }}>
          <Sello sub="VS. MULTAS DEL SAT">BLINDADO</Sello>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useStateLanding(0);
  const items = [
    {
      q: "¿En serio el SAT me va a regresar dinero?",
      a: "Si eres asalariado y tienes deducciones personales (escuela, hospitales, créditos hipotecarios, donativos, gastos funerarios, gastos médicos), casi seguro. Nuestro promedio histórico: $8,940 anuales por usuario. Te lo decimos en 5 minutos con la calculadora.",
    },
    {
      q: "¿Necesito mi e.firma o contraseña del SAT?",
      a: "Solo la e.firma (archivos .cer y .key + contraseña). La guardamos con encriptación AES-256 y nunca compartimos tu información. Si prefieres, puedes operar solo con tu CIEC para algunas funciones limitadas.",
    },
    {
      q: "¿Qué pasa si ya tengo contador?",
      a: "Lo cambias en una llamada. Hacemos la transición gratis: pedimos tu información al despacho anterior, revisamos los últimos 6 meses y empezamos limpios. Cero papeleo de tu lado.",
    },
    {
      q: "¿Y si el SAT me hace una auditoría?",
      a: "Te asignamos un contador senior dedicado durante todo el proceso, sin costo adicional. Hemos defendido 312 auditorías con tasa de éxito del 94%. Todos los respaldos están en nuestra plataforma listos para entregar.",
    },
    {
      q: "¿Cómo cancelo?",
      a: "Un botón. Sin llamadas, sin retención, sin papeleo. Te llevas toda tu información en CSV y XML. Si cancelas dentro de 30 días, te regresamos el 100% — incluso si ya presentaste declaraciones.",
    },
    {
      q: "¿En serio se llaman así?",
      a: "Sí. Es un nombre. La razón social en el RFC es CTM Servicios Contables S.A.P.I. de C.V. — la marca comercial es la expresión que todos pensamos cuando llega abril. Nos pareció más honesto.",
    },
  ];
  return (
    <section className="section">
      <div className="section-inner" style={{ maxWidth: 960 }}>
        <div className="section-head" style={{ marginBottom: 32 }}>
          <div>
            <div className="kicker">PREGUNTAS QUE NOS HACEN</div>
            <h2>Lo que todos dudan<br/>antes de aventarse.</h2>
          </div>
        </div>
        <div className="faq">
          {items.map((it, i) => (
            <div className="faq-item" key={i}>
              <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{it.q}</span>
                <span className="plus">{open === i ? '–' : '+'}</span>
              </button>
              {open === i && <div className="faq-a">{it.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTAFinal({ setRoute, tone }) {
  return (
    <section className="section rojo">
      <div className="section-inner" style={{ textAlign: 'center', padding: '40px 0' }}>
        <div className="kicker" style={{ justifyContent: 'center' }}>ÚLTIMA LLAMADA</div>
        <h2 style={{ fontSize: 'clamp(56px, 8vw, 110px)', margin: '0 auto 28px', color: 'var(--paper)', maxWidth: 1100 }}>
          {tone === 'duro' ? <>Deja de regalarle<br/>tu dinero al SAT.</> : <>Tu contabilidad,<br/>finalmente bien hecha.</>}
        </h2>
        <p style={{ fontSize: 19, maxWidth: 600, margin: '0 auto 36px' }}>
          30 días gratis. Sin tarjeta de crédito. Sin contratos. Si no te enamoras, ni te enteras.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-lg" style={{ background: 'var(--paper)', color: 'var(--ink)' }} onClick={() => setRoute('calc')}>
            Empezar gratis →
          </button>
          <button className="btn btn-lg btn-dark">
            Hablar con un humano
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand">CHINGA TU<br/>MADRE S.A.T.</div>
            <p style={{ fontSize: 13.5, color: 'rgba(255,251,231,.7)', maxWidth: 320, marginTop: 12 }}>
              Contabilidad popular para los que pagan impuestos en México.
              Hecho con cariño y muchísimo coraje desde 2023.
            </p>
            <div className="mono" style={{ fontSize: 10.5, color: 'rgba(255,251,231,.4)', letterSpacing: '0.15em', marginTop: 20 }}>
              CTM SERVICIOS CONTABLES SAPI DE CV<br/>
              RFC: CTM230914AB1 · CDMX, MX
            </div>
          </div>
          <div>
            <h4>Por régimen</h4>
            <ul>
              <li><a>RESICO</a></li>
              <li><a>Personas físicas</a></li>
              <li><a>Actividad empresarial</a></li>
              <li><a>Plataformas digitales</a></li>
              <li><a>Asalariados</a></li>
              <li><a>AGAPES (campo)</a></li>
              <li><a>PyMEs</a></li>
            </ul>
          </div>
          <div>
            <h4>Plataforma</h4>
            <ul>
              <li><a>Calculadora ISR</a></li>
              <li><a>Facturación CFDI</a></li>
              <li><a>Dashboard</a></li>
              <li><a>App móvil</a></li>
              <li><a>API para developers</a></li>
            </ul>
          </div>
          <div>
            <h4>Soporte</h4>
            <ul>
              <li><a>Centro de ayuda</a></li>
              <li><a>Chat con contador</a></li>
              <li><a>WhatsApp 55 4400 0000</a></li>
              <li><a>Estado del SAT</a></li>
              <li><a>Blog fiscal</a></li>
              <li><a>Aviso de privacidad</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 — Hecho con coraje en México 🇲🇽</span>
          <span>Marca registrada · IMPI · Tomo 4451</span>
        </div>
      </div>
    </footer>
  );
}

window.Landing = Landing;
