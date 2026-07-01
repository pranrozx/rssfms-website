
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Server, MapPin, FileText, Briefcase, 
  Users, MessageSquare, HelpCircle, FileCheck, Image as ImageIcon, 
  Activity, Settings, LogOut, X
} from 'lucide-react';
import { useAdminAuth } from '@/contexts/AdminAuthContext.jsx';

const navItems = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Services', path: '/admin/services', icon: Server },
  { name: 'Locations', path: '/admin/locations', icon: MapPin },
  { name: 'Blog Posts', path: '/admin/blog', icon: FileText },
  { name: 'Industries', path: '/admin/industries', icon: Briefcase },
  { name: 'Team', path: '/admin/team', icon: Users },
  { name: 'Testimonials', path: '/admin/testimonials', icon: MessageSquare },
  { name: 'FAQ', path: '/admin/faq', icon: HelpCircle },
  { name: 'Legal Pages', path: '/admin/legal', icon: FileCheck },
  { name: 'Media Library', path: '/admin/media', icon: ImageIcon },
  { name: 'Activity Log', path: '/admin/activity', icon: Activity },
  { name: 'Settings', path: '/admin/settings', icon: Settings },
];

export default function AdminSidebar({ isOpen, setIsOpen }) {
  const { logout } = useAdminAuth();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-screen w-64 bg-[hsl(var(--admin-sidebar))] text-[hsl(var(--admin-sidebar-foreground))] z-50 flex flex-col transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between p-4 border-b border-white/10 h-16 shrink-0">
          <span className="text-xl font-bold font-['Poppins']">RSSFMS Admin</span>
          <button onClick={() => setIsOpen(false)} className="lg:hidden text-white/70 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) => 
                    `flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                      isActive 
                        ? 'bg-[hsl(var(--admin-accent))] text-white' 
                        : 'text-white/70 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-white/10 shrink-0">
          <button 
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-2 text-white/70 hover:text-white hover:bg-white/10 rounded-md transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
