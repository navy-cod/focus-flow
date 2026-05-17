import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassPanel } from '../components/common/GlassPanel';
import { Button } from '../components/common/Button';
import { Globe, Lock, X } from 'lucide-react';
import { groupsApi } from '../services/api';

const subjects = [
  'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science',
  'Literature', 'History', 'Economics', 'Psychology', 'Engineering'
];

export const CreateGroup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    subject: '',
    isPublic: true,
  });
  const [selectedChips, setSelectedChips] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.subject) return;
    
    setLoading(true);
    try {
      const response = await groupsApi.createGroup({
        ...formData,
        tags: selectedChips,
      });
      
      if (response.data.success) {
        navigate(`/groups/${response.data.data.id}`);
      }
    } catch (error) {
      console.error('Failed to create group:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const toggleChip = (subject) => {
    setFormData({ ...formData, subject });
  };
  
  return (
    <div className="max-w-2xl mx-auto p-4 md:p-6">
      <GlassPanel className="p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold mb-6">Create New Group</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Group Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Calculus Study Group"
              className="w-full bg-surface rounded-lg px-4 py-2 focus:outline-none focus:border-primary/30 border border-primary/10"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Description (Optional)</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="What will this group focus on?"
              rows="3"
              className="w-full bg-surface rounded-lg px-4 py-2 focus:outline-none focus:border-primary/30 border border-primary/10 resize-none"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-3">Subject</label>
            <div className="flex flex-wrap gap-2">
              {subjects.map((subject) => (
                <button
                  key={subject}
                  type="button"
                  onClick={() => toggleChip(subject)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all duration-200 ${
                    formData.subject === subject
                      ? 'bg-primary text-background'
                      : 'bg-surface border border-primary/20 text-gray-300 hover:border-primary/40'
                  }`}
                >
                  {subject}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-3">Privacy Level</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, isPublic: true })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  formData.isPublic
                    ? 'border-primary bg-primary/10'
                    : 'border-primary/10 hover:border-primary/30'
                }`}
              >
                <Globe size={24} className={`mx-auto mb-2 ${formData.isPublic ? 'text-primary' : 'text-gray-500'}`} />
                <p className="font-medium">Public</p>
                <p className="text-xs text-gray-400 mt-1">Anyone can find and join</p>
              </button>
              
              <button
                type="button"
                onClick={() => setFormData({ ...formData, isPublic: false })}
                className={`p-4 rounded-xl border-2 transition-all ${
                  !formData.isPublic
                    ? 'border-primary bg-primary/10'
                    : 'border-primary/10 hover:border-primary/30'
                }`}
              >
                <Lock size={24} className={`mx-auto mb-2 ${!formData.isPublic ? 'text-primary' : 'text-gray-500'}`} />
                <p className="font-medium">Private</p>
                <p className="text-xs text-gray-400 mt-1">Invitation only</p>
              </button>
            </div>
          </div>
          
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => navigate('/groups')}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={loading || !formData.name || !formData.subject}
            >
              {loading ? 'Creating...' : 'Create Group'}
            </Button>
          </div>
        </form>
      </GlassPanel>
    </div>
  );
};