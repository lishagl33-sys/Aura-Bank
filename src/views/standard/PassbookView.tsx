import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.js';
import { apiRequest } from '../../services/api.js';
import { Transaction } from '../../types/index.js';
import { ArrowDownLeft, ArrowUpRight, Search, Zap, ShieldCheck } from 'lucide-react';

export const PassbookView: React.FC = () => {
  const { accounts } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentAccount = accounts[0];

  useEffect(() => {
    loadTransactions();
  }, [currentAccount]);

  const loadTransactions = async () => {
    if (!currentAccount) return;
    try {
      const res = await apiRequest(`/accounts/${currentAccount.id}/statement`);
      if (res.success) {
        setTransactions(res.data.transactions || []);
      }
    } catch {
      // Offline mock transactions
      setTransactions([
        { id: '1', reference_id: 'TXN-001', from_account_id: null, to_account_id: currentAccount?.id || '', to_external_identifier: null, type: 'deposit', category: 'pension', amount: 15000, fee: 0, currency: 'INR', status: 'completed', description: 'Monthly Pension Direct Credit', beneficiary_name: 'Govt Treasury', created_at: new Date().toISOString() },
        { id: '2', reference_id: 'TXN-002', from_account_id: currentAccount?.id || '', to_account_id: null, to_external_identifier: 'ramesh@upi', type: 'transfer_external', category: 'transfer', amount: 2000, fee: 0, currency: 'INR', status: 'completed', description: 'Sent to Ramesh Kumar', beneficiary_name: 'Ramesh Kumar (Son)', created_at: new Date(Date.now() - 86400000).toISOString() },
        { id: '3', reference_id: 'TXN-003', from_account_id: currentAccount?.id || '', to_account_id: null, to_external_identifier: 'BILL-ELEC-01', type: 'bill_payment', category: 'electricity', amount: 750, fee: 0, currency: 'INR', status: 'completed', description: 'Electricity Bill Paid', beneficiary_name: 'State Electricity Board', created_at: new Date(Date.now() - 172800000).toISOString() },
      ]);
    }
  };

  const filteredTxns = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (t.beneficiary_name && t.beneficiary_name.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          t.reference_id.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterCategory === 'credits') return matchesSearch && t.to_account_id === currentAccount?.id;
    if (filterCategory === 'debits') return matchesSearch && t.from_account_id === currentAccount?.id;
    if (filterCategory === 'bills') return matchesSearch && t.type === 'bill_payment';
    return matchesSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Account Passbook</h2>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          Detailed Statement • A/C {currentAccount?.account_number || '100100987654'}
        </p>
      </div>

      {/* SEARCH BAR */}
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          className="input-field"
          placeholder="Search by name, reference ID, or note..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          style={{ paddingLeft: '40px' }}
        />
        <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '15px' }} />
      </div>

      {/* FILTER PILLS */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
        {['all', 'credits', 'debits', 'bills'].map(f => (
          <button
            key={f}
            className={`access-btn ${filterCategory === f ? 'active' : ''}`}
            onClick={() => setFilterCategory(f)}
            style={{ textTransform: 'capitalize', fontSize: '0.78rem', padding: '6px 14px' }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* TRANSACTION LIST */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredTxns.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '32px 16px', color: 'var(--text-secondary)' }}>
            No transactions found for this filter.
          </div>
        ) : (
          filteredTxns.map(t => {
            const isCredit = t.to_account_id === currentAccount?.id;
            return (
              <div key={t.id} className="card" style={{ padding: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: isCredit ? 'var(--accent-success-bg)' : 'var(--accent-danger-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isCredit ? '#10b981' : 'var(--accent-danger)' }}>
                      {isCredit ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{t.beneficiary_name || t.description}</h4>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {new Date(t.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} • {t.reference_id}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.05rem', fontWeight: 800, color: isCredit ? '#10b981' : 'var(--accent-danger)' }}>
                      {isCredit ? '+' : '-'}₹{Number(t.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </div>
                    <span style={{ fontSize: '0.68rem', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '2px 6px', borderRadius: '4px', fontWeight: 700 }}>
                      {t.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};