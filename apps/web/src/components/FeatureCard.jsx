
import React from 'react';
import { motion } from 'framer-motion';

export default function FeatureCard({ icon: Icon, title, description, iconColor = "emerald" }) {
  const colorClass = iconColor === 'emerald' ? 'text-[hsl(var(--emerald-green))]' : 'text-[hsl(var(--deep-navy))]';
  const bgClass = iconColor === 'emerald' ? 'bg-[hsl(var(--emerald-green))]/10' : 'bg-[hsl(var(--light-gray))]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-[hsl(var(--white))] rounded-[16px] shadow-soft border border-[hsl(var(--borders))] p-[24px] flex flex-col items-center text-center hover-lift"
    >
      <div className={`w-[80px] h-[80px] rounded-full flex items-center justify-center mb-6 ${bgClass}`}>
        {Icon && <Icon className={`w-[40px] h-[40px] ${colorClass}`} />}
      </div>
      <h3 className="font-['Poppins'] font-bold text-[18px] text-[hsl(var(--deep-navy))] mb-3">
        {title}
      </h3>
      {description && (
        <p className="font-['Inter'] text-[14px] text-[hsl(var(--dark-slate))] leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
