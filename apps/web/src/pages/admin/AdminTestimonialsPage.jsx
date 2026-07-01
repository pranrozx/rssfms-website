
import React, { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient.js';
import DataTable from '@/components/admin/DataTable.jsx';

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState([]);
  useEffect(() => { pb.collection('testimonials').getFullList({ $autoCancel: false }).then(setItems); }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Testimonials</h1>
      <DataTable 
        columns={[
          { header: 'Client', accessor: 'client_name' },
          { header: 'Company', accessor: 'company' },
          { header: 'Rating', accessor: 'rating' }
        ]} 
        data={items} 
      />
    </div>
  );
}
