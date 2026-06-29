<script lang="ts">
  const items = [
    'Massa madre',
    'Forno a lenha',
    'Farinha Molino Grassi',
    'Presunto de Parma',
    'Muçarela importada',
    'Calabresa artesanal',
    'Ervas frescas',
    'Tomate San Marzano',
  ];
  const row = [...items, ...items];
</script>

<div class="marquee">
  <div class="marquee-track">
    {#each row as t, i (i)}
      <span>{t} <em>·</em></span>
    {/each}
  </div>
</div>
