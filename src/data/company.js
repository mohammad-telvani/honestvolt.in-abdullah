// src/data/company.js
// Centralized company configuration for HONESTVOLT

export const companyData = {
  name: "HONESTVOLT",
  tagline: "AUTOMATION & MACHINERY",
  slogan: "Powering Industries. Connecting Technology.",
  legalName: "HONESTVOLT AUTOMATION & MACHINERY",
  
  // WhatsApp Configuration - Central Business Number
  // Used for all product quotations and general inquiries
  whatsappNumber: "919054618375",
  
  // Contact Information
  phone: "+91 9054618375",
  email: "info@honestvolt.com",
  salesEmail: "sales@honestvolt.com",
  
  // Office & Warehouse Location
  address: {
    line1: "Industrial Area, Phase II",
    line2: "Sector 58, Industrial Hub",
    city: "Industrial Corridor",
    state: "State",
    postalCode: "XXXXXX",
    country: "India",
    fullAddress: "Industrial Area, Phase II, Sector 58, Industrial Hub, India"
  },
  
  // Working Hours
  hours: {
    days: "Monday - Saturday",
    timing: "9:00 AM - 7:00 PM IST",
    sunday: "Closed (Emergency WhatsApp Enquiries Open)"
  },
  
  // Branding Assets
  logo: "/images/honestvolt-logo.png",
  logoAlt: "HONESTVOLT - Automation & Machinery Logo",
  
  // Social Media Links
  socials: {
    linkedin: "https://linkedin.com/company/honestvolt",
    twitter: "https://twitter.com/honestvolt",
    facebook: "https://facebook.com/honestvolt",
    youtube: "https://youtube.com/@honestvolt",
    instagram: "https://instagram.com/honestvolt"
  },
  
  // Core Highlights (Section 5.B)
  highlights: [
    {
      id: "switchgear",
      title: "Industrial Electrical Products",
      description: "Comprehensive switchgear, breakers, and distribution components engineered for heavy-duty industrial reliability."
    },
    {
      id: "automation",
      title: "Automation & Control",
      description: "Intelligent PLCs, intuitive HMIs, precision variable frequency drives, and industrial networking solutions."
    },
    {
      id: "motors",
      title: "Motors & Power Solutions",
      description: "High-efficiency 3-phase electric motors, industrial pumps, DG sets, and cooling solutions for non-stop operations."
    },
    {
      id: "support",
      title: "Customer-Focused Support",
      description: "Direct technical consultations, fast WhatsApp quotations, and brand-selection guidance tailored to your project."
    }
  ],

  // Core Value Propositions (Section 5.E)
  benefits: [
    {
      id: "benefit-quality",
      title: "Quality Industrial Products",
      description: "Sourced from reputable manufacturers adhering to stringent industrial quality and testing benchmarks."
    },
    {
      id: "benefit-automation",
      title: "Reliable Automation Solutions",
      description: "Tested control systems and automation equipment designed to minimize plant downtime and optimize efficiency."
    },
    {
      id: "benefit-selection",
      title: "Wide Product Selection",
      description: "Over 25+ specialized categories covering switchgear, automation, motor control, and sensing under one roof."
    },
    {
      id: "benefit-support",
      title: "Customer-Focused Support",
      description: "Dedicated B2B procurement assistance with rapid quotation turnaround directly on WhatsApp."
    }
  ],

  // Industries Served (Section 5.F)
  industries: [
    {
      id: "manufacturing",
      name: "Manufacturing Industries",
      description: "Heavy machinery, automated assembly lines, packaging plants, and factory floor electricals.",
      image: "/images/industries/manufacturing.svg"
    },
    {
      id: "automation",
      name: "Industrial Automation",
      description: "Robotics, automated process control cells, SCADA networks, and smart factory integrations.",
      image: "/images/industries/automation.svg"
    },
    {
      id: "electrical",
      name: "Electrical Engineering",
      description: "Power distribution panels, electrical substations, switchboards, and protection systems.",
      image: "/images/industries/electrical.svg"
    },
    {
      id: "machinery",
      name: "Machinery & Equipment",
      description: "OEM machinery manufacturers, CNC machine centers, pressing, and extrusion systems.",
      image: "/images/industries/machinery.svg"
    },
    {
      id: "infrastructure",
      name: "Commercial Infrastructure",
      description: "Large commercial complexes, data centers, airports, and facility electrical utilities.",
      image: "/images/industries/infrastructure.svg"
    },
    {
      id: "energy",
      name: "Power & Energy",
      description: "Captive power stations, renewable energy installations, DG synchronizing panels, and grid backup.",
      image: "/images/industries/energy.svg"
    }
  ]
};

export default companyData;
