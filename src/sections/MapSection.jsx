import { properties } from '../data/properties';
import SectionHeader from '../components/SectionHeader';

export default function MapSection() {
  return (
    <section className="section-pad snap-start bg-ice/[0.025]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Global map" title="Four markets. One private acquisition desk." />
        <div className="relative mt-12 min-h-[32rem] overflow-hidden border border-white/10 bg-[radial-gradient(circle_at_50%_50%,rgba(125,211,252,0.18),transparent_32%),linear-gradient(135deg,#071326,#0b1020)] p-6">
          <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(255,255,255,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.08)_1px,transparent_1px)] [background-size:42px_42px]" />
          {properties.slice(0, 4).map((property) => (
            <div
              key={property.id}
              className="group absolute"
              style={{ left: property.coordinates.x, top: property.coordinates.y }}
            >
              <span className="block h-4 w-4 rounded-full border border-cyan bg-cyan/30 shadow-cyan" />
              <div className="pointer-events-none absolute left-5 top-1/2 w-56 -translate-y-1/2 border border-white/10 bg-midnight/90 p-3 opacity-0 backdrop-blur transition group-hover:opacity-100">
                <p className="font-display text-lg text-white">{property.city}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-ice/50">{property.title}</p>
              </div>
            </div>
          ))}
          <div className="absolute bottom-6 left-6 max-w-sm text-sm leading-7 text-ice/56">
            Live-style intelligence interface for active mandates, buyer demand, and off-market pressure.
          </div>
        </div>
      </div>
    </section>
  );
}
