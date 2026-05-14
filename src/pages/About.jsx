import PageShell from '../components/PageShell';
import SectionHeader from '../components/SectionHeader';
import CTA from '../sections/CTA';

export default function About() {
  return (
    <PageShell>
      <section className="page-hero">
        <SectionHeader
          eyebrow="Agency"
          title="A private office for buyers who treat homes as architecture, strategy, and signal."
          copy="CAELVORN ESTATES operates at the intersection of ultra-prime real estate, capital advisory, and cultural taste."
        />
      </section>
      <section className="section-pad bg-ice/[0.025]">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-3">
          {['Discretion', 'Precision', 'Taste'].map((title) => (
            <article key={title} className="glass-panel p-8">
              <h2 className="font-display text-3xl text-white">{title}</h2>
              <p className="mt-5 leading-8 text-ice/62">
                We combine owner access, market timing, and design fluency to protect both capital and identity.
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow">Operating philosophy</p>
          <p className="mt-6 font-display text-4xl leading-tight text-white sm:text-5xl">
            Luxury is not decoration. It is control: of access, light, silence, arrival, security, service, and exit value.
          </p>
        </div>
      </section>
      <CTA />
    </PageShell>
  );
}
