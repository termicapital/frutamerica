import flameRaisins from '../../assets/9d65a26c8222abb869c78eaf413f2030756afe99.png'
import goldenRaisinsImg from '../../assets/3f27511fb44a38ab2039d09a04ff25caa1566240.png'
import thompsonRaisinsImg from '../../assets/61bd7668c8b14c2e7b9d3fcf426e613eb9cb630e.png'
import blackSeedlessRaisins from '../../assets/8c4c267d419195df0ac81a7f7c34b77d78856a1c.png'
import redCrimsonRaisins from '../../assets/242ec1c3c2fcfdc5ef051554a847dad187d63cf1.png'
import bakersChoiceImg from '../../assets/65d4162a170f311d5048000b96718eaa6841f9f4.png'
import sweetSaphireImg from '../../assets/bd70a1c0ef60cdc652da830f27d404661610f164.png'
import * as React from 'react';
import {
  List,
  X,
  EnvelopeSimple,
  Phone,
  ArrowRight,
  Package,
  Globe,
  ShieldCheck,
  DownloadSimple,
  ChatCircleDots,
  CaretDown,
} from '@phosphor-icons/react';
import { motion, useInView, AnimatePresence } from 'motion/react';
import logo from "../../assets/15f1573e67372de89700a493599c3648a3c52b57.png";
import heroImage from "../../assets/7272674838844a83f3306375cb83aa87ae2727f5.png";

/* ─────────────────────────────────────────────
   Premium easing — no default ease-in-out
   ───────────────────────────────────────────── */
const premiumEase = [0.32, 0.72, 0, 1] as const;

/* ─────────────────────────────────────────────
   Scroll-reveal wrapper — staggered fade+lift
   ───────────────────────────────────────────── */
function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ type: 'spring', stiffness: 100, damping: 20, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   HEADER — floating glass pill, detached from top
   ───────────────────────────────────────────── */
export const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 flex justify-center px-3 sm:px-4 pt-3 sm:pt-4">
      <div
        className={`transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] w-full max-w-4xl ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.03]'
            : 'bg-white/60 backdrop-blur-md ring-1 ring-black/[0.02]'
        }`}
        style={{ borderRadius: '2rem' }}
      >
        <div className="px-6 py-3 flex items-center justify-between">
          <a href="#top" className="shrink-0">
            <img
              src={logo}
              alt="Frutamerica"
              className="h-8 md:h-9 w-auto"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8 font-['DM_Sans'] text-[13px] font-medium tracking-wide text-stone-500">
            <a href="#top" className="hover:text-stone-900 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">Home</a>
            <a href="#products" className="hover:text-stone-900 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">Products</a>
            <a href="#quality" className="hover:text-stone-900 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">Quality</a>
            <a href="#allergens" className="hover:text-stone-900 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">Compliance</a>
            <a
              href="mailto:girarrazaval@calbu.com"
              className="group ml-1 pl-5 pr-3 py-2 bg-stone-900 text-white text-[13px] font-semibold tracking-wide hover:bg-stone-800 active:scale-[0.97] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center gap-3"
              style={{ borderRadius: '1.5rem' }}
            >
              Get Specs
              <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:scale-105 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">
                <ArrowRight className="w-3.5 h-3.5" weight="bold" />
              </span>
            </a>
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-stone-700 active:scale-[0.95] transition-transform duration-200"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" weight="bold" /> : <List className="w-5 h-5" weight="bold" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 28 }}
              className="md:hidden border-t border-stone-100/50 overflow-hidden"
            >
              <div className="px-6 py-6 flex flex-col gap-1 font-['DM_Sans']">
                {[
                  { label: 'Home', href: '#top' },
                  { label: 'Products', href: '#products' },
                  { label: 'Quality', href: '#quality' },
                  { label: 'Compliance', href: '#allergens' },
                ].map((item, idx) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 24, delay: idx * 0.05 }}
                    className="py-4 text-stone-600 text-sm font-medium border-b border-stone-50 hover:text-stone-900 transition-colors"
                  >
                    {item.label}
                  </motion.a>
                ))}
                <motion.a
                  href="mailto:girarrazaval@calbu.com"
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.2 }}
                  className="mt-4 py-3.5 bg-stone-900 text-white text-center text-sm font-semibold tracking-wide active:scale-[0.98]"
                  style={{ borderRadius: '1rem' }}
                >
                  Get Specs
                </motion.a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

/* ─────────────────────────────────────────────
   HERO — asymmetric editorial split
   ───────────────────────────────────────────── */
export const Hero = () => {
  const whatsappLink = "https://wa.me/56933298898?text=Hi%2C%20I%27m%20interested%20in%20Frutamerica%20raisins.%20Please%20share%20specs%20and%20pricing%20details.";

  return (
    <section id="top" className="relative min-h-[100dvh] flex items-center bg-[#faf9f7] overflow-hidden">
      {/* Subtle grain overlay */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-50" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />

      <div className="mx-auto max-w-6xl px-6 w-full py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center">
          {/* Left — text block, 7 cols */}
          <div className="md:col-span-7 space-y-8">
            <Reveal>
              <span className="inline-block font-['DM_Sans'] text-[11px] font-semibold tracking-[0.2em] uppercase text-amber-700 mb-2">
                Frutamerica — powered by Calbu
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="font-['Outfit'] text-[clamp(2.25rem,5vw,4rem)] font-700 leading-[1.08] tracking-tight text-stone-900" style={{ textWrap: 'balance' }}>
                Chilean Raisins
                <br />
                <span className="text-stone-400">for Global Markets</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="font-['DM_Sans'] text-base md:text-lg text-stone-500 leading-relaxed max-w-lg" style={{ textWrap: 'pretty' }}>
                Consistent quality at scale. 20+ years exporting worldwide with clear specifications, documentation, and container-ready volumes.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="mailto:girarrazaval@calbu.com"
                  className="group pl-7 pr-4 py-4 bg-stone-900 text-white font-['DM_Sans'] font-semibold text-sm tracking-wide flex items-center justify-center gap-3 hover:bg-stone-800 active:scale-[0.97] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                >
                  <EnvelopeSimple className="w-4 h-4 opacity-60" weight="bold" />
                  Email us for specs
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center ml-1 group-hover:translate-x-1 group-hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]">
                    <ArrowRight className="w-4 h-4 opacity-70" weight="bold" />
                  </span>
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-4 border border-stone-200 text-stone-700 font-['DM_Sans'] font-semibold text-sm tracking-wide flex items-center justify-center gap-3 hover:border-stone-400 hover:text-stone-900 active:scale-[0.97] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                >
                  <ChatCircleDots className="w-4 h-4 opacity-50" weight="bold" />
                  WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex items-center gap-6 pt-4 font-['DM_Sans'] text-xs text-stone-400 tracking-wide">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  BRCGS Grade AA
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                  Product of Chile
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right — hero image with double-bezel, 5 cols */}
          <div className="md:col-span-5 relative">
            <Reveal delay={0.1}>
              <div className="relative bg-stone-100/50 ring-1 ring-black/[0.04] p-1.5" style={{ borderRadius: '1.25rem' }}>
                <div className="overflow-hidden" style={{ borderRadius: 'calc(1.25rem - 0.375rem)' }}>
                  <img
                    src={heroImage}
                    alt="Frutamerica processing facility"
                    className="w-full aspect-[4/3] md:aspect-[3/4] object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
      >
        <CaretDown className="w-5 h-5 text-stone-300" weight="bold" />
      </motion.div>
    </section>
  );
};

/* ─────────────────────────────────────────────
   TECHNICAL SHEET — clean data table
   ───────────────────────────────────────────── */
export const TechnicalSheet = ({ product }: { product: 'Dark' | 'Golden' }) => {
  const rows = [
    { factor: 'Minimum well-matured', a: '>= 80%', b: '>= 70%', c: '>= 55%', sub: '< 55%' },
    { factor: 'Max moisture', a: '18%', b: 'Same', c: 'Same', sub: '—' },
    { factor: 'Color', a: product === 'Dark' ? 'Good' : 'Uniform golden', b: product === 'Dark' ? 'Fairly good' : 'Fairly good golden', c: product === 'Dark' ? 'Fairly good' : 'Reasonably good', sub: 'Below req.' },
    { factor: 'Flavor', a: 'Good', b: 'Fairly good', c: 'Reasonably good', sub: 'Off-flavor' },
    { factor: 'Stem pieces (96 oz)', a: '<= 1', b: '<= 2', c: '<= 3', sub: '> 3' },
    { factor: 'Capstems (96 oz)', a: '<= 7', b: '<= 14', c: '<= 21', sub: '> 21' },
    { factor: 'Damaged raisins', a: '<= 3%', b: '<= 5%', c: '<= 7%', sub: '> 7%' },
    { factor: 'Underdeveloped', a: '<= 2%', b: '<= 4%', c: '<= 6%', sub: '> 6%' },
    { factor: 'Foreign material', a: '<= 0.1%', b: '<= 0.2%', c: '<= 0.3%', sub: '> 0.3%' },
  ];

  return (
    <div className="mt-6 border border-stone-200 p-3 sm:p-5">
      <h4 className="font-['DM_Sans'] text-[11px] font-semibold tracking-[0.15em] uppercase text-stone-400 mb-4">
        {product === 'Dark' ? 'Dark Seedless Raisins — Grading' : 'Golden Seedless Raisins — Grading'}
      </h4>
      <div className="overflow-x-auto">
        <table className="w-full text-[11px] font-['DM_Sans'] text-left border-collapse">
          <thead>
            <tr className="border-b border-stone-300">
              <th className="py-2.5 pr-3 font-semibold text-stone-900">Factor</th>
              <th className="py-2.5 px-2 font-semibold text-stone-900 text-right">Grade A</th>
              <th className="py-2.5 px-2 font-semibold text-stone-900 text-right">Grade B</th>
              <th className="py-2.5 px-2 font-semibold text-stone-900 text-right">Grade C</th>
              {product === 'Dark' && <th className="py-2.5 pl-2 font-semibold text-stone-900 text-right">Sub.</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b border-stone-100 last:border-0">
                <td className="py-2.5 pr-3 text-stone-600 font-medium">{row.factor}</td>
                <td className="py-2.5 px-2 text-stone-800 text-right font-['DM_Sans'] tabular-nums">{row.a}</td>
                <td className="py-2.5 px-2 text-stone-800 text-right font-['DM_Sans'] tabular-nums">{row.b}</td>
                <td className="py-2.5 px-2 text-stone-800 text-right font-['DM_Sans'] tabular-nums">{row.c}</td>
                {product === 'Dark' && <td className="py-2.5 pl-2 text-stone-400 text-right font-['DM_Sans'] tabular-nums">{row.sub}</td>}
              </tr>
            ))}
            {product === 'Golden' && (
              <tr className="bg-amber-50/50">
                <td className="py-2.5 pr-3 font-semibold text-amber-800">Allergens</td>
                <td colSpan={3} className="py-2.5 px-2 text-amber-800 text-right font-semibold text-[10px]">
                  Contains Sulphites (&lt;2000 mg/kg)
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[10px] text-stone-400 leading-relaxed font-['DM_Sans']">
        Compliant with NCh 2074:2000. Verify against destination market standards (EU Reg. 852/2004, UK Food Standards).
      </p>
    </div>
  );
};

/* ─────────────────────────────────────────────
   PRODUCT CARD — editorial, double-bezel, hover elevation
   ───────────────────────────────────────────── */
export const ProductCard = ({
  title,
  description,
  image,
  type,
}: {
  title: string;
  description: string;
  image: string;
  type: 'Dark' | 'Golden';
}) => {
  const varieties = type === 'Dark'
    ? [
        { name: 'Flame', img: flameRaisins },
        { name: 'Thompson', img: thompsonRaisinsImg },
        { name: 'Black Seedless', img: blackSeedlessRaisins },
        { name: 'Sweet Saphire', img: sweetSaphireImg },
        { name: 'Red Crimson', img: redCrimsonRaisins },
        { name: "Baker's Choice", img: bakersChoiceImg },
      ]
    : [{ name: 'Golden Raisins', img: goldenRaisinsImg }];

  return (
    <div className="bg-stone-50/50 ring-1 ring-black/[0.04] p-0 sm:p-1.5 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:ring-black/[0.06]" style={{ borderRadius: '1.25rem' }}>
      <div className="bg-white flex flex-col group" style={{ borderRadius: 'calc(1.25rem - 0.375rem)' }}>
        {/* Image */}
        <div className="relative h-56 sm:h-72 overflow-hidden" style={{ borderRadius: 'calc(1.25rem - 0.375rem) calc(1.25rem - 0.375rem) 0 0' }}>
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
          />
          <div className="absolute top-4 left-4">
            <span className="font-['DM_Sans'] text-[10px] font-semibold tracking-[0.15em] uppercase bg-white/90 backdrop-blur-sm px-3 py-1.5 text-stone-700">
              {type} Raisins
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-8 flex flex-col flex-1">
          <h3 className="font-['Outfit'] text-xl sm:text-2xl font-600 text-stone-900 mb-2" style={{ textWrap: 'balance' }}>{title}</h3>
          <p className="font-['DM_Sans'] text-sm text-stone-500 leading-relaxed mb-6">{description}</p>

          {/* Meta */}
          <div className="flex gap-6 mb-6 font-['DM_Sans'] text-xs text-stone-400">
            <span className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5" weight="bold" /> Chile
            </span>
            <span className="flex items-center gap-2">
              <Package className="w-3.5 h-3.5" weight="bold" /> 10 kg cartons
            </span>
          </div>

          {/* Varieties with staggered reveal */}
          <div className="border-t border-stone-100 pt-6 mb-6">
            <h4 className="font-['DM_Sans'] text-[10px] font-semibold tracking-[0.15em] uppercase text-stone-400 mb-4">
              Varieties
            </h4>
            <div className={`grid gap-2 ${type === 'Dark' ? 'grid-cols-3' : 'grid-cols-2'}`}>
              {varieties.map((v, idx) => (
                <Reveal key={v.name} delay={idx * 0.05}>
                  <div className="group/v relative overflow-hidden aspect-square border border-stone-100">
                    <img
                      src={v.img}
                      alt={v.name}
                      className="w-full h-full object-cover group-hover/v:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-900/80 to-transparent p-2">
                      <span className="font-['DM_Sans'] text-[10px] text-white font-medium block truncate">{v.name}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Spacer pushes tech sheet + actions to bottom so both cards align */}
          <div className="flex-1" />

          <TechnicalSheet product={type} />

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3">
            <a
              href={type === 'Dark' ? '/flame-seedless-raisins-spec.pdf' : '/golden-raisins-spec.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full py-3.5 border border-stone-200 text-stone-600 font-['DM_Sans'] font-semibold text-sm flex items-center justify-center gap-2 hover:border-stone-400 hover:text-stone-900 active:scale-[0.98] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              <DownloadSimple className="w-4 h-4 opacity-50 group-hover:translate-y-0.5 transition-transform duration-300" weight="bold" /> Download Product Specification
            </a>
            <a
              href="/brc-certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full py-3.5 border border-stone-200 text-stone-600 font-['DM_Sans'] font-semibold text-sm flex items-center justify-center gap-2 hover:border-stone-400 hover:text-stone-900 active:scale-[0.98] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              <DownloadSimple className="w-4 h-4 opacity-50 group-hover:translate-y-0.5 transition-transform duration-300" weight="bold" /> Download BRC Certificate
            </a>
            <a
              href="mailto:girarrazaval@calbu.com"
              className="text-center font-['DM_Sans'] text-[11px] font-semibold tracking-[0.12em] uppercase text-amber-700 mt-1 hover:text-amber-800 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]"
            >
              Request pricing and availability
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   QUALITY SECTION — double-bezel card
   ───────────────────────────────────────────── */
export const QualitySection = () => {
  return (
    <section id="quality" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Left label */}
          <div className="md:col-span-4">
            <Reveal>
              <span className="font-['DM_Sans'] text-[11px] font-semibold tracking-[0.2em] uppercase text-amber-700 block mb-4">
                Quality
              </span>
              <h2 className="font-['Outfit'] text-3xl md:text-4xl font-700 leading-tight text-stone-900" style={{ textWrap: 'balance' }}>
                Built for
                <br />
                global markets
              </h2>
            </Reveal>
          </div>

          {/* Right content */}
          <div className="md:col-span-8">
            <Reveal delay={0.1}>
              <p className="font-['DM_Sans'] text-base text-stone-500 leading-relaxed mb-12 max-w-xl" style={{ textWrap: 'pretty' }}>
                Quality built into every step — selection, processing, and final packing. Consistent specifications, strong food safety controls, and export-ready documentation.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              {/* Double-bezel card */}
              <div className="bg-stone-50/50 ring-1 ring-black/[0.04] p-0 sm:p-1.5" style={{ borderRadius: '1.25rem' }}>
                <div className="bg-white border border-stone-100 p-5 sm:p-8 md:p-10" style={{ borderRadius: 'calc(1.25rem - 0.375rem)' }}>
                  <div className="flex flex-col md:flex-row items-start gap-8">
                    <div className="w-20 h-20 bg-stone-50 flex items-center justify-center shrink-0" style={{ borderRadius: '1rem' }}>
                      <ShieldCheck className="w-10 h-10 text-stone-400" weight="duotone" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-['Outfit'] text-xl font-600 text-stone-900 mb-4">
                        BRCGS Food Safety — Grade AA
                      </h3>
                      <div className="space-y-3 font-['DM_Sans'] text-sm text-stone-500 mb-8">
                        <p>
                          <span className="text-stone-700 font-medium">Scope:</span> stem removing, sizing, washing, sorting, and packing of natural (dark) and golden raisins in lined boxes.
                        </p>
                        <p>
                          <span className="text-stone-700 font-medium">Certification:</span> Issue 9, Announced audit. Expires 16 July 2026.
                        </p>
                      </div>
                      <a
                        href="/brc-certificate.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-3 pl-6 pr-4 py-3 bg-stone-900 text-white font-['DM_Sans'] font-semibold text-sm tracking-wide hover:bg-stone-800 active:scale-[0.97] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                        style={{ borderRadius: '1.5rem' }}
                      >
                        <DownloadSimple className="w-4 h-4 opacity-60" weight="bold" />
                        Download Certificate
                        <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:scale-105 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">
                          <ArrowRight className="w-3.5 h-3.5" weight="bold" />
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Product Specifications */}
            <Reveal delay={0.2}>
              <div className="mt-6 bg-stone-50/50 ring-1 ring-black/[0.04] p-0 sm:p-1.5" style={{ borderRadius: '1.25rem' }}>
                <div className="bg-white border border-stone-100 p-5 sm:p-8 md:p-10" style={{ borderRadius: 'calc(1.25rem - 0.375rem)' }}>
                  <div className="flex flex-col md:flex-row items-start gap-8">
                    <div className="w-20 h-20 bg-stone-50 flex items-center justify-center shrink-0" style={{ borderRadius: '1rem' }}>
                      <Package className="w-10 h-10 text-stone-400" weight="duotone" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-['Outfit'] text-xl font-600 text-stone-900 mb-2">
                        Product Specifications
                      </h3>
                      <p className="font-['DM_Sans'] text-sm text-stone-500 mb-6">
                        Detailed technical specifications for our raisin products — organoleptic, physical, chemical, and microbiological parameters.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <a
                          href="/flame-seedless-raisins-spec.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-3 pl-6 pr-4 py-3 border border-stone-200 text-stone-700 font-['DM_Sans'] font-semibold text-sm tracking-wide hover:border-stone-400 hover:text-stone-900 active:scale-[0.97] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                          style={{ borderRadius: '1.5rem' }}
                        >
                          <DownloadSimple className="w-4 h-4 opacity-60" weight="bold" />
                          Dark Raisins Spec
                          <span className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center group-hover:translate-x-0.5 group-hover:scale-105 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">
                            <ArrowRight className="w-3.5 h-3.5" weight="bold" />
                          </span>
                        </a>
                        <a
                          href="/golden-raisins-spec.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-3 pl-6 pr-4 py-3 border border-stone-200 text-stone-700 font-['DM_Sans'] font-semibold text-sm tracking-wide hover:border-stone-400 hover:text-stone-900 active:scale-[0.97] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
                          style={{ borderRadius: '1.5rem' }}
                        >
                          <DownloadSimple className="w-4 h-4 opacity-60" weight="bold" />
                          Golden Raisins Spec
                          <span className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center group-hover:translate-x-0.5 group-hover:scale-105 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]">
                            <ArrowRight className="w-3.5 h-3.5" weight="bold" />
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────
   LOGISTICS — dark band, staggered columns
   ───────────────────────────────────────────── */
export const LogisticsFacts = () => {
  return (
    <section id="logistics" className="py-20 md:py-24 bg-stone-900">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <Reveal delay={0}>
            <div>
              <span className="font-['DM_Sans'] text-[11px] font-semibold tracking-[0.2em] uppercase text-amber-500 block mb-4">
                Packaging and Logistics
              </span>
              <h2 className="font-['Outfit'] text-2xl md:text-3xl font-600 text-white leading-tight" style={{ textWrap: 'balance' }}>
                Container-ready volumes
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
              <span className="font-['DM_Sans'] text-[11px] font-semibold tracking-[0.15em] uppercase text-stone-500 block mb-3">Origin</span>
              <p className="font-['Outfit'] text-lg font-500 text-white">Chile</p>
              <p className="font-['DM_Sans'] text-sm text-stone-400 mt-1">Product of Chile</p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
              <span className="font-['DM_Sans'] text-[11px] font-semibold tracking-[0.15em] uppercase text-stone-500 block mb-3">Packaging</span>
              <p className="font-['Outfit'] text-lg font-500 text-white">10 kg net cartons</p>
              <p className="font-['DM_Sans'] text-sm text-stone-400 mt-1">Additional labeling on request</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────
   ALLERGENS & INGREDIENTS
   ───────────────────────────────────────────── */
export const AllergensAccordion = () => {
  const [activeTab, setActiveTab] = React.useState<'allergens' | 'ingredients'>('allergens');

  const allergens = [
    { name: "Cereals containing gluten (wheat, rye, barley, oats, spelt)", direct: false, factory: false },
    { name: "Crustacea and products", direct: false, factory: false },
    { name: "Mollusks and products", direct: false, factory: false },
    { name: "Egg and egg products", direct: false, factory: false },
    { name: "Fish and fish products", direct: false, factory: false },
    { name: "Milk and milk products", direct: false, factory: false },
    { name: "Peanuts and peanut products", direct: false, factory: false },
    { name: "Soybeans and products", direct: false, factory: false },
    { name: "Tree nuts and products", direct: false, factory: false },
    { name: "Lupine", direct: false, factory: false },
    { name: "Sulphites", direct: true, factory: true, note: "<2000 mg/kg" },
  ];

  return (
    <section id="allergens" className="py-28 md:py-36 bg-[#faf9f7]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Left label */}
          <div className="md:col-span-4">
            <Reveal>
              <span className="font-['DM_Sans'] text-[11px] font-semibold tracking-[0.2em] uppercase text-amber-700 block mb-4">
                Compliance
              </span>
              <h2 className="font-['Outfit'] text-3xl md:text-4xl font-700 leading-tight text-stone-900" style={{ textWrap: 'balance' }}>
                Allergens and
                <br />
                ingredients
              </h2>
            </Reveal>
          </div>

          {/* Right content — double-bezel */}
          <div className="md:col-span-8">
            <Reveal delay={0.1}>
              <div className="bg-stone-50/30 ring-1 ring-black/[0.04] p-0 sm:p-1.5" style={{ borderRadius: '1.25rem' }}>
                <div className="bg-white" style={{ borderRadius: 'calc(1.25rem - 0.375rem)', overflow: 'hidden' }}>
                  {/* Tabs */}
                  <div className="flex border-b border-stone-200">
                    {(['allergens', 'ingredients'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-4 font-['DM_Sans'] text-[11px] font-semibold tracking-[0.15em] uppercase transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] ${
                          activeTab === tab
                            ? 'text-stone-900 border-b-2 border-amber-600'
                            : 'text-stone-400 hover:text-stone-600'
                        }`}
                      >
                        {tab === 'allergens' ? 'Allergen Statement' : 'Ingredients List'}
                      </button>
                    ))}
                  </div>

                  <div className="p-5 sm:p-8 md:p-10">
                    <AnimatePresence mode="wait">
                      {activeTab === 'allergens' ? (
                        <motion.div
                          key="allergens"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                          className="overflow-x-auto"
                        >
                          <table className="w-full text-left font-['DM_Sans']">
                            <thead>
                              <tr className="border-b border-stone-200">
                                <th className="py-3 pr-4 text-[11px] font-semibold tracking-[0.1em] uppercase text-stone-400">Allergen</th>
                                <th className="py-3 px-4 text-[11px] font-semibold tracking-[0.1em] uppercase text-stone-400 text-center">Direct</th>
                                <th className="py-3 pl-4 text-[11px] font-semibold tracking-[0.1em] uppercase text-stone-400 text-center">In Factory</th>
                              </tr>
                            </thead>
                            <tbody>
                              {allergens.map((row, idx) => (
                                <motion.tr
                                  key={idx}
                                  initial={{ opacity: 0, x: -8 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ type: 'spring', stiffness: 200, damping: 24, delay: idx * 0.03 }}
                                  className={`border-b border-stone-50 last:border-0 ${row.direct ? 'bg-amber-50/40' : ''}`}
                                >
                                  <td className="py-3 sm:py-3.5 pr-2 sm:pr-4 text-xs sm:text-sm text-stone-600 leading-tight">{row.name}</td>
                                  <td className={`py-3 sm:py-3.5 px-2 sm:px-4 text-xs sm:text-sm font-semibold text-center ${row.direct ? 'text-amber-700' : 'text-emerald-600'}`}>
                                    {row.direct ? `YES${row.note ? ` (${row.note})` : ''}` : 'NO'}
                                  </td>
                                  <td className={`py-3 sm:py-3.5 pl-2 sm:pl-4 text-xs sm:text-sm font-semibold text-center ${row.factory ? 'text-amber-700' : 'text-emerald-600'}`}>
                                    {row.factory ? 'YES' : 'NO'}
                                  </td>
                                </motion.tr>
                              ))}
                            </tbody>
                          </table>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="ingredients"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                          className="space-y-8 font-['DM_Sans']"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <Reveal delay={0}>
                              <div>
                                <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-stone-400 block mb-2">Ingredient</span>
                                <p className="text-lg font-['Outfit'] font-600 text-stone-900">Seedless Raisins</p>
                                <p className="text-sm text-stone-500 mt-1 tabular-nums">Approx. 99.5% – 99.7%</p>
                              </div>
                            </Reveal>
                            <Reveal delay={0.05}>
                              <div>
                                <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-stone-400 block mb-2">Ingredient</span>
                                <p className="text-lg font-['Outfit'] font-600 text-stone-900">Sunflower Oil</p>
                                <p className="text-sm text-stone-500 mt-1 tabular-nums">Approx. 0.3% – 0.5%</p>
                              </div>
                            </Reveal>
                          </div>
                          <div className="pt-6 border-t border-stone-100">
                            <p className="text-sm text-stone-500"><span className="text-stone-700 font-medium">Origin:</span> Chile (Product of Chile)</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────
   FOOTER — clean, minimal, not a link farm
   ───────────────────────────────────────────── */
export const Footer = () => {
  return (
    <footer className="bg-stone-950 text-white py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          {/* Brand */}
          <div className="md:col-span-6 space-y-6">
            <img
              src={logo}
              alt="Frutamerica"
              className="h-14 w-auto"
            />
            <p className="font-['DM_Sans'] text-sm text-stone-400 leading-relaxed max-w-sm" style={{ textWrap: 'pretty' }}>
              Dedicated raisin export line by Calbu, serving global markets with premium Chilean produce for over 20 years.
            </p>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 md:col-start-10">
            <h4 className="font-['DM_Sans'] text-[11px] font-semibold tracking-[0.15em] uppercase text-stone-500 mb-6">Contact</h4>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:girarrazaval@calbu.com"
                className="font-['DM_Sans'] text-sm text-stone-400 hover:text-white transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center gap-2 py-2"
              >
                <EnvelopeSimple className="w-4 h-4 opacity-50" weight="bold" /> girarrazaval@calbu.com
              </a>
              <a
                href="https://wa.me/56933298898"
                className="font-['DM_Sans'] text-sm text-stone-400 hover:text-white transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] flex items-center gap-2 py-2"
              >
                <Phone className="w-4 h-4 opacity-50" weight="bold" /> +56 9 3329 8898
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex justify-center items-center font-['DM_Sans'] text-[11px] text-stone-600 tracking-wide">
          <p>2026 Calbu Frutamerica. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
