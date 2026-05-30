import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  MilkBottleIcon, CurdBowlIcon, PaneerBlockIcon,
  GheeJarIcon, ButterBlockIcon, LassiGlassIcon,
  StarSVG, PlusSVG, HeartSVG, LeafSVG, CheckSVG,
} from './Icons';

const CATEGORIES = ['All', 'Milk', 'Dairy', 'Ghee & Butter', 'Seasonal'];

const PRODUCTS = [
  {
    id: 1,
    name: 'Full Cream A2 Milk',
    category: 'Milk',
    ProductIcon: MilkBottleIcon,
    img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=600&q=80',
    imgAlt: 'Fresh A2 full cream milk in glass',
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-100',
    accentText: 'text-sky-700',
    accentBtn: 'bg-sky-600 hover:bg-sky-700',
    accentDot: 'bg-sky-500',
    price: '₹70',
    unit: '/litre',
    originalPrice: '₹85',
    tags: ['A2 Cow', 'Fresh Daily'],
    rating: 4.9,
    reviews: 2341,
    badge: 'Best Seller',
    badgeCls: 'bg-amber-500 text-white',
    features: ['Farm-fresh daily', 'No preservatives', 'Rich in calcium'],
    floatDelay: 0,
  },
  {
    id: 2,
    name: 'Greek-Style Curd',
    category: 'Dairy',
    ProductIcon: CurdBowlIcon,
    img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
    imgAlt: 'Thick fresh curd in bowl',
    accentBg: 'bg-violet-50',
    accentBorder: 'border-violet-100',
    accentText: 'text-violet-700',
    accentBtn: 'bg-violet-600 hover:bg-violet-700',
    accentDot: 'bg-violet-500',
    price: '₹55',
    unit: '/500g',
    originalPrice: '₹65',
    tags: ['Probiotic', 'Set Fresh'],
    rating: 4.8,
    reviews: 1892,
    badge: 'Fan Fav',
    badgeCls: 'bg-violet-500 text-white',
    features: ['Probiotic rich', 'Set overnight', 'Thick texture'],
    floatDelay: 0.5,
  },
  {
    id: 3,
    name: 'Soft Fresh Paneer',
    category: 'Dairy',
    ProductIcon: PaneerBlockIcon,
    img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    imgAlt: 'Fresh handmade paneer block',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-100',
    accentText: 'text-amber-700',
    accentBtn: 'bg-amber-600 hover:bg-amber-700',
    accentDot: 'bg-amber-500',
    price: '₹180',
    unit: '/500g',
    originalPrice: '₹220',
    tags: ['Handmade', 'Melt-in-Mouth'],
    rating: 4.9,
    reviews: 3102,
    badge: 'Premium',
    badgeCls: 'bg-amber-600 text-white',
    features: ['Fresh daily', 'No additives', 'High protein'],
    floatDelay: 1.0,
  },
  {
    id: 4,
    name: 'Pure Desi Ghee',
    category: 'Ghee & Butter',
    ProductIcon: GheeJarIcon,
    img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
    imgAlt: 'Golden pure desi ghee jar',
    accentBg: 'bg-orange-50',
    accentBorder: 'border-orange-100',
    accentText: 'text-orange-700',
    accentBtn: 'bg-orange-600 hover:bg-orange-700',
    accentDot: 'bg-orange-500',
    price: '₹580',
    unit: '/500ml',
    originalPrice: '₹680',
    tags: ['A2 Bilona', 'Hand-churned'],
    rating: 5.0,
    reviews: 4520,
    badge: 'Gold Pick',
    badgeCls: 'bg-gradient-to-r from-amber-400 to-orange-500 text-white',
    features: ['Bilona process', 'A2 cow milk', 'Medicinal grade'],
    floatDelay: 1.5,
  },
  {
    id: 5,
    name: 'White Butter',
    category: 'Ghee & Butter',
    ProductIcon: ButterBlockIcon,
    img: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=600&q=80',
    imgAlt: 'Fresh white butter block',
    accentBg: 'bg-yellow-50',
    accentBorder: 'border-yellow-100',
    accentText: 'text-yellow-700',
    accentBtn: 'bg-yellow-600 hover:bg-yellow-700',
    accentDot: 'bg-yellow-500',
    price: '₹120',
    unit: '/200g',
    originalPrice: '₹140',
    tags: ['Unsalted', 'Hand-churned'],
    rating: 4.7,
    reviews: 1456,
    badge: 'New',
    badgeCls: 'bg-forest-600 text-white',
    features: ['Freshly churned', 'Zero additives', 'Rich flavour'],
    floatDelay: 2.0,
  },
  {
    id: 6,
    name: 'Rose Lassi',
    category: 'Seasonal',
    ProductIcon: LassiGlassIcon,
    img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80',
    imgAlt: 'Chilled rose lassi in tall glass',
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-100',
    accentText: 'text-rose-700',
    accentBtn: 'bg-rose-500 hover:bg-rose-600',
    accentDot: 'bg-rose-500',
    price: '₹45',
    unit: '/300ml',
    originalPrice: '₹55',
    tags: ['Seasonal', 'No Sugar'],
    rating: 4.8,
    reviews: 987,
    badge: 'Seasonal',
    badgeCls: 'bg-rose-500 text-white',
    features: ['Real rose water', 'Chilled fresh', 'No added sugar'],
    floatDelay: 2.5,
  },
];

function ProductCard({ product, index }) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 56 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay: index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`product-card group relative bg-white rounded-3xl overflow-hidden border ${product.accentBorder} shadow-lg shadow-forest-900/5 hover:shadow-2xl hover:shadow-forest-900/10 transition-shadow duration-500`}
    >
      {/* Badge */}
      <div className={`absolute top-4 left-4 z-20 text-xs font-bold px-3 py-1.5 rounded-full shadow-md ${product.badgeCls}`}>
        {product.badge}
      </div>

      {/* Like */}
      <motion.button
        className="absolute top-4 right-4 z-20 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md border border-white"
        whileTap={{ scale: 0.82 }}
        onClick={() => setLiked(l => !l)}
      >
        <HeartSVG className="w-4 h-4" color={liked ? '#ef4444' : '#9ca3af'} filled={liked} />
      </motion.button>

      {/* Product image */}
      <div className="relative overflow-hidden aspect-[4/3] bg-gray-50">
        <img
          src={product.img}
          alt={product.imgAlt}
          className="product-img w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />

        {/* SVG icon overlay — bottom right of image */}
        <motion.div
          className={`absolute bottom-3 right-3 w-14 h-14 ${product.accentBg} border border-white rounded-2xl flex items-center justify-center shadow-lg`}
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4 + index * 0.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <product.ProductIcon className="w-10 h-10" />
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Tags */}
        <div className="flex gap-1.5 mb-3">
          {product.tags.map(tag => (
            <span key={tag} className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${product.accentBg} ${product.accentBorder} ${product.accentText}`}>
              {tag}
            </span>
          ))}
        </div>

        {/* Name */}
        <h3 className="font-display font-bold text-xl text-forest-900 mb-3 leading-tight group-hover:text-forest-700 transition-colors">
          {product.name}
        </h3>

        {/* Features */}
        <ul className="space-y-1.5 mb-4">
          {product.features.map((f, i) => (
            <li key={i} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded-full ${product.accentDot} flex items-center justify-center flex-shrink-0`}>
                <CheckSVG className="w-2.5 h-2.5" color="white" />
              </div>
              <span className="text-xs text-forest-700/70 font-medium">{f}</span>
            </li>
          ))}
        </ul>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-5">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <StarSVG key={i} className="w-3.5 h-3.5" filled={i < Math.floor(product.rating)} />
            ))}
          </div>
          <span className="text-sm font-bold text-forest-900">{product.rating}</span>
          <span className="text-xs text-forest-500/70">({product.reviews.toLocaleString()})</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-black text-forest-900">{product.price}</span>
              <span className="text-sm text-forest-500/60">{product.unit}</span>
            </div>
            <span className="text-xs text-forest-400 line-through">{product.originalPrice}</span>
          </div>

          <motion.button
            className={`relative overflow-hidden flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-white text-sm font-bold shadow-md transition-colors ${product.accentBtn}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
          >
            <AnimatePresence mode="wait">
              {added ? (
                <motion.span key="added" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-1">
                  <CheckSVG className="w-3.5 h-3.5" /> Added
                </motion.span>
              ) : (
                <motion.span key="add" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-1">
                  <PlusSVG className="w-3.5 h-3.5" /> Add
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const filtered = activeCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="section-pad relative overflow-hidden bg-ivory-50">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 60 60" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="hexPat" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="#14311f"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hexPat)"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75 }}
          className="max-w-2xl mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-forest-50 border border-forest-200 rounded-full px-4 py-2 mb-5">
            <LeafSVG className="w-4 h-4" color="#26663c" />
            <span className="text-sm font-semibold text-forest-700">Farm-to-Door Products</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-forest-900 mb-4 leading-tight">
            Daily Fresh <span className="text-gradient-green">Picks</span>
          </h2>
          <p className="text-lg text-forest-700/60 leading-relaxed">
            Sourced at 4 AM, packed at 5 AM, delivered by 7 AM. Every batch tested. No exceptions.
          </p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 mb-12 flex-wrap"
        >
          {CATEGORIES.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                activeCategory === cat ? 'text-white' : 'text-forest-700 bg-white border border-forest-100 hover:border-forest-300'
              }`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="catPill"
                  className="absolute inset-0 bg-forest-800 rounded-xl"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 bg-forest-900 rounded-3xl px-8 py-7"
        >
          <div className="flex items-center gap-5">
            <div className="flex -space-x-3">
              {[MilkBottleIcon, GheeJarIcon, CurdBowlIcon, PaneerBlockIcon].map((Icon, i) => (
                <div key={i} className="w-10 h-10 bg-forest-700 rounded-full border-2 border-forest-900 flex items-center justify-center shadow-md">
                  <Icon className="w-7 h-7" />
                </div>
              ))}
            </div>
            <div>
              <div className="font-display font-bold text-white text-lg">Build a Custom Bundle</div>
              <div className="text-sm text-white/50">Mix & match your daily delivery</div>
            </div>
          </div>
          <motion.a
            href="#subscribe"
            className="bg-forest-400 hover:bg-forest-300 text-forest-950 px-7 py-3.5 rounded-2xl font-bold text-sm shadow-xl transition-colors flex-shrink-0"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            Create My Bundle →
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
