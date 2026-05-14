import { useMemo, useState } from 'react';
import { FiArrowLeft, FiCamera, FiCompass, FiMaximize2 } from 'react-icons/fi';
import { Link, useParams } from 'react-router-dom';
import PageShell from '../components/PageShell';
import PropertyCard from '../components/PropertyCard';
import { properties } from '../data/properties';
import { formatNumber, formatPrice } from '../utils/format';

export default function PropertyDetails() {
  const { id } = useParams();
  const property = properties.find((item) => item.id === id) ?? properties[0];
  const [activeImage, setActiveImage] = useState(property.gallery[0]);
  const related = useMemo(() => properties.filter((item) => item.city === property.city && item.id !== property.id).slice(0, 3), [property]);

  return (
    <PageShell>
      <section className="relative min-h-[88vh] overflow-hidden px-5 pb-14 pt-28 sm:px-8">
        <img src={property.hero} alt={property.title} className="absolute inset-0 h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/65 to-midnight/30" />
        <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-end">
          <Link to="/properties" className="mb-8 inline-flex w-fit items-center gap-2 text-sm text-ice/60 hover:text-white">
            <FiArrowLeft /> Back to portfolio
          </Link>
          <p className="eyebrow">{property.location}</p>
          <h1 className="mt-5 max-w-5xl font-display text-5xl leading-none text-white sm:text-7xl">{property.title}</h1>
          <div className="mt-8 flex flex-wrap gap-5 text-sm uppercase tracking-[0.18em] text-ice/65">
            <span>{formatPrice(property.price)}</span>
            <span>{property.beds} bedrooms</span>
            <span>{property.baths} bathrooms</span>
            <span>{formatNumber(property.sqft)} ft²</span>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="image-shell h-[34rem]">
              <img src={activeImage} alt={`${property.title} gallery`} className="premium-image" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {property.gallery.map((image) => (
                <button key={image} type="button" onClick={() => setActiveImage(image)} className="image-shell h-28 border border-white/10">
                  <img src={image} alt="" className="premium-image" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
          <aside className="glass-panel h-fit p-7">
            <p className="eyebrow">Private dossier</p>
            <p className="mt-5 text-lg leading-8 text-ice/72">{property.summary}</p>
            <div className="mt-8 grid gap-3">
              {property.details.map((detail) => (
                <div key={detail} className="flex items-center gap-3 border-t border-white/10 py-3 text-ice/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-cyan" /> {detail}
                </div>
              ))}
            </div>
            <Link to="/contact" className="btn-primary mt-8 w-full justify-center">Request Private Viewing</Link>
          </aside>
        </div>
      </section>

      <section className="section-pad bg-ice/[0.025]">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div className="glass-panel min-h-[26rem] overflow-hidden p-6">
            <div className="flex items-center justify-between">
              <p className="eyebrow">Virtual tour</p>
              <FiMaximize2 className="text-cyan" />
            </div>
            <div className="relative mt-6 grid h-80 place-items-center overflow-hidden border border-white/10 bg-[radial-gradient(circle,rgba(125,211,252,.18),transparent_34%),linear-gradient(135deg,#0b1224,#050a18)]">
              <FiCompass className="absolute text-[12rem] text-white/[0.03]" />
              <div className="text-center">
                <FiCamera className="mx-auto text-4xl text-cyan" />
                <p className="mt-4 font-display text-3xl text-white">360° cinematic walkthrough</p>
                <p className="mt-3 text-sm text-ice/55">Interactive tour interface placeholder for Matterport or custom WebGL embeds.</p>
              </div>
            </div>
          </div>
          <div>
            <p className="eyebrow">Acquisition notes</p>
            <h2 className="mt-5 font-display text-4xl text-white">Positioned for privacy, liquidity, and long-term trophy appeal.</h2>
            <p className="mt-6 text-lg leading-8 text-ice/62">
              This residence is best suited to a buyer prioritizing international access, architectural quality, and a controlled
              owner-led negotiation process.
            </p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad">
          <div className="mx-auto max-w-7xl">
            <p className="eyebrow">Related</p>
            <h2 className="mt-5 font-display text-4xl text-white">More in {property.city}</h2>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {related.map((item) => <PropertyCard key={item.id} property={item} compact />)}
            </div>
          </div>
        </section>
      )}
    </PageShell>
  );
}
