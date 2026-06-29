<script lang="ts">
  import Button from '../ui/Button.svelte';
  import FloatingIngredients from '../decorative/FloatingIngredients.svelte';
  import SplitText from '../text-animations/SplitText.svelte';
  import ShinyText from '../text-animations/ShinyText.svelte';
</script>

<section class="section-pad" style="position:relative; overflow:hidden">
  <FloatingIngredients variant="footer" />
  <div class="shell" style="position:relative; z-index:2; text-align:center">
    <div class="eyebrow">06 — Última chamada</div>

    <h2 class="footer-h2">
      <SplitText
        tag="span"
        text="Peça"
        class="serif"
        splitType="chars"
        delay={50}
        duration={1.1}
        textAlign="center"
      />
      <span class="serif-i" style="color:var(--color-rosso); margin-left:18px">
        <ShinyText text="agora." speed={4} color="#b92626" shineColor="#f3b8b8" />
      </span>
    </h2>

    <p
      style="max-width:480px; margin:0 auto 36px; font-size:17px; color:var(--color-ink-soft); line-height:1.6"
    >
      Sua mesa em casa, com a mesma pizza que sai do nosso forno. Em até 45 minutos.
    </p>
    <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap">
      <Button href="#" variant="red">Delivery Olinda ↗</Button>
      <Button href="#">Delivery Afogados ↗</Button>
      <Button href="#" variant="ghost">Delivery Guararapes ↗</Button>
    </div>
  </div>
</section>

<style>
  .footer-h2 {
    font-family: var(--font-display);
    font-size: clamp(60px, 9vw, 140px);
    margin: 14px 0 24px;
    line-height: 0.9;
    letter-spacing: -0.025em;
    font-weight: 400;
    color: var(--color-ink);
  }
</style>
