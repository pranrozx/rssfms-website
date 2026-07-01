
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Breadcrumb from '@/components/Breadcrumb.jsx';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | RSSFMS</title>
        <meta name="description" content="Read our privacy policy to understand how RSSFMS collects, uses, and protects your personal information." />
      </Helmet>
      
      <Header />

      <main className="pt-[72px] min-h-screen bg-[hsl(var(--white))] text-[hsl(var(--dark-slate))] pb-20">
        <div className="container-custom pt-8 mb-8">
          <Breadcrumb />
        </div>

        <section className="container-custom max-w-[900px] mx-auto px-4 sm:px-6">
          <h1 className="text-4xl md:text-5xl font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
            Privacy Policy
          </h1>
          <p className="font-['Inter'] text-[14px] text-[hsl(var(--dark-slate))]/80 mb-12 border-b border-[hsl(var(--borders))] pb-8">
            Last updated: June 28, 2026
          </p>

          <div className="space-y-10 font-['Inter'] text-[16px] leading-relaxed text-[hsl(var(--dark-slate))]">
            
            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                1. Information We Collect
              </h2>
              <p className="mb-4">We may collect, use, store and transfer different kinds of personal data about you when you use our facility management services or website. This includes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                <li><strong>Contact Data:</strong> includes billing address, service location address, email address, and telephone numbers.</li>
                <li><strong>Technical Data:</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
                <li><strong>Usage Data:</strong> includes information about how you use our website, products, and services.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                2. How We Use Your Information
              </h2>
              <p className="mb-4">We will only use your personal data when the law allows us to. Most commonly, we will use your personal data to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide and manage our facility management, staffing, and security services.</li>
                <li>Perform the contract we are about to enter into or have entered into with you.</li>
                <li>Comply with a legal or regulatory obligation (e.g., labor compliance, PSARA guidelines).</li>
                <li>Improve our website, services, marketing, and customer relationships.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                3. Data Protection and Security
              </h2>
              <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors, and other third parties who have a business need to know. They will only process your personal data on our instructions and they are subject to a strict duty of confidentiality.</p>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                4. Cookies and Third-Party Services
              </h2>
              <p>Our website uses cookies to distinguish you from other users of our website. This helps us to provide you with a good experience when you browse our website and also allows us to improve our site. We may also engage third-party analytics and communication tools that process technical data under their own privacy protocols.</p>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                5. Your Legal Rights
              </h2>
              <p className="mb-4">Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Request access to your personal data.</li>
                <li>Request correction of the personal data that we hold about you.</li>
                <li>Request erasure of your personal data.</li>
                <li>Object to processing of your personal data.</li>
              </ul>
            </div>

            <div className="pt-8 border-t border-[hsl(var(--borders))]">
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                Contact Us
              </h2>
              <p>
                If you have any questions about this privacy policy or our privacy practices, please contact our data privacy team at{' '}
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
