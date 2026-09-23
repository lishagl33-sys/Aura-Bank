import React from 'react';
import { useBanking } from '../../context/BankingContext.js';
import { CheckCircle2, Home, FileText, ArrowRight, ShieldCheck, Share2 } from 'lucide-react';

export const PaymentSuccessView: React.FC = () => {
  const { t, balance, lastPayment, setScreen, resetTransferDraft } = useBanking();

  const handleHome = () => {
    resetTransferDraft();
    setScreen('dashboard');
  };

  const handleViewTransactions = () => {
    resetTransferDraft();
    setScreen('transactions');
  };

  return (
    <div style={{ padding: '24px 20px 32px 20px', maxWidth: '440px', margin: '0 auto', textAlign: 'center' }}>
      {/* Animated Big Green Success Icon */}
      <div style={{
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        background: 'rgba(16, 185, 129, 0.15)',
        border: '3px solid #10b981',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 16px auto',
        boxShadow: '0 0 30px rgba(16, 185, 129, 0.3)'
      }}>
        <CheckCircle2 size={46} color="#10b981" />
      </div>

      <h1 style={{ fontSize: '1.45rem', fontWeight: 900, color: 'var(--text-primary)', margin: 0 }}>
        {t.paymentDone}
      </h1>
      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: '6px 0 24px 0' }}>
        {t.paymentSuccessSubtitle}
      </p>

      {/* Itemized Digital Receipt Card */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        padding: '20px 18px',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-card)',
        textAlign: 'left',
        marginBottom: '24px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px dashed var(--border-color)',
          paddingBottom: '14px',
          marginBottom: '14px'
        }}>
          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 700 }}>
              Transfer Amount
            </span>
            <div style={{ fontSize: '1.65rem', fontWeight: 900, color: '#10b981', marginTop: '2px' }}>
              ₹{lastPayment?.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </div>
          </div>
          <div style={{
            background: 'rgba(16, 185, 129, 0.12)',
            color: '#10b981',
            padding: '4px 10px',
            borderRadius: 'var(--radius-pill)',
            fontSize: '0.74rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <ShieldCheck size={13} />
            <span>CONFIRMED</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Recipient</span>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-primary)', fontWeight: 800 }}>
              {lastPayment?.recipient}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{t.referenceId}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-blue)', fontWeight: 700, fontFamily: 'monospace' }}>
              {lastPayment?.refId}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{t.dateTime}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: 600 }}>
              {lastPayment?.date}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '10px', marginTop: '4px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 700 }}>
              Updated Available Balance
            </span>
            <span style={{ fontSize: '0.88rem', color: 'var(--text-primary)', fontWeight: 800 }}>
              ₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <button
          type="button"
          onClick={handleHome}
          style={{
            width: '100%',
            height: '48px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            color: '#ffffff',
            border: 'none',
            fontSize: '0.92rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 4px 15px rgba(59, 130, 246, 0.35)',
            transition: 'all 0.2s ease'
          }}
        >
          <Home size={17} />
          <span>{t.goToHome}</span>
        </button>

        <button
          type="button"
          onClick={handleViewTransactions}
          style={{
            width: '100%',
            height: '46px',
            borderRadius: '12px',
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            fontSize: '0.88rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.2s ease'
          }}
        >
          <FileText size={17} />
          <span>{t.viewInTransactions}</span>
        </button>
      </div>
    </div>
  );
};
