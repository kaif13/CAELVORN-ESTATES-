import SectionHeader from '../components/SectionHeader';

const images = [
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
  'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',
];

export default function LifestyleGallery() {
  return (
    <section className="section-pad snap-start bg-ice/[0.025]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Lifestyle" title="Spaces calibrated for privacy, motion, and ritual." align="center" />
        <div className="mt-12 grid auto-rows-[18rem] gap-4 md:grid-cols-4">
          {images.map((image, index) => (
            <div key={image} className={`image-shell ${index === 0 || index === 3 ? 'md:col-span-2 md:row-span-2' : ''}`}>
              <img src={image} alt="Luxury residence lifestyle" loading="lazy" className="premium-image" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
