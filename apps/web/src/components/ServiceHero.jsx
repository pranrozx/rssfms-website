
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function ServiceHero({ title, description, image }) {
  return (
    <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 z-0 bg-[#0B2A4A]/60" />

      {/* Content */}
      <div className="container-custom relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl mx-auto flex flex-col items-center"
        >
          <h1 className="text-[36px] md:text-[48px] font-['Poppins'] font-bold text-white mb-6 leading-tight text-balance">
            {title}
          </h1>
          <p className="text-[16px] md:text-[18px] font-['Inter'] text-white/90 mb-8 leading-relaxed max-w-2xl text-balance">
            {description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link to="/contact" className="w-full sm:w-auto">
              <Button className="w-full h-12 px-8 rounded-[8px] bg-[hsl(var(--emerald-green))] hover:bg-[hsl(var(--emerald-green))/90] text-white font-semibold font-['Inter'] hover:-translate-y-1 transition-transform">
                Request Free Quote
              </Button>
            </Link>
            <Link to="/contact" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full h-12 px-8 rounded-[8px] font-semibold font-['Inter'] hover:-translate-y-1 transition-transform">
                Book Site Inspection
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
