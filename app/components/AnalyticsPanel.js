import React, { useMemo, useEffect, useState } from 'react';

export default function AnalyticsPanel({ active, history, stock, recipes }) {
  const [animate, setAnimate] = useState(false);

  // Trigger animations when the panel becomes active
  useEffect(() => {
    if (active) {
      setAnimate(false);
      const timer = setTimeout(() => setAnimate(true), 100);
      return () => clearTimeout(timer);
    }
  }, [active]);

  const stats = useMemo(() => {
    if (!history || history.length === 0) return { dishes: [], burns: [], daysRemaining: [] };

    const recipeStats = {};
    const burnStats = {};
    let minDate = Date.now();
    let maxDate = Date.now();

    history.forEach((h) => {
      const t = new Date(h.timestamp).getTime();
      if (t < minDate) minDate = t;
      if (t > maxDate) maxDate = t;

      recipeStats[h.recipeName] = (recipeStats[h.recipeName] || 0) + h.count;

      h.ingredients.forEach((ing) => {
        burnStats[ing.name] = (burnStats[ing.name] || 0) + ing.qtyBase;
      });
    });

    const spanDays = Math.max(1, (maxDate - minDate) / (1000 * 60 * 60 * 24));

    const dishes = Object.entries(recipeStats)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
      
    const maxDishCount = dishes.length > 0 ? dishes[0].count : 1;

    const burns = Object.entries(burnStats)
      .map(([name, qtyBase]) => ({ name, qtyBase }))
      .sort((a, b) => b.qtyBase - a.qtyBase)
      .slice(0, 5);

    const daysRemaining = [];
    stock.forEach((s) => {
      const name = s.name;
      const burned = burnStats[name];
      if (burned && burned > 0) {
        const dailyBurn = burned / spanDays;
        
        let qtyBase = s.qty;
        if (['kg', 'l'].includes(s.unit.toLowerCase())) qtyBase *= 1000;
        
        const daysLeft = qtyBase / dailyBurn;
        daysRemaining.push({ name, daysLeft, unit: s.unit });
      }
    });

    daysRemaining.sort((a, b) => a.daysLeft - b.daysLeft);

    return { dishes, maxDishCount, burns, daysRemaining: daysRemaining.slice(0, 5) };
  }, [history, stock]);

  if (!active) return null;

  return (
    <div className="panel animate-fade-in" style={{ animationDuration: '0.4s' }}>
      <div className="panel-header" style={{ marginBottom: '2rem' }}>
        <h2>Dashboard &amp; Analytics</h2>
        <p className="text-muted">Track your most popular dishes and inventory burn rates.</p>
      </div>

      {history.length === 0 ? (
        <div className="empty-state">
          <lord-icon
            src="https://cdn.lordicon.com/ofwpzftr.json"
            trigger="loop"
            colors="primary:#ff2e4d,secondary:#f1f5f9"
            style={{ width: '80px', height: '80px', marginBottom: '1rem' }}
          ></lord-icon>
          <h3>No Data Yet</h3>
          <p>Start preparing dishes in the Recipes tab to see analytics!</p>
        </div>
      ) : (
        <div className="analytics-grid" style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          
          {/* Most Prepared Dishes */}
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ color: 'var(--blue-400)', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>🔥 Top Dishes</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
              {stats.dishes.map((dish, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                    <span>{dish.name}</span>
                    <span style={{ color: 'var(--blue-400)', fontWeight: 'bold' }}>{dish.count} served</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'var(--surface-glass)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        width: animate ? `${(dish.count / stats.maxDishCount) * 100}%` : '0%',
                        background: 'linear-gradient(90deg, var(--blue-600), var(--blue-400))',
                        boxShadow: '0 0 10px var(--blue-500)',
                        borderRadius: '4px',
                        transition: 'width 1s cubic-bezier(0.16, 1, 0.3, 1)'
                      }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fastest Burning Ingredients */}
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ color: 'var(--warning)', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>🚀 Fastest Burning</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
              {stats.burns.map((burn, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--surface-glass)', padding: '0.75rem', borderRadius: '8px' }}>
                  <div style={{ 
                    width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(245, 158, 11, 0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning)', fontWeight: 'bold'
                  }}>
                    #{i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '500' }}>{burn.name}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{burn.qtyBase.toLocaleString(undefined, {maximumFractionDigits: 1})} units consumed</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Estimated Days Remaining */}
          <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', gridColumn: '1 / -1' }}>
            <h3 style={{ color: 'var(--success)', borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.5rem' }}>⏳ Estimated Days Remaining</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginTop: '0.5rem' }}>
              {stats.daysRemaining.map((item, i) => {
                const isCritical = item.daysLeft < 3;
                const isWarning = item.daysLeft < 7 && !isCritical;
                const colorVar = isCritical ? 'var(--danger)' : isWarning ? 'var(--warning)' : 'var(--success)';
                
                return (
                  <div key={i} style={{ 
                    background: 'var(--surface-glass)', padding: '1rem', borderRadius: '8px',
                    borderLeft: `4px solid ${colorVar}`, display: 'flex', flexDirection: 'column', gap: '0.5rem'
                  }}>
                    <div style={{ fontWeight: '500', fontSize: '0.95rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                      <span style={{ 
                        fontSize: '2rem', fontWeight: '800', color: colorVar,
                        textShadow: `0 0 15px ${colorVar}40`
                      }}>
                        {item.daysLeft < 0.1 ? '< 1' : Math.round(item.daysLeft)}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>days</span>
                    </div>
                  </div>
                )
              })}
              {stats.daysRemaining.length === 0 && (
                 <p className="text-muted" style={{ padding: '1rem 0' }}>Not enough data to calculate projections.</p>
              )}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
