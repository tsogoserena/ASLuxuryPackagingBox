import { useState } from "react";
import { Menu, X, ArrowUpRight, Check } from "lucide-react";


const COLORS = {
  ink: "#241536",
  ink2: "#190F26",
  paper: "#FBF3E7",
  peach: "#FCE3CE",
  coral: "#FF6B4A",
  coral2: "#E14F32",
  gold: "#FFC93C",
  teal: "#1FA98E",
  pink: "#FF9EC4",
  graphite: "#2E2438",
  mist: "#D9C9E8",
};

const NAV_LINKS = [
  { label: "Produits", href: "#produits" },
  { label: "Finitions", href: "#finitions" },
  { label: "Méthode", href: "#methode" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Contact", href: "#contact" },
];

const PRODUCTS = [
  {
    name: "Coffrets rigides",
    spec: "Carton 2 mm · rigide · sertissage",
    desc: "La structure la plus noble : parois épaisses, angles francs, ouverture magnétique. Le choix des marques qui veulent que la boîte se garde autant que le produit.",
    swatch: COLORS.coral,
    img: "https://images.pexels.com/photos/1007533/pexels-photo-1007533.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    name: "Boîtes pliantes",
    spec: "Carton 350 g · pliable · montage à plat",
    desc: "Légères à stocker, rapides à monter, économiques à expédier. Idéales pour les séries moyennes et les lancements qui doivent aller vite.",
    swatch: COLORS.gold,
    img: "https://images.pexels.com/photos/7410461/pexels-photo-7410461.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    name: "Écrins bijoux",
    spec: "Insert mousse ou velours · charnière invisible",
    desc: "Intérieur façonné sur-mesure à la pièce : bague, montre, collier. L'écrin encadre l'objet sans jamais le concurrencer.",
    swatch: COLORS.teal,
    img: "https://images.pexels.com/photos/16062209/pexels-photo-16062209.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    name: "Sur-mesure",
    spec: "Cahier des charges dédié · prototypage",
    desc: "Format, matière et mécanisme d'ouverture pensés à partir de votre produit — quand aucun standard ne convient.",
    swatch: COLORS.pink,
    img: "https://images.pexels.com/photos/9594420/pexels-photo-9594420.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

const FINISHES = [
  { label: "Dorure à chaud", code: "FOIL-GLD-01", color: COLORS.gold },
  { label: "Gaufrage", code: "EMB-DRY-02", color: COLORS.coral },
  { label: "Vernis sélectif", code: "UV-SPT-03", color: COLORS.teal },
  { label: "Embossage", code: "DEB-3D-04", color: COLORS.pink },
  { label: "Impression offset", code: "OFS-CMYK-05", color: COLORS.gold },
  { label: "Kraft naturel", code: "KRFT-NAT-06", color: COLORS.teal },
];

const STEPS = [
  { n: "01", title: "Brief", desc: "Produit, volumes, budget et délai de votre projet." },
  { n: "02", title: "Esquisse", desc: "Structure et habillage proposés sous 5 jours ouvrés." },
  { n: "03", title: "Prototype", desc: "Maquette physique à l'échelle avant tout lancement." },
  { n: "04", title: "Production", desc: "Fabrication suivie, contrôle qualité à chaque lot." },
  { n: "05", title: "Livraison", desc: "Conditionnement et expédition selon vos délais." },
];

const CASES = [
  {
    sector: "Cosmétique",
    name: "Maison Verel",
    detail: "Coffret rigide + insert mousse, dorure à chaud sur fond corail.",
    tag: COLORS.coral,
    img: "https://images.pexels.com/photos/4925718/pexels-photo-4925718.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    sector: "Joaillerie",
    name: "Atelier Solane",
    detail: "Écrin velours sur-mesure, charnière invisible, 3 tailles de bague.",
    tag: COLORS.gold,
    img: "https://images.pexels.com/photos/16062209/pexels-photo-16062209.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    sector: "Gastronomie",
    name: "Cacao Frontière",
    detail: "Boîte pliante FSC, vernis sélectif émeraude, ouverture tiroir.",
    tag: COLORS.teal,
    img: "https://images.pexels.com/photos/15807279/pexels-photo-15807279.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
];

function Blob({ color, style }: { color: string; style?: React.CSSProperties }) {
  return (
    <div
      className="absolute rounded-full blur-3xl opacity-40 pointer-events-none"
      style={{ background: color, ...style }}
    />
  );
}

function BlueprintBox() {
  
  return (
    <svg viewBox="0 0 480 420" className="w-full h-auto relative z-10" aria-hidden="true">
      <rect x="160" y="120" width="160" height="180" fill="none" stroke={COLORS.gold} strokeWidth="1.5" />
      <path d="M160 120 L200 70 L280 70 L320 120" fill="none" stroke={COLORS.coral} strokeWidth="1.5" strokeDasharray="6 5" />
      <path d="M160 300 L200 350 L280 350 L320 300" fill="none" stroke={COLORS.teal} strokeWidth="1.5" strokeDasharray="6 5" />
      <path d="M160 120 L110 150 L110 270 L160 300" fill="none" stroke={COLORS.pink} strokeWidth="1.5" strokeDasharray="6 5" />
      <path d="M320 120 L370 150 L370 270 L320 300" fill="none" stroke={COLORS.pink} strokeWidth="1.5" strokeDasharray="6 5" />
      <line x1="160" y1="120" x2="110" y2="150" stroke={COLORS.mist} strokeWidth="1" opacity="0.5" />
      <line x1="320" y1="120" x2="370" y2="150" stroke={COLORS.mist} strokeWidth="1" opacity="0.5" />
      <line x1="160" y1="300" x2="110" y2="270" stroke={COLORS.mist} strokeWidth="1" opacity="0.5" />
      <line x1="320" y1="300" x2="370" y2="270" stroke={COLORS.mist} strokeWidth="1" opacity="0.5" />
      {[[160, 120], [320, 120], [160, 300], [320, 300]].map(([x, y], i) => (
        <g key={i}>
          <line x1={x - 6} y1={y} x2={x + 6} y2={y} stroke={COLORS.gold} strokeWidth="1" />
          <line x1={x} y1={y - 6} x2={x} y2={y + 6} stroke={COLORS.gold} strokeWidth="1" />
        </g>
      ))}
      <line x1="160" y1="315" x2="320" y2="315" stroke={COLORS.mist} strokeWidth="1" opacity="0.6" />
      <text x="240" y="332" textAnchor="middle" fontSize="13" fontFamily="'JetBrains Mono', monospace" fill={COLORS.paper}>
        180 mm
      </text>
      <line x1="335" y1="120" x2="335" y2="300" stroke={COLORS.mist} strokeWidth="1" opacity="0.6" />
      <text
        x="342"
        y="215"
        fontSize="13"
        fontFamily="'JetBrains Mono', monospace"
        fill={COLORS.paper}
        transform="rotate(90 355 215)"
      >
        120 mm
      </text>
      {/* pastille de couleur, ruban façon échantillon */}
      <circle cx="240" cy="210" r="26" fill={COLORS.coral} opacity="0.9" />
      <circle cx="240" cy="210" r="26" fill="none" stroke={COLORS.paper} strokeWidth="1.5" />
      <text x="240" y="215" textAnchor="middle" fontSize="11" fontFamily="'JetBrains Mono', monospace" fill={COLORS.paper}>
        AS
      </text>
      <text x="240" y="255" textAnchor="middle" fontSize="11" fontFamily="'JetBrains Mono', monospace" fill={COLORS.mist} opacity="0.9">
        RÉF. AS-RIG-018
      </text>
    </svg>
  );
}

export default function AsLuxuryPackagingSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCase, setActiveCase] = useState<number | null>(null);

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: COLORS.graphite, background: COLORS.paper }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Fraunces', serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        html { scroll-behavior: smooth; }
      `}</style>

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b" style={{ background: COLORS.paper, borderColor: "rgba(46,36,56,0.1)" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <span
              className="flex items-center justify-center w-10 h-10 rounded-full font-display text-lg"
              style={{ background: COLORS.coral, color: COLORS.paper }}
            >
              AS
            </span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="font-display text-base tracking-wide">Luxury Packaging Box</span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: COLORS.coral2 }}>
                Fabricant de coffrets
              </span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="text-sm font-medium hover:opacity-60 transition-opacity">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-transform hover:-translate-y-0.5"
              style={{ background: COLORS.ink, color: COLORS.paper }}
            >
              Demander un devis
              <ArrowUpRight size={15} />
            </a>
          </div>

          <button className="lg:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden px-6 pb-6 flex flex-col gap-4 border-t" style={{ borderColor: "rgba(46,36,56,0.1)" }}>
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} className="text-sm font-medium pt-4">
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold mt-2"
              style={{ background: COLORS.ink, color: COLORS.paper }}
            >
              Demander un devis <ArrowUpRight size={15} />
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden" style={{ background: COLORS.ink, color: COLORS.paper }}>
        <img
          src="https://images.pexels.com/photos/1666070/pexels-photo-1666070.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
          style={{ mixBlendMode: "luminosity" }}
        />
        <div className="absolute inset-0" style={{ background: `${COLORS.ink}CC` }} />
        <Blob color={COLORS.coral} style={{ width: 380, height: 380, top: -120, left: -100 }} />
        <Blob color={COLORS.teal} style={{ width: 320, height: 320, bottom: -140, right: -80 }} />
        <Blob color={COLORS.gold} style={{ width: 220, height: 220, top: 60, right: 120 }} />

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span
              className="inline-block font-mono text-xs tracking-[0.25em] uppercase px-3 py-1 rounded-full border mb-6"
              style={{ borderColor: "rgba(255,201,60,0.4)", color: COLORS.gold }}
            >
              Fabricant français — sur-mesure
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] mb-6">
              L'écrin fait
              <br />
              la marque.
            </h1>
            <p className="text-base md:text-lg mb-8 max-w-md" style={{ color: COLORS.mist }}>
              AS Luxury Packaging Box conçoit et fabrique des coffrets et emballages haut de
              gamme, colorés et audacieux, pour les maisons de cosmétique, joaillerie, mode et
              gastronomie qui veulent qu'on se souvienne du déballage.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{ background: COLORS.coral, color: COLORS.ink }}
              >
                Demander un devis
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#produits"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold border transition-colors hover:bg-white/5"
                style={{ borderColor: "rgba(251,243,231,0.3)", color: COLORS.paper }}
              >
                Voir le catalogue
              </a>
            </div>
          </div>
          <div className="max-w-sm mx-auto md:max-w-none">
            <BlueprintBox />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ background: COLORS.peach }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            ["15 ans", "d'expertise en façonnage", COLORS.coral2],
            ["120+", "marques accompagnées", COLORS.teal],
            ["50 000", "boîtes livrées / mois", COLORS.coral2],
            ["6", "finitions signature", COLORS.teal],
          ].map(([n, l, c]) => (
            <div key={n}>
              <div className="font-mono text-2xl md:text-3xl font-medium" style={{ color: c }}>
                {n}
              </div>
              <div className="text-sm mt-1" style={{ color: COLORS.graphite }}>
                {l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUITS */}
      <section id="produits" className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-xs tracking-[0.25em] uppercase" style={{ color: COLORS.coral2 }}>
            Catalogue
          </span>
          <h2 className="font-display text-3xl md:text-4xl mt-3">Nos univers de fabrication</h2>
          <p className="mt-4" style={{ color: "#5C526B" }}>
            Quatre familles de boîtes, chacune pensée pour un usage et un secteur précis.
            Toutes personnalisables en dimension, matière et finition.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((prod) => (
            <div key={prod.name} className="rounded-2xl overflow-hidden border flex flex-col" style={{ borderColor: "rgba(46,36,56,0.1)" }}>
              <div className="h-36 relative overflow-hidden">
                <img src={prod.img} alt={prod.name} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0 mix-blend-multiply" style={{ background: prod.swatch, opacity: 0.45 }} />
                <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 45%, ${COLORS.ink}66 100%)` }} />
              </div>
              <div className="p-6 flex flex-col gap-3 flex-1">
                <h3 className="font-display text-xl">{prod.name}</h3>
                <p className="font-mono text-[11px] tracking-wide" style={{ color: COLORS.coral2 }}>
                  {prod.spec}
                </p>
                <p className="text-sm" style={{ color: "#5C526B" }}>
                  {prod.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINITIONS */}
      <section id="finitions" style={{ background: COLORS.ink, color: COLORS.paper }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-xs tracking-[0.25em] uppercase" style={{ color: COLORS.gold }}>
              Savoir-faire
            </span>
            <h2 className="font-display text-3xl md:text-4xl mt-3">Un nuancier de finitions</h2>
            <p className="mt-4" style={{ color: COLORS.mist }}>
              La finition est la première main que le client pose sur votre produit.
              Chaque technique est réalisée en atelier et testée sur prototype avant série.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {FINISHES.map((f) => (
              <div
                key={f.label}
                className="rounded-xl p-5 border flex flex-col justify-between h-32 relative overflow-hidden"
                style={{ borderColor: "rgba(251,243,231,0.15)", background: "rgba(251,243,231,0.04)" }}
              >
                <div className="absolute top-0 left-0 w-full h-1.5" style={{ background: f.color }} />
                <span className="font-mono text-[10px] tracking-widest" style={{ color: f.color }}>
                  {f.code}
                </span>
                <span className="font-display text-lg">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METHODE */}
      <section id="methode" className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-xs tracking-[0.25em] uppercase" style={{ color: COLORS.coral2 }}>
            Méthode
          </span>
          <h2 className="font-display text-3xl md:text-4xl mt-3">De l'esquisse à la livraison</h2>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {STEPS.map((s, i) => (
            <div key={s.n} className="relative">
              <div
                className="font-mono text-xs mb-4 pb-4 border-b-2"
                style={{ color: COLORS.coral2, borderColor: [COLORS.coral, COLORS.gold, COLORS.teal, COLORS.pink, COLORS.coral][i] }}
              >
                ÉTAPE {s.n}
              </div>
              <h3 className="font-display text-lg mb-2">{s.title}</h3>
              <p className="text-sm" style={{ color: "#5C526B" }}>
                {s.desc}
              </p>
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-2 -right-4 w-8 h-px" style={{ background: "rgba(46,36,56,0.2)" }} />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* REALISATIONS */}
      <section id="realisations" style={{ background: COLORS.peach }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <div className="max-w-2xl mb-14">
            <span className="font-mono text-xs tracking-[0.25em] uppercase" style={{ color: COLORS.coral2 }}>
              Références
            </span>
            <h2 className="font-display text-3xl md:text-4xl mt-3">Ils nous confient leur image</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CASES.map((c, i) => (
              <div
                key={c.name}
                onMouseEnter={() => setActiveCase(i)}
                onMouseLeave={() => setActiveCase(null)}
                className="relative rounded-2xl overflow-hidden h-64 flex flex-col justify-between cursor-default"
              >
                <img src={c.img} alt={c.name} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
                <div
                  className="absolute inset-0 transition-opacity"
                  style={{
                    background: activeCase === i
                      ? `linear-gradient(180deg, ${COLORS.ink}99 0%, ${COLORS.ink}E6 100%)`
                      : `linear-gradient(180deg, ${c.tag}66 0%, ${COLORS.ink}CC 100%)`,
                  }}
                />
                <div className="relative p-8 flex flex-col justify-between h-full" style={{ color: COLORS.paper }}>
                  <span
                    className="inline-block font-mono text-[11px] tracking-widest uppercase px-2.5 py-1 rounded-full w-fit"
                    style={{ background: c.tag, color: COLORS.ink }}
                  >
                    {c.sector}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl mb-2">{c.name}</h3>
                    <p className="text-sm" style={{ color: COLORS.mist }}>
                      {c.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CITATION */}
      <section className="max-w-4xl mx-auto px-6 md:px-10 py-20 md:py-24 text-center">
        <p className="font-display italic text-2xl md:text-3xl leading-snug" style={{ color: COLORS.graphite }}>
          « Le prototype qu'ils nous ont livré était plus proche de l'idée que je m'en faisais
          que le brief que j'avais rédigé. »
        </p>
        <p className="font-mono text-xs tracking-widest uppercase mt-6" style={{ color: COLORS.coral2 }}>
          Directrice packaging — Maison Verel
        </p>
      </section>

      {/* CTA */}
      <section
        id="contact"
        className="relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${COLORS.ink} 0%, #3A2050 100%)`, color: COLORS.paper }}
      >
        <Blob color={COLORS.coral} style={{ width: 300, height: 300, top: -100, right: -60 }} />
        <Blob color={COLORS.teal} style={{ width: 260, height: 260, bottom: -120, left: -60 }} />

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl md:text-4xl mb-5 leading-tight">
              Parlons de votre prochaine boîte.
            </h2>
            <p style={{ color: COLORS.mist }} className="mb-8 max-w-md">
              Décrivez votre produit, vos volumes et votre délai : nous revenons vers vous
              sous 48 heures avec une première estimation.
            </p>
            <ul className="space-y-3">
              {["Devis détaillé sous 48h", "Prototype avant lancement de série", "Accompagnement dédié du brief à la livraison"].map(
                (item, i) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <Check size={16} style={{ color: [COLORS.coral, COLORS.gold, COLORS.teal][i] }} className="mt-0.5 shrink-0" />
                    <span style={{ color: COLORS.mist }}>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                placeholder="Nom complet"
                className="px-4 py-3 rounded-lg text-sm outline-none"
                style={{ background: "rgba(251,243,231,0.08)", border: "1px solid rgba(251,243,231,0.25)", color: COLORS.paper }}
              />
              <input
                placeholder="Entreprise"
                className="px-4 py-3 rounded-lg text-sm outline-none"
                style={{ background: "rgba(251,243,231,0.08)", border: "1px solid rgba(251,243,231,0.25)", color: COLORS.paper }}
              />
            </div>
            <input
              placeholder="Email professionnel"
              type="email"
              className="px-4 py-3 rounded-lg text-sm outline-none"
              style={{ background: "rgba(251,243,231,0.08)", border: "1px solid rgba(251,243,231,0.25)", color: COLORS.paper }}
            />
            <textarea
              placeholder="Décrivez votre besoin (produit, quantité, délai...)"
              rows={4}
              className="px-4 py-3 rounded-lg text-sm outline-none resize-none"
              style={{ background: "rgba(251,243,231,0.08)", border: "1px solid rgba(251,243,231,0.25)", color: COLORS.paper }}
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold mt-2 transition-transform hover:-translate-y-0.5"
              style={{ background: COLORS.coral, color: COLORS.ink }}
            >
              Envoyer ma demande <ArrowUpRight size={16} />
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: COLORS.ink2, color: COLORS.mist }}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-14 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <span className="font-display text-lg" style={{ color: COLORS.paper }}>
              AS Luxury Packaging Box
            </span>
            <p className="text-sm mt-3 max-w-xs">
              Fabricant de coffrets et emballages haut de gamme, colorés et sur-mesure.
            </p>
          </div>
          <div>
            <h4 className="text-xs tracking-widest uppercase font-mono mb-4" style={{ color: COLORS.gold }}>
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs tracking-widest uppercase font-mono mb-4" style={{ color: COLORS.gold }}>
              Contact
            </h4>
            <ul className="space-y-2 text-sm">
              <li>contact@asluxurypackaging.com</li>
              <li>+237 6 00 00 00 00</li>
              <li>Douala, Cameroun</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs tracking-widest uppercase font-mono mb-4" style={{ color: COLORS.gold }}>
              Légal
            </h4>
            <ul className="space-y-2 text-sm">
              <li>Mentions légales</li>
              <li>Politique de confidentialité</li>
            </ul>
          </div>
        </div>
        <div
          className="max-w-7xl mx-auto px-6 md:px-10 py-6 border-t text-xs flex flex-col sm:flex-row justify-between gap-2"
          style={{ borderColor: "rgba(251,243,231,0.1)" }}
        >
          <span>© 2026 AS Luxury Packaging Box. Tous droits réservés.</span>
          <span className="font-mono">Site conçu en React · TypeScript · Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}