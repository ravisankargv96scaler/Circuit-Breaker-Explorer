import React, { useState, useEffect } from 'react';
import { Server, Database, ShieldCheck, ShieldAlert, Zap } from 'lucide-react';

export const SolutionTab: React.FC = () => {
  const [isServiceBDown, setIsServiceBDown] = useState(true); // Default to broken to show protection
  const [circuitEnabled, setCircuitEnabled] = useState(false);
  const [threadPoolUsage, setThreadPoolUsage] = useState(0);
  const [requestState, setRequestState] = useState<'idle' | 'sending' | 'blocked' | 'timeout'>('idle');

  // Constants
  const MAX_THREADS = 10;

  useEffect(() => {
    // Loop for requests
    const interval = setInterval(() => {
      setRequestState('sending');
      
      setTimeout(() => {
        if (circuitEnabled && isServiceBDown) {
          // Circuit breaker acts instantly
          setRequestState('blocked');
          setThreadPoolUsage(0); // Healthy!
        } else if (isServiceBDown) {
          // No protection, waiting...
          setRequestState('timeout');
          setThreadPoolUsage(prev => Math.min(prev + 1, MAX_THREADS));
        } else {
          // Success
          setRequestState('idle');
          setThreadPoolUsage(0);
        }
      }, 1000); // 1s visual latency

    }, 2000);

    return () => clearInterval(interval);
  }, [circuitEnabled, isServiceBDown]);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-100 mb-2">The Solution: Circuit Breaker</h2>
        <p className="text-slate-400">
          The Circuit Breaker wraps the call. When it detects a failure (Service B is down), it "trips" open. 
          Subsequent calls are blocked immediately (Fail Fast), returning a fallback or error without waiting. 
          This keeps Service A's resources free.
        </p>
      </div>

      <div className="bg-industrial-panel border border-industrial-border rounded-lg p-8 relative min-h-[400px]">
        
        <div className="flex justify-between items-center relative z-10 mt-10">
          {/* Service A */}
          <div className="flex flex-col items-center p-4 rounded-lg border-2 border-industrial-green bg-slate-800 w-32">
            <Server size={40} className="text-industrial-green" />
            <span className="font-bold mt-2 text-slate-200 text-sm">Service A</span>
            
            {/* Thread Health */}
            <div className="mt-2 w-full bg-slate-900 rounded h-2 overflow-hidden">
               <div 
                 className={`h-full transition-all duration-500 ${threadPoolUsage > 5 ? 'bg-red-500' : 'bg-green-500'}`} 
                 style={{ width: `${(threadPoolUsage / MAX_THREADS) * 100}%` }}
               />
            </div>
            <span className="text-[10px] text-slate-400 mt-1">
              {threadPoolUsage > 5 ? 'THREADS STUCK' : 'HEALTHY'}
            </span>
          </div>

          {/* The Circuit Breaker Viz */}
          <div className="flex-1 flex flex-col items-center justify-center relative mx-4">
             {/* The Wire */}
             <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-700 -z-10"></div>
             
             {/* The Box */}
             <div className={`
                relative p-4 rounded-lg border-2 shadow-xl transition-all duration-300 z-10 flex flex-col items-center
                ${circuitEnabled 
                  ? (isServiceBDown ? 'bg-industrial-yellow/20 border-industrial-yellow' : 'bg-industrial-blue/20 border-industrial-blue') 
                  : 'bg-slate-700 border-slate-500 opacity-50'
                }
             `}>
                <div className="text-xs font-mono mb-1 text-slate-300">CIRCUIT BREAKER</div>
                {circuitEnabled ? (
                  isServiceBDown ? <ShieldAlert className="text-industrial-yellow" size={32} /> : <ShieldCheck className="text-industrial-blue" size={32} />
                ) : (
                  <div className="text-slate-500 font-mono text-xs p-2">BYPASSED</div>
                )}

                {/* Status Text */}
                {circuitEnabled && (
                   <div className={`mt-2 text-xs font-bold px-2 py-0.5 rounded ${isServiceBDown ? 'bg-industrial-yellow text-slate-900' : 'bg-industrial-blue text-slate-900'}`}>
                      {isServiceBDown ? 'OPEN (TRIPPED)' : 'CLOSED (PASS)'}
                   </div>
                )}
             </div>

             {/* Animation Dot */}
             {requestState === 'sending' && (
               <div className="absolute top-[45%] left-[10%] w-3 h-3 bg-white rounded-full animate-[flow_1s_linear_infinite]" />
             )}
             
             {/* Blocked Animation */}
             {requestState === 'blocked' && (
                <div className="absolute top-[40%] left-[30%] flex items-center gap-1 animate-bounce">
                  <Zap size={16} className="text-industrial-yellow" />
                  <span className="text-xs text-industrial-yellow font-bold">BLOCKED</span>
                </div>
             )}

          </div>

          {/* Service B */}
          <div className={`flex flex-col items-center p-4 rounded-lg border-2 transition-colors duration-300 w-32 ${isServiceBDown ? 'border-red-500 bg-red-900/20' : 'border-industrial-green bg-slate-800'}`}>
            <Database size={40} className={isServiceBDown ? 'text-red-500' : 'text-industrial-green'} />
            <span className="font-bold mt-2 text-slate-200 text-sm">Service B</span>
            <div className="mt-2">
               <button 
                onClick={() => setIsServiceBDown(!isServiceBDown)}
                className={`text-[10px] px-2 py-1 rounded border ${isServiceBDown ? 'border-red-500 text-red-500 hover:bg-red-500 hover:text-white' : 'border-green-500 text-green-500 hover:bg-green-500 hover:text-white'}`}
               >
                 {isServiceBDown ? 'FIX IT' : 'BREAK IT'}
               </button>
            </div>
          </div>
        </div>

        {/* Master Control */}
        <div className="mt-12 bg-slate-900 p-4 rounded border border-slate-700 flex justify-between items-center">
            <div>
              <h4 className="font-bold text-slate-200">Configuration</h4>
              <p className="text-sm text-slate-400">Enable the pattern to see it in action.</p>
            </div>
            <button
              onClick={() => {
                setCircuitEnabled(!circuitEnabled);
                setThreadPoolUsage(0);
              }}
              className={`
                relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-industrial-blue focus:ring-offset-2 focus:ring-offset-slate-900
                ${circuitEnabled ? 'bg-industrial-blue' : 'bg-slate-700'}
              `}
            >
              <span
                className={`
                  inline-block h-6 w-6 transform rounded-full bg-white transition-transform
                  ${circuitEnabled ? 'translate-x-7' : 'translate-x-1'}
                `}
              />
            </button>
        </div>
      </div>
    </div>
  );
};
