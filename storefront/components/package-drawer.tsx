"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { buildPackageMailto } from "@/lib/package";
import { getServiceById } from "@/lib/services";
import { usePackage } from "./package-context";
import { ArrowIcon, CloseIcon } from "./icons";

export default function PackageDrawer() {
  const {
    items,
    isPackageOpen,
    closePackage,
    removeService,
    clearPackage,
  } = usePackage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isPackageOpen) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePackage();
    };
    document.addEventListener("keydown", handleKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused.current?.focus();
    };
  }, [isPackageOpen, closePackage]);

  if (!isPackageOpen) return null;

  return (
    <div className="drawer-root">
      <button
        type="button"
        className="drawer-backdrop"
        onClick={closePackage}
        aria-label="Close package"
        tabIndex={-1}
      />
      <aside
        className="package-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="package-title"
      >
        <header className="drawer-header">
          <div>
            <span className="section-eyebrow">YOUR SELECTION</span>
            <h2 id="package-title">Your package</h2>
            <p>
              {items.length} {items.length === 1 ? "service" : "services"} selected
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-button"
            onClick={closePackage}
            aria-label="Close package"
          >
            <CloseIcon className="icon" />
          </button>
        </header>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="drawer-empty">
              <h3>No services yet</h3>
              <p>Browse the catalogue and add the services you want to discuss together.</p>
              <button type="button" className="button button-primary" onClick={closePackage}>
                Browse services
              </button>
            </div>
          ) : (
            <ul className="drawer-items">
              {items.map((item) => {
                const service = getServiceById(item.serviceId);
                if (!service) return null;
                const preferences = Object.entries(item.configuration);

                return (
                  <li className="drawer-item" key={item.serviceId}>
                    <div className="drawer-item-main">
                      <div className="drawer-thumb">
                        <Image
                          src={service.image}
                          alt=""
                          fill
                          sizes="72px"
                        />
                      </div>
                      <div className="drawer-item-text">
                        <span className="drawer-item-category">{service.category}</span>
                        <h3>{service.name}</h3>
                        {preferences.length > 0 && (
                          <ul className="drawer-preferences">
                            {preferences.map(([label, value]) => (
                              <li key={label}>
                                <span>{label}:</span> {value} <em>to confirm</em>
                              </li>
                            ))}
                          </ul>
                        )}
                        <Link
                          className="drawer-item-link"
                          href={`/services/${service.id}`}
                          onClick={closePackage}
                        >
                          {preferences.length > 0 ? "Edit preferences" : "View details / configure"}
                        </Link>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="drawer-remove"
                      onClick={() => removeService(item.serviceId)}
                      aria-label={`Remove ${service.name} from package`}
                    >
                      <CloseIcon className="icon" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="drawer-footer">
            <p className="drawer-disclaimer">
              No prices are shown. YUGYA confirms scope, availability and quotation after
              consultation.
            </p>
            <a className="button button-primary button-wide" href={buildPackageMailto(items)}>
              Submit combined enquiry <ArrowIcon className="icon" />
            </a>
            <div className="drawer-footer-actions">
              <button type="button" className="text-button" onClick={closePackage}>
                Continue browsing
              </button>
              <button type="button" className="text-button" onClick={clearPackage}>
                Clear package
              </button>
            </div>
          </footer>
        )}
      </aside>
    </div>
  );
}
