import { motion } from 'framer-motion';
import { LeafSVG, PhoneSVG, MailSVG, MapPinSVG } from './Icons';

const LINKS = {
  Products: ['Fresh Milk', 'Curd & Paneer', 'Desi Ghee', 'White Butter', 'Seasonal', 'Gift Packs'],
  Company:  ['Our Farm', 'About Us', 'Blog', 'Careers', 'Press Kit', 'Contact'],
  Support:  ['FAQs', 'Delivery Info', 'Subscription Guide', 'Returns Policy', 'Privacy Policy', 'Terms'],
};

const SOCIALS = [
  {
    label: 'Instagram',
    hoverCls: 'hover:text-pink-400',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeLinecap="round" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    label: 'Facebook',
    hoverCls: 'hover:text-blue-400',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    label: 'Twitter / X',
    hoverCls: 'hover:text-sky-400',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M4 4l4.5 6.5L4 20h2l3.5-5 3.5 5h6l-4.5-6.5L19 4h-2l-3.5 5L10 4z"/>
      </svg>
    ),
  },
  {
    label: 'YouTube',
    hoverCls: 'hover:text-red-400',
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
        <polygon points="9.75,15.02 15.5,12 9.75,8.98" fill="white"/>
      </svg>
    ),
  },
];

function FooterSilhouette() {
  return (
    <svg viewBox="0 0 1440 100" fill="none" className="w-full block" preserveAspectRatio="none">
      <path d="M0 60 Q240 30 480 55 Q720 30 960 50 Q1200 30 1440 50 L1440 100 L0 100Z" fill="#0d2418" opacity="0.6"/>
      <path d="M0 75 Q240 50 480 70 Q720 45 960 65 Q1200 45 1440 65 L1440 100 L0 100Z" fill="#14311f"/>
      {/* Tree silhouettes */}
      {[80, 200, 400, 600, 800, 1000, 1200, 1360].map((x, i) => (
        <g key={i} transform={`translate(${x},${i % 2 === 0 ? 40 : 48})`}>
          <rect x="6" y="28" width="5" height="26" fill="#0d2418" rx="1.5"/>
          <ellipse cx="8.5" cy="18" rx="14" ry="18" fill="#14311f"/>
          <ellipse cx="0"   cy="26" rx="9"  ry="12" fill="#1a4327" opacity="0.8"/>
          <ellipse cx="17"  cy="24" rx="10" ry="13" fill="#14311f" opacity="0.8"/>
        </g>
      ))}
      {/* Stars */}
      {[120, 300, 500, 700, 900, 1100, 1300].map((x, i) => (
        <circle key={i} cx={x} cy={8 + i*3} r="1.2" fill="white" opacity="0.5"/>
      ))}
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-forest-950 text-white overflow-hidden">
      <FooterSilhouette />

      {/* CTA banner */}
      <div className="relative bg-forest-800 py-16 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, white 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center relative z-10"
        >
          <div className="w-14 h-14 bg-forest-600 rounded-2xl mx-auto flex items-center justify-center mb-5 shadow-lg">
            <LeafSVG className="w-7 h-7" color="white" />
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-black text-white mb-4">
            Ready for Fresh Dairy Every Morning?
          </h2>
          <p className="text-white/55 text-base mb-8 max-w-lg mx-auto">
            Join 12,000+ families who trust Farm Fresh for their daily dairy needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#subscribe"
              className="inline-flex items-center gap-2 bg-white text-forest-900 px-8 py-4 rounded-2xl font-bold text-sm shadow-2xl"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Start Free Trial
              <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3 8h10M9 4l4 4-4 4"/>
              </svg>
            </motion.a>
            <motion.a
              href="tel:+911234567890"
              className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white px-8 py-4 rounded-2xl font-bold text-sm"
              whileHover={{ scale: 1.05 }}
            >
              <PhoneSVG className="w-4 h-4" color="white" />
              Call Us Free
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Main footer */}
      <div className="bg-forest-950 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
            {/* Brand col */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-forest-700 rounded-2xl flex items-center justify-center shadow-lg">
                  <LeafSVG className="w-6 h-6" color="white" />
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-white">Farm Fresh</div>
                  <div className="text-[10px] text-forest-500 font-semibold tracking-[0.2em] uppercase mt-0.5">Organic Dairy</div>
                </div>
              </div>
              <p className="text-forest-500 text-sm leading-relaxed mb-6 max-w-xs">
                Pure, organic dairy delivered fresh from our farm every morning. No preservatives, no additives — just nature's best.
              </p>

              {/* Newsletter */}
              <div className="mb-6">
                <div className="text-sm font-semibold text-white/80 mb-3">Weekly Farm Updates</div>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="flex-1 bg-white/6 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-forest-500 transition-colors"
                  />
                  <motion.button
                    className="bg-forest-600 hover:bg-forest-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow-lg transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg viewBox="0 0 16 16" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M3 8h10M9 4l4 4-4 4"/>
                    </svg>
                  </motion.button>
                </div>
              </div>

              {/* Socials */}
              <div className="flex gap-2.5">
                {SOCIALS.map(s => (
                  <motion.a
                    key={s.label}
                    href="#"
                    className={`w-10 h-10 bg-white/5 border border-white/8 rounded-xl flex items-center justify-center text-white/45 ${s.hoverCls} transition-colors`}
                    whileHover={{ scale: 1.1, y: -2 }}
                    aria-label={s.label}
                  >
                    {s.svg}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Link cols */}
            {Object.entries(LINKS).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-semibold text-white/80 text-xs uppercase tracking-widest mb-5">{title}</h4>
                <ul className="space-y-3">
                  {links.map(link => (
                    <li key={link}>
                      <motion.a
                        href="#"
                        className="text-sm text-forest-500 hover:text-white/80 transition-colors flex items-center gap-2 group"
                        whileHover={{ x: 3 }}
                      >
                        <span className="w-1 h-1 rounded-full bg-forest-700 group-hover:bg-forest-400 transition-colors flex-shrink-0" />
                        {link}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact strip */}
          <div className="border-t border-white/6 pt-10 mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { Icon: PhoneSVG,  label: 'Call Us',       value: '+91 12345 67890',   sub: 'Mon–Sun, 6 AM – 8 PM' },
                { Icon: MailSVG,   label: 'Email',          value: 'hello@farmfresh.in', sub: 'Reply within 2 hours' },
                { Icon: MapPinSVG, label: 'Farm Location',  value: 'Deccan Foothills, KA', sub: 'Farm visits on Sundays' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-4 p-4 bg-white/4 border border-white/6 rounded-2xl"
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.07)' }}
                >
                  <div className="w-10 h-10 bg-forest-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.Icon className="w-4 h-4" color="#4a9960" />
                  </div>
                  <div>
                    <div className="text-xs text-forest-600 font-medium mb-0.5">{item.label}</div>
                    <div className="text-sm text-white font-semibold">{item.value}</div>
                    <div className="text-xs text-forest-600 mt-0.5">{item.sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-forest-600">© 2026 Farm Fresh Organic Dairy. All rights reserved.</div>
            <div className="flex items-center gap-2 text-xs text-forest-700">
              <span>Made with care for purity seekers everywhere</span>
            </div>
            <div className="flex gap-3">
              {['FSSAI', 'ISO 22000', 'Organic India'].map(cert => (
                <div key={cert} className="text-[10px] font-bold text-forest-600 border border-forest-800 rounded-lg px-2.5 py-1 tracking-wider">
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
