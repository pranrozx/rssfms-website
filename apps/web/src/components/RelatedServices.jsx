
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Settings } from 'lucide-react';
import { servicesData } from '../data/services.js';

export default function RelatedServices({ relatedSlugs }) {
  // Map slugs back to actual service data
  const relatedServices = relatedSlugs.map(slug => servicesData[slug]).filter(Boolean);

  if (relatedServices.length === 0) return null;

  return (
    <section className="section-spacing bg-[hsl(var(--white))]">
      <div className="container-custom">
        <h2 className="text-[32px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-12">
          Other Services You Might Need
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedServices.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[hsl(var(--white))] rounded-[16px] p-[24px] shadow-soft border border-[hsl(var(--borders))] hover-lift flex flex-col"
            >
              <div className="w-16 h-16 rounded-lg bg-[hsl(var(--light-gray))] flex items-center justify-center mb-6">
                <Settings className="w-10 h-10 text-[hsl(var(--deep-navy))]" />
              </div>
              <h3 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-3">
                {service.name}
              </h3>
              <p className="text-[14px] font-['Inter'] text-[hsl(var(--dark-slate))] leading-relaxed mb-6 flex-grow line-clamp-3">
                {service.description}
              </p>
              <Link 
                to={`/services/${service.slug}`}
                className="inline-flex items-center gap-2 text-[hsl(var(--royal-blue))] font-semibold hover:underline decoration-2 underline-offset-4 mt-auto w-fit"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
