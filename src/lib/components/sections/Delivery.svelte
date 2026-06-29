<script lang="ts">
  import { units } from '$lib/data/units';
  import FloatingIngredients from '../decorative/FloatingIngredients.svelte';
  import BlurText from '../text-animations/BlurText.svelte';
</script>

<section id="delivery" class="section-pad" style="position:relative">
  <FloatingIngredients variant="band" />
  <div class="shell" style="position:relative; z-index:2">
    <div
      style="display:flex; justify-content:space-between; align-items:end; gap:40px; margin-bottom:48px; flex-wrap:wrap"
    >
      <div>
        <div class="eyebrow">01 — Peça agora</div>
        <h2
          class="serif h2-blur"
          style="font-size:clamp(40px,5vw,72px); margin:10px 0 0; line-height:1; letter-spacing:-.02em; display:flex; flex-wrap:wrap; gap:0.25em"
        >
          <BlurText tag="span" inline text="Escolha sua" animateBy="words" delay={120} class="serif" />
          <BlurText tag="span" inline text="unidade." animateBy="words" delay={180} class="serif-i" />
        </h2>
      </div>
      <p
        style="max-width:420px; color:var(--color-ink-soft); font-size:16px; line-height:1.55; margin:0"
      >
        Entregamos em toda a região metropolitana do Recife. Pedidos via WhatsApp ou pelos parceiros
        iFood e Rappi.
      </p>
    </div>

    <div
      style="display:grid; grid-template-columns:repeat(3,1fr); gap:32px"
      class="delivery-grid"
    >
      {#each units as u, i}
        <a
          href="#"
          class="unit-card"
          style="text-decoration:none; color:inherit; display:block; border:1px solid var(--color-line); border-radius:18px; padding:28px; background:var(--color-bg-2); transition:all .3s ease; position:relative; overflow:hidden"
        >
          <div style="display:flex; justify-content:space-between; align-items:start">
            <div class="eyebrow">Unidade · 0{i + 1}</div>
            <span style="font-size:18px">↗</span>
          </div>
          <h3 class="serif" style="font-size:42px; margin:12px 0 16px; line-height:1">{u.name}</h3>
          <div style="font-size:14px; line-height:1.7; opacity:.85">
            <div>{u.addr}</div>
            <div>{u.hours}</div>
            <div class="mono" style="margin-top:10px; font-size:12px">{u.phone}</div>
          </div>
          <div
            style="margin-top:24px; padding-top:16px; border-top:1px solid currentColor; opacity:.4; font-size:12px; letter-spacing:.1em; text-transform:uppercase"
          >
            Pedir agora →
          </div>
        </a>
      {/each}
    </div>
  </div>
</section>

<style>
  .unit-card:hover {
    transform: translateY(-4px);
    border-color: var(--color-ink) !important;
    background: var(--color-ink) !important;
    color: var(--color-bg) !important;
  }
  @media (max-width: 900px) {
    .delivery-grid {
      grid-template-columns: 1fr 1fr !important;
      gap: 20px !important;
    }
  }
  @media (max-width: 620px) {
    .delivery-grid {
      grid-template-columns: 1fr !important;
    }
  }
  .h2-blur :global(.blur-text:last-child) {
    color: var(--color-rosso);
    font-style: italic;
    font-family: var(--font-italic);
  }
</style>
