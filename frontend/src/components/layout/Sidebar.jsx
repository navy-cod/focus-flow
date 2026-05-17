import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Plus, X } from 'lucide-react';
import { GlassPanel } from '../common/GlassPanel';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/groups', icon: Users, label: 'Groups' },
];

export const Sidebar = ({ isOpen, onClose }) => {
  const sidebarContent = (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-primary/10 flex justify-between items-center lg:hidden">
        <h2 className="font-semibold">Menu</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-white">
          <X size={20} />
        </button>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => window.innerWidth < 1024 && onClose()}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
        
        <NavLink
          to="/create-group"
          onClick={() => window.innerWidth < 1024 && onClose()}
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 mt-4 ${
              isActive
                ? 'bg-primary/20 text-primary border border-primary/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`
          }
        >
          <Plus size={20} />
          <span>Create Group</span>
        </NavLink>
      </nav>
    </div>
  );

  return (
    <>
      <AnimatePresence>
        {isOpen && window.innerWidth < 1024 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>
      
      <aside
        className={`
          fixed left-0 top-16 h-[calc(100vh-4rem)] z-40 transition-transform duration-300
          lg:translate-x-0 lg:w-64
          ${isOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'}
        `}
      >
        <GlassPanel className="h-full rounded-none lg:rounded-r-2xl overflow-y-auto">
          {sidebarContent}
        </GlassPanel>
      </aside>
    </>
  );
};