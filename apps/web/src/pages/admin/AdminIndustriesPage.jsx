
import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import DataTable from '@/components/admin/DataTable.jsx';
import FormModal from '@/components/admin/FormModal.jsx';
import IconPickerComponent from '@/components/admin/IconPickerComponent.jsx';
import { Plus, Edit, Trash2, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminIndustriesPage() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ id: '', name: '', description: '', icon: '' });

  const fetchItems = () => pb.collection('industries').getFullList({ $autoCancel: false }).then(setItems);
  useEffect(() => { fetchItems(); }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (formData.id) await pb.collection('industries').update(formData.id, formData, { $autoCancel: false });
      else await pb.collection('industries').create(formData, { $autoCancel: false });
      toast.success('Saved');
      setModalOpen(false);
      fetchItems();
    } catch (err) { toast.error('Error'); }
  };

  const columns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Icon', accessor: 'icon' },
    { header: 'Actions', render: (row) => (
      <div className="flex gap-2">
        <button onClick={() => { setFormData(row); setModalOpen(true); }} className="text-blue-600"><Edit className="w-4 h-4" /></button>
        <button onClick={() => { pb.collection('industries').delete(row.id, { $autoCancel: false }).then(fetchItems) }} className="text-red-600"><Trash2 className="w-4 h-4" /></button>
      </div>
    )}
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Industries</h1>
      <DataTable columns={columns} data={items} actions={<button onClick={() => { setFormData({name:'', description:'', icon:''}); setModalOpen(true); }} className="admin-btn admin-btn-primary"><Plus className="w-4 h-4 mr-2"/> Add Industry</button>} />
      
      <FormModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={formData.id ? "Edit" : "Create"}>
        <form onSubmit={handleSave} className="space-y-4">
          <div><label className="admin-label">Name</label><input required className="admin-input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} /></div>
          <div><label className="admin-label">Description</label><textarea className="admin-input" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} /></div>
          <IconPickerComponent label="Icon" value={formData.icon} onChange={val => setFormData({...formData, icon: val})} />
          <button type="submit" className="admin-btn admin-btn-primary w-full"><Save className="w-4 h-4 mr-2"/> Save</button>
        </form>
      </FormModal>
    </div>
  );
}
