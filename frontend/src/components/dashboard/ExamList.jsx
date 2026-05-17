import React from 'react';
import { GlassPanel } from '../common/GlassPanel';
import { Calendar, AlertCircle } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';

export const ExamList = ({ exams = [] }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-400 bg-red-400/10';
      case 'medium': return 'text-yellow-400 bg-yellow-400/10';
      default: return 'text-green-400 bg-green-400/10';
    }
  };
  
  const getDaysLeft = (date) => {
    const days = differenceInDays(new Date(date), new Date());
    if (days < 0) return 'Past due';
    if (days === 0) return 'Today';
    return `${days} days left`;
  };
  
  return (
    <GlassPanel className="p-6">
      <h3 className="text-lg font-semibold mb-4">Upcoming Exams</h3>
      
      <div className="space-y-3">
        {exams.map((exam) => (
          <div
            key={exam.id}
            className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${getPriorityColor(exam.priority)}`} />
              <div>
                <p className="font-medium">{exam.title}</p>
                <p className="text-sm text-gray-400">{exam.subject}</p>
              </div>
            </div>
            
            <div className="text-right">
              <div className="flex items-center gap-1 text-sm text-gray-400">
                <Calendar size={14} />
                <span>{format(new Date(exam.date), 'MMM dd')}</span>
              </div>
              <p className="text-xs text-primary mt-1">{getDaysLeft(exam.date)}</p>
            </div>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
};