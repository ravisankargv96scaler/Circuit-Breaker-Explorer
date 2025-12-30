import React, { useState } from 'react';
import { TabId } from './types';
import { TabNavigation } from './components/TabNavigation';
import { ProblemTab } from './components/ProblemTab';
import { SolutionTab } from './components/SolutionTab';
import { SimulationTab } from './components/SimulationTab';
import { FlowchartTab } from './components/FlowchartTab';
import { ImplementationTab } from './components/ImplementationTab';
import { QuizTab } from './components/QuizTab';
import { Zap } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('problem');

  const renderContent = () => {
    switch (activeTab) {
      case 'problem': return <ProblemTab />;
      case 'solution': return <SolutionTab />;
      case 'simulation': return <SimulationTab />;
      case 'flowchart': return <FlowchartTab />;
      case 'implementation': return <ImplementationTab />;
      case 'quiz': return <QuizTab />;
      default: return <ProblemTab />;
    }
  };

  return (
    <div className="min-h-screen bg-industrial-bg text-slate-200 font-sans selection:bg-industrial-blue selection:text-slate-900">
      
      {/* Header */}
      <header className="bg-slate-900 border-b border-industrial-border p-4 shadow-lg relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center gap-3 relative z-10">
          <div className="p-2 bg-industrial-blue rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            <Zap className="text-slate-900 h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-100">Circuit Breaker Explorer</h1>
            <p className="text-xs text-slate-400">System Resilience Patterns Interactive Course</p>
          </div>
        </div>
        
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      </header>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 shadow-md">
        <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {renderContent()}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-12 py-6 text-center text-slate-500 text-sm">
        <p>Built for Resilience Engineering Education • React + Tailwind</p>
      </footer>
    </div>
  );
};

export default App;
