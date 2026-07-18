'use client';

import { useState } from 'react';

const WASTE_REASONS = [
  { id: 'expired', label: 'Expired', icon: '⏰' },
  { id: 'burned', label: 'Burned', icon: '🔥' },
  { id: 'dropped', label: 'Dropped', icon: '💥' },
  { id: 'over-portioned', label: 'Over-portioned', icon: '📏' },
  { id: 'spoiled', label: 'Spoiled', icon: '🦠' },
  { id: 'other', label: 'Other', icon: '❓' },
];

export default function WasteLogModal({ item, onClose, onSubmit }) {
  const [qty, setQty] = useState('');
  const [reason, setReason] = useState('');

  const handleSubmit = () => {
    const parsedQty = parseFloat(qty);
    if (!parsedQty || parsedQty <= 0 || !reason) return;
    onSubmit({
      id: Date.now(),
      itemName: item.name,
      qty: parsedQty,
      unit: item.unit,
      reason,
      timestamp: new Date().toISOString(),
    });
    onClose();
  };

  return (
    <div className="waste-modal-overlay" onClick={onClose}>
      <div className="waste-modal" onClick={(e) => e.stopPropagation()}>
        <h3>
          🗑️ Log Waste — {item.name}
        </h3>

        <div className="form-group" style={{ marginBottom: '1.25rem' }}>
          <label>Quantity Wasted ({item.unit})</label>
          <input
            type="number"
            placeholder={`e.g. 0.5 ${item.unit}`}
            min="0"
            step="any"
            value={qty}
            onChange={(e) => setQty(e.target.value)}
            autoFocus
            style={{
              padding: '0.7rem 0.9rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-glass-strong)',
              background: 'rgba(0, 0, 0, 0.25)',
              color: 'var(--text-primary)',
              fontFamily: 'inherit',
              fontSize: '0.875rem',
              outline: 'none',
              width: '100%',
            }}
          />
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <label style={{
            display: 'block',
            fontSize: '0.75rem',
            fontWeight: '500',
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: '0.625rem',
          }}>
            Reason for Waste
          </label>
          <div className="waste-reason-grid">
            {WASTE_REASONS.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`waste-reason-btn${reason === r.id ? ' selected' : ''}`}
                onClick={() => setReason(r.id)}
              >
                <span className="reason-icon">{r.icon}</span>
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
          <button className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn btn-danger"
            onClick={handleSubmit}
            disabled={!qty || !reason}
            style={{ opacity: (!qty || !reason) ? 0.5 : 1 }}
          >
            🗑️ Log Waste
          </button>
        </div>
      </div>
    </div>
  );
}
