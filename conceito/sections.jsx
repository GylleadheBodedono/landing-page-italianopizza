// ============== NAV ==============
const Nav = () => (
  <div className="nav">
    <div className="shell nav-inner">
      <a href="#" className="brand" style={{textDecoration:'none'}}>
        <div className="mark">Italian<span className="accent">ó</span>.</div>
        <div className="tag">EST. Pernambuco</div>
      </a>
      <nav className="nav-links">
        <a href="#cardapio">Cardápio</a>
        <a href="#historia">História</a>
        <a href="#delivery">Unidades</a>
        <a href="#delivery" className="cta">Peça agora →</a>
      </nav>
    </div>
    <div className="flag-ribbon" aria-hidden="true">
      <span className="g"/><span className="w"/><span className="r"/>
    </div>
  </div>
);

// ============== HERO ==============
const Hero = () => (
  <section className="section-pad" style={{paddingTop:80, paddingBottom:60, position:'relative', overflow:'hidden'}}>
    <FloatLayer variant="hero" />
    <div className="shell" style={{position:'relative', zIndex:2}}>
      <div style={{display:'grid', gridTemplateColumns:'1.05fr .95fr', gap:48, alignItems:'center'}}>
        <div>
          <div className="eyebrow" style={{marginBottom:20}}>
            <span style={{color:'var(--verde)'}}>●</span>&nbsp;&nbsp; Forno a lenha · Fermentação 48h
          </div>
          <h1 className="serif" style={{fontSize:'clamp(48px, 7vw, 104px)', lineHeight:.92, margin:0, letterSpacing:'-.02em'}}>
            Tradição<br/>
            <span style={{color:'var(--rosso)'}}>italiana</span> <span className="serif-i" style={{fontStyle:'italic'}}>&amp;</span><br/>
            <span style={{color:'var(--verde)'}}>nordestina.</span>
          </h1>
          <p style={{maxWidth:520, marginTop:28, fontSize:18, lineHeight:1.55, color:'var(--ink-soft)'}}>
            Massa de longa fermentação, ingredientes importados direto de Parma e o calor do nosso forno a lenha — o melhor de duas culturas em uma fatia.
          </p>
          <div style={{display:'flex', gap:12, marginTop:32, flexWrap:'wrap'}}>
            <a href="#delivery" className="btn">Peça pelo delivery <span className="arr">↗</span></a>
            <a href="#cardapio" className="btn btn-ghost">Ver cardápio</a>
          </div>

          <div style={{display:'flex', gap:40, marginTop:56, paddingTop:28, borderTop:'1px solid var(--line)'}}>
            <div>
              <div className="serif" style={{fontSize:36, lineHeight:1}}>48<span className="serif-i" style={{fontSize:22}}>h</span></div>
              <div className="eyebrow" style={{marginTop:6}}>Fermentação natural</div>
            </div>
            <div>
              <div className="serif" style={{fontSize:36, lineHeight:1}}>03</div>
              <div className="eyebrow" style={{marginTop:6}}>Unidades · PE</div>
            </div>
            <div>
              <div className="serif" style={{fontSize:36, lineHeight:1}}>12<span className="serif-i" style={{fontSize:22}}>+</span></div>
              <div className="eyebrow" style={{marginTop:6}}>Anos de forno</div>
            </div>
          </div>
        </div>

        {/* Pizza visual — real hero burrata */}
        <div style={{position:'relative', aspectRatio:'1/1'}}>
          <div style={{position:'absolute', inset:0, borderRadius:'50%', overflow:'hidden', background:'#0a0a0a', boxShadow:'0 40px 80px rgba(50,20,5,.35), inset 0 -20px 60px rgba(0,0,0,.55)'}}>
            <img src="assets/hero-burrata.jpg" alt="Pizza burrata especial"
              style={{position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', objectPosition:'62% center', transform:'scale(1.15)'}} />
          </div>
          {/* Decorative ring */}
          <svg viewBox="0 0 400 400" style={{position:'absolute', inset:-20, animation:'spinSlow 60s linear infinite', pointerEvents:'none'}}>
            <defs>
              <path id="circ" d="M 200,200 m -190,0 a 190,190 0 1,1 380,0 a 190,190 0 1,1 -380,0" />
            </defs>
            <text fontFamily="JetBrains Mono" fontSize="13" letterSpacing="6" fill="#1a1614">
              <textPath href="#circ">
                FORNO A LENHA · MASSA 48H · FARINHA MOLINO GRASSI · MUÇARELA DI BUFALA · TOMATE SAN MARZANO · 
              </textPath>
            </text>
          </svg>
        </div>
      </div>
    </div>
  </section>
);

// ============== MARQUEE ==============
const Marquee = () => {
  const items = ["Massa madre", "Forno a lenha", "Farinha Molino Grassi", "Presunto de Parma", "Muçarela importada", "Calabresa artesanal", "Ervas frescas", "Tomate San Marzano"];
  const row = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row.map((t,i)=>(<span key={i}>{t} <em>·</em></span>))}
      </div>
    </div>
  );
};

// ============== DELIVERY ==============
const Delivery = () => {
  const units = [
    { name:"Afogados", addr:"Av. Recife, 2891", hours:"Ter–Dom · 18h–23h30", phone:"(81) 3081-0000" },
    { name:"Guararapes", addr:"Av. Domingos Ferreira, 1410", hours:"Ter–Dom · 18h–23h30", phone:"(81) 3082-0000" },
    { name:"Olinda", addr:"Av. Min. Marcos Freire, 220", hours:"Ter–Dom · 18h–00h", phone:"(81) 3083-0000" },
  ];
  return (
    <section id="delivery" className="section-pad" style={{position:'relative'}}>
      <FloatLayer variant="band" />
      <div className="shell" style={{position:'relative', zIndex:2}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'end', gap:40, marginBottom:48, flexWrap:'wrap'}}>
          <div>
            <div className="eyebrow">01 — Peça agora</div>
            <h2 className="serif" style={{fontSize:'clamp(40px,5vw,72px)', margin:'10px 0 0', lineHeight:1, letterSpacing:'-.02em'}}>
              Escolha sua <span className="serif-i" style={{color:'var(--rosso)'}}>unidade.</span>
            </h2>
          </div>
          <p style={{maxWidth:420, color:'var(--ink-soft)', fontSize:16, lineHeight:1.55, margin:0}}>
            Entregamos em toda a região metropolitana do Recife. Pedidos via WhatsApp ou pelos parceiros iFood e Rappi.
          </p>
        </div>

        <div className="grid-3">
          {units.map((u,i)=>(
            <a key={i} href="#" className="unit-card" style={{
              textDecoration:'none', color:'inherit', display:'block',
              border:'1px solid var(--line)', borderRadius:18, padding:28, background:'var(--bg-2)',
              transition:'all .3s ease', position:'relative', overflow:'hidden'
            }}
              onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.borderColor='var(--ink)'; e.currentTarget.style.background='var(--ink)'; e.currentTarget.style.color='var(--bg)'}}
              onMouseLeave={e=>{e.currentTarget.style.transform=''; e.currentTarget.style.borderColor='var(--line)'; e.currentTarget.style.background='var(--bg-2)'; e.currentTarget.style.color='inherit'}}
            >
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'start'}}>
                <div className="eyebrow">Unidade · 0{i+1}</div>
                <span style={{fontSize:18}}>↗</span>
              </div>
              <h3 className="serif" style={{fontSize:42, margin:'12px 0 16px', lineHeight:1}}>{u.name}</h3>
              <div style={{fontSize:14, lineHeight:1.7, opacity:.85}}>
                <div>{u.addr}</div>
                <div>{u.hours}</div>
                <div className="mono" style={{marginTop:10, fontSize:12}}>{u.phone}</div>
              </div>
              <div style={{marginTop:24, paddingTop:16, borderTop:'1px solid currentColor', opacity:.4, fontSize:12, letterSpacing:'.1em', textTransform:'uppercase'}}>
                Pedir agora →
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============== FERMENTAÇÃO ==============
const Fermentacao = () => (
  <section id="historia" className="section-pad" style={{background:'var(--ink)', color:'var(--bg)', position:'relative', overflow:'hidden'}}>
    <FloatLayer variant="dark" />
    <div className="shell" style={{position:'relative', zIndex:2}}>
      <div className="grid-2" style={{alignItems:'center'}}>
        <div>
          <div className="eyebrow" style={{color:'#c4b59a'}}>02 — Processo</div>
          <h2 className="serif" style={{fontSize:'clamp(44px,5.5vw,88px)', margin:'14px 0 24px', lineHeight:.95, letterSpacing:'-.02em'}}>
            Fermentação<br/>
            <span className="serif-i" style={{color:'#e9b870'}}>orgânica.</span>
          </h2>
          <p style={{fontSize:17, lineHeight:1.65, color:'#d8cdb9', maxWidth:520}}>
            Resgatamos da tradição italiana sua técnica e, principalmente, a qualidade dos insumos refinados. A Farinha Molino Grassi com fermentação natural de 48h confere maior leveza à massa e sabor apurado. Acompanha molho de tomates genuinamente italianos, presunto de Parma, muçarela importada, calabresa artesanal e ervas frescas.
          </p>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, marginTop:40, paddingTop:32, borderTop:'1px solid rgba(255,255,255,.12)'}}>
            <div>
              <div className="eyebrow" style={{color:'#9a8e76'}}>Farinha</div>
              <div className="serif" style={{fontSize:26, marginTop:6}}>Molino Grassi</div>
              <div style={{fontSize:13, color:'#a89c83', marginTop:4}}>Parma, Itália</div>
            </div>
            <div>
              <div className="eyebrow" style={{color:'#9a8e76'}}>Tomate</div>
              <div className="serif" style={{fontSize:26, marginTop:6}}>San Marzano</div>
              <div style={{fontSize:13, color:'#a89c83', marginTop:4}}>D.O.P · Campânia</div>
            </div>
            <div>
              <div className="eyebrow" style={{color:'#9a8e76'}}>Embutidos</div>
              <div className="serif" style={{fontSize:26, marginTop:6}}>Parma · Calabresa</div>
              <div style={{fontSize:13, color:'#a89c83', marginTop:4}}>Cura artesanal</div>
            </div>
            <div>
              <div className="eyebrow" style={{color:'#9a8e76'}}>Forno</div>
              <div className="serif" style={{fontSize:26, marginTop:6}}>Lenha · 450°C</div>
              <div style={{fontSize:13, color:'#a89c83', marginTop:4}}>90 segundos</div>
            </div>
          </div>
        </div>

        <div style={{position:'relative'}}>
          <div style={{aspectRatio:'4/5', borderRadius:18, overflow:'hidden', background:'#0a0a0a'}}>
            <img src="assets/pizza-boscoiola.jpg" alt="Pizza Boscaiola"
              style={{width:'100%', height:'100%', objectFit:'cover'}} />
          </div>
          <div style={{
            position:'absolute', bottom:-24, left:-24, background:'var(--bg)', color:'var(--ink)',
            padding:'18px 24px', borderRadius:12, maxWidth:260, boxShadow:'0 20px 50px rgba(0,0,0,.4)'
          }}>
            <div className="eyebrow">Curiosidade</div>
            <div className="serif-i" style={{fontSize:22, lineHeight:1.2, marginTop:8}}>"A pizza descansa mais tempo do que o pizzaiolo dorme."</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ============== CLASSICOS ==============
const PizzaCard = ({ num, name, descr, tags, img, dark=false }) => (
  <article style={{display:'flex', flexDirection:'column'}}>
    <div style={{aspectRatio:'1/1', borderRadius:14, overflow:'hidden', background:'#0a0a0a'}}>
      <img src={img} alt={name} loading="lazy"
        style={{width:'100%', height:'100%', objectFit:'cover', transition:'transform .8s ease'}}
        onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.04)'}}
        onMouseLeave={e=>{e.currentTarget.style.transform=''}}
      />
    </div>
    <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline', marginTop:18}}>
      <div className="eyebrow" style={dark ? {color:'#9a8e76'} : null}>{num}</div>
      <div style={{display:'flex', gap:6}}>
        {tags?.map(t=>(<span key={t} className="mono" style={{fontSize:10, padding:'4px 8px', border:`1px solid ${dark?'rgba(255,255,255,.18)':'var(--line)'}`, borderRadius:999, color: dark?'#a89c83':'var(--ink-soft)'}}>{t}</span>))}
      </div>
    </div>
    <h3 className="serif" style={{fontSize:32, margin:'8px 0 8px', lineHeight:1, color: dark?'var(--bg)':'var(--ink)'}}>{name}</h3>
    <p style={{fontSize:14, lineHeight:1.55, color: dark?'#a89c83':'var(--ink-soft)', margin:0}}>{descr}</p>
  </article>
);

const Classicos = () => (
  <section id="cardapio" className="section-pad" style={{position:'relative'}}>
    <FloatLayer variant="menu" />
    <div className="shell" style={{position:'relative', zIndex:2}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'end', gap:40, marginBottom:56, flexWrap:'wrap'}}>
        <div>
          <div className="eyebrow">03 — Tradicionais</div>
          <h2 className="serif" style={{fontSize:'clamp(40px,5vw,72px)', margin:'10px 0 0', lineHeight:1, letterSpacing:'-.02em'}}>
            Os <span className="serif-i" style={{color:'var(--rosso)'}}>clássicos</span> da casa.
          </h2>
        </div>
        <a href="#" className="btn btn-ghost">Cardápio completo →</a>
      </div>

      <div className="grid-3">
        <PizzaCard num="N. 01" name="Portuguesa" tags={["ovo","ervilha"]} img="assets/pizza-portuguesa.jpg"
          descr="Muçarela, presunto, ovo, cebola, ervilha e azeitona. O clássico brasileiro feito com farinha italiana." />
        <PizzaCard num="N. 02" name="Calabresa" tags={["picante"]} img="assets/pizza-calabresa.jpg"
          descr="Calabresa artesanal de cura lenta, cebola roxa em fatias finas e azeitonas pretas." />
        <PizzaCard num="N. 03" name="4 Queijos" tags={["vegetariana"]} img="assets/pizza-4queijos.jpg"
          descr="Muçarela importada, provolone, parmesão e gorgonzola sobre molho de tomate San Marzano." />
      </div>
    </div>
  </section>
);

// ============== FEATURE PIZZA ==============
const FeaturePizza = ({ flip=false, eyebrow, name, descr, ingredients, cta, img }) => (
  <section className="section-pad-sm" style={{position:'relative'}}>
    <div className="shell">
      <div style={{display:'grid', gridTemplateColumns: flip ? '1fr 1fr' : '1fr 1fr', gap:64, alignItems:'center'}}>
        <div style={{order: flip ? 2 : 1, position:'relative'}}>
          <div style={{borderRadius:'50%', aspectRatio:'1/1', overflow:'hidden', background:'#0a0a0a', boxShadow:'0 30px 60px rgba(50,20,5,.25)'}}>
            <img src={img} alt={name} loading="lazy"
              style={{width:'100%', height:'100%', objectFit:'cover'}} />
          </div>
          {/* floating accents */}
          <div style={{position:'absolute', top:'8%', left: flip ? '78%' : '-8%', animation:'bob2 8s ease-in-out infinite'}}>
            <BasilLeaf size={80}/>
          </div>
          <div style={{position:'absolute', bottom:'5%', left: flip ? '-4%' : '82%', animation:'bob3 9s ease-in-out infinite'}}>
            <CherryTomato size={52}/>
          </div>
        </div>
        <div style={{order: flip ? 1 : 2}}>
          <div className="eyebrow">{eyebrow}</div>
          <h3 className="serif" style={{fontSize:'clamp(48px,6vw,84px)', margin:'12px 0 20px', lineHeight:.95, letterSpacing:'-.02em'}}>{name}</h3>
          <p style={{fontSize:18, lineHeight:1.6, color:'var(--ink-soft)', maxWidth:480}}>{descr}</p>
          <ul style={{listStyle:'none', padding:0, marginTop:28, display:'flex', flexWrap:'wrap', gap:10}}>
            {ingredients.map(i=>(
              <li key={i} className="mono" style={{fontSize:11, padding:'8px 12px', border:'1px solid var(--line)', borderRadius:999, letterSpacing:'.1em', textTransform:'uppercase'}}>{i}</li>
            ))}
          </ul>
          <div style={{marginTop:36, display:'flex', gap:12, alignItems:'center'}}>
            <a className="btn btn-red" href="#">{cta} <span className="arr">↗</span></a>
            <div className="mono" style={{fontSize:12, color:'var(--ink-soft)'}}>R$ 79,90 · grande</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ============== SPECIALE ==============
const Speciale = () => (
  <section className="section-pad" style={{position:'relative', background:'var(--bg-2)'}}>
    <div className="shell" style={{position:'relative', zIndex:2}}>
      <div style={{textAlign:'center', marginBottom:56}}>
        <div className="eyebrow">04 — Edição especial</div>
        <h2 className="serif" style={{fontSize:'clamp(48px,7vw,108px)', margin:'10px 0 0', lineHeight:.9, letterSpacing:'-.02em'}}>
          <span className="serif-i" style={{color:'var(--rosso)'}}>Speciale</span>
        </h2>
        <p style={{maxWidth:520, margin:'20px auto 0', color:'var(--ink-soft)', fontSize:16, lineHeight:1.6}}>
          Receitas autorais que misturam técnicas italianas com ingredientes do nordeste. Disponíveis somente nos finais de semana.
        </p>
      </div>

      <div className="grid-3">
        <PizzaCard num="S. 01" name="Barbecue" tags={["bacon","autoral"]} img="assets/pizza-barbecue.jpg"
          descr="Costela desfiada, molho barbecue artesanal, cebola roxa caramelizada e crocante de bacon." />
        <PizzaCard num="S. 02" name="Boscaiola" tags={["parma","cogumelos"]} img="assets/pizza-boscoiola.jpg"
          descr="Presunto de Parma, mix de cogumelos salteados, parmesão envelhecido e rúcula fresca." />
        <PizzaCard num="S. 03" name="Parrilla" tags={["filé","burrata"]} img="assets/pizza-parrilla.jpg"
          descr="Filé mignon na parrilla, chimichurri, rúcula, tomate confit e uma generosa burrata italiana ao centro." />
      </div>
    </div>
  </section>
);

// ============== DOCES ==============
const Doces = () => (
  <section className="section-pad" style={{background:'var(--char)', color:'var(--bg)', position:'relative', overflow:'hidden'}}>
    <FloatLayer variant="dark" />
    <div className="shell" style={{position:'relative', zIndex:2}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'end', gap:40, marginBottom:48, flexWrap:'wrap'}}>
        <div>
          <div className="eyebrow" style={{color:'#9a8e76'}}>05 — Para fechar</div>
          <h2 className="serif" style={{fontSize:'clamp(40px,5vw,72px)', margin:'10px 0 0', lineHeight:1, letterSpacing:'-.02em', color:'var(--bg)'}}>
            <span className="serif-i" style={{color:'#e9b870'}}>Dolci.</span>
          </h2>
        </div>
        <p style={{maxWidth:340, color:'#a89c83', fontSize:14, lineHeight:1.6, margin:0}}>
          Três pizzas doces para encerrar a noite no melhor estilo brasileiro-italiano.
        </p>
      </div>

      <div className="grid-3">
        {[
          {n:"D.01", t:"Brownie", d:"Pedaços de brownie de chocolate belga, calda de doce de leite e flor de sal.", img:"assets/doce-brownie.jpg"},
          {n:"D.02", t:"Cartola", d:"Banana caramelizada, queijo coalho, açúcar e canela em pó. Pernambuco no forno.", img:"assets/doce-cartola.jpg"},
          {n:"D.03", t:"Doce de Leite", d:"Doce de leite argentino, lascas de amêndoa torrada e raspas de chocolate branco.", img:"assets/doce-delicia.jpg"},
        ].map((it,i)=>(
          <article key={i}>
            <div style={{aspectRatio:'1/1', borderRadius:14, overflow:'hidden', background:'#0a0a0a'}}>
              <img src={it.img} alt={it.t} loading="lazy"
                style={{width:'100%', height:'100%', objectFit:'cover'}} />
            </div>
            <div className="eyebrow" style={{marginTop:18, color:'#9a8e76'}}>{it.n}</div>
            <h3 className="serif" style={{fontSize:32, margin:'6px 0 8px', lineHeight:1, color:'var(--bg)'}}>{it.t}</h3>
            <p style={{fontSize:14, lineHeight:1.55, color:'#a89c83', margin:0}}>{it.d}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

// ============== FOOTER CTA ==============
const FooterCTA = () => (
  <section className="section-pad" style={{position:'relative', overflow:'hidden'}}>
    <FloatLayer variant="footer" />
    <div className="shell" style={{position:'relative', zIndex:2, textAlign:'center'}}>
      <div className="eyebrow">06 — Última chamada</div>
      <h2 className="serif" style={{fontSize:'clamp(60px,9vw,140px)', margin:'14px 0 24px', lineHeight:.9, letterSpacing:'-.025em'}}>
        Peça <span className="serif-i" style={{color:'var(--rosso)'}}>agora.</span>
      </h2>
      <p style={{maxWidth:480, margin:'0 auto 36px', fontSize:17, color:'var(--ink-soft)', lineHeight:1.6}}>
        Sua mesa em casa, com a mesma pizza que sai do nosso forno. Em até 45 minutos.
      </p>
      <div style={{display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap'}}>
        <a href="#" className="btn btn-red">Delivery Olinda ↗</a>
        <a href="#" className="btn">Delivery Afogados ↗</a>
        <a href="#" className="btn btn-ghost">Delivery Guararapes ↗</a>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer style={{background:'var(--ink)', color:'var(--bg)', paddingTop:80}}>
    <div className="flag-ribbon" style={{height:4}}><span className="g"/><span className="w"/><span className="r"/></div>
    <div className="shell" style={{paddingTop:64, paddingBottom:32, display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:48}}>
      <div>
        <div className="serif" style={{fontSize:42, lineHeight:.9}}>Italian<span style={{color:'var(--rosso)'}}>ó</span>.</div>
        <p style={{fontSize:14, color:'#a89c83', lineHeight:1.6, marginTop:16, maxWidth:300}}>
          Pizzaria artesanal com forno a lenha. Tradição italiana, sabor nordestino. Desde 2013.
        </p>
      </div>
      <div>
        <div className="eyebrow" style={{color:'#9a8e76'}}>Cardápio</div>
        <ul style={{listStyle:'none', padding:0, margin:'16px 0 0', fontSize:14, lineHeight:2.1}}>
          <li>Clássicas</li><li>Speciale</li><li>Doces</li><li>Bebidas</li>
        </ul>
      </div>
      <div>
        <div className="eyebrow" style={{color:'#9a8e76'}}>Unidades</div>
        <ul style={{listStyle:'none', padding:0, margin:'16px 0 0', fontSize:14, lineHeight:2.1}}>
          <li>Afogados</li><li>Guararapes</li><li>Olinda</li>
        </ul>
      </div>
      <div>
        <div className="eyebrow" style={{color:'#9a8e76'}}>Siga</div>
        <ul style={{listStyle:'none', padding:0, margin:'16px 0 0', fontSize:14, lineHeight:2.1}}>
          <li>Instagram ↗</li><li>Facebook ↗</li><li>WhatsApp ↗</li>
        </ul>
      </div>
    </div>
    <div className="shell" style={{borderTop:'1px solid rgba(255,255,255,.1)', padding:'24px 32px', display:'flex', justifyContent:'space-between', fontSize:12, color:'#7a6f5c'}}>
      <div className="mono">© 2026 Italianó · Todos os direitos reservados</div>
      <div className="mono">Repaginado · 2026</div>
    </div>
  </footer>
);

Object.assign(window, { Nav, Hero, Marquee, Delivery, Fermentacao, Classicos, FeaturePizza, Speciale, Doces, FooterCTA, Footer });
