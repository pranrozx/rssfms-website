
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import FloatingWhatsApp from '@/components/FloatingWhatsApp.jsx';
import Breadcrumb from '@/components/Breadcrumb.jsx';
import IndustryCard from '@/components/IndustryCard.jsx';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';
import { generateMetaTags } from '@/utils/seo.js';
import { serviceSchema } from '@/utils/schemas.js';

const industries = [
  {
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122822_4e9f34c7-2b32-43c2-8ee8-bc200d831fc7.png',
    title: 'IT Companies & Corporate Parks',
    description: 'Hyderabad is a major tech hub. We provide specialized facility management for IT campuses and corporate offices, ensuring pristine, distraction-free workspaces. Our services encompass intensive tech-safe cleaning protocols, rigid access control security tailored for intellectual property protection, and 24/7 technical maintenance for HVAC and critical electrical infrastructure to ensure zero operational downtime.',
    featured: true,
  },
  {
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131442_c1241e38-56ca-4439-b73b-264b84052bc3.png',
    title: 'Hospitals & Healthcare',
    description: 'Healthcare facilities demand an entirely different caliber of sanitation. Our medical-grade housekeeping employs stringent infection control protocols and specialized waste disposal. We provide sensitive security measures and highly responsive technical maintenance to ensure life-saving equipment and hygienic environments remain uncompromised at all times.',
    featured: true,
  },
  {
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131551_b9d8cf91-3a4f-463c-9e1e-67b7307ebe87.png',
    title: 'Educational Institutions',
    description: 'Schools and universities require safe, highly sanitized environments conducive to learning. We deploy child-friendly, non-toxic cleaning products alongside robust campus security solutions that monitor perimeters and control visitor access, giving parents and staff absolute peace of mind.',
  },
  {
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131512_ea8afde1-6151-4550-8095-3d34bedb7513.png',
    title: 'Residential Apartments',
    description: 'For premium residential societies and gated communities, we offer holistic residential facility management. This includes daily common area housekeeping, strict round-the-clock entry security, prompt plumbing and electrical maintenance, and seasonal pest control, significantly elevating the standard of living for residents.',
  },
  {
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122758_2e9e4c80-874b-4c64-a045-fd25c8f56de6.png',
    title: 'Shopping Malls & Retail',
    description: 'High-traffic retail environments require constant, invisible maintenance to ensure a premium customer experience. We deploy dynamic housekeeping teams for continuous washroom and floor care, alongside vigilant security personnel trained in crowd management and theft deterrence.',
  },
  {
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131444_c95eacd6-3e8c-4b7c-be2f-f178f60bd364.png',
    title: 'Factories & Manufacturing',
    description: 'Industrial facilities operate under harsh conditions and strict safety compliance rules. Our industrial facility management emphasizes rigorous safety compliance, heavy-duty floor scrubbing, specialized equipment maintenance support, and perimeter security designed to monitor massive logistics movements efficiently.',
  },
  {
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122804_15e9d66e-cc78-4367-8c5f-ce27f3a8f74c.png',
    title: 'Logistics & Warehouses',
    description: 'Logistics hubs require expansive spatial management. We provide robust access control to prevent inventory shrinkage, intensive pest control to protect stored goods, and large-scale mechanized cleaning that keeps massive warehouse floors clear of hazardous debris.',
  },
  {
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122803_9b4188e8-3ec9-42dc-809d-fb71f1b3d07f.png',
    title: 'Hotels & Hospitality',
    description: 'In hospitality, perception is everything. Our services augment your existing operations with supplemental high-end housekeeping, front-of-house security concierges, and rapid-response technical maintenance that guarantees unparalleled guest satisfaction and flawless aesthetics.',
  },
  {
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122354_c63b19ad-7475-4dee-8a05-1e43fda3fce1.png',
    title: 'Commercial Buildings',
    description: 'Professional multi-tenant office buildings rely on us for shared-space management. We orchestrate comprehensive lobby cleaning, unified building security architectures, and integrated technical services that keep building operations smooth and tenant satisfaction consistently high.',
  },
];

function IndustriesPage() {
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.1 });

  const metaTags = generateMetaTags({
    title: 'Industry-Specific Facility Management Solutions | RSSFMS',
    description: 'Specialized facility management services for IT companies, hospitals, schools, apartments, and shopping malls in Hyderabad.',
    keywords: 'Facility Management for IT Companies, Hospital Facility Management, School Facility Management, Apartment Facility Management, Shopping Mall Facility Management',
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_130918_938d232b-bc98-458a-8633-5d1ce3b01487.png',
    url: 'https://rssfms.com/industries'
  });

  return (
    <>
      <Helmet>
        <title>{metaTags.title}</title>
        <meta name="description" content={metaTags.description} />
        {metaTags.keywords && <meta name="keywords" content={metaTags.keywords} />}
        <meta property="og:title" content={metaTags['og:title']} />
        <meta property="og:description" content={metaTags['og:description']} />
        {metaTags['og:image'] && <meta property="og:image" content={metaTags['og:image']} />}
        <meta property="og:url" content={metaTags['og:url']} />
        <meta name="twitter:card" content={metaTags['twitter:card']} />
        <meta name="twitter:title" content={metaTags['twitter:title']} />
        <meta name="twitter:description" content={metaTags['twitter:description']} />
        {metaTags['twitter:image'] && <meta name="twitter:image" content={metaTags['twitter:image']} />}
        <link rel="canonical" href={metaTags.canonical} />
        <meta charSet={metaTags.charset} />
        <meta name="viewport" content={metaTags.viewport} />

        {industries.map((ind, i) => (
          <script key={i} type="application/ld+json">
            {JSON.stringify(serviceSchema(`Facility Management for ${ind.title}`, ind.description.substring(0, 150), ind.image))}
          </script>
        ))}
      </Helmet>

      <Header />
      <div className="pt-20">
        <Breadcrumb />
      </div>
      <FloatingWhatsApp />

      <section className="py-[40px] md:py-[60px] lg:py-[80px] bg-[hsl(var(--light-gray))]">
        <div className="container-custom">
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 20 }}
            animate={headerVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="mb-8 text-balance text-[hsl(var(--deep-navy))]">Industries We Serve</h1>
            <p className="text-xl text-[hsl(var(--dark-slate))] leading-relaxed text-balance">
              Drawing on specialized expertise, we engineer customized facility management solutions that address the unique compliance, traffic, and security challenges of distinct industry sectors.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-[40px] md:py-[60px] lg:py-[80px]">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => (
              <IndustryCard key={index} {...industry} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-[40px] md:py-[60px] lg:py-[80px] bg-[hsl(var(--light-gray))]">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="mb-6 text-[hsl(var(--deep-navy))]">Domain-Specific Mastery</h2>
            <p className="text-[hsl(var(--dark-slate))] mb-12 leading-relaxed text-lg text-balance">
              At RSSFMS, we understand that maintaining a hospital is vastly different from managing a tech campus or a shopping mall. We assign dedicated sector specialists to architect protocols that meet your exact regulatory mandates. 
              Review our <Link to="/services" className="text-[hsl(var(--emerald-green))] font-medium hover:underline">detailed service offerings</Link> or browse our <Link to="/gallery" className="text-[hsl(var(--emerald-green))] font-medium hover:underline">project gallery</Link> to see our diverse expertise in action.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 p-10 bg-[hsl(var(--white))] rounded-[24px] border border-[hsl(var(--borders))] shadow-soft">
              <div>
                <div className="text-[56px] font-bold text-[hsl(var(--emerald-green))] mb-4">9</div>
                <p className="text-[hsl(var(--deep-navy))] font-semibold text-lg">Specialized Sectors</p>
                <p className="text-sm text-[hsl(var(--dark-slate))] mt-2">Customized protocols for each</p>
              </div>
              <div>
                <div className="text-[56px] font-bold text-[hsl(var(--emerald-green))] mb-4">200+</div>
                <p className="text-[hsl(var(--deep-navy))] font-semibold text-lg">Active Enterprise Clients</p>
                <p className="text-sm text-[hsl(var(--dark-slate))] mt-2">Trusting us with their spaces</p>
              </div>
              <div>
                <div className="text-[56px] font-bold text-[hsl(var(--emerald-green))] mb-4">15+</div>
                <p className="text-[hsl(var(--deep-navy))] font-semibold text-lg">Years of Experience</p>
                <p className="text-sm text-[hsl(var(--dark-slate))] mt-2">Refining our methodologies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default IndustriesPage;
