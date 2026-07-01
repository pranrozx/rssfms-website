
import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function StatisticCard({ number, label, icon: Icon }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(number.replace(/\D/g, '')) || 0;
      const duration = 2000;
      const incrementTime = 16; // ~60fps
      const steps = Math.ceil(duration / incrementTime);
      const increment = end / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, number]);

  const displayString = number.replace(/[0-9]+/, count.toString());

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-[hsl(var(--white))] rounded-[16px] shadow-soft border border-[hsl(var(--borders))] p-[32px] flex flex-col items-center justify-center text-center hover-lift"
    >
      <div className="w-[80px] h-[80px] rounded-full bg-[hsl(var(--light-gray))] flex items-center justify-center mb-6">
        <Icon className="w-[48px] h-[48px] text-[hsl(var(--emerald-green))]" />
      </div>
      <div className="font-['Poppins'] font-bold text-[56px] text-[hsl(var(--deep-navy))] leading-tight mb-2 tabular-nums">
        {displayString}
      </div>
      <div className="font-['Inter'] text-[16px] text-[hsl(var(--dark-slate))]">
        {label}
      </div>
    </motion.div>
  );
}
