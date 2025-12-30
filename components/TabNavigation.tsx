import React from 'react';
import { TabId, TabDefinition } from '../types';
import { AlertTriangle, Activity, GitCommit, Play, FileCode, CheckCircle } from 'lucide-react';

interface TabNavigationProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const tabs: TabDefinition[] = [
  { id: 'problem', label: 'The Problem', icon: <AlertTriangle size={16} /> },
  { id: 'solution', label: 'The Solution', icon: <Activity size={16} /> },
  { id: 'simulation', label: 'Interactive Demo', icon: <Play size={16} /> },
  { id: 'flowchart', label: 'Logic Flow', icon: <GitCommit size={16} /> },
  { id: 'implementation', label: 'Code', icon: <FileCode size={16} /> },
  { id: 'quiz', label: 'Quiz', icon: <CheckCircle size={16} /> },
];

export const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="w-full bg-industrial-panel border-b border-industrial-border overflow-x-auto">
      <div className="max-w-7xl mx-auto flex space-x-1 p-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-3 rounded-t-md text-sm font-medium transition-all duration-200 whitespace-nowrap
                ${isActive 
                  ? 'bg-industrial-bg text-industrial-blue border-t-2 border-industrial-blue' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }
              `}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
