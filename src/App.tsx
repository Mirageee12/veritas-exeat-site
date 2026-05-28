import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Messages from './pages/Messages';
import ExeatHistory from './pages/ExeatHistory';
import ApplyExeat from './pages/ApplyExeat';
import Debts from './pages/Debts';
import Profile from './pages/Profile';
import RequestDetail from './pages/RequestDetail';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [currentRequestId, setCurrentRequestId] = useState<string | null>(null);
  
  const handleNavigate = (page: string, requestId?: string) => {
    setCurrentPage(page);
    if (requestId) {
      setCurrentRequestId(requestId);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'apply':
        return <ApplyExeat onClose={() => setCurrentPage('dashboard')} />;
      case 'messages':
        return <Messages />;
      case 'history':
        return <ExeatHistory />;
      case 'debts':
        return <Debts />;
      case 'profile':
        return <Profile />;
      case 'request-detail':
        return <RequestDetail requestId={currentRequestId || ''} onNavigate={handleNavigate} />;
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      <main className="pt-16">
        {renderPage()}
      </main>

      {/* Render apply as a normal page via currentPage */}
    </div>
  );
}

export default App;
