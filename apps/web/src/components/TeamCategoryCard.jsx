
import React from 'react';
import { motion } from 'framer-motion';

export default function TeamCategoryCard({ icon: Icon, title, description, imageUrl }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-[hsl(var(--white))] rounded-[16px] shadow-soft border border-[hsl(var(--borders))] p-[24px] flex flex-col hover-lift"
    >
      <div className="w-full h-[200px] mb-6 rounded-[12px] overflow-hidden">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="flex items-center gap-4 mb-4">
        <div className="w-[56px] h-[56px] rounded-[12px] bg-[hsl(var(--light-gray))] flex items-center justify-center shrink-0">
          <Icon className="w-[32px] h-[32px] text-[hsl(var(--deep-navy))]" />
        </div>
        <h3 className="font-['Poppins'] font-bold text-[18px] text-[hsl(var(--deep-navy))]">
          {title}
        </h3>
      </div>
      <p className="font-['Inter'] text-[14px] text-[hsl(var(--dark-slate))] leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
