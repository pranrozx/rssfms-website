
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient.js';
import { toast } from 'sonner';
import { Save, ArrowLeft } from 'lucide-react';
import RichTextEditor from '@/components/admin/RichTextEditor.jsx';
import ImageUploadComponent from '@/components/admin/ImageUploadComponent.jsx';

export default function AdminBlogEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const [formData, setFormData] = useState({ title: '', slug: '', content: '', author: '', status: 'draft' });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (isEditing) pb.collection('blog_posts').getOne(id, { $autoCancel: false }).then(setFormData);
  }, [id, isEditing]);

  const handleSave = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(k => data.append(k, formData[k]));
    if (imageFile) data.append('featured_image', imageFile);

    try {
      if (isEditing) await pb.collection('blog_posts').update(id, data, { $autoCancel: false });
      else await pb.collection('blog_posts').create(data, { $autoCancel: false });
      toast.success('Post saved');
      navigate('/admin/blog');
    } catch (err) { toast.error('Save failed'); }
  };

  return (
    <form onSubmit={handleSave} className="max-w-4xl mx-auto space-y-6 bg-[hsl(var(--card))] border border-[hsl(var(--admin-border))] rounded-xl p-6">
      <div className="flex justify-between items-center border-b border-[hsl(var(--admin-border))] pb-4">
        <h1 className="text-xl font-bold">{isEditing ? 'Edit Post' : 'Create Post'}</h1>
        <button type="submit" className="admin-btn admin-btn-primary"><Save className="w-4 h-4 mr-2" /> Save</button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div><label className="admin-label">Title</label><input required className="admin-input" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} /></div>
        <div><label className="admin-label">Slug</label><input required className="admin-input" value={formData.slug} onChange={e => setFormData({...formData, slug: e.target.value})} /></div>
        <div><label className="admin-label">Author</label><input className="admin-input" value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} /></div>
        <div><label className="admin-label">Status</label><select className="admin-input" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}><option value="draft">Draft</option><option value="published">Published</option></select></div>
      </div>
      <ImageUploadComponent label="Featured Image" currentImage={formData.featured_image} record={formData} onImageSelect={setImageFile} />
      <RichTextEditor label="Content" value={formData.content} onChange={val => setFormData({...formData, content: val})} />
    </form>
  );
}
