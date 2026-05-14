import { FiHome, FiLayers, FiNavigation, FiShield } from 'react-icons/fi';
import SectionHeader from '../components/SectionHeader';

const categories = [
  ['Sky Penthouses', 'Private elevators, skyline terraces, collector-level interiors.', FiLayers],
  ['Waterfront Estates', 'Yacht berths, beach edges, cinematic water-facing architecture.', FiNavigation],
  ['Capital Residences', 'London and city-core homes with liquidity and legacy appeal.', FiHome],
  ['Off-Market Assets', 'Quiet mandates protected by discretion and direct owner access.', FiShield],
];

export default function Categories() {
  return (
    <section className="section-pad snap-start bg-ice/[0.025]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Categories" title="Curated by lifestyle, scarcity, and capital behavior." />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categories.map(([title, copy, Icon]) => (
            <article key={title} className="glass-panel p-6 transition hover:border-cyan/35 hover:bg-cyan/[0.045]">
              <Icon className="text-3xl text-cyan" />
              <h3 className="mt-8 font-display text-2xl text-white">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-ice/58">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
