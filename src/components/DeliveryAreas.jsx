import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TruckSVG, MapPinSVG, ClockSVG, SearchSVG, ShieldSVG, LeafSVG, PhoneSVG } from './Icons';

const ZONES = [
  {
    id: 'north',
    name: 'North Zone',
    grad: 'from-forest-600 to-forest-700',
    lightBg: 'bg-forest-50',
    lightBorder: 'border-forest-200',
    dotColor: 'bg-forest-500',
    textCls: 'text-forest-700',
    activeBorderCls: 'border-forest-500',
    time: '5:30 – 6:00 AM',
    areas: ['Koramangala', 'Indiranagar', 'Whitefield', 'Marathahalli', 'Bellandur', 'HSR Layout', 'BTM Layout', 'Bommanahalli'],
  },
  {
    id: 'south',
    name: 'South Zone',
    grad: 'from-sky-600 to-blue-700',
    lightBg: 'bg-sky-50',
    lightBorder: 'border-sky-200',
    dotColor: 'bg-sky-500',
    textCls: 'text-sky-700',
    activeBorderCls: 'border-sky-500',
    time: '6:00 – 6:30 AM',
    areas: ['JP Nagar', 'Jayanagar', 'Banashankari', 'Kanakapura Road', 'Electronic City', 'Sarjapur Road', 'Begur', 'Arekere'],
  },
  {
    id: 'east',
    name: 'East Zone',
    grad: 'from-amber-600 to-orange-700',
    lightBg: 'bg-amber-50',
    lightBorder: 'border-amber-200',
    dotColor: 'bg-amber-500',
    textCls: 'text-amber-700',
    activeBorderCls: 'border-amber-500',
    time: '6:30 – 7:00 AM',
    areas: ['Yelahanka', 'Hebbal', 'Sahakarnagar', 'RT Nagar', 'Mathikere', 'Rajajinagar', 'Malleswaram', 'Vijayanagar'],
  },
  {
    id: 'west',
    name: 'West Zone',
    grad: 'from-violet-600 to-purple-700',
    lightBg: 'bg-violet-50',
    lightBorder: 'border-violet-200',
    dotColor: 'bg-violet-500',
    textCls: 'text-violet-700',
    activeBorderCls: 'border-violet-500',
    time: '7:00 – 7:30 AM',
    areas: ['KR Puram', 'Hoodi', 'ITPL', 'Banaswadi', 'Ramamurthy Nagar', 'Kalyan Nagar', 'HBR Layout', 'Kammanahalli'],
  },
];

const HOW_STEPS = [
  { step: '01', Icon: PhoneSVG,  iconColor: '#2e7d47', title: 'Choose Your Plan',     desc: 'Pick a subscription or custom order online.',           bg: 'bg-forest-50', border: 'border-forest-100' },
  { step: '02', Icon: LeafSVG,   iconColor: '#2e7d47', title: 'We Prepare at Night',  desc: 'Fresh milk is collected and pasteurized by midnight.',  bg: 'bg-sky-50',    border: 'border-sky-100' },
  { step: '03', Icon: TruckSVG,  iconColor: '#f59e0b', title: '4 AM Dispatch',        desc: 'Our refrigerated vans set off before sunrise.',         bg: 'bg-amber-50',  border: 'border-amber-100' },
  { step: '04', Icon: MapPinSVG, iconColor: '#2e7d47', title: 'At Your Door by 7 AM', desc: 'Fresh dairy waiting at your door, every single morning.', bg: 'bg-green-50',  border: 'border-green-100' },
];

export default function DeliveryAreas() {
  const [activeZone, setActiveZone] = useState('north');
  const [search, setSearch] = useState('');
  const [result, setResult] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const zone = ZONES.find(z => z.id === activeZone);

  const handleSearch = e => {
    const val = e.target.value;
    setSearch(val);
    if (!val.trim()) { setResult(null); return; }
    const found = ZONES.flatMap(z => z.areas.map(a => ({ area: a, zone: z }))).find(
      item => item.area.toLowerCase().includes(val.toLowerCase())
    );
    setResult(found || 'not-found');
  };

  return (
    <section id="delivery" className="section-pad relative overflow-hidden bg-white">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-forest-50/80 rounded-full blur-3xl pointer-events-none -translate-x-1/2" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-ivory-100/80 rounded-full blur-3xl pointer-events-none translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 bg-forest-50 border border-forest-200 rounded-full px-4 py-2 mb-6">
            <TruckSVG className="w-4 h-4" color="#26663c" />
            <span className="text-sm font-semibold text-forest-700">50+ Delivery Areas</span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-black text-forest-900 mb-4">
            Fresh Delivery <span className="text-gradient-green">Near You</span>
          </h2>
          <p className="text-lg text-forest-700/60 max-w-xl mx-auto">
            Check if we deliver to your area and start your fresh dairy journey today.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-lg mx-auto mb-14"
        >
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2">
              <SearchSVG className="w-5 h-5" color="#4a9960" />
            </div>
            <input
              type="text"
              placeholder="Search your area (e.g. Koramangala)"
              value={search}
              onChange={handleSearch}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-forest-100 focus:border-forest-400 outline-none text-forest-900 placeholder-forest-400/50 bg-white shadow-lg shadow-forest-900/5 transition-all text-sm font-medium"
            />
          </div>

          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                className="mt-3"
              >
                {result === 'not-found' ? (
                  <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                    <ShieldSVG className="w-5 h-5" color="#d97706" />
                    <div>
                      <div className="text-sm font-semibold text-amber-800">Area not found yet</div>
                      <div className="text-xs text-amber-600">We're expanding. Leave your pincode and we'll notify you.</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 bg-forest-50 border border-forest-200 rounded-xl px-4 py-3">
                    <div className="w-5 h-5 bg-forest-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none">
                        <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-forest-900">
                        We deliver to <strong>{result.area}</strong>
                      </div>
                      <div className="text-xs text-forest-600">{result.zone.name} · Delivery by {result.zone.time}</div>
                    </div>
                    <motion.a
                      href="#subscribe"
                      className="ml-auto bg-forest-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg"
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

        {/* Map + zones */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
          {/* SVG map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-forest-50 border border-forest-100 rounded-3xl overflow-hidden p-8 min-h-[400px] flex items-center justify-center shadow-xl relative">
              <svg viewBox="0 0 400 350" className="w-full max-w-sm" fill="none">
                {/* Roads */}
                <path d="M200 0 L200 350" stroke="#d1d5db" strokeWidth="5" opacity="0.6"/>
                <path d="M0 175 L400 175" stroke="#d1d5db" strokeWidth="5" opacity="0.6"/>
                <path d="M0 88 Q200 80 400 88" stroke="#e5e7eb" strokeWidth="3" opacity="0.5"/>
                <path d="M0 262 Q200 270 400 262" stroke="#e5e7eb" strokeWidth="3" opacity="0.5"/>
                <path d="M88 0 Q82 175 88 350" stroke="#e5e7eb" strokeWidth="3" opacity="0.5"/>
                <path d="M312 0 Q318 175 312 350" stroke="#e5e7eb" strokeWidth="3" opacity="0.5"/>

                {/* Zone blocks */}
                {[
                  { id: 'north', x: 14, y: 14, w: 172, h: 157, cx: 100, cy: 88,  label: 'North', fillA: '#16a34a', fillI: '#f0fdf4' },
                  { id: 'south', x: 214, y: 14, w: 172, h: 157, cx: 300, cy: 88,  label: 'South', fillA: '#0284c7', fillI: '#f0f9ff' },
                  { id: 'east',  x: 14, y: 179, w: 172, h: 157, cx: 100, cy: 257, label: 'East',  fillA: '#d97706', fillI: '#fffbeb' },
                  { id: 'west',  x: 214, y: 179, w: 172, h: 157, cx: 300, cy: 257, label: 'West',  fillA: '#7c3aed', fillI: '#f5f3ff' },
                ].map(q => (
                  <g key={q.id} onClick={() => setActiveZone(q.id)} style={{ cursor: 'pointer' }}>
                    <motion.rect
                      x={q.x} y={q.y} width={q.w} height={q.h} rx="14"
                      fill={activeZone === q.id ? q.fillA : q.fillI}
                      opacity={activeZone === q.id ? 0.88 : 0.55}
                      stroke={activeZone === q.id ? q.fillA : '#e5e7eb'}
                      strokeWidth="1.5"
                      animate={{ fill: activeZone === q.id ? q.fillA : q.fillI }}
                      transition={{ duration: 0.3 }}
                    />
                    <text x={q.cx} y={q.cy - 10} textAnchor="middle" fontSize="13" fontWeight="700"
                      fill={activeZone === q.id ? 'white' : '#6b7280'}>
                      {q.label}
                    </text>
                    {activeZone === q.id && (
                      <motion.circle
                        cx={q.cx} cy={q.cy + 12} r="5"
                        fill="white" opacity="0.9"
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ duration: 1.4, repeat: Infinity }}
                      />
                    )}
                  </g>
                ))}

                {/* Center hub */}
                <circle cx="200" cy="175" r="22" fill="white" stroke="#d1d5db" strokeWidth="2"/>
                <text x="200" y="170" textAnchor="middle" fontSize="7" fontWeight="700" fill="#374151">Farm</text>
                <text x="200" y="180" textAnchor="middle" fontSize="7" fontWeight="700" fill="#374151">Fresh</text>
              </svg>

              {/* Active zone time badge */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeZone}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute bottom-5 left-5 right-5"
                >
                  <div className={`bg-gradient-to-r ${zone.grad} text-white rounded-2xl px-5 py-3.5 flex items-center gap-3 shadow-xl`}>
                    <ClockSVG className="w-5 h-5" color="white" />
                    <div>
                      <div className="font-bold text-sm">{zone.name}</div>
                      <div className="text-xs text-white/70">{zone.time}</div>
                    </div>
                    <div className="ml-auto">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Zone selector + areas */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <div className="grid grid-cols-2 gap-3">
              {ZONES.map(z => (
                <motion.button
                  key={z.id}
                  onClick={() => setActiveZone(z.id)}
                  className={`p-4 rounded-2xl border-2 text-left transition-all ${
                    activeZone === z.id
                      ? `bg-gradient-to-br ${z.grad} border-transparent text-white`
                      : `${z.lightBg} ${z.lightBorder} ${z.textCls}`
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="font-semibold text-sm">{z.name}</div>
                  <div className={`text-xs mt-0.5 flex items-center gap-1 ${activeZone === z.id ? 'text-white/65' : 'text-forest-500'}`}>
                    <ClockSVG className="w-3 h-3" color="currentColor" />
                    {z.time}
                  </div>
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeZone}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0 }}
                className={`border-2 rounded-2xl p-5 ${zone.lightBg} ${zone.lightBorder}`}
              >
                <div className="flex items-center gap-2 mb-4">
                  <MapPinSVG className="w-4 h-4" color="#26663c" />
                  <span className="font-bold text-forest-900 text-sm">{zone.name} — Coverage Areas</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {zone.areas.map((area, i) => (
                    <motion.div
                      key={area}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="flex items-center gap-2"
                    >
                      <div className={`w-1.5 h-1.5 rounded-full ${zone.dotColor} flex-shrink-0`} />
                      <span className="text-sm text-forest-800 font-medium">{area}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-forest-200/60 text-xs text-forest-500 flex items-center gap-2">
                  <LeafSVG className="w-3.5 h-3.5" color="#4a9960" />
                  +4 more areas in this zone — expanding monthly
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
                className={`relative rounded-2xl p-6 border ${step.bg} ${step.border} shadow-md text-center group`}
                whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(20,49,31,0.1)' }}
              >
                {i < HOW_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-full w-6 h-px bg-forest-200 z-0" />
                )}
                <div className="w-14 h-14 bg-white rounded-2xl shadow-sm mx-auto mb-4 flex items-center justify-center border border-white">
                  <step.Icon className="w-6 h-6" color={step.iconColor} />
                </div>
                <div className="font-display font-black text-xs text-forest-400 mb-2 tracking-widest">STEP {step.step}</div>
                <h4 className="font-display text-sm font-bold text-forest-900 mb-2">{step.title}</h4>
                <p className="text-xs text-forest-600/70 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
