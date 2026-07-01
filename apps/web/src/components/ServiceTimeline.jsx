
import React from 'react';
import { motion } from 'framer-motion';

export default function ServiceTimeline({ steps }) {
  return (
    <section className="section-spacing bg-[hsl(var(--light-gray))]">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
            Our Execution Process
          </h2>
          <p className="text-[16px] font-['Inter'] text-[hsl(var(--dark-slate))] max-w-2xl mx-auto">
            A systematic approach ensuring seamless deployment and consistent quality.
          </p>
        </div>

        <div className="relative flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8 lg:gap-4 px-4">
          {/* Connecting Line Desktop */}
          <div className="hidden lg:block absolute top-[30px] left-[5%] right-[5%] h-[2px] bg-[hsl(var(--borders))] z-0">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-[hsl(var(--emerald-green))]" 
            />
          </div>

          {/* Connecting Line Mobile */}
          <div className="lg:hidden absolute top-[5%] bottom-[5%] left-[50%] w-[2px] -translate-x-1/2 bg-[hsl(var(--borders))] z-0">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full bg-[hsl(var(--emerald-green))]" 
            />
          </div>

          {steps.map((process, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="flex flex-col items-center text-center relative z-10 w-full lg:w-[150px] bg-[hsl(var(--light-gray))] lg:bg-transparent py-4 lg:py-0"
            >
              <div className="w-[60px] h-[60px] rounded-full bg-[hsl(var(--light-gray))] border-2 border-[hsl(var(--emerald-green))] flex items-center justify-center mb-4 shadow-sm bg-[hsl(var(--white))]">
                <span className="text-[24px] font-bold font-['Poppins'] text-[hsl(var(--emerald-green))]">
                  {process.step}
                </span>
              </div>
              <h3 className="text-[14px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] max-w-[120px]">
                {process.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
