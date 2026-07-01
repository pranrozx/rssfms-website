
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Target, Eye, Heart, CheckCircle,
  Award, Clock, Settings, User, AlertCircle,
  Briefcase, Zap, Sparkles, Shield, Wrench, Headphones,
  BookOpen, AlertTriangle, BarChart3, Smile, Leaf,
  Code, Building2, Home, Factory, Package, ShoppingCart, MapPin, Users2
} from 'lucide-react';

import Header from '@/components/Header.jsx';
import ClientsMarquee from '@/components/ClientsMarquee.jsx';
import Footer from '@/components/Footer.jsx';
import Breadcrumb from '@/components/Breadcrumb.jsx';
import StatisticCard from '@/components/StatisticCard.jsx';
import TimelineItem from '@/components/TimelineItem.jsx';
import FeatureCard from '@/components/FeatureCard.jsx';
import TeamCategoryCard from '@/components/TeamCategoryCard.jsx';
import IndustryCard from '@/components/IndustryCard.jsx';

import { generateMetaTags } from '@/utils/seo.js';

export default function AboutPage() {
  const metaTags = generateMetaTags({
    title: 'About RSSFMS | Premium Facility Management Company',
    description: 'Discover RSS Facility Management Services. With over 15 years of excellence, we are Hyderabad\'s most trusted integrated facility management provider.',
    url: 'https://rssfms.com/about'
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

      <main>
        {/* SECTION 1 - HERO BANNER */}
        <section className="relative h-[500px] flex items-center justify-center overflow-hidden bg-[hsl(var(--white))]">
          <div 
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122354_c63b19ad-7475-4dee-8a05-1e43fda3fce1.png)` }}
          />
          <div className="absolute inset-0 z-0 bg-[rgba(11,42,74,0.6)]" />

          <div className="container-custom relative z-10 text-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-4xl mx-auto flex flex-col items-center"
            >
              <h1 className="text-[32px] md:text-[44px] font-['Poppins'] font-bold text-white mb-6 leading-tight text-balance">
                About RSS Facility Management Services
              </h1>
              <p className="text-[16px] font-['Inter'] text-white/90 mb-8 leading-relaxed max-w-2xl text-balance">
                Professional facility management solutions designed to enhance operational efficiency, ensure safety, and create superior workspaces for modern businesses.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Link to="/services" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto btn-primary">
                    Learn About Our Services
                  </button>
                </Link>
                <Link to="/contact" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto btn-secondary">
                    Request Free Quote
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2 - OUR STORY */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative w-full aspect-[4/5] rounded-[12px] shadow-soft overflow-hidden"
              >
                <img
                  src="https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122356_e487982a-a600-4a32-bb1a-2a556f5bee76.png"
                  alt="RSSFMS Facility Management Team Illustration"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col"
              >
                <h2 className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-8">
                  Our Story
                </h2>
                <div className="flex flex-col gap-[16px] text-[16px] font-['Inter'] text-[hsl(var(--dark-slate))] leading-[1.6]">
                  <p>
                    Established over 15 years ago, RSS Facility Management Services was founded with a singular vision: to elevate the standard of facility maintenance and security in India's rapidly growing corporate sectors. We recognized that modern businesses require more than just basic cleaning—they need a reliable partner capable of managing complex operational environments.
                  </p>
                  <p>
                    Our uncompromising commitment to quality and process-driven service delivery fueled our steady expansion. By continuously investing in advanced training programs, safety protocols, and modern equipment, we quickly transitioned from a localized service provider to a comprehensive facility management organization trusted across the region.
                  </p>
                  <p>
                    Over the years, our growth has been entirely organic, driven by client referrals and an impeccable track record. Today, we manage millions of square feet across IT parks, medical facilities, educational institutions, and luxury residential communities, deploying thousands of verified professionals daily.
                  </p>
                  <p>
                    With 15+ years of excellence, RSSFMS remains dedicated to the core principles that started it all: unwavering integrity, absolute professionalism, and a steadfast focus on creating safe, pristine, and fully optimized environments for our clients to thrive.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <ClientsMarquee />

        {/* SECTION 3 - MISSION, VISION & CORE VALUES */}
        <section className="section-spacing bg-[hsl(var(--light-gray))]">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Mission Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="card-premium flex flex-col hover-lift"
              >
                <div className="w-[80px] h-[80px] rounded-[16px] bg-[hsl(var(--emerald-green))]/10 flex items-center justify-center mb-6">
                  <Target className="w-[40px] h-[40px] text-[hsl(var(--emerald-green))]" />
                </div>
                <h3 className="text-[20px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                  Our Mission
                </h3>
                <p className="text-[14px] font-['Inter'] text-[hsl(var(--dark-slate))] leading-relaxed">
                  To provide dependable, professional facility management solutions that maintain optimal hygiene, strict security, and flawless technical operations, empowering businesses to focus exclusively on their core objectives.
                </p>
              </motion.div>

              {/* Vision Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="card-premium flex flex-col hover-lift"
              >
                <div className="w-[80px] h-[80px] rounded-[16px] bg-[hsl(var(--emerald-green))]/10 flex items-center justify-center mb-6">
                  <Eye className="w-[40px] h-[40px] text-[hsl(var(--emerald-green))]" />
                </div>
                <h3 className="text-[20px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                  Our Vision
                </h3>
                <p className="text-[14px] font-['Inter'] text-[hsl(var(--dark-slate))] leading-relaxed">
                  To become Hyderabad's most trusted integrated facility management company, recognized for setting industry benchmarks in service quality, employee welfare, and sustainable operational practices.
                </p>
              </motion.div>

              {/* Core Values Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="card-premium flex flex-col hover-lift"
              >
                <div className="w-[80px] h-[80px] rounded-[16px] bg-[hsl(var(--emerald-green))]/10 flex items-center justify-center mb-6">
                  <Heart className="w-[40px] h-[40px] text-[hsl(var(--emerald-green))]" />
                </div>
                <h3 className="text-[20px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                  Core Values
                </h3>
                <ul className="flex flex-col gap-2">
                  {['Integrity', 'Professionalism', 'Reliability', 'Safety', 'Customer First', 'Innovation', 'Quality'].map((val, i) => (
                    <li key={i} className="flex items-center gap-3 text-[14px] font-['Inter'] text-[hsl(var(--dark-slate))]">
                      <CheckCircle className="w-[16px] h-[16px] text-[hsl(var(--emerald-green))]" />
                      {val}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 4 - OUR JOURNEY */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom max-w-4xl">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-16"
            >
              Our Journey
            </motion.h2>

            <div className="flex flex-col">
              <TimelineItem 
                number="01"
                title="Company Founded"
                description="RSSFMS began its operations focused on providing high-quality corporate housekeeping services."
                icon={Building2}
              />
              <TimelineItem 
                number="02"
                title="Expanded Workforce"
                description="Implemented structured training programs and expanded the workforce to include specialized security personnel."
                icon={Users2}
              />
              <TimelineItem 
                number="03"
                title="100 Corporate Clients"
                description="Reached a major milestone of serving 100 dedicated corporate clients across major IT corridors."
                icon={Award}
              />
              <TimelineItem 
                number="04"
                title="Integrated Services"
                description="Launched technical maintenance and comprehensive facility management solutions under one umbrella."
                icon={Settings}
              />
              <TimelineItem 
                number="05"
                title="200+ Clients Served"
                description="Expanded service delivery across diverse industries including healthcare, retail, and manufacturing."
                icon={Briefcase}
              />
              <TimelineItem 
                number="06"
                title="15+ Years of Excellence"
                description="Celebrating over a decade and a half of industry leadership, continuous innovation, and flawless operational records."
                icon={CheckCircle}
                isLast={true}
              />
            </div>
          </div>
        </section>

        {/* SECTION 5 - WHY BUSINESSES CHOOSE RSSFMS */}
        <section className="section-spacing bg-[hsl(var(--light-gray))]">
          <div className="container-custom">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-16"
            >
              Why Businesses Choose RSSFMS
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <FeatureCard 
                icon={Award} 
                title="Experienced Workforce" 
                description="Our team consists of highly trained, background-verified professionals equipped to handle diverse facility challenges." 
              />
              <FeatureCard 
                icon={Clock} 
                title="24×7 Operational Support" 
                description="Round-the-clock service management and rapid response teams ensuring your facility never faces downtime." 
              />
              <FeatureCard 
                icon={Settings} 
                title="Customized Facility Solutions" 
                description="We design tailored SOPs and maintenance schedules specifically aligned with your industry's requirements." 
              />
              <FeatureCard 
                icon={User} 
                title="Dedicated Site Supervisors" 
                description="On-site leadership to guarantee seamless execution, quality control, and immediate problem resolution." 
              />
              <FeatureCard 
                icon={CheckCircle} 
                title="Quality Assurance" 
                description="Strict adherence to quality standards with regular audits to maintain impeccable hygiene and security." 
              />
              <FeatureCard 
                icon={AlertCircle} 
                title="Rapid Response" 
                description="A dedicated mobile task force ready to be deployed immediately for emergencies and urgent requirements." 
              />
            </div>
          </div>
        </section>

        {/* SECTION 6 - OUR TEAM */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <div className="text-center mb-16 flex flex-col items-center">
              <motion.h2 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-6"
              >
                The People Behind RSSFMS
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-[16px] font-['Inter'] text-[hsl(var(--dark-slate))] max-w-[700px] leading-relaxed text-balance"
              >
                Our success is driven by the dedication, expertise, and relentless hard work of our diverse teams. From strategic planners to front-line heroes, we operate as one cohesive unit.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <TeamCategoryCard 
                icon={Briefcase}
                title="Management & Leadership"
                description="Industry veterans who orchestrate seamless operations and strategic growth, ensuring we exceed client expectations."
                imageUrl="https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122356_e487982a-a600-4a32-bb1a-2a556f5bee76.png"
              />
              <TeamCategoryCard 
                icon={Shield}
                title="Security Personnel"
                description="Vigilant, police-verified guards trained in threat detection, access control, and emergency response protocols."
                imageUrl="https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122820_705500dd-c4a3-4fc4-b185-4dc69a7df75a.png"
              />
              <TeamCategoryCard 
                icon={Sparkles}
                title="Housekeeping Experts"
                description="Dedicated professionals committed to maintaining impeccable hygiene and presentation across massive corporate spaces."
                imageUrl="https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131440_f4328ff2-4b4c-46c7-a316-d67ab63ffbfd.png"
              />
              <TeamCategoryCard 
                icon={Wrench}
                title="Technical Crew"
                description="Certified technicians, electricians, and plumbers handling critical infrastructure maintenance safely."
                imageUrl="https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122804_15e9d66e-cc78-4367-8c5f-ce27f3a8f74c.png"
              />
              <TeamCategoryCard 
                icon={Zap}
                title="Rapid Response Team"
                description="A highly mobile unit ready to tackle unexpected facility breakdowns or specialized deep-cleaning requests."
                imageUrl="https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131444_c95eacd6-3e8c-4b7c-be2f-f178f60bd364.png"
              />
              <TeamCategoryCard 
                icon={Headphones}
                title="Client Support"
                description="Our 24/7 communications hub that ensures every client request is routed, tracked, and resolved instantly."
                imageUrl="https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131447_8845176d-17a2-40ab-a431-749ec8eaedd7.png"
              />
            </div>
          </div>
        </section>

        {/* SECTION 7 - QUALITY, SAFETY & COMPLIANCE */}
        <section className="section-spacing bg-[hsl(var(--light-gray))]">
          <div className="container-custom">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-16 text-balance"
            >
              Our Commitment to Quality, Safety & Compliance
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <FeatureCard 
                icon={BookOpen} 
                title="Continuous Employee Training" 
                description="Ongoing skill enhancement programs covering safety protocols, modern equipment usage, and soft skills." 
              />
              <FeatureCard 
                icon={AlertTriangle} 
                title="Rigorous Safety Procedures" 
                description="Strict adherence to OSHA guidelines, ensuring a secure working environment for our staff and your employees." 
              />
              <FeatureCard 
                icon={BarChart3} 
                title="Quality Monitoring & Audits" 
                description="Systematic multi-level inspections by senior auditors to guarantee uninterrupted service excellence." 
              />
              <FeatureCard 
                icon={Smile} 
                title="Customer Satisfaction Focus" 
                description="Proactive feedback mechanisms implemented to dynamically refine our service delivery models." 
              />
              <FeatureCard 
                icon={Leaf} 
                title="Environmental Responsibility" 
                description="Utilization of eco-friendly chemicals and sustainable waste management practices to lower carbon footprints." 
              />
              <FeatureCard 
                icon={Shield} 
                title="Emergency Preparedness" 
                description="Comprehensive disaster management training enabling staff to safely navigate fires, medical crises, or breaches." 
              />
            </div>
          </div>
        </section>

        {/* SECTION 8 - INDUSTRIES WE SERVE */}
        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-16"
            >
              Industries We Serve
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <IndustryCard icon={Code} title="IT Parks" description="Specialized upkeep for tech environments and server rooms." />
              <IndustryCard icon={Heart} title="Hospitals" description="Stringent sanitization meeting healthcare compliances." />
              <IndustryCard icon={BookOpen} title="Schools" description="Safe, clean learning spaces for educational bodies." />
              <IndustryCard icon={Building2} title="Commercial Offices" description="Premium facility management for corporate hubs." />
              <IndustryCard icon={Home} title="Residential Communities" description="Integrated services for luxury gated properties." />
              <IndustryCard icon={Factory} title="Manufacturing" description="Heavy-duty maintenance for industrial plants." />
              <IndustryCard icon={Package} title="Warehouses" description="Scale-appropriate logistics hub management." />
              <IndustryCard icon={ShoppingCart} title="Retail" description="Impeccable hygiene for high-footfall shopping centers." />
            </div>
          </div>
        </section>

        {/* SECTION 9 - COMPANY STATISTICS */}
        <section className="section-spacing bg-[hsl(var(--light-gray))]">
          <div className="container-custom">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-16"
            >
              Our Impact & Growth
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <StatisticCard icon={Building2} number="200" label="Corporate Clients" />
              <StatisticCard icon={Users2} number="1000" label="Professional Workforce" />
              <StatisticCard icon={MapPin} number="100" label="Managed Locations" />
              <StatisticCard icon={Award} number="15" label="Years of Experience" />
            </div>
          </div>
        </section>

        {/* SECTION 10 - FINAL CTA */}
        <section className="py-[80px] bg-[hsl(var(--deep-navy))]">
          <div className="container-custom px-[40px]">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.6 }}
              className="text-center flex flex-col items-center"
            >
              <h2 className="text-[32px] md:text-[44px] font-['Poppins'] font-bold text-[hsl(var(--white))] mb-6 text-balance">
                Partner With Hyderabad's Trusted Facility Management Company
              </h2>
              <p className="text-[16px] text-[hsl(var(--white))]/90 font-['Inter'] mb-10 max-w-[700px] leading-[1.6] text-balance">
                Leverage our 15+ years of industry experience. Get comprehensive, tailored solutions for housekeeping, security, pest control, staffing, and technical maintenance that elevate your business operations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center">
                <Link to="/contact" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto inline-flex items-center justify-center bg-[hsl(var(--emerald-green))] text-[hsl(var(--white))] font-semibold rounded-[8px] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:brightness-110 active:scale-[0.98] px-8 h-12">
                    Request Free Quote
                  </button>
                </Link>
                <Link to="/contact" className="w-full sm:w-auto">
                  <button className="w-full sm:w-auto inline-flex items-center justify-center bg-transparent text-[hsl(var(--white))] border-2 border-[hsl(var(--white))] font-semibold rounded-[8px] transition-all duration-300 hover:-translate-y-1 hover:bg-[hsl(var(--white))] hover:text-[hsl(var(--deep-navy))] active:scale-[0.98] px-8 h-12">
                    Contact Our Team
                  </button>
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
