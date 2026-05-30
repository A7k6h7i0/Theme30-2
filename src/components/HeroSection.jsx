import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { StarSVG, TruckSVG, ShieldSVG, LeafSVG, MilkBottleIcon, GheeJarIcon, CurdBowlIcon } from './Icons';

const HERO_IMG = 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1920&q=85';
const MILK_IMG  = 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80';

const CYCLING = ['Purity', 'Freshness', 'Tradition'];

function CloudShape({ className, delay, duration }) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      initial={{ x: '-15vw', opacity: 0 }}
      animate={{ x: '115vw', opacity: [0, 0.55, 0.55, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    >
      <svg width="220" viewBox="0 0 220 90" fill="none">
        <ellipse cx="110" cy="58" rx="105" ry="32" fill="white" />
        <ellipse cx="75"  cy="44" rx="60"  ry="40" fill="white" />
        <ellipse cx="148" cy="46" rx="55"  ry="36" fill="white" />
        <ellipse cx="110" cy="38" rx="48"  ry="38" fill="white" />
      </svg>
    </motion.div>
  );
}

const FLOATING_CARDS = [
  {
    icon: StarSVG,
    title: '4.9 / 5 Stars',
    sub: '12K+ verified reviews',
    pos: 'top-[18%] right-[6%]',
    delay: 0.9,
    floatClass: 'animate-float',
  },
  {
    icon: TruckSVG,
    title: 'Delivered by 6 AM',
    sub: '365 days a year',
    pos: 'top-[42%] right-[3%]',
    delay: 1.1,
    floatClass: 'animate-float-d1',
  },
  {
    icon: ShieldSVG,
    title: 'FSSAI Certified',
    sub: 'Zero adulterants',
    pos: 'bottom-[30%] right-[7%]',
    delay: 1.3,
    floatClass: 'animate-float-d2',
  },
];

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const bgY    = useTransform(scrollY, [0, 700], ['0%', '18%']);
  const textY  = useTransform(scrollY, [0, 700], [0, -80]);
  const heroOp = useTransform(scrollY, [0, 500], [1, 0]);

  const [wordIdx, setWordIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setWordIdx(i => (i + 1) % CYCLING.length), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden grain bg-forest-950">
      {/* ── Background image (parallax) ──────────────────── */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        <img
          src={HERO_IMG}
          alt="Farm landscape"
          className="w-full h-full object-cover scale-110"
          loading="eager"
          decoding="async"
        />
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-900/70 to-forest-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />
        {/* Subtle grain */}
        <div className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'200\' height=\'200\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'200\' height=\'200\' filter=\'url(%23n)\'/%3E%3C/svg%3E")' }}
        />
      </motion.div>

      {/* ── Clouds ───────────────────────────────────────── */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        <CloudShape className="top-[10%]" delay={0}  duration={38} />
        <CloudShape className="top-[22%]" delay={14} duration={52} />
        <CloudShape className="top-[6%]"  delay={26} duration={32} />
      </div>

      {/* ── Main content ─────────────────────────────────── */}
      <motion.div
        style={{ y: textY, opacity: heroOp }}
        className="relative z-10 min-h-screen flex items-center px-6 md:px-12 lg:px-20 pt-24"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — Text column */}
          <div>
            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="inline-flex items-center gap-2.5 glass-dark border border-white/10 rounded-full px-4 py-2 mb-8"
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inline-flex w-full h-full rounded-full bg-forest-400 opacity-75 animate-ping" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-forest-400" />
              </span>
              <span className="text-xs font-semibold text-forest-300 tracking-wider uppercase">Now delivering to 50+ areas</span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-display font-black text-white leading-[1.05] mb-6"
              style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}
            >
              Farm-Direct
              <br />
              <span className="text-forest-300">Dairy</span>{' '}Built
              <br />
              on{' '}
              <span className="relative inline-block overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={wordIdx}
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="block text-gradient-gold"
                  >
                    {CYCLING[wordIdx]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.7 }}
              className="text-base md:text-lg text-white/55 max-w-lg leading-relaxed mb-10"
            >
              Straight from our 50-acre Gir cow farm. No hormones, no preservatives — just pure A2 dairy at your door every morning before you wake up.
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 mb-14"
            >
              <motion.a
                href="#subscribe"
                className="group relative overflow-hidden bg-forest-500 text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-2xl shadow-forest-500/30"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Daily Delivery
                  <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>→</motion.span>
                </span>
                <motion.div
                  className="absolute inset-0 bg-forest-400"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.35 }}
                />
              </motion.a>

              <motion.a
                href="#products"
                className="glass-dark border border-white/15 text-white/80 hover:text-white px-8 py-4 rounded-2xl font-semibold text-sm flex items-center gap-2 transition-colors"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <LeafSVG className="w-4 h-4" color="currentColor" />
                Explore Products
              </motion.a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0 }}
              className="grid grid-cols-4 gap-6"
            >
              {[
                { n: '15+', l: 'Years\nFarming' },
                { n: '12K+', l: 'Families\nServed' },
                { n: '50+', l: 'Delivery\nAreas' },
                { n: 'A2', l: 'Gir Cow\nMilk' },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 + i * 0.08 }}
                  className="text-center"
                >
                  <div className="font-display text-2xl md:text-3xl font-black text-white">{s.n}</div>
                  <div className="text-xs text-white/40 font-medium mt-1 whitespace-pre-line leading-tight">{s.l}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right — Hero image column */}
          <div className="relative hidden lg:block">
            {/* Main product image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative"
            >
              {/* Glow behind image */}
              <div className="absolute inset-0 -m-6 bg-forest-500/15 rounded-full blur-3xl" />

              {/* Product photography */}
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-forest-950/60 border border-white/10 aspect-[3/4]">
                <img
                  src={MILK_IMG}
                  alt="Fresh farm milk"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/40 via-transparent to-transparent" />

                {/* Floating product label */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="glass-dark border border-white/15 rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-forest-600/50 rounded-xl flex items-center justify-center">
                        <MilkBottleIcon className="w-7 h-7" />
                      </div>
                      <div className="flex-1">
                        <div className="text-white font-semibold text-sm">Full Cream A2 Milk</div>
                        <div className="flex items-center gap-1 mt-0.5">
                          {[...Array(5)].map((_,i) => <StarSVG key={i} className="w-3 h-3" />)}
                          <span className="text-white/50 text-xs ml-1">4.9</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-forest-300 font-display font-black text-lg">₹70</div>
                        <div className="text-white/40 text-xs">/litre</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating cards — positioned relative to the image column */}
              {FLOATING_CARDS.map((card, i) => (
                <motion.div
                  key={i}
                  className={`absolute ${card.pos} ${card.floatClass} z-20`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: card.delay, duration: 0.7 }}
                >
                  <div className="glass-dark border border-white/15 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl">
                    <div className="w-8 h-8 bg-forest-600/40 rounded-xl flex items-center justify-center">
                      <card.icon className="w-4 h-4" color="#86efac" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">{card.title}</div>
                      <div className="text-xs text-white/45">{card.sub}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ── Scroll indicator ─────────────────────────────── */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        style={{ opacity: heroOp }}
      >
        <span className="text-[10px] text-white/30 font-semibold tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
