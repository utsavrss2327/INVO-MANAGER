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
  const dishRef = useRef(null);

  const uniqueStockNames = Array.from(new Set(stock.map((s) => s.name)));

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
    if (editingId) {
      const ok = onEdit(editingId, dishName, ingredients);
      if (ok) {
        setDishName('');
        setIngredients([{ ...EMPTY_INGREDIENT }]);
        setEditingId(null);
      }
    } else {
      const ok = onAdd(dishName, ingredients);
      if (ok) {
        setDishName('');
        setIngredients([{ ...EMPTY_INGREDIENT }]);
        dishRef.current?.focus();
      }
    }
  };

  const handleEditClick = (recipe) => {
    setEditingId(recipe.id);
    setDishName(recipe.name);
    // deep copy so we don't accidentally mutate the stored ones
    setIngredients(recipe.ingredients.map(ing => ({ ...ing })));
    dishRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    dishRef.current?.focus();
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDishName('');
    setIngredients([{ ...EMPTY_INGREDIENT }]);
  };

  // ---- Search ----
  const filteredRecipes = recipes.filter((r) => {
    const term = search.toLowerCase();
    if (r.name.toLowerCase().includes(term)) return true;
    return r.ingredients.some((ing) => ing.name.toLowerCase().includes(term));
  });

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

          {/* Ingredients Builder */}
          <div className="ingredients-builder">
            <label>Recipe Ingredients</label>
            <div className="ingredients-list" id="ingredientsList">
              {ingredients.map((ing, idx) => {
                const filteredStocks = uniqueStockNames.filter((n) =>
                  n.toLowerCase().includes(ing.name.toLowerCase())
                );
                const showDropdown =
                  activeDropdownIdx === idx && filteredStocks.length > 0;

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
                          {filteredStocks.slice(0, 8).map((name) => (
                            <li
                              key={name}
                              onMouseDown={() => {
                                updateIngredient(idx, 'name', name);
                                setActiveDropdownIdx(null);
                              }}
                            >
                              {name}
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

      {/* Recipe Cards */}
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
            {filteredRecipes.length} dish
            {filteredRecipes.length !== 1 ? 'es' : ''}
          </span>
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="recipes-grid" id="recipesContainer">
            {filteredRecipes.map((recipe) => {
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
