"use client";

import { useState, useRef, useEffect } from "react";

const REMODEL_IMAGES = [
  { src: "/assets/sco1.png", alt: "Custom remodeled interior" },
  { src: "/assets/sco2.png", alt: "Remodeled living room with ceiling fan" },
  { src: "/assets/sco3.png", alt: "Waterfront remodeled lounge" },
  { src: "/assets/sco4.png", alt: "Open concept kitchen remodel" },
];

const LOOP_IMAGES = [...REMODEL_IMAGES, ...REMODEL_IMAGES, ...REMODEL_IMAGES];

export default function FeaturedRemodelsSection() {
  const [index, setIndex] = useState(REMODEL_IMAGES.length);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [loadedMap, setLoadedMap] = useState({});
  const trackRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleNext = () => {
    setIsTransitioning(true);
    setIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    setIsTransitioning(true);
    setIndex((prev) => prev - 1);
  };

  const handleTransitionEnd = () => {
    if (index >= REMODEL_IMAGES.length * 2) {
      setIsTransitioning(false);
      setIndex(index - REMODEL_IMAGES.length);
    } else if (index < REMODEL_IMAGES.length) {
      setIsTransitioning(false);
      setIndex(index + REMODEL_IMAGES.length);
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
  };

  const handleImageLoad = (src) => {
    setLoadedMap((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  useEffect(() => {
    if (!trackRef.current) return;
    const imgs = trackRef.current.querySelectorAll("img");
    imgs.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        const src = img.getAttribute("src");
        if (src) handleImageLoad(src);
      }
    });
  }, []);

  return (
    <section className="closer-look-section">
      <div className="container">
        <div className="closer-look-header">
          <div>
            <span className="section-badge">FEATURED REMODELS</span>
            <h2 className="closer-look-title">A Closer Look At Our Work</h2>
          </div>

          <div className="closer-look-arrows">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous remodel"
              className="closer-arrow-btn"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next remodel"
              className="closer-arrow-btn"
            >
              <svg
                width="16"
                height="16"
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
            </button>
          </div>
        </div>
      </div>

      <div
        className="closer-carousel-viewport"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          ref={trackRef}
          className="closer-carousel-track"
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translateX(calc(-${index} * (var(--slide-width) + var(--slide-gap))))`,
            transition: isTransitioning
              ? "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
          }}
        >
          {LOOP_IMAGES.map((item, idx) => {
            const isLoaded = !!loadedMap[item.src];
            return (
              <div key={`${item.src}-${idx}`} className="closer-slide-card">
                {!isLoaded && <div className="closer-slide-skeleton" />}
                <img
                  src={item.src}
                  alt={item.alt}
                  className={`closer-slide-img ${isLoaded ? "loaded" : ""}`}
                  onLoad={() => handleImageLoad(item.src)}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
