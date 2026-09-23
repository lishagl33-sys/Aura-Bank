import React, { useState } from 'react';
import { useBanking } from '../../context/BankingContext.js';
import { ArrowLeft, ShieldAlert, CheckCircle2, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

export const ReviewPaymentView: React.FC = () => {
  const { t, balance, accountNumber, transferDraft, executeTransfer, setScreen } = useBanking();
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const numAmount = parseFloat(transferDraft.amount) || 0;

  const handleConfirmSend = () => {
    if (!isChecked || isProcessing) return;
    setIsProcessing(true);
    setTimeout(() => {
      executeTransfer();
    }, 600);
  };

  return (
    <div style={{ padding: '16px 20px 32px 20px', maxWidth: '440px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
        <button
          type="button"
          onClick={() => setScreen('send-money')}
          disabled={isProcessing}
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
            {t.reviewPayment}
          </h2>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
            Step 2 of 2: Security Verification
          </span>
        </div>
      </div>

      {/* Main Payment Summary Card */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        padding: '22px 18px',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-card)',
        marginBottom: '20px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '18px' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 700, textTransform: 'uppercase' }}>
            Amount to Transfer
          </span>
          <div style={{ fontSize: '2.1rem', fontWeight: 900, color: 'var(--accent-blue)', marginTop: '4px' }}>
            ₹{numAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <span style={{ fontSize: '0.72rem', color: '#10b981', fontWeight: 700 }}>
            {t.freeTransfer}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {t.sendingTo}
            </span>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 800 }}>
              {transferDraft.recipient}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              {t.fromAccount}
            </span>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-primary)', fontWeight: 700 }}>
              Aura Savings {accountNumber}
            </span>
          </div>

          {transferDraft.purpose && (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                {t.purpose}
              </span>
              <span style={{ fontSize: '0.84rem', color: 'var(--text-primary)', fontWeight: 600 }}>
                {transferDraft.purpose}
              </span>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Remaining Balance
            </span>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 700 }}>
              ₹{(balance - numAmount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Security Warning Box */}
      <div style={{
        background: 'rgba(245, 158, 11, 0.08)',
        border: '1px solid rgba(245, 158, 11, 0.25)',
        borderRadius: '14px',
        padding: '14px',
        marginBottom: '20px',
        display: 'flex',
        gap: '12px'
      }}>
        <ShieldAlert size={22} color="#f59e0b" style={{ flexShrink: 0, marginTop: '2px' }} />
        <div>
          <h4 style={{ fontSize: '0.84rem', fontWeight: 800, color: '#f59e0b', margin: 0 }}>
            Security Notice
          </h4>
          <p style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', margin: '4px 0 0 0', lineHeight: 1.4 }}>
            {t.securityWarning}
          </p>
        </div>
      </div>

      {/* Mandatory Checkbox */}
      <div style={{
        background: 'var(--bg-card)',
        border: isChecked ? '1.5px solid var(--accent-blue)' : '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '12px 14px',
        marginBottom: '22px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}
      onClick={() => setIsChecked(!isChecked)}
      >
        <input
          type="checkbox"
          id="confirmTransferCheck"
          checked={isChecked}
          onChange={e => setIsChecked(e.target.checked)}
          style={{ width: '18px', height: '18px', accentColor: 'var(--accent-blue)', cursor: 'pointer' }}
        />
        <label
          htmlFor="confirmTransferCheck"
          style={{
            fontSize: '0.82rem',
            fontWeight: 700,
            color: 'var(--text-primary)',
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          {t.confirmCheckbox}
        </label>
      </div>

      {/* Send Money Button (Disabled until checked) */}
      <button
        type="button"
        onClick={handleConfirmSend}
        disabled={!isChecked || isProcessing}
        style={{
          width: '100%',
          height: '50px',
          borderRadius: '12px',
          background: isChecked
            ? 'linear-gradient(135deg, #10b981, #059669)'
            : 'rgba(255, 255, 255, 0.08)',
          color: isChecked ? '#ffffff' : 'var(--text-muted)',
          border: 'none',
          fontSize: '0.95rem',
          fontWeight: 800,
          cursor: isChecked && !isProcessing ? 'pointer' : 'not-allowed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          boxShadow: isChecked ? '0 4px 18px rgba(16, 185, 129, 0.35)' : 'none',
          transition: 'all 0.2s ease'
        }}
      >
        {isProcessing ? (
          <span>Encrypting & Sending Transfer...</span>
        ) : (
          <>
            <ShieldCheck size={18} />
            <span>{t.sendMoneyButton}</span>
          </>
        )}
      </button>
    </div>
  );
};
