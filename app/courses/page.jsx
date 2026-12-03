import React from "react";
import PublicNavbar from "../../components/PublicNavbar.jsx";
import Footer from "../../components/Footer.jsx";
import CoursesHeroBanner from "../../components/CoursesHeroBanner.jsx";
import PlacedLearnersSection from "../../components/PlacedLearnersSection.jsx";
import CourseCategoryFilters from "../../components/CourseCategoryFilters.jsx";

export const metadata = {
  title: "All Courses & Professional Certifications | DizitalAdda",
  description: "Explore career-focused courses in Digital Marketing, AI, Data Science, and Cyber Security with 100% practical training and placement support.",
};

export default function CoursesCatalogPage() {
  return (
    <>
      <PublicNavbar />
      <CoursesHeroBanner />
      <PlacedLearnersSection />
      <main style={{ minHeight: "80vh", padding: "36px 20px 80px", maxWidth: "1560px", margin: "0 auto" }}>
        <div style={{ marginBottom: "22px" }}>
          <h2 style={{ fontSize: "28px", fontWeight: 800, color: "#1e293b", margin: "0 0 6px" }}>
            Explore Our Courses &amp; Programs
          </h2>
          <p style={{ fontSize: "15px", color: "#64748b", margin: 0 }}>
            Choose a domain to view full curriculum, duration, certifications, and placement support.
          </p>
        </div>
        <CourseCategoryFilters />
      </main>
      <Footer />
    </>
  );
}
