import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Priya Mehta',
    role: 'Homemaker, Pune',
    avatar: 'PM',
    avatarGradient: 'from-violet-400 to-purple-500',
    rating: 5,
    text: 'The quality of milk and paneer is just outstanding. My family can actually taste the difference from store-bought dairy. The ghee has that authentic aroma I remembered from my grandmother\'s kitchen.',
    product: 'Full Cream Milk + Desi Ghee',
    productEmoji: '🥛✨',
    since: 'Customer since 2022',
    highlight: 'Authentic taste',
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    role: 'Fitness Coach, Mumbai',
    avatar: 'RK',
    avatarGradient: 'from-forest-400 to-forest-600',
    rating: 5,
    text: 'I switched to A2 milk for my protein intake and the results are incredible. The paneer is absolutely fresh — you can tell it was made the same morning. Subscribed for 18 months and counting!',
    product: 'A2 Milk + Soft Paneer',
    productEmoji: '🥛🧀',
    since: 'Customer since 2023',
    highlight: 'Protein-packed',
  },
  {
    id: 3,
    name: 'Ananya Singh',
    role: 'Chef & Food Blogger',
    avatar: 'AS',
    avatarGradient: 'from-rose-400 to-pink-500',
    rating: 5,
    text: 'As someone who creates recipe content, the quality of dairy truly matters. Farm Fresh products give my dishes that authentic homemade flavor. The bilona ghee especially is a game-changer!',
    product: 'Bilona Ghee + Curd',
    productEmoji: '✨🥣',
    since: 'Customer since 2021',
    highlight: 'Chef-approved',
  },
  {
    id: 4,
    name: 'Dr. Suresh Pillai',
    role: 'Pediatrician, Bangalore',
    avatar: 'SP',
    avatarGradient: 'from-sky-400 to-blue-500',
    rating: 5,
    text: 'I recommend Farm Fresh to all my patients\' parents. The nutritional profile of their A2 milk is superior and completely free of adulterants. My own children have been on this for 2 years.',
    product: 'A2 Milk Daily Plan',
    productEmoji: '🥛🌿',
    since: 'Customer since 2022',
    highlight: 'Doctor recommended',
  },
  {
    id: 5,
    name: 'Meera Iyer',
    role: 'Yoga Instructor, Chennai',
    avatar: 'MI',
    avatarGradient: 'from-amber-400 to-orange-500',
    rating: 5,
    text: 'The curd is so thick and creamy — perfect for my morning smoothies. Delivery is always before 6:30 AM without fail. The packaging is eco-friendly too, which I deeply appreciate.',
    product: 'Greek Curd + White Butter',
    productEmoji: '🥣🧈',
    since: 'Customer since 2023',
    highlight: 'Always on time',
  },
  {
    id: 6,
    name: 'Vikram Nair',
    role: 'Restaurant Owner, Kochi',
    avatar: 'VN',
    avatarGradient: 'from-earth-400 to-earth-600',
    rating: 5,
    text: 'We use Farm Fresh products in all our dishes and the feedback from customers is amazing. The bulk subscription for restaurants is very well-priced and the consistency is unmatched.',
    product: 'Commercial Subscription',
    productEmoji: '🏆🥛',
    since: 'Customer since 2020',
    highlight: 'Business trusted',
  },
];

const RATING_STATS = [
  { stars: 5, percent: 87 },
  { stars: 4, percent: 10 },
  { stars: 3, percent: 2 },
  { stars: 2, percent: 0.7 },
  { stars: 1, percent: 0.3 },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [autoPlay, setAutoPlay] = useState(true);

  const goTo = useCallback((index, dir = 1) => {
    setDirection(dir);
    setCurrent(index);
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % TESTIMONIALS.length, 1);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length, -1);
  }, [current, goTo]);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [autoPlay, next]);

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0, scale: 0.95 }),
  };

  const t = TESTIMONIALS[current];

  return (
    <section id="testimonials" className="py-24 md:py-32 relative overflow-hidden section-gradient-2">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-forest-400/50 to-transparent" />
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="farmPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#farmPattern)" />
        </svg>
      </div>

      {/* Large decorative quotes */}
      <div className="absolute top-16 left-10 text-white/5 pointer-events-none">
        <Quote className="w-48 h-48" />
      </div>
      <div className="absolute bottom-16 right-10 text-white/5 pointer-events-none rotate-180">
        <Quote className="w-36 h-36" />
      </div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-sm font-semibold text-white/90">Loved by 12,000+ Families</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-white mb-4">
            Real Stories, <span className="text-amber-400">Real Smiles</span>
          </h2>
          <p className="text-lg text-white/60 max-w-xl mx-auto">
            Don't just take our word for it — hear from families who wake up to fresh dairy every morning.
          </p>
        </motion.div>

        {/* Main testimonial + stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start mb-12">
          {/* Rating stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="bg-white/10 border border-white/15 backdrop-blur-sm rounded-3xl p-8">
              <div className="text-center mb-6">
                <div className="font-display text-7xl font-black text-white">4.9</div>
                <div className="flex justify-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <div className="text-white/50 text-sm mt-2">Based on 12,000+ reviews</div>
              </div>
              <div className="space-y-3">
                {RATING_STATS.map((stat) => (
                  <div key={stat.stars} className="flex items-center gap-3">
                    <div className="flex items-center gap-1 w-16 flex-shrink-0">
                      <span className="text-white/60 text-xs font-medium">{stat.stars}</span>
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    </div>
                    <div className="flex-1 bg-white/10 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${stat.percent}%` } : {}}
                        transition={{ delay: 0.5, duration: 1, ease: 'easeOut' }}
                      />
                    </div>
                    <span className="text-white/50 text-xs w-10 text-right">{stat.percent}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Main testimonial */}
          <div className="lg:col-span-2">
            <div
              className="relative overflow-hidden"
              onMouseEnter={() => setAutoPlay(false)}
              onMouseLeave={() => setAutoPlay(true)}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="bg-white/10 border border-white/15 backdrop-blur-sm rounded-3xl p-8 md:p-10"
                >
                  {/* Quote icon */}
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400/20 to-amber-400/10 rounded-xl flex items-center justify-center mb-6">
                    <Quote className="w-6 h-6 text-amber-400" />
                  </div>

                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -30 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: i * 0.05 + 0.1 }}
                      >
                        <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Text */}
                  <blockquote className="text-lg md:text-xl text-white/90 leading-relaxed font-light mb-8 italic">
                    "{t.text}"
                  </blockquote>

                  {/* Product tag */}
                  <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 mb-6">
                    <span>{t.productEmoji}</span>
                    <span className="text-xs font-semibold text-white/70">{t.product}</span>
                  </div>

                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${t.avatarGradient} flex items-center justify-center font-bold text-white text-sm shadow-lg`}>
                        {t.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-white">{t.name}</div>
                        <div className="text-sm text-white/50">{t.role}</div>
                        <div className="text-xs text-forest-400 mt-0.5">{t.since}</div>
                      </div>
                    </div>
                    <div className="hidden sm:block glass-dark border border-white/10 rounded-xl px-3 py-1.5">
                      <span className="text-xs font-semibold text-forest-300">✓ {t.highlight}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex items-center justify-between mt-6">
                <div className="flex gap-2">
                  {TESTIMONIALS.map((_, i) => (
                    <motion.button
                      key={i}
                      onClick={() => goTo(i, i > current ? 1 : -1)}
                      className={`rounded-full transition-all duration-300 ${
                        i === current ? 'w-8 h-2.5 bg-amber-400' : 'w-2.5 h-2.5 bg-white/25 hover:bg-white/50'
                      }`}
                      whileHover={{ scale: 1.2 }}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <motion.button
                    onClick={prev}
                    className="w-10 h-10 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </motion.button>
                  <motion.button
                    onClick={next}
                    className="w-10 h-10 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Small cards grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {TESTIMONIALS.map((test, i) => (
            <motion.button
              key={test.id}
              onClick={() => goTo(i, i > current ? 1 : -1)}
              className={`relative rounded-2xl p-4 text-left transition-all duration-300 border ${
                i === current
                  ? 'bg-white/20 border-white/40 scale-105'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
              whileHover={{ y: -3 }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.08 }}
            >
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${test.avatarGradient} flex items-center justify-center font-bold text-white text-xs mb-2 shadow`}>
                {test.avatar}
              </div>
              <div className="text-xs font-semibold text-white/90 truncate">{test.name}</div>
              <div className="text-xs text-white/40 truncate">{test.role.split(',')[0]}</div>
              <div className="flex gap-0.5 mt-1.5">
                {[...Array(test.rating)].map((_, j) => (
                  <Star key={j} className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                ))}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
