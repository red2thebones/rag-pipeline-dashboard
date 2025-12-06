import './App.css';
import { mockPipelineStatus } from './mock/mockData';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProgressCard from './components/ProgressCard';
import GpuMonitor from './components/GpuMonitor';
import QdrantStatus from './components/QdrantStatus';
import OllamaStatus from './components/OllamaStatus';
import SearchStats from './components/SearchStats';

function App() {
  return (
    <div className="dashboard-layout">
      {/* Main dashboard content area - HL */}
      <div className="dashboard">
        {/* Dashboard header with logo, title, and live clock - HL */}
        <Header />
        <ProgressCard documents={mockPipelineStatus.documents} />
        <GpuMonitor gpus={mockPipelineStatus.gpus} />
        <QdrantStatus />
        <OllamaStatus />
      </div>
      {/* Right sidebar with quick guide and search stats - HL */}
      <div className="sidebar-column">
        <Sidebar />
        {/* Search statistics card - moved to sidebar column - HL */}
        <SearchStats />
      </div>
    </div>
  );
}

export default App;