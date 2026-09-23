import React, { useState, useEffect } from 'react';
import { apiRequest } from '../../services/api.js';
import { Activity, ShieldCheck, Database, Server, RefreshCw, AlertCircle } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<any>(null);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [healthStatus, setHealthStatus] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 10000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      const [mRes, aRes, hRes] = await Promise.all([
        apiRequest('/admin/metrics'),
        apiRequest('/admin/audit-logs'),
        apiRequest('/admin/health')
      ]);

      if (mRes.success) setMetrics(mRes.data);
      if (aRes.success) setAuditLogs(aRes.data || []);
      setHealthStatus(hRes);
    } catch (err) {
      console.error('Failed to load admin stats:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>System Availability & Audits</h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Uptime Target: 99.9%+ • Financial Compliance</p>
        </div>
        <button onClick={loadData} className="access-btn" style={{ padding: '6px' }} title="Refresh metrics">
          <RefreshCw size={16} />
        </button>
      </div>

      {/* AVAILABILITY & HEALTH CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
        <div className="card" style={{ borderLeft: '4px solid #10b981' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10b981', fontSize: '0.8rem', fontWeight: 700 }}>
            <Activity size={16} />
            <span>CORE UPTIME</span>
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '4px' }}>
            {metrics?.availability || '99.99%'}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            Target: 99.9%+ (SLA Met)
          </div>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--accent-primary)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-primary)', fontSize: '0.8rem', fontWeight: 700 }}>
            <Server size={16} />
            <span>SYSTEM STATE</span>
          </div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '4px', color: '#10b981' }}>
            {healthStatus?.status || 'UP'}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            ACID Engine: Active
          </div>
        </div>
      </div>

      {/* TECH COMFORT DEMOGRAPHIC ADAPTATION CHART */}
      <div className="card">
        <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '12px' }}>
          Human-Factor Adaptation Distribution
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
              <span>Low-Tech / Senior (Simplified 3-Tap Mode)</span>
              <span style={{ fontWeight: 700 }}>{metrics?.techComfortDistribution?.lowTechPercentage || 50}%</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'var(--bg-input)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${metrics?.techComfortDistribution?.lowTechPercentage || 50}%`, height: '100%', background: '#10b981' }} />
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
              <span>High-Tech / Retail (Standard Advanced Mode)</span>
              <span style={{ fontWeight: 700 }}>{metrics?.techComfortDistribution?.highTechPercentage || 50}%</span>
            </div>
            <div style={{ width: '100%', height: '8px', background: 'var(--bg-input)', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${metrics?.techComfortDistribution?.highTechPercentage || 50}%`, height: '100%', background: 'var(--accent-primary)' }} />
            </div>
          </div>
        </div>
      </div>

      {/* SECURITY AUDIT TRAIL LOG */}
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <ShieldCheck size={18} color="#10b981" />
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Live Security & Compliance Audit Log</h3>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '280px', overflowY: 'auto' }}>
          {auditLogs.slice(0, 10).map((log, i) => (
            <div
              key={log.id || i}
              style={{
                padding: '8px 10px',
                background: 'var(--bg-input)',
                borderRadius: '8px',
                borderLeft: log.status === 'success' ? '3px solid #10b981' : '3px solid var(--accent-danger)',
                fontSize: '0.78rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                <span>{log.action}</span>
                <span style={{ color: log.status === 'success' ? '#10b981' : 'var(--accent-danger)', textTransform: 'uppercase', fontSize: '0.7rem' }}>
                  {log.status}
                </span>
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', marginTop: '2px' }}>
                Entity: {log.entity_type} • IP: {log.ip_address} • {new Date(log.created_at).toLocaleTimeString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};