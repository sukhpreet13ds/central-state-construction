import FaqAccordion from "../../components/FaqAccordion";

export const metadata = {
  title: "FAQs | Center State Construction, Inc.",
  description:
    "Frequently asked questions about custom home building, remodeling, timelines, and warranties at Center State Construction.",
};

export default function FaqsPage() {
  return (
    <main>
      {/* FAQ Hero (same as Contact Us) */}
      <section className="about-hero-section ">
        <div className="container ">
          <div
            className="about-hero-box"
            style={{ backgroundImage: "url('/assets/contactBgHero.webp')" }}
          >
            <div className="about-hero-overlay" />
            <h1 className="about-hero-title">FAQs</h1>
          </div>
        </div>
      </section>

      <FaqAccordion />
    </main>
  );
}
