import { FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="px-5 py-24 sm:px-8">
      <div className="mx-auto overflow-hidden border border-cyan/20 bg-[radial-gradient(circle_at_80%_20%,rgba(125,211,252,0.22),transparent_32%),linear-gradient(135deg,rgba(15,23,42,0.95),rgba(5,10,24,1))] p-8 sm:p-12 lg:p-16">
        <p className="eyebrow">Private mandate</p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 className="max-w-4xl font-display text-4xl leading-tight text-white sm:text-6xl">
            Brief us once. Receive only the homes worth crossing continents for.
          </h2>
          <Link to="/contact" className="btn-primary">
            Start Brief <FiArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
