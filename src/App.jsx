import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeStrip from './components/MarqueeStrip';
import ProductCatalog from './components/ProductCatalog';
import SubscriptionPlans from './components/SubscriptionPlans';
import FarmStory from './components/FarmStory';
import Testimonials from './components/Testimonials';
import DeliveryAreas from './components/DeliveryAreas';
import Footer from './components/Footer';
import { LeafSVG } from './components/Icons';

/* ── Loading screen ──────────────────────────────────────── */
function LoadingScreen({ onComplete }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-forest-950 flex flex-col items-center justify-center"
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
    >
      {/* Logo mark */}
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="mb-8"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-forest-500 to-forest-700 rounded-3xl flex items-center justify-center shadow-2xl shadow-forest-500/30">
          <LeafSVG className="w-10 h-10" color="white" />
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="text-center mb-8"
      >
        <div className="font-display text-3xl font-black text-white mb-1 tracking-tight">Farm Fresh</div>
        <div className="text-xs text-forest-500 tracking-[0.3em] uppercase font-semibold">Organic Dairy</div>
      </motion.div>

      {/* Progress */}
      <motion.div className="w-48 h-0.5 bg-forest-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-forest-400 to-forest-300 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          onAnimationComplete={onComplete}
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-5 text-xs text-forest-600 font-medium tracking-wider"
      >
        Bringing freshness to your door…
      </motion.p>
    </motion.div>
  );
}

/* ── Scroll-to-top ───────────────────────────────────────── */
function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 700);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0, y: 16 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-forest-800 hover:bg-forest-700 text-white rounded-2xl shadow-2xl flex items-center justify-center transition-colors"
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 15l-6-6-6 6"/>
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ── Sticky CTA (mobile) ─────────────────────────────────── */
function StickyBar() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 900);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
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
              <div className="text-xs text-forest-500">Fresh dairy from ₹70/day</div>
            </div>
            <motion.a
              href="#subscribe"
              className="bg-forest-800 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg"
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

/* ── Root ────────────────────────────────────────────────── */
export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <LoadingScreen key="loader" onComplete={() => setTimeout(() => setLoading(false), 180)} />
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <Navbar />
          <main>
            <HeroSection />
            <MarqueeStrip />
            <ProductCatalog />
            <SubscriptionPlans />
            <FarmStory />
            <Testimonials />
            <DeliveryAreas />
          </main>
          <Footer />
          <ScrollToTop />
          <StickyBar />
        </motion.div>
      )}
    </>
  );
}
