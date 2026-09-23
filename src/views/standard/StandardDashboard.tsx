import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.js';
import { useAccessibility } from '../../context/AccessibilityContext.js';
import { useOfflineSync } from '../../context/OfflineSyncContext.js';
import { apiRequest } from '../../services/api.js';
import { PinPadModal } from '../../components/security/PinPadModal.js';
import { Send, QrCode, Zap, ArrowUpRight, ArrowDownLeft, Shield, Wallet, CreditCard, ChevronRight, TrendingUp, Sparkles, Wifi } from 'lucide-react';

export const StandardDashboard: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const { user, accounts, refreshUserData } = useAuth();
  const { speak } = useAccessibility();
  const { isOnline, enqueueTransfer } = useOfflineSync();

  const [activeAccIndex, setActiveAccIndex] = useState<number>(0);
  const [showTransferModal, setShowTransferModal] = useState<boolean>(false);
  const [showPinModal, setShowPinModal] = useState<boolean>(false);
  
  // Transfer Form State
  const [transferType, setTransferType] = useState<'transfer_internal' | 'transfer_external'>('transfer_external');
  const [recipient, setRecipient] = useState<string>('');
  const [amount, setAmount] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [transferSuccess, setTransferSuccess] = useState<string>('');

  const currentAccount = accounts[activeAccIndex] || accounts[0];

  const handleInitiateTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const amtNum = Number(amount);
    if (!amtNum || amtNum <= 0) {
      setError('Please enter a valid amount.');
      return;
    }
    if (amtNum > Number(currentAccount.balance)) {
      setError(`Insufficient funds. Available: ₹${Number(currentAccount.balance).toFixed(2)}`);
      return;
    }

    setShowPinModal(true);
    speak(`Authorizing transfer of ₹${amtNum} to ${recipient}. Please enter your PIN.`);
  };

  const handlePinSuccess = async (pin: string) => {
    setShowPinModal(false);
    const amtNum = Number(amount);

    if (!isOnline) {
      await enqueueTransfer({
        fromAccountId: currentAccount.id,
        toIdentifier: recipient,
        transferType,
        amount: amtNum,
        description: description || 'Transfer',
        beneficiaryName: recipient
      });

      setTransferSuccess(`Offline Mode: Transfer of ₹${amtNum} queued safely.`);
      speak(`Transfer of ₹${amtNum} queued safely offline.`);
      setShowTransferModal(false);
      setAmount('');
      setRecipient('');
      return;
    }

    try {
      const res = await apiRequest('/transfers/initiate', {
        method: 'POST',
        body: JSON.stringify({
          fromAccountId: currentAccount.id,
          toIdentifier: recipient,
          transferType,
          amount: amtNum,
          description: description || 'Transfer',
          beneficiaryName: recipient,
          pin
        })
      });

      setTransferSuccess(`Transfer of ₹${amtNum} to ${recipient} completed successfully!`);
      speak(`Success. ₹${amtNum} transferred to ${recipient}.`);
      setShowTransferModal(false);
      setAmount('');
      setRecipient('');
      await refreshUserData();
    } catch (err: any) {
      setError(err.message);
      speak(err.message);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      {/* SUCCESS BANNER */}
      {transferSuccess && (
        <div style={{ padding: '14px 18px', background: 'var(--accent-success-bg)', color: 'var(--accent-success)', borderRadius: '16px', fontWeight: 700, fontSize: '0.92rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 16px rgba(16, 185, 129, 0.2)' }}>
          <span>{transferSuccess}</span>
          <button onClick={() => setTransferSuccess('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', fontWeight: 900 }}>✕</button>
        </div>
      )}

      {/* LUXURY HOLOGRAPHIC DEBIT / WALLET CARD */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={16} color="var(--brand-primary)" />
            <span style={{ fontSize: '0.9rem', fontWeight: 800 }}>Platinum Account</span>
          </div>
          <span style={{ fontSize: '0.74rem', color: '#10b981', fontWeight: 800, background: 'rgba(16, 185, 129, 0.12)', padding: '2px 8px', borderRadius: '12px' }}>
            ● Active Primary
          </span>
        </div>

        {/* METALLIC FINTECH CARD CHASSIS */}
        <div
          style={{
            background: activeAccIndex === 0
              ? 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 45%, #2563eb 100%)'
              : 'linear-gradient(135deg, #18181b 0%, #312e81 50%, #4f46e5 100%)',
            color: '#ffffff',
            borderRadius: '26px',
            padding: '26px 24px',
            boxShadow: '0 20px 40px -12px rgba(37, 99, 235, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.18)',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '210px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          {/* Subtle Ambient Radial Highlight */}
          <div style={{ position: 'absolute', top: '-40%', right: '-20%', width: '260px', height: '260px', background: 'radial-gradient(circle, rgba(255, 255, 255, 0.22) 0%, transparent 70%)', pointerEvents: 'none' }} />

          {/* Top Row: Bank Badge & Chip */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Shield size={16} color="#fff" />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', fontWeight: 900, letterSpacing: '1px' }}>
                AURA PLATINUM
              </span>
            </div>

            {/* Contactless Wave Icon */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', opacity: 0.85 }}>
              <Wifi size={18} style={{ transform: 'rotate(90deg)' }} />
            </div>
          </div>

          {/* Middle Row: EMV Chip & Balance */}
          <div style={{ margin: '14px 0 8px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.85, fontWeight: 700 }}>
                  Available Balance
                </span>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.4rem', fontWeight: 900, letterSpacing: '-0.5px', textShadow: '0 4px 12px rgba(0,0,0,0.3)', marginTop: '2px' }}>
                  ₹{Number(currentAccount?.balance || 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </div>
              </div>

              {/* Realistic Gold EMV Smart Chip */}
              <div style={{ width: '46px', height: '36px', borderRadius: '6px', background: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)', border: '1px solid rgba(255,255,255,0.4)', position: 'relative', overflow: 'hidden', boxShadow: '0 2px 6px rgba(0,0,0,0.3)' }}>
                <div style={{ position: 'absolute', top: '12px', left: 0, right: 0, height: '1px', background: 'rgba(0,0,0,0.3)' }} />
                <div style={{ position: 'absolute', left: '16px', top: 0, bottom: 0, width: '1px', background: 'rgba(0,0,0,0.3)' }} />
              </div>
            </div>
          </div>

          {/* Bottom Row: Masked Card Number & Holder */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: '6px' }}>
            <div>
              <div style={{ fontFamily: 'monospace', fontSize: '1.05rem', letterSpacing: '3px', fontWeight: 700, textShadow: '0 2px 4px rgba(0,0,0,0.4)' }}>
                •••• •••• •••• {currentAccount?.account_number?.slice(-4) || '2233'}
              </div>
              <div style={{ fontSize: '0.75rem', opacity: 0.85, marginTop: '2px', textTransform: 'uppercase', fontWeight: 700 }}>
                {user?.fullName} • EXP 09/30
              </div>
            </div>

            <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 900, fontStyle: 'italic', fontSize: '1.2rem', letterSpacing: '1px', opacity: 0.95 }}>
              RuPay
            </div>
          </div>
        </div>

        {/* Multi-Account Selector Tabs */}
        {accounts.length > 1 && (
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
            {accounts.map((acc, idx) => (
              <button
                key={acc.id}
                className={`access-btn ${activeAccIndex === idx ? 'active' : ''}`}
                onClick={() => setActiveAccIndex(idx)}
                style={{ fontSize: '0.78rem', padding: '6px 14px', borderRadius: '20px' }}
              >
                {acc.account_type === 'wallet' ? <Wallet size={14} /> : <CreditCard size={14} />}
                <span>{acc.account_type.toUpperCase()} (₹{Number(acc.balance).toLocaleString()})</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* QUICK ACTIONS ROW (LUXURY FINTECH PILLS) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
        <button
          className="btn btn-secondary"
          onClick={() => setShowTransferModal(true)}
          style={{ flexDirection: 'column', padding: '16px 8px', gap: '8px', minHeight: '88px', borderRadius: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
        >
          <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--brand-primary-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)' }}>
            <Send size={20} />
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 800 }}>Send</span>
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => {
            speak('Scan & Pay simulator activated.');
            setRecipient('merchant@upi');
            setShowTransferModal(true);
          }}
          style={{ flexDirection: 'column', padding: '16px 8px', gap: '8px', minHeight: '88px', borderRadius: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
        >
          <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--brand-emerald-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.4)' }}>
            <QrCode size={20} />
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 800 }}>Scan QR</span>
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => onNavigate('pay')}
          style={{ flexDirection: 'column', padding: '16px 8px', gap: '8px', minHeight: '88px', borderRadius: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
        >
          <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--brand-purple-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 4px 12px rgba(139, 92, 246, 0.4)' }}>
            <Zap size={20} />
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 800 }}>Pay Bills</span>
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => onNavigate('history')}
          style={{ flexDirection: 'column', padding: '16px 8px', gap: '8px', minHeight: '88px', borderRadius: '20px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
        >
          <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'linear-gradient(135deg, #f59e0b, #d97706)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)' }}>
            <ArrowDownLeft size={20} />
          </div>
          <span style={{ fontSize: '0.78rem', fontWeight: 800 }}>Passbook</span>
        </button>
      </div>

      {/* MONTHLY SPEND INSIGHT BANNER */}
      <div className="card" style={{ padding: '16px 20px', background: 'var(--bg-card)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={18} color="#10b981" />
            <span style={{ fontSize: '0.88rem', fontWeight: 800 }}>Monthly Health & Budget</span>
          </div>
          <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 800 }}>+₹12,450 Saved</span>
        </div>
        <div style={{ width: '100%', height: '8px', background: 'var(--bg-input)', borderRadius: '10px', overflow: 'hidden' }}>
          <div style={{ width: '42%', height: '100%', background: 'var(--brand-emerald-gradient)', borderRadius: '10px' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '6px' }}>
          <span>Spent: ₹8,500</span>
          <span>Budget: ₹30,000</span>
        </div>
      </div>

      {/* RECENT BANKING ACTIVITY LIST */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 800 }}>Recent Transactions</h3>
          <button
            onClick={() => onNavigate('history')}
            style={{ background: 'none', border: 'none', color: 'var(--brand-primary)', fontSize: '0.82rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px' }}
          >
            <span>Statement</span>
            <ChevronRight size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--accent-success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                <ArrowDownLeft size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>Salary & Direct Credit</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Treasury Direct Transfer</div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 900, color: '#10b981', fontSize: '1.05rem' }}>+₹15,000.00</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Completed</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '14px', background: 'var(--accent-danger-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-danger)' }}>
                <ArrowUpRight size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>Ramesh Kumar</div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>UPI (ramesh@upi)</div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 900, color: 'var(--accent-danger)', fontSize: '1.05rem' }}>-₹2,000.00</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Completed</div>
            </div>
          </div>
        </div>
      </div>

      {/* FULL TRANSFER MODAL */}
      {showTransferModal && (
        <div className="modal-overlay">
          <div className="modal-sheet">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 900, fontFamily: 'var(--font-heading)' }}>Send Money Safely</h2>
              <button onClick={() => setShowTransferModal(false)} className="access-btn" style={{ borderRadius: '50%', padding: '6px' }}>✕</button>
            </div>

            {error && (
              <div style={{ padding: '12px', background: 'var(--accent-danger-bg)', color: 'var(--accent-danger)', borderRadius: '12px', marginBottom: '14px', fontSize: '0.85rem', fontWeight: 700 }}>
                {error}
              </div>
            )}

            <form onSubmit={handleInitiateTransfer} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className={`btn ${transferType === 'transfer_external' ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setTransferType('transfer_external')}
                  style={{ flex: 1, fontSize: '0.85rem', padding: '10px' }}
                >
                  UPI / Phone / IFSC
                </button>
                <button
                  type="button"
                  className={`btn ${transferType === 'transfer_internal' ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setTransferType('transfer_internal')}
                  style={{ flex: 1, fontSize: '0.85rem', padding: '10px' }}
                >
                  Within Aura Bank
                </button>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '6px' }}>
                  {transferType === 'transfer_external' ? 'Recipient UPI ID or Mobile' : 'Aura Account Number'}
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder={transferType === 'transfer_external' ? 'e.g. ramesh@upi or 9811223344' : 'e.g. 200200112233'}
                  value={recipient}
                  onChange={e => setRecipient(e.target.value)}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '6px' }}>
                  Amount in Rupees (₹)
                </label>
                <input
                  type="number"
                  className="input-field"
                  placeholder="0.00"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  style={{ fontSize: '1.6rem', fontWeight: 900 }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '6px' }}>
                  Note (Optional)
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g. Rent, Groceries, Gift"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '8px', minHeight: '56px', fontSize: '1.05rem' }}>
                Continue to PIN Verification
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Security PIN Modal */}
      <PinPadModal
        isOpen={showPinModal}
        title="Authorize Transfer"
        subtitle={`Sending ₹${amount} to ${recipient}`}
        onSuccess={handlePinSuccess}
        onClose={() => setShowPinModal(false)}
      />
    </div>
  );
};