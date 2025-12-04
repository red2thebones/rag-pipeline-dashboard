function OllamaStatus({ ollama }) {
  return (
    <div className="ollama-status">
      <h2>Ollama Inference</h2>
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
