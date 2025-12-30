import React, { useState } from 'react';

const codeLines = [
  { id: 1, code: "@CircuitBreaker(name = \"serviceB\", fallbackMethod = \"fallback\")", explanation: "Annotation to wrap the method. It intercepts calls before they run." },
  { id: 2, code: "public Response callServiceB(Request req) {", explanation: "The protected method attempting to call the unreliable downstream service." },
  { id: 3, code: "    return restTemplate.getForObject(\"http://service-b/api\", Response.class);", explanation: "The actual network call. If this throws exceptions or times out, the breaker counts it." },
  { id: 4, code: "}", explanation: "" },
  { id: 5, code: "", explanation: "" },
  { id: 6, code: "public Response fallback(Request req, Throwable t) {", explanation: "This runs ONLY if the circuit is OPEN or the call fails. No network call is made here." },
  { id: 7, code: "    return new Response(\"Default Value\", status=cached);", explanation: "Return a safe default, empty list, or cached data to keep the system running." },
  { id: 8, code: "}", explanation: "" },
];

export const ImplementationTab: React.FC = () => {
  const [hoveredLine, setHoveredLine] = useState<number | null>(null);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-100 mb-6">Implementation Example (Java/Spring style)</h2>
      
      <div className="bg-[#1e1e1e] rounded-lg shadow-2xl overflow-hidden border border-slate-700 font-mono text-sm relative">
        
        {/* Tooltip Overlay */}
        {hoveredLine !== null && codeLines.find(l => l.id === hoveredLine)?.explanation && (
           <div 
             className="absolute right-4 top-4 w-64 bg-industrial-blue/10 border border-industrial-blue text-industrial-blue p-3 rounded animate-in fade-in"
           >
             <span className="font-bold block mb-1">ℹ️ Info</span>
             {codeLines.find(l => l.id === hoveredLine)?.explanation}
           </div>
        )}

        <div className="flex flex-col">
          {codeLines.map((line) => (
            <div 
              key={line.id}
              className={`
                flex px-4 py-1 transition-colors cursor-pointer
                ${hoveredLine === line.id ? 'bg-slate-700' : 'hover:bg-slate-800'}
              `}
              onMouseEnter={() => setHoveredLine(line.id)}
              onMouseLeave={() => setHoveredLine(null)}
            >
              <span className="text-slate-500 w-8 select-none text-right mr-4">{line.id}</span>
              <pre className="text-slate-300">
                <span className={line.code.includes('@') ? 'text-yellow-400' : line.code.includes('public') ? 'text-pink-400' : 'text-slate-300'}>
                  {line.code}
                </span>
              </pre>
            </div>
          ))}
        </div>
      </div>
      
      <div className="mt-8 text-slate-400 text-sm">
        <p>Common libraries: <strong>Resilience4j</strong> (Java), <strong>Polly</strong> (C#), <strong>Opossum</strong> (Node.js).</p>
      </div>
    </div>
  );
};
