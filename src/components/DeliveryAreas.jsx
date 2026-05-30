import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Clock, Truck, CheckCircle, Search, ChevronDown } from 'lucide-react';

const ZONES = [
  {
    id: 'north',
    name: 'North Zone',
    color: 'from-forest-500 to-forest-600',
    lightColor: 'bg-forest-50 border-forest-200',
    dotColor: 'bg-forest-500',
    time: '5:30 – 6:00 AM',
    areas: ['Koramangala', 'Indiranagar', 'Whitefield', 'Marathahalli', 'Bellandur', 'HSR Layout', 'BTM Layout', 'Bommanahalli'],
  },
  {
    id: 'south',
    name: 'South Zone',
    color: 'from-sky-500 to-blue-600',
    lightColor: 'bg-sky-50 border-sky-200',
    dotColor: 'bg-sky-500',
    time: '6:00 – 6:30 AM',
    areas: ['JP Nagar', 'Jayanagar', 'Banashankari', 'Kanakapura Road', 'Electronic City', 'Sarjapur Road', 'Begur', 'Arekere'],
  },
  {
    id: 'east',
    name: 'East Zone',
    color: 'from-earth-500 to-earth-600',
    lightColor: 'bg-earth-50 border-earth-200',
    dotColor: 'bg-earth-500',
    time: '6:30 – 7:00 AM',
    areas: ['Yelahanka', 'Hebbal', 'Sahakarnagar', 'RT Nagar', 'Mathikere', 'Rajajinagar', 'Malleswaram', 'Vijayanagar'],
  },
  {
    id: 'west',
    name: 'West Zone',
    color: 'from-violet-500 to-purple-600',
    lightColor: 'bg-violet-50 border-violet-200',
    dotColor: 'bg-violet-500',
    time: '7:00 – 7:30 AM',
    areas: ['KR Puram', 'Hoodi', 'ITPL', 'Banaswadi', 'Ramamurthy Nagar', 'Kalyan Nagar', 'HBR Layout', 'Kammanahalli'],
  },
];

const HOW_STEPS = [
  { step: '01', emoji: '📱', title: 'Choose Your Plan', desc: 'Pick a subscription or custom order online.', color: 'from-forest-400 to-forest-600' },
  { step: '02', emoji: '🌙', title: 'We Prepare at Night', desc: 'Fresh milk is collected and pasteurized by midnight.', color: 'from-sky-400 to-blue-600' },
  { step: '03', emoji: '🌅', title: '4 AM Dispatch', desc: 'Our refrigerated vans set off before sunrise.', color: 'from-amber-400 to-orange-500' },
  { step: '04', emoji: '🏡', title: 'At Your Door by 7 AM', desc: 'Fresh dairy waiting at your door, every morning.', color: 'from-earth-400 to-earth-600' },
];

export default function DeliveryAreas() {
  const [activeZone, setActiveZone] = useState('north');
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const zone = ZONES.find(z => z.id === activeZone);

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchTerm(val);
    if (!val.trim()) { setSearchResult(null); return; }
    const found = ZONES.flatMap(z => z.areas.map(a => ({ area: a, zone: z }))).find(
      item => item.area.toLowerCase().includes(val.toLowerCase())
    );
    setSearchResult(found || 'not-found');
  };

  return (
    <section id="delivery" className="py-24 md:py-32 relative overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-forest-50 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cream-100 rounded-full blur-3xl opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-forest-50 border border-forest-200 rounded-full px-4 py-2 mb-6">
            <Truck className="w-4 h-4 text-forest-600" />
            <span className="text-sm font-semibold text-forest-700">50+ Delivery Areas</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-forest-900 mb-4">
            Fresh Delivery <span className="text-gradient-green">Near You</span>
          </h2>
          <p className="text-lg text-forest-700/70 max-w-2xl mx-auto">
            We cover 50+ areas across the city. Check if we deliver to your area and start your fresh dairy journey today.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-lg mx-auto mb-16"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-forest-400" />
            <input
              type="text"
              placeholder="Search your area (e.g. Koramangala)"
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-forest-100 focus:border-forest-400 outline-none text-forest-900 placeholder-forest-400/60 bg-white shadow-lg shadow-forest-900/5 transition-all text-sm font-medium"
            />
          </div>

          <AnimatePresence>
            {searchResult && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                className="mt-3"
              >
                {searchResult === 'not-found' ? (
                  <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                    <span className="text-amber-500 text-lg">⚠️</span>
                    <div>
                      <div className="text-sm font-semibold text-amber-800">Area not found yet</div>
                      <div className="text-xs text-amber-600">We're expanding! Leave your pincode and we'll notify you.</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 bg-forest-50 border border-forest-200 rounded-xl px-4 py-3">
                    <CheckCircle className="w-5 h-5 text-forest-600 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-forest-900">
                        🎉 We deliver to <strong>{searchResult.area}</strong>!
                      </div>
                      <div className="text-xs text-forest-600">
                        {searchResult.zone.name} · Delivery by {searchResult.zone.time}
                      </div>
                    </div>
                    <motion.a
                      href="#subscribe"
                      className="ml-auto bg-forest-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg"
                      whileHover={{ scale: 1.05 }}
                    >
                      Subscribe
                    </motion.a>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Zone tabs + areas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
          {/* Map visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div className="relative bg-forest-50 border border-forest-100 rounded-3xl overflow-hidden p-8 min-h-[400px] flex items-center justify-center shadow-xl">
              {/* Abstract city map visual */}
              <svg viewBox="0 0 400 350" className="w-full max-w-sm" fill="none">
                {/* Roads */}
                <path d="M200 0 L200 350" stroke="#d1d5db" strokeWidth="6" />
                <path d="M0 175 L400 175" stroke="#d1d5db" strokeWidth="6" />
                <path d="M0 80 Q100 80 200 90 Q300 100 400 80" stroke="#e5e7eb" strokeWidth="4" />
                <path d="M0 270 Q100 260 200 270 Q300 280 400 270" stroke="#e5e7eb" strokeWidth="4" />
                <path d="M80 0 Q85 90 90 175 Q95 260 80 350" stroke="#e5e7eb" strokeWidth="4" />
                <path d="M310 0 Q315 90 310 175 Q305 260 320 350" stroke="#e5e7eb" strokeWidth="4" />

                {/* Zone quadrants */}
                {[
                  { x: 15, y: 15, w: 170, h: 155, zone: 'north', label: 'North', cx: 100, cy: 88 },
                  { x: 215, y: 15, w: 170, h: 155, zone: 'south', label: 'South', cx: 300, cy: 88 },
                  { x: 15, y: 185, w: 170, h: 150, zone: 'east', label: 'East', cx: 100, cy: 260 },
                  { x: 215, y: 185, w: 170, h: 150, zone: 'west', label: 'West', cx: 300, cy: 260 },
                ].map((q) => (
                  <g key={q.zone} onClick={() => setActiveZone(q.zone)} style={{ cursor: 'pointer' }}>
                    <motion.rect
                      x={q.x} y={q.y} width={q.w} height={q.h} rx="12"
                      fill={activeZone === q.zone ? (
                        q.zone === 'north' ? '#16a34a' :
                        q.zone === 'south' ? '#0284c7' :
                        q.zone === 'east' ? '#c2410c' : '#7c3aed'
                      ) : '#f3f4f6'}
                      opacity={activeZone === q.zone ? 0.85 : 0.5}
                      animate={{ opacity: activeZone === q.zone ? 0.85 : 0.5 }}
                      transition={{ duration: 0.3 }}
                    />
                    <text x={q.cx} y={q.cy - 10} textAnchor="middle" fontSize="13" fontWeight="bold"
                      fill={activeZone === q.zone ? 'white' : '#6b7280'}>
                      {q.label}
                    </text>
                    {activeZone === q.zone && (
                      <motion.circle
                        cx={q.cx} cy={q.cy + 10} r="6"
                        fill="white" opacity="0.9"
                        animate={{ scale: [1, 1.4, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </g>
                ))}

                {/* Center circle */}
                <circle cx="200" cy="175" r="20" fill="white" stroke="#d1d5db" strokeWidth="2" />
                <text x="200" y="171" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#374151">Farm</text>
                <text x="200" y="181" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#374151">Fresh</text>
              </svg>

              {/* Zone delivery time badge */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeZone}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute bottom-6 left-6 right-6"
                >
                  <div className={`bg-gradient-to-r ${zone.color} text-white rounded-2xl px-5 py-3 flex items-center gap-3 shadow-xl`}>
                    <Clock className="w-5 h-5 flex-shrink-0" />
                    <div>
                      <div className="font-bold text-sm">{zone.name} Delivery</div>
                      <div className="text-xs text-white/80">{zone.time}</div>
                    </div>
                    <div className="ml-auto font-display font-black text-lg">✓</div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Zone picker + areas */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            {/* Zone tabs */}
            <div className="grid grid-cols-2 gap-3">
              {ZONES.map((z) => (
                <motion.button
                  key={z.id}
                  onClick={() => setActiveZone(z.id)}
                  className={`relative p-4 rounded-2xl border-2 text-left transition-all ${
                    activeZone === z.id ? `bg-gradient-to-br ${z.color} border-transparent text-white` : `${z.lightColor} text-forest-800`
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="font-semibold text-sm">{z.name}</div>
                  <div className={`text-xs mt-0.5 ${activeZone === z.id ? 'text-white/70' : 'text-forest-500'}`}>
                    <Clock className="inline w-3 h-3 mr-1" />{z.time}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Area list */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeZone}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className={`border-2 rounded-2xl p-5 ${zone.lightColor}`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-4 h-4 text-forest-600" />
                  <span className="font-bold text-forest-900 text-sm">{zone.name} Coverage Areas</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {zone.areas.map((area, i) => (
                    <motion.div
                      key={area}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-2"
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${zone.dotColor} flex-shrink-0`} />
                      <span className="text-sm text-forest-800 font-medium">{area}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-forest-200/60 flex items-center gap-2 text-xs text-forest-600">
                  <CheckCircle className="w-4 h-4 text-forest-500" />
                  + 4 more areas in this zone · expanding monthly
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* How it works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="font-display text-3xl font-bold text-center text-forest-900 mb-10">
            How Delivery <span className="text-gradient-green">Works</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_STEPS.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative group"
                whileHover={{ y: -4 }}
              >
                {/* Connector line */}
                {i < HOW_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-forest-200 to-transparent z-0 -translate-y-1/2" />
                )}

                <div className="relative z-10 bg-white border border-forest-100 rounded-2xl p-6 shadow-lg shadow-forest-900/5 text-center group-hover:shadow-xl transition-shadow">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} mx-auto mb-4 flex items-center justify-center text-3xl shadow-lg`}>
                    {step.emoji}
                  </div>
                  <div className="font-display font-black text-xs text-forest-400 mb-2 tracking-widest">STEP {step.step}</div>
                  <h4 className="font-display text-base font-bold text-forest-900 mb-2">{step.title}</h4>
                  <p className="text-sm text-forest-600/80 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
