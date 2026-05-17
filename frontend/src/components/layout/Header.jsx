import React from 'react';
import { Menu, Search, Bell, User, LogOut } from 'lucide-react';
import { GlassPanel } from '../common/GlassPanel';
import { useAuthStore } from '../../store/authStore';
import { useNavigate } from 'react-router-dom';

export const Header = ({ onMenuClick }) => {
  const { logout } = useAuthStore();
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <GlassPanel className="px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden text-primary hover:text-primary/80 transition-colors"
          >
            <Menu size={24} />
          </button>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-tertiary bg-clip-text text-transparent">
            Focus Flow
          </h1>
        </div>

        <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search tasks, groups, exams..."
              className="w-full bg-surface/50 border border-primary/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/30 transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative">
            <Bell size={20} className="text-gray-400 hover:text-primary transition-colors" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
          </button>
          
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center hover:bg-primary/30 transition-colors"
            >
              <User size={18} className="text-primary" />
            </button>
            
            {showProfileMenu && (
              <div className="absolute right-0 top-10 mt-2 w-48">
                <GlassPanel className="py-2">
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm text-red-400 hover:bg-red-400/10 flex items-center gap-2 transition-colors"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </GlassPanel>
              </div>
            )}
          </div>
        </div>
      </GlassPanel>
    </header>
  );
};