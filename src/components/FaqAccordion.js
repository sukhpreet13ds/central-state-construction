"use client";

import { useState } from "react";
import { FaRegQuestionCircle, FaChevronDown } from "react-icons/fa";

const LEFT_FAQS = [
  {
    q: "How long does it take to build a custom home?",
    a: "Most custom homes take between 6 to 10 months from permit approval to completion, depending on the size, architectural complexity, and custom finishes selected.",
  },
  {
    q: "Do I need to already own land before contacting you?",
    a: "No. If you already own a homesite, we offer a free site inspection. If you are still looking, our in-house licensed Real Estate professionals can help you find the right property.",
  },
  {
    q: "Can I bring my own floor plan or customize yours?",
    a: "Yes! You can bring your own architectural plans or choose from our collection of proven floor plans and customize them to fit your lifestyle, lot, and budget.",
  },
  {
    q: "What areas in Central Florida do you build in?",
    a: "We build throughout Ocala and Marion County, as well as Citrus, Lake, Levy, and Sumter counties—both in established communities and on private acreage.",
  },
  {
    q: "What warranty comes with a Center State Construction home?",
    a: "Every new custom home includes a 10-Year Centricity Structural Warranty, giving you long-term peace of mind on structural components.",
  },
];

const RIGHT_FAQS = [
  {
    q: "Do you assist with construction financing and lenders?",
    a: "Yes. We walk you through the construction loan process and can recommend trusted local lending institutions experienced in new home construction.",
  },
  {
    q: "Are your subcontractors licensed and insured?",
    a: "Absolutely. All trade partners and subcontractors hired to work on your home are fully licensed, insured, and vetted for quality craftsmanship.",
  },
  {
    q: "How are interior colors and finishes selected?",
    a: "Our team guides you step-by-step through selecting cabinetry, countertops, flooring, lighting, and exterior finishes so every detail reflects your personal style.",
  },
  {
    q: "Do you also handle home remodeling or additions?",
    a: "Yes, in addition to ground-up custom homes, we provide remodeling services for homeowners looking to update, expand, or reimagine their existing space.",
  },
  {
    q: "How do I get started on my custom home project?",
    a: "Simply reach out through our Contact Us page or call 352-694-5022 to schedule an initial consultation with our team.",
  },
];

function FaqColumn({ items, colKey }) {
  const [openIndex, setOpenIndex] = useState(2);

  return (
    <div className="faq-col">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={`${colKey}-${idx}`}
            className={`faq-item ${isOpen ? "open" : ""}`}
          >
            <button
              type="button"
              className="faq-question-btn"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span className="faq-question-left">
                <FaRegQuestionCircle className="faq-q-icon" />
                <span className="faq-q-text">{item.q}</span>
              </span>
              <FaChevronDown className="faq-chevron" />
            </button>
            {isOpen && <div className="faq-answer">{item.a}</div>}
          </div>
        );
      })}
    </div>
  );
}

export default function FaqAccordion() {
  return (
    <section className="faq-section">
      <div className="container container-nav">
        <div className="faq-header">
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <p className="faq-subtitle">
            Find answers to common questions about building a custom home,
            remodeling, timelines, financing, and our warranty.
          </p>
        </div>

        <div className="faq-grid">
          <FaqColumn items={LEFT_FAQS} colKey="left" />
          <FaqColumn items={RIGHT_FAQS} colKey="right" />
        </div>
      </div>
    </section>
  );
}
