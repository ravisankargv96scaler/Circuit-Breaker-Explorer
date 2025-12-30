import React, { useState, useEffect, useRef } from 'react';
import { CircuitState } from '../types';
import { RefreshCw, XCircle, CheckCircle, Clock } from 'lucide-react';

export const SimulationTab: React.FC = () => {
  const [state, setState] = useState<CircuitState>(CircuitState.CLOSED);
  const [failureCount, setFailureCount] = useState(0);
  const [timer, setTimer] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  
  // Constants
  const THRESHOLD = 3;
  const TIMEOUT_DURATION = 5; // seconds

  // Timer Ref
  useEffect(() => {
    let interval: number;
    if (state === CircuitState.OPEN && timer > 0) {
      interval = window.setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (state === CircuitState.OPEN && timer === 0) {
      // Transition to HALF_OPEN
      transitionTo(CircuitState.HALF_OPEN, "Timeout expired. Trying Half-Open.");
    }
    return () => clearInterval(interval);
  }, [state, timer]);

  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 6));
  };

  const transitionTo = (newState: CircuitState, reason: string) => {
    setState(newState);
    addLog(`State changed to ${newState}: ${reason}`);
  };

  const handleSuccess = () => {
    if (state === CircuitState.CLOSED) {
      addLog("Call Success. System normal.");
    } else if (state === CircuitState.OPEN) {
      addLog("BLOCKED: Circuit is OPEN. Call failed fast.");
    } else if (state === CircuitState.HALF_OPEN) {
      addLog("Half-Open Success! Probe successful.");
      transitionTo(CircuitState.CLOSED, "Service appears healthy.");
      setFailureCount(0);
    }
  };

  const handleFailure = () => {
    if (state === CircuitState.CLOSED) {
      const newCount = failureCount + 1;
      setFailureCount(newCount);
      addLog(`Call Failed. Count: ${newCount}/${THRESHOLD}`);
      if (newCount >= THRESHOLD) {
        transitionTo(CircuitState.OPEN, "Failure threshold reached.");
        setTimer(TIMEOUT_DURATION);
      }
    } else if (state === CircuitState.OPEN) {
      addLog("BLOCKED: Circuit is OPEN. Call failed fast.");
    } else if (state === CircuitState.HALF_OPEN) {
      addLog("Half-Open Failure! Probe failed.");
      transitionTo(CircuitState.OPEN, "Service still down.");
      setTimer(TIMEOUT_DURATION);
    }
  };

  const getStateColor = (s: CircuitState) => {
    switch (s) {
      case CircuitState.CLOSED: return 'text-industrial-green border-industrial-green';
      case CircuitState.OPEN: return 'text-industrial-red border-industrial-red';
      case CircuitState.HALF_OPEN: return 'text-industrial-yellow border-industrial-yellow';
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Control Panel */}
        <div className="space-y-6">
          <div className="bg-industrial-panel border border-industrial-border p-6 rounded-lg text-center">
            <h3 className="text-slate-400 mb-4 uppercase tracking-wider text-sm font-semibold">Current State</h3>
            <div className={`inline-flex items-center justify-center w-48 h-48 rounded-full border-8 ${getStateColor(state)} bg-slate-900 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)]`}>
              <div className="text-center">
                <div className={`text-3xl font-black ${getStateColor(state).split(' ')[0]}`}>
                  {state.replace('_', ' ')}
                </div>
                {state === CircuitState.OPEN && (
                  <div className="flex items-center justify-center gap-1 mt-2 text-slate-300 font-mono">
                    <Clock size={16} /> {timer}s
                  </div>
                )}
                {state === CircuitState.CLOSED && (
                  <div className="mt-2 text-slate-400 text-sm">
                    Failures: {failureCount}/{THRESHOLD}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <button
               onClick={handleSuccess}
               className="flex flex-col items-center justify-center p-6 bg-slate-800 border-2 border-slate-700 hover:border-green-500 hover:bg-green-900/20 rounded-lg transition-all active:scale-95"
             >
               <CheckCircle size={32} className="text-green-500 mb-2" />
               <span className="font-bold text-slate-200">Simulate Success</span>
             </button>
             <button
               onClick={handleFailure}
               className="flex flex-col items-center justify-center p-6 bg-slate-800 border-2 border-slate-700 hover:border-red-500 hover:bg-red-900/20 rounded-lg transition-all active:scale-95"
             >
               <XCircle size={32} className="text-red-500 mb-2" />
               <span className="font-bold text-slate-200">Simulate Failure</span>
             </button>
          </div>
        </div>

        {/* Info & Logs */}
        <div className="flex flex-col space-y-6">
           {/* Rules Card */}
           <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
              <h3 className="text-industrial-blue font-bold mb-3 flex items-center gap-2">
                <RefreshCw size={18} /> Logic Rules
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex gap-2">
                  <span className="text-green-500 font-bold">CLOSED:</span>
                  Pass requests. Count failures. If {THRESHOLD} fails → OPEN.
                </li>
                <li className="flex gap-2">
                  <span className="text-red-500 font-bold">OPEN:</span>
                  Block all requests (Fail Fast). Wait {TIMEOUT_DURATION}s → HALF-OPEN.
                </li>
                <li className="flex gap-2">
                  <span className="text-yellow-500 font-bold">HALF-OPEN:</span>
                  Allow 1 test request. Success → CLOSED. Fail → OPEN.
                </li>
              </ul>
           </div>

           {/* Event Log */}
           <div className="flex-1 bg-black p-4 rounded-lg font-mono text-xs border border-slate-800 overflow-hidden">
             <div className="text-slate-500 border-b border-slate-800 pb-2 mb-2">System Logs</div>
             <div className="space-y-1">
               {logs.length === 0 && <span className="text-slate-700 italic">Waiting for events...</span>}
               {logs.map((log, i) => (
                 <div key={i} className="text-slate-300 animate-in slide-in-from-left-2 fade-in duration-300">
                   {log}
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};
