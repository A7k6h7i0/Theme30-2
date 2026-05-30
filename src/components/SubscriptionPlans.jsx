import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  CheckSVG, CrownSVG, LeafSVG, ZapSVG, CalculatorSVG,
  MilkBottleIcon, CurdBowlIcon, PaneerBlockIcon, GheeJarIcon, ButterBlockIcon,
  MinusSVG, PlusSVG,
} from './Icons';

const PLANS = [
  {
    id: 'basic',
    name: 'Starter',
    subtitle: 'Perfect for individuals',
    Icon: LeafSVG,
    iconColor: '#2e7d47',
    bg: 'bg-white',
    textColor: 'text-forest-900',
    subtitleColor: 'text-forest-500',
    borderCls: 'border-forest-100',
    accentGrad: 'from-forest-600 to-forest-500',
    featureTextCls: 'text-forest-700',
    price: { monthly: 799, quarterly: 699, yearly: 599 },
    items: [
      { name: 'Full Cream Milk', qty: '1L', note: 'Daily' },
      { name: 'Fresh Curd', qty: '250g', note: 'Alt. days' },
    ],
    features: ['Daily morning delivery', 'SMS order updates', 'Pause anytime', 'Online payment'],
    popular: false,
    ctaLabel: 'Get Started',
    ctaCls: 'bg-forest-700 hover:bg-forest-600 text-white',
  },
  {
    id: 'family',
    name: 'Family',
    subtitle: 'Best for families of 4',
    Icon: CrownSVG,
    iconColor: '#c9a84c',
    bg: 'bg-forest-900',
    textColor: 'text-white',
    subtitleColor: 'text-forest-400',
    borderCls: 'border-forest-700',
    accentGrad: 'from-amber-400 to-orange-400',
    featureTextCls: 'text-white/75',
    price: { monthly: 1899, quarterly: 1699, yearly: 1499 },
    items: [
      { name: 'Full Cream Milk', qty: '2L', note: 'Daily' },
      { name: 'Fresh Curd', qty: '500g', note: 'Daily' },
      { name: 'Soft Paneer', qty: '250g', note: '3×/week' },
      { name: 'White Butter', qty: '100g', note: 'Weekly' },
    ],
    features: ['Priority delivery', 'Dedicated account manager', '3-day free trial', 'Custom delivery time', 'Monthly health report', 'WhatsApp support'],
    popular: true,
    ctaLabel: 'Start Family Plan',
    ctaCls: 'bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-amber-400/30',
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'Complete dairy experience',
    Icon: ZapSVG,
    iconColor: '#f59e0b',
    bg: 'bg-white',
    textColor: 'text-forest-900',
    subtitleColor: 'text-forest-500',
    borderCls: 'border-amber-100',
    accentGrad: 'from-amber-500 to-amber-400',
    featureTextCls: 'text-forest-700',
    price: { monthly: 3299, quarterly: 2999, yearly: 2699 },
    items: [
      { name: 'A2 Milk', qty: '3L', note: 'Daily' },
      { name: 'Thick Curd', qty: '1kg', note: 'Daily' },
      { name: 'Fresh Paneer', qty: '500g', note: '5×/week' },
      { name: 'Desi Ghee', qty: '250ml', note: 'Weekly' },
      { name: 'White Butter', qty: '200g', note: 'Weekly' },
    ],
    features: ['6 AM delivery guaranteed', 'Bilona A2 ghee', 'Seasonal specials', 'Free replacements', 'Annual farm visit', 'Nutritionist consultation'],
    popular: false,
    ctaLabel: 'Go Premium',
    ctaCls: 'bg-forest-700 hover:bg-forest-600 text-white',
  },
];

const BILLING = ['monthly', 'quarterly', 'yearly'];
const BILLING_LABELS = { monthly: 'Monthly', quarterly: 'Quarterly (5% off)', yearly: 'Yearly (10% off)' };

const CALC_ITEMS = [
  { id: 'milk',   name: 'Full Cream Milk',  unit: 'litres/day',  price: 70,   step: 0.5, min: 0.5, max: 5,    Icon: MilkBottleIcon },
  { id: 'curd',   name: 'Fresh Curd',       unit: 'grams/day',   price: 0.11, step: 250, min: 0,   max: 2000, Icon: CurdBowlIcon },
  { id: 'paneer', name: 'Soft Paneer',      unit: 'grams/week',  price: 0.36, step: 250, min: 0,   max: 1500, Icon: PaneerBlockIcon },
  { id: 'ghee',   name: 'Desi Ghee',        unit: 'ml/week',     price: 1.16, step: 250, min: 0,   max: 1000, Icon: GheeJarIcon },
  { id: 'butter', name: 'White Butter',     unit: 'grams/week',  price: 0.60, step: 100, min: 0,   max: 500,  Icon: ButterBlockIcon },
];

function Calculator() {
  const [qty, setQty] = useState({ milk: 1, curd: 500, paneer: 250, ghee: 250, butter: 100 });
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const update = (id, delta) => {
    const item = CALC_ITEMS.find(p => p.id === id);
    setQty(q => ({ ...q, [id]: Math.max(item.min, Math.min(item.max, q[id] + delta * item.step)) }));
  };

  const monthly = CALC_ITEMS.reduce((sum, p) => {
    const q = qty[p.id];
    return p.unit.includes('day') ? sum + q * p.price * 30
         : p.unit.includes('week') ? sum + q * p.price * 4.3
         : sum;
  }, 0);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="mt-20 max-w-3xl mx-auto"
    >
      <div className="bg-white border border-forest-100 rounded-3xl p-8 shadow-xl shadow-forest-900/5">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-forest-800 rounded-2xl flex items-center justify-center shadow-lg">
            <CalculatorSVG className="w-6 h-6" color="white" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-forest-900">Build Your Own Plan</h3>
            <p className="text-sm text-forest-500">Customize quantities and see your monthly cost</p>
          </div>
        </div>

        <div className="space-y-4">
          {CALC_ITEMS.map(item => (
            <div key={item.id} className="flex items-center gap-4 py-2 border-b border-forest-50 last:border-none">
              <div className="w-10 h-10 bg-forest-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <item.Icon className="w-8 h-8" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-forest-900">{item.name}</div>
                <div className="text-xs text-forest-500">{item.unit}</div>
              </div>
              <div className="flex items-center gap-3">
                <motion.button
                  className="w-8 h-8 bg-forest-50 border border-forest-100 rounded-lg flex items-center justify-center text-forest-700 hover:bg-forest-100 transition-colors"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => update(item.id, -1)}
                >
                  <MinusSVG className="w-3.5 h-3.5" color="#26663c" />
                </motion.button>
                <motion.span
                  key={qty[item.id]}
                  initial={{ scale: 1.25, color: '#16a34a' }}
                  animate={{ scale: 1, color: '#166534' }}
                  className="w-14 text-center font-bold text-sm text-forest-900"
                >
                  {qty[item.id]}
                </motion.span>
                <motion.button
                  className="w-8 h-8 bg-forest-700 rounded-lg flex items-center justify-center text-white hover:bg-forest-600 transition-colors"
                  whileTap={{ scale: 0.9 }}
                  onClick={() => update(item.id, 1)}
                >
                  <PlusSVG className="w-3.5 h-3.5" color="white" />
                </motion.button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-forest-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <div className="text-sm text-forest-500 font-medium">Estimated monthly</div>
            <motion.div
              key={Math.round(monthly)}
              initial={{ scale: 1.12, color: '#2e7d47' }}
              animate={{ scale: 1, color: '#14311f' }}
              transition={{ type: 'spring', stiffness: 360 }}
              className="font-display text-4xl font-black text-forest-900"
            >
              ₹{Math.round(monthly)}
            </motion.div>
            <div className="text-xs text-forest-400 mt-1">~₹{Math.round(monthly / 30)}/day · Free delivery included</div>
          </div>
          <motion.a
            href="#"
            className="bg-forest-800 hover:bg-forest-700 text-white px-8 py-4 rounded-2xl font-bold text-sm shadow-xl transition-colors"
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

function PlanCard({ plan, billing, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });
  const price = plan.price[billing];
  const isPopular = plan.popular;
  const isDark = plan.bg === 'bg-forest-900';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      className={`relative rounded-3xl overflow-hidden border-2 ${plan.borderCls} ${isPopular ? 'scale-[1.03] z-10 shadow-2xl shadow-forest-900/20' : 'shadow-lg shadow-forest-900/5'}`}
    >
      {isPopular && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-[11px] font-bold px-6 py-1.5 rounded-b-xl shadow-lg tracking-widest uppercase">
          Most Popular
        </div>
      )}

      <motion.div
        className={`${plan.bg} p-8 h-full flex flex-col`}
        whileHover={{ y: -3 }}
        transition={{ duration: 0.25 }}
      >
        {/* Header */}
        <div className="mb-6 pt-2">
          <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${plan.accentGrad} flex items-center justify-center mb-4 shadow-md`}>
            <plan.Icon className="w-5 h-5" color="white" />
          </div>
          <div className={`text-xs font-bold uppercase tracking-widest mb-1 ${plan.subtitleColor}`}>{plan.subtitle}</div>
          <h3 className={`font-display text-2xl font-black ${plan.textColor}`}>{plan.name}</h3>
        </div>

        {/* Price */}
        <div className="mb-6">
          <div className="flex items-baseline gap-1">
            <span className={`font-display text-5xl font-black ${plan.textColor}`}>₹{price}</span>
            <span className={`text-sm ${isDark ? 'text-white/40' : 'text-forest-400'}`}>/mo</span>
          </div>
          {billing !== 'monthly' && (
            <div className={`text-xs mt-1 ${isDark ? 'text-forest-400' : 'text-forest-500'}`}>
              Save ₹{plan.price.monthly - price}/mo when billed {billing}
            </div>
          )}
        </div>

        {/* Included */}
        <div className={`rounded-2xl p-4 mb-6 ${isDark ? 'bg-white/8' : 'bg-forest-50'}`}>
          <div className={`text-xs font-bold uppercase tracking-wider mb-3 ${isDark ? 'text-white/40' : 'text-forest-500/70'}`}>Daily Includes</div>
          <div className="space-y-2">
            {plan.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className={`text-sm font-medium ${isDark ? 'text-white/80' : 'text-forest-800'}`}>{item.name}</span>
                <div className="text-right">
                  <span className={`text-sm font-bold ${isDark ? 'text-white' : 'text-forest-900'}`}>{item.qty}</span>
                  <div className={`text-xs ${isDark ? 'text-white/35' : 'text-forest-400/70'}`}>{item.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <ul className="space-y-2.5 mb-8 flex-1">
          {plan.features.map((feat, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <div className={`w-5 h-5 rounded-full bg-gradient-to-br ${plan.accentGrad} flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm`}>
                <CheckSVG className="w-3 h-3" color="white" />
              </div>
              <span className={`text-sm ${plan.featureTextCls}`}>{feat}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <motion.a
          href="#"
          className={`w-full py-4 rounded-2xl font-bold text-center text-sm shadow-lg block transition-colors ${plan.ctaCls}`}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {plan.ctaLabel} →
        </motion.a>
      </motion.div>
    </motion.div>
  );
}

export default function SubscriptionPlans() {
  const [billing, setBilling] = useState('monthly');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="subscribe" className="section-pad relative overflow-hidden bg-ivory-100">
      <div className="absolute top-0 right-0 w-96 h-96 bg-forest-200/25 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-forest-100/40 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3" />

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
            <CrownSVG className="w-4 h-4" color="#26663c" />
            <span className="text-sm font-semibold text-forest-700">Daily Delivery Plans</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-forest-900 mb-4">
            Choose Your <span className="text-gradient-green">Fresh Plan</span>
          </h2>
          <p className="text-lg text-forest-700/60 max-w-xl mx-auto">
            Subscribe once, get fresh dairy every morning. Pause, modify, or cancel anytime with zero hassle.
          </p>
        </motion.div>

        {/* Billing toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="flex justify-center mb-14"
        >
          <div className="bg-white border border-forest-100 rounded-2xl p-1.5 flex gap-1 shadow-sm">
            {BILLING.map(b => (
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
                    className="absolute inset-0 bg-forest-800 rounded-xl"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{BILLING_LABELS[b]}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start mb-16">
          {PLANS.map((plan, i) => (
            <PlanCard key={plan.id} plan={plan} billing={billing} index={i} />
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4"
        >
          {[
            { Icon: () => <span className="text-base">↩</span>, label: 'Cancel Anytime' },
            { Icon: () => <span className="text-base">🚚</span>, label: 'Free Delivery' },
            { Icon: () => <span className="text-base">★</span>,  label: '4.9 Rated' },
            { Icon: () => <span className="text-base">🔒</span>, label: 'Secure Payment' },
            { Icon: LeafSVG, label: 'FSSAI Certified' },
          ].map(({ Icon, label }, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-2 bg-white border border-forest-100 rounded-xl px-4 py-2.5 shadow-sm"
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <Icon className="w-4 h-4" color="#26663c" />
              <span className="text-sm font-semibold text-forest-800">{label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Calculator */}
        <Calculator />
      </div>
    </section>
  );
}
