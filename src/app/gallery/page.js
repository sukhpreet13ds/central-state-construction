import GalleryGrid from "../../components/GalleryGrid";

export const metadata = {
  title: "Gallery | Center State Construction, Inc.",
  description:
    "Explore our completed custom homes and remodeling projects across Ocala and Central Florida.",
};

export default function GalleryPage() {
  return (
    <main>
      {/* Gallery Hero */}
      <section className="about-hero-section contact-hero-section">
        <div className="container">
          <div
            className="about-hero-box"
            style={{ backgroundImage: "url('/assets/contactBgHero.webp')" }}
          >
            <div className="about-hero-overlay" />
            <h1 className="about-hero-title">Gallery</h1>
          </div>
        </div>
      </section>

      {/* Collage Grid + Lightbox */}
      <GalleryGrid />
    </main>
  );
}
