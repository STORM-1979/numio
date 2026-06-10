import type { Metadata } from "next";
import Navbar from "../_components/Navbar";
import Footer from "../_components/Footer";
import ScrollFx from "../_components/ScrollFx";
import Tag from "../_components/Tag";
import ContactForm from "../_components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to the Numio team. Book a demo, ask about plans, or get help moving your finance operations onto Numio.",
};

const details = [
  { label: "Email us", value: "hello@numio.com", href: "mailto:hello@numio.com" },
  { label: "Call us", value: "+1 (415) 555-0148", href: "tel:+14155550148" },
  { label: "Visit us", value: "500 Howard St, San Francisco, CA", href: null },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="section hero hero-inner">
          <div className="container">
            <div className="header-section align-left">
              <div className="reveal">
                <Tag>CONTACT</Tag>
              </div>
              <h1 className="title-hero reveal" style={{ transitionDelay: "0.08s" }}>
                Let&apos;s talk finance.
              </h1>
              <p className="p-large max-500 reveal" style={{ transitionDelay: "0.16s" }}>
                Book a demo or send us a note — our team will help you map Numio to
                the way your business already works.
              </p>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingBottom: "100px" }}>
          <div className="container">
            <div className="contact-grid">
              <div className="contact-info">
                {details.map((d) => (
                  <div className="contact-info-item reveal" key={d.label}>
                    <div className="footer-nav-label">{d.label}</div>
                    {d.href ? (
                      <a href={d.href} className="heading-5">
                        {d.value}
                      </a>
                    ) : (
                      <span className="heading-5">{d.value}</span>
                    )}
                  </div>
                ))}
                <div className="contact-note reveal">
                  <p className="p-large">
                    Prefer a live walkthrough? Our specialists run personalized
                    demos every weekday.
                  </p>
                </div>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ScrollFx />
    </>
  );
}
