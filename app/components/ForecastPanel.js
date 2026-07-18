'use client';

import { useState, useMemo, useEffect } from 'react';

const HORIZONS = [
  { days: 3, label: '3 Days' },
  { days: 7, label: '1 Week' },
  { days: 14, label: '2 Weeks' },
];

export default function ForecastPanel({ active, stock, history }) {
  const [horizon, setHorizon] = useState(7);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (active) {
      setAnimate(false);
      const timer = setTimeout(() => setAnimate(true), 150);
      return () => clearTimeout(timer);
    }
  }, [active, horizon]);

  const forecasts = useMemo(() => {
    if (!history || history.length === 0 || !stock || stock.length === 0) return [];

    // Calculate burn rates from history
    const burnRates = {};
    let minTime = Infinity;
    let maxTime = -Infinity;

    history.forEach((h) => {
      const t = new Date(h.timestamp).getTime();
      if (t < minTime) minTime = t;
      if (t > maxTime) maxTime = t;

      h.ingredients.forEach((ing) => {
        if (!burnRates[ing.name]) burnRates[ing.name] = 0;
        burnRates[ing.name] += ing.qtyBase;
      });
    });

    const spanDays = Math.max(1, (maxTime - minTime) / (1000 * 60 * 60 * 24));

    return stock
      .map((s) => {
        const totalBurned = burnRates[s.name];
        if (!totalBurned || totalBurned <= 0) return null;

        const dailyBurn = totalBurned / spanDays;

        // Convert stock to base units
        let qtyBase = s.qty;
        if (['kg', 'liters'].includes(s.unit)) qtyBase *= 1000;

        const daysRemaining = qtyBase / dailyBurn;
        const neededForHorizon = dailyBurn * horizon;
        const orderQty = Math.max(0, neededForHorizon - qtyBase);

        // Convert order qty back to display unit
        let displayOrderQty = orderQty;
        let displayDailyBurn = dailyBurn;
        let displayUnit = s.unit === 'kg' || s.unit === 'grams' ? 'grams' : 'ml';

        if (s.unit === 'kg') {
          displayOrderQty = orderQty / 1000;
          displayDailyBurn = dailyBurn / 1000;
          displayUnit = 'kg';
        } else if (s.unit === 'liters') {
          displayOrderQty = orderQty / 1000;
          displayDailyBurn = dailyBurn / 1000;
          displayUnit = 'liters';
        }

        let urgency = 'healthy';
        if (daysRemaining < 3) urgency = 'critical';
        else if (daysRemaining < 7) urgency = 'warning';

        return {
          name: s.name,
          currentQty: s.qty,
          unit: s.unit,
          displayUnit,
          dailyBurn: displayDailyBurn,
          daysRemaining,
          orderQty: displayOrderQty,
          urgency,
          stockPercent: Math.min(100, (daysRemaining / horizon) * 100),
          location: s.location || null,
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.daysRemaining - b.daysRemaining);
  }, [stock, history, horizon]);

  if (!active) return null;

  const criticalCount = forecasts.filter((f) => f.urgency === 'critical').length;
  const warningCount = forecasts.filter((f) => f.urgency === 'warning').length;

  return (
    <div className="panel animate-fade-in" style={{ animationDuration: '0.4s' }}>
      <div className="panel-header" style={{ marginBottom: '1.5rem' }}>
        <h2>Par Levels & Forecasting</h2>
        <p className="text-muted">Smart order suggestions based on your preparation history and current stock levels.</p>
      </div>

      {history.length === 0 ? (
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div className="empty-state">
            <lord-icon
              src="https://cdn.lordicon.com/ofwpzftr.json"
              trigger="loop"
              colors="primary:#ff2e4d,secondary:#f1f5f9"
              style={{ width: '80px', height: '80px', marginBottom: '1rem' }}
            ></lord-icon>
            <h3>No Forecast Data</h3>
            <p>Start preparing dishes to generate demand forecasts and smart par level suggestions.</p>
          </div>
        </div>
      ) : (
        <>
          {/* Controls */}
          <div className="glass-card" style={{ padding: '1.25rem' }}>
            <div className="forecast-controls">
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Planning Horizon:</span>
              <div className="horizon-selector">
                {HORIZONS.map((h) => (
                  <button
                    key={h.days}
                    className={`horizon-btn${horizon === h.days ? ' active' : ''}`}
                    onClick={() => setHorizon(h.days)}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '1rem' }}>
                {criticalCount > 0 && (
                  <span className="fc-urgency critical" style={{ padding: '0.3rem 0.7rem', fontSize: '0.75rem' }}>
                    🔴 {criticalCount} Critical
                  </span>
                )}
                {warningCount > 0 && (
                  <span className="fc-urgency warning" style={{ padding: '0.3rem 0.7rem', fontSize: '0.75rem' }}>
                    🟡 {warningCount} Warning
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Forecast Cards */}
          <div style={{ marginTop: '1.5rem' }}>
            {/* Critical items first */}
            {forecasts.filter((f) => f.urgency === 'critical').length > 0 && (
              <>
                <div className="section-divider">
                  <span>🔴 Order Immediately</span>
                </div>
                <div className="forecast-grid">
                  {forecasts.filter((f) => f.urgency === 'critical').map((f, i) => (
                    <ForecastCard key={i} forecast={f} horizon={horizon} animate={animate} />
                  ))}
                </div>
              </>
            )}

            {forecasts.filter((f) => f.urgency === 'warning').length > 0 && (
              <>
                <div className="section-divider">
                  <span>🟡 Order Soon</span>
                </div>
                <div className="forecast-grid">
                  {forecasts.filter((f) => f.urgency === 'warning').map((f, i) => (
                    <ForecastCard key={i} forecast={f} horizon={horizon} animate={animate} />
                  ))}
                </div>
              </>
            )}

            {forecasts.filter((f) => f.urgency === 'healthy').length > 0 && (
              <>
                <div className="section-divider">
                  <span>🟢 Well Stocked</span>
                </div>
                <div className="forecast-grid">
                  {forecasts.filter((f) => f.urgency === 'healthy').map((f, i) => (
                    <ForecastCard key={i} forecast={f} horizon={horizon} animate={animate} />
                  ))}
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function ForecastCard({ forecast: f, horizon, animate }) {
  const barColor = f.urgency === 'critical'
    ? 'linear-gradient(90deg, #ef4444, #f87171)'
    : f.urgency === 'warning'
    ? 'linear-gradient(90deg, #f59e0b, #fbbf24)'
    : 'linear-gradient(90deg, #16a34a, #4ade80)';

  const glowColor = f.urgency === 'critical'
    ? 'rgba(239, 68, 68, 0.3)'
    : f.urgency === 'warning'
    ? 'rgba(245, 158, 11, 0.3)'
    : 'rgba(34, 197, 94, 0.3)';

  return (
    <div className="forecast-card" style={{ borderLeft: `3px solid ${f.urgency === 'critical' ? '#ef4444' : f.urgency === 'warning' ? '#f59e0b' : '#22c55e'}` }}>
      <div className="fc-header">
        <span className="fc-name" title={f.name}>{f.name}</span>
        <span className={`fc-urgency ${f.urgency}`}>
          {f.urgency === 'critical' ? 'Critical' : f.urgency === 'warning' ? 'Low' : 'OK'}
        </span>
      </div>

      <div className="fc-stats">
        <div className="fc-stat">
          <span className="fc-stat-label">Current Stock</span>
          <span className="fc-stat-value" style={{ color: 'var(--text-primary)' }}>
            {f.currentQty} {f.unit}
          </span>
        </div>
        <div className="fc-stat">
          <span className="fc-stat-label">Daily Burn</span>
          <span className="fc-stat-value" style={{ color: 'var(--warning)' }}>
            {f.dailyBurn.toFixed(1)} {f.displayUnit}/day
          </span>
        </div>
        <div className="fc-stat">
          <span className="fc-stat-label">Days Left</span>
          <span className="fc-stat-value" style={{
            color: f.urgency === 'critical' ? '#f87171' : f.urgency === 'warning' ? '#fbbf24' : '#4ade80',
            textShadow: `0 0 10px ${glowColor}`,
          }}>
            {f.daysRemaining < 1 ? '< 1' : Math.round(f.daysRemaining)}
          </span>
        </div>
        <div className="fc-stat">
          <span className="fc-stat-label">Order for {horizon}d</span>
          <span className="fc-stat-value" style={{ color: f.orderQty > 0 ? 'var(--blue-300)' : '#4ade80' }}>
            {f.orderQty > 0 ? `${f.orderQty.toFixed(1)} ${f.displayUnit}` : '—'}
          </span>
        </div>
      </div>

      <div className="fc-bar">
        <div
          className="fc-bar-fill"
          style={{
            width: animate ? `${Math.min(100, f.stockPercent)}%` : '0%',
            background: barColor,
            boxShadow: `0 0 8px ${glowColor}`,
          }}
        />
      </div>
    </div>
  );
}
