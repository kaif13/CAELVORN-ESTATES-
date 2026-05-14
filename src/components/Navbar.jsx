import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { NavLink, Link } from 'react-router-dom';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'Agency', to: '/about' },
  { label: 'Agents', to: '/agents' },
  { label: 'Contact', to: '/contact' },
];

function NavItems({ onClick }) {
  return links.map((link) => (
    <NavLink
      key={link.to}
      to={link.to}
      onClick={onClick}
      className={({ isActive }) =>
        `nav-link ${isActive ? 'text-platinum' : 'text-ice/70 hover:text-white'}`
      }
    >
      {link.label}
    </NavLink>
  ));
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-midnight/70 backdrop-blur-2xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link to="/" className="group flex items-center gap-3" aria-label="CAELVORN ESTATES home">
          <span className="h-9 w-9 border border-platinum/50 bg-white/5 shadow-cyan" />
          <span className="font-display text-lg tracking-[0.34em] text-white">CAELVORN</span>
          <span className="hidden text-xs uppercase tracking-[0.42em] text-ice/55 sm:inline">Estates</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          <NavItems />
        </div>

        <Link to="/contact" className="hidden rounded-full border border-platinum/25 px-5 py-2.5 text-xs uppercase tracking-[0.26em] text-platinum transition hover:border-cyan/60 hover:text-white lg:inline-flex">
          Private Desk
        </Link>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center border border-white/10 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-t border-white/10 bg-blueblack/95 px-5 py-6 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm uppercase tracking-[0.26em]">
              <NavItems onClick={() => setOpen(false)} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
