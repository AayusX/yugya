import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceDetail from "@/components/service-detail";
import { getRelatedServices, getServiceById, services } from "@/lib/services";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceById(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: service.name,
    description: service.description,
    openGraph: {
      title: `${service.name} | YUGYA Services`,
      description: service.description,
      images: [service.image],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceById(slug);
  if (!service) notFound();

  return (
    <ServiceDetail
      key={service.id}
      service={service}
      related={getRelatedServices(service)}
    />
  );
}
