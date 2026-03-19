import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const GROUPS = [
  {
    cat: 'Backend', icon: '⚙️', color: 'var(--cyan)', badgeClass: 'badge',
    skills: [
      { n: 'C#',             v: 90 },
      { n: 'ASP.NET Core',   v: 88 },
      { n: 'REST API Design',v: 87 },
      { n: 'CQRS / MediatR', v: 83 },
      { n: '.NET Framework', v: 74 },
    ],
  },
  {
    cat: 'Database', icon: '🗄️', color: '#a855f7', badgeClass: 'badge badge-purple',
    skills: [
      { n: 'SQL Server',       v: 88 },
      { n: 'Dapper ORM',       v: 85 },
      { n: 'Stored Procedures',v: 84 },
      { n: 'Entity Framework', v: 80 },
      { n: 'Query Optimisation',v:82 },
    ],
  },
  {
    cat: 'Frontend', icon: '🎨', color: '#ec4899', badgeClass: 'badge badge-pink',
    skills: [
      { n: 'React.js',      v: 72 },
      { n: 'TypeScript',    v: 68 },
      { n: 'JavaScript',    v: 75 },
      { n: 'HTML5 / SCSS',  v: 78 },
    ],
  },
  {
    cat: 'Tools', icon: '🛠️', color: '#22d3a5', badgeClass: 'badge badge-green',
    skills: [
      { n: 'Git / GitHub', v: 86 },
      { n: 'Docker',       v: 70 },
      { n: 'Postman',      v: 90 },
      { n: 'Swagger/OpenAPI',v: 88 },
      { n: 'JWT Auth',     v: 84 },
    ],
  },
];

function SkillBar({ name, value, color, isInView, delay }) {
  return (
    <div className="mb-3.5">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-mono text-[11px] text-white/60">{name}</span>
        <span className="font-mono text-[11px]" style={{ color }}>{value}%</span>
      </div>
      <div className="skill-track h-[3px] w-full">
        <motion.div
          className="skill-fill"
          style={{ background: `linear-gradient(90deg, ${color}cc, ${color}55)` }}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 0.9, delay, ease: [0.16,1,0.3,1] }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" ref={ref} className="section-padding relative overflow-hidden">

      <div className="orb w-[500px] h-[500px] blob-1 -top-10 right-0 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.04) 0%, transparent 70%)' }} />

      <div className="section-inner relative z-10">

        {/* Header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.16,1,0.3,1] }}
        >
          <span className="section-label">03 — Skills</span>
          <h2 className="font-display font-black text-white" style={{ fontSize:'clamp(2rem,4.5vw,3.2rem)', letterSpacing:'-0.02em', lineHeight:1.05 }}>
            Tech <span className="gradient-text">arsenal</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {GROUPS.map((g, gi) => (
            <motion.div
              key={g.cat}
              className="glass-card rounded-2xl p-6 relative overflow-hidden"
              style={{ border: `1px solid ${g.color}14` }}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, delay: gi * 0.12, ease: [0.16,1,0.3,1] }}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
            >
              {/* Top accent */}
              <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, transparent, ${g.color}70, transparent)` }} />

              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                  style={{ background: `${g.color}10`, border: `1px solid ${g.color}20` }}>
                  {g.icon}
                </div>
                <h3 className="font-display font-bold text-white text-sm">{g.cat}</h3>
              </div>

              {/* Bars */}
              {g.skills.map((s, si) => (
                <SkillBar
                  key={s.n}
                  name={s.n}
                  value={s.v}
                  color={g.color}
                  isInView={isInView}
                  delay={gi * 0.12 + si * 0.07 + 0.3}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Extra pills */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p className="font-mono text-[10px] text-white/20 uppercase tracking-widest mb-3">Also familiar with</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {['FluentValidation','Serilog','JWT Auth','LINQ','Cloudinary API','QR Code Gen','ASP.NET MVC','Microservices','CI/CD','Unit Testing','Agile','Windows Forms'].map((t) => (
              <span key={t} className="badge" style={{ opacity: 0.6, fontSize:'0.64rem' }}>{t}</span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="section-divider mt-20" />
    </section>
  );
}
