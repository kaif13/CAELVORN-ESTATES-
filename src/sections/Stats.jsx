import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { fadeUp, staggerContainer } from '../animations/variants';

const stats = [
  ['4', 'Prime global markets'],
  ['$9.8B+', 'Advised transaction value'],
  ['37', 'Private mandates active'],
  ['18 min', 'Average investor response time'],
];

export default function Stats() {
  return (
    <section className="section-pad snap-start bg-ice/[0.025]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Investor intelligence"
          title="Built for buyers who make decisions before the market hears a whisper."
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-4"
        >
          {stats.map(([value, label]) => (
            <motion.div key={label} variants={fadeUp} className="bg-midnight/95 p-8">
              <p className="font-display text-5xl text-platinum">{value}</p>
              <p className="mt-4 text-sm uppercase tracking-[0.22em] text-ice/50">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
