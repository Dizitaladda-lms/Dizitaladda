import React from "react";
import PublicNavbar from "../../components/PublicNavbar.jsx";
import Footer from "../../components/Footer.jsx";
import CoursesHeroBanner from "../../components/CoursesHeroBanner.jsx";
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
      <main style={{ minHeight: "80vh", padding: "24px 16px 80px", maxWidth: "1280px", margin: "0 auto" }}>
        <CourseCategoryFilters />
      </main>
      <Footer />
    </>
  );
}
