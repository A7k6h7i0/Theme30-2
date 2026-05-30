import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProductCatalog from './components/ProductCatalog';
import SubscriptionPlans from './components/SubscriptionPlans';
import FarmStory from './components/FarmStory';
import Testimonials from './components/Testimonials';
import DeliveryAreas from './components/DeliveryAreas';
import Footer from './components/Footer';

function LoadingScreen({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-forest-950 flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Animated farm silhouette */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <svg viewBox="0 0 200 140" className="w-48 h-32">
          {/* Ground */}
          <path d="M0 100 Q100 85 200 100 L200 140 L0 140Z" fill="#14532d" />
          {/* Hill */}
          <path d="M0 110 Q100 75 200 110 L200 140 L0 140Z" fill="#166534" />
          {/* Tree left */}
          <rect x="22" y="75" width="8" height="35" fill="#052e16" rx="2" />
          <circle cx="26" cy="55" r="28" fill="#15803d" />
          <circle cx="10" cy="70" r="18" fill="#16a34a" />
          <circle cx="42" cy="68" r="20" fill="#15803d" />
          {/* Tree right */}
          <rect x="165" y="72" width="8" height="38" fill="#052e16" rx="2" />
          <circle cx="169" cy="50" r="30" fill="#14532d" />
          <circle cx="150" cy="67" r="20" fill="#15803d" />
          <circle cx="188" cy="65" r="22" fill="#166534" />
          {/* Barn */}
          <rect x="75" y="68" width="55" height="40" fill="#dc2626" rx="3" />
          <polygon points="72,68 102,48 132,68" fill="#b91c1c" />
          <rect x="91" y="85" width="18" height="23" fill="#7f1d1d" rx="2" />
          <rect x="78" y="75" width="14" height="12" fill="#fef08a" rx="1" opacity="0.8" />
          <rect x="110" y="75" width="14" height="12" fill="#fef08a" rx="1" opacity="0.8" />
          {/* Stars */}
          {[20, 50, 80, 120, 160, 185].map((x, i) => (
            <motion.circle
              key={i} cx={x} cy={10 + i * 4} r="1.5" fill="white" opacity="0.7"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5 + i * 0.3, repeat: Infinity }}
            />
          ))}
          {/* Moon */}
          <circle cx="160" cy="22" r="12" fill="#fde68a" opacity="0.8" />
          <circle cx="165" cy="20" r="9" fill="#1e3a2f" />
        </svg>
      </motion.div>

      {/* Logo */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-6"
      >
        <div className="font-display text-3xl font-black text-white mb-1">Farm Fresh</div>
        <div className="text-xs text-forest-400 tracking-widest uppercase font-medium">Organic Dairy</div>
      </motion.div>

      {/* Progress bar */}
      <motion.div className="w-48 h-1 bg-forest-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-forest-400 to-forest-300 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          onAnimationComplete={onComplete}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-4 text-xs text-forest-500 font-medium"
      >
        Bringing freshness to your door...
      </motion.div>
    </motion.div>
  );
}

// Scroll to top button
function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-gradient-to-br from-forest-600 to-forest-700 text-white rounded-2xl shadow-xl shadow-forest-900/30 flex items-center justify-center hover:shadow-2xl transition-shadow"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 15l-6-6-6 6" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// Sticky order bar (mobile)
function StickyOrderBar() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white border-t border-forest-100 px-4 py-3 shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="font-display font-bold text-forest-900 text-sm">Start Daily Delivery</div>
              <div className="text-xs text-forest-600">Fresh dairy from ₹70/day</div>
            </div>
            <motion.a
              href="#subscribe"
              className="bg-gradient-to-r from-forest-700 to-forest-500 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg"
              whileTap={{ scale: 0.97 }}
            >
              Subscribe →
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <LoadingScreen key="loading" onComplete={() => setTimeout(() => setLoading(false), 200)} />
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Navbar />

          <main>
            <HeroSection />
            <ProductCatalog />
            <SubscriptionPlans />
            <FarmStory />
            <Testimonials />
            <DeliveryAreas />
          </main>

          <Footer />

          <ScrollToTop />
          <StickyOrderBar />
        </motion.div>
      )}
    </>
  );
}
