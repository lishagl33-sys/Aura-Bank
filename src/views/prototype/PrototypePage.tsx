import React, { useEffect } from 'react';
import { PrototypeHero } from './PrototypeHero';
import { PrototypeShowcase } from './PrototypeShowcase';
import { SecurityExperience } from './SecurityExperience';
import { TransactionFlow } from './TransactionFlow';
import { UserJourney } from './UserJourney';
import { TestingPreview } from './TestingPreview';
import { PhaseProgress } from '../../components/PhaseProgress';

export const PrototypePage: React.FC = () => {
  useEffect(() => {
    document.title = "SafeBank — 05 Prototype Phase | Design Thinking";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#090A0F] text-slate-100 flex flex-col justify-between selection:bg-brand-500/30 selection:text-brand-400">
      
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-brand-cyan/10 via-brand-500/5 to-transparent blur-[120px]" />
        <div className="absolute top-[35%] right-[-10%] w-[500px] h-[500px] bg-brand-cyan/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[140px]" />
      </div>

      <main className="flex-1">
        {/* 1. HERO */}
        <PrototypeHero />

        {/* 2 & 3. PROTOTYPE SHOWCASE & INTERACTIVE AI ASSISTANT */}
        <PrototypeShowcase />

        {/* 4. SECURITY EXPERIENCE ("Safe by Design") */}
        <SecurityExperience />

        {/* 5. TRANSACTION FLOW (Interactive Visual Flow) */}
        <TransactionFlow />

        {/* 6. USER JOURNEY (Responsive Horizontal/Vertical Stack) */}
        <UserJourney />

        {/* 7. TESTING PREVIEW ("Ready to Test?") */}
        <TestingPreview />
      </main>

      {/* 8. PHASE PROGRESS (Bottom Footer) */}
      <PhaseProgress />

    </div>
  );
};
