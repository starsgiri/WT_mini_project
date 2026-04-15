/**
 * SearchingVisualizer.tsx
 * Array visualizer for searching algorithms
 */

import React, { useMemo } from 'react';
import { AlgorithmFrame } from '../../types/AlgorithmFrame';

interface SearchingVisualizerProps {
  frame: AlgorithmFrame | null;
  width?: number;
}

export const SearchingVisualizer: React.FC<SearchingVisualizerProps> = ({
  frame,
  width = 800,
}) => {
  if (!frame) {
    return (
      <div className="w-full h-80 dark:bg-gray-900 bg-white rounded-lg flex items-center justify-center border dark:border-gray-700 border-gray-200 p-8">
        <p className="dark:text-gray-400 text-gray-500">No animation data</p>
      </div>
    );
  }

  const { array, highlight } = frame;
  const arrayLength = array.length;

  const cellWidth = useMemo(() => {
    return Math.max(30, Math.floor((width - 40) / arrayLength));
  }, [width, arrayLength]);

  const cellHeight = 60;
  const maxValue = Math.max(...array, 1);

  const getRowClass = (index: number): string => {
    if (highlight.sorted.includes(index)) return 'bg-green-600';
    if (highlight.swapping.includes(index)) return 'bg-red-500';
    if (highlight.comparing.includes(index)) return 'bg-yellow-400';
    return 'bg-indigo-500';
  };

  return (
    <div className="flex flex-col gap-4 h-full w-full dark:bg-gray-900 bg-white rounded-lg p-6 flex-1 items-center justify-center transition-colors">
      <div className="flex gap-1 items-end justify-center flex-wrap dark:bg-gray-950 bg-gray-50 rounded p-4 w-full h-full min-h-[300px] border dark:border-gray-700 border-gray-300 transition-colors">
        {array.map((value, index) => {
          const heightPercent = (value / maxValue) * 100;
          return (
            <div
              key={index}
              className={`flex flex-col items-center justify-end rounded transition-all ${getRowClass(index)}`}
              style={{
                width: `${cellWidth}px`,
                height: `${Math.max(20, (heightPercent / 100) * cellHeight)}px`,
              }}
            >
              <span className="text-xs font-bold text-white mb-1">{value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SearchingVisualizer;
