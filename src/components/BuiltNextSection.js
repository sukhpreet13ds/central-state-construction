import Link from "next/link";

const SERVICES_CARDS = [
  {
    image: "/assets/custom1.png",
    alt: "Custom home exterior built by Center State Construction",
    title: "Custom Homes",
    description:
      "A custom home gives you the opportunity to create something specifically for your family, property, and lifestyle. Our team works with you to develop the layout, features, finishes, and architectural details that make the home feel like your own.",
  },
  {
    image: "/assets/custom2.png",
    alt: "Custom kitchen and living space remodel",
    title: " Home Remodeling",
    description:
      "Sometimes the right home is the one you already have. Center State Construction also provides remodeling services for homeowners looking to update, expand, or rethink their existing space.",
  },
];

export default function BuiltNextSection() {
  return (
    <section className="built-next-section">
      <div className="container container-nav">
        <div className="built-next-header">
          <span className="section-badge">CUSTOM HOMES + REMODELING</span>
          <h2 className="built-next-title">Built For What Comes Next</h2>
        </div>

        <div className="built-next-grid">
          {SERVICES_CARDS.map((card) => (
            <article key={card.title} className="built-next-card">
              <div className="built-next-img-wrap">
                <img
                  src={card.image}
                  alt={card.alt}
                  className="built-next-img"
                />
              </div>
              <h3 className="built-next-card-title">{card.title}</h3>
              <p className="built-next-card-desc">{card.description}</p>
            </article>
          ))}
        </div>

        <div className="built-next-cta-wrap">
          <Link href="/contact-us" className="built-next-cta-btn">
            <span>Build With Us</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
