<script lang="ts">
  type Variant = 'hero' | 'band' | 'menu' | 'dark' | 'footer' | 'processo';
  type Item = {
    src: string;
    size: number;
    top: string;
    left: string;
    anim: 'b1' | 'b2' | 'b3' | 'b4' | 'b5';
    flip?: boolean;
    rotate?: number;
  };

  type Props = { variant?: Variant };
  let { variant = 'hero' }: Props = $props();

  const TOMATE = '/assets/decorative/tomato-2.png';
  const CEBOLA = '/assets/decorative/cebola.png';
  const MANJERICAO_1 = '/assets/decorative/manjericao-1.png';
  const MANJERICAO_2 = '/assets/decorative/manjericao-2.png';

  const sets: Record<Variant, Item[]> = {
    hero: [
      { src: MANJERICAO_1, size: 95, top: '14%', left: '6%', anim: 'b2', rotate: -18 },
      { src: TOMATE, size: 88, top: '68%', left: '4%', anim: 'b1', rotate: 12 },
      { src: CEBOLA, size: 130, top: '72%', left: '88%', anim: 'b3', rotate: -8 },
      { src: MANJERICAO_2, size: 60, top: '20%', left: '90%', anim: 'b3', flip: true },
    ],
    band: [
      { src: MANJERICAO_1, size: 70, top: '18%', left: '6%', anim: 'b2', rotate: -10 },
      { src: TOMATE, size: 64, top: '58%', left: '90%', anim: 'b3', rotate: 8 },
      { src: CEBOLA, size: 80, top: '4%', left: '78%', anim: 'b1', rotate: -16 },
    ],
    menu: [
      { src: MANJERICAO_1, size: 92, top: '-2%', left: '-3%', anim: 'b2', rotate: -22 },
      { src: TOMATE, size: 84, top: '92%', left: '94%', anim: 'b3', rotate: 14 },
      { src: CEBOLA, size: 100, top: '94%', left: '-2%', anim: 'b3', rotate: -10 },
      { src: MANJERICAO_2, size: 70, top: '6%', left: '90%', anim: 'b1', flip: true },
      { src: TOMATE, size: 56, top: '48%', left: '-2%', anim: 'b4', rotate: -8 },
      { src: MANJERICAO_2, size: 58, top: '52%', left: '96%', anim: 'b2', rotate: 14 },
    ],
    dark: [
      { src: MANJERICAO_1, size: 78, top: '8%', left: '3%', anim: 'b2', rotate: -16 },
      { src: TOMATE, size: 76, top: '86%', left: '92%', anim: 'b1', rotate: 10 },
      { src: CEBOLA, size: 96, top: '4%', left: '90%', anim: 'b3', rotate: -8 },
      { src: MANJERICAO_2, size: 64, top: '90%', left: '4%', anim: 'b4', flip: true },
      { src: TOMATE, size: 48, top: '46%', left: '-1%', anim: 'b5', rotate: 12 },
      { src: MANJERICAO_1, size: 56, top: '52%', left: '94%', anim: 'b3', rotate: 18, flip: true },
    ],
    processo: [
      { src: MANJERICAO_1, size: 84, top: '6%', left: '-2%', anim: 'b2', rotate: -20 },
      { src: TOMATE, size: 72, top: '12%', left: '94%', anim: 'b3', rotate: 14 },
      { src: CEBOLA, size: 110, top: '88%', left: '-3%', anim: 'b3', rotate: -8 },
      { src: MANJERICAO_2, size: 68, top: '90%', left: '92%', anim: 'b1', flip: true },
      { src: TOMATE, size: 56, top: '42%', left: '-1%', anim: 'b4', rotate: 8 },
      { src: MANJERICAO_1, size: 64, top: '54%', left: '95%', anim: 'b2', rotate: 22, flip: true },
      { src: CEBOLA, size: 64, top: '28%', left: '50%', anim: 'b5', rotate: -14 },
    ],
    footer: [
      { src: TOMATE, size: 96, top: '18%', left: '8%', anim: 'b1', rotate: 12 },
      { src: MANJERICAO_1, size: 76, top: '70%', left: '14%', anim: 'b2', rotate: -16 },
      { src: CEBOLA, size: 110, top: '20%', left: '82%', anim: 'b3', rotate: -10 },
      { src: MANJERICAO_2, size: 58, top: '70%', left: '88%', anim: 'b1', flip: true },
      { src: TOMATE, size: 50, top: '46%', left: '50%', anim: 'b4', rotate: 18 },
    ],
  };

  const items = $derived(sets[variant] || sets.hero);
</script>

<div class="float-layer" aria-hidden="true">
  {#each items as it, i (i)}
    <div
      class="flt {it.anim}"
      style="top:{it.top}; left:{it.left}; animation-delay:{(i * 0.7) % 4}s"
    >
      <img
        src={it.src}
        alt=""
        style="width:{it.size}px; height:auto; object-fit:contain; transform:{it.flip
          ? 'scaleX(-1)'
          : ''}{it.rotate ? ` rotate(${it.rotate}deg)` : ''}"
      />
    </div>
  {/each}
</div>
