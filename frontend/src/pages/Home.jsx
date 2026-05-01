import React, { useState } from "react";
import { Plus, ArrowUpRight, ArrowDownRight, DollarSign, CreditCard, Wallet, X, Calendar, Tag } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const initialChartData = [
  { name: "Mon", expense: 120 },
  { name: "Tue", expense: 200 },
  { name: "Wed", expense: 150 },
  { name: "Thu", expense: 300 },
  { name: "Fri", expense: 250 },
  { name: "Sat", expense: 400 },
  { name: "Sun", expense: 180 },
];

const initialTransactions = [
  { id: 1, title: "Groceries", amount: 85.5, category: "Food", date: "Today, 10:30 AM", type: "expense" },
  { id: 2, title: "Salary", amount: 4500.0, category: "Income", date: "Yesterday, 09:00 AM", type: "income" },
  { id: 3, title: "Netflix Subscription", amount: 15.99, category: "Entertainment", date: "2 days ago", type: "expense" },
  { id: 4, title: "Electric Bill", amount: 120.0, category: "Utilities", date: "3 days ago", type: "expense" },
  { id: 5, title: "Freelance Client", amount: 300.0, category: "Income", date: "4 days ago", type: "income" },
];

const InitialSetupBanner = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-indigo-200 dark:border-indigo-500/30 shadow-sm overflow-hidden relative transition-all duration-300">
      <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
      <button 
        onClick={onClose} 
        className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
      >
        <X className="w-5 h-5" />
      </button>
      
      <div className="p-5 sm:p-6 md:p-8">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start lg:items-center">
          <div className="flex-1">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Wallet className="w-6 h-6 text-indigo-500" />
              Welcome to FinTrack!
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2">
              To get the most out of your dashboard, let's set up your baseline monthly financials.
            </p>
          </div>
          
          <form className="flex-1 w-full flex flex-col sm:flex-row gap-4 items-end" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
            <div className="w-full">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Monthly Salary</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DollarSign className="h-4 w-4 text-slate-400" />
                </div>
                <input type="number" required placeholder="0.00" className="pl-9 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 py-2.5 px-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-shadow text-sm" />
              </div>
            </div>
            
            <div className="w-full">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Fixed Expenses</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <DollarSign className="h-4 w-4 text-slate-400" />
                </div>
                <input type="number" required placeholder="0.00" className="pl-9 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 py-2.5 px-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-shadow text-sm" />
              </div>
            </div>

            <button type="submit" className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-5 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900 text-sm whitespace-nowrap shadow-sm">
              Save setup
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, amount, icon: Icon, trend, trendValue, colorClass }) => (
  <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:shadow-md">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
        <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-2">${amount}</p>
      </div>
      <div className={`p-3 rounded-xl ${colorClass}`}>
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
      </div>
    </div>
    <div className="mt-4 flex items-center text-xs sm:text-sm">
      <span className={`flex items-center font-medium ${trend === "up" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
        {trend === "up" ? <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 mr-1" /> : <ArrowDownRight className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />}
        {trendValue}
      </span>
      <span className="text-slate-500 dark:text-slate-400 ml-2">vs last month</span>
    </div>
  </div>
);

const AddExpenseModal = ({ isOpen, onClose, onAdd }) => {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const amount = parseFloat(formData.get("amount"));
    const title = formData.get("title");
    const category = formData.get("category");
    
    if (title && amount) {
      onAdd({
        id: Date.now(),
        title,
        amount,
        category: category || "Other",
        date: "Just now",
        type: "expense"
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 transition-opacity">
      <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-md p-6 shadow-2xl border border-slate-200 dark:border-slate-800 transform transition-all">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Add New Expense</h2>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Expense Title</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Tag className="h-4 w-4 text-slate-400" />
              </div>
              <input name="title" type="text" required placeholder="e.g. Coffee" className="pl-9 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 py-2.5 px-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-shadow" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Amount</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-4 w-4 text-slate-400" />
              </div>
              <input name="amount" type="number" step="0.01" required placeholder="0.00" className="pl-9 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 py-2.5 px-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-shadow" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Category</label>
            <select name="category" className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 py-2.5 px-3 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-shadow">
              <option>Food & Dining</option>
              <option>Transportation</option>
              <option>Shopping</option>
              <option>Entertainment</option>
              <option>Utilities</option>
              <option>Other</option>
            </select>
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium py-2.5 px-4 rounded-lg transition-colors">
              Cancel
            </button>
            <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors shadow-sm">
              Add Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Home = () => {
  const [showSetup, setShowSetup] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [stats, setStats] = useState({
    balance: 12450.00,
    income: 4500.00,
    expenses: 1850.50
  });

  const handleAddExpense = (newExpense) => {
    setTransactions([newExpense, ...transactions]);
    setStats(prev => ({
      ...prev,
      balance: prev.balance - newExpense.amount,
      expenses: prev.expenses + newExpense.amount
    }));
  };

  return (
    <div className="space-y-6 sm:space-y-8 pb-8">
      {showSetup && (
        <InitialSetupBanner isOpen={showSetup} onClose={() => setShowSetup(false)} />
      )}
      
      <AddExpenseModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} onAdd={handleAddExpense} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Overview</h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-1">Here's what's happening with your money.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="w-full sm:w-auto flex justify-center items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5" />
          Add Expense
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <StatCard title="Total Balance" amount={stats.balance.toFixed(2)} icon={Wallet} trend="up" trendValue="+2.5%" colorClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400" />
        <StatCard title="Monthly Income" amount={stats.income.toFixed(2)} icon={ArrowUpRight} trend="up" trendValue="+5.2%" colorClass="bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400" />
        <StatCard title="Monthly Expenses" amount={stats.expenses.toFixed(2)} icon={ArrowDownRight} trend="down" trendValue="-1.2%" colorClass="bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Expense Trend</h2>
            <select className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm rounded-lg px-3 py-1.5 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option>This Week</option>
              <option>This Month</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="flex-1 min-h-[250px] sm:min-h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={initialChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.2} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#f8fafc' }}
                  itemStyle={{ color: '#c4b5fd' }}
                />
                <Area type="monotone" dataKey="expense" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col h-[400px] lg:h-auto overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</h2>
            <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium">View All</button>
          </div>
          <div className="space-y-3 overflow-y-auto flex-1 pr-1 custom-scrollbar">
            {transactions.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-slate-500 dark:text-slate-400">
                <Calendar className="w-10 h-10 mb-2 opacity-20" />
                <p className="text-sm">No transactions yet</p>
              </div>
            ) : (
              transactions.map((expense) => (
                <div key={expense.id} className="flex items-center justify-between p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-700/50">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className={`shrink-0 p-2.5 rounded-xl ${
                      expense.type === 'income' 
                        ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400' 
                        : 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400'
                    }`}>
                      {expense.type === 'income' ? <ArrowUpRight className="w-5 h-5" /> : <CreditCard className="w-5 h-5" />}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm sm:text-base text-slate-900 dark:text-white truncate">{expense.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{expense.category} • {expense.date}</p>
                    </div>
                  </div>
                  <div className={`shrink-0 font-bold text-sm sm:text-base ${expense.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}`}>
                    {expense.type === 'income' ? '+' : '-'}${expense.amount.toFixed(2)}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
