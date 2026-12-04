import React from "react";
import PublicNavbar from "../../components/PublicNavbar.jsx";
import Footer from "../../components/Footer.jsx";
import CoursesHeroBanner from "../../components/CoursesHeroBanner.jsx";
import PlacedLearnersSection from "../../components/PlacedLearnersSection.jsx";
import ProgramAudienceSection from "../../components/ProgramAudienceSection.jsx";
import CoursesShowcaseSection from "../../components/CoursesShowcaseSection.jsx";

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
      <ProgramAudienceSection />
      <CoursesShowcaseSection />
      <Footer />
    </>
  );
}
