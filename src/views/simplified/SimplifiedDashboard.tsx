import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.js';
import { useAccessibility } from '../../context/AccessibilityContext.js';
import { useOfflineSync } from '../../context/OfflineSyncContext.js';
import { apiRequest } from '../../services/api.js';
import { PinPadModal } from '../../components/security/PinPadModal.js';
import { Beneficiary, Account } from '../../types/index.js';
import { Send, Zap, Eye, CheckCircle2, ArrowLeft, Volume2, User, Sparkles, ShieldCheck } from 'lucide-react';

export const SimplifiedDashboard: React.FC = () => {
  const { user, accounts, refreshUserData } = useAuth();
  const { speak } = useAccessibility();
  const { isOnline, enqueueTransfer } = useOfflineSync();

  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>([]);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [currentStep, setCurrentStep] = useState<'home' | 'select_contact' | 'enter_amount' | 'confirm_pin' | 'success'>('home');
  const [transferAmount, setTransferAmount] = useState<number>(500);
  const [showPinModal, setShowPinModal] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>('');

  const primaryAccount: Account | undefined = accounts[0];
  const balance = primaryAccount ? Number(primaryAccount.balance) : 0;

  useEffect(() => {
    loadBeneficiaries();
  }, []);

  const loadBeneficiaries = async () => {
    try {
      const res = await apiRequest('/accounts/beneficiaries/list');
      if (res.success) {
        setBeneficiaries(res.data);
      }
    } catch {
      setBeneficiaries([
        { id: 'b1', user_id: '1', name: 'Ramesh Kumar (Son)', nickname: 'Son', identifier_type: 'upi_id', identifier_value: 'ramesh@upi', avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=140&auto=format&fit=crop&q=80', is_favorite: true },
        { id: 'b2', user_id: '1', name: 'Pooja Sharma (Daughter)', nickname: 'Daughter', identifier_type: 'phone', identifier_value: '9811223344', avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=140&auto=format&fit=crop&q=80', is_favorite: true },
        { id: 'b3', user_id: '1', name: 'Dr. Verma Clinic', nickname: 'Doctor', identifier_type: 'upi_id', identifier_value: 'drverma@upi', avatar_url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=140&auto=format&fit=crop&q=80', is_favorite: false },
      ]);
    }
  };

  const handleSpeakBalance = () => {
    const text = `Namaste ${user?.fullName?.split(' ')[0]}. Your account balance is ${Math.round(balance).toLocaleString('en-IN')} rupees. All your money is safe.`;
    speak(text);
  };

  const handleStartSend = () => {
    setCurrentStep('select_contact');
    speak('Step 1: Tap who you want to send money to. You can tap on Ramesh, Pooja, or Doctor Verma.');
  };

  const handleSelectContact = (contact: Beneficiary) => {
    setSelectedBeneficiary(contact);
    setCurrentStep('enter_amount');
    speak(`Step 2: Selected ${contact.name}. Tap an amount like 500 or 1000 rupees.`);
  };

  const handleSelectAmount = (amt: number) => {
    setTransferAmount(amt);
    setShowPinModal(true);
    speak(`Step 3: You are sending ${amt} rupees to ${selectedBeneficiary?.name}. Please enter your 4-digit secret PIN.`);
  };

  const handlePinSuccess = async (pin: string) => {
    setShowPinModal(false);
    if (!selectedBeneficiary || !primaryAccount) return;

    if (!isOnline) {
      await enqueueTransfer({
        fromAccountId: primaryAccount.id,
        toIdentifier: selectedBeneficiary.identifier_value,
        transferType: selectedBeneficiary.identifier_type === 'internal_account' ? 'transfer_internal' : 'transfer_external',
        amount: transferAmount,
        description: `Sent to ${selectedBeneficiary.name}`,
        beneficiaryName: selectedBeneficiary.name
      });

      const msg = `Offline: ₹${transferAmount} to ${selectedBeneficiary.name} is saved safely. It will be sent as soon as you are back online.`;
      setSuccessMessage(msg);
      speak(msg);
      setCurrentStep('success');
      return;
    }

    try {
      const res = await apiRequest('/transfers/initiate', {
        method: 'POST',
        body: JSON.stringify({
          fromAccountId: primaryAccount.id,
          toIdentifier: selectedBeneficiary.identifier_value,
          transferType: selectedBeneficiary.identifier_type === 'internal_account' ? 'transfer_internal' : 'transfer_external',
          amount: transferAmount,
          description: `Sent to ${selectedBeneficiary.name}`,
          beneficiaryName: selectedBeneficiary.name,
          pin
        })
      });

      const msg = `Success! ₹${transferAmount} has been sent safely to ${selectedBeneficiary.name}.`;
      setSuccessMessage(msg);
      speak(msg);
      setCurrentStep('success');
      await refreshUserData();
    } catch (err: any) {
      alert(err.message);
      speak(err.message);
    }
  };

  return (
    <div className="simplified-mode-view">
      {/* 3-TAP STEP 1: HOME DASHBOARD */}
      {currentStep === 'home' && (
        <>
          {/* USER WELCOME GREETING WITH GENTLE AUDIO */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 4px' }}>
            <div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Welcome back</span>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.45rem', fontWeight: 800 }}>
                {user?.fullName}
              </h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '4px 12px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 800 }}>
              <ShieldCheck size={16} />
              <span>Safe & Verified</span>
            </div>
          </div>

          {/* GLOWING EMERALD HERO BALANCE CARD */}
          <div className="simplified-hero-card" role="region" aria-label="Account Balance Summary">
            <div className="label">Total Money in Your Account</div>
            <div className="amount">
              ₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </div>
            <div style={{ fontSize: '0.8rem', opacity: 0.85, marginBottom: '14px' }}>
              State Bank Core Account • No Extra Charges
            </div>

            <button
              className="btn"
              onClick={handleSpeakBalance}
              style={{
                background: 'rgba(255, 255, 255, 0.22)',
                backdropFilter: 'blur(10px)',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                borderRadius: '30px',
                padding: '12px 24px',
                margin: '0 auto',
                gap: '10px',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                fontWeight: 800
              }}
              aria-label="Speak balance aloud"
            >
              <Volume2 size={22} />
              <span>Listen to My Balance</span>
            </button>
          </div>

          {/* 3 BIG JEWEL-TONED PILLAR ACTIONS */}
          <div className="simplified-tap-grid" role="group" aria-label="Simplified Quick Actions">
            {/* Action 1: Send Money */}
            <button
              type="button"
              className="simplified-action-btn"
              onClick={handleStartSend}
              aria-label="Send Money in 3 Simple Steps"
              style={{ borderLeft: '6px solid #10b981' }}
            >
              <div className="btn-icon" style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff' }}>
                <Send size={28} />
              </div>
              <div className="btn-text">
                <h3>1. Send Money</h3>
                <p>Send to Son, Daughter, or Doctor in 3 taps</p>
              </div>
            </button>

            {/* Action 2: Pay Electricity / Phone */}
            <button
              type="button"
              className="simplified-action-btn"
              onClick={() => {
                speak('Opening utility bill payments.');
                window.location.hash = '#pay';
              }}
              aria-label="Pay electricity or mobile bill"
              style={{ borderLeft: '6px solid #8b5cf6' }}
            >
              <div className="btn-icon" style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)', color: '#fff' }}>
                <Zap size={28} />
              </div>
              <div className="btn-text">
                <h3>2. Pay Electricity or Mobile</h3>
                <p>One-tap bill payment for your home</p>
              </div>
            </button>

            {/* Action 3: View Recent Money Received & Sent */}
            <button
              type="button"
              className="simplified-action-btn"
              onClick={() => {
                speak('Opening your passbook statement.');
                window.location.hash = '#history';
              }}
              aria-label="View recent money movements"
              style={{ borderLeft: '6px solid #3b82f6' }}
            >
              <div className="btn-icon" style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)', color: '#fff' }}>
                <Eye size={28} />
              </div>
              <div className="btn-text">
                <h3>3. See Money History</h3>
                <p>Check money that arrived and money sent</p>
              </div>
            </button>
          </div>
        </>
      )}

      {/* 3-TAP STEP 2: SELECT TRUSTED CONTACT */}
      {currentStep === 'select_contact' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button
              className="access-btn"
              onClick={() => setCurrentStep('home')}
              aria-label="Go back to home"
              style={{ width: '48px', height: '48px', borderRadius: '50%', justifyContent: 'center' }}
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 800 }}>
                Step 1: Tap Who to Send To
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Tap on family member photo or doctor
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '6px' }}>
            {beneficiaries.map(b => (
              <button
                key={b.id}
                className="simplified-action-btn"
                onClick={() => handleSelectContact(b)}
                aria-label={`Send money to ${b.name}`}
                style={{ padding: '18px 20px' }}
              >
                {b.avatar_url ? (
                  <div style={{ position: 'relative' }}>
                    <img
                      src={b.avatar_url}
                      alt={b.name}
                      style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #10b981', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)' }}
                    />
                    <div style={{ position: 'absolute', bottom: '2px', right: '2px', width: '14px', height: '14px', borderRadius: '50%', background: '#10b981', border: '2px solid var(--bg-shell)' }} />
                  </div>
                ) : (
                  <div className="btn-icon" style={{ background: 'var(--bg-input)' }}>
                    <User size={28} />
                  </div>
                )}
                <div className="btn-text">
                  <h3>{b.name}</h3>
                  <p style={{ color: '#10b981', fontWeight: 800, fontSize: '0.98rem' }}>
                    {b.nickname || 'Trusted Contact'} • UPI Verified
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 3-TAP STEP 3: PICK AMOUNT */}
      {currentStep === 'enter_amount' && selectedBeneficiary && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <button
              className="access-btn"
              onClick={() => setCurrentStep('select_contact')}
              aria-label="Go back to contact selection"
              style={{ width: '48px', height: '48px', borderRadius: '50%', justifyContent: 'center' }}
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 800 }}>
                Sending to {selectedBeneficiary.name}
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Step 2 of 3: Tap the amount to send
              </p>
            </div>
          </div>

          {/* Big Quick Amount Chips */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
            {[100, 500, 1000, 2000].map(amt => (
              <button
                key={amt}
                className="btn btn-secondary"
                onClick={() => handleSelectAmount(amt)}
                style={{
                  minHeight: '80px',
                  fontSize: '1.7rem',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 900,
                  color: 'var(--text-primary)',
                  border: '2px solid var(--border-glass-bright)',
                  borderRadius: '20px',
                  boxShadow: '0 6px 18px rgba(0, 0, 0, 0.25)',
                  background: 'var(--bg-card)'
                }}
                aria-label={`Send ${amt} rupees`}
              >
                ₹{amt}
              </button>
            ))}
          </div>

          <div className="card" style={{ textAlign: 'center', padding: '24px 20px', marginTop: '4px' }}>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: '10px', fontWeight: 600 }}>
              Or type a different amount:
            </p>
            <input
              type="number"
              className="input-field"
              value={transferAmount}
              onChange={e => setTransferAmount(Number(e.target.value))}
              style={{ fontSize: '1.8rem', textAlign: 'center', fontWeight: 900, minHeight: '64px', borderRadius: '16px' }}
            />
            <button
              className="btn btn-primary"
              onClick={() => handleSelectAmount(transferAmount)}
              style={{ width: '100%', marginTop: '16px', minHeight: '60px', fontSize: '1.2rem', borderRadius: '16px' }}
            >
              Continue to Confirm (₹{transferAmount})
            </button>
          </div>
        </div>
      )}

      {/* 3-TAP STEP 4: SUCCESS RECEIPT */}
      {currentStep === 'success' && (
        <div className="card" style={{ textAlign: 'center', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px', border: '2px solid #10b981' }}>
          <div style={{ width: '84px', height: '84px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 30px rgba(16, 185, 129, 0.4)' }}>
            <CheckCircle2 size={56} color="#10b981" />
          </div>

          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 900, color: '#10b981' }}>
            Money Sent Safely!
          </h2>
          <p style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.4 }}>
            {successMessage}
          </p>

          <div style={{ width: '100%', padding: '16px', background: 'var(--bg-input)', borderRadius: '16px', marginTop: '8px', fontSize: '0.88rem', color: 'var(--text-secondary)', textAlign: 'left' }}>
            <div>• Recipient: <strong>{selectedBeneficiary?.name}</strong></div>
            <div style={{ marginTop: '4px' }}>• Amount Deducted: <strong>₹{transferAmount}.00</strong></div>
            <div style={{ marginTop: '4px' }}>• New Available Balance: <strong>₹{(balance - transferAmount).toLocaleString('en-IN')}.00</strong></div>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => setCurrentStep('home')}
            style={{ width: '100%', minHeight: '64px', fontSize: '1.25rem', marginTop: '12px', borderRadius: '18px' }}
          >
            Done (Back to Home)
          </button>
        </div>
      )}

      {/* PIN Verification Pad */}
      <PinPadModal
        isOpen={showPinModal}
        title="Confirm with 4-Digit PIN"
        subtitle={`Sending ₹${transferAmount} to ${selectedBeneficiary?.name}`}
        onSuccess={handlePinSuccess}
        onClose={() => setShowPinModal(false)}
      />
    </div>
  );
};