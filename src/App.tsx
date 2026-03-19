import React, { useState } from 'react';
import { FinanceProvider, useFinance } from './FinanceContext';
import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import Transactions from './Transactions';
import Budgets from './Budgets';
import Settings from './Settings';
import AddTransactionModal from './AddTransactionModal';
import LandingPage from './LandingPage';
import ErrorBoundary from './ErrorBoundary';
import { Plus, Loader2 } from 'lucide-react';

function AppContent() {
  const { user, loading } = useFinance();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-emerald-500" size={48} />
      </div>
    );
  }

  if (!user) {
    return <LandingPage />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'transactions': return <Transactions />;
      case 'budgets': return <Budgets />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 lg:ml-64 p-4 lg:p-8 pb-24 lg:pb-8">
        <div className="max-w-6xl mx-auto">
          <header className="mb-8 flex justify-between items-center">
            <div>
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-wider">Welcome Back, {user.displayName?.split(' ')[0]}</h2>
              <h1 className="text-3xl font-bold text-slate-900">Financial Overview</h1>
            </div>
            
            <button 
              onClick={() => setIsModalOpen(true)}
              className="hidden md:flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-200"
            >
              <Plus size={20} />
              Add Transaction
            </button>
          </header>

          {renderContent()}
        </div>
      </main>

      {/* Mobile FAB */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-emerald-500 text-white rounded-full shadow-xl flex items-center justify-center z-30"
      >
        <Plus size={24} />
      </button>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <FinanceProvider>
        <AppContent />
      </FinanceProvider>
    </ErrorBoundary>
  );
}
