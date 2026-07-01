
import React from 'react';
import { motion } from 'framer-motion';

export default function TimelineItem({ number, title, description, icon: Icon, isLast }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative flex items-start gap-6 group"
    >
      {/* Icon & Line Column */}
      <div className="flex flex-col items-center">
        <div className="w-[60px] h-[60px] rounded-full bg-[hsl(var(--light-gray))] border border-[hsl(var(--borders))] flex items-center justify-center z-10 group-hover:border-[hsl(var(--emerald-green))] transition-colors duration-300">
          <Icon className="w-[32px] h-[32px] text-[hsl(var(--deep-navy))]" />
        </div>
        {!isLast && (
          <div className="h-full min-h-[80px] w-[2px] bg-[hsl(var(--borders))] overflow-hidden relative mt-2 mb-2">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="w-full bg-[hsl(var(--emerald-green))]"
            />
          </div>
        )}
      </div>

      {/* Content Column */}
      <div className="flex-1 pb-10 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 mb-2">
          <span className="font-['Poppins'] font-bold text-[24px] text-[hsl(var(--emerald-green))]">
            {number}
          </span>
          <h3 className="font-['Poppins'] font-bold text-[16px] text-[hsl(var(--deep-navy))]">
            {title}
          </h3>
        </div>
        <p className="font-['Inter'] text-[14px] text-[hsl(var(--dark-slate))] leading-relaxed max-w-2xl">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
