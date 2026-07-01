
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import Breadcrumb from '@/components/Breadcrumb.jsx';

export default function TermsAndConditionsPage() {
  return (
    <>
      <Helmet>
        <title>Terms and Conditions | RSSFMS</title>
        <meta name="description" content="Review the Terms and Conditions of using RSSFMS facility management services and website." />
      </Helmet>
      
      <Header />

      <main className="pt-[72px] min-h-screen bg-[hsl(var(--white))] text-[hsl(var(--dark-slate))] pb-20">
        <div className="container-custom pt-8 mb-8">
          <Breadcrumb />
        </div>

        <section className="container-custom max-w-[900px] mx-auto px-4 sm:px-6">
          <h1 className="text-4xl md:text-5xl font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
            Terms and Conditions
          </h1>
          <p className="font-['Inter'] text-[14px] text-[hsl(var(--dark-slate))]/80 mb-12 border-b border-[hsl(var(--borders))] pb-8">
            Last updated: June 28, 2026
          </p>

          <div className="space-y-10 font-['Inter'] text-[16px] leading-relaxed text-[hsl(var(--dark-slate))]">
            
            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                1. Acceptance of Terms
              </h2>
              <p>By accessing or using the RSSFMS website and our facility management services, you agree to be bound by these Terms and Conditions and all applicable laws and regulations. If you do not agree with any part of these terms, you are prohibited from using our site and services.</p>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                2. Service Description and Scope
              </h2>
              <p>RSSFMS provides comprehensive facility management solutions including housekeeping, security, pest control, staffing, technical maintenance, and payroll management. The specific scope, frequency, performance metrics, and cost of services will be explicitly defined in individual Service Level Agreements (SLAs) signed prior to deployment.</p>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                3. User Responsibilities
              </h2>
              <p>Clients are strictly responsible for providing safe, unobstructed access to their premises for our personnel, ensuring a hazard-free environment that complies with basic occupational safety standards. Clients must also cooperate with our staff to facilitate the agreed-upon services. Any delays or performance issues caused by the client's failure to provide necessary access do not constitute a breach of contract by RSSFMS.</p>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                4. Limitation of Liability
              </h2>
              <p>In no event shall RSSFMS, its directors, employees, or agents be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of the service, or any delays in service delivery caused by force majeure events.</p>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                5. Intellectual Property Rights
              </h2>
              <p>The website, its original content, operational methodologies, training materials, features, and functionality are owned by RSSFMS and are protected by international copyright, trademark, trade secret, and other intellectual property or proprietary rights laws. Clients may not duplicate our proprietary operational documents without explicit written consent.</p>
            </div>

            <div>
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                6. Dispute Resolution and Governing Law
              </h2>
              <p>These Terms shall be governed and construed in accordance with the laws of India, specifically within the jurisdiction of Telangana, without regard to its conflict of law provisions. Any disputes arising from these terms or service delivery shall first be attempted to be resolved through mutual arbitration before approaching judicial courts.</p>
            </div>

            <div className="pt-8 border-t border-[hsl(var(--borders))]">
              <h2 className="text-[18px] font-['Poppins'] font-bold text-[hsl(var(--deep-navy))] mb-4">
                Contact Us
              </h2>
              <p>
                If you have any questions about these Terms, please contact our legal department at{' '}
                <a href="mailto:legal@rssfms.com" className="text-[hsl(var(--emerald-green))] font-medium hover:underline">
                  legal@rssfms.com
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
