
import React from 'react';
import { Linkedin, Twitter, Mail } from 'lucide-react';

export default function BlogAuthorBio({ authorName = "RSSFMS Editorial Team" }) {
  return (
    <div className="bg-[hsl(var(--light-gray))] rounded-2xl p-6 border border-[hsl(var(--borders))]">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-[hsl(var(--deep-navy))] flex items-center justify-center flex-shrink-0 text-[hsl(var(--white))] text-xl font-bold font-['Poppins']">
          R
        </div>
        <div>
          <h4 className="font-bold font-['Poppins'] text-[hsl(var(--deep-navy))] text-lg mb-1">{authorName}</h4>
          <p className="text-sm text-[hsl(var(--dark-slate))] font-['Inter'] mb-4">
            Experts in facility management, dedicated to bringing you the latest insights, best practices, and industry trends to optimize your commercial spaces.
          </p>
          <div className="flex gap-3">
            <a href="#" className="w-8 h-8 rounded-full bg-[hsl(var(--white))] flex items-center justify-center text-[hsl(var(--deep-navy))] hover:bg-[hsl(var(--emerald-green))] hover:text-[hsl(var(--white))] transition-colors shadow-sm">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-[hsl(var(--white))] flex items-center justify-center text-[hsl(var(--deep-navy))] hover:bg-[hsl(var(--emerald-green))] hover:text-[hsl(var(--white))] transition-colors shadow-sm">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="mailto:info@rssfms.com" className="w-8 h-8 rounded-full bg-[hsl(var(--white))] flex items-center justify-center text-[hsl(var(--deep-navy))] hover:bg-[hsl(var(--emerald-green))] hover:text-[hsl(var(--white))] transition-colors shadow-sm">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
