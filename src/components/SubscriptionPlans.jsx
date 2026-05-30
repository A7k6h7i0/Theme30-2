import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check, Zap, Crown, Leaf, Minus, Plus, Calculator } from 'lucide-react';

const PLANS = [
  {
    id: 'basic',
    name: 'Starter',
    subtitle: 'Perfect for individuals',
    icon: Leaf,
    gradient: 'from-forest-50 to-white',
    accentGradient: 'from-forest-600 to-forest-500',
    price: { monthly: 799, quarterly: 699, yearly: 599 },
    color: 'forest',
    borderColor: 'border-forest-200',
    items: [
      { name: 'Full Cream Milk', qty: '1L', daily: true },
      { name: 'Fresh Curd', qty: '250g', daily: false, note: 'Alternate days' },
    ],
    features: ['Daily morning delivery', 'SMS order updates', 'Pause anytime', 'Online payment'],
    popular: false,
  },
  {
    id: 'family',
    name: 'Family',
    subtitle: 'Best for families of 4',
    icon: Crown,
    gradient: 'from-forest-900 to-forest-700',
    accentGradient: 'from-amber-400 to-orange-400',
    price: { monthly: 1899, quarterly: 1699, yearly: 1499 },
    color: 'white',
    borderColor: 'border-forest-600',
    items: [
      { name: 'Full Cream Milk', qty: '2L', daily: true },
      { name: 'Fresh Curd', qty: '500g', daily: true },
      { name: 'Soft Paneer', qty: '250g', daily: false, note: '3x / week' },
      { name: 'White Butter', qty: '100g', daily: false, note: 'Weekly' },
    ],
    features: ['Priority delivery', 'Dedicated account manager', 'Free trial 3 days', 'Custom delivery time', 'Monthly health report', 'WhatsApp support'],
    popular: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'Complete dairy experience',
    icon: Zap,
    gradient: 'from-earth-50 to-amber-50',
    accentGradient: 'from-earth-500 to-earth-400',
    price: { monthly: 3299, quarterly: 2999, yearly: 2699 },
    color: 'earth',
    borderColor: 'border-earth-200',
    items: [
      { name: 'A2 Milk', qty: '3L', daily: true },
      { name: 'Thick Curd', qty: '1kg', daily: true },
      { name: 'Fresh Paneer', qty: '500g', daily: false, note: '5x / week' },
      { name: 'Desi Ghee', qty: '250ml', daily: false, note: 'Weekly' },
      { name: 'White Butter', qty: '200g', daily: false, note: 'Weekly' },
    ],
    features: ['6 AM delivery guaranteed', 'Bilona A2 ghee', 'Seasonal specials', 'Free replacements', 'Annual farm visit', 'Nutritionist consultation'],
    popular: false,
  },
];

const BILLING = ['monthly', 'quarterly', 'yearly'];
const BILLING_LABELS = { monthly: 'Monthly', quarterly: 'Quarterly (5% off)', yearly: 'Yearly (10% off)' };

// ─── Subscription Calculator ────────────────────────────────────────────────
const CALC_PRODUCTS = [
  { id: 'milk', name: 'Full Cream Milk', unit: 'litres/day', price: 70, emoji: '🥛', step: 0.5, min: 0.5, max: 5 },
  { id: 'curd', name: 'Fresh Curd', unit: 'grams/day', price: 0.11, emoji: '🥣', step: 250, min: 0, max: 2000 },
  { id: 'paneer', name: 'Soft Paneer', unit: 'grams/week', price: 0.36, emoji: '🧀', step: 250, min: 0, max: 1500 },
  { id: 'ghee', name: 'Desi Ghee', unit: 'ml/week', price: 1.16, emoji: '✨', step: 250, min: 0, max: 1000 },
  { id: 'butter', name: 'White Butter', unit: 'grams/week', price: 0.60, emoji: '🧈', step: 100, min: 0, max: 500 },
];

function SubscriptionCalculator() {
  const [quantities, setQuantities] = useState({ milk: 1, curd: 500, paneer: 250, ghee: 250, butter: 100 });
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const update = (id, delta) => {
    const prod = CALC_PRODUCTS.find(p => p.id === id);
    setQuantities(q => ({
      ...q,
      [id]: Math.max(prod.min, Math.min(prod.max, q[id] + delta * prod.step)),
    }));
  };

  const monthly = CALC_PRODUCTS.reduce((sum, p) => {
    const q = quantities[p.id];
    if (p.unit.includes('day')) return sum + q * p.price * 30;
    if (p.unit.includes('week')) return sum + q * p.price * 4.3;
    return sum;
  }, 0);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="mt-20 max-w-3xl mx-auto"
    >
      <div className="glass-card border border-forest-100 rounded-3xl p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-forest-500 to-forest-700 rounded-2xl flex items-center justify-center shadow-lg">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-forest-900">Build Your Plan</h3>
            <p className="text-sm text-forest-600">Customize your daily order & see your monthly cost</p>
          </div>
        </div>

        <div className="space-y-5">
          {CALC_PRODUCTS.map((product) => (
            <div key={product.id} className="flex items-center gap-4">
              <div className="text-2xl w-8">{product.emoji}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-forest-900">{product.name}</div>
                <div className="text-xs text-forest-600/70">{product.unit}</div>
              </div>
              <div className="flex items-center gap-3">
                <motion.button
                  className="w-8 h-8 bg-forest-50 border border-forest-200 rounded-lg flex items-center justify-center text-forest-700 hover:bg-forest-100 transition-colors"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => update(product.id, -1)}
                >
                  <Minus className="w-3.5 h-3.5" />
                </motion.button>
                <motion.div
                  key={quantities[product.id]}
                  initial={{ scale: 1.3, color: '#16a34a' }}
                  animate={{ scale: 1, color: '#166534' }}
                  className="w-16 text-center font-bold text-forest-900 text-sm"
                >
                  {quantities[product.id]}
                </motion.div>
                <motion.button
                  className="w-8 h-8 bg-forest-600 border border-forest-600 rounded-lg flex items-center justify-center text-white hover:bg-forest-700 transition-colors"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => update(product.id, 1)}
                >
                  <Plus className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-forest-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-sm text-forest-600 font-medium">Estimated monthly cost</div>
            <motion.div
              key={Math.round(monthly)}
              initial={{ scale: 1.1, color: '#16a34a' }}
              animate={{ scale: 1, color: '#166534' }}
              transition={{ type: 'spring', stiffness: 400 }}
              className="font-display text-4xl font-black text-forest-900"
            >
              ₹{Math.round(monthly)}
            </motion.div>
            <div className="text-xs text-forest-600/60 mt-1">~ ₹{Math.round(monthly / 30)}/day · Free delivery included</div>
          </div>
          <motion.a
            href="#"
            className="bg-gradient-to-r from-forest-700 to-forest-500 text-white px-7 py-4 rounded-2xl font-bold shadow-xl shadow-forest-600/30 text-sm"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Subscribe to This Plan →
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Plan Card ───────────────────────────────────────────────────────────────
function PlanCard({ plan, billing, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const price = plan.price[billing];
  const isPopular = plan.popular;
  const isLight = plan.gradient.includes('white') || plan.gradient.includes('50');

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className={`relative rounded-3xl overflow-hidden ${isPopular ? 'scale-105 z-10' : ''}`}
    >
      {isPopular && (
        <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 z-20">
          <div className="bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-bold px-6 py-1.5 rounded-b-xl shadow-lg tracking-wide">
            ★ MOST POPULAR
          </div>
        </div>
      )}

      <motion.div
        className={`relative bg-gradient-to-br ${plan.gradient} p-8 h-full flex flex-col border-2 ${
          isPopular ? 'border-amber-400/40' : plan.borderColor
        } rounded-3xl shadow-2xl shadow-forest-900/10`}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
      >
        {/* Header */}
        <div className="mb-6">
          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${plan.accentGradient} flex items-center justify-center mb-4 shadow-lg`}>
            <plan.icon className="w-6 h-6 text-white" />
          </div>
          <div className={`text-xs font-bold uppercase tracking-widest mb-1 ${isPopular ? 'text-amber-400' : 'text-forest-500'}`}>
            {plan.subtitle}
          </div>
          <h3 className={`font-display text-2xl font-black ${isPopular ? 'text-white' : 'text-forest-900'}`}>{plan.name}</h3>
        </div>

        {/* Price */}
        <div className="mb-6">
          <div className="flex items-baseline gap-1">
            <span className={`font-display text-5xl font-black ${isPopular ? 'text-white' : 'text-forest-900'}`}>
              ₹{price}
            </span>
            <span className={`text-sm ${isPopular ? 'text-white/60' : 'text-forest-600/60'}`}>/mo</span>
          </div>
          {billing !== 'monthly' && (
            <div className="text-xs text-forest-400 mt-1">
              Billed {billing} · Save ₹{plan.price.monthly - price}/mo
            </div>
          )}
        </div>

        {/* Included items */}
        <div className={`rounded-2xl p-4 mb-6 ${isPopular ? 'bg-white/10' : 'bg-white/60'}`}>
          <div className={`text-xs font-bold uppercase tracking-wider mb-3 ${isPopular ? 'text-white/70' : 'text-forest-600/70'}`}>
            Daily Includes
          </div>
          <div className="space-y-2">
            {plan.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className={`text-sm font-medium ${isPopular ? 'text-white/90' : 'text-forest-800'}`}>{item.name}</span>
                <div className="text-right">
                  <span className={`text-sm font-bold ${isPopular ? 'text-white' : 'text-forest-900'}`}>{item.qty}</span>
                  {item.note && (
                    <div className={`text-xs ${isPopular ? 'text-white/50' : 'text-forest-500/70'}`}>{item.note}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-2.5 mb-8 flex-1">
          {plan.features.map((feat, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${plan.accentGradient} flex items-center justify-center flex-shrink-0 mt-0.5 shadow`}>
                <Check className="w-3 h-3 text-white" strokeWidth={3} />
              </div>
              <span className={`text-sm ${isPopular ? 'text-white/80' : 'text-forest-700'}`}>{feat}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <motion.a
          href="#"
          className={`w-full py-4 rounded-2xl font-bold text-center text-sm shadow-lg block ${
            isPopular
              ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-amber-400/40'
              : `bg-gradient-to-r ${plan.accentGradient} text-white`
          }`}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {isPopular ? '🌟 Start Family Plan' : 'Get Started →'}
        </motion.a>
      </motion.div>
    </motion.div>
  );
}

export default function SubscriptionPlans() {
  const [billing, setBilling] = useState('monthly');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="subscribe" className="py-24 md:py-32 relative overflow-hidden section-gradient-1">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest-300/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-forest-200/30 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-forest-100 border border-forest-200 rounded-full px-4 py-2 mb-6">
            <Crown className="w-4 h-4 text-forest-600" />
            <span className="text-sm font-semibold text-forest-700">Daily Delivery Plans</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-forest-900 mb-4">
            Choose Your <span className="text-gradient-green">Fresh Plan</span>
          </h2>
          <p className="text-lg text-forest-700/70 max-w-2xl mx-auto">
            Subscribe once, get fresh dairy every morning. Pause, modify, or cancel anytime with zero hassle.
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex justify-center mb-14"
        >
          <div className="glass-card border border-forest-100 rounded-2xl p-1.5 flex gap-1">
            {BILLING.map((b) => (
              <motion.button
                key={b}
                onClick={() => setBilling(b)}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  billing === b ? 'text-white' : 'text-forest-700 hover:text-forest-900'
                }`}
                whileTap={{ scale: 0.97 }}
              >
                {billing === b && (
                  <motion.div
                    layoutId="billingBg"
                    className="absolute inset-0 bg-gradient-to-r from-forest-700 to-forest-500 rounded-xl shadow-lg"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{BILLING_LABELS[b]}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 items-start">
          {PLANS.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} billing={billing} index={i} />
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-wrap justify-center gap-6"
        >
          {[
            { emoji: '🔄', label: 'Cancel Anytime' },
            { emoji: '🚚', label: 'Free Delivery' },
            { emoji: '⭐', label: '4.9 Rated Service' },
            { emoji: '🔒', label: 'Secure Payment' },
            { emoji: '🌿', label: 'FSSAI Certified' },
          ].map((badge, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-2.5 glass-card border border-forest-100 rounded-xl px-4 py-2.5 shadow"
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <span className="text-lg">{badge.emoji}</span>
              <span className="text-sm font-semibold text-forest-800">{badge.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Calculator */}
        <SubscriptionCalculator />
      </div>
    </section>
  );
}
