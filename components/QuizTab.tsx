import React, { useState } from 'react';
import { Award, RefreshCcw } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

const questions: Question[] = [
  {
    id: 1,
    text: "Which state allows a limited number of test requests to pass through?",
    options: ["Closed", "Open", "Half-Open", "Disabled"],
    correctIndex: 2
  },
  {
    id: 2,
    text: "What is the primary goal of the Circuit Breaker pattern?",
    options: ["To load balance requests", "To encrypt data", "To prevent cascading failures", "To speed up successful calls"],
    correctIndex: 2
  },
  {
    id: 3,
    text: "In the 'Open' state, does the circuit breaker wait for the downstream service to timeout?",
    options: ["Yes, always", "No, it fails fast immediately", "Only for 50% of requests", "It retries 3 times first"],
    correctIndex: 1
  }
];

export const QuizTab: React.FC = () => {
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (qIndex: number, optionIndex: number) => {
    if (showResults) return;
    const newAnswers = [...answers];
    newAnswers[qIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    return answers.reduce((acc, ans, index) => {
      return ans === questions[index].correctIndex ? acc + 1 : acc;
    }, 0);
  };

  const reset = () => {
    setAnswers(new Array(questions.length).fill(-1));
    setShowResults(false);
  };

  const allAnswered = answers.every(a => a !== -1);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-slate-100 mb-6">Knowledge Check</h2>

      {showResults ? (
        <div className="text-center bg-industrial-panel p-8 rounded-lg border border-industrial-border animate-in zoom-in">
          <Award size={64} className="mx-auto text-industrial-yellow mb-4" />
          <h3 className="text-3xl font-bold text-white mb-2">
            You scored {calculateScore()} / {questions.length}
          </h3>
          <p className="text-slate-400 mb-6">
            {calculateScore() === 3 ? "Excellent! You are a resilience expert." : "Good effort! Review the simulation tab to master the concepts."}
          </p>
          <button 
            onClick={reset}
            className="flex items-center gap-2 mx-auto px-6 py-2 bg-industrial-blue text-slate-900 font-bold rounded hover:bg-cyan-400 transition"
          >
            <RefreshCcw size={18} /> Try Again
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {questions.map((q, qIdx) => (
            <div key={q.id} className="bg-slate-900 p-6 rounded border border-slate-700">
              <h4 className="text-lg text-slate-200 font-medium mb-4">{qIdx + 1}. {q.text}</h4>
              <div className="space-y-2">
                {q.options.map((opt, oIdx) => (
                  <button
                    key={oIdx}
                    onClick={() => handleSelect(qIdx, oIdx)}
                    className={`w-full text-left p-3 rounded transition-colors border ${
                      answers[qIdx] === oIdx 
                      ? 'bg-industrial-blue/20 border-industrial-blue text-industrial-blue' 
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-750'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <button
            onClick={() => setShowResults(true)}
            disabled={!allAnswered}
            className="w-full py-3 bg-industrial-green text-slate-900 font-bold rounded hover:bg-green-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Answers
          </button>
        </div>
      )}
    </div>
  );
};
