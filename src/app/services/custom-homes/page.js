import CloserLookSection from "../../../components/CloserLookSection";
import FeaturedLuxuryHomesSection from "../../../components/FeaturedLuxuryHomesSection";
import AboutTestimonials from "../../../components/AboutTestimonials";
import ContactSection from "../../../components/ContactSection";

export const metadata = {
  title: "Custom & Luxury Homes | Center State Construction, Inc.",
  description:
    "Custom and luxury home building in Ocala and Central Florida by Center State Construction, Inc.",
};

export default function ServicesPage() {
  return (
    <main>
      {/* Custom & Luxury Homes Hero */}
      <section className="about-hero-section">
        <div className="container">
          <div
            className="about-hero-box"
            style={{ backgroundImage: "url('/assets/customBg.webp')" }}
          >
            <div className="about-hero-overlay" />
            <h1 className="about-hero-title" style={{ textAlign: "center" }}>
              Custom &amp; Luxury
              <br />
              Homes
            </h1>
          </div>
        </div>
      </section>

      {/* Custom Homes Intro */}
      <section className="remodel-intro-section">
        <div className="container container-nav">
          <div className="remodel-intro-grid">
            <div className="remodel-intro-img-wrap">
              <img
                src="/assets/sco4.png"
                alt="Custom home interior living room and kitchen"
                className="remodel-intro-img"
              />
            </div>

            <div className="remodel-intro-content">
              <h2 className="remodel-intro-title">Custom Homes</h2>
              <p className="remodel-intro-desc">
                Having the right approach to your dream home is critical. Our
                value based process assures your project will be completed on
                time and adjusted to your desired budget. Along with our heavy
                focus on customer satisfaction, our goal is to build lifelong
                relationships with our clients and to earn the distinction of
                &lsquo;my home builder&rsquo; for their homes and for those of
                their family and friends.
              </p>
              <p className="remodel-intro-desc">
                Our long history of building fine homes, combined with our
                10-Year Centricity Warranty, allows our clients to be confident
                that their purchase will provide outstanding value and quality
                today and a solid investment for the future. Each home is
                carefully planned and coordinated to bring form, substance and
                function to the customer&apos;s vision. Center State
                Construction has guided hundreds of families through this
                journey. As Ocala&apos;s favorite home builders, our experience
                has refined and sharpened the skills we offer to each project.
                Feel free to choose from one of our plans, or bring us your own.
                Changes to plans are also welcome.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* First Carousel (reused from Home Page) */}
      <CloserLookSection />

      {/* Custom & Luxury Homes Intro */}
      <section className="remodel-intro-section">
        <div className="container container-nav">
          <div className="about-story-row">
            <div className="remodel-intro-content">
              <h2 className="remodel-intro-title">
                Custom &amp; Luxury Homes
              </h2>
              <p className="remodel-intro-desc">
                From site selection to concept to completion, our luxury estate
                team has the vision, expertise and the commitment to excellence
                that will ensure your projects&apos; success. We are much more
                than just another luxury home builder in Ocala, we are your
                partner. Our goal is to personalize your new luxury estate to be
                a reflection of your personality and lifestyle. Over the last 30
                plus years, we have earned a reputation for building some of the
                most remarkable custom luxury homes in Ocala and throughout
                Marion, Citrus, Lake, Levy and Sumter Counties.
              </p>
              <p className="remodel-intro-desc">
                You will find that all Center State luxury estates will be built
                with the same care and dedication to excellence that our
                community has come to expect. We are committed to traditions of
                excellence, timeless architecture and superb construction
                quality.
              </p>
            </div>

            <div className="remodel-intro-img-wrap">
              <img
                src="/assets/unique1.png"
                alt="Luxury primary bedroom suite"
                className="remodel-intro-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Second Carousel (separate component) */}
      {/* <FeaturedLuxuryHomesSection /> */}

      {/* Testimonials + Red CTA Strip */}
      <AboutTestimonials />

      {/* Contact Section */}
      <ContactSection />
    </main>
  );
}
