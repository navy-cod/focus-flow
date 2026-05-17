import React, { useState, useEffect } from 'react';
import { GlassPanel } from '../components/common/GlassPanel';
import { Button } from '../components/common/Button';
import { ProgressChart } from '../components/dashboard/ProgressChart';
import { WeeklyFocus } from '../components/dashboard/WeeklyFocus';
import { ExamList } from '../components/dashboard/ExamList';
import { CheckSquare, Plus } from 'lucide-react';
import { groupsApi } from '../services/api';

export const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [exams, setExams] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showAddTask, setShowAddTask] = useState(false);
  
  useEffect(() => {
    loadTasks();
    loadExams();
  }, []);
  
  const loadTasks = async () => {
    try {
      const response = await groupsApi.getTasks();
      if (response.data.success) {
        setTasks(response.data.data);
      }
    } catch (error) {
      console.error('Failed to load tasks:', error);
    }
  };
  
  const loadExams = async () => {
    try {
      const response = await groupsApi.getExams();
      if (response.data.success) {
        setExams(response.data.data);
      }
    } catch (error) {
      console.error('Failed to load exams:', error);
    }
  };
  
  const handleAddTask = async () => {
    if (!newTaskTitle.trim()) return;
    
    try {
      const response = await groupsApi.createTask({
        title: newTaskTitle,
        priority: 'medium',
      });
      
      if (response.data.success) {
        setTasks([response.data.data, ...tasks]);
        setNewTaskTitle('');
        setShowAddTask(false);
      }
    } catch (error) {
      console.error('Failed to add task:', error);
    }
  };
  
  const handleToggleTask = async (taskId, completed) => {
    try {
      await groupsApi.updateTask(taskId, { completed: !completed });
      setTasks(tasks.map(task => 
        task.id === taskId ? { ...task, completed: !completed } : task
      ));
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };
  
  const completedTasks = tasks.filter(t => t.completed).length;
  
  const weeklyStats = [65, 72, 80, 78, 85, 88, 92];
  
  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <ProgressChart completed={completedTasks} total={tasks.length || 1} />
        <div className="lg:col-span-2">
          <WeeklyFocus data={weeklyStats} />
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassPanel className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CheckSquare size={20} className="text-primary" />
              <h3 className="text-lg font-semibold">Today's Tasks</h3>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setShowAddTask(!showAddTask)}>
              <Plus size={16} className="mr-1" />
              Add Task
            </Button>
          </div>
          
          {showAddTask && (
            <div className="mb-4 flex gap-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Task title..."
                className="flex-1 bg-surface rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/30 border border-primary/10"
                onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
              />
              <Button size="sm" onClick={handleAddTask}>Add</Button>
            </div>
          )}
          
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {tasks.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No tasks yet. Add one above!</p>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                  onClick={() => handleToggleTask(task.id, task.completed)}
                >
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                    task.completed 
                      ? 'bg-primary border-primary' 
                      : 'border-gray-400 hover:border-primary'
                  }`}>
                    {task.completed && <CheckSquare size={12} className="text-background" />}
                  </div>
                  <span className={`flex-1 ${task.completed ? 'line-through text-gray-500' : ''}`}>
                    {task.title}
                  </span>
                  {task.priority === 'high' && (
                    <span className="text-xs px-2 py-1 rounded bg-red-400/10 text-red-400">High</span>
                  )}
                </div>
              ))
            )}
          </div>
        </GlassPanel>
        
        <ExamList exams={exams} />
      </div>
    </div>
  );
};