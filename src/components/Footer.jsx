import { motion } from 'framer-motion';
import { Leaf, Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

const LINKS = {
  Products: ['Fresh Milk', 'Curd & Paneer', 'Desi Ghee', 'White Butter', 'Seasonal', 'Gift Packs'],
  Company: ['Our Farm', 'About Us', 'Blog', 'Careers', 'Press Kit', 'Contact'],
  Support: ['FAQs', 'Delivery Info', 'Subscription Guide', 'Returns Policy', 'Privacy Policy', 'Terms'],
};

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeLinecap="round" strokeWidth="2" />
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const TwitterIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M4 4l4.5 6.5L4 20h2l3.5-5 3.5 5h6l-4.5-6.5L19 4h-2l-3.5 5L10 4z" />
  </svg>
);
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="white" />
  </svg>
);

const SOCIALS = [
  { Icon: InstagramIcon, label: 'Instagram', color: 'hover:text-pink-400' },
  { Icon: FacebookIcon, label: 'Facebook', color: 'hover:text-blue-400' },
  { Icon: TwitterIcon, label: 'Twitter', color: 'hover:text-sky-400' },
  { Icon: YoutubeIcon, label: 'YouTube', color: 'hover:text-red-400' },
];

function FooterFarmScene() {
  return (
    <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <path d="M0 80 Q180 50 360 70 Q540 50 720 65 Q900 50 1080 70 Q1260 55 1440 65 L1440 120 L0 120Z" fill="#052e16" opacity="0.5" />
      <path d="M0 95 Q180 75 360 90 Q540 70 720 85 Q900 70 1080 88 Q1260 75 1440 85 L1440 120 L0 120Z" fill="#14532d" />

      {/* Silhouette trees */}
      {[100, 280, 500, 720, 950, 1180, 1350].map((x, i) => (
        <g key={i} transform={`translate(${x}, ${i % 2 === 0 ? 55 : 62})`}>
          <rect x="8" y="30" width="6" height="30" fill="#052e16" rx="2" />
          <circle cx="11" cy="20" r="18" fill="#14532d" />
          <circle cx="0" cy="28" r="12" fill="#166534" />
          <circle cx="22" cy="27" r="13" fill="#166534" />
        </g>
      ))}

      {/* Stars */}
      {[200, 400, 600, 800, 1000, 1200, 1400].map((x, i) => (
        <circle key={i} cx={x} cy={10 + i * 3} r="1.5" fill="white" opacity="0.6" />
      ))}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-forest-950 text-white overflow-hidden">
      {/* Farm silhouette scene */}
      <FooterFarmScene />

      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-forest-700 via-forest-600 to-forest-700 py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, white 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }} />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6 text-center relative z-10"
        >
          <div className="text-4xl mb-4">🥛</div>
          <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-4">
            Ready for Fresh Dairy Every Morning?
          </h2>
          <p className="text-white/70 text-lg mb-8">
            Join 12,000+ families who trust Farm Fresh for their daily dairy needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#subscribe"
              className="inline-flex items-center gap-2 bg-white text-forest-800 px-8 py-4 rounded-2xl font-bold text-sm shadow-2xl"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              href="tel:+911234567890"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-8 py-4 rounded-2xl font-bold text-sm"
              whileHover={{ scale: 1.05 }}
            >
              <Phone className="w-4 h-4" />
              Call Us Free
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Main footer */}
      <div className="bg-forest-950 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-forest-400 to-forest-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-white">Farm Fresh</div>
                  <div className="text-xs text-forest-400 font-medium tracking-wider uppercase">Organic Dairy</div>
                </div>
              </div>
              <p className="text-forest-400 text-sm leading-relaxed mb-6 max-w-xs">
                Pure, organic dairy delivered fresh from our farm to your doorstep every morning. No preservatives, no additives — just nature's best.
              </p>

              {/* Newsletter */}
              <div className="mb-6">
                <div className="text-sm font-semibold text-white mb-3">Get Weekly Farm Updates</div>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 bg-white/10 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-forest-400 transition-colors"
                  />
                  <motion.button
                    className="bg-gradient-to-r from-forest-500 to-forest-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>

              {/* Socials */}
              <div className="flex gap-3">
                {SOCIALS.map((social) => (
                  <motion.a
                    key={social.label}
                    href="#"
                    className={`w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white/60 ${social.color} transition-colors`}
                    whileHover={{ scale: 1.1, y: -2 }}
                    aria-label={social.label}
                  >
                    <social.Icon />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(LINKS).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-semibold text-white text-sm uppercase tracking-widest mb-5">{title}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <motion.a
                        href="#"
                        className="text-sm text-forest-400 hover:text-white transition-colors duration-200 flex items-center gap-1.5 group"
                        whileHover={{ x: 3 }}
                      >
                        <span className="w-1 h-1 rounded-full bg-forest-600 group-hover:bg-forest-400 transition-colors" />
                        {link}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact strip */}
          <div className="border-t border-white/10 pt-10 mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: Phone, label: 'Call Us', value: '+91 12345 67890', sub: 'Mon-Sun, 6 AM – 8 PM' },
                { icon: Mail, label: 'Email', value: 'hello@farmfresh.in', sub: 'We reply within 2 hours' },
                { icon: MapPin, label: 'Farm Location', value: 'Deccan Foothills, KA', sub: 'Farm visits on Sundays' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl"
                  whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.08)' }}
                >
                  <div className="w-10 h-10 bg-forest-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-forest-400" />
                  </div>
                  <div>
                    <div className="text-xs text-forest-500 font-medium mb-0.5">{item.label}</div>
                    <div className="text-sm text-white font-semibold">{item.value}</div>
                    <div className="text-xs text-forest-500 mt-0.5">{item.sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-forest-500">
              © 2026 Farm Fresh Organic Dairy. All rights reserved.
            </div>
            <div className="flex items-center gap-2 text-xs text-forest-500">
              <span>Made with</span>
              <span className="text-red-400">♥</span>
              <span>for purity seekers everywhere</span>
            </div>
            <div className="flex gap-4">
              {['FSSAI', 'ISO', 'Organic India'].map((cert) => (
                <div key={cert} className="text-xs font-bold text-forest-600 border border-forest-800 rounded px-2 py-1">
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
