import React, { useState, useEffect, useRef } from 'react';
import { Server, Database, AlertOctagon } from 'lucide-react';

export const ProblemTab: React.FC = () => {
  const [isServiceBDown, setIsServiceBDown] = useState(false);
  const [threadPoolUsage, setThreadPoolUsage] = useState(0);
  const [isSystemCrashed, setIsSystemCrashed] = useState(false);
  const [requests, setRequests] = useState<{ id: number; status: 'moving' | 'stuck' | 'failed' }[]>([]);
  
  const requestIntervalRef = useRef<number | null>(null);
  const cleanupIntervalRef = useRef<number | null>(null);

  // Constants
  const MAX_THREADS = 20;

  // Reset simulation
  const reset = () => {
    setIsServiceBDown(false);
    setThreadPoolUsage(0);
    setIsSystemCrashed(false);
    setRequests([]);
    if (requestIntervalRef.current) clearInterval(requestIntervalRef.current);
    if (cleanupIntervalRef.current) clearInterval(cleanupIntervalRef.current);
  };

  useEffect(() => {
    // Start generating requests
    requestIntervalRef.current = window.setInterval(() => {
      if (isSystemCrashed) return;

      setRequests(prev => {
        // Remove old successful requests
        const active = prev.filter(r => r.status !== 'failed');
        return [...active, { id: Date.now(), status: 'moving' }];
      });

      // Simulation logic
      if (isServiceBDown) {
        setThreadPoolUsage(prev => {
          const newVal = prev + 1;
          if (newVal >= MAX_THREADS) {
            setIsSystemCrashed(true);
            return MAX_THREADS;
          }
          return newVal;
        });
      } else {
        // If service is up, threads clear quickly
        setThreadPoolUsage(prev => Math.max(0, prev - 2));
      }

    }, 500);

    return () => {
      if (requestIntervalRef.current) clearInterval(requestIntervalRef.current);
      if (cleanupIntervalRef.current) clearInterval(cleanupIntervalRef.current);
    };
  }, [isServiceBDown, isSystemCrashed]);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-100 mb-2">The Problem: Cascading Failure</h2>
        <p className="text-slate-400">
          When a downstream service (Service B) fails, the caller (Service A) might keep waiting for responses. 
          This consumes thread pool resources. If requests keep coming, Service A eventually runs out of threads and crashes too.
        </p>
      </div>

      <div className="bg-industrial-panel border border-industrial-border rounded-lg p-8 relative overflow-hidden min-h-[400px]">
        {/* Status Overlay */}
        {isSystemCrashed && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-50 animate-in fade-in">
            <AlertOctagon size={64} className="text-red-500 mb-4 animate-bounce" />
            <h3 className="text-3xl font-bold text-red-500">SYSTEM MELTDOWN</h3>
            <p className="text-slate-300 mt-2">Service A exhausted its thread pool.</p>
            <button 
              onClick={reset}
              className="mt-6 px-6 py-2 bg-industrial-blue text-slate-900 font-bold rounded hover:bg-cyan-400 transition"
            >
              Reboot System
            </button>
          </div>
        )}

        <div className="flex justify-between items-center relative z-10">
          {/* Service A */}
          <div className={`flex flex-col items-center p-4 rounded-lg border-2 transition-colors duration-300 ${isSystemCrashed ? 'border-red-500 bg-red-900/20' : 'border-industrial-green bg-slate-800'}`}>
            <Server size={48} className={isSystemCrashed ? 'text-red-500' : 'text-industrial-green'} />
            <span className="font-bold mt-2 text-slate-200">Service A (Caller)</span>
            
            {/* Thread Pool Viz */}
            <div className="mt-4 bg-slate-900 p-2 rounded border border-slate-700">
              <div className="text-xs text-slate-400 mb-1">Thread Pool ({threadPoolUsage}/{MAX_THREADS})</div>
              <div className="grid grid-cols-5 gap-1 w-[120px]">
                {Array.from({ length: MAX_THREADS }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-4 w-4 rounded-sm transition-colors duration-300 ${i < threadPoolUsage ? 'bg-red-500' : 'bg-slate-700'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Connection Lines & Particles */}
          <div className="flex-1 mx-8 relative h-[20px] bg-slate-800 rounded-full overflow-hidden">
             {/* Simple visual for requests moving */}
             {requests.map(req => (
               !isSystemCrashed && (
                 <div 
                   key={req.id}
                   className={`absolute top-1 h-3 w-3 rounded-full transition-all duration-[2000ms] ease-linear ${isServiceBDown ? 'bg-red-400' : 'bg-green-400'}`}
                   style={{ 
                     left: isServiceBDown ? '90%' : '100%', 
                     opacity: isServiceBDown ? 1 : 0,
                     transform: 'translateX(-50%)' 
                   }}
                 />
               )
             ))}
          </div>

          {/* Service B */}
          <div className={`flex flex-col items-center p-4 rounded-lg border-2 transition-colors duration-300 ${isServiceBDown ? 'border-red-500 bg-red-900/20' : 'border-industrial-green bg-slate-800'}`}>
            <Database size={48} className={isServiceBDown ? 'text-red-500' : 'text-industrial-green'} />
            <span className="font-bold mt-2 text-slate-200">Service B</span>
            <div className="mt-2 text-xs">
              {isServiceBDown ? <span className="text-red-400 font-bold">OUTAGE</span> : <span className="text-green-400">OPERATIONAL</span>}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-12 flex justify-center gap-4">
           <button
             onClick={() => setIsServiceBDown(!isServiceBDown)}
             disabled={isSystemCrashed}
             className={`px-6 py-3 rounded font-bold shadow-lg transition-all ${
               isServiceBDown 
               ? 'bg-green-600 hover:bg-green-500 text-white' 
               : 'bg-red-600 hover:bg-red-500 text-white'
             } disabled:opacity-50 disabled:cursor-not-allowed`}
           >
             {isServiceBDown ? 'Repair Service B' : 'Simulate Outage'}
           </button>
        </div>
      </div>
    </div>
  );
};
