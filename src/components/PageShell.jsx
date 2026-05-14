import { motion } from 'framer-motion';
import { pageTransition } from '../animations/variants';

export default function PageShell({ children }) {
  return (
    <motion.main variants={pageTransition} initial="initial" animate="animate" exit="exit">
      {children}
    </motion.main>
  );
}
