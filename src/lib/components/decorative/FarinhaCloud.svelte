<script lang="ts">
  type Props = {
    position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
    size?: number;
    opacity?: number;
    /** opt-out of blend mode (use raw when section bg is dark) */
    raw?: boolean;
  };

  let { position = 'bottom-left', size = 600, opacity = 0.55, raw = false }: Props = $props();

  const placement = $derived(
    position === 'top-left'
      ? 'top:-8%; left:-10%'
      : position === 'top-right'
        ? 'top:-8%; right:-10%; transform:scaleX(-1)'
        : position === 'bottom-left'
          ? 'bottom:-15%; left:-12%'
          : position === 'bottom-right'
            ? 'bottom:-15%; right:-12%; transform:scaleX(-1)'
            : 'top:50%; left:50%; transform:translate(-50%,-50%)'
  );
</script>

<div
  class="farinha"
  style="{placement}; width:{size}px; opacity:{opacity}; {raw ? 'mix-blend-mode:normal' : ''}"
  aria-hidden="true"
>
  <img src="/assets/decorative/farinha.png" alt="" />
</div>
