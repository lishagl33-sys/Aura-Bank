import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Shield, Sparkles, Menu, X, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const phases = [
    { id: 'empathize', label: 'Empathize', path: '/empathize', step: '01', done: true },
    { id: 'define', label: 'Define', path: '/define', step: '02', done: true },
    { id: 'ideate', label: 'Ideate', path: '/ideate', step: '03', done: true },
    { id: 'prototype', label: 'Prototype', path: '/prototype', step: '04', active: true },
    { id: 'test', label: 'Test', path: '/test', step: '05' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#090A0F]/80 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* SafeBank Logo */}
        <NavLink to="/prototype" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-brand-cyan shadow-glow-emerald group-hover:scale-105 transition-transform duration-300">
            <Shield className="w-5 h-5 text-white" />
            <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg tracking-tight text-white">SafeBank</span>
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                v2.4
              </span>
            </div>
            <span className="text-[11px] font-medium text-slate-400 -mt-0.5">Design Thinking Lab</span>
          </div>
        </NavLink>

        {/* Phase Pills Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-surface-100/90 border border-white/[0.06] shadow-inner" aria-label="Design Thinking Phases">
          {phases.map((phase) => {
            const isCurrent = location.pathname === phase.path || (phase.id === 'prototype' && location.pathname === '/');
            return (
              <NavLink
                key={phase.id}
                to={phase.path}
                className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isCurrent
                    ? 'bg-gradient-to-r from-brand-500/20 to-brand-cyan/20 text-white border border-brand-500/40 shadow-glow-emerald'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                }`}
              >
                {phase.done && !isCurrent && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-500/70" />
                )}
                {phase.active && isCurrent && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-cyan"></span>
                  </span>
                )}
                <span className="text-[10px] font-mono text-slate-500">{phase.step}</span>
                <span>{phase.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Action Button & Status */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[11px] text-slate-300">Phase 05 Active</span>
          </div>
          
          <a
            href="#prototype-showcase"
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-slate-950 hover:bg-slate-200 shadow-sm transition-all hover:scale-[1.02]"
          >
            <span>Live Prototype</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-800" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-surface-100 border border-white/10 text-slate-300 hover:text-white"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#090A0F] px-4 pt-3 pb-5 space-y-2">
          <div className="text-[11px] font-mono uppercase text-slate-400 px-2 py-1">Design Thinking Phases</div>
          {phases.map((phase) => {
            const isCurrent = location.pathname === phase.path || (phase.id === 'prototype' && location.pathname === '/');
            return (
              <NavLink
                key={phase.id}
                to={phase.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium ${
                  isCurrent
                    ? 'bg-brand-500/20 text-white border border-brand-500/30'
                    : 'text-slate-300 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-500">{phase.step}</span>
                  <span>{phase.label}</span>
                </div>
                {phase.done && <CheckCircle2 className="w-4 h-4 text-brand-500" />}
                {isCurrent && <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-500/20 text-brand-300">Active</span>}
              </NavLink>
            );
          })}
          <div className="pt-2">
            <a
              href="#prototype-showcase"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-brand-500 to-brand-cyan text-slate-950 font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-950" />
              <span>Explore Live Prototype</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
