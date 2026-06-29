<script lang="ts">
  type Props = { height?: number };
  let { height = 6 }: Props = $props();
</script>

<div class="flag-ribbon" style="height: {height}px" aria-hidden="true">
  <span class="g"></span><span class="w"></span><span class="r"></span>
</div>
