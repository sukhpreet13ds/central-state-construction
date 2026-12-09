"use client";

import { useState, useEffect, useRef } from "react";

const COUNTIES = [
  { name: "Marion", top: "40%", left: "75%", delay: "0.1s" },
  { name: "Citrus", top: "51%", left: "69%", delay: "0.28s" },
  { name: "Lake", top: "54%", left: "79%", delay: "0.46s" },
  { name: "Levy", top: "37%", left: "65.5%", delay: "0.64s" },
  { name: "Sumter", top: "55%", left: "74.5%", delay: "0.82s" },
];

export default function MapSection() {
  const [activeCounty, setActiveCounty] = useState("Marion");
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="map-section">
      <div className="map-bg-wrap">
        <img
          src="/assets/map.png"
          alt="Central Florida service area map"
          className="map-bg-img"
        />
        <div className="map-top-shade" />

        {/* Animated County Locators */}
        <div className="map-locators-layer">
          {COUNTIES.map((county) => {
            const isActive = activeCounty === county.name;
            return (
              <button
                key={county.name}
                type="button"
                onClick={() => setActiveCounty(county.name)}
                aria-label={`${county.name} County`}
                className={`map-locator-pin ${isVisible ? "animate-in" : ""} ${
                  isActive ? "active" : ""
                }`}
                style={{
                  top: county.top,
                  left: county.left,
                  animationDelay: county.delay,
                }}
              >
                <img
                  src="/assets/locator.png"
                  alt=""
                  className="map-locator-img"
                />
              </button>
            );
          })}
        </div>
      </div>

      <div className="container container-nav map-content-container">
        <div className="map-left-content">
          <span className="section-badge">
            BUILDING THROUGHOUT CENTRAL FLORIDA
          </span>
          <h2 className="map-title">Building Throughout Central Florida</h2>
          <p className="map-desc">
            Center State Construction builds custom homes throughout Ocala and
            the surrounding Central Florida area. From established communities
            to private acreage, we work with homeowners to create homes that fit
            both the property and the way they want to live.
          </p>

          <div className="county-list">
            {COUNTIES.map((county) => {
              const isActive = activeCounty === county.name;
              return (
                <button
                  key={county.name}
                  type="button"
                  onClick={() => setActiveCounty(county.name)}
                  className={`county-pill ${isActive ? "active" : ""}`}
                >
                  <span>{county.name}</span>
                  <span className="county-pill-icon">
                    {isActive ? (
                      <svg
                        width="23"
                        height="23"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    ) : (
                      <svg
                        width="23"
                        height="23"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
