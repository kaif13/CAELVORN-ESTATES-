import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import { useLenis } from './hooks/useLenis';
import { useScrollToTop } from './hooks/useScrollToTop';
import About from './pages/About';
import Agents from './pages/Agents';
import Contact from './pages/Contact';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/:id" element={<PropertyDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/agents" element={<Agents />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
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
