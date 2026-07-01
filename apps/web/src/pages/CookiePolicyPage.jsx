
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Breadcrumb from '@/components/Breadcrumb.jsx';

export default function CookiePolicyPage() {
  return (
    <>
      <Helmet>
        <title>Cookie Policy | RSSFMS</title>
        <meta name="description" content="Learn about how RSSFMS uses cookies to improve your browsing experience." />
      </Helmet>
      
      <Header />

      <main className="pt-[72px] min-h-screen bg-[hsl(var(--white))] text-[hsl(var(--dark-slate))] pb-20">
        <div className="container-custom pt-8 mb-8">
          <Breadcrumb />
        </div>

        <section className="container-custom max-w-[900px] mx-auto px-4 sm:px-6">
          <h1 className="text-4xl md:text-5xl font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
            Cookie Policy
          </h1>
          <p className="font-['Inter'] text-[14px] text-[hsl(var(--dark-slate))]/80 mb-12 border-b border-[hsl(var(--borders))] pb-8">
            Last updated: June 28, 2026
          </p>

          <div className="space-y-10 font-['Inter'] text-[16px] leading-relaxed text-[hsl(var(--dark-slate))]">
            
            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                1. What Are Cookies
              </h2>
              <p>Cookies are small text files that are placed on your computer or mobile device when you browse websites. They are widely used to make websites work, or work more efficiently, as well as to provide reporting information to the owners of the site.</p>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                2. Types of Cookies We Use
              </h2>
              <p className="mb-4">We categorize the cookies we use on our platform as follows:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Essential Cookies:</strong> These are strictly necessary for the operation of our website. They include cookies that enable you to securely navigate our site and use its core features.</li>
                <li><strong>Analytical/Performance Cookies:</strong> These allow us to recognize and count the number of visitors and to see how visitors move around our website. This helps us improve the way our website works, for example, by ensuring users easily find what they are looking for.</li>
                <li><strong>Marketing/Functionality Cookies:</strong> These are used to recognize you when you return to our website, enabling us to personalize content for you and remember your preferences (e.g., your choice of language or region).</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                3. Third-Party Cookies
              </h2>
              <p>In addition to our own cookies, we may also use various third-party cookies (such as Google Analytics) to report usage statistics of the service, deliver targeted advertisements, and improve user engagement. We do not strictly control these third-party cookies, and their use is governed by the privacy policies of the third parties employing them.</p>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                4. Cookie Management and Your Rights
              </h2>
              <p>You have the right to decide whether to accept or reject cookies. You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function optimally. To learn how to manage cookies, please visit the help pages of your preferred web browser.</p>
            </div>

            <div className="pt-8 border-t border-[hsl(var(--borders))]">
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                Contact Us
              </h2>
              <p>
                If you have any questions or require further clarification about our use of cookies, please contact us at{' '}
                <a href="mailto:privacy@rssfms.com" className="text-[hsl(var(--emerald-green))] font-medium hover:underline">
                  privacy@rssfms.com
                </a>.
              </p>
            </div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
