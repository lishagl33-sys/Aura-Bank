import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ShieldCheck,
  CheckCircle2,
  Smartphone,
  Fingerprint,
  Receipt,
  AlertCircle,
  Play,
  RotateCcw,
  Sparkles,
  ChevronDown
} from 'lucide-react';

interface FlowStep {
  id: string;
  number: string;
  name: string;
  shortDesc: string;
  explanation: string;
  technicalDetails: string[];
  designRationale: string;
  icon: any;
  color: string;
}

export const TransactionFlow: React.FC = () => {
  const [selectedStepId, setSelectedStepId] = useState<string>('transaction');

  const steps: FlowStep[] = [
    {
      id: 'transaction',
      number: '01',
      name: 'TRANSACTION',
      shortDesc: 'Initiation & Recipient Selection',
      explanation:
        'The user selects an action (e.g. Send Money to Priya Sharma) and enters the amount. SafeBank auto-populates known safe contacts and validates IFSC/UPI formats before submission.',
      technicalDetails: [
        'VPA syntax validation & NPCI account resolution',
        'Offline intent buffering if signal temporarily drops',
        'Daily aggregate limits pre-calculated locally'
      ],
      designRationale:
        'Prevents user typos by displaying the verified legal beneficiary name in large, unmistakable typography before progressing.',
      icon: Smartphone,
      color: 'from-brand-cyan to-blue-500',
    },
    {
      id: 'security-check',
      number: '02',
      name: 'SECURITY CHECK',
      shortDesc: 'Automated Real-Time AI Scoring',
      explanation:
        'SafeBank background risk engine evaluates geolocation velocity, device fingerprint integrity, and beneficiary historical safety without pausing the UI.',
      technicalDetails: [
        'Behavioral biometrics check (typing cadence & screen touch angle)',
        'Known fraud blacklist query in < 15 milliseconds',
        'Zero-trust hardware token attestation'
      ],
      designRationale:
        'Runs silently in the background so tech-savvy and low-literacy users alike experience zero unnecessary friction on legitimate transfers.',
      icon: ShieldCheck,
      color: 'from-amber-400 to-orange-500',
    },
    {
      id: 'user-confirmation',
      number: '03',
      name: 'USER CONFIRMATION',
      shortDesc: 'Biometric Touch & Clear Prompt',
      explanation:
        'A high-contrast confirmation sheet displays the exact amount and recipient photo/avatar. The user authorizes the transfer with a single biometric fingerprint or Secure PIN.',
      technicalDetails: [
        'FIDO2 WebAuthn biometric sensor handshake',
        'Dynamic cryptographic transaction payload signing',
        'Session replay protection with one-time cryptographic nonces'
      ],
      designRationale:
        'Explicit, jargon-free visual confirmation ensures users have a conscious moment of reassurance and clear confirmation without cognitive overload.',
      icon: Fingerprint,
      color: 'from-brand-500 to-emerald-400',
    },
    {
      id: 'completed',
      number: '04',
      name: 'COMPLETED',
      shortDesc: 'Instant Settlement & Receipt',
      explanation:
        'Money is securely dispatched. An immutable transaction hash is logged, balance updates instantly with animation, and an accessible audio-visual chime confirms success.',
      technicalDetails: [
        'Immediate local state balance update (optimistic UI with rollback)',
        'Offline-capable PDF and WhatsApp/SMS shareable receipt',
        'Automated post-transaction audit logging'
      ],
      designRationale:
        'Delivers instant psychological closure with sensory confirmation (visual badge + sound cue), eliminating user anxiety about whether money was sent twice.',
      icon: CheckCircle2,
      color: 'from-emerald-400 to-brand-cyan',
    },
  ];

  const currentStep = steps.find((s) => s.id === selectedStepId) || steps[0];

  const handleNextStep = () => {
    const currentIndex = steps.findIndex((s) => s.id === selectedStepId);
    const nextIndex = (currentIndex + 1) % steps.length;
    setSelectedStepId(steps[nextIndex].id);
  };

  return (
    <section id="transaction-flow" className="relative py-16 md:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-100 border border-white/10 text-xs font-mono text-brand-cyan mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-cyan" />
            <span>INTERACTIVE ARCHITECTURE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Transaction Safety Flow
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Click on any phase of the transaction pipeline below to examine how SafeBank balances ultra-tight security safeguards with effortless user experience.
          </p>
        </div>

        {/* Pipeline Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Vertical Visual Flow Column (Left - 5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 px-2 flex items-center justify-between">
              <span>Interactive Pipeline</span>
              <span className="text-slate-400">Click a step</span>
            </div>

            {steps.map((step, idx) => {
              const isSelected = step.id === selectedStepId;
              const Icon = step.icon;

              return (
                <React.Fragment key={step.id}>
                  {/* Step Card */}
                  <motion.div
                    onClick={() => setSelectedStepId(step.id)}
                    id={`flow-step-${step.id}`}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className={`cursor-pointer p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                      isSelected
                        ? 'bg-surface-100 border-brand-cyan/50 shadow-glow-cyan ring-1 ring-brand-cyan/40'
                        : 'bg-surface-100/50 hover:bg-surface-100/80 border-white/[0.08] hover:border-white/20'
                    }`}
                  >
                    {/* Active accent bar */}
                    {isSelected && (
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-brand-cyan to-brand-500" />
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3.5 pl-1">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs transition-colors ${
                            isSelected
                              ? 'bg-gradient-to-tr from-brand-500 to-brand-cyan text-slate-950 font-bold'
                              : 'bg-white/[0.06] text-slate-400'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono text-slate-500">{step.number}</span>
                            <h4 className={`text-sm font-bold tracking-wide ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                              {step.name}
                            </h4>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">{step.shortDesc}</p>
                        </div>
                      </div>

                      {isSelected && (
                        <div className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/30">
                          Viewing
                        </div>
                      )}
                    </div>
                  </motion.div>

                  {/* Flow Arrow (except after last step) */}
                  {idx < steps.length - 1 && (
                    <div className="flex justify-center py-1">
                      <div className={`p-1.5 rounded-full border transition-all ${
                        isSelected ? 'bg-brand-cyan/10 border-brand-cyan/40 text-brand-cyan' : 'bg-surface-100 border-white/10 text-slate-500'
                      }`}>
                        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}

            {/* Step controller */}
            <div className="pt-2 flex gap-2">
              <button
                onClick={handleNextStep}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-200 flex items-center justify-center gap-2 transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-brand-cyan" />
                <span>Next Step in Pipeline</span>
              </button>
            </div>
          </div>

          {/* Detailed Inspector Card (Right - 7 Cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-2xl border border-white/[0.1] p-6 sm:p-8 relative overflow-hidden"
              >
                {/* Ambient glow badge */}
                <div className="flex items-center justify-between pb-6 border-b border-white/[0.08] mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-gradient-to-tr from-brand-500/20 to-brand-cyan/20 text-brand-cyan border border-brand-cyan/30">
                      <currentStep.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-brand-cyan uppercase tracking-wider">
                        Step {currentStep.number} Analysis
                      </div>
                      <h3 className="text-2xl font-bold text-white tracking-tight">
                        {currentStep.name}
                      </h3>
                    </div>
                  </div>
                  <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Live Verified
                  </span>
                </div>

                {/* Explanation */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">Step Explanation</h4>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed bg-surface-100/60 p-4 rounded-xl border border-white/[0.04]">
                    {currentStep.explanation}
                  </p>
                </div>

                {/* Design Thinking Rationale */}
                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase text-slate-400 mb-2">Design Thinking Rationale</h4>
                  <div className="p-4 rounded-xl bg-brand-cyan/5 border border-brand-cyan/20 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    <p>{currentStep.designRationale}</p>
                  </div>
                </div>

                {/* Technical Controls Applied */}
                <div>
                  <h4 className="text-xs font-mono uppercase text-slate-400 mb-3">Underlying Security Guardrails</h4>
                  <div className="space-y-2">
                    {currentStep.technicalDetails.map((tech, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs text-slate-300 p-2.5 rounded-lg bg-surface-200/50 border border-white/[0.04]">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
