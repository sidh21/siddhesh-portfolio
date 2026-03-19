import { motion } from 'framer-motion';

const LINKS = [
  { label: 'GitHub',   href: 'https://github.com/sidh21' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/siddhesh-vetal-033083345' },
  { label: 'Email',    href: 'mailto:siddheshvetal676@gmail.com' },
];

export default function Footer() {
  return (
    <footer className="relative border-t py-10" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
      <div className="section-inner">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5">

          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{
                background: 'linear-gradient(135deg, rgba(0,245,255,0.12), rgba(168,85,247,0.12))',
                border: '1px solid rgba(0,245,255,0.18)',
              }}
            >
              <span className="font-display font-black text-xs gradient-text">S</span>
            </div>
            <span className="font-display font-semibold text-sm text-white/40">Siddhesh Vetal</span>
          </div>

          <p className="font-mono text-[10px] text-white/18 text-center tracking-wider">
            Built with React · Three.js · Framer Motion
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-2">
            {LINKS.map((l) => (
              <motion.a
                key={l.label}
                href={l.href}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="h-8 px-3 rounded-lg flex items-center glass hover:border-cyan-400/20 transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.05)' }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                title={l.label}
              >
                <span className="font-mono text-[10px] text-white/35 hover:text-white/70 transition-colors">{l.label}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
