<script lang="ts">
  type Props = {
    number: string;
    suffix?: string;
    label: string;
    dark?: boolean;
  };

  let { number, suffix, label, dark = false }: Props = $props();
</script>

<div>
  <div class="serif" style="font-size:36px; line-height:1; color:{dark ? 'var(--color-bg)' : 'var(--color-ink)'}">
    {number}{#if suffix}<span class="serif-i" style="font-size:22px">{suffix}</span>{/if}
  </div>
  <div class="eyebrow" style="margin-top:6px;{dark ? 'color:#9a8e76' : ''}">{label}</div>
</div>
