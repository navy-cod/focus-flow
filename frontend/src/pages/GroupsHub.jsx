import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlassPanel } from '../components/common/GlassPanel';
import { Button } from '../components/common/Button';
import { Users, Search, Globe, Lock, UserPlus } from 'lucide-react';
import { groupsApi } from '../services/api';

export const GroupsHub = () => {
  const navigate = useNavigate();
  const [myGroups, setMyGroups] = useState([]);
  const [publicGroups, setPublicGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  
  useEffect(() => {
    loadGroups();
  }, []);
  
  const loadGroups = async () => {
    try {
      const [myResponse, publicResponse] = await Promise.all([
        groupsApi.getUserGroups(),
        groupsApi.getPublicGroups(),
      ]);
      
      if (myResponse.data.success) setMyGroups(myResponse.data.data);
      if (publicResponse.data.success) setPublicGroups(publicResponse.data.data);
    } catch (error) {
      console.error('Failed to load groups:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleJoinGroup = async (groupId) => {
    try {
      await groupsApi.joinGroup(groupId);
      await loadGroups();
    } catch (error) {
      console.error('Failed to join group:', error);
    }
  };
  
  const filteredPublicGroups = publicGroups.filter(group =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    group.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  
  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl md:text-3xl font-bold">Study Groups</h1>
        <Button onClick={() => navigate('/create-group')}>
          <UserPlus size={18} className="mr-2" />
          Create New Group
        </Button>
      </div>
      
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">My Groups</h2>
        {myGroups.length === 0 ? (
          <GlassPanel className="p-8 text-center">
            <Users size={48} className="mx-auto text-gray-500 mb-3" />
            <p className="text-gray-400">You haven't joined any groups yet</p>
            <Button variant="secondary" className="mt-4" onClick={() => document.getElementById('discovery')?.scrollIntoView()}>
              Discover Groups
            </Button>
          </GlassPanel>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myGroups.map((group) => (
              <GlassPanel
                key={group.id}
                className="p-5 cursor-pointer card-hover"
                onClick={() => navigate(`/groups/${group.id}`)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {group.isPublic ? <Globe size={16} className="text-primary" /> : <Lock size={16} className="text-primary" />}
                    <h3 className="font-semibold">{group.name}</h3>
                  </div>
                  <span className="text-xs px-2 py-1 rounded bg-green-400/10 text-green-400">Active</span>
                </div>
                <p className="text-sm text-gray-400 mb-3">{group.subject}</p>
                <p className="text-xs text-gray-500">{group._count?.members || 0} members</p>
              </GlassPanel>
            ))}
          </div>
        )}
      </div>
      
      <div id="discovery">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-3">
          <h2 className="text-xl font-semibold">Discover Communities</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search groups..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-surface rounded-lg border border-primary/10 focus:outline-none focus:border-primary/30 w-full md:w-64"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPublicGroups.map((group) => (
            <GlassPanel key={group.id} className="p-5">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold">{group.name}</h3>
                {group._count?.members > 50 && (
                  <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">Popular</span>
                )}
              </div>
              <p className="text-sm text-gray-400 mb-2">{group.subject}</p>
              <p className="text-xs text-gray-500 mb-4">{group._count?.members || 0} members</p>
              <Button
                size="sm"
                variant="secondary"
                className="w-full"
                onClick={() => handleJoinGroup(group.id)}
              >
                Join Group
              </Button>
            </GlassPanel>
          ))}
        </div>
      </div>
    </div>
  );
};