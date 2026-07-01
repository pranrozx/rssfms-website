
import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import DataTable from '@/components/admin/DataTable.jsx';

export default function AdminFAQPage() {
  const [items, setItems] = useState([]);
  useEffect(() => { pb.collection('faq').getFullList({ $autoCancel: false }).then(setItems); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">FAQs</h1>
      <DataTable columns={[{ header: 'Question', accessor: 'question' }, { header: 'Category', accessor: 'category' }]} data={items} />
    </div>
  );
}
