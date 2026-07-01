
import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import DataTable from '@/components/admin/DataTable.jsx';

export default function AdminActivityLogPage() {
  const [items, setItems] = useState([]);
  useEffect(() => { pb.collection('activity_log').getFullList({ $autoCancel: false }).then(setItems).catch(() => {}); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Activity Log</h1>
      <DataTable columns={[{ header: 'Action', accessor: 'action' }, { header: 'Type', accessor: 'resource_type' }, { header: 'Time', accessor: 'created' }]} data={items} />
    </div>
  );
}
