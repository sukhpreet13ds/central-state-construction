"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

// Replace heroSlide2 and heroSlide3 paths with your other two slide images later
const heroSlide1 = "/assets/heroSlide1.png";
const heroSlide2 = "/assets/heroSlide2.webp";
const heroSlide3 = "/assets/heroSlide3.webp";

const HERO_SLIDES = [
  {
    id: 1,
    image: heroSlide1,
    alt: "Custom waterfront home built by Center State Construction",
    badge: "QUALITY CONSTRUCTION SINCE 1988",
    title: "Custom Homes Built Around You",
    description:
      "Center State Construction has built custom homes across Central Florida for over 35 years, focusing on craftsmanship and personal service.",
    ctaText: "Start Your Custom Home",
    ctaHref: "/contact-us",
  },
  {
    id: 2,
    image: heroSlide2,
    alt: "Tailored architectural design and luxury finishes",
    badge: "OVER 1,000+ HOMES BUILT",
    title: "Craftsmanship That Stands Apart",
    description:
      "Every floor plan, material, and finish is thoughtfully selected around your lifestyle. From initial concept to final walkthrough, our team delivers enduring quality across Central Florida.",
    ctaText: "Explore Our Services",
    ctaHref: "/services",
  },
  {
    id: 3,
    image: heroSlide3,
    alt: "Licensed and insured Central Florida home builder",
    badge: "10 YEAR CENTRICITY WARRANTY",
    title: "Designed For How You Live",
    description:
      "Experience peace of mind with licensed and insured trade partners, transparent communication, and a 10-year structural warranty backing every custom home we build.",
    ctaText: "View Our Gallery",
    ctaHref: "/gallery",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-wrapper">
          {/* Background Slide Images with Smooth Zoom Transition */}
          <div className="hero-slide-media">
            {HERO_SLIDES.map((slide, idx) => (
              <img
                key={slide.id}
                src={slide.image}
                alt={slide.alt}
                className={`hero-slide-img ${idx === activeIndex ? "active" : ""}`}
              />
            ))}
            <div className="hero-slide-overlay" />
          </div>

          {/* Floating Content Card */}
          <div
            className="hero-card"
            style={{ backgroundImage: "url('/assets/formBg.png')" }}
          >
            <span className="section-badge">{currentSlide.badge}</span>
            <h1 className="hero-card-title">{currentSlide.title}</h1>
            <p className="hero-card-desc">{currentSlide.description}</p>
            <Link href={currentSlide.ctaHref} className="hero-card-cta">
              <span className="cta-circle-icon cta-circle-red">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
              <span>{currentSlide.ctaText}</span>
            </Link>
          </div>

          {/* Bottom-Left Curved Cutout Pagination */}
          <div className="hero-pagination-notch" aria-label="Slide navigation">
            <div className="hero-dots">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  aria-current={idx === activeIndex ? "true" : "false"}
                  className={`hero-dot ${idx === activeIndex ? "active" : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
