import { useState, useEffect } from 'react';
import { fetchOllamaStatus } from '../services/api';
import { mockPipelineStatus } from '../mock/mockData';

function OllamaStatus() {
  const [ollama, setOllama] = useState(mockPipelineStatus.ollama);
  const [useMockData, setUseMockData] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    if (useMockData) {
      setOllama(mockPipelineStatus.ollama);
      setError(null);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const data = await fetchOllamaStatus();
      setOllama(data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch Ollama status');
      // Keep previous data or fallback to mock
      if (!ollama || ollama === mockPipelineStatus.ollama) {
        setOllama(mockPipelineStatus.ollama);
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
    <div className="ollama-status">
      <div className="status-header">
        {/* Service icon from homarr-labs dashboard-icons CDN, with invert filter for dark theme - HL */}
        <div className="status-title">
          <img
            src="https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/ollama.svg"
            alt="Ollama"
            className="service-icon ollama-icon"
          />
          <h2>Ollama Inference</h2>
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
      <div className="ollama-grid">
        <div className="ollama-stat">
          <span className="ollama-stat-value">{ollama.activeModel}</span>
          <span className="ollama-stat-label">Active Model</span>
        </div>
        <div className="ollama-stat">
          <span className="ollama-stat-value">{ollama.queueDepth}</span>
          <span className="ollama-stat-label">Queue Depth</span>
        </div>
        <div className="ollama-stat">
          <span className="ollama-stat-value">{ollama.avgInferenceMs} ms</span>
          <span className="ollama-stat-label">Avg Inference</span>
        </div>
        <div className="ollama-stat">
          <span className="ollama-stat-value">{ollama.requestsPerMinute}</span>
          <span className="ollama-stat-label">Requests/min</span>
        </div>
      </div>
    </div>
  );
}

export default OllamaStatus;
