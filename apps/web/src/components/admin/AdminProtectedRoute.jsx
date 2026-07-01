
import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext.jsx';
import AdminLayout from '@/components/admin/AdminLayout.jsx';
import { Loader } from 'lucide-react';

export default function AdminProtectedRoute({ allowedRoles = [] }) {
  const { currentAdmin, isAuthenticated, isLoading } = useAdminAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[hsl(var(--admin-bg))] flex items-center justify-center">
        <div className="flex flex-col items-center text-muted-foreground">
          <Loader className="w-8 h-8 animate-spin text-[hsl(var(--admin-accent))] mb-4" />
          <p className="text-sm font-medium">Verifying session...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(currentAdmin?.role)) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}
