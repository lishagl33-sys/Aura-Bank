import React, { useState } from 'react';
import { useBanking } from '../../context/BankingContext.js';
import {
  ArrowLeft,
  PhoneCall,
  ShieldAlert,
  Lock,
  Unlock,
  CheckCircle2,
  Copy,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  MessageSquare
} from 'lucide-react';

export const HelpSupportView: React.FC = () => {
  const { t, isCardFrozen, toggleCardFreeze, setScreen } = useBanking();
  const [copied, setCopied] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleCopyPhone = () => {
    navigator.clipboard?.writeText('18002022026');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const faqs = [
    {
      q: 'How do I change my 4-digit PIN?',
      a: 'Go to Settings > Security > Change Login PIN. Verify with your registered mobile OTP to set a new 4-digit PIN.'
    },
    {
      q: 'What is the daily IMPS/UPI transfer limit?',
      a: 'Aura Premier Savings accounts have a standard security daily transfer limit of ₹1,00,000. You can request higher limits with biometric verification.'
    },
    {
      q: 'What happens when I toggle Emergency Freeze?',
      a: 'Emergency Freeze immediately blocks all outward UPI, card swipe, and online transactions on your account. You can unfreeze anytime with one tap.'
    },
    {
      q: 'Are bill payments settled in real-time?',
      a: 'Yes, all electricity, water, mobile, and DTH payments are settled via Bharat Bill Payment System (BBPS) with instant cryptographic receipt generation.'
    }
  ];

  return (
    <div style={{ padding: '16px 20px 32px 20px', maxWidth: '440px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
        <button
          type="button"
          onClick={() => setScreen('dashboard')}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            padding: '8px',
            borderRadius: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
            {t.helpSupport}
          </h2>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
            24x7 Customer Priority Care
          </span>
        </div>
      </div>

      {/* Emergency Freeze Toggle Card */}
      <div style={{
        background: isCardFrozen ? 'rgba(239, 68, 68, 0.12)' : 'var(--bg-card)',
        border: isCardFrozen ? '1.5px solid rgba(239, 68, 68, 0.5)' : '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '18px',
        marginBottom: '20px',
        boxShadow: 'var(--shadow-card)',
        transition: 'all 0.25s ease'
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: isCardFrozen ? 'rgba(239, 68, 68, 0.2)' : 'rgba(59, 130, 246, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isCardFrozen ? '#ef4444' : 'var(--accent-blue)',
              flexShrink: 0
            }}>
              {isCardFrozen ? <Lock size={20} /> : <ShieldAlert size={20} />}
            </div>
            <div>
              <h3 style={{ fontSize: '0.94rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                {t.emergencyFreeze}
              </h3>
              <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', margin: '4px 0 0 0', lineHeight: 1.3 }}>
                {t.freezeSubtitle}
              </p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{
            fontSize: '0.8rem',
            fontWeight: 800,
            color: isCardFrozen ? '#ef4444' : '#10b981'
          }}>
            {isCardFrozen ? t.cardFrozen : t.cardActive}
          </span>
          <button
            type="button"
            onClick={toggleCardFreeze}
            style={{
              background: isCardFrozen ? '#10b981' : '#ef4444',
              color: '#ffffff',
              border: 'none',
              padding: '6px 14px',
              borderRadius: 'var(--radius-pill)',
              fontSize: '0.78rem',
              fontWeight: 800,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease'
            }}
          >
            {isCardFrozen ? <Unlock size={14} /> : <Lock size={14} />}
            <span>{isCardFrozen ? 'Unfreeze Account' : 'Freeze Now'}</span>
          </button>
        </div>
      </div>

      {/* 24x7 Customer Care Card */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        padding: '18px',
        border: '1px solid var(--border-color)',
        marginBottom: '20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'rgba(16, 185, 129, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#10b981'
          }}>
            <PhoneCall size={20} />
          </div>
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              {t.helpline}
            </h4>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
              Dedicated Banking Support Executives
            </span>
          </div>
        </div>

        <div style={{
          background: 'var(--bg-input)',
          borderRadius: '12px',
          padding: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block' }}>Toll Free Line</span>
            <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '0.5px' }}>
              1800-202-2026
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyPhone}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid var(--border-color)',
              color: copied ? '#10b981' : 'var(--text-primary)',
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '0.76rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* FAQs Accordion */}
      <div>
        <h4 style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Frequently Asked Questions
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                style={{
                  background: 'var(--bg-card)',
                  borderRadius: '12px',
                  border: '1px solid var(--border-color)',
                  overflow: 'hidden'
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    background: 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    color: 'var(--text-primary)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px'
                  }}
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {isOpen && (
                  <div style={{
                    padding: '0 14px 12px 14px',
                    fontSize: '0.76rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.45,
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '10px'
                  }}>
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
