function GpuMonitor({ gpus }) {
  return (
    <div className="gpu-monitor">
      <h2>GPU Status</h2>
      <div className="gpu-grid">
        {gpus.map((gpu) => (
          <div key={gpu.id} className="gpu-card">
            <h3>{gpu.name}</h3>

            <div className="gpu-stat">
              <div className="gpu-stat-header">
                <span className="gpu-stat-label">Utilization</span>
                <span className="gpu-stat-value">{gpu.utilization}%</span>
              </div>
              <div className="gpu-bar-container">
                <div
                  className="gpu-bar-fill utilization"
                  style={{ width: `${gpu.utilization}%` }}
                />
              </div>
            </div>

            <div className="gpu-stat">
              <div className="gpu-stat-header">
                <span className="gpu-stat-label">VRAM</span>
                <span className="gpu-stat-value">
                  {gpu.memoryUsed.toFixed(1)} / {gpu.memoryTotal} GB
                </span>
              </div>
              <div className="gpu-bar-container">
                <div
                  className="gpu-bar-fill vram"
                  style={{ width: `${(gpu.memoryUsed / gpu.memoryTotal) * 100}%` }}
                />
              </div>
            </div>

            <div className="gpu-temp">
              <span className="gpu-stat-label">Temperature</span>
              <span className={`temp-value ${gpu.temperature >= 80 ? 'hot' : gpu.temperature >= 70 ? 'warm' : ''}`}>
                {gpu.temperature}°C
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GpuMonitor;
