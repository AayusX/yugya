import BrandLogo from "./brand-logo";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <BrandLogo className="footer-brand" variant="footer" />
        <p>Digital services, selected around your needs.</p>
        <div className="footer-links">
          <a href="mailto:hello@yugya.com">Contact</a>
          <a href="https://www.yugya.com" target="_blank" rel="noreferrer">
            YUGYA.com <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
