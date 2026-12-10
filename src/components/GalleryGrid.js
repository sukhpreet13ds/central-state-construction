"use client";

import { useState, useEffect } from "react";

const GALLERY_ITEMS = [
  {
    src: "/assets/unique2.png",
    title: "Stonebridge Residence",
    desktopClass: "g-item-1",
    mobileClass: "gm-square",
  },
  {
    src: "/assets/heroSlide1.png",
    title: "Waterfront Sunset Estate",
    desktopClass: "g-item-2",
    mobileClass: "gm-tall",
  },
  {
    src: "/assets/custom1.png",
    title: "The Mediterranean Dream",
    desktopClass: "g-item-3",
    mobileClass: "gm-wide",
  },
  {
    src: "/assets/sco1.png",
    title: "Poolside Lanai Oasis",
    desktopClass: "g-item-4",
    mobileClass: "gm-tall",
  },
  {
    src: "/assets/homes1.png",
    title: "Bellechase Cottage",
    desktopClass: "g-item-5",
    mobileClass: "gm-square",
  },
  {
    src: "/assets/approach1.webp",
    title: "Countryside Manor",
    desktopClass: "g-item-6",
    mobileClass: "gm-square",
  },
  {
    src: "/assets/sco2.png",
    title: "Grand Living Room",
    desktopClass: "g-item-7",
    mobileClass: "gm-square",
  },
  {
    src: "/assets/sco3.png",
    title: "Coastal View Lounge",
    desktopClass: "g-item-8",
    mobileClass: "gm-tall",
  },
  {
    src: "/assets/approach2.webp",
    title: "Chef's Custom Kitchen",
    desktopClass: "g-item-9",
    mobileClass: "gm-wide",
  },
  {
    src: "/assets/custom2.png",
    title: "Open Concept Remodel",
    desktopClass: "g-item-10",
    mobileClass: "gm-square",
  },
  {
    src: "/assets/unique1.png",
    title: "Coffered Ceiling Suite",
    desktopClass: "g-item-11",
    mobileClass: "gm-square",
  },
  {
    src: "/assets/sco4.png",
    title: "Ocala Reserve Home",
    desktopClass: "g-item-12",
    mobileClass: "gm-wide",
  },
];

export default function GalleryGrid() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handlePrev = (e) => {
    e?.stopPropagation();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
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
  }, [selectedIndex]);

  const activeItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section className="gallery-section">
      <div className="container">
        <div className="gallery-header">
          <span className="section-badge">FRESH UPDATES</span>
          <h2 className="gallery-title">Our Excellent Efforts</h2>
        </div>

        <div className="gallery-collage-grid">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`gallery-card ${item.desktopClass} ${item.mobileClass}`}
              aria-label={`View ${item.title}`}
            >
              <img src={item.src} alt={item.title} className="gallery-card-img" />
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
              &larr;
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
              &rarr;
            </button>

            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery preview"
              className="gallery-lb-close"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
