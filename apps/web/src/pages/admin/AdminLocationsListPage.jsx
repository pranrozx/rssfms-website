
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient.js';
import DataTable from '@/components/admin/DataTable.jsx';

export default function AdminLocationsListPage() {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    pb.collection('locations').getFullList({ $autoCancel: false }).then(setLocations);
  }, []);

  const columns = [
    { header: 'Location Name', accessor: 'name' },
    { header: 'Slug', accessor: 'slug' },
    { header: 'Actions', render: (row) => (
      <Link to={`/admin/locations/${row.id}/services`} className="text-blue-600 hover:underline">Manage Services</Link>
    )}
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Manage Locations</h1>
      <DataTable columns={columns} data={locations} />
    </div>
  );
}
