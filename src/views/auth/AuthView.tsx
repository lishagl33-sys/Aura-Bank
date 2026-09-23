import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.js';
import { useAccessibility } from '../../context/AccessibilityContext.js';
import { Shield, KeyRound, ArrowRight, UserCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export const AuthView: React.FC = () => {
  const { loginWithCredentials, submitMfa, isLoading } = useAuth();
  const { applyTechComfortProfile, speak } = useAccessibility();

  const [mode, setMode] = useState<'login' | 'mfa'>('login');
  const [identifier, setIdentifier] = useState<string>('9876543210');
  const [password, setPassword] = useState<string>('Password@123');
  const [otp, setOtp] = useState<string>('123456');
  const [mfaUserId, setMfaUserId] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [statusNotice, setStatusNotice] = useState<string>('');

  // 1-Tap Instant Demo Login
  const handleQuickLogin = async (type: 'geeta' | 'rahul') => {
    setError('');
    setStatusNotice('Authenticating...');
    try {
      if (type === 'geeta') {
        applyTechComfortProfile('low');
        speak('Signing in as Geeta Devi. Simplified 3-Tap mode with voice guidance will open.');
        const res = await loginWithCredentials('9876543210', 'Password@123');
        if (res.requireMfa && res.userId) {
          // Instantly auto-verify MFA for seamless 1-tap experience
          await submitMfa(res.userId, '123456');
        }
      } else {
        applyTechComfortProfile('high');
        speak('Signing in as Rahul Sharma. Standard banking dashboard will open.');
        const res = await loginWithCredentials('9123456789', 'Password@123');
        if (res.requireMfa && res.userId) {
          await submitMfa(res.userId, '123456');
        }
      }
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
      speak(err.message || 'Login failed.');
    } finally {
      setStatusNotice('');
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setStatusNotice('Verifying credentials...');
    try {
      const res = await loginWithCredentials(identifier, password);
      if (res.requireMfa && res.userId) {
        setMfaUserId(res.userId);
        setOtp('123456'); // Pre-fill default demo OTP for ease of use
        setMode('mfa');
        speak('Password verified. Please enter or confirm your 6-digit OTP.');
      }
    } catch (err: any) {
      setError(err.message || 'Invalid credentials');
      speak(err.message || 'Invalid credentials');
    } finally {
      setStatusNotice('');
    }
  };

  const handleMfaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setStatusNotice('Verifying OTP...');
    try {
      await submitMfa(mfaUserId, otp);
      speak('Authentication successful. Welcome to Aura Bank.');
    } catch (err: any) {
      setError(err.message || 'Invalid OTP code.');
      speak(err.message || 'Invalid OTP code.');
    } finally {
      setStatusNotice('');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '8px 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '4px' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto', color: '#fff', boxShadow: '0 8px 24px rgba(37, 99, 235, 0.3)' }}>
          <Shield size={36} />
        </div>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 800, letterSpacing: '-0.5px' }}>Aura Mobile Bank</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '2px' }}>
          Accessible, Financial-Grade & User-Centric
        </p>
      </div>

      {statusNotice && (
        <div style={{ padding: '10px 14px', background: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600, textAlign: 'center' }}>
          {statusNotice}
        </div>
      )}

      {error && (
        <div style={{ padding: '12px 16px', background: 'var(--accent-danger-bg)', color: 'var(--accent-danger)', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600 }}>
          {error}
        </div>
      )}

      {/* 1-TAP DEMO PERSONA CARDS */}
      <div className="card" style={{ border: '2px solid var(--accent-primary)', background: 'var(--bg-card)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Sparkles size={18} color="var(--accent-primary)" />
          <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>1-Tap Instant Sign-In:</h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => handleQuickLogin('geeta')}
            disabled={isLoading}
            style={{ justifyContent: 'space-between', padding: '14px 16px', textAlign: 'left', minHeight: '64px', border: '1.5px solid var(--border-color)' }}
          >
            <div>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: '#10b981' }}>👵 Geeta Devi (Senior / Low-Tech)</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Instant Login $\rightarrow$ 3-Tap Simple Mode + Audio Guidance
              </div>
            </div>
            <ArrowRight size={20} color="#10b981" />
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => handleQuickLogin('rahul')}
            disabled={isLoading}
            style={{ justifyContent: 'space-between', padding: '14px 16px', textAlign: 'left', minHeight: '64px', border: '1.5px solid var(--border-color)' }}
          >
            <div>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--accent-primary)' }}>👨‍💼 Rahul Sharma (Tech-Savvy)</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                Instant Login $\rightarrow$ Full Standard Dashboard & Wallet
              </div>
            </div>
            <ArrowRight size={20} color="var(--accent-primary)" />
          </button>
        </div>
      </div>

      {/* MANUAL CREDENTIALS LOGIN OR MFA FORM */}
      {mode === 'login' ? (
        <form onSubmit={handleLoginSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Or Sign In Manually</h3>

          <div>
            <label htmlFor="login-id" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
              Phone Number or Email
            </label>
            <input
              id="login-id"
              type="text"
              className="input-field"
              value={identifier}
              onChange={e => setIdentifier(e.target.value)}
              placeholder="e.g. 9876543210"
              required
            />
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Demo: Geeta = 9876543210, Rahul = 9123456789</span>
          </div>

          <div>
            <label htmlFor="login-pass" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px' }}>
              Password
            </label>
            <input
              id="login-pass"
              type="password"
              className="input-field"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Demo Password: Password@123</span>
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
            style={{ marginTop: '6px', minHeight: '52px', fontSize: '1rem' }}
          >
            {isLoading ? 'Signing In...' : 'Sign In Safely'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleMfaSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <KeyRound size={24} color="var(--accent-primary)" />
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Two-Factor Security Verification</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Demo OTP pre-filled: 123456</p>
            </div>
          </div>

          <div>
            <label htmlFor="mfa-code" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '8px' }}>
              6-Digit Security OTP
            </label>
            <input
              id="mfa-code"
              type="text"
              maxLength={6}
              className="input-field"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              placeholder="123456"
              style={{ fontSize: '1.6rem', textAlign: 'center', letterSpacing: '8px', fontWeight: 800 }}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
            style={{ minHeight: '52px', fontSize: '1.05rem' }}
          >
            {isLoading ? 'Verifying OTP...' : 'Verify OTP & Enter App'}
          </button>

          <button
            type="button"
            onClick={() => setMode('login')}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', fontSize: '0.85rem', cursor: 'pointer', textAlign: 'center', textDecoration: 'underline' }}
          >
            Back to Password Login
          </button>
        </form>
      )}
    </div>
  );
};