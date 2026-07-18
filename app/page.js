'use client';

import { useState, useEffect, useCallback } from 'react';
import BackgroundOrbs from './components/BackgroundOrbs';
import Header from './components/Header';
import TabNav from './components/TabNav';
import StockPanel from './components/StockPanel';
import RecipePanel from './components/RecipePanel';
import ToastContainer from './components/ToastContainer';
import ConfirmModal from './components/ConfirmModal';
import Preloader from './components/Preloader';
import AnalyticsPanel from './components/AnalyticsPanel';
import AuditPanel from './components/AuditPanel';
import ForecastPanel from './components/ForecastPanel';
import WasteLogModal from './components/WasteLogModal';
import seedRecipes, { generateSeedStock } from './seedRecipes';

// ---------- Unit conversion helpers ----------
const UNIT_BASE = { kg: 1000, grams: 1, liters: 1000, ml: 1 };

function toBase(qty, unit) {
  return qty * (UNIT_BASE[unit] || 1);
}

function fromBase(baseQty, unit) {
  return baseQty / (UNIT_BASE[unit] || 1);
}

function unitsCompatible(a, b) {
  const mass = ['kg', 'grams'];
  const volume = ['liters', 'ml'];
  return (
    (mass.includes(a) && mass.includes(b)) ||
    (volume.includes(a) && volume.includes(b))
  );
}

// ---------- Main App ----------
export default function Home() {
  const [activeTab, setActiveTab] = useState('stock');
  const [stock, setStock] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [history, setHistory] = useState([]);
  const [wasteLog, setWasteLog] = useState([]);
  const [auditLog, setAuditLog] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState(null);
  const [wasteItem, setWasteItem] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  // Load from database on mount — seed if first visit
  useEffect(() => {
    fetch('/api/data')
      .then((res) => res.json())
      .then((data) => {
        if (!data.stock || !data.recipes) {
          // Initialize with seed data
          setStock(generateSeedStock(20));
          setRecipes(seedRecipes);
          setHistory(data.history || []);
        } else {
          setStock(data.stock);
          setRecipes(data.recipes);
          setHistory(data.history || []);
        }
        setWasteLog(data.wasteLog || []);
        setAuditLog(data.auditLog || []);
        setMounted(true);
      })
      .catch((err) => {
        console.error('Failed to load database:', err);
        setMounted(true);
      });
  }, []);

  // Persist whenever data changes
  useEffect(() => {
    if (mounted) {
      fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock, recipes, history, wasteLog, auditLog }),
      }).catch(err => console.error('Failed to save database:', err));
    }
  }, [stock, recipes, history, wasteLog, auditLog, mounted]);

  // ---------- Toast helper ----------
  const toast = useCallback((message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  // ---------- Stock CRUD ----------
  const addStockItem = useCallback(
    (name, qty, unit, threshold, extras = {}) => {
      const trimmed = name.trim();
      if (!trimmed || qty <= 0) {
        toast('Please fill in all fields correctly.', 'error');
        return false;
      }
      // Check if item already exists (same name, compatible unit) → add qty
      const idx = stock.findIndex(
        (s) =>
          s.name.toLowerCase() === trimmed.toLowerCase() &&
          unitsCompatible(s.unit, unit)
      );
      if (idx !== -1) {
        setStock((prev) => {
          const updated = [...prev];
          const existing = updated[idx];
          const totalBase =
            toBase(existing.qty, existing.unit) + toBase(qty, unit);
          updated[idx] = {
            ...existing,
            qty: parseFloat(fromBase(totalBase, existing.unit).toFixed(4)),
            threshold: threshold !== undefined && threshold !== null && threshold !== '' ? parseFloat(threshold) : existing.threshold,
            // Update extras if provided
            ...(extras.expiryDate !== undefined && { expiryDate: extras.expiryDate || existing.expiryDate }),
            ...(extras.batchId !== undefined && { batchId: extras.batchId || existing.batchId }),
            ...(extras.location !== undefined && { location: extras.location || existing.location }),
            ...(extras.yieldPercent !== undefined && { yieldPercent: extras.yieldPercent || existing.yieldPercent }),
          };
          return updated;
        });
        toast(`Added ${qty} ${unit} to existing "${trimmed}"`, 'success');
      } else {
        setStock((prev) => [
          ...prev,
          {
            id: Date.now(),
            name: trimmed,
            qty: parseFloat(qty),
            unit,
            threshold: threshold !== undefined && threshold !== null && threshold !== '' ? parseFloat(threshold) : null,
            expiryDate: extras.expiryDate || null,
            batchId: extras.batchId || null,
            location: extras.location || null,
            yieldPercent: extras.yieldPercent || null,
          },
        ]);
        toast(`"${trimmed}" added to stock`, 'success');
      }
      return true;
    },
    [stock, toast]
  );

  const deleteStockItem = useCallback(
    (id) => {
      const item = stock.find((s) => s.id === id);
      setModal({
        type: 'delete',
        title: 'Delete Stock Item',
        message: `Remove "${item?.name}" from your inventory? This cannot be undone.`,
        onConfirm: () => {
          setStock((prev) => prev.filter((s) => s.id !== id));
          toast(`"${item?.name}" removed from stock`, 'warning');
          setModal(null);
        },
      });
    },
    [stock, toast]
  );

  const editStockItem = useCallback(
    (id, newQty, newUnit, newThreshold) => {
      if (newQty < 0) return;
      setStock((prev) =>
        prev.map((s) =>
          s.id === id ? { 
            ...s, 
            qty: parseFloat(newQty), 
            unit: newUnit || s.unit,
            threshold: newThreshold !== undefined && newThreshold !== null && newThreshold !== '' ? parseFloat(newThreshold) : null
          } : s
        )
      );
    },
    []
  );

  // ---------- Waste Logging ----------
  const handleLogWaste = useCallback(
    (wasteEntry) => {
      // Add to waste log
      setWasteLog((prev) => [...prev, wasteEntry]);

      // Deduct from stock
      setStock((prev) => {
        const updated = [...prev];
        const idx = updated.findIndex(
          (s) =>
            s.name.toLowerCase() === wasteEntry.itemName.toLowerCase() &&
            unitsCompatible(s.unit, wasteEntry.unit)
        );
        if (idx !== -1) {
          const deduct = toBase(wasteEntry.qty, wasteEntry.unit);
          const currentBase = toBase(updated[idx].qty, updated[idx].unit);
          const newBase = Math.max(0, currentBase - deduct);
          updated[idx] = {
            ...updated[idx],
            qty: parseFloat(fromBase(newBase, updated[idx].unit).toFixed(4)),
          };
        }
        return updated;
      });

      toast(`🗑️ Logged ${wasteEntry.qty} ${wasteEntry.unit} of "${wasteEntry.itemName}" as waste (${wasteEntry.reason})`, 'warning');
    },
    [toast]
  );

  // ---------- Audit Saving ----------
  const handleSaveAudit = useCallback(
    (audit) => {
      setAuditLog((prev) => [...prev, audit]);
      toast('📋 Stock audit saved! Check the variance report.', 'success');
    },
    [toast]
  );

  // ---------- Recipe CRUD ----------
  const addRecipe = useCallback(
    (name, ingredients, extras = {}) => {
      const trimmed = name.trim();
      if (!trimmed || ingredients.length === 0) {
        toast('Please provide a dish name and at least one ingredient.', 'error');
        return false;
      }
      // Validate all ingredient fields
      for (const ing of ingredients) {
        if (!ing.name.trim() || ing.qty <= 0 || !ing.unit) {
          toast('Please fill all ingredient fields correctly.', 'error');
          return false;
        }
      }
      setRecipes((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: trimmed,
          ingredients: ingredients.map((i) => ({
            ...i,
            name: i.name.trim(),
            qty: parseFloat(i.qty),
          })),
          isSubRecipe: extras.isSubRecipe || false,
          yieldQty: extras.yieldQty || null,
          yieldUnit: extras.yieldUnit || null,
        },
      ]);
      toast(`"${trimmed}" ${extras.isSubRecipe ? 'sub-recipe' : 'recipe'} saved!`, 'success');
      return true;
    },
    [toast]
  );

  const deleteRecipe = useCallback(
    (id) => {
      const item = recipes.find((r) => r.id === id);
      setModal({
        type: 'delete',
        title: 'Delete Recipe',
        message: `Remove "${item?.name}" recipe? This cannot be undone.`,
        onConfirm: () => {
          setRecipes((prev) => prev.filter((r) => r.id !== id));
          toast(`"${item?.name}" recipe deleted`, 'warning');
          setModal(null);
        },
      });
    },
    [recipes, toast]
  );

  const editRecipe = useCallback(
    (id, name, ingredients, extras = {}) => {
      const trimmed = name.trim();
      if (!trimmed || ingredients.length === 0) {
        toast('Please provide a dish name and at least one ingredient.', 'error');
        return false;
      }
      // Validate all ingredient fields
      for (const ing of ingredients) {
        if (!ing.name.trim() || ing.qty <= 0 || !ing.unit) {
          toast('Please fill all ingredient fields correctly.', 'error');
          return false;
        }
      }
      setRecipes((prev) =>
        prev.map((r) =>
          r.id === id
            ? {
                ...r,
                name: trimmed,
                ingredients: ingredients.map((i) => ({
                  ...i,
                  name: i.name.trim(),
                  qty: parseFloat(i.qty),
                })),
                isSubRecipe: extras.isSubRecipe || false,
                yieldQty: extras.yieldQty || null,
                yieldUnit: extras.yieldUnit || null,
              }
            : r
        )
      );
      toast(`"${trimmed}" recipe updated!`, 'success');
      return true;
    },
    [toast]
  );

  // ---------- Prepare Dish (core feature) ----------
  const prepareDish = useCallback(
    (recipeId, count = 1) => {
      const recipe = recipes.find((r) => r.id === recipeId);
      if (!recipe) return;

      // Pre-check: do we have enough of every ingredient?
      const shortages = [];
      for (const ing of recipe.ingredients) {
        const stockItem = stock.find(
          (s) =>
            s.name.toLowerCase() === ing.name.toLowerCase() &&
            unitsCompatible(s.unit, ing.unit)
        );

        // Apply yield percentage: if ingredient has 85% yield, we need more raw material
        const yieldFactor = stockItem?.yieldPercent ? (100 / stockItem.yieldPercent) : 1;
        const needed = toBase(ing.qty * count * yieldFactor, ing.unit);

        if (!stockItem) {
          shortages.push(`${ing.name} — not in stock`);
        } else {
          const available = toBase(stockItem.qty, stockItem.unit);
          if (available < needed - 0.001) {
            shortages.push(
              `${ing.name} — need ${(ing.qty * count * yieldFactor).toFixed(1)} ${ing.unit} (incl. yield loss), have ${stockItem.qty} ${stockItem.unit}`
            );
          }
        }
      }

      if (shortages.length > 0) {
        setModal({
          type: 'delete',
          title: 'Insufficient Stock',
          message: `Cannot prepare ${count}× ${recipe.name}:\n\n${shortages.join('\n')}`,
          confirmLabel: 'OK',
          hideCancel: true,
          onConfirm: () => setModal(null),
        });
        return;
      }

      // Confirm
      setModal({
        type: 'prepare',
        title: `Prepare ${count}× ${recipe.name}?`,
        message: `This will deduct the required ingredients from your stock for ${count} serving(s).${recipe.isSubRecipe && recipe.yieldQty ? `\n\nThis will produce ${count * recipe.yieldQty} ${recipe.yieldUnit} of ${recipe.name}.` : ''}`,
        confirmLabel: 'Prepare',
        onConfirm: () => {
          setStock((prev) => {
            const updated = [...prev];
            for (const ing of recipe.ingredients) {
              const idx = updated.findIndex(
                (s) =>
                  s.name.toLowerCase() === ing.name.toLowerCase() &&
                  unitsCompatible(s.unit, ing.unit)
              );
              if (idx !== -1) {
                const yieldFactor = updated[idx].yieldPercent ? (100 / updated[idx].yieldPercent) : 1;
                const deduct = toBase(ing.qty * count * yieldFactor, ing.unit);
                const currentBase = toBase(updated[idx].qty, updated[idx].unit);
                const newBase = Math.max(0, currentBase - deduct);
                updated[idx] = {
                  ...updated[idx],
                  qty: parseFloat(
                    fromBase(newBase, updated[idx].unit).toFixed(4)
                  ),
                };
              }
            }
            return updated;
          });

          // If this is a sub-recipe, add the yield to stock
          if (recipe.isSubRecipe && recipe.yieldQty && recipe.yieldUnit) {
            const yieldAmount = recipe.yieldQty * count;
            // Check if this sub-recipe product already exists in stock
            const existingIdx = stock.findIndex(
              (s) =>
                s.name.toLowerCase() === recipe.name.toLowerCase() &&
                unitsCompatible(s.unit, recipe.yieldUnit)
            );
            if (existingIdx !== -1) {
              setStock((prev) => {
                const updated = [...prev];
                const existing = updated[existingIdx];
                const totalBase =
                  toBase(existing.qty, existing.unit) + toBase(yieldAmount, recipe.yieldUnit);
                updated[existingIdx] = {
                  ...existing,
                  qty: parseFloat(fromBase(totalBase, existing.unit).toFixed(4)),
                };
                return updated;
              });
            } else {
              setStock((prev) => [
                ...prev,
                {
                  id: Date.now() + 1,
                  name: recipe.name,
                  qty: yieldAmount,
                  unit: recipe.yieldUnit,
                  threshold: null,
                  location: 'Prep Station',
                },
              ]);
            }
          }
          
          setHistory((prev) => [
            ...prev,
            {
              id: Date.now(),
              timestamp: new Date().toISOString(),
              recipeId: recipe.id,
              recipeName: recipe.name,
              count,
              ingredients: recipe.ingredients.map(ing => ({
                name: ing.name,
                qtyBase: toBase(ing.qty * count, ing.unit),
                unitBase: ['g', 'kg', 'grams', 'lb', 'oz'].includes(ing.unit.toLowerCase()) ? 'grams' : 'ml'
              }))
            }
          ]);

          toast(
            `✅ Prepared ${count}× ${recipe.name} — stock updated!`,
            'success'
          );
          setModal(null);
        },
      });
    },
    [recipes, stock, toast]
  );

  // Don't render until mounted (avoid hydration mismatch with localStorage)
  if (!mounted) {
    return (
      <>
        <BackgroundOrbs />
        <div className="app-container">
          <Header stockCount={0} recipeCount={0} />
        </div>
      </>
    );
  }

  return (
    <>
      {showPreloader && <Preloader onComplete={() => setShowPreloader(false)} />}
      <BackgroundOrbs />
      <div className="app-container">
        <Header stockCount={stock.length} recipeCount={recipes.length} />
        <TabNav activeTab={activeTab} onTabChange={setActiveTab} />

        <main className="tab-content">
          <StockPanel
            active={activeTab === 'stock'}
            stock={stock}
            onAdd={addStockItem}
            onDelete={deleteStockItem}
            onEdit={editStockItem}
            onLogWaste={(item) => setWasteItem(item)}
          />
          <RecipePanel
            active={activeTab === 'recipes'}
            recipes={recipes}
            stock={stock}
            onAdd={addRecipe}
            onDelete={deleteRecipe}
            onEdit={editRecipe}
            onPrepare={prepareDish}
          />
          <AuditPanel
            active={activeTab === 'audit'}
            stock={stock}
            history={history}
            auditLog={auditLog}
            onSaveAudit={handleSaveAudit}
          />
          <ForecastPanel
            active={activeTab === 'forecast'}
            stock={stock}
            history={history}
          />
          <AnalyticsPanel
            active={activeTab === 'analytics'}
            history={history}
            stock={stock}
            recipes={recipes}
          />
        </main>

        <footer style={{
          textAlign: 'center',
          padding: '2rem',
          marginTop: '2rem',
          color: 'var(--text-secondary)',
          fontSize: '0.875rem',
          borderTop: '1px solid rgba(255, 46, 77, 0.2)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          alignItems: 'center'
        }}>
          <div>
            &copy; {new Date().getFullYear()} Inventory Manager. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>Developed by team</span>
            <span style={{ 
              color: 'var(--primary)', 
              fontWeight: '600',
              textShadow: '0 0 10px rgba(255, 46, 77, 0.4)'
            }}>
              Kraftd
            </span>
            <lord-icon
              src="https://cdn.lordicon.com/lupuorrc.json"
              trigger="loop"
              colors="primary:#ff2e4d,secondary:#f1f5f9"
              style={{ width: '20px', height: '20px' }}
            ></lord-icon>
          </div>
        </footer>
      </div>

      <ToastContainer toasts={toasts} />
      {modal && (
        <ConfirmModal
          type={modal.type}
          title={modal.title}
          message={modal.message}
          confirmLabel={modal.confirmLabel}
          hideCancel={modal.hideCancel}
          onConfirm={modal.onConfirm}
          onCancel={() => setModal(null)}
        />
      )}
      {wasteItem && (
        <WasteLogModal
          item={wasteItem}
          onClose={() => setWasteItem(null)}
          onSubmit={handleLogWaste}
        />
      )}
    </>
  );
}
