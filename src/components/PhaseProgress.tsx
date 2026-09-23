import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';

export const PhaseProgress: React.FC = () => {
  const navigate = useNavigate();

  const phases = [
    { name: 'EMPATHIZE', status: 'completed', path: '/empathize' },
    { name: 'DEFINE', status: 'completed', path: '/define' },
    { name: 'IDEATE', status: 'completed', path: '/ideate' },
    { name: 'PROTOTYPE', status: 'current', path: '/prototype' },
    { name: 'TEST', status: 'upcoming', path: '/test' },
  ];

  return (
    <footer className="w-full border-t border-white/[0.08] bg-[#090A0F]/90 backdrop-blur-xl py-10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Progress Container */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/[0.08] relative overflow-hidden">
          {/* Background ambient glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
            
            {/* Phase steps */}
            <div className="w-full lg:w-auto">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-brand-400" />
                <span>Design Thinking Methodology Progress</span>
              </div>
              
              <div className="flex flex-wrap items-center gap-2 sm:gap-3" id="phase-progress-stepper">
                {phases.map((phase) => {
                  const isCompleted = phase.status === 'completed';
                  const isCurrent = phase.status === 'current';

                  return (
                    <button
                      key={phase.name}
                      onClick={() => navigate(phase.path)}
                      id={`phase-step-${phase.name.toLowerCase()}`}
                      className={`group flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-300 ${
                        isCurrent
                          ? 'bg-gradient-to-r from-brand-500/25 to-brand-cyan/25 text-white border border-brand-cyan/50 shadow-glow-cyan ring-1 ring-brand-cyan/30'
                          : isCompleted
                          ? 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/[0.08]'
                          : 'bg-white/[0.02] text-slate-500 hover:text-slate-400 border border-white/[0.04]'
                      }`}
                    >
                      <span className="font-mono">{phase.name}</span>
                      {isCompleted && (
                        <span className="flex items-center justify-center w-4 h-4 rounded-full bg-brand-500/20 text-brand-400">
                          <Check className="w-3 h-3 stroke-[2.5]" />
                        </span>
                      )}
                      {isCurrent && (
                        <span className="relative flex h-2.5 w-2.5 ml-0.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-cyan shadow-[0_0_8px_#00F2FE]"></span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Next Phase CTA */}
            <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => navigate('/test')}
                id="btn-continue-to-testing"
                className="group flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-brand-500 via-emerald-500 to-brand-cyan text-slate-950 shadow-glow-emerald hover:shadow-glow-cyan hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>Continue to Testing</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>
        </div>

        {/* Brand footer details */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-white/[0.05] text-xs text-slate-400">
          <div>
            © 2026 SafeBank Financial Architecture. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>256-bit AES Financial Encryption</span>
            <span>WCAG 2.1 AA Compliant</span>
            <span>Design Thinking Phase 04</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
