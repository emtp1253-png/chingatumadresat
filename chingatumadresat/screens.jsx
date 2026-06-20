// Dashboard + Calculadora screens
const { useState: useStateScreens, useMemo: useMemoScreens } = React;

// ─── DASHBOARD ─────────────────────────────────────────────────────
function Dashboard() {
  const txs = [
    { name: "Uber Eats", sub: "Pago plataforma", amt: "+$4,820.00", tag: "INGRESO", dir: "in" },
    { name: "PEMEX Estación 4892", sub: "Gasolina · Magna", amt: "−$890.00", tag: "DEDUCIBLE", dir: "out" },
    { name: "OXXO", sub: "Café · no deducible", amt: "−$38.00", tag: "GASTO", dir: "out" },
    { name: "Cliente Acme S.A.", sub: "CFDI #A-0042 · cobrada", amt: "+$12,400.00", tag: "INGRESO", dir: "in" },
    { name: "Telmex", sub: "Servicio internet", amt: "−$649.00", tag: "DEDUCIBLE", dir: "out" },
    { name: "Costco", sub: "Insumos oficina", amt: "−$2,140.00", tag: "DEDUCIBLE", dir: "out" },
    { name: "Cliente Pixel Ltd.", sub: "CFDI #A-0043 · cobrada", amt: "+$8,200.00", tag: "INGRESO", dir: "in" },
  ];

  return (
    <div className="app-shell">
      <aside className="side">
        <div className="side-brand">
          <BrandMark small />
          <div className="brand-name" style={{ fontFamily: 'var(--display)', fontSize: 18, color: 'var(--paper)' }}>
            CTM SAT
            <small style={{ color: 'rgba(255,251,231,.5)', fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', display: 'block', marginTop: 2 }}>panel · v2.4</small>
          </div>
        </div>

        <div>
          <div className="side-section">Tu cuenta</div>
          <div className="side-nav">
            <a className="active"><span className="ico">◉</span> Resumen</a>
            <a><span className="ico">$</span> Movimientos</a>
            <a><span className="ico">≡</span> Facturas (CFDI)</a>
            <a><span className="ico">⟲</span> Conciliación</a>
            <a><span className="ico">▤</span> Declaraciones</a>
          </div>
        </div>

        <div>
          <div className="side-section">Fiscal</div>
          <div className="side-nav">
            <a><span className="ico">%</span> Calculadora ISR</a>
            <a><span className="ico">!</span> Próximos plazos</a>
            <a><span className="ico">📁</span> Documentos</a>
          </div>
        </div>

        <div>
          <div className="side-section">Ayuda</div>
          <div className="side-nav">
            <a><span className="ico">💬</span> Chat con contador</a>
            <a><span className="ico">?</span> Centro de ayuda</a>
          </div>
        </div>

        <div style={{ marginTop: 'auto', padding: 12, border: '1px dashed rgba(255,251,231,.3)', borderRadius: 4 }}>
          <div className="mono" style={{ fontSize: 10, letterSpacing: '0.15em', color: 'var(--mostaza)', textTransform: 'uppercase' }}>Contador asignado</div>
          <div style={{ marginTop: 6, fontSize: 13, fontWeight: 600 }}>Lic. Rocío Pérez</div>
          <div style={{ fontSize: 11, color: 'rgba(255,251,231,.6)' }}>Cédula 7849221</div>
        </div>
      </aside>

      <main className="main">
        <div className="main-head">
          <div>
            <h1>Hola, Mariana.</h1>
            <p>Régimen <b>RESICO PF</b> · RFC PERM870321K10 · Periodo: <b>Noviembre 2025</b></p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-sm">Exportar mes</button>
            <button className="btn btn-sm btn-primary">+ Nueva factura</button>
          </div>
        </div>

        <div className="alert">
          <span className="alert-tag">!</span>
          <div style={{ flex: 1 }}>
            <b>Declaración mensual lista para enviar.</b>{' '}
            <span style={{ fontSize: 13 }}>ISR a pagar: <b className="display" style={{ fontSize: 18 }}>$2,134.00</b> · IVA a favor: <b className="display" style={{ fontSize: 18, color: 'var(--verde)' }}>$1,420.00</b> · vence el 17 dic.</span>
          </div>
          <button className="btn btn-sm btn-dark">Revisar y enviar →</button>
        </div>

        <div className="kpi-grid">
          <div className="kpi">
            <div className="kpi-lbl">Ingresos del mes</div>
            <div className="kpi-val">$84,320</div>
            <span className="kpi-delta">+18% vs. oct</span>
          </div>
          <div className="kpi">
            <div className="kpi-lbl">Gastos deducibles</div>
            <div className="kpi-val">$22,180</div>
            <span className="kpi-delta">+4%</span>
          </div>
          <div className="kpi">
            <div className="kpi-lbl">ISR estimado</div>
            <div className="kpi-val">$2,134</div>
            <span className="kpi-delta neg">vence 17 dic</span>
          </div>
          <div className="kpi">
            <div className="kpi-lbl">Saldo a favor 2025</div>
            <div className="kpi-val" style={{ color: 'var(--verde)' }}>$11,820</div>
            <span className="kpi-delta">acumulado</span>
          </div>
        </div>

        <div className="dash-grid">
          <div className="card">
            <div className="card-head">
              <h3>Ingresos vs. gastos · 6 meses</h3>
              <span className="meta">Jun — Nov 2025</span>
            </div>
            <div className="chart-wrap">
              <div className="chart">
                {[
                  { in: 65, out: 40, m: "JUN" },
                  { in: 70, out: 38, m: "JUL" },
                  { in: 58, out: 42, m: "AGO" },
                  { in: 72, out: 46, m: "SEP" },
                  { in: 68, out: 38, m: "OCT" },
                  { in: 84, out: 26, m: "NOV" },
                ].map((b, i) => (
                  <React.Fragment key={i}>
                    <div className="bar" style={{ height: b.in + '%' }}>
                      <span>${b.in}k</span>
                    </div>
                    <div className="bar due" style={{ height: b.out + '%' }}/>
                  </React.Fragment>
                ))}
              </div>
              <div className="chart-x">
                {["JUN","JUL","AGO","SEP","OCT","NOV"].map(m => <div key={m}>{m}</div>)}
              </div>
              <div style={{ display: 'flex', gap: 16, marginTop: 16, fontSize: 12 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, background: 'var(--verde)', border: '1.5px solid var(--ink)' }}/> Ingresos</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, background: 'var(--rojo)', border: '1.5px solid var(--ink)' }}/> Gastos deducibles</span>
              </div>
            </div>
          </div>

          <div className="card chat-card">
            <div className="card-head">
              <h3>Chat con tu contador</h3>
              <span className="meta">EN LÍNEA · Rocío</span>
            </div>
            <div className="chat-body">
              <div className="msg bot">
                Hola Mariana. Vi que subiste el ticket del Costco. Lo clasifiqué como insumos de oficina, ya está deducible. ¿Confirmamos?
                <small>Rocío · 10:42</small>
              </div>
              <div className="msg user">
                Sí porfa. Y oye, ¿lo de Telmex también va?
                <small>Tú · 10:43</small>
              </div>
              <div className="msg bot">
                Sí va. Lo dejo al 80% deducible porque también lo usas para uso personal según declaraste. Si quieres lo subo al 100% necesito el comprobante del CFDI desglosado.
                <small>Rocío · 10:43</small>
              </div>
              <div className="msg user">
                Va al 80% está bien.
                <small>Tú · 10:44</small>
              </div>
              <div className="msg bot">
                Listo. Ya quedó. Tu declaración del mes te queda en $2,134 de ISR a pagar. ¿Quieres que la mande hoy o esperamos a que entren tus dos facturas pendientes?
                <small>Rocío · 10:44</small>
              </div>
            </div>
            <div className="chat-input">
              <input placeholder="Escribe a tu contador..." />
              <button className="btn btn-sm btn-dark">↑</button>
            </div>
          </div>
        </div>

        <div className="card" style={{ marginTop: 20 }}>
          <div className="card-head">
            <h3>Movimientos recientes</h3>
            <span className="meta">7 de 142 · ver todos</span>
          </div>
          <div className="card-body" style={{ paddingTop: 4 }}>
            {txs.map((t, i) => (
              <div className="tx-row" key={i}>
                <div className={"tx-dot " + (t.dir === 'out' ? 'out' : '')}/>
                <div className="tx-name">
                  {t.name}
                  <small>{t.sub}</small>
                </div>
                <span className="tx-tag">{t.tag}</span>
                <div className="tx-amt" style={{ color: t.dir === 'in' ? 'var(--verde)' : 'var(--ink)' }}>{t.amt}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

// ─── CALCULADORA ───────────────────────────────────────────────────
function Calculadora() {
  const [regimen, setRegimen] = useStateScreens('resico');
  const [ingresos, setIngresos] = useStateScreens(45000);
  const [gastos, setGastos] = useStateScreens(8000);
  const [retenido, setRetenido] = useStateScreens(0);

  const calc = useMemoScreens(() => {
    const i = Number(ingresos) || 0;
    const g = Number(gastos) || 0;
    const r = Number(retenido) || 0;

    let isr = 0, iva = 0, util = i - g;
    if (regimen === 'resico') {
      // RESICO PF tasa por rangos (simplificado)
      if (i <= 25000) isr = i * 0.01;
      else if (i <= 50000) isr = i * 0.011;
      else if (i <= 83333) isr = i * 0.015;
      else if (i <= 208333) isr = i * 0.02;
      else isr = i * 0.025;
      iva = (i - g) * 0.16;
    } else if (regimen === 'pfae') {
      // tarifa simplificada PFAE
      isr = Math.max(0, (i - g)) * 0.21;
      iva = (i - g) * 0.16;
    } else if (regimen === 'asalariado') {
      // ISR retenido vs. recalculo
      isr = Math.max(0, i * 0.16 - g * 0.30);
      iva = 0;
    } else if (regimen === 'plataforma') {
      // Choferes
      isr = i * 0.021;
      iva = i * 0.08;
    }

    const total = Math.max(0, isr + iva - r);
    const aFavor = r > (isr + iva) ? r - (isr + iva) : 0;
    return { isr, iva, total, aFavor, util };
  }, [regimen, ingresos, gastos, retenido]);

  const fmt = (n) => '$' + Math.round(n).toLocaleString('es-MX');

  return (
    <div style={{ padding: '60px 28px', background: 'var(--paper-2)', minHeight: 'calc(100vh - 78px)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div className="kicker" style={{ justifyContent: 'center' }}>CALCULADORA FISCAL</div>
          <h1 className="display" style={{ fontSize: 'clamp(48px, 6vw, 84px)', margin: '0 0 12px', lineHeight: 0.95 }}>
            ¿Cuánto te toca pagar?
          </h1>
          <p style={{ fontSize: 17, maxWidth: 600, margin: '0 auto', color: 'var(--muted)' }}>
            Estimación al instante. No te pide e.firma. Cambia los números y ve qué pasa en tiempo real.
          </p>
        </div>

        <div className="calc">
          <div className="calc-grid">
            <div>
              <h3 className="display" style={{ fontSize: 26, margin: '0 0 20px' }}>Tu situación</h3>

              <div className="calc-field">
                <label>Régimen fiscal</label>
                <select value={regimen} onChange={(e) => setRegimen(e.target.value)}>
                  <option value="resico">RESICO Persona Física</option>
                  <option value="pfae">Persona Física Actividad Empresarial</option>
                  <option value="asalariado">Asalariado (sueldos)</option>
                  <option value="plataforma">Plataforma digital (chofer/repartidor)</option>
                </select>
              </div>

              <div className="calc-field">
                <label>Ingresos del mes (MXN)</label>
                <input type="number" value={ingresos} onChange={(e) => setIngresos(e.target.value)} />
                <input type="range" min="0" max="500000" step="1000" value={ingresos} onChange={(e) => setIngresos(e.target.value)} style={{ marginTop: 8 }} />
              </div>

              <div className="calc-field">
                <label>Gastos deducibles (MXN)</label>
                <input type="number" value={gastos} onChange={(e) => setGastos(e.target.value)} />
                <input type="range" min="0" max="200000" step="500" value={gastos} onChange={(e) => setGastos(e.target.value)} style={{ marginTop: 8 }} />
              </div>

              <div className="calc-field">
                <label>ISR ya retenido (MXN)</label>
                <input type="number" value={retenido} onChange={(e) => setRetenido(e.target.value)} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: 'var(--muted)', marginTop: 8, fontFamily: 'var(--mono)' }}>
                <span style={{ width: 8, height: 8, background: 'var(--verde)', borderRadius: '50%' }}/>
                Cálculo actualizado en tiempo real
              </div>
            </div>

            <div>
              <h3 className="display" style={{ fontSize: 26, margin: '0 0 20px' }}>Resultado</h3>
              <div className="calc-result">
                <div className="calc-result-row">
                  <span className="lbl">ISR estimado</span>
                  <span className="val">{fmt(calc.isr)}</span>
                </div>
                <div className="calc-result-row">
                  <span className="lbl">IVA del periodo</span>
                  <span className="val">{fmt(calc.iva)}</span>
                </div>
                <div className="calc-result-row">
                  <span className="lbl">Menos retenido</span>
                  <span className="val" style={{ color: 'var(--verde)' }}>−{fmt(retenido)}</span>
                </div>
                <div className="calc-result-row total">
                  <span className="lbl">{calc.aFavor > 0 ? 'A FAVOR' : 'TOTAL A PAGAR'}</span>
                  <span className="val">{fmt(calc.aFavor > 0 ? calc.aFavor : calc.total)}</span>
                </div>
              </div>

              <div style={{ marginTop: 20, padding: 16, background: 'var(--paper-2)', border: '2px dashed var(--ink)', borderRadius: 4 }}>
                <div className="mono" style={{ fontSize: 10.5, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 6 }}>
                  Lo que pasaría con nosotros
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.5 }}>
                  Con un buen contador detectaríamos en promedio <b>{fmt(calc.util * 0.12)}</b> adicional en deducciones que no estás aprovechando. Eso baja tu ISR al menos <b>{fmt(calc.isr * 0.18)}</b>.
                </div>
                <button className="btn btn-sm btn-primary" style={{ marginTop: 14 }}>Que un contador revise gratis →</button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 30, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            { l: "Plazo declaración", v: "17 dic", sub: "20 días" },
            { l: "Recargo si te atrasas", v: fmt(calc.total * 0.0147), sub: "por mes" },
            { l: "Multa mínima omisión", v: "$6,420", sub: "según SAT" },
          ].map((k) => (
            <div key={k.l} className="kpi" style={{ background: 'var(--paper)' }}>
              <div className="kpi-lbl">{k.l}</div>
              <div className="kpi-val">{k.v}</div>
              <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>{k.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

window.Dashboard = Dashboard;
window.Calculadora = Calculadora;
