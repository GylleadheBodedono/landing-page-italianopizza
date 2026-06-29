<script lang="ts">
  import Button from '../ui/Button.svelte';

  type Props = {
    flip?: boolean;
    eyebrow: string;
    name: string;
    descr: string;
    ingredients: string[];
    cta: string;
    img: string;
    price?: string;
  };

  let {
    flip = false,
    eyebrow,
    name,
    descr,
    ingredients,
    cta,
    img,
    price = 'R$ 79,90 · grande',
  }: Props = $props();
</script>

<section class="section-pad-sm" style="position:relative">
  <div class="shell">
    <div class="feature-grid" style="display:grid; grid-template-columns:1fr 1fr; gap:80px; align-items:center">
      <div style="order:{flip ? 2 : 1}; position:relative">
        <div class="feature-disc">
          <img src={img} alt={name} loading="lazy" />
        </div>
      </div>
      <div style="order:{flip ? 1 : 2}">
        <div class="eyebrow">{eyebrow}</div>
        <h3
          class="serif"
          style="font-size:clamp(48px,6vw,92px); margin:14px 0 22px; line-height:.95; letter-spacing:-.022em"
        >
          {name}
        </h3>
        <p style="font-size:18px; line-height:1.65; color:var(--color-ink-soft); max-width:480px">
          {descr}
        </p>
        <ul
          style="list-style:none; padding:0; margin-top:32px; display:flex; flex-wrap:wrap; gap:10px"
        >
          {#each ingredients as i}
            <li
              class="mono"
              style="font-size:11px; padding:9px 14px; border:1px solid var(--color-line); border-radius:999px; letter-spacing:.12em; text-transform:uppercase; background:var(--color-bg-2)"
            >
              {i}
            </li>
          {/each}
        </ul>
        <div style="margin-top:40px; display:flex; gap:16px; align-items:center; flex-wrap:wrap">
          <Button href="#" variant="red">{cta} <span class="arr">↗</span></Button>
          <div class="mono" style="font-size:12px; color:var(--color-ink-soft); letter-spacing:.1em">{price}</div>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  @media (max-width: 900px) {
    .feature-grid {
      grid-template-columns: 1fr !important;
      gap: 48px !important;
    }
    .feature-grid > div:first-child {
      order: 1 !important;
    }
    .feature-grid > div:last-child {
      order: 2 !important;
    }
  }
</style>
