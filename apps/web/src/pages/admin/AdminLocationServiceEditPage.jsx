
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient.js';
import { toast } from 'sonner';
import { Save } from 'lucide-react';

export default function AdminLocationServiceEditPage() {
  const { locationId, serviceId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ description: '', status: 'draft' });

  useEffect(() => {
    pb.collection('location_services').getOne(serviceId, { $autoCancel: false }).then(setFormData);
  }, [serviceId]);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await pb.collection('location_services').update(serviceId, formData, { $autoCancel: false });
      toast.success('Saved');
      navigate(`/admin/locations/${locationId}/services`);
    } catch (err) { toast.error('Failed'); }
  };

  return (
    <form onSubmit={handleSave} className="max-w-2xl bg-[hsl(var(--card))] p-6 rounded-xl border border-[hsl(var(--admin-border))] space-y-4">
      <h1 className="text-xl font-bold border-b border-[hsl(var(--admin-border))] pb-4">Edit Location Service</h1>
      <div><label className="admin-label">Description Override</label><textarea className="admin-input min-h-[100px]" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} /></div>
      <div><label className="admin-label">Status</label><select className="admin-input" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}><option value="draft">Draft</option><option value="published">Published</option></select></div>
      <button type="submit" className="admin-btn admin-btn-primary"><Save className="w-4 h-4 mr-2"/> Save</button>
    </form>
  );
}
