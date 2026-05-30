import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { ChevronDown, Star, Truck, Leaf, Shield } from 'lucide-react';

const CLOUDS = [
  { id: 1, y: '15%', width: 180, delay: 0, duration: 35, opacity: 0.8 },
  { id: 2, y: '8%', width: 120, delay: 8, duration: 28, opacity: 0.6 },
  { id: 3, y: '22%', width: 200, delay: 15, duration: 42, opacity: 0.7 },
];

const FLOATING_BADGES = [
  { icon: Star, label: '4.9 Rating', sub: '12k+ Reviews', color: 'from-amber-400 to-orange-400', x: '-left-4', y: 'top-1/4', delay: 0.6 },
  { icon: Truck, label: 'Daily Delivery', sub: 'Before 7 AM', color: 'from-forest-500 to-forest-600', x: '-right-4', y: 'top-1/3', delay: 0.8 },
  { icon: Shield, label: '100% Organic', sub: 'Certified Farm', color: 'from-earth-400 to-earth-500', x: 'left-8', y: 'bottom-1/4', delay: 1.0 },
];

const HERO_WORDS = ['Pure.', 'Fresh.', 'Organic.'];

function FarmLandscape() {
  return (
    <svg viewBox="0 0 1440 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      {/* Sky gradient */}
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="100%" stopColor="#f0fdf4" />
        </linearGradient>
        <linearGradient id="grassGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
        <linearGradient id="hillGrad1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
        <linearGradient id="hillGrad2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#bbf7d0" />
          <stop offset="100%" stopColor="#4ade80" />
        </linearGradient>
        <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Sky */}
      <rect width="1440" height="500" fill="url(#skyGrad)" />

      {/* Sun glow */}
      <circle cx="720" cy="80" r="80" fill="url(#sunGrad)" opacity="0.5" />
      <circle cx="720" cy="80" r="35" fill="#fde68a" opacity="0.9" filter="url(#glow)" />

      {/* Far hills */}
      <path d="M0 300 Q180 180 360 250 Q540 180 720 220 Q900 150 1080 230 Q1260 180 1440 250 L1440 500 L0 500Z" fill="url(#hillGrad2)" opacity="0.5" />

      {/* Mid hills */}
      <path d="M0 350 Q200 250 400 310 Q600 230 800 290 Q1000 220 1200 280 Q1360 250 1440 300 L1440 500 L0 500Z" fill="url(#hillGrad1)" opacity="0.7" />

      {/* Ground */}
      <path d="M0 400 Q360 370 720 390 Q1080 370 1440 400 L1440 500 L0 500Z" fill="url(#grassGrad)" />

      {/* Path/road */}
      <path d="M680 500 Q700 420 720 380 Q740 420 760 500" fill="#dcfce7" opacity="0.6" />

      {/* Fence left */}
      {[0, 60, 120, 180, 240].map((x, i) => (
        <g key={i}>
          <rect x={x + 30} y="395" width="4" height="40" fill="#92400e" rx="2" opacity="0.7" />
          <rect x={x + 10} y="405" width="60" height="5" fill="#a16207" rx="2" opacity="0.7" />
          <rect x={x + 10} y="418" width="60" height="5" fill="#a16207" rx="2" opacity="0.7" />
        </g>
      ))}

      {/* Fence right */}
      {[1160, 1220, 1280, 1340, 1400].map((x, i) => (
        <g key={i}>
          <rect x={x + 10} y="395" width="4" height="40" fill="#92400e" rx="2" opacity="0.7" />
          <rect x={x - 10} y="405" width="60" height="5" fill="#a16207" rx="2" opacity="0.7" />
          <rect x={x - 10} y="418" width="60" height="5" fill="#a16207" rx="2" opacity="0.7" />
        </g>
      ))}

      {/* Barn */}
      <g transform="translate(900, 280)">
        <rect x="0" y="60" width="120" height="90" fill="#dc2626" rx="4" />
        <polygon points="0,60 60,10 120,60" fill="#b91c1c" />
        <rect x="40" y="100" width="40" height="50" fill="#7f1d1d" rx="4" />
        <rect x="10" y="80" width="25" height="25" fill="#fef08a" rx="2" opacity="0.8" />
        <rect x="85" y="80" width="25" height="25" fill="#fef08a" rx="2" opacity="0.8" />
        <rect x="55" y="15" width="10" height="20" fill="#7f1d1d" />
      </g>

      {/* Farmhouse */}
      <g transform="translate(350, 300)">
        <rect x="0" y="50" width="100" height="80" fill="#fef3c7" rx="4" />
        <polygon points="-10,50 50,5 110,50" fill="#d97706" />
        <rect x="35" y="85" width="30" height="45" fill="#92400e" rx="3" />
        <rect x="10" y="65" width="22" height="22" fill="#bae6fd" rx="2" />
        <rect x="68" y="65" width="22" height="22" fill="#bae6fd" rx="2" />
        <rect x="42" y="40" width="6" height="20" fill="#b45309" />
      </g>

      {/* Large tree left */}
      <g transform="translate(150, 300)">
        <rect x="22" y="80" width="16" height="60" fill="#92400e" rx="4" />
        <circle cx="30" cy="55" r="50" fill="#15803d" />
        <circle cx="10" cy="70" r="35" fill="#16a34a" />
        <circle cx="50" cy="68" r="38" fill="#15803d" />
        <circle cx="30" cy="30" r="30" fill="#166534" />
      </g>

      {/* Large tree right */}
      <g transform="translate(1220, 295)">
        <rect x="22" y="80" width="16" height="65" fill="#92400e" rx="4" />
        <circle cx="30" cy="50" r="55" fill="#15803d" />
        <circle cx="5" cy="70" r="38" fill="#16a34a" />
        <circle cx="55" cy="65" r="40" fill="#14532d" />
        <circle cx="30" cy="20" r="32" fill="#166534" />
      </g>

      {/* Small trees */}
      {[520, 600, 820, 950].map((x, i) => (
        <g key={i} transform={`translate(${x}, 335)`}>
          <rect x="8" y="40" width="8" height="35" fill="#92400e" rx="2" />
          <circle cx="12" cy="28" r="22" fill="#16a34a" />
          <circle cx="0" cy="38" r="15" fill="#15803d" />
          <circle cx="24" cy="36" r="16" fill="#15803d" />
        </g>
      ))}

      {/* Cows */}
      <g transform="translate(460, 375)" opacity="0.9">
        <ellipse cx="30" cy="20" rx="30" ry="18" fill="white" />
        <circle cx="50" cy="12" r="12" fill="white" />
        <rect x="10" y="35" width="8" height="18" fill="white" rx="2" />
        <rect x="22" y="35" width="8" height="18" fill="white" rx="2" />
        <rect x="35" y="35" width="8" height="18" fill="white" rx="2" />
        <rect x="47" y="35" width="8" height="18" fill="white" rx="2" />
        <circle cx="55" cy="8" r="5" fill="white" />
        <ellipse cx="30" cy="18" rx="15" ry="8" fill="#d1d5db" opacity="0.5" />
        <path d="M0 20 Q-8 25 -5 30" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none" />
        <ellipse cx="60" cy="25" rx="5" ry="7" fill="#fda4af" />
      </g>

      {/* Second cow */}
      <g transform="translate(1050, 375)" opacity="0.9">
        <ellipse cx="30" cy="20" rx="28" ry="16" fill="white" />
        <circle cx="48" cy="13" r="11" fill="white" />
        <rect x="12" y="33" width="7" height="16" fill="white" rx="2" />
        <rect x="22" y="33" width="7" height="16" fill="white" rx="2" />
        <rect x="34" y="33" width="7" height="16" fill="white" rx="2" />
        <rect x="44" y="33" width="7" height="16" fill="white" rx="2" />
        <ellipse cx="28" cy="18" rx="12" ry="6" fill="#d1d5db" opacity="0.4" />
        <ellipse cx="44" cy="20" rx="8" ry="4" fill="#374151" opacity="0.3" />
        <ellipse cx="55" cy="23" rx="5" ry="6" fill="#fda4af" />
      </g>

      {/* Flowers/grass details */}
      {[100, 200, 400, 550, 700, 850, 1000, 1150, 1300].map((x, i) => (
        <g key={i} transform={`translate(${x}, 400)`}>
          <circle cx="5" cy="-5" r="4" fill={i % 3 === 0 ? "#fbbf24" : i % 3 === 1 ? "#fb7185" : "#a78bfa"} />
          <rect x="3.5" y="-2" width="3" height="8" fill="#16a34a" rx="1" />
        </g>
      ))}

      {/* Milk bottle icon floating */}
      <g transform="translate(680, 200)" opacity="0.6">
        <rect x="8" y="20" width="24" height="35" rx="8" fill="white" stroke="#d1d5db" strokeWidth="1.5" />
        <rect x="12" y="10" width="16" height="14" rx="4" fill="white" stroke="#d1d5db" strokeWidth="1.5" />
        <rect x="14" y="4" width="12" height="8" rx="2" fill="#86efac" />
        <rect x="8" y="30" width="24" height="8" fill="#dbeafe" opacity="0.5" />
      </g>
    </svg>
  );
}

function Cloud({ y, width, delay, duration, opacity }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ top: y, opacity }}
      initial={{ x: '-20vw' }}
      animate={{ x: '120vw' }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <svg width={width} viewBox="0 0 180 80" fill="none">
        <ellipse cx="90" cy="50" rx="85" ry="30" fill="white" />
        <ellipse cx="60" cy="40" rx="50" ry="35" fill="white" />
        <ellipse cx="120" cy="42" rx="45" ry="30" fill="white" />
        <ellipse cx="90" cy="35" rx="40" ry="32" fill="white" />
      </svg>
    </motion.div>
  );
}

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, -120]);
  const y2 = useTransform(scrollY, [0, 600], [0, -60]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.95]);

  const [wordIndex, setWordIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setWordIndex(i => (i + 1) % HERO_WORDS.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden hero-gradient flex flex-col" id="hero">
      {/* Animated clouds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {CLOUDS.map(c => <Cloud key={c.id} {...c} />)}
      </div>

      {/* Subtle animated gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-forest-200/30 rounded-full blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-80 h-80 bg-cream-200/40 rounded-full blur-3xl pointer-events-none"
        animate={{ scale: [1.1, 1, 1.1], x: [0, -20, 0], y: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Main hero content */}
      <motion.div
        style={{ y: y1, opacity, scale }}
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pt-28 pb-8 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex items-center gap-2 glass-card border border-forest-200/60 rounded-full px-4 py-2 mb-8 shadow-lg"
        >
          <span className="w-2 h-2 bg-forest-500 rounded-full animate-pulse" />
          <span className="text-sm font-semibold text-forest-700 tracking-wide">🌿 Now Delivering in 50+ Areas</span>
        </motion.div>

        {/* Headline */}
        <div className="mb-6 overflow-visible">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display font-black text-5xl md:text-7xl lg:text-8xl text-forest-900 leading-tight"
          >
            Farm to
            <br />
            <span className="relative inline-block">
              <span className="text-gradient-green">Doorstep</span>
              <motion.svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 400 20"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.2, duration: 1, ease: 'easeInOut' }}
              >
                <motion.path
                  d="M10 15 Q100 5 200 12 Q300 19 390 8"
                  stroke="#4ade80"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 1.2, duration: 1.2 }}
                />
              </motion.svg>
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-4 flex items-center justify-center gap-3"
          >
            <span className="font-display text-3xl md:text-4xl text-forest-700 font-semibold italic">Daily</span>
            <div className="overflow-hidden h-12 md:h-14">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -60, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="block font-display text-3xl md:text-4xl font-black text-gradient-earth"
                >
                  {HERO_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="text-base md:text-lg text-forest-700/80 max-w-xl leading-relaxed mb-10"
        >
          100% organic dairy delivered fresh from our farm every morning. Milk, curd, paneer, ghee & butter — curated from happy, grass-fed cows.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <motion.a
            href="#subscribe"
            className="group relative overflow-hidden bg-gradient-to-r from-forest-700 to-forest-500 text-white px-8 py-4 rounded-2xl text-base font-bold shadow-2xl shadow-forest-600/40"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-forest-500 to-forest-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="relative z-10 flex items-center gap-2">
              Start Daily Delivery
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
            </span>
          </motion.a>

          <motion.a
            href="#products"
            className="glass-card border border-forest-200 text-forest-800 px-8 py-4 rounded-2xl text-base font-semibold hover:bg-white/90 transition-all duration-200 flex items-center gap-2"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <Leaf className="w-4 h-4 text-forest-600" />
            Explore Products
          </motion.a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex items-center gap-8 md:gap-12 flex-wrap justify-center"
        >
          {[
            { number: '15+', label: 'Years of Farming' },
            { number: '12K+', label: 'Happy Families' },
            { number: '50+', label: 'Delivery Areas' },
            { number: '100%', label: 'Organic Certified' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="text-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="font-display text-2xl md:text-3xl font-black text-gradient-green">{stat.number}</div>
              <div className="text-xs text-forest-600 font-medium mt-0.5">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Animated Farm Landscape */}
      <motion.div
        style={{ y: y2 }}
        className="relative z-10 w-full mt-auto"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
      >
        {/* Floating product card on landscape */}
        <motion.div
          className="absolute top-4 right-8 md:right-16 lg:right-32 glass-card rounded-2xl p-4 shadow-2xl hidden sm:block z-20"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-amber-200 rounded-xl flex items-center justify-center text-2xl">🥛</div>
            <div>
              <div className="font-semibold text-forest-900 text-sm">Fresh Milk</div>
              <div className="text-forest-600 text-xs">Delivered 6 AM daily</div>
              <div className="flex items-center gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="absolute top-8 left-8 md:left-16 lg:left-32 glass-card rounded-2xl p-3 shadow-2xl hidden sm:block z-20"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition2={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">🌿</span>
            <div>
              <div className="text-xs font-semibold text-forest-900">100% Organic</div>
              <div className="text-xs text-forest-600">FSSAI Certified</div>
            </div>
          </div>
        </motion.div>

        <FarmLandscape />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{ opacity }}
      >
        <span className="text-xs text-forest-600/70 font-medium tracking-widest uppercase">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-8 h-8 rounded-full border-2 border-forest-400/50 flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4 text-forest-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
