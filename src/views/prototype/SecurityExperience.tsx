import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, KeyRound, CheckCheck, ArrowRight, ShieldCheck, Lock, Activity } from 'lucide-react';

export const SecurityExperience: React.FC = () => {
  const securityFeatures = [
    {
      id: 'fraud-detection',
      title: 'Real-Time Fraud Detection',
      icon: ShieldAlert,
      badge: 'Continuous AI Guard',
      color: 'from-brand-cyan/20 to-brand-500/20 text-brand-cyan border-brand-cyan/30',
      description:
        'Contextual anomaly detection instantly monitors spending velocity, unusual recipient VPAs, and geolocation discrepancies before money leaves the account.',
      points: ['Sub-15ms risk evaluation', 'Automated suspicious transaction holding', 'Zero false-positive algorithmic threshold'],
      glow: 'group-hover:shadow-[0_0_30px_-5px_rgba(0,242,254,0.3)]'
    },
    {
      id: 'secure-auth',
      title: 'Secure Authentication',
      icon: KeyRound,
      badge: 'FIDO2 & Biometric',
      color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30',
      description:
        'Hardware-backed cryptographic passkeys combined with biometric sensor validation replace vulnerable SMS OTPs with phishing-resistant security.',
      points: ['Secure Enclave device binding', 'Zero credential storage on server', 'Adaptive step-up biometric prompts'],
      glow: 'group-hover:shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)]'
    },
    {
      id: 'transaction-verification',
      title: 'Transaction Verification',
      icon: CheckCheck,
      badge: 'Cryptographic Audit',
      color: 'from-accent-blue/20 to-purple-500/20 text-accent-blue border-accent-blue/30',
      description:
        'Transparent multi-party signature protocols ensure every rupee transferred is verifiably acknowledged with immutable audit trails and recipient confirmations.',
      points: ['Tamper-proof distributed ledger verification', 'Plain-English recipient confirmation dialogs', 'Instant one-tap dispute and freeze capability'],
      glow: 'group-hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)]'
    },
  ];

  return (
    <section className="relative py-16 md:py-24">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-80 bg-brand-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-100 border border-white/10 text-xs font-mono text-emerald-400 mb-4">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>FINANCIAL INTEGRITY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Safe by Design
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Security is not an afterthought or an obstacle. In the SafeBank Prototype, trust is woven seamlessly into every interaction.
          </p>
        </div>

        {/* Three Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {securityFeatures.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`group rounded-2xl glass-card border border-white/[0.08] hover:border-white/20 p-6 sm:p-7 relative transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between ${feat.glow}`}
              >
                <div>
                  {/* Card Header: Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`p-3 rounded-xl bg-gradient-to-tr border ${feat.color} group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/[0.04] text-slate-300 border border-white/[0.06]">
                      {feat.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-cyan transition-colors">
                    {feat.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {feat.description}
                  </p>

                  {/* Bullet points */}
                  <div className="space-y-2.5 pt-4 border-t border-white/[0.06]">
                    {feat.points.map((pt, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom interactive indicator */}
                <div className="mt-8 pt-4 border-t border-white/[0.04] flex items-center justify-between text-xs text-slate-400 group-hover:text-slate-200">
                  <span className="font-mono text-[11px]">Prototype Safety Standard</span>
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
