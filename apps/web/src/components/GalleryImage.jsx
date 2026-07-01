import React from 'react';
import { motion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';

function GalleryImage({ image, title, category, onClick, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square"
      onClick={onClick}
    >
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
        <div className="text-white">
          <p className="font-semibold mb-1">{title}</p>
          <p className="text-sm text-white/80">{category}</p>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
            <ZoomIn className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default GalleryImage;