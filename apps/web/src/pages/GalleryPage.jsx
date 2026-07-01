
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import FloatingWhatsApp from '@/components/FloatingWhatsApp.jsx';
import Breadcrumb from '@/components/Breadcrumb.jsx';
import ImageGallery from '@/components/ImageGallery.jsx';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';
import { generateMetaTags } from '@/utils/seo.js';

function GalleryPage() {
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.1 });

  const metaTags = generateMetaTags({
    title: 'Facility Management Gallery | RSSFMS',
    description: 'View our professional facility management projects and cleaning services gallery in Hyderabad.',
    keywords: 'Facility Management Gallery, Professional Cleaning Services Gallery',
    image: 'https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131440_f4328ff2-4b4c-46c7-a316-d67ab63ffbfd.png',
    url: 'https://rssfms.com/gallery'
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
      </Helmet>

      <Header />
      <div className="pt-20">
        <Breadcrumb />
      </div>
      <FloatingWhatsApp />

      <section className="py-20 bg-muted">
        <div className="container-custom">
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 20 }}
            animate={headerVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="mb-6">Facility Management Gallery</h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-balance">
              Explore our visual portfolio demonstrating pristine housekeeping, robust security implementations, and comprehensive <Link to="/services" className="text-primary hover:underline">facility maintenance</Link> across premier Hyderabad properties.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          {/* H2 for SEO structuring the gallery section */}
          <h2 className="sr-only">Project Categories and Demonstrations</h2>
          <ImageGallery />
        </div>
      </section>

      <Footer />
    </>
  );
}

export default GalleryPage;
