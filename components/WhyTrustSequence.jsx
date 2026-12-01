"use client";

import { useEffect, useState } from "react";
import "./WhyTrustSequence.css";

const carouselPhotos = [
  { src: "/assets/img/gallery/dizitaladda-classroom.webp", alt: "DizitalAdda classroom and learning space" },
  { src: "/assets/img/gallery/dizitaladda-classroom-2.webp", alt: "Students learning together in a DizitalAdda classroom" },
  { src: "/assets/img/gallery/dizitaladda-office-11.webp", alt: "DizitalAdda team working on live projects" },
  { src: "/assets/img/gallery/dizitaladda-student.webp", alt: "DizitalAdda student learning career skills" },
  { src: "/assets/img/gallery/dizitaladda-morning-batch.webp", alt: "DizitalAdda students in a morning training batch" },
  { src: "/images/campus/working-area.jpeg", alt: "DizitalAdda student workspace" },
];

const trustPoints = [
  {
    title: "AI-Integrated Curriculum Across All Courses",
    description:
      "Every program includes hands-on training in 60+ AI tools, including ChatGPT, Google Gemini, Perplexity, and DALL·E, helping students build industry-ready AI skills.",
    tone: "mint",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    title: "Maximum 15 Students Per Batch",
    description:
      "Small batch sizes ensure personalised mentoring, one-on-one guidance, and dedicated career support for every student.",
    tone: "sky",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 4 3 5-6" />
      </svg>
    ),
  },
  {
    title: "10 Live Brand Campaign Projects Per Student",
    description:
      "Work on real campaigns across SEO, Google Ads, GenAI and Cyber Security to build a job-ready portfolio.",
    tone: "rose",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
      </svg>
    ),
  },
  {
    title: "Learn From Industry Trainers",
    description:
      "Get practical guidance from experienced trainers who bring current tools and workplace workflows into class.",
    tone: "purple",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    title: "Career Guidance & Placement Support",
    description:
      "Build confidence for your next step with interview preparation and dedicated support from our 350+ hiring network.",
    tone: "amber",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
];

export default function WhyTrustSequence() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % carouselPhotos.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const secondSlide = (activeSlide + 1) % carouselPhotos.length;

  return (
    <section className="why-trust-v2" id="why-dizitaladda">
      {/* Left Geometric Purple Blocks */}
      <div className="why-trust-v2-bg" aria-hidden="true">
        <div className="why-trust-block-deep" />
        <div className="why-trust-block-mid" />
        <div className="why-trust-block-bright" />
        <div className="why-trust-block-accent" />
      </div>

      <div className="why-trust-v2-container">
        {/* Left: 2 Staggered Carousel Photo Frames */}
        <div className="why-trust-v2-left">
          <div className="why-trust-photo-card why-trust-photo-top">
            {carouselPhotos.map((photo, idx) => (
              <img
                key={`top-${photo.src}`}
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`why-trust-photo-img${activeSlide === idx ? " is-active" : ""}`}
              />
            ))}
          </div>

          <div className="why-trust-photo-card why-trust-photo-bottom">
            {carouselPhotos.map((photo, idx) => (
              <img
                key={`bottom-${photo.src}`}
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`why-trust-photo-img${secondSlide === idx ? " is-active" : ""}`}
              />
            ))}
          </div>

          <div className="why-trust-carousel-dots" aria-label="Campus photo slides">
            {carouselPhotos.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                aria-label={`Show slide ${idx + 1}`}
                aria-current={activeSlide === idx ? "true" : undefined}
                className={`why-trust-carousel-dot${activeSlide === idx ? " is-active" : ""}`}
                onClick={() => setActiveSlide(idx)}
              />
            ))}
          </div>
        </div>

        {/* Right: Heading + Curly Arrow + Stacked Cards */}
        <div className="why-trust-v2-right">
          <div className="why-trust-v2-head">
            <h2>
              Why{" "}
              <span className="why-trust-v2-highlight">
                DizitalAdda Is India&apos;s Most Trusted
              </span>{" "}
              Career Program
            </h2>
            <svg
              viewBox="0 0 60 80"
              fill="none"
              className="why-trust-curly-arrow"
              aria-hidden="true"
            >
              <path
                d="M12 6 C34 4, 42 22, 22 28 C12 31, 12 20, 26 22 C44 25, 42 48, 22 54 C14 56, 16 45, 28 48 C42 52, 36 68, 16 74"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M23 75 L15 74 L19 66"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="why-trust-v2-cards">
            {trustPoints.map((item, idx) => (
              <article
                key={item.title}
                className={`why-trust-v2-card${activeCard === idx ? " is-active" : ""}`}
                onClick={() => {
                  setActiveCard(idx);
                  setActiveSlide(idx % carouselPhotos.length);
                }}
              >
                <div className={`why-trust-v2-icon tone-${item.tone}`} aria-hidden="true">
                  {item.icon}
                </div>
                <div className="why-trust-v2-card-copy">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
