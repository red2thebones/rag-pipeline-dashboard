function Sidebar() {
  return (
    <aside className="sidebar">
      {/* Sidebar header - HL */}
      <h3 className="sidebar-title">Quick Guide</h3>

      {/* Tip items container - HL */}
      <div className="sidebar-tips">
        {/* Data source toggle tip - HL */}
        <div className="sidebar-tip">
          <span className="tip-icon">🔄</span>
          <p>Click the <strong>Live/Mock</strong> button on each tile to switch between live and mock data views.</p>
        </div>

        {/* Status indicator tip - HL */}
        <div className="sidebar-tip">
          <span className="tip-icon">🟢</span>
          <p>The <strong>pulsing dot</strong> next to each service name indicates its current status and activity.</p>
        </div>

        {/* Auto-refresh tip - HL */}
        <div className="sidebar-tip">
          <span className="tip-icon">⏱️</span>
          <p>Data automatically refreshes every <strong>30 seconds</strong> when in live mode.</p>
        </div>

        {/* Error indicator tip - HL */}
        <div className="sidebar-tip">
          <span className="tip-icon">⚠️</span>
          <p>A red <strong>!</strong> indicator appears if a service connection fails.</p>
        </div>
      </div>

      {/* Sidebar footer with legend - HL */}
      <div className="sidebar-legend">
        <h4>Status Legend</h4>
        <div className="legend-item">
          <span className="legend-dot online"></span>
          <span>Service Online</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot offline"></span>
          <span>Offline / Mock Mode</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
