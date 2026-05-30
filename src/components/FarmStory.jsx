import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { SunSVG, DropletSVG, WindSVG, HeartSVG, AwardSVG, LeafSVG, CowIcon, ShieldSVG } from './Icons';

const FARM_IMG  = 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80';
const COWS_IMG  = 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800&q=80';
const GRASS_IMG = 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80';
const MILK_IMG  = 'https://images.unsplash.com/photo-1485637701894-09ad422f6de6?auto=format&fit=crop&w=800&q=80';

const MILESTONES = [
  { year: '2009', title: 'Founded', desc: 'Started with 12 Gir cows and a dream for purity.', Icon: LeafSVG },
  { year: '2013', title: 'FSSAI Certified', desc: 'Received full organic certification.', Icon: ShieldSVG },
  { year: '2017', title: 'Bilona Ghee', desc: 'Launched traditional hand-churned A2 bilona ghee.', Icon: AwardSVG },
  { year: '2021', title: '10K Families', desc: 'Crossed 10,000 happy families across the region.', Icon: HeartSVG },
  { year: '2024', title: 'Award Winning', desc: 'Ranked #1 organic dairy in regional food awards.', Icon: AwardSVG },
];

const VALUES = [
  { Icon: SunSVG,    label: 'Sun-Raised',    desc: 'Our cows graze freely under open skies, stress-free.',     bg: 'bg-amber-50',  border: 'border-amber-100', iconColor: '#f59e0b' },
  { Icon: DropletSVG,label: 'Chemical-Free', desc: 'Zero hormones, zero antibiotics, zero compromise.',        bg: 'bg-sky-50',    border: 'border-sky-100',   iconColor: '#0ea5e9' },
  { Icon: WindSVG,   label: 'Air-Cooled',    desc: 'Natural ventilation and green pastures for happy cows.',   bg: 'bg-forest-50', border: 'border-forest-100',iconColor: '#26663c' },
  { Icon: HeartSVG,  label: 'Hand-Crafted',  desc: 'Every batch is made with care using age-old methods.',     bg: 'bg-rose-50',   border: 'border-rose-100',  iconColor: '#ef4444' },
];

function ParallaxImage({ src, alt, className, strength = 0.08 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength * 100}%`, `${strength * 100}%`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img src={src} alt={alt} className="w-full h-full object-cover scale-110" style={{ y }} loading="lazy" />
    </div>
  );
}

function TimelineItem({ item, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.1 }}
      className={`relative flex items-center gap-6 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div className={`flex-1 ${isLeft ? 'text-right' : 'text-left'}`}>
        <div className={`inline-flex items-center gap-2 mb-1 ${isLeft ? 'flex-row-reverse' : ''}`}>
          <div className="w-7 h-7 bg-forest-100 rounded-xl flex items-center justify-center">
            <item.Icon className="w-4 h-4" color="#26663c" />
          </div>
        </div>
        <div className="font-display font-bold text-forest-900 text-base">{item.title}</div>
        <div className="text-sm text-forest-600/70 mt-0.5">{item.desc}</div>
      </div>

      {/* Center node */}
      <div className="relative z-10 flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.1 + 0.3, type: 'spring', stiffness: 280 }}
          className="w-14 h-14 bg-forest-900 border-4 border-ivory-50 rounded-2xl flex flex-col items-center justify-center shadow-xl"
        >
          <span className="text-[9px] font-bold text-forest-400 leading-none">{item.year}</span>
        </motion.div>
      </div>

      <div className="flex-1" />
    </motion.div>
  );
}

export default function FarmStory() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="farm-story" ref={containerRef} className="relative overflow-hidden bg-white">
      {/* ── Full-bleed farm hero image ──────────────────────── */}
      <div className="relative h-[65vh] min-h-[420px] overflow-hidden">
        <ParallaxImage src={FARM_IMG} alt="Our farm landscape" className="absolute inset-0" strength={0.1} />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/30 via-forest-950/20 to-white" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/40 to-transparent" />

        {/* Text over image */}
        <motion.div
          style={{ y: textY }}
          className="absolute inset-0 flex flex-col justify-center px-8 md:px-16 lg:px-24"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85 }}
          >
            <div className="inline-flex items-center gap-2 glass-dark border border-white/15 rounded-full px-4 py-2 mb-6">
              <HeartSVG className="w-4 h-4" color="#86efac" />
              <span className="text-xs font-semibold text-white/80 tracking-wider uppercase">Our Farm Story</span>
            </div>
            <h2 className="font-display font-black text-white leading-tight mb-4"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              Where Every Drop<br />
              <span className="text-forest-300">Tells a Story</span>
            </h2>
            <p className="text-white/60 text-lg max-w-xl leading-relaxed">
              15 years. 200 cows. 50 acres. One promise — purity at every step.
            </p>
          </motion.div>
        </motion.div>

        {/* Floating stat cards */}
        <div className="absolute bottom-8 right-8 hidden md:flex gap-4">
          {[
            { n: '200+', l: 'Gir Cows', Icon: CowIcon },
            { n: '50 ac', l: 'Organic Farm', Icon: LeafSVG },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.15 }}
              className="glass-dark border border-white/15 rounded-2xl px-5 py-4 text-center"
            >
              <s.Icon className="w-6 h-6 mx-auto mb-1" color="#86efac" />
              <div className="font-display font-black text-white text-xl">{s.n}</div>
              <div className="text-xs text-white/45 mt-0.5">{s.l}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Story body section ─────────────────────────────── */}
      <div className="section-pad max-w-7xl mx-auto px-6" ref={ref}>
        {/* Two-column: quote/text + photo grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <blockquote className="font-display text-xl md:text-2xl italic text-forest-800 border-l-4 border-forest-400 pl-6 leading-relaxed mb-8">
              "We didn't start a business. We started a mission to bring the purest dairy back to Indian families — just as nature intended."
            </blockquote>

            <div className="space-y-5 text-forest-700/70 leading-relaxed">
              <p>
                Founded in 2009 by the Sharma family on the fertile Deccan foothills, our farm spans 50 acres of certified organic pasture. Every morning before sunrise, our cows are lovingly hand-milked, and the fresh produce is tested, packed, and dispatched.
              </p>
              <p>
                We use the ancient <strong className="text-forest-900 font-semibold">Bilona churning method</strong> for our ghee — the same technique described in Ayurvedic texts. Our cows are never given hormones or antibiotics. Just pure air, fresh water, and green pastures.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                { n: '200+', l: 'Gir Cows' },
                { n: '50 ac', l: 'Organic Farm' },
                { n: '4 AM', l: 'Milking Time' },
                { n: 'Zero', l: 'Additives' },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  className="bg-forest-50 border border-forest-100 rounded-2xl p-4"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="font-display text-2xl font-black text-gradient-green">{s.n}</div>
                  <div className="text-sm text-forest-600 font-medium mt-0.5">{s.l}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Photo collage */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="rounded-3xl overflow-hidden aspect-[3/4] col-span-1 shadow-xl">
              <img src={COWS_IMG} alt="Gir cows grazing" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
            </div>
            <div className="flex flex-col gap-4">
              <div className="rounded-3xl overflow-hidden flex-1 shadow-xl">
                <img src={GRASS_IMG} alt="Green pasture" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
              </div>
              <div className="rounded-3xl overflow-hidden flex-1 shadow-xl">
                <img src={MILK_IMG} alt="Fresh milk" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Values grid */}
        <div className="mb-24">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-bold text-center text-forest-900 mb-10"
          >
            Our <span className="text-gradient-green">Core Values</span>
          </motion.h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`${v.bg} border ${v.border} rounded-2xl p-6 hover:shadow-lg transition-shadow`}
                whileHover={{ y: -5 }}
              >
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4 border border-white">
                  <v.Icon className="w-6 h-6" color={v.iconColor} />
                </div>
                <h4 className="font-display font-bold text-forest-900 text-base mb-2">{v.label}</h4>
                <p className="text-sm text-forest-700/65 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="max-w-2xl mx-auto">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-bold text-center text-forest-900 mb-12"
          >
            Our <span className="text-gradient-gold">Journey</span>
          </motion.h3>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-forest-200 via-forest-400 to-forest-200 -translate-x-1/2" />
            <div className="space-y-10">
              {MILESTONES.map((item, i) => (
                <TimelineItem key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
