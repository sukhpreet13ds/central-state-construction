"use client";

import { useState } from "react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact-section">
      <div className="container">
        <div
          className="contact-box"
          style={{ backgroundImage: "url('/assets/contactBG.png')" }}
        >
          <div className="contact-card">
          <span className="section-badge">CONTACT OUR TEAM</span>
          <h2 className="contact-title">Let&apos;s Talk About Your Home</h2>
          <p className="contact-desc">
            Tell us where you want to build, what you are looking for, and what
            matters most to you. Our team can help you take it from there.
          </p>

          {submitted ? (
            <div className="contact-success">
              Thank you! Our team will reach out to you shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form-grid">
                <div className="contact-form-col">
                  <input
                    type="text"
                    placeholder="Name *"
                    required
                    className="contact-input"
                  />
                  <select required defaultValue="" className="contact-input">
                    <option value="" disabled>
                      Project Type *
                    </option>
                    <option value="custom-home">Custom Home</option>
                    <option value="remodel">Remodel</option>
                    <option value="addition">Home Addition</option>
                  </select>
                  <select required defaultValue="" className="contact-input">
                    <option value="" disabled>
                      Select Your Budget *
                    </option>
                    <option value="300k-500k">$300k - $500k</option>
                    <option value="500k-750k">$500k - $750k</option>
                    <option value="750k+">$750k+</option>
                  </select>
                </div>

                <div className="contact-form-col">
                  <input
                    type="email"
                    placeholder="Email ID *"
                    required
                    className="contact-input"
                  />
                  <textarea
                    placeholder="Message *"
                    required
                    rows={4}
                    className="contact-input contact-textarea"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary-pill contact-submit">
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
                <span>Start Your Custom Home</span>
              </button>
            </form>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
