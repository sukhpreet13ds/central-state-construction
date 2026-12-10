"use client";

import { useState } from "react";
import Link from "next/link";

const TESTIMONIALS = [
  {
    id: "01",
    lead: "It's everything we imagined and more.",
    paragraphs: [
      "It has been six months since we moved into our dream home, and now that the dust has finally settled we want to write you and say thanks. We couldn't be happier with our new home. It's everything we imagined and more.",
      "We were particularly impressed with your quality of work and craftsmanship. Living out here at Leeward Air Ranch, where housing construction is always going on, we were quick to realize we made the right choice when we chose Center State Construction to build our specialty home. The horror stories of neighbors that were unhappy with other builders because of lack of materials, unreliable subcontractors, poor quality craftsmanship, untimely delays and budget overruns are familiar stories here. We had none of those problems. You offered us quality workmanship, skilled subcontractors, helpful staff, no budget overruns, built our beautiful and sound home in 95 days as promised, we couldn't be happier.",
      "We found an excellent builder when we found you Jim, we continually recommend you as a builder to new neighbors. Thanks again Jim to you and your staff for an excellent job.",
    ],
    author: "Sincerely, John & Liz",
    role: "Happy Customer",
  },
  {
    id: "02",
    lead: "Personal service from day one to move-in.",
    paragraphs: [
      "Building a custom home from out of state felt daunting at first, but Center State Construction kept us informed every single week with photos, updates, and clear timelines.",
      "Every detail we discussed during our initial planning meeting was carried through with precision. Their trade partners were respectful, thorough, and took pride in their work.",
    ],
    author: "Sincerely, Mark & Diane",
    role: "Happy Customer",
  },
  {
    id: "03",
    lead: "A home built to last for generations.",
    paragraphs: [
      "This is the second home Center State Construction has built for our family, and once again they exceeded every expectation. Their attention to detail and honest communication set them apart.",
      "We recommend Josh and the entire Center State team to anyone looking for a custom home builder in Ocala and Central Florida.",
    ],
    author: "Sincerely, Robert & Sarah",
    role: "Happy Customer",
  },
];

export default function AboutTestimonials() {
  const [activeTab, setActiveTab] = useState(0);

  const handlePrev = () => {
    setActiveTab((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveTab((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeTab];

  return (
    <>
      <section
        className="about-testimonials-section"
        style={{ backgroundImage: "url('/assets/heroSlide3.webp')" }}
      >
        <div className="container">
          <div className="about-testimonial-card">
            <div className="about-testimonial-top">
              <span className="about-quote-mark">&ldquo;</span>
              <span className="about-testimonial-counter">
                {current.id} | 0{TESTIMONIALS.length}
              </span>
            </div>

            <p className="about-testimonial-lead">{current.lead}</p>

            {current.paragraphs.map((text, idx) => (
              <p key={idx} className="about-testimonial-text">
                {text}
              </p>
            ))}

            <div className="about-testimonial-bottom">
              <div>
                <p className="about-testimonial-author">{current.author}</p>
                <p className="about-testimonial-role">{current.role}</p>
              </div>

              <div className="about-testimonial-arrows">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="about-testimonial-btn"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="about-testimonial-btn"
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta-strip">
        <div className="container container-nav about-cta-strip-inner">
          <h2 className="about-cta-strip-title">
            We Look Forward To Hearing From You
          </h2>
          <Link href="/contact-us" className="closer-dark-pill-btn">
            <span className="cta-circle-icon cta-circle-white">
              <svg
                width="14"
                height="14"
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
            <span>Contact Us</span>
          </Link>
        </div>
      </section>
    </>
  );
}
