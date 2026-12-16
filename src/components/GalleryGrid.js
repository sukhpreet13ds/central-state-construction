"use client";

import { useState, useEffect, useRef } from "react";
import { FaArrowLeft, FaArrowRight, FaTimes } from "react-icons/fa";

export default function GalleryGrid({ categories, images }) {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const filterScrollRef = useRef(null);

  const filteredImages =
    activeCategory === "ALL"
      ? images
      : images.filter((img) => img.category === activeCategory);

  const scrollFilters = (direction) => {
    if (!filterScrollRef.current) return;
    filterScrollRef.current.scrollBy({
      left: direction * 280,
      behavior: "smooth",
    });
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredImages.length) % filteredImages.length
    );
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredImages.length
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filteredImages.length]);

  const activeItem =
    selectedIndex !== null ? filteredImages[selectedIndex] : null;

  return (
    <section className="gallery-section">
      <div className="container">
        <div className="gallery-header">
          <span className="section-badge">FRESH UPDATES</span>
          <h2 className="gallery-title">Our Excellent Efforts</h2>
        </div>

        {/* Horizontal Filter Bar with Prev / Next Arrows */}
        <div className="gallery-filter-bar container-nav" >
          <button
            type="button"
            onClick={() => scrollFilters(-1)}
            aria-label="Scroll categories left"
            className="gallery-filter-arrow"
          >
            <FaArrowLeft />
          </button>

          <div ref={filterScrollRef} className="gallery-filter-scroll">
            {categories.map((cat) => (
              <button
                key={cat.label}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.label);
                  setSelectedIndex(null);
                }}
                className={`gallery-filter-btn ${
                  activeCategory === cat.label ? "active" : ""
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollFilters(1)}
            aria-label="Scroll categories right"
            className="gallery-filter-arrow"
          >
            <FaArrowRight />
          </button>
        </div>

        {/* Uniform Responsive Grid */}
        <div className="gallery-uniform-grid">
          {filteredImages.map((item, idx) => (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="gallery-card gallery-uniform-card"
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="gallery-card-img"
              />
              <div className="gallery-card-hover">
                <span className="gallery-card-name">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Popout */}
      {activeItem && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelectedIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <div
            className="gallery-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous image"
              className="gallery-lb-arrow gallery-lb-prev"
            >
              <FaArrowLeft />
            </button>

            <img
              src={activeItem.src}
              alt={activeItem.title}
              className="gallery-lb-img"
            />

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next image"
              className="gallery-lb-arrow gallery-lb-next"
            >
              <FaArrowRight />
            </button>

            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery preview"
              className="gallery-lb-close"
            >
              <FaTimes />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
