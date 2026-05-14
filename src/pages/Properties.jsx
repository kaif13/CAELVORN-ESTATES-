import { useMemo, useState } from 'react';
import { FiRefreshCw, FiSearch, FiSliders } from 'react-icons/fi';
import PageShell from '../components/PageShell';
import PropertyCard from '../components/PropertyCard';
import SectionHeader from '../components/SectionHeader';
import { categories, cities, properties } from '../data/properties';

export default function Properties() {
  const [city, setCity] = useState('All');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return properties.filter((property) => {
      const matchesCity = city === 'All' || property.city === city;
      const matchesCategory = category === 'All' || property.category === category;
      const matchesQuery = `${property.title} ${property.location} ${property.summary}`
        .toLowerCase()
        .includes(query.toLowerCase());
      return matchesCity && matchesCategory && matchesQuery;
    });
  }, [city, category, query]);

  const resetFilters = () => {
    setCity('All');
    setCategory('All');
    setQuery('');
  };

  return (
    <PageShell>
      <section className="page-hero">
        <SectionHeader
          eyebrow="Portfolio"
          title="Search the cold edge of global prime residential property."
          copy="Filter a cinematic portfolio of penthouses, villas, estates, and townhouses across four capital markets."
        />
      </section>

      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="glass-panel grid gap-4 p-4 lg:grid-cols-[1fr_auto_auto]">
            <label className="flex items-center gap-3 px-2 text-ice/60">
              <FiSearch className="text-cyan" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="w-full bg-transparent py-3 text-white outline-none placeholder:text-ice/35" placeholder="Search by city, view, lifestyle..." aria-label="Search properties" />
            </label>
            <select value={city} onChange={(event) => setCity(event.target.value)} className="select-field" aria-label="Filter by city">
              {cities.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={category} onChange={(event) => setCategory(event.target.value)} className="select-field" aria-label="Filter by category">
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="mt-8 flex items-center gap-3 text-sm uppercase tracking-[0.22em] text-ice/45">
            <FiSliders className="text-cyan" /> {filtered.length} private assets matched
          </div>
          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {filtered.map((property) => (
                <PropertyCard key={property.id} property={property} compact />
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-white/10 bg-white/[0.035] p-10 text-center">
              <p className="font-display text-3xl text-white">No public matches found.</p>
              <p className="mx-auto mt-4 max-w-xl leading-7 text-ice/58">
                The best assets are often invisible. Reset the filters or contact the private desk for an off-market search.
              </p>
              <button type="button" onClick={resetFilters} className="btn-secondary mx-auto mt-7">
                <FiRefreshCw /> Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
