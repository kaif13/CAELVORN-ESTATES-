import { motion } from 'framer-motion';
import { fadeUp } from '../animations/variants';

export default function SectionHeader({ eyebrow, title, copy, align = 'left' }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {copy && <p className="mt-5 text-base leading-8 text-ice/62">{copy}</p>}
    </motion.div>
  );
}
