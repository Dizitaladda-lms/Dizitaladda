import React from "react";
import PublicNavbar from "../../components/PublicNavbar.jsx";
import Footer from "../../components/Footer.jsx";
import SectionHeader from "../../components/SectionHeader";
import IndianUniversitiesDirectory from "../../components/IndianUniversitiesDirectory.jsx";

export const metadata = {
  title: "Indian Partner Universities & Colleges (100+ Tie-Ups) | DizitalAdda",
  description:
    "Explore 100+ tie-up Indian universities and colleges state-wise. Pursue UGC-recognized Graduation (BBA, BCA, B.Com) and Post Graduation (MBA, MCA, M.Sc) degrees with practical training.",
};

export default function IndianUniversitiesPage() {
  return (
    <>
      <PublicNavbar />
      <main style={{ minHeight: "80vh", padding: "36px 20px 80px", maxWidth: "1320px", margin: "0 auto" }}>
        <div style={{ marginBottom: "32px" }}>
          <SectionHeader
            align="center"
            label="100+ Tie-Up Universities Across India"
            title={
              <>
                Indian <span className="highlight">University Partners</span>
              </>
            }
            description="Filter universities state-wise to explore Graduation (UG) & Post Graduation (PG) degrees we offer with practical Digital Marketing, AI, Data Science & Cyber Security skills."
          />
        </div>
        <IndianUniversitiesDirectory />
      </main>
      <Footer />
    </>
  );
}
