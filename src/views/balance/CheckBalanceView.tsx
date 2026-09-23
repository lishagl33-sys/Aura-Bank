import React from 'react';
import { useBanking } from '../../context/BankingContext.js';
import { ArrowLeft, Wallet, ShieldCheck, CreditCard, ArrowUpRight, ArrowDownLeft, Send, Home, FileText } from 'lucide-react';

export const CheckBalanceView: React.FC = () => {
  const { t, balance, accountNumber, accountHolder, transactions, setScreen } = useBanking();

  const formatRupee = (amt: number) => {
    return '₹' + amt.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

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
            {t.checkBalance}
          </h2>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
            Real-Time Account Statement
          </span>
        </div>
      </div>

      {/* Main Big Balance Card */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.9), rgba(15, 23, 42, 0.95))',
        borderRadius: 'var(--radius-lg)',
        padding: '24px 20px',
        border: '1px solid rgba(96, 165, 250, 0.3)',
        boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.7)',
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          background: 'rgba(59, 130, 246, 0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 12px auto',
          color: '#93c5fd'
        }}>
          <Wallet size={26} />
        </div>

        <span style={{ fontSize: '0.8rem', color: '#93c5fd', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
          {t.availableBalance}
        </span>
        <div style={{ fontSize: '2.3rem', fontWeight: 900, color: '#ffffff', letterSpacing: '-0.5px', marginTop: '4px' }}>
          {formatRupee(balance)}
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(16, 185, 129, 0.15)',
          padding: '4px 12px',
          borderRadius: 'var(--radius-pill)',
          color: '#10b981',
          fontSize: '0.74rem',
          fontWeight: 700,
          marginTop: '10px'
        }}>
          <ShieldCheck size={14} />
          <span>Active & In Good Standing</span>
        </div>
      </div>

      {/* Account Specifications */}
      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        padding: '18px',
        border: '1px solid var(--border-color)',
        marginBottom: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Account Holder</span>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-primary)', fontWeight: 700 }}>{accountHolder}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Account Number</span>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-primary)', fontWeight: 700 }}>{accountNumber}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Account Type</span>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-primary)', fontWeight: 700 }}>Aura Premier Savings</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Daily Transfer Limit</span>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-primary)', fontWeight: 700 }}>₹1,00,000.00</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>IFSC Code</span>
          <span style={{ fontSize: '0.84rem', color: 'var(--accent-blue)', fontWeight: 800, fontFamily: 'monospace' }}>AURA0001048</span>
        </div>
      </div>

      {/* Recent Ledger Summary */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '0.92rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '12px' }}>
          Recent Activity
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {transactions.slice(0, 3).map(tx => {
            const isReceived = tx.type === 'received';
            return (
              <div
                key={tx.id}
                style={{
                  background: 'var(--bg-card)',
                  borderRadius: '12px',
                  padding: '10px 12px',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    background: isReceived ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isReceived ? '#10b981' : '#ef4444'
                  }}>
                    {isReceived ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                  </div>
                  <div>
                    <h5 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                      {tx.title}
                    </h5>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}>
                      {tx.date}
                    </span>
                  </div>
                </div>
                <span style={{
                  fontSize: '0.84rem',
                  fontWeight: 800,
                  color: isReceived ? '#10b981' : 'var(--text-primary)'
                }}>
                  {isReceived ? '+' : '-'}{formatRupee(tx.amount)}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <button
          type="button"
          onClick={() => setScreen('send-money')}
          style={{
            height: '46px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            color: '#ffffff',
            border: 'none',
            fontSize: '0.88rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}
        >
          <Send size={16} />
          <span>{t.sendMoney}</span>
        </button>

        <button
          type="button"
          onClick={() => setScreen('dashboard')}
          style={{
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
            gap: '6px'
          }}
        >
          <Home size={16} />
          <span>{t.goToHome}</span>
        </button>
      </div>
    </div>
  );
};
