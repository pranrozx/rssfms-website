
import React from 'react';
import { motion } from 'framer-motion';

export default function ServiceOverview({ title, description, image }) {
  // Split description into paragraphs for better readability if it's long, 
  // or just render it if it's passed as a single string.
  // The prompt asked for "three paragraphs" in the task description, 
  // we'll simulate this by splitting the text or just styling it well.
  const paragraphs = description.split('. ').filter(p => p.length > 0).map(p => p.endsWith('.') ? p : p + '.');

  return (
    <section className="section-spacing bg-[hsl(var(--light-gray))]">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[4/5] rounded-[12px] overflow-hidden shadow-soft"
          >
            <img 
              src={image} 
              alt={`${title} Overview`} 
              className="w-full h-full object-cover object-center"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-[32px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-6 text-balance">
              Professional {title}
            </h2>
            <div className="space-y-4 font-['Inter'] text-[16px] text-[hsl(var(--dark-slate))] leading-[1.6]">
              {paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
