<script lang="ts">
  import CardNav, { type CardNavItem } from '../card-nav/CardNav.svelte';
  import FlagRibbon from '../ui/FlagRibbon.svelte';

  const items: CardNavItem[] = [
    {
      label: 'Cardápio',
      bgColor: '#1a1614',
      textColor: '#f4ede1',
      links: [
        { label: 'Clássicas', href: '#cardapio', ariaLabel: 'Pizzas clássicas' },
        { label: 'Speciale', href: '#cardapio', ariaLabel: 'Pizzas autorais' },
        { label: 'Doces', href: '#cardapio', ariaLabel: 'Pizzas doces' },
        { label: 'Galeria', href: '#galeria', ariaLabel: 'Galeria de pizzas' },
      ],
    },
    {
      label: 'História',
      bgColor: '#b92626',
      textColor: '#f4ede1',
      links: [
        { label: 'Processo', href: '#processo', ariaLabel: 'Processo de fabricação' },
        { label: 'Fermentação', href: '#historia', ariaLabel: 'Fermentação 48h' },
      ],
    },
    {
      label: 'Unidades',
      bgColor: '#1f5b3a',
      textColor: '#f4ede1',
      links: [
        { label: 'Afogados', href: '#delivery', ariaLabel: 'Unidade Afogados' },
        { label: 'Guararapes', href: '#delivery', ariaLabel: 'Unidade Guararapes' },
        { label: 'Olinda', href: '#delivery', ariaLabel: 'Unidade Olinda' },
      ],
    },
  ];
</script>

<CardNav
  logo="/logo.png"
  logoAlt="Italianó"
  logoHeight={96}
  {items}
  baseColor="#f4ede1"
  menuColor="#1a1614"
  buttonBgColor="#b92626"
  buttonTextColor="#f4ede1"
  ctaLabel="Peça pelo delivery ->"
  ctaHref="#delivery"
/>

<div class="flag-ribbon-fixed" aria-hidden="true">
  <FlagRibbon />
</div>

<style>
  .flag-ribbon-fixed {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 98;
    pointer-events: none;
  }
</style>
