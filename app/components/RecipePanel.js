'use client';

import { useState, useRef } from 'react';

const EMPTY_INGREDIENT = { name: '', qty: '', unit: '' };

export default function RecipePanel({
  active,
  recipes,
  stock = [],
  onAdd,
  onDelete,
  onEdit,
  onPrepare,
}) {
  const [dishName, setDishName] = useState('');
  const [ingredients, setIngredients] = useState([{ ...EMPTY_INGREDIENT }]);
  const [search, setSearch] = useState('');
  const [prepareCounts, setPrepareCounts] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [activeDropdownIdx, setActiveDropdownIdx] = useState(null);
  const [isSubRecipe, setIsSubRecipe] = useState(false);
  const [yieldQty, setYieldQty] = useState('');
  const [yieldUnit, setYieldUnit] = useState('kg');
  const dishRef = useRef(null);

  const uniqueStockNames = Array.from(new Set(stock.map((s) => s.name)));

  // Include sub-recipes as available ingredients
  const subRecipeNames = recipes
    .filter((r) => r.isSubRecipe)
    .map((r) => `${r.name} (Sub-Recipe)`);
  
  const allAvailableIngredients = [...uniqueStockNames, ...subRecipeNames];

  // ---- Ingredient row management ----
  const addIngredientRow = () => {
    setIngredients((prev) => [...prev, { ...EMPTY_INGREDIENT }]);
  };

  const removeIngredientRow = (idx) => {
    setIngredients((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateIngredient = (idx, field, value) => {
    setIngredients((prev) =>
      prev.map((ing, i) => (i === idx ? { ...ing, [field]: value } : ing))
    );
  };

  // ---- Form submit ----
  const handleSubmit = (e) => {
    e.preventDefault();
    const extraFields = {
      isSubRecipe,
      yieldQty: isSubRecipe && yieldQty ? parseFloat(yieldQty) : null,
      yieldUnit: isSubRecipe ? yieldUnit : null,
    };
    if (editingId) {
      const ok = onEdit(editingId, dishName, ingredients, extraFields);
      if (ok) {
        setDishName('');
        setIngredients([{ ...EMPTY_INGREDIENT }]);
        setEditingId(null);
        setIsSubRecipe(false);
        setYieldQty('');
        setYieldUnit('kg');
      }
    } else {
      const ok = onAdd(dishName, ingredients, extraFields);
      if (ok) {
        setDishName('');
        setIngredients([{ ...EMPTY_INGREDIENT }]);
        setIsSubRecipe(false);
        setYieldQty('');
        setYieldUnit('kg');
        dishRef.current?.focus();
      }
    }
  };

  const handleEditClick = (recipe) => {
    setEditingId(recipe.id);
    setDishName(recipe.name);
    setIsSubRecipe(recipe.isSubRecipe || false);
    setYieldQty(recipe.yieldQty ? String(recipe.yieldQty) : '');
    setYieldUnit(recipe.yieldUnit || 'kg');
    // deep copy so we don't accidentally mutate the stored ones
    setIngredients(recipe.ingredients.map(ing => ({ ...ing })));
    dishRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    dishRef.current?.focus();
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDishName('');
    setIngredients([{ ...EMPTY_INGREDIENT }]);
    setIsSubRecipe(false);
    setYieldQty('');
    setYieldUnit('kg');
  };

  // ---- Search ----
  const filteredRecipes = recipes.filter((r) => {
    const term = search.toLowerCase();
    if (r.name.toLowerCase().includes(term)) return true;
    return r.ingredients.some((ing) => ing.name.toLowerCase().includes(term));
  });

  // Separate sub-recipes from normal recipes
  const normalRecipes = filteredRecipes.filter((r) => !r.isSubRecipe);
  const subRecipes = filteredRecipes.filter((r) => r.isSubRecipe);

  return (
    <section
      className={`tab-panel${active ? ' active' : ''}`}
      id="panelRecipes"
    >
      {/* Add Recipe Form */}
      <div className="glass-card form-card">
        <h2 className="card-title">
          <lord-icon
            src={editingId ? "https://cdn.lordicon.com/wloilxuq.json" : "https://cdn.lordicon.com/xzksbhzh.json"}
            trigger="hover"
            colors="primary:#ff2e4d,secondary:#f1f5f9"
            style={{ width: '22px', height: '22px' }}
          ></lord-icon>
          {editingId ? 'Edit Dish' : 'Add New Dish'}
        </h2>
        <form onSubmit={handleSubmit} autoComplete="off">
          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label htmlFor="dishName">Dish Name</label>
            <input
              ref={dishRef}
              type="text"
              id="dishName"
              placeholder="e.g. Margherita Pizza, Pasta Alfredo…"
              value={dishName}
              onChange={(e) => setDishName(e.target.value)}
              required
            />
          </div>

          {/* Sub-Recipe Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <div className="toggle-wrapper">
              <div
                className={`toggle-switch${isSubRecipe ? ' active' : ''}`}
                onClick={() => setIsSubRecipe(!isSubRecipe)}
              >
                <div className="toggle-knob" />
              </div>
              <span className="toggle-label">This is a Sub-Recipe (batch prep)</span>
            </div>

            {isSubRecipe && (
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Yields:</span>
                <input
                  type="number"
                  placeholder="Qty"
                  min="0"
                  step="any"
                  value={yieldQty}
                  onChange={(e) => setYieldQty(e.target.value)}
                  style={{
                    width: '80px',
                    padding: '0.4rem 0.6rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border-glass-strong)',
                    background: 'rgba(0,0,0,0.3)',
                    color: 'var(--text-primary)',
                    fontFamily: 'inherit',
                    fontSize: '0.8rem',
                    outline: 'none',
                  }}
                />
                <select
                  value={yieldUnit}
                  onChange={(e) => setYieldUnit(e.target.value)}
                  style={{
                    padding: '0.4rem 0.6rem',
                    borderRadius: '6px',
                    border: '1px solid var(--border-glass-strong)',
                    background: 'rgba(0,0,0,0.3)',
                    color: 'var(--text-primary)',
                    fontFamily: 'inherit',
                    fontSize: '0.8rem',
                    outline: 'none',
                  }}
                >
                  <option value="kg">kg</option>
                  <option value="grams">grams</option>
                  <option value="liters">liters</option>
                  <option value="ml">ml</option>
                </select>
              </div>
            )}
          </div>

          {/* Ingredients Builder */}
          <div className="ingredients-builder">
            <label>Recipe Ingredients</label>
            <div className="ingredients-list" id="ingredientsList">
              {ingredients.map((ing, idx) => {
                const filteredOptions = allAvailableIngredients.filter((n) =>
                  n.toLowerCase().includes(ing.name.toLowerCase())
                );
                const showDropdown =
                  activeDropdownIdx === idx && filteredOptions.length > 0;

                return (
                  <div className="ingredient-row" key={idx}>
                    <div style={{ position: 'relative', width: '100%' }}>
                      <input
                        type="text"
                        placeholder="Ingredient name"
                        value={ing.name}
                        onChange={(e) =>
                          updateIngredient(idx, 'name', e.target.value)
                        }
                        onFocus={() => setActiveDropdownIdx(idx)}
                        onBlur={() => setTimeout(() => setActiveDropdownIdx(null), 150)}
                        required
                        style={{ width: '100%' }}
                      />
                      {showDropdown && (
                        <ul className="custom-dropdown">
                          {filteredOptions.slice(0, 8).map((name) => (
                            <li
                              key={name}
                              onMouseDown={() => {
                                updateIngredient(idx, 'name', name.replace(' (Sub-Recipe)', ''));
                                setActiveDropdownIdx(null);
                              }}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                              }}
                            >
                              {name.includes('(Sub-Recipe)') && (
                                <span className="sub-recipe-badge" style={{ padding: '0.1rem 0.35rem', fontSize: '0.6rem' }}>🧪 Sub</span>
                              )}
                              {name.replace(' (Sub-Recipe)', '')}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  <input
                    type="number"
                    placeholder="Qty"
                    min="0"
                    step="any"
                    value={ing.qty}
                    onChange={(e) =>
                      updateIngredient(idx, 'qty', e.target.value)
                    }
                    required
                  />
                  <select
                    value={ing.unit}
                    onChange={(e) =>
                      updateIngredient(idx, 'unit', e.target.value)
                    }
                    required
                  >
                    <option value="" disabled>
                      Unit
                    </option>
                    <option value="kg">kg</option>
                    <option value="grams">grams</option>
                    <option value="liters">liters</option>
                    <option value="ml">ml</option>
                  </select>
                  <button
                    type="button"
                    className="btn btn-ghost danger"
                    title="Remove ingredient"
                    onClick={() => removeIngredientRow(idx)}
                    disabled={ingredients.length === 1}
                    style={{
                      opacity: ingredients.length === 1 ? 0.3 : 1,
                    }}
                  >
                    <lord-icon
                      src="https://cdn.lordicon.com/nqtddedc.json"
                      trigger="hover"
                      colors="primary:#ef4444"
                      style={{ width: '16px', height: '16px' }}
                    ></lord-icon>
                  </button>
                </div>
              );
            })}
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              id="btnAddIngredient"
              onClick={addIngredientRow}
            >
              <lord-icon
                src="https://cdn.lordicon.com/xzksbhzh.json"
                trigger="hover"
                colors="primary:#ff2e4d,secondary:#f1f5f9"
                style={{ width: '16px', height: '16px' }}
              ></lord-icon>
              Add Ingredient
            </button>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.25rem' }}>
            <button
              type="submit"
              className="btn btn-primary"
              id="btnAddRecipe"
            >
              <lord-icon
                src={editingId ? "https://cdn.lordicon.com/wloilxuq.json" : "https://cdn.lordicon.com/egiwmiit.json"}
                trigger="hover"
                colors={editingId ? "primary:#f1f5f9,secondary:#f1f5f9" : "primary:#f1f5f9"}
                style={{ width: '18px', height: '18px' }}
              ></lord-icon>
              {editingId ? 'Update Dish' : 'Save Dish'}
            </button>
            {editingId && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={cancelEdit}
              >
                Cancel
              </button>
            )}
          </div>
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
          id="recipeSearch"
          placeholder="Search dishes…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Sub-Recipes Section */}
      {subRecipes.length > 0 && (
        <div className="glass-card table-card" style={{ marginBottom: '1.5rem' }}>
          <div className="table-header">
            <h2 className="card-title">
              🧪 Sub-Recipes (Batch Preps)
            </h2>
            <span className="badge" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#a78bfa', borderColor: 'rgba(139, 92, 246, 0.2)' }}>
              {subRecipes.length} sub-recipe{subRecipes.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="recipes-grid">
            {subRecipes.map((recipe) => {
              const count = prepareCounts[recipe.id] || 1;
              return (
                <div className="recipe-card" key={recipe.id} style={{ borderLeft: '3px solid #a78bfa' }}>
                  <div className="recipe-card-header">
                    <div className="recipe-card-title">
                      <span className="dish-icon" style={{ background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(139, 92, 246, 0.1))' }}>🧪</span>
                      {recipe.name}
                      <span className="sub-recipe-badge">Sub-Recipe</span>
                      {recipe.yieldQty && (
                        <span className="yield-badge">→ {recipe.yieldQty} {recipe.yieldUnit}</span>
                      )}
                    </div>
                  </div>
                  <div className="recipe-ingredients">
                    {recipe.ingredients.map((ing, idx) => (
                      <span className="ingredient-tag" key={idx}>
                        {ing.name}:{' '}
                        <span className="tag-qty">
                          {ing.qty} {ing.unit}
                        </span>
                      </span>
                    ))}
                  </div>
                  <div className="recipe-card-actions">
                    <div className="prepare-count">
                      <label>Batch:</label>
                      <input
                        type="number"
                        min="1"
                        value={count}
                        onChange={(e) =>
                          setPrepareCounts((prev) => ({
                            ...prev,
                            [recipe.id]:
                              parseInt(e.target.value, 10) || 1,
                          }))
                        }
                      />
                    </div>
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => onPrepare(recipe.id, count)}
                    >
                      🧪 Make Batch
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleEditClick(recipe)}
                    >
                      <lord-icon
                        src="https://cdn.lordicon.com/wloilxuq.json"
                        trigger="hover"
                        colors="primary:#f1f5f9,secondary:#f1f5f9"
                        style={{ width: '16px', height: '16px' }}
                      ></lord-icon>
                      Edit
                    </button>
                    <button
                      className="btn btn-ghost danger btn-sm"
                      onClick={() => onDelete(recipe.id)}
                    >
                      <lord-icon
                        src="https://cdn.lordicon.com/gsqxdxog.json"
                        trigger="hover"
                        colors="primary:#ef4444,secondary:#ef4444"
                        style={{ width: '16px', height: '16px' }}
                      ></lord-icon>
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Regular Dishes */}
      <div className="glass-card table-card">
        <div className="table-header">
          <h2 className="card-title">
            <lord-icon
              src="https://cdn.lordicon.com/wxnxiano.json"
              trigger="hover"
              colors="primary:#ff2e4d,secondary:#f1f5f9"
              style={{ width: '22px', height: '22px' }}
            ></lord-icon>
            Saved Dishes
          </h2>
          <span className="badge" id="recipeCount">
            {normalRecipes.length} dish
            {normalRecipes.length !== 1 ? 'es' : ''}
          </span>
        </div>

        {normalRecipes.length > 0 ? (
          <div className="recipes-grid" id="recipesContainer">
            {normalRecipes.map((recipe) => {
              const count = prepareCounts[recipe.id] || 1;
              return (
                <div className="recipe-card" key={recipe.id}>
                  <div className="recipe-card-header">
                    <div className="recipe-card-title">
                      <span className="dish-icon">🍽️</span>
                      {recipe.name}
                    </div>
                  </div>
                  <div className="recipe-ingredients">
                    {recipe.ingredients.map((ing, idx) => (
                      <span className="ingredient-tag" key={idx}>
                        {ing.name}:{' '}
                        <span className="tag-qty">
                          {ing.qty} {ing.unit}
                        </span>
                      </span>
                    ))}
                  </div>
                  <div className="recipe-card-actions">
                    <div className="prepare-count">
                      <label>Qty:</label>
                      <input
                        type="number"
                        min="1"
                        value={count}
                        onChange={(e) =>
                          setPrepareCounts((prev) => ({
                            ...prev,
                            [recipe.id]:
                              parseInt(e.target.value, 10) || 1,
                          }))
                        }
                      />
                    </div>
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => onPrepare(recipe.id, count)}
                    >
                      <lord-icon
                        src="https://cdn.lordicon.com/egiwmiit.json"
                        trigger="hover"
                        colors="primary:#f1f5f9"
                        style={{ width: '16px', height: '16px' }}
                      ></lord-icon>
                      Prepare
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => handleEditClick(recipe)}
                    >
                      <lord-icon
                        src="https://cdn.lordicon.com/wloilxuq.json"
                        trigger="hover"
                        colors="primary:#f1f5f9,secondary:#f1f5f9"
                        style={{ width: '16px', height: '16px' }}
                      ></lord-icon>
                      Edit
                    </button>
                    <button
                      className="btn btn-ghost danger btn-sm"
                      onClick={() => onDelete(recipe.id)}
                    >
                      <lord-icon
                        src="https://cdn.lordicon.com/gsqxdxog.json"
                        trigger="hover"
                        colors="primary:#ef4444,secondary:#ef4444"
                        style={{ width: '16px', height: '16px' }}
                      ></lord-icon>
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state" id="recipeEmpty">
            <lord-icon
              src="https://cdn.lordicon.com/wxnxiano.json"
              trigger="hover"
              colors="primary:#ff2e4d,secondary:#f1f5f9"
              style={{ width: '48px', height: '48px', opacity: 0.5 }}
            ></lord-icon>
            <p>No dishes added yet</p>
            <span>Create your first recipe above</span>
          </div>
        )}
      </div>
    </section>
  );
}
