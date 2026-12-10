import Link from "next/link";
import { ArrowIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <span className="section-eyebrow">404 — NOT FOUND</span>
        <h1>That service isn&apos;t listed.</h1>
        <p>The page you are looking for may have moved. Explore the full service catalogue instead.</p>
        <Link className="button button-primary" href="/">
          Browse all services <ArrowIcon className="icon" />
        </Link>
      </div>
    </main>
  );
}
