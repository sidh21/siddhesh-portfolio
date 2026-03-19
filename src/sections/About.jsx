import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { profilePhoto } from '../assets/profilePhoto';

const CARDS = [
  { icon: '⚡', label: '8+ Months',   sub: 'Production Exp.' },
  { icon: '🎯', label: '10+ APIs',    sub: 'REST Endpoints' },
  { icon: '📐', label: 'CQRS/SOLID',  sub: 'Clean Architecture' },
  { icon: '🎓', label: 'B.Sc CS',     sub: 'CGPA 7.38' },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.65, delay, ease: [0.16,1,0.3,1] },
});

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">

      {/* Ambient orbs */}
      <div className="orb w-[500px] h-[500px] blob-1 -top-20 -left-32 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.05) 0%, transparent 70%)' }} />
      <div className="orb w-[400px] h-[400px] blob-2 -bottom-10 right-0 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 70%)' }} />

      <div className="section-inner relative z-10">

        {/* Header */}
        <motion.div className="mb-14" {...fade()}>
          <span className="section-label">01 — About</span>
          <h2 className="font-display font-black text-white" style={{ fontSize:'clamp(2rem,4.5vw,3.2rem)', letterSpacing:'-0.02em', lineHeight:1.05 }}>
            The person behind<br />
            <span className="gradient-text">the code</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Photo */}
          <motion.div
            className="relative flex justify-center lg:justify-start"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
          >
            {/* Glow halo */}
            <div className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{
                background: 'conic-gradient(from 0deg, rgba(0,245,255,0.15), rgba(168,85,247,0.15), rgba(236,72,153,0.1), rgba(0,245,255,0.15))',
                filter: 'blur(40px)',
                transform: 'scale(1.15)',
              }} />

            <div className="relative">
              {/* Border ring */}
              <div className="absolute -inset-[2px] rounded-3xl"
                style={{ background: 'linear-gradient(135deg, rgba(0,245,255,0.35), rgba(168,85,247,0.25), rgba(236,72,153,0.2))' }} />

              {/* Photo */}
              <div className="relative rounded-3xl overflow-hidden"
                style={{ width: 'min(300px, 80vw)', aspectRatio: '3/4' }}>
                <img
                  src={profilePhoto}
                  alt="Siddhesh Vetal"
                  className="w-full h-full object-cover"
                  loading="eager"
                  decoding="sync"
                />
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(4,4,15,0.45) 0%, transparent 55%)' }} />
              </div>

              {/* Floating chip — bottom right */}
              <motion.div
                className="absolute -bottom-5 -right-5 glass-card rounded-2xl px-4 py-3"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="font-mono text-[10px] text-white/40 mb-0.5">Currently</p>
                <p className="font-display font-bold text-sm text-white">CycaSoft India</p>
                <p className="font-mono text-[10px]" style={{ color: 'rgba(0,245,255,0.7)' }}>.NET Dev Intern</p>
              </motion.div>

              {/* Floating chip — top left */}
              <motion.div
                className="absolute -top-4 -left-5 glass-card rounded-2xl px-3 py-2"
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <p className="font-mono text-[10px]" style={{ color: 'rgba(168,85,247,0.7)' }}>📍 Pune, India</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.p
              className="text-base sm:text-lg leading-relaxed mb-4"
              style={{ color: 'rgba(226,232,240,0.65)' }}
              {...fade(0.15)}
            >
              I'm a <span style={{ color: 'rgba(0,245,255,0.8)', fontWeight:600 }}>.NET Backend Developer</span>{' '}
              with 8+ months building production REST APIs and enterprise applications. I care about
              clean architecture, measurable performance, and code that survives scale.
            </motion.p>

            <motion.p
              className="text-sm sm:text-base leading-relaxed mb-8"
              style={{ color: 'rgba(226,232,240,0.45)' }}
              {...fade(0.22)}
            >
              Skilled in CQRS, Entity Framework, and Dapper. Comfortable across the full backend
              lifecycle — from schema design to deployment. Also builds frontend with React when needed.
            </motion.p>

            {/* Stat cards */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {CARDS.map((c, i) => (
                <motion.div
                  key={c.label}
                  className="glass-card rounded-2xl p-4 hover:border-cyan-400/20 transition-all duration-300"
                  {...fade(0.28 + i * 0.08)}
                  whileHover={{ y: -3, transition: { duration: 0.25 } }}
                >
                  <span className="text-xl mb-2 block">{c.icon}</span>
                  <p className="font-display font-bold text-white text-sm leading-tight">{c.label}</p>
                  <p className="font-mono text-[10px] text-white/35 mt-0.5">{c.sub}</p>
                </motion.div>
              ))}
            </div>

            {/* Education strip */}
            <motion.div
              className="glass-accent rounded-2xl p-4 flex items-center gap-4"
              {...fade(0.55)}
            >
              <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-lg"
                style={{ background: 'rgba(168,85,247,0.1)', border:'1px solid rgba(168,85,247,0.18)' }}>🎓</div>
              <div>
                <p className="font-display font-bold text-white text-sm">B.Sc Computer Science</p>
                <p className="font-mono text-[11px] text-white/35">Mamasaheb Mohol College, SPPU · 2022–2025 · CGPA 7.38</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  );
}
