import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Star, Plus, Heart, ShoppingCart, Leaf, Zap, Award } from 'lucide-react';

const CATEGORIES = ['All', 'Milk', 'Dairy', 'Ghee & Butter', 'Seasonal'];

const PRODUCTS = [
  {
    id: 1,
    name: 'Full Cream Milk',
    category: 'Milk',
    emoji: '🥛',
    gradient: 'from-sky-100 to-blue-50',
    accent: 'bg-sky-500',
    tagColor: 'bg-sky-100 text-sky-700',
    price: '₹70',
    unit: '/litre',
    originalPrice: '₹85',
    tags: ['A2 Cow', 'Fresh Daily'],
    rating: 4.9,
    reviews: 2341,
    badge: 'Best Seller',
    badgeColor: 'bg-amber-400',
    description: 'Rich, creamy A2 milk from our grass-fed Gir cows. Full of natural goodness.',
    features: ['Farm-fresh daily', 'No preservatives', 'Rich in calcium'],
    floatDelay: 0,
  },
  {
    id: 2,
    name: 'Greek-Style Curd',
    category: 'Dairy',
    emoji: '🥣',
    gradient: 'from-violet-100 to-purple-50',
    accent: 'bg-violet-500',
    tagColor: 'bg-violet-100 text-violet-700',
    price: '₹55',
    unit: '/500g',
    originalPrice: '₹65',
    tags: ['Probiotic', 'Set Fresh'],
    rating: 4.8,
    reviews: 1892,
    badge: 'Fan Favorite',
    badgeColor: 'bg-violet-400',
    description: 'Thick, creamy curd set fresh every morning. Perfect for your gut health.',
    features: ['Probiotic rich', 'Set overnight', 'Thick texture'],
    floatDelay: 0.5,
  },
  {
    id: 3,
    name: 'Soft Paneer',
    category: 'Dairy',
    emoji: '🧀',
    gradient: 'from-amber-100 to-yellow-50',
    accent: 'bg-amber-500',
    tagColor: 'bg-amber-100 text-amber-700',
    price: '₹180',
    unit: '/500g',
    originalPrice: '₹220',
    tags: ['Handmade', 'Soft & Fresh'],
    rating: 4.9,
    reviews: 3102,
    badge: 'Premium',
    badgeColor: 'bg-amber-500',
    description: 'Handcrafted paneer, soft and melt-in-mouth. Made fresh every morning.',
    features: ['Fresh daily', 'No additives', 'High protein'],
    floatDelay: 1.0,
  },
  {
    id: 4,
    name: 'Pure Desi Ghee',
    category: 'Ghee & Butter',
    emoji: '✨',
    gradient: 'from-orange-100 to-amber-50',
    accent: 'bg-orange-500',
    tagColor: 'bg-orange-100 text-orange-700',
    price: '₹580',
    unit: '/500ml',
    originalPrice: '₹680',
    tags: ['A2 Bilona', 'Hand-churned'],
    rating: 5.0,
    reviews: 4520,
    badge: '🏆 Gold',
    badgeColor: 'bg-gradient-to-r from-yellow-400 to-amber-500',
    description: 'Traditional bilona ghee, hand-churned from pure A2 cow milk using ancient methods.',
    features: ['Bilona process', 'A2 cow milk', 'Medicinal grade'],
    floatDelay: 1.5,
  },
  {
    id: 5,
    name: 'White Butter',
    category: 'Ghee & Butter',
    emoji: '🧈',
    gradient: 'from-yellow-100 to-lime-50',
    accent: 'bg-yellow-500',
    tagColor: 'bg-yellow-100 text-yellow-700',
    price: '₹120',
    unit: '/200g',
    originalPrice: '₹140',
    tags: ['Unsalted', 'Hand-churned'],
    rating: 4.7,
    reviews: 1456,
    badge: 'New',
    badgeColor: 'bg-forest-500',
    description: 'Pure white butter churned from fresh cream. Unsalted, natural goodness.',
    features: ['Freshly churned', 'Zero additives', 'Rich flavour'],
    floatDelay: 2.0,
  },
  {
    id: 6,
    name: 'Flavored Lassi',
    category: 'Seasonal',
    emoji: '🍹',
    gradient: 'from-rose-100 to-pink-50',
    accent: 'bg-rose-500',
    tagColor: 'bg-rose-100 text-rose-700',
    price: '₹45',
    unit: '/300ml',
    originalPrice: '₹55',
    tags: ['Seasonal', 'No Sugar'],
    rating: 4.8,
    reviews: 987,
    badge: 'Seasonal',
    badgeColor: 'bg-rose-400',
    description: 'Chilled, refreshing lassi made from thick curd. Available in mango, rose & plain.',
    features: ['Real fruit pulp', 'Chilled fresh', 'No added sugar'],
    floatDelay: 2.5,
  },
];

function ProductCard({ product, index }) {
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group relative"
    >
      <motion.div
        className={`relative bg-gradient-to-br ${product.gradient} rounded-3xl p-6 overflow-hidden cursor-pointer border border-white/80 shadow-xl shadow-forest-900/5`}
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        animate={{ y: [0, -6, 0] }}
        style={{
          animationDuration: `${4 + product.floatDelay}s`,
          animationDelay: `${product.floatDelay}s`,
          animationTimingFunction: 'ease-in-out',
          animationIterationCount: 'infinite',
        }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle cx="80" cy="20" r="40" fill="currentColor" />
            <circle cx="20" cy="80" r="30" fill="currentColor" />
          </svg>
        </div>

        {/* Badge */}
        <div className={`absolute top-4 left-4 ${product.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg`}>
          {product.badge}
        </div>

        {/* Like button */}
        <motion.button
          className="absolute top-4 right-4 w-9 h-9 glass-card rounded-full flex items-center justify-center shadow-lg"
          whileTap={{ scale: 0.85 }}
          onClick={() => setLiked(!liked)}
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${liked ? 'fill-rose-500 text-rose-500' : 'text-forest-500'}`}
          />
        </motion.button>

        {/* Product emoji / illustration */}
        <motion.div
          className="w-28 h-28 mx-auto mb-4 flex items-center justify-center text-6xl"
          animate={{ rotate: [0, 3, -3, 0], y: [0, -4, 0] }}
          transition={{ duration: 5 + index * 0.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {product.emoji}
        </motion.div>

        {/* Tags */}
        <div className="flex gap-2 flex-wrap mb-3">
          {product.tags.map(tag => (
            <span key={tag} className={`text-xs font-semibold px-2 py-0.5 rounded-full ${product.tagColor}`}>
              {tag}
            </span>
          ))}
        </div>

        {/* Name */}
        <h3 className="font-display font-bold text-xl text-forest-900 mb-1">{product.name}</h3>
        <p className="text-sm text-forest-700/70 mb-4 leading-relaxed line-clamp-2">{product.description}</p>

        {/* Features */}
        <div className="space-y-1.5 mb-5">
          {product.features.map((feat, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-1.5 h-1.5 rounded-full ${product.accent}`} />
              <span className="text-xs text-forest-700/80 font-medium">{feat}</span>
            </div>
          ))}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-5">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300 fill-gray-300'}`}
              />
            ))}
          </div>
          <span className="text-sm font-bold text-forest-900">{product.rating}</span>
          <span className="text-xs text-forest-600/70">({product.reviews.toLocaleString()})</span>
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl font-black text-forest-900">{product.price}</span>
              <span className="text-sm text-forest-600/60">{product.unit}</span>
            </div>
            <span className="text-xs text-forest-600/50 line-through">{product.originalPrice}</span>
          </div>

          <motion.button
            className={`relative overflow-hidden flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-bold shadow-lg ${product.accent}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
          >
            <AnimatePresence mode="wait">
              {added ? (
                <motion.span
                  key="added"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center gap-1"
                >
                  ✓ Added
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> Add
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Hover shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl"
        />
      </motion.div>
    </motion.div>
  );
}

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const filtered = activeCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-24 md:py-32 relative overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-forest-50/50 to-transparent pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="dots" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="#166534" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-forest-50 border border-forest-200 rounded-full px-4 py-2 mb-6">
            <Leaf className="w-4 h-4 text-forest-600" />
            <span className="text-sm font-semibold text-forest-700">100% Natural Products</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-forest-900 mb-4">
            Our Daily <span className="text-gradient-green">Fresh Picks</span>
          </h2>
          <p className="text-lg text-forest-700/70 max-w-2xl mx-auto">
            Every product is sourced directly from our farm, tested for quality, and delivered within hours of production.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex items-center gap-3 mb-12 overflow-x-auto scrollbar-hide pb-2 justify-center flex-wrap"
        >
          {CATEGORIES.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
                activeCategory === cat
                  ? 'text-white shadow-lg shadow-forest-600/30'
                  : 'text-forest-700 bg-forest-50 border border-forest-100 hover:bg-forest-100'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeCat"
                  className="absolute inset-0 bg-gradient-to-r from-forest-700 to-forest-500 rounded-xl"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-6 glass-card border border-forest-100 rounded-3xl px-8 py-6 shadow-xl">
            <div className="flex -space-x-3">
              {['🌿', '🥛', '✨', '🧀'].map((e, i) => (
                <div key={i} className="w-10 h-10 bg-gradient-to-br from-forest-100 to-forest-200 rounded-full border-2 border-white flex items-center justify-center text-lg shadow-md">
                  {e}
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="font-display font-bold text-forest-900 text-lg">Custom Product Bundle</div>
              <div className="text-sm text-forest-600">Mix & match your daily delivery</div>
            </div>
            <motion.a
              href="#subscribe"
              className="bg-gradient-to-r from-forest-700 to-forest-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Build Bundle →
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
