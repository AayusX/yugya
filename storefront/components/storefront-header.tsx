"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { navItems } from "@/lib/services";
import type { FilterId } from "@/lib/services";
import BrandLogo from "./brand-logo";
import { useCatalog } from "./catalog-context";
import { usePackage } from "./package-context";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from "./icons";

export default function StorefrontHeader() {
  const { filter, setFilter, focusSearch } = useCatalog();
  const { count, openPackage } = usePackage();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const selectFilter = useCallback(
    (next: FilterId) => {
      setFilter(next);
      setMobileNavOpen(false);
      if (pathname === "/") {
        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        router.push("/#catalog");
      }
    },
    [pathname, router, setFilter],
  );

  const searchControl =
    pathname === "/" ? (
      <button
        type="button"
        className="icon-button header-search"
        onClick={focusSearch}
        aria-label="Search services"
      >
        <SearchIcon className="icon" />
      </button>
    ) : (
      <Link
        className="icon-button header-search"
        href="/?focus=search"
        aria-label="Search services"
      >
        <SearchIcon className="icon" />
      </Link>
    );

  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandLogo onClick={() => setMobileNavOpen(false)} />

        <nav className="header-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.filter}
              type="button"
              className={`header-nav-link${filter === item.filter ? " is-active" : ""}`}
              onClick={() => selectFilter(item.filter)}
              aria-current={filter === item.filter ? "page" : undefined}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="header-actions">
          {searchControl}
          <button
            type="button"
            className="package-button"
            onClick={() => {
              setMobileNavOpen(false);
              openPackage();
            }}
          >
            <BagIcon className="icon" />
            <span className="package-button-label">Package</span>
            <span className="package-count" aria-hidden="true">{count}</span>
            <span className="sr-only">
              , {count} {count === 1 ? "service" : "services"} selected
            </span>
          </button>
          <button
            type="button"
            className="icon-button mobile-menu-button"
            onClick={() => setMobileNavOpen((open) => !open)}
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
          >
            {mobileNavOpen ? <CloseIcon className="icon" /> : <MenuIcon className="icon" />}
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <button
              key={item.filter}
              type="button"
              className={filter === item.filter ? "is-active" : ""}
              onClick={() => selectFilter(item.filter)}
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://www.yugya.com"
            target="_blank"
            rel="noreferrer"
            onClick={() => setMobileNavOpen(false)}
          >
            About YUGYA <span aria-hidden="true">↗</span>
          </a>
        </nav>
      )}
    </header>
  );
}
