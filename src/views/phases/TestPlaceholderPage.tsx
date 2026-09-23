import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, ArrowLeft, Shield, Sparkles } from 'lucide-react';
import { PhaseProgress } from '../../components/PhaseProgress';

export const TestPlaceholderPage: React.FC = () => {
  useEffect(() => {
    document.title = "SafeBank — 06 Test Phase (Queued) | Design Thinking";
    window.scrollTo(0, 0);
  }, []);

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-100 flex flex-col justify-between">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16 md:py-24 text-center">
        
        {/* Label */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-100 border border-brand-cyan/30 text-xs font-mono text-brand-cyan mb-8">
          <Clock className="w-3.5 h-3.5 text-brand-cyan" />
          <span>PHASE 06 — TESTING (QUEUED)</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
          Next Horizon: User Testing & Validation
        </h1>

        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          The <span className="text-white font-semibold">Prototype Phase</span> is successfully finalized and ready for lab validation. The Test phase will run comprehensive task completion trials with real customer personas.
        </p>

        {/* Status card */}
        <div className="glass-card rounded-3xl border border-white/[0.1] p-8 max-w-lg mx-auto text-left mb-10 shadow-2xl">
          <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-4">
            <span className="text-xs font-mono uppercase text-slate-400">Phase Completion Status</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
              Prototype Ready
            </span>
          </div>

          <div className="space-y-3 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Interactive Banking Dashboard: Active</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>SafeBank AI Contextual Assistant: Integrated</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Transaction Pipeline & User Journey: Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Security Experience Guardrails: Operational</span>
            </div>
          </div>
        </div>

        {/* Back to Prototype */}
        <button
          onClick={() => navigate('/prototype')}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-xs bg-white text-slate-950 hover:bg-slate-200 transition-all shadow-md hover:scale-105"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Prototype Phase</span>
        </button>

      </main>

      <PhaseProgress />
    </div>
  );
};
