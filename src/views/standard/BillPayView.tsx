import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.js';
import { useAccessibility } from '../../context/AccessibilityContext.js';
import { apiRequest } from '../../services/api.js';
import { Biller } from '../../types/index.js';
import { PinPadModal } from '../../components/security/PinPadModal.js';
import { Zap, Smartphone, Droplet, Flame, Tv, CheckCircle2, ChevronRight } from 'lucide-react';

export const BillPayView: React.FC = () => {
  const { accounts, refreshUserData } = useAuth();
  const { speak } = useAccessibility();

  const [billers, setBillers] = useState<Biller[]>([]);
  const [selectedBiller, setSelectedBiller] = useState<Biller | null>(null);
  const [consumerNumber, setConsumerNumber] = useState<string>('');
  const [billAmount, setBillAmount] = useState<number>(0);
  const [showPinModal, setShowPinModal] = useState<boolean>(false);
  const [successMsg, setSuccessMsg] = useState<string>('');

  const currentAccount = accounts[0];

  useEffect(() => {
    loadBillers();
  }, []);

  const loadBillers = async () => {
    try {
      const res = await apiRequest('/bills/billers');
      if (res.success) {
        setBillers(res.data);
      }
    } catch {
      // Fallback
      setBillers([
        { id: 'b1', name: 'State Electricity Board', category: 'electricity', icon: 'zap', biller_code: 'BILL-ELEC-01', sample_amount: 1240.00 },
        { id: 'b2', name: 'Airtel 5G Mobile Recharge', category: 'mobile_recharge', icon: 'smartphone', biller_code: 'BILL-MOB-01', sample_amount: 349.00 },
        { id: 'b3', name: 'City Water Board', category: 'water', icon: 'droplet', biller_code: 'BILL-WAT-01', sample_amount: 280.00 },
        { id: 'b4', name: 'Indraprastha Gas (PNG)', category: 'gas', icon: 'flame', biller_code: 'BILL-GAS-01', sample_amount: 820.00 },
      ]);
    }
  };

  const getBillerIcon = (cat: string) => {
    switch (cat) {
      case 'electricity': return <Zap size={22} color="#f59e0b" />;
      case 'mobile_recharge': return <Smartphone size={22} color="#10b981" />;
      case 'water': return <Droplet size={22} color="#06b6d4" />;
      case 'gas': return <Flame size={22} color="#ef4444" />;
      default: return <Tv size={22} color="#8b5cf6" />;
    }
  };

  const handleSelectBiller = (biller: Biller) => {
    setSelectedBiller(biller);
    setBillAmount(biller.sample_amount);
    setConsumerNumber('CON-' + Math.floor(100000 + Math.random() * 900000));
    speak(`Selected ${biller.name}. Due amount is ${biller.sample_amount} rupees.`);
  };

  const handlePayClick = () => {
    setShowPinModal(true);
    speak(`Paying ${billAmount} rupees to ${selectedBiller?.name}. Please enter your PIN.`);
  };

  const handlePinSuccess = async (pin: string) => {
    setShowPinModal(false);
    if (!selectedBiller || !currentAccount) return;

    try {
      const res = await apiRequest('/bills/pay', {
        method: 'POST',
        body: JSON.stringify({
          fromAccountId: currentAccount.id,
          billerCode: selectedBiller.biller_code,
          consumerNumber,
          amount: billAmount,
          pin
        })
      });

      const msg = `Payment of ₹${billAmount} to ${selectedBiller.name} successful!`;
      setSuccessMsg(msg);
      speak(msg);
      setSelectedBiller(null);
      await refreshUserData();
    } catch (err: any) {
      alert(err.message);
      speak(err.message);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Utilities & Recharges</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Instant Bharat BillPay Integration</p>
        </div>
      </div>

      {successMsg && (
        <div style={{ padding: '14px', background: 'var(--accent-success-bg)', color: 'var(--accent-success)', borderRadius: '12px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '10px' }}>
          <CheckCircle2 size={20} />
          <span>{successMsg}</span>
        </div>
      )}

      {/* BILLERS LIST */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {billers.map(b => (
          <button
            key={b.id}
            type="button"
            className="card"
            onClick={() => handleSelectBiller(b)}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', cursor: 'pointer', textAlign: 'left', border: selectedBiller?.id === b.id ? '2px solid var(--accent-primary)' : '1px solid var(--border-color)', minHeight: '64px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'var(--bg-input)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {getBillerIcon(b.category)}
              </div>
              <div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{b.name}</h3>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Standard Due: ₹{b.sample_amount.toFixed(2)}</span>
              </div>
            </div>
            <ChevronRight size={18} color="var(--text-muted)" />
          </button>
        ))}
      </div>

      {/* SELECTED BILL CONFIRMATION SHEET */}
      {selectedBiller && (
        <div className="card" style={{ border: '2px solid var(--accent-primary)', marginTop: '8px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '12px' }}>Confirm Bill Payment</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Biller Name:</span>
              <span style={{ fontWeight: 700 }}>{selectedBiller.name}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Consumer No:</span>
              <span style={{ fontWeight: 700 }}>{consumerNumber}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Amount Due:</span>
              <span style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--accent-primary)' }}>₹{billAmount.toFixed(2)}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn btn-secondary" onClick={() => setSelectedBiller(null)} style={{ flex: 1 }}>Cancel</button>
            <button className="btn btn-primary" onClick={handlePayClick} style={{ flex: 2 }}>Pay Now with PIN</button>
          </div>
        </div>
      )}

      {/* PIN Verification */}
      <PinPadModal
        isOpen={showPinModal}
        title="Authorize Bill Payment"
        subtitle={`Paying ₹${billAmount} to ${selectedBiller?.name}`}
        onSuccess={handlePinSuccess}
        onClose={() => setShowPinModal(false)}
      />
    </div>
  );
};