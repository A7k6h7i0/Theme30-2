import { LeafSVG, ShieldSVG, TruckSVG, AwardSVG, CowIcon } from './Icons';

const ITEMS = [
  { Icon: LeafSVG,    label: '100% Organic',         iconColor: '#4a9960' },
  { Icon: CowIcon,    label: 'A2 Gir Cow Milk',      iconColor: '#166534' },
  { Icon: TruckSVG,   label: 'Daily 5 AM Dispatch',  iconColor: '#4a9960' },
  { Icon: ShieldSVG,  label: 'FSSAI Certified',       iconColor: '#c9a84c' },
  { Icon: AwardSVG,   label: 'Award Winning Farm',    iconColor: '#c9a84c' },
  { Icon: LeafSVG,    label: 'Zero Preservatives',    iconColor: '#4a9960' },
  { Icon: TruckSVG,   label: 'Free Delivery',         iconColor: '#4a9960' },
  { Icon: ShieldSVG,  label: 'No Hormones Added',     iconColor: '#c9a84c' },
  { Icon: CowIcon,    label: 'Hand-Churned Bilona',   iconColor: '#166534' },
  { Icon: AwardSVG,   label: '#1 Rated Dairy 2024',   iconColor: '#c9a84c' },
];

const DOUBLED = [...ITEMS, ...ITEMS];

export default function MarqueeStrip() {
  return (
    <div className="relative overflow-hidden bg-forest-900 border-y border-forest-700/60 py-4 select-none">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-forest-900 to-transparent z-10 pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-forest-900 to-transparent z-10 pointer-events-none" />

      <div className="flex animate-marquee" style={{ width: 'max-content' }}>
        {DOUBLED.map(({ Icon, label, iconColor }, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-8 border-r border-forest-700/40 last:border-none flex-shrink-0"
          >
            <Icon className="w-5 h-5 flex-shrink-0" color={iconColor} />
            <span className="text-sm font-semibold text-white/70 whitespace-nowrap tracking-wide">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
