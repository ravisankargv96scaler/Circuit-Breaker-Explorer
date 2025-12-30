import React, { useState } from 'react';

export const FlowchartTab: React.FC = () => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const getNodeStyle = (id: string) => {
    const isHovered = hoveredNode === id;
    const base = "transition-all duration-300 cursor-pointer";
    if (id === 'closed') return `${base} fill-slate-800 stroke-industrial-green ${isHovered ? 'stroke-[4px] filter drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'stroke-2'}`;
    if (id === 'open') return `${base} fill-slate-800 stroke-industrial-red ${isHovered ? 'stroke-[4px] filter drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'stroke-2'}`;
    if (id === 'half') return `${base} fill-slate-800 stroke-industrial-yellow ${isHovered ? 'stroke-[4px] filter drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]' : 'stroke-2'}`;
    return base;
  };

  return (
    <div className="p-6 flex flex-col items-center">
       <div className="mb-4 text-center">
         <h2 className="text-2xl font-bold text-slate-100">State Transition Logic</h2>
         <p className="text-slate-400">Hover over a state to see its transitions.</p>
       </div>

       <div className="bg-slate-900 rounded-lg p-8 border border-slate-700 shadow-2xl">
         <svg width="600" height="400" viewBox="0 0 600 400" className="max-w-full">
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
              </marker>
            </defs>

            {/* Path: Closed -> Open */}
            <path d="M 150 200 Q 300 100 450 200" fill="none" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)" 
                  className={`transition-opacity duration-300 ${hoveredNode && hoveredNode !== 'closed' ? 'opacity-20' : 'opacity-100'}`} />
            <text x="300" y="140" textAnchor="middle" fill="#ef4444" fontSize="12" fontWeight="bold">Failures &gt; Threshold</text>

            {/* Path: Open -> Half-Open */}
            <path d="M 450 200 Q 300 350 300 280" fill="none" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)"
                   className={`transition-opacity duration-300 ${hoveredNode && hoveredNode !== 'open' ? 'opacity-20' : 'opacity-100'}`} />
            <text x="380" y="320" textAnchor="middle" fill="#f59e0b" fontSize="12" fontWeight="bold">Timeout Expires</text>

            {/* Path: Half-Open -> Closed */}
            <path d="M 300 280 Q 200 280 150 200" fill="none" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)"
                   className={`transition-opacity duration-300 ${hoveredNode && hoveredNode !== 'half' ? 'opacity-20' : 'opacity-100'}`} />
            <text x="200" y="260" textAnchor="middle" fill="#22c55e" fontSize="12" fontWeight="bold">Success</text>

             {/* Path: Half-Open -> Open */}
            <path d="M 300 280 Q 350 280 450 200" fill="none" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrowhead)"
                   className={`transition-opacity duration-300 ${hoveredNode && hoveredNode !== 'half' ? 'opacity-20' : 'opacity-100'}`} />
            <text x="380" y="260" textAnchor="middle" fill="#ef4444" fontSize="12" fontWeight="bold">Failure</text>


            {/* Node: CLOSED */}
            <g onMouseEnter={() => setHoveredNode('closed')} onMouseLeave={() => setHoveredNode(null)}>
              <circle cx="150" cy="200" r="40" className={getNodeStyle('closed')} />
              <text x="150" y="205" textAnchor="middle" fill="white" fontWeight="bold" fontSize="14">CLOSED</text>
            </g>

            {/* Node: OPEN */}
            <g onMouseEnter={() => setHoveredNode('open')} onMouseLeave={() => setHoveredNode(null)}>
              <circle cx="450" cy="200" r="40" className={getNodeStyle('open')} />
              <text x="450" y="205" textAnchor="middle" fill="white" fontWeight="bold" fontSize="14">OPEN</text>
            </g>

            {/* Node: HALF-OPEN */}
            <g onMouseEnter={() => setHoveredNode('half')} onMouseLeave={() => setHoveredNode(null)}>
              <circle cx="300" cy="280" r="40" className={getNodeStyle('half')} />
              <text x="300" y="285" textAnchor="middle" fill="white" fontWeight="bold" fontSize="10">HALF-OPEN</text>
            </g>

         </svg>
       </div>
    </div>
  );
};
