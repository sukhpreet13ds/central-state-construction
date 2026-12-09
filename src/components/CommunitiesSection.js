import Link from "next/link";

const COMMUNITIES = [
  {
    bg: "/assets/homes1.png",
    logo: "/assets/homes1Logo.png",
    title: "Bellechase",
    description:
      "A private, gated southwest Ocala community known for spacious homesites, mature surroundings, and estate-style living.",
  },
  {
    bg: "/assets/homes2.png",
    logo: "/assets/homes2Logo.png",
    title: "Legendary Trails",
    description:
      "A gated southwest Ocala community offering large homesites with convenient access to recreation, shopping, and dining.",
  },
  {
    bg: "/assets/homes3.png",
    logo: "/assets/homes3Logo.png",
    title: "IronCrest",
    description:
      "A private Ocala club community combining custom homes with golf, equestrian amenities, dining, and recreation.",
  },
];

export default function CommunitiesSection() {
  return (
    <section className="communities-section">
      <div className="container">
        <div className="communities-header">
          <span className="section-badge">CUSTOM HOMES + REMODELING</span>
          <h2 className="communities-title">Built For What Comes Next</h2>
        </div>

        <div className="communities-grid">
          {COMMUNITIES.map((item) => (
            <article key={item.title} className="community-card">
              <div className="community-img-wrap">
                <img
                  src={item.bg}
                  alt={item.title}
                  className="community-bg-img"
                />
                <div className="community-img-overlay" />
                <img
                  src={item.logo}
                  alt={`${item.title} logo`}
                  className="community-logo-img"
                />
              </div>
              <h3 className="community-card-title">{item.title}</h3>
              <p className="community-card-desc">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="communities-bottom">
          <h3 className="communities-sub-title">
            Not Limited to These Communities
          </h3>
          <p className="communities-sub-lead">
            Already own land or considering a homesite somewhere else?
          </p>
          <p className="communities-sub-desc">
            We are not limited to the communities listed above. Center State
            Construction builds throughout Marion County and surrounding areas
            and can work with you to create a home specifically suited to your
            property and needs.
          </p>
          <Link href="/gallery" className="btn-primary-pill">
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
            <span>Explore Communities</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
