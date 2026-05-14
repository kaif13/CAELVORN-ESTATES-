import { lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import { useLenis } from './hooks/useLenis';
import { useScrollToTop } from './hooks/useScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const Properties = lazy(() => import('./pages/Properties'));
const PropertyDetails = lazy(() => import('./pages/PropertyDetails'));
const About = lazy(() => import('./pages/About'));
const Agents = lazy(() => import('./pages/Agents'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={null}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:id" element={<PropertyDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  useLenis();
  useScrollToTop();

  return (
    <>
      <LoadingScreen />
      <MouseGlow />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
