import './App.css';
import { mockPipelineStatus } from './mock/mockData';
import ProgressCard from './components/ProgressCard';
import GpuMonitor from './components/GpuMonitor';
import QdrantStatus from './components/QdrantStatus';
import OllamaStatus from './components/OllamaStatus';

function App() {
  return (
    <div className="dashboard">
      <h1>RAG Pipeline Status</h1>
      <ProgressCard documents={mockPipelineStatus.documents} />
      <GpuMonitor gpus={mockPipelineStatus.gpus} />
      <QdrantStatus qdrant={mockPipelineStatus.qdrant} />
      <OllamaStatus ollama={mockPipelineStatus.ollama} />
    </div>
  );
}

export default App;