import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaCalendarAlt,
} from "react-icons/fa";
import ContactPageForm from "../../components/ContactPageForm";

export const metadata = {
  title: "Contact Us | Center State Construction, Inc.",
  description:
    "Contact Center State Construction in Ocala, FL. Call 352-694-5022 or submit a query to start your custom home.",
};

const INFO_CARDS = [
  {
    icon: FaEnvelope,
    title: "Mail Us",
    highlight: "josh@centerstateconstruction.com",
    href: "mailto:josh@centerstateconstruction.com",
    description:
      "We're always here to answer your questions. Reach us anytime via email.",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Our Location",
    highlight: "3251 SE 31st St, Ocala, FL 34471",
    href: null,
    description:
      "Find us in the heart of the city, easy to access from all main routes.",
  },
  {
    icon: FaPhoneAlt,
    title: "Call US",
    highlight: "352-694-5022",
    href: "tel:3526945022",
    description:
      "Our support team is available day and night to assist you by phone.",
  },
  {
    icon: FaCalendarAlt,
    title: "Working Days",
    highlight: "Mon to Fri - 8am - 5  pm, Sat & Sun - Holiday",
    href: null,
    description:
      "We're open Monday to Friday, 8am to 9pm. Closed on weekends.",
  },
];

export default function ContactUsPage() {
  return (
    <main>
      {/* Contact Hero */}
      <section className="about-hero-section contact-hero-section">
        <div className="container">
          <div
            className="about-hero-box"
            style={{ backgroundImage: "url('/assets/contactBGPage.webp')" }}
          >
            <div className="about-hero-overlay" />
            <h1 className="about-hero-title">Contact Us</h1>
          </div>
        </div>
      </section>

      {/* 4 Info Cards */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {INFO_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="contact-info-card">
                  <div className="contact-info-top">
                    <span className="contact-info-icon">
                      <Icon />
                    </span>
                    <div>
                      <h2 className="contact-info-title">{card.title}</h2>
                      {card.href ? (
                        <a href={card.href} className="contact-info-highlight">
                          {card.highlight}
                        </a>
                      ) : (
                        <p className="contact-info-highlight">
                          {card.highlight}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="contact-info-divider" />
                  <p className="contact-info-desc">{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Support + Ask Us Anything Form */}
      <section className="contact-support-section">
        <div className="container container-nav">
          <div className="contact-support-grid">
            <div className="contact-support-left">
              <span className="section-badge">QUICK SUPPORT</span>
              <h2 className="contact-support-title">
                We Look Forward To Hearing From You
              </h2>
              <p className="contact-support-desc">
                Please use our contact form to request a consultation for your
                next project or to simply ask a question. All we&apos;ll need is
                your approximate budget and a good idea of the size of the home
                you wish to build. One of our team members will contact you as
                soon as possible. Thank you for choosing Center State
                Construction, Inc.
              </p>
              <div className="contact-support-img-wrap">
                <img
                  src="/assets/ContactBuild.png"
                  alt="Modern custom home illustration"
                  className="contact-support-img"
                />
              </div>
            </div>

            <ContactPageForm />
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="contact-map-embed-section">
        <div className="container container-nav">
          <div className="contact-map-embed-box">
            <iframe
              title="Center State Construction Location"
              src="https://www.google.com/maps?q=3251+SE+31st+St,+Ocala,+FL+34471&output=embed"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
