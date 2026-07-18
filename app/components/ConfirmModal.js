'use client';

import { useEffect, useRef } from 'react';
import CookingIcon from './CookingIcon';

export default function ConfirmModal({
  type = 'delete',
  title,
  message,
  confirmLabel = 'Confirm',
  hideCancel = false,
  onConfirm,
  onCancel,
}) {
  const confirmRef = useRef(null);

  useEffect(() => {
    // Focus the confirm button on open
    confirmRef.current?.focus();

    // Close on Escape
    const handleKey = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onCancel]);

  return (
    <div
      className="modal-overlay visible"
      id="modalOverlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="modal glass-card" role="dialog" aria-modal="true">
        <div className={`modal-icon ${type}`} id="modalIcon">
          {type === 'prepare' ? (
            <CookingIcon size={48} color="#ff2e4d" />
          ) : (
            <lord-icon
              src="https://cdn.lordicon.com/gsqxdxog.json"
              trigger="loop"
              colors="primary:#ef4444,secondary:#ef4444"
              style={{ width: '48px', height: '48px' }}
            ></lord-icon>
          )}
        </div>
        <h3 id="modalTitle">{title}</h3>
        <p
          id="modalMessage"
          style={{ whiteSpace: 'pre-line' }}
        >
          {message}
        </p>
        <div className="modal-actions">
          {!hideCancel && (
            <button
              className="btn btn-outline"
              id="modalCancel"
              onClick={onCancel}
            >
              Cancel
            </button>
          )}
          <button
            ref={confirmRef}
            className={`btn ${
              type === 'prepare' ? 'btn-success' : 'btn-danger'
            }`}
            id="modalConfirm"
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
