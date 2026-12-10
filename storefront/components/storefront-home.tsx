"use client";

import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  categories,
  featuredServices,
  getCategoryById,
  matchesFilter,
  navItems,
  services,
} from "@/lib/services";
import { useCatalog } from "./catalog-context";
import CategorySidebar from "./category-sidebar";
import ServiceCard from "./service-card";
import TrustSection from "./trust-section";
import { ChevronIcon, SearchIcon, CloseIcon } from "./icons";

export default function StorefrontHome() {
  const { filter, setFilter, query, setQuery, sort, setSort } = useCatalog();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("focus") === "search") {
      document.getElementById("service-search")?.focus();
    }
  }, [searchParams]);

  const visibleServices = useMemo(() => {
    const term = query.trim().toLowerCase();
    const matched = services.filter((service) => {
      const searchable = [
        service.name,
        service.description,
        service.category,
        service.tag,
        ...service.features,
      ]
        .join(" ")
        .toLowerCase();
      return matchesFilter(service, filter) && (!term || searchable.includes(term));
    });

    if (sort === "az") return [...matched].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") return [...matched].sort((a, b) => b.name.localeCompare(a.name));
    return matched;
  }, [filter, query, sort]);

  const showFeatured = filter === "all" && query.trim().length === 0;
  const activeLabel =
    navItems.find((item) => item.filter === filter)?.label ??
    getCategoryById(filter)?.label ??
    "All Services";

  return (
    <main className="catalog-page" id="catalog">
      <div className="page-container">
        <section className="catalog-intro" aria-labelledby="catalog-title">
          <div className="intro-copy">
            <span className="section-eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              YUGYA SERVICES
            </span>
            <h1 id="catalog-title">Find the Right Digital Solution.</h1>
            <p>
              Choose a service, add what you need to your package and send one enquiry. Scope,
              availability and a written quote are agreed with YUGYA before work starts.
            </p>
          </div>
          <div className="intro-search">
            <label className="sr-only" htmlFor="service-search">
              Search services
            </label>
            <div className="search-field">
              <SearchIcon className="icon" />
              <input
                id="service-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search services, features or categories"
                autoComplete="off"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  <CloseIcon className="icon" />
                </button>
              )}
            </div>
            <span className="search-hint">Search across all {services.length} services</span>
          </div>
        </section>

        <section className="catalog-controls" aria-label="Catalogue controls">
          <span className="filter-label" id="filter-label">
            Browse by category
          </span>
          <div className="filter-chips" role="group" aria-labelledby="filter-label">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`filter-chip${filter === category.id ? " is-active" : ""}`}
                onClick={() => setFilter(category.id)}
                aria-pressed={filter === category.id}
              >
                {category.shortLabel}
              </button>
            ))}
          </div>
          <label className="sort-field">
            <span>Sort by</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as typeof sort)}
              aria-label="Sort services"
            >
              <option value="featured">Featured</option>
              <option value="az">Name: A–Z</option>
              <option value="za">Name: Z–A</option>
            </select>
            <ChevronIcon className="icon" />
          </label>
        </section>

        <div className="catalog-layout">
          <CategorySidebar filter={filter} onSelect={setFilter} />

          <div className="catalog-results">
            {showFeatured && (
              <section className="featured-block" aria-labelledby="featured-heading">
                <div className="section-heading">
                  <div>
                    <span className="section-eyebrow">SELECTED SERVICES</span>
                    <h2 id="featured-heading">Featured services</h2>
                  </div>
                  <p>A useful starting point for common projects.</p>
                </div>
                <div className="service-grid">
                  {featuredServices.map((service, index) => (
                    <ServiceCard
                      key={service.id}
                      service={service}
                      index={index}
                      featured
                      priority={index === 0}
                    />
                  ))}
                </div>
              </section>
            )}

            <section className="all-services" aria-labelledby="all-services-heading">
              <div className="section-heading">
                <div>
                  <span className="section-eyebrow">THE CATALOGUE</span>
                  <h2 id="all-services-heading">{activeLabel}</h2>
                </div>
                <p className="result-count">
                  Showing <strong>{visibleServices.length}</strong> of {services.length} services
                </p>
              </div>

              {visibleServices.length > 0 ? (
                <div className="service-grid">
                  {visibleServices.map((service, index) => (
                    <ServiceCard key={service.id} service={service} index={index} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <span className="empty-icon" aria-hidden="true">
                    <SearchIcon className="icon" />
                  </span>
                  <h3>No services found</h3>
                  <p>
                    {filter === "ai-automation"
                      ? "No services are listed in this category yet."
                      : "Try a different keyword or category."}
                  </p>
                  <button
                    type="button"
                    className="button button-outline"
                    onClick={() => {
                      setQuery("");
                      setFilter("all");
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>

        <TrustSection />
      </div>
    </main>
  );
}
