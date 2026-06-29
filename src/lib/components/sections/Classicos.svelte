<script lang="ts">
  import PizzaCard from '../ui/PizzaCard.svelte';
  import FloatingIngredients from '../decorative/FloatingIngredients.svelte';
  import Button from '../ui/Button.svelte';
  import { classicos } from '$lib/data/pizzas';
  import BlurText from '../text-animations/BlurText.svelte';
</script>

<section id="cardapio" class="section-pad" style="position:relative">
  <FloatingIngredients variant="menu" />
  <div class="shell" style="position:relative; z-index:2">
    <div
      style="display:flex; justify-content:space-between; align-items:end; gap:40px; margin-bottom:56px; flex-wrap:wrap"
    >
      <div>
        <div class="eyebrow">03 — Tradicionais</div>
        <h2
          class="serif"
          style="font-size:clamp(40px,5vw,72px); margin:10px 0 0; line-height:1; letter-spacing:-.02em; display:flex; flex-wrap:wrap; gap:0.25em"
        >
          <BlurText tag="span" inline text="Os" animateBy="words" delay={100} class="serif" />
          <BlurText tag="span" inline text="clássicos" animateBy="words" delay={160} class="serif-i" />
          <BlurText tag="span" inline text="da casa." animateBy="words" delay={220} class="serif" />
        </h2>
      </div>
      <Button href="#" variant="ghost">Cardápio completo →</Button>
    </div>

    <div class="pizza-grid">
      {#each classicos as p}
        <PizzaCard {...p} />
      {/each}
    </div>
  </div>
</section>

<style>
  .pizza-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
  }
  @media (max-width: 900px) {
    .pizza-grid {
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
  }
  @media (max-width: 620px) {
    .pizza-grid {
      grid-template-columns: 1fr;
    }
  }
  h2 :global(.blur-text.serif-i) {
    color: var(--color-rosso);
    font-style: italic;
    font-family: var(--font-italic);
  }
</style>
