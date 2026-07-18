'use client';

import { useState, useMemo } from 'react';

export default function AuditPanel({ active, stock, history, auditLog, onSaveAudit }) {
  const [counts, setCounts] = useState({});
  const [showReport, setShowReport] = useState(null);
  const [isAuditing, setIsAuditing] = useState(false);

  // Calculate expected quantities from history
  const expectedStock = useMemo(() => {
    // For a blind audit, we just use the current system stock as "expected"
    const expected = {};
    stock.forEach((s) => {
      expected[s.id] = { name: s.name, qty: s.qty, unit: s.unit };
    });
    return expected;
  }, [stock]);

  const startAudit = () => {
    setIsAuditing(true);
    setCounts({});
    setShowReport(null);
  };

  const updateCount = (id, value) => {
    setCounts((prev) => ({ ...prev, [id]: value }));
  };

  const submitAudit = () => {
    const entries = stock.map((s) => {
      const actual = parseFloat(counts[s.id]) || 0;
      return {
        itemId: s.id,
        itemName: s.name,
        expectedQty: s.qty,
        actualQty: actual,
        unit: s.unit,
      };
    });

    const audit = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      entries,
    };

    onSaveAudit(audit);
    setShowReport(audit);
    setIsAuditing(false);
  };

  const getVarianceClass = (expected, actual) => {
    if (expected === 0 && actual === 0) return 'match';
    const diff = Math.abs(expected - actual);
    const pct = expected > 0 ? (diff / expected) * 100 : 100;
    if (pct <= 2) return 'match';
    if (pct <= 10) return 'minor';
    return 'major';
  };

  const getVarianceLabel = (cls) => {
    if (cls === 'match') return '✓ Match';
    if (cls === 'minor') return '⚠ Minor';
    return '✗ Major';
  };

  const displayReport = showReport || (auditLog && auditLog.length > 0 ? auditLog[auditLog.length - 1] : null);

  if (!active) return null;

  return (
    <div className="panel animate-fade-in" style={{ animationDuration: '0.4s' }}>
      <div className="panel-header" style={{ marginBottom: '2rem' }}>
        <h2>Stock Audit & Variance</h2>
        <p className="text-muted">Run blind stock counts and track discrepancies between system and physical inventory.</p>
      </div>

      {/* Start Audit Button */}
      <div className="glass-card" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: isAuditing ? '1.25rem' : 0 }}>
          <h3 className="card-title" style={{ marginBottom: 0 }}>
            📋 {isAuditing ? 'Blind Stock Count' : 'Physical Audit'}
          </h3>
          {!isAuditing ? (
            <button className="btn btn-primary" onClick={startAudit}>
              🔍 Start Blind Count
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="btn btn-ghost" onClick={() => setIsAuditing(false)}>
                Cancel
              </button>
              <button className="btn btn-success" onClick={submitAudit}>
                ✅ Submit Audit
              </button>
            </div>
          )}
        </div>

        {isAuditing && (
          <>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem', padding: '0.5rem 0.75rem', background: 'rgba(245, 158, 11, 0.08)', borderRadius: '8px', borderLeft: '3px solid var(--warning)' }}>
              💡 <strong>Blind Mode:</strong> System quantities are hidden. Count each item physically and enter the actual quantity.
            </p>
            <div className="audit-form-grid">
              {stock.map((item) => (
                <div className="audit-row" key={item.id}>
                  <div className="item-info">
                    <span className="item-name" style={{ fontWeight: 600 }}>{item.name}</span>
                    <span className="item-meta">{item.location || 'No location'} · {item.unit}</span>
                  </div>
                  <input
                    type="number"
                    placeholder="Count"
                    min="0"
                    step="any"
                    value={counts[item.id] || ''}
                    onChange={(e) => updateCount(item.id, e.target.value)}
                  />
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.unit}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Variance Report */}
      {displayReport && !isAuditing && (
        <div className="glass-card" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 className="card-title" style={{ marginBottom: 0 }}>
              📊 Variance Report
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {new Date(displayReport.timestamp).toLocaleString()}
            </span>
          </div>

          {/* Summary Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.25rem' }}>
            {(() => {
              const entries = displayReport.entries;
              const matches = entries.filter((e) => getVarianceClass(e.expectedQty, e.actualQty) === 'match').length;
              const minors = entries.filter((e) => getVarianceClass(e.expectedQty, e.actualQty) === 'minor').length;
              const majors = entries.filter((e) => getVarianceClass(e.expectedQty, e.actualQty) === 'major').length;
              return (
                <>
                  <div style={{ textAlign: 'center', padding: '0.75rem', background: 'rgba(34, 197, 94, 0.06)', borderRadius: '8px', border: '1px solid rgba(34, 197, 94, 0.15)' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#4ade80' }}>{matches}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Match</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '0.75rem', background: 'rgba(245, 158, 11, 0.06)', borderRadius: '8px', border: '1px solid rgba(245, 158, 11, 0.15)' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fbbf24' }}>{minors}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Minor</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '0.75rem', background: 'rgba(239, 68, 68, 0.06)', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.15)' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#f87171' }}>{majors}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Major</div>
                  </div>
                </>
              );
            })()}
          </div>

          <div className="variance-report">
            <div className="variance-row header">
              <span>Item</span>
              <span>Expected</span>
              <span>Actual</span>
              <span>Diff</span>
              <span>Status</span>
            </div>
            {displayReport.entries.map((entry, i) => {
              const diff = entry.actualQty - entry.expectedQty;
              const cls = getVarianceClass(entry.expectedQty, entry.actualQty);
              return (
                <div className="variance-row" key={i}>
                  <span style={{ fontWeight: 500 }}>{entry.itemName}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{entry.expectedQty} {entry.unit}</span>
                  <span style={{ fontWeight: 600 }}>{entry.actualQty} {entry.unit}</span>
                  <span className={`variance-${cls}`}>
                    {diff > 0 ? '+' : ''}{diff.toFixed(2)}
                  </span>
                  <span className={`variance-indicator ${cls}`}>
                    {getVarianceLabel(cls)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Audit History */}
      {auditLog && auditLog.length > 0 && !isAuditing && (
        <div className="glass-card" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
          <h3 className="card-title">📜 Audit History</h3>
          <div className="audit-history-list">
            {[...auditLog].reverse().map((audit) => {
              const majors = audit.entries.filter((e) => getVarianceClass(e.expectedQty, e.actualQty) === 'major').length;
              return (
                <div
                  className="audit-history-item"
                  key={audit.id}
                  onClick={() => setShowReport(audit)}
                  style={{ borderLeft: majors > 0 ? '3px solid var(--danger)' : '3px solid var(--success)' }}
                >
                  <div>
                    <div className="audit-date">{new Date(audit.timestamp).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
                    <div className="audit-summary">{audit.entries.length} items audited</div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {majors > 0 && (
                      <span className="variance-indicator major">{majors} major</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty State */}
      {(!auditLog || auditLog.length === 0) && !isAuditing && !showReport && (
        <div className="glass-card" style={{ padding: '2rem', marginTop: '1.5rem' }}>
          <div className="empty-state">
            <lord-icon
              src="https://cdn.lordicon.com/nocvdjmh.json"
              trigger="loop"
              colors="primary:#ff2e4d,secondary:#f1f5f9"
              style={{ width: '64px', height: '64px', marginBottom: '1rem' }}
            ></lord-icon>
            <h3>No Audits Yet</h3>
            <p>Start a blind stock count to compare your physical inventory against the system.</p>
          </div>
        </div>
      )}
    </div>
  );
}
