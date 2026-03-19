import React, { useState } from 'react';
import { useFinance } from './FinanceContext';
import { cn } from './lib/utils';

const Budgets: React.FC = () => {
  const { categories, budgets, updateBudget, transactions } = useFinance();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleSave = (categoryId: string) => {
    updateBudget(categoryId, parseFloat(editValue));
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">Budget Management</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.filter(c => c.name !== 'Income').map(category => {
          const budget = budgets.find(b => b.categoryId === category.id);
          const spent = transactions
            .filter(t => t.categoryId === category.id && t.type === 'expense')
            .reduce((acc, t) => acc + t.amount, 0);
          
          const budgetAmount = budget?.amount || 0;
          const percentage = budgetAmount > 0 ? Math.min((spent / budgetAmount) * 100, 100) : 0;
          const isOver = budgetAmount > 0 && spent > budgetAmount;

          return (
            <div key={category.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: category.color }}>
                    <span className="text-lg font-bold">{category.name[0]}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{category.name}</h4>
                    <p className="text-xs text-slate-500">Monthly Budget</p>
                  </div>
                </div>
                
                {editingId === category.id ? (
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      className="w-24 px-2 py-1 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                      autoFocus
                    />
                    <button 
                      onClick={() => handleSave(category.id)}
                      className="px-3 py-1 bg-emerald-500 text-white text-xs font-bold rounded-lg"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => {
                      setEditingId(category.id);
                      setEditValue(budgetAmount.toString());
                    }}
                    className="text-emerald-600 text-sm font-bold hover:underline"
                  >
                    Edit
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Spent: <span className="font-bold text-slate-900">${spent.toLocaleString()}</span></span>
                  <span className="text-slate-500">Budget: <span className="font-bold text-slate-900">${budgetAmount.toLocaleString()}</span></span>
                </div>
                
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={cn(
                      "h-full transition-all duration-500",
                      isOver ? "bg-rose-500" : "bg-emerald-500"
                    )}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                
                {isOver && (
                  <p className="text-xs text-rose-500 font-medium">You've exceeded your budget by ${(spent - budgetAmount).toLocaleString()}!</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Budgets;
