import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader({ onComplete }) {
  const [pct, setPct]       = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let v = 0;
    const tick = () => {
      // Accelerating fill — slow at first, fast at end
      const step = v < 70 ? 1.8 : v < 90 ? 3.5 : 5.5;
      v = Math.min(v + step * (0.6 + Math.random() * 0.8), 100);
      setPct(Math.floor(v));
      if (v < 100) { setTimeout(tick, 40 + Math.random() * 30); }
      else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 700);
        }, 350);
      }
    };
    const id = setTimeout(tick, 300);
    return () => clearTimeout(id);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: '#04040f' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.76,0,0.24,1] }}
        >
          {/* Grid */}
          <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

          {/* Radial glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,245,255,0.055) 0%, transparent 65%)' }} />

          {/* Logo */}
          <motion.div
            className="flex flex-col items-center mb-12"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16,1,0.3,1] }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
              style={{
                background: 'linear-gradient(135deg, rgba(0,245,255,0.12) 0%, rgba(168,85,247,0.12) 100%)',
                border: '1px solid rgba(0,245,255,0.22)',
                boxShadow: '0 0 40px rgba(0,245,255,0.18), 0 1px 0 rgba(255,255,255,0.08) inset',
              }}
            >
              <span
                className="font-display font-black text-2xl"
                style={{
                  background: 'linear-gradient(135deg, #00f5ff, #a855f7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >S</span>
            </div>

            <p className="font-mono text-[11px] tracking-[0.2em] text-white/35 uppercase">
              Siddhesh Vetal
            </p>
          </motion.div>

          {/* Counter + bar */}
          <motion.div
            className="flex flex-col items-center gap-4 w-full px-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            style={{ maxWidth: 280 }}
          >
            {/* Number */}
            <div className="w-full flex justify-between items-baseline">
              <span className="font-mono text-[10px] text-white/25 tracking-widest uppercase">Loading</span>
              <span
                className="font-display font-black text-xl tabular-nums"
                style={{ background:'linear-gradient(135deg,#00f5ff,#a855f7)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}
              >
                {pct}<span className="text-sm">%</span>
              </span>
            </div>

            {/* Track */}
            <div className="w-full h-px bg-white/6 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, #00f5ff, #a855f7, #ec4899)',
                  width: `${pct}%`,
                  transition: 'width 0.08s linear',
                  boxShadow: '0 0 8px rgba(0,245,255,0.6)',
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
