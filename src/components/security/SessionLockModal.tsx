import React, { useState } from 'react';
import { ShieldAlert, Fingerprint } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.js';
import { PinPadModal } from './PinPadModal.js';
import { useAccessibility } from '../../context/AccessibilityContext.js';

export const SessionLockModal: React.FC = () => {
  const { isSessionLocked, unlockSessionWithPin, logout, user } = useAuth();
  const [showPinPad, setShowPinPad] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const { speak } = useAccessibility();

  if (!isSessionLocked) return null;

  const handleBiometricUnlock = async () => {
    // Biometric simulator (WebAuthn / TouchID)
    speak('Biometric sensor touched. Verifying fingerprint.');
    const success = await unlockSessionWithPin('1234'); // Geeta's pin or test pin
    if (success) {
      speak('Session unlocked safely.');
    } else {
      setShowPinPad(true);
    }
  };

  const handlePinSubmit = async (pin: string) => {
    const success = await unlockSessionWithPin(pin);
    if (success) {
      setShowPinPad(false);
      setErrorMsg('');
      speak('PIN verified. Welcome back.');
    } else {
      setErrorMsg('Incorrect PIN. Please re-enter.');
      speak('Incorrect PIN. Please try again.');
    }
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 999 }}>
      <div className="card" style={{ width: '90%', maxWidth: '380px', textAlign: 'center', padding: '28px 20px', background: 'var(--bg-shell)' }}>
        <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
          <ShieldAlert size={32} color="#f59e0b" />
        </div>

        <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '8px' }}>Session Locked</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
          For your financial security, your session was locked due to 5 minutes of inactivity.
        </p>

        {errorMsg && (
          <div style={{ padding: '8px', background: 'var(--accent-danger-bg)', color: 'var(--accent-danger)', borderRadius: '8px', marginBottom: '16px', fontSize: '0.85rem' }}>
            {errorMsg}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            className="btn btn-primary"
            onClick={handleBiometricUnlock}
            style={{ width: '100%', gap: '10px' }}
          >
            <Fingerprint size={20} />
            <span>Unlock with Biometric</span>
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => setShowPinPad(true)}
            style={{ width: '100%' }}
          >
            Enter PIN Manually
          </button>

          <button
            onClick={() => logout('session_timeout')}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '8px', cursor: 'pointer', textDecoration: 'underline' }}
          >
            Switch Account / Logout
          </button>
        </div>
      </div>

      <PinPadModal
        isOpen={showPinPad}
        title="Enter PIN to Unlock"
        subtitle={`Enter PIN for ${user?.fullName || 'your account'}`}
        onSuccess={handlePinSubmit}
        onClose={() => setShowPinPad(false)}
      />
    </div>
  );
};