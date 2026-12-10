/**
 * Central catalogue for the YUGYA services storefront.
 *
 * Pricing, availability and delivery times are deliberately not stored here:
 * YUGYA confirms scope and quotations through consultation, so the storefront
 * only ever displays a "custom quote" label and never invents a price or SLA.
 */

export type CategoryId =
  | "website-development"
  | "web-applications"
  | "hosting-servers"
  | "cloud-infrastructure"
  | "uiux-branding"
  | "security-maintenance"
  | "ai-automation";

export type FilterId = "all" | "websites-apps" | CategoryId;

export type Category = {
  id: FilterId;
  label: string;
  shortLabel: string;
};

export type Pricing = {
  /** Every current service is quoted after a conversation with YUGYA. */
  model: "custom-quote";
  note: string;
};

export type ConfigChoice = {
  value: string;
  label: string;
  /** Choices are preferences, not confirmed plans. */
  requiresConsultation?: boolean;
};

export type ConfigField = {
  id: string;
  label: string;
  hint?: string;
  choices: ConfigChoice[];
};

export type Service = {
  id: string;
  name: string;
  categoryId: CategoryId;
  category: string;
  description: string;
  detail: string;
  icon: string;
  tag: string;
  image: string;
  imageAlt: string;
  features: string[];
  included: string[];
  /** Only present where the service boundary is clear from the existing scope. */
  excluded?: string[];
  pricing: Pricing;
  featured?: boolean;
  configuration?: ConfigField[];
};

const customQuote: Pricing = {
  model: "custom-quote",
  note: "Confirmed after consultation",
};

const notSpecified: ConfigChoice = { value: "not-specified", label: "Not specified yet" };

function preference(value: string, label: string): ConfigChoice {
  return { value, label, requiresConsultation: true };
}

export const categories: Category[] = [
  { id: "all", label: "All Services", shortLabel: "All Services" },
  { id: "website-development", label: "Website Development", shortLabel: "Websites" },
  { id: "web-applications", label: "Web Applications", shortLabel: "Web Apps" },
  { id: "hosting-servers", label: "Hosting & Servers", shortLabel: "Hosting" },
  { id: "cloud-infrastructure", label: "Cloud Infrastructure", shortLabel: "Cloud" },
  { id: "uiux-branding", label: "UI/UX & Branding", shortLabel: "Design" },
  { id: "security-maintenance", label: "Security & Maintenance", shortLabel: "Security" },
  { id: "ai-automation", label: "AI & Automation", shortLabel: "AI" },
];

/** Compact header navigation; "Websites & Apps" combines two catalogue groups. */
export const navItems: { label: string; filter: FilterId }[] = [
  { label: "All Services", filter: "all" },
  { label: "Websites & Apps", filter: "websites-apps" },
  { label: "Hosting & Servers", filter: "hosting-servers" },
  { label: "Design & Branding", filter: "uiux-branding" },
  { label: "Security & Maintenance", filter: "security-maintenance" },
];

export const services: Service[] = [
  {
    id: "static-website",
    name: "Static website",
    categoryId: "website-development",
    category: "Website Development",
    description: "A fast, focused website for a business, portfolio, event or organisation.",
    detail:
      "Clear pages, responsive layouts and a straightforward publishing setup, shaped around the information you need to share.",
    icon: "W",
    tag: "A simple starting point",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Laptop showing a website development workspace",
    features: ["Clear page structure", "Responsive layouts", "Straightforward publishing setup"],
    included: [
      "Page layout and build",
      "Responsive styling for common screen sizes",
      "Guidance on publishing and updates",
    ],
    pricing: customQuote,
    featured: true,
  },
  {
    id: "dynamic-website",
    name: "Dynamic website",
    categoryId: "website-development",
    category: "Website Development",
    description: "A website with content and features that can change as your needs grow.",
    detail:
      "Content management, data-backed pages and integrations can be scoped to your project after we understand how you work.",
    icon: "D",
    tag: "Flexible content",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Analytics dashboard open on a laptop",
    features: ["Editable content", "Data-backed pages", "Integrations scoped to your needs"],
    included: [
      "Content management setup",
      "Pages connected to your data where required",
      "Agreed integrations within scope",
    ],
    pricing: customQuote,
  },
  {
    id: "3d-website",
    name: "3D & interactive website",
    categoryId: "website-development",
    category: "Website Development",
    description: "An expressive digital experience with motion, depth and interactive elements.",
    detail:
      "We plan visual impact alongside accessibility and practical performance budgets, so the experience stays usable as well as memorable.",
    icon: "3D",
    tag: "Immersive experiences",
    image:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Abstract three-dimensional digital artwork",
    features: ["Interactive elements", "Motion and depth", "Accessibility considered"],
    included: [
      "Interactive experience design and build",
      "Motion within an agreed performance budget",
      "Responsive presentation",
    ],
    pricing: customQuote,
  },
  {
    id: "web-application",
    name: "Web application",
    categoryId: "web-applications",
    category: "Web Applications",
    description: "A browser-based tool designed around the way your team or customers work.",
    detail:
      "Dashboards, workflows, accounts and integrations are scoped to your requirements before any scope or quotation is agreed.",
    icon: "A",
    tag: "Custom functionality",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Modern application analytics dashboard",
    features: ["Role-based workflows", "Dashboards and reporting", "Account and data handling"],
    included: [
      "Application interface and core workflows",
      "Dashboard views agreed in scope",
      "Agreed integrations and data handling",
    ],
    pricing: customQuote,
    featured: true,
  },
  {
    id: "vps-hosting",
    name: "VPS hosting",
    categoryId: "hosting-servers",
    category: "Hosting & Servers",
    description: "A virtual server environment for applications that need more control.",
    detail:
      "Choose resources and management requirements after we understand your workload. Specifications below are preferences only, not confirmed plans.",
    icon: "VPS",
    tag: "More control",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Rows of server infrastructure in a data centre",
    features: ["Dedicated virtual resources", "Flexible operating system", "Management scope agreed"],
    included: [
      "Virtual server environment setup",
      "Operating system selection discussed with you",
      "Management responsibilities agreed in scope",
    ],
    pricing: customQuote,
    featured: true,
    configuration: [
      {
        id: "vps-cpu",
        label: "CPU cores",
        hint: "An indication of your workload size, not a guaranteed allocation.",
        choices: [
          notSpecified,
          preference("cpu-small", "1–2 cores"),
          preference("cpu-medium", "4 cores"),
          preference("cpu-large", "8+ cores"),
        ],
      },
      {
        id: "vps-ram",
        label: "Memory (RAM)",
        choices: [
          notSpecified,
          preference("ram-small", "2–4 GB"),
          preference("ram-medium", "8 GB"),
          preference("ram-large", "16+ GB"),
        ],
      },
      {
        id: "vps-storage",
        label: "Storage",
        choices: [
          notSpecified,
          preference("storage-small", "Up to 50 GB"),
          preference("storage-medium", "Up to 100 GB"),
          preference("storage-large", "250+ GB"),
        ],
      },
      {
        id: "vps-os",
        label: "Operating system",
        choices: [
          notSpecified,
          preference("os-linux", "Linux"),
          preference("os-windows", "Windows"),
          preference("os-other", "Other / discuss with YUGYA"),
        ],
      },
      {
        id: "vps-location",
        label: "Server location",
        choices: [
          notSpecified,
          preference("location-india", "India"),
          preference("location-other", "Another region / discuss"),
        ],
      },
      {
        id: "vps-management",
        label: "Management",
        choices: [
          notSpecified,
          preference("managed", "Managed service"),
          preference("unmanaged", "Unmanaged service"),
          preference("unsure", "Help me decide"),
        ],
      },
    ],
  },
  {
    id: "dedicated-server",
    name: "Dedicated server",
    categoryId: "hosting-servers",
    category: "Hosting & Servers",
    description: "A dedicated machine for workloads with specific resource or isolation needs.",
    detail:
      "Hardware, region, operating system and support scope are confirmed before quotation. The choices below are preferences for that conversation.",
    icon: "DS",
    tag: "Dedicated resources",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Close-up of professional server hardware",
    features: ["Isolated hardware", "Confirmed support scope", "Region discussed in advance"],
    included: [
      "Dedicated machine provisioning",
      "Hardware and region agreed before quotation",
      "Support responsibilities defined in scope",
    ],
    excluded: ["Hardware and provider charges until the specification is confirmed"],
    pricing: customQuote,
    configuration: [
      {
        id: "dedicated-cpu",
        label: "Processor preference",
        choices: [
          notSpecified,
          preference("cpu-entry", "Entry level"),
          preference("cpu-performance", "Performance oriented"),
          preference("cpu-advise", "Recommend based on workload"),
        ],
      },
      {
        id: "dedicated-ram",
        label: "Memory (RAM)",
        choices: [
          notSpecified,
          preference("ram-16", "16 GB"),
          preference("ram-32", "32 GB"),
          preference("ram-custom", "Other / discuss"),
        ],
      },
      {
        id: "dedicated-storage",
        label: "Storage",
        choices: [
          notSpecified,
          preference("storage-500", "Up to 500 GB"),
          preference("storage-1tb", "1 TB or more"),
          preference("storage-custom", "Other / discuss"),
        ],
      },
      {
        id: "dedicated-os",
        label: "Operating system",
        choices: [
          notSpecified,
          preference("os-linux", "Linux"),
          preference("os-windows", "Windows"),
          preference("os-other", "Other / discuss with YUGYA"),
        ],
      },
      {
        id: "dedicated-location",
        label: "Server location",
        choices: [
          notSpecified,
          preference("location-india", "India"),
          preference("location-other", "Another region / discuss"),
        ],
      },
      {
        id: "dedicated-support",
        label: "Support scope",
        choices: [
          notSpecified,
          preference("support-basic", "Provisioning only"),
          preference("support-ongoing", "Ongoing management"),
          preference("support-advise", "Help me decide"),
        ],
      },
    ],
  },
  {
    id: "cloud-setup",
    name: "Cloud infrastructure",
    categoryId: "cloud-infrastructure",
    category: "Cloud Infrastructure",
    description: "Cloud environments and deployment foundations for growing projects.",
    detail:
      "Architecture and provider selection depend on availability, budget and workload, so the right shape is agreed with you first.",
    icon: "C",
    tag: "Scale thoughtfully",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Cloud computing and global network visualisation",
    features: ["Environment architecture", "Deployment foundations", "Provider choice discussed"],
    included: [
      "Environment design and setup",
      "Deployment foundation for your application",
      "Provider and region discussed before quotation",
    ],
    pricing: customQuote,
    configuration: [
      {
        id: "cloud-workload",
        label: "Workload type",
        choices: [
          notSpecified,
          preference("workload-web", "Website or API"),
          preference("workload-data", "Data / processing"),
          preference("workload-mixed", "Mixed workload"),
        ],
      },
      {
        id: "cloud-environment",
        label: "Environment",
        choices: [
          notSpecified,
          preference("env-production", "Production"),
          preference("env-staging", "Production and staging"),
          preference("env-advise", "Help me decide"),
        ],
      },
      {
        id: "cloud-region",
        label: "Region preference",
        choices: [
          notSpecified,
          preference("region-india", "India"),
          preference("region-global", "Multiple regions / discuss"),
        ],
      },
      {
        id: "cloud-management",
        label: "Management",
        choices: [
          notSpecified,
          preference("cloud-managed", "Managed by YUGYA"),
          preference("cloud-handover", "Setup and handover"),
          preference("cloud-advise", "Help me decide"),
        ],
      },
    ],
  },
  {
    id: "ui-ux-design",
    name: "UI / UX design",
    categoryId: "uiux-branding",
    category: "UI/UX & Branding",
    description: "A considered interface that helps people understand what to do next.",
    detail:
      "Information architecture, wireframes and visual design can be tailored to your product and the people who use it.",
    icon: "UX",
    tag: "Make it intuitive",
    image:
      "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Interface design workspace with layout sketches",
    features: ["Information architecture", "Wireframes", "Visual design"],
    included: [
      "Structure and flow planning",
      "Wireframes for agreed screens",
      "Visual design for the product",
    ],
    excluded: ["Development implementation of the designs"],
    pricing: customQuote,
  },
  {
    id: "maintenance-security",
    name: "Maintenance & security",
    categoryId: "security-maintenance",
    category: "Security & Maintenance",
    description: "Ongoing technical care to help keep a website or application dependable.",
    detail:
      "Updates, backups, monitoring and security tasks are agreed in a clear service scope before the work begins.",
    icon: "+",
    tag: "Ongoing support",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1400&q=85",
    imageAlt: "Digital security and technology workspace",
    features: ["Updates and patches", "Backups", "Monitoring and security tasks"],
    included: [
      "Updates within the agreed scope",
      "Backup and monitoring tasks",
      "Security tasks defined in the service scope",
    ],
    excluded: ["New feature development outside the agreed scope"],
    pricing: customQuote,
  },
];

/** Helper used by the catalogue, sidebar and header. */
export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}

export function getCategoryById(id: FilterId): Category | undefined {
  return categories.find((category) => category.id === id);
}

export function countServices(filter: FilterId): number {
  if (filter === "all") return services.length;
  if (filter === "websites-apps") {
    return services.filter(
      (service) =>
        service.categoryId === "website-development" ||
        service.categoryId === "web-applications",
    ).length;
  }
  return services.filter((service) => service.categoryId === filter).length;
}

export function matchesFilter(service: Service, filter: FilterId): boolean {
  if (filter === "all") return true;
  if (filter === "websites-apps") {
    return (
      service.categoryId === "website-development" ||
      service.categoryId === "web-applications"
    );
  }
  return service.categoryId === filter;
}

export function getFeaturedServices(): Service[] {
  return services.filter((service) => service.featured);
}

export function getRelatedServices(service: Service, limit = 3): Service[] {
  const sameCategory = services.filter(
    (item) => item.id !== service.id && item.categoryId === service.categoryId,
  );
  const otherServices = services.filter(
    (item) => item.id !== service.id && item.categoryId !== service.categoryId,
  );
  return [...sameCategory, ...otherServices].slice(0, limit);
}

export const featuredServices = getFeaturedServices();
