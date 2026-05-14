import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1250);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7 } }}
          className="fixed inset-0 z-[100] grid place-items-center bg-midnight"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="whitespace-nowrap px-5 text-center font-display text-[1.35rem] tracking-[0.18em] text-white sm:text-3xl sm:tracking-[0.34em]"
          >
            CAELVORN ESTATES
          </motion.div>
          <div className="absolute bottom-16 h-px w-56 overflow-hidden bg-white/10">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.1, ease: 'easeInOut', repeat: Infinity }}
              className="h-full w-1/2 bg-cyan"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
