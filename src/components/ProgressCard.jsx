function ProgressCard({ documents }) {
  const percentComplete = ((documents.processed / documents.total) * 100).toFixed(2);
  
  return (
    <div className="progress-card">
      <h2>Document Processing</h2>
      
      <div className="progress-bar-container">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${percentComplete}%` }}
        />
      </div>
      
      <p className="progress-percent">{percentComplete}% Complete</p>
      
      <div className="stats-grid">
        <div className="stat">
          <span className="stat-value">{documents.processed.toLocaleString()}</span>
          <span className="stat-label">Processed</span>
        </div>
        <div className="stat">
          <span className="stat-value">{documents.queued.toLocaleString()}</span>
          <span className="stat-label">Queued</span>
        </div>
        <div className="stat">
          <span className="stat-value">{documents.failed.toLocaleString()}</span>
          <span className="stat-label">Failed</span>
        </div>
        <div className="stat">
          <span className="stat-value">{documents.processingRate}</span>
          <span className="stat-label">Docs/min</span>
        </div>
      </div>
    </div>
  );
}

export default ProgressCard;