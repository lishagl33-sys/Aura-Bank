import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartHandshake, Users, ArrowRight, CheckCircle2, Shield } from 'lucide-react';
import { PhaseProgress } from '../../components/PhaseProgress';

export const EmpathizePage: React.FC = () => {
  useEffect(() => {
    document.title = "SafeBank — 01 Empathize Phase | Design Thinking";
    window.scrollTo(0, 0);
  }, []);

  const navigate = useNavigate();

  const personas = [
    {
      name: "Geeta Devi (Age 58)",
      role: "First-time Digital Banking User",
      traits: "Apprehensive about online scams, prefers voice cues & large touch targets, values absolute transparency.",
      quote: "I am scared that pressing the wrong button will wipe out my life savings.",
      need: "High contrast, simplified mode, instant reassuring confirmations."
    },
    {
      name: "Rahul Sharma (Age 29)",
      role: "Tech-Comfortable Urban Professional",
      traits: "Values 1-tap velocity, detailed categorised ledger, smart AI savings suggestions, instant QR payments.",
      quote: "I want zero delays, total visibility over subscriptions, and solid biometrics.",
      need: "Fast-track flows, rich analytics, automatic high-yield sweep deposits."
    }
  ];

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-100 flex flex-col justify-between">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        
        {/* Label */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-100 border border-brand-500/30 text-xs font-mono text-brand-400 mb-6">
          <HeartHandshake className="w-3.5 h-3.5 text-brand-400" />
          <span>01 — EMPATHIZE</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Understanding Real Humans Behind the Numbers
        </h1>
        <p className="text-slate-400 text-lg max-w-3xl mb-12">
          Through in-depth customer interviews, field observations, and emotional journey mapping, we identified the dual spectrum of banking anxiety in modern India.
        </p>

        {/* Personas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {personas.map((p, idx) => (
            <div key={idx} className="glass-card rounded-2xl border border-white/[0.1] p-6 relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-400 flex items-center justify-center font-bold">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{p.name}</h3>
                  <div className="text-xs font-mono text-brand-cyan">{p.role}</div>
                </div>
              </div>

              <blockquote className="p-3.5 rounded-xl bg-surface-200 border-l-2 border-brand-500 text-xs text-slate-300 italic mb-4">
                "{p.quote}"
              </blockquote>

              <div className="space-y-2 text-xs text-slate-400">
                <div><strong className="text-slate-200">Behavior:</strong> {p.traits}</div>
                <div><strong className="text-emerald-400">Design Response:</strong> {p.need}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation to next */}
        <div className="flex items-center justify-between p-6 rounded-2xl bg-surface-100 border border-white/[0.08]">
          <div>
            <div className="text-xs font-mono text-slate-400 uppercase">Next Phase</div>
            <div className="text-base font-bold text-white">02 — Define: Clarifying the Problem Statement</div>
          </div>
          <button
            onClick={() => navigate('/define')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-white text-slate-950 hover:bg-slate-200 transition-colors"
          >
            <span>Proceed to Define</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </main>

      <PhaseProgress />
    </div>
  );
};
