
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient.js';
import DataTable from '@/components/admin/DataTable.jsx';

export default function AdminLocationServicesPage() {
  const { locationId } = useParams();
  const [services, setServices] = useState([]);
  const [location, setLocation] = useState(null);

  useEffect(() => {
    pb.collection('locations').getOne(locationId, { $autoCancel: false }).then(setLocation);
    pb.collection('location_services').getFullList({ filter: `location_id="${locationId}"`, $autoCancel: false }).then(setServices);
  }, [locationId]);

  const columns = [
    { header: 'Service ID', accessor: 'service_id' },
    { header: 'Status', accessor: 'status' },
    { header: 'Actions', render: (row) => (
      <Link to={`/admin/locations/${locationId}/services/${row.id}/edit`} className="text-blue-600 hover:underline">Edit</Link>
    )}
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Services for {location?.name}</h1>
      <DataTable columns={columns} data={services} />
    </div>
  );
}
