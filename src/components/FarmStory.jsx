import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Leaf, Heart, Award, Sun, Droplets, Wind } from 'lucide-react';

const MILESTONES = [
  { year: '2009', title: 'Founded', desc: 'Started with 12 Gir cows and a dream to deliver purity.', icon: '🌱', color: 'forest' },
  { year: '2013', title: 'FSSAI Certified', desc: 'Received organic certification, validating our standards.', icon: '📋', color: 'earth' },
  { year: '2017', title: 'Bilona Ghee', desc: 'Launched traditional hand-churned A2 bilona ghee.', icon: '✨', color: 'amber' },
  { year: '2021', title: '10K Families', desc: 'Crossed 10,000 happy families across the region.', icon: '🏡', color: 'sky' },
  { year: '2024', title: 'Award Winning', desc: 'Ranked #1 organic dairy in regional food awards.', icon: '🏆', color: 'gold' },
];

const VALUES = [
  { icon: Sun, label: 'Sun-Raised', desc: 'Our cows graze freely under open skies, stress-free.', gradient: 'from-amber-100 to-yellow-50', accent: 'text-amber-600' },
  { icon: Droplets, label: 'Chemical-Free', desc: 'Zero hormones, zero antibiotics, zero compromise.', gradient: 'from-sky-100 to-blue-50', accent: 'text-sky-600' },
  { icon: Wind, label: 'Air-Cooled', desc: 'Natural ventilation and green pastures for happy cows.', gradient: 'from-forest-100 to-forest-50', accent: 'text-forest-600' },
  { icon: Heart, label: 'Hand-Crafted', desc: 'Every batch is made with care using age-old methods.', gradient: 'from-rose-100 to-pink-50', accent: 'text-rose-600' },
];

function FarmIllustration() {
  return (
    <svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
      <defs>
        <radialGradient id="farmSky" cx="50%" cy="0%" r="80%">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="100%" stopColor="#f0fdf4" />
        </radialGradient>
        <linearGradient id="farmGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
      </defs>

      <rect width="600" height="400" fill="url(#farmSky)" rx="24" />

      {/* Sun */}
      <circle cx="480" cy="70" r="45" fill="#fde68a" opacity="0.7" />
      <circle cx="480" cy="70" r="28" fill="#fbbf24" />
      {[0,45,90,135,180,225,270,315].map((angle, i) => (
        <line key={i}
          x1={480 + 36 * Math.cos(angle * Math.PI / 180)}
          y1={70 + 36 * Math.sin(angle * Math.PI / 180)}
          x2={480 + 52 * Math.cos(angle * Math.PI / 180)}
          y2={70 + 52 * Math.sin(angle * Math.PI / 180)}
          stroke="#fbbf24" strokeWidth="3" strokeLinecap="round"
        />
      ))}

      {/* Far hills */}
      <path d="M0 250 Q150 170 300 210 Q450 160 600 200 L600 400 L0 400Z" fill="#86efac" opacity="0.4" />
      <path d="M0 280 Q100 220 250 260 Q400 200 600 240 L600 400 L0 400Z" fill="#4ade80" opacity="0.6" />

      {/* Ground */}
      <path d="M0 320 Q300 300 600 320 L600 400 L0 400Z" fill="url(#farmGround)" />

      {/* Barn */}
      <g transform="translate(330, 200)">
        <rect x="0" y="70" width="130" height="100" fill="#dc2626" rx="6" />
        <polygon points="-8,70 65,10 138,70" fill="#b91c1c" />
        <rect x="45" y="120" width="40" height="50" fill="#7f1d1d" rx="5" />
        <rect x="8" y="88" width="30" height="28" fill="#fef08a" rx="3" opacity="0.85" />
        <rect x="92" y="88" width="30" height="28" fill="#fef08a" rx="3" opacity="0.85" />
        <rect x="62" y="16" width="8" height="22" fill="#7f1d1d" />
        <rect x="52" y="24" width="28" height="6" fill="#991b1b" />
      </g>

      {/* Milk pail */}
      <g transform="translate(240, 290)">
        <path d="M10 0 L0 40 Q10 48 25 48 Q40 48 50 40 L40 0Z" fill="#e5e7eb" />
        <path d="M10 0 Q25 8 40 0" stroke="#9ca3af" strokeWidth="2" fill="none" />
        <ellipse cx="25" cy="0" rx="15" ry="5" fill="#d1d5db" />
        <path d="M5 20 Q25 28 45 20" stroke="#9ca3af" strokeWidth="1.5" fill="none" />
      </g>

      {/* Cow detailed */}
      <g transform="translate(60, 285)">
        <ellipse cx="55" cy="35" rx="55" ry="30" fill="white" />
        <circle cx="95" cy="20" r="22" fill="white" />
        <rect x="18" y="62" width="15" height="32" fill="white" rx="5" />
        <rect x="40" y="62" width="15" height="32" fill="white" rx="5" />
        <rect x="65" y="62" width="15" height="32" fill="white" rx="5" />
        <rect x="87" y="62" width="15" height="32" fill="white" rx="5" />
        <ellipse cx="55" cy="30" rx="25" ry="12" fill="#d1d5db" opacity="0.4" />
        <ellipse cx="75" cy="32" rx="12" ry="8" fill="#374151" opacity="0.25" />
        <circle cx="104" cy="14" r="5" fill="#fda4af" opacity="0.8" />
        <path d="M0 38 Q-12 44 -8 52" stroke="white" strokeWidth="6" strokeLinecap="round" fill="none" />
        <ellipse cx="105" cy="52" rx="9" ry="12" fill="#fda4af" />
        <ellipse cx="102" cy="55" rx="4" ry="5" fill="#f9a8d4" />
        <circle cx="90" cy="17" r="3" fill="#374151" />
        <circle cx="100" cy="15" r="2" fill="#374151" />
        <path d="M90 8 Q95 3 101 8" stroke="#374151" strokeWidth="1.5" fill="none" />
      </g>

      {/* Trees */}
      <g transform="translate(25, 200)">
        <rect x="18" y="80" width="12" height="60" fill="#92400e" rx="4" />
        <circle cx="24" cy="55" r="45" fill="#15803d" />
        <circle cx="5" cy="72" r="30" fill="#16a34a" />
        <circle cx="44" cy="70" r="32" fill="#166534" />
      </g>
      <g transform="translate(510, 195)">
        <rect x="18" y="80" width="12" height="65" fill="#92400e" rx="4" />
        <circle cx="24" cy="50" r="48" fill="#14532d" />
        <circle cx="2" cy="70" r="32" fill="#15803d" />
        <circle cx="46" cy="68" r="35" fill="#15803d" />
        <circle cx="24" cy="20" r="25" fill="#166534" />
      </g>

      {/* Flowers */}
      {[80, 170, 285, 385, 490].map((x, i) => (
        <g key={i} transform={`translate(${x}, 325)`}>
          <circle cx="5" cy="-6" r="5" fill={['#fbbf24','#fb7185','#a78bfa','#fbbf24','#34d399'][i]} />
          <rect x="3" y="-3" width="4" height="10" fill="#22c55e" rx="1" />
        </g>
      ))}

      {/* Milk bottle */}
      <g transform="translate(200, 240)" opacity="0.8">
        <rect x="6" y="18" width="22" height="32" rx="7" fill="white" stroke="#e5e7eb" strokeWidth="1.5" />
        <rect x="9" y="8" width="14" height="13" rx="3" fill="white" stroke="#e5e7eb" strokeWidth="1.5" />
        <rect x="11" y="3" width="12" height="7" rx="2" fill="#86efac" />
        <rect x="6" y="28" width="22" height="8" fill="#dbeafe" opacity="0.5" />
        <text x="17" y="44" textAnchor="middle" fontSize="5" fill="#16a34a" fontWeight="bold">A2</text>
      </g>

      {/* Fence */}
      {[0,50,100,150,200,250,480,530,560].map((x, i) => (
        <g key={i}>
          <rect x={x + 10} y="310" width="4" height="35" fill="#92400e" rx="2" opacity="0.7" />
          {i < 5 && <rect x={x} y="320" width="56" height="5" fill="#a16207" rx="2" opacity="0.7" />}
          {i < 5 && <rect x={x} y="330" width="56" height="5" fill="#a16207" rx="2" opacity="0.7" />}
        </g>
      ))}
    </svg>
  );
}

function MilestoneItem({ item, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={`relative flex items-center gap-6 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div className={`flex-1 ${isEven ? 'text-right' : 'text-left'}`}>
        <div className="text-2xl mb-1">{item.icon}</div>
        <div className="font-display text-lg font-bold text-forest-900">{item.title}</div>
        <div className="text-sm text-forest-600/80">{item.desc}</div>
      </div>

      {/* Center dot */}
      <div className="relative z-10 w-16 h-16 flex-shrink-0 flex items-center justify-center">
        <motion.div
          className="w-12 h-12 bg-gradient-to-br from-forest-500 to-forest-700 rounded-full flex items-center justify-center shadow-xl shadow-forest-500/30"
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.1 + 0.3, type: 'spring', stiffness: 300 }}
        >
          <span className="text-white font-display font-bold text-xs">{item.year}</span>
        </motion.div>
      </div>

      <div className="flex-1" />
    </motion.div>
  );
}

export default function FarmStory() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const [titleRef, titleInView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="farm-story" ref={containerRef} className="py-24 md:py-32 relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-forest-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-cream-100 rounded-full blur-3xl opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 bg-earth-50 border border-earth-200 rounded-full px-4 py-2 mb-6">
            <Heart className="w-4 h-4 text-earth-500" />
            <span className="text-sm font-semibold text-earth-600">Our Farm Story</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-forest-900 mb-4">
            Where Every Drop<br />
            <span className="text-gradient-green">Tells a Story</span>
          </h2>
          <p className="text-lg text-forest-700/70 max-w-2xl mx-auto">
            15 years of passion, tradition, and love for pure dairy. Our farm in the Deccan foothills is home to 200+ free-grazing Gir cows.
          </p>
        </motion.div>

        {/* Two-column: illustration + text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Illustration */}
          <motion.div
            style={{ y: imageY }}
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-forest-900/15">
              <FarmIllustration />
              {/* Overlay badge */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="glass-card border border-white/70 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-forest-500 to-forest-700 rounded-xl flex items-center justify-center text-xl shadow-lg">🐄</div>
                  <div>
                    <div className="font-semibold text-forest-900 text-sm">200+ Gir Cows</div>
                    <div className="text-xs text-forest-600">Free-grazing on 50 acres of organic pasture</div>
                  </div>
                  <div className="ml-auto">
                    <div className="w-2.5 h-2.5 bg-forest-500 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Story text */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="font-display text-xl italic text-forest-800 border-l-4 border-forest-400 pl-5 leading-relaxed">
                "We didn't start a business. We started a mission to bring the purest dairy back to Indian families — just as nature intended."
              </p>
              <p className="text-forest-700/80 leading-relaxed">
                Founded in 2009 by the Sharma family, our farm spans 50 acres of rich Deccan soil. Every morning before sunrise, our cows are lovingly hand-milked, and the fresh produce is tested, packed, and dispatched to reach your doorstep by 6 AM.
              </p>
              <p className="text-forest-700/80 leading-relaxed">
                We use the ancient <strong className="text-forest-900">Bilona churning method</strong> for our ghee, the same technique described in Ayurvedic texts. Our cows are never given hormones or antibiotics — just pure air, fresh water, and green pastures.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                {[
                  { number: '200+', label: 'Gir Cows' },
                  { number: '50 acres', label: 'Organic Farm' },
                  { number: '4 AM', label: 'Milking Time' },
                  { number: 'Zero', label: 'Additives' },
                ].map((s, i) => (
                  <motion.div
                    key={i}
                    className="glass-card border border-forest-100 rounded-2xl p-4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    whileHover={{ y: -3 }}
                  >
                    <div className="font-display text-2xl font-black text-gradient-green">{s.number}</div>
                    <div className="text-sm text-forest-600 font-medium">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Our Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <h3 className="font-display text-3xl font-bold text-center text-forest-900 mb-10">
            Our <span className="text-gradient-green">Core Values</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((value, i) => (
              <motion.div
                key={i}
                className={`bg-gradient-to-br ${value.gradient} border border-white rounded-2xl p-6 shadow-lg`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
              >
                <div className={`w-12 h-12 rounded-xl bg-white shadow-md flex items-center justify-center mb-4 ${value.accent}`}>
                  <value.icon className="w-6 h-6" />
                </div>
                <h4 className="font-display text-lg font-bold text-forest-900 mb-2">{value.label}</h4>
                <p className="text-sm text-forest-700/70 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <h3 className="font-display text-3xl font-bold text-center text-forest-900 mb-12">
            Our <span className="text-gradient-earth">Journey</span>
          </h3>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-forest-300 via-forest-500 to-forest-300 transform -translate-x-1/2" />
            <div className="space-y-8">
              {MILESTONES.map((item, i) => (
                <MilestoneItem key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
