export default function TabNav({ activeTab, onTabChange }) {
  return (
    <nav className="tab-nav">
      <button
        className={`tab-btn${activeTab === 'stock' ? ' active' : ''}`}
        onClick={() => onTabChange('stock')}
        id="tabStock"
      >
        <lord-icon
          src="https://cdn.lordicon.com/nocvdjmh.json"
          trigger="hover"
          colors="primary:#ff2e4d,secondary:#f1f5f9"
          style={{ width: '24px', height: '24px' }}
        ></lord-icon>
        <span>Stock</span>
      </button>
      <button
        className={`tab-btn${activeTab === 'recipes' ? ' active' : ''}`}
        onClick={() => onTabChange('recipes')}
        id="tabRecipes"
      >
        <lord-icon
          src="https://cdn.lordicon.com/wxnxiano.json"
          trigger="hover"
          colors="primary:#ff2e4d,secondary:#f1f5f9"
          style={{ width: '24px', height: '24px' }}
        ></lord-icon>
        <span>Recipes</span>
      </button>
      <button
        className={`tab-btn${activeTab === 'audit' ? ' active' : ''}`}
        onClick={() => onTabChange('audit')}
        id="tabAudit"
      >
        <lord-icon
          src="https://cdn.lordicon.com/jgnvfzqg.json"
          trigger="hover"
          colors="primary:#ff2e4d,secondary:#f1f5f9"
          style={{ width: '24px', height: '24px' }}
        ></lord-icon>
        <span>Audit</span>
      </button>
      <button
        className={`tab-btn${activeTab === 'forecast' ? ' active' : ''}`}
        onClick={() => onTabChange('forecast')}
        id="tabForecast"
      >
        <lord-icon
          src="https://cdn.lordicon.com/gqzfulcr.json"
          trigger="hover"
          colors="primary:#ff2e4d,secondary:#f1f5f9"
          style={{ width: '24px', height: '24px' }}
        ></lord-icon>
        <span>Forecast</span>
      </button>
      <button
        className={`tab-btn${activeTab === 'analytics' ? ' active' : ''}`}
        onClick={() => onTabChange('analytics')}
        id="tabAnalytics"
      >
        <lord-icon
          src="https://cdn.lordicon.com/ofwpzftr.json"
          trigger="hover"
          colors="primary:#ff2e4d,secondary:#f1f5f9"
          style={{ width: '24px', height: '24px' }}
        ></lord-icon>
        <span>Analytics</span>
      </button>
    </nav>
  );
}
