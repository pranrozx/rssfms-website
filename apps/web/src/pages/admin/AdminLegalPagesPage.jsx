
import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import DataTable from '@/components/admin/DataTable.jsx';

export default function AdminLegalPagesPage() {
  const [items, setItems] = useState([]);
  useEffect(() => { pb.collection('legal_pages').getFullList({ $autoCancel: false }).then(setItems); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Legal Pages</h1>
      <DataTable columns={[{ header: 'Title', accessor: 'title' }, { header: 'Type', accessor: 'page_type' }]} data={items} />
    </div>
  );
}
