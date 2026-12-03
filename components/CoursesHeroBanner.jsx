import "./CoursesHeroBanner.css";

const statCards = [
  {
    stat: "2500+",
    label: "Learners Placed",
    image: "/assets/img/gallery/dizitaladda-classroom.webp",
    alt: "DizitalAdda students learning in classroom",
  },
  {
    stat: "89%",
    label: "Placement Rate",
    image: "/assets/img/gallery/dizitaladda-student.webp",
    alt: "DizitalAdda learner working on live project",
  },
  {
    stat: "14.8 LPA",
    label: "Highest CTC",
    image: "/assets/img/gallery/dizitaladda-office-11.webp",
    alt: "DizitalAdda mentorship and career growth",
  },
  {
    stat: "8",
    label: "Guaranteed Interviews",
    image: "/assets/img/gallery/dizitaladda-morning-batch.webp",
    alt: "DizitalAdda placement batch students",
  },
];

export default function CoursesHeroBanner() {
  return (
    <section className="courses-hero-banner" aria-label="Programs Overview">
      <div className="courses-hero-inner">
        {/* Left Column */}
        <div className="courses-hero-left">
          <div className="courses-hero-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3 19 6v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            <span>Skill India &amp; Google Partner Certified</span>
          </div>

          <h1 className="courses-hero-title">
            <span className="courses-hero-accent">AI-First Full Stack</span>
            <span>Career &amp; Certification Programs</span>
          </h1>

          <p className="courses-hero-subtitle">
            Become a future-ready Digital Marketing, AI, Data Science &amp; Cyber Security expert with live projects and in-demand skills.
          </p>

          <div className="courses-hero-actions">
            <a
              href="/assets/pdfs/Digital-Marketing-Course-for-Professionals.pdf"
              target="_blank"
              rel="noreferrer"
              className="courses-hero-btn courses-hero-btn-outline"
            >
              Download Brochure
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </a>
            <a href="/contact-us" className="courses-hero-btn courses-hero-btn-solid">
              Apply Now
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <div className="courses-hero-partners">
            <p>Train with industry partners &amp; mentors</p>
            <div className="courses-hero-partner-logos">
              <img src="/assets/img/trusted-by/google-partner.svg" alt="Google Partner" />
              <img src="/assets/img/trusted-by/meta-partner.svg" alt="Meta Business Partner" />
              <img src="/assets/img/trusted-by/Skill-India.webp" alt="Skill India" />
            </div>
          </div>
        </div>

        {/* Right Column: 2x2 Photo Stat Grid */}
        <div className="courses-hero-grid">
          {statCards.map((card) => (
            <div key={card.label} className="courses-hero-stat-card">
              <div className="courses-hero-stat-img-wrap">
                <img src={card.image} alt={card.alt} loading="eager" />
              </div>
              <div className="courses-hero-stat-copy">
                <strong>{card.stat}</strong>
                <span>{card.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
