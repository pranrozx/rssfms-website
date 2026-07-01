
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient.js';
import { toast } from 'sonner';
import { Save, ArrowLeft } from 'lucide-react';
import RichTextEditor from '@/components/admin/RichTextEditor.jsx';
import ImageUploadComponent from '@/components/admin/ImageUploadComponent.jsx';

export default function AdminServiceEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [heroImageFile, setHeroImageFile] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '', slug: '', description: '', status: 'draft', benefits: [], features: []
  });

  useEffect(() => {
    if (isEditing) {
      pb.collection('services').getOne(id, { $autoCancel: false })
        .then(record => {
          setFormData(record);
          setLoading(false);
        })
        .catch(() => {
          toast.error('Failed to load service');
          navigate('/admin/services');
        });
    }
  }, [id, navigate, isEditing]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('slug', formData.slug);
      data.append('description', formData.description);
      data.append('status', formData.status);
      
      if (heroImageFile) data.append('hero_image', heroImageFile);

      if (isEditing) {
        await pb.collection('services').update(id, data, { $autoCancel: false });
        toast.success('Service updated');
      } else {
        await pb.collection('services').create(data, { $autoCancel: false });
        toast.success('Service created');
        navigate('/admin/services');
      }
    } catch (err) {
      toast.error('Failed to save service');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate('/admin/services')} className="p-2 border border-[hsl(var(--admin-border))] rounded-md hover:bg-[hsl(var(--admin-bg))] bg-[hsl(var(--card))]">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold font-['Poppins']">{isEditing ? 'Edit Service' : 'Create Service'}</h1>
      </div>

      <form onSubmit={handleSave} className="bg-[hsl(var(--card))] border border-[hsl(var(--admin-border))] rounded-xl p-6 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="admin-label">Service Name</label>
            <input required type="text" name="name" value={formData.name} onChange={handleChange} className="admin-input" />
          </div>
          <div>
            <label className="admin-label">URL Slug</label>
            <input required type="text" name="slug" value={formData.slug} onChange={handleChange} className="admin-input" />
          </div>
        </div>

        <div>
          <label className="admin-label">Short Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} className="admin-input min-h-[100px]" />
        </div>

        <div>
          <ImageUploadComponent 
            label="Hero Image" 
            currentImage={formData.hero_image} 
            record={formData}
            onImageSelect={setHeroImageFile}
          />
        </div>

        <div>
          <label className="admin-label">Status</label>
          <select name="status" value={formData.status} onChange={handleChange} className="admin-input max-w-xs">
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>

        <div className="pt-4 border-t border-[hsl(var(--admin-border))] flex justify-end">
          <button type="submit" disabled={saving} className="admin-btn admin-btn-primary flex items-center gap-2">
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Service'}
          </button>
        </div>
      </form>
    </div>
  );
}
