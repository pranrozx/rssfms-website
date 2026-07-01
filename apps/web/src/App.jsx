
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { Toaster } from 'sonner';
import { organizationSchema, localBusinessSchema } from './utils/schemas.js';
import ScrollToTop from './components/ScrollToTop.jsx';

import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import IndustriesPage from './pages/IndustriesPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

// Individual Service Pages
import HousekeepingPage from './pages/HousekeepingPage.jsx';
import SecurityPage from './pages/SecurityPage.jsx';
import PestControlPage from './pages/PestControlPage.jsx';
import StaffingPage from './pages/StaffingPage.jsx';
import TechnicalMaintenancePage from './pages/TechnicalMaintenancePage.jsx';
import PayrollManagementPage from './pages/PayrollManagementPage.jsx';

// Location-Specific Service Pages
import HousekeepingLocationPage from './pages/services/locations/HousekeepingLocationPage.jsx';
import SecurityLocationPage from './pages/services/locations/SecurityLocationPage.jsx';
import PestControlLocationPage from './pages/services/locations/PestControlLocationPage.jsx';
import StaffingLocationPage from './pages/services/locations/StaffingLocationPage.jsx';
import TechnicalMaintenanceLocationPage from './pages/services/locations/TechnicalMaintenanceLocationPage.jsx';
import PayrollManagementLocationPage from './pages/services/locations/PayrollManagementLocationPage.jsx';

// Legal Pages
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import TermsAndConditionsPage from './pages/TermsAndConditionsPage.jsx';
import CookiePolicyPage from './pages/CookiePolicyPage.jsx';
import DisclaimerPage from './pages/DisclaimerPage.jsx';

// Blog Post Pages
import ProfessionalHousekeepingBlogPage from './pages/blog/ProfessionalHousekeepingBlogPage.jsx';
import SecurityBestPracticesBlogPage from './pages/blog/SecurityBestPracticesBlogPage.jsx';
import ChooseRightFacilityManagementBlogPage from './pages/blog/ChooseRightFacilityManagementBlogPage.jsx';
import PestControlPreventionVsTreatmentBlogPage from './pages/blog/PestControlPreventionVsTreatmentBlogPage.jsx';
import TechnologyModernFacilityManagementBlogPage from './pages/blog/TechnologyModernFacilityManagementBlogPage.jsx';

// Admin Context & Protection
import { AdminAuthProvider } from './contexts/AdminAuthContext.jsx';
import AdminProtectedRoute from './components/admin/AdminProtectedRoute.jsx';

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminServicesListPage from './pages/admin/AdminServicesListPage.jsx';
import AdminServiceEditPage from './pages/admin/AdminServiceEditPage.jsx';
import AdminServiceCreatePage from './pages/admin/AdminServiceCreatePage.jsx';
import AdminLocationsListPage from './pages/admin/AdminLocationsListPage.jsx';
import AdminLocationServicesPage from './pages/admin/AdminLocationServicesPage.jsx';
import AdminLocationServiceEditPage from './pages/admin/AdminLocationServiceEditPage.jsx';
import AdminBlogListPage from './pages/admin/AdminBlogListPage.jsx';
import AdminBlogEditPage from './pages/admin/AdminBlogEditPage.jsx';
import AdminBlogCreatePage from './pages/admin/AdminBlogCreatePage.jsx';
import AdminIndustriesPage from './pages/admin/AdminIndustriesPage.jsx';
import AdminTeamPage from './pages/admin/AdminTeamPage.jsx';
import AdminTestimonialsPage from './pages/admin/AdminTestimonialsPage.jsx';
import AdminFAQPage from './pages/admin/AdminFAQPage.jsx';
import AdminLegalPagesPage from './pages/admin/AdminLegalPagesPage.jsx';
import AdminMediaLibraryPage from './pages/admin/AdminMediaLibraryPage.jsx';
import AdminActivityLogPage from './pages/admin/AdminActivityLogPage.jsx';
import AdminSettingsPage from './pages/admin/AdminSettingsPage.jsx';

function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema())}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema())}
        </script>
      </Helmet>
      <AdminAuthProvider>
        <Router>
          <ScrollToTop />
          <Toaster richColors position="top-right" />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            
            {/* Legal Routes */}
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
            <Route path="/cookie-policy" element={<CookiePolicyPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />

            {/* Blog Post Routes */}
            <Route path="/blog/professional-housekeeping-corporate-offices" element={<ProfessionalHousekeepingBlogPage />} />
            <Route path="/blog/security-best-practices-modern-businesses" element={<SecurityBestPracticesBlogPage />} />
            <Route path="/blog/choose-right-facility-management-partner" element={<ChooseRightFacilityManagementBlogPage />} />
            <Route path="/blog/pest-control-prevention-vs-treatment" element={<PestControlPreventionVsTreatmentBlogPage />} />
            <Route path="/blog/technology-modern-facility-management" element={<TechnologyModernFacilityManagementBlogPage />} />

            {/* Service Routes */}
            <Route path="/services/housekeeping" element={<HousekeepingPage />} />
            <Route path="/services/security" element={<SecurityPage />} />
            <Route path="/services/pest-control" element={<PestControlPage />} />
            <Route path="/services/staffing" element={<StaffingPage />} />
            <Route path="/services/technical-maintenance" element={<TechnicalMaintenancePage />} />
            <Route path="/services/payroll-management" element={<PayrollManagementPage />} />

            {/* Location-Specific Service Routes */}
            <Route path="/services/housekeeping/:location" element={<HousekeepingLocationPage />} />
            <Route path="/services/security/:location" element={<SecurityLocationPage />} />
            <Route path="/services/pest-control/:location" element={<PestControlLocationPage />} />
            <Route path="/services/staffing/:location" element={<StaffingLocationPage />} />
            <Route path="/services/technical-maintenance/:location" element={<TechnicalMaintenanceLocationPage />} />
            <Route path="/services/payroll-management/:location" element={<PayrollManagementLocationPage />} />

            {/* Admin Authentication - NOT Protected */}
            <Route path="/admin/login" element={<AdminLoginPage />} />

            {/* Protected Admin Routes */}
            <Route element={<AdminProtectedRoute />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/services" element={<AdminServicesListPage />} />
              <Route path="/admin/services/create" element={<AdminServiceCreatePage />} />
              <Route path="/admin/services/:id/edit" element={<AdminServiceEditPage />} />
              
              <Route path="/admin/locations" element={<AdminLocationsListPage />} />
              <Route path="/admin/locations/:locationId/services" element={<AdminLocationServicesPage />} />
              <Route path="/admin/locations/:locationId/services/:serviceId/edit" element={<AdminLocationServiceEditPage />} />
              
              <Route path="/admin/blog" element={<AdminBlogListPage />} />
              <Route path="/admin/blog/create" element={<AdminBlogCreatePage />} />
              <Route path="/admin/blog/:id/edit" element={<AdminBlogEditPage />} />
              
              <Route path="/admin/industries" element={<AdminIndustriesPage />} />
              <Route path="/admin/team" element={<AdminTeamPage />} />
              <Route path="/admin/testimonials" element={<AdminTestimonialsPage />} />
              <Route path="/admin/faq" element={<AdminFAQPage />} />
              <Route path="/admin/legal" element={<AdminLegalPagesPage />} />
              <Route path="/admin/media" element={<AdminMediaLibraryPage />} />
              <Route path="/admin/activity" element={<AdminActivityLogPage />} />
              <Route path="/admin/settings" element={<AdminSettingsPage />} />
            </Route>

            {/* Fallback 404 Route */}
            <Route path="*" element={
              <div className="min-h-screen flex items-center justify-center bg-[hsl(var(--light-gray))]">
                <div className="text-center bg-[hsl(var(--white))] p-12 rounded-[16px] shadow-soft border border-[hsl(var(--borders))]">
                  <h1 className="text-[40px] font-bold mb-4 font-['Poppins'] text-[hsl(var(--deep-navy))]">404</h1>
                  <p className="text-[16px] text-[hsl(var(--dark-slate))] mb-6 font-['Inter']">The page you are looking for does not exist.</p>
                  <a href="/" className="inline-flex items-center justify-center bg-[hsl(var(--emerald-green))] text-[hsl(var(--white))] font-semibold rounded-[8px] transition-all duration-300 hover:-translate-y-1 px-6 h-10">
                    Back to Home
                  </a>
                </div>
              </div>
            } />
          </Routes>
        </Router>
      </AdminAuthProvider>
    </HelmetProvider>
  );
}

export default App;
