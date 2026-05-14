import PropertyCard from '../components/PropertyCard';
import SectionHeader from '../components/SectionHeader';
import { properties } from '../data/properties';

export default function PropertyShowcase() {
  const showcase = properties.slice(0, 3);

  return (
    <section className="section-pad snap-start">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Portfolio"
          title="A disciplined edit of residences with architectural gravity."
          copy="Every asset is selected for location strength, scarcity, privacy, and long-term global buyer appeal."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {showcase.map((property) => (
            <PropertyCard key={property.id} property={property} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
