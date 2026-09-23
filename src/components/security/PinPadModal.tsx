import React, { useState } from 'react';
import { Delete, Lock, X } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext.js';

interface PinPadModalProps {
  isOpen: boolean;
  title?: string;
  subtitle?: string;
  onSuccess: (pin: string) => void;
  onClose: () => void;
  pinLength?: number;
}

export const PinPadModal: React.FC<PinPadModalProps> = ({
  isOpen,
  title = 'Enter Security PIN',
  subtitle = 'Please enter your 4-digit PIN to authorize this action',
  onSuccess,
  onClose,
  pinLength = 4
}) => {
  const [enteredPin, setEnteredPin] = useState<string>('');
  const { speak } = useAccessibility();

  if (!isOpen) return null;

  const handleKeyClick = (num: string) => {
    if (enteredPin.length < pinLength) {
      const updated = enteredPin + num;
      setEnteredPin(updated);
      speak(num, false);

      if (updated.length === pinLength) {
        setTimeout(() => {
          onSuccess(updated);
          setEnteredPin('');
        }, 150);
      }
    }
  };

  const handleDelete = () => {
    setEnteredPin(prev => prev.slice(0, -1));
    speak('Deleted', false);
  };

  const handleClear = () => {
    setEnteredPin('');
    speak('Cleared', false);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="pin-modal-title">
      <div className="modal-sheet">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ padding: '8px', background: 'rgba(59, 130, 246, 0.15)', borderRadius: '10px' }}>
              <Lock size={20} color="#3b82f6" />
            </div>
            <h2 id="pin-modal-title" style={{ fontSize: '1.25rem', fontWeight: 800 }}>{title}</h2>
          </div>
          <button 
            onClick={onClose} 
            className="access-btn" 
            aria-label="Close PIN modal"
            style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0, justifyContent: 'center' }}
          >
            <X size={18} />
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
          {subtitle}
        </p>

        {/* PIN Indicators */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', margin: '20px 0' }}>
          {Array.from({ length: pinLength }).map((_, idx) => (
            <div
              key={idx}
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                border: '2px solid var(--border-strong)',
                backgroundColor: idx < enteredPin.length ? 'var(--accent-primary)' : 'transparent',
                transition: 'all 0.15s ease'
              }}
              aria-hidden="true"
            />
          ))}
        </div>

        {/* Large Accessible Keypad */}
        <div className="keypad-grid" role="group" aria-label="PIN entry keypad">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map(digit => (
            <button
              key={digit}
              type="button"
              className="keypad-btn"
              onClick={() => handleKeyClick(digit)}
              aria-label={`Digit ${digit}`}
            >
              {digit}
            </button>
          ))}
          <button
            type="button"
            className="keypad-btn"
            onClick={handleClear}
            aria-label="Clear entered PIN"
            style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}
          >
            Clear
          </button>
          <button
            type="button"
            className="keypad-btn"
            onClick={() => handleKeyClick('0')}
            aria-label="Digit 0"
          >
            0
          </button>
          <button
            type="button"
            className="keypad-btn"
            onClick={handleDelete}
            aria-label="Delete last digit"
          >
            <Delete size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};