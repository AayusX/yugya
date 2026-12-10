"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ConfigField, Service } from "@/lib/services";
import { usePackage } from "./package-context";
import ServiceCard from "./service-card";
import TrustSection from "./trust-section";
import { ArrowIcon, CheckIcon, ChevronIcon } from "./icons";

type ServiceDetailProps = {
  service: Service;
  related: Service[];
};

export default function ServiceDetail({ service, related }: ServiceDetailProps) {
  const { items, isAdded, setServiceConfiguration, openPackage } = usePackage();
  const [draft, setDraft] = useState<Record<string, string>>({});
  const savedItem = items.find((item) => item.serviceId === service.id);
  const added = isAdded(service.id);
  // Once saved, the package is the source of truth; before that, keep a local draft.
  const configuration = savedItem?.configuration ?? draft;

  const handleSave = () => {
    setServiceConfiguration(service.id, configuration);
  };

  const handleChoice = (field: ConfigField, value: string) => {
    const next = { ...configuration };
    if (value === "not-specified") {
      delete next[field.label];
    } else {
      const choice = field.choices.find((item) => item.value === value);
      if (choice) next[field.label] = choice.label;
    }

    if (added) {
      setServiceConfiguration(service.id, next);
    } else {
      setDraft(next);
    }
  };

  return (
    <main className="detail-page">
      <div className="page-container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Services</Link>
          <span aria-hidden="true">/</span>
          <span>{service.category}</span>
          <span aria-hidden="true">/</span>
          <strong>{service.name}</strong>
        </nav>

        <section className="detail-hero" aria-labelledby="service-title">
          <div className="detail-media">
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 55vw"
            />
          </div>
          <div className="detail-intro">
            <span className="detail-category">{service.category}</span>
            <h1 id="service-title">{service.name}</h1>
            <p className="detail-lead">{service.description}</p>
            <p className="detail-copy">{service.detail}</p>

            <ul className="detail-highlights">
              {service.features.map((feature) => (
                <li key={feature}>
                  <CheckIcon className="icon" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="detail-pricing">
              <div>
                <span className="card-pricing-label">PRICING</span>
                <strong>Custom quote</strong>
              </div>
              <p>{service.pricing.note}</p>
            </div>

            <div className="detail-actions">
              <button type="button" className="button button-primary" onClick={handleSave}>
                {added ? "Update package" : "Add to package"}
                <ArrowIcon className="icon" />
              </button>
              <button type="button" className="button button-outline" onClick={openPackage}>
                Review package
              </button>
            </div>
          </div>
        </section>

        <div className="detail-columns">
          <section className="detail-section" aria-labelledby="included-heading">
            <span className="section-eyebrow">SCOPE</span>
            <h2 id="included-heading">What is included</h2>
            <ul className="included-list">
              {service.included.map((item) => (
                <li key={item}>
                  <CheckIcon className="icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="detail-section" aria-labelledby="process-heading">
            <span className="section-eyebrow">NEXT STEPS</span>
            <h2 id="process-heading">How we scope the work</h2>
            <ol className="process-list">
              <li>
                <span>01</span>
                <div>
                  <h3>Share your requirements</h3>
                  <p>Tell us what you are building and any constraints you already know.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Consultation</h3>
                  <p>We discuss the approach and confirm what is feasible for your project.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Scope &amp; quotation</h3>
                  <p>A clear scope and quotation follow the consultation.</p>
                </div>
              </li>
            </ol>
          </section>
        </div>

        {service.excluded && service.excluded.length > 0 && (
          <section className="detail-section excluded-section" aria-labelledby="excluded-heading">
            <span className="section-eyebrow">BOUNDARIES</span>
            <h2 id="excluded-heading">What is not included</h2>
            <ul>
              {service.excluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {service.configuration && service.configuration.length > 0 && (
          <section className="detail-section configuration-section" aria-labelledby="configuration-heading">
            <div className="section-heading">
              <div>
                <span className="section-eyebrow">CONFIGURE YOUR ENQUIRY</span>
                <h2 id="configuration-heading">Configuration preferences</h2>
              </div>
              <p>Help us understand the size and shape of what you need.</p>
            </div>
            <div className="config-notice">
              <strong>Preferences, not confirmed plans.</strong> These choices help us prepare your
              enquiry. Availability, specifications and pricing are confirmed by YUGYA during
              consultation.
            </div>
            <div className="config-grid">
              {service.configuration.map((field) => {
                const selected = configuration[field.label];
                return (
                  <label className="config-field" key={field.id}>
                    <span className="config-label">
                      {field.label}
                      {selected && <em>To confirm</em>}
                    </span>
                    <span className="select-wrap">
                      <select
                        value={selected ? field.choices.find((choice) => choice.label === selected)?.value ?? "not-specified" : "not-specified"}
                        onChange={(event) => handleChoice(field, event.target.value)}
                      >
                        {field.choices.map((choice) => (
                          <option key={choice.value} value={choice.value}>
                            {choice.label}
                          </option>
                        ))}
                      </select>
                      <ChevronIcon className="icon" />
                    </span>
                    {field.hint && <small>{field.hint}</small>}
                  </label>
                );
              })}
            </div>
            <div className="config-footer">
              <button type="button" className="button button-primary" onClick={handleSave}>
                {added ? "Update package" : "Add configured service"}
                <ArrowIcon className="icon" />
              </button>
              {added && (
                <button type="button" className="text-button" onClick={openPackage}>
                  Review package
                </button>
              )}
            </div>
          </section>
        )}

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">KEEP EXPLORING</span>
              <h2 id="related-heading">Related services</h2>
            </div>
            <Link className="text-link" href="/">
              Back to all services <ArrowIcon className="icon" />
            </Link>
          </div>
          <div className="service-grid">
            {related.map((item, index) => (
              <ServiceCard key={item.id} service={item} index={index} />
            ))}
          </div>
        </section>

        <TrustSection />
      </div>
    </main>
  );
}
