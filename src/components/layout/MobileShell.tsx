import React, { useState } from 'react';
import { AccessibilityBar } from '../accessibility/AccessibilityBar.js';
import { SessionLockModal } from '../security/SessionLockModal.js';
import { useOfflineSync } from '../../context/OfflineSyncContext.js';
import { useAuth } from '../../context/AuthContext.js';
import { useBanking } from '../../context/BankingContext.js';
import { ShieldCheck, WifiOff, RefreshCw, Home, Send, FileText, Activity, LogOut, Smartphone, Monitor } from 'lucide-react';

interface MobileShellProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const MobileShell: React.FC<MobileShellProps> = ({ children, activeTab, onTabChange }) => {
  const { isOnline, queuedTransfers, isSyncing } = useOfflineSync();
  const { user, isAuthenticated, logout: authLogout } = useAuth();
  const { currentScreen, logout: bankingLogout, accountHolder } = useBanking();
  const [isWideCanvas, setIsWideCanvas] = useState<boolean>(false);

  const isUserLoggedIn = isAuthenticated || currentScreen !== 'login';

  const handleLogout = () => {
    bankingLogout();
    authLogout();
  };

  return (
    <div className="app-viewport-wrapper">
      {/* Top Desktop Controls: Switch Frame View */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: isWideCanvas ? '900px' : '440px', marginBottom: '12px', padding: '0 8px', transition: 'max-width 0.3s ease' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="pulse-indicator" />
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-secondary)', letterSpacing: '0.5px' }}>
            AURA SECURE BANKING NETWORK
          </span>
        </div>

        <button
          onClick={() => setIsWideCanvas(!isWideCanvas)}
          className="access-btn"
          style={{ fontSize: '0.74rem', padding: '4px 10px', borderRadius: '20px' }}
          title={isWideCanvas ? 'Switch to Mobile Mockup Frame' : 'Switch to Expanded Desktop Canvas'}
        >
          {isWideCanvas ? (
            <>
              <Smartphone size={13} />
              <span>Phone Frame</span>
            </>
          ) : (
            <>
              <Monitor size={13} />
              <span>Wide Canvas</span>
            </>
          )}
        </button>
      </div>

      <main 
        className="mobile-device-shell" 
        style={{ maxWidth: isWideCanvas ? '900px' : '440px', borderRadius: isWideCanvas ? '28px' : '44px', transition: 'max-width 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}
        role="region" 
        aria-label="Aura Mobile Banking Application"
      >
        {/* Dynamic Island / Hardware Speaker Simulation */}
        {!isWideCanvas && (
          <div className="device-notch" aria-hidden="true">
            <div className="camera-lens" />
          </div>
        )}

        {/* Native Phone Status Bar */}
        <header className="system-status-bar" style={{ marginTop: !isWideCanvas ? '18px' : '4px' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.85rem' }}>9:41</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '0.68rem', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '2px 8px', borderRadius: '12px', fontWeight: 800 }}>
              5G SECURE
            </span>
            <span style={{ fontSize: '0.75rem', fontWeight: 800 }}>100%</span>
          </div>
        </header>

        {/* Sticky Global Accessibility Bar */}
        <AccessibilityBar />

        {/* Dynamic Offline / Auto-Sync Warning Banner */}
        {!isOnline && (
          <div className="offline-banner" role="status" aria-live="polite">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <WifiOff size={16} />
              <span>Offline / Low-Connectivity Mode</span>
            </div>
            {queuedTransfers.length > 0 && (
              <span style={{ fontSize: '0.74rem', background: 'rgba(0,0,0,0.25)', padding: '2px 10px', borderRadius: '12px' }}>
                {queuedTransfers.length} Action{queuedTransfers.length > 1 ? 's' : ''} Queued
              </span>
            )}
          </div>
        )}

        {isSyncing && (
          <div style={{ background: 'var(--brand-primary)', color: '#ffffff', padding: '8px 14px', fontSize: '0.82rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <RefreshCw size={14} className="spin" />
            <span>Syncing offline transactions with ledger...</span>
          </div>
        )}

        {/* Banking App Top Header */}
        <div style={{ padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-glass)', background: 'transparent' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '14px', background: 'var(--brand-primary-gradient)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: 'var(--glow-primary)' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', fontWeight: 900, letterSpacing: '-0.4px', margin: 0, lineHeight: 1.1 }}>
                AURA BANK
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                <span style={{ fontSize: '0.7rem', color: '#10b981', fontWeight: 700 }}>● 99.9% Uptime</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>• RBI Licensed</span>
              </div>
            </div>
          </div>

          {isUserLoggedIn && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 800, display: 'block', color: 'var(--text-primary)' }}>
                  {(user?.fullName || accountHolder || 'Rahul').split(' ')[0]}
                </span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'capitalize', fontWeight: 600 }}>
                  Aura Premier
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="access-btn"
                aria-label="Log out of mobile banking"
                title="Log out"
                style={{ padding: '8px', minHeight: '36px', borderRadius: '50%' }}
              >
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>

        {/* Primary Screen View */}
        <section className="app-content">
          {children}
        </section>

        {/* Floating Bottom Navigation: 4 Core Buttons Always Visible */}
        <nav className="mobile-bottom-nav" aria-label="Main banking navigation">
          <button
            className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => onTabChange('home')}
            aria-label="Home Dashboard"
          >
            <Home size={22} />
            <span>Home</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'pay' ? 'active' : ''}`}
            onClick={() => onTabChange('pay')}
            aria-label="Pay Bills and Recharges"
          >
            <Send size={22} />
            <span>Pay Bills</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => onTabChange('history')}
            aria-label="Transaction Passbook"
          >
            <FileText size={22} />
            <span>Passbook</span>
          </button>
          <button
            className={`nav-item ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => onTabChange('admin')}
            aria-label="Help and Support"
          >
            <Activity size={22} />
            <span>System</span>
          </button>
        </nav>

        {/* Inactivity Security Lock Modal */}
        <SessionLockModal />
      </main>
    </div>
  );
};
