import { Suspense } from "react";
import StorefrontHome from "@/components/storefront-home";

export default function StorePage() {
  return (
    <Suspense
      fallback={
        <main className="loading-page" aria-busy="true" aria-label="Loading services">
          <div className="page-container">
            <div className="skeleton skeleton-title" />
          </div>
        </main>
      }
    >
      <StorefrontHome />
    </Suspense>
  );
}
