import { useState, useEffect } from 'react';
import { fetchSearchStats } from '../services/api';

// Mock data for fallback - HL
const mockSearchStats = {
  searchTime: '15:26:51',
  resultsCount: 15,
  emailsCount: 0,
  pdfsCount: 0,
  searchDuration: 4.72,
  rerankingUsed: true,
  llmAnswerUsed: true,
  diversityRatio: 0.6,
};

function SearchStats() {
  // State for search stats data - HL
  const [stats, setStats] = useState(mockSearchStats);
  const [useMockData, setUseMockData] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch search stats data - HL
  const fetchData = async () => {
    if (useMockData) {
      setStats(mockSearchStats);
      setError(null);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const data = await fetchSearchStats();
      setStats(data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to fetch search stats');
      // Keep previous data or fallback to mock - HL
      if (!stats || stats === mockSearchStats) {
        setStats(mockSearchStats);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch on mount and every 10 seconds - HL
  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [useMockData]);

  // Toggle between live and mock data - HL
  const toggleDataSource = () => {
    setUseMockData(!useMockData);
  };

  return (
    <div className="search-stats">
      {/* Header with title and toggle - HL */}
      <div className="search-stats-header">
        <h3>Search Stats</h3>
        <div className="data-source-toggle">
          <button
            onClick={toggleDataSource}
            className={`toggle-btn ${useMockData ? 'mock' : 'live'}`}
          >
            {useMockData ? 'Mock' : 'Live'}
          </button>
          {error && !useMockData && (
            <span className="error-indicator" title={error}>!</span>
          )}
          {isLoading && <span className="loading-indicator">...</span>}
        </div>
      </div>

      {/* Stats list matching API output format - HL */}
      <div className="search-stats-list">
        <div className="search-stat-row">
          <span className="stat-key">search_time</span>
          <span className="stat-value">"{stats.searchTime}"</span>
        </div>
        <div className="search-stat-row">
          <span className="stat-key">results_count</span>
          <span className="stat-value">{stats.resultsCount}</span>
        </div>
        <div className="search-stat-row">
          <span className="stat-key">emails_count</span>
          <span className="stat-value">{stats.emailsCount}</span>
        </div>
        <div className="search-stat-row">
          <span className="stat-key">pdfs_count</span>
          <span className="stat-value">{stats.pdfsCount}</span>
        </div>
        <div className="search-stat-row">
          <span className="stat-key">search_duration</span>
          <span className="stat-value">{stats.searchDuration}s</span>
        </div>
        <div className="search-stat-row">
          <span className="stat-key">reranking_used</span>
          <span className={`stat-value ${stats.rerankingUsed ? 'true' : 'false'}`}>
            {stats.rerankingUsed ? 'true' : 'false'}
          </span>
        </div>
        <div className="search-stat-row">
          <span className="stat-key">llm_answer_used</span>
          <span className={`stat-value ${stats.llmAnswerUsed ? 'true' : 'false'}`}>
            {stats.llmAnswerUsed ? 'true' : 'false'}
          </span>
        </div>
        <div className="search-stat-row">
          <span className="stat-key">diversity_ratio</span>
          <span className="stat-value">{stats.diversityRatio}</span>
        </div>
      </div>
    </div>
  );
}

export default SearchStats;
