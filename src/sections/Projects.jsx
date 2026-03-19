import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

const PROJECTS = [
  {
    id: 1,
    title: 'HRMS System',
    subtitle: 'Human Resource Management',
    description:
      'Full-featured HRMS backend with employee records, attendance tracking, and HR workflows. 15+ secure REST APIs with JWT Auth and FluentValidation.',
    highlights: [
      '15+ REST APIs', 'JWT Authentication', 'CQRS + MediatR',
      '~20% faster queries', 'Cloudinary storage', 'QR Code generation',
    ],
    tech: ['C#', 'ASP.NET Core', 'React', 'SQL Server', 'MediatR', 'JWT', 'Cloudinary'],
    color: '#00f5ff',
    badgeClass: 'badge',
    period: '2025 – Present',
    emoji: '👥',
    github: 'https://github.com/sidh21',
    number: '01',
  },
  {
    id: 2,
    title: 'ERP / CRM System',
    subtitle: 'Enterprise Resource Planning',
    description:
      '20+ CRUD APIs for customer and transaction management. Reduced data inconsistency errors by ~40% and improved response time by ~15% with Dapper ORM.',
    highlights: [
      '20+ CRUD APIs', 'Dapper ORM', '~40% fewer errors',
      '~15% faster responses', 'Full validation', 'Business logic engine',
    ],
    tech: ['C#', 'ASP.NET Core', 'React.js', 'Dapper', 'SQL Server'],
    color: '#a855f7',
    badgeClass: 'badge badge-purple',
    period: '2026 – Present',
    emoji: '🏢',
    github: 'https://github.com/sidh21',
    number: '02',
  },
  {
    id: 3,
    title: 'Inventory System',
    subtitle: 'Desktop Management App',
    description:
      'Desktop app managing 500+ product records with real-time stock tracking and form validation. Reduced input errors by ~35% using VB.NET Windows Forms.',
    highlights: [
      '500+ product records', 'Real-time tracking', '~35% fewer errors',
      'Form validation', 'Stock alerts', 'SQL Server backend',
    ],
    tech: ['VB.NET', '.NET Framework', 'Windows Forms', 'SQL Server'],
    color: '#ec4899',
    badgeClass: 'badge badge-pink',
    period: '2026',
    emoji: '📦',
    github: 'https://github.com/sidh21',
    number: '03',
  },
];

/* Spotlight card — tracks mouse for radial glow */
function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const onMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width  - 0.5);
    const ry = ((e.clientY - rect.top)  / rect.height - 0.5);
    setTilt({ x: ry * -8, y: rx * 8 });
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width)  * 100,
      y: ((e.clientY - rect.top)  / rect.height) * 100,
    });
  }, []);

  const onMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16,1,0.3,1] }}
      style={{ perspective: 1200 }}
    >
      <div
        ref={cardRef}
        onMouseMove={onMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={onMouseLeave}
        className="glass-card rounded-3xl overflow-hidden relative cursor-default h-full"
        style={{
          border: `1px solid ${project.color}14`,
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovered ? -5 : 0}px)`,
          transition: hovered
            ? 'transform 0.08s ease, box-shadow 0.3s ease'
            : 'transform 0.55s cubic-bezier(0.16,1,0.3,1), box-shadow 0.4s ease',
          boxShadow: hovered
            ? `0 24px 60px rgba(0,0,0,0.5), 0 0 40px ${project.color}14`
            : '0 8px 32px rgba(0,0,0,0.3)',
          willChange: 'transform',
        }}
      >
        {/* Mouse spotlight */}
        <div
          className="absolute inset-0 pointer-events-none z-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${glowPos.x}% ${glowPos.y}%, ${project.color}09 0%, transparent 50%)`,
            opacity: hovered ? 1 : 0,
          }}
        />

        {/* Top accent line */}
        <div className="absolute inset-x-0 top-0 h-[1.5px]"
          style={{ background: `linear-gradient(90deg, transparent 0%, ${project.color}70 40%, ${project.color}40 70%, transparent 100%)` }} />

        {/* Number watermark */}
        <div
          className="absolute top-4 right-5 font-display font-black text-5xl pointer-events-none select-none"
          style={{ color: `${project.color}07`, lineHeight: 1, letterSpacing: '-0.04em' }}
        >
          {project.number}
        </div>

        <div className="relative z-10 p-7 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between mb-5">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                style={{ background: `${project.color}0f`, border: `1px solid ${project.color}22` }}
              >
                {project.emoji}
              </div>
              <div>
                <h3 className="font-display font-black text-white text-lg leading-tight" style={{ letterSpacing: '-0.01em' }}>
                  {project.title}
                </h3>
                <p className="font-mono text-[10px] mt-0.5" style={{ color: `${project.color}80` }}>
                  {project.subtitle}
                </p>
              </div>
            </div>
            <span
              className="font-mono text-[9px] text-white/25 glass rounded-full px-3 py-1 flex-shrink-0 ml-2"
              style={{ border: '1px solid rgba(255,255,255,0.05)' }}
            >
              {project.period}
            </span>
          </div>

          {/* Description */}
          <p className="font-body text-sm leading-relaxed text-white/52 mb-5">{project.description}</p>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-x-3 gap-y-2 mb-6">
            {project.highlights.map((h) => (
              <div key={h} className="flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: project.color, opacity: 0.7 }} />
                <span className="font-mono text-[10px] text-white/42">{h}</span>
              </div>
            ))}
          </div>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tech.map((t) => (
              <span key={t} className={project.badgeClass} style={{ fontSize: '0.65rem' }}>{t}</span>
            ))}
          </div>

          {/* CTA */}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex items-center gap-2 group"
            style={{ color: `${project.color}90` }}
          >
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            <span className="font-mono text-[11px] group-hover:text-current transition-colors" style={{ color: 'inherit' }}>
              View on GitHub
            </span>
            <svg
              className="w-3 h-3 transition-transform group-hover:translate-x-1"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">

      <div className="orb w-[450px] h-[450px] blob-2 bottom-0 right-0 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.05) 0%, transparent 70%)' }} />

      <div className="section-inner relative z-10">

        {/* Header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16,1,0.3,1] }}
        >
          <span className="section-label">04 — Projects</span>
          <h2 className="font-display font-black text-white" style={{ fontSize:'clamp(2rem,4.5vw,3.2rem)', letterSpacing:'-0.02em', lineHeight:1.05 }}>
            Things I've <span className="gradient-text">built</span>
          </h2>
          <p className="font-body text-sm mt-3 max-w-sm" style={{ color: 'rgba(226,232,240,0.38)' }}>
            Production-grade backend systems and enterprise applications
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  );
}
