import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import ApiForm from './components/ApiForm';
import LogsView from './components/LogsView';
import './App.css';

type Tab = 'dashboard' | 'add-api' | 'logs';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  return (
    <div className="app">
      <header className="app-header">
        <h1>API Monitoring Dashboard</h1>
        <nav className="nav-tabs">
          <button
            className={activeTab === 'dashboard' ? 'active' : ''}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={activeTab === 'add-api' ? 'active' : ''}
            onClick={() => setActiveTab('add-api')}
          >
            Add API
          </button>
          <button
            className={activeTab === 'logs' ? 'active' : ''}
            onClick={() => setActiveTab('logs')}
          >
            Logs
          </button>
        </nav>
      </header>
      <main className="app-main">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'add-api' && <ApiForm />}
        {activeTab === 'logs' && <LogsView />}
      </main>
    </div>
  );
}

export default App;
