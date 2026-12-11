import FeaturedRemodelsSection from "../../../components/FeaturedRemodelsSection";
import AboutTestimonials from "../../../components/AboutTestimonials";
import ContactSection from "../../../components/ContactSection";

export const metadata = {
  title: "Remodeling | Center State Construction, Inc.",
  description:
    "Transform your space with custom kitchen, bathroom, and whole-home remodeling by Center State Construction in Central Florida.",
};

export default function RemodelingPage() {
  return (
    <main>
      {/* Remodeling Hero */}
      <section className="about-hero-section">
        <div className="container">
          <div
            className="about-hero-box"
            style={{ backgroundImage: "url('/assets/modelingBG.webp')" }}
          >
            <div className="about-hero-overlay" />
            <h1 className="about-hero-title">Remodeling</h1>
          </div>
        </div>
      </section>

      {/* Our Remodels */}
      <section className="remodel-intro-section">
        <div className="container container-nav">
          <div className="remodel-intro-grid">
            <div className="remodel-intro-img-wrap">
              <img
                src="/assets/remodels.webp"
                alt="Custom remodeled kitchen and living area"
                className="remodel-intro-img"
              />
            </div>

            <div className="remodel-intro-content">
              <h2 className="remodel-intro-title">Our Remodels</h2>
              <p className="remodel-intro-desc">
                Transform your space into a place that works beautifully for
                you. Whether you want to add a modern kitchen, renovate a
                bathroom, create a professional boardroom, or upgrade an entire
                home or building, we can help bring your vision to life.
              </p>
              <p className="remodel-intro-desc">
                Every project begins with understanding your needs, preferences,
                and the way you use your space. From improving everyday
                functionality to creating a more welcoming environment, our
                approach focuses on thoughtful design, practical solutions, and
                attention to the details that matter most to you.
              </p>
              <p className="remodel-intro-desc">
                A kitchen should make cooking and gathering easier. A bathroom
                should offer comfort and convenience. A boardroom should support
                productive conversations and reflect your business. Your home or
                building should bring these qualities together, creating spaces
                that feel connected, purposeful, and comfortable.
              </p>
              <p className="remodel-intro-desc">
                Whether you are planning a single room renovation, an extension,
                or a complete transformation, we work with you to explore
                possibilities that suit your lifestyle, priorities, and budget.
                Our aim is to create improvements that look appealing, serve a
                clear purpose, and enhance how you live or work.
              </p>
              <p className="remodel-intro-desc">
                Let&apos;s discuss what you have in mind. Contact us today to
                share your ideas and take the first step towards a space
                designed around your needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Remodels Carousel */}
      <FeaturedRemodelsSection />

      {/* Testimonials + Red CTA Strip */}
      <AboutTestimonials />

      {/* Contact Section */}
      <ContactSection />
    </main>
  );
}
