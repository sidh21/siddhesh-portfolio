import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

const NAV = [
  { id: 'about',      label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills',     label: 'Skills' },
  { id: 'projects',   label: 'Projects' },
  { id: 'contact',    label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [active, setActive]       = useState('');
  const [menuOpen, setMenuOpen]   = useState(false);
  const { scrollYProgress }       = useScroll();
  const barWidth                  = useTransform(scrollYProgress, [0,1], ['0%','100%']);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // Active section tracking
      const sections = NAV.map(n => document.getElementById(n.id)).filter(Boolean);
      const current = sections.find(s => {
        const rect = s.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      if (current) setActive(current.id);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      {/* Scroll progress line */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] z-[60] pointer-events-none"
        style={{
          width: barWidth,
          background: 'linear-gradient(90deg, #00f5ff, #a855f7, #ec4899)',
          boxShadow: '0 0 8px rgba(0,245,255,0.5)',
        }}
      />

      <motion.nav
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'top-2' : 'top-0'}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16,1,0.3,1], delay: 0.3 }}
      >
        <div className={`mx-auto transition-all duration-500 ${scrolled ? 'px-3 sm:px-6 max-w-6xl' : 'px-4 sm:px-6 lg:px-8 max-w-7xl'}`}>
          <div className={`flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? 'glass-card rounded-2xl px-5 py-3 shadow-2xl'
              : 'py-5'
          }`}>

            {/* Logo */}
            <motion.a
              href="#"
              className="flex items-center gap-2.5 group"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,245,255,0.15), rgba(168,85,247,0.15))',
                  border: '1px solid rgba(0,245,255,0.25)',
                  boxShadow: '0 0 16px rgba(0,245,255,0.1)',
                }}
              >
                <span
                  className="font-display font-black text-sm"
                  style={{ background:'linear-gradient(135deg,#00f5ff,#a855f7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}
                >S</span>
              </div>
              <span className="font-display font-bold text-sm text-white/80 group-hover:text-white transition-colors hidden sm:block">
                Siddhesh<span className="text-cyan-400/80">.</span>dev
              </span>
            </motion.a>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-1">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-3.5 py-2 rounded-lg font-body text-sm transition-colors ${
                    active === item.id
                      ? 'text-cyan-400'
                      : 'text-white/50 hover:text-white/80'
                  }`}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.5 }}
                >
                  {active === item.id && (
                    <motion.span
                      className="absolute inset-0 rounded-lg"
                      style={{ background: 'rgba(0,245,255,0.06)', border: '1px solid rgba(0,245,255,0.12)' }}
                      layoutId="nav-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </motion.a>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              className="hidden md:flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
            >
              <a
                href="mailto:siddheshvetal676@gmail.com"
                className="btn-ghost text-xs py-2 px-4"
              >
                Hire Me
              </a>
            </motion.div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden relative w-9 h-9 flex flex-col items-center justify-center gap-[5px]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <motion.span className="w-5 h-[1.5px] bg-white/80 rounded-full block"
                animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6.5 : 0 }} transition={{ duration: 0.25 }} />
              <motion.span className="w-5 h-[1.5px] bg-white/80 rounded-full block"
                animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }} transition={{ duration: 0.2 }} />
              <motion.span className="w-5 h-[1.5px] bg-white/80 rounded-full block"
                animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6.5 : 0 }} transition={{ duration: 0.25 }} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 md:hidden"
            style={{ background: 'rgba(4,4,15,0.97)', backdropFilter: 'blur(24px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
            {NAV.map((item, i) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                className="font-display font-bold text-3xl text-white/80 hover:text-white transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: i * 0.07, duration: 0.35, ease: [0.16,1,0.3,1] }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              href="mailto:siddheshvetal676@gmail.com"
              className="btn-primary mt-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42 }}
              onClick={() => setMenuOpen(false)}
            >
              Hire Me
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
