<script lang="ts">
  type Props = {
    color?: 'verde' | 'rosso';
    /** quanto a faixa invade as seções vizinhas (px) */
    bleed?: number;
    /** leve rotação pro efeito orgânico de pincelada */
    rotate?: number;
  };

  let { color = 'verde', bleed = 40, rotate = -1.5 }: Props = $props();

  const src = $derived(
    color === 'verde'
      ? '/assets/decorative/faixa-verde.png'
      : '/assets/decorative/faixa-vermelho.png'
  );
</script>

<div
  class="faixa-big"
  style="margin-top: -{bleed}px; margin-bottom: -{bleed}px;"
  aria-hidden="true"
>
  <img src={src} alt="" style="transform: rotate({rotate}deg) scale(1.04);" />
</div>

<style>
  .faixa-big {
    position: relative;
    /* acima de todas as seções (auto/0..2); abaixo só do nav (99) */
    z-index: 45;
    width: 100%;
    pointer-events: none;
    display: block;
    line-height: 0;
    /* não recorta a imagem — ela aparece inteira atravessando as seções */
    overflow: visible;
  }
  .faixa-big img {
    display: block;
    width: 100%;
    height: auto;
    max-width: none;
    filter: drop-shadow(0 16px 28px rgba(20, 12, 4, 0.22));
    will-change: transform;
  }
</style>
