import { useState, useEffect } from 'react';
import { fetchQdrantStatus } from '../services/api';
import { mockPipelineStatus } from '../mock/mockData';

function QdrantStatus() {
  const [qdrant, setQdrant] = useState(mockPipelineStatus.qdrant);
  const [useMockData, setUseMockData] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(2) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const fetchData = async () => {
    if (useMockData) {
      setQdrant(mockPipelineStatus.qdrant);
      setError(null);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const data = await fetchQdrantStatus();
      setQdrant(data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch Qdrant status');
      // Keep previous data or fallback to mock
      if (!qdrant || qdrant === mockPipelineStatus.qdrant) {
        setQdrant(mockPipelineStatus.qdrant);
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, [useMockData]);

  const toggleDataSource = () => {
    setUseMockData(!useMockData);
  };

  return (
    <div className="qdrant-status">
      <div className="status-header">
        {/* Service icon from homarr-labs dashboard-icons CDN - HL */}
        <div className="status-title">
          <img
            src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/qdrant.svg"
            alt="Qdrant"
            className="service-icon"
          />
          <h2>Qdrant Vector Database</h2>
          {/* Pulsing status dot to show service online/offline state - HL */}
          <span className={`status-dot ${!error && !useMockData ? 'online' : 'offline'}`}></span>
        </div>
        <div className="data-source-toggle">
          <button
            onClick={toggleDataSource}
            className={`toggle-btn ${useMockData ? 'mock' : 'live'}`}
          >
            {useMockData ? 'Mock Data' : 'Live Data'}
          </button>
          {error && !useMockData && (
            <span className="error-indicator" title={error}>!</span>
          )}
          {isLoading && <span className="loading-indicator">...</span>}
        </div>
      </div>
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
