import React, { useState } from 'react';
import { 
  Github, 
  BookOpen, 
  Users, 
  Settings, 
  PlusCircle, 
  Search,
  ChevronRight,
  BrainCircuit,
  ShieldCheck,
  BarChart3,
  X,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ConnectRepoModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [repoUrl, setRepoUrl] = useState('');

  const handleConnect = () => {
    setStep(2);
    setTimeout(() => setStep(3), 3000); // Simulate AI Analysis
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
      >
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900">Connect Repository</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} className="text-slate-400" />
          </button>
        </div>

        <div className="p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">GitHub Repository URL</label>
                <div className="relative">
                  <Github className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/org/repo" 
                    className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all"
                  />
                </div>
              </div>
              <button 
                onClick={handleConnect}
                disabled={!repoUrl}
                className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 disabled:opacity-50"
              >
                Start AI Analysis
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="py-12 flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="w-20 h-20 border-4 border-indigo-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                <BrainCircuit className="absolute inset-0 m-auto text-indigo-600" size={32} />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Analyzing Codebase</h4>
              <p className="text-slate-500 text-sm max-w-xs">
                Gemini is crawling your repository to understand architecture, patterns, and documentation...
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="py-12 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 size={40} />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">Analysis Complete!</h4>
              <p className="text-slate-500 text-sm mb-8">
                We've generated 4 learning modules and 12 quizzes based on your repository.
              </p>
              <button 
                onClick={onClose}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all"
              >
                Go to Dashboard
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const RepoLMSDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = [
    { label: 'Connected Repos', value: '12', icon: Github, color: 'text-blue-500' },
    { label: 'Active Learners', value: '48', icon: Users, color: 'text-emerald-500' },
    { label: 'Quizzes Generated', value: '156', icon: BrainCircuit, color: 'text-purple-500' },
    { label: 'Avg. Onboarding', value: '2.4d', icon: BarChart3, color: 'text-orange-500' },
  ];

  const recentRepos = [
    { name: 'payment-gateway-service', lang: 'C#', status: 'Analyzed', health: 98 },
    { name: 'auth-provider-v2', lang: 'TypeScript', status: 'Processing', health: 45 },
    { name: 'data-pipeline-core', lang: 'Python', status: 'Analyzed', health: 92 },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex font-sans text-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-bottom border-slate-100">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <BrainCircuit size={20} />
            </div>
            <span>Repo<span className="text-indigo-600">LMS</span></span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
            { id: 'repos', label: 'Repositories', icon: Github },
            { id: 'courses', label: 'Learning Paths', icon: BookOpen },
            { id: 'team', label: 'Team Access', icon: Users },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-900 rounded-2xl p-4 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Current Tenant</p>
            <p className="text-sm font-medium truncate">SoftwareHouse Pro</p>
            <div className="mt-3 flex items-center gap-2 text-xs text-emerald-400">
              <ShieldCheck size={14} />
              <span>Enterprise Plan</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search repositories or documentation..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-all shadow-sm"
            >
              <PlusCircle size={18} />
              Connect Repo
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 overflow-hidden">
              <img src="https://picsum.photos/seed/user/100/100" alt="Profile" referrerPolicy="no-referrer" />
            </div>
          </div>
        </header>

        <ConnectRepoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

        <div className="p-8 max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Welcome back, Admin</h1>
            <p className="text-slate-500 text-sm">Here's what's happening across your connected codebases.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={stat.label} 
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 rounded-lg bg-slate-50 ${stat.color}`}>
                    <stat.icon size={20} />
                  </div>
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">+12%</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-slate-500 text-xs font-medium uppercase tracking-wider mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Recent Repositories */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="font-bold text-slate-900">Active Repositories</h2>
                <button className="text-indigo-600 text-sm font-medium hover:underline">View All</button>
              </div>
              <div className="divide-y divide-slate-100">
                {recentRepos.map((repo) => (
                  <div key={repo.name} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-all cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600">
                        <Github size={20} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">{repo.name}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            {repo.lang}
                          </span>
                          <span className="text-xs text-slate-400">•</span>
                          <span className={`text-xs font-medium ${repo.status === 'Analyzed' ? 'text-emerald-600' : 'text-orange-600'}`}>
                            {repo.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-slate-900">{repo.health}%</p>
                        <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Context Health</p>
                      </div>
                      <ChevronRight className="text-slate-300 group-hover:text-indigo-600 transition-all" size={20} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Insights / Quick Actions */}
            <div className="space-y-6">
              <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
                <h3 className="font-bold text-lg mb-2">AI Onboarding Tip</h3>
                <p className="text-indigo-100 text-sm leading-relaxed mb-4">
                  Your "payment-gateway" repo has 12 new commits. Would you like to update the documentation and generate new onboarding quizzes?
                </p>
                <button className="w-full bg-white text-indigo-600 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-50 transition-all">
                  Update Context
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-3 rounded-xl border border-slate-100 bg-slate-50 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 transition-all flex flex-col items-center gap-2">
                    <PlusCircle size={20} className="text-indigo-600" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">New Quiz</span>
                  </button>
                  <button className="p-3 rounded-xl border border-slate-100 bg-slate-50 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 transition-all flex flex-col items-center gap-2">
                    <Users size={20} className="text-emerald-600" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Invite Dev</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default function App() {
  return <RepoLMSDashboard />;
}
