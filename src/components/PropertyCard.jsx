import { motion } from 'framer-motion';
import { FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { formatNumber, formatPrice } from '../utils/format';

export default function PropertyCard({ property, compact = false }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="group overflow-hidden border border-white/10 bg-white/[0.045] backdrop-blur-xl"
    >
      <Link to={`/properties/${property.id}`} className="block">
        <div className={compact ? 'image-shell h-72' : 'image-shell h-[25rem]'}>
          <img src={property.hero} alt={property.title} loading="lazy" className="premium-image" />
          <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-midnight/60 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-platinum backdrop-blur">
            {property.status}
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-cyan/80">{property.category}</p>
              <h3 className="mt-3 font-display text-2xl leading-tight text-white">{property.title}</h3>
            </div>
            <FiArrowUpRight className="mt-1 text-xl text-platinum transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyan" />
          </div>
          <p className="mt-4 flex items-center gap-2 text-sm text-ice/60">
            <FiMapPin className="text-platinum" /> {property.location}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <p className="font-display text-xl text-platinum">{formatPrice(property.price)}</p>
            <div className="flex gap-4 text-xs uppercase tracking-[0.18em] text-ice/50">
              <span>{property.beds} bed</span>
              <span>{property.baths} bath</span>
              <span>{formatNumber(property.sqft)} ft²</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
