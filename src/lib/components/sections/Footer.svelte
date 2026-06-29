<script lang="ts">
  import FlagRibbon from '../ui/FlagRibbon.svelte';
</script>

<footer style="background:var(--color-ink); color:var(--color-bg); padding-top:96px; position:relative; overflow:hidden">
  <FlagRibbon height={4} />
  <div
    class="footer-grid shell"
    style="padding-top:72px; padding-bottom:40px; display:grid; grid-template-columns:2fr 1fr 1fr 1fr; gap:56px"
  >
    <div>
      <img
        src="/logo.png"
        alt="Italianó"
        style="height:80px; width:auto; filter:invert(1) brightness(1.15) hue-rotate(0deg)"
      />
      <p style="font-size:14px; color:#a89c83; line-height:1.7; margin-top:20px; max-width:340px">
        Pizzaria artesanal com forno a lenha. <em class="serif-i" style="color:#d4a655">Tradição italiana, sabor nordestino.</em>
        Desde 2013.
      </p>
    </div>
    <div>
      <div class="eyebrow" style="color:#9a8e76">Cardápio</div>
      <ul style="list-style:none; padding:0; margin:18px 0 0; font-size:14px; line-height:2.2">
        <li><a href="#cardapio" style="color:inherit; text-decoration:none">Clássicas</a></li>
        <li><a href="#cardapio" style="color:inherit; text-decoration:none">Speciale</a></li>
        <li><a href="#cardapio" style="color:inherit; text-decoration:none">Doces</a></li>
        <li><a href="#cardapio" style="color:inherit; text-decoration:none">Bebidas</a></li>
      </ul>
    </div>
    <div>
      <div class="eyebrow" style="color:#9a8e76">Unidades</div>
      <ul style="list-style:none; padding:0; margin:18px 0 0; font-size:14px; line-height:2.2">
        <li>Afogados</li>
        <li>Guararapes</li>
        <li>Olinda</li>
      </ul>
    </div>
    <div>
      <div class="eyebrow" style="color:#9a8e76">Siga</div>
      <ul style="list-style:none; padding:0; margin:18px 0 0; font-size:14px; line-height:2.2">
        <li><a href="#" style="color:inherit; text-decoration:none">Instagram ↗</a></li>
        <li><a href="#" style="color:inherit; text-decoration:none">Facebook ↗</a></li>
        <li><a href="#" style="color:inherit; text-decoration:none">WhatsApp ↗</a></li>
      </ul>
    </div>
  </div>
  <div
    class="shell"
    style="border-top:1px solid rgba(255,255,255,.1); padding:28px 32px; display:flex; justify-content:space-between; font-size:12px; color:#7a6f5c; flex-wrap:wrap; gap:12px"
  >
    <div class="mono">© 2026 Italianó · Todos os direitos reservados</div>
    <div class="mono">Repaginado · 2026</div>
  </div>
</footer>

<style>
  @media (max-width: 900px) {
    .footer-grid {
      grid-template-columns: 1fr 1fr !important;
    }
  }
  @media (max-width: 620px) {
    .footer-grid {
      grid-template-columns: 1fr !important;
      gap: 36px !important;
    }
  }
</style>
