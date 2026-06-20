// App shell: routing + Tweaks panel
const { useState: useStateApp, useEffect: useEffectApp } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": ["#0f7c3a", "#e63946", "#fffbe7", "#1d1d1d"],
  "tone": "balanced",
  "displayFont": "Ultra",
  "showSello": true,
  "density": "regular"
}/*EDITMODE-END*/;

function applyPalette(p) {
  const root = document.documentElement;
  root.style.setProperty('--verde', p[0]);
  root.style.setProperty('--rojo', p[1]);
  root.style.setProperty('--paper', p[2]);
  root.style.setProperty('--ink', p[3]);
  // Derived
  const paper2 = mix(p[2], '#000', 0.06);
  root.style.setProperty('--paper-2', paper2);
}

function mix(hex1, hex2, weight) {
  const c1 = parseInt(hex1.slice(1), 16);
  const c2 = parseInt(hex2.slice(1), 16);
  const r = Math.round(((c1 >> 16) & 0xff) * (1 - weight) + ((c2 >> 16) & 0xff) * weight);
  const g = Math.round(((c1 >> 8) & 0xff) * (1 - weight) + ((c2 >> 8) & 0xff) * weight);
  const b = Math.round((c1 & 0xff) * (1 - weight) + (c2 & 0xff) * weight);
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}

function App() {
  const [route, setRoute] = useStateApp('home');
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffectApp(() => {
    if (t.palette && t.palette.length === 4) applyPalette(t.palette);
  }, [t.palette]);

  useEffectApp(() => {
    document.documentElement.style.setProperty('--display', `"${t.displayFont}", "Alfa Slot One", "Abril Fatface", Georgia, serif`);
  }, [t.displayFont]);

  useEffectApp(() => {
    document.body.style.fontSize = t.density === 'compact' ? '15px' : t.density === 'comfy' ? '17px' : '16px';
  }, [t.density]);

  // Scroll to top on route change
  useEffectApp(() => { window.scrollTo({ top: 0 }); }, [route]);

  const TONE_MAP = { duro: 'duro', balanced: 'balanced', sobrio: 'sobrio' };

  return (
    <>
      <Nav route={route} setRoute={setRoute} />

      {route === 'home' && <Landing setRoute={setRoute} tone={TONE_MAP[t.tone] || 'balanced'} />}
      {route === 'calc' && <Calculadora />}
      {route === 'dash' && <Dashboard />}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Identidad" />
        <TweakColor
          label="Paleta"
          value={t.palette}
          options={[
            ["#0f7c3a", "#e63946", "#fffbe7", "#1d1d1d"], // Lotería clásica
            ["#003049", "#d62828", "#f4ede0", "#1d1d1d"], // Bandera fría
            ["#1a5e20", "#e0a800", "#fdf6e3", "#0d0d0d"], // Maíz y campo
            ["#7a1f1f", "#0a0a0a", "#f1eadb", "#1d1d1d"], // Calavera
            ["#5a3a8a", "#ff006e", "#fdf6f0", "#1a1a1a"], // Carnaval
          ]}
          onChange={(v) => { setTweak('palette', v); }}
        />
        <TweakRadio
          label="Tono del copy"
          value={t.tone}
          options={["duro", "balanced", "sobrio"]}
          onChange={(v) => setTweak('tone', v)}
        />

        <TweakSection label="Tipografía" />
        <TweakSelect
          label="Display font"
          value={t.displayFont}
          options={["Ultra", "Alfa Slat One", "Abril Fatface", "Bowlby One", "Frijole", "Bungee"]}
          onChange={(v) => setTweak('displayFont', v)}
        />
        <TweakRadio
          label="Densidad"
          value={t.density}
          options={["compact", "regular", "comfy"]}
          onChange={(v) => setTweak('density', v)}
        />

        <TweakSection label="Navegación" />
        <TweakSelect
          label="Pantalla"
          value={route}
          options={["home", "calc", "dash"]}
          onChange={(v) => setRoute(v)}
        />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
