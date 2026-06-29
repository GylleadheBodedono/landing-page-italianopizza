// Floating ingredient components — uses real photo PNGs cropped from source site,
// with SVG fallbacks for variety. Preserves the original site's dynamism.

const PhotoIng = ({ src, size = 80, w, h }) => (
  <img src={src} alt="" width={w || size} height={h || size}
    style={{ display:'block', width: w || size, height: h || size, objectFit:'contain',
             filter:'drop-shadow(0 14px 22px rgba(20,12,4,.25))' }} />
);

const Tomato = ({ size=90 }) => <PhotoIng src="assets/ing-tomato.png" w={size*0.81} h={size} />;
const OnionRing = ({ size=90 }) => <PhotoIng src="assets/ing-onion.png" w={size} h={size*0.92} />;
const BasilLeaf = ({ size=68 }) => <PhotoIng src="assets/ing-basil-2.png" w={size} h={size*0.85} />;

// SVG fallbacks for variety
const Olive = ({size=46}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <ellipse cx="50" cy="52" rx="22" ry="34" fill="#3a5a1f" transform="rotate(15 50 50)"/>
    <ellipse cx="44" cy="36" rx="6" ry="10" fill="#7ea14a" opacity=".5" transform="rotate(15 50 50)"/>
    <circle cx="58" cy="68" r="3" fill="#1f3010" opacity=".7"/>
  </svg>
);

const CherryTomato = ({size=44}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
    <circle cx="50" cy="58" r="32" fill="#d22a1a"/>
    <ellipse cx="40" cy="44" rx="8" ry="3" fill="#ff8a7d" opacity=".6"/>
    <path d="M50 28 L 44 16 M50 28 L 56 16" stroke="#1f5b3a" strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

// Mirror basil (flip) so we have two variants visually
const BasilFlip = ({size=58}) => (
  <img src="assets/ing-basil-2.png" alt="" width={size} height={size*0.85}
    style={{ display:'block', transform:'scaleX(-1) rotate(20deg)',
             filter:'drop-shadow(0 10px 16px rgba(20,12,4,.25))' }} />
);

const FloatLayer = ({ variant = 'hero' }) => {
  const sets = {
    hero: [
      { C: Tomato,       size: 95, top:'62%', left:'4%',   anim:'b1' },
      { C: BasilLeaf,    size: 72, top:'18%', left:'7%',   anim:'b2' },
      { C: OnionRing,    size:100, top:'72%', left:'18%',  anim:'b3' },
      { C: CherryTomato, size: 48, top:'14%', left:'30%',  anim:'b4' },
      { C: Olive,        size: 38, top:'82%', left:'40%',  anim:'b5' },
      { C: BasilFlip,    size: 60, top:'8%',  left:'74%',  anim:'b3' },
      { C: CherryTomato, size: 40, top:'30%', left:'92%',  anim:'b1' },
    ],
    band: [
      { C: BasilLeaf,    size: 64, top:'18%', left:'8%',   anim:'b2' },
      { C: Tomato,       size: 70, top:'58%', left:'88%',  anim:'b3' },
      { C: Olive,        size: 36, top:'70%', left:'14%',  anim:'b4' },
      { C: OnionRing,    size: 64, top:'10%', left:'78%',  anim:'b1' },
    ],
    menu: [
      { C: BasilLeaf,    size: 78, top:'2%',  left:'-3%',  anim:'b2' },
      { C: Tomato,       size: 78, top:'94%', left:'94%',  anim:'b3' },
      { C: Olive,        size: 38, top:'8%',  left:'97%',  anim:'b5' },
      { C: OnionRing,    size: 72, top:'94%', left:'-2%',  anim:'b3' },
      { C: BasilFlip,    size: 64, top:'4%',  left:'46%',  anim:'b1' },
    ],
    dark: [
      { C: BasilLeaf,    size: 64, top:'8%',  left:'3%',   anim:'b2' },
      { C: Tomato,       size: 72, top:'88%', left:'94%',  anim:'b1' },
      { C: OnionRing,    size: 60, top:'6%',  left:'92%',  anim:'b3' },
      { C: BasilFlip,    size: 56, top:'90%', left:'2%',   anim:'b4' },
    ],
    footer: [
      { C: Tomato,       size: 90, top:'18%', left:'8%',   anim:'b1' },
      { C: BasilLeaf,    size: 64, top:'72%', left:'14%',  anim:'b2' },
      { C: OnionRing,    size: 82, top:'22%', left:'84%',  anim:'b3' },
      { C: Olive,        size: 38, top:'78%', left:'88%',  anim:'b4' },
    ]
  };
  const items = sets[variant] || sets.hero;
  return (
    <div className="float-layer" aria-hidden="true">
      {items.map((it, i) => (
        <div key={i} className={`flt ${it.anim}`} style={{ top: it.top, left: it.left, animationDelay: `${(i*0.7)%4}s` }}>
          <it.C size={it.size} />
        </div>
      ))}
    </div>
  );
};

Object.assign(window, { Tomato, BasilLeaf, OnionRing, Olive, CherryTomato, BasilFlip, FloatLayer });
