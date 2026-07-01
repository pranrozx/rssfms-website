
import React, { useState } from 'react';
import { UploadCloud, X } from 'lucide-react';
import pb from '@/lib/pocketbaseClient.js';

export default function ImageUploadComponent({ label, currentImage, record, onImageSelect }) {
  const [preview, setPreview] = useState(currentImage ? (typeof currentImage === 'string' ? currentImage : pb.files.getURL(record, currentImage)) : null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onImageSelect(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="w-full">
      {label && <label className="admin-label">{label}</label>}
      <div className="border-2 border-dashed border-[hsl(var(--admin-border))] rounded-lg p-4 text-center hover:bg-[hsl(var(--admin-bg))] transition-colors relative">
        {preview ? (
          <div className="relative inline-block">
            <img src={preview} alt="Preview" className="max-h-40 rounded object-cover" />
            <button 
              type="button"
              onClick={() => { setPreview(null); onImageSelect(null); }}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <label className="cursor-pointer flex flex-col items-center justify-center p-6">
            <UploadCloud className="w-8 h-8 text-muted-foreground mb-2" />
            <span className="text-sm font-medium">Click to upload image</span>
            <span className="text-xs text-muted-foreground mt-1">PNG, JPG, WEBP up to 5MB</span>
            <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
          </label>
        )}
      </div>
    </div>
  );
}
