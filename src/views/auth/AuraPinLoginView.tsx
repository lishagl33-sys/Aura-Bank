import React, { useState } from 'react';
import { useBanking } from '../../context/BankingContext.js';
import { Shield, Eye, EyeOff, Lock, Delete, ArrowRight, Globe, CheckCircle2 } from 'lucide-react';
import { LanguageCode } from '../../utils/translations.js';

export const AuraPinLoginView: React.FC = () => {
  const { t, language, setLanguage, login } = useBanking();
  const [pin, setPin] = useState<string>('');
  const [showPin, setShowPin] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const handleKeyClick = (val: string) => {
    setError('');
    if (pin.length < 4) {
      const nextPin = pin + val;
      setPin(nextPin);
      if (nextPin.length === 4) {
        verifyPin(nextPin);
      }
    }
  };

  const handleDelete = () => {
    setError('');
    setPin(prev => prev.slice(0, -1));
  };

  const handleClear = () => {
    setError('');
    setPin('');
  };

  const verifyPin = (candidatePin: string) => {
    if (candidatePin === '1234') {
      setIsSuccess(true);
      setError('');
      setTimeout(() => {
        login();
      }, 500);
    } else {
      setError(t.invalidPin);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length !== 4) {
      setError(t.enterPin);
      return;
    }
    verifyPin(pin);
  };

  const handleQuickDemo = () => {
    setPin('1234');
    verifyPin('1234');
  };

  const languages: { code: LanguageCode; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
    { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
    { code: 'te', label: 'Telugu', native: 'తెలుగు' }
  ];

  return (
    <div style={{ padding: '16px 20px 32px 20px', maxWidth: '440px', margin: '0 auto' }}>
      {/* Language Selector Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'var(--bg-card)',
        padding: '8px 12px',
        borderRadius: 'var(--radius-pill)',
        border: '1px solid var(--border-color)',
        marginBottom: '24px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 600 }}>
          <Globe size={15} style={{ color: 'var(--accent-blue)' }} />
          <span>Language:</span>
        </div>
        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
          {languages.map(lang => (
            <button
              key={lang.code}
              type="button"
              onClick={() => setLanguage(lang.code)}
              style={{
                background: language === lang.code ? 'var(--accent-blue)' : 'transparent',
                color: language === lang.code ? '#ffffff' : 'var(--text-secondary)',
                border: 'none',
                padding: '4px 10px',
                borderRadius: 'var(--radius-pill)',
                fontSize: '0.76rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {lang.native}
            </button>
          ))}
        </div>
      </div>

      {/* Brand Header */}
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 14px auto',
          boxShadow: '0 10px 25px -5px rgba(59, 130, 246, 0.4)'
        }}>
          <Shield size={32} color="#ffffff" />
        </div>
        <h1 style={{
          fontSize: '1.45rem',
          fontWeight: 800,
          color: 'var(--text-primary)',
          letterSpacing: '-0.3px',
          margin: 0
        }}>
          {t.appName}
        </h1>
        <p style={{
          fontSize: '0.86rem',
          color: 'var(--text-secondary)',
          margin: '4px 0 0 0'
        }}>
          {t.appTagline}
        </p>
      </div>

      {/* PIN Card (Bank of Baroda Inspired Layout) */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px 20px',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-card)',
        marginBottom: '20px',
        position: 'relative'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '18px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--accent-blue)', fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '4px' }}>
            <Lock size={13} />
            <span>FIDO2 HARDWARE ENCLAVE</span>
          </div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
            {t.enterPin}
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: '4px 0 0 0' }}>
            {t.loginSubtitle}
          </p>
        </div>

        {/* 4-Digit Display */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '16px'
        }}>
          {[0, 1, 2, 3].map(idx => {
            const hasDigit = pin.length > idx;
            return (
              <div
                key={idx}
                style={{
                  width: '46px',
                  height: '52px',
                  borderRadius: '12px',
                  background: hasDigit ? 'var(--bg-glass-active)' : 'var(--bg-input)',
                  border: hasDigit
                    ? (isSuccess ? '2px solid #10b981' : '2px solid var(--accent-blue)')
                    : '1.5px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.4rem',
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  boxShadow: hasDigit ? '0 0 12px rgba(59, 130, 246, 0.25)' : 'none',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                {hasDigit ? (showPin ? pin[idx] : '●') : ''}
              </div>
            );
          })}

          {/* Show / Hide Toggle Button */}
          <button
            type="button"
            onClick={() => setShowPin(!showPin)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '8px'
            }}
            title={showPin ? t.hidePin : t.showPin}
          >
            {showPin ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {/* Error / Success Feedback */}
        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '10px',
            padding: '8px 12px',
            color: '#ef4444',
            fontSize: '0.8rem',
            textAlign: 'center',
            marginBottom: '16px',
            fontWeight: 600
          }}>
            {error}
          </div>
        )}

        {isSuccess && (
          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '10px',
            padding: '8px 12px',
            color: '#10b981',
            fontSize: '0.82rem',
            textAlign: 'center',
            marginBottom: '16px',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}>
            <CheckCircle2 size={16} />
            <span>PIN Verified! Opening Aura Secure Dashboard...</span>
          </div>
        )}

        {/* Tactile Keypad (0-9) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '10px',
          maxWidth: '280px',
          margin: '0 auto 16px auto'
        }}>
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map(k => (
            <button
              key={k}
              type="button"
              onClick={() => {
                if (k === 'C') handleClear();
                else if (k === '⌫') handleDelete();
                else handleKeyClick(k);
              }}
              style={{
                height: '50px',
                borderRadius: '14px',
                background: k === 'C' || k === '⌫' ? 'rgba(255, 255, 255, 0.05)' : 'var(--bg-glass)',
                border: '1px solid var(--border-color)',
                color: k === 'C' ? '#ef4444' : 'var(--text-primary)',
                fontSize: k === 'C' || k === '⌫' ? '0.95rem' : '1.25rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.15s ease',
                userSelect: 'none'
              }}
              onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.94)')}
              onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
              onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
            >
              {k === '⌫' ? <Delete size={18} /> : k}
            </button>
          ))}
        </div>

        {/* Submit Button */}
        <button
          type="button"
          onClick={handleManualSubmit}
          disabled={pin.length !== 4}
          style={{
            width: '100%',
            height: '48px',
            borderRadius: '12px',
            background: pin.length === 4
              ? 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))'
              : 'rgba(255, 255, 255, 0.08)',
            color: pin.length === 4 ? '#ffffff' : 'var(--text-muted)',
            border: 'none',
            fontSize: '0.92rem',
            fontWeight: 700,
            cursor: pin.length === 4 ? 'pointer' : 'not-allowed',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.2s ease',
            boxShadow: pin.length === 4 ? '0 4px 15px rgba(59, 130, 246, 0.35)' : 'none'
          }}
        >
          <span>{t.loginButton}</span>
          <ArrowRight size={17} />
        </button>
      </div>

      {/* 1-Tap Quick Demo Login Shortcut */}
      <button
        type="button"
        onClick={handleQuickDemo}
        style={{
          width: '100%',
          padding: '12px',
          borderRadius: '12px',
          background: 'rgba(59, 130, 246, 0.1)',
          border: '1px dashed var(--accent-blue)',
          color: 'var(--accent-blue)',
          fontSize: '0.84rem',
          fontWeight: 700,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          transition: 'all 0.2s ease'
        }}
      >
        <Shield size={16} />
        <span>{t.demoLogin}</span>
      </button>
    </div>
  );
};
