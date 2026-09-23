import React, { useState } from 'react';
import { useBanking } from '../../context/BankingContext.js';
import { ArrowLeft, ArrowUpRight, ArrowDownLeft, Search, Filter, ShieldCheck } from 'lucide-react';

export const TransactionsView: React.FC = () => {
  const { t, transactions, setScreen } = useBanking();
  const [filterType, setFilterType] = useState<'all' | 'sent' | 'received'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const formatRupee = (amt: number) => {
    return '₹' + amt.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const filteredTransactions = transactions.filter(tx => {
    if (filterType !== 'all' && tx.type !== filterType) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        tx.title.toLowerCase().includes(q) ||
        tx.referenceId.toLowerCase().includes(q) ||
        (tx.purpose && tx.purpose.toLowerCase().includes(q)) ||
        (tx.recipient && tx.recipient.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div style={{ padding: '16px 20px 32px 20px', maxWidth: '440px', margin: '0 auto' }}>
      {/* Header */}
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
            {t.transactions}
          </h2>
          <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
            Complete Passbook & Ledger
          </span>
        </div>
      </div>

      {/* Search Input */}
      <div style={{ position: 'relative', marginBottom: '14px' }}>
        <Search size={16} style={{ position: 'absolute', left: '12px', top: '13px', color: 'var(--text-secondary)' }} />
        <input
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="Search by name, reference UTR, or purpose..."
          style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: '10px 14px 10px 36px',
            borderRadius: '12px',
            background: 'var(--bg-input)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            fontSize: '0.84rem',
            outline: 'none'
          }}
        />
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex',
        background: 'var(--bg-card)',
        padding: '4px',
        borderRadius: '12px',
        border: '1px solid var(--border-color)',
        marginBottom: '18px'
      }}>
        {(['all', 'sent', 'received'] as const).map(tab => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilterType(tab)}
            style={{
              flex: 1,
              padding: '8px',
              borderRadius: '8px',
              background: filterType === tab ? 'var(--accent-blue)' : 'transparent',
              color: filterType === tab ? '#ffffff' : 'var(--text-secondary)',
              border: 'none',
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: 'pointer',
              textTransform: 'capitalize',
              transition: 'all 0.15s ease'
            }}
          >
            {tab === 'all' ? t.all : (tab === 'sent' ? t.sent : t.received)}
          </button>
        ))}
      </div>

      {/* Transactions List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {filteredTransactions.length === 0 ? (
          <div style={{
            background: 'var(--bg-card)',
            borderRadius: '14px',
            padding: '30px 16px',
            textAlign: 'center',
            color: 'var(--text-secondary)',
            fontSize: '0.86rem',
            border: '1px dashed var(--border-color)'
          }}>
            {t.noTransactions}
          </div>
        ) : (
          filteredTransactions.map(tx => {
            const isReceived = tx.type === 'received';
            return (
              <div
                key={tx.id}
                style={{
                  background: 'var(--bg-card)',
                  borderRadius: '14px',
                  padding: '14px',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: isReceived ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isReceived ? '#10b981' : '#ef4444'
                  }}>
                    {isReceived ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                      {tx.title}
                    </h4>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', display: 'block', marginTop: '2px' }}>
                      {tx.date}
                    </span>
                    <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>
                      {tx.referenceId}
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span style={{
                    fontSize: '0.92rem',
                    fontWeight: 800,
                    color: isReceived ? '#10b981' : 'var(--text-primary)',
                    display: 'block'
                  }}>
                    {isReceived ? '+' : '-'}{formatRupee(tx.amount)}
                  </span>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.68rem',
                    color: '#10b981',
                    fontWeight: 700,
                    marginTop: '2px'
                  }}>
                    <ShieldCheck size={11} />
                    <span>{tx.status}</span>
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
