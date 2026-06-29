<script lang="ts">
  import { onMount } from 'svelte';
  import type { CircularGalleryItem } from '../circular-gallery/CircularGallery.svelte';
  import BlurText from '../text-animations/BlurText.svelte';

  let CircularGalleryComponent: typeof import('../circular-gallery/CircularGallery.svelte').default | null =
    $state(null);
  let mounted = $state(false);

  const items: CircularGalleryItem[] = [
    { image: '/assets/hero-burrata.jpg', text: 'Burrata' },
    { image: '/assets/pizzas/pizza-marguerita.jpg', text: 'Margherita' },
    { image: '/assets/pizzas/pizza-portuguesa.jpg', text: 'Portuguesa' },
    { image: '/assets/pizzas/pizza-calabresa.jpg', text: 'Calabresa' },
    { image: '/assets/pizzas/pizza-4queijos.jpg', text: '4 Queijos' },
    { image: '/assets/pizzas/pizza-boscoiola.jpg', text: 'Boscaiola' },
    { image: '/assets/pizzas/pizza-barbecue.jpg', text: 'Barbecue' },
    { image: '/assets/pizzas/pizza-parrilla.jpg', text: 'Parrilla' },
    { image: '/assets/pizzas/pizza-frango-catupiry.jpg', text: 'Frango Catupiry' },
    { image: '/assets/doces/doce-brownie.jpg', text: 'Brownie' },
    { image: '/assets/doces/doce-cartola.jpg', text: 'Cartola' },
    { image: '/assets/doces/doce-delicia.jpg', text: 'Doce de Leite' },
  ];

  onMount(async () => {
    const mod = await import('../circular-gallery/CircularGallery.svelte');
    CircularGalleryComponent = mod.default;
    mounted = true;
  });
</script>

<section
  class="section-pad"
  style="background:var(--color-char); color:var(--color-bg); position:relative; overflow:hidden"
>
  <div class="shell" style="position:relative; z-index:2; text-align:center; margin-bottom:48px">
    <div class="eyebrow" style="color:#9a8e76">04.5 — Galeria viva</div>
    <h2
      class="serif gal-h2"
      style="font-size:clamp(48px,6vw,96px); margin:14px 0 0; line-height:.95; letter-spacing:-.02em; color:var(--color-bg); display:flex; justify-content:center; gap:0.3em; flex-wrap:wrap"
    >
      <BlurText tag="span" inline text="Toda a" animateBy="words" delay={120} class="serif" />
      <BlurText tag="span" inline text="forneada." animateBy="words" delay={200} class="serif-i gold-accent" />
    </h2>
    <p
      style="max-width:520px; margin:24px auto 0; color:#a89c83; font-size:16px; line-height:1.65"
    >
      Arraste para girar, role com o mouse pra mudar de pizza. Cada uma sai do mesmo forno a 450°C —
      em 90 segundos.
    </p>
  </div>

  <div class="gallery-stage">
    {#if mounted && CircularGalleryComponent}
      <CircularGalleryComponent
        {items}
        bend={3}
        textColor="#f4ede1"
        borderRadius={0.06}
        font="600 28px 'DM Serif Display'"
        scrollSpeed={2}
        scrollEase={0.05}
      />
    {/if}
  </div>
</section>

<style>
  .gallery-stage {
    width: 100%;
    height: 600px;
    position: relative;
  }
  @media (max-width: 900px) {
    .gallery-stage {
      height: 480px;
    }
  }
  @media (max-width: 620px) {
    .gallery-stage {
      height: 380px;
    }
  }
  .gal-h2 :global(.gold-accent) {
    color: var(--color-gold-soft);
    font-style: italic;
    font-family: var(--font-italic);
  }
</style>
