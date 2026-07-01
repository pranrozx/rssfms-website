
import React from 'react';
import { motion } from 'framer-motion';

export default function IndustryCard({ icon: Icon, name, title, description, image }) {
  const displayName = name || title;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="bg-[hsl(var(--white))] rounded-[16px] shadow-soft border border-[hsl(var(--borders))] overflow-hidden hover-lift group flex flex-col items-center text-center"
    >
      {image ? (
        <div className="w-full h-[200px] overflow-hidden">
          <img
            src={image}
            alt={displayName}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      ) : Icon && (
        <div className="w-[80px] h-[80px] rounded-[16px] bg-[hsl(var(--light-gray))] flex items-center justify-center mt-[24px] mb-5 transition-colors duration-300 group-hover:bg-[hsl(var(--emerald-green))]/10">
          <Icon className="w-[48px] h-[48px] text-[hsl(var(--deep-navy))] transition-colors duration-300 group-hover:text-[hsl(var(--emerald-green))]" />
        </div>
      )}
      <div className="p-[24px] flex flex-col items-center">
        <h3 className="font-['Poppins'] font-bold text-[18px] text-[hsl(var(--deep-navy))] mb-3">
          {displayName}
        </h3>
        {description && (
          <p className="font-['Inter'] text-[14px] text-[hsl(var(--dark-slate))] leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
