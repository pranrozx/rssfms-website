
import React from 'react';
import { X } from 'lucide-react';

export default function FormModal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm">
      <div className="bg-[hsl(var(--card))] rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-4 border-b border-[hsl(var(--admin-border))] flex justify-between items-center bg-[hsl(var(--admin-header))]">
          <h2 className="text-lg font-bold font-['Poppins']">{title}</h2>
          <button onClick={onClose} className="p-1 hover:bg-[hsl(var(--admin-bg))] rounded-md transition-colors text-muted-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto flex-1">
          {children}
        </div>
      </div>
    </div>
  );
}
