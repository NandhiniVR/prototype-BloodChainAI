import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Sidebar } from './components/layout/Sidebar';
import { ToastContainer } from './components/common/Toast';
import { AIExplanationModal } from './components/common/AIExplanationModal';
import { AIWorkflowModal } from './components/workflow/AIWorkflowModal';

// Pages
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { InventoryPage } from './pages/InventoryPage';
import { ForecastPage } from './pages/ForecastPage';
import { ShortageRiskPage } from './pages/ShortageRiskPage';
import { ExpiryRiskPage } from './pages/ExpiryRiskPage';
import { RedistributionPage } from './pages/RedistributionPage';
import { EmergencySimulatorPage } from './pages/EmergencySimulatorPage';
import { DonorIntelligencePage } from './pages/DonorIntelligencePage';
import { AlertsPage } from './pages/AlertsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';

const AppContent: React.FC = () => {
  const { isLoggedIn, activeTab } = useApp();

  if (!isLoggedIn) {
    return (
      <>
        <LoginPage />
        <ToastContainer />
      </>
    );
  }

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'inventory':
        return <InventoryPage />;
      case 'forecast':
        return <ForecastPage />;
      case 'shortage-risk':
        return <ShortageRiskPage />;
      case 'expiry-risk':
        return <ExpiryRiskPage />;
      case 'redistribution':
        return <RedistributionPage />;
      case 'simulator':
        return <EmergencySimulatorPage />;
      case 'donor-intelligence':
        return <DonorIntelligencePage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'alerts':
        return <AlertsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col antialiased selection:bg-red-500 selection:text-white">
      {/* Top Command Center Header */}
      <Header />

      {/* Main Body */}
      <div className="flex-1 flex overflow-hidden max-w-[1600px] w-full mx-auto">
        {/* Persistent Left Sidebar */}
        <Sidebar />

        {/* Dynamic Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-h-[calc(100vh-4rem)]">
          {renderActivePage()}
        </main>
      </div>

      {/* Global Modals & Notifications */}
      <AIExplanationModal />
      <AIWorkflowModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
