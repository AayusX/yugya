const commitments = [
  {
    title: "Agree the scope first",
    text: "What we build, what you provide and the cost are agreed in writing before work starts.",
  },
  {
    title: "You own what we build",
    text: "Domain settings, files and server access are handed over to you with written notes.",
  },
  {
    title: "Direct contact",
    text: "You speak with the people doing the work, from the first message to handover.",
  },
  {
    title: "Checked after launch",
    text: "We check the site on phones, tablets and computers, then fix bugs for 30 days after launch.",
  },
];

export default function TrustSection() {
  return (
    <section className="approach-section" aria-labelledby="approach-heading">
      <div className="approach-intro">
        <div>
          <span className="section-eyebrow">HOW YUGYA WORKS</span>
          <h2 id="approach-heading">Clear scope. Work you can see. Everything in your hands.</h2>
        </div>
        <p>These are the working terms behind every listing in this catalogue.</p>
      </div>

      <ol className="approach-list">
        {commitments.map((item, index) => (
          <li key={item.title}>
            <span className="approach-index" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
