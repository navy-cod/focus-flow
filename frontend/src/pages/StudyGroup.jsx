import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { GlassPanel } from '../components/common/GlassPanel';
import { Button } from '../components/common/Button';
import { groupsApi } from '../services/api';
import { io } from 'socket.io-client';
import { 
  Video, 
  FileText, 
  Video as VideoIcon, 
  Link as LinkIcon,
  Send,
  Calendar,
  CheckCircle,
  Circle,
  Paperclip,
  MessageSquare
} from 'lucide-react';
import { format } from 'date-fns';

export const StudyGroup = () => {
  const { groupId } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [resources, setResources] = useState([]);
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showResourceModal, setShowResourceModal] = useState(false);
  const [newResource, setNewResource] = useState({ title: '', type: 'link', url: '' });
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);
  
  useEffect(() => {
    loadGroupDetails();
    
    socketRef.current = io(import.meta.env.VITE_API_URL || '', {
      auth: { token: document.cookie },
    });
    
    socketRef.current.emit('join-group', groupId);
    
    socketRef.current.on('new-message', (message) => {
      setMessages(prev => [message, ...prev]);
    });
    
    return () => {
      socketRef.current?.disconnect();
    };
  }, [groupId]);
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const loadGroupDetails = async () => {
    try {
      const response = await groupsApi.getGroupDetails(groupId);
      if (response.data.success) {
        const data = response.data.data;
        setGroup(data);
        setMessages(data.messages || []);
        setResources(data.resources || []);
        setMilestones(data.milestones || []);
      }
    } catch (error) {
      console.error('Failed to load group:', error);
      navigate('/groups');
    } finally {
      setLoading(false);
    }
  };
  
  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    const messageData = {
      content: newMessage,
      groupId,
      userId: 'current-user',
      createdAt: new Date().toISOString(),
    };
    
    socketRef.current.emit('send-message', messageData);
    setNewMessage('');
  };
  
  const handleAddResource = async () => {
    try {
      await groupsApi.addResource(groupId, newResource);
      setShowResourceModal(false);
      setNewResource({ title: '', type: 'link', url: '' });
      loadGroupDetails();
    } catch (error) {
      console.error('Failed to add resource:', error);
    }
  };
  
  const getResourceIcon = (type) => {
    switch (type) {
      case 'pdf': return <FileText size={18} />;
      case 'video': return <VideoIcon size={18} />;
      default: return <LinkIcon size={18} />;
    }
  };
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  
  if (!group) return null;
  
  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">{group.name}</h1>
          <p className="text-gray-400 mt-1">{group.subject}</p>
        </div>
        <Button>
          <Video size={18} className="mr-2" />
          Join Video Session
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <GlassPanel className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <MessageSquare size={18} className="text-primary" />
                Group Chat
              </h3>
              <span className="text-xs text-gray-400">{messages.length} messages</span>
            </div>
            
            <div className="h-96 overflow-y-auto mb-4 space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.userId === 'current-user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] p-3 rounded-lg ${
                      message.userId === 'current-user'
                        ? 'bg-primary/20 text-primary'
                        : 'bg-white/5 text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium">{message.user?.name || 'User'}</span>
                      <span className="text-xs text-gray-500">
                        {format(new Date(message.createdAt), 'HH:mm')}
                      </span>
                    </div>
                    <p className="text-sm">{message.content}</p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            
            <div className="flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-surface rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-primary/30 border border-primary/10"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <Button size="sm" onClick={handleSendMessage}>
                <Send size={16} />
              </Button>
            </div>
          </GlassPanel>
          
          <GlassPanel className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Resources</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowResourceModal(true)}>
                <Paperclip size={14} className="mr-1" />
                Add Resource
              </Button>
            </div>
            
            <div className="space-y-2">
              {resources.map((resource) => (
                <a
                  key={resource.id}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  {getResourceIcon(resource.type)}
                  <div className="flex-1">
                    <p className="text-sm font-medium">{resource.title}</p>
                    <p className="text-xs text-gray-500">{resource.type.toUpperCase()}</p>
                  </div>
                </a>
              ))}
              {resources.length === 0 && (
                <p className="text-gray-400 text-center py-8">No resources shared yet</p>
              )}
            </div>
          </GlassPanel>
        </div>
        
        <div>
          <GlassPanel className="p-6">
            <h3 className="text-lg font-semibold mb-4">Milestones</h3>
            <div className="space-y-4">
              {milestones.map((milestone) => (
                <div key={milestone.id} className="flex gap-3">
                  {milestone.completed ? (
                    <CheckCircle size={20} className="text-green-400 flex-shrink-0" />
                  ) : (
                    <Circle size={20} className="text-gray-500 flex-shrink-0" />
                  )}
                  <div>
                    <p className="text-sm font-medium">{milestone.title}</p>
                    {milestone.description && (
                      <p className="text-xs text-gray-400 mt-1">{milestone.description}</p>
                    )}
                    <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                      <Calendar size={12} />
                      <span>{format(new Date(milestone.dueDate), 'MMM dd, yyyy')}</span>
                    </div>
                  </div>
                </div>
              ))}
              {milestones.length === 0 && (
                <p className="text-gray-400 text-center py-8">No milestones set yet</p>
              )}
            </div>
          </GlassPanel>
          
          <GlassPanel className="p-6 mt-6">
            <h3 className="text-lg font-semibold mb-3">Members</h3>
            <div className="space-y-2">
              {group.members?.map((member) => (
                <div key={member.id} className="flex items-center gap-3 p-2 rounded-lg">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium">
                      {member.user?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm">{member.user?.name}</p>
                    <p className="text-xs text-gray-500">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassPanel>
        </div>
      </div>
      
      {showResourceModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <GlassPanel className="max-w-md w-full p-6">
            <h3 className="text-xl font-semibold mb-4">Add Resource</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={newResource.title}
                onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
                className="w-full bg-surface rounded-lg px-4 py-2 focus:outline-none focus:border-primary/30 border border-primary/10"
              />
              <select
                value={newResource.type}
                onChange={(e) => setNewResource({ ...newResource, type: e.target.value })}
                className="w-full bg-surface rounded-lg px-4 py-2 focus:outline-none focus:border-primary/30 border border-primary/10"
              >
                <option value="link">Link</option>
                <option value="pdf">PDF</option>
                <option value="video">Video</option>
              </select>
              <input
                type="url"
                placeholder="URL"
                value={newResource.url}
                onChange={(e) => setNewResource({ ...newResource, url: e.target.value })}
                className="w-full bg-surface rounded-lg px-4 py-2 focus:outline-none focus:border-primary/30 border border-primary/10"
              />
              <div className="flex gap-3 pt-4">
                <Button variant="secondary" className="flex-1" onClick={() => setShowResourceModal(false)}>
                  Cancel
                </Button>
                <Button className="flex-1" onClick={handleAddResource}>
                  Add
                </Button>
              </div>
            </div>
          </GlassPanel>
        </div>
      )}
    </div>
  );
};