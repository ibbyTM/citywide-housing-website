import {
  ShieldCheck,
  Scale,
  AlertTriangle,
  Droplets,
  Lock,
  Flame,
  ClipboardCheck,
  Users,
  Landmark,
} from "lucide-react";
import type { ComplianceItem } from "@/components/ui/ComplianceGrid";
import type { QA } from "@/components/ui/Accordion";

/* ---------------- Process steps ---------------- */

export type Step = {
  number: string;
  title: string;
  short: string;
  long: string;
};

export const PROCESS_STEPS: Step[] = [
  {
    number: "1",
    title: "Portfolio Review",
    short: "We assess your properties and regions for demand",
    long: "We start by reviewing your portfolio and the regions you operate in, mapping each property against current demand from housing providers and supported accommodation schemes.",
  },
  {
    number: "2",
    title: "Property Assessment",
    short: "Detailed suitability review against scheme criteria",
    long: "Each property is assessed in detail against scheme criteria — layout, location, condition and compliance — so we can confirm suitability before any commitment is made.",
  },
  {
    number: "3",
    title: "Structured Onboarding",
    short: "Compliance checks, documentation and HPO assignment",
    long: "We complete all compliance checks and documentation, then assign your dedicated Housing Partnership Officer to manage the relationship from this point onwards.",
  },
  {
    number: "4",
    title: "Lease & Placement",
    short: "Commercial lease agreed, tenants placed via partners",
    long: "A commercial lease is agreed on clear terms, and tenants are placed through our housing provider partners — keeping income housing-backed rather than dependent on individual tenants.",
  },
  {
    number: "5",
    title: "Ongoing Management",
    short: "HPO oversight, compliance maintained, you stay informed",
    long: "Your Housing Partnership Officer provides ongoing oversight, maintains compliance throughout the lease, and keeps you informed — so the arrangement stays hands-off for you.",
  },
];

/* ---------------- Compliance ---------------- */

export const COMPLIANCE_ITEMS: ComplianceItem[] = [
  {
    icon: ShieldCheck,
    label: "Decent Homes Standard",
    description: "Baseline for all properties",
  },
  {
    icon: Scale,
    label: "Supported Housing Act 2023",
    description: "Full regulatory alignment",
  },
  {
    icon: AlertTriangle,
    label: "HHSRS",
    description: "Hazard assessment compliance",
  },
  {
    icon: Droplets,
    label: "Awaab's Law",
    description: "Damp and mould standards",
  },
  {
    icon: Lock,
    label: "GDPR",
    description: "Data protection throughout",
  },
  {
    icon: Flame,
    label: "Fire Safety Act",
    description: "Enhanced requirements met",
  },
];

export const PROVIDER_COMPLIANCE_EXTRA: ComplianceItem[] = [
  {
    icon: ClipboardCheck,
    label: "Risk Management",
    description: "Structured assessment and mitigation",
  },
  {
    icon: Users,
    label: "Safeguarding",
    description: "Resident wellbeing protected",
  },
  {
    icon: Landmark,
    label: "Regulatory Alignment",
    description: "Mapped to sector requirements",
  },
];

/* ---------------- FAQ ---------------- */

export const FAQ_PROCESS: QA[] = [
  {
    question: "What is supported housing?",
    answer:
      "Supported housing provides accommodation alongside support for people who need additional help to live independently. Rather than letting to individual tenants, your property is leased to a housing provider who places and supports residents.",
  },
  {
    question: "How does Citywide Housing Group fit in?",
    answer:
      "We are the bridge between private property owners and the supported housing sector. We handle the transition — compliance, onboarding, lease and placement — and provide a dedicated Housing Partnership Officer so you don't have to manage any of it directly.",
  },
  {
    question: "Who lives in the property?",
    answer:
      "Residents are placed through our housing provider partners according to their scheme requirements. The provider manages the day-to-day support relationship while your income remains backed by the commercial lease.",
  },
  {
    question: "Do I still deal with tenants directly?",
    answer:
      "No. Your agreement is a commercial lease with a housing provider, not an individual tenancy. Tenant placement, support and management sit with the provider, overseen by your Housing Partnership Officer.",
  },
  {
    question: "Which regions do you operate in?",
    answer:
      "We work across five regions in England — Greater Manchester, Yorkshire, the North West, the East Midlands and the North East — matching properties to demand in each area.",
  },
];

export const FAQ_COMPLIANCE: QA[] = [
  {
    question: "What standards must my property meet?",
    answer:
      "Every property is certified against the Decent Homes Standard before placement, and aligned with the Supported Housing Act 2023, HHSRS hazard assessment, Awaab's Law, the Fire Safety Act and GDPR.",
  },
  {
    question: "What documents will I need?",
    answer:
      "Most owners already hold an EPC, EICR and Gas Safety Certificate. Supported housing additionally requires a Fire Risk Assessment, emergency lighting, an asbestos report, a legionella assessment and, where applicable, an HMO licence.",
  },
  {
    question: "Who handles the compliance work?",
    answer:
      "We guide you through every requirement during structured onboarding and your dedicated Housing Partnership Officer ensures compliance is maintained for the duration of the lease.",
  },
];

export const FAQ_LEASE: QA[] = [
  {
    question: "How long are the lease terms?",
    answer:
      "We arrange commercial leases of three to five years, giving you long-term, predictable income backed by a housing provider rather than individual tenancies.",
  },
  {
    question: "How is my income protected?",
    answer:
      "Income is housing-backed through the commercial lease, which reduces void risk compared with private lets and keeps payments independent of any single tenant.",
  },
];

export const FAQ_REPAIRS: QA[] = [
  {
    question: "Who is responsible for repairs?",
    answer:
      "Repair responsibilities are set out clearly in the lease. Day-to-day management is handled through the arrangement, with your Housing Partnership Officer coordinating and keeping you informed.",
  },
  {
    question: "How are maintenance standards kept up?",
    answer:
      "Properties are maintained to the Decent Homes Standard throughout the lease, with compliance monitored on an ongoing basis as part of HPO oversight.",
  },
];

export const FAQ_ONBOARDING: QA[] = [
  {
    question: "How long does onboarding take?",
    answer:
      "Timescales depend on the condition and documentation of your property, but our structured onboarding process is designed to move from assessment to lease as efficiently as compliance allows.",
  },
  {
    question: "What support do I get during onboarding?",
    answer:
      "You are assigned a dedicated Housing Partnership Officer who manages compliance checks, documentation and placement, acting as your single point of contact throughout.",
  },
];

/** Five Q&As surfaced on the Property Owners page. */
export const FAQ_OWNERS: QA[] = [
  FAQ_PROCESS[3], // Do I still deal with tenants directly?
  FAQ_LEASE[0], // How long are the lease terms?
  FAQ_LEASE[1], // How is my income protected?
  FAQ_COMPLIANCE[1], // What documents will I need?
  FAQ_ONBOARDING[0], // How long does onboarding take?
];
