
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2 } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';
import DataTable from '@/components/admin/DataTable.jsx';
import { toast } from 'sonner';

export default function AdminBlogListPage() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const records = await pb.collection('blog_posts').getFullList({ sort: '-created', $autoCancel: false });
      setPosts(records);
    } catch (err) {
      toast.error('Failed to load posts');
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this post?')) {
      await pb.collection('blog_posts').delete(id, { $autoCancel: false });
      fetchPosts();
    }
  };

  const columns = [
    { header: 'Title', accessor: 'title' },
    { header: 'Author', accessor: 'author' },
    { header: 'Status', render: (row) => row.status },
    { header: 'Actions', render: (row) => (
      <div className="flex gap-2">
        <Link to={`/admin/blog/${row.id}/edit`} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit className="w-4 h-4" /></Link>
        <button onClick={() => handleDelete(row.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
      </div>
    )}
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold font-['Poppins']">Manage Blog Posts</h1>
      <DataTable columns={columns} data={posts} actions={<Link to="/admin/blog/create" className="admin-btn admin-btn-primary flex items-center gap-2"><Plus className="w-4 h-4" /> Add Post</Link>} />
    </div>
  );
}
