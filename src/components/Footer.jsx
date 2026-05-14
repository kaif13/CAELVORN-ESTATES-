import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-midnight px-5 py-14 sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <div>
          <p className="font-display text-3xl tracking-[0.22em] text-white">CAELVORN ESTATES</p>
          <p className="mt-5 max-w-xl text-sm leading-7 text-ice/62">
            Ultra-prime advisory for global investors acquiring architectural residences across Dubai,
            Abu Dhabi, Miami, and London.
          </p>
        </div>
        <div>
          <p className="footer-title">Markets</p>
          <div className="mt-4 grid gap-2 text-ice/60">
            <span>Dubai</span>
            <span>Abu Dhabi</span>
            <span>Miami</span>
            <span>London</span>
          </div>
        </div>
        <div>
          <p className="footer-title">Private Office</p>
          <a href="mailto:private@caelvornestates.com" className="mt-4 inline-flex items-center gap-2 text-platinum hover:text-white">
            private@caelvornestates.com <FiArrowUpRight />
          </a>
          <p className="mt-8 text-xs uppercase tracking-[0.28em] text-ice/40">© 2026 Caelvorn Estates</p>
        </div>
      </div>
    </footer>
  );
}
