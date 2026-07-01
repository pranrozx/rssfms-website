
import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

export default function AdminMediaLibraryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Media Library</h1>
      <div className="p-12 border-2 border-dashed border-[hsl(var(--admin-border))] rounded-xl text-center text-muted-foreground flex flex-col items-center">
        <ImageIcon className="w-12 h-12 mb-4 opacity-50" />
        <p>Media Library is managed directly through the content pages (Blog, Services).</p>
      </div>
    </div>
  );
}
