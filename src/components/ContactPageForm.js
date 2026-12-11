"use client";

import { useState } from "react";

export default function ContactPageForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact-page-form-card">
      <span className="section-badge">CONTACT US</span>
      <h2 className="contact-page-form-title">Ask Us Anything!</h2>

      {submitted ? (
        <div className="contact-success">
          Thank you! Your query has been submitted. Our team will contact you
          shortly.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-page-form">
          <div className="contact-page-form-row">
            <input
              type="text"
              placeholder="Name *"
              required
              className="contact-input"
            />
            <input
              type="email"
              placeholder="Email Id *"
              required
              className="contact-input"
            />
          </div>

          <div className="contact-page-form-row">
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

          <textarea
            placeholder="Message *"
            required
            rows={4}
            className="contact-input contact-page-textarea"
          />

          <label className="contact-page-checkbox">
            <input type="checkbox" />
            <span>
              Save my name, email, and website in this browser for the next time
              I comment.
            </span>
          </label>

          <button type="submit" className="btn-primary-pill contact-submit btn-spec">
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
            <span>Submit Query</span>
          </button>
        </form>
      )}
    </div>
  );
}
