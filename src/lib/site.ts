/**
 * Central site data — navigation, contact details, footer.
 * Copy is taken from the brief; contact emails follow the department
 * structure specified (General / Repairs / Accounts / Providers).
 */

export const SITE = {
  name: "Citywide Housing Group",
  tagline: "Secure income. Social impact. Properties with purpose.",
  phone: "0161 123 4567",
  address: ["Citywide Housing Group", "1 Portland Street", "Manchester", "M1 3BE"],
  emails: {
    general: "hello@citywidehousinggroup.co.uk",
    repairs: "repairs@citywidehousinggroup.co.uk",
    accounts: "accounts@citywidehousinggroup.co.uk",
    providers: "providers@citywidehousinggroup.co.uk",
  },
};

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Property Owners", to: "/property-owners" },
  { label: "Investors", to: "/investors" },
  { label: "Housing Providers", to: "/housing-providers" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER_COMPANY = [
  { label: "About", to: "/about" },
  { label: "Property Owners", to: "/property-owners" },
  { label: "Investors", to: "/investors" },
  { label: "Housing Providers", to: "/housing-providers" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER_SERVICES = [
  { label: "Property Onboarding", to: "/property-owners" },
  { label: "Supported Housing Leases", to: "/investors" },
  { label: "Compliance & Governance", to: "/housing-providers" },
  { label: "HPO Management", to: "/housing-providers" },
  { label: "Placement & Partnerships", to: "/housing-providers" },
];

export const REGIONS = [
  "Greater Manchester",
  "Yorkshire",
  "North West",
  "East Midlands",
  "North East",
];
