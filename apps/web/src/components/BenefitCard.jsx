
import React from 'react';
import { motion } from 'framer-motion';

export default function BenefitCard({ icon: Icon, title, description, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-[hsl(var(--white))] rounded-[16px] p-[24px] shadow-soft border border-[hsl(var(--borders))] hover-lift flex flex-col items-start"
    >
      <div className="w-12 h-12 rounded-lg bg-[hsl(var(--emerald-green))]/10 flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-[hsl(var(--emerald-green))]" />
      </div>
      <h3 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-2">
        {title}
      </h3>
      <p className="text-[14px] font-['Inter'] text-[hsl(var(--dark-slate))] leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
}
