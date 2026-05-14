import SectionHeader from '../components/SectionHeader';

const reasons = [
  'Principal-led negotiation with family-office confidentiality.',
  'Cross-market intelligence across tax, liquidity, rental, and resale dynamics.',
  'Private access to unlisted homes before public launch cycles.',
  'Design-literate advisory for architecture, interiors, and long-term value.',
];

export default function WhyChooseUs() {
  return (
    <section className="section-pad snap-start">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <SectionHeader
          eyebrow="Why Caelvorn"
          title="A colder, sharper standard for luxury property acquisition."
          copy="We do not sell inventory. We interpret motive, scarcity, negotiation leverage, and the emotional signal of space."
        />
        <div className="grid gap-3">
          {reasons.map((reason, index) => (
            <div key={reason} className="flex gap-5 border-t border-white/10 py-6">
              <span className="font-display text-2xl text-platinum">0{index + 1}</span>
              <p className="text-lg leading-8 text-ice/75">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
