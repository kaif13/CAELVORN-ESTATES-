import SectionHeader from '../components/SectionHeader';

const quotes = [
  ['Their read on Dubai waterfront scarcity saved us months of noise.', 'Family Office Principal, Singapore'],
  ['CAELVORN understood the difference between spectacle and enduring value.', 'Technology Founder, London'],
  ['The process felt private, informed, and exceptionally controlled.', 'Investor, Miami'],
];

export default function Testimonials() {
  return (
    <section className="section-pad snap-start">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Client signal" title="Quiet outcomes for visible portfolios." />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {quotes.map(([quote, author]) => (
            <figure key={author} className="glass-panel p-7">
              <blockquote className="font-display text-2xl leading-snug text-white">“{quote}”</blockquote>
              <figcaption className="mt-8 text-xs uppercase tracking-[0.22em] text-cyan/70">{author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
