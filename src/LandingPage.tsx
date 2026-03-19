import React from 'react';
import { useFinance } from './FinanceContext';
import { LogIn, Wallet } from 'lucide-react';

const LandingPage: React.FC = () => {
  const { login } = useFinance();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex flex-col items-center">
          <div className="p-4 bg-emerald-500 rounded-2xl text-white shadow-xl shadow-emerald-200 mb-6">
            <Wallet size={48} />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">MoneyFlow</h1>
          <p className="text-slate-500 mt-2 text-lg">Master your money, one flow at a time.</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900">Welcome Back</h2>
            <p className="text-sm text-slate-500">Sign in to sync your finances across all your devices.</p>
          </div>

          <button
            onClick={login}
            className="w-full flex items-center justify-center gap-3 py-4 bg-white border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50 rounded-2xl text-slate-700 font-bold transition-all group"
          >
            <LogIn size={20} className="text-slate-400 group-hover:text-emerald-500" />
            Continue with Google
          </button>

          <p className="text-xs text-slate-400">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <p className="text-xl font-bold text-slate-900">100%</p>
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Secure</p>
          </div>
          <div className="space-y-1">
            <p className="text-xl font-bold text-slate-900">Real-time</p>
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Sync</p>
          </div>
          <div className="space-y-1">
            <p className="text-xl font-bold text-slate-900">Free</p>
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Forever</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
