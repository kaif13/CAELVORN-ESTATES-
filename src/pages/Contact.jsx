import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import PageShell from '../components/PageShell';
import SectionHeader from '../components/SectionHeader';

export default function Contact() {
  return (
    <PageShell>
      <section className="page-hero">
        <SectionHeader
          eyebrow="Contact"
          title="Begin with a private brief. We will return with signal, not noise."
          copy="Share your target market, budget, privacy requirements, and timeline. A senior advisor will respond directly."
        />
      </section>
      <section className="px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="glass-panel h-fit p-7">
            <div className="space-y-6 text-ice/70">
              <p className="flex items-center gap-3"><FiMail className="text-cyan" /> private@caelvornestates.com</p>
              <p className="flex items-center gap-3"><FiPhone className="text-cyan" /> +971 50 000 0000</p>
              <p className="flex items-center gap-3"><FiMapPin className="text-cyan" /> Dubai | London | Miami</p>
            </div>
          </aside>
          <form className="glass-panel grid gap-5 p-6">
            <div className="grid gap-5 md:grid-cols-2">
              <input className="input-field" placeholder="Full name" aria-label="Full name" />
              <input className="input-field" placeholder="Email address" aria-label="Email address" />
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <input className="input-field" placeholder="Target market" aria-label="Target market" />
              <input className="input-field" placeholder="Budget range" aria-label="Budget range" />
            </div>
            <textarea className="input-field min-h-40 resize-none" placeholder="Acquisition brief" aria-label="Acquisition brief" />
            <button type="button" className="btn-primary w-fit">
              Submit Private Brief <FiArrowUpRight />
            </button>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
