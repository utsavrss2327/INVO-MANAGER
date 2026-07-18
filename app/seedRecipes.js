// ============================================================
// Kraftd — Seed Recipes
// All quantities converted to supported units: grams, kg, ml, liters
// Conversions used:
//   1 teaspoon ≈ 5 ml (liquid) or 3 grams (powder/paste)
//   1 tablespoon ≈ 15 ml (liquid) or 9 grams (powder)
//   1 large egg ≈ 50 grams
//   1 garlic clove ≈ 5 grams
// ============================================================

let idCounter = 1000;
function nextId() {
  return idCounter++;
}

const seedRecipes = [
  // ─── STARTERS ───────────────────────────────────────────
  {
    id: nextId(),
    name: 'Crispy Fish Fingers (5 pcs)',
    ingredients: [
      { name: 'Bhetki / White Fish Fillet', qty: 125, unit: 'grams' },
      { name: 'Lemon Juice', qty: 5, unit: 'ml' },
      { name: 'Ginger-Garlic Paste', qty: 3, unit: 'grams' },
      { name: 'All-Purpose Flour', qty: 30, unit: 'grams' },
      { name: 'Egg Liquid', qty: 25, unit: 'grams' },
      { name: 'Panko Breadcrumbs', qty: 50, unit: 'grams' },
      { name: 'Salt', qty: 1, unit: 'grams' },
      { name: 'Black Pepper', qty: 1, unit: 'grams' },
      { name: 'Vegetable Oil', qty: 500, unit: 'ml' },
    ],
  },
  {
    id: nextId(),
    name: 'Chicken Popcorn',
    ingredients: [
      { name: 'Boneless Chicken Breast', qty: 150, unit: 'grams' },
      { name: 'Buttermilk', qty: 60, unit: 'ml' },
      { name: 'All-Purpose Flour', qty: 60, unit: 'grams' },
      { name: 'Cornstarch', qty: 15, unit: 'grams' },
      { name: 'Garlic Powder', qty: 1.5, unit: 'grams' },
      { name: 'Paprika', qty: 1.5, unit: 'grams' },
      { name: 'Salt', qty: 1.5, unit: 'grams' },
      { name: 'White Pepper', qty: 1.5, unit: 'grams' },
      { name: 'Vegetable Oil', qty: 500, unit: 'ml' },
    ],
  },
  {
    id: nextId(),
    name: 'Crumb Fried Bhetki',
    ingredients: [
      { name: 'Bhetki Fish Fillet', qty: 150, unit: 'grams' },
      { name: 'Mustard Paste (Kasundi)', qty: 3, unit: 'grams' },
      { name: 'Lemon Juice', qty: 5, unit: 'ml' },
      { name: 'All-Purpose Flour', qty: 20, unit: 'grams' },
      { name: 'Beaten Egg', qty: 50, unit: 'grams' },
      { name: 'Fine Breadcrumbs', qty: 60, unit: 'grams' },
      { name: 'Salt', qty: 2, unit: 'grams' },
      { name: 'Black Pepper', qty: 1, unit: 'grams' },
      { name: 'Vegetable Oil', qty: 500, unit: 'ml' },
    ],
  },

  // ─── DESSERT ────────────────────────────────────────────
  {
    id: nextId(),
    name: 'Choco Lava Cake',
    ingredients: [
      { name: 'Dark Chocolate (55% Cocoa)', qty: 50, unit: 'grams' },
      { name: 'Unsalted Butter', qty: 40, unit: 'grams' },
      { name: 'Whole Egg', qty: 50, unit: 'grams' },
      { name: 'Powdered Sugar', qty: 30, unit: 'grams' },
      { name: 'All-Purpose Flour', qty: 20, unit: 'grams' },
      { name: 'Cocoa Powder', qty: 5, unit: 'grams' },
    ],
  },

  // ─── PIZZAS ─────────────────────────────────────────────
  {
    id: nextId(),
    name: 'Margherita Pizza (Regular)',
    ingredients: [
      { name: 'Fermented Pizza Dough', qty: 150, unit: 'grams' },
      { name: 'Classic Tomato Sauce', qty: 60, unit: 'grams' },
      { name: 'Low-Moisture Mozzarella Cheese', qty: 90, unit: 'grams' },
      { name: 'Fresh Basil Leaves', qty: 2, unit: 'grams' },
      { name: 'Extra Virgin Olive Oil', qty: 5, unit: 'ml' },
    ],
  },
  {
    id: nextId(),
    name: 'Veg Farmhouse Pizza',
    ingredients: [
      { name: 'Fermented Pizza Dough', qty: 150, unit: 'grams' },
      { name: 'Classic Tomato Sauce', qty: 60, unit: 'grams' },
      { name: 'Mozzarella Cheese', qty: 80, unit: 'grams' },
      { name: 'Mixed Vegetables (Bell Peppers, Onions, Mushrooms, Sweet Corn)', qty: 50, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'BBQ Chicken Pizza',
    ingredients: [
      { name: 'Fermented Pizza Dough', qty: 150, unit: 'grams' },
      { name: 'BBQ Infused Tomato Sauce', qty: 60, unit: 'grams' },
      { name: 'Mozzarella Cheese', qty: 80, unit: 'grams' },
      { name: 'Smoked BBQ Chicken Cubes', qty: 50, unit: 'grams' },
      { name: 'Sliced Red Onions', qty: 15, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'Peri Peri Chicken Pizza',
    ingredients: [
      { name: 'Fermented Pizza Dough', qty: 150, unit: 'grams' },
      { name: 'Spicy Peri Peri Tomato Sauce', qty: 60, unit: 'grams' },
      { name: 'Mozzarella Cheese', qty: 80, unit: 'grams' },
      { name: 'Peri Peri Marinated Chicken Strips', qty: 50, unit: 'grams' },
      { name: 'Sliced Jalapenos', qty: 15, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'Chicken Overloaded Pizza',
    ingredients: [
      { name: 'Fermented Pizza Dough', qty: 150, unit: 'grams' },
      { name: 'Classic Tomato Sauce', qty: 60, unit: 'grams' },
      { name: 'Mozzarella Cheese', qty: 90, unit: 'grams' },
      { name: 'Mixed Chicken Toppings (Shredded, Sausages, Pepperoni)', qty: 90, unit: 'grams' },
    ],
  },

  // ─── PASTAS ─────────────────────────────────────────────
  {
    id: nextId(),
    name: 'Alfredo Pasta (Veg)',
    ingredients: [
      { name: 'Penne / Fettuccine Pasta (Dry)', qty: 80, unit: 'grams' },
      { name: 'Heavy Cream', qty: 100, unit: 'ml' },
      { name: 'Unsalted Butter', qty: 20, unit: 'grams' },
      { name: 'Grated Parmesan Cheese', qty: 25, unit: 'grams' },
      { name: 'Garlic (Minced)', qty: 5, unit: 'grams' },
      { name: 'Sautéed Broccoli & Mushrooms', qty: 40, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'Alfredo Pasta (Chicken)',
    ingredients: [
      { name: 'Penne / Fettuccine Pasta (Dry)', qty: 80, unit: 'grams' },
      { name: 'Heavy Cream', qty: 100, unit: 'ml' },
      { name: 'Unsalted Butter', qty: 20, unit: 'grams' },
      { name: 'Grated Parmesan Cheese', qty: 25, unit: 'grams' },
      { name: 'Garlic (Minced)', qty: 5, unit: 'grams' },
      { name: 'Grilled Chicken Breast Strips', qty: 60, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'Arrabbiata Pasta (Veg)',
    ingredients: [
      { name: 'Penne Pasta (Dry)', qty: 80, unit: 'grams' },
      { name: 'Canned Plum Tomato Puree', qty: 150, unit: 'grams' },
      { name: 'Garlic (Minced)', qty: 10, unit: 'grams' },
      { name: 'Dried Red Chili Flakes', qty: 3, unit: 'grams' },
      { name: 'Extra Virgin Olive Oil', qty: 15, unit: 'ml' },
      { name: 'Fresh Parsley (Chopped)', qty: 4, unit: 'grams' },
      { name: 'Black Olives & Sliced Zucchini', qty: 40, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'Arrabbiata Pasta (Chicken)',
    ingredients: [
      { name: 'Penne Pasta (Dry)', qty: 80, unit: 'grams' },
      { name: 'Canned Plum Tomato Puree', qty: 150, unit: 'grams' },
      { name: 'Garlic (Minced)', qty: 10, unit: 'grams' },
      { name: 'Dried Red Chili Flakes', qty: 3, unit: 'grams' },
      { name: 'Extra Virgin Olive Oil', qty: 15, unit: 'ml' },
      { name: 'Fresh Parsley (Chopped)', qty: 4, unit: 'grams' },
      { name: 'Sautéed Chicken Cubes', qty: 60, unit: 'grams' },
    ],
  },

  // ─── ICED & SPECIALTY COFFEES ───────────────────────────
  {
    id: nextId(),
    name: 'Iced Vanilla / Caramel / Rose Latte',
    ingredients: [
      { name: 'Espresso Shot', qty: 60, unit: 'ml' },
      { name: 'Chilled Whole Milk', qty: 150, unit: 'ml' },
      { name: 'Flavored Syrup (Vanilla / Caramel / Rose)', qty: 20, unit: 'ml' },
      { name: 'Ice Cubes', qty: 120, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'Iced Chocolate Mocha',
    ingredients: [
      { name: 'Espresso Shot', qty: 60, unit: 'ml' },
      { name: 'Chilled Whole Milk', qty: 130, unit: 'ml' },
      { name: 'Dark Chocolate Sauce', qty: 25, unit: 'ml' },
      { name: 'Ice Cubes', qty: 120, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'Espresso',
    ingredients: [
      { name: 'Fine Ground Espresso Beans', qty: 18, unit: 'grams' },
      { name: 'Hot Water', qty: 30, unit: 'ml' },
    ],
  },
  {
    id: nextId(),
    name: 'Americano',
    ingredients: [
      { name: 'Fine Ground Espresso Beans', qty: 18, unit: 'grams' },
      { name: 'Hot Water', qty: 180, unit: 'ml' },
    ],
  },
  {
    id: nextId(),
    name: 'Cappuccino',
    ingredients: [
      { name: 'Espresso Shot', qty: 60, unit: 'ml' },
      { name: 'Steamed Milk', qty: 60, unit: 'ml' },
      { name: 'Thick Milk Foam', qty: 60, unit: 'ml' },
    ],
  },
  {
    id: nextId(),
    name: 'Latte',
    ingredients: [
      { name: 'Espresso Shot', qty: 60, unit: 'ml' },
      { name: 'Steamed Milk', qty: 180, unit: 'ml' },
      { name: 'Thin Milk Foam', qty: 10, unit: 'ml' },
    ],
  },

  // ─── MOCKTAILS ──────────────────────────────────────────
  {
    id: nextId(),
    name: 'Virgin Classic / Green Apple Mojito',
    ingredients: [
      { name: 'Fresh Lime Wedges', qty: 20, unit: 'grams' },
      { name: 'Mint Leaves', qty: 5, unit: 'grams' },
      { name: 'Simple Sugar Syrup / Green Apple Syrup', qty: 25, unit: 'ml' },
      { name: 'White Carbonated Soda / Sprite', qty: 180, unit: 'ml' },
      { name: 'Crushed Ice', qty: 150, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'Blue Lagoon',
    ingredients: [
      { name: 'Blue Curaçao Syrup', qty: 25, unit: 'ml' },
      { name: 'Lemon Juice', qty: 15, unit: 'ml' },
      { name: 'Sprite / Clear Soda', qty: 180, unit: 'ml' },
      { name: 'Ice Cubes', qty: 120, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'Kraftd Pineapple Slush',
    ingredients: [
      { name: 'Pineapple Juice', qty: 120, unit: 'ml' },
      { name: 'Coconut Cream / Simple Syrup', qty: 15, unit: 'ml' },
      { name: 'Lime Juice', qty: 10, unit: 'ml' },
      { name: 'Crushed Ice', qty: 200, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'Peach Iced Tea',
    ingredients: [
      { name: 'Brewed Black Tea (Cooled)', qty: 150, unit: 'ml' },
      { name: 'Peach Syrup', qty: 25, unit: 'ml' },
      { name: 'Lemon Juice', qty: 10, unit: 'ml' },
      { name: 'Ice Cubes', qty: 120, unit: 'grams' },
    ],
  },
  {
    id: nextId(),
    name: 'Strawberry Lemonade',
    ingredients: [
      { name: 'Strawberry Puree / Syrup', qty: 30, unit: 'ml' },
      { name: 'Fresh Lemon Juice', qty: 20, unit: 'ml' },
      { name: 'Still Water / Club Soda', qty: 150, unit: 'ml' },
      { name: 'Ice Cubes', qty: 120, unit: 'grams' },
    ],
  },

  // ─── MOMO RITUALS ───────────────────────────────────────
  {
    id: nextId(),
    name: 'Fried Momos — Veg (5 pcs)',
    ingredients: [
      { name: 'Momo Wrapper Dough', qty: 60, unit: 'grams' },
      { name: 'Veg Filling (Cabbage, Carrots, Onion)', qty: 75, unit: 'grams' },
      { name: 'Vegetable Oil', qty: 250, unit: 'ml' },
    ],
  },
  {
    id: nextId(),
    name: 'Fried Momos — Chicken (5 pcs)',
    ingredients: [
      { name: 'Momo Wrapper Dough', qty: 60, unit: 'grams' },
      { name: 'Chicken Filling (Minced Chicken, Onions, Ginger, Soy Sauce)', qty: 75, unit: 'grams' },
      { name: 'Vegetable Oil', qty: 250, unit: 'ml' },
    ],
  },
  {
    id: nextId(),
    name: 'BBQ Fried Momos (5 pcs)',
    ingredients: [
      { name: 'Momo Wrapper Dough', qty: 60, unit: 'grams' },
      { name: 'Filling (Veg or Chicken)', qty: 75, unit: 'grams' },
      { name: 'Smokey BBQ Sauce', qty: 30, unit: 'ml' },
      { name: 'Vegetable Oil', qty: 250, unit: 'ml' },
    ],
  },
  {
    id: nextId(),
    name: 'Cheese Garlic Fried Momos (5 pcs)',
    ingredients: [
      { name: 'Momo Wrapper Dough', qty: 60, unit: 'grams' },
      { name: 'Filling (Veg or Chicken)', qty: 75, unit: 'grams' },
      { name: 'Cheese Garlic Topping', qty: 20, unit: 'grams' },
      { name: 'Vegetable Oil', qty: 250, unit: 'ml' },
    ],
  },
];

export function generateSeedStock(multiplier = 20) {
  const stockMap = new Map();

  seedRecipes.forEach((recipe) => {
    recipe.ingredients.forEach((ing) => {
      const key = ing.name.toLowerCase().trim();
      if (!stockMap.has(key)) {
        stockMap.set(key, {
          name: ing.name.trim(),
          qtyInBase: 0,
          unitType: ing.unit === 'grams' || ing.unit === 'kg' ? 'mass' : 'volume',
        });
      }
      const existing = stockMap.get(key);
      let qtyInBase = parseFloat(ing.qty); // base is grams or ml
      if (ing.unit === 'kg' || ing.unit === 'liters') {
        qtyInBase *= 1000;
      }
      existing.qtyInBase += qtyInBase * multiplier;
    });
  });

  let idCounter = 5000;
  const stock = [];
  stockMap.forEach((val) => {
    let finalQty = val.qtyInBase;
    let finalUnit = val.unitType === 'mass' ? 'grams' : 'ml';

    // Convert to kg/liters if >= 1000 for cleaner display
    if (val.qtyInBase >= 1000) {
      finalQty = val.qtyInBase / 1000;
      finalUnit = val.unitType === 'mass' ? 'kg' : 'liters';
    }

    stock.push({
      id: idCounter++,
      name: val.name,
      qty: parseFloat(finalQty.toFixed(2)),
      unit: finalUnit,
    });
  });

  return stock;
}

export default seedRecipes;
