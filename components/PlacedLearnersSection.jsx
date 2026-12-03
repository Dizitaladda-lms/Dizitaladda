"use client";

import { useEffect, useRef, useState } from "react";
import "./PlacedLearnersSection.css";

const placedStudents = [
  {
    name: "Abhinav Sharma",
    image: "/courses/images/Students/Abhinav.webp",
    beforeRole: "B.Com Graduate",
    afterRole: "Performance Marketer",
    company: "Dentsu India",
    highlight: "Placed within 1 month of entering the placement pool",
    linkedin: "https://www.linkedin.com/in/abhinav-sharma-digital-marketing/",
    category: "Real Outcomes",
  },
  {
    name: "Shiv Kalra",
    image: "/courses/images/Students/Shiv.webp",
    beforeRole: "College Student",
    afterRole: "SEO & Google Ads Specialist",
    company: "Schbang",
    highlight: "Had 2 offers, chose Schbang for agency exposure",
    linkedin: "https://www.linkedin.com/in/shiv-kalra-seo/",
    category: "Fast Hires",
  },
  {
    name: "Tulika Biswas",
    image: "/courses/images/Students/Tulika.webp",
    beforeRole: "Operations Executive",
    afterRole: "Digital Marketing Manager",
    company: "Publicis Media",
    highlight: "Chose a full-time offer with 65% salary hike",
    linkedin: "https://www.linkedin.com/in/tulika-biswas-marketing/",
    category: "Multiple Offers",
  },
  {
    name: "Harvinder Singh",
    image: "/courses/images/Students/Harvinder.webp",
    beforeRole: "Fresher",
    afterRole: "Paid Media Strategist",
    company: "GroupM",
    highlight: "Placed within 1 month of completing live projects",
    linkedin: "https://www.linkedin.com/in/harvinder-singh-ppc/",
    category: "Real Outcomes",
  },
  {
    name: "Harsh Kanojia",
    image: "/courses/images/Students/Harsh.webp",
    beforeRole: "Graphic Designer",
    afterRole: "AI & Growth Marketer",
    company: "Webchutney",
    highlight: "Transitioned from design to full-stack growth marketing",
    linkedin: "https://www.linkedin.com/in/harsh-kanojia-growth/",
    category: "Fast Hires",
  },
  {
    name: "Neha Singh",
    image: "/courses/images/Students/Neha.webp",
    beforeRole: "Content Writer",
    afterRole: "Social Media Lead",
    company: "Ogilvy",
    highlight: "Landed global brand campaign role within 3 weeks",
    linkedin: "https://www.linkedin.com/in/neha-singh-social/",
    category: "Global Leap",
  },
  {
    name: "Kavya Negi",
    image: "/courses/images/Students/Kavya.webp",
    beforeRole: "BBA Graduate",
    afterRole: "Marketing Associate",
    company: "iProspect",
    highlight: "Cracked 3 agency interviews right after graduation",
    linkedin: "https://www.linkedin.com/in/kavya-negi-digital/",
    category: "Multiple Offers",
  },
  {
    name: "Harshita Yadav",
    image: "/courses/images/Students/Harshita.webp",
    beforeRole: "Fresher",
    afterRole: "Technical SEO Analyst",
    company: "Razorpay",
    highlight: "Placed in fintech growth team from first interview",
    linkedin: "https://www.linkedin.com/in/harshita-yadav-seo/",
    category: "Global Leap",
  },
];

const tabs = ["Real Outcomes", "Fast Hires", "Multiple Offers", "Global Leap"];

export default function PlacedLearnersSection() {
  const [activeTab, setActiveTab] = useState("Real Outcomes");
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);

  const filteredStudents =
    activeTab === "Real Outcomes"
      ? placedStudents
      : placedStudents.filter((s) => s.category === activeTab);

  const visibleStudents =
    filteredStudents.length >= 4
      ? filteredStudents
      : [
          ...filteredStudents,
          ...placedStudents.filter((s) => !filteredStudents.includes(s)).slice(0, 4 - filteredStudents.length),
        ];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) {
        track.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
      const firstCard = track.querySelector(".placed-student-card");
      const step = firstCard ? firstCard.offsetWidth + 18 : 300;
      track.scrollBy({ left: step, behavior: "smooth" });
    }, 3000);
    return () => clearInterval(timer);
  }, [isPaused, activeTab]);

  return (
    <section className="placed-learners-section" aria-label="Placed Digital Marketing Learners">
      <div className="placed-learners-header">
        <span className="placed-learners-pill">Track Record</span>
        <h2>
          <span className="placed-learners-count">2,500+</span> Learners Got Hired
        </h2>

        <div className="placed-learners-tabs" role="tablist" aria-label="Placement highlights">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={`placed-learners-tab${activeTab === tab ? " is-active" : ""}`}
              onClick={() => {
                setActiveTab(tab);
                if (trackRef.current) trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div
        className="placed-learners-board"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        <div ref={trackRef} className="placed-learners-grid">
          {visibleStudents.map((student) => (
            <article key={student.name} className="placed-student-card">
              <div className="placed-student-photo-wrap">
                <img src={student.image} alt={`${student.name} — ${student.afterRole}`} loading="lazy" />
              </div>

              <div className="placed-student-body">
                <div className="placed-student-top">
                  <h3>{student.name}</h3>
                  <a
                    href={student.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="placed-student-linkedin"
                    aria-label={`${student.name} LinkedIn Profile`}
                    title="View LinkedIn Profile"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                    </svg>
                    <span>LinkedIn</span>
                  </a>
                </div>

                <div className="placed-student-transition">
                  <span className="placed-role-before">{student.beforeRole}</span>
                  <span className="placed-role-arrow" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M5.59 7.41 10.18 12l-4.59 4.59L7 18l6-6-6-6-1.41 1.41Zm6 0L16.18 12l-4.59 4.59L13 18l6-6-6-6-1.41 1.41Z" />
                    </svg>
                  </span>
                  <div className="placed-role-after">
                    <strong>{student.afterRole}</strong>
                    <small>{student.company}</small>
                  </div>
                </div>

                <div className="placed-student-highlight">
                  {student.highlight}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
