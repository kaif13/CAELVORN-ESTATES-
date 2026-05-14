import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiSearch } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { fadeUp, staggerContainer } from '../animations/variants';

export default function Hero() {
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadVideo(true), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden px-5 pt-32 sm:px-8">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-55"
        autoPlay
        muted
        loop
        playsInline
        preload="none"
        poster="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=75"
      >
        {loadVideo && (
          <source src="https://videos.pexels.com/video-files/3121459/3121459-uhd_2560_1440_24fps.mp4" type="video/mp4" />
        )}
      </video>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,10,24,0.96),rgba(5,10,24,0.55),rgba(5,10,24,0.92))]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-midnight to-transparent" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl content-center gap-10"
      >
        <motion.p variants={fadeUp} className="eyebrow">
          Private global property office
        </motion.p>
        <motion.h1 variants={fadeUp} className="max-w-6xl font-display text-5xl leading-[0.95] text-white sm:text-7xl lg:text-8xl">
          Ultra-prime residences for cold-blooded capital and quiet power.
        </motion.h1>
        <motion.p variants={fadeUp} className="max-w-2xl text-lg leading-8 text-ice/68">
          CAELVORN ESTATES curates cinematic trophy homes, off-market waterfront villas, and architectural
          penthouses across Dubai, Abu Dhabi, Miami, and London.
        </motion.p>
        <motion.div variants={fadeUp} className="glass-panel grid gap-3 p-3 sm:grid-cols-[1fr_auto_auto]">
          <label className="flex items-center gap-3 px-3 text-ice/60">
            <FiSearch className="text-cyan" />
            <input className="w-full bg-transparent py-3 text-white outline-none placeholder:text-ice/35" placeholder="Search city, lifestyle, or property type" />
          </label>
          <Link to="/properties" className="btn-primary">
            Explore Portfolio <FiArrowUpRight />
          </Link>
          <Link to="/contact" className="btn-secondary">Private Briefing</Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
