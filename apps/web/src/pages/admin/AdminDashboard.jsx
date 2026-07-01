
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Server, FileText, Users, MapPin, Activity, 
  MessageSquare, HelpCircle, Briefcase, Settings, 
  ChevronRight, AlertCircle, Loader2
} from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';
import { useAdminAuth } from '@/contexts/AdminAuthContext.jsx';

export default function AdminDashboard() {
  const { currentAdmin } = useAdminAuth();
  const [stats, setStats] = useState({ services: 0, posts: 0, locations: 0, team: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [servicesRes, postsRes, locationsRes, teamRes] = await Promise.all([
          pb.collection('services').getList(1, 1, { $autoCancel: false }),
          pb.collection('blog_posts').getList(1, 1, { $autoCancel: false }),
          pb.collection('locations').getList(1, 1, { $autoCancel: false }),
          pb.collection('team_members').getList(1, 1, { $autoCancel: false })
        ]);
        
        setStats({
          services: servicesRes.totalItems,
          posts: postsRes.totalItems,
          locations: locationsRes.totalItems,
          team: teamRes.totalItems
        });
      } catch (err) {
        console.error('Failed to fetch dashboard stats:', err);
        setError('Could not load current statistics. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Services', value: stats.services, icon: Server, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/20' },
    { label: 'Blog Posts', value: stats.posts, icon: FileText, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/20' },
    { label: 'Locations', value: stats.locations, icon: MapPin, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-900/20' },
    { label: 'Team Members', value: stats.team, icon: Users, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-900/20' },
  ];

  const quickLinks = [
    { name: 'Services', path: '/admin/services', icon: Server },
    { name: 'Blog Posts', path: '/admin/blog', icon: FileText },
    { name: 'Locations', path: '/admin/locations', icon: MapPin },
    { name: 'Team Members', path: '/admin/team', icon: Users },
    { name: 'Testimonials', path: '/admin/testimonials', icon: MessageSquare },
    { name: 'FAQ', path: '/admin/faq', icon: HelpCircle },
    { name: 'Industries', path: '/admin/industries', icon: Briefcase },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
    { name: 'Activity Log', path: '/admin/activity', icon: Activity },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold font-['Poppins'] tracking-tight">
          Welcome back, {currentAdmin?.name || 'Admin'}
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Here is your platform overview for today.
        </p>
      </div>

      {/* Error State */}
      {error && (
        <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-center gap-3 text-destructive">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="font-medium">{error}</p>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-[hsl(var(--card))] border border-[hsl(var(--admin-border))] rounded-2xl p-6 shadow-sm hover-lift flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
              <div className="text-3xl font-bold">
                {loading ? <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" /> : stat.value}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lower Dashboard Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Navigation / Quick Links Grid */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold font-['Poppins']">Platform Management</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {quickLinks.map((link, idx) => (
              <Link 
                key={idx} 
                to={link.path} 
                className="group flex items-center justify-between p-4 bg-[hsl(var(--card))] border border-[hsl(var(--admin-border))] rounded-xl hover:border-[hsl(var(--admin-accent))] hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[hsl(var(--admin-bg))] flex items-center justify-center group-hover:bg-[hsl(var(--admin-accent))]/10 transition-colors">
                    <link.icon className="w-5 h-5 text-muted-foreground group-hover:text-[hsl(var(--admin-accent))] transition-colors" />
                  </div>
                  <span className="font-semibold">{link.name}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-[hsl(var(--admin-accent))] transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Activity Mini-Feed */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold font-['Poppins']">Recent Activity</h2>
          <div className="bg-[hsl(var(--card))] border border-[hsl(var(--admin-border))] rounded-xl p-6 shadow-sm h-[calc(100%-2.5rem)] flex flex-col">
            <div className="flex-1 flex flex-col items-center justify-center py-10 text-muted-foreground text-center">
              <div className="w-16 h-16 rounded-full bg-[hsl(var(--admin-bg))] flex items-center justify-center mb-4">
                <Activity className="w-8 h-8 opacity-40" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">Activity Log Enabled</h3>
              <p className="text-sm px-4">All administrative actions are being tracked securely.</p>
              
              <Link to="/admin/activity" className="mt-6 admin-btn admin-btn-secondary">
                View Full Log
              </Link>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
