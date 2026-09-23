import React, { useState } from 'react';
import { Bot, Sparkles, Send, RefreshCw, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';

interface AiAssistantProps {
  currentBalance?: string;
  isCompact?: boolean;
}

export const AiAssistantCard: React.FC<AiAssistantProps> = ({ currentBalance = '₹1,24,580', isCompact = false }) => {
  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [customInput, setCustomInput] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'assistant'; text: string; details?: any }>>([]);

  const suggestions = [
    "Why did my balance change?",
    "Help me save money",
    "Is this transaction safe?"
  ];

  const handleChipClick = (question: string) => {
    setActiveQuestion(question);
    setIsTyping(true);

    // Simulate realistic dynamic AI response
    setTimeout(() => {
      let responseText = '';
      let details: any = null;

      if (question === "Why did my balance change?") {
        responseText = `Your current balance is ${currentBalance}. Here is what moved in the last 48 hours:`;
        details = {
          type: 'balance_breakdown',
          items: [
            { name: 'Monthly Salary Credit', amount: '+₹85,000', positive: true },
            { name: 'Amazon Order #408-9821', amount: '-₹3,499', positive: false },
            { name: 'Electricity Utility Bill', amount: '-₹1,820', positive: false },
            { name: 'Swiggy Gourmet Delivery', amount: '-₹450', positive: false },
          ],
          summary: 'Net positive change of +₹79,231 this week. All entries matched verified merchant locks.'
        };
      } else if (question === "Help me save money") {
        responseText = `Based on your average monthly spend pattern of ₹34,200, you have surplus liquidity. Here are 2 tailored recommendations:`;
        details = {
          type: 'savings_plan',
          tips: [
            {
              title: 'Auto-Sweep to 7.1% High-Yield FD',
              desc: 'Move ₹50,000 idle funds above your monthly safety buffer to earn ₹3,550 annual interest.'
            },
            {
              title: 'Recurring Subscription Audit',
              desc: 'You have 3 recurring streaming/utility direct-debits due next Tuesday totalling ₹1,299.'
            }
          ]
        };
      } else if (question === "Is this transaction safe?") {
        responseText = `Real-time risk engine evaluated your pending and recent transfers:`;
        details = {
          type: 'security_score',
          score: '99.4/100',
          status: 'Maximum Safety Verified',
          checks: [
            'No unknown recipient UPI VPA flags',
            'SIM & Device binding hardware token active',
            'Behavioral biometric velocity within normal range (< 0.2% variance)'
          ]
        };
      } else {
        responseText = `I analyzed your request: "${question}". SafeBank AI is continuously monitoring your account with zero-knowledge safeguards and 256-bit encryption.`;
      }

      setChatHistory([
        { role: 'user', text: question },
        { role: 'assistant', text: responseText, details }
      ]);
      setIsTyping(false);
    }, 600);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim()) return;
    const q = customInput.trim();
    setCustomInput('');
    handleChipClick(q);
  };

  const resetChat = () => {
    setActiveQuestion(null);
    setChatHistory([]);
  };

  return (
    <div className={`rounded-2xl glass-card border border-white/[0.1] p-4 sm:p-5 relative overflow-hidden transition-all duration-300 ${isCompact ? 'text-xs' : ''}`}>
      {/* Decorative gradient border top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-brand-cyan via-brand-500 to-accent-blue" />
      
      {/* Card Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-cyan/20 to-brand-500/20 text-brand-cyan border border-brand-cyan/30 shadow-glow-cyan">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-white tracking-wide">SafeBank AI</h3>
              <span className="flex items-center gap-1 text-[10px] font-mono px-1.5 py-0.5 rounded bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20">
                <Sparkles className="w-2.5 h-2.5" />
                Context Aware
              </span>
            </div>
            <p className="text-[11px] text-slate-400">Intelligent Banking Companion</p>
          </div>
        </div>

        {chatHistory.length > 0 && (
          <button
            onClick={resetChat}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.05] transition-colors text-xs flex items-center gap-1"
            title="Reset Conversation"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="text-[11px] hidden sm:inline">Reset</span>
          </button>
        )}
      </div>

      {/* Primary Message Bubble */}
      <div className="p-3.5 rounded-xl bg-surface-100/90 border border-white/[0.06] mb-3">
        <div className="flex items-start gap-2.5">
          <div className="w-2 h-2 rounded-full bg-brand-cyan mt-1.5 shrink-0 animate-ping" />
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            Hi! How can I help you today?
          </p>
        </div>
      </div>

      {/* Suggestion Chips */}
      <div className="mb-3">
        <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <span>Instant Suggestions</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => handleChipClick(suggestion)}
              id={`chip-${suggestion.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              className={`text-xs px-3 py-1.5 rounded-lg border font-medium text-left transition-all duration-200 ${
                activeQuestion === suggestion
                  ? 'bg-brand-500/20 text-brand-cyan border-brand-cyan/40 shadow-glow-cyan'
                  : 'bg-white/[0.03] text-slate-300 border-white/[0.08] hover:bg-white/[0.08] hover:border-white/20'
              }`}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Typing Indicator */}
      {isTyping && (
        <div className="p-3 rounded-xl bg-brand-500/10 border border-brand-500/20 text-xs text-brand-cyan flex items-center gap-2 mb-3 animate-pulse">
          <Bot className="w-3.5 h-3.5 animate-spin" />
          <span>SafeBank AI is analyzing your financial security signals...</span>
        </div>
      )}

      {/* Dynamic Response Box */}
      {!isTyping && chatHistory.length > 0 && (
        <div className="p-4 rounded-xl bg-surface-100/90 border border-brand-cyan/20 mb-3 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
            <span className="text-xs font-semibold text-brand-cyan flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Analysis
            </span>
            <span className="text-[10px] font-mono text-slate-400">Just now</span>
          </div>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {chatHistory[1]?.text}
          </p>

          {/* Balance breakdown card if applicable */}
          {chatHistory[1]?.details?.type === 'balance_breakdown' && (
            <div className="space-y-1.5 pt-1">
              {chatHistory[1].details.items.map((item: any, i: number) => (
                <div key={i} className="flex items-center justify-between text-xs py-1 px-2.5 rounded-lg bg-black/30 border border-white/[0.04]">
                  <span className="text-slate-300">{item.name}</span>
                  <span className={`font-mono font-semibold ${item.positive ? 'text-emerald-400' : 'text-slate-300'}`}>
                    {item.amount}
                  </span>
                </div>
              ))}
              <p className="text-[11px] text-slate-400 pt-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-brand-500 shrink-0" />
                <span>{chatHistory[1].details.summary}</span>
              </p>
            </div>
          )}

          {/* Savings plan card if applicable */}
          {chatHistory[1]?.details?.type === 'savings_plan' && (
            <div className="space-y-2 pt-1">
              {chatHistory[1].details.tips.map((tip: any, i: number) => (
                <div key={i} className="p-2.5 rounded-lg bg-brand-500/[0.08] border border-brand-500/20 text-xs">
                  <div className="font-semibold text-brand-cyan mb-0.5">{tip.title}</div>
                  <div className="text-slate-300 text-[11px]">{tip.desc}</div>
                </div>
              ))}
            </div>
          )}

          {/* Security status card if applicable */}
          {chatHistory[1]?.details?.type === 'security_score' && (
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs">
                <span className="text-emerald-400 font-semibold">{chatHistory[1].details.status}</span>
                <span className="font-mono text-white font-bold">{chatHistory[1].details.score}</span>
              </div>
              <ul className="space-y-1 text-[11px] text-slate-300">
                {chatHistory[1].details.checks.map((chk: string, idx: number) => (
                  <li key={idx} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span>{chk}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Input Field */}
      <form onSubmit={handleCustomSubmit} className="relative flex items-center">
        <input
          type="text"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Ask SafeBank AI (e.g. Can I afford this?)..."
          className="w-full text-xs py-2.5 pl-3.5 pr-10 rounded-xl bg-surface-200 border border-white/[0.1] text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan/50 focus:ring-1 focus:ring-brand-cyan/50 transition-all"
        />
        <button
          type="submit"
          disabled={!customInput.trim()}
          className="absolute right-1.5 p-1.5 rounded-lg bg-brand-500 text-slate-950 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-brand-400 transition-colors"
          aria-label="Send query"
        >
          <Send className="w-3 h-3" />
        </button>
      </form>
    </div>
  );
};
