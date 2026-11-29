"use client";

import { useEffect, useMemo, useState } from "react";
import { indianUniversityStates } from "../data/universities";
import "./UniversitiesDirectory.css";

export default function IndianUniversitiesDirectory() {
  const [selectedState, setSelectedState] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const stateParam = params.get("state");
    if (stateParam && indianUniversityStates.some((s) => s.state === stateParam)) {
      setSelectedState(stateParam);
    }
  }, []);

  const allUniversities = useMemo(() => {
    return indianUniversityStates.flatMap((stateObj) =>
      stateObj.universities.map((uni) => ({
        ...uni,
        state: stateObj.state,
        stateCode: stateObj.code,
      }))
    );
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allUniversities.filter((uni) => {
      if (selectedState !== "All" && uni.state !== selectedState) return false;
      if (selectedLevel !== "All" && !uni.levels.includes(selectedLevel)) return false;
      if (!q) return true;
      return (
        uni.name.toLowerCase().includes(q) ||
        uni.city.toLowerCase().includes(q) ||
        uni.state.toLowerCase().includes(q) ||
        uni.courses.toLowerCase().includes(q) ||
        uni.programs.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [allUniversities, selectedState, selectedLevel, query]);

  return (
    <div className="uni-directory">
      <div className="uni-controls">
        <div className="uni-top-bar">
          <div className="uni-search-box">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search university, city, or course (e.g. MBA, BBA, BCA, Amity)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search Indian universities"
            />
          </div>

          <div className="uni-level-pills" role="group" aria-label="Filter by degree level">
            {[
              { id: "All", label: "All Programs" },
              { id: "UG", label: "Graduation (UG)" },
              { id: "PG", label: "Post Graduation (PG)" },
            ].map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                className={`uni-level-btn${selectedLevel === lvl.id ? " is-active" : ""}`}
                onClick={() => setSelectedLevel(lvl.id)}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>

        <div className="uni-state-filters" role="group" aria-label="Filter by Indian state">
          <button
            type="button"
            className={`uni-state-pill${selectedState === "All" ? " is-active" : ""}`}
            onClick={() => setSelectedState("All")}
          >
            All States ({allUniversities.length})
          </button>
          {indianUniversityStates.map((s) => (
            <button
              key={s.state}
              type="button"
              className={`uni-state-pill${selectedState === s.state ? " is-active" : ""}`}
              onClick={() => setSelectedState(s.state)}
            >
              <span>{s.state}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="uni-count-bar">
        <span>
          Showing <strong>{filtered.length}</strong> partner universities
          {selectedState !== "All" ? ` in ${selectedState}` : " across India"}
        </span>
      </div>

      {filtered.length > 0 ? (
        <div className="uni-grid">
          {filtered.map((uni, idx) => (
            <article key={`${uni.state}-${uni.name}`} className="uni-card">
              <div className="uni-card-media">
                <img
                  src={uni.image || `/images/universities/uni-${(idx % 5) + 1}.jpg`}
                  alt={`${uni.name} campus`}
                  loading="lazy"
                />
              </div>
              <div className="uni-card-body">
                <div>
                  <div className="uni-card-top">
                    <span className="uni-state-badge">{uni.state}</span>
                    <span className="uni-accred-badge">{uni.accreditation}</span>
                  </div>
                  <h3>{uni.name}</h3>
                  <p className="uni-city">{uni.city}</p>
                  <p className="uni-courses-desc">{uni.courses}</p>
                  <div className="uni-program-tags">
                    {uni.programs.map((prog) => (
                      <span key={prog} className="uni-program-tag">
                        {prog}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="uni-card-footer">
                  <span className="uni-mode">{uni.mode}</span>
                  <a href="/contact-us" className="uni-apply-btn">
                    Enquire Now &rarr;
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="uni-empty">
          No matching universities found for &ldquo;{query}&rdquo;. Try clearing filters or searching another course.
        </div>
      )}
    </div>
  );
}
