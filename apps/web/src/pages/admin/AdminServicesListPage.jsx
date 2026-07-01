
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2 } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';
import DataTable from '@/components/admin/DataTable.jsx';
import { toast } from 'sonner';

export default function AdminServicesListPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const records = await pb.collection('services').getFullList({
        sort: '-created',
        $autoCancel: false
      });
      setServices(records);
    } catch (err) {
      toast.error('Failed to load services');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await pb.collection('services').delete(id, { $autoCancel: false });
        toast.success('Service deleted');
        fetchServices();
      } catch (err) {
        toast.error('Failed to delete service');
      }
    }
  };

  const columns = [
    { header: 'Name', accessor: 'name' },
    { header: 'Slug', accessor: 'slug' },
    { header: 'Status', render: (row) => (
      <span className={`px-2 py-1 text-xs rounded-full ${row.status === 'published' ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'}`}>
        {row.status || 'draft'}
      </span>
    )},
    { header: 'Actions', render: (row) => (
      <div className="flex gap-2">
        <Link to={`/admin/services/${row.id}/edit`} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded">
          <Edit className="w-4 h-4" />
        </Link>
        <button onClick={() => handleDelete(row.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded">
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    )}
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-['Poppins']">Manage Services</h1>
      </div>

      <DataTable 
        columns={columns} 
        data={services} 
        searchPlaceholder="Search services..."
        actions={
          <Link to="/admin/services/create" className="admin-btn admin-btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Service
          </Link>
        }
      />
    </div>
  );
}
