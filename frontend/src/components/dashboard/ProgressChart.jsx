import React from 'react';
import { GlassPanel } from '../common/GlassPanel';

export const ProgressChart = ({ completed, total, size = 120 }) => {
  const percentage = total === 0 ? 0 : (completed / total) * 100;
  const radius = size / 2 - 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <GlassPanel className="p-6 flex flex-col items-center">
      <div className="relative">
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(125, 211, 252, 0.1)"
            strokeWidth="8"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold">{Math.round(percentage)}%</span>
        </div>
      </div>
      <div className="text-center mt-4">
        <p className="text-3xl font-bold">{completed}/{total}</p>
        <p className="text-gray-400 text-sm">Tasks Completed</p>
      </div>
    </GlassPanel>
  );
};