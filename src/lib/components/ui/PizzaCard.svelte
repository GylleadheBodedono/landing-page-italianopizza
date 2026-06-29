<script lang="ts">
  type Props = {
    num: string;
    name: string;
    descr: string;
    tags?: string[];
    img: string;
    dark?: boolean;
  };

  let { num, name, descr, tags = [], img, dark = false }: Props = $props();
</script>

<article class="pizza-card">
  <div class="pizza-card-img">
    <img src={img} alt={name} loading="lazy" />
  </div>
  <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:20px">
    <div class="eyebrow" style={dark ? 'color:#9a8e76' : ''}>{num}</div>
    <div style="display:flex; gap:6px">
      {#each tags as t}
        <span
          class="mono"
          style="font-size:10px; padding:4px 10px; border:1px solid {dark
            ? 'rgba(255,255,255,.18)'
            : 'var(--color-line)'}; border-radius:999px; color:{dark
            ? '#a89c83'
            : 'var(--color-ink-soft)'}; letter-spacing:.12em"
        >
          {t}
        </span>
      {/each}
    </div>
  </div>
  <h3
    class="serif"
    style="font-size:34px; margin:10px 0 10px; line-height:1; color:{dark
      ? 'var(--color-bg)'
      : 'var(--color-ink)'}"
  >
    {name}
  </h3>
  <p
    style="font-size:14px; line-height:1.6; color:{dark
      ? '#a89c83'
      : 'var(--color-ink-soft)'}; margin:0"
  >
    {descr}
  </p>
</article>
