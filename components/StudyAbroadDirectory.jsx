"use client";

import { useEffect, useMemo, useState } from "react";
import { studyAbroadCountries } from "../data/universities";
import CountryFlag from "./CountryFlag";
import "./UniversitiesDirectory.css";

export default function StudyAbroadDirectory() {
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const countryParam = params.get("country");
    if (countryParam && studyAbroadCountries.some((c) => c.country === countryParam)) {
      setSelectedCountry(countryParam);
    }
  }, []);

  const allUniversities = useMemo(() => {
    return studyAbroadCountries.flatMap((c) =>
      c.universities.map((uni) => ({
        ...uni,
        country: c.country,
        code: c.code,
      }))
    );
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allUniversities.filter((uni) => {
      if (selectedCountry !== "All" && uni.country !== selectedCountry) return false;
      if (!q) return true;
      return (
        uni.name.toLowerCase().includes(q) ||
        uni.city.toLowerCase().includes(q) ||
        uni.country.toLowerCase().includes(q) ||
        uni.courses.toLowerCase().includes(q) ||
        uni.programs.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [allUniversities, selectedCountry, query]);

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
              placeholder="Search global university, country, or course (e.g. UK, MBA, Data Science)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search study abroad universities"
            />
          </div>
        </div>

        <div className="uni-state-filters" role="group" aria-label="Filter by country">
          <button
            type="button"
            className={`uni-state-pill${selectedCountry === "All" ? " is-active" : ""}`}
            onClick={() => setSelectedCountry("All")}
          >
            All Countries ({allUniversities.length})
          </button>
          {studyAbroadCountries.map((c) => (
            <button
              key={c.country}
              type="button"
              className={`uni-state-pill${selectedCountry === c.country ? " is-active" : ""}`}
              onClick={() => setSelectedCountry(c.country)}
            >
              <CountryFlag code={c.code} />
              <span>{c.country}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="uni-count-bar">
        <span>
          Showing <strong>{filtered.length}</strong> global partner universities
          {selectedCountry !== "All" ? ` in ${selectedCountry}` : " across 10 countries"}
        </span>
      </div>

      {filtered.length > 0 ? (
        <div className="uni-grid">
          {filtered.map((uni, idx) => (
            <article key={`${uni.country}-${uni.name}`} className="uni-card">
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
                    <span className="uni-state-badge">
                      <CountryFlag code={uni.code} />
                      <span>{uni.country}</span>
                    </span>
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
                  <span className="uni-mode">International Degree</span>
                  <a href="/contact-us" className="uni-apply-btn">
                    Free Counselling &rarr;
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="uni-empty">
          No matching universities found for &ldquo;{query}&rdquo;. Try clearing filters or searching another country.
        </div>
      )}
    </div>
  );
}
