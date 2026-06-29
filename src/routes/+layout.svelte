<script lang="ts">
  import '../app.css';
  import { onMount } from 'svelte';
  import type Lenis from 'lenis';

  let { children } = $props();

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let lenis: Lenis | null = null;
    let raf = 0;

    import('lenis').then(({ default: LenisCtor }) => {
      lenis = new LenisCtor({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2,
      });

      const tick = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
          const id = a.getAttribute('href');
          if (!id || id === '#') return;
          const el = document.querySelector(id);
          if (!el) return;
          e.preventDefault();
          lenis?.scrollTo(el as HTMLElement, { offset: -80, duration: 1.4 });
        });
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  });
</script>

{@render children?.()}
