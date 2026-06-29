<script lang="ts">
  import FloatingIngredients from '../decorative/FloatingIngredients.svelte';
  import { doces } from '$lib/data/pizzas';
  import BlurText from '../text-animations/BlurText.svelte';
</script>

<section
  class="section-pad"
  style="background:var(--color-char); color:var(--color-bg); position:relative; overflow:hidden"
>
  <FloatingIngredients variant="dark" />
  <div class="shell" style="position:relative; z-index:2">
    <div
      style="display:flex; justify-content:space-between; align-items:end; gap:40px; margin-bottom:48px; flex-wrap:wrap"
    >
      <div>
        <div class="eyebrow" style="color:#9a8e76">05 — Para fechar</div>
        <h2
          class="serif"
          style="font-size:clamp(40px,5vw,72px); margin:10px 0 0; line-height:1; letter-spacing:-.02em; color:var(--color-bg)"
        >
          <BlurText tag="span" inline text="Dolci." animateBy="letters" delay={80} class="serif-i" />
        </h2>
      </div>
      <p style="max-width:340px; color:#a89c83; font-size:14px; line-height:1.6; margin:0">
        Três pizzas doces para encerrar a noite no melhor estilo brasileiro-italiano.
      </p>
    </div>

    <div class="doces-grid">
      {#each doces as it}
        <article>
          <div style="aspect-ratio:1/1; border-radius:14px; overflow:hidden; background:#0a0a0a">
            <img
              src={it.img}
              alt={it.t}
              loading="lazy"
              style="width:100%; height:100%; object-fit:cover"
            />
          </div>
          <div class="eyebrow" style="margin-top:18px; color:#9a8e76">{it.n}</div>
          <h3
            class="serif"
            style="font-size:32px; margin:6px 0 8px; line-height:1; color:var(--color-bg)"
          >
            {it.t}
          </h3>
          <p style="font-size:14px; line-height:1.55; color:#a89c83; margin:0">{it.d}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .doces-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
  }
  @media (max-width: 900px) {
    .doces-grid {
      grid-template-columns: 1fr 1fr;
      gap: 20px;
    }
  }
  @media (max-width: 620px) {
    .doces-grid {
      grid-template-columns: 1fr;
    }
  }
  h2 :global(.blur-text) {
    color: #e9b870;
    font-style: italic;
    font-family: var(--font-italic);
  }
</style>
