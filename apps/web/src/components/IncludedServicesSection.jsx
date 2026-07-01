
import React from 'react';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function IncludedServicesSection({ includedServices }) {
  if (!includedServices || includedServices.length === 0) return null;

  return (
    <section className="section-spacing bg-[hsl(var(--light-gray))]">
      <div className="container-custom">
        <h2 className="text-[32px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-12">
          Included Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {includedServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-start gap-4 p-6 bg-[hsl(var(--white))] rounded-[16px] shadow-soft border border-[hsl(var(--borders))] hover-lift"
            >
              <CheckCircle className="w-[40px] h-[40px] text-[hsl(var(--emerald-green))] flex-shrink-0" />
              <div>
                <h3 className="font-['Poppins'] font-bold text-[18px] text-[hsl(var(--deep-navy))] mb-2 leading-tight">
                  {service.title}
                </h3>
                <p className="font-['Inter'] text-[14px] text-[hsl(var(--dark-slate))] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
