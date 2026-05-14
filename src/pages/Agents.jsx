import PageShell from '../components/PageShell';
import SectionHeader from '../components/SectionHeader';
import { agents } from '../data/agents';

export default function Agents() {
  return (
    <PageShell>
      <section className="page-hero">
        <SectionHeader
          eyebrow="Team"
          title="Principal-led advisors with private-market discipline."
          copy="Each advisor owns a narrow market lane and a quiet network of owners, architects, family offices, and legal desks."
        />
      </section>
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-4">
          {agents.map((agent) => (
            <article key={agent.name} className="group border border-white/10 bg-white/[0.045]">
              <div className="image-shell h-96">
                <img src={agent.image} alt={agent.name} className="premium-image grayscale transition duration-700 group-hover:grayscale-0" loading="lazy" />
              </div>
              <div className="p-6">
                <h2 className="font-display text-2xl text-white">{agent.name}</h2>
                <p className="mt-2 text-sm text-cyan/75">{agent.role}</p>
                <p className="mt-5 text-xs uppercase tracking-[0.22em] text-ice/45">{agent.market}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
