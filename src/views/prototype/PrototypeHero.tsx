import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Layers, Sparkles, Shield, Cpu } from 'lucide-react';

export const PrototypeHero: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden">
      {/* Background radial gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-gradient-to-b from-brand-cyan/15 via-brand-500/10 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-accent-blue/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        
        {/* Small Label: 05 — PROTOTYPE */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-100/90 border border-brand-500/30 text-xs font-mono font-medium text-brand-400 mb-6 shadow-glow-emerald backdrop-blur-md"
        >
          <span className="flex h-2 w-2 rounded-full bg-brand-cyan animate-pulse" />
          <span className="tracking-wider">05 — PROTOTYPE</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-300">Design Thinking Sprint</span>
        </motion.div>

        {/* Heading: Turn Ideas Into Experiences */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]"
        >
          Turn Ideas Into <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Experiences
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
        >
          Transform the strongest ideas into a simple, secure and intuitive banking experience.
        </motion.p>

        {/* CTAs: Explore Prototype and View User Flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollToSection('prototype-showcase')}
            id="hero-explore-prototype-btn"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-brand-500 via-emerald-500 to-brand-cyan text-slate-950 shadow-glow-emerald hover:shadow-glow-cyan hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>Explore Prototype</span>
          </button>

          <button
            onClick={() => scrollToSection('transaction-flow')}
            id="hero-view-user-flow-btn"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm bg-white/[0.05] hover:bg-white/[0.1] text-slate-200 border border-white/[0.12] hover:border-white/20 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            <Layers className="w-4 h-4 text-brand-cyan" />
            <span>View User Flow</span>
          </button>
        </motion.div>

        {/* Quick Highlights Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-14 pt-8 border-t border-white/[0.06] grid grid-cols-2 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left"
        >
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div className="p-2 rounded-lg bg-brand-500/10 text-brand-400">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-200">Zero-Friction Safety</div>
              <div className="text-[11px] text-slate-400">Contextual guardrails</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div className="p-2 rounded-lg bg-brand-cyan/10 text-brand-cyan">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-200">Embedded SafeAI</div>
              <div className="text-[11px] text-slate-400">Instant financial insights</div>
            </div>
          </div>

          <div className="col-span-2 sm:col-span-1 flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-200">Adaptive UI Modes</div>
              <div className="text-[11px] text-slate-400">Desktop & Mobile parity</div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
