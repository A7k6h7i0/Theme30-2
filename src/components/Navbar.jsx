import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { LeafSVG, PhoneSVG } from './Icons';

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
            ? 'bg-white/90 backdrop-blur-2xl shadow-sm shadow-forest-900/8 border-b border-forest-100/70'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a href="#" className="flex items-center gap-3 group" whileHover={{ scale: 1.02 }}>
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 bg-forest-700 rounded-xl rotate-6 group-hover:rotate-12 transition-transform duration-300" />
              <div className="relative z-10 w-full h-full bg-forest-600 rounded-xl flex items-center justify-center shadow-lg">
                <LeafSVG className="w-5 h-5" color="white" />
              </div>
            </div>
            <div>
              <div className={`font-display font-bold text-lg leading-none transition-colors ${scrolled ? 'text-forest-900' : 'text-white'}`}>
                Farm Fresh
              </div>
              <div className={`text-[10px] font-semibold tracking-[0.2em] uppercase transition-colors ${scrolled ? 'text-forest-500' : 'text-white/50'}`}>
                Organic Dairy
              </div>
            </div>
          </motion.a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <motion.a
                key={link.label}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-colors ${
                  scrolled ? 'text-forest-700 hover:text-forest-900' : 'text-white/75 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
              >
                <span className="relative z-10">{link.label}</span>
                <motion.span
                  className={`absolute inset-0 rounded-xl ${scrolled ? 'bg-forest-50' : 'bg-white/10'}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.15 }}
                />
              </motion.a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+911234567890"
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${scrolled ? 'text-forest-700' : 'text-white/70 hover:text-white'}`}
            >
              <PhoneSVG className="w-4 h-4" color="currentColor" />
              <span>+91 12345 67890</span>
            </a>
            <motion.a
              href="#subscribe"
              className="bg-forest-700 hover:bg-forest-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-forest-900/20 transition-colors"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              Subscribe Now
            </motion.a>
          </div>

          {/* Mobile toggle */}
          <button
            className={`md:hidden w-10 h-10 flex items-center justify-center rounded-xl transition-colors ${
              scrolled ? 'bg-forest-50 text-forest-700' : 'bg-white/15 text-white'
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white/97 backdrop-blur-2xl pt-24 px-6 md:hidden"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="font-display text-2xl font-bold text-forest-900 py-3.5 border-b border-forest-50 hover:text-forest-600 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#subscribe"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-6 bg-forest-700 text-white text-center py-4 rounded-2xl text-base font-bold shadow-xl"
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
