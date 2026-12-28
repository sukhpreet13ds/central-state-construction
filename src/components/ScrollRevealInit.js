"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const TARGET_SELECTOR = [
  "main section .section-badge",
  "main section h1",
  "main section h2",
  "main section h3",
  "main section p",
  "main section .btn-primary-pill",
  "main section .closer-dark-pill-btn",
  "main section .hero-card",
  "main section .unique-left-img-wrap",
  "main section .unique-right-img-wrap",
  "main section .unique-stat-item",
  "main section .county-pill",
  "main section .built-next-card",
  "main section .community-card",
  "main section .experience-img-wrap",
  "main section .award-item",
  "main section .contact-card",
  "main section .about-story-img-wrap",
  "main section .about-process-card",
  "main section .about-partner-card",
  "main section .about-testimonial-card",
  "main section .contact-info-card",
  "main section .contact-page-form-card",
  "main section .contact-support-img-wrap",
  "main section .remodel-intro-img-wrap",
  "main section .gallery-card",
  "main section .faq-item",
  "main section .legal-box",
].join(", ");

export default function ScrollRevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    let observer;
    const timerId = setTimeout(() => {
      const elements = Array.from(document.querySelectorAll(TARGET_SELECTOR));
      if (!elements.length) return;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target;
              el.style.opacity = "";
              el.classList.add("animate__animated", "animate__fadeInUp");
              observer.unobserve(el);
            }
          });
        },
        { threshold: 0.12 }
      );

      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add("animate__animated", "animate__fadeInUp");
        } else if (!el.classList.contains("animate__fadeInUp")) {
          el.style.opacity = "0";
          observer.observe(el);
        }
      });
    }, 150);

    return () => {
      clearTimeout(timerId);
      if (observer) observer.disconnect();
    };
  }, [pathname]);

  return null;
}
