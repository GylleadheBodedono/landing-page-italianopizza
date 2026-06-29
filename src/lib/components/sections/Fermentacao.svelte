<script lang="ts">
  import FloatingIngredients from '../decorative/FloatingIngredients.svelte';
  import BlurText from '../text-animations/BlurText.svelte';
  import ShinyText from '../text-animations/ShinyText.svelte';
</script>

<section
  id="historia"
  class="section-pad"
  style="background:var(--color-ink); color:var(--color-bg); position:relative; overflow:hidden"
>
  <FloatingIngredients variant="dark" />

  <div class="shell" style="position:relative; z-index:2">
    <div
      class="ferm-grid"
      style="display:grid; grid-template-columns:1fr 1fr; gap:56px; align-items:center"
    >
      <div>
        <div class="eyebrow" style="color:#c4b59a">02 — Processo</div>
        <h2
          class="serif ferm-h2"
          style="font-size:clamp(44px,5.5vw,88px); margin:14px 0 28px; line-height:.95; letter-spacing:-.02em; display:flex; flex-direction:column"
        >
          <BlurText tag="span" inline text="Fermentação" animateBy="words" delay={120} class="serif" />
          <span class="serif-i gold-underline" style="color:var(--color-gold-soft); font-style:italic">
            <ShinyText text="orgânica." speed={5} color="#b58030" shineColor="#f6d99a" />
          </span>
        </h2>
        <p style="font-size:17px; line-height:1.7; color:#d8cdb9; max-width:520px">
          Resgatamos da tradição italiana sua técnica e, principalmente, a qualidade dos insumos
          refinados. A <em>Farinha Molino Grassi</em> com fermentação natural de 48h confere maior
          leveza à massa e sabor apurado. Acompanha molho de tomates genuinamente italianos,
          presunto de Parma, muçarela importada, calabresa artesanal e ervas frescas.
        </p>
        <div
          class="ferm-specs"
          style="display:grid; grid-template-columns:1fr 1fr; gap:28px; margin-top:48px; padding-top:36px; border-top:1px solid rgba(255,255,255,.12)"
        >
          <div>
            <div class="eyebrow" style="color:#9a8e76">Farinha</div>
            <div class="serif" style="font-size:28px; margin-top:8px; color:var(--color-bg)">
              Molino Grassi
            </div>
            <div style="font-size:13px; color:#a89c83; margin-top:4px">Parma, Itália</div>
          </div>
          <div>
            <div class="eyebrow" style="color:#9a8e76">Tomate</div>
            <div class="serif" style="font-size:28px; margin-top:8px; color:var(--color-bg)">
              San Marzano
            </div>
            <div style="font-size:13px; color:#a89c83; margin-top:4px">D.O.P · Campânia</div>
          </div>
          <div>
            <div class="eyebrow" style="color:#9a8e76">Embutidos</div>
            <div class="serif" style="font-size:28px; margin-top:8px; color:var(--color-bg)">
              Parma · Calabresa
            </div>
            <div style="font-size:13px; color:#a89c83; margin-top:4px">Cura artesanal</div>
          </div>
          <div>
            <div class="eyebrow" style="color:#9a8e76">Forno</div>
            <div class="serif" style="font-size:28px; margin-top:8px; color:var(--color-bg)">
              Lenha · 450°C
            </div>
            <div style="font-size:13px; color:#a89c83; margin-top:4px">90 segundos</div>
          </div>
        </div>
      </div>

      <div style="position:relative">
        <div
          class="feature-disc"
          style="aspect-ratio:4/5; border-radius:22px"
        >
          <img
            src="/assets/pizzas/pizza-boscoiola.jpg"
            alt="Pizza Boscaiola"
            style="width:100%; height:100%; object-fit:cover"
          />
        </div>
        <div
          style="position:absolute; bottom:-28px; left:-28px; background:var(--color-bg); color:var(--color-ink); padding:22px 28px; border-radius:14px; max-width:280px; box-shadow:0 30px 60px rgba(0,0,0,.5); border-top:3px solid var(--color-gold)"
        >
          <div class="eyebrow">Curiosidade</div>
          <div class="serif-i" style="font-size:22px; line-height:1.3; margin-top:10px; font-style:italic">
            "A pizza descansa mais tempo do que o pizzaiolo dorme."
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  @media (max-width: 900px) {
    .ferm-grid {
      grid-template-columns: 1fr !important;
      gap: 48px !important;
    }
  }
  @media (max-width: 620px) {
    .ferm-specs {
      grid-template-columns: 1fr !important;
      gap: 20px !important;
    }
  }
  /* Override feature-disc to be a rectangle here */
  .feature-disc {
    border-radius: 22px !important;
  }
  .feature-disc::before {
    border-radius: 22px !important;
  }
</style>
