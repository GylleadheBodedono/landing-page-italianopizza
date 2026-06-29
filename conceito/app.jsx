// Main app — composes the page and wires the Tweaks panel

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "warm-cream",
  "displayFont": "DM Serif Display",
  "logoFont": "Allura",
  "accent": "rosso",
  "showFloating": true
}/*EDITMODE-END*/;

const palettes = {
  "warm-cream":  { bg:'#f4ede1', bg2:'#ebe1cf', ink:'#1a1614', soft:'#5b4f44' },
  "bone":        { bg:'#f1ece4', bg2:'#e5dccd', ink:'#1c1816', soft:'#615348' },
  "olive-mist":  { bg:'#eee9d8', bg2:'#e0d8be', ink:'#1f1a14', soft:'#5a4f3a' },
  "porcelain":   { bg:'#f7f3eb', bg2:'#eee5d3', ink:'#171413', soft:'#5d5247' },
};
const accents = {
  "rosso":  { rosso:'#b92626', verde:'#1f5b3a' },
  "amaro":  { rosso:'#8e1a1a', verde:'#27613f' },
  "sole":   { rosso:'#c85a0f', verde:'#386b2e' },
  "notte":  { rosso:'#3b1a4a', verde:'#1d4b3b' },
};

const App = () => {
  const [tweaks, setTweak] = window.useTweaks(TWEAK_DEFAULTS);
  const { TweaksPanel, TweakSection, TweakRadio, TweakToggle, TweakSelect } = window;

  // Apply palette + accent via CSS vars
  React.useEffect(() => {
    const root = document.documentElement;
    const p = palettes[tweaks.palette] || palettes['warm-cream'];
    const a = accents[tweaks.accent] || accents['rosso'];
    root.style.setProperty('--bg', p.bg);
    root.style.setProperty('--bg-2', p.bg2);
    root.style.setProperty('--ink', p.ink);
    root.style.setProperty('--ink-soft', p.soft);
    root.style.setProperty('--rosso', a.rosso);
    root.style.setProperty('--verde', a.verde);
    // display font swap
    document.querySelectorAll('.serif').forEach(el => {
      el.style.fontFamily = `"${tweaks.displayFont}", serif`;
    });
    // logo font swap
    document.querySelectorAll('.brand .mark').forEach(el => {
      el.style.fontFamily = `"${tweaks.logoFont}", cursive`;
    });
  }, [tweaks]);

  // Hide floating ingredients toggle
  React.useEffect(() => {
    document.querySelectorAll('.float-layer').forEach(el => {
      el.style.display = tweaks.showFloating ? '' : 'none';
    });
  }, [tweaks.showFloating]);

  // Reveal on scroll (with rAF fallback so on-screen sections show immediately)
  React.useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-in'); });
    }, { threshold: .08 });
    const sections = document.querySelectorAll('section');
    sections.forEach(s => { s.classList.add('reveal'); io.observe(s); });
    // Immediate fallback: reveal anything already on-screen next frame
    requestAnimationFrame(() => {
      sections.forEach(s => {
        const r = s.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) s.classList.add('is-in');
      });
    });
    // Safety net: after 600ms reveal everything regardless
    const t = setTimeout(() => sections.forEach(s => s.classList.add('is-in')), 600);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <React.Fragment>
      <Nav />
      <Hero />
      <Marquee />
      <Delivery />
      <Fermentacao />
      <Classicos />
      <FeaturePizza
        eyebrow="03.1 — Em destaque"
        name="Margherita"
        descr="A receita original de Nápoles. Molho de tomate San Marzano, muçarela de búfala importada, manjericão fresco do nosso horta e um fio de azeite extra virgem."
        ingredients={["san marzano","búfala","manjericão","azeite e.v."]}
        cta="Delivery Olinda"
        img="assets/pizza-marguerita.jpg"
      />
      <Speciale />
      <FeaturePizza
        flip
        eyebrow="04.1 — Best-seller"
        name="Parrilla"
        descr="Filé mignon assado na parrilla, molho de tomate italiano, muçarela importada, finalizado com rúcula, chimichurri da casa e uma burrata italiana ao centro."
        ingredients={["filé mignon","burrata","chimichurri","rúcula"]}
        cta="Delivery Guararapes"
        img="assets/pizza-parrilla.jpg"
      />
      <Doces />
      <FooterCTA />
      <Footer />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Paleta">
          <TweakRadio
            label="Tom de fundo"
            options={[
              {value:'warm-cream', label:'Creme'},
              {value:'bone',       label:'Osso'},
              {value:'olive-mist', label:'Oliva'},
              {value:'porcelain',  label:'Porcelana'},
            ]}
            value={tweaks.palette}
            onChange={v => setTweak('palette', v)}
          />
          <TweakRadio
            label="Acento"
            options={[
              {value:'rosso', label:'Rosso classico'},
              {value:'amaro', label:'Amaro'},
              {value:'sole',  label:'Sole'},
              {value:'notte', label:'Notte'},
            ]}
            value={tweaks.accent}
            onChange={v => setTweak('accent', v)}
          />
        </TweakSection>
        <TweakSection label="Tipografia">
          <TweakSelect
            label="Display"
            options={[
              {value:'DM Serif Display', label:'DM Serif Display'},
              {value:'Instrument Serif', label:'Instrument Serif'},
              {value:'Bricolage Grotesque', label:'Bricolage Grotesque'},
            ]}
            value={tweaks.displayFont}
            onChange={v => setTweak('displayFont', v)}
          />
          <TweakSelect
            label="Logo"
            options={[
              {value:'Allura', label:'Allura'},
              {value:'Italianno', label:'Italianno'},
              {value:'Pinyon Script', label:'Pinyon Script'},
              {value:'Sail', label:'Sail'},
            ]}
            value={tweaks.logoFont}
            onChange={v => setTweak('logoFont', v)}
          />
        </TweakSection>
        <TweakSection label="Movimento">
          <TweakToggle
            label="Ingredientes flutuantes"
            value={tweaks.showFloating}
            onChange={v => setTweak('showFloating', v)}
          />
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
};

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
