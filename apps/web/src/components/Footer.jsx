
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Linkedin, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0B2A4A] text-white">
      <div className="container-custom py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Company Info */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-[#0B2A4A] font-bold font-['Poppins'] text-xl">R</span>
              </div>
              <span className="text-2xl font-bold font-['Poppins'] text-white">RSSFMS</span>
            </div>
            <p className="text-white/80 leading-relaxed mb-6 font-['Inter'] text-sm max-w-sm">
              Complete facility management solutions for modern businesses. Professional, reliable, and efficient services designed to elevate your workspace.
            </p>
            <div className="flex gap-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#22C55E] flex items-center justify-center transition-colors duration-300" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#22C55E] flex items-center justify-center transition-colors duration-300" aria-label="Facebook">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#22C55E] flex items-center justify-center transition-colors duration-300" aria-label="Twitter">
                <Twitter className="w-5 h-5 text-white" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 hover:bg-[#22C55E] flex items-center justify-center transition-colors duration-300" aria-label="Instagram">
                <Instagram className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <span className="text-[16px] font-bold font-['Poppins'] text-white mb-6 block">Our Services</span>
            <ul className="space-y-4 font-['Inter'] text-[14px]">
              <li>
                <Link to="/services/housekeeping" className="text-white/80 hover:text-[#22C55E] transition-colors duration-300">Housekeeping</Link>
              </li>
              <li>
                <Link to="/services/security" className="text-white/80 hover:text-[#22C55E] transition-colors duration-300">Security Services</Link>
              </li>
              <li>
                <Link to="/services/pest-control" className="text-white/80 hover:text-[#22C55E] transition-colors duration-300">Pest Control</Link>
              </li>
              <li>
                <Link to="/services/staffing" className="text-white/80 hover:text-[#22C55E] transition-colors duration-300">Staffing Solutions</Link>
              </li>
              <li>
                <Link to="/services/technical-maintenance" className="text-white/80 hover:text-[#22C55E] transition-colors duration-300">Technical Maintenance</Link>
              </li>
              <li>
                <Link to="/services/payroll-management" className="text-white/80 hover:text-[#22C55E] transition-colors duration-300">Payroll Management</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal Section */}
          <div>
            <span className="text-[16px] font-bold font-['Poppins'] text-white mb-6 block">Legal</span>
            <ul className="space-y-4 font-['Inter'] text-[14px]">
              <li>
                <Link to="/privacy-policy" className="text-white/80 hover:text-[#22C55E] transition-colors duration-300">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-white/80 hover:text-[#22C55E] transition-colors duration-300">Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="text-white/80 hover:text-[#22C55E] transition-colors duration-300">Cookie Policy</Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-white/80 hover:text-[#22C55E] transition-colors duration-300">Disclaimer</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <span className="text-[16px] font-bold font-['Poppins'] text-white mb-6 block">Contact Info</span>
            <ul className="space-y-6 font-['Inter'] text-[14px]">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 text-white" />
                <span className="text-white/80 leading-relaxed">
                  123 Business Park, Suite 400<br />
                  Hyderabad, Telangana 500081
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 flex-shrink-0 text-white" />
                <span className="text-white/80">+91 9652097695</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 flex-shrink-0 text-white" />
                <span className="text-white/80">support@rssfms.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 font-['Inter']">
            <p className="text-[#D1D5DB] text-[12px]">
              © 2026 RSSFMS. All rights reserved.
            </p>
            <div className="flex gap-6 text-[12px]">
              <Link to="/privacy-policy" className="text-[#D1D5DB] hover:text-[#22C55E] transition-colors duration-300">
                Privacy Policy
              </Link>
              <Link to="/terms-and-conditions" className="text-[#D1D5DB] hover:text-[#22C55E] transition-colors duration-300">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
