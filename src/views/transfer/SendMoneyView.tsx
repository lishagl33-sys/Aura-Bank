import React, { useState } from 'react';
import { useBanking } from '../../context/BankingContext.js';
import { ArrowLeft, ArrowRight, User, AlertCircle, Sparkles, Check } from 'lucide-react';

export const SendMoneyView: React.FC = () => {
  const { t, balance, transferDraft, updateTransferDraft, setScreen } = useBanking();

  const [recipient, setRecipient] = useState<string>(transferDraft.recipient);
  const [amount, setAmount] = useState<string>(transferDraft.amount);
  const [purpose, setPurpose] = useState<string>(transferDraft.purpose);
  const [error, setError] = useState<string>('');

  const quickRecipients = [
    { name: 'Priya Sharma', phone: '9876543210', avatar: 'PS' },
    { name: 'Ramesh Kumar', phone: '9123456780', avatar: 'RK' },
    { name: 'Anita Patel', phone: '9988776655', avatar: 'AP' },
    { name: 'Grocery Store', phone: '9011223344', avatar: 'GS' }
  ];

  const quickAmounts = ['100', '200', '500', '1000'];

  const handleSelectQuickRecipient = (name: string) => {
    setRecipient(name);
    setError('');
  };

  const handleSelectQuickAmount = (amt: string) => {
    setAmount(amt);
    setError('');
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanRecipient = recipient.trim();
    const numAmount = parseFloat(amount);

    if (!cleanRecipient) {
      setError('Please enter a recipient name or phone number.');
      return;
    }

    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid amount greater than ₹0.');
      return;
    }

    if (numAmount > balance) {
      setError(t.insufficientFunds);
      return;
    }

    // Preserve entered state in context
    updateTransferDraft({
      recipient: cleanRecipient,
      amount: amount.trim(),
      purpose: purpose.trim()
    });

    setScreen('review-payment');
  };

  return (
    <div style={{ padding: '16px 20px 32px 20px', maxWidth: '440px', margin: '0 auto' }}>
      {/* Header Bar */}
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
            {t.sendMoney}
          </h2>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
            Available Balance: ₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      <form onSubmit={handleNext}>
        {/* Quick Contact Chips */}
        <div style={{ marginBottom: '18px' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
            Frequent Contacts
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
            {quickRecipients.map(c => (
              <button
                key={c.name}
                type="button"
                onClick={() => handleSelectQuickRecipient(c.name)}
                style={{
                  background: recipient === c.name ? 'rgba(59, 130, 246, 0.15)' : 'var(--bg-card)',
                  border: recipient === c.name ? '1.5px solid var(--accent-blue)' : '1px solid var(--border-color)',
                  borderRadius: '12px',
                  padding: '10px 4px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: recipient === c.name ? 'var(--accent-blue)' : 'rgba(255, 255, 255, 0.08)',
                  color: recipient === c.name ? '#ffffff' : 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.76rem',
                  fontWeight: 800
                }}>
                  {c.avatar}
                </div>
                <span style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--text-primary)', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%' }}>
                  {c.name.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Recipient Field */}
        <div style={{ marginBottom: '18px' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
            {t.recipientName} *
          </label>
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              value={recipient}
              onChange={e => {
                setRecipient(e.target.value);
                setError('');
              }}
              placeholder={t.recipientPlaceholder}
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
                outline: 'none',
                transition: 'border 0.2s ease'
              }}
              onFocus={e => (e.target.style.borderColor = 'var(--accent-blue)')}
              onBlur={e => (e.target.style.borderColor = 'var(--border-color)')}
            />
          </div>
        </div>

        {/* Amount Field */}
        <div style={{ marginBottom: '18px' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
            {t.amount} *
          </label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <span style={{
              position: 'absolute',
              left: '14px',
              fontSize: '1.25rem',
              fontWeight: 800,
              color: 'var(--accent-blue)'
            }}>
              ₹
            </span>
            <input
              type="number"
              min="1"
              step="any"
              value={amount}
              onChange={e => {
                setAmount(e.target.value);
                setError('');
              }}
              placeholder={t.amountPlaceholder}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '12px 14px 12px 34px',
                borderRadius: '12px',
                background: 'var(--bg-input)',
                border: '1.5px solid var(--border-color)',
                color: 'var(--text-primary)',
                fontSize: '1.25rem',
                fontWeight: 800,
                outline: 'none',
                transition: 'border 0.2s ease'
              }}
              onFocus={e => (e.target.style.borderColor = 'var(--accent-blue)')}
              onBlur={e => (e.target.style.borderColor = 'var(--border-color)')}
            />
          </div>

          {/* Quick Amount Chips */}
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
            {quickAmounts.map(amt => (
              <button
                key={amt}
                type="button"
                onClick={() => handleSelectQuickAmount(amt)}
                style={{
                  flex: 1,
                  background: amount === amt ? 'var(--accent-blue)' : 'var(--bg-card)',
                  color: amount === amt ? '#ffffff' : 'var(--text-secondary)',
                  border: amount === amt ? '1px solid var(--accent-blue)' : '1px solid var(--border-color)',
                  padding: '8px 4px',
                  borderRadius: '10px',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                +₹{amt}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Purpose Field */}
        <div style={{ marginBottom: '22px' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>
            {t.purpose}
          </label>
          <input
            type="text"
            value={purpose}
            onChange={e => setPurpose(e.target.value)}
            placeholder={t.purposePlaceholder}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '12px 14px',
              borderRadius: '12px',
              background: 'var(--bg-input)',
              border: '1.5px solid var(--border-color)',
              color: 'var(--text-primary)',
              fontSize: '0.88rem',
              outline: 'none',
              transition: 'border 0.2s ease'
            }}
            onFocus={e => (e.target.style.borderColor = 'var(--accent-blue)')}
            onBlur={e => (e.target.style.borderColor = 'var(--border-color)')}
          />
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

        {/* Next Button */}
        <button
          type="submit"
          style={{
            width: '100%',
            height: '48px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            color: '#ffffff',
            border: 'none',
            fontSize: '0.94rem',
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
          <span>{t.next}</span>
          <ArrowRight size={17} />
        </button>
      </form>
    </div>
  );
};
