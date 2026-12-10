import { getServiceById } from "./services";

/** A saved service plus the customer's (unconfirmed) configuration preferences. */
export type PackageItem = {
  serviceId: string;
  /** Keys are configuration labels, values are the chosen labels. */
  configuration: Record<string, string>;
  addedAt: number;
};

export const PACKAGE_STORAGE_KEY = "yugya-store-package-v1";

/**
 * Builds the combined enquiry. There are no prices or totals: YUGYA confirms
 * scope, availability and quotation after reading the enquiry.
 */
export function buildPackageEnquiry(items: PackageItem[]): {
  subject: string;
  body: string;
} {
  const lines = items.flatMap((item) => {
    const service = getServiceById(item.serviceId);
    if (!service) return [];

    const preferences = Object.entries(item.configuration);
    if (preferences.length === 0) return [`- ${service.name}`];

    return [
      `- ${service.name}`,
      ...preferences.map(([label, value]) => `    • ${label}: ${value} (to confirm)`),
    ];
  });

  const body = [
    "Hello YUGYA,",
    "",
    "I would like to discuss the following digital services as one package:",
    "",
    ...lines,
    "",
    "Please let me know the next steps, scope and a quotation.",
    "",
    "Thank you.",
  ].join("\n");

  return {
    subject: "YUGYA services package enquiry",
    body,
  };
}

export function buildPackageMailto(items: PackageItem[]): string {
  const { subject, body } = buildPackageEnquiry(items);
  return `mailto:hello@yugya.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
