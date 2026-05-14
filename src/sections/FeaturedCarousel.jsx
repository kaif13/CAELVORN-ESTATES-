import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import PropertyCard from '../components/PropertyCard';
import SectionHeader from '../components/SectionHeader';
import { properties } from '../data/properties';

export default function FeaturedCarousel() {
  return (
    <section className="section-pad snap-start">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Featured"
          title="Flagship residences currently moving through the private network."
        />
        <div className="mt-12">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={22}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            breakpoints={{ 900: { slidesPerView: 2 } }}
          >
            {properties.filter((property) => property.featured).map((property) => (
              <SwiperSlide key={property.id}>
                <PropertyCard property={property} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
