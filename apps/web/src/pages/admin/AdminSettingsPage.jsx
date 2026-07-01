
import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import { Save } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    siteName: 'RSSFMS',
    contactEmail: 'contact@rssfms.com',
    phoneNumber: '+91 99999 99999'
  });

  const handleSave = (e) => {
    e.preventDefault();
    // Dummy save for demonstration
    toast.success('Settings saved successfully');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Platform Settings</h1>
      
      <form onSubmit={handleSave} className="bg-[hsl(var(--card))] border border-[hsl(var(--admin-border))] rounded-xl p-6 space-y-6">
        <h2 className="text-lg font-bold border-b border-[hsl(var(--admin-border))] pb-2">General Info</h2>
        <div><label className="admin-label">Site Name</label><input className="admin-input" value={settings.siteName} onChange={e => setSettings({...settings, siteName: e.target.value})} /></div>
        <div><label className="admin-label">Contact Email</label><input type="email" className="admin-input" value={settings.contactEmail} onChange={e => setSettings({...settings, contactEmail: e.target.value})} /></div>
        <div><label className="admin-label">Phone Number</label><input className="admin-input" value={settings.phoneNumber} onChange={e => setSettings({...settings, phoneNumber: e.target.value})} /></div>
        <button type="submit" className="admin-btn admin-btn-primary"><Save className="w-4 h-4 mr-2"/> Save Settings</button>
      </form>
    </div>
  );
}
