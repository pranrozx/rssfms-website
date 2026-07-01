
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles, Shield, Bug, Users, Wrench, DollarSign,
  CheckCircle, User, Phone, Settings, Award, AlertCircle,
  Code, Heart, BookOpen, Building2, Home, Factory, Package, ShoppingCart,
  Eye, FileText, Headphones, ArrowRight, ChevronRight
} from 'lucide-react';

import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import FloatingWhatsApp from '@/components/FloatingWhatsApp.jsx';
import Breadcrumb from '@/components/Breadcrumb.jsx';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

import { generateMetaTags } from '@/utils/seo.js';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';

// DATA STRUCTURES
const servicesList = [
  {
    id: "housekeeping",
    icon: Sparkles,
    title: "Housekeeping Services",
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131440_f4328ff2-4b4c-46c7-a316-d67ab63ffbfd.png",
    description: "Maintain a pristine, hygienic workplace that impresses clients and protects employee health. Our professional housekeeping team ensures daily cleanliness, deep cleaning, and specialized services like washroom hygiene and floor maintenance—allowing you to focus on your core business while we handle the rest."
  },
  {
    id: "security",
    icon: Shield,
    title: "Security Services",
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122803_9b4188e8-3ec9-42dc-809d-fb71f1b3d07f.png",
    description: "Protect your assets, employees, and visitors with professional security solutions. From trained security guards and access control to 24×7 CCTV monitoring and rapid emergency response, we provide comprehensive protection that gives you peace of mind and ensures regulatory compliance."
  },
  {
    id: "pest-control",
    icon: Bug,
    title: "Pest Control Services",
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122812_810ab963-ab02-49c4-8a22-b6e889205ba0.png",
    description: "Create a pest-free environment that safeguards employee health and protects your facility. Our expert pest control team uses safe, effective treatments for termites, rodents, mosquitoes, and more—ensuring a clean, disease-free workplace without disrupting your operations."
  },
  {
    id: "staffing",
    icon: Users,
    title: "Staffing Solutions",
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122851_903c33e9-ef78-46e5-9256-3431ab7d58c3.png",
    description: "Scale your workforce flexibly without the burden of recruitment and HR management. We provide trained, verified office staff, receptionists, housekeeping personnel, and facility executives—allowing you to meet demand spikes while maintaining quality and compliance."
  },
  {
    id: "technical-maintenance",
    icon: Wrench,
    title: "Technical Maintenance",
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122804_15e9d66e-cc78-4367-8c5f-ce27f3a8f74c.png",
    description: "Keep your facility running smoothly with preventive and emergency maintenance. Our certified technicians handle electrical, plumbing, HVAC, DG maintenance, and fire safety systems—minimizing downtime, extending equipment life, and ensuring regulatory compliance."
  },
  {
    id: "payroll-management",
    icon: DollarSign,
    title: "Payroll Management",
    image: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122851_903c33e9-ef78-46e5-9256-3431ab7d58c3.png",
    description: "Simplify payroll operations and ensure 100% regulatory compliance. We handle salary processing, attendance management, statutory compliance, and employee records—freeing your HR team to focus on strategic initiatives while reducing errors and legal risks."
  }
];

const whyChooseList = [
  { icon: CheckCircle, title: "Police Verified Staff", description: "All our personnel undergo thorough background checks and police verification, ensuring the safety and security of your workplace." },
  { icon: User, title: "Dedicated Site Supervisors", description: "Each client receives a dedicated supervisor who understands your facility's unique needs and ensures consistent service quality." },
  { icon: Phone, title: "24×7 Customer Support", description: "Our support team is always available to address concerns, handle emergencies, and ensure seamless service delivery." },
  { icon: Settings, title: "Customized Facility Solutions", description: "We tailor our services to match your specific requirements, budget, and operational goals—no one-size-fits-all approach." },
  { icon: Award, title: "Experienced Workforce", description: "Our team brings 15+ years of industry expertise and continuous training to deliver professional, reliable service." },
  { icon: AlertCircle, title: "Rapid Emergency Response", description: "When urgent issues arise, our rapid response team is ready to deploy immediately and resolve problems efficiently." }
];

const industriesList = [
  { icon: Code, title: "IT & Technology Parks", description: "Maintaining clean, secure, and efficient tech workspaces" },
  { icon: Heart, title: "Healthcare & Hospitals", description: "Ensuring hygiene and safety in medical environments" },
  { icon: BookOpen, title: "Education & Schools", description: "Creating safe, clean learning environments for students" },
  { icon: Building2, title: "Commercial Offices", description: "Professional facility management for corporate spaces" },
  { icon: Home, title: "Residential Communities", description: "Comprehensive services for apartment complexes and gated communities" },
  { icon: Factory, title: "Manufacturing Units", description: "Industrial-grade maintenance and safety compliance" },
  { icon: Package, title: "Warehouses & Logistics", description: "Efficient facility management for storage and distribution" },
  { icon: ShoppingCart, title: "Retail & Shopping Centers", description: "Creating welcoming, clean retail environments" }
];

const processList = [
  { icon: Eye, title: "Site Inspection", description: "We conduct a thorough assessment of your facility to understand your unique needs and challenges." },
  { icon: FileText, title: "Customized Proposal", description: "We create a tailored service plan with transparent pricing and clear deliverables aligned to your goals." },
  { icon: Users, title: "Staff Deployment", description: "Our trained, verified team is deployed with proper equipment and protocols for immediate service delivery." },
  { icon: CheckCircle, title: "Quality Monitoring", description: "We continuously monitor service quality through regular inspections and performance metrics." },
  { icon: Headphones, title: "Continuous Support", description: "Our dedicated team provides ongoing support, adjustments, and emergency response as needed." }
];

const faqsList = [
  { q: "What facility management services does RSSFMS provide?", a: "RSSFMS offers comprehensive facility management services including housekeeping, security, pest control, staffing solutions, technical maintenance, and payroll management. We customize our offerings to meet your specific business needs." },
  { q: "Which industries and areas do you serve in Hyderabad?", a: "We serve IT parks, hospitals, schools, commercial offices, residential communities, manufacturing units, warehouses, and retail centers across Hyderabad. Our services are available in all major business districts and residential areas." },
  { q: "How quickly can services be deployed?", a: "We can typically deploy services within 3-5 business days of agreement. For urgent requirements, we offer expedited deployment options. Contact us to discuss your timeline." },
  { q: "Are your staff trained and verified?", a: "Yes, all our personnel undergo rigorous training and police verification. We maintain strict quality standards and continuous training programs to ensure professional service delivery." },
  { q: "Can services be customized to our specific needs?", a: "Absolutely. We understand that every business is unique. We work closely with you to design customized solutions that align with your operational requirements, budget, and goals." },
  { q: "Do you provide emergency support and rapid response?", a: "Yes, we offer 24×7 customer support and rapid emergency response. Our dedicated team is available to address urgent issues and ensure minimal disruption to your operations." }
];

export default function ServicesPage() {
  const metaTags = generateMetaTags({
    title: 'Facility Management Services Overview | RSSFMS',
    description: 'Comprehensive facility management solutions including housekeeping, security, pest control, staffing, and maintenance in Hyderabad.',
    url: 'https://rssfms.com/services'
  });

  return (
    <>
      <Helmet>
        <title>{metaTags.title}</title>
        <meta name="description" content={metaTags.description} />
      </Helmet>

      <Header />
      <div className="pt-[72px]">
        <Breadcrumb />
      </div>
      <FloatingWhatsApp />

      <main>
        {/* SECTION 1 - HERO BANNER */}
        <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-[hsl(var(--white))]">
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_130918_938d232b-bc98-458a-8633-5d1ce3b01487.png)` }}
          />
          <div className="absolute inset-0 z-0 bg-[#0B2A4A]/60" />

          <div className="container-custom relative z-10 text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-4xl mx-auto flex flex-col items-center"
            >
              <h1 className="text-[32px] md:text-[44px] font-['Poppins'] font-bold text-white mb-6 leading-tight text-balance">
                Professional Facility Management Services
              </h1>
              <p className="text-[16px] md:text-[18px] font-['Inter'] text-white/90 mb-8 leading-relaxed max-w-2xl text-balance">
                Comprehensive solutions tailored to your business needs
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button className="w-full h-12 px-8 rounded-[8px] bg-[hsl(var(--emerald-green))] hover:bg-[hsl(var(--emerald-green))/90] text-white font-semibold font-['Inter'] hover:-translate-y-1 transition-transform">
                    Request Free Quote
                  </Button>
                </Link>
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button variant="secondary" className="w-full h-12 px-8 rounded-[8px] font-semibold font-['Inter'] hover:-translate-y-1 transition-transform bg-white border-2 border-white text-[#0B2A4A] hover:bg-[#F7F9FC]">
                    Schedule Site Inspection
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2 - SERVICE CATEGORY OVERVIEW */}
        <section className="bg-[hsl(var(--light-gray))] py-[80px]">
          <div className="container-custom px-[40px]">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-[800px] mx-auto text-center"
            >
              <h2 className="text-[28px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4 text-balance">
                Our Comprehensive Service Portfolio
              </h2>
              <p className="text-[16px] font-['Inter'] text-[hsl(var(--dark-slate))] leading-relaxed text-balance">
                RSSFMS delivers integrated facility management solutions designed to enhance operational efficiency, ensure regulatory compliance, and create safer, cleaner workplaces.
              </p>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3 - SERVICE CARDS */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {servicesList.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-[hsl(var(--white))] rounded-[16px] shadow-soft border border-[hsl(var(--borders))] overflow-hidden flex flex-col hover-lift group"
                >
                  <div className="h-[300px] w-full overflow-hidden relative">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 w-14 h-14 bg-[hsl(var(--white))] rounded-full flex items-center justify-center shadow-md">
                      <service.icon className="w-8 h-8 text-[hsl(var(--deep-navy))]" />
                    </div>
                  </div>
                  
                  <div className="p-[24px] flex flex-col flex-grow">
                    <h3 className="text-[20px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-3">
                      {service.title}
                    </h3>
                    <p className="text-[14px] font-['Inter'] text-[hsl(var(--dark-slate))] leading-relaxed mb-6 flex-grow">
                      {service.description}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-3 mt-auto pt-4 border-t border-[hsl(var(--borders))]">
                      <Link to={`/contact?service=${service.id}`} className="flex-1">
                        <Button className="w-full bg-[hsl(var(--deep-navy))] text-white hover:bg-[hsl(var(--deep-navy))/90] rounded-[8px]">
                          Get Custom Quote
                        </Button>
                      </Link>
                      <Link to={`/services/${service.id}`} className="flex-1">
                        <Button variant="outline" className="w-full border-[hsl(var(--borders))] text-[hsl(var(--deep-navy))] hover:bg-[hsl(var(--light-gray))] rounded-[8px] group-hover:border-[hsl(var(--royal-blue))] group-hover:text-[hsl(var(--royal-blue))] transition-colors">
                          Learn More
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 - WHY CHOOSE RSSFMS */}
        <section className="section-spacing bg-[hsl(var(--light-gray))]">
          <div className="container-custom">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[28px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-12 text-balance"
            >
              Why Businesses Trust RSSFMS
            </motion.h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChooseList.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-[hsl(var(--white))] rounded-[16px] p-[24px] shadow-soft border border-[hsl(var(--borders))] flex flex-col items-center text-center hover-lift"
                >
                  <div className="w-[80px] h-[80px] rounded-full bg-[hsl(var(--emerald-green))]/10 flex items-center justify-center mb-6">
                    <feature.icon className="w-10 h-10 text-[hsl(var(--emerald-green))]" />
                  </div>
                  <h3 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-[14px] font-['Inter'] text-[hsl(var(--dark-slate))] leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5 - INDUSTRIES WE SERVE */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[28px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-12 text-balance"
            >
              Industries We Serve Across Hyderabad
            </motion.h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {industriesList.map((industry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-[hsl(var(--white))] rounded-[16px] p-[24px] shadow-soft border border-[hsl(var(--borders))] flex flex-col items-center text-center hover-lift group"
                >
                  <industry.icon className="w-14 h-14 text-[hsl(var(--deep-navy))] mb-4 transition-colors duration-300 group-hover:text-[hsl(var(--emerald-green))]" />
                  <h3 className="text-[16px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-2">
                    {industry.title}
                  </h3>
                  <p className="text-[13px] font-['Inter'] text-[hsl(var(--dark-slate))] leading-relaxed">
                    {industry.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6 - OUR SERVICE PROCESS */}
        <section className="section-spacing bg-[hsl(var(--light-gray))]">
          <div className="container-custom">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[28px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-16 text-balance"
            >
              How We Deliver Excellence
            </motion.h2>
            
            <div className="relative flex flex-col lg:flex-row justify-between items-center lg:items-start gap-12 lg:gap-4">
              {/* Connecting Line Desktop */}
              <div className="hidden lg:block absolute top-[35px] left-[10%] right-[10%] h-[2px] bg-[hsl(var(--borders))] z-0">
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

              {processList.map((process, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex flex-col items-center text-center relative z-10 w-full lg:w-[200px] bg-[hsl(var(--light-gray))] lg:bg-transparent py-4 lg:py-0"
                >
                  <div className="w-[70px] h-[70px] rounded-full bg-[hsl(var(--white))] shadow-md border-2 border-[hsl(var(--emerald-green))] flex flex-col items-center justify-center mb-4 text-[hsl(var(--emerald-green))]">
                    <span className="text-[28px] font-bold font-['Poppins'] leading-none mb-[-4px]">
                      {i + 1}
                    </span>
                  </div>
                  <process.icon className="w-8 h-8 text-[hsl(var(--deep-navy))] mb-3" />
                  <h3 className="text-[16px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] mb-2">
                    {process.title}
                  </h3>
                  <p className="text-[13px] font-['Inter'] text-[hsl(var(--dark-slate))] leading-relaxed max-w-[250px] lg:max-w-full">
                    {process.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7 - FAQ ACCORDION */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom max-w-4xl">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[28px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-12 text-balance"
            >
              Frequently Asked Questions
            </motion.h2>
            
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqsList.map((faq, i) => (
                <AccordionItem 
                  key={i} 
                  value={`faq-${i}`} 
                  className="bg-[hsl(var(--white))] border border-[hsl(var(--borders))] rounded-[16px] shadow-soft px-[24px] overflow-hidden data-[state=open]:border-[hsl(var(--emerald-green))] transition-default"
                >
                  <AccordionTrigger className="hover:no-underline text-[16px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] data-[state=open]:text-[hsl(var(--emerald-green))] py-5 text-left transition-colors">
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

        {/* SECTION 8 - FINAL CTA */}
        <section className="bg-[hsl(var(--light-gray))] pb-[80px]">
          <div className="bg-[hsl(var(--deep-navy))] py-[80px]">
            <div className="container-custom px-[40px]">
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ duration: 0.6 }}
                className="text-center flex flex-col items-center"
              >
                <h2 className="text-[32px] md:text-[44px] font-['Poppins'] font-bold text-[hsl(var(--white))] mb-6 text-balance">
                  Ready to Transform Your Facility Operations?
                </h2>
                <p className="text-[16px] text-[hsl(var(--white))]/90 font-['Inter'] mb-10 max-w-[700px] leading-[1.6] text-balance">
                  Partner with RSSFMS for professional, reliable facility management services. Whether you need housekeeping, security, pest control, staffing, maintenance, or payroll management, our experienced team is ready to deliver customized solutions that enhance your operations and protect your business.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
                  <Link to="/contact" className="w-full sm:w-auto">
                    <Button className="w-full sm:w-auto h-12 px-8 rounded-[8px] font-semibold bg-[hsl(var(--emerald-green))] hover:bg-[hsl(var(--emerald-green))/90] hover:-translate-y-1 transition-transform text-[hsl(var(--white))] border-none">
                      Request Free Site Inspection
                    </Button>
                  </Link>
                  <Link to="/contact" className="w-full sm:w-auto">
                    <Button variant="secondary" className="w-full sm:w-auto h-12 px-8 rounded-[8px] font-semibold hover:-translate-y-1 transition-transform bg-white border-2 border-white text-[#0B2A4A] hover:bg-[#F7F9FC]">
                      Get Customized Proposal
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
