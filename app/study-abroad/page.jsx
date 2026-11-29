import React from "react";
import PublicNavbar from "../../components/PublicNavbar.jsx";
import Footer from "../../components/Footer.jsx";
import SectionHeader from "../../components/SectionHeader";
import StudyAbroadDirectory from "../../components/StudyAbroadDirectory.jsx";

export const metadata = {
  title: "Study Abroad Partner Universities (50+ Global Tie-Ups) | DizitalAdda",
  description:
    "Explore 50+ global partner universities across UK, USA, Canada, Australia, Germany, Ireland, New Zealand, France, UAE, and Singapore.",
};

export default function StudyAbroadPage() {
  return (
    <>
      <PublicNavbar />
      <main style={{ minHeight: "80vh", padding: "36px 20px 80px", maxWidth: "1320px", margin: "0 auto" }}>
        <div style={{ marginBottom: "32px" }}>
          <SectionHeader
            align="center"
            label="50+ Global Partner Universities"
            title={
              <>
                Study Abroad <span className="highlight">University Partners</span>
              </>
            }
            description="Filter by country to explore international Undergraduate, Postgraduate & MBA programs across top global study destinations."
          />
        </div>
        <StudyAbroadDirectory />
      </main>
      <Footer />
    </>
  );
}
