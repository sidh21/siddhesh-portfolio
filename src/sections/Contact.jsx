import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const CONTACTS = [
  {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'siddheshvetal676@gmail.com',
    href: 'mailto:siddheshvetal676@gmail.com',
    color: '#00f5ff',
    badgeClass: 'badge',
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498A1 1 0 0121 15.72V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Phone',
    value: '+91 92095 29662',
    href: 'tel:+919209529662',
    color: '#a855f7',
    badgeClass: 'badge badge-purple',
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    label: 'LinkedIn',
    value: 'siddhesh-vetal-033083345',
    href: 'https://linkedin.com/in/siddhesh-vetal-033083345',
    color: '#ec4899',
    badgeClass: 'badge badge-pink',
  },
  {
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
    label: 'GitHub',
    value: 'github.com/sidh21',
    href: 'https://github.com/sidh21',
    color: '#22d3a5',
    badgeClass: 'badge badge-green',
  },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.65, delay, ease: [0.16,1,0.3,1] },
});

export default function Contact() {
  const [form, setForm]         = useState({ name:'', email:'', subject:'', message:'' });
  const [status, setStatus]     = useState('idle'); // idle | sending | done

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('done');
      setForm({ name:'', email:'', subject:'', message:'' });
      setTimeout(() => setStatus('idle'), 4000);
    }, 1200);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">

      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 60% at 50% 50%, rgba(0,245,255,0.025) 0%, transparent 65%)' }} />

      <div className="section-inner relative z-10">

        {/* Header */}
        <motion.div className="mb-14" {...fade()}>
          <span className="section-label">05 — Contact</span>
          <h2 className="font-display font-black text-white" style={{ fontSize:'clamp(2rem,4.5vw,3.2rem)', letterSpacing:'-0.02em', lineHeight:1.05 }}>
            Let's <span className="gradient-text">connect</span>
          </h2>
          <p className="font-body text-sm mt-3 max-w-sm" style={{ color:'rgba(226,232,240,0.38)' }}>
            Open to full-time roles, internships, freelance, and interesting conversations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Left — contact info */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {CONTACTS.map((c, i) => (
              <motion.a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="glass-card rounded-2xl p-4 flex items-center gap-4 group"
                style={{ border: `1px solid ${c.color}12` }}
                {...fade(0.1 * i + 0.1)}
                whileHover={{ x: 5, transition: { duration: 0.25, ease: [0.16,1,0.3,1] } }}
              >
                {/* Icon */}
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  style={{ background: `${c.color}0e`, color: c.color, border: `1px solid ${c.color}1f` }}
                >
                  {c.icon}
                </div>

                {/* Text */}
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[9px] text-white/28 uppercase tracking-wider mb-0.5">{c.label}</p>
                  <p className="font-body text-sm text-white/60 group-hover:text-white/85 transition-colors truncate">{c.value}</p>
                </div>

                {/* Arrow */}
                <svg
                  className="w-3.5 h-3.5 flex-shrink-0 text-white/15 group-hover:text-white/50 transition-colors"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            ))}

            {/* Location */}
            <motion.div
              className="glass rounded-2xl p-4 flex items-center gap-3 mt-1"
              style={{ border: '1px solid rgba(255,255,255,0.05)' }}
              {...fade(0.55)}
            >
              <span className="text-xl">📍</span>
              <div>
                <p className="font-mono text-[9px] text-white/25 uppercase tracking-wider mb-0.5">Location</p>
                <p className="font-body text-sm text-white/55">Pune, Maharashtra, India</p>
              </div>
            </motion.div>
          </div>

          {/* Right — form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16,1,0.3,1] }}
          >
            <div className="glass-card rounded-3xl p-7 sm:p-9 relative overflow-hidden"
              style={{ border: '1px solid rgba(0,245,255,0.08)' }}>

              {/* Top line */}
              <div className="absolute inset-x-0 top-0 h-px rounded-t-3xl"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(0,245,255,0.4), rgba(168,85,247,0.3), transparent)' }} />

              {status === 'done' ? (
                <motion.div
                  className="flex flex-col items-center justify-center py-16 text-center"
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: [0.16,1,0.3,1] }}
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-5"
                    style={{ background: 'rgba(0,245,255,0.08)', border: '1px solid rgba(0,245,255,0.2)' }}
                  >🚀</div>
                  <h4 className="font-display font-black text-xl text-white mb-2">Message Sent!</h4>
                  <p className="font-body text-sm text-white/40">I'll get back to you shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-mono text-[10px] text-white/30 uppercase tracking-wider block mb-1.5">Name</label>
                      <input
                        type="text" required
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="field"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[10px] text-white/30 uppercase tracking-wider block mb-1.5">Email</label>
                      <input
                        type="email" required
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="field"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-mono text-[10px] text-white/30 uppercase tracking-wider block mb-1.5">Subject</label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      placeholder="Job opportunity / project / collaboration"
                      className="field"
                    />
                  </div>

                  <div>
                    <label className="font-mono text-[10px] text-white/30 uppercase tracking-wider block mb-1.5">Message</label>
                    <textarea
                      required rows={5}
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project or opportunity…"
                      className="field resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary w-full justify-center py-3.5"
                  >
                    {status === 'sending' ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
