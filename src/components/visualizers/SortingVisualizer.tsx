/**
 * SortingVisualizer.tsx
 * SVG-based bar chart visualizer for sorting algorithms
 */

import React, { useMemo } from 'react';
import { AlgorithmFrame } from '../../types/AlgorithmFrame';

interface SortingVisualizerProps {
  frame: AlgorithmFrame | null;
  height?: number;
  width?: number;
  showLabels?: boolean;
}

export const SortingVisualizer: React.FC<SortingVisualizerProps> = ({
  frame,
  height = 300,
  width = 800,
  showLabels = true,
}) => {
  if (!frame) {
    return (
      <div className="w-full h-80 dark:bg-gray-900 bg-white rounded-lg flex items-center justify-center border dark:border-gray-700 border-gray-200">
        <p className="dark:text-gray-400 text-gray-500">No animation data</p>
      </div>
    );
  }

  const { array, highlight } = frame;
  const arrayLength = array.length;

  const barWidth = useMemo(() => {
    return Math.max(2, Math.floor((width - 40) / arrayLength));
  }, [width, arrayLength]);

  const maxValue = Math.max(...array, 1);

  const getBarClass = (index: number): string => {
    if (highlight.sorted.includes(index)) return 'bar-sorted';
    if (highlight.swapping.includes(index)) return 'bar-swapping';
    if (highlight.comparing.includes(index)) return 'bar-comparing';
    return 'bar-default';
  };

  return (
    <div className="flex flex-col gap-4 h-full w-full dark:bg-gray-900 bg-white rounded-lg p-6 flex-1 items-center justify-center transition-colors">
      <svg
        width={width}
        height={height}
        className="dark:bg-gray-950 bg-gray-50 rounded border dark:border-gray-700 border-gray-300 w-full h-full min-h-[300px] transition-colors"
        preserveAspectRatio="xMidYMid meet"
        viewBox={`0 0 ${width} ${height}`}
      >
        {/* Y-axis */}
        <line
          x1="30"
          y1="20"
          x2="30"
          y2={height - 20}
          className="stroke-gray-300 dark:stroke-gray-600"
          strokeWidth="2"
        />

        {/* X-axis */}
        <line
          x1="30"
          y1={height - 20}
          x2={width - 10}
          y2={height - 20}
          className="stroke-gray-300 dark:stroke-gray-600"
          strokeWidth="2"
        />

        {/* Grid lines and labels */}
        {[0, 25, 50, 75, 100].map((percent) => {
          const y = height - 20 - (height - 40) * (percent / 100);
          return (
            <g key={`grid-${percent}`}>
              <line
                x1="25"
                y1={y}
                x2={width - 10}
                y2={y}
                className="stroke-gray-200 dark:stroke-gray-800"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
              <text
                x="20"
                y={y + 4}
                fontSize="10"
                className="fill-gray-500 dark:fill-gray-400"
                textAnchor="end"
              >
                {percent}%
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {array.map((value, index) => {
          const barHeight = ((value / maxValue) * (height - 40)) || 5;
          const barX = 30 + index * (barWidth + 1);
          const barY = height - 20 - barHeight;

          return (
            <g key={`bar-${index}`}>
              <rect
                x={barX}
                y={barY}
                width={barWidth}
                height={barHeight}
                className={getBarClass(index)}
                rx="2"
              />
              {showLabels && arrayLength <= 30 && (
                <text
                  x={barX + barWidth / 2}
                  y={height - 5}
                  className="bar-label"
                  textAnchor="middle"
                  fontSize="10"
                >
                  {value}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default SortingVisualizer;
