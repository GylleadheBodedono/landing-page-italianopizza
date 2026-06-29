<script lang="ts">
  import PizzaCard from '../ui/PizzaCard.svelte';
  import { speciale } from '$lib/data/pizzas';
  import ShinyText from '../text-animations/ShinyText.svelte';
</script>

<section class="section-pad" style="position:relative; background:var(--color-bg-2)">
  <div class="shell" style="position:relative; z-index:2">
    <div style="text-align:center; margin-bottom:56px">
      <div class="eyebrow">04 — Edição especial</div>
      <h2
        class="serif"
        style="font-size:clamp(48px,7vw,108px); margin:10px 0 0; line-height:.9; letter-spacing:-.02em"
      >
        <span class="serif-i" style="color:var(--color-rosso); font-style:italic">
          <ShinyText text="Speciale" speed={5} color="#b92626" shineColor="#f3b8b8" />
        </span>
      </h2>
      <p
        style="max-width:520px; margin:20px auto 0; color:var(--color-ink-soft); font-size:16px; line-height:1.6"
      >
        Receitas autorais que misturam técnicas italianas com ingredientes do nordeste. Disponíveis
        somente nos finais de semana.
      </p>
    </div>

    <div class="speciale-grid">
      {#each speciale as p}
        <PizzaCard {...p} />
      {/each}
    </div>
  </div>
</section>

<style>
  .speciale-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
  }
  @media (max-width: 900px) {
    .speciale-grid {
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
  }
  @media (max-width: 620px) {
    .speciale-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
