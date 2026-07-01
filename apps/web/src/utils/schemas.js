
export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "RSSFMS",
  "url": "https://rssfms.com",
  "logo": "https://rssfms.com/logo.png",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+91-9652097695",
    "contactType": "customer service",
    "email": "support@rssfms.com",
    "areaServed": "Hyderabad",
    "availableLanguage": ["English", "Hindi", "Telugu"]
  },
  "sameAs": [
    "https://facebook.com/rssfms",
    "https://twitter.com/rssfms",
    "https://linkedin.com/company/rssfms"
  ]
});

export const localBusinessSchema = (serviceArea = 'Hyderabad') => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "RSSFMS Facility Management",
  "image": "https://d8j0ntlcm91z4.cloudfront.net/user_3Fl3uWCT0cSoSrdBfnnTQlH9mYj/hf_20260630_130918_938d232b-bc98-458a-8633-5d1ce3b01487.png",
  "@id": "https://rssfms.com",
  "url": "https://rssfms.com",
  "telephone": "+91-9652097695",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Business Park, Suite 400",
    "addressLocality": "Hyderabad",
    "addressRegion": "Telangana",
    "postalCode": "500081",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 17.440081,
    "longitude": 78.348915
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "09:00",
    "closes": "18:00"
  },
  "areaServed": serviceArea,
  "priceRange": "$$"
});

export const serviceSchema = (serviceName, description, image) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "name": serviceName,
  "provider": {
    "@type": "LocalBusiness",
    "name": "RSSFMS Facility Management"
  },
  "description": description,
  "image": image,
  "areaServed": {
    "@type": "City",
    "name": "Hyderabad"
  }
});

export const breadcrumbListSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": item.name,
    "item": `https://rssfms.com${item.path}`
  }))
});

export const faqPageSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
});

export const blogPostingSchema = (title, author, date, image, content) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "mainEntityOfPage": {
    "@type": "WebPage"
  },
  "headline": title,
  "image": image,
  "author": {
    "@type": "Person",
    "name": author
  },
  "publisher": {
    "@type": "Organization",
    "name": "RSSFMS",
    "logo": {
      "@type": "ImageObject",
      "url": "https://rssfms.com/logo.png"
    }
  },
  "datePublished": date,
  "dateModified": date,
  "articleBody": content
});

export const aggregateRatingSchema = (ratingValue, reviewCount) => ({
  "@context": "https://schema.org",
  "@type": "AggregateRating",
  "ratingValue": ratingValue,
  "reviewCount": reviewCount,
  "bestRating": "5",
  "worstRating": "1"
});

export const contactPointSchema = (contactType, telephone, email) => ({
  "@context": "https://schema.org",
  "@type": "ContactPoint",
  "telephone": telephone,
  "contactType": contactType,
  "email": email,
  "areaServed": "Hyderabad",
  "availableLanguage": ["English", "Hindi"]
});
