import { useState, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Loader       from './components/Loader';
import CustomCursor from './components/CustomCursor';
import Navbar       from './components/Navbar';
import ParticleBg   from './components/ParticleBg';
import Footer       from './components/Footer';

const Hero       = lazy(() => import('./sections/Hero'));
const About      = lazy(() => import('./sections/About'));
const Experience = lazy(() => import('./sections/Experience'));
const Skills     = lazy(() => import('./sections/Skills'));
const Projects   = lazy(() => import('./sections/Projects'));
const Contact    = lazy(() => import('./sections/Contact'));

export default function App() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Loader onComplete={() => setReady(true)} />

      <AnimatePresence>
        {ready && (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.16,1,0.3,1] }}
          >
            <CustomCursor />

            {/* Fixed background layers */}
            <div className="fixed inset-0 z-0" style={{ background: '#04040f' }} />
            <ParticleBg />

            {/* Animated gradient blobs */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
              <div className="blob-1 absolute rounded-full" style={{
                width: 700, height: 700, top: '-15%', left: '-10%',
                background: 'radial-gradient(circle, rgba(0,245,255,0.055) 0%, transparent 65%)',
                filter: 'blur(60px)',
              }} />
              <div className="blob-2 absolute rounded-full" style={{
                width: 600, height: 600, bottom: '5%', right: '-8%',
                background: 'radial-gradient(circle, rgba(168,85,247,0.055) 0%, transparent 65%)',
                filter: 'blur(60px)',
              }} />
              <div className="absolute rounded-full" style={{
                width: 400, height: 400, top: '45%', left: '35%',
                background: 'radial-gradient(circle, rgba(236,72,153,0.028) 0%, transparent 65%)',
                filter: 'blur(80px)',
              }} />
              <div className="absolute inset-0 grid-bg opacity-[0.35]" />
            </div>

            {/* App shell */}
            <div className="relative z-10">
              <Navbar />
              <main>
                <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
                  <Hero />
                  <About />
                  <Experience />
                  <Skills />
                  <Projects />
                  <Contact />
                </Suspense>
              </main>
              <Footer />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
