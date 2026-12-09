import Link from "next/link";

export default function ExperienceSection() {
  return (
    <section className="experience-section">
      <div className="container">
        <div
          className="experience-box"
          style={{ backgroundImage: "url('/assets/experienceBG.png')" }}
        >
          <div className="experience-img-wrap">
            <img
              src="/assets/experience1.png"
              alt="Center State Construction team member holding blueprints"
              className="experience-img"
            />
          </div>

          <div className="experience-content">
            <span className="section-badge experience-badge">
              EXPERIENCE THAT SHOWS
            </span>
            <h2 className="experience-title">
              Building Relationships Since 1988
            </h2>
            <p className="experience-desc">
              Founded by the Klugger family in 1988, Center State Construction
              has spent decades building homes throughout Central Florida. Our
              approach has always been to build with care, communicate with our
              clients, and create homes people are proud to live in.
            </p>
            <p className="experience-desc">
              After more than 1,000 homes, that philosophy remains at the center
              of what we do. Many of our homeowners return when it is time to
              build again or recommend Center State to their family and friends.
              For us, that trust is one of the strongest measures of a job well
              done.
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
              <span>About Us</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
