
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function ServiceCTA() {
  return (
    <section className="py-[80px] bg-[hsl(var(--deep-navy))]">
      <div className="container-custom px-[40px] md:px-[80px]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }}
          className="text-center flex flex-col items-center"
        >
          <h2 className="text-[32px] md:text-[40px] font-['Poppins'] font-bold text-[hsl(var(--white))] mb-6 text-balance">
            Ready to Upgrade Your Facility Operations?
          </h2>
          <p className="text-[16px] text-[hsl(var(--white))]/90 font-['Inter'] mb-10 max-w-[600px] leading-[1.6]">
            Get in touch with our experts today for a customized facility management proposal tailored to your specific industry requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
            <Link to="/contact" className="w-full sm:w-auto">
              <Button className="w-full sm:w-auto h-12 px-8 rounded-[8px] font-semibold bg-[hsl(var(--emerald-green))] hover:bg-[hsl(var(--emerald-green))/90] hover:-translate-y-1 transition-transform text-white border-none">
                Request Free Quote
              </Button>
            </Link>
            <Link to="/contact" className="w-full sm:w-auto">
              <Button variant="secondary" className="w-full sm:w-auto h-12 px-8 rounded-[8px] font-semibold hover:-translate-y-1 transition-transform">
                Call Our Experts
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
