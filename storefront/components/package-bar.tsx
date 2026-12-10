"use client";

import { getServiceById } from "@/lib/services";
import { usePackage } from "./package-context";
import { BagIcon, ArrowIcon, CloseIcon } from "./icons";

export default function PackageBar() {
  const { items, count, openPackage, clearPackage } = usePackage();

  if (count === 0) return null;

  const names = items
    .map((item) => getServiceById(item.serviceId)?.name)
    .filter((name): name is string => Boolean(name));

  return (
    <aside className="package-bar" aria-label="Package summary">
      <div className="package-bar-summary">
        <span className="package-bar-icon" aria-hidden="true">
          <BagIcon className="icon" />
        </span>
        <div className="package-bar-text">
          <strong>
            {count} {count === 1 ? "service" : "services"} in your package
          </strong>
          <small>{names.join(" · ")}</small>
        </div>
      </div>
      <div className="package-bar-actions">
        <button type="button" className="button button-primary" onClick={openPackage}>
          Review package <ArrowIcon className="icon" />
        </button>
        <button
          type="button"
          className="icon-button package-bar-clear"
          onClick={clearPackage}
          aria-label="Clear package"
        >
          <CloseIcon className="icon" />
        </button>
      </div>
    </aside>
  );
}
