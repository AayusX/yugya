import EnquiryForm from "@/components/EnquiryForm";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { faqPageNode, type FaqItem } from "@/lib/schema";
import { SITE_EMAIL, SITE_LOCATION } from "@/lib/site";

const ONBOARDING_TITLE = "Client Onboarding & 15% NGO, Hospital & Gov Discount — Yugya";
const ONBOARDING_DESCRIPTION =
  "Start your project with Yugya. Transparent onboarding steps, 100% client ownership perks, direct studio contact, and a 15% discount for NGOs, hospitals, and government-related work.";

export const metadata = pageMetadata({
  title: ONBOARDING_TITLE,
  description: ONBOARDING_DESCRIPTION,
  path: "/onboarding/",
  ogDescription:
    "How we onboard new clients, perks of working with Yugya, and our 15% discount for NGOs, hospitals, and government-related projects.",
});

const ONBOARDING_FAQS: FaqItem[] = [
  {
    question: "Who qualifies for the 15% NGO, hospital, and government discount?",
    answer:
      "Registered NGOs, non-profits, community organizations, hospitals, clinics, public schools, municipalities, and government-affiliated programs in Nepal qualify for a flat 15% discount on itemized project quotes.",
  },
  {
    question: "Do we keep ownership of our domain, code, and hosting?",
    answer:
      "Yes. All domains, source code repositories, and hosting accounts (such as Cloudflare, DigitalOcean, or Linode) are configured in your organization's name so you retain 100% ownership.",
  },
  {
    question: "What do we need to prepare before starting?",
    answer:
      "You only need a brief summary of your goals and timeline. If you already have a domain, hosting, or logo/brand files, we can work with them; otherwise, we guide you through setup from scratch.",
  },
  {
    question: "How long does onboarding and scoping take?",
    answer:
      "We review incoming briefs within 1–2 business days and provide a written scope, architecture plan, and itemized quote shortly after.",
  },
];

const onboardingJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    faqPageNode({
      path: "/onboarding/",
      name: ONBOARDING_TITLE,
      description: ONBOARDING_DESCRIPTION,
      items: ONBOARDING_FAQS,
    }),
  ],
};

export default function OnboardingPage() {
  return (
    <>
      <JsonLd data={onboardingJsonLd} />
      <main id="main">
        {/* Hero & Direct Contact */}
        <section className="page-hero">
          <div className="shell">
            <div className="page-hero-grid">
              <div>
                <span className="hero-kicker">Client onboarding</span>
                <h1>Start smoothly. Keep full ownership from day one.</h1>
                <p className="lead">
                  A clear, predictable onboarding process for businesses, schools, NGOs, and civic
                  institutions—covering websites, web apps, AI agents, and Linux servers with
                  written scopes and zero vendor lock-in.
                </p>
                <p className="page-note">
                  Registered NGOs, hospitals, non-profits, and government-related projects receive
                  an automatic <strong>15% discount</strong> across web development, AI agents,
                  server setup, and maintenance.
                </p>
              </div>

              <div className="page-aside">
                <h2>Direct contact</h2>
                <ul>
                  <li>
                    <span className="num">01</span>
                    <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>
                  </li>
                  <li>
                    <span className="num">02</span>
                    <span>{SITE_LOCATION}</span>
                  </li>
                  <li>
                    <span className="num">03</span>
                    <span>Aim to reply within 1–2 business days</span>
                  </li>
                  <li>
                    <span className="num">04</span>
                    <a href="#ngo-gov-discount">15% NGO, Hospital &amp; Gov discount</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 15% NGO & Government Discount Band */}
        <section
          className="section section-dark"
          id="ngo-gov-discount"
          aria-labelledby="discount-title"
        >
          <div className="shell">
            <div className="cta-grid">
              <div className="cta">
                <span className="hero-kicker">Public &amp; social impact</span>
                <h2 id="discount-title">
                  15% discount for NGOs, hospitals &amp; government-related work.
                </h2>
                <p>
                  We support public-interest and healthcare initiatives across Nepal. Registered
                  NGOs, hospitals and clinics, community organizations, public schools,
                  municipalities, and government-affiliated programs receive a flat{" "}
                  <strong>15% discount</strong> on our itemized project quotes.
                </p>
                <div className="hero-actions">
                  <a className="btn btn-primary" href="#kickoff-form">
                    Claim 15% discount in kickoff{" "}
                    <span className="arrow" aria-hidden="true">
                      &#8599;
                    </span>
                  </a>
                  <a
                    className="btn btn-secondary"
                    href={`mailto:${SITE_EMAIL}?subject=NGO%20%2F%20Government%20Project%20Enquiry%20(15%25%20Discount)`}
                  >
                    Email directly
                  </a>
                </div>
              </div>

              <div className="cta-aside">
                <h3>What is included</h3>
                <ul>
                  <li>15% off websites, portals, AI agents, Linux servers &amp; maintenance</li>
                  <li>
                    <code>.org.np</code>, <code>.edu.np</code> &amp; <code>.gov.np</code> domain
                    documentation support
                  </li>
                  <li>Itemized written quotes &amp; milestone invoices for institutional approval</li>
                  <li>Full administrative handover to your internal team</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Perks of Working With Yugya */}
        <section className="section" id="perks" aria-labelledby="perks-title">
          <div className="shell">
            <div className="section-head">
              <span className="section-index" aria-hidden="true">
                01
              </span>
              <div>
                <h2 id="perks-title">Why organizations choose to work with us.</h2>
                <p>
                  Practical engineering standards designed to keep your systems fast, independent,
                  and easy to maintain long after launch.
                </p>
              </div>
            </div>

            <div className="principle-list-large">
              <article className="principle-row">
                <span className="num" aria-hidden="true">
                  01
                </span>
                <h3>100% client ownership</h3>
                <p>
                  Your domain, source code, and hosting accounts are registered in your
                  organization&rsquo;s name. You never lose access or get locked into proprietary
                  platforms.
                </p>
              </article>

              <article className="principle-row">
                <span className="num" aria-hidden="true">
                  02
                </span>
                <h3>Written scope &amp; itemized pricing</h3>
                <p>
                  Before work begins, you receive a clear written breakdown of deliverables,
                  timeline, and milestone costs—no hidden retainers or surprise add-ons.
                </p>
              </article>

              <article className="principle-row">
                <span className="num" aria-hidden="true">
                  03
                </span>
                <h3>Direct access to the builders</h3>
                <p>
                  You communicate directly with the engineers designing and deploying your system,
                  keeping decisions fast and technical details accurate.
                </p>
              </article>

              <article className="principle-row">
                <span className="num" aria-hidden="true">
                  04
                </span>
                <h3>Security &amp; performance by default</h3>
                <p>
                  Clean, lightweight codebases, SSL/TLS, hardened Linux VPS setups, and
                  mobile-first layouts built for real-world connections.
                </p>
              </article>

              <article className="principle-row">
                <span className="num" aria-hidden="true">
                  05
                </span>
                <h3>Handover training &amp; 30-day warranty</h3>
                <p>
                  Every launch includes credential handover, documentation for your staff, and 30
                  calendar days of post-launch bug-fix support.
                </p>
              </article>

              <article className="principle-row">
                <span className="num" aria-hidden="true">
                  06
                </span>
                <h3>15% off for NGOs, hospitals &amp; civic bodies</h3>
                <p>
                  Verified non-profits, hospitals and healthcare clinics, community organizations, and
                  government-related projects automatically qualify for our 15% social-impact
                  discount.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* 4-Step Onboarding Roadmap */}
        <section className="section section-soft" id="roadmap" aria-labelledby="roadmap-title">
          <div className="shell">
            <div className="section-head">
              <span className="section-index" aria-hidden="true">
                02
              </span>
              <div>
                <h2 id="roadmap-title">Four steps from first message to launch.</h2>
                <p>
                  Simple milestones so your team always knows what is happening next and what is
                  needed.
                </p>
              </div>
            </div>

            <div className="process-grid">
              <article className="process-step">
                <span className="num mono">Step 01</span>
                <h3>Brief &amp; discovery</h3>
                <p>
                  Send your goals, organization type, and any existing domain or website details. We
                  review everything within 1–2 business days.
                </p>
              </article>

              <article className="process-step">
                <span className="num mono">Step 02</span>
                <h3>Scope &amp; itemized quote</h3>
                <p>
                  We send a written scope, architecture plan, timeline, and milestone quote—with the
                  15% NGO/Gov discount applied where eligible.
                </p>
              </article>

              <article className="process-step">
                <span className="num mono">Step 03</span>
                <h3>Build &amp; staging review</h3>
                <p>
                  We build your site, portal, or server setup and share a private staging link so
                  your team can review and request refinements.
                </p>
              </article>

              <article className="process-step">
                <span className="num mono">Step 04</span>
                <h3>Launch &amp; full handover</h3>
                <p>
                  We handle DNS/SSL cutover, hand over all credentials and documentation, and stay
                  on for 30 days of post-launch support.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Kickoff Checklist & Form */}
        <section className="section" id="kickoff-form">
          <div className="shell">
            <div className="contact-grid">
              <div className="contact-guide">
                <span className="hero-kicker">Kickoff checklist</span>
                <h2>What helps us start faster.</h2>
                <p>
                  You do not need everything ready on day one—share what you have, and we will guide
                  you through the rest.
                </p>
                <a className="direct-email" href={`mailto:${SITE_EMAIL}`}>
                  {SITE_EMAIL}{" "}
                  <span aria-hidden="true">
                    &#8599;
                  </span>
                </a>
                <p className="contact-note">
                  <strong>Studio hours:</strong> {SITE_LOCATION} &middot; Replies within 1–2
                  business days.
                </p>

                <ol className="checklist">
                  <li>
                    <span className="num" aria-hidden="true">
                      01
                    </span>
                    <span>
                      <strong>Organization &amp; sector:</strong> Let us know if you are an NGO,
                      hospital/clinic, school, municipal office, or business so we apply the 15%
                      discount if eligible.
                    </span>
                  </li>
                  <li>
                    <span className="num" aria-hidden="true">
                      02
                    </span>
                    <span>
                      <strong>Domain &amp; hosting status:</strong> Share whether you already own a
                      domain/VPS or need help registering a new one.
                    </span>
                  </li>
                  <li>
                    <span className="num" aria-hidden="true">
                      03
                    </span>
                    <span>
                      <strong>Brand &amp; content:</strong> Logo files, contact details, and any
                      reference sites or documents you want included.
                    </span>
                  </li>
                  <li>
                    <span className="num" aria-hidden="true">
                      04
                    </span>
                    <span>
                      <strong>Target launch date:</strong> Any upcoming deadline, event, or
                      academic/fiscal cycle we should plan around.
                    </span>
                  </li>
                </ol>
              </div>

              <div className="form-panel">
                <h2>Client onboarding kickoff form</h2>
                <p>
                  Prepare your onboarding brief below. This opens your email application addressed
                  to <code>{SITE_EMAIL}</code> or copies the formatted brief to your clipboard.
                </p>

                <div className="form-note">
                  <strong>NGO, Hospital &amp; Government Discount:</strong> Mention in your
                  description if you are a registered NGO, hospital/clinic, or government-related
                  body to receive the <strong>15% discount</strong> on your itemized quote.
                </div>

                <EnquiryForm />
              </div>
            </div>
          </div>
        </section>

        {/* Onboarding FAQs */}
        <section className="section section-soft" aria-labelledby="onboarding-faq-title">
          <div className="shell">
            <div className="page-hero-grid" style={{ alignItems: "start" }}>
              <div>
                <span className="hero-kicker">Frequently asked questions</span>
                <h2 id="onboarding-faq-title">Common onboarding questions.</h2>
                <p>Quick answers on eligibility, ownership, and getting started.</p>
              </div>

              <div className="faq">
                {ONBOARDING_FAQS.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <div className="faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
