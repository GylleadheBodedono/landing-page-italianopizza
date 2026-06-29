<script lang="ts">
  import GridMotion from '../grid-motion/GridMotion.svelte';
  import { heroPool } from '$lib/data/hero-pool';
  import Button from '../ui/Button.svelte';
  import SplitText from '../text-animations/SplitText.svelte';
  import ShinyText from '../text-animations/ShinyText.svelte';
</script>

<section id="hero" class="hero">
  <GridMotion items={heroPool} gradientColor="#1a1614" />

  <div class="hero-content">
    <div class="hero-card">
      <div class="eyebrow eyebrow-hero">
        <span style="color:var(--color-verde)">●</span>&nbsp;&nbsp; Forno a lenha · Fermentação 48h
      </div>

      <h1 class="hero-title">
        <SplitText
          tag="span"
          text="Tradição"
          class="serif hero-line"
          splitType="chars"
          delay={40}
          duration={1.1}
          textAlign="center"
        />
        <span class="hero-rosso">
          <ShinyText text="italiana" speed={5} color="#b92626" shineColor="#f3b8b8" />
        </span>
        <span class="serif-i hero-amp">&amp;</span>
        <SplitText
          tag="span"
          text="nordestina."
          class="serif-i gold-underline hero-line hero-verde"
          splitType="chars"
          delay={50}
          duration={1.2}
          textAlign="center"
        />
      </h1>

      <p class="hero-sub">
        Massa de longa fermentação, ingredientes importados direto de Parma e o calor do nosso forno
        a lenha — o melhor de duas culturas em uma fatia.
      </p>

      <div class="hero-cta">
        <Button variant="red" href="#delivery">Peça pelo delivery <span class="arr">↗</span></Button>
        <Button href="#cardapio" variant="ghost">Ver cardápio</Button>
      </div>

      <div class="hero-meta">
        <div class="meta-block">
          <div class="meta-num">48<span class="serif-i">h</span></div>
          <div class="eyebrow">Fermentação</div>
        </div>
        <div class="meta-sep"></div>
        <div class="meta-block">
          <div class="meta-num">03</div>
          <div class="eyebrow">Unidades · PE</div>
        </div>
        <div class="meta-sep"></div>
        <div class="meta-block">
          <div class="meta-num">450<span class="serif-i">°</span></div>
          <div class="eyebrow">Forno a lenha</div>
        </div>
        <div class="meta-sep"></div>
        <div class="meta-block">
          <div class="meta-num">12<span class="serif-i">+</span></div>
          <div class="eyebrow">Anos de casa</div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    position: relative;
    overflow: hidden;
  }
  .hero-content {
    position: absolute;
    inset: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 24px;
    pointer-events: none;
  }
  .hero-card {
    pointer-events: auto;
    background: color-mix(in oklab, var(--color-bg) 82%, transparent);
    backdrop-filter: blur(14px) saturate(150%);
    -webkit-backdrop-filter: blur(14px) saturate(150%);
    padding: 40px 64px;
    border-radius: 24px;
    border: 1px solid color-mix(in oklab, var(--color-bg) 60%, transparent);
    box-shadow:
      0 1px 0 rgba(255, 255, 255, 0.4) inset,
      0 30px 80px -20px rgba(20, 12, 4, 0.3),
      0 0 0 1px rgba(20, 12, 4, 0.04);
    width: min(1200px, calc(100vw - 48px));
    text-align: center;
    position: relative;
  }
  .hero-card::before {
    content: "";
    position: absolute;
    top: 0;
    left: 30%;
    right: 30%;
    height: 3px;
    background: linear-gradient(to right, transparent, var(--color-gold), transparent);
    border-radius: 2px;
    opacity: 0.55;
  }
  .eyebrow-hero { margin-bottom: 14px; }

  .hero-title {
    font-family: var(--font-display);
    font-size: clamp(32px, 4.6vw, 68px);
    line-height: 1.05;
    margin: 0;
    letter-spacing: -0.02em;
    font-weight: 400;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: baseline;
    column-gap: 0.28em;
    row-gap: 0.05em;
  }
  :global(.hero-line) {
    display: inline-block !important;
    white-space: normal !important;
  }
  .hero-rosso {
    display: inline-flex;
  }
  .hero-rosso :global(.shiny-text) {
    font-family: var(--font-display);
  }
  .hero-amp {
    font-family: var(--font-italic);
    font-style: italic;
    color: var(--color-ink);
  }
  :global(.hero-verde) {
    color: var(--color-verde) !important;
  }

  .hero-sub {
    max-width: 720px;
    margin: 24px auto 0;
    font-size: 16px;
    line-height: 1.6;
    color: var(--color-ink-soft);
  }
  .hero-cta {
    display: flex;
    gap: 12px;
    margin-top: 32px;
    flex-wrap: wrap;
    justify-content: center;
  }
  .hero-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
    margin-top: 40px;
    padding-top: 28px;
    border-top: 1px solid var(--color-line);
    flex-wrap: wrap;
    max-width: 920px;
    margin-left: auto;
    margin-right: auto;
  }
  .meta-block { text-align: center; flex: 1; min-width: 120px; }
  .meta-num {
    font-family: var(--font-display);
    font-size: 32px;
    line-height: 1;
    color: var(--color-ink);
    letter-spacing: -0.02em;
  }
  .meta-num .serif-i {
    font-family: var(--font-italic);
    font-style: italic;
    font-size: 20px;
    color: var(--color-gold);
  }
  .meta-block .eyebrow {
    margin-top: 8px;
    font-size: 10.5px;
  }
  .meta-sep {
    width: 1px;
    height: 36px;
    background: var(--color-line);
  }

  @media (max-width: 980px) {
    .hero-card { padding: 32px 40px; }
    .hero-meta { gap: 18px; }
    .meta-sep { display: none; }
    .meta-num { font-size: 36px; }
  }
  @media (max-width: 720px) {
    .hero-card { padding: 28px 22px; }
    .hero-meta { gap: 14px; margin-top: 28px; }
    .meta-num { font-size: 28px; }
    .meta-block .eyebrow { font-size: 9px; }
    .hero-sub { font-size: 16px; }
  }
</style>
