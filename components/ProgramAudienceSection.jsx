import "./ProgramAudienceSection.css";

const audienceCards = [
  {
    percent: "57%",
    title: "The Switcher",
    description:
      'You\'re in sales, ops, or finance, Googling "how to get into marketing" between meetings.',
    image: "/courses/images/Students/Abhinav.webp",
    alt: "Career switcher learning digital marketing",
    overlayType: "search",
  },
  {
    percent: "25%",
    title: "The Stuck Marketer",
    description:
      "You have the title but not the salary. You're missing AI skills and full-stack range.",
    image: "/courses/images/Students/Tulika.webp",
    alt: "Marketer upgrading with AI skills",
    overlayType: "pills",
  },
  {
    percent: "15%",
    title: "The Specialist",
    description:
      "You're great at one channel. But every JD now asks for SEO, Ads, AI, Analytics & CRO.",
    image: "/courses/images/Students/Harsh.webp",
    alt: "Specialist expanding into full-stack skills",
    overlayType: "checklist",
  },
  {
    percent: "3%",
    title: "The Graduate",
    description:
      "You just graduated. You need practical skills that make you employable, not more theory.",
    image: "/courses/images/Students/Kavya.webp",
    alt: "Recent graduate preparing for high-growth roles",
    overlayType: "statCards",
  },
];

export default function ProgramAudienceSection() {
  return (
    <section className="audience-section" aria-label="Who is this program for">
      <div className="audience-inner">
        <div className="audience-header">
          <span className="audience-pill">Who is this program for</span>
          <h2>
            Built For People Who Want
            <br />
            To Break Into Modern Marketing &amp; AI
          </h2>
        </div>

        <div className="audience-grid">
          {audienceCards.map((card) => (
            <article key={card.title} className="audience-card">
              <div className="audience-photo-wrap">
                <img src={card.image} alt={card.alt} loading="lazy" />

                <div className="audience-percent-tab">
                  <strong>{card.percent}</strong>
                  <span>of learners</span>
                </div>

                {card.overlayType === "search" && (
                  <div className="audience-overlay-search" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.5-3.5" />
                    </svg>
                    <span>how to get into marketing?</span>
                  </div>
                )}

                {card.overlayType === "pills" && (
                  <div className="audience-overlay-pills" aria-hidden="true">
                    <span className="audience-glass-pill audience-glass-pill-rose">Low Salary</span>
                    <span className="audience-glass-pill audience-glass-pill-gold">Missing AI Skills</span>
                  </div>
                )}

                {card.overlayType === "checklist" && (
                  <ul className="audience-overlay-checklist" aria-hidden="true">
                    <li>SEO</li>
                    <li>Content</li>
                    <li>Ads</li>
                    <li>Email</li>
                    <li>Analytics</li>
                    <li>CRO</li>
                  </ul>
                )}

                {card.overlayType === "statCards" && (
                  <div className="audience-overlay-stats" aria-hidden="true">
                    <div className="audience-mini-glass">
                      <strong>Graduate+</strong>
                      <span>Right Marketing Skills</span>
                    </div>
                    <div className="audience-mini-glass audience-mini-glass-accent">
                      <strong>High Salary</strong>
                      <span>Potential Career</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="audience-card-body">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <a href="#courses-catalog" className="audience-card-link">
                  <span>This is me</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
