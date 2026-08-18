import React, { useState } from 'react';
import { WarehouseProvider, useWarehouse } from './context/WarehouseContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { DigitalTwinPage } from './pages/DigitalTwinPage';
import { InventoryPage } from './pages/InventoryPage';
import { ComputerVisionPage } from './pages/ComputerVisionPage';
import { AnomaliesPage } from './pages/AnomaliesPage';
import { ForecastingPage } from './pages/ForecastingPage';
import { AlertsPage } from './pages/AlertsPage';

const AppContent: React.FC = () => {
  const [route, setRoute] = useState<string>('landing');

  const renderCurrentPage = () => {
    switch (route) {
      case 'landing':
        return <LandingPage onNavigate={setRoute} />;
      case 'dashboard':
        return <DashboardPage onNavigate={setRoute} />;
      case 'digital-twin':
        return <DigitalTwinPage onNavigate={setRoute} />;
      case 'inventory':
        return <InventoryPage onNavigate={setRoute} />;
      case 'computer-vision':
        return <ComputerVisionPage onNavigate={setRoute} />;
      case 'anomalies':
        return <AnomaliesPage onNavigate={setRoute} />;
      case 'forecasting':
        return <ForecastingPage onNavigate={setRoute} />;
      case 'alerts':
        return <AlertsPage onNavigate={setRoute} />;
      default:
        return <LandingPage onNavigate={setRoute} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar activeTab={route} onNavigate={setRoute} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {renderCurrentPage()}
      </main>

      {/* Futuristic Footer */}
      <footer className="bg-slate-950 border-t border-slate-800/80 py-6 px-4 lg:px-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
            <span className="font-mono text-slate-400">WAREX AI Autonomous Warehouse Intelligence System</span>
          </div>
          <div className="font-mono text-slate-500 text-[11px]">
            Dijkstra-TSP Routing • YOLOv10 Edge Vision • FEFO Perishable Rebalance • Sound Engine
          </div>
        </div>
      </footer>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <WarehouseProvider>
      <AppContent />
    </WarehouseProvider>
  );
};

export default App;
