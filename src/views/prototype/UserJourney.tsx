import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  LogIn,
  LayoutDashboard,
  Zap,
  ShieldAlert,
  CheckCheck,
  Trophy,
  ArrowRight,
  ArrowDown,
  Info,
  Clock,
  Sparkles
} from 'lucide-react';

interface JourneyStep {
  id: string;
  label: string;
  icon: any;
  duration: string;
  frictionScore: string;
  focus: string;
  desc: string;
}

export const UserJourney: React.FC = () => {
  const [activeStepId, setActiveStepId] = useState<string>('ACTION');

  const journeySteps: JourneyStep[] = [
    {
      id: 'LOGIN',
      label: 'LOGIN',
      icon: LogIn,
      duration: '0.8s',
      frictionScore: 'Zero (Passkey)',
      focus: 'Frictionless Identity',
      desc: 'Hardware biometric token authentication replaces cumbersome passwords while completely eliminating credential phishing risks.'
    },
    {
      id: 'DASHBOARD',
      label: 'DASHBOARD',
      icon: LayoutDashboard,
      duration: 'Immediate',
      frictionScore: 'Low (Intuitive)',
      focus: 'Immediate Financial Context',
      desc: 'Glanceable overview with privacy eye toggle, verified recent history, and contextual AI suggestions tailored to current liquidity.'
    },
    {
      id: 'ACTION',
      label: 'ACTION',
      icon: Zap,
      duration: '1.2s',
      frictionScore: 'Minimal (1-Tap)',
      focus: 'Fitts’s Law Sized Buttons',
      desc: 'Large touch targets (Send, Pay, Transfer, Scan) provide generous tap margins suited for both seniors and mobile speed-users.'
    },
    {
      id: 'SECURITY CHECK',
      label: 'SECURITY CHECK',
      icon: ShieldAlert,
      duration: '15ms (Silent)',
      frictionScore: 'Invisible',
      focus: 'Contextual AI Risk Guard',
      desc: 'Continuous anomaly evaluation verifies recipient reputation and behavioral cadence without interrupting the user journey.'
    },
    {
      id: 'CONFIRMATION',
      label: 'CONFIRMATION',
      icon: CheckCheck,
      duration: '1.5s',
      frictionScore: 'Intentional Pause',
      focus: 'Psychological Certainty',
      desc: 'Plain-English summary of beneficiary name and transfer amount prevents accidental misdirected transfers before authorization.'
    },
    {
      id: 'SUCCESS',
      label: 'SUCCESS',
      icon: Trophy,
      duration: '0.4s',
      frictionScore: 'High Satisfaction',
      focus: 'Sensory Closure',
      desc: 'Instant settlement animation with verifiable cryptographic receipt and immediate account balance reconciliation.'
    },
  ];

  const activeStep = journeySteps.find((s) => s.id === activeStepId) || journeySteps[2];

  return (
    <section className="relative py-16 md:py-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-100 border border-white/10 text-xs font-mono text-emerald-400 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>END-TO-END EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            The SafeBank User Journey
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            From seamless unlock to final receipt, each milestone is engineered to minimize cognitive strain and eliminate financial anxiety.
          </p>
        </div>

        {/* Stepper Container: Horizontal on Desktop, Vertical on Mobile */}
        <div className="glass-card rounded-2xl border border-white/[0.1] p-6 sm:p-8 mb-8">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-2">
            {journeySteps.map((step, idx) => {
              const isCurrent = step.id === activeStepId;
              const Icon = step.icon;

              return (
                <React.Fragment key={step.id}>
                  {/* Step Item */}
                  <motion.button
                    onClick={() => setActiveStepId(step.id)}
                    id={`journey-step-${step.id.toLowerCase().replace(/\s+/g, '-')}`}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className={`w-full lg:w-auto flex-1 flex flex-row lg:flex-col items-center justify-start lg:justify-center gap-3 p-3.5 rounded-xl border text-left lg:text-center transition-all duration-300 ${
                      isCurrent
                        ? 'bg-gradient-to-b from-brand-500/25 to-brand-cyan/20 border-brand-cyan/50 shadow-glow-cyan text-white'
                        : 'bg-surface-100/60 hover:bg-surface-100 border-white/[0.06] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isCurrent
                        ? 'bg-brand-cyan text-slate-950 font-bold'
                        : 'bg-white/[0.06] text-slate-300'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex flex-col items-start lg:items-center">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                        Phase 0{idx + 1}
                      </span>
                      <span className={`text-xs font-bold tracking-tight whitespace-nowrap ${isCurrent ? 'text-white' : 'text-slate-300'}`}>
                        {step.label}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-400/90 mt-0.5">
                        {step.duration}
                      </span>
                    </div>
                  </motion.button>

                  {/* Flow Separator */}
                  {idx < journeySteps.length - 1 && (
                    <>
                      {/* Desktop Horizontal Arrow */}
                      <div className="hidden lg:flex items-center text-slate-600 px-1">
                        <ArrowRight className="w-4 h-4 text-slate-500" />
                      </div>
                      {/* Mobile Vertical Arrow */}
                      <div className="flex lg:hidden justify-center py-0.5 text-slate-600">
                        <ArrowDown className="w-3.5 h-3.5 text-slate-500" />
                      </div>
                    </>
                  )}
                </React.Fragment>
              );
            })}
          </div>

        </div>

        {/* Selected Step Deep Dive */}
        <div className="rounded-2xl bg-surface-100 border border-brand-cyan/30 p-6 sm:p-7 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-5 border-b border-white/[0.08] mb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-500 to-brand-cyan flex items-center justify-center text-slate-950 font-bold shadow-glow-emerald">
                <activeStep.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-brand-cyan uppercase tracking-wider">
                  Active Milestone
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {activeStep.label} — {activeStep.focus}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <span className="px-3 py-1 rounded-lg bg-surface-200 border border-white/[0.08] text-slate-300">
                Latency: <span className="text-emerald-400 font-semibold">{activeStep.duration}</span>
              </span>
              <span className="px-3 py-1 rounded-lg bg-surface-200 border border-white/[0.08] text-slate-300">
                Friction Level: <span className="text-brand-cyan font-semibold">{activeStep.frictionScore}</span>
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
            {activeStep.desc}
          </p>

        </div>

      </div>
    </section>
  );
};
