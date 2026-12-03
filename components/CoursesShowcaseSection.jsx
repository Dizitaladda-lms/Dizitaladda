"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import "./CoursesShowcaseSection.css";

const showcaseCourses = [
  // Digital Marketing (4)
  {
    id: 1,
    category: "digital-marketing",
    categoryLabel: "DIGITAL MARKETING",
    level: "Expert",
    duration: "12 Months",
    mode: "Live + Recorded",
    image: "/coursecard/course7.png",
    title: "Expert in Digital Marketing",
    description:
      "Master full-funnel performance marketing, technical SEO, and AI-powered ad automation on live brand budgets.",
    bullets: [
      "Run real Google Ads, Meta Ads & YouTube campaigns",
      "Build AI content workflows & automated CRM funnels",
      "100% placement support with 350+ hiring partners",
    ],
    tools: ["SEO", "Google Ads", "Meta Ads", "GA4", "ChatGPT"],
    outcome: "Lead end-to-end growth campaigns as a Performance Marketer or Growth Lead",
    detailsLink: "/courses/expert-digital-marketing-course",
  },
  {
    id: 2,
    category: "digital-marketing",
    categoryLabel: "DIGITAL MARKETING",
    level: "Advanced",
    duration: "6 Months",
    mode: "Live + Recorded",
    image: "/coursecard/course8.png",
    title: "Advanced Digital Marketing",
    description:
      "Level up your paid acquisition, conversion tracking, and analytics mastery with agency-grade live projects.",
    bullets: [
      "Hands-on Google Tag Manager & GA4 attribution setup",
      "High-ROAS campaign scaling & A/B creative testing",
      "Recognized certifications & corporate placement prep",
    ],
    tools: ["Google Ads", "Meta Ads", "GA4", "GTM"],
    outcome: "Crack high-paying agency and brand performance marketing roles",
    detailsLink: "/courses/advanced-digital-marketing-course",
  },
  {
    id: 3,
    category: "digital-marketing",
    categoryLabel: "DIGITAL MARKETING",
    level: "Professionals",
    duration: "4 Months",
    mode: "Live + Recorded",
    image: "/coursecard/course6.png",
    title: "Digital Marketing for Professionals",
    description:
      "Designed for working professionals & founders to scale revenue across search, social, and LinkedIn.",
    bullets: [
      "Flexible weekend/evening live mentor sessions",
      "B2B LinkedIn lead generation & ROI dashboards",
      "Executive case studies from top Indian startups",
    ],
    tools: ["Google Ads", "Meta Ads", "LinkedIn Ads", "GA4"],
    outcome: "Accelerate into Marketing Manager roles or scale your own business",
    detailsLink: "/courses/digital-marketing-for-professional",
  },
  {
    id: 4,
    category: "digital-marketing",
    categoryLabel: "DIGITAL MARKETING",
    level: "Beginners",
    duration: "3 Months",
    mode: "Live + Recorded",
    image: "/coursecard/course5.jpeg",
    title: "Digital Marketing for Beginners",
    description:
      "Start from zero and build a rock-solid foundation in SEO, social media, content, and AI marketing tools.",
    bullets: [
      "Step-by-step practical training for students & freshers",
      "Portfolio website & live campaign setup from week 2",
      "Internship & entry-level job interview readiness",
    ],
    tools: ["Canva", "WordPress", "SEO", "Meta Ads"],
    outcome: "Launch your digital marketing career with confidence and a live portfolio",
    detailsLink: "/courses/digital-marketing-for-beginners",
  },

  // AI & Data Science (9)
  {
    id: 5,
    category: "ai-data-science",
    categoryLabel: "AI & DATA SCIENCE",
    level: "Diploma",
    duration: "12 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/diploma_in_generative_Ai_and_prompt_engineering.webp",
    title: "Diploma in GenAI & Prompt Engineering",
    description:
      "Build production LLM apps, RAG pipelines, and autonomous AI agents with modern generative AI stacks.",
    bullets: [
      "Master prompt architecture, fine-tuning & LangChain",
      "Deploy real AI chatbots, copilots & workflow automations",
      "1-on-1 mentorship & dedicated AI placement cell",
    ],
    tools: ["Python", "OpenAI", "LangChain", "RAG"],
    outcome: "Build and ship enterprise GenAI applications and AI automation systems",
    detailsLink: "/courses/diploma-in-genai-and-prompt-engineering",
  },
  {
    id: 6,
    category: "ai-data-science",
    categoryLabel: "AI & DATA SCIENCE",
    level: "Diploma",
    duration: "12 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/diploma_in_data_analytics.webp",
    title: "Diploma in Data Analytics",
    description:
      "Turn raw business data into executive decisions using SQL, Python, Power BI, and AI-assisted analytics.",
    bullets: [
      "Real-world e-commerce, finance & marketing datasets",
      "Interactive Power BI & Tableau business dashboards",
      "Mock technical interviews & resume optimization",
    ],
    tools: ["SQL", "Power BI", "Python", "Excel"],
    outcome: "Get hired as a Data Analyst or Business Intelligence Specialist",
    detailsLink: "/courses/diploma-in-data-analytics-and-ai",
  },
  {
    id: 7,
    category: "ai-data-science",
    categoryLabel: "AI & DATA SCIENCE",
    level: "Diploma",
    duration: "12 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/Diploma_machine_learing.webp",
    title: "Diploma in Machine Learning & AI",
    description:
      "Engineer predictive models, deep neural networks, and computer vision pipelines from scratch to cloud.",
    bullets: [
      "Supervised, unsupervised & deep learning architectures",
      "Model deployment with FastAPI, Docker & cloud tools",
      "Capstone AI projects reviewed by industry engineers",
    ],
    tools: ["Python", "Scikit-Learn", "TensorFlow", "PyTorch"],
    outcome: "Step into Machine Learning Engineer & Applied AI roles",
    detailsLink: "/courses/diploma-in-machine-learning-and-ai",
  },
  {
    id: 8,
    category: "ai-data-science",
    categoryLabel: "AI & DATA SCIENCE",
    level: "Diploma",
    duration: "12 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/diploma_in_data_science_Ai.webp",
    title: "Diploma in Data Science & AI",
    description:
      "Complete end-to-end data science mastery covering statistics, Python, ML modeling, and Generative AI.",
    bullets: [
      "Statistical modeling, EDA & feature engineering",
      "End-to-end MLOps & AI product case studies",
      "Guaranteed interview prep with hiring partners",
    ],
    tools: ["Python", "SQL", "Pandas", "Machine Learning"],
    outcome: "Transition into full-stack Data Scientist roles across top companies",
    detailsLink: "/courses/diploma-in-data-science-and-ai",
  },
  {
    id: 9,
    category: "ai-data-science",
    categoryLabel: "AI & DATA SCIENCE",
    level: "Advanced",
    duration: "6 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/Advance_Certification_in_Gen_ai_and_prompt_engineering.webp",
    title: "Advanced Certification in GenAI",
    description:
      "Fast-track 6-month program to master prompt engineering, multimodal AI, and no-code AI workflows.",
    bullets: [
      "Automate content, research & operations with AI agents",
      "Build custom GPTs & API-driven AI micro-products",
      "Hands-on weekly labs with AI practitioners",
    ],
    tools: ["ChatGPT", "Claude", "Zapier", "LangChain"],
    outcome: "Multiply productivity 10x and lead AI adoption in any team",
    detailsLink: "/courses/advanced-certification-in-genai-and-prompt-engineering",
  },
  {
    id: 10,
    category: "ai-data-science",
    categoryLabel: "AI & DATA SCIENCE",
    level: "Advanced",
    duration: "6 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/Advance_certification_in_Data_Analystics_andAi.webp",
    title: "Advanced Certification in Data Analytics",
    description:
      "Master SQL querying, Power BI storytelling, and AI-powered forecasting in 6 focused months.",
    bullets: [
      "Solve 15+ real corporate analytics case studies",
      "Automated reporting & KPI dashboard design",
      "Dedicated placement & portfolio review",
    ],
    tools: ["SQL", "Power BI", "Excel", "Python"],
    outcome: "Land Data & Business Analyst roles with job-ready dashboard skills",
    detailsLink: "/courses/advanced-certification-in-data-analytics-and-ai",
  },
  {
    id: 11,
    category: "ai-data-science",
    categoryLabel: "AI & DATA SCIENCE",
    level: "Advanced",
    duration: "6 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/Advance_certification_in_machine_learning_and_Ai.webp",
    title: "Advanced Certification in Machine Learning",
    description:
      "Focused 6-month deep dive into regression, classification, NLP, and production ML deployment.",
    bullets: [
      "Build & evaluate 8+ real-world ML models",
      "Feature pipelines, tuning & deployment workflows",
      "Mentor-led code reviews & interview prep",
    ],
    tools: ["Python", "Scikit-Learn", "NLP", "XGBoost"],
    outcome: "Build production ML systems and qualify for Junior ML Engineer roles",
    detailsLink: "/courses/advanced-certification-in-machine-learning-and-ai",
  },
  {
    id: 12,
    category: "ai-data-science",
    categoryLabel: "AI & DATA SCIENCE",
    level: "Advanced",
    duration: "6 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/Advance_cerfication_in_data_science_and_ai.webp",
    title: "Advanced Certification in Data Science",
    description:
      "Practical 6-month Data Science program blending Python analytics, predictive modeling, and AI tools.",
    bullets: [
      "Data wrangling, visualization & statistical testing",
      "Predictive analytics capstone projects",
      "Career coaching & placement drives",
    ],
    tools: ["Python", "NumPy", "Pandas", "SQL"],
    outcome: "Move into Data Science & Analytics roles within 6 months",
    detailsLink: "/courses/advanced-certification-in-data-science-and-ai",
  },
  {
    id: 13,
    category: "ai-data-science",
    categoryLabel: "AI & DATA SCIENCE",
    level: "Certification",
    duration: "3 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/Certification_in_data_analytics_and_ai.webp",
    title: "Certification in Data Analytics",
    description:
      "Rapid 3-month launchpad into Excel, SQL, and Power BI for students and working professionals.",
    bullets: [
      "Beginner-friendly live practical workshops",
      "Build 3 clean portfolio dashboards",
      "Certificate & interview readiness support",
    ],
    tools: ["Excel", "SQL", "Power BI"],
    outcome: "Start working with business data and dashboards in just 90 days",
    detailsLink: "/courses/certification-in-data-analytics-and-ai",
  },

  // Cyber Security (5)
  {
    id: 14,
    category: "cyber-security",
    categoryLabel: "CYBER SECURITY",
    level: "Foundation",
    duration: "4 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/Foundation in Cyber Security and Ethical Hacking.webp",
    title: "Foundation in Cyber Security",
    description:
      "Learn networking fundamentals, Linux security, and ethical hacking basics through hands-on virtual labs.",
    bullets: [
      "TCP/IP, Linux CLI & network traffic analysis",
      "Vulnerability scanning & basic penetration testing",
      "Guided lab exercises with security mentors",
    ],
    tools: ["Kali Linux", "Wireshark", "Nmap", "Burp Suite"],
    outcome: "Build a strong cybersecurity foundation for SOC & ethical hacking tracks",
    detailsLink: "/courses/foundation-in-cyber-security-and-ethical-hacking",
  },
  {
    id: 15,
    category: "cyber-security",
    categoryLabel: "CYBER SECURITY",
    level: "Advanced",
    duration: "6 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/Advanced Certification in Cyber Security and Ethical Hacking.webp",
    title: "Advanced Cyber Security & Ethical Hacking",
    description:
      "Master web app pentesting, OWASP Top 10 exploitation, and enterprise network defense techniques.",
    bullets: [
      "Live attack-defense simulations in sandboxed labs",
      "OWASP Top 10, privilege escalation & reporting",
      "Placement assistance for Security Analyst roles",
    ],
    tools: ["Metasploit", "Burp Suite", "OWASP", "Nmap"],
    outcome: "Qualify for Junior Penetration Tester & SOC Analyst positions",
    detailsLink: "/courses/advanced-certification-in-cyber-security-and-ethical-hacking",
  },
  {
    id: 16,
    category: "cyber-security",
    categoryLabel: "CYBER SECURITY",
    level: "Expert",
    duration: "12 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/Expert Training in Cyber Security and Ethical Hacking.webp",
    title: "Expert Cyber Security Training",
    description:
      "Comprehensive 12-month red-team & blue-team mastery covering cloud security, pentesting, and SIEM.",
    bullets: [
      "End-to-end offensive & defensive security operations",
      "Cloud security, SIEM monitoring & incident response",
      "Mock interviews & corporate security placement",
    ],
    tools: ["Kali Linux", "Splunk", "Burp Suite", "AWS Security"],
    outcome: "Become a job-ready Cyber Security Engineer or Red Team Specialist",
    detailsLink: "/courses/expert-training-in-cyber-security-and-ethical-hacking",
  },
  {
    id: 17,
    category: "cyber-security",
    categoryLabel: "CYBER SECURITY",
    level: "Certification",
    duration: "4 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/Certiication in Digital Forensic and Cyber Investigation.webp",
    title: "Digital Forensics & Cyber Investigation",
    description:
      "Investigate cyber incidents, recover digital evidence, and perform malware & disk forensics.",
    bullets: [
      "Evidence acquisition, chain of custody & disk analysis",
      "Memory forensics & cybercrime investigation workflows",
      "Real-world incident response case simulations",
    ],
    tools: ["Autopsy", "Volatility", "FTK Imager", "Wireshark"],
    outcome: "Work as a Digital Forensics Analyst or Incident Responder",
    detailsLink: "/courses/certification-in-digital-forensic-and-cyber-investigation",
  },
  {
    id: 18,
    category: "cyber-security",
    categoryLabel: "CYBER SECURITY",
    level: "Expert",
    duration: "4 Months",
    mode: "Live + Recorded",
    image: "/imagesCards/Expert Training in Bug Bounty.webp",
    title: "Bug Bounty Training",
    description:
      "Hunt real-world web & API vulnerabilities ethically and earn bounties on global bug bounty platforms.",
    bullets: [
      "Reconnaissance, XSS, SQLi, SSRF & IDOR exploitation",
      "Writing high-impact vulnerability POC reports",
      "Live target methodology for HackerOne & Bugcrowd",
    ],
    tools: ["Burp Suite", "Nuclei", "FFUF", "Postman"],
    outcome: "Find valid security bugs and start earning on global bounty programs",
    detailsLink: "/courses/expert-training-in-bug-bounty",
  },
];

const categories = [
  { key: "all", label: "All Programs", count: 18 },
  { key: "digital-marketing", label: "Digital Marketing", count: 4 },
  { key: "ai-data-science", label: "AI & Data Science", count: 9 },
  { key: "cyber-security", label: "Cyber Security", count: 5 },
];

export default function CoursesShowcaseSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat && categories.some((c) => c.key === cat)) {
      setActiveCategory(cat);
    }
  }, []);

  const filteredCourses = useMemo(() => {
    if (activeCategory === "all") return showcaseCourses;
    return showcaseCourses.filter((course) => course.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="courses-showcase-section" id="courses-catalog" aria-label="Courses Showcase">
      <div className="courses-showcase-inner">
        {/* Sticky Left Column */}
        <aside className="courses-showcase-sticky">
          <span className="courses-showcase-eyebrow">WHY AI-FIRST &amp; FULL STACK?</span>
          <h2 className="courses-showcase-heading">
            Learn the <span className="courses-showcase-highlight">AI-first courses</span> top companies already expect
          </h2>
          <p className="courses-showcase-desc">
            This is not theory. Every DizitalAdda program is connected to real marketing campaigns, AI workflows, data pipelines, and placement preparation.
          </p>

          <div className="courses-showcase-filters" role="tablist" aria-label="Filter courses by domain">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.key}
                className={`courses-showcase-filter-btn${activeCategory === cat.key ? " is-active" : ""}`}
                onClick={() => setActiveCategory(cat.key)}
              >
                <span>{cat.label}</span>
                <span className="courses-showcase-filter-count">{cat.count}</span>
              </button>
            ))}
          </div>

          <div className="courses-showcase-cta-wrap">
            <a href="/contact-us" className="courses-showcase-cta">
              Book Free Demo Class
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </aside>

        {/* Right Stacked Course Cards */}
        <div className="courses-showcase-list">
          {filteredCourses.map((course, idx) => (
            <article
              key={course.id}
              className="courses-workflow-card"
              style={{ "--card-index": idx }}
            >
              <div className="courses-workflow-card-top">
                <span className="courses-workflow-badge">
                  {course.categoryLabel} &bull; {course.duration}
                </span>
                <span className="courses-workflow-level">{course.level}</span>
              </div>

              <div className="courses-workflow-card-grid">
                <div className="courses-workflow-content">
                  <h3>{course.title}</h3>
                  <p className="courses-workflow-desc">{course.description}</p>

                  <ul className="courses-workflow-bullets">
                    {course.bullets.map((item) => (
                      <li key={item}>
                        <span className="courses-workflow-check" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m5 12 5 5L20 7" />
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="courses-workflow-tools">
                    <span className="courses-workflow-meta-label">TOOLS &amp; STACK</span>
                    <div className="courses-workflow-tool-pills">
                      {course.tools.map((tool) => (
                        <span key={tool} className="courses-workflow-tool-pill">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="courses-workflow-outcome">
                    <span className="courses-workflow-meta-label">OUTCOME</span>
                    <p>{course.outcome}</p>
                  </div>

                  <div className="courses-workflow-actions">
                    <Link href={course.detailsLink} className="courses-workflow-link">
                      Explore Curriculum
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>

                <div className="courses-workflow-preview">
                  <div className="courses-workflow-preview-frame">
                    <span className="courses-workflow-mode-chip">{course.mode}</span>
                    <img src={course.image} alt={course.title} loading="lazy" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
