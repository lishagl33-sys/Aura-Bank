import React, { useState } from 'react';
import { useBanking } from '../../context/BankingContext.js';
import {
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowUpRight,
  ArrowDownLeft,
  Zap,
  Smartphone,
  Droplets,
  Tv,
  FileText,
  HelpCircle,
  LogOut,
  Wallet,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  CreditCard,
  Lock,
  Copy
} from 'lucide-react';

export const AuraDashboardView: React.FC = () => {
  const {
    t,
    balance,
    accountNumber,
    accountHolder,
    transactions,
    setScreen,
    logout,
    isCardFrozen
  } = useBanking();

  const [showBalance, setShowBalance] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const formatRupee = (amt: number) => {
    return '₹' + amt.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const handleCopyAccount = () => {
    navigator.clipboard?.writeText('AURA' + accountNumber.replace(/[^0-9]/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Quick action items definition
  const quickActions = [
    {
      id: 'check-balance',
      label: t.checkBalance,
      icon: Wallet,
      color: '#3b82f6',
      bg: 'rgba(59, 130, 246, 0.12)',
      action: () => setScreen('check-balance')
    },
    {
      id: 'send-money',
      label: t.sendMoney,
      icon: ArrowUpRight,
      color: '#10b981',
      bg: 'rgba(16, 185, 129, 0.12)',
      action: () => setScreen('send-money')
    },
    {
      id: 'electricity-bill',
      label: t.electricityBill,
      icon: Zap,
      color: '#f59e0b',
      bg: 'rgba(245, 158, 11, 0.12)',
      action: () => setScreen('electricity-bill')
    },
    {
      id: 'mobile-recharge',
      label: t.mobileRecharge,
      icon: Smartphone,
      color: '#8b5cf6',
      bg: 'rgba(139, 92, 246, 0.12)',
      action: () => setScreen('mobile-recharge')
    },
    {
      id: 'water-bill',
      label: t.waterBill,
      icon: Droplets,
      color: '#06b6d4',
      bg: 'rgba(6, 182, 212, 0.12)',
      action: () => setScreen('water-bill')
    },
    {
      id: 'dth-recharge',
      label: t.dthRecharge,
      icon: Tv,
      color: '#ec4899',
      bg: 'rgba(236, 72, 153, 0.12)',
      action: () => setScreen('dth-recharge')
    },
    {
      id: 'transactions',
      label: t.transactions,
      icon: FileText,
      color: '#6366f1',
      bg: 'rgba(99, 102, 241, 0.12)',
      action: () => setScreen('transactions')
    },
    {
      id: 'help-support',
      label: t.helpSupport,
      icon: HelpCircle,
      color: '#14b8a6',
      bg: 'rgba(20, 184, 166, 0.12)',
      action: () => setScreen('help-support')
    }
  ];

  return (
    <div style={{ padding: '16px 20px 32px 20px', maxWidth: '480px', margin: '0 auto' }}>
      {/* Top Bar: Profile & Logout */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.1rem',
            fontWeight: 800,
            color: '#ffffff',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
          }}>
            RS
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <h2 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                {t.greeting}
              </h2>
              <ShieldCheck size={16} color="#10b981" />
            </div>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Aura Premier KYC Verified
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={logout}
          style={{
            background: 'rgba(255, 255, 255, 0.06)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-secondary)',
            padding: '8px 12px',
            borderRadius: 'var(--radius-pill)',
            fontSize: '0.78rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.2s ease'
          }}
          title="Logout"
        >
          <LogOut size={14} />
          <span>Exit</span>
        </button>
      </div>

      {/* Security Alert if Card is Frozen */}
      {isCardFrozen && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.12)',
          border: '1px solid rgba(239, 68, 68, 0.35)',
          borderRadius: '12px',
          padding: '10px 14px',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          color: '#ef4444',
          fontSize: '0.82rem',
          fontWeight: 700
        }}>
          <Lock size={18} />
          <span>{t.cardFrozen}</span>
        </div>
      )}

      {/* Hero Balance Card */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.85), rgba(15, 23, 42, 0.95))',
        borderRadius: 'var(--radius-lg)',
        padding: '22px 20px',
        border: '1px solid rgba(96, 165, 250, 0.3)',
        boxShadow: '0 20px 40px -10px rgba(15, 23, 42, 0.7), 0 0 25px rgba(59, 130, 246, 0.15)',
        marginBottom: '24px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Glow ambient decoration */}
        <div style={{
          position: 'absolute',
          top: '-30px',
          right: '-30px',
          width: '120px',
          height: '120px',
          borderRadius: '50%',
          background: 'rgba(59, 130, 246, 0.25)',
          filter: 'blur(30px)',
          pointerEvents: 'none'
        }} />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
          <div>
            <span style={{
              fontSize: '0.76rem',
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.7)',
              letterSpacing: '0.5px',
              textTransform: 'uppercase'
            }}>
              {t.availableBalance}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
              <span style={{
                fontSize: '1.9rem',
                fontWeight: 800,
                color: '#ffffff',
                letterSpacing: '-0.5px'
              }}>
                {showBalance ? formatRupee(balance) : '••••••••'}
              </span>
              <button
                type="button"
                onClick={() => setShowBalance(!showBalance)}
                style={{
                  background: 'rgba(255, 255, 255, 0.12)',
                  border: 'none',
                  color: '#ffffff',
                  cursor: 'pointer',
                  padding: '5px',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
                title={showBalance ? t.hidePin : t.showPin}
              >
                {showBalance ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div style={{
            background: 'rgba(16, 185, 129, 0.15)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: 'var(--radius-pill)',
            padding: '4px 10px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: '#10b981',
            fontSize: '0.74rem',
            fontWeight: 700
          }}>
            <TrendingUp size={12} />
            <span>+4.2% Growth</span>
          </div>
        </div>

        {/* Account Details Strip */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          paddingTop: '12px',
          marginTop: '6px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CreditCard size={15} color="#93c5fd" />
            <span style={{ fontSize: '0.82rem', color: '#e2e8f0', fontWeight: 600 }}>
              {t.accountNumber}: {accountNumber}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopyAccount}
            style={{
              background: 'transparent',
              border: 'none',
              color: copied ? '#10b981' : '#93c5fd',
              fontSize: '0.74rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            {copied ? <CheckCircle2 size={13} /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </div>

      {/* Quick Actions Grid (All 8 Functional Buttons) */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
            Quick Services
          </h3>
          <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            8 Available
          </span>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '12px'
        }}>
          {quickActions.map(action => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                onClick={action.action}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '16px',
                  padding: '14px 6px 12px 6px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                  textAlign: 'center'
                }}
                onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.94)')}
                onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
              >
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  background: action.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: action.color
                }}>
                  <Icon size={20} />
                </div>
                <span style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  lineHeight: '1.2',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  height: '28px'
                }}>
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Transactions List */}
      <div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '14px'
        }}>
          <h3 style={{ fontSize: '0.98rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
            {t.recentTransactions}
          </h3>
          <button
            type="button"
            onClick={() => setScreen('transactions')}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--accent-blue)',
              fontSize: '0.78rem',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '2px'
            }}
          >
            <span>{t.viewAll}</span>
            <ChevronRight size={14} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {transactions.slice(0, 4).map(tx => {
            const isReceived = tx.type === 'received';
            return (
              <div
                key={tx.id}
                onClick={() => setScreen('transactions')}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '14px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'background 0.15s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: isReceived ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isReceived ? '#10b981' : '#ef4444'
                  }}>
                    {isReceived ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                      {tx.title}
                    </h4>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                      {tx.date}
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{
                    fontSize: '0.88rem',
                    fontWeight: 800,
                    color: isReceived ? '#10b981' : 'var(--text-primary)',
                    display: 'block'
                  }}>
                    {isReceived ? '+' : '-'}{formatRupee(tx.amount)}
                  </span>
                  <span style={{
                    fontSize: '0.68rem',
                    color: 'var(--text-secondary)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontWeight: 600
                  }}>
                    {tx.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
