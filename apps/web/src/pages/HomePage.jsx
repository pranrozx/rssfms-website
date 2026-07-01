
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import useEmblaCarousel from 'embla-carousel-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import Header from '@/components/Header.jsx';
import ClientsMarquee from '@/components/ClientsMarquee.jsx';
import Footer from '@/components/Footer.jsx';
import FloatingWhatsApp from '@/components/FloatingWhatsApp.jsx';
import { generateMetaTags } from '@/utils/seo.js';
import { CheckCircle, Sparkles, Shield, Bug, Users, Wrench, FileText, Check, Monitor, Hotel as Hospital, GraduationCap, Building2, Home, Warehouse, Factory, ShoppingCart, UserCheck, Clock, FileBadge, Zap, ArrowRight, Star, Award, ShieldCheck, ThumbsUp, Calendar, ArrowLeft } from 'lucide-react';

/* Custom Animated Counter Hook */
function useCounter(end, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [inView, end, duration]);

  return { count, ref };
}

function AnimatedNumber({ end, suffix = "" }) {
  const { count, ref } = useCounter(end);
  return <span ref={ref}>{count}{suffix}</span>;
}

function HomePage() {
  const metaTags = generateMetaTags({
    title: 'Facility Management Services Hyderabad | RSSFMS',
    description: 'Professional facility management, housekeeping, and security services in Hyderabad. Partner with us for complete operational support.',
    keywords: 'Facility Management Hyderabad, Housekeeping, Security Services',
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_130918_938d232b-bc98-458a-8633-5d1ce3b01487.png',
    url: 'https://rssfms.com/'
  });

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  useEffect(() => {
    if (emblaApi) {
      const autoplay = setInterval(() => {
        emblaApi.scrollNext();
      }, 5000);
      return () => clearInterval(autoplay);
    }
  }, [emblaApi]);

  const slideUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1, y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" }
    })
  };

  return (
    <>
      <Helmet>
        <title>{metaTags.title}</title>
        <meta name="description" content={metaTags.description} />
      </Helmet>

      <Header />
      <FloatingWhatsApp />

      <main className="w-full bg-[hsl(var(--white))]">
        
        {/* SECTION 1: HERO */}
        <section className="bg-[hsl(var(--light-gray))] pt-[120px] pb-10 lg:pt-[160px] lg:pb-[80px] overflow-hidden">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-center">
              <div className="flex flex-col">
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}
                  className="inline-flex items-center gap-2 bg-[hsl(var(--white))] rounded-[20px] px-4 py-2 border border-[hsl(var(--borders))] w-fit shadow-sm"
                >
                  <CheckCircle className="w-4 h-4 text-[hsl(var(--emerald-green))]" />
                  <span className="text-[14px] font-semibold text-[hsl(var(--deep-navy))] font-['Inter']">
                    Trusted Facility Management Partner in Hyderabad
                  </span>
                </motion.div>

                <motion.h1 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
                  className="mt-6 text-[36px] lg:text-[48px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] leading-[1.2]"
                >
                  Complete Facility Management Solutions for Modern Businesses
                </motion.h1>

                <motion.p 
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.2 }}
                  className="mt-4 text-[16px] text-[hsl(var(--dark-slate))] leading-[1.6] max-w-[500px]"
                >
                  Expert housekeeping, professional security, targeted pest control, reliable staffing, and comprehensive technical maintenance tailored to modern businesses.
                </motion.p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-[32px]">
                  {[
                    { icon: Sparkles, text: 'Housekeeping' },
                    { icon: Shield, text: 'Security' },
                    { icon: Wrench, text: 'Technical Maintenance' },
                    { icon: Users, text: 'Staffing Solutions' }
                  ].map((feature, idx) => (
                    <motion.div 
                      key={feature.text}
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 + (idx * 0.05) }}
                      className="flex items-center gap-3 bg-[hsl(var(--white))] border border-[hsl(var(--borders))] rounded-[8px] px-4 py-3 hover-lift cursor-default"
                    >
                      <feature.icon className="w-6 h-6 text-[hsl(var(--deep-navy))]" />
                      <span className="text-[14px] font-medium text-[hsl(var(--deep-navy))]">
                        {feature.text}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <motion.div 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-4 mt-[32px]"
                >
                  <Link to="/contact">
                    <Button className="w-full sm:w-auto h-12 px-6 rounded-[8px] font-semibold bg-[hsl(var(--deep-navy))] hover:bg-[hsl(var(--deep-navy))/90] text-white">
                      Get Free Quote
                    </Button>
                  </Link>
                  <Link to="/contact">
                    <Button variant="secondary" className="w-full sm:w-auto h-12 px-6 rounded-[8px] font-semibold">
                      Schedule Site Inspection
                    </Button>
                  </Link>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.5 }}
                  className="flex items-center gap-2 mt-[24px]"
                >
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-[hsl(var(--emerald-green))]/10">
                    <Check className="w-3 h-3 text-[hsl(var(--emerald-green))]" />
                  </div>
                  <span className="text-[14px] text-[hsl(var(--dark-slate))]">
                    Trusted by 200+ businesses across Hyderabad.
                  </span>
                </motion.div>
              </div>

              <div className="relative flex justify-center lg:justify-end mt-8 lg:mt-0">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative z-10 w-full max-w-[500px] aspect-[4/5] rounded-[12px] overflow-hidden shadow-soft"
                >
                  <img
                    src="https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_130918_938d232b-bc98-458a-8633-5d1ce3b01487.png"
                    alt="Professional facility management illustration"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="absolute -top-10 -left-10 w-[120px] h-[120px] rounded-full bg-[hsl(var(--emerald-green))]/10 animate-[bounce_4s_infinite]" />
                <div className="absolute top-1/2 -right-12 w-[150px] h-[150px] rounded-full bg-[hsl(var(--emerald-green))]/10 animate-[bounce_5s_infinite]" />
              </div>
            </div>
          </div>
        </section>

        <ClientsMarquee />

        {/* SECTION 2: TRUSTED INDUSTRIES */}
        <section className="section-spacing bg-[hsl(var(--light-gray))]">
          <div className="container-custom text-center">
            <h2 className="text-[32px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-12">
              Trusted Across Hyderabad's Leading Industries
            </h2>
            <div className="flex flex-wrap justify-center gap-6 md:gap-10">
              {[
                { icon: Monitor, name: 'IT Companies' },
                { icon: Hospital, name: 'Hospitals' },
                { icon: GraduationCap, name: 'Education' },
                { icon: Building2, name: 'Offices' },
                { icon: Home, name: 'Apartments' },
                { icon: Warehouse, name: 'Warehouses' },
                { icon: Factory, name: 'Manufacturing' },
                { icon: ShoppingCart, name: 'Retail' }
              ].map((ind, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={slideUpVariants}
                  className="flex flex-col items-center group cursor-default"
                >
                  <div className="w-20 h-20 rounded-full bg-[hsl(var(--white))] shadow-soft flex items-center justify-center mb-4 transition-colors duration-300 group-hover:border group-hover:border-[hsl(var(--emerald-green))]">
                    <ind.icon className="w-10 h-10 text-[hsl(var(--deep-navy))] transition-colors duration-300 group-hover:text-[hsl(var(--emerald-green))]" />
                  </div>
                  <span className="text-[14px] font-medium text-[hsl(var(--dark-slate))]">{ind.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: ABOUT RSSFMS */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
                className="relative rounded-[12px] overflow-hidden shadow-soft aspect-[4/5]"
              >
                <img src="https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260701_065235_3eef8c4a-63dd-4072-8f6a-c5ecd7c17917.png" alt="Professional facility management team illustration" className="w-full h-full object-cover" />
              </motion.div>
              
              <div>
                <h2 className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-6">
                  Your Trusted Facility Management Partner
                </h2>
                <div className="space-y-4 text-[16px] text-[hsl(var(--dark-slate))] font-['Inter'] mb-8">
                  <p>At RSSFMS, we believe that a well-maintained facility is the foundation of a successful business. For over 15 years, we have been the silent force behind Hyderabad's most pristine corporate spaces and secure residential communities.</p>
                  <p>Our professional approach integrates modern technology with skilled workforce deployment to ensure seamless daily operations. We don't just provide services; we provide peace of mind.</p>
                  <p>From rigorous staff training programs to customized standard operating procedures, every solution is tailored to meet the exact compliance and operational needs of your specific industry.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    '15+ Years Experience',
                    '1000+ Trained Workforce',
                    '24×7 Operational Support',
                    'Customized Facility Solutions'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-[hsl(var(--white))] border border-[hsl(var(--borders))] rounded-[16px] shadow-soft hover-lift">
                      <div className="w-8 h-8 rounded-full bg-[hsl(var(--emerald-green))]/10 flex items-center justify-center shrink-0">
                        <CheckCircle className="w-5 h-5 text-[hsl(var(--emerald-green))]" />
                      </div>
                      <span className="font-['Poppins'] font-semibold text-[14px] text-[hsl(var(--deep-navy))]">{item}</span>
                    </div>
                  ))}
                </div>

                <Link to="/about">
                  <Button className="h-12 px-8 rounded-[8px] font-semibold bg-[hsl(var(--deep-navy))] hover:bg-[hsl(var(--deep-navy))/90] text-white">
                    Learn More About Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: STATISTICS */}
        <section className="py-[60px] bg-[hsl(var(--deep-navy))]">
          <div className="container-custom">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { end: 200, suffix: '+', title: 'Corporate Clients', icon: Building2 },
                { end: 1000, suffix: '+', title: 'Professional Workforce', icon: Users },
                { end: 100, suffix: '+', title: 'Managed Locations', icon: Home },
                { end: 15, suffix: '+', title: 'Years of Excellence', icon: Award }
              ].map((stat, i) => (
                <motion.div 
                  key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUpVariants}
                  className="bg-[hsl(var(--white))] rounded-[16px] p-6 shadow-soft border border-[hsl(var(--borders))] hover-lift text-center"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-[hsl(var(--light-gray))] flex items-center justify-center mb-4">
                    <stat.icon className="w-8 h-8 text-[hsl(var(--emerald-green))]" />
                  </div>
                  <div className="text-[48px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] leading-none mb-2">
                    <AnimatedNumber end={stat.end} suffix={stat.suffix} />
                  </div>
                  <div className="text-[16px] text-[hsl(var(--dark-slate))] font-['Inter']">
                    {stat.title}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: SERVICES */}
        <section className="section-spacing bg-[hsl(var(--light-gray))]">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">Our Premium Services</h2>
              <p className="text-[16px] text-[hsl(var(--dark-slate))] font-['Inter']">Comprehensive facility management solutions delivered with unmatched professionalism and operational excellence.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {[
                { title: 'Housekeeping', icon: Sparkles, desc: 'Professional cleaning and sanitization services ensuring pristine environments for businesses.' },
                { title: 'Security Services', icon: Shield, desc: 'Trained security personnel and surveillance protocols to protect your physical assets.' },
                { title: 'Pest Control', icon: Bug, desc: 'Targeted, eco-friendly pest management to ensure health and safety compliance.' },
                { title: 'Staffing Solutions', icon: Users, desc: 'Reliable deployment of skilled workforce for various operational requirements.' },
                { title: 'Technical Maintenance', icon: Wrench, desc: 'Preventative and reactive maintenance for electrical, plumbing, and HVAC systems.' },
                { title: 'Payroll Management', icon: FileText, desc: 'End-to-end payroll processing and statutory compliance for facility staff.' }
              ].map((service, i) => (
                <motion.div 
                  key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUpVariants}
                  className="bg-[hsl(var(--white))] rounded-[16px] p-6 shadow-soft border border-[hsl(var(--borders))] hover-lift flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 rounded-[12px] bg-[hsl(var(--light-gray))] flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-[hsl(var(--deep-navy))]" />
                  </div>
                  <h3 className="text-[20px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] mb-3">{service.title}</h3>
                  <p className="text-[14px] text-[hsl(var(--dark-slate))] font-['Inter'] mb-6 flex-grow">{service.desc}</p>
                  <Link to="/services" className="mt-auto">
                    <Button variant="outline" className="border-[hsl(var(--borders))] text-[hsl(var(--deep-navy))] hover:bg-[hsl(var(--light-gray))]">
                      Learn More
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center">
              <Link to="/services" className="inline-flex items-center gap-2 text-[hsl(var(--royal-blue))] font-semibold hover:underline decoration-2 underline-offset-4">
                View All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 6: WHY CHOOSE RSSFMS */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">Why Choose RSSFMS</h2>
              <p className="text-[16px] text-[hsl(var(--dark-slate))] font-['Inter']">We stand apart through our commitment to quality, transparency, and relentless operational support.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Police Verified Staff', icon: UserCheck, desc: '100% background-checked personnel ensuring total security.' },
                { title: 'Dedicated Site Supervisors', icon: Award, desc: 'On-site leadership to monitor daily operations seamlessly.' },
                { title: '24×7 Customer Support', icon: Clock, desc: 'Round-the-clock rapid response for any operational escalations.' },
                { title: 'Customized Facility Plans', icon: FileBadge, desc: 'Tailored SOPs based on your specific industry requirements.' },
                { title: 'Experienced Workforce', icon: Users, desc: 'Rigorous training programs for high-quality service delivery.' },
                { title: 'Rapid Emergency Response', icon: Zap, desc: 'Quick deployment capabilities for urgent facility needs.' }
              ].map((feature, i) => (
                <motion.div 
                  key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUpVariants}
                  className="bg-[hsl(var(--white))] rounded-[16px] p-[24px] shadow-soft border border-[hsl(var(--borders))] hover-lift flex flex-col"
                >
                  <feature.icon className="w-10 h-10 text-[hsl(var(--emerald-green))] mb-4" />
                  <h3 className="text-[18px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] mb-2">{feature.title}</h3>
                  <p className="text-[14px] text-[hsl(var(--dark-slate))] font-['Inter']">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: INDUSTRIES WE SERVE */}
        <section className="section-spacing bg-[hsl(var(--light-gray))]">
          <div className="container-custom">
            <h2 className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-16">Industries We Serve</h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'IT & Technology', icon: Monitor, desc: 'Specialized cleaning for sensitive server rooms and corporate IT parks.' },
                { title: 'Healthcare', icon: Hospital, desc: 'Hospital-grade sanitization meeting strict medical compliance.' },
                { title: 'Education', icon: GraduationCap, desc: 'Safe and hygienic environments for schools and universities.' },
                { title: 'Commercial Offices', icon: Building2, desc: 'Comprehensive management for multi-tenant buildings.' },
                { title: 'Residential Communities', icon: Home, desc: 'Integrated services for premium gated communities.' },
                { title: 'Manufacturing', icon: Factory, desc: 'Heavy-duty maintenance for industrial facilities.' },
                { title: 'Warehouses', icon: Warehouse, desc: 'Large-scale cleaning and security for logistics hubs.' },
                { title: 'Retail', icon: ShoppingCart, desc: 'High-footfall area management and janitorial services.' }
              ].map((industry, i) => (
                <motion.div 
                  key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUpVariants}
                  className="bg-[hsl(var(--white))] rounded-[16px] p-[24px] shadow-soft border border-[hsl(var(--borders))] hover-lift flex flex-col items-center text-center group"
                >
                  <industry.icon className="w-14 h-14 text-[hsl(var(--deep-navy))] mb-4 transition-colors group-hover:text-[hsl(var(--emerald-green))]" />
                  <h3 className="text-[18px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] mb-2">{industry.title}</h3>
                  <p className="text-[14px] text-[hsl(var(--dark-slate))] font-['Inter']">{industry.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: OUR SERVICE PROCESS */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <h2 className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-16">Our Service Process</h2>
            
            <div className="relative flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-4">
              {/* Connecting Line Desktop */}
              <div className="hidden lg:block absolute top-[30px] left-0 w-full h-[2px] bg-[hsl(var(--borders))] -z-10">
                <div className="h-full bg-[hsl(var(--emerald-green))] w-3/4 animate-[pulse_3s_ease-in-out_infinite]" />
              </div>

              {[
                { step: '01', title: 'Site Inspection' },
                { step: '02', title: 'Customized Proposal' },
                { step: '03', title: 'Staff Deployment' },
                { step: '04', title: 'Quality Monitoring' },
                { step: '05', title: 'Continuous Support' }
              ].map((process, i) => (
                <motion.div 
                  key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUpVariants}
                  className="flex flex-col items-center text-center relative bg-[hsl(var(--white))] lg:bg-transparent"
                >
                  <div className="w-[60px] h-[60px] rounded-full bg-[hsl(var(--light-gray))] border-2 border-[hsl(var(--emerald-green))] flex items-center justify-center mb-4 text-[24px] font-bold text-[hsl(var(--emerald-green))] font-['Poppins'] bg-[hsl(var(--white))]">
                    {process.step}
                  </div>
                  <h3 className="text-[16px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))]">{process.title}</h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9: FEATURED PROJECTS */}
        <section className="section-spacing bg-[hsl(var(--light-gray))]">
          <div className="container-custom">
            <h2 className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-16">Featured Projects</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  title: 'Corporate Office Complex', 
                  img: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122822_4e9f34c7-2b32-43c2-8ee8-bc200d831fc7.png',
                  desc: 'Complete facility management for a 50,000 sq ft IT park.',
                  services: 'Housekeeping + Security',
                  results: ['Zero safety incidents', '100% compliance rate']
                },
                { 
                  title: 'Premium Healthcare Facility', 
                  img: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131442_c1241e38-56ca-4439-b73b-264b84052bc3.png',
                  desc: 'Integrated services for a multi-specialty hospital.',
                  services: 'Security + Maintenance',
                  results: ['24/7 gate security', 'Preventative HVAC care']
                },
                { 
                  title: 'Industrial Manufacturing Plant', 
                  img: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131444_c95eacd6-3e8c-4b7c-be2f-f178f60bd364.png',
                  desc: 'Heavy-duty cleaning and technical support.',
                  services: 'Technical Maintenance + Cleaning',
                  results: ['Reduced downtime by 15%', 'Passed global safety audit']
                }
              ].map((project, i) => (
                <motion.div 
                  key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUpVariants}
                  className="bg-[hsl(var(--white))] rounded-[16px] shadow-soft border border-[hsl(var(--borders))] overflow-hidden hover-lift flex flex-col"
                >
                  <div className="h-[200px] w-full overflow-hidden">
                    <img src={project.img} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                  </div>
                  <div className="p-[24px] flex flex-col flex-grow">
                    <h3 className="text-[20px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] mb-2">{project.title}</h3>
                    <p className="text-[12px] font-semibold text-[hsl(var(--emerald-green))] mb-3 uppercase tracking-wider">{project.services}</p>
                    <p className="text-[14px] text-[hsl(var(--dark-slate))] font-['Inter'] mb-4">{project.desc}</p>
                    <ul className="space-y-1 mt-auto">
                      {project.results.map((res, idx) => (
                        <li key={idx} className="text-[13px] text-[hsl(var(--dark-slate))] flex items-center gap-2">
                          <Check className="w-3 h-3 text-[hsl(var(--emerald-green))]" /> {res}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 10: CLIENT TESTIMONIALS */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <h2 className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-16">What Our Clients Say</h2>
            
            <div className="relative max-w-4xl mx-auto px-4 sm:px-12">
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex">
                  {[
                    { name: 'Rajesh Sharma', company: 'TechNova Solutions', text: 'RSSFMS completely transformed our office hygiene standards. Their team is professional, punctual, and highly efficient.', avatar: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260701_055549_a953c8ff-4233-47e2-8832-3095da31213b.png' },
                    { name: 'Priya Reddy', company: 'Meridian Apartments', text: 'The security personnel provided are highly trained and courteous. We feel incredibly safe with their 24/7 presence.', avatar: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260701_055607_13a80995-e78b-4ed2-ac96-a026118c446a.png' },
                    { name: 'Vikram Singh', company: 'Apex Logistics', text: 'Managing a warehouse is tough, but RSSFMS made it seamless with their reliable staffing and maintenance services.', avatar: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260701_055549_352d19aa-7628-4a26-ba8c-23bb60e585cf.png' },
                    { name: 'Anita Desai', company: 'Global Health Clinic', text: 'Their attention to detail in medical cleaning compliance is outstanding. Highly recommended for healthcare facilities.', avatar: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260701_055608_7d7e425c-c8fa-42de-a496-fbf6844a52ca.png' }
                  ].map((testimonial, i) => (
                    <div key={i} className="flex-[0_0_100%] min-w-0 pl-4 pr-4">
                      <div className="bg-[hsl(var(--light-gray))] p-[32px] rounded-[16px] shadow-soft border border-[hsl(var(--borders))] text-center flex flex-col items-center">
                        <div className="flex gap-1 mb-6">
                          {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-[hsl(var(--emerald-green))] text-[hsl(var(--emerald-green))]" />)}
                        </div>
                        <p className="text-[16px] md:text-[18px] text-[hsl(var(--dark-slate))] font-['Inter'] italic mb-8 max-w-2xl">"{testimonial.text}"</p>
                        <div className="w-[80px] h-[80px] rounded-full bg-[hsl(var(--borders))] overflow-hidden mb-4">
                          <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
                        </div>
                        <h4 className="text-[16px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))]">{testimonial.name}</h4>
                        <span className="text-[14px] text-[hsl(var(--dark-slate))]">{testimonial.company}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => emblaApi?.scrollPrev()} 
                className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-[hsl(var(--white))] rounded-full shadow-md flex items-center justify-center border border-[hsl(var(--borders))] text-[hsl(var(--deep-navy))] hover:text-[hsl(var(--emerald-green))] z-10"
                aria-label="Previous testimonial"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => emblaApi?.scrollNext()} 
                className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-[hsl(var(--white))] rounded-full shadow-md flex items-center justify-center border border-[hsl(var(--borders))] text-[hsl(var(--deep-navy))] hover:text-[hsl(var(--emerald-green))] z-10"
                aria-label="Next testimonial"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 11: CERTIFICATIONS */}
        <section className="py-[60px] bg-[hsl(var(--light-gray))]">
          <div className="container-custom">
            <h2 className="text-[28px] md:text-[32px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-10">Our Commitments & Standards</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                { title: 'GST Registered', icon: FileText },
                { title: 'Trained Workforce', icon: Users },
                { title: 'Safety Compliance', icon: ShieldCheck },
                { title: 'Quality Assurance', icon: Award },
                { title: 'Customer Satisfaction', icon: ThumbsUp },
                { title: 'Reliable Service', icon: Clock }
              ].map((cert, i) => (
                <div key={i} className="flex flex-col items-center justify-center text-center p-4 group">
                  <cert.icon className="w-10 h-10 text-[hsl(var(--deep-navy))] mb-3 transition-transform group-hover:scale-110" />
                  <span className="text-[14px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))]">{cert.title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 12: FAQ */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom max-w-3xl">
            <h2 className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-12">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                { q: "What facility management services do you provide?", a: "We provide comprehensive services including housekeeping, security, pest control, technical maintenance, staffing, and payroll management." },
                { q: "Which industries do you serve?", a: "We serve IT parks, hospitals, educational institutions, commercial offices, manufacturing plants, warehouses, and premium residential communities across Hyderabad." },
                { q: "Do you provide trained staff?", a: "Yes, all our staff members undergo rigorous background checks, police verification, and specialized training tailored to their roles." },
                { q: "Can services be customized?", a: "Absolutely. We conduct a thorough site inspection and design a customized facility management proposal that perfectly aligns with your specific operational needs." },
                { q: "Which areas do you cover?", a: "We provide services throughout Hyderabad, Secunderabad, and the surrounding industrial and IT corridors." },
                { q: "How can I request a quotation?", a: "You can request a free quote by filling out the contact form on our website or calling our 24/7 customer support line to schedule a site inspection." }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-[hsl(var(--white))] border border-[hsl(var(--borders))] rounded-[16px] shadow-sm px-6 overflow-hidden data-[state=open]:border-[hsl(var(--emerald-green))]">
                  <AccordionTrigger className="hover:no-underline text-[16px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] data-[state=open]:text-[hsl(var(--emerald-green))] py-4">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[14px] text-[hsl(var(--dark-slate))] font-['Inter'] pb-4">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* SECTION 13: LATEST ARTICLES */}
        <section className="section-spacing bg-[hsl(var(--light-gray))]">
          <div className="container-custom">
            <h2 className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-16">Insights & Resources</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  title: 'Top 5 Hygiene Standards for Corporate Offices in 2024', 
                  img: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122358_21024826-c696-4590-bd58-d81063406f76.png',
                  tag: 'Corporate', date: 'Oct 15, 2023',
                  excerpt: 'Learn the essential cleaning protocols that modern IT parks and offices must implement to ensure employee safety.'
                },
                { 
                  title: 'Why Integrated Facility Management is Cost-Effective', 
                  img: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131447_8845176d-17a2-40ab-a431-749ec8eaedd7.png',
                  tag: 'Management', date: 'Nov 02, 2023',
                  excerpt: 'Discover how bundling security, cleaning, and maintenance under one vendor reduces operational overhead.'
                },
                { 
                  title: 'Security Protocols for Premium Residential Societies', 
                  img: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122820_705500dd-c4a3-4fc4-b185-4dc69a7df75a.png',
                  tag: 'Security', date: 'Nov 18, 2023',
                  excerpt: 'A comprehensive guide on deploying trained guards and surveillance for gated communities in Hyderabad.'
                }
              ].map((blog, i) => (
                <motion.div 
                  key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideUpVariants}
                  className="bg-[hsl(var(--white))] rounded-[16px] shadow-soft border border-[hsl(var(--borders))] overflow-hidden hover-lift flex flex-col"
                >
                  <div className="h-[220px] w-full overflow-hidden relative">
                    <img src={blog.img} alt={blog.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                    <span className="absolute top-4 left-4 bg-[hsl(var(--emerald-green))] text-white text-[12px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                      {blog.tag}
                    </span>
                  </div>
                  <div className="p-[24px] flex flex-col flex-grow">
                    <div className="flex items-center gap-2 text-[12px] text-[hsl(var(--dark-slate))] mb-3">
                      <Calendar className="w-3 h-3" /> {blog.date}
                    </div>
                    <h3 className="text-[18px] font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] mb-3 line-clamp-2">{blog.title}</h3>
                    <p className="text-[14px] text-[hsl(var(--dark-slate))] font-['Inter'] mb-4 flex-grow">{blog.excerpt}</p>
                    <Link to="/blog" className="inline-flex items-center gap-2 text-[hsl(var(--royal-blue))] font-semibold hover:underline decoration-2 mt-auto w-fit">
                      Read More <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 14: FINAL CTA */}
        <section className="py-[80px] bg-[hsl(var(--deep-navy))]">
          <div className="container-custom">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="text-center flex flex-col items-center"
            >
              <h2 className="text-[32px] md:text-[40px] font-['Poppins'] font-bold text-[hsl(var(--white))] mb-6 text-balance">
                Ready to Simplify Your Facility Operations?
              </h2>
              <p className="text-[16px] text-[hsl(var(--white))]/90 font-['Inter'] mb-10 max-w-[600px] leading-[1.6]">
                Partner with RSSFMS for reliable housekeeping, security, staffing, maintenance, and integrated facility management services across Hyderabad.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center sm:w-auto">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto h-12 px-8 rounded-[8px] font-semibold bg-[hsl(var(--emerald-green))] hover:bg-[hsl(var(--emerald-green))/90] hover:-translate-y-1 transition-transform text-white">
                    Request Free Quote
                  </Button>
                </Link>
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button variant="secondary" className="w-full sm:w-auto h-12 px-8 rounded-[8px] font-semibold hover:-translate-y-1 transition-transform bg-white border-2 border-white text-[#0B2A4A] hover:bg-[#F7F9FC]">
                    Schedule Site Inspection
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default HomePage;
