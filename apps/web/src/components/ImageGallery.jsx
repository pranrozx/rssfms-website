
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
  {
    id: 1,
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131440_f4328ff2-4b4c-46c7-a316-d67ab63ffbfd.png',
    category: 'Housekeeping',
    title: 'Corporate Office Cleaning'
  },
  {
    id: 2,
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122803_9b4188e8-3ec9-42dc-809d-fb71f1b3d07f.png',
    category: 'Security',
    title: 'Access Control Management'
  },
  {
    id: 3,
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122804_15e9d66e-cc78-4367-8c5f-ce27f3a8f74c.png',
    category: 'Maintenance',
    title: 'HVAC System Servicing'
  },
  {
    id: 4,
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122812_810ab963-ab02-49c4-8a22-b6e889205ba0.png',
    category: 'Pest Control',
    title: 'Commercial Pest Management'
  },
  {
    id: 5,
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122851_903c33e9-ef78-46e5-9256-3431ab7d58c3.png',
    category: 'Staffing',
    title: 'Professional Support Staff'
  },
  {
    id: 6,
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122758_2e9e4c80-874b-4c64-a045-fd25c8f56de6.png',
    category: 'Housekeeping',
    title: 'IT Park Maintenance'
  },
  {
    id: 7,
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131442_c1241e38-56ca-4439-b73b-264b84052bc3.png',
    category: 'Maintenance',
    title: 'Healthcare Facility Upkeep'
  },
  {
    id: 8,
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122820_705500dd-c4a3-4fc4-b185-4dc69a7df75a.png',
    category: 'Security',
    title: 'Industrial Perimeter Security'
  },
  {
    id: 9,
    src: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131512_ea8afde1-6151-4550-8095-3d34bedb7513.png',
    category: 'Housekeeping',
    title: 'Premium Residential Cleaning'
  }
];

const categories = ['All', 'Housekeeping', 'Security', 'Maintenance', 'Pest Control', 'Staffing'];

export default function ImageGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div>
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              activeCategory === category
                ? 'bg-[hsl(var(--emerald-green))] text-white shadow-md'
                : 'bg-white text-[hsl(var(--dark-slate))] border border-[hsl(var(--borders))] hover:border-[hsl(var(--emerald-green))] hover:text-[hsl(var(--emerald-green))]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Image Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence>
          {filteredImages.map((image) => (
            <motion.div
              key={image.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-soft border border-[hsl(var(--borders))]"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A4A]/90 via-[#0B2A4A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-3 py-1 bg-[hsl(var(--emerald-green))] text-white text-xs font-bold rounded-full mb-2">
                    {image.category}
                  </span>
                  <h3 className="text-white font-['Poppins'] font-bold text-lg flex items-center justify-between">
                    {image.title}
                    <ZoomIn className="w-5 h-5 text-white/80" />
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2A4A]/95 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-full object-contain bg-black/50"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                <span className="inline-block px-3 py-1 bg-[hsl(var(--emerald-green))] text-white text-xs font-bold rounded-full mb-2">
                  {selectedImage.category}
                </span>
                <h3 className="text-white font-['Poppins'] font-bold text-2xl">
                  {selectedImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
