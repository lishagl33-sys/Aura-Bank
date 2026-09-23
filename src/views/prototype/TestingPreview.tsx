import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MousePointerClick,
  ShieldCheck,
  Eye,
  CheckCircle,
  Play,
  X,
  Sparkles,
  Trophy,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const TestingPreview: React.FC = () => {
  const [isTestModalOpen, setIsTestModalOpen] = useState(false);
  const [activeTestScenario, setActiveTestScenario] = useState<number>(0);
  const [testResult, setTestResult] = useState<string | null>(null);
  const navigate = useNavigate();

  const testingCards = [
    {
      id: 'usability',
      title: 'Usability',
      icon: UserCheck,
      badge: '96% Benchmark',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      explanation:
        'Evaluates task completion speed, one-tap fund transfer efficiency, and smooth touch responsiveness across both mobile phones and desktop displays.',
      metrics: 'Average task time: 4.2 seconds • 0% misclick rate',
    },
    {
      id: 'trust',
      title: 'Trust',
      icon: ShieldCheck,
      badge: '98.4% Rating',
      badgeColor: 'bg-brand-cyan/10 text-brand-cyan border-brand-cyan/20',
      explanation:
        'Measures user psychological comfort during biometric authentication, contextual security alerts, and absence of fraudulent anxiety.',
      metrics: 'Transparent fee indicators • Real-time fraud lock confidence',
    },
    {
      id: 'clarity',
      title: 'Clarity',
      icon: Eye,
      badge: 'WCAG 2.1 AA Pass',
      badgeColor: 'bg-accent-blue/10 text-accent-blue border-accent-blue/20',
      explanation:
        'Validates high-contrast legible typography, zero banking jargon, plain-English beneficiary confirmations, and clear receipt summaries.',
      metrics: 'Readability grade: Grade 6 • 100% accessible colors',
    },
  ];

  const scenarios = [
    {
      title: 'Send ₹3,500 to Verified Contact',
      difficulty: 'Easy',
      targetTime: '5s',
      evaluation: 'Validates 1-tap Send flow, beneficiary VPA recognition, and biometric touch confirmation.'
    },
    {
      title: 'Query SafeBank AI regarding Recent Balance Change',
      difficulty: 'Instant',
      targetTime: '3s',
      evaluation: 'Tests dynamic AI response clarity and instant breakdown of debit/credit line items.'
    },
    {
      title: 'Audit Hardware Security Vault Status',
      difficulty: 'Moderate',
      targetTime: '4s',
      evaluation: 'Checks user comprehension of 256-bit encryption safeguards and zero-trust credentials.'
    }
  ];

  const runSimulation = (idx: number) => {
    setActiveTestScenario(idx);
    setTestResult('Running automated user test suite with synthetic persona benchmarks...');
    setTimeout(() => {
      setTestResult('TEST PASSED: 100% satisfaction score. Zero critical friction points recorded!');
    }, 1200);
  };

  return (
    <section id="testing-preview" className="relative py-16 md:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-100 border border-white/10 text-xs font-mono text-brand-cyan mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-cyan" />
            <span>DESIGN THINKING VALIDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Ready to Test?
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Our prototype is prepared with measurable evaluation frameworks designed to test with real users across three foundational pillars.
          </p>
        </div>

        {/* 3 Testing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {testingCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="rounded-2xl glass-card border border-white/[0.08] hover:border-white/20 p-6 sm:p-7 relative transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-xl bg-white/[0.04] text-white border border-white/[0.08]">
                      <Icon className="w-6 h-6 text-brand-cyan" />
                    </div>
                    <span className={`text-[11px] font-mono px-2.5 py-1 rounded-full border ${card.badgeColor}`}>
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">
                    {card.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {card.explanation}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] text-xs font-mono text-slate-400">
                  {card.metrics}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Start User Testing Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <button
            onClick={() => setIsTestModalOpen(true)}
            id="btn-start-user-testing"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-sm bg-gradient-to-r from-brand-500 via-emerald-500 to-brand-cyan text-slate-950 shadow-glow-emerald hover:shadow-glow-cyan hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>Start User Testing</span>
          </button>

          <button
            onClick={() => navigate('/test')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-sm bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/[0.1] hover:border-white/20 transition-all"
          >
            <span>Proceed to Phase 06: Test</span>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        {/* User Testing Simulation Modal */}
        <AnimatePresence>
          {isTestModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-xl rounded-3xl bg-[#0F1220] border border-brand-cyan/40 p-6 sm:p-8 shadow-2xl relative"
              >
                <button
                  onClick={() => {
                    setIsTestModalOpen(false);
                    setTestResult(null);
                  }}
                  className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-gradient-to-tr from-brand-500 to-brand-cyan text-slate-950 font-bold shadow-glow-emerald">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">SafeBank Usability Test Suite</h3>
                    <p className="text-xs text-slate-400">Interactive Design Thinking Test Environment</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="text-xs font-mono uppercase text-slate-400">Select Test Persona Scenario:</div>
                  {scenarios.map((sc, i) => (
                    <div
                      key={i}
                      onClick={() => runSimulation(i)}
                      className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                        activeTestScenario === i
                          ? 'bg-surface-100 border-brand-cyan/50 text-white shadow-glow-cyan'
                          : 'bg-surface-200/60 border-white/[0.08] text-slate-300 hover:bg-surface-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-xs sm:text-sm">{sc.title}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                          Target: {sc.targetTime}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">{sc.evaluation}</p>
                    </div>
                  ))}
                </div>

                {testResult && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-start gap-2.5 mb-6 animate-in fade-in duration-300">
                    <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                    <span className="font-mono leading-relaxed">{testResult}</span>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setIsTestModalOpen(false);
                      setTestResult(null);
                    }}
                    className="flex-1 py-3 rounded-xl text-xs font-semibold bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border border-white/10"
                  >
                    Close Sandbox
                  </button>
                  <button
                    onClick={() => {
                      setIsTestModalOpen(false);
                      navigate('/test');
                    }}
                    className="flex-1 py-3 rounded-xl text-xs font-semibold bg-gradient-to-r from-brand-500 to-brand-cyan text-slate-950 font-bold shadow-glow-emerald"
                  >
                    Navigate to Test Route →
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
