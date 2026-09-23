import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lightbulb, Sparkles, ArrowRight, Layers, Bot, Shield, Check } from 'lucide-react';
import { PhaseProgress } from '../../components/PhaseProgress';

export const IdeatePage: React.FC = () => {
  useEffect(() => {
    document.title = "SafeBank — 03 Ideate Phase | Design Thinking";
    window.scrollTo(0, 0);
  }, []);

  const navigate = useNavigate();

  const ideatedConcepts = [
    {
      title: "Contextual SafeBank AI Assistant",
      icon: Bot,
      color: "from-brand-cyan/20 to-blue-500/20 text-brand-cyan",
      description: "An on-device conversational banking agent that explains balance movements, gives proactive savings ideas, and audits transaction safety on demand.",
      status: "Selected for Prototype"
    },
    {
      title: "Silent Multi-Factor Attestation",
      icon: Shield,
      color: "from-emerald-500/20 to-teal-500/20 text-emerald-400",
      description: "Eliminating clumsy SMS OTPs in favor of FIDO2 hardware passkeys and biometric validation, protecting seniors from voice/phishing fraud.",
      status: "Selected for Prototype"
    },
    {
      title: "Glanceable Dual-Mode UI",
      icon: Layers,
      color: "from-purple-500/20 to-pink-500/20 text-purple-400",
      description: "A dynamic layout supporting high-contrast essential banking for simplified users and rapid power features for digital natives.",
      status: "Selected for Prototype"
    }
  ];

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-100 flex flex-col justify-between">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        
        {/* Label */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-100 border border-brand-500/30 text-xs font-mono text-brand-400 mb-6">
          <Lightbulb className="w-3.5 h-3.5 text-brand-400" />
          <span>03 — IDEATE</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          Brainstorming & Solution Architecture
        </h1>
        <p className="text-slate-400 text-lg max-w-3xl mb-12">
          Generating wild ideas, clustering concepts through matrix prioritization, and selecting the highest-impact innovations for interactive prototyping.
        </p>

        {/* Selected Concepts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {ideatedConcepts.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="glass-card rounded-2xl border border-white/[0.1] p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-tr border border-white/10 ${item.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      <span>{item.status}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] text-xs font-mono text-slate-400">
                  Concept Matrix: High Feasibility / High Impact
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation to Prototype */}
        <div className="flex items-center justify-between p-6 rounded-2xl bg-gradient-to-r from-brand-500/20 via-brand-cyan/20 to-surface-100 border border-brand-cyan/40 shadow-glow-cyan">
          <div>
            <div className="text-xs font-mono text-brand-cyan uppercase">Current Active Phase</div>
            <div className="text-base font-bold text-white">05 — Prototype: Turn Ideas Into Experiences</div>
          </div>
          <button
            onClick={() => navigate('/prototype')}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-brand-500 to-brand-cyan text-slate-950 shadow-glow-emerald hover:scale-105 transition-all"
          >
            <span>Launch Prototype</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </main>

      <PhaseProgress />
    </div>
  );
};
