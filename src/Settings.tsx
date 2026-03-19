import React from 'react';
import { useFinance } from './FinanceContext';

const Settings: React.FC = () => {
  const { categories } = useFinance();

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-2xl space-y-8">
      <h2 className="text-2xl font-bold text-slate-900">Settings</h2>

      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Categories</h3>
          <p className="text-sm text-slate-500 mb-4">View your expense categories.</p>
          <div className="grid grid-cols-2 gap-3">
            {categories.map(cat => (
              <div key={cat.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: cat.color }}>
                  <span className="text-xs font-bold">{cat.name[0]}</span>
                </div>
                <span className="text-sm font-medium text-slate-700">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100">
          <h3 className="text-lg font-bold text-rose-600 mb-2">Danger Zone</h3>
          <p className="text-sm text-slate-500 mb-4">Permanently delete all your financial data.</p>
          <button 
            onClick={handleClearData}
            className="px-6 py-2 bg-rose-50 text-rose-600 font-bold rounded-xl border border-rose-100 hover:bg-rose-100 transition-colors"
          >
            Clear All Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
