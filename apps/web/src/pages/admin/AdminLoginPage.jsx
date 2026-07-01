
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext.jsx';
import { Shield, AlertCircle, Loader } from 'lucide-react';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  const { login, isAuthenticated } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // If already authenticated, redirect away from login
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    
    try {
      await login(email, password);
      const from = location.state?.from?.pathname || '/admin/dashboard';
      navigate(from, { replace: true });
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--admin-bg))] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[hsl(var(--card))] rounded-2xl shadow-xl border border-[hsl(var(--admin-border))] p-8 overflow-hidden relative">
        {/* Subtle decorative background element */}
        <div className="absolute top-0 left-0 w-full h-1 bg-[hsl(var(--admin-accent))]"></div>
        
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-[hsl(var(--admin-accent))]/10 rounded-full flex items-center justify-center mb-4">
            <Shield className="w-8 h-8 text-[hsl(var(--admin-accent))]" />
          </div>
          <h1 className="text-2xl font-bold font-['Poppins'] text-center">Admin Portal</h1>
          <p className="text-sm text-muted-foreground mt-1">Sign in to manage the platform</p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 flex items-start gap-3 text-destructive">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p className="text-sm font-medium">{errorMsg}</p>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1.5">
            <label htmlFor="email" className="admin-label">Email Address</label>
            <input 
              id="email"
              type="email" 
              required
              className="admin-input" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              disabled={loading}
              autoComplete="email"
            />
          </div>
          
          <div className="space-y-1.5">
            <label htmlFor="password" className="admin-label">Password</label>
            <input 
              id="password"
              type="password" 
              required
              className="admin-input" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              disabled={loading}
              autoComplete="current-password"
            />
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input 
                type="checkbox" 
                className="rounded border-[hsl(var(--admin-border))] text-[hsl(var(--admin-accent))] focus:ring-[hsl(var(--admin-accent))]" 
                disabled={loading}
              />
              <span className="text-muted-foreground group-hover:text-foreground transition-colors">Remember me</span>
            </label>
            <a href="#" className="text-[hsl(var(--admin-accent))] hover:underline font-medium">Forgot password?</a>
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full admin-btn admin-btn-primary h-12 mt-2 text-base font-semibold shadow-sm"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader className="w-5 h-5 animate-spin" /> Authenticating...
              </span>
            ) : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
