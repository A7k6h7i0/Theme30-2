import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Leaf, ShoppingCart, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Products', href: '#products' },
  { label: 'Subscribe', href: '#subscribe' },
  { label: 'Our Farm', href: '#farm-story' },
  { label: 'Delivery', href: '#delivery' },
  { label: 'Reviews', href: '#testimonials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-2xl shadow-lg shadow-forest-900/5 border-b border-forest-100/60'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 bg-gradient-to-br from-forest-500 to-forest-700 rounded-xl rotate-6 group-hover:rotate-12 transition-transform duration-300" />
              <div className="relative z-10 w-full h-full bg-gradient-to-br from-forest-400 to-forest-600 rounded-xl flex items-center justify-center shadow-lg">
                <Leaf className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
            </div>
            <div>
              <div className="font-display font-bold text-lg text-forest-900 leading-none">Farm Fresh</div>
              <div className="text-xs text-forest-600 font-medium tracking-wider uppercase">Organic Dairy</div>
            </div>
          </motion.a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  activeLink === link.href
                    ? 'text-forest-700'
                    : 'text-forest-800/70 hover:text-forest-800'
                }`}
                whileHover={{ scale: 1.05 }}
                onClick={() => setActiveLink(link.href)}
              >
                <span className="relative z-10">{link.label}</span>
                <motion.span
                  className="absolute inset-0 bg-forest-50 rounded-lg"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.15 }}
                />
              </motion.a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <motion.a
              href="tel:+911234567890"
              className="flex items-center gap-2 text-sm text-forest-700 font-medium hover:text-forest-600 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              <Phone className="w-4 h-4" />
              <span>+91 12345 67890</span>
            </motion.a>
            <motion.a
              href="#subscribe"
              className="relative overflow-hidden bg-gradient-to-r from-forest-600 to-forest-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-forest-600/30 group"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Subscribe Now
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-forest-500 to-forest-400"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-forest-50 text-forest-700 hover:bg-forest-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="text-2xl font-display font-semibold text-forest-900 py-3 border-b border-forest-100 hover:text-forest-600 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#subscribe"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 bg-gradient-to-r from-forest-600 to-forest-500 text-white text-center py-4 rounded-2xl text-lg font-semibold shadow-xl shadow-forest-600/30"
                onClick={() => setMenuOpen(false)}
              >
                Subscribe Now
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
