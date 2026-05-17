import React from 'react';
import { GlassPanel } from '../common/GlassPanel';
import { TrendingUp } from 'lucide-react';

export const WeeklyFocus = ({ data = [65, 72, 80, 78, 85, 88, 92] }) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const maxValue = Math.max(...data);
  
  return (
    <GlassPanel className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Weekly Focus</h3>
        <div className="flex items-center gap-1 text-primary">
          <TrendingUp size={16} />
          <span className="text-sm">+12%</span>
        </div>
      </div>
      
      <div className="flex items-end justify-between gap-2 h-48">
        {data.map((value, index) => (
          <div key={index} className="flex-1 flex flex-col items-center gap-2">
            <div
              className="w-full bg-primary/20 rounded-t-lg transition-all duration-300 hover:bg-primary/40"
              style={{ height: `${(value / maxValue) * 120}px` }}
            />
            <span className="text-xs text-gray-400">{days[index]}</span>
            <span className="text-xs font-medium">{value}%</span>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
};