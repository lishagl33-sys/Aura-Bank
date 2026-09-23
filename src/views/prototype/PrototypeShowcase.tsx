import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  Eye,
  EyeOff,
  Send,
  CreditCard,
  ArrowRightLeft,
  QrCode,
  Lock,
  Smartphone,
  Monitor,
  ShoppingBag,
  Utensils,
  Briefcase,
  Zap,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ExternalLink,
  Wifi,
  Battery,
  Sliders,
  X,
  Fingerprint,
  Info
} from 'lucide-react';
import { AiAssistantCard } from './AiAssistantCard';

export const PrototypeShowcase: React.FC = () => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [showBalance, setShowBalance] = useState<boolean>(true);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const transactions = [
    {
      id: 'tx-1',
      title: 'Amazon Online Order',
      category: 'Shopping & Retail',
      icon: ShoppingBag,
      color: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
      date: 'Today, 2:45 PM',
      amount: '-₹3,499',
      isCredit: false,
      status: 'Verified Purchase',
      method: 'SafeCard •• 8841',
    },
    {
      id: 'tx-2',
      title: 'Swiggy Gourmet Delivery',
      category: 'Food & Dining',
      icon: Utensils,
      color: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
      date: 'Today, 1:15 PM',
      amount: '-₹450',
      isCredit: false,
      status: 'Instant Settlement',
      method: 'UPI Auto-Verify',
    },
    {
      id: 'tx-3',
      title: 'Monthly Salary Credit',
      category: 'Direct Corp Payroll',
      icon: Briefcase,
      color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
      date: 'Sep 20, 9:00 AM',
      amount: '+₹85,000',
      isCredit: true,
      status: 'NEFT Confirmed',
      method: 'Primary Savings',
    },
    {
      id: 'tx-4',
      title: 'Electricity Utility Bill',
      category: 'State Power Board (BESCOM)',
      icon: Zap,
      color: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
      date: 'Sep 18, 11:20 AM',
      amount: '-₹1,820',
      isCredit: false,
      status: 'BBPS Cleared',
      method: 'Direct Debit',
    },
  ];

  const handleQuickAction = (actionName: string) => {
    setActiveModal(actionName);
  };

  const handleActionComplete = (msg: string) => {
    setActiveModal(null);
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  return (
    <section id="prototype-showcase" className="relative py-16 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header & Viewport Switcher */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-brand-cyan uppercase tracking-wider mb-1">
              <span className="w-2 h-2 rounded-full bg-brand-cyan" />
              <span>Interactive Application Mockup</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Live SafeBank Dashboard
            </h2>
          </div>

          {/* Desktop / Mobile Switcher Buttons */}
          <div className="flex items-center p-1 rounded-xl bg-surface-100 border border-white/[0.08] shadow-inner">
            <button
              onClick={() => setDeviceMode('desktop')}
              id="switch-desktop-view"
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                deviceMode === 'desktop'
                  ? 'bg-gradient-to-r from-brand-500/30 to-brand-cyan/20 text-white border border-brand-cyan/40 shadow-glow-cyan'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Desktop Browser</span>
            </button>
            <button
              onClick={() => setDeviceMode('mobile')}
              id="switch-mobile-view"
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                deviceMode === 'mobile'
                  ? 'bg-gradient-to-r from-brand-500/30 to-brand-cyan/20 text-white border border-brand-cyan/40 shadow-glow-cyan'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Mobile Phone</span>
            </button>
          </div>
        </div>

        {/* Mockup Frame Container */}
        <div className="relative mx-auto flex justify-center">
          
          {/* DESKTOP VIEW */}
          {deviceMode === 'desktop' && (
            <motion.div
              key="desktop-mockup"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="w-full rounded-2xl bg-[#0B0D17] border border-white/[0.12] shadow-2xl overflow-hidden ring-1 ring-white/[0.05]"
            >
              {/* Browser Window Header */}
              <div className="bg-[#121526] border-b border-white/[0.08] px-4 py-3 flex items-center justify-between gap-4">
                {/* Traffic lights */}
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>

                {/* Browser URL Bar */}
                <div className="flex-1 max-w-lg mx-auto flex items-center justify-center gap-2 px-4 py-1.5 rounded-lg bg-surface-300 border border-white/[0.08] text-xs font-mono text-slate-300">
                  <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span className="text-emerald-400 font-medium">https://</span>
                  <span className="text-slate-200">app.safebank.internal/dashboard/rahul</span>
                  <span className="ml-auto text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-sans font-medium">
                    256-bit TLS 1.3
                  </span>
                </div>

                <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                  <span className="hidden sm:inline">User: Rahul Sharma</span>
                </div>
              </div>

              {/* Desktop Dashboard Internal Content */}
              <div className="p-6 md:p-8 bg-gradient-to-b from-[#0B0D17] via-[#0E111F] to-[#090A0F]">
                
                {/* Dashboard Top Header Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08] mb-8">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-tr from-brand-600 to-brand-cyan text-white shadow-glow-emerald">
                      <Shield className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-400">Good morning,</span>
                        <span className="text-base font-bold text-white">Rahul Sharma</span>
                      </div>
                      <div className="text-xs text-slate-400 flex items-center gap-2">
                        <span>Savings A/C •• 9042</span>
                        <span className="text-slate-600">•</span>
                        <span className="text-emerald-400 font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> KYC Verified
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Security Status Badge on Desktop Header */}
                  <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-surface-100 border border-emerald-500/30 shadow-glow-emerald">
                    <div className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <span>Security Status:</span>
                        <span className="text-emerald-400 font-mono">SHIELD ACTIVE</span>
                      </div>
                      <div className="text-[11px] text-slate-400">Zero threats detected • Biometric lock active</div>
                    </div>
                  </div>
                </div>

                {/* Grid: Left Column (Balance + Quick Actions + Transactions), Right Column (AI Assistant + Security Status Card) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  
                  {/* Left Column - 7 Columns */}
                  <div className="lg:col-span-7 space-y-6">
                    
                    {/* Total Balance Card */}
                    <div className="relative rounded-2xl p-6 bg-gradient-to-br from-surface-100 via-[#161B2E] to-surface-100 border border-white/[0.1] shadow-xl overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-brand-cyan/15 to-transparent rounded-full blur-2xl pointer-events-none" />
                      
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs uppercase font-mono tracking-wider text-slate-400">Total Balance</span>
                          <button
                            onClick={() => setShowBalance(!showBalance)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.05] transition-colors flex items-center gap-1 text-xs"
                            aria-label={showBalance ? "Hide balance" : "Show balance"}
                          >
                            {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            <span className="text-[11px]">{showBalance ? 'Hide' : 'Reveal'}</span>
                          </button>
                        </div>

                        {/* Balance display: ₹1,24,580 */}
                        <div className="flex items-baseline gap-3 mb-4">
                          <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
                            {showBalance ? '₹1,24,580' : '••••••••'}
                          </span>
                          {showBalance && (
                            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                              +12.4% this month
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-3 border-t border-white/[0.06] gap-2">
                          <div>Available Limit: <span className="text-slate-200 font-mono">₹5,00,000</span></div>
                          <div>Daily Transfer Cap: <span className="text-slate-200 font-mono">₹1,00,000</span></div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Actions (Send Money, Pay Bills, Transfer, Scan) */}
                    <div>
                      <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
                        <span>Quick Actions</span>
                        <span className="text-brand-cyan text-[11px]">Instant 1-Tap</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        <button
                          onClick={() => handleQuickAction('Send Money')}
                          id="btn-send-money"
                          className="group p-4 rounded-xl glass-card hover:border-brand-500/40 text-left transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                        >
                          <div className="w-10 h-10 rounded-xl bg-brand-500/15 text-brand-400 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-slate-950 transition-all">
                            <Send className="w-5 h-5" />
                          </div>
                          <div className="text-sm font-bold text-white group-hover:text-brand-400 transition-colors">Send Money</div>
                          <div className="text-[11px] text-slate-400">To UPI / Contact</div>
                        </button>

                        <button
                          onClick={() => handleQuickAction('Pay Bills')}
                          id="btn-pay-bills"
                          className="group p-4 rounded-xl glass-card hover:border-accent-blue/40 text-left transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                        >
                          <div className="w-10 h-10 rounded-xl bg-accent-blue/15 text-accent-blue flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-accent-blue group-hover:text-white transition-all">
                            <CreditCard className="w-5 h-5" />
                          </div>
                          <div className="text-sm font-bold text-white group-hover:text-accent-blue transition-colors">Pay Bills</div>
                          <div className="text-[11px] text-slate-400">Utilities & DTH</div>
                        </button>

                        <button
                          onClick={() => handleQuickAction('Transfer')}
                          id="btn-transfer"
                          className="group p-4 rounded-xl glass-card hover:border-brand-cyan/40 text-left transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                        >
                          <div className="w-10 h-10 rounded-xl bg-brand-cyan/15 text-brand-cyan flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-brand-cyan group-hover:text-slate-950 transition-all">
                            <ArrowRightLeft className="w-5 h-5" />
                          </div>
                          <div className="text-sm font-bold text-white group-hover:text-brand-cyan transition-colors">Transfer</div>
                          <div className="text-[11px] text-slate-400">NEFT / RTGS / IMPS</div>
                        </button>

                        <button
                          onClick={() => handleQuickAction('Scan')}
                          id="btn-scan"
                          className="group p-4 rounded-xl glass-card hover:border-purple-400/40 text-left transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                        >
                          <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-400 flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-purple-500 group-hover:text-white transition-all">
                            <QrCode className="w-5 h-5" />
                          </div>
                          <div className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">Scan</div>
                          <div className="text-[11px] text-slate-400">Any QR Code</div>
                        </button>
                      </div>
                    </div>

                    {/* Recent Transactions List (Amazon, Swiggy, Salary, Electricity Bill) */}
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                        <span>Recent Transactions</span>
                        <span className="text-slate-400">Real-Time Ledger</span>
                      </div>

                      <div className="space-y-2.5">
                        {transactions.map((tx) => {
                          const IconComp = tx.icon;
                          return (
                            <div
                              key={tx.id}
                              onClick={() => handleQuickAction(`Transaction Details: ${tx.title}`)}
                              className="group flex items-center justify-between p-3.5 rounded-xl glass-card hover:bg-white/[0.04] border border-white/[0.06] cursor-pointer transition-all duration-150"
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${tx.color}`}>
                                  <IconComp className="w-5 h-5" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-white group-hover:text-brand-cyan transition-colors">
                                    {tx.title}
                                  </div>
                                  <div className="text-xs text-slate-400 flex items-center gap-2">
                                    <span>{tx.category}</span>
                                    <span className="text-slate-600">•</span>
                                    <span className="text-[11px]">{tx.date}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="text-right">
                                <div className={`text-sm font-mono font-bold ${tx.isCredit ? 'text-emerald-400' : 'text-slate-200'}`}>
                                  {tx.amount}
                                </div>
                                <div className="text-[11px] text-emerald-400/90 font-mono flex items-center justify-end gap-1">
                                  <CheckCircle2 className="w-3 h-3" />
                                  <span>{tx.status}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>

                  {/* Right Column - 5 Columns: AI Assistant Card + Security Card */}
                  <div className="lg:col-span-5 space-y-6">
                    
                    {/* SafeBank AI Assistant Card Component */}
                    <AiAssistantCard currentBalance="₹1,24,580" />

                    {/* Security Status Box */}
                    <div className="rounded-2xl glass-card border border-emerald-500/20 p-5 bg-gradient-to-br from-surface-100 via-surface-100 to-emerald-950/20">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                          <Fingerprint className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">SafeBank Security Vault</div>
                          <div className="text-xs text-slate-400">Zero-Trust Protected Session</div>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs text-slate-300 mb-4">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-black/20">
                          <span className="text-slate-400">Hardware Attestation</span>
                          <span className="text-emerald-400 font-mono font-semibold">Active (FIDO2)</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-black/20">
                          <span className="text-slate-400">Transaction Risk Score</span>
                          <span className="text-emerald-400 font-mono font-semibold">0.02% (Lowest)</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-black/20">
                          <span className="text-slate-400">Session Encryption</span>
                          <span className="text-slate-200 font-mono">ChaCha20-Poly1305</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 text-[11px] text-brand-cyan flex items-start gap-2">
                        <Info className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>All operations undergo automated anomaly verification with sub-second rollback protection.</span>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            </motion.div>
          )}

          {/* MOBILE PHONE VIEW */}
          {deviceMode === 'mobile' && (
            <motion.div
              key="mobile-mockup"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-[380px] rounded-[44px] bg-[#0A0C16] border-[8px] border-slate-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden ring-1 ring-white/10"
            >
              {/* Phone Status Bar + Dynamic Island */}
              <div className="pt-3 px-6 pb-2 bg-[#0E111F] text-white flex items-center justify-between text-xs">
                <span className="font-semibold text-[13px] tracking-tight">9:41</span>
                {/* Dynamic island pill */}
                <div className="w-24 h-5 rounded-full bg-black border border-white/10 flex items-center justify-center gap-1.5 px-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[9px] font-mono text-slate-300">SafeBank</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Wifi className="w-3.5 h-3.5" />
                  <Battery className="w-4 h-4" />
                </div>
              </div>

              {/* Mobile Dashboard Scrollable View */}
              <div className="p-4 space-y-4 max-h-[640px] overflow-y-auto">
                
                {/* SafeBank Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-brand-cyan flex items-center justify-center text-white">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400">Good morning,</div>
                      <div className="text-xs font-bold text-white">Rahul Sharma</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] text-emerald-400 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>SECURE</span>
                  </div>
                </div>

                {/* Mobile Balance Card */}
                <div className="rounded-2xl p-4 bg-gradient-to-br from-surface-100 to-[#181E33] border border-white/10">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                    <span>Total Balance</span>
                    <button onClick={() => setShowBalance(!showBalance)} className="text-slate-400 hover:text-white">
                      {showBalance ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div className="text-2xl font-bold text-white mb-2">
                    {showBalance ? '₹1,24,580' : '••••••••'}
                  </div>
                  <div className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Protected by 256-bit encryption</span>
                  </div>
                </div>

                {/* Mobile Quick Actions (Send, Pay, Transfer, Scan) */}
                <div className="grid grid-cols-4 gap-2">
                  <button
                    onClick={() => handleQuickAction('Send Money')}
                    className="p-2 rounded-xl bg-surface-100 border border-white/[0.08] text-center"
                  >
                    <div className="w-8 h-8 mx-auto rounded-lg bg-brand-500/20 text-brand-400 flex items-center justify-center mb-1">
                      <Send className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-200">Send</span>
                  </button>

                  <button
                    onClick={() => handleQuickAction('Pay Bills')}
                    className="p-2 rounded-xl bg-surface-100 border border-white/[0.08] text-center"
                  >
                    <div className="w-8 h-8 mx-auto rounded-lg bg-accent-blue/20 text-accent-blue flex items-center justify-center mb-1">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-200">Bills</span>
                  </button>

                  <button
                    onClick={() => handleQuickAction('Transfer')}
                    className="p-2 rounded-xl bg-surface-100 border border-white/[0.08] text-center"
                  >
                    <div className="w-8 h-8 mx-auto rounded-lg bg-brand-cyan/20 text-brand-cyan flex items-center justify-center mb-1">
                      <ArrowRightLeft className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-200">Transfer</span>
                  </button>

                  <button
                    onClick={() => handleQuickAction('Scan')}
                    className="p-2 rounded-xl bg-surface-100 border border-white/[0.08] text-center"
                  >
                    <div className="w-8 h-8 mx-auto rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center mb-1">
                      <QrCode className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-200">Scan</span>
                  </button>
                </div>

                {/* Mobile SafeBank AI Card */}
                <AiAssistantCard currentBalance="₹1,24,580" isCompact={true} />

                {/* Mobile Recent Transactions */}
                <div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Recent Transactions
                  </div>
                  <div className="space-y-2">
                    {transactions.map((tx) => (
                      <div
                        key={tx.id}
                        onClick={() => handleQuickAction(`Transaction Details: ${tx.title}`)}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-surface-100/90 border border-white/[0.06] text-xs cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${tx.color}`}>
                            <tx.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="font-semibold text-white text-[12px]">{tx.title}</div>
                            <div className="text-[10px] text-slate-400">{tx.date}</div>
                          </div>
                        </div>
                        <div className="text-right font-mono font-bold text-xs">
                          <div className={tx.isCredit ? 'text-emerald-400' : 'text-slate-200'}>
                            {tx.amount}
                          </div>
                          <div className="text-[9px] text-emerald-400">Verified</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Mobile Home Swipe Indicator */}
              <div className="pt-2 pb-3 bg-[#0A0C16] flex justify-center">
                <div className="w-32 h-1 rounded-full bg-slate-600" />
              </div>

            </motion.div>
          )}

        </div>

        {/* Interactive Action Modal */}
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="w-full max-w-md rounded-2xl bg-surface-100 border border-brand-cyan/30 p-6 shadow-2xl relative">
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08]"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-brand-500/20 text-brand-400 border border-brand-500/30">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{activeModal}</h3>
                  <p className="text-xs text-slate-400">SafeBank Sandbox Simulation</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-surface-200 border border-white/[0.06] mb-5 text-xs text-slate-300 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Account:</span>
                  <span className="text-white font-mono">Savings •• 9042</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Available Balance:</span>
                  <span className="text-emerald-400 font-mono">₹1,24,580</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Security Check:</span>
                  <span className="text-brand-cyan font-mono">Zero-Trust Verified</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setActiveModal(null)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 border border-white/10"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleActionComplete(`Successfully processed "${activeModal}" through SafeBank Security Engine!`)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-brand-500 to-brand-cyan text-slate-950 font-bold shadow-glow-emerald"
                >
                  Confirm & Simulate
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Toast feedback */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-surface-100 border border-emerald-500/40 text-emerald-300 shadow-2xl animate-in slide-in-from-bottom-5 duration-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="text-xs font-medium">{toastMessage}</span>
          </div>
        )}

      </div>
    </section>
  );
};
