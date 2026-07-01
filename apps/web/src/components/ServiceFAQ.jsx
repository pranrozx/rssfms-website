
import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function ServiceFAQ({ faqs }) {
  return (
    <section className="section-spacing bg-[hsl(var(--light-gray))]">
      <div className="container-custom max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-[32px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[16px] font-['Inter'] text-[hsl(var(--dark-slate))]">
            Everything you need to know about this service.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem 
              key={i} 
              value={`faq-${i}`} 
              className="bg-[hsl(var(--white))] border border-[hsl(var(--borders))] rounded-[16px] shadow-soft px-[24px] overflow-hidden data-[state=open]:border-[hsl(var(--emerald-green))] transition-default"
            >
              <AccordionTrigger className="hover:no-underline text-[16px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] data-[state=open]:text-[hsl(var(--emerald-green))] py-5 text-left">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-[14px] text-[hsl(var(--dark-slate))] font-['Inter'] pb-5 leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
