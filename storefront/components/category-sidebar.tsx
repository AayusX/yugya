"use client";

import { useState } from "react";
import { categories, countServices } from "@/lib/services";
import type { FilterId } from "@/lib/services";
import { ChevronIcon } from "./icons";

type CategorySidebarProps = {
  filter: FilterId;
  onSelect: (filter: FilterId) => void;
};

export default function CategorySidebar({ filter, onSelect }: CategorySidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    <aside className="catalog-sidebar" aria-label="Service categories">
      <button
        type="button"
        className="sidebar-toggle"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="category-list"
      >
        <span>Categories</span>
        <ChevronIcon className={`icon${open ? " is-open" : ""}`} />
      </button>

      <div className={`sidebar-content${open ? " is-open" : ""}`} id="category-list">
        <div className="sidebar-card">
          <h2>Browse services</h2>
          <ul className="category-list">
            {categories.map((category) => {
              const count = countServices(category.id);
              return (
                <li key={category.id}>
                  <button
                    type="button"
                    className={`category-link${filter === category.id ? " is-active" : ""}`}
                    onClick={() => {
                      onSelect(category.id);
                      setOpen(false);
                    }}
                    aria-current={filter === category.id ? "true" : undefined}
                  >
                    <span>{category.label}</span>
                    <small>{count > 0 ? count : "—"}</small>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="sidebar-note">
          <span className="sidebar-note-label">NEED GUIDANCE?</span>
          <strong>Not sure what you need?</strong>
          <p>Tell us about your project and we&apos;ll help you choose the right services.</p>
          <a href="mailto:hello@yugya.com?subject=Help%20choosing%20a%20YUGYA%20service">
            Ask the YUGYA team <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
