import { lazy, Suspense } from 'react';
import LazyMount from '../components/LazyMount';
import PageShell from '../components/PageShell';
import Hero from '../sections/Hero';
import PropertyShowcase from '../sections/PropertyShowcase';
import Stats from '../sections/Stats';
import Categories from '../sections/Categories';
import MarketIntel from '../sections/MarketIntel';
import WhyChooseUs from '../sections/WhyChooseUs';
import LifestyleGallery from '../sections/LifestyleGallery';
import Testimonials from '../sections/Testimonials';
import MapSection from '../sections/MapSection';
import MortgageCalculator from '../sections/MortgageCalculator';
import CTA from '../sections/CTA';
import { useGsapReveal } from '../hooks/useGsapReveal';

const FeaturedCarousel = lazy(() => import('../sections/FeaturedCarousel'));

export default function Home() {
  useGsapReveal();

  return (
    <PageShell>
      <Hero />
      <div className="snap-y snap-mandatory">
        <PropertyShowcase />
        <Stats />
        <LazyMount className="min-h-[42rem]">
          <Suspense fallback={null}>
            <FeaturedCarousel />
          </Suspense>
        </LazyMount>
        <MarketIntel />
        <Categories />
        <WhyChooseUs />
        <LifestyleGallery />
        <Testimonials />
        <MapSection />
        <MortgageCalculator />
        <CTA />
      </div>
    </PageShell>
  );
}
