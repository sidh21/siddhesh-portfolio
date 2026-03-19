import { motion } from 'framer-motion';

const METRICS = [
  { v: '~25%', l: 'API Response Time Cut',    c: 'var(--cyan)' },
  { v: '~30%', l: 'SQL Query Speed Boost',    c: '#a855f7' },
  { v: '95%+', l: 'Test Coverage',            c: '#22d3a5' },
  { v: '20+',  l: 'Backend Issues Resolved',  c: '#ec4899' },
];

const BULLETS = [
  { icon: '⚡', text: 'Engineered 10+ RESTful API endpoints in C# / .NET Core — reduced average response time by ~25% via query optimisation and stored procedure refactoring.' },
  { icon: '🗄️', text: 'Designed and optimised SQL queries & stored procedures in SQL Server (SSMS), cutting report retrieval time by ~30%.' },
  { icon: '✅', text: 'Tested and documented REST APIs with Postman and Swagger — achieved 95%+ endpoint coverage, lowering post-release defects.' },
  { icon: '🤝', text: 'Resolved 20+ backend bottlenecks and collaborated with a 5-member team via Git, supporting 2 on-time production releases.' },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.65, delay, ease: [0.16,1,0.3,1] },
});

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">

      <div className="orb w-96 h-96 blob-2 top-1/3 -left-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)' }} />

      <div className="section-inner relative z-10">

        {/* Header */}
        <motion.div className="mb-14" {...fade()}>
          <span className="section-label">02 — Experience</span>
          <h2 className="font-display font-black text-white" style={{ fontSize:'clamp(2rem,4.5vw,3.2rem)', letterSpacing:'-0.02em', lineHeight:1.05 }}>
            Work <span className="gradient-text">journey</span>
          </h2>
        </motion.div>

        {/* Metric cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.l}
              className="glass-card rounded-2xl p-5 relative overflow-hidden"
              style={{ border: `1px solid ${m.c}18` }}
              {...fade(0.08 * i + 0.1)}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
            >
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-[0.07]"
                style={{ background: m.c, filter: 'blur(20px)' }} />
              <div className="absolute inset-x-0 top-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${m.c}, transparent)`, opacity: 0.5 }} />
              <p className="font-display font-black text-3xl sm:text-4xl mb-1 leading-none" style={{ color: m.c }}>{m.v}</p>
              <p className="font-mono text-[10px] text-white/35 uppercase tracking-wider leading-tight">{m.l}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline entry */}
        <div className="relative">
          {/* Track */}
          <div className="hidden sm:block absolute left-[28px] top-8 bottom-0 timeline-track" />

          <motion.div
            className="relative sm:pl-20"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
          >
            {/* Dot */}
            <div
              className="hidden sm:flex absolute left-[14px] top-7 w-[29px] h-[29px] rounded-full items-center justify-center"
              style={{
                background: 'rgba(0,245,255,0.08)',
                border: '1.5px solid rgba(0,245,255,0.5)',
                boxShadow: '0 0 18px rgba(0,245,255,0.35)',
              }}
            >
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--cyan)' }} />
            </div>

            <div className="glass-card rounded-3xl p-7 sm:p-9"
              style={{ border: '1px solid rgba(0,245,255,0.1)' }}>

              {/* Card top bar */}
              <div className="absolute inset-x-0 top-0 h-px rounded-t-3xl"
                style={{ background: 'linear-gradient(90deg, rgba(0,245,255,0.35), rgba(168,85,247,0.25), transparent)' }} />

              {/* Role header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-7">
                <div>
                  <h3 className="font-display font-black text-white text-xl sm:text-2xl mb-1"
                    style={{ letterSpacing: '-0.015em' }}>
                    .NET Software Developer Intern
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-body font-semibold text-sm" style={{ color: 'rgba(0,245,255,0.75)' }}>
                      CycaSoft India Pvt Ltd
                    </span>
                    <span className="text-white/20 text-xs">·</span>
                    <span className="font-mono text-xs text-white/35">Pune, MH</span>
                  </div>
                </div>
                <div className="glass rounded-full px-4 py-1.5 flex-shrink-0 self-start"
                  style={{ border: '1px solid rgba(0,245,255,0.15)' }}>
                  <span className="font-mono text-[11px]" style={{ color: 'rgba(0,245,255,0.65)' }}>July 2025 – Present</span>
                </div>
              </div>

              {/* Bullets */}
              <div className="space-y-4 mb-7">
                {BULLETS.map((b, i) => (
                  <motion.div
                    key={i}
                    className="flex gap-3 group"
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i + 0.3, duration: 0.55, ease: [0.16,1,0.3,1] }}
                  >
                    <span className="text-base mt-0.5 flex-shrink-0">{b.icon}</span>
                    <p className="font-body text-sm leading-relaxed text-white/55 group-hover:text-white/75 transition-colors">
                      {b.text}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {['C#', '.NET Core', 'SQL Server', 'Postman', 'Swagger', 'Git', 'Agile'].map((t) => (
                  <span key={t} className="badge">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  );
}
