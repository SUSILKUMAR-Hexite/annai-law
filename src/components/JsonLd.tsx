import React from "react";

export function JsonLd({ data }: { data: Record<string, any> | Array<Record<string, any>> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const INSTITUTION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["CollegeOrUniversity", "EducationalOrganization", "LocalBusiness"],
  "@id": "https://annaicollegeoflaw.com/#organization",
  "name": "Annai College of Law",
  "alternateName": [
    "ACL Kumbakonam",
    "Annai Law College",
    "Annai College of Law Kovilacheri"
  ],
  "url": "https://annaicollegeoflaw.com",
  "logo": "https://annaicollegeoflaw.com/logo.png",
  "image": "https://annaicollegeoflaw.com/images/logo.png",
  "description": "Annai College of Law is a Bar Council of India (BCI) approved law college affiliated with The Tamil Nadu Dr. Ambedkar Law University, Chennai. Located in Kumbakonam, Tamil Nadu, offering 5-Year B.A. LL.B. (Hons.) and 3-Year LL.B. degree programmes.",
  "telephone": "+91 94422 55940",
  "email": "info@annaicollegeoflaw.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Annamalai Nagar, Kovilacheri",
    "addressLocality": "Kumbakonam",
    "addressRegion": "Tamil Nadu",
    "postalCode": "612503",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 10.9856,
    "longitude": 79.3906
  },
  "hasMap": "https://maps.google.com/?q=Annai+College+of+Law+Kumbakonam",
  "openingHours": "Mo-Sa 09:00-17:00",
  "priceRange": "$$",
  "sameAs": [
    "https://facebook.com/annaicollegeoflaw",
    "https://instagram.com/annaicollegeoflaw",
    "https://linkedin.com/school/annai-college-of-law"
  ],
  "parentOrganization": {
    "@type": "Organization",
    "name": "KALYANAMALAI / K.K.O.E. Trust"
  },
  "accreditation": {
    "@type": "EducationalOccupationalCredential",
    "credentialCategory": "Recognition",
    "recognizedBy": {
      "@type": "GovernmentOrganization",
      "name": "Bar Council of India (BCI), New Delhi"
    }
  },
  "memberOf": {
    "@type": "EducationalOrganization",
    "name": "The Tamil Nadu Dr. Ambedkar Law University (TNDALU), Chennai"
  },
  "areaServed": [
    {
      "@type": "AdministrativeArea",
      "name": "Kumbakonam"
    },
    {
      "@type": "AdministrativeArea",
      "name": "Thanjavur District"
    },
    {
      "@type": "State",
      "name": "Tamil Nadu"
    },
    {
      "@type": "Country",
      "name": "India"
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Law Degree Programmes",
    "itemListElement": [
      {
        "@type": "Course",
        "name": "B.A., LL.B. (Hons.) 5-Year Integrated Course",
        "description": "5-Year Integrated Bachelor of Arts and Bachelor of Laws Honours degree programme approved by Bar Council of India.",
        "provider": {
          "@id": "https://annaicollegeoflaw.com/#organization"
        }
      },
      {
        "@type": "Course",
        "name": "3-Year LL.B. Degree Course",
        "description": "3-Year Bachelor of Laws degree programme for graduates approved by Bar Council of India.",
        "provider": {
          "@id": "https://annaicollegeoflaw.com/#organization"
        }
      }
    ]
  }
};
