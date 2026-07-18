'use client';

import { useState, useRef } from 'react';

function getStatus(qty, unit, threshold) {
  if (qty <= 0) return { label: 'Out of Stock', cls: 'status-out' };
  
  // If a custom threshold is set, use it directly (assume it matches the item's unit)
  if (threshold !== undefined && threshold !== null) {
    if (qty <= threshold) return { label: 'Low Stock', cls: 'status-low' };
    return { label: 'In Stock', cls: 'status-good' };
  }

  // Fallback to base unit (grams or ml)
  let baseQty = qty;
  if (unit === 'kg' || unit === 'liters') {
    baseQty = qty * 1000;
  }

  // Default Threshold: Less than 500g or 500ml is Low Stock
  if (baseQty < 500) return { label: 'Low Stock', cls: 'status-low' };
  return { label: 'In Stock', cls: 'status-good' };
}

export default function StockPanel({ active, stock, onAdd, onDelete, onEdit }) {
  const [name, setName] = useState('');
  const [qty, setQty] = useState('');
  const [unit, setUnit] = useState('');
  const [threshold, setThreshold] = useState('');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editQty, setEditQty] = useState('');
  const [editUnit, setEditUnit] = useState('');
  const [editThreshold, setEditThreshold] = useState('');
  const nameRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = onAdd(name, parseFloat(qty), unit, threshold);
    if (ok) {
      setName('');
      setQty('');
      setUnit('');
      setThreshold('');
      nameRef.current?.focus();
    }
  };

  const filteredStock = stock.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditQty(String(item.qty));
    setEditUnit(item.unit);
    setEditThreshold(item.threshold !== undefined && item.threshold !== null ? String(item.threshold) : '');
  };

  const saveEdit = (id) => {
    onEdit(id, parseFloat(editQty) || 0, editUnit, editThreshold);
    setEditingId(null);
  };

  return (
    <section className={`tab-panel${active ? ' active' : ''}`} id="panelStock">
      {/* Add Stock Form */}
      <div className="glass-card form-card">
        <h2 className="card-title">
          <lord-icon
            src="https://cdn.lordicon.com/xzksbhzh.json"
            trigger="hover"
            colors="primary:#ff2e4d,secondary:#f1f5f9"
            style={{ width: '22px', height: '22px' }}
          ></lord-icon>
          Add Stock Item
        </h2>
        <form className="form-grid" onSubmit={handleSubmit} autoComplete="off">
          <div className="form-group">
            <label htmlFor="stockName">Item Name</label>
            <input
              ref={nameRef}
              type="text"
              id="stockName"
              placeholder="e.g. Flour, Cheese, Olive Oil…"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="stockQty">Quantity</label>
            <input
              type="number"
              id="stockQty"
              placeholder="e.g. 500"
              min="0"
              step="any"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="stockUnit">Unit</label>
            <select
              id="stockUnit"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              required
            >
              <option value="" disabled>
                Select unit
              </option>
              <option value="kg">Kilograms (kg)</option>
              <option value="grams">Grams (g)</option>
              <option value="liters">Liters (L)</option>
              <option value="ml">Millilitres (ml)</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="stockThreshold">Low Stock Limit (optional)</label>
            <input
              type="number"
              id="stockThreshold"
              placeholder="Default: 500g / 500ml"
              min="0"
              step="any"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary" id="btnAddStock">
            <lord-icon
              src="https://cdn.lordicon.com/xzksbhzh.json"
              trigger="hover"
              colors="primary:#f1f5f9,secondary:#f1f5f9"
              style={{ width: '18px', height: '18px' }}
            ></lord-icon>
            Add to Stock
          </button>
        </form>
      </div>

      {/* Search */}
      <div className="search-bar">
        <lord-icon
          src="https://cdn.lordicon.com/xfftupfv.json"
          trigger="hover"
          colors="primary:#94a3b8,secondary:#f1f5f9"
          style={{ width: '18px', height: '18px' }}
        ></lord-icon>
        <input
          type="text"
          id="stockSearch"
          placeholder="Search stock items…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Stock Table */}
      <div className="glass-card table-card">
        <div className="table-header">
          <h2 className="card-title">
            <lord-icon
              src="https://cdn.lordicon.com/nocvdjmh.json"
              trigger="hover"
              colors="primary:#ff2e4d,secondary:#f1f5f9"
              style={{ width: '22px', height: '22px' }}
            ></lord-icon>
            Current Stock
          </h2>
          <span className="badge" id="stockCount">
            {filteredStock.length} item{filteredStock.length !== 1 ? 's' : ''}
          </span>
        </div>

        {filteredStock.length > 0 ? (
          <div className="table-responsive">
            <table id="stockTable">
              <thead>
                <tr>
                  <th>Item Name</th>
                  <th>Quantity</th>
                  <th>Unit</th>
                  <th>Limit</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStock.map((item) => {
                  const status = getStatus(item.qty, item.unit, item.threshold);
                  return (
                    <tr key={item.id}>
                      <td className="item-name" data-label="Item Name">{item.name}</td>
                      <td className="item-qty" data-label="Quantity">
                        {editingId === item.id ? (
                          <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
                            <input
                              type="number"
                              value={editQty}
                              min="0"
                              step="any"
                              onChange={(e) => setEditQty(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') saveEdit(item.id);
                                if (e.key === 'Escape') setEditingId(null);
                              }}
                              autoFocus
                              style={{
                                width: '80px',
                                padding: '0.4rem 1.6rem 0.4rem 0.6rem',
                                borderRadius: '8px',
                                border: '1px solid var(--blue-500)',
                                background: 'rgba(0,0,0,0.4)',
                                color: 'var(--blue-500)',
                                fontFamily: 'inherit',
                                fontSize: '0.9rem',
                                boxShadow: '0 0 12px rgba(255, 46, 77, 0.4)',
                                outline: 'none',
                                transition: 'all 0.3s ease'
                              }}
                            />
                            <div style={{ position: 'absolute', right: '4px', display: 'flex', flexDirection: 'column', gap: '2px', top: '50%', transform: 'translateY(-50%)' }}>
                              <button
                                type="button"
                                onClick={() => setEditQty(q => String((parseFloat(q)||0) + 1))}
                                style={{ padding: 0, background: 'none', border: 'none', color: 'var(--blue-500)', cursor: 'pointer', height: '10px', display: 'flex', alignItems: 'center' }}
                              >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ filter: 'drop-shadow(0 0 2px var(--blue-500))' }}><polyline points="18 15 12 9 6 15"></polyline></svg>
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditQty(q => String(Math.max(0, (parseFloat(q)||0) - 1)))}
                                style={{ padding: 0, background: 'none', border: 'none', color: 'var(--blue-500)', cursor: 'pointer', height: '10px', display: 'flex', alignItems: 'center' }}
                              >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ filter: 'drop-shadow(0 0 2px var(--blue-500))' }}><polyline points="6 9 12 15 18 9"></polyline></svg>
                              </button>
                            </div>
                          </div>
                        ) : (
                          item.qty
                        )}
                      </td>
                      <td data-label="Unit">
                        {editingId === item.id ? (
                          <select
                            value={editUnit}
                            onChange={(e) => setEditUnit(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') saveEdit(item.id);
                              if (e.key === 'Escape') setEditingId(null);
                            }}
                            style={{
                              width: '90px',
                              padding: '0.4rem 0.6rem',
                              borderRadius: '8px',
                              border: '1px solid var(--blue-500)',
                              background: 'rgba(0,0,0,0.4)',
                              color: 'var(--blue-500)',
                              fontFamily: 'inherit',
                              fontSize: '0.9rem',
                              boxShadow: '0 0 12px rgba(255, 46, 77, 0.4)',
                              outline: 'none',
                              transition: 'all 0.3s ease'
                            }}
                          >
                            <option value="kg">kg</option>
                            <option value="grams">grams</option>
                            <option value="liters">liters</option>
                            <option value="ml">ml</option>
                          </select>
                        ) : (
                          item.unit
                        )}
                      </td>
                      <td data-label="Limit">
                        {editingId === item.id ? (
                          <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
                            <input
                              type="number"
                              value={editThreshold}
                              placeholder="Default"
                              min="0"
                              step="any"
                              onChange={(e) => setEditThreshold(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') saveEdit(item.id);
                                if (e.key === 'Escape') setEditingId(null);
                              }}
                              style={{
                                width: '85px',
                                padding: '0.4rem 1.6rem 0.4rem 0.6rem',
                                borderRadius: '8px',
                                border: '1px solid var(--blue-500)',
                                background: 'rgba(0,0,0,0.4)',
                                color: 'var(--blue-500)',
                                fontFamily: 'inherit',
                                fontSize: '0.9rem',
                                boxShadow: '0 0 12px rgba(255, 46, 77, 0.4)',
                                outline: 'none',
                                transition: 'all 0.3s ease'
                              }}
                            />
                            <div style={{ position: 'absolute', right: '4px', display: 'flex', flexDirection: 'column', gap: '2px', top: '50%', transform: 'translateY(-50%)' }}>
                              <button
                                type="button"
                                onClick={() => setEditThreshold(q => String((parseFloat(q)||0) + 1))}
                                style={{ padding: 0, background: 'none', border: 'none', color: 'var(--blue-500)', cursor: 'pointer', height: '10px', display: 'flex', alignItems: 'center' }}
                              >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ filter: 'drop-shadow(0 0 2px var(--blue-500))' }}><polyline points="18 15 12 9 6 15"></polyline></svg>
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditThreshold(q => String(Math.max(0, (parseFloat(q)||0) - 1)))}
                                style={{ padding: 0, background: 'none', border: 'none', color: 'var(--blue-500)', cursor: 'pointer', height: '10px', display: 'flex', alignItems: 'center' }}
                              >
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ filter: 'drop-shadow(0 0 2px var(--blue-500))' }}><polyline points="6 9 12 15 18 9"></polyline></svg>
                              </button>
                            </div>
                          </div>
                        ) : (
                          item.threshold !== undefined && item.threshold !== null ? item.threshold : 'Default'
                        )}
                      </td>
                      <td data-label="Status">
                        <span className={`status ${status.cls}`}>
                          <span className="status-dot" />
                          {status.label}
                        </span>
                      </td>
                      <td data-label="Actions">
                        {editingId === item.id ? (
                          <div className="action-buttons">
                            <button
                              className="btn btn-ghost"
                              title="Save changes"
                              onClick={() => saveEdit(item.id)}
                              style={{ color: 'var(--success)' }}
                            >
                              <lord-icon
                                src="https://cdn.lordicon.com/egiwmiit.json"
                                trigger="hover"
                                colors="primary:#22c55e"
                                style={{ width: '18px', height: '18px' }}
                              ></lord-icon>
                            </button>
                            <button
                              className="btn btn-ghost danger"
                              title="Cancel"
                              onClick={() => setEditingId(null)}
                            >
                              <lord-icon
                                src="https://cdn.lordicon.com/nqtddedc.json"
                                trigger="hover"
                                colors="primary:#ef4444"
                                style={{ width: '18px', height: '18px' }}
                              ></lord-icon>
                            </button>
                          </div>
                        ) : (
                          <div className="action-buttons">
                            <button
                              className="btn btn-ghost"
                              title="Edit item"
                              onClick={() => startEdit(item)}
                            >
                              <lord-icon
                                src="https://cdn.lordicon.com/wloilxuq.json"
                                trigger="hover"
                                colors="primary:#f1f5f9,secondary:#f1f5f9"
                                style={{ width: '18px', height: '18px' }}
                              ></lord-icon>
                            </button>
                            <button
                              className="btn btn-ghost danger"
                              title="Delete item"
                              onClick={() => onDelete(item.id)}
                            >
                              <lord-icon
                                src="https://cdn.lordicon.com/gsqxdxog.json"
                                trigger="hover"
                                colors="primary:#ef4444,secondary:#ef4444"
                                style={{ width: '18px', height: '18px' }}
                              ></lord-icon>
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state" id="stockEmpty">
            <lord-icon
              src="https://cdn.lordicon.com/nocvdjmh.json"
              trigger="hover"
              colors="primary:#ff2e4d,secondary:#f1f5f9"
              style={{ width: '48px', height: '48px', opacity: 0.5 }}
            ></lord-icon>
            <p>No stock items yet</p>
            <span>Add your first ingredient above to get started</span>
          </div>
        )}
      </div>
    </section>
  );
}
