<script lang="ts">
  import BlurText from '../text-animations/BlurText.svelte';
  import FloatingIngredients from '../decorative/FloatingIngredients.svelte';

  type Step = {
    n: string;
    title: string;
    body: string;
    tint: 'cream' | 'rosso' | 'verde' | 'gold' | 'ink';
    accent: string;
  };

  const steps: Step[] = [
    {
      n: '01',
      title: 'Mistura',
      body: 'Farinha Molino Grassi, água pura, sal marinho e fermento natural. Mistura lenta, hidratação 70%.',
      tint: 'cream',
      accent: 'var(--color-gold)',
    },
    {
      n: '02',
      title: 'Fermentação · 48h',
      body: 'Repouso refrigerado por dois dias. A massa desenvolve sabor, leveza e digestibilidade.',
      tint: 'rosso',
      accent: '#e9b870',
    },
    {
      n: '03',
      title: 'Modelagem',
      body: 'Sem rolo. Manualmente, fibra a fibra, preservando os alvéolos da fermentação.',
      tint: 'verde',
      accent: '#f3ead1',
    },
    {
      n: '04',
      title: 'Forno · 450°C',
      body: 'Forno a lenha, 90 segundos no calor radiante. A borda dourada nasce dessa intensidade.',
      tint: 'gold',
      accent: '#1a1614',
    },
    {
      n: '05',
      title: 'À mesa',
      body: 'San Marzano, muçarela de búfala, manjericão fresco. Sai do forno e vai direto à mesa.',
      tint: 'ink',
      accent: '#e9b870',
    },
  ];

  const total = steps.length;

  function bgFor(tint: Step['tint']): string {
    switch (tint) {
      case 'cream': return 'linear-gradient(135deg, var(--color-bg-2) 0%, var(--color-bg) 100%)';
      case 'rosso': return 'linear-gradient(135deg, var(--color-rosso) 0%, var(--color-rosso-dark) 100%)';
      case 'verde': return 'linear-gradient(135deg, var(--color-verde) 0%, var(--color-verde-dark) 100%)';
      case 'gold':  return 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-soft) 100%)';
      case 'ink':   return 'linear-gradient(135deg, var(--color-ink) 0%, var(--color-char) 100%)';
    }
  }
  function fgFor(tint: Step['tint']): string {
    return tint === 'cream' ? 'var(--color-ink)' : tint === 'gold' ? 'var(--color-ink)' : 'var(--color-bg)';
  }
</script>

<section id="processo" class="processo-section">
  <FloatingIngredients variant="processo" />
  <div class="shell processo-head">
    <div class="eyebrow">02.5 — O caminho da pizza</div>
    <h2 class="processo-h2 serif">
      <BlurText tag="span" inline text="Do" animateBy="words" delay={100} class="serif" />
      <BlurText tag="span" inline text="grão" animateBy="words" delay={160} class="serif-i rosso" />
      <BlurText tag="span" inline text="ao" animateBy="words" delay={220} class="serif" />
      <BlurText tag="span" inline text="forno." animateBy="words" delay={280} class="serif-i verde" />
    </h2>
    <p class="processo-sub">
      Cinco etapas, 48 horas. Cada uma sem pressa — é o tempo que dá leveza à massa.
    </p>
  </div>

  <div class="processo-stack">
    {#each steps as s, i (i)}
      <div
        class="processo-card {i === total - 1 ? 'is-last' : ''}"
        style="
          background: {bgFor(s.tint)};
          color: {fgFor(s.tint)};
          top: 100px;
          z-index: {10 + i};
        "
      >
        <div class="processo-number serif" style="color: {s.accent}">{s.n}</div>
        <div class="processo-content">
          <h3 class="processo-title serif">{s.title}</h3>
          <p class="processo-body">{s.body}</p>
        </div>
      </div>
    {/each}
  </div>
</section>

<style>
  .processo-section {
    position: relative;
    background: var(--color-bg-2);
    /* visible — NÃO usar clip/hidden aqui pra não criar scrollport que quebra o sticky.
       Os ingredientes flutuantes já são recortados pelo .float-layer (overflow:hidden). */
    overflow: visible;
    padding: 100px 0 72px;
  }
  @media (max-width: 720px) {
    .processo-section { padding: 72px 0 56px; }
  }

  .processo-head {
    text-align: center;
    margin-bottom: 72px;
    position: relative;
    z-index: 2;
  }
  .processo-h2 {
    font-size: clamp(40px, 5vw, 84px);
    margin: 14px 0 0;
    line-height: 0.95;
    letter-spacing: -0.02em;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.25em;
  }
  .processo-h2 :global(.rosso) {
    color: var(--color-rosso);
    font-style: italic;
    font-family: var(--font-italic);
  }
  .processo-h2 :global(.verde) {
    color: var(--color-verde);
    font-style: italic;
    font-family: var(--font-italic);
  }
  .processo-sub {
    max-width: 520px;
    margin: 24px auto 0;
    color: var(--color-ink-soft);
    font-size: 16px;
    line-height: 1.65;
  }

  .processo-stack {
    width: 100%;
    max-width: 1060px;
    margin: 0 auto;
    padding: 0 24px;
    position: relative;
  }

  .processo-card {
    position: sticky;
    top: 100px;
    display: grid;
    grid-template-columns: 210px 1fr;
    gap: 48px;
    align-items: center;
    min-height: 400px;
    /* distância de scroll pra próxima card subir e cobrir 100% a anterior */
    margin-bottom: 28vh;
    border-radius: 32px;
    padding: 56px 64px;
    box-shadow: 0 30px 70px -18px rgba(20, 12, 4, 0.4);
    box-sizing: border-box;
    transform-origin: top center;
  }
  /* última (preta) fica grudada no topo por um trecho antes de liberar */
  .processo-card.is-last {
    margin-bottom: 24vh;
  }

  .processo-number {
    font-size: clamp(92px, 11vw, 152px);
    line-height: 0.82;
    letter-spacing: -0.04em;
    opacity: 0.94;
    margin: 0;
  }
  .processo-content {
    min-width: 0;
  }
  .processo-title {
    font-size: clamp(32px, 3.8vw, 54px);
    line-height: 1;
    margin: 0 0 16px;
    letter-spacing: -0.018em;
  }
  .processo-body {
    font-size: 17px;
    line-height: 1.6;
    margin: 0;
    max-width: 480px;
    opacity: 0.9;
  }

  @media (max-width: 720px) {
    .processo-card {
      grid-template-columns: 1fr;
      gap: 14px;
      min-height: 300px;
      padding: 36px 30px;
      margin-bottom: 18vh;
      text-align: left;
    }
    .processo-card.is-last {
      margin-bottom: 30vh;
    }
    .processo-number {
      font-size: 80px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .processo-card {
      position: relative;
      top: auto !important;
      margin-bottom: 32px;
    }
    .processo-card.is-last {
      margin-bottom: 0;
    }
  }
</style>
