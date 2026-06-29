<script lang="ts">
  import type { Snippet } from 'svelte';

  type Props = {
    href?: string;
    variant?: 'primary' | 'ghost' | 'red';
    children: Snippet;
  };

  let { href = '#', variant = 'primary', children }: Props = $props();

  const cls = $derived(
    variant === 'ghost' ? 'btn btn-ghost' : variant === 'red' ? 'btn btn-red' : 'btn'
  );
</script>

<a {href} class={cls}>
  {@render children()}
</a>
