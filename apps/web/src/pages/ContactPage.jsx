
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import FloatingWhatsApp from '@/components/FloatingWhatsApp.jsx';
import Breadcrumb from '@/components/Breadcrumb.jsx';
import ContactForm from '@/components/ContactForm.jsx';
import { motion } from 'framer-motion';
import { useScrollReveal } from '@/hooks/useScrollReveal.js';
import { generateMetaTags } from '@/utils/seo.js';
import { contactPointSchema } from '@/utils/schemas.js';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

function ContactPage() {
  const [headerRef, headerVisible] = useScrollReveal({ threshold: 0.1 });

  const metaTags = generateMetaTags({
    title: 'Contact RSSFMS | Get Free Facility Management Quote',
    description: 'Contact RSSFMS for facility management services in Hyderabad. Book a free site inspection or get a quote.',
    keywords: 'Contact RSSFMS, Get Free Facility Management Quote, Book Site Inspection',
    image: null,
    url: 'https://rssfms.com/contact'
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

        <script type="application/ld+json">
          {JSON.stringify(contactPointSchema('customer support', '+1-555-123-4567', 'info@rssfms.com'))}
        </script>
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
            <h1 className="mb-6">Contact RSSFMS</h1>
            <p className="text-xl text-muted-foreground leading-relaxed text-balance">
              Ready to elevate your operational efficiency? Contact our experts to book a free site inspection and receive a customized facility management proposal. Learn more <Link to="/about" className="text-primary hover:underline">about our company</Link>.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="mb-6">Send Us a Direct Message</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Fill out the form below detailing your specific <Link to="/services" className="text-primary hover:underline">service requirements</Link> and our deployment team will get back to you within 24 hours.
              </p>
              <ContactForm />
            </div>

            <div className="space-y-8">
              <div>
                <h2 className="mb-6 text-2xl font-bold">Official Contact Information</h2>
                <div className="space-y-6 bg-card p-8 rounded-2xl border border-border/50 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[hsl(var(--secondary))]/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[hsl(var(--secondary))]" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Headquarters Address</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        123 Business Park, Suite 400<br />
                        Hyderabad, Telangana 500081<br />
                        India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[hsl(var(--secondary))]/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-[hsl(var(--secondary))]" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Phone Numbers</h3>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                      <p className="text-muted-foreground">+1 (555) 123-4568</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[hsl(var(--secondary))]/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-[hsl(var(--secondary))]" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Email Addresses</h3>
                      <p className="text-muted-foreground">info@rssfms.com</p>
                      <p className="text-muted-foreground">support@rssfms.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[hsl(var(--secondary))]/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-[hsl(var(--secondary))]" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1 text-lg">Business Hours</h3>
                      <p className="text-muted-foreground">Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p className="text-muted-foreground">Saturday: 9:00 AM - 2:00 PM</p>
                      <p className="text-muted-foreground">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary p-8 rounded-2xl shadow-lg text-white">
                <h3 className="font-semibold mb-3 text-xl">Emergency Priority Support</h3>
                <p className="text-white/80 mb-5 leading-relaxed">
                  For severe facility breakdowns, critical security threats, or rapid-response requirement, our emergency incident team is available 24/7.
                </p>
                <div className="inline-block bg-[hsl(var(--secondary))] text-white font-bold px-6 py-3 rounded-xl shadow-inner">
                  Hotline: +1 (555) 999-0000
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-muted border-t border-border">
        <div className="container-custom">
          <h2 className="text-center mb-8">Our Hyderabad Location</h2>
          <div className="rounded-3xl overflow-hidden shadow-xl border border-border/50 h-[450px]">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=78.3300%2C17.4300%2C78.3600%2C17.4500&layer=mapnik&marker=17.440081%2C78.348915"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              title="RSSFMS Office Location in Hyderabad"
            />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ContactPage;
