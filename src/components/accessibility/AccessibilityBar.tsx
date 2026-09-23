import React from 'react';
import { useAccessibility } from '../../context/AccessibilityContext.js';
import { useOfflineSync } from '../../context/OfflineSyncContext.js';
import { Volume2, VolumeX, Sun, Moon, Eye, Wifi, WifiOff, Sparkles, Layers } from 'lucide-react';

export const AccessibilityBar: React.FC = () => {
  const { 
    uiMode, 
    setUiMode, 
    theme, 
    setTheme, 
    fontSize, 
    setFontSize, 
    voiceGuidance, 
    setVoiceGuidance 
  } = useAccessibility();

  const { isOnline, toggleSimulatedOffline } = useOfflineSync();

  return (
    <aside className="global-accessibility-bar" aria-label="Global Accessibility and Mode Controls">
      {/* Mode Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          className={`access-btn ${uiMode === 'simplified_3tap' ? 'active' : ''}`}
          onClick={() => setUiMode(uiMode === 'simplified_3tap' ? 'standard' : 'simplified_3tap')}
          aria-label={`Current mode: ${uiMode}. Tap to switch interface complexity.`}
          title="Switch between Simplified 3-Tap and Standard Mode"
        >
          {uiMode === 'simplified_3tap' ? (
            <>
              <Sparkles size={14} />
              <span>3-Tap Simple</span>
            </>
          ) : (
            <>
              <Layers size={14} />
              <span>Standard UI</span>
            </>
          )}
        </button>
      </div>

      {/* Quick Accessibility Actions */}
      <div className="access-actions">
        {/* Voice Guidance Toggle */}
        <button
          className={`access-btn ${voiceGuidance ? 'active' : ''}`}
          onClick={() => setVoiceGuidance(!voiceGuidance)}
          aria-label={voiceGuidance ? 'Voice guidance active. Tap to mute.' : 'Voice guidance muted. Tap to enable spoken prompts.'}
          title="Voice Guidance (Spoken Read-Aloud)"
        >
          {voiceGuidance ? <Volume2 size={15} color="#10b981" /> : <VolumeX size={15} />}
          <span style={{ fontSize: '0.72rem' }}>Voice</span>
        </button>

        {/* Font Scaling */}
        <button
          className="access-btn"
          onClick={() => {
            const nextSize = fontSize === 'normal' ? 'large' : fontSize === 'large' ? 'xlarge' : 'normal';
            setFontSize(nextSize);
          }}
          aria-label={`Current font size: ${fontSize}. Tap to cycle size.`}
          title="Text Size (A-, A, A+)"
        >
          <span style={{ fontWeight: 800, fontSize: '0.85rem' }}>
            {fontSize === 'normal' ? 'A' : fontSize === 'large' ? 'A+' : 'A++'}
          </span>
        </button>

        {/* Theme / Contrast */}
        <button
          className="access-btn"
          onClick={() => {
            const nextTheme = theme === 'dark' ? 'light' : theme === 'light' ? 'high-contrast' : 'dark';
            setTheme(nextTheme);
          }}
          aria-label={`Current theme: ${theme}. Tap to cycle contrast.`}
          title="Theme & High Contrast"
        >
          {theme === 'high-contrast' ? <Eye size={15} color="#ffe600" /> : theme === 'dark' ? <Moon size={15} /> : <Sun size={15} />}
        </button>

        {/* Offline Simulator Switch */}
        <button
          className={`access-btn ${!isOnline ? 'active' : ''}`}
          onClick={toggleSimulatedOffline}
          aria-label={isOnline ? 'Connection online. Tap to simulate offline.' : 'Simulated offline. Tap to restore online.'}
          title={isOnline ? 'Simulate Low-Connectivity / Offline Mode' : 'Restore Network'}
          style={!isOnline ? { background: '#f59e0b', color: '#000' } : {}}
        >
          {isOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
        </button>
      </div>
    </aside>
  );
};