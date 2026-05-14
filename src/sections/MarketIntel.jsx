import { motion } from 'framer-motion';
import { FiActivity, FiArrowUpRight, FiClock, FiTrendingUp } from 'react-icons/fi';
import SectionHeader from '../components/SectionHeader';
import { fadeUp, staggerContainer } from '../animations/variants';

const signals = [
  {
    market: 'Dubai',
    metric: '+18%',
    label: 'Prime waterfront demand',
    note: 'Strong buyer pressure around canal, palm, and branded residence corridors.',
    icon: FiTrendingUp,
  },
  {
    market: 'Abu Dhabi',
    metric: '11',
    label: 'Private island mandates',
    note: 'Saadiyat and Nurai inventory remains tightly held by principal owners.',
    icon: FiActivity,
  },
  {
    market: 'Miami',
    metric: '72h',
    label: 'Average shortlist window',
    note: 'Bayfront estates are trading through relationship-led introductions.',
    icon: FiClock,
  },
];

export default function MarketIntel() {
  return (
    <section className="section-pad snap-start">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <SectionHeader
            eyebrow="Market intelligence"
            title="Cold data for warm capital."
            copy="Live-style market signals frame the portfolio as an investment-grade acquisition platform, not just a gallery of beautiful homes."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="grid gap-4 md:grid-cols-3"
          >
            {signals.map(({ market, metric, label, note, icon: Icon }) => (
              <motion.article key={market} variants={fadeUp} className="glass-panel group p-5">
                <div className="flex items-center justify-between">
                  <Icon className="text-2xl text-cyan" />
                  <FiArrowUpRight className="text-platinum transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan" />
                </div>
                <p className="mt-8 text-xs uppercase tracking-[0.26em] text-ice/45">{market}</p>
                <p className="mt-3 font-display text-5xl text-white">{metric}</p>
                <h3 className="mt-4 text-sm uppercase tracking-[0.2em] text-platinum">{label}</h3>
                <p className="mt-4 text-sm leading-7 text-ice/55">{note}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
