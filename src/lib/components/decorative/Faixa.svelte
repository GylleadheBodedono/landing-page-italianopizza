<script lang="ts">
  type Props = {
    /** which colors to show, in order */
    variant?: 'verde-rosso' | 'rosso-verde' | 'verde' | 'rosso';
    /** height in px of the brushstroke */
    size?: number;
  };

  let { variant = 'verde-rosso', size = 18 }: Props = $props();

  const VERDE = '/assets/decorative/faixa-verde.png';
  const ROSSO = '/assets/decorative/faixa-vermelho.png';

  const strokes = $derived(
    variant === 'verde'
      ? [VERDE]
      : variant === 'rosso'
        ? [ROSSO]
        : variant === 'rosso-verde'
          ? [ROSSO, VERDE]
          : [VERDE, ROSSO]
  );
</script>

<div class="faixa-divider" aria-hidden="true">
  <div class="faixa-pair">
    {#each strokes as src, i (i)}
      {#if i > 0}<span class="dot"></span>{/if}
      <img {src} alt="" style="height:{size}px" />
    {/each}
  </div>
</div>
