
import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import FloatingWhatsApp from '@/components/FloatingWhatsApp.jsx';
import ServiceHero from '@/components/ServiceHero.jsx';
import ServiceOverview from '@/components/ServiceOverview.jsx';
import BenefitCard from '@/components/BenefitCard.jsx';
import IncludedServicesSection from '@/components/IncludedServicesSection.jsx';
import IndustryCard from '@/components/IndustryCard.jsx';
import ServiceTimeline from '@/components/ServiceTimeline.jsx';
import ServiceFAQ from '@/components/ServiceFAQ.jsx';
import RelatedServices from '@/components/RelatedServices.jsx';
import ServiceCTA from '@/components/ServiceCTA.jsx';
import { locationServices } from '@/data/locationServices.js';
import { generateMetaTags } from '@/utils/seo.js';

export default function TechnicalMaintenanceLocationPage() {
  const { location } = useParams();
  const data = locationServices['technical-maintenance']?.[location];

  if (!data) {
    return <Navigate to="/404" replace />;
  }

  const metaTags = generateMetaTags({
    title: `${data.name} | RSSFMS`,
    description: data.description,
    image: data.heroImage,
  });

  return (
    <>
      <Helmet>
        <title>{metaTags.title}</title>
        <meta name="description" content={metaTags.description} />
      </Helmet>
      
      <Header />
      <FloatingWhatsApp />

      <main className="pt-[72px]">
        <ServiceHero title={data.name} description={data.description} image={data.heroImage} />
        
        <ServiceOverview title={data.name} description={data.description} image={data.overviewImage} />

        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <h2 className="text-[32px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-12">Key Benefits</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.benefits.map((b, i) => <BenefitCard key={i} index={i} {...b} />)}
            </div>
          </div>
        </section>

        <IncludedServicesSection includedServices={data.includedServices} />

        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <h2 className="text-[32px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-12">Industries We Serve</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.industries.map((ind, i) => <IndustryCard key={i} index={i} {...ind} />)}
            </div>
          </div>
        </section>

        <ServiceTimeline steps={data.timelineSteps} />

        <section className="section-spacing bg-[hsl(var(--white))]">
          <div className="container-custom">
            <h2 className="text-[32px] md:text-[36px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] text-center mb-12">Why Choose RSSFMS</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.whyChoose.map((w, i) => <BenefitCard key={i} index={i} {...w} />)}
            </div>
          </div>
        </section>

        <ServiceFAQ faqs={data.faqs} />
        <RelatedServices relatedSlugs={data.relatedServices} />
        <ServiceCTA />
      </main>

      <Footer />
    </>
  );
}
