function QdrantStatus({ qdrant }) {
  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(2) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="qdrant-status">
      <h2>Qdrant Vector Database</h2>
      <div className="qdrant-grid">
        <div className="qdrant-stat">
          <span className="qdrant-stat-value">{formatNumber(qdrant.vectorCount)}</span>
          <span className="qdrant-stat-label">Vectors</span>
        </div>
        <div className="qdrant-stat">
          <span className="qdrant-stat-value">{qdrant.storageGb} GB</span>
          <span className="qdrant-stat-label">Storage Used</span>
        </div>
        <div className="qdrant-stat">
          <span className="qdrant-stat-value">{qdrant.queryLatencyMs} ms</span>
          <span className="qdrant-stat-label">Query Latency</span>
        </div>
        <div className="qdrant-stat">
          <span className={`qdrant-status-badge ${qdrant.indexStatus}`}>
            {qdrant.indexStatus}
          </span>
          <span className="qdrant-stat-label">Index Status</span>
        </div>
      </div>
    </div>
  );
}

export default QdrantStatus;
