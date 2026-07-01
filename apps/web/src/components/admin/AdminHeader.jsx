
import React from 'react';
import { Menu, Bell, User } from 'lucide-react';
import { useAdminAuth } from '@/contexts/AdminAuthContext.jsx';

export default function AdminHeader({ toggleSidebar }) {
  const { currentAdmin } = useAdminAuth();

  return (
    <header className="h-16 bg-[hsl(var(--admin-header))] border-b border-[hsl(var(--admin-border))] flex items-center justify-between px-4 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          className="p-2 rounded-md lg:hidden text-[hsl(var(--foreground))] hover:bg-[hsl(var(--admin-bg))]"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-[hsl(var(--admin-bg))] relative text-[hsl(var(--foreground))]">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-[hsl(var(--admin-border))]">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold leading-none">{currentAdmin?.name || 'Admin User'}</p>
            <p className="text-xs text-muted-foreground mt-1 capitalize">{currentAdmin?.role}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-[hsl(var(--admin-accent))] flex items-center justify-center text-white">
            <User className="w-4 h-4" />
          </div>
        </div>
      </div>
    </header>
  );
}
