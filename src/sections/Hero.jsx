import { Suspense, lazy, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';

const HeroCanvas = lazy(() => import('../components/HeroCanvas'));

const ROLES = ['.NET Developer', 'API Architect', 'Backend Engineer', 'Problem Solver'];

/* Simple staggered text reveal */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const word = {
  hidden: { opacity: 0, y: 24, filter: 'blur(4px)' },
  show:   { opacity: 1, y: 0,  filter: 'blur(0px)', transition: { duration: 0.65, ease: [0.16,1,0.3,1] } },
};

export default function Hero() {
  const roleRef  = useRef(null);
  const indexRef = useRef(0);

  // Cycle roles with GSAP
  useEffect(() => {
    const el = roleRef.current;
    if (!el) return;
    const cycle = () => {
      gsap.to(el, {
        opacity: 0, y: -8, duration: 0.28, ease: 'power2.in',
        onComplete: () => {
          indexRef.current = (indexRef.current + 1) % ROLES.length;
          el.textContent = ROLES[indexRef.current];
          gsap.fromTo(el, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' });
        },
      });
    };
    const timer = setInterval(cycle, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">

      {/* 3D canvas — right side */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <HeroCanvas />
        </Suspense>
      </div>

      {/* Dark left vignette so text is always readable */}
      <div className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: 'linear-gradient(100deg, #04040f 38%, rgba(4,4,15,0.82) 58%, rgba(4,4,15,0.1) 85%)' }} />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-48 z-[1] pointer-events-none"
        style={{ background: 'linear-gradient(to top, #04040f 0%, transparent 100%)' }} />

      {/* Content */}
      <div className="relative z-10 section-inner w-full pt-24 pb-20">
        <div style={{ maxWidth: 640 }}>

          {/* Status badge */}
          <motion.div
            className="inline-flex items-center gap-2.5 glass rounded-full px-4 py-2 mb-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16,1,0.3,1] }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] text-white/50 tracking-wide">
              Open to new opportunities
            </span>
          </motion.div>

          {/* Heading — word-by-word reveal */}
          <motion.h1
            className="font-display font-black leading-[1.0] mb-5"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.span
              className="block text-white"
              style={{ fontSize: 'clamp(2.6rem, 7vw, 5rem)', letterSpacing: '-0.03em' }}
              variants={word}
            >
              Siddhesh
            </motion.span>
            <motion.span
              className="block gradient-text"
              style={{ fontSize: 'clamp(2.6rem, 7vw, 5rem)', letterSpacing: '-0.03em' }}
              variants={word}
            >
              Santosh Vetal
            </motion.span>
          </motion.h1>

          {/* Dynamic role */}
          <motion.div
            className="flex items-center gap-3 mb-5"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease: [0.16,1,0.3,1] }}
          >
            <div className="h-px w-6 flex-shrink-0" style={{ background: 'rgba(0,245,255,0.45)' }} />
            <span
              ref={roleRef}
              className="font-mono text-sm sm:text-base tracking-widest uppercase"
              style={{ color: 'rgba(0,245,255,0.75)' }}
            >
              {ROLES[0]}
            </span>
          </motion.div>

          {/* Sub-text */}
          <motion.p
            className="font-body text-base sm:text-lg leading-relaxed mb-8"
            style={{ color: 'rgba(226,232,240,0.5)', maxWidth: 520 }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease: [0.16,1,0.3,1] }}
          >
            Building enterprise-grade APIs and backend systems with
            <span style={{ color: 'rgba(0,245,255,0.75)', fontWeight: 500 }}> C# · ASP.NET Core · SQL Server</span>
            . Clean architecture, real performance.
          </motion.p>

          {/* Stats row */}
          <motion.div
            className="flex flex-wrap gap-6 sm:gap-8 mb-9"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75 }}
          >
            {[
              { v: '10+',  l: 'APIs Built' },
              { v: '25%',  l: 'Faster APIs' },
              { v: '95%+', l: 'Test Coverage' },
              { v: '3',    l: 'Live Projects' },
            ].map((s) => (
              <div key={s.l} className="flex flex-col">
                <span
                  className="font-display font-black text-2xl sm:text-3xl leading-none gradient-text"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  {s.v}
                </span>
                <span className="font-mono text-[10px] text-white/30 uppercase tracking-wider mt-1">{s.l}</span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.88 }}
          >
            <a href="#projects" className="btn-primary">
              View Projects
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="#contact" className="btn-ghost">
              Let's Talk
            </a>
          </motion.div>

          {/* Tech pills */}
          <motion.div
            className="flex flex-wrap gap-2 mt-9"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.05 }}
          >
            {['C#', 'ASP.NET Core', 'SQL Server', 'CQRS', 'Docker', 'React'].map((t, i) => (
              <motion.span
                key={t}
                className="badge"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.05 + i * 0.05, duration: 0.35, ease: [0.16,1,0.3,1] }}
              >{t}</motion.span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          className="w-[1px] h-10 origin-top"
          style={{ background: 'linear-gradient(to bottom, rgba(0,245,255,0.35), transparent)' }}
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span className="font-mono text-[9px] text-white/20 uppercase tracking-[0.2em]">scroll</span>
      </motion.div>
    </section>
  );
}
