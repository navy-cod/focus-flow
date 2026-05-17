import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Plus } from 'lucide-react';
import { GlassPanel } from '../common/GlassPanel';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Home' },
  { path: '/groups', icon: Users, label: 'Groups' },
  { path: '/create-group', icon: Plus, label: 'Create' },
];

export const BottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
      <GlassPanel className="rounded-t-2xl px-4 py-2">
        <div className="flex justify-around items-center">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'text-primary'
                    : 'text-gray-400 hover:text-white'
                }`
              }
            >
              <item.icon size={22} />
              <span className="text-xs">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </GlassPanel>
    </div>
  );
};