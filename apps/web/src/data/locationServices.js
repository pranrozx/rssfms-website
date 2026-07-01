
import { 
  Sparkles, Shield, Bug, Users, Wrench, FileText, 
  CheckCircle, Target, Clock, Award, Building2, Monitor, 
  GraduationCap, Home, Factory, ShoppingCart, HeartPulse, ShieldCheck, Zap
} from 'lucide-react';
import { servicesData } from './services.js';

const locations = [
  { id: 'hyderabad', name: 'Hyderabad' },
  { id: 'secunderabad', name: 'Secunderabad' },
  { id: 'kukatpally', name: 'Kukatpally' },
  { id: 'banjara-hills', name: 'Banjara Hills' },
  { id: 'jubilee-hills', name: 'Jubilee Hills' }
];

const baseServices = servicesData; // Re-use the existing data to avoid duplication

// Generate the full locationServices object
export const locationServices = {};

Object.keys(baseServices).forEach(serviceKey => {
  locationServices[serviceKey] = {};
  const base = baseServices[serviceKey];
  
  locations.forEach(loc => {
    // Deep clone and replace {location} placeholder
    const replaceLocation = (text) => {
      if (typeof text !== 'string') return text;
      return text.replace(/\{location\}/g, loc.name);
    };

    locationServices[serviceKey][loc.id] = {
      name: `${base.name} in ${loc.name}`,
      heroImage: base.heroImage,
      overviewImage: base.overviewImage,
      description: replaceLocation(base.description),
      benefits: base.benefits.map(b => ({ ...b, description: replaceLocation(b.description) })),
      includedServices: base.includedServices.map(s => ({
        title: replaceLocation(s.title),
        description: replaceLocation(s.description)
      })),
      features: [...base.features],
      industries: [...base.industries],
      timelineSteps: [...base.timelineSteps],
      whyChoose: base.whyChoose.map(w => ({ ...w, description: replaceLocation(w.description) })),
      faqs: base.faqs.map(f => ({ q: replaceLocation(f.q), a: replaceLocation(f.a) })),
      relatedServices: [...base.relatedServices]
    };
  });
});
