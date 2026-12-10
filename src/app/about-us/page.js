import AboutTestimonials from "../../components/AboutTestimonials";
import ContactSection from "../../components/ContactSection";

export const metadata = {
  title: "About Us | Center State Construction, Inc.",
  description:
    "Building relationships since 1988. Learn about our custom home building process, trusted partners, and client testimonials.",
};

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Site Selection and Evaluation",
    description:
      "After your initial consultation with our sales consultant or our state licensed builder, Josh Klugger, we will talk about your site selection. We have licensed Real Estate professionals in house should you need assistance finding a building site. If you already have your site then we will offer a free inspection to assess your property for what will be needed to build.",
  },
  {
    num: "02",
    title: "Customizing your plan or ours",
    description:
      "Whether you have a floor plan in mind or you choose from one of our many floor plans, trust that having built over 1,000 homes we are able to customize them to meet your lifestyle, needs and budget.",
  },
  {
    num: "03",
    title: "Lender & Title Assistance",
    description:
      "We know that for most people building a home is the most expensive undertaking they will do. We take the stress out of financing by explaining the process and recommending lending institutions that do new home construction loans.",
  },
  {
    num: "04",
    title: "Interior color selections",
    description:
      "We know that you will want your home to reflect your fine taste and compliment your lifestyle. You will be assisted by our professionals to select every detail of your home.",
  },
  {
    num: "05",
    title: "For Men & Women",
    description:
      "We know and appreciate that the home you live in can affect your life in many subtle ways, rest assured we will build your home with the same attention to detail as though it was our own. We'll keep quality and progress on track and you'll be consistently updated and kept aware of the progress.",
  },
  {
    num: "06",
    title: "Completion",
    description:
      "Upon completion we will do a thorough walk-through with you to explain all the nuances of your new home and how to access your warranty. Our clients' satisfaction is the most important step in this process and we look forward to helping you achieve the home of your dreams.",
  },
];

const PARTNERS = [
  { src: "/assets/partner1.png", alt: "BB&T" },
  { src: "/assets/partner2.png", alt: "Manning Building Supplies" },
  { src: "/assets/partner3.png", alt: "MCBIA" },
  { src: "/assets/partner4.png", alt: "Trident Construction Inc." },
];

export default function AboutUsPage() {
  return (
    <main>
      {/* About Hero */}
      <section className="about-hero-section">
        <div className="container">
          <div
            className="about-hero-box"
            style={{ backgroundImage: "url('/assets/aboutHeroBg.webp')" }}
          >
            <div className="about-hero-overlay" />
            <h1 className="about-hero-title">About</h1>
          </div>
        </div>
      </section>

      {/* Building Relationships & Unique Approach */}
      <section className="about-story-section">
        <div className="container container-nav">
          <div className="about-story-row">
            <div className="about-story-img-wrap">
              <img
                src="/assets/approach1.webp"
                alt="Custom home exterior built by Center State Construction"
                className="about-story-img"
              />
            </div>
            <div className="about-story-text">
              <span className="section-badge">
                A UNIQUE APPROACH TO YOUR CUSTOM DREAM HOME
              </span>
              <h2 className="about-story-title">
                Building Relationships Since 1988
              </h2>
              <p className="about-story-desc">
                At Center State Construction all of our homes are customized for
                you with limitless design and material options. Just as no two
                homeowners are the same, we treat each of our clients as unique
                individuals with unique needs, desires and budgets specific to
                their situations. We are here to assist you and truly build your
                dream home.
              </p>
              <p className="about-story-desc">
                We know and appreciate that the home you live in can affect your
                life in many subtle ways, and to your project we will bring
                attention to detail as well as care for your interests.
                We&apos;ll keep quality and progress on track and you&apos;ll be
                consistently updated and kept aware of the progress. You can be
                confident that your home will be built to the highest standards.
                Our clients&apos; satisfaction is the most important step in this
                process, and we look forward to helping you achieve the home of
                your dreams.
              </p>
            </div>
          </div>

          <div className="about-story-row about-story-row-reverse">
            <div className="about-story-text">
              <h2 className="about-story-title">A Unique Approach</h2>
              <p className="about-story-desc">
                At Center State Construction all of our homes are customized for
                you with limitless design and material options. Just as no two
                homeowners are the same, we treat each of our clients as unique
                individuals with unique needs, desires and budgets specific to
                their situations. We are here to assist you and truly build your
                dream home.
              </p>
              <p className="about-story-desc">
                We know and appreciate that the home you live in can affect your
                life in many subtle ways, and to your project we will bring
                attention to detail as well as care for your interests.
                We&apos;ll keep quality and progress on track and you&apos;ll be
                consistently updated and kept aware of the progress. You can be
                confident that your home will be built to the highest standards.
                Our clients&apos; satisfaction is the most important step in this
                process, and we look forward to helping you achieve the home of
                your dreams.
              </p>
            </div>
            <div className="about-story-img-wrap">
              <img
                src="/assets/approach2.webp"
                alt="Custom kitchen interior"
                className="about-story-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="about-process-section">
        <div className="container container-nav">
          <h2 className="about-process-heading">The Process</h2>
          <div className="about-process-grid">
            {PROCESS_STEPS.map((step) => (
              <article key={step.num} className="about-process-card">
                <span className="about-process-num">{step.num}</span>
                <h3 className="about-process-title">{step.title}</h3>
                <p className="about-process-desc">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Trusted Partners */}
      <section className="about-partners-section">
        <div className="container container-nav">
          <div className="about-partners-header">
            <span className="section-badge">CUSTOM HOMES + REMODELING</span>
            <h2 className="about-partners-title">Our Trusted Partners</h2>
            <p className="about-partners-desc">
              We invite you to contact any of the following suppliers,
              subcontractors or lending institutions that we work with for
              further information regarding our qualifications. We know that we
              are your best choice for building your new home here in Ocala.
            </p>
          </div>

          <div className="about-partners-grid">
            {PARTNERS.map((partner) => (
              <div key={partner.alt} className="about-partner-card">
                <img
                  src={partner.src}
                  alt={partner.alt}
                  className="about-partner-img"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Tab Testimonials + Red CTA Strip */}
      <AboutTestimonials />

      {/* Contact Section */}
      <ContactSection />
    </main>
  );
}
