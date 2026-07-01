
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

export default function DisclaimerPage() {
  return (
    <>
      <Helmet>
        <title>Disclaimer | RSSFMS</title>
        <meta name="description" content="General disclaimer regarding the use of RSSFMS website and services." />
      </Helmet>
      
      <Header />

      <main className="pt-[72px] min-h-screen bg-[hsl(var(--deep-navy))] text-[hsl(var(--white))] print-content">
        
        <section className="py-16 md:py-24 border-b border-white/10">
          <div className="container-custom">
            <nav className="flex items-center text-sm font-medium mb-6 text-white/60 no-print" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-[hsl(var(--emerald-green))] transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4 mx-2" />
              <span className="text-white">Disclaimer</span>
            </nav>
            <h1 className="text-4xl md:text-5xl font-['Poppins'] font-bold text-white mb-4">
              Disclaimer
            </h1>
            <p className="text-white/80 font-['Inter'] text-lg max-w-2xl">
              Last updated: June 28, 2026. Please read this disclaimer carefully before using our website.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-[hsl(var(--deep-navy))]">
          <div className="container-custom max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              
              <AccordionItem value="item-1" className="border border-white/10 rounded-lg px-6 bg-white/5">
                <AccordionTrigger className="text-xl font-['Poppins'] font-semibold hover:text-[hsl(var(--emerald-green))] text-left py-6">
                  1. Service Disclaimer
                </AccordionTrigger>
                <AccordionContent className="text-white/80 font-['Inter'] leading-relaxed pb-6 text-base">
                  The information provided by RSSFMS on this website is for general informational purposes only. All information on the site is provided in good faith, however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the site or regarding our services before a formal SLA is signed.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border border-white/10 rounded-lg px-6 bg-white/5">
                <AccordionTrigger className="text-xl font-['Poppins'] font-semibold hover:text-[hsl(var(--emerald-green))] text-left py-6">
                  2. Accuracy of Information
                </AccordionTrigger>
                <AccordionContent className="text-white/80 font-['Inter'] leading-relaxed pb-6 text-base">
                  While we strive to keep the information up to date and correct, we make no representations or warranties of any kind about the completeness, accuracy, reliability, suitability or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border border-white/10 rounded-lg px-6 bg-white/5">
                <AccordionTrigger className="text-xl font-['Poppins'] font-semibold hover:text-[hsl(var(--emerald-green))] text-left py-6">
                  3. Limitation of Liability
                </AccordionTrigger>
                <AccordionContent className="text-white/80 font-['Inter'] leading-relaxed pb-6 text-base">
                  Under no circumstance shall we have any liability to you for any loss or damage of any kind incurred as a result of the use of the site or reliance on any information provided on the site. Your use of the site and your reliance on any information on the site is solely at your own risk.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border border-white/10 rounded-lg px-6 bg-white/5">
                <AccordionTrigger className="text-xl font-['Poppins'] font-semibold hover:text-[hsl(var(--emerald-green))] text-left py-6">
                  4. Third-Party Links
                </AccordionTrigger>
                <AccordionContent className="text-white/80 font-['Inter'] leading-relaxed pb-6 text-base">
                  The site may contain links to other websites or content belonging to or originating from third parties. Such external links are not investigated, monitored, or checked for accuracy, adequacy, validity, reliability, availability, or completeness by us. We do not warrant, endorse, guarantee, or assume responsibility for the accuracy or reliability of any information offered by third-party websites.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border border-white/10 rounded-lg px-6 bg-white/5">
                <AccordionTrigger className="text-xl font-['Poppins'] font-semibold hover:text-[hsl(var(--emerald-green))] text-left py-6">
                  5. Changes to Services
                </AccordionTrigger>
                <AccordionContent className="text-white/80 font-['Inter'] leading-relaxed pb-6 text-base">
                  RSSFMS reserves the right to make additions, deletions, or modification to the contents on the service at any time without prior notice. We do not guarantee that the website is free of viruses or other harmful components.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="border border-white/10 rounded-lg px-6 bg-white/5">
                <AccordionTrigger className="text-xl font-['Poppins'] font-semibold hover:text-[hsl(var(--emerald-green))] text-left py-6">
                  6. Contact Us
                </AccordionTrigger>
                <AccordionContent className="text-white/80 font-['Inter'] leading-relaxed pb-6 text-base">
                  If you have any questions regarding this disclaimer, please reach out to us at legal@rssfms.com.
                </AccordionContent>
              </AccordionItem>

            </Accordion>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
