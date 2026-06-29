<script lang="ts">
  import Nav from '$lib/components/sections/Nav.svelte';
  import Hero from '$lib/components/sections/Hero.svelte';
  import Marquee from '$lib/components/sections/Marquee.svelte';
  import Delivery from '$lib/components/sections/Delivery.svelte';
  import Fermentacao from '$lib/components/sections/Fermentacao.svelte';
  import Processo from '$lib/components/sections/Processo.svelte';
  import Classicos from '$lib/components/sections/Classicos.svelte';
  import FeaturePizza from '$lib/components/sections/FeaturePizza.svelte';
  import Speciale from '$lib/components/sections/Speciale.svelte';
  import Galeria from '$lib/components/sections/Galeria.svelte';
  import Doces from '$lib/components/sections/Doces.svelte';
  import FooterCTA from '$lib/components/sections/FooterCTA.svelte';
  import Footer from '$lib/components/sections/Footer.svelte';
  import Faixa from '$lib/components/decorative/Faixa.svelte';
  import FaixaBig from '$lib/components/decorative/FaixaBig.svelte';
  import { reveal } from '$lib/actions/reveal';
</script>

<svelte:head>
  <title>Italianó — Pizzaria Artesanal · Forno a lenha · Recife</title>
</svelte:head>

<Nav />

<div use:reveal><Hero /></div>
<Marquee />

<div use:reveal><Delivery /></div>

<FaixaBig color="verde" bleed={48} rotate={-1.5} />

<div use:reveal><Fermentacao /></div>

<Processo />

<FaixaBig color="rosso" bleed={48} rotate={1.2} />

<div use:reveal><Classicos /></div>

<div use:reveal>
  <FeaturePizza
    eyebrow="03.1 — Em destaque"
    name="Margherita"
    descr="A receita original de Nápoles. Molho de tomate San Marzano, muçarela de búfala importada, manjericão fresco e um fio de azeite extra virgem."
    ingredients={['san marzano', 'búfala', 'manjericão', 'azeite e.v.']}
    cta="Delivery Olinda"
    img="/assets/pizzas/pizza-marguerita.jpg"
  />
</div>

<div use:reveal><Speciale /></div>

<div id="galeria" use:reveal><Galeria /></div>

<div use:reveal>
  <FeaturePizza
    flip
    eyebrow="04.1 — Best-seller"
    name="Parrilla"
    descr="Filé mignon assado na parrilla, molho de tomate italiano, muçarela importada, finalizado com rúcula, chimichurri da casa e uma generosa burrata italiana ao centro."
    ingredients={['filé mignon', 'burrata', 'chimichurri', 'rúcula']}
    cta="Delivery Guararapes"
    img="/assets/pizzas/pizza-parrilla.jpg"
  />
</div>

<FaixaBig color="verde" bleed={44} rotate={-1.0} />

<div use:reveal><Doces /></div>

<div use:reveal><FooterCTA /></div>

<Footer />
