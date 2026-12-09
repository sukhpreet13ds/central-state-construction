const AWARDS = [
  {
    logo: "/assets/award1.png",
    title: "Best in Show",
    subtitle: "Marion County Parade of Homes 2015 & 2017",
  },
  {
    logo: "/assets/award2.png",
    title: "Best of Houzz",
    subtitle: "Customer Service 2017",
  },
  {
    logo: "/assets/award3.png",
    title: "Best of Houzz",
    subtitle: "Grand Prize Winner 2018",
  },
];

export default function AwardsSection() {
  return (
    <section
      className="awards-section"
      style={{ backgroundImage: "url('/assets/awardBG.png')" }}
    >
      <div className="container">
        <div className="awards-header">
          <span className="section-badge">AWARDS &amp; RECOGNITION</span>
          <h2 className="awards-title">Recognized For Our Work</h2>
          <p className="awards-desc">
            Center State Construction has earned recognition throughout Marion
            County for homebuilding, design, and customer service.{" "}
            <strong>6 Time Marion County Florida Home Builder of the Year</strong>
          </p>
        </div>

        <div className="awards-grid">
          {AWARDS.map((award, idx) => (
            <div key={idx} className="award-item">
              <div className="award-logo-wrap">
                <img
                  src={award.logo}
                  alt={award.title}
                  className="award-logo-img"
                />
              </div>
              <h3 className="award-item-title">{award.title}</h3>
              <p className="award-item-sub">{award.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
