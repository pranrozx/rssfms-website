
import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import DataTable from '@/components/admin/DataTable.jsx';

export default function AdminTeamPage() {
  const [items, setItems] = useState([]);
  useEffect(() => { pb.collection('team_members').getFullList({ $autoCancel: false }).then(setItems); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Team Members</h1>
      <DataTable 
        columns={[
          { header: 'Name', accessor: 'name' },
          { header: 'Position', accessor: 'position' },
          { header: 'Actions', render: () => <span className="text-muted-foreground text-xs">Edit via pocketbase</span> }
        ]} 
        data={items} 
      />
    </div>
  );
}
