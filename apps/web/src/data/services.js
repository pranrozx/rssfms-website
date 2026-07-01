
import { 
  Sparkles, Shield, Bug, Users, Wrench, FileText, 
  CheckCircle, Target, Clock, Award, Building2, Monitor, 
  GraduationCap, Home, Factory, ShoppingCart, HeartPulse, ShieldCheck, Zap
} from 'lucide-react';

export const servicesData = {
  "housekeeping": {
    name: "Housekeeping Services",
    slug: "housekeeping",
    heroImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131440_f4328ff2-4b4c-46c7-a316-d67ab63ffbfd.png",
    overviewImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122758_2e9e4c80-874b-4c64-a045-fd25c8f56de6.png",
    description: "Maintain a pristine and healthy environment with our comprehensive housekeeping solutions. We deploy trained professionals equipped with modern tools and eco-friendly products to ensure your facility reflects the highest standards of cleanliness. Our customized schedules ensure minimal disruption to your daily operations while maintaining spotless premises.",
    benefits: [
      { icon: HeartPulse, title: "Enhanced Health & Safety", description: "Reduce workplace illnesses with thorough sanitization and professional-grade cleaning protocols." },
      { icon: Target, title: "Consistent Quality", description: "Standardized operating procedures guarantee a spotless environment every single day." },
      { icon: Award, title: "Professional Staff", description: "Background-verified, uniformed, and regularly trained housekeeping personnel." },
      { icon: Zap, title: "Eco-Friendly Practices", description: "Commitment to sustainable cleaning materials that protect both people and the planet." },
      { icon: Clock, title: "Flexible Scheduling", description: "Cleaning operations timed perfectly around your business hours to prevent disruption." },
      { icon: CheckCircle, title: "Regular Audits", description: "Frequent supervisor inspections to ensure consistent adherence to quality benchmarks." }
    ],
    includedServices: [
      { title: "Daily Cleaning & Maintenance", description: "Regular cleaning of floors, surfaces, and common areas" },
      { title: "Restroom Sanitation", description: "Professional cleaning and sanitization of restrooms" },
      { title: "Waste Management", description: "Proper disposal and management of waste materials" },
      { title: "Floor Care & Polishing", description: "Professional floor cleaning, waxing, and polishing services" },
      { title: "Window & Glass Cleaning", description: "Interior and exterior window and glass cleaning" },
      { title: "Specialized Deep Cleaning", description: "Periodic deep cleaning and sanitization services" }
    ],
    features: [
      "Deep cleaning & daily maintenance",
      "Restroom sanitization & restocking",
      "Floor care (polishing & restoration)",
      "Window & glass cleaning",
      "Waste management & recycling",
      "Cafeteria & pantry maintenance"
    ],
    industries: [
      { icon: Building2, name: "Corporate Offices" },
      { icon: Monitor, name: "IT Parks" },
      { icon: HeartPulse, name: "Healthcare" },
      { icon: GraduationCap, name: "Education" },
      { icon: Home, name: "Residential" },
      { icon: ShoppingCart, name: "Retail Malls" },
      { icon: Factory, name: "Manufacturing" },
      { icon: Building2, name: "Hospitality" }
    ],
    timelineSteps: [
      { step: "01", title: "Site Inspection" },
      { step: "02", title: "Requirement Analysis" },
      { step: "03", title: "Customized Proposal" },
      { step: "04", title: "Staff Deployment" },
      { step: "05", title: "Quality Monitoring" },
      { step: "06", title: "Continuous Support" }
    ],
    whyChoose: [
      { icon: Users, title: "Trained Workforce", description: "Rigorous training ensures our staff handles all equipment and chemicals safely." },
      { icon: ShieldCheck, title: "Fully Compliant", description: "Adherence to all labor laws, safety regulations, and environmental standards." },
      { icon: Clock, title: "Rapid Response", description: "Immediate resolution for any urgent cleaning or maintenance requirements." },
      { icon: Target, title: "Customized Plans", description: "Tailored checklists designed specifically for your facility's unique layout." },
      { icon: Wrench, title: "Modern Equipment", description: "Utilization of the latest mechanised cleaning tools for superior results." },
      { icon: Award, title: "Proven Track Record", description: "Over 15 years of excellence serving Hyderabad's premium facilities." }
    ],
    faqs: [
      { q: "Do you provide cleaning materials and equipment?", a: "Yes, we provide end-to-end solutions including all necessary eco-friendly chemicals, consumables, and modern mechanized cleaning equipment." },
      { q: "Are your housekeeping staff background verified?", a: "Absolutely. 100% of our staff undergo strict police verification and comprehensive background checks before deployment." },
      { q: "Can you provide staff for night shifts?", a: "Yes, we offer 24/7 staffing solutions to ensure your facility is cleaned without disrupting your core business hours." },
      { q: "What happens if a staff member is absent?", a: "We maintain a robust reliever pool. If a regular staff member is absent, a trained replacement is deployed immediately to ensure zero service disruption." },
      { q: "Do you offer deep cleaning as a one-time service?", a: "While we specialize in annual maintenance contracts, we do offer specialized deep cleaning, carpet shampooing, and floor polishing on a project basis." },
      { q: "How do you ensure quality control?", a: "We assign dedicated site supervisors and conduct surprise audits by our operations team to ensure strict adherence to our SLAs." }
    ],
    relatedServices: ["security", "pest-control", "technical-maintenance"]
  },
  "security": {
    name: "Security Services",
    slug: "security",
    heroImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122803_9b4188e8-3ec9-42dc-809d-fb71f1b3d07f.png",
    overviewImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122820_705500dd-c4a3-4fc4-b185-4dc69a7df75a.png",
    description: "Safeguard your assets, employees, and premises with our professional security services. We provide highly trained, alert, and physically fit security personnel capable of managing access control, emergency response, and continuous surveillance. Our modern approach blends manpower with strategic protocols to create an impenetrable security net around your facility.",
    benefits: [
      { icon: ShieldCheck, title: "Total Asset Protection", description: "Prevent unauthorized access, theft, and vandalism with vigilant personnel." },
      { icon: Users, title: "Visitor Management", description: "Professional handling of guests, vendors, and deliveries at entry points." },
      { icon: Zap, title: "Emergency Readiness", description: "Staff trained in fire safety, evacuation procedures, and first aid response." },
      { icon: Monitor, title: "Surveillance Monitoring", description: "Skilled operators for CCTV command centers to monitor suspicious activities." },
      { icon: Clock, title: "24/7 Coverage", description: "Uninterrupted security presence across multiple shifts to ensure round-the-clock safety." },
      { icon: Award, title: "Deterrent Presence", description: "A visible, uniformed security force acts as a strong deterrent to potential threats." }
    ],
    includedServices: [
      { title: "Professional Security Guards", description: "Trained and uniformed security personnel on-site" },
      { title: "CCTV Monitoring", description: "24×7 video surveillance and monitoring systems" },
      { title: "Access Control", description: "Modern access control and entry management systems" },
      { title: "Patrol Services", description: "Regular patrol and inspection of premises" },
      { title: "Emergency Response", description: "Rapid response to security incidents and emergencies" },
      { title: "Incident Reporting", description: "Detailed documentation and reporting of security events" }
    ],
    features: [
      "Manned guarding & access control",
      "CCTV & alarm monitoring",
      "Patrolling & perimeter security",
      "Fire safety & evacuation management",
      "Event security management",
      "Traffic & parking management"
    ],
    industries: [
      { icon: Building2, name: "Corporate Offices" },
      { icon: Factory, name: "Manufacturing" },
      { icon: Home, name: "Gated Communities" },
      { icon: ShoppingCart, name: "Retail Malls" },
      { icon: HeartPulse, name: "Hospitals" },
      { icon: GraduationCap, name: "Educational Inst." },
      { icon: Building2, name: "Warehouses" },
      { icon: Monitor, name: "IT Parks" }
    ],
    timelineSteps: [
      { step: "01", title: "Site Assessment" },
      { step: "02", title: "Threat Analysis" },
      { step: "03", title: "Security Planning" },
      { step: "04", title: "Guard Deployment" },
      { step: "05", title: "Drills & Training" },
      { step: "06", title: "Ongoing Vigilance" }
    ],
    whyChoose: [
      { icon: Target, title: "Stringent Selection", description: "Guards selected based on strict physical, mental, and psychological criteria." },
      { icon: Shield, title: "Ex-Servicemen Deployment", description: "Option to deploy highly disciplined ex-military personnel for critical roles." },
      { icon: Wrench, title: "Tech-Enabled Guarding", description: "Use of patrol tracking systems and digital visitor management." },
      { icon: CheckCircle, title: "Regulatory Compliance", description: "Fully compliant with PSARA regulations and local law enforcement guidelines." },
      { icon: Users, title: "Regular Briefings", description: "Daily shift briefings and regular refresher training on emergency protocols." },
      { icon: Clock, title: "Quick Replacement", description: "Immediate backup provided in case of guard absence or emergency situations." }
    ],
    faqs: [
      { q: "Are your security guards PSARA licensed?", a: "Yes, our security operations strictly comply with the Private Security Agencies Regulation Act (PSARA)." },
      { q: "Do you provide armed security guards?", a: "Yes, we provide licensed armed guards for specific high-risk requirements like cash transit or critical asset protection." },
      { q: "How are your guards trained?", a: "Our guards undergo intensive training covering access control, fire safety, first aid, crowd management, and behavioral etiquette." },
      { q: "Can you integrate with our existing electronic security?", a: "Absolutely. Our guards are trained to operate existing CCTV systems, boom barriers, and biometric access control systems." },
      { q: "How do you monitor guard performance?", a: "We use digital patrol tracking, surprise night checks by field officers, and regular client feedback sessions." },
      { q: "Do you provide female security guards?", a: "Yes, we provide trained female security personnel specifically for corporate offices, malls, and educational institutions." }
    ],
    relatedServices: ["housekeeping", "staffing", "technical-maintenance"]
  },
  "pest-control": {
    name: "Pest Control Services",
    slug: "pest-control",
    heroImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122812_810ab963-ab02-49c4-8a22-b6e889205ba0.png",
    overviewImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122812_810ab963-ab02-49c4-8a22-b6e889205ba0.png",
    description: "Protect your facility from structural damage and health hazards with our specialized pest control services. We utilize scientifically proven, eco-friendly methods to eradicate pests while ensuring the safety of your employees and environment. Our preventative approach ensures long-term protection rather than just temporary fixes.",
    benefits: [
      { icon: Target, title: "Eradicate Infestations", description: "Complete removal of rodents, termites, cockroaches, and other harmful pests." },
      { icon: ShieldCheck, title: "Prevent Property Damage", description: "Protect wooden structures, documents, and wiring from destructive pests like termites." },
      { icon: HeartPulse, title: "Health & Hygiene", description: "Prevent the spread of diseases carried by rodents, mosquitoes, and flies." },
      { icon: Award, title: "Audit Ready", description: "Maintain hygiene standards required for clearing food safety and facility audits." },
      { icon: Zap, title: "Odourless Treatments", description: "Use of advanced, low-toxicity chemicals that don't disrupt your working environment." },
      { icon: Clock, title: "Long-term Prevention", description: "Strategic treatments designed to break the breeding cycle and prevent recurrence." }
    ],
    includedServices: [
      { title: "Pest Inspection", description: "Comprehensive inspection to identify pest issues" },
      { title: "Treatment Plans", description: "Customized pest control treatment strategies" },
      { title: "Chemical Treatments", description: "Safe and effective chemical pest control solutions" },
      { title: "Preventive Measures", description: "Implementation of preventive pest control measures" },
      { title: "Regular Monitoring", description: "Ongoing monitoring and follow-up treatments" },
      { title: "Documentation", description: "Detailed records of treatments and results" }
    ],
    features: [
      "General disinfestation (cockroaches, ants)",
      "Rodent control management",
      "Termite proofing (pre & post construction)",
      "Mosquito & fly control (fogging)",
      "Bed bug & wood borer treatment",
      "Bird netting & control solutions"
    ],
    industries: [
      { icon: Factory, name: "Food Processing" },
      { icon: HeartPulse, name: "Healthcare" },
      { icon: Building2, name: "Corporate Offices" },
      { icon: Building2, name: "Warehouses" },
      { icon: ShoppingCart, name: "Retail & F&B" },
      { icon: Home, name: "Residential" },
      { icon: GraduationCap, name: "Education" },
      { icon: Monitor, name: "IT Parks" }
    ],
    timelineSteps: [
      { step: "01", title: "Infestation Audit" },
      { step: "02", title: "Species Identification" },
      { step: "03", title: "Treatment Plan" },
      { step: "04", title: "Safe Execution" },
      { step: "05", title: "Preventive Sealing" },
      { step: "06", title: "Follow-up Monitoring" }
    ],
    whyChoose: [
      { icon: CheckCircle, title: "Certified Chemicals", description: "Only government-approved, safe, and eco-friendly chemicals are used." },
      { icon: Users, title: "Expert Technicians", description: "Trained professionals who understand pest biology and safe handling of treatments." },
      { icon: Target, title: "Targeted Approach", description: "Specific treatments designed for the exact species infesting your premises." },
      { icon: Clock, title: "Off-hours Service", description: "Treatments conducted during weekends or night shifts to avoid business disruption." },
      { icon: Shield, title: "Safety First", description: "Strict adherence to safety protocols to protect pets, plants, and people." },
      { icon: Award, title: "Guaranteed Results", description: "Service warranties provided for specific treatments like termite control." }
    ],
    faqs: [
      { q: "Are the chemicals safe for employees and pets?", a: "Yes, we use government-approved, low-toxicity, and often odourless chemicals that are safe for humans and pets once dried." },
      { q: "Do we need to vacate the premises during treatment?", a: "For general disinfestation, vacating isn't necessary. However, for intense fogging or termite treatments, we may recommend vacating for a few hours." },
      { q: "How often should commercial spaces get pest control done?", a: "We recommend a monthly or bi-monthly preventative service for commercial offices, and higher frequencies for food processing units." },
      { q: "Is termite treatment guaranteed?", a: "Yes, our post-construction termite treatments come with comprehensive warranties ranging from 1 to 5 years depending on the package." },
      { q: "Do you provide herbal pest control options?", a: "Yes, we offer gel-based herbal treatments for specific pests like cockroaches, which are highly effective and completely safe." },
      { q: "Will there be any bad smell after the treatment?", a: "Most of our modern treatments are odourless. If a specific chemical has an odor, our team will inform you beforehand and ensure proper ventilation." }
    ],
    relatedServices: ["housekeeping", "technical-maintenance", "staffing"]
  },
  "staffing": {
    name: "Staffing Solutions",
    slug: "staffing",
    heroImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122851_903c33e9-ef78-46e5-9256-3431ab7d58c3.png",
    overviewImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122851_903c33e9-ef78-46e5-9256-3431ab7d58c3.png",
    description: "Solve your workforce challenges with our reliable staffing solutions. We provide skilled, semi-skilled, and unskilled personnel for various facility and operational roles. Our robust recruitment, background verification, and training processes ensure you get dedicated resources who integrate seamlessly into your company culture.",
    benefits: [
      { icon: Clock, title: "Save Time & Resources", description: "Eliminate the hassle of hiring, onboarding, and managing blue-collar workforce." },
      { icon: Zap, title: "Scalability", description: "Easily scale your workforce up or down based on seasonal demands or business growth." },
      { icon: ShieldCheck, title: "Compliance Handled", description: "We manage all PF, ESI, and statutory labor compliances, mitigating your legal risks." },
      { icon: Users, title: "Verified Personnel", description: "Every candidate undergoes strict background and reference checks before deployment." },
      { icon: Target, title: "Skill Matching", description: "Personnel provided with the exact skill sets required for your specific operational needs." },
      { icon: CheckCircle, title: "Reduced Attrition", description: "We maintain backup pools to ensure zero disruption in case of sudden employee dropouts." }
    ],
    includedServices: [
      { title: "Staff Recruitment", description: "Sourcing and recruitment of qualified professionals" },
      { title: "Background Verification", description: "Thorough background checks and verification" },
      { title: "Training & Development", description: "Professional training and skill development programs" },
      { title: "Payroll Management", description: "Salary processing and payroll administration" },
      { title: "Compliance Management", description: "Statutory compliance and documentation" },
      { title: "Performance Monitoring", description: "Regular performance evaluation and feedback" }
    ],
    features: [
      "Office boys & pantry staff",
      "Data entry operators & receptionists",
      "Mailroom & dispatch personnel",
      "Warehouse & logistics helpers",
      "Lift operators & facility attendants",
      "Helpdesk & support staff"
    ],
    industries: [
      { icon: Monitor, name: "IT Companies" },
      { icon: Building2, name: "Corporate HQs" },
      { icon: Building2, name: "Logistics Hubs" },
      { icon: ShoppingCart, name: "Retail Chains" },
      { icon: HeartPulse, name: "Hospitals" },
      { icon: GraduationCap, name: "Educational Inst." },
      { icon: Factory, name: "Manufacturing" },
      { icon: Building2, name: "Event Management" }
    ],
    timelineSteps: [
      { step: "01", title: "Requirement Gathering" },
      { step: "02", title: "Candidate Sourcing" },
      { step: "03", title: "Screening & Verification" },
      { step: "04", title: "Client Interviews (Optional)" },
      { step: "05", title: "Onboarding & Deployment" },
      { step: "06", title: "Performance Management" }
    ],
    whyChoose: [
      { icon: Users, title: "Large Talent Pool", description: "Access to a vast database of verified blue-collar and grey-collar candidates." },
      { icon: Award, title: "Soft Skills Training", description: "Staff trained in corporate etiquette, hygiene, and basic communication before deployment." },
      { icon: Shield, title: "100% Compliant", description: "Transparent payroll and absolute adherence to state and central labor laws." },
      { icon: Clock, title: "Fast Turnaround", description: "Rapid deployment capabilities to fill urgent vacancies within 48-72 hours." },
      { icon: Target, title: "Dedicated Coordinators", description: "A single point of contact assigned to manage all your staffing requirements and grievances." },
      { icon: Wrench, title: "Uniform & ID Management", description: "Staff deployed with proper uniforms, safety gear, and corporate ID cards." }
    ],
    faqs: [
      { q: "What types of roles do you staff for?", a: "We primarily provide blue and grey-collar staff: office boys, receptionists, data entry operators, drivers, helpers, and general facility attendants." },
      { q: "Who manages their payroll and compliance?", a: "We take full responsibility. The staff remains on RSSFMS payroll, and we handle their salaries, PF, ESI, and other statutory compliances." },
      { q: "What if we are not satisfied with a deployed staff member?", a: "We offer a hassle-free replacement guarantee. If a candidate's performance or behavior is unsatisfactory, we replace them immediately." },
      { q: "Do you provide temporary or seasonal staff?", a: "Yes, we offer both long-term contract staffing and short-term deployment for events, audits, or peak seasonal demands." },
      { q: "How long does it take to deploy staff?", a: "For standard roles, we can deploy verified candidates within 48 to 72 hours of finalizing the contract." },
      { q: "Do the staff come with uniforms?", a: "Yes, based on the contract, we provide smart, professional uniforms and ID cards to ensure they blend into your corporate environment." }
    ],
    relatedServices: ["payroll-management", "housekeeping", "security"]
  },
  "technical-maintenance": {
    name: "Technical Maintenance",
    slug: "technical-maintenance",
    heroImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122804_15e9d66e-cc78-4367-8c5f-ce27f3a8f74c.png",
    overviewImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_131444_c95eacd6-3e8c-4b7c-be2f-f178f60bd364.png",
    description: "Keep your facility's infrastructure running smoothly with our comprehensive technical maintenance services. We provide skilled technicians for preventative and reactive maintenance of electrical, plumbing, HVAC, and mechanical systems. Our proactive approach minimizes downtime and extends the lifespan of your critical assets.",
    benefits: [
      { icon: Zap, title: "Minimized Downtime", description: "Preventative checks catch issues before they turn into costly operational breakdowns." },
      { icon: ShieldCheck, title: "Asset Longevity", description: "Regular maintenance extends the life of expensive HVAC, electrical, and plumbing equipment." },
      { icon: Target, title: "Energy Efficiency", description: "Well-maintained systems consume less power, directly reducing your utility bills." },
      { icon: Clock, title: "24/7 Support", description: "Emergency repair teams available round-the-clock to handle critical infrastructure failures." },
      { icon: HeartPulse, title: "Safety Compliance", description: "Ensure all electrical and mechanical systems meet fire and safety regulatory standards." },
      { icon: Users, title: "Single Vendor Solution", description: "Consolidate all technical maintenance under one reliable vendor for easier management." }
    ],
    includedServices: [
      { title: "Electrical Maintenance", description: "Electrical system maintenance and repairs" },
      { title: "Plumbing Services", description: "Plumbing system maintenance and repairs" },
      { title: "HVAC Maintenance", description: "Air conditioning and heating system maintenance" },
      { title: "DG Set Maintenance", description: "Diesel generator maintenance and servicing" },
      { title: "Fire Safety Systems", description: "Fire safety equipment maintenance and testing" },
      { title: "Preventive Maintenance", description: "Regular preventive maintenance schedules" }
    ],
    features: [
      "Electrical system maintenance (HT/LT)",
      "HVAC (AC & ventilation) servicing",
      "Plumbing & water management",
      "Carpentry & civil repairs",
      "DG set & UPS maintenance",
      "Fire system checks & upkeep"
    ],
    industries: [
      { icon: Monitor, name: "IT Data Centers" },
      { icon: Building2, name: "Commercial Towers" },
      { icon: HeartPulse, name: "Hospitals" },
      { icon: Factory, name: "Manufacturing Plants" },
      { icon: Home, name: "Residential Complexes" },
      { icon: ShoppingCart, name: "Retail Malls" },
      { icon: Building2, name: "Hotels" },
      { icon: GraduationCap, name: "Universities" }
    ],
    timelineSteps: [
      { step: "01", title: "Asset Inventory" },
      { step: "02", title: "Condition Audit" },
      { step: "03", title: "Preventative Schedule" },
      { step: "04", title: "Technician Deployment" },
      { step: "05", title: "Routine Servicing" },
      { step: "06", title: "Emergency Response" }
    ],
    whyChoose: [
      { icon: Award, title: "Certified Technicians", description: "Deployment of ITI/Diploma certified electricians, plumbers, and HVAC technicians." },
      { icon: CheckCircle, title: "Preventative Focus", description: "We prioritize Planned Preventative Maintenance (PPM) over reactive repairs." },
      { icon: Zap, title: "Quick Diagnostics", description: "Equipped with modern tools to quickly identify and isolate technical faults." },
      { icon: Wrench, title: "Tools & Tackles", description: "Technicians deployed with complete, professional-grade toolkits." },
      { icon: Shield, title: "Safety Protocols", description: "Strict adherence to LOTO (Lockout/Tagout) and electrical safety procedures." },
      { icon: Clock, title: "Detailed Reporting", description: "Comprehensive logs and status reports provided for all maintained assets." }
    ],
    faqs: [
      { q: "What types of technicians do you provide?", a: "We provide certified electricians, plumbers, carpenters, HVAC technicians, DG operators, and multi-skilled technicians." },
      { q: "Do you offer both preventative and breakdown maintenance?", a: "Yes, while our core focus is on Planned Preventative Maintenance (PPM) to avoid issues, we also provide rapid response for sudden breakdowns." },
      { q: "Do you supply spare parts?", a: "We can operate on a comprehensive model (including spares) or a non-comprehensive model (labor only, spares billed at actuals) based on your preference." },
      { q: "Can you maintain High Tension (HT) electrical systems?", a: "Yes, we deploy appropriately licensed and experienced electrical engineers for managing HT panels and heavy electrical infrastructure." },
      { q: "How do you handle emergency breakdowns at night?", a: "For critical facilities like hospitals or IT data centers, we deploy 24/7 shift technicians. For others, we have an on-call emergency response team." },
      { q: "Do you maintain AMC records for audit purposes?", a: "Absolutely. We maintain detailed logbooks, service reports, and equipment history cards which are essential for ISO and safety audits." }
    ],
    relatedServices: ["housekeeping", "security", "pest-control"]
  },
  "payroll-management": {
    name: "Payroll Management",
    slug: "payroll-management",
    heroImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122851_903c33e9-ef78-46e5-9256-3431ab7d58c3.png",
    overviewImage: "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_122851_903c33e9-ef78-46e5-9256-3431ab7d58c3.png",
    description: "Streamline your HR operations and ensure 100% statutory compliance with our comprehensive Payroll Management services. Designed specifically for companies managing large blue-collar and facility workforces, we handle everything from attendance integration and salary processing to PF, ESI, and tax filings, eliminating administrative headaches.",
    benefits: [
      { icon: ShieldCheck, title: "100% Compliance", description: "Eliminate legal risks with accurate handling of PF, ESI, PT, and labor welfare funds." },
      { icon: Clock, title: "On-Time Processing", description: "Guarantee accurate and timely salary disbursements for all your facility staff." },
      { icon: Zap, title: "Reduced HR Burden", description: "Free up your internal HR team from complex, time-consuming administrative calculations." },
      { icon: Target, title: "Error-Free Calculations", description: "Automated systems ensure precise calculation of overtime, deductions, and bonuses." },
      { icon: FileText, title: "Audit Readiness", description: "Maintain transparent records and registers required for state and central labor audits." },
      { icon: Users, title: "Employee Satisfaction", description: "Clear pay slips and timely query resolutions lead to a happier, stable workforce." }
    ],
    includedServices: [
      { title: "Salary Processing", description: "Accurate and timely salary processing" },
      { title: "Attendance Management", description: "Automated attendance tracking and management" },
      { title: "Tax Compliance", description: "Income tax and statutory compliance" },
      { title: "Leave Management", description: "Leave accrual, tracking, and management" },
      { title: "Statutory Reports", description: "Generation of statutory compliance reports" },
      { title: "Employee Records", description: "Maintenance of employee records and documentation" }
    ],
    features: [
      "End-to-end salary processing",
      "PF, ESI & PT administration",
      "Attendance & leave management",
      "Full & Final (F&F) settlements",
      "Statutory register maintenance",
      "Helpdesk for employee queries"
    ],
    industries: [
      { icon: Building2, name: "Facility Agencies" },
      { icon: Factory, name: "Manufacturing" },
      { icon: ShoppingCart, name: "Retail Chains" },
      { icon: Building2, name: "Logistics Cos." },
      { icon: HeartPulse, name: "Hospitals" },
      { icon: Monitor, name: "BPO/KPO" },
      { icon: Building2, name: "Construction" },
      { icon: GraduationCap, name: "Educational Inst." }
    ],
    timelineSteps: [
      { step: "01", title: "System Integration" },
      { step: "02", title: "Data Migration" },
      { step: "03", title: "Attendance Sync" },
      { step: "04", title: "Payroll Processing" },
      { step: "05", title: "Statutory Filing" },
      { step: "06", title: "Disbursement & Reports" }
    ],
    whyChoose: [
      { icon: CheckCircle, title: "Data Security", description: "Strict confidentiality and data protection protocols for all employee financial data." },
      { icon: Wrench, title: "Tech-Driven", description: "Utilization of advanced payroll software capable of handling complex shift and overtime variables." },
      { icon: Award, title: "Compliance Experts", description: "Dedicated legal team tracking continuous changes in Indian labor laws." },
      { icon: Users, title: "Dedicated Manager", description: "A designated payroll manager to ensure smooth communication and rapid issue resolution." },
      { icon: Target, title: "Customized Reporting", description: "Tailored MIS reports providing insights into labor costs and attendance trends." },
      { icon: Clock, title: "Seamless Transition", description: "Smooth onboarding process with zero disruption to your existing payroll cycle." }
    ],
    faqs: [
      { q: "What statutory compliances do you handle?", a: "We handle Provident Fund (PF), Employee State Insurance (ESI), Professional Tax (PT), Labour Welfare Fund (LWF), and TDS." },
      { q: "Can you integrate with our existing biometric attendance system?", a: "Yes, our payroll systems can seamlessly integrate with data dumps from most modern biometric and attendance software." },
      { q: "How do employees receive their pay slips?", a: "Employees receive password-protected digital pay slips via email or WhatsApp, and physical copies can be provided for blue-collar staff if required." },
      { q: "Do you assist with labor law audits?", a: "Absolutely. We maintain all necessary statutory registers and our compliance experts assist you during any state or central labor audits." },
      { q: "How do you handle Full and Final (F&F) settlements?", a: "We process F&F settlements accurately, including leave encashment, gratuity calculations, and statutory deductions, well within the legal timeframe." },
      { q: "Is our employee data secure?", a: "We employ strict data security protocols, secure servers, and non-disclosure agreements to ensure absolute confidentiality of your financial data." }
    ],
    relatedServices: ["staffing", "security", "housekeeping"]
  }
};
