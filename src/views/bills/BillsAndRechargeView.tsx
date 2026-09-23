import React, { useState } from 'react';
import { useBanking, ScreenType } from '../../context/BankingContext.js';
import {
  ArrowLeft,
  Zap,
  Smartphone,
  Droplets,
  Tv,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  CreditCard
} from 'lucide-react';

interface Props {
  type: 'electricity' | 'mobile' | 'water' | 'dth';
}

export const BillsAndRechargeView: React.FC<Props> = ({ type }) => {
  const { t, balance, executeBillPayment, setScreen } = useBanking();

  // Configuration per bill type
  const config = {
    electricity: {
      title: t.electricityBill,
      icon: Zap,
      color: '#f59e0b',
      bg: 'rgba(245, 158, 11, 0.15)',
      providers: ['BESCOM Karnataka', 'Tata Power Mumbai', 'Adani Electricity', 'BSES Rajdhani Delhi'],
      identifierLabel: t.consumerNumber,
      identifierPlaceholder: 'e.g. 1029384756',
      defaultAmount: '1450',
      samplePlans: ['500', '1450', '2800']
    },
    mobile: {
      title: t.mobileRecharge,
      icon: Smartphone,
      color: '#8b5cf6',
      bg: 'rgba(139, 92, 246, 0.15)',
      providers: ['Jio 5G Prepaid', 'Airtel India', 'Vodafone Idea (Vi)', 'BSNL Mobile'],
      identifierLabel: t.mobileNumber,
      identifierPlaceholder: 'e.g. 9876543210',
      defaultAmount: '299',
      samplePlans: ['19 (1GB Data)', '299 (1.5GB/day 28d)', '666 (1.5GB/day 84d)', '999 (Hero 3GB/day)']
    },
    water: {
      title: t.waterBill,
      icon: Droplets,
      color: '#06b6d4',
      bg: 'rgba(6, 182, 212, 0.15)',
      providers: ['BWSSB Bangalore Water', 'Delhi Jal Board', 'BMC Water Department', 'HMWS&SB Hyderabad'],
      identifierLabel: 'Consumer RR Number',
      identifierPlaceholder: 'e.g. RR-982341-B',
      defaultAmount: '680',
      samplePlans: ['350', '680', '1200']
    },
    dth: {
      title: t.dthRecharge,
      icon: Tv,
      color: '#ec4899',
      bg: 'rgba(236, 72, 153, 0.15)',
      providers: ['Tata Play (Tata Sky)', 'Airtel Digital TV', 'Dish TV India', 'Sun Direct'],
      identifierLabel: t.subscriberId,
      identifierPlaceholder: 'e.g. 0293847581',
      defaultAmount: '450',
      samplePlans: ['250 (Basic)', '450 (Super HD)', '799 (Ultra Premium)']
    }
  }[type];

  const Icon = config.icon;

  const [selectedProvider, setSelectedProvider] = useState<string>(config.providers[0]);
  const [identifier, setIdentifier] = useState<string>('');
  const [amount, setAmount] = useState<string>(config.defaultAmount);
  const [error, setError] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError(`Please enter a valid ${config.identifierLabel}`);
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (numAmount > balance) {
      setError(t.insufficientFunds);
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      executeBillPayment(type, selectedProvider, identifier.trim(), numAmount);
    }, 600);
  };

  const handlePlanClick = (planStr: string) => {
    const parsed = planStr.match(/\d+/);
    if (parsed) {
      setAmount(parsed[0]);
      setError('');
    }
  };

  return (
    <div style={{ padding: '16px 20px 32px 20px', maxWidth: '440px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
        <button
          type="button"
          onClick={() => setScreen('dashboard')}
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            background: config.bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: config.color
          }}>
            <Icon size={18} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
              {config.title}
            </h2>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
              Instant BBPS Integrated Settlement
            </span>
          </div>
        </div>
      </div>

      <form onSubmit={handlePay}>
        {/* Provider Selection */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
            Provider / Operator
          </label>
          <select
            value={selectedProvider}
            onChange={e => setSelectedProvider(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: '12px',
              background: 'var(--bg-input)',
              border: '1.5px solid var(--border-color)',
              color: 'var(--text-primary)',
              fontSize: '0.88rem',
              fontWeight: 600,
              outline: 'none'
            }}
          >
            {config.providers.map(p => (
              <option key={p} value={p} style={{ background: '#0f172a', color: '#ffffff' }}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Consumer ID / Phone Number */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
            {config.identifierLabel} *
          </label>
          <input
            type="text"
            value={identifier}
            onChange={e => {
              setIdentifier(e.target.value);
              setError('');
            }}
            placeholder={config.identifierPlaceholder}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '12px 14px',
              borderRadius: '12px',
              background: 'var(--bg-input)',
              border: '1.5px solid var(--border-color)',
              color: 'var(--text-primary)',
              fontSize: '0.92rem',
              fontWeight: 600,
              outline: 'none'
            }}
          />
        </div>

        {/* Recommended Plans / Quick Amounts */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
            Select Popular Plan / Amount
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {config.samplePlans.map(plan => {
              const numVal = plan.match(/\d+/)?.[0] || '';
              const isSelected = amount === numVal;
              return (
                <button
                  key={plan}
                  type="button"
                  onClick={() => handlePlanClick(plan)}
                  style={{
                    background: isSelected ? 'rgba(59, 130, 246, 0.15)' : 'var(--bg-card)',
                    border: isSelected ? '1.5px solid var(--accent-blue)' : '1px solid var(--border-color)',
                    borderRadius: '10px',
                    padding: '10px 14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {plan.includes('(') ? plan : `₹${plan} Standard Bill`}
                  </span>
                  <span style={{ fontSize: '0.84rem', fontWeight: 800, color: config.color }}>
                    ₹{numVal}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Amount Field */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
            Payable Amount
          </label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <span style={{ position: 'absolute', left: '14px', fontSize: '1.2rem', fontWeight: 800, color: config.color }}>
              ₹
            </span>
            <input
              type="number"
              min="1"
              value={amount}
              onChange={e => {
                setAmount(e.target.value);
                setError('');
              }}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '12px 14px 12px 34px',
                borderRadius: '12px',
                background: 'var(--bg-input)',
                border: '1.5px solid var(--border-color)',
                color: 'var(--text-primary)',
                fontSize: '1.2rem',
                fontWeight: 800,
                outline: 'none'
              }}
            />
          </div>
        </div>

        {/* Error Feedback */}
        {error && (
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '10px',
            padding: '10px 12px',
            color: '#ef4444',
            fontSize: '0.8rem',
            marginBottom: '18px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontWeight: 600
          }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Pay Button */}
        <button
          type="submit"
          disabled={isProcessing}
          style={{
            width: '100%',
            height: '48px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            color: '#ffffff',
            border: 'none',
            fontSize: '0.94rem',
            fontWeight: 700,
            cursor: isProcessing ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 4px 15px rgba(59, 130, 246, 0.35)',
            transition: 'all 0.2s ease'
          }}
        >
          {isProcessing ? (
            <span>Processing BBPS Settlement...</span>
          ) : (
            <>
              <ShieldCheck size={18} />
              <span>Pay ₹{amount || '0'} Now</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
