/**
 * CodePanel.tsx
 * Displays pseudocode with highlighted current line
 */

import React from 'react';
import { AlgorithmComplexity } from '../../types/AlgorithmFrame';

interface CodePanelProps {
  pseudocode: string[];
  currentLine: number;
  complexity: AlgorithmComplexity;
  algorithmName: string;
}

const ComplexityBadge: React.FC<{ label?: string; value: string; tier: 'fast' | 'medium' | 'slow' }> = ({
  value,
  tier,
}) => {
  const tierClass = {
    fast: 'complexity-fast',
    medium: 'complexity-medium',
    slow: 'complexity-slow',
  }[tier];

  return (
    <div className={`complexity-chip ${tierClass}`}>
      <span className="font-mono">{value}</span>
    </div>
  );
};

function getTier(complexity: string): 'fast' | 'medium' | 'slow' {
  if (complexity.includes('log')) return 'fast';
  if (complexity.includes('n²')) return 'slow';
  if (complexity.includes('n')) return 'medium';
  return 'medium';
}

export const CodePanel: React.FC<CodePanelProps> = ({
  pseudocode,
  currentLine,
  complexity,
  algorithmName,
}) => {
  return (
    <div className="flex flex-col h-full gap-4 dark:bg-gray-900 bg-white rounded-lg p-6 border dark:border-gray-700 border-gray-200 shadow-sm transition-colors">
      {/* Header */}
      <div className="border-b dark:border-gray-700 border-gray-200 pb-4">
        <h2 className="text-xl font-bold dark:text-white text-gray-900 mb-2">{algorithmName}</h2>

        {/* Time Complexity */}
        <div className="mb-3">
          <p className="text-xs font-semibold text-gray-400 mb-2 uppercase">
            Time Complexity
          </p>
          <div className="flex gap-2 flex-wrap">
            <ComplexityBadge
              label="Best"
              value={complexity.time.best}
              tier={getTier(complexity.time.best)}
            />
            <ComplexityBadge
              label="Avg"
              value={complexity.time.average}
              tier={getTier(complexity.time.average)}
            />
            <ComplexityBadge
              label="Worst"
              value={complexity.time.worst}
              tier={getTier(complexity.time.worst)}
            />
          </div>
        </div>

        {/* Space Complexity */}
        <div>
          <p className="text-xs font-semibold text-gray-400 mb-2 uppercase">
            Space Complexity
          </p>
          <div className="flex gap-2">
            <ComplexityBadge
              label="Space"
              value={complexity.space}
              tier={getTier(complexity.space)}
            />
          </div>
        </div>
      </div>

      {/* Pseudocode */}
      <div className="flex-1 overflow-auto dark:bg-gray-950 bg-gray-50 rounded-lg p-2 border dark:border-gray-700 border-gray-300">
        <pre className="font-mono text-sm shadow-inner overflow-hidden rounded overflow-y-auto w-full h-full">
          {pseudocode.map((line, index) => (
            <div
              key={index}
              className={`px-4 py-1 transition-all ${
                index === currentLine
                  ? 'bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200 border-l-4 border-yellow-500 dark:border-yellow-400 font-bold'
                  : 'dark:text-gray-300 text-gray-700 border-l-4 border-transparent'
              }`}
            >
              <span className="dark:text-gray-500 text-gray-400 mr-4 inline-block w-6 text-right font-normal">
                {index}
              </span>
              <span>{line}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
};

export default CodePanel;
