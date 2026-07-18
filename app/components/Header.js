import CookingIcon from './CookingIcon';

export default function Header({ stockCount, recipeCount }) {
  return (
    <header className="app-header">
      <div className="logo-section">
        <div className="logo-icon">
          <CookingIcon size={32} color="#ffffff" />
        </div>
        <div>
          <h1 className="app-title">Inventory Manager</h1>
          <p className="app-subtitle">Kitchen Inventory Manager</p>
        </div>
      </div>
      <div className="header-stats">
        <div className="stat-chip">
          <lord-icon
            src="https://cdn.lordicon.com/nocvdjmh.json"
            trigger="hover"
            colors="primary:#ff2e4d,secondary:#f1f5f9"
            style={{ width: '20px', height: '20px' }}
          ></lord-icon>
          <span className="stat-value">{stockCount}</span> Stock Items
        </div>
        <div className="stat-chip">
          <lord-icon
            src="https://cdn.lordicon.com/wxnxiano.json"
            trigger="hover"
            colors="primary:#ff2e4d,secondary:#f1f5f9"
            style={{ width: '20px', height: '20px' }}
          ></lord-icon>
          <span className="stat-value">{recipeCount}</span> Dishes
        </div>
      </div>
    </header>
  );
}
