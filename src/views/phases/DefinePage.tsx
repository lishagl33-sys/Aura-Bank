import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { PhaseProgress } from '../../components/PhaseProgress';

export const DefinePage: React.FC = () => {
  useEffect(() => {
    document.title = "SafeBank — 02 Define Phase | Design Thinking";
    window.scrollTo(0, 0);
  }, []);

  const navigate = useNavigate();

  const coreProblems = [
    {
      title: "The Jargon & Fear Barrier",
      summary: "Traditional mobile apps overwhelm users with terms like 'NEFT IFSC Mandate', complex transaction PINs, and ambiguous error codes that trigger panic.",
      hwm: "How might we communicate financial actions in unambiguous, plain language that builds instinctive confidence?"
    },
    {
      title: "Security Friction Paradox",
      summary: "Adding more OTPs, captchas, and SMS codes irritates tech-savvy users while confusing first-time users, without stopping modern social-engineering scams.",
      hwm: "How might we deliver financial-grade safety invisibly through device attestation and contextual AI biometrics?"
    },
    {
      title: "One-Size-Fits-None Interface",
      summary: "Cluttered dashboards fail both elderly users seeking clarity and power users seeking velocity.",
      hwm: "How might we create an adaptive interface that scales its density gracefully across all comfort levels?"
    }
  ];

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-100 flex flex-col justify-between">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        
        {/* Label */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-100 border border-brand-500/30 text-xs font-mono text-brand-400 mb-6">
          <Target className="w-3.5 h-3.5 text-brand-400" />
          <span>02 — DEFINE</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Framing the Right Problem
        </h1>
        <p className="text-slate-400 text-lg max-w-3xl mb-12">
          Synthesizing our research into actionable Point-of-View (POV) statements and How-Might-We (HMW) design challenges.
        </p>

        {/* Problems List */}
        <div className="space-y-6 mb-12">
          {coreProblems.map((prob, idx) => (
            <div key={idx} className="glass-card rounded-2xl border border-white/[0.1] p-6 sm:p-7">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20">
                  Challenge 0{idx + 1}
                </span>
                <h3 className="text-lg font-bold text-white">{prob.title}</h3>
              </div>
              <p className="text-sm text-slate-400 mb-4">{prob.summary}</p>
              <div className="p-3.5 rounded-xl bg-surface-200/90 border border-brand-cyan/20 text-xs sm:text-sm text-brand-cyan font-medium">
                🎯 {prob.hwm}
              </div>
            </div>
          ))}
        </div>

        {/* Navigation to next */}
        <div className="flex items-center justify-between p-6 rounded-2xl bg-surface-100 border border-white/[0.08]">
          <div>
            <div className="text-xs font-mono text-slate-400 uppercase">Next Phase</div>
            <div className="text-base font-bold text-white">03 — Ideate: Brainstorming High-Impact Solutions</div>
          </div>
          <button
            onClick={() => navigate('/ideate')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-white text-slate-950 hover:bg-slate-200 transition-colors"
          >
            <span>Proceed to Ideate</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </main>

      <PhaseProgress />
    </div>
  );
};
