export interface BrandConfig {
  name: string;
  shortName: string;
  logoInitials: string;
  tagline: string;
  subTagline: string;
  establishedYear: string;
  contact: {
    phone: string;
    email: string;
    address: string;
    supportHours: string;
  };
  whatsapp: {
    enabled: boolean;
    number: string; // digits only with country code, e.g., 919876543210
    defaultMessage: string;
  };
  proposal: {
    /**
     * Set to false (or remove src/app/proposal) when converting this prototype
     * into the institute's final public production deployment.
     */
    enabled: boolean;
    conceptLabel: string;
    pdfPath: string;
    pdfFileName: string;
    preparedFor: string;
  };
}

export const brandConfig: BrandConfig = {
  name: "Personal Patshala",
  shortName: "Personal Patshala",
  logoInitials: "PP",
  tagline: "Your Ambition. Our Guidance. Your Success.",
  subTagline:
    "Learn from experienced educators through live interactive classes, recorded video lectures, comprehensive study materials and structured test series — all in one place.",
  establishedYear: "2026",
  contact: {
    phone: "+91 98765 43210",
    email: "admissions@personalpatshala.in",
    address: "Academic Block B, Sector 18, Rohini, New Delhi — 110089",
    supportHours: "Mon – Sat, 9:00 AM – 7:00 PM IST",
  },
  whatsapp: {
    enabled: true,
    number: "919876543210",
    defaultMessage:
      "Hello, I have reviewed the Personal Patshala interactive prototype and project proposal and would like to discuss next steps.",
  },
  proposal: {
    enabled: true,
    conceptLabel: "Interactive Concept Preview",
    pdfPath: "/documents/Online_Coaching_Website_Final_Cost_Proposal.pdf",
    pdfFileName: "Online_Coaching_Website_Final_Cost_Proposal.pdf",
    preparedFor: "Prospective Coaching Institute Leadership",
  },
};

export function getWhatsAppHref(customMessage?: string): string {
  const msg = encodeURIComponent(
    customMessage ?? brandConfig.whatsapp.defaultMessage
  );
  return `https://wa.me/${brandConfig.whatsapp.number}?text=${msg}`;
}
