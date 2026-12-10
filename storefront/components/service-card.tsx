"use client";

import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/lib/services";
import { usePackage } from "./package-context";
import { CheckIcon } from "./icons";

type ServiceCardProps = {
  service: Service;
  index?: number;
  featured?: boolean;
  priority?: boolean;
};

export default function ServiceCard({
  service,
  index = 0,
  featured = false,
  priority = false,
}: ServiceCardProps) {
  const { isAdded, toggleService } = usePackage();
  const added = isAdded(service.id);

  return (
    <article
      className={`service-card${featured ? " is-featured" : ""}`}
      style={{ animationDelay: `${Math.min(index, 8) * 40}ms` }}
    >
      <div className="card-media">
        <Image
          className="card-image"
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
          priority={priority}
        />
        <span className="card-category">{service.category}</span>
        <button
          type="button"
          className={`card-quick-add${added ? " is-added" : ""}`}
          onClick={() => toggleService(service.id)}
          aria-pressed={added}
          aria-label={
            added
              ? `Remove ${service.name} from package`
              : `Add ${service.name} to package`
          }
        >
          {added ? <CheckIcon className="icon" /> : <span aria-hidden="true">+</span>}
        </button>
      </div>

      <div className="card-body">
        <span className="card-tag">{service.tag}</span>
        <h3 className="card-title">
          <Link href={`/services/${service.id}`}>{service.name}</Link>
        </h3>
        <p className="card-description">{service.description}</p>

        <ul className="card-features" aria-label="Key features">
          {service.features.slice(0, 3).map((feature) => (
            <li key={feature}>
              <CheckIcon className="icon" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="card-pricing">
          <span className="card-pricing-label">PRICING</span>
          <strong>Custom quote</strong>
          <small>{service.pricing.note}</small>
        </div>

        <div className="card-actions">
          <Link className="button button-outline" href={`/services/${service.id}`}>
            View details
          </Link>
          <button
            type="button"
            className={`button button-primary${added ? " is-added" : ""}`}
            onClick={() => toggleService(service.id)}
          >
            {added ? "Added to package" : "Add to package"}
          </button>
        </div>
      </div>
    </article>
  );
}
