import Link from "next/link";

const STATS = [
  {
    title: "Since 1988",
    description:
      "Decades of custom home building experience in Central Florida.",
  },
  {
    title: "1,000+ Homes Built",
    description:
      "A proven history of craftsmanship and construction expertise.",
  },
  {
    title: "10 Year Centricity Warranty",
    description: "Any structural defects will be covered for 10 years.",
  },
  {
    title: "Licensed & Insured",
    description:
      "All sub-contractors hired to work on your home will be licensed and insured.",
  },
];

export default function UniqueSection() {
  return (
    <section className="unique-section">
      <div className="container container-nav">
        <div className="unique-grid">
          {/* Left Image */}
          <div className="unique-left-img-wrap">
            <img
              src="/assets/unique1.png"
              alt="Custom living room interior overlooking the water"
              className="unique-img"
            />
          </div>

          {/* Right Content Area (Text + Right Image + Stats) */}
          <div className="unique-right-area">
            <div className="unique-top-row">
              <div className="unique-text-col">
                <span className="section-badge">
                  A UNIQUE APPROACH TO YOUR CUSTOM DREAM HOME
                </span>
                <h2 className="unique-title">Built Around Your Vision</h2>
                <p className="unique-desc">
                  Center State Construction works closely with you to understand
                  your property, priorities, style, and the way you want to live
                  before construction begins. Starting with the very first
                  conversation and through the final walkthrough, our team
                  provides the experience and guidance needed to turn your ideas
                  into a home that feels distinctly yours.
                </p>
                <Link href="/about-us" className="btn-primary-pill">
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
                  <span>Read More</span>
                </Link>
              </div>

              <div className="unique-right-img-wrap">
                <img
                  src="/assets/unique2.png"
                  alt="Custom stone and siding home exterior"
                  className="unique-img"
                />
              </div>
            </div>

            {/* 2x2 Stats Grid */}
            <div className="unique-stats-grid">
              {STATS.map((stat) => (
                <div key={stat.title} className="unique-stat-item">
                  <h3 className="unique-stat-title">{stat.title}</h3>
                  <p className="unique-stat-desc">{stat.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
