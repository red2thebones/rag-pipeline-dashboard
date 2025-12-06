import { useState, useEffect } from 'react';
import { fetchGpuPc1Status } from '../services/api';
import { mockPipelineStatus } from '../mock/mockData';

function GpuMonitor({ gpus }) {
  // State for PC1 live GPU data - HL
  const [pc1Gpu, setPc1Gpu] = useState(mockPipelineStatus.gpus[0]);
  const [pc1UseMock, setPc1UseMock] = useState(false);
  const [pc1Loading, setPc1Loading] = useState(true);
  const [pc1Error, setPc1Error] = useState(null);

  // State for PC2 - currently mock only - HL
  const [pc2UseMock, setPc2UseMock] = useState(true);

  // Fetch live GPU data for PC1 - HL
  const fetchPc1Data = async () => {
    if (pc1UseMock) {
      setPc1Gpu(mockPipelineStatus.gpus[0]);
      setPc1Error(null);
      setPc1Loading(false);
      return;
    }

    try {
      setPc1Loading(true);
      const data = await fetchGpuPc1Status();
      setPc1Gpu(data);
      setPc1Error(null);
    } catch (err) {
      setPc1Error(err.message || 'Failed to fetch GPU status');
      // Keep previous data or fallback to mock - HL
      if (!pc1Gpu || pc1Gpu === mockPipelineStatus.gpus[0]) {
        setPc1Gpu(mockPipelineStatus.gpus[0]);
      }
    } finally {
      setPc1Loading(false);
    }
  };

  // Fetch PC1 on mount and every 10 seconds - HL
  useEffect(() => {
    fetchPc1Data();

    const interval = setInterval(fetchPc1Data, 10000);
    return () => clearInterval(interval);
  }, [pc1UseMock]);

  // Toggle functions for each GPU - HL
  const togglePc1DataSource = () => {
    setPc1UseMock(!pc1UseMock);
  };

  const togglePc2DataSource = () => {
    setPc2UseMock(!pc2UseMock);
  };

  // GPU data array with their respective states - HL
  const gpuConfigs = [
    {
      gpu: pc1Gpu,
      useMock: pc1UseMock,
      loading: pc1Loading,
      error: pc1Error,
      toggle: togglePc1DataSource,
      hasLiveApi: true,
    },
    {
      gpu: gpus[1],
      useMock: pc2UseMock,
      loading: false,
      error: null,
      toggle: togglePc2DataSource,
      hasLiveApi: false, // PC2 doesn't have live API yet - HL
    },
  ];

  return (
    <div className="gpu-monitor">
      {/* Header with title - HL */}
      <div className="status-header">
        <h2>GPU Status</h2>
      </div>
      <div className="gpu-grid">
        {gpuConfigs.map((config, index) => (
          <div key={config.gpu.id} className="gpu-card">
            {/* GPU card header with name, status dot, and individual toggle - HL */}
            <div className="gpu-card-header">
              <div className="gpu-title-row">
                <h3>{config.gpu.name}</h3>
                <span className={`status-dot ${!config.error && !config.useMock && config.hasLiveApi ? 'online' : 'offline'}`}></span>
              </div>
              {/* Individual toggle for each GPU - HL */}
              <div className="gpu-toggle">
                <button
                  onClick={config.toggle}
                  className={`toggle-btn small ${config.useMock ? 'mock' : 'live'}`}
                  disabled={!config.hasLiveApi && !config.useMock}
                  title={!config.hasLiveApi ? 'Live API not available' : ''}
                >
                  {config.useMock ? 'Mock' : 'Live'}
                </button>
                {config.error && !config.useMock && (
                  <span className="error-indicator" title={config.error}>!</span>
                )}
                {config.loading && <span className="loading-indicator">...</span>}
              </div>
            </div>

            <div className="gpu-stat">
              <div className="gpu-stat-header">
                <span className="gpu-stat-label">Utilization</span>
                <span className="gpu-stat-value">{config.gpu.utilization}%</span>
              </div>
              <div className="gpu-bar-container">
                <div
                  className="gpu-bar-fill utilization"
                  style={{ width: `${config.gpu.utilization}%` }}
                />
              </div>
            </div>

            <div className="gpu-stat">
              <div className="gpu-stat-header">
                <span className="gpu-stat-label">VRAM</span>
                <span className="gpu-stat-value">
                  {config.gpu.memoryUsed.toFixed(1)} / {config.gpu.memoryTotal} GB
                </span>
              </div>
              <div className="gpu-bar-container">
                <div
                  className="gpu-bar-fill vram"
                  style={{ width: `${(config.gpu.memoryUsed / config.gpu.memoryTotal) * 100}%` }}
                />
              </div>
            </div>

            <div className="gpu-temp">
              <span className="gpu-stat-label">Temperature</span>
              <span className={`temp-value ${config.gpu.temperature >= 80 ? 'hot' : config.gpu.temperature >= 70 ? 'warm' : ''}`}>
                {config.gpu.temperature}°C
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GpuMonitor;
