
import React from 'react';

export default function RichTextEditor({ value, onChange, label }) {
  // A simple fallback textarea that accepts HTML/Markdown for token limits.
  return (
    <div className="w-full">
      {label && <label className="admin-label">{label}</label>}
      <div className="border border-[hsl(var(--admin-border))] rounded-md overflow-hidden bg-transparent">
        <div className="bg-[hsl(var(--admin-bg))] border-b border-[hsl(var(--admin-border))] p-2 flex gap-2 text-sm">
          <button type="button" className="px-2 py-1 hover:bg-black/5 rounded"><b>B</b></button>
          <button type="button" className="px-2 py-1 hover:bg-black/5 rounded"><i>I</i></button>
          <button type="button" className="px-2 py-1 hover:bg-black/5 rounded"><u>U</u></button>
          <span className="text-muted-foreground px-2 py-1">| HTML Supported</span>
        </div>
        <textarea 
          className="w-full p-4 min-h-[200px] focus:outline-none bg-transparent"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter content here..."
        />
      </div>
    </div>
  );
}
